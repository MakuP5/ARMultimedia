import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const MODEL_DIRECTORY = "../nacimiento/modelos/";
const MODEL_FILES = {
  jose: "JoséOp.glb",
  jesus: "Niño_Jesús.glb"
};
const AUTO_PLACE = true;
const characters = {
  bosco: { name: "Don Bosco", role: "Tradición salesiana", height: 1.72 },
  juan: { name: "Juan Cagliero", role: "Misionero salesiano", height: 1.75 },
  mariaauxiliadora: { name: "María Auxiliadora", role: "Presencia salesiana", height: 1.68 },
  pastor: { name: "Pastor de Belén", role: "Testigo del nacimiento", height: 1.72 },
  aprendiz: { name: "Joven aprendiz", role: "Juventud y formación", height: 1.62 },
  estudiante: { name: "Estudiante utrerano", role: "Educación salesiana", height: 1.65 },
  artesano: { name: "Artesano utrerano", role: "Trabajo y comunidad", height: 1.72 },
  buey: { name: "Buey", role: "Compañero del pesebre", height: 1.35 },
  burro: { name: "Burro", role: "Compañero de camino", height: 1.30 },
  maria: { name: "Virgen María", role: "Madre de Jesús", height: 1.65 },
  jose: { name: "San José", role: "Custodio de la familia", height: 1.75 },
  jesus: { name: "Niño Jesús", role: "Centro del nacimiento", height: 0.48 },
  angel: { name: "Ángel anunciador", role: "Mensajero de alegría", height: 1.78 },
  baltasar: { name: "Baltasar", role: "Rey mago", height: 1.78 },
  gaspar: { name: "Gaspar", role: "Rey mago", height: 1.78 },
  melchor: { name: "Melchor", role: "Rey mago", height: 1.78 }
};

const $ = id => document.getElementById(id);
const requestedId = new URLSearchParams(location.search).get("personaje");
const characterId = Object.hasOwn(characters, requestedId) ? requestedId : "bosco";
const character = characters[characterId];
$("characterName").textContent = character.name;
$("characterRole").textContent = character.role;
$("backToGallery").href = `index.html#${characterId}`;
$("appleLink").download = `${characterId}.usdz`;
document.title = `${character.name} en AR · Nacimiento Multimedia 4D`;

const scene = new THREE.Scene();
const previewBackground = new THREE.Color(0x101b27);
scene.background = previewBackground;
const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.02, 60);
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
} catch (error) {
  $("status").textContent = "El navegador no pudo iniciar la vista 3D.";
  throw error;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType("local");
$("stage").appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = false;
controls.maxPolarAngle = Math.PI * 0.49;
scene.add(new THREE.HemisphereLight(0xffefd7, 0x69747c, 2.5));
const keyLight = new THREE.DirectionalLight(0xffe4bc, 2.7);
keyLight.position.set(3, 5, 4);
scene.add(keyLight);
const fillLight = new THREE.DirectionalLight(0xb8d4ff, 1.2);
fillLight.position.set(-4, 3, -3);
scene.add(fillLight);

const characterRoot = new THREE.Group();
scene.add(characterRoot);
let mixer = null;
let modelLoaded = false;

const previewFloor = new THREE.Mesh(new THREE.CircleGeometry(3.2, 64), new THREE.MeshStandardMaterial({ color: 0x172832, roughness: 1 }));
previewFloor.rotation.x = -Math.PI / 2;
previewFloor.position.y = -0.012;
scene.add(previewFloor);
const floorRing = new THREE.Mesh(new THREE.RingGeometry(1.05, 1.08, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xe7bd78, transparent: true, opacity: 0.4, side: THREE.DoubleSide }));
floorRing.position.y = -0.005;
scene.add(floorRing);

function framePreview() {
  const h = character.height;
  controls.target.set(0, h * 0.47, 0);
  controls.minDistance = Math.max(0.8, h * 0.75);
  controls.maxDistance = Math.max(5, h * 5);
  camera.position.set(h * 1.25, h * 0.9, h * 2.45);
  controls.update();
}
framePreview();

const loader = new GLTFLoader();
const modelFilename = MODEL_FILES[characterId] || `${characterId}.glb`;
const modelPath = characterId === "maria"
  ? "../modelos/Virgen_Maria.glb"
  : `${MODEL_DIRECTORY}${modelFilename}`;
