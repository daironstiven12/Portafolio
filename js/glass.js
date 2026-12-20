/* glass.js — «En facetas»: cinco paneles de cristal ahumado (Three.js).
   · El bloque se inclina hacia el cursor; el panel bajo el puntero se eleva y se inclina.
   · «Ver mis áreas» rompe el cristal y muestra las áreas; «Volver» lo recompone.
   · El texto impreso en el vidrio es decorativo; el contenido real (áreas) es HTML accesible.
   · Sin WebGL o con movimiento reducido: vista estática. */
(function () {
    'use strict';
    var sec = document.getElementById('cristal');
    if (!sec) return;
    var stage = sec.querySelector('.glass-stage'), cvs = sec.querySelector('.glass-canvas');
    var view = sec.querySelector('.glass-areas'), list = sec.querySelector('.glass-areas-list');
    var openBtn = sec.querySelector('[data-glass-open]'), backBtn = sec.querySelector('[data-glass-back]');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    function refreshST() {
        if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === 'function') window.ScrollTrigger.refresh();
    }
    var redraw = null;
    function relang() {
        setTimeout(function () {
            fillAreas();
            if (redraw) redraw();
            refreshST();
        }, 60);
    }

    function fillAreas() {
        list.textContent = '';
        [].slice.call(document.querySelectorAll('[data-render="areas"] .area')).forEach(function (a) {
            var t = a.querySelector('.area-title'), d = a.querySelector('.area-desc');
            if (!t) return;
            var li = document.createElement('li'), h = document.createElement('h4'), p = document.createElement('p');
            h.textContent = t.textContent; p.textContent = d ? d.textContent : '';
            li.appendChild(h); li.appendChild(p); list.appendChild(li);
        });
    }
    function hasWebGL() {
        try { var c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); }
        catch (e) { return false; }
    }
    fillAreas();
    document.addEventListener('langchange', relang);
    if (window.MutationObserver) new MutationObserver(relang).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    if (reduce.matches || !hasWebGL()) { sec.classList.add('is-static'); refreshST(); return; }

    import('./vendor/three.module.min.js').then(function (THREE) { start(THREE); })
        .catch(function () { sec.classList.add('is-static'); refreshST(); });

    function start(THREE) {
        var renderer;
        try { renderer = new THREE.WebGLRenderer({ canvas: cvs, antialias: true, alpha: false, powerPreference: 'low-power' }); }
        catch (e) { sec.classList.add('is-static'); return; }
        renderer.setClearColor(0x050507, 1);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;

        var scene = new THREE.Scene();
        var camera = new THREE.PerspectiveCamera(30, 1, 10, 8000);
        var slab = new THREE.Group(); scene.add(slab);
        var key = new THREE.DirectionalLight(0xdbe6ff, 1.15); key.position.set(-700, 900, 900); scene.add(key);

        /* entorno procedural (sustituye a RoomEnvironment, que necesita import map) */
        var pm = new THREE.PMREMGenerator(renderer);
        var room = new THREE.Scene();
        var wall = new THREE.Mesh(new THREE.BoxGeometry(40, 20, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(.14, .14, .16), side: THREE.BackSide }));
        room.add(wall);
        [[-8, 9, -6, 9, 1.2, 7], [10, 6, 4, 1.2, 8, 5], [0, -3, 12, 12, 1.2, 4.5], [-14, 2, 6, 1.2, 9, 3]].forEach(function (b) {
            var m = new THREE.Mesh(new THREE.BoxGeometry(b[3], b[4], 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(b[5] * 0.9, b[5] * .95, b[5]) }));
            m.position.set(b[0], b[1], b[2]); m.lookAt(0, 0, 0); room.add(m);
        });
        var envTex = pm.fromScene(room, 0.04).texture;

        /* ---- geometría del patrón ---- */
        var PTS = { tAB: [.22, 0], tBC: [.515, 0], tCE: [.84, 0], bAD: [.34, 1], bDE: [.865, 1], J0: [.385, .72], J1: [.48, .62], J2: [.716, .49] };
        var CORN = { TL: [0, 0], TR: [1, 0], BL: [0, 1], BR: [1, 1] };
        var CELLS = [['TL', 'tAB', 'J0', 'bAD', 'BL'], ['tAB', 'tBC', 'J1', 'J0'], ['tBC', 'tCE', 'J2', 'J1'], ['J0', 'J1', 'J2', 'bDE', 'bAD'], ['tCE', 'TR', 'BR', 'bDE', 'J2']];
        var SEED = {}; Object.keys(PTS).forEach(function (k, i) { SEED[k] = { ph: i * 1.7 + 0.4, pw: 10 + (i * 3.1) % 10, jy: PTS[k][1] > 0 && PTS[k][1] < 1 }; });

        var W = 0, H = 0, pw = 0, ph = 0, S = 1, portrait = false, depth = 13, bevel = 2.6, gap = 14, rad = 20;
        var ptr = { x: 0, y: 0, in: false, glow: 0, nx: 0, ny: 0 }, tilt = { x: 0, y: 0 };
        var pos = {};        /* puntos actuales en px relativos al centro del panel */

        function layout() {
            W = stage.clientWidth; H = stage.clientHeight;
            portrait = W < 720;
            var m = Math.max(10, W * .02);
            pw = W - 2 * m; ph = H - 2 * m;
            S = pw / (portrait ? 900 : 1400);
            depth = 13 * S; bevel = 2.6 * S; gap = 14 * S; rad = 20 * S;
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.setSize(W, H, false);
            camera.aspect = W / H; camera.fov = 30;
            camera.position.set(0, 0, (H / 2) / Math.tan(15 * Math.PI / 180));
            camera.updateProjectionMatrix();
            drawPage();
        }

        function point(name, t) {
            var base = PTS[name] || CORN[name], x = base[0], y = base[1];
            if (PTS[name]) {
                var s = SEED[name], tt = t / s.pw;
                x += Math.sin(tt * 6.283 + s.ph) * .03;
                if (s.jy) y += Math.sin(tt * 6.283 * 1.13 + s.ph * 1.7) * .05;
                if (ptr.in) {     /* el cristal bajo el cursor crece */
                    var dx = x - ptr.nx, dy = (y - ptr.ny) * (ph / pw), d = Math.sqrt(dx * dx + dy * dy);
                    if (d < .6 && d > 1e-4) { var k = (1 - d / .6) * .05 / d; x += dx * k; y += dy * k * (pw / ph); }
                }
            }
            if (portrait) { var tmp = x; x = y; y = tmp; }
            return [(x - .5) * pw, (.5 - y) * ph];
        }

        function inset(poly, d) {     /* polígono convexo recortado contra semiplanos desplazados */
            var out = poly.slice(), n = poly.length;
            for (var i = 0; i < n; i++) {
                var a = poly[i], b = poly[(i + 1) % n], ex = b[0] - a[0], ey = b[1] - a[1], L = Math.hypot(ex, ey) || 1;
                var nx = -ey / L, ny = ex / L;                  /* normal; orientación según signo del área */
                if (area(poly) < 0) { nx = -nx; ny = -ny; }
                var ox = a[0] + nx * d, oy = a[1] + ny * d, res = [], m = out.length;
                for (var j = 0; j < m; j++) {
                    var p = out[j], q = out[(j + 1) % m];
                    var sp = (p[0] - ox) * nx + (p[1] - oy) * ny, sq = (q[0] - ox) * nx + (q[1] - oy) * ny;
                    if (sp >= 0) res.push(p);
                    if ((sp >= 0) !== (sq >= 0)) { var tt = sp / (sp - sq); res.push([p[0] + (q[0] - p[0]) * tt, p[1] + (q[1] - p[1]) * tt]); }
                }
                out = res; if (out.length < 3) break;
            }
            return out;
        }
        function area(p) { var s = 0; for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }
        function centroid(p) { var x = 0, y = 0; p.forEach(function (q) { x += q[0]; y += q[1]; }); return [x / p.length, y / p.length]; }
        function roundedShape(p, c) {
            var sh = new THREE.Shape(), n = p.length;
            function P(i) { return [p[(i + n) % n][0] - c[0], p[(i + n) % n][1] - c[1]]; }
            for (var i = 0; i < n; i++) {
                var a = P(i - 1), b = P(i), d = P(i + 1);
                var l1 = Math.hypot(a[0] - b[0], a[1] - b[1]), l2 = Math.hypot(d[0] - b[0], d[1] - b[1]);
                var r = Math.min(rad, l1 / 2.2, l2 / 2.2);
                var s1 = [b[0] + (a[0] - b[0]) * r / l1, b[1] + (a[1] - b[1]) * r / l1];
                var s2 = [b[0] + (d[0] - b[0]) * r / l2, b[1] + (d[1] - b[1]) * r / l2];
                if (i === 0) sh.moveTo(s1[0], s1[1]); else sh.lineTo(s1[0], s1[1]);
                sh.quadraticCurveTo(b[0], b[1], s2[0], s2[1]);
            }
            sh.closePath(); return sh;
        }

        /* ---- textura de la página ---- */
        var pageTex = new THREE.CanvasTexture(document.createElement('canvas'));
        pageTex.colorSpace = THREE.SRGBColorSpace; pageTex.anisotropy = 4;
        function txt(k, d) { return sec.getAttribute('data-' + k) || d; }
        function drawPage() {
            var dpr = Math.max(1.5, Math.min(window.devicePixelRatio || 1, 2)), c = pageTex.image;
            c.width = Math.round(pw * dpr); c.height = Math.round(ph * dpr);
            var x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, pw, ph);
            var u = pw / (portrait ? 900 : 1400), L = pw * (portrait ? .08 : .06), fam = getComputedStyle(document.body).fontFamily || 'Inter, sans-serif';
            x.textBaseline = 'alphabetic';
            x.font = '500 ' + 11 * u * 1.6 + 'px ' + fam; x.fillStyle = 'rgba(255,255,255,.38)';
            if ('letterSpacing' in x) x.letterSpacing = (.2 * 11 * u * 1.6) + 'px';
            x.fillText(txt('eyebrow', 'ÁREAS DE TRABAJO'), L, ph * .135);
            var fs = Math.min(.078 * pw * (portrait ? 1.7 : 1), .2 * ph);
            if ('letterSpacing' in x) x.letterSpacing = (-.045 * fs) + 'px';
            var g = x.createLinearGradient(0, ph * .2, 0, ph * .55); g.addColorStop(0, '#dcdce0'); g.addColorStop(1, '#bdbdc3');
            x.fillStyle = g; x.font = '500 ' + fs + 'px ' + fam;
            x.fillText(txt('line1', 'Mis áreas,'), L, ph * .31 + fs * .0);
            var l2 = txt('line2', 'en') + ' ';
            x.fillText(l2, L, ph * .31 + fs * .97);
            var w2 = x.measureText(l2).width;
            x.font = 'italic 400 ' + fs * 1.08 + 'px "Instrument Serif", "Times New Roman", serif'; x.fillStyle = '#9a9a9a';
            x.fillText(txt('accent', 'facetas') + '.', L + w2, ph * .31 + fs * .97);
            if ('letterSpacing' in x) x.letterSpacing = '0px';
            x.font = '400 ' + 15 * u * 1.35 + 'px ' + fam; x.fillStyle = 'rgba(255,255,255,.55)';
            x.fillText(txt('sub1', ''), L, ph * .31 + fs * 1.97); x.fillText(txt('sub2', ''), L, ph * .31 + fs * 1.97 + 15 * u * 2);
            x.font = '400 ' + 11 * u * 1.5 + 'px ' + fam; x.fillStyle = 'rgba(255,255,255,.34)';
            x.fillText(txt('foot-l', ''), L, ph * .93);
            x.textAlign = 'right'; x.fillText(txt('foot-r', ''), pw - L, ph * .93); x.textAlign = 'left';
            pageTex.needsUpdate = true;
        }

        /* ---- piezas ---- */
        function glassMat() {
            var m = new THREE.MeshPhysicalMaterial({ color: 0x17171b, roughness: .36, clearcoat: .7, clearcoatRoughness: .12, specularIntensity: .7,
                iridescence: .55, iridescenceIOR: 1.3, iridescenceThicknessRange: [250, 650], envMap: envTex, envMapIntensity: .42 });
            m.userData.uni = { uPtr: { value: new THREE.Vector2(1e5, 1e5) }, uGlow: { value: 0 }, uR: { value: 300 } };
            m.onBeforeCompile = function (sh) {
                sh.uniforms.uPtr = m.userData.uni.uPtr; sh.uniforms.uGlow = m.userData.uni.uGlow; sh.uniforms.uR = m.userData.uni.uR;
                sh.vertexShader = 'varying vec3 vGP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vGP=(modelMatrix*vec4(position,1.)).xyz;');
                sh.fragmentShader = 'varying vec3 vGP; uniform vec2 uPtr; uniform float uGlow; uniform float uR;\n' +
                    sh.fragmentShader.replace('#include <opaque_fragment>', 'float gd=length(vGP.xy-uPtr); outgoingLight+=vec3(.42,.37,.62)*.16*uGlow*exp(-1.6*pow(gd/uR,2.));\n#include <opaque_fragment>');
            };
            return m;
        }
        var shards = CELLS.map(function (cell, i) {
            var g = new THREE.Group(), mat = glassMat();
            var mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
            var print = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ map: pageTex, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }));
            g.add(mesh); g.add(print); slab.add(g);
            var r = (i * 7919 % 97) / 97, r2 = (i * 104729 % 89) / 89;
            return { g: g, mesh: mesh, print: print, mat: mat, c: [0, 0], z: 0, vz: 0, rx: 0, vrx: 0, ry: 0, vry: 0, h: 0,
                tumble: [(r - .5) * 2, (r2 - .5) * 2, ((r + r2) % 1 - .5) * 2], tspeed: 2 + r2 * 1.6, vel: 420 + r * 380, drop: 300 + r2 * 300 };
        });

        function rebuild(t) {
            shards.forEach(function (s, i) {
                var poly = CELLS[i].map(function (k) { return point(k, t); });
                var ins = inset(poly, gap / 2 + bevel);
                if (ins.length < 3) return;
                var c = centroid(ins); s.c = c;
                var shape = roundedShape(ins, c);
                var geo = new THREE.ExtrudeGeometry(shape, { depth: depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 5 });
                s.mesh.geometry.dispose(); s.mesh.geometry = geo;
                var sg = new THREE.ShapeGeometry(shape, 5), p = sg.attributes.position, uv = new Float32Array(p.count * 2);
                for (var k = 0; k < p.count; k++) { uv[k * 2] = (p.getX(k) + c[0] + pw / 2) / pw; uv[k * 2 + 1] = (p.getY(k) + c[1] + ph / 2) / ph; }
                sg.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
                s.print.geometry.dispose(); s.print.geometry = sg;
                s.print.position.z = depth + bevel + .6;
            });
        }

        /* ---- interacción ---- */
        var ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), hover = -1;
        function setPtr(e) {
            var r = cvs.getBoundingClientRect();
            ptr.x = e.clientX - r.left - W / 2; ptr.y = H / 2 - (e.clientY - r.top);
            ndc.set((e.clientX - r.left) / W * 2 - 1, -((e.clientY - r.top) / H) * 2 + 1);
            ptr.in = true;
            var px = (e.clientX - r.left - (W - pw) / 2) / pw, py = (e.clientY - r.top - (H - ph) / 2) / ph;
            ptr.nx = portrait ? py : px; ptr.ny = portrait ? px : py;
        }
        cvs.addEventListener('pointermove', setPtr, { passive: true });
        cvs.addEventListener('pointerleave', function () { ptr.in = false; hover = -1; });
        cvs.addEventListener('pointerdown', setPtr, { passive: true });

        /* ---- estados ---- */
        var state = 'idle', t0 = 0;
        function ease3(x) { return x * x * x; }
        function backOut(x) { var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
        var FLY = .72;
        function open() {
            if (state !== 'idle') return;
            state = 'out'; t0 = performance.now() / 1000; stage.classList.add('is-away'); hover = -1;
            openBtn.hidden = true; openBtn.setAttribute('aria-expanded', 'true');
            setTimeout(function () { view.classList.add('is-on'); backBtn.hidden = false; backBtn.focus({ preventScroll: true }); }, 280);
            setTimeout(function () { state = 'away'; }, (FLY + .3) * 1000);
        }
        function close() {
            if (state !== 'away' && state !== 'out') return;
            view.classList.remove('is-on'); backBtn.hidden = true;
            state = 'in'; t0 = performance.now() / 1000;
            openBtn.setAttribute('aria-expanded', 'false');
            shards.forEach(function (s) { s.g.visible = true; });
            setTimeout(function () { state = 'idle'; stage.classList.remove('is-away'); openBtn.hidden = false; openBtn.focus({ preventScroll: true }); }, (FLY + .3) * 1000);
        }
        openBtn.addEventListener('click', open); backBtn.addEventListener('click', close);
        sec.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

        /* ---- bucle ---- */
        var last = performance.now() / 1000, acc = 0, running = false, visible = true;
        function frame() {
            var now = performance.now() / 1000, dt = Math.min(.05, now - last); last = now; acc += dt;
            var tm = now;
            if (acc > 1 / 45) { acc = 0; rebuild(tm); }

            /* inclinación global */
            var nx = ptr.in ? ptr.x / (W / 2) : 0, ny = ptr.in ? ptr.y / (H / 2) : 0, k = 1 - Math.exp(-dt / .3);
            tilt.y += ((nx * 7 - 1.2) * Math.PI / 180 - tilt.y) * k;
            tilt.x += ((-ny * 5.5 + .8) * Math.PI / 180 - tilt.x) * k;
            slab.rotation.set(tilt.x, tilt.y, 0);
            ptr.glow += ((ptr.in && state === 'idle' ? 1 : 0) - ptr.glow) * (1 - Math.exp(-dt / .25));
            slab.updateMatrixWorld(true);

            /* pieza bajo el puntero */
            if (state === 'idle' && ptr.in) {
                ray.setFromCamera(ndc, camera);
                var hit = ray.intersectObjects(shards.map(function (s) { return s.mesh; }), false)[0];
                hover = hit ? shards.findIndex(function (s) { return s.mesh === hit.object; }) : -1;
            } else hover = -1;

            shards.forEach(function (s, i) {
                var u = s.mat.userData.uni;
                u.uPtr.value.set(ptr.x, ptr.y); u.uGlow.value = ptr.glow; u.uR.value = 300 * S;
                /* muelle */
                var tz = 0, trx = 0, try_ = 0, on = hover === i;
                if (on) {
                    var dx = (ptr.x - s.c[0]) / (pw * .22), dy = (ptr.y - s.c[1]) / (ph * .3);
                    tz = 50 * S; try_ = Math.max(-1, Math.min(1, dx)) * .24; trx = -Math.max(-1, Math.min(1, dy)) * .24;
                }
                var steps = 3, h = dt / steps;
                for (var n = 0; n < steps; n++) {
                    s.vz += (170 * (tz - s.z) - 19 * s.vz) * h; s.z += s.vz * h;
                    s.vrx += (170 * (trx - s.rx) - 19 * s.vrx) * h; s.rx += s.vrx * h;
                    s.vry += (170 * (try_ - s.ry) - 19 * s.vry) * h; s.ry += s.vry * h;
                }
                s.h += ((on ? 1 : 0) - s.h) * (1 - Math.exp(-dt / .18));
                s.mat.iridescence = .55 + .45 * s.h; s.mat.envMapIntensity = .42 * (1 + .9 * s.h);

                /* romper / recomponer */
                var p = 0, el = now - t0, dl = i * .04, ddl = i * .03;
                if (state === 'out') p = ease3(Math.max(0, Math.min(1, (el - dl) / FLY)));
                else if (state === 'away') p = 1;
                else if (state === 'in') p = 1 - backOut(Math.max(0, Math.min(1, (el - ddl) / FLY)));
                var dirx = s.c[0] / (pw / 2) || .01, diry = s.c[1] / (ph / 2);
                var len = Math.hypot(dirx, diry) || 1;
                s.g.position.set(s.c[0] + dirx / len * s.vel * S * p * 1.6, s.c[1] + diry / len * s.vel * S * p * .8 - s.drop * S * p * p, s.z + 600 * S * p);
                s.g.rotation.set(s.rx + s.tumble[0] * s.tspeed * p, s.ry + s.tumble[1] * s.tspeed * p, s.tumble[2] * s.tspeed * .5 * p);
                s.g.visible = state === 'away' ? false : true;
            });
            renderer.render(scene, camera);
        }
        function loop() { if (!running) return; frame(); requestAnimationFrame(loop); }
        function go() { if (running || !visible || document.hidden) return; running = true; last = performance.now() / 1000; requestAnimationFrame(loop); }
        function halt() { running = false; }
        if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; visible ? go() : halt(); }, { rootMargin: '80px' }).observe(stage);
        document.addEventListener('visibilitychange', function () { document.hidden ? halt() : go(); });
        if ('ResizeObserver' in window) new ResizeObserver(function () { layout(); rebuild(performance.now() / 1000); }).observe(stage);
        else window.addEventListener('resize', function () { layout(); rebuild(performance.now() / 1000); });

        var fontsReady = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('500 40px Inter'), document.fonts.load('italic 400 40px "Instrument Serif"')]).catch(function () {}) : Promise.resolve();
        layout(); rebuild(performance.now() / 1000); frame();
        fontsReady.then(function () { drawPage(); });
        redraw = drawPage;
        go();
        reduce.addEventListener && reduce.addEventListener('change', function () { if (reduce.matches) { halt(); sec.classList.add('is-static'); } });
    }
})();
