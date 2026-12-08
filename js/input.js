/* STEAMBOUND — entrada por toque/mouse (Pointer Events) no campo de batalha. */
(function () {
  'use strict';
  const SB = window.SB;
  SB.Input = {
    init(canvas, renderer, onTap) {
      let down = null;
      canvas.addEventListener('pointerdown', (e) => {
        SB.Audio.unlock();
        down = { x: e.clientX, y: e.clientY, id: e.pointerId };
        try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignora */ }
        e.preventDefault();
      });
      const up = (e) => {
        if (!down || down.id !== e.pointerId) return;
        const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
        down = null;
        if (moved < 14 && e.type === 'pointerup') { const w = renderer.toWorld(e.clientX, e.clientY); onTap(w.x, w.y); }
      };
      canvas.addEventListener('pointerup', up);
      canvas.addEventListener('pointercancel', () => { down = null; });
      canvas.addEventListener('contextmenu', (e) => e.preventDefault());
      document.addEventListener('gesturestart', (e) => e.preventDefault());
      document.addEventListener('dblclick', (e) => e.preventDefault());
      // evita zoom por pinça e rolagem acidental fora das listas
      document.addEventListener('touchmove', (e) => {
        if (!e.target.closest || !e.target.closest('.scroll, #tower-panel, #tower-bar, .diary-book, .card')) e.preventDefault();
      }, { passive: false });
    }
  };
})();
