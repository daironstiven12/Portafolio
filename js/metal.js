/* metal.js — grano sutil sobre superficies oscuras ([data-grain]). Un solo canvas estático por contenedor. */
(function () {
    'use strict';
    var tile = document.createElement('canvas'); tile.width = tile.height = 160;
    var t = tile.getContext('2d'), img = t.createImageData(160, 160);
    for (var i = 0; i < img.data.length; i += 4) { var v = Math.random() * 255 | 0; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
    t.putImageData(img, 0, 0);
    [].slice.call(document.querySelectorAll('[data-grain]')).forEach(function (host) {
        var c = document.createElement('canvas');
        c.className = 'grain-layer'; c.setAttribute('aria-hidden', 'true');
        host.insertBefore(c, host.firstChild);
        function paint() {
            c.width = host.clientWidth; c.height = host.clientHeight;
            var x = c.getContext('2d'); x.fillStyle = x.createPattern(tile, 'repeat'); x.fillRect(0, 0, c.width, c.height);
        }
        paint();
        if ('ResizeObserver' in window) new ResizeObserver(paint).observe(host); else window.addEventListener('resize', paint);
    });
})();
