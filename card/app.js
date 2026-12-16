import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// 1. Motor y cámara
const $ = id => document.getElementById(id);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x101a2b);
scene.fog = new THREE.FogExp2(0x101a2b, .035);
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, .05, 100);
camera.position.set(0, 1.65, 0);
let renderer;
try {
  renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
} catch (error) {
  $('status').textContent = 'No se pudo iniciar WebGL. Comprueba la compatibilidad del navegador.';
  throw error;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType('local-floor');
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
$('scene').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xbad0ff,0x49341c,1.8));
const moon = new THREE.DirectionalLight(0xc0daff,1.5);
moon.position.set(-4,8,2); scene.add(moon);
const lantern = new THREE.PointLight(0xffc270,32,10,2);
lantern.position.set(0,2.4,-5.3); scene.add(lantern);

// 2. Primitivas reutilizables para el pesebre
const materials = new Map();
function material(color, glow=0){
  const key = color + '/' + glow;
  if(!materials.has(key)) materials.set(key,new THREE.MeshStandardMaterial({
    color, roughness:.86, flatShading:true, emissive:color, emissiveIntensity:glow
  }));
  return materials.get(key);
}
function mesh(parent, geometry, color, x,y,z, glow=0){
  const m = new THREE.Mesh(geometry, material(color,glow));
  m.position.set(x,y,z); parent.add(m); return m;
}
function box(p,w,h,d,c,x,y,z){return mesh(p,new THREE.BoxGeometry(w,h,d),c,x,y,z);}
function ball(p,r,c,x,y,z,sx=1,sy=1,sz=1,glow=0){
  const m=mesh(p,new THREE.SphereGeometry(r,16,12),c,x,y,z,glow);
  m.scale.set(sx,sy,sz);return m;
}
function cone(p,r,h,c,x,y,z,n=8){return mesh(p,new THREE.ConeGeometry(r,h,n),c,x,y,z);}
function cylinder(p,r1,r2,h,c,x,y,z,n=10){return mesh(p,new THREE.CylinderGeometry(r1,r2,h,n),c,x,y,z);}
function beam(p,a,b,width,color){
  const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),delta=end.clone().sub(start);
  const m=box(p,width,delta.length(),width,color,...start.clone().add(end).multiplyScalar(.5).toArray());
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());return m;
}
const color={sand:0x9a774f,wood:0x62402a,roof:0x7c5035,skin:0xf3bc84,cream:0xf1ddab,blue:0x315d8a,gold:0xe8b552,red:0xa65a55,brown:0x513a2b};
const floor=mesh(scene,new THREE.PlaneGeometry(100,100),0x68523d,0,0,0);floor.rotation.x=-Math.PI/2;
const stable=new THREE.Group();stable.position.set(0,0,-6);scene.add(stable);
box(stable,5.5,.16,3.5,color.sand,0,.08,0);
box(stable,5.3,2.5,.16,0x835a38,0,1.4,-1.65);
for(const x of [-2.5,2.5]) for(const z of [-1.45,1.35]) box(stable,.23,2.8,.23,color.wood,x,1.48,z);
for(const z of [-1.5,1.4]){
  beam(stable,[-2.7,2.72,z],[0,3.84,z],.19,color.wood);
  beam(stable,[0,3.84,z],[2.7,2.72,z],.19,color.wood);
}
for(const sign of [-1,1]){
  const roof=box(stable,2.98,.16,3.55,color.roof,sign*1.34,3.3,-.05);
  roof.rotation.z=-sign*Math.atan2(1.12,2.7);
}
box(stable,5.25,.17,.19,color.wood,0,2.67,1.39);
for(let i=0;i<9;i++) box(stable,.035,2.45,.018,0x694529,-2.36+i*.59,1.4,-1.55);

// 3. Personajes: grupos que permiten sustituir o animar por separado.
const personajes=new THREE.Group();stable.add(personajes);
function rostro(p, y, z=0){
  ball(p,.25,color.skin,0,y,z,1,1.08,1);
  for(const x of [-.083,.083]) ball(p,.024,0x422b21,x,y+.035,z+.229,1,1.25,.5);
  ball(p,.039,color.skin,0,y-.015,z+.25,1,.85,1);
}
function halo(p,y,r=.32){
  const h=mesh(p,new THREE.TorusGeometry(r,.026,8,36),color.gold,0,y,-.04,.3);
  return h;
}
function arm(p, a,b,c){
  beam(p,a,b,.16,c);ball(p,.09,color.skin,...b,1,.95,.83);
}

