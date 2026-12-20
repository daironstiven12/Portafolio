#!/usr/bin/env node
/* ==========================================================================
   check-i18n.js — Verifica que todas las claves usadas por el sitio existan
   en español e inglés dentro de js/i18n.js.
   Uso: node scripts/check-i18n.js
   Falla (exit 1) si encuentra una clave ausente o una traducción vacía.
   ========================================================================== */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function read(file) {
    return fs.readFileSync(path.join(ROOT, file), 'utf8');
}

/* --- Cargar el diccionario con un DOM mínimo de mentira --- */
function loadTranslations() {
    const store = {};
    global.window = global;
    global.localStorage = {
        getItem(key) { return store[key] || null; },
        setItem(key, value) { store[key] = String(value); }
    };
    Object.defineProperty(global, 'navigator', {
        value: { language: 'es' },
        configurable: true
    });
    global.document = {
        readyState: 'complete',
        documentElement: { lang: '' },
        addEventListener() {},
        dispatchEvent() {},
        querySelector() { return null; },
        querySelectorAll() { return []; }
    };
    global.CustomEvent = function CustomEvent(type) { this.type = type; };
    delete require.cache[require.resolve(path.join(ROOT, 'js/i18n.js'))];
    require(path.join(ROOT, 'js/i18n.js'));
    return window.I18N.TRANSLATIONS;
}

/* --- Cargar los datos reales del sitio --- */
function loadSite() {
    global.window = global;
    delete require.cache[require.resolve(path.join(ROOT, 'js/data.js'))];
    require(path.join(ROOT, 'js/data.js'));
    return window.SITE || {};
}

function add(map, key, source) {
    if (!key) return;
    if (!map[key]) map[key] = new Set();
    map[key].add(source);
}

function addIf(map, key, value, source) {
    if (value === undefined || value === null) return;
    if (typeof value === 'string' && value.trim() === '') return;
    if (Array.isArray(value) && value.length === 0) return;
    add(map, key, source);
}

function isFilled(value) {
    if (value === undefined || value === null) return false;
    if (typeof value === 'string') return value.trim() !== '';
    if (Array.isArray(value)) return value.length > 0 && value.every(isFilled);
    return true;
}

function collectStatic(keys) {
    const html = read('index.html');
    const re = /data-i18n="([^"]+)"/g;
    let match;
    while ((match = re.exec(html))) {
        // Un mismo atributo puede llevar varias claves separadas por «|»
        // (se emparejan con data-i18n-attr en js/i18n.js).
        match[1].split('|').forEach((key) => add(keys, key.trim(), 'index.html'));
    }
}

function collectJsLiterals(keys) {
    const files = fs.readdirSync(path.join(ROOT, 'js'))
        .filter((file) => file.endsWith('.js') && file !== 'i18n.js');

    files.forEach((file) => {
        const code = read(path.join('js', file));
        const patterns = [
            /\bt\('([^']+)'/g,
            /\bt\("([^"]+)"/g,
            /\blocalized\('([^']+)'/g,
            /\blocalized\("([^"]+)"/g
        ];
        patterns.forEach((re) => {
            let match;
            while ((match = re.exec(code))) {
                const key = match[1];
                if (key.includes('+') || key.includes('${') || key.endsWith('.')) continue;
                add(keys, key, `js/${file}`);
            }
        });

        // El mapa de grupos de herramientas vive como objeto literal.
        const groupRe = /'([^']+)':\s*'(tools\.group\.[^']+)'/g;
        let group;
        while ((group = groupRe.exec(code))) add(keys, group[2], `js/${file}`);
    });

    // Claves que se pasan como propiedad y se leen con t(a.key).
    const legend = read('js/hero-3d.js');
    const legendRe = /key:\s*'(hero\.legend\.[^']+)'/g;
    let key;
    while ((key = legendRe.exec(legend))) add(keys, key[1], 'js/hero-3d.js');
}

