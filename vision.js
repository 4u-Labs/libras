/*
 * Copyright (C) 2026 Fabiano Braga // 4u-Labs (4u.ia.br)
 * Licensed under GNU AGPL-3.0
 */
(function (root) {
  'use strict';

  const CONNECTIONS = [
    [0,1],[1,2],[2,3],[3,4],
    [0,5],[5,6],[6,7],[7,8],
    [0,9],[9,10],[10,11],[11,12],
    [0,13],[13,14],[14,15],[15,16],
    [0,17],[17,18],[18,19],[19,20],
    [5,9],[9,13],[13,17]
  ];

  function fingerForIndex(idx) {
    if (idx <= 4) return 'thumb';
    if (idx <= 8) return 'index';
    if (idx <= 12) return 'middle';
    if (idx <= 16) return 'ring';
    return 'pinky';
  }

  class VisionEngine {
    constructor(videoEl, overlayCanvas) {
      this.video = videoEl;
      this.canvas = overlayCanvas;
      this.ctx = overlayCanvas.getContext('2d');
      this.handLandmarker = null;
      this.faceLandmarker = null;
      this.stream = null;
      this.running = false;
      this.raf = null;
      this.trajectory = [];
      this.lastVideoTime = -1;
      this.onFrameResult = null;
      this.handedness = 'right';
      this.currentSign = null;
    }

    setConfig({ sign, handedness, onResult }) {
      if (sign !== undefined) {
        if (!this.currentSign || this.currentSign.id !== sign.id) this.trajectory = [];
        this.currentSign = sign;
      }
      if (handedness) this.handedness = handedness;
      if (onResult) this.onFrameResult = onResult;
    }

    async initModels() {
      if (this.handLandmarker) return;
      const vision = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm');
      const { FilesetResolver, HandLandmarker, FaceLandmarker } = vision;
      const fileset = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
      );

      this.handLandmarker = await HandLandmarker.createFromOptions(fileset, {
        baseOptions: {
          modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
          delegate: 'GPU'
        },
        runningMode: 'VIDEO',
        numHands: 2
      });

      try {
        this.faceLandmarker = await FaceLandmarker.createFromOptions(fileset, {
          baseOptions: {
            modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
            delegate: 'GPU'
          },
          runningMode: 'VIDEO',
          outputFaceBlendshapes: true,
          numFaces: 1
        });
      } catch (_) {
        this.faceLandmarker = null;
      }
    }

    async startCamera() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Webcam API unavailable');
      }
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 960 }, height: { ideal: 720 } },
        audio: false
      });
      this.video.srcObject = this.stream;
      await this.video.play();
      await this.initModels();
      this.running = true;
      this.loop();
    }

    stopCamera() {
      this.running = false;
      if (this.raf) cancelAnimationFrame(this.raf);
      if (this.stream) {
        this.stream.getTracks().forEach((t) => t.stop());
        this.stream = null;
      }
      this.video.srcObject = null;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    detectFaceExpression(faceRes) {
      if (!faceRes || !faceRes.faceBlendshapes || !faceRes.faceBlendshapes.length) return 'neutral';
      const cats = faceRes.faceBlendshapes[0].categories;
      const map = {};
      for (const c of cats) map[c.categoryName] = c.score;
      const browUp = ((map.browOuterUpLeft || 0) + (map.browOuterUpRight || 0)) / 2;
      const browDown = ((map.browDownLeft || 0) + (map.browDownRight || 0)) / 2;
      const smile = ((map.mouthSmileLeft || 0) + (map.mouthSmileRight || 0)) / 2;
      if (browUp > 0.35) return 'question';
      if (browDown > 0.35) return 'negation';
      if (smile > 0.38) return 'happy';
      return 'neutral';
    }

    // Map normalized video landmark (0..1) into overlay canvas accounting for object-fit: cover & mirror
    mapPoint(pt, cw, ch) {
      const vw = this.video.videoWidth || 640;
      const vh = this.video.videoHeight || 480;
      const videoAspect = vw / vh;
      const boxAspect = cw / ch;

      let drawW = cw, drawH = ch, offX = 0, offY = 0;
      if (videoAspect > boxAspect) {
        drawH = ch;
        drawW = ch * videoAspect;
        offX = (cw - drawW) / 2;
      } else {
        drawW = cw;
        drawH = cw / videoAspect;
        offY = (ch - drawH) / 2;
      }

      return {
        x: offX + (1 - pt.x) * drawW,
        y: offY + pt.y * drawH
      };
    }

    drawOverlay(landmarks, evalRes, faceState) {
      const cw = this.canvas.clientWidth || 640;
      const ch = this.canvas.clientHeight || 480;
      if (this.canvas.width !== cw || this.canvas.height !== ch) {
        this.canvas.width = cw;
        this.canvas.height = ch;
      }

      const ctx = this.ctx;
      ctx.clearRect(0, 0, cw, ch);

      // Subtle expression pill in top-left corner of webcam
      const expEmoji = faceState === 'question' ? '❓ Pergunta' : faceState === 'negation' ? '🚫 Negação' : faceState === 'happy' ? '😊 Sorriso' : '😐 Neutra';
      ctx.fillStyle = 'rgba(7, 17, 24, 0.72)';
      ctx.beginPath();
      ctx.roundRect(10, 10, 96, 24, 999);
      ctx.fill();
      ctx.fillStyle = '#e2f1f8';
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.fillText(expEmoji, 20, 26);

      if (!landmarks) return;
      const status = evalRes ? evalRes.fingerStatus : {};

      for (const [a, b] of CONNECTIONS) {
        const fKey = fingerForIndex(b);
        const ok = status[fKey];
        const pa = this.mapPoint(landmarks[a], cw, ch);
        const pb = this.mapPoint(landmarks[b], cw, ch);
        ctx.strokeStyle = evalRes && evalRes.assessmentLimited ? '#22d3ee' : (ok ? '#22c55e' : '#fb7185');
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      for (let i = 0; i < landmarks.length; i++) {
        const fKey = fingerForIndex(i);
        const ok = i === 0 ? true : status[fKey];
        const p = this.mapPoint(landmarks[i], cw, ch);
        ctx.fillStyle = evalRes && evalRes.assessmentLimited ? '#22d3ee' : (ok ? '#4ade80' : '#f43f5e');
        ctx.beginPath();
        ctx.arc(p.x, p.y, i % 4 === 0 ? 5.5 : 3.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    loop() {
      if (!this.running) return;
      const v = this.video;
      if (v.readyState >= 2 && v.currentTime !== this.lastVideoTime) {
        this.lastVideoTime = v.currentTime;
        const nowMs = performance.now();
        const handRes = this.handLandmarker ? this.handLandmarker.detectForVideo(v, nowMs) : null;
        const faceRes = this.faceLandmarker ? this.faceLandmarker.detectForVideo(v, nowMs) : null;
        const faceState = this.detectFaceExpression(faceRes);

        const lm = handRes && handRes.landmarks && handRes.landmarks.length ? handRes.landmarks[0] : null;
        if (lm) {
          this.trajectory.push({ x: lm[8].x, y: lm[8].y });
          if (this.trajectory.length > 36) this.trajectory.shift();
        } else {
          this.trajectory = [];
        }

        const evalRes = root.LibrasEvaluator.evaluateSign(
          lm,
          this.currentSign,
          this.handedness,
          this.trajectory,
          faceState
        );

        this.drawOverlay(lm, evalRes, faceState);
        if (this.onFrameResult) this.onFrameResult(evalRes, faceState);
      }
      this.raf = requestAnimationFrame(() => this.loop());
    }
  }

  root.LibrasVision = VisionEngine;
})(typeof window !== 'undefined' ? window : globalThis);
