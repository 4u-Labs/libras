/*
 * Copyright (C) 2026 Fabiano Braga // 4u-Labs (4u.ia.br)
 * Licensed under GNU AGPL-3.0
 */
(function (root) {
  'use strict';

  const signs2DImages = {};
  const listeners = new Set();

  function notifyAll() {
    listeners.forEach((fn) => {
      try { fn(); } catch (_) {}
    });
  }

  function signImgUrl(signId) {
    return 'assets/signs-2d/' + (signId === 'Ç' ? 'CEDILHA' : signId) + '.webp?v=10';
  }

  function get2DImage(signId) {
    if (!signId) return null;
    if (!signs2DImages[signId]) {
      const img = new Image();
      img.onload = notifyAll;
      img.onerror = notifyAll;
      img.src = signImgUrl(signId);
      signs2DImages[signId] = img;
    }
    return signs2DImages[signId];
  }

  function preloadSigns(ids) {
    if (!Array.isArray(ids)) return;
    ids.forEach((id) => { if (id) get2DImage(id); });
  }

  // Preload initial sign immediately so frame 1 paints without delay
  get2DImage('A');

  class SignRenderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext('2d') : null;
      this.sign = null;
      this.handedness = 'right';
      this.zoom = 1.0;
      this.lastLoadedImg = null;
      this._onUpdate = () => this.draw();
      listeners.add(this._onUpdate);
      this.bindEvents();
    }

    bindEvents() {
      if (!this.canvas || this.canvas._2dBound) return;
      this.canvas._2dBound = true;

      this.canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.zoom = Math.max(1.0, Math.min(1.8, this.zoom + (e.deltaY > 0 ? -0.1 : 0.1)));
        this.draw();
      }, { passive: false });

      if (typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(() => this.draw()).observe(this.canvas);
      } else if (typeof window !== 'undefined') {
        window.addEventListener('resize', () => this.draw());
      }
    }

    setSign(sign) {
      this.sign = sign;
      if (sign && sign.id) get2DImage(sign.id);
      this.draw();
    }

    setHandedness(h) {
      this.handedness = h === 'left' ? 'left' : 'right';
      this.draw();
    }

    setZoom(z) {
      this.zoom = Math.max(1.0, Math.min(1.8, Number(z) || 1.0));
      this.draw();
    }

    has2D(signId) {
      return !!signId;
    }

    // Compatibility no-ops
    start() { this.draw(); }
    stop() {}
    replay() { this.draw(); }
    setSpeed() {}
    setCameraAngle() {}
    setViewMode() {}

    drawFacePill(ctx, face) {
      if (!face || face === 'neutral') return;
      const labels = {
        happy: { text: '😊 Expressão Positiva', color: '#22c55e' },
        question: { text: '❓ Expressão de Pergunta', color: '#fbbf24' },
        negation: { text: '🙅 Expressão de Negação', color: '#fb7185' }
      };
      const item = labels[face];
      if (!item) return;

      ctx.save();
      ctx.font = 'bold 11px system-ui, sans-serif';
      const tw = ctx.measureText(item.text).width + 18;
      ctx.fillStyle = 'rgba(7, 17, 24, 0.82)';
      ctx.strokeStyle = item.color;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(10, 10, tw, 24, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e6f4f9';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.text, 19, 22);
      ctx.restore();
    }

    drawImageFitted(ctx, img, cw, ch, alpha) {
      const baseScale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
      const scale = baseScale * this.zoom;
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;

      ctx.save();
      ctx.globalAlpha = alpha;
      if (this.handedness === 'left') {
        ctx.translate(cw, 0);
        ctx.scale(-1, 1);
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();

      if (dx > 2) {
        const fadeW = Math.min(28, dw * 0.12);
        const gL = ctx.createLinearGradient(dx, 0, dx + fadeW, 0);
        gL.addColorStop(0, '#071b26');
        gL.addColorStop(1, 'rgba(7, 27, 38, 0)');
        ctx.fillStyle = gL;
        ctx.fillRect(dx, Math.max(0, dy), fadeW, Math.min(ch, dh));

        const gR = ctx.createLinearGradient(dx + dw - fadeW, 0, dx + dw, 0);
        gR.addColorStop(0, 'rgba(7, 27, 38, 0)');
        gR.addColorStop(1, '#071b26');
        ctx.fillStyle = gR;
        ctx.fillRect(dx + dw - fadeW, Math.max(0, dy), fadeW, Math.min(ch, dh));
      }
    }

    draw() {
      const canvas = this.canvas;
      const ctx = this.ctx;
      if (!canvas || !ctx) return;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const parentW = canvas.parentElement ? canvas.parentElement.clientWidth : 0;
      const cw = Math.max(180, parentW || canvas.clientWidth || 340);
      const ch = canvas.clientHeight || 400;
      if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
        canvas.width = Math.round(cw * dpr);
        canvas.height = Math.round(ch * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#071b26';
      ctx.fillRect(0, 0, cw, ch);

      if (!this.sign) {
        ctx.restore();
        return;
      }

      const img = get2DImage(this.sign.id);
      if (img && img.complete && img.naturalWidth > 0) {
        this.lastLoadedImg = img;
        this.drawImageFitted(ctx, img, cw, ch, 1);
      } else if (this.lastLoadedImg && this.lastLoadedImg.complete && this.lastLoadedImg.naturalWidth > 0) {
        // Keep previous frame softly dimmed for ~40ms while decoding next image (zero emoji flash)
        this.drawImageFitted(ctx, this.lastLoadedImg, cw, ch, 0.45);
      } else {
        // Minimal clean loading bar on very first paint
        ctx.fillStyle = 'rgba(45, 212, 191, 0.16)';
        ctx.fillRect(cw * 0.3, ch * 0.5 - 2, cw * 0.4, 4);
        ctx.fillStyle = '#2dd4bf';
        ctx.fillRect(cw * 0.3, ch * 0.5 - 2, cw * 0.18, 4);
      }

      const face = this.sign.pose ? this.sign.pose.face : this.sign.face;
      this.drawFacePill(ctx, face);
      ctx.restore();
    }
  }

  SignRenderer.preloadSigns = preloadSigns;
  root.LibrasSignRenderer = SignRenderer;
})(typeof window !== 'undefined' ? window : globalThis);
