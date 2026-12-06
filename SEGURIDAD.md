# Seguridad del portafolio

Este documento resume las medidas aplicadas, lo que queda fuera del repositorio
público y los límites reales de un sitio estático alojado en GitHub Pages.

## Modelo de despliegue

- El sitio es **HTML, CSS y JavaScript puro**: no hay backend, base de datos,
  proceso de build ni dependencias de npm en producción.
- GitHub Pages publica únicamente el artefacto generado por
  `.github/workflows/static.yml`. Ese artefacto **excluye**:
  - `.git/` y `.github/`
  - `internal/` (fuente del CV y fotografía usada para generarlo)
  - `scripts/` (validadores y utilidades internas)
  - `README.md`, `SEGURIDAD.md` y el directorio temporal `_site/`
- Se eliminó el workflow duplicado de Jekyll, que publicaba el repositorio
  completo y habría incluido `internal/`.
- `robots.txt` permite la indexación del sitio público; `internal/` no se
  publica, por lo que no es accesible desde la web.

## Controles aplicados

### CSP y cabeceras

`index.html` declara una Content Security Policy mediante `<meta>`:

```text
default-src 'self'; base-uri 'self'; object-src 'none';
script-src 'self'; script-src-attr 'none';
style-src 'self' https://fonts.googleapis.com https://cdn.jsdelivr.net;
font-src 'self' https://fonts.gstatic.com https://cdn.jsdelivr.net;
img-src 'self'; connect-src 'self'; media-src 'self';
frame-src 'none'; form-action 'none'; upgrade-insecure-requests
```

- No se usan `<script>` inline, atributos `style=""` ni manejadores `onclick`
  en el HTML. Los estilos que cambian en tiempo de ejecución se aplican desde
  archivos JavaScript del propio sitio.
- Las animaciones y utilidades externas se sirven desde el propio repositorio.
- `form-action 'none'` es intencional: el formulario **no envía datos a ningún
  servidor**. Solo prepara un `mailto:` en el cliente y el usuario decide si
  abre su aplicación de correo.
- `<meta name="referrer" content="no-referrer">` evita filtrar la URL de origen.

### Enlaces externos

- Todos los enlaces que abren una pestaña nueva llevan
  `rel="noopener noreferrer"` y `target="_blank"`.
- Los enlaces de proyectos usan el mismo patrón, incluidos los generados desde
  `js/data.js` y el modal de detalle.

### Secretos y datos personales

- No hay claves de API, tokens, contraseñas ni archivos `.env` en el
  repositorio.
- En la interfaz de contacto el correo se muestra solo como nombre de usuario;
  no se imprime la URL, la ruta del CV ni la dirección completa como texto
  visible. El enlace `mailto:` sigue siendo necesario para que el botón
  funcione.
- El CV descargable es un PDF público: el nombre aleatorio
  `assets/cv-nlp6qzdx.pdf` reduce la exposición accidental, pero **no lo
  convierte en privado**. Cualquiera que conozca la URL puede descargarlo.
- La fuente HTML del CV y la fotografía usada para generarlo viven en
  `internal/` y no forman parte del artefacto desplegado.

### Validaciones automatizadas

- `scripts/validate.js` revisa estructura, CSP, referencias locales,
  `rel="noopener"`, ausencia de secretos y sintaxis de los JavaScript.
- `scripts/check-i18n.js` falla si una clave usada en el HTML o en los datos no
  existe en español e inglés.
- `.github/workflows/ci.yml` ejecuta `node --check`, `validate.js` y
  `check-i18n.js` en cada push y pull request.

## Límites conocidos

- **GitHub Pages no permite cabeceras HTTP propias.** Por eso no se pueden
  aplicar `X-Content-Type-Options`, `Permissions-Policy`, `X-Frame-Options`,
  HSTS ni `frame-ancestors` desde este repositorio. `frame-ancestors` tampoco
  es válido dentro de `<meta>`.
- Si el sitio se migra a un proveedor con control de cabeceras, se recomienda
  añadir al menos:
  - `Content-Security-Policy` como cabecera real, incluyendo
    `frame-ancestors 'none'`.
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: no-referrer`
  - `Permissions-Policy` restrictiva.
- La CSP actual permite Google Fonts y Remixicon desde CDN por compatibilidad
  visual. Se puede endurecer sirviendo esos recursos localmente.
- Ninguna medida estática convierte el sitio en «seguro al 100 %»; reduce la
  superficie de ataque y evita errores comunes.

## Revisión rápida antes de publicar

```bash
node scripts/validate.js
node scripts/check-i18n.js
for file in js/*.js scripts/*.js; do node --check "$file"; done
git status --short
```

Comprobar que el artefacto de GitHub Actions (`_site`) no contiene
`internal/`, `scripts/` ni archivos `.env`.