const modelReady = (async () => {
  try {
    const url = new URL(modelPath, location.href);
    const gltf = await loader.loadAsync(url.href);
    const model = gltf.scene;
    model.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(model);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    if (bounds.isEmpty() || ![size.x, size.y, size.z].every(Number.isFinite) || size.y <= 0) throw new Error("Modelo sin dimensiones válidas");
    const fitScale = character.height / size.y;
    model.scale.setScalar(fitScale);
    model.position.set(-center.x * fitScale, -bounds.min.y * fitScale, -center.z * fitScale);
    characterRoot.add(model);
    if (gltf.animations.length) {
      mixer = new THREE.AnimationMixer(model);
      mixer.clipAction(gltf.animations[0]).play();
    }
    modelLoaded = true;
    $("status").textContent = "Vista 3D lista. Gira el personaje con un dedo.";
    return true;
  } catch (error) {
    console.error(`No se pudo cargar ${modelPath}`, error);
    $("status").textContent = "No se pudo cargar el modelo de este personaje.";
    return false;
  }
})();

const reticle = new THREE.Mesh(new THREE.RingGeometry(0.105, 0.13, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xf4cf7f, side: THREE.DoubleSide }));
reticle.matrixAutoUpdate = false;
reticle.visible = false;
scene.add(reticle);

let session = null;
let hitSource = null;
let starting = false;
let placed = false;
let usingFloor = false;
let candidate = null;
let stableSince = 0;
let readyAfter = 0;
let scaleFactor = 1;
let previewPortrait = null;
const point = new THREE.Vector3();
const quaternion = new THREE.Quaternion();
const scaleScratch = new THREE.Vector3();
const normal = new THREE.Vector3();
const viewerPosition = new THREE.Vector3();

