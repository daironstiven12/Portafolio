# Portafolio.Ds — Dairon Orejuela

Portafolio web estático. **HTML + CSS + JavaScript puro**, sin frameworks ni
pasos de compilación: se abre directo en el navegador o con cualquier servidor
estático (GitHub Pages, Netlify, Vercel…).

## Estructura

```
index.html          Página única: CSP, SEO, secciones, loader y diálogos
robots.txt          Permite indexación
css/tokens.css      Sistema de diseño: color, tipografía, espaciado, temas
css/main.css        Estilos de componentes + responsive + impresión
css/components.css  Componentes de contenido dinámico
css/motion.css      Animaciones, hero 3D, panel de IA y herramientas
css/loader.css      Pantalla de carga de marca
js/theme-init.js    Aplica el tema antes del primer pintado
js/i18n.js          Diccionario ES/EN y cambio de idioma sin recargar
js/data.js          ← ÚNICO archivo que necesitas editar para cambiar contenido
js/loader.js        Pantalla de carga (entrada y transición a proyectos)
js/main.js          Renderizado, menú, tema, formulario, filtros y traducción
js/ai-flow.js       Revelado secuencial del flujo de depuración con IA
js/hero-3d.js       Titular rotativo y red neuronal 3D
js/hero-stats.js    Estadísticas del hero
scripts/            Validadores y utilidades internas (no se publican)
internal/           Fuente del CV y fotografía original (no se publican)
assets/             Favicon, imágenes, logos, capturas y CV público
Certificado-Imag/   Escaneados de los certificados
```

## Cómo verlo

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Cómo editar el contenido

Todo lo repetible vive en **`js/data.js`**. No hace falta tocar HTML ni CSS.

| Qué | Dónde |
| --- | --- |
| Foto de perfil | `profile.photo` |
| GitHub / LinkedIn / correo | `links` (con `labelKey` y `handle` para mostrar solo el usuario) |
| Áreas de especialización | `areas` |
| Proyectos (demo, vista previa, imagen, año) | `projects` |
| Certificados | `certificates` |
| Herramientas | `tools` |
| Formación y trayectoria | `timeline` |

Reglas del archivo:

- Campo vacío `""` ⇒ simplemente no se muestra (sin placeholders falsos).
- Array vacío ⇒ la sección completa se oculta **y desaparece del menú**.
- **No rellenes datos que no estén verificados.** Se prefiere el hueco honesto
  antes que contenido inventado.

### Proyectos

Cada entrada de `projects` genera una tarjeta con preview, contexto, tecnologías
y acciones:

- `demoUrl` ⇒ la preview y la tarjeta abren el despliegue principal. El sitio
  se abre en una pestaña nueva con la pantalla de carga de marca.
- `previewUrl` ⇒ botón secundario **Vista previa del despliegue**. Se usa
  cuando el mismo proyecto tiene un segundo despliegue verificado.
- `previewAltUrl` ⇒ botón **Otra versión**, para un tercer despliegue del mismo
  proyecto. No crea una tarjeta duplicada.
- `image` ⇒ captura real en `assets/projects/*.jpg` (las nuevas, **1280×800**;
  las anteriores conservan 1200×750). Si está vacía
  se dibuja una placa tipográfica con `previewIcon`.
- `context` ⇒ etiqueta sobre la preview (p. ej. *Hackathon Chocó*).
- **Sin `demoUrl` no se pinta ningún botón ni es enlace la tarjeta.**
- La sección no muestra botones de repositorio: el código no forma parte de la
  experiencia pública. GitHub está en `links`.

Proyectos con despliegue verificado:

| Proyecto | Despliegue principal |
| --- | --- |
| Web Contenedor V2 | `https://web-contenedor-v2.vercel.app/` |
| AtratoCentinela AI | `https://hackathon-choc-quibd.vercel.app/` |
| Dedicación Eterna | `https://dedicacioneterna.netlify.app/` (+ `previewUrl`) |
| CAVALTEC | `https://cavaltec-frontend.vercel.app/` (+ `previewUrl`) |
| ViajeFamilia | `https://unique-truffle-ec8dc3.netlify.app/` |
| Tirso & Evarista | `https://tiny-tarsier-76837c.netlify.app/` |
| Aula Digital | `https://symphonious-salamander-28bf03.netlify.app/` |
| BINOVA IA | `https://binova-ia.netlify.app/` (+ `previewUrl`) |
| Py-lógica | `https://thunderous-kitten-3bb002.netlify.app/` (+ `previewUrl`) |
| Barbería Jacob | `https://barberiajacob.vercel.app/` |
| Ingenio Digital | `https://ingenio-digital-dsjb.vercel.app/` |
| Emergencias Quibdó | `https://venerable-croissant-b45f45.netlify.app/` |
| Sistema de Asistencia Universitaria | `https://asistencia-utch-dsbj.vercel.app/` (+ `previewUrl` y `previewAltUrl`) |
| Sistema de Inventario y Ventas | `https://panaderia-la-reina-phi.vercel.app/` |

English Bot y El Mundo de las Vocales no tienen web desplegada, así que sus
tarjetas no enlazan fuera del portafolio.

## Idioma

- El botón **ES/EN** está en la cabecera y en el menú móvil. Cambia el idioma
  sin recargar, guarda la elección en `localStorage.lang` y actualiza
  `<html lang>`.
- Toda la interfaz y el contenido generado desde `data.js` pasan por
  `js/i18n.js`: proyectos, áreas, herramientas, trayectoria, certificados,
  formulario, pie y paneles nuevos.
- Si falta una clave, se usa el texto en español; el aviso por consola solo
  aparece en desarrollo.
- `node scripts/check-i18n.js` falla si una clave usada en HTML, JavaScript o
  los datos no existe en ES y EN.

## Pantalla de carga

Al entrar, al cambiar de idioma y al abrir un proyecto en una pestaña nueva se
muestra `#page-loader`: el monograma «D», el punto azul y un arco girando.
Respeta `prefers-reduced-motion` y se oculta sin JavaScript.

API pública: `window.PageLoader.show()`, `.hide()`, `.navigate(url)` y
`.whenReady(cb)`.

## Tema claro/oscuro

`css/tokens.css` define el tema oscuro en `:root` y el claro en `.light-theme`.
La elección se guarda en `localStorage.theme` y se aplica antes del primer
pintado desde `js/theme-init.js`, cargado en `<head>`. No puede ser un script en
línea porque la CSP exige `script-src 'self'`.

## Seguridad y despliegue

- La CSP está en `<meta>`: `script-src 'self'`, `object-src 'none'`,
  `frame-src 'none'`, `form-action 'none'`, `img-src 'self'`, etc.
- El formulario no envía datos a ningún servidor: prepara un `mailto:` y el
  usuario decide si abre su aplicación de correo.
- Los enlaces externos llevan `rel="noopener noreferrer"`.
- `.github/workflows/static.yml` publica solo el sitio: excluye `internal/`,
  `scripts/`, `.github/`, `README.md` y `SEGURIDAD.md`.
- El workflow duplicado de Jekyll fue eliminado para no publicar el repositorio
  completo.
- El CV público tiene nombre aleatorio, pero sigue siendo un PDF descargable
  por cualquiera que conozca la URL. Los detalles y los límites de GitHub Pages
  están en **[SEGURIDAD.md](SEGURIDAD.md)**.

## Validaciones

```bash
node scripts/validate.js
node scripts/check-i18n.js
for file in js/*.js scripts/*.js; do node --check "$file"; done
```

El CI (`.github/workflows/ci.yml`) ejecuta esas mismas comprobaciones en cada
push y pull request.
