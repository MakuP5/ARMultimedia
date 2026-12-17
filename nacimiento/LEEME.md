# Nacimiento Multimedia 4D — WebAR

## Sustituir los cubos
Cada GLB de modelos/ contiene un cubo de color con animación de rotación. Sustituye el archivo por el GLB definitivo con el mismo nombre exacto, sin modificar el índice ni el HTML. Recarga la página. Los modelos se cargan cuando se detecta el marcador; si fallan, aparece un cubo de reserva. Se reproduce en bucle el primer clip de animación incorporado en el GLB. Se aplica un ajuste automático inicial de escala y centrado sobre el marcador, por lo que pueden requerirse ajustes según orientación y animación de los modelos recibidos.

## Correspondencia
| Índice | Personaje | Modelo |
|---:|---|---|
|0|Don Bosco|bosco.glb|
|1|Juan Cagliero|juan.glb|
|2|María Auxiliadora|mariaauxiliadora.glb|
|3|Pastor de Belén|pastor.glb|
|4|Joven aprendiz|aprendiz.glb|
|5|Estudiante utrerano|estudiante.glb|
|6|Artesano utrerano|artesano.glb|
|7|Buey|buey.glb|
|8|Burro|burro.glb|
|9|Banderas|banderas.glb|
|10|Virgen María|maria.glb|
|11|San José|JoséOp.glb|
|12|Niño Jesús|Niño_Jesús.glb|
|13|Ángel anunciador|angel.glb|
|14|Melchor|melchor.glb|
|15|Gaspar|gaspar.glb|
|16|Baltasar|baltasar.glb|

## Ejecutar
Abre con Live Server en localhost o publica todos los archivos en GitHub Pages (HTTPS para cámara móvil). Requiere Internet para A-Frame y MindAR. Pulsa Iniciar, autoriza cámara y apunta a cada figura. Hasta cuatro marcadores simultáneos; para equipos lentos reduce maxTrack a 1 o 2. El archivo .mind original no fue modificado. No se incluyen audios todavía. No se ha probado con una cámara física.

## Ajuste de modelos
Exporta GLB 2.0 con texturas y animaciones embebidas, preferiblemente sin compresiones que requieran decodificadores adicionales, con el personaje vertical en eje Y y frontal hacia +Z. No entregues recursos externos. Si hace falta, añade data-fit="0.7" al anclaje en index.html para alterar el tamaño relativo (por defecto 0.65).
