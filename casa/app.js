import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Configuración: utiliza la misma carpeta de modelos que MindAR.
const MODEL_DIR = '../modelos/';
const BASE_SCALE = .25; // 1.25 m de ancho en tamaño normal
const AUTO_PLACE = true;
const $=id=>document.getElementById(id);
const scene=new THREE.Scene();
const previewBackground=new THREE.Color(0x142124);
scene.background=previewBackground;
const camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.025,60);
camera.position.set(4.5,3.6,6.6);
let renderer;
try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});}
catch(e){$('status').textContent='El navegador no pudo iniciar WebGL.';throw e;}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType('local');
$('stage').appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);
controls.target.set(0,.65,0);controls.enableDamping=true;controls.enablePan=false;
controls.minDistance=2;controls.maxDistance=13;controls.maxPolarAngle=Math.PI*.49;
controls.update();
scene.add(new THREE.HemisphereLight(0xffefd7,0x79706c,2.3));
const sunlight=new THREE.DirectionalLight(0xffe4bc,2.4);sunlight.position.set(3,5,4);scene.add(sunlight);
const fill=new THREE.DirectionalLight(0xb8d4ff,1.0);fill.position.set(-4,3,-3);scene.add(fill);

// Primitivas de Three.js. Cada personaje es un grupo independiente.
const mats=new Map();
function mat(c){if(!mats.has(c))mats.set(c,new THREE.MeshStandardMaterial({color:c,flatShading:true,roughness:.8}));return mats.get(c);}
function mesh(p,g,c,x=0,y=0,z=0){const o=new THREE.Mesh(g,mat(c));o.position.set(x,y,z);p.add(o);return o;}
function box(p,w,h,d,c,x,y,z){return mesh(p,new THREE.BoxGeometry(w,h,d),c,x,y,z);}
function ball(p,r,c,x,y,z,sx=1,sy=1,sz=1){const o=mesh(p,new THREE.SphereGeometry(r,16,12),c,x,y,z);o.scale.set(sx,sy,sz);return o;}
function cone(p,r,h,c,x,y,z){return mesh(p,new THREE.ConeGeometry(r,h,10),c,x,y,z);}
function cyl(p,r1,r2,h,c,x,y,z,n=12){return mesh(p,new THREE.CylinderGeometry(r1,r2,h,n),c,x,y,z);}
function beam(p,a,b,w,c){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A);const o=box(p,w,d.length(),w,c,...A.clone().add(B).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return o;}
function group(){return new THREE.Group();}
const C={gold:0xe3ae49,cream:0xf4e2b8,skin:0xe6ad78,hair:0x523321,blue:0x315d8a,rose:0xb56561,wood:0x795037,black:0x292529};
function face(p,y,z=.06,skin=C.skin){
 ball(p,.21,skin,0,y,z,1,1.1,1);
 for(const x of [-.072,.072])ball(p,.020,0x39271e,x,y+.035,z+.193);
 ball(p,.035,skin,0,y-.018,z+.21);
}
function halo(p,y,r=.27){return mesh(p,new THREE.TorusGeometry(r,.025,8,30),C.gold,0,y,-.05);}
function arms(p,y,c){
 for(const s of [-1,1]){
  beam(p,[s*.19,y,.02],[s*.095,y-.15,.25],.13,c);
  ball(p,.075,C.skin,s*.095,y-.15,.25);
 }
}
function mary(aux=false){
 const p=group();cone(p,.34,.91,aux?C.rose:C.blue,0,.455,0);
 cone(p,.25,.76,aux?C.blue:C.rose,0,.42,.14);
 ball(p,.27,C.cream,0,1.04,-.07,.95,1.25,.78);
 face(p,1.11,.08);halo(p,1.22);
 arms(p,.77,aux?C.blue:C.rose);
 if(aux){
  cyl(p,.17,.20,.13,C.gold,0,1.35,.06);
  for(let i=0;i<7;i++){const a=i*Math.PI*2/7;ball(p,.045,C.gold,Math.sin(a)*.17,1.44,Math.cos(a)*.17+.06);}
  beam(p,[-.29,.35,.12],[-.29,1.19,.12],.045,C.gold);
  ball(p,.075,C.gold,-.29,1.22,.12);
  ball(p,.16,C.cream,.28,.84,.25,.7,1.3,.78);ball(p,.105,C.skin,.28,1.04,.25);
  cyl(p,.07,.085,.065,C.gold,.28,1.15,.25);
 }
 return p;
}
function jose(){
 const p=group();cone(p,.32,1.08,0x865c3c,0,.54,0);
 cyl(p,.20,.31,.96,0x665b3c,0,.5,.09);
 ball(p,.23,C.hair,0,1.24,-.03);
 face(p,1.26,.08);ball(p,.17,C.hair,0,1.15,.22,.83,.59,.5);
 arms(p,.90,0x865c3c);halo(p,1.39);
 cyl(p,.028,.039,1.52,C.wood,.41,.76,.15);
 return p;
}
function jesus(){
 const p=group();
 for(const x of [-.36,.36]){
 beam(p,[x,.04,-.26],[x,.40,.26],.08,C.wood);
 beam(p,[x,.04,.26],[x,.40,-.26],.08,C.wood);
 }
 box(p,1,.15,.59,C.wood,0,.38,0);
 box(p,1.03,.10,.62,C.gold,0,.49,0);
 for(let i=0;i<9;i++){const o=box(p,.06,.03,.58,0xf0ce78,-.41+i*.1,.55,0);o.rotation.y=(i%3-1)*.25;}
 ball(p,.25,C.cream,.12,.64,0,1.35,.47,.7);
 ball(p,.145,C.skin,-.26,.66,.02,1,1,.96);
 ball(p,.14,C.hair,-.275,.69,-.04,1,1,.6);
 for(const x of [-.31,-.215])ball(p,.013,0x322721,x,.70,.147);
 ball(p,.06,C.skin,-.06,.70,.13,1,.73,.8);
 const h=halo(p,.69,.18);h.position.set(-.28,.69,-.09);
 return p;
}
function bosco(){
 const p=group();
 cyl(p,.23,.39,1.12,C.black,0,.56,0);
 box(p,.16,.08,.08,C.cream,0,1.08,.19);
 for(let i=0;i<6;i++)ball(p,.025,C.gold,0,.23+i*.13,.35-i*.025);
 ball(p,.24,C.hair,0,1.31,-.035);
 face(p,1.30,.09);for(let i=0;i<7;i++)ball(p,.065,C.hair,-.18+i*.06,1.46-(i%2)*.035,.07);
 arms(p,.89,C.black);
 const b=box(p,.22,.29,.05,0x865435,-.15,.77,.30);b.rotation.z=-.12;
 box(p,.19,.25,.02,C.gold,-.15,.77,.33);
 return p;
}
function artisan(){
 const p=group();
 for(const x of [-.13,.13]){cyl(p,.105,.10,.39,0x604237,x,.25,0);box(p,.22,.13,.30,C.hair,x,.07,.08);}
 cyl(p,.24,.26,.54,C.cream,0,.68,0);
 box(p,.42,.52,.13,0xb27844,0,.63,.20);
 ball(p,.23,C.hair,0,1.16,-.035);
 face(p,1.16,.07);ball(p,.16,0x77604a,0,1.05,.22,.84,.63,.55);
 ball(p,.28,0x775039,0,1.35,.035,1.25,.38,1.04);
 arms(p,.80,C.cream);
 box(p,.45,.16,.22,C.wood,.15,.65,.36);box(p,.035,.19,.045,0x9b9a8f,.10,.78,.36);
 return p;
}
function animal(donkey){
 const p=group(), body=donkey?0x85818a:0xa46339, dark=donkey?0x4c4851:0x63422f;
 ball(p,.35,body,0,.54,0,1.43,.78,.72);
 for(const x of [-.36,.35])for(const z of [-.18,.18]){
 cyl(p,.075,.065,.40,body,x,.27,z);cyl(p,.075,.075,.095,dark,x,.048,z);
 }
 ball(p,.23,body,.50,.75,0,.84,1.12,.84);
 ball(p,.17,0xe0c9ab,.67,.64,0,.82,.64,.92);
 for(const z of [-.15,.15])ball(p,.03,0x312720,.59,.81,z);
 for(const s of [-1,1]){
  if(donkey){
   const e=ball(p,.16,body,.49,1.02,s*.095,.34,1.35,.37);e.rotation.x=s*.20;
   const inner=ball(p,.13,0xc4ad9e,.535,1.02,s*.095,.12,1.28,.27);inner.rotation.x=s*.20;
  }else{
   const horn=cone(p,.065,.30,C.cream,.51,.93,s*.24);horn.rotation.x=s*.55;
   ball(p,.13,body,.48,.87,s*.22,.7,.4,1);
  }
 }
 beam(p,[-.48,.60,0],[-.65,.34,.03],.045,dark);
 ball(p,.075,dark,-.65,.33,.03,.65,1.3,.65);
 if(donkey){for(let i=0;i<4;i++)ball(p,.08,dark,.17+i*.09,.83-i*.025,0,.65,1,.6);}
 return p;
}

