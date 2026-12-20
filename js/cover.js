/* cover.js — portada: fondo de puntos animado, anillos de tecnologías y cifras reales.
   Los números salen de window.SITE (data.js): no hay datos inventados. */
(function () {
    'use strict';
    var cover = document.getElementById('portada');
    if (!cover) return;
    var SITE = window.SITE || {};
    var LOGOS = window.SITE_LOGOS || {};
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* ---- anillos con logos (React · Angular · Python) ---- */
    var trust = cover.querySelector('[data-cover-logos]');
    if (trust) {
        var keys = (trust.getAttribute('data-cover-logos') || '').split(',');
        keys.forEach(function (k) {
            var svg = LOGOS[k.trim()];
            if (typeof svg !== 'string' || svg.indexOf('<svg') !== 0) return;
            var av = document.createElement('span');
            av.className = 'ct-av';
            av.setAttribute('aria-hidden', 'true');
            var inner = document.createElement('span');
            inner.innerHTML = svg;            /* SVG propio de logos.js, no entrada de usuario */
            av.appendChild(inner);
            trust.insertBefore(av, trust.querySelector('.ct-pill'));
        });
    }

    /* ---- cifras reales ---- */
    function count(arr) { return Array.isArray(arr) ? arr.length : 0; }
    var toolKeys = {};
    (SITE.tools || []).forEach(function (g) { (g.items || []).forEach(function (i) { toolKeys[(i.name || i.key || '')] = 1; }); });
    var values = {
        projects: count(SITE.projects),
        certificates: count(SITE.certificates),
        tools: Object.keys(toolKeys).length,
        areas: count(SITE.areas)
    };
    var nodes = [].slice.call(cover.querySelectorAll('[data-cover-count]'));
    nodes.forEach(function (n) {
        var v = values[n.getAttribute('data-cover-count')] || 0;
        n.setAttribute('data-target', String(v));
        n.textContent = reduce.matches ? String(v) : '0';
        if (!v) n.closest('li').hidden = true;      /* 0 => no se muestra, como el resto del sitio */
    });
    function run() {
        nodes.forEach(function (n, i) {
            var target = +n.getAttribute('data-target');
            if (!target || reduce.matches) { n.textContent = String(target); return; }
            var t0 = performance.now() + 480 + i * 90, dur = 1500 + i * 80;
            (function tick(now) {
                var p = Math.max(0, Math.min(1, (now - t0) / dur));
                n.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
                if (p < 1) requestAnimationFrame(tick);
            })(performance.now());
        });
    }
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { run(); io.disconnect(); } }, { threshold: 0.25 });
        io.observe(cover);
    } else run();

    /* ---- fondo: rejilla de puntos con ola de luz ---- */
    var cv = cover.querySelector('.cover-bg');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, dpr = 1, GAP = 24, mx = -1e4, my = -1e4, visible = true, raf = 0;

    /* Colores del canvas desde CSS (--cv-dot / --cv-glow): así el tema claro
       usa puntos oscuros sin duplicar hex en JS. */
    function cssColor(name, fallback) {
        var raw = getComputedStyle(cover).getPropertyValue(name).trim();
        if (!raw) return fallback;
        var hex = raw.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
        if (hex) {
            var h = hex[1];
            if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
            return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
        }
        var rgb = raw.match(/(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
        return rgb ? [+rgb[1], +rgb[2], +rgb[3]] : fallback;
    }
    var DOT = cssColor('--cv-dot', [170, 190, 255]);
    var GLOW = cssColor('--cv-glow', [255, 255, 255]);
    function readColors() {
        DOT = cssColor('--cv-dot', DOT);
        GLOW = cssColor('--cv-glow', GLOW);
    }

    function size() {
        dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        W = cover.clientWidth; H = cover.clientHeight;
        cv.width = W * dpr; cv.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        GAP = W < 600 ? 20 : 24;
    }
    function draw(t) {
        ctx.clearRect(0, 0, W, H);
        var cx = W / 2, cols = Math.ceil(W / GAP) + 1, rows = Math.ceil(H / GAP) + 1;
        for (var r = 0; r < rows; r++) {
            for (var c = 0; c < cols; c++) {
                var x = c * GAP, y = r * GAP;
                var beam = Math.exp(-Math.pow((x - cx) / (W * 0.16), 2)) * (1 - y / (H * 1.1));
                var wave = 0.5 + 0.5 * Math.sin(t * 0.0012 + c * 0.35 + r * 0.22);
                var dx = x - mx, dy = y - my, near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 140);
                var a = 0.07 + wave * 0.05 + Math.max(0, beam) * (0.28 + wave * 0.25) + near * 0.55;
                var mix = Math.min(1, near * .8 + Math.max(0, beam) * .5);
                var rr = Math.round(DOT[0] + (GLOW[0] - DOT[0]) * mix);
                var gg = Math.round(DOT[1] + (GLOW[1] - DOT[1]) * mix);
                var bb = Math.round(DOT[2] + (GLOW[2] - DOT[2]) * mix);
                ctx.fillStyle = 'rgba(' + rr + ',' + gg + ',' + bb + ',' + Math.min(1, a).toFixed(3) + ')';
                ctx.beginPath(); ctx.arc(x, y, 1.15 + beam * 0.9 + near * 1.2, 0, 6.2832); ctx.fill();
            }
        }
    }
    function loop(t) { draw(t); raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0; }
    function start() { if (!raf && !reduce.matches) raf = requestAnimationFrame(loop); }

    size(); draw(0);
    window.addEventListener('resize', function () { size(); draw(performance.now()); });
    // El tema claro redefine --cv-dot/--cv-glow en <html class="light-theme">:
    // se releen y se repinta al cambiar la clase.
    if (window.MutationObserver) {
        new MutationObserver(function () {
            readColors();
            draw(performance.now());
        }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }
    // El texto traducido puede cambiar el alto de la portada: se remide y se
    // refresca ScrollTrigger después (main.js ya lo hizo con el texto anterior).
    document.addEventListener('languagechange', function () {
        size();
        draw(performance.now());
        if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === 'function') {
            window.ScrollTrigger.refresh();
        }
    });
    cover.addEventListener('pointermove', function (e) { var r = cover.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true });
    cover.addEventListener('pointerleave', function () { mx = my = -1e4; });
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) start(); }).observe(cover);
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) start(); });
    start();
})();