const maria=new THREE.Group();maria.position.set(-1.19,.16,.22);maria.rotation.y=.22;personajes.add(maria);
cone(maria,.53,1.05,color.blue,0,.53,0,10);
cone(maria,.39,.83,color.red,.01,.45,.16,10);
ball(maria,.37,color.cream,0,1.2,-.10,.94,1.25,.72);
rostro(maria,1.27,.07);
halo(maria,1.42,.34);
arm(maria,[-.23,.86,.06],[-.08,.74,.35],color.blue);
arm(maria,[.23,.86,.06],[.08,.74,.35],color.blue);

const jose=new THREE.Group();jose.position.set(1.22,.16,.04);jose.rotation.y=-.20;personajes.add(jose);
cone(jose,.44,1.30,0x855c35,0,.65,0,10);
cylinder(jose,.24,.41,1.15,0x756446,0,.66,.09);
ball(jose,.26,color.brown,0,1.46,-.05,1.05,1.16,1);
rostro(jose,1.47,.07);
ball(jose,.20,color.brown,0,1.35,.22,.9,.66,.5);
halo(jose,1.62,.34);
arm(jose,[-.21,1.03,.05],[-.22,.88,.35],0x855c35);
arm(jose,[.22,1.02,.04],[.40,.96,.18],0x855c35);
cylinder(jose,.035,.047,1.87,color.wood,.43,.94,.20);

// Niño Jesús recostado sobre un pesebre de madera y paja.
const jesus=new THREE.Group();jesus.position.set(0,.16,.67);personajes.add(jesus);
for(const x of [-.48,.48]){
  beam(jesus,[x,.03,-.32],[x,.58,.31],.11,color.wood);
  beam(jesus,[x,.03,.32],[x,.58,-.31],.11,color.wood);
}
box(jesus,1.18,.21,.75,color.wood,0,.47,0);
box(jesus,1.22,.12,.80,color.gold,0,.62,0);
for(let i=0;i<11;i++){
  const straw=box(jesus,.09,.035,.70,0xf0cb70,-.52+i*.105,.695,0);
  straw.rotation.y=(i%3-1)*.31;
}
ball(jesus,.32,color.cream,.08,.84,.03,1.5,.5,.70);
ball(jesus,.19,color.skin,-.32,.86,.03,1,1,.94);
ball(jesus,.19,color.brown,-.34,.88,-.035,1.02,.92,.50);
for(const x of [-.375,-.275]) ball(jesus,.015,0x513a2b,x,.91,.195);
ball(jesus,.09,color.skin,-.13,.91,.17,1.1,.63,.65);
const babyHalo=halo(jesus,.91,.23);babyHalo.position.set(-.35,.91,-.10);

// Ángel con alas geométricas, suspendido bajo el techo.
const angel=new THREE.Group();angel.position.set(0,2.19,-.75);personajes.add(angel);
cone(angel,.33,.78,color.cream,0,0,0,8);
ball(angel,.22,color.skin,0,.52,0);
ball(angel,.22,color.gold,0,.62,-.04,1.06,.65,.87);
halo(angel,.82,.28);
for(const sign of [-1,1]){
  const wing=ball(angel,.37,0xeed9aa,sign*.49,.23,-.07,.60,1.45,.25);
  wing.rotation.z=-sign*.56;
  const wing2=ball(angel,.28,0xffefca,sign*.66,.03,-.05,.53,1.40,.20);
  wing2.rotation.z=-sign*.65;
  arm(angel,[sign*.19,.24,.015],[sign*.31,.36,.19],color.cream);
}

// Estrella de Belén y cielo nocturno.
const points=[];
for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2===0?.45:.17;points.push(new THREE.Vector2(Math.cos(a)*r,Math.sin(a)*r));}
const starShape=new THREE.Shape(points);
const star=new THREE.Mesh(new THREE.ExtrudeGeometry(starShape,{depth:.08,bevelEnabled:false}),material(0xffd782,.7));
star.position.set(0,4.36,-6);scene.add(star);
let seed=837;
function random(){seed=(seed*16807)%2147483647;return seed/2147483647;}
const stars=[];
for(let i=0;i<360;i++){
  const a=random()*Math.PI*2,y=4+random()*24,r=30+random()*8;
  stars.push(Math.sin(a)*r,y,Math.cos(a)*r);
}
const starsGeo=new THREE.BufferGeometry();
starsGeo.setAttribute('position',new THREE.Float32BufferAttribute(stars,3));
scene.add(new THREE.Points(starsGeo,new THREE.PointsMaterial({color:0xf8dfae,size:.09,sizeAttenuation:true,fog:false})));
for(let i=0;i<20;i++){
 const x=(random()-.5)*40,z=-10-random()*22; if(Math.abs(x)<4)continue;
 const hill=mesh(scene,new THREE.ConeGeometry(3+random()*4,1.5+random()*3,5),0x39404b,x,.4,z);
 hill.rotation.y=random()*Math.PI;
}