// Montaje: composición compacta con delante hacia +Z.
const pesebre=group();scene.add(pesebre);
const base=cyl(pesebre,2.52,2.57,.09,0x9d7548,0,.045,0,48);base.scale.z=.74;
const top=cyl(pesebre,2.50,2.50,.025,0xd1ad70,0,.102,0,48);top.scale.z=.74;
const slots=[
 {id:'jesus', name:'Niño Jesús',x:0,z:.81,rot:0,w:1.06,h:.88,d:.85,make:jesus},
 {id:'maria',name:'Virgen María',x:-.88,z:.13,rot:.32,w:.83,h:1.50,d:.80,make:()=>mary()},
 {id:'jose',name:'San José',x:.88,z:.13,rot:-.32,w:.83,h:1.55,d:.80,make:jose},
 {id:'bosco',name:'Don Bosco',x:-1.66,z:-.60,rot:.40,w:.81,h:1.57,d:.75,make:bosco},
 {id:'mariaauxiliadora',name:'María Auxiliadora',x:1.66,z:-.60,rot:-.40,w:.90,h:1.60,d:.85,make:()=>mary(true)},
 {id:'buey',name:'Buey',x:-1.48,z:1.01,rot:.50,w:1.28,h:1.12,d:.76,make:()=>animal(false)},
 {id:'burro',name:'Burrito',x:1.48,z:1.01,rot:Math.PI-.50,w:1.28,h:1.24,d:.76,make:()=>animal(true)},
 {id:'artesano',name:'Artesano',x:0,z:-1.04,rot:0,w:.85,h:1.50,d:.75,make:artisan}
];
for(const s of slots){
 s.anchor=group();s.anchor.name=s.name;s.anchor.position.set(s.x,.116,s.z);s.anchor.rotation.y=s.rot;
 s.placeholder=s.make();s.anchor.add(s.placeholder);pesebre.add(s.anchor);
}
// Fondo de la vista 3D: no incluye este suelo en la sesión AR ni en Quick Look.
const previewFloor=mesh(scene,new THREE.PlaneGeometry(100,100),0x142124,0,-.015,0);previewFloor.rotation.x=-Math.PI/2;

