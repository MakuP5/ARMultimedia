# Un nacimiento en casa · Nacimiento Multimedia 4D
## Instalación
Copia la carpeta completa `casa/` a la raíz del repositorio del Nacimiento Multimedia. No sobrescribas los archivos de MindAR ni `card/`. Conserva `modelos/` en la raíz. Prueba con Live Server y publica con GitHub Pages por HTTPS; abre `/casa/` en el móvil. Se necesita Internet para cargar Three.js 0.180.0.
## Modos
- WebXR (Android/navegador compatible): carga `Nacimiento_Sarria_AR.glb` y permite colocarlo sobre una superficie.
- iOS/iPadOS: usa `Nacimiento_Sarria_AR.usdz` directamente con AR Quick Look.
- Cardboard: carga el mismo `Nacimiento_Sarria_AR.glb` desde la carpeta `casa/`.
- PC u otro navegador: muestra el modelo en 3D con rotación y zoom.
## Archivos principales
- `casa/Nacimiento_Sarria_AR.glb`: modelo completo para 3D, WebXR y Cardboard.
- `casa/Nacimiento_Sarria_AR.usdz`: modelo completo preparado para iPhone y iPad.

El modelo contiene la composición y sus texturas definitivas, por lo que reemplaza las cargas independientes de los personajes para evitar que se pierdan materiales o texturas.