// 4. Controles de escritorio y orientación móvil con recenter de rumbo.
const stereo=new THREE.StereoCamera();stereo.eyeSep=.064;
const logicalSize=new THREE.Vector2();
const euler=new THREE.Euler(), q1=new THREE.Quaternion(-Math.sqrt(.5),0,0,Math.sqrt(.5)),
  q0=new THREE.Quaternion(),zAxis=new THREE.Vector3(0,0,1),yAxis=new THREE.Vector3(0,1,0),
  headingOffset=new THREE.Quaternion(),raw=new THREE.Quaternion(),forward=new THREE.Vector3();
let cardboard=false,orientationAvailable=false,alpha=0,beta=0,gamma=0,needsCenter=true;
let yaw=0,pitch=0,drag=false,lastX=0,lastY=0,sessionStarting=false,sensorTimer;
function sensorQuaternion(){
  const angle=(screen.orientation?.angle ?? window.orientation ?? 0)*Math.PI/180;
  euler.set(THREE.MathUtils.degToRad(beta),THREE.MathUtils.degToRad(alpha),-THREE.MathUtils.degToRad(gamma),'YXZ');
  raw.setFromEuler(euler).multiply(q1).multiply(q0.setFromAxisAngle(zAxis,-angle));
  if(needsCenter){
    forward.set(0,0,-1).applyQuaternion(raw);
    if(Math.hypot(forward.x,forward.z)>.1){
      headingOffset.setFromAxisAngle(yAxis,Math.atan2(forward.x,-forward.z));needsCenter=false;
    }
  }
  camera.quaternion.copy(headingOffset).multiply(raw);
}
window.addEventListener('deviceorientation',ev=>{
  if(ev.alpha==null||ev.beta==null||ev.gamma==null)return;
  alpha=ev.alpha;beta=ev.beta;gamma=ev.gamma;orientationAvailable=true;
  $('sensorNotice').hidden=true;
},{passive:true});
renderer.domElement.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
window.addEventListener('pointerup',()=>drag=false);
window.addEventListener('pointercancel',()=>drag=false);
window.addEventListener('pointermove',e=>{
  if(!drag||(cardboard&&orientationAvailable))return;
  yaw-=(e.clientX-lastX)*.004;pitch-=(e.clientY-lastY)*.004;
  pitch=THREE.MathUtils.clamp(pitch,-1.4,1.4);lastX=e.clientX;lastY=e.clientY;
});
function recenter(){yaw=0;pitch=0;needsCenter=true;headingOffset.identity();}
const isLandscape=()=>innerWidth>innerHeight;
function resize(){
  document.body.classList.toggle('landscape',isLandscape());
  renderer.setSize(innerWidth,innerHeight);
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
}
window.addEventListener('resize',resize);
screen.orientation?.addEventListener('change',()=>{needsCenter=true;resize();});
resize();

