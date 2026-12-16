# Un nacimiento en casa · Nacimiento Multimedia 4D
## Instalación
Copia la carpeta completa `casa/` a la raíz del repositorio del Nacimiento Multimedia. No sobrescribas los archivos de MindAR ni `card/`. Conserva `modelos/` en la raíz. Prueba con Live Server y publica con GitHub Pages por HTTPS; abre `/casa/` en el móvil. Se necesita Internet para cargar Three.js 0.180.0.
## Modos
- WebXR (Android/navegador y dispositivo compatibles): concede permiso de cámara, apunta al suelo y mueve lentamente el teléfono. Cuando la superficie horizontal sea estable, el conjunto se coloca automáticamente (unos 850 ms). Si existe local-floor se filtra la altura; sin dicha referencia se estima una superficie por debajo del visor, que puede ser otra superficie horizontal. Puedes girar, cambiar tamaño o recolocar cuando el navegador permita DOM overlay. El anclaje se conserva durante la sesión; no se promete persistencia entre sesiones.
- iOS/iPadOS compatible: Safari ofrece AR Quick Look. Se abre directamente `nacimiento.usdz`, preparado para la composición completa. `NacimientoMini.glb` se usa en las vistas 3D y WebXR.
- PC u otro navegador: vista 3D con rotación/zoom, sin cámara de realidad aumentada.
- Compartir enlace permite llevar la experiencia a casa. No se requiere marcador físico.
## Modelos de los estudiantes
Se conservan como respaldo los GLB individuales de `../modelos/`. Si no existen o son cubos provisionales, se muestran las figuras geométricas hasta que puedan reemplazarse.
## Archivos
index.html: estructura; styles.css: diseño; app.js: escena nativa, GLB completo, WebXR, Quick Look y enlace; nacimiento.usdz: modelo preparado para iOS; NacimientoMini.glb: modelo principal para 3D y Android.
## Modelo completo actualizado
`NacimientoMini.glb` es el modelo principal usado en la vista 3D y en WebXR. Si no puede cargarse, se mantiene el pesebre geométrico como respaldo. En iOS/iPadOS, `nacimiento.usdz` se abre directamente con Quick Look sin convertir la escena en el navegador. La experiencia Cardboard carga el mismo GLB desde `../casa/NacimientoMini.glb`.
