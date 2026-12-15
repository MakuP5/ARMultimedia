# Nacimiento Multimedia 4D · Cardboard

Carpeta independiente del proyecto MindAR. Copiar `card/` a la raíz del sitio existente sin modificar los archivos de realidad aumentada. Abrir `card/index.html` con Live Server o desde la URL de GitHub Pages terminada en `/card/`.

- index.html: interfaz y carga de Three.js 0.180.0 desde CDN.
- styles.css: interfaz adaptable, división estéreo y aviso de rotación.
- app.js: escena, personajes geométricos, animación, sensores, controles y render.
- Internet es necesario para cargar Three.js.
- PC: arrastrar para mirar. Cardboard: autorizar los sensores, girar el móvil a horizontal y centrar mirando al frente antes de introducirlo en el visor.
- La vista estéreo manual no necesita WebXR; el botón WebXR es opcional para un visor compatible.
- La pantalla completa y el bloqueo de orientación dependen del navegador. Si no están disponibles, girar el teléfono manualmente y elegir pantalla completa cuando sea posible.
- Es una vista 3DoF (orientación, sin desplazamiento físico) con dos imágenes y separación de ojos de 64 mm. No incluye calibración óptica específica ni corrección de distorsión de lentes. Probar primero unos segundos fuera del visor.
- Los personajes se encuentran agrupados en la sección 3 de app.js. Se usan exclusivamente primitivas; no hay GLB ni audio.
- Validación: sintaxis JS y ejecución de la construcción de escena y lógica con Three.js r180 y un renderizador/DOM simulado. No se ha probado en un dispositivo o navegador real.
