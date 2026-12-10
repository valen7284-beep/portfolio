# Portfolio · Valentina Araya Funes

Sitio programado a mano (HTML, CSS y JavaScript, sin herramientas extra), igual a los diseños de Canva: versión de computadora (9 páginas) y de celular (12 páginas).

## Qué hay en cada carpeta

| Carpeta / archivo | Qué contiene |
|---|---|
| `index.html` | Todos los **textos y enlaces**. Cada sección empieza con un comentario, por ejemplo `<!-- ===== SOBRE MÍ ===== -->`. Primero está la versión de computadora y después la de celular. |
| `css/estilos.css` | **Colores, fuentes, animaciones y posición** de cada texto. Los colores están arriba de todo, en `:root`. |
| `js/main.js` | Animaciones, carruseles, videos y pantalla de carga. La lista de videos está al principio (`VIDEOS`). |
| `fondos/` | El dibujo de cada página (formas, barras, fotos, íconos), en SVG. `d1.svg` a `d9.svg` son de computadora y `m1.svg` a `m12.svg`, de celular. |
| `media/` | Videos, portadas de los videos, imágenes del carrusel y tu CV. |
| `fuentes/` | Poppins y Arimo, las tipografías del diseño. |

## Cambios frecuentes

- **Cambiar un texto:** búscalo en `index.html` y cámbialo. Está dos veces (computadora y celular): cámbialo en las dos.
- **Cambiar un enlace:** busca `href="..."` en `index.html`.
- **Cambiar tu CV:** reemplaza `media/Valentina-Araya-CV.pdf` por el nuevo, con el mismo nombre.
- **Cambiar un video:** reemplaza `media/video-1.mp4` (o 2 o 3) y su portada `poster-1.jpg`, con el mismo nombre.
- **Cambiar las imágenes del carrusel (celular):** reemplaza `media/marca-1.webp`, `marca-2.webp` o `marca-3.webp`. Pueden ser `.jpg` si cambias también el nombre en `index.html`.
- **Cambiar un color:** edita las variables de `:root` en `css/estilos.css`.
- **Mover un texto:** en `css/estilos.css`, busca su clase (por ejemplo `.d2-4`) y cambia `left` o `top` (en % de la sección).

## Ver el sitio en tu computadora

Si abres `index.html` con doble clic, se ve, pero algunas animaciones de los fondos no funcionan sin un servidor. En GitHub Pages se ve completo.

## Publicarlo en GitHub Pages (gratis)

1. Entra a github.com e inicia sesión (o crea una cuenta).
2. Arriba a la derecha: **+ → New repository**.
3. En **Repository name** escribe `TU-USUARIO.github.io` (con tu nombre de usuario exacto). Déjalo **Public** y haz clic en **Create repository**.
4. En la página del repositorio, haz clic en **uploading an existing file**.
5. Arrastra **todo el contenido** de esta carpeta (los archivos y las carpetas `css`, `js`, `fondos`, `fuentes` y `media`), no la carpeta entera ni el zip.
6. Abajo, haz clic en **Commit changes** y espera a que termine de subir.
7. Ve a **Settings → Pages**. En **Source** elige **Deploy from a branch**, rama **main** y carpeta **/(root)**, y guarda.
8. En uno o dos minutos tu portfolio está en **https://TU-USUARIO.github.io**.

Para actualizarlo más adelante: entra al repositorio, **Add file → Upload files**, arrastra los archivos nuevos (reemplazan a los anteriores) y **Commit changes**.
