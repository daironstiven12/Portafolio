/* ==========================================================================
   footer-fx.js — Parallax mínimo de la marca de agua del pie
   --------------------------------------------------------------------------
   Solo mueve la marca de agua decorativa («DAIRON») unos pocos píxeles con
   el scroll. Usa requestAnimationFrame y una variable CSS, así que la
   transformación base (translate(-50%)) no se sobrescribe. Con movimiento
   reducido no se instala ningún movimiento.
   ========================================================================== */
(function () {
    'use strict';

    var watermark = document.querySelector('[data-footer-watermark]');
    if (!watermark) return;

    var footer = watermark.closest('.site-footer') || watermark.parentNode;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    var ticking = false;

    function clear() {
        watermark.style.removeProperty('--wm-y');
    }

    function update() {
        ticking = false;
        if (reduce.matches) {
            clear();
            return;
        }

        var rect = footer.getBoundingClientRect();
        var vh = window.innerHeight || document.documentElement.clientHeight || 1;
        var progress = (vh - rect.top) / (vh + rect.height);
        progress = Math.max(0, Math.min(1, progress));

        /* Recorrido corto (±18px) para que el gesto se note sin distraer. */
        var offset = (progress - 0.5) * 36;
        watermark.style.setProperty('--wm-y', offset.toFixed(2) + 'px');
    }

    function request() {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request, { passive: true });
    if (reduce.addEventListener) {
        reduce.addEventListener('change', request);
    }

    update();
})();
