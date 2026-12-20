/* flow.js — progreso de scroll para disolver la portada y revelar el hero (ver css/flow.css). */
(function () {
    'use strict';
    var cover = document.getElementById('portada'), hero = document.getElementById('inicio');
    if (!cover || !hero) return;
    var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    var inner = hero.querySelector('.hero-inner') || hero;
    var root = document.documentElement, ticking = false;
    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function update() {
        ticking = false;
        var vh = window.innerHeight || 800;
        var cr = cover.getBoundingClientRect();
        // portada: 0 cuando está entera a la vista → 1 cuando su mitad inferior ya salió
        cover.style.setProperty('--cp', clamp(-cr.top / (cr.height * .62)).toFixed(3));
        // hero: 0 cuando su borde superior entra por abajo → 1 cuando llega al 32 % de la pantalla
        var hr = hero.getBoundingClientRect();
        var hp = clamp((vh * .98 - hr.top) / (vh * .66));
        inner.style.setProperty('--hp', hp.toFixed(3));
        hero.style.setProperty('--hp', hp.toFixed(3));
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    root.classList.add('flow-on');
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    cover.style.setProperty('--cp', '0');
    update();
    if (mq.addEventListener) mq.addEventListener('change', function () {
        if (mq.matches) { root.classList.remove('flow-on'); }
    });
})();
