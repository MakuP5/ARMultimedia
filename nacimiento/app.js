"use strict";

const $ = id => document.getElementById(id);
const scene = $("escena");
const targets = [...scene.querySelectorAll("[mindar-image-target]")];
const visible = new Set();
const mixers = new Map();
let system, state = "idle", timer;

// A-frame still owns tracking; render only animation clips of visible GLBs.
function animate(now) {
  for (const [anchor, m] of mixers) {
    if (visible.has(anchor)) m.mixer.update(Math.min((now - m.last) / 1000, 0.1));
    m.last = now;
  }
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);

function updateHUD() {
  $("personaje").textContent = [...visible].map(a => a.dataset.nombre).join(" · ") || "Sin personaje detectado";
  if (state === "running") $("estado").textContent = visible.size ? "Personaje reconocido" : "Buscando figuras…";
}

// Ajustar la escala sin depender de las unidades de exportación del alumno.
function fitModel(anchor, holder, model, mesh) {
  const THREE = AFRAME.THREE;
  const parent = mesh.parent;
  // Calcular los límites en coordenadas locales, independientes del tracking.
  parent.remove(mesh);
  let box;
  try {
    mesh.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(mesh);
  } finally { parent.add(mesh); }
  if (box.isEmpty()) return;
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const max = Math.max(size.x, size.y, size.z);
  if (!Number.isFinite(max) || max <= 0) return;
  const fit = Number(anchor.dataset.fit) || 0.65;
  const scale = fit / max;
  holder.setAttribute("scale", {x:scale, y:scale, z:scale});
  model.setAttribute("position", {x:-center.x, y:-center.y, z:-box.min.z});
}

function prepareTarget(anchor) {
  // Respaldo visible mientras se carga el GLB, o si no se consigue abrir.
  const cube = document.createElement("a-box");
  cube.setAttribute("position", "0 0 0.22");
  cube.setAttribute("width", "0.30"); cube.setAttribute("height", "0.30"); cube.setAttribute("depth", "0.30");
  cube.setAttribute("color", anchor.dataset.color);
  cube.setAttribute("animation", "property: rotation; from: 15 0 15; to: 15 360 15; dur: 4000; loop: true; easing: linear");
  anchor.appendChild(cube);

  const holder = document.createElement("a-entity");
  holder.setAttribute("position", "0 0 0.06");
  const model = document.createElement("a-entity");
  holder.appendChild(model);
  anchor.appendChild(holder);
  let loading = false;
  model.addEventListener("model-loaded", ev => {
    const mesh = ev.detail.model || model.getObject3D("mesh");
    if (!mesh) return;
    try { fitModel(anchor, holder, model, mesh); }
    catch (error) { console.warn("Ajuste de escala:", error); }
    // Reproducir el primer clip del GLB, si existe.
    const clips = mesh.animations || [];
    if (clips.length) {
      const mixer = new AFRAME.THREE.AnimationMixer(mesh);
      mixer.clipAction(clips[0]).play();
      mixers.set(anchor, {mixer, last:performance.now()});
    }
    cube.setAttribute("visible", false);
  });
  model.addEventListener("model-error", ev => {
    console.warn("No se pudo cargar modelos/" + anchor.dataset.modelo, ev);
    cube.setAttribute("visible", true);
  });
  anchor.addEventListener("targetFound", () => {
    if (state !== "running" && state !== "starting") return;
    visible.add(anchor);
    if (!loading) {
      loading = true;
      const modelName = anchor.dataset.modelo;
      const modelUrl = modelName.startsWith("../")
        ? new URL(modelName, location.href).href
        : new URL("./modelos/" + modelName, location.href).href;
      model.setAttribute("gltf-model", "url(" + modelUrl + ")");
    }
    updateHUD();
  });
  anchor.addEventListener("targetLost", () => {
    visible.delete(anchor);
    updateHUD();
  });
}

function error(message) {
  clearTimeout(timer); state = "error"; visible.clear();
  $("inicio").hidden = false;
  $("iniciar").hidden = true; $("detener").hidden = true;
  $("recargar").hidden = false; $("mensaje").textContent = message;
  $("estado").textContent = "No se pudo iniciar"; updateHUD();
}
function ready() {
  system = scene.systems["mindar-image-system"];
  if (!system) return error("MindAR no se cargó. Revisa la conexión.");
  $("iniciar").disabled = false; $("mensaje").textContent = "Permite el acceso a la cámara.";
}
if (!window.AFRAME) error("No se cargó A-Frame. Revisa la conexión.");
else {
  targets.forEach(prepareTarget);
  if (scene.hasLoaded) ready(); else scene.addEventListener("loaded", ready, {once:true});
  setTimeout(() => { if (!system && state === "idle") error("No se pudo preparar el motor. Revisa la conexión."); }, 20000);
}
scene.addEventListener("arReady", () => {
  if (state !== "starting") return;
  clearTimeout(timer); state = "running";
  $("inicio").hidden = true; $("detener").hidden = false; updateHUD();
});
scene.addEventListener("arError", () => {
  try { system?.stop(); } catch (_) {}
  error("Revisa los permisos de cámara, HTTPS, conexión y el archivo .mind.");
});
$("iniciar").addEventListener("click", async () => {
  if (!system || state !== "idle") return;
  if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) return error("Abre desde HTTPS o localhost con acceso a cámara.");
  state = "starting"; $("iniciar").disabled = true;
  $("mensaje").textContent = "Iniciando cámara y cargando marcadores…";
  $("estado").textContent = "Inicializando";
  timer = setTimeout(() => {
    if (state === "starting") { try { system.stop(); } catch (_) {} error("El inicio está tardando demasiado. Recarga y comprueba tu conexión."); }
  }, 90000);
  try { await system.start(); } catch (e) { console.error(e); try { system.stop(); } catch (_) {} error("No se pudo abrir la cámara."); }
});
$("detener").addEventListener("click", () => {
  state = "idle"; try { system?.stop(); } catch (_) {}
  visible.clear(); $("inicio").hidden = false; $("detener").hidden = true;
  $("iniciar").hidden = true; $("recargar").hidden = false;
  $("estado").textContent = "Cámara detenida"; $("mensaje").textContent = "Recarga para iniciar otra sesión."; updateHUD();
});
$("recargar").addEventListener("click", () => location.reload());
window.addEventListener("pagehide", () => { try { system?.stop(); } catch (_) {} });
