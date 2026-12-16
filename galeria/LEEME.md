# Personajes en Tamaño Real

La galería está separada en `index.html`, `styles.css` y `app.js`.

## Agregar las fotografías

Coloca las fotos dentro de la carpeta `marcadores/`, ubicada en la raíz del proyecto. El nombre base debe coincidir con el modelo GLB correspondiente. Se admiten `.webp`, `.png`, `.jpg` y `.jpeg`, en ese orden de preferencia.

Nombres esperados:

`bosco`, `juan`, `mariaauxiliadora`, `pastor`, `aprendiz`, `estudiante`, `artesano`, `buey`, `burro`, `maria`, `jose`, `jesus`, `angel`, `baltasar`, `gaspar` y `melchor`.

Ejemplos: `marcadores/bosco.webp`, `marcadores/maria.png`, `marcadores/jesus.jpg`.

No es necesario modificar el HTML ni JavaScript al subir las fotos. Si una imagen todavía no existe, la galería muestra automáticamente una ficha provisional.

## Realidad aumentada individual

Cada ficha enlaza a `ar.html?personaje=nombre`. La escena carga únicamente el modelo correspondiente desde `nacimiento/modelos/`, lo ajusta a tamaño real aproximado y ofrece:

- vista 3D con rotación;
- colocación sobre el suelo mediante WebXR en Android compatible;
- conversión a USDZ para AR Quick Look en iPhone y iPad;
- controles para recolocar, girar y ajustar el tamaño.

La realidad aumentada necesita HTTPS y conexión a Internet para cargar Three.js desde el CDN.
