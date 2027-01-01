// Parts of the 3D hero: stage, mascot, tool tiles and text.
import * as THREE from 'three';
import {SVGLoader} from 'three/examples/jsm/loaders/SVGLoader.js';
import {Font} from 'three/examples/jsm/loaders/FontLoader.js';
import {TextGeometry} from 'three/examples/jsm/geometries/TextGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {gsap} from 'gsap';
import face from './gabarito-3d.json';
const kidURL='/brand/mascot/duo.webp';
export {THREE, gsap};
export const C={ink:'#141412',paper:'#FAF9F6',sand:'#E3DDCC',stone:'#57534A',gold:'#D9A42B'};
export const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
export const $=s=>document.querySelector(s);
const font=new Font(face);
// The same five letter shapes the site uses
const SHAPES=['<circle cx="50" cy="50" r="48"/>','<path d="M50 2c12 0 15 12 24 14s18 6 18 18-4 12-4 18 8 14 2 24-18 6-26 12-10 10-20 8-10-10-20-14S4 78 4 66s8-12 8-20S4 30 12 20s18-2 24-8S42 2 50 2Z"/>','<rect x="4" y="4" width="92" height="92" rx="30"/>','<path d="M50 0 61 17 79 9 83 29 100 36 90 52 100 69 82 75 78 94 60 86 48 100 37 85 18 92 16 72 0 64 10 48 1 30 20 26 25 7 42 15Z"/>','<path d="M50 3a24 24 0 0 1 24 23 24 24 0 0 1 0 48 24 24 0 0 1-48 0 24 24 0 0 1 0-48A24 24 0 0 1 50 3Z"/>'];
const PAINT=[[C.ink,C.paper],[C.sand,C.ink],['#ffffff',C.ink],[C.stone,C.paper]];
const center=g=>{g.computeBoundingBox();const b=g.boundingBox;g.translate(-(b.min.x+b.max.x)/2,-(b.min.y+b.max.y)/2,-(b.min.z+b.max.z)/2);return g};
export const mat=(color,o={})=>new THREE.MeshPhysicalMaterial({color,roughness:.42,clearcoat:.55,clearcoatRoughness:.3,...o});
const shapeCache={};
function shapeGeo(i){if(shapeCache[i])return shapeCache[i];
 const p=new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg">${SHAPES[i]}</svg>`).paths[0].toShapes(true)[0];
 const s=new THREE.Shape(p.getPoints(20).map(v=>new THREE.Vector2((v.x-50)/50,(50-v.y)/50)));
 return shapeCache[i]=toCreasedNormals(center(new THREE.ExtrudeGeometry(s,{depth:.34,bevelThickness:.11,bevelSize:.09,bevelOffset:-.09,bevelSegments:5,curveSegments:20})),.7)}
const textCache={};
export function textGeo(t,size,depth=.1,bevel=.014){const k=[t,size,depth,bevel].join();return textCache[k]||=center(new TextGeometry(t,{font,size,depth,curveSegments:8,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3}))}
// A thick tool tile, about 2 units wide at size 1
export function tile(letter,i,size=1){const g=new THREE.Group(),[bg,fg]=PAINT[i%4],b=new THREE.Mesh(shapeGeo(i%5),mat(bg)),t=textGeo(letter.toUpperCase(),.82,.07),m=mat(fg);
 const f=new THREE.Mesh(t,m),r=new THREE.Mesh(t,m);f.position.z=.3;r.position.z=-.3;r.rotation.y=Math.PI;g.add(b,f,r);g.scale.setScalar(size);g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});return g}
export function star(size=.3){const s=new THREE.Shape();s.moveTo(0,1);for(const [x,y] of [[1,0],[0,-1],[-1,0],[0,1]])s.quadraticCurveTo(0,0,x,y);const m=new THREE.Mesh(toCreasedNormals(center(new THREE.ExtrudeGeometry(s,{depth:.12,bevelThickness:.12,bevelSize:.06,bevelSegments:4,curveSegments:12})),.6),mat(C.gold,{metalness:.35,roughness:.3}));m.scale.setScalar(size);m.castShadow=true;return m}
// The mascot is the original picture on a flat card: no lighting, no recolouring
export function kid(height){const t=new THREE.TextureLoader().load(kidURL);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const g=new THREE.PlaneGeometry(height*657/1150,height);g.translate(0,height/2,0);
 return new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.04,toneMapped:false,side:THREE.DoubleSide}))}
export function stage(canvas,{fov=30,dist=14,y=0,look=0}={}){
 const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,1.75));r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.NeutralToneMapping;
 const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(fov,1,.1,80);scene.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.75;
 const sun=new THREE.DirectionalLight('#fff6e6',1.9);sun.position.set(-4,8,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=6;sun.shadow.bias=-.0006;Object.assign(sun.shadow.camera,{left:-10,right:10,top:8,bottom:-8,far:34});scene.add(sun);
 const S={r,scene,cam,sun,w:0,h:0,vw:0,vh:0,narrow:false,mouse:new THREE.Vector2(),resizers:[],ticks:[]};
 const size=()=>{const b=canvas.getBoundingClientRect();if(!b.width)return;S.w=b.width;S.h=b.height;r.setSize(S.w,S.h,false);cam.aspect=S.w/S.h;cam.position.set(0,y,dist);cam.lookAt(0,look,0);cam.updateProjectionMatrix();S.vh=2*dist*Math.tan(fov*Math.PI/360);S.vw=S.vh*cam.aspect;S.narrow=S.w<800;S.resizers.forEach(f=>f())};
 S.onSize=f=>{S.resizers.push(f);f()};size();S.size=size;addEventListener('resize',size);
 addEventListener('pointermove',e=>S.mouse.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2));
 let seen=true;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(canvas);
 const clock=new THREE.Clock();S.frame=(dt,t)=>{S.ticks.forEach(f=>f(dt,t));r.render(scene,cam)};
 gsap.ticker.add(()=>{const dt=Math.min(clock.getDelta(),.04);if(seen&&!document.hidden)S.frame(dt,clock.elapsedTime)});
 const v=new THREE.Vector3();S.toScreen=(o,dy=0)=>{o.getWorldPosition?o.getWorldPosition(v):v.copy(o);v.y+=dy;v.project(cam);return {x:(v.x+1)/2*S.w,y:(1-v.y)/2*S.h}};
 return S}