// 3. Carga automática de GLBs: ignora los cubos provisionales del proyecto MindAR.
const loader=new GLTFLoader(), mixers=[];
let loaded=0, compatible=null;
async function loadModel(s){
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),12000);
 try{
  const url=new URL(MODEL_DIR+s.id+'.glb',location.href);
  const response=await fetch(url,{signal:controller.signal,cache:'no-cache'});
  if(!response.ok)return;
  const buffer=await response.arrayBuffer();
  const view=new DataView(buffer);if(buffer.byteLength<20||view.getUint32(0,true)!==0x46546c67)return;
  const size=view.getUint32(12,true);if(size>buffer.byteLength-20)return;
  const meta=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,size)));
  if((meta.asset?.generator||'').includes('cubo provisional'))return;
  const gltf=await loader.parseAsync(buffer,new URL('.',url).href);
  const model=gltf.scene;model.updateMatrixWorld(true);
  const bounds=new THREE.Box3().setFromObject(model), dim=bounds.getSize(new THREE.Vector3()), center=bounds.getCenter(new THREE.Vector3());
  if(bounds.isEmpty()||![dim.x,dim.y,dim.z].every(Number.isFinite))return;
  const scale=Math.min(s.w/Math.max(dim.x,.001),s.h/Math.max(dim.y,.001),s.d/Math.max(dim.z,.001));
  if(!Number.isFinite(scale)||scale<=0)return;
  const fit=group();fit.scale.setScalar(scale);fit.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);fit.add(model);
  s.anchor.remove(s.placeholder);s.anchor.add(fit);
  if(gltf.animations.length){const mixer=new THREE.AnimationMixer(model);mixer.clipAction(gltf.animations[0]).play();mixers.push(mixer);}
  loaded++;
 }catch(e){console.warn('Se mantiene la figura geométrica de '+s.name,e);}
 finally{clearTimeout(timeout);}
}
const modelsReady=Promise.allSettled(slots.map(loadModel));
const status=$('status');
modelsReady.then(()=>{if(!session&&!starting&&!exporting&&compatible!==false)status.textContent=loaded?loaded+' modelos definitivos y '+(8-loaded)+' figuras provisionales.':'Vista 3D lista · ocho figuras geométricas.';});