function collectData(keys) {
    const site = loadSite();

    (site.projects || []).forEach((p, i) => {
        if (!p) return;
        const base = 'project.' + (p.id || i);
        addIf(keys, base + '.title', p.title, 'js/data.js');
        addIf(keys, base + '.desc', p.description, 'js/data.js');
        addIf(keys, base + '.category', p.category, 'js/data.js');
        addIf(keys, base + '.status', p.status, 'js/data.js');
        addIf(keys, base + '.context', p.context, 'js/data.js');
    });

    (site.areas || []).forEach((a) => {
        if (!a || !a.id) return;
        const base = 'area.' + a.id;
        addIf(keys, base + '.title', a.title, 'js/data.js');
        addIf(keys, base + '.desc', a.description, 'js/data.js');
        addIf(keys, base + '.items', a.items, 'js/data.js');
        addIf(keys, base + '.note', a.note, 'js/data.js');
    });

    (site.timeline || []).forEach((tl, i) => {
        if (!tl) return;
        const base = 'timeline.' + i;
        addIf(keys, base + '.title', tl.title, 'js/data.js');
        addIf(keys, base + '.org', tl.org, 'js/data.js');
        addIf(keys, base + '.period', tl.period, 'js/data.js');
        addIf(keys, base + '.desc', tl.description, 'js/data.js');
        addIf(keys, 'timeline.type.' + (tl.type || 'proyecto'), tl.type || 'proyecto', 'js/data.js');
    });

    (site.certificates || []).forEach((c, i) => {
        if (!c) return;
        const base = 'cert.' + i;
        addIf(keys, base + '.title', c.title, 'js/data.js');
        addIf(keys, base + '.institution', c.institution, 'js/data.js');
        addIf(keys, base + '.date', c.date, 'js/data.js');
        addIf(keys, base + '.desc', c.description, 'js/data.js');
    });

    (site.tools || []).forEach((group) => {
        if (!group) return;
        (group.items || []).forEach((it) => {
            if (!it || !it.key) return;
            const tkey = it.tkey || it.key;
            addIf(keys, 'tool.' + tkey, it.name, 'js/data.js');
            addIf(keys, 'tool.' + tkey + '.desc', it.desc, 'js/data.js');
        });
    });
}

function main() {
    const translations = loadTranslations();
    const used = {};
    collectStatic(used);
    collectJsLiterals(used);
    collectData(used);

    const missing = [];
    Object.keys(used).sort().forEach((key) => {
        const entry = translations[key];
        if (!entry) {
            missing.push({ key, reason: 'no existe', sources: [...used[key]] });
            return;
        }
        if (!isFilled(entry.es)) {
            missing.push({ key, reason: 'falta ES', sources: [...used[key]] });
        }
        if (!isFilled(entry.en)) {
            missing.push({ key, reason: 'falta EN', sources: [...used[key]] });
        }
    });

    // Claves declaradas pero con algún idioma vacío también son un error.
    Object.keys(translations).sort().forEach((key) => {
        const entry = translations[key];
        if (!entry || typeof entry !== 'object') {
            missing.push({ key, reason: 'entrada inválida', sources: ['js/i18n.js'] });
            return;
        }
        if (!isFilled(entry.es)) {
            missing.push({ key, reason: 'ES vacío', sources: ['js/i18n.js'] });
        }
        if (!isFilled(entry.en)) {
            missing.push({ key, reason: 'EN vacío', sources: ['js/i18n.js'] });
        }
    });

    const unique = new Map();
    missing.forEach((item) => {
        const id = item.key + '|' + item.reason;
        if (!unique.has(id)) unique.set(id, item);
    });

    if (unique.size) {
        console.error('✖ i18n: ' + unique.size + ' problema(s)\n');
        [...unique.values()].forEach((item) => {
            console.error('  ' + item.key + ' — ' + item.reason);
            console.error('    usada en: ' + item.sources.join(', '));
        });
        process.exit(1);
    }

    console.log('✓ i18n: ' + Object.keys(used).length + ' claves usadas, ES/EN completos.');
}

main();
