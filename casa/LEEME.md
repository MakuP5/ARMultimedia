# Un nacimiento en casa · Nacimiento Multimedia 4D
## Instalación
Copia la carpeta completa `casa/` a la raíz del repositorio del Nacimiento Multimedia. No sobrescribas los archivos de MindAR ni `card/`. Conserva `modelos/` en la raíz. Prueba con Live Server y publica con GitHub Pages por HTTPS; abre `/casa/` en el móvil. Se necesita Internet para cargar Three.js 0.180.0.
## Modos
- WebXR (Android/navegador y dispositivo compatibles): concede permiso de cámara, apunta al suelo y mueve lentamente el teléfono. Cuando la superficie horizontal sea estable, el conjunto se coloca automáticamente (unos 850 ms). Si existe local-floor se filtra la altura; sin dicha referencia se estima una superficie por debajo del visor, que puede ser otra superficie horizontal. Puedes girar, cambiar tamaño o recolocar cuando el navegador permita DOM overlay. El anclaje se conserva durante la sesión; no se promete persistencia entre sesiones.
- iOS/iPadOS compatible: Safari ofrece AR Quick Look. Se incluye `nacimiento.usdz` de la composición geométrica. Cuando existen modelos definitivos, se intenta exportar la composición en tiempo de ejecución: pulsar Preparar y después Abrir. La conversión USDZ es estática, no conserva los clips; ciertos materiales, texturas y modelos con esqueleto pueden requerir un USDZ preparado específicamente. Si falla, se ofrece el USDZ geométrico.
- PC u otro navegador: vista 3D con rotación/zoom, sin cámara de realidad aumentada.
- Compartir enlace permite llevar la experiencia a casa. No se requiere marcador físico.
## Modelos de los estudiantes
Se leen automáticamente de `../modelos/`. Si un GLB no existe, no carga o conserva el generador «cubo provisional» del proyecto MindAR, se utiliza su figura nativa. Sustituir los GLB con los mismos nombres: jesus.glb, maria.glb, jose.glb, bosco.glb, mariaauxiliadora.glb, buey.glb, burro.glb, artesano.glb.
GLB 2.0 con texturas embebidas (sin Draco/KTX2 salvo que se añadan sus decodificadores), Y arriba y +Z frontal. Se reproduce el primer clip con Three.js. Se ajusta el tamaño según los límites iniciales de cada personaje (tabla slots de app.js); conviene revisar modelos y animaciones definitivos para evitar intersecciones.
La base mide aproximadamente 1,26 m de ancho en la colocación inicial. El tamaño en WebXR puede cambiarse con el control de escala. En Quick Look se regula con los controles del sistema.
## Archivos
index.html: estructura; styles.css: diseño; app.js: escena nativa, GLB, WebXR, Quick Look, vista 3D y enlace; nacimiento.usdz: alternativa inicial para iOS.
## Validación
Sintaxis JS, construcción geométrica y lógica WebXR simulada (orientación horizontal, colocación, giro, escala, recolocación y salida), y generación/estructura del USDZ con Three.js r180. No se ha realizado una prueba física de cámara, navegador o Quick Look en un dispositivo real.