// 4. WebXR: hit test de superficie horizontal y colocación automática.
const reticle=new THREE.Mesh(new THREE.RingGeometry(.105,.125,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xf4cf7f,side:THREE.DoubleSide}));
reticle.matrixAutoUpdate=false;reticle.visible=false;scene.add(reticle);
let session=null,hitSource=null,starting=false,placed=false,usingFloor=false,exporting=false;
let candidate=null,stableSince=0,readyAfter=0,scaleFactor=1;
const point=new THREE.Vector3(),q=new THREE.Quaternion(),normal=new THREE.Vector3(),scaleScratch=new THREE.Vector3(),viewerPos=new THREE.Vector3();
let previewAspect=null;
function resize(){
 renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
 if(!session){const portrait=camera.aspect<1;if(previewAspect!==portrait){previewAspect=portrait;camera.fov=portrait?55:42; camera.updateProjectionMatrix(); camera.position.set(portrait?4.4:4.5,portrait?4.8:3.6,portrait?10.1:6.6);controls.update();}}
}
window.addEventListener('resize',resize);resize();
function searchAgain(){
 placed=false;candidate=null;stableSince=0;readyAfter=performance.now()+800;
 pesebre.visible=false;if(sarriaLoaded)sarriaRoot.visible=false;reticle.visible=false;
 $('replace').disabled=true;$('rotate').disabled=true;$('sizeLabel').hidden=true;
 $('arStatus').textContent='Apunta al suelo y mueve lentamente el teléfono.';
}
function place(){
 if(!session||placed||!candidate||!reticle.visible)return;
 const root=sarriaLoaded?sarriaRoot:pesebre;
 root.position.copy(point);root.rotation.set(0,Math.atan2(viewerPos.x-point.x,viewerPos.z-point.z),0);
 root.scale.setScalar(BASE_SCALE*scaleFactor);root.visible=true;placed=true;reticle.visible=false;
 $('replace').disabled=false;$('rotate').disabled=false;$('sizeLabel').hidden=false;
 $('arStatus').textContent='¡Tu nacimiento está en casa! Acércate o rodéalo.';
}
async function enterAR(){
 if(starting||session)return;
 starting=true;status.textContent='Abriendo cámara…';
 let active;
 try{
  active=await navigator.xr.requestSession('immersive-ar',{requiredFeatures:['hit-test'],optionalFeatures:['local-floor','dom-overlay'],domOverlay:{root:$('interface')}});
  session=active;active.addEventListener('end',endAR,{once:true});active.addEventListener('select',place);
  // Si está disponible, la referencia local-floor ayuda a descartar mesas.
  usingFloor=false;
  try{await active.requestReferenceSpace('local-floor');usingFloor=true;}catch(_){}
  renderer.xr.setReferenceSpaceType(usingFloor?'local-floor':'local');
  const viewer=await active.requestReferenceSpace('viewer');
  hitSource=await active.requestHitTestSource({space:viewer,entityTypes:['plane']});
  if(session!==active){hitSource?.cancel();hitSource=null;return;}
  scene.background=null;previewFloor.visible=false;controls.enabled=false;
  document.body.classList.add('inAR');$('arControls').hidden=false;$('sharePanel').hidden=true;
  searchAgain();
  await renderer.xr.setSession(active);
 }catch(e){
  console.warn(e);if(active)try{await active.end();}catch(_){}if(session)endAR();
  status.textContent='No se pudo iniciar AR. Comprueba permisos, HTTPS y compatibilidad.';
 }finally{starting=false;}
}
function endAR(){
 hitSource?.cancel();hitSource=null;session=null;starting=false;placed=false;reticle.visible=false;
 document.body.classList.remove('inAR');$('arControls').hidden=true;
 if(sarriaLoaded){sarriaRoot.visible=true;sarriaRoot.position.set(0,.116,0);sarriaRoot.rotation.set(0,0,0);sarriaRoot.scale.setScalar(1);pesebre.visible=false;}
 else{pesebre.visible=true;pesebre.position.set(0,0,0);pesebre.rotation.set(0,0,0);pesebre.scale.setScalar(1);sarriaRoot.visible=false;}
 controls.enabled=true;scene.background=previewBackground;previewFloor.visible=true;
 camera.position.set(4.5,3.6,7.5);controls.target.set(0,.65,0);controls.update();previewAspect=null;resize();
 status.textContent='Vista 3D lista. Puedes volver a colocar el nacimiento.';
}
$('start').addEventListener('click',enterAR);
$('replace').addEventListener('click',searchAgain);
$('rotate').addEventListener('click',()=>{if(placed){const root=sarriaLoaded?sarriaRoot:pesebre;root.rotation.y+=Math.PI/4;}});
$('scale').addEventListener('input',e=>{scaleFactor=Number(e.target.value);if(placed){const root=sarriaLoaded?sarriaRoot:pesebre;root.scale.setScalar(BASE_SCALE*scaleFactor);}});
$('exit').addEventListener('click',()=>session?.end());
$('arControls').addEventListener('beforexrselect',e=>e.preventDefault());
function updateHit(time,frame){
 if(!hitSource||placed||!frame)return;
 const ref=renderer.xr.getReferenceSpace();if(!ref)return;
 const viewer=frame.getViewerPose(ref);
 if(!viewer){reticle.visible=false;candidate=null;return;}
 const vp=viewer.transform.position;viewerPos.set(vp.x,vp.y,vp.z);
 let best=null;
 for(const result of frame.getHitTestResults(hitSource)){
  const pose=result.getPose(ref);if(!pose)continue;
  reticle.matrix.fromArray(pose.transform.matrix);reticle.matrix.decompose(point,q,scaleScratch);
  normal.set(0,1,0).applyQuaternion(q);
  const below=viewerPos.y-point.y;
  if(normal.y>.90&&below>.35&&(!usingFloor||Math.abs(point.y)<.25)){best=pose;break;}
 }
 if(!best){reticle.visible=false;candidate=null;stableSince=0;$('arStatus').textContent='Busca el suelo con buena luz y mueve el teléfono.';return;}
 reticle.matrix.fromArray(best.transform.matrix);reticle.matrixWorldNeedsUpdate=true;
 reticle.matrix.decompose(point,q,scaleScratch);reticle.visible=true;
 if(!candidate||candidate.distanceTo(point)>.075){candidate=point.clone();stableSince=time;}
 $('arStatus').textContent=AUTO_PLACE?'Mantén el teléfono estable…':'Toca el círculo para colocar el nacimiento.';
 if(AUTO_PLACE&&time>=readyAfter&&time-stableSince>850)place();
}

