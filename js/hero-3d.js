/* hero-3d.js — rotador de titular + red neuronal 3D (Three.js) en el hero.
   · Three.js se carga de forma diferida (import dinámico, mismo origen: cumple CSP).
   · Cuatro clústeres = las áreas del portafolio: Web, IA, Datos y Redes.
   · Se pausa fuera de pantalla, respeta prefers-reduced-motion y falla en silencio sin WebGL. */
(function () {
    'use strict';

    var hero = document.getElementById('inicio');
    if (!hero) return;
    var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    var root = document.documentElement;

    function t(key, fallback) {
        if (window.I18N && typeof window.I18N.t === 'function') {
            return window.I18N.t(key, fallback);
        }
        return fallback;
    }

    function getLang() {
        if (window.I18N && typeof window.I18N.getLang === 'function') {
            return window.I18N.getLang();
        }
        return document.documentElement.lang === 'en' ? 'en' : 'es';
    }

    /* ------------------------ Rotador de titular ----------------------- */
    (function rotator() {
        var el = document.querySelector('[data-rotator]');
        if (!el) return;

        var index = 0;
        var timer = null;
        var words = [];

        function readWords() {
            var lang = getLang();
            var raw = el.getAttribute('data-words-' + lang) || el.getAttribute('data-words') || '';
            return raw.split('|').filter(Boolean);
        }

        /* Reserva el ancho de la frase más larga (en ambos idiomas) para que
           el bloque no salte al rotar. El alto queda fijo con una sola línea
           (white-space: nowrap) y min-height en CSS. */
        function reserveWidth() {
            var host = el.parentNode;
            if (!host) return;

            var probe = document.createElement('span');
            probe.className = 'hero-rotator-probe';
            probe.setAttribute('aria-hidden', 'true');
            host.appendChild(probe);

            var all = [];
            ['es', 'en'].forEach(function (lang) {
                var raw = el.getAttribute('data-words-' + lang);
                if (raw) all = all.concat(raw.split('|').filter(Boolean));
            });

            var max = 0;
            all.forEach(function (word) {
                probe.textContent = word;
                var w = probe.getBoundingClientRect().width;
                if (w > max) max = w;
            });

            if (probe.parentNode) probe.parentNode.removeChild(probe);

            var available = host.clientWidth;
            if (!max || !available) return;
            var width = Math.min(Math.ceil(max) + 2, available);
            host.style.setProperty('--rotator-w', width + 'px');
        }

        function start() {
            if (timer) clearInterval(timer);
            words = readWords();
            index = 0;
            if (!words.length) return;
            el.textContent = words[0];
            el.classList.remove('is-out');
            reserveWidth();
            if (words.length < 2 || reduceMQ.matches) return;

            timer = setInterval(function () {
                if (document.hidden) return;
                el.classList.add('is-out');
                setTimeout(function () {
                    index = (index + 1) % words.length;
                    el.textContent = words[index];
                    el.classList.remove('is-out');
                }, 320);
            }, 2600);
        }

        start();
        document.addEventListener('languagechange', start);
        window.addEventListener('resize', reserveWidth);
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(reserveWidth);
        }
    })();

    /* ---------------------------- Escena 3D ---------------------------- */
    var AREAS = [
        { name: 'Web',   key: 'hero.legend.web',   dark: 0x4f8cff, light: 0x1f5fe0 },
        { name: 'IA',    key: 'hero.legend.ai',    dark: 0xb392ff, light: 0x7a3df0 },
        { name: 'Datos', key: 'hero.legend.data',  dark: 0x3fe0a5, light: 0x0f9d6b },
        { name: 'Redes', key: 'hero.legend.net',   dark: 0xffa94d, light: 0xd9660a }
    ];

    function hasWebGL() {
        try {
            var c = document.createElement('canvas');
            return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
        } catch (e) { return false; }
    }
    if (!hasWebGL()) return;

    var canvas = document.createElement('canvas');
    canvas.className = 'hero-3d';
    canvas.setAttribute('aria-hidden', 'true');
    hero.insertBefore(canvas, hero.firstChild);

    var legend = document.createElement('ul');
    legend.className = 'hero-legend';
    legend.setAttribute('aria-hidden', 'true');
    var legendItems = [];
    AREAS.forEach(function (a, i) {
        var li = document.createElement('li');
        li.textContent = t(a.key, a.name);
        li.style.setProperty('--c-d', '#' + ('000000' + a.dark.toString(16)).slice(-6));
        li.style.setProperty('--c-l', '#' + ('000000' + a.light.toString(16)).slice(-6));
        legendItems.push(li);
        legend.appendChild(li);
    });
    hero.appendChild(legend);
    document.addEventListener('languagechange', function () {
        legendItems.forEach(function (li, i) { li.textContent = t(AREAS[i].key, AREAS[i].name); });
    });

    import('./vendor/three.module.min.js').then(function (THREE) {
        var small = window.innerWidth < 720;
        var PER = small ? 16 : 30;
        var renderer;
        try {
            renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
        } catch (e) { canvas.remove(); legend.remove(); return; }
        renderer.setClearColor(0x000000, 0);

        var scene = new THREE.Scene();
        var camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
        camera.position.set(0, 0, 9);
        var group = new THREE.Group();
        scene.add(group);

        /* seeded random: forma estable entre cargas */
        var seed = 7;
        function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
        function gauss() { return (rnd() + rnd() + rnd() + rnd() - 2) * 0.9; }

        var centers = [
            new THREE.Vector3( 1.9,  1.2,  0.6),
            new THREE.Vector3(-1.8,  1.0, -0.9),
            new THREE.Vector3(-1.2, -1.6,  1.0),
            new THREE.Vector3( 1.6, -1.4, -0.8)
        ];

        var pts = [], area = [];
        centers.forEach(function (c, ci) {
            for (var i = 0; i < PER; i++) {
                var hub = i === 0;
                var p = hub ? c.clone() : new THREE.Vector3(gauss(), gauss(), gauss()).multiplyScalar(0.95).add(c);
                pts.push({ p: p, a: ci, hub: hub });
            }
        });

        /* aristas: vecinos cercanos del mismo clúster + puentes entre clústeres */
        var edges = [];
        pts.forEach(function (a, i) {
            var near = [];
            pts.forEach(function (b, j) {
                if (i === j) return;
                var d = a.p.distanceTo(b.p);
                if (a.a === b.a && d < 1.25) near.push([j, d]);
            });
            near.sort(function (x, y) { return x[1] - y[1]; });
            near.slice(0, 2).forEach(function (n) { if (i < n[0]) edges.push([i, n[0]]); });
        });
        for (var ca = 0; ca < 4; ca++) {
            for (var cb = ca + 1; cb < 4; cb++) {
                edges.push([ca * PER, cb * PER]);                  /* hub ↔ hub */
                edges.push([ca * PER + 1 + Math.floor(rnd() * (PER - 1)), cb * PER + 1 + Math.floor(rnd() * (PER - 1))]);
            }
        }

        /* nodos */
        var n = pts.length;
        var pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n);
        pts.forEach(function (o, i) {
            pos.set([o.p.x, o.p.y, o.p.z], i * 3);
            size[i] = o.hub ? 0.42 : 0.16 + rnd() * 0.08;
        });

        /* sprite circular con halo */
        var cv = document.createElement('canvas'); cv.width = cv.height = 64;
        var cx = cv.getContext('2d'), g = cx.createRadialGradient(32, 32, 0, 32, 32, 32);
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.85)');
        g.addColorStop(0.6, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        cx.fillStyle = g; cx.fillRect(0, 0, 64, 64);
        var sprite = new THREE.CanvasTexture(cv);

        var nodeGeo = new THREE.BufferGeometry();
        nodeGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        nodeGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        nodeGeo.setAttribute('size', new THREE.BufferAttribute(size, 1));
        var nodeMat = new THREE.ShaderMaterial({
            transparent: true, depthWrite: false,
            uniforms: { map: { value: sprite }, scale: { value: 300 }, boost: { value: 1 } },
            vertexShader: 'attribute float size; attribute vec3 color; varying vec3 vC; uniform float scale;' +
                'void main(){ vC=color; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=size*scale/-mv.z; gl_Position=projectionMatrix*mv; }',
            fragmentShader: 'uniform sampler2D map; uniform float boost; varying vec3 vC;' +
                'void main(){ vec4 t=texture2D(map,gl_PointCoord); gl_FragColor=vec4(vC*boost,t.a); }'
        });
        group.add(new THREE.Points(nodeGeo, nodeMat));

        /* líneas */
        var lpos = new Float32Array(edges.length * 6), lcol = new Float32Array(edges.length * 6);
        edges.forEach(function (e, i) {
            var a = pts[e[0]].p, b = pts[e[1]].p;
            lpos.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
        });
        var lineGeo = new THREE.BufferGeometry();
        lineGeo.setAttribute('position', new THREE.BufferAttribute(lpos, 3));
        lineGeo.setAttribute('color', new THREE.BufferAttribute(lcol, 3));
        var lineMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.4, depthWrite: false });
        group.add(new THREE.LineSegments(lineGeo, lineMat));

        /* señales que viajan por las aristas */
        var SIG = small ? 14 : 28;
        var sigPos = new Float32Array(SIG * 3), sigCol = new Float32Array(SIG * 3), sigSize = new Float32Array(SIG).fill(0.34);
        var sig = [];
        for (var s = 0; s < SIG; s++) sig.push({ e: Math.floor(rnd() * edges.length), t: rnd(), v: 0.25 + rnd() * 0.45 });
        var sigGeo = new THREE.BufferGeometry();
        sigGeo.setAttribute('position', new THREE.BufferAttribute(sigPos, 3));
        sigGeo.setAttribute('color', new THREE.BufferAttribute(sigCol, 3));
        sigGeo.setAttribute('size', new THREE.BufferAttribute(sigSize, 1));
        group.add(new THREE.Points(sigGeo, nodeMat));

        /* paleta según tema */
        var tmp = new THREE.Color();
        function paint() {
            var light = root.classList.contains('light-theme');
            nodeMat.blending = lineMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
            nodeMat.uniforms.boost.value = light ? 0.92 : 1;
            lineMat.opacity = light ? 0.5 : 0.42;
            nodeMat.needsUpdate = lineMat.needsUpdate = true;
            pts.forEach(function (o, i) {
                tmp.setHex(light ? AREAS[o.a].light : AREAS[o.a].dark);
                col.set([tmp.r, tmp.g, tmp.b], i * 3);
            });
            edges.forEach(function (e, i) {
                var A = AREAS[pts[e[0]].a], B = AREAS[pts[e[1]].a];
                tmp.setHex(light ? A.light : A.dark);
                lcol.set([tmp.r, tmp.g, tmp.b], i * 6);
                tmp.setHex(light ? B.light : B.dark);
                lcol.set([tmp.r, tmp.g, tmp.b], i * 6 + 3);
            });
            nodeGeo.attributes.color.needsUpdate = true;
            lineGeo.attributes.color.needsUpdate = true;
        }
        paint();
        new MutationObserver(function () { paint(); frame(0, true); })
            .observe(root, { attributes: true, attributeFilter: ['class'] });

        /* tamaño */
        function resize() {
            var w = hero.clientWidth, h = hero.clientHeight;
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
            renderer.setSize(w, h, false);
            camera.aspect = w / h; camera.updateProjectionMatrix();
            nodeMat.uniforms.scale.value = h * 0.62 * renderer.getPixelRatio();
            /* en pantallas anchas la red vive a la derecha; en móvil, centrada y más pequeña */
            var wide = w > 980;
            group.position.x = wide ? 3.0 : 0;
            group.position.y = wide ? 0 : 1.2;
            group.scale.setScalar(wide ? 1.35 : (w < 520 ? 0.62 : 0.8));
            canvas.classList.toggle('is-soft', !wide);
        }
        if ('ResizeObserver' in window) new ResizeObserver(resize).observe(hero);
        window.addEventListener('resize', resize);
        resize();

        /* interacción: parallax del puntero + scroll */
        var tx = 0, ty = 0, mx = 0, my = 0;
        window.addEventListener('pointermove', function (e) {
            tx = (e.clientX / window.innerWidth - 0.5) * 2;
            ty = (e.clientY / window.innerHeight - 0.5) * 2;
        }, { passive: true });

        var last = performance.now(), run = false, visible = true;
        var v = new THREE.Vector3();
        function frame(now, still) {
            var dt = still ? 0 : Math.min(0.05, (now - last) / 1000); last = now;
            mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
            var sy = Math.min(1, window.scrollY / Math.max(1, hero.clientHeight));
            group.rotation.y += dt * 0.16;
            group.rotation.x = my * 0.22 + sy * 0.5;
            group.rotation.z = -mx * 0.08;
            camera.position.x = mx * 0.5;
            camera.lookAt(0, 0, 0);

            for (var i = 0; i < SIG; i++) {
                var o = sig[i];
                o.t += dt * o.v;
                if (o.t >= 1) { o.t = 0; o.e = Math.floor(Math.random() * edges.length); o.v = 0.25 + Math.random() * 0.45; }
                var e = edges[o.e], A = pts[e[0]].p, B = pts[e[1]].p;
                v.lerpVectors(A, B, o.t);
                sigPos.set([v.x, v.y, v.z], i * 3);
                var ac = AREAS[pts[e[0]].a], f = 0.55 + 0.45 * Math.sin(o.t * Math.PI);
                tmp.setHex(root.classList.contains('light-theme') ? ac.light : ac.dark);
                sigCol.set([Math.min(1, tmp.r * 1.4 + 0.2) * f, Math.min(1, tmp.g * 1.4 + 0.2) * f, Math.min(1, tmp.b * 1.4 + 0.2) * f], i * 3);
            }
            sigGeo.attributes.position.needsUpdate = true;
            sigGeo.attributes.color.needsUpdate = true;
            renderer.render(scene, camera);
            if (run && !still) requestAnimationFrame(frame);
        }
        function start() { if (run || reduceMQ.matches) return; run = true; last = performance.now(); requestAnimationFrame(frame); }
        function stop() { run = false; }

        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (en) { visible = en[0].isIntersecting; visible && !document.hidden ? start() : stop(); }).observe(hero);
        } else start();
        document.addEventListener('visibilitychange', function () { document.hidden ? stop() : (visible && start()); });
        reduceMQ.addEventListener && reduceMQ.addEventListener('change', function () { reduceMQ.matches ? stop() : start(); });

        frame(performance.now(), true);          /* primer cuadro estático */
        canvas.classList.add('is-ready');
        start();
    }).catch(function () { canvas.remove(); legend.remove(); });
})();