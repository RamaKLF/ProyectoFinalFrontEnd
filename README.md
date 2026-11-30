# Delta Games

Tienda online de ejemplo que vende los juegos de la saga **Gears of War**. Es un proyecto educativo para practicar HTML semántico, CSS externo, diseño responsivo (Flexbox, Grid y Media Queries), consumo de datos con `fetch`, carrito de compras con `localStorage` y un formulario con Formspree.

## Estructura

- `index.html`: página principal (inicio, catálogo, mapa, reseñas y acceso a contacto).
- `pages/carrito.html`: carrito con edición de cantidades, eliminación, total y compra simulada.
- `pages/contacto.html`: formulario de contacto con validación y envío a Formspree.
- `css/styles.css`: estilos del sitio.
- `data/productos.json`: catálogo de productos consumido con `fetch`.
- `.vscode/settings.json`: configuración de la tienda (moneda, carrito, formulario, mensajes).
- `img/`: portadas de los juegos.
- `js/`:
  - `storage.js`: lectura y escritura en `localStorage`.
  - `productos.js`: carga de `settings.json` y `productos.json` con `fetch`.
  - `funcionesCarrito.js`: lógica del carrito (agregar, cambiar cantidad, eliminar, vaciar, totales).
  - `ui.js`: renderizado de tarjetas y carrito, contador, mensajes y notificaciones.
  - `index.js`, `carrito.js`, `contacto.js`: código de cada página.

## Qué incluye

- Estructura semántica: `header`, `nav`, `main`, `section`, `footer`.
- Lista desordenada de navegación con contador del carrito.
- Productos en cards con **Flexbox** generadas con JavaScript; reseñas con **CSS Grid**; contacto y carrito responsivos con **Media Queries**.
- Carrito persistente en `localStorage`, con contador y total dinámicos.
- Formulario con validación de campos requeridos y formato de correo.
- Accesibilidad y SEO: `alt` en imágenes, navegación por teclado, foco visible, regiones `aria-live` y metaetiquetas.
- Multimedia: portadas como imágenes y un `iframe` de Google Maps.
- Google Fonts: Oswald y Barlow.
- Fondo con degradado sobre imagen en la portada.

## Configurar el formulario (Formspree)

1. Creá una cuenta en https://formspree.io y un nuevo formulario.
2. Copiá su ID (por ejemplo, `xyzabcde`).
3. En `.vscode/settings.json`, reemplazá `TU_ID_AQUI` en `formulario.endpoint`: `https://formspree.io/f/xyzabcde`.
4. Publicá el sitio o abrilo desde un servidor y probá el envío.

## Ejecutar en local

`fetch` y los módulos de JavaScript requieren un servidor: abrí la carpeta con la extensión Live Server de VS Code o ejecutá `python -m http.server` y entrá a `http://localhost:8000`.

## Aviso

Gears of War y sus imágenes pertenecen a sus respectivos propietarios. Los precios, reseñas y datos de la tienda son ficticios y el sitio es solo con fines educativos.