// 5. iOS: Quick Look usa el USDZ completo incluido en la carpeta casa.
$('prepareApple').hidden=true;
$('prepareApple').addEventListener('click',()=>{
 $('appleLink').href='./Nacimiento_Sarria_AR.usdz?v=20261216a';$('appleLink').hidden=false;
 status.textContent='Pulsa «Abrir nacimiento en AR» para colocarlo con Quick Look.';
});
async function detectSupport(){
 let ar=false;try{ar=!!(navigator.xr&&await navigator.xr.isSessionSupported('immersive-ar'));}catch(_){}
 let apple=false;try{apple=document.createElement('a').relList.supports('ar');}catch(_){}
 compatible=ar||apple;$('start').disabled=!ar;$('start').hidden=!ar;
 $('prepareApple').hidden=true;
 if(apple){
  $('appleLink').href='./Nacimiento_Sarria_AR.usdz?v=20261216a';$('appleLink').hidden=false;
  status.textContent='Pulsa «Abrir nacimiento en AR» para verlo con Quick Look.';
 }
 if(!ar&&!apple)status.textContent='Vista 3D disponible. Para colocar en el suelo, abre el enlace en un móvil compatible.';
}
detectSupport();
$('share').addEventListener('click',async()=>{
 const url=location.href.split('#')[0];
 if(navigator.share)try{await navigator.share({title:'Un nacimiento en casa · UPS',url});return;}catch(e){if(e.name==='AbortError')return;}
 try{await navigator.clipboard.writeText(url);status.textContent='Enlace copiado.';}
 catch(_){$('shareUrl').value=url;$('sharePanel').hidden=false;$('shareUrl').select();}
});
$('closeShare').addEventListener('click',()=>{$('sharePanel').hidden=true;});
let last=null;
renderer.setAnimationLoop((time,frame)=>{
 const dt=last===null?0:Math.max(0,Math.min((time-last)/1000,.1));last=time;
 if(!session||placed)for(const mixer of mixers)mixer.update(dt);
 if(renderer.xr.isPresenting)updateHit(time,frame);else controls.update();
 renderer.render(scene,camera);
});