function resize() {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  if (!session) {
    const portrait = camera.aspect < 1;
    if (previewPortrait !== portrait) {
      previewPortrait = portrait;
      camera.fov = portrait ? 52 : 42;
      framePreview();
    }
  }
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
resize();

function searchAgain() {
  placed = false;
  candidate = null;
  stableSince = 0;
  readyAfter = performance.now() + 800;
  characterRoot.visible = false;
  reticle.visible = false;
  $("replace").disabled = true;
  $("rotate").disabled = true;
  $("sizeLabel").hidden = true;
  $("arStatus").textContent = "Apunta al suelo y mueve lentamente el teléfono.";
}

function placeCharacter() {
  if (!session || placed || !candidate || !reticle.visible) return;
  characterRoot.position.copy(point);
  characterRoot.rotation.set(0, Math.atan2(viewerPosition.x - point.x, viewerPosition.z - point.z), 0);
  characterRoot.scale.setScalar(scaleFactor);
  characterRoot.visible = true;
  placed = true;
  reticle.visible = false;
  $("replace").disabled = false;
  $("rotate").disabled = false;
  $("sizeLabel").hidden = false;
  $("arStatus").textContent = `¡${character.name} está en tu espacio!`;
}

async function enterAR() {
  if (starting || session || !modelLoaded) return;
  starting = true;
  $("status").textContent = "Abriendo cámara…";
  let activeSession;
  try {
    activeSession = await navigator.xr.requestSession("immersive-ar", { requiredFeatures: ["hit-test"], optionalFeatures: ["local-floor", "dom-overlay"], domOverlay: { root: $("interface") } });
    session = activeSession;
    activeSession.addEventListener("end", endAR, { once: true });
    activeSession.addEventListener("select", placeCharacter);
    usingFloor = false;
    try { await activeSession.requestReferenceSpace("local-floor"); usingFloor = true; } catch (_) {}
    renderer.xr.setReferenceSpaceType(usingFloor ? "local-floor" : "local");
    const viewerSpace = await activeSession.requestReferenceSpace("viewer");
    hitSource = await activeSession.requestHitTestSource({ space: viewerSpace, entityTypes: ["plane"] });
    scene.background = null;
    previewFloor.visible = false;
    floorRing.visible = false;
    controls.enabled = false;
    document.body.classList.add("in-ar");
    $("arControls").hidden = false;
    searchAgain();
    await renderer.xr.setSession(activeSession);
  } catch (error) {
    console.warn(error);
    if (activeSession) try { await activeSession.end(); } catch (_) {}
    if (session) endAR();
    $("status").textContent = "No se pudo iniciar AR. Comprueba permisos, HTTPS y compatibilidad.";
  } finally {
    starting = false;
  }
}

function endAR() {
  hitSource?.cancel();
  hitSource = null;
  session = null;
  starting = false;
  placed = false;
  reticle.visible = false;
  document.body.classList.remove("in-ar");
  $("arControls").hidden = true;
  characterRoot.visible = true;
  characterRoot.position.set(0, 0, 0);
  characterRoot.rotation.set(0, 0, 0);
  characterRoot.scale.setScalar(1);
  controls.enabled = true;
  scene.background = previewBackground;
  previewFloor.visible = true;
  floorRing.visible = true;
  previewPortrait = null;
  resize();
  $("status").textContent = "Vista 3D lista. Puedes volver a colocar el personaje.";
}

function updateHit(time, frame) {
  if (!hitSource || placed || !frame) return;
  const referenceSpace = renderer.xr.getReferenceSpace();
  if (!referenceSpace) return;
  const viewerPose = frame.getViewerPose(referenceSpace);
  if (!viewerPose) { reticle.visible = false; candidate = null; return; }
  const viewer = viewerPose.transform.position;
  viewerPosition.set(viewer.x, viewer.y, viewer.z);
  let bestPose = null;
  for (const result of frame.getHitTestResults(hitSource)) {
    const pose = result.getPose(referenceSpace);
    if (!pose) continue;
    reticle.matrix.fromArray(pose.transform.matrix);
    reticle.matrix.decompose(point, quaternion, scaleScratch);
    normal.set(0, 1, 0).applyQuaternion(quaternion);
    const belowViewer = viewerPosition.y - point.y;
    if (normal.y > 0.9 && belowViewer > 0.35 && (!usingFloor || Math.abs(point.y) < 0.25)) { bestPose = pose; break; }
  }
  if (!bestPose) {
    reticle.visible = false;
    candidate = null;
    stableSince = 0;
    $("arStatus").textContent = "Busca el suelo con buena luz y mueve el teléfono.";
    return;
  }
  reticle.matrix.fromArray(bestPose.transform.matrix);
  reticle.matrixWorldNeedsUpdate = true;
  reticle.matrix.decompose(point, quaternion, scaleScratch);
  reticle.visible = true;
  if (!candidate || candidate.distanceTo(point) > 0.075) { candidate = point.clone(); stableSince = time; }
  $("arStatus").textContent = AUTO_PLACE ? "Mantén el teléfono estable…" : "Toca el círculo para colocar el personaje.";
  if (AUTO_PLACE && time >= readyAfter && time - stableSince > 850) placeCharacter();
}

$("start").addEventListener("click", enterAR);
$("replace").addEventListener("click", searchAgain);
$("rotate").addEventListener("click", () => { if (placed) characterRoot.rotation.y += Math.PI / 4; });
$("scale").addEventListener("input", event => { scaleFactor = Number(event.target.value); if (placed) characterRoot.scale.setScalar(scaleFactor); });
$("exit").addEventListener("click", () => session?.end());
$("arControls").addEventListener("beforexrselect", event => event.preventDefault());

let appleUrl = null;
let exporting = false;
$("prepareApple").addEventListener("click", async () => {
  if (exporting || !modelLoaded) return;
  exporting = true;
  $("prepareApple").disabled = true;
  $("status").textContent = "Preparando el personaje para AR Quick Look…";
  try {
    const { USDZExporter } = await import("three/addons/exporters/USDZExporter.js");
    const copy = characterRoot.clone(true);
    copy.position.set(0, 0, 0);
    copy.rotation.set(0, 0, 0);
    copy.scale.setScalar(1);
    copy.updateMatrixWorld(true);
    const bytes = await new USDZExporter().parseAsync(copy, { maxTextureSize: 1024 });
    if (appleUrl) URL.revokeObjectURL(appleUrl);
    appleUrl = URL.createObjectURL(new Blob([bytes], { type: "model/vnd.usdz+zip" }));
    $("appleLink").href = appleUrl;
    $("appleLink").hidden = false;
    $("prepareApple").hidden = true;
    $("status").textContent = "Pulsa «Abrir personaje en AR» para colocarlo.";
  } catch (error) {
    console.warn(error);
    $("status").textContent = "No se pudo preparar este modelo para Quick Look.";
  } finally {
    exporting = false;
    $("prepareApple").disabled = false;
  }
});

async function detectSupport() {
  const loaded = await modelReady;
  let webXR = false;
  try { webXR = Boolean(navigator.xr && await navigator.xr.isSessionSupported("immersive-ar")); } catch (_) {}
  let appleAR = false;
  try { appleAR = document.createElement("a").relList.supports("ar"); } catch (_) {}
  $("start").disabled = !(loaded && webXR);
  $("start").hidden = !webXR;
  $("prepareApple").hidden = !(loaded && appleAR);
  if (!webXR && !appleAR && loaded) $("status").textContent = "Vista 3D disponible. Abre esta página en un móvil compatible para usar AR.";
}
detectSupport();

let previousTime = null;
renderer.setAnimationLoop((time, frame) => {
  const delta = previousTime === null ? 0 : Math.max(0, Math.min((time - previousTime) / 1000, 0.1));
  previousTime = time;
  if (mixer && (!session || placed)) mixer.update(delta);
  if (renderer.xr.isPresenting) updateHit(time, frame);
  else controls.update();
  renderer.render(scene, camera);
});