// 5. Modo Cardboard, pantalla completa y WebXR opcional.
async function toggleFullscreen(){
  try{
    if(document.fullscreenElement){await document.exitFullscreen();return true;}
    if(!document.documentElement.requestFullscreen)throw new Error('No disponible');
    await document.documentElement.requestFullscreen();return true;
  }catch(e){$('status').textContent='Pantalla completa no disponible. Puedes continuar sin ella.';return false;}
}
async function lockLandscape(){
  try{if(screen.orientation?.lock){await screen.orientation.lock('landscape');return true;}}catch(_){}
  return false;
}
async function enterCardboard(){
  if(cardboard||sessionStarting||renderer.xr.isPresenting)return;
  sessionStarting=true;
  try{
    if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){
      const grant=await DeviceOrientationEvent.requestPermission();
      if(grant!=='granted')orientationAvailable=false;
    }
  }catch(_){orientationAvailable=false;}
  cardboard=true;sessionStarting=false;recenter();
  document.body.classList.add('cardboard');
  clearTimeout(sensorTimer);sensorTimer=setTimeout(()=>{if(cardboard&&!orientationAvailable)$('sensorNotice').hidden=false;},1500);
  if(!document.fullscreenElement)await toggleFullscreen();
  await lockLandscape();resize();
}
function exitCardboard(){
  if(!cardboard)return;
  cardboard=false;clearTimeout(sensorTimer);$('sensorNotice').hidden=true;
  document.body.classList.remove('cardboard');recenter();
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  try{screen.orientation?.unlock?.();}catch(_){}
  $('status').textContent='Escena lista. Puedes volver a entrar a Cardboard.';
}
$('cardboard').addEventListener('click',enterCardboard);
$('exit').addEventListener('click',exitCardboard);
$('leavePortrait').addEventListener('click',exitCardboard);
$('recenter').addEventListener('click',recenter);
$('fullscreen').addEventListener('click',toggleFullscreen);
$('fullscreenFloat').addEventListener('click',async()=>{await toggleFullscreen();if(document.fullscreenElement)await lockLandscape();resize();});
$('retryLandscape').addEventListener('click',async()=>{if(!document.fullscreenElement)await toggleFullscreen();await lockLandscape();resize();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')exitCardboard();});
$('webxr').addEventListener('click',async()=>{
  if(sessionStarting||cardboard||renderer.xr.isPresenting)return;
  if(!navigator.xr){$('status').textContent='WebXR no disponible. Utiliza Cardboard.';return;}
  sessionStarting=true;
  let session;
  try{
    // requestSession se inicia directamente desde el clic del usuario.
    session=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','bounded-floor']});
    session.addEventListener('end',()=>{document.body.classList.remove('xr');$('status').textContent='WebXR finalizado.';resize();},{once:true});
    await renderer.xr.setSession(session);
    document.body.classList.add('xr');
  }catch(e){if(session)try{await session.end();}catch(_){}$('status').textContent='No se pudo iniciar WebXR. Utiliza Cardboard.';}
  finally{sessionStarting=false;}
});

// 6. Animación y render estéreo con un viewport por ojo (píxeles CSS).
const clock=new THREE.Clock();
renderer.setAnimationLoop(()=>{
  const t=clock.getElapsedTime();
  angel.position.y=2.19+Math.sin(t*1.25)*.065;
  star.rotation.y=Math.sin(t*.6)*.13;
  lantern.intensity=32+Math.sin(t*2.1)*1.2;
  if(renderer.xr.isPresenting){renderer.render(scene,camera);return;}
  if(cardboard&&orientationAvailable&&isLandscape())sensorQuaternion();
  else{camera.rotation.order='YXZ';camera.rotation.set(pitch,yaw,0);}
  renderer.getSize(logicalSize);
  const w=logicalSize.x,h=logicalSize.y;
  if(cardboard&&isLandscape()){
    const half=Math.floor(w/2);
    camera.aspect=half/h;camera.updateProjectionMatrix();camera.updateMatrixWorld();
    stereo.update(camera);
    renderer.setScissorTest(true);
    renderer.setViewport(0,0,half,h);renderer.setScissor(0,0,half,h);renderer.render(scene,stereo.cameraL);
    renderer.setViewport(half,0,w-half,h);renderer.setScissor(half,0,w-half,h);renderer.render(scene,stereo.cameraR);
    renderer.setScissorTest(false);renderer.setViewport(0,0,w,h);
  }else{
    camera.aspect=w/h;camera.updateProjectionMatrix();
    renderer.setScissorTest(false);renderer.setViewport(0,0,w,h);renderer.render(scene,camera);
  }
});
for(const id of ['cardboard','webxr','fullscreen'])$(id).disabled=false;
$('status').textContent='Escena lista. Cardboard funciona sin WebXR.';

// iPhone e iPad: Quick Look carga el nacimiento USDZ completo.
try {
  if (document.createElement('a').relList.supports('ar')) {
    $('appleLink').hidden = false;
    $('status').textContent = 'Escena lista. También puedes abrir el nacimiento en AR.';
  }
} catch (_) {}

// Modelo completo incluido en la carpeta casa.
const sarriaRoot=new THREE.Group();sarriaRoot.position.set(0,0,-6);scene.add(sarriaRoot);
(async()=>{
 try{
  const gltf=await new GLTFLoader().loadAsync('../casa/Nacimiento_Sarria_AR.glb?v=20261216a');
  const model=gltf.scene;model.updateMatrixWorld(true);
  const bounds=new THREE.Box3().setFromObject(model);
  const dim=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
  if(bounds.isEmpty()||![dim.x,dim.y,dim.z].every(Number.isFinite))throw new Error('Modelo sin geometría válida');
  const scale=Math.min(5.5/Math.max(dim.x,.001),2.8/Math.max(dim.y,.001),3.5/Math.max(dim.z,.001));
  const fit=new THREE.Group();fit.scale.setScalar(scale);
  fit.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);fit.add(model);
  sarriaRoot.add(fit);stable.visible=false;
  if($('status'))$('status').textContent='Nacimiento completo cargado.';
 }catch(e){console.warn('No se pudo cargar Nacimiento_Sarria_AR.glb; se conserva el pesebre alternativo.',e);sarriaRoot.visible=false;}
})();