// Modelo principal incluido en la carpeta casa.
const sarriaRoot=new THREE.Group();sarriaRoot.name='Nacimiento_Sarria_AR';scene.add(sarriaRoot);
let sarriaLoaded=false;
async function loadSarriaNacimiento(){
 try{
  const gltf=await loader.loadAsync('./Nacimiento_Sarria_AR.glb?v=20261216a');
  const model=gltf.scene;model.updateMatrixWorld(true);
  const bounds=new THREE.Box3().setFromObject(model);
  const dim=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
  if(bounds.isEmpty()||![dim.x,dim.y,dim.z].every(Number.isFinite))throw new Error('Modelo sin geometría válida');
  const scale=Math.min(5/Math.max(dim.x,.001),2.4/Math.max(dim.y,.001),3.5/Math.max(dim.z,.001));
  const fit=new THREE.Group();fit.scale.setScalar(scale);
  fit.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);fit.add(model);
  sarriaRoot.add(fit);sarriaRoot.position.set(0,.116,0);sarriaLoaded=true;pesebre.visible=false;
  console.info('Nacimiento_Sarria_AR.glb cargado como modelo principal.');
 }catch(e){console.warn('No se pudo cargar Nacimiento_Sarria_AR.glb; se conserva la vista alternativa.',e);sarriaRoot.visible=false;}
}
const sarriaReady=loadSarriaNacimiento();

// La selección y colocación usan el modelo Sarria si está disponible.
