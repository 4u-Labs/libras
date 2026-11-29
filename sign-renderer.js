/*
 * Copyright (C) 2026 Fabiano Braga // 4u-Labs (4u.ia.br)
 * Licensed under GNU AGPL-3.0
 */
(function (root) {
  'use strict';

  let signs2DManifest = null;
  const signs2DImages = {};
  const listeners = new Set();

  function notifyAll() {
    listeners.forEach((fn) => {
      try { fn(); } catch (_) {}
    });
  }

  if (typeof fetch === 'function') {
    fetch('assets/signs-2d/manifest.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((m) => {
        if (m && typeof m === 'object') {
          signs2DManifest = m;
          notifyAll();
        }
      })
      .catch(() => {});
  }

  function get2DImage(signId) {
    if (!signs2DManifest || !signId || !signs2DManifest[signId]) return null;
    if (!signs2DImages[signId]) {
      const img = new Image();
      img.onload = notifyAll;
      img.onerror = notifyAll;
      img.src = 'assets/signs-2d/' + signs2DManifest[signId];
      signs2DImages[signId] = img;
    }
    return signs2DImages[signId];
  }

  class SignRenderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext('2d') : null;
      this.sign = null;
      this.handedness = 'right';
      this.zoom = 1.0;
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
      return !!(signs2DManifest && signId && signs2DManifest[signId]);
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

    drawPlaceholder(ctx, cw, ch) {
      const sign = this.sign;
      ctx.fillStyle = '#99f6e4';
      ctx.font = '48px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(sign.emoji || '🤟', cw / 2, ch * 0.36);

      ctx.fillStyle = '#e6f4f9';
      ctx.font = 'bold 18px system-ui, sans-serif';
      ctx.fillText(sign.label || sign.id || '', cw / 2, ch * 0.52);

      const hs = sign.params && sign.params.handshapePt ? sign.params.handshapePt : '';
      if (hs) {
        ctx.fillStyle = 'rgba(204, 251, 241, 0.78)';
        ctx.font = '13px system-ui, sans-serif';
        ctx.fillText(hs.slice(0, 56), cw / 2, ch * 0.62);
      }

      ctx.fillStyle = 'rgba(20, 184, 166, 0.18)';
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(cw / 2 - 86, ch * 0.72, 172, 28, 999);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#5eead4';
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.fillText('🖼️ Ilustração em breve', cw / 2, ch * 0.72 + 14);
    }

    draw() {
      const canvas = this.canvas;
      const ctx = this.ctx;
      if (!canvas || !ctx) return;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cw = canvas.clientWidth || 420;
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
        const baseScale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
        const scale = baseScale * this.zoom;
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        const dx = (cw - dw) / 2;
        const dy = (ch - dh) / 2;

        ctx.save();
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
      } else {
        this.drawPlaceholder(ctx, cw, ch);
      }

      const face = this.sign.pose ? this.sign.pose.face : this.sign.face;
      this.drawFacePill(ctx, face);
      ctx.restore();
    }
  }

  root.LibrasSignRenderer = SignRenderer;
})(typeof window !== 'undefined' ? window : globalThis);
