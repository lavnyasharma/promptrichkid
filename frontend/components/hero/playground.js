// The home page hero. The scene is made once, then moved back in each time Home opens.
import * as CANNON from 'cannon-es';
import {THREE,gsap,C,calm,stage,kid,tile,star,textGeo,mat} from './kit.js';
let refit;const box=document.createElement('div');box.className='toy-scene';box.innerHTML=`<canvas aria-hidden="true"></canvas><div class="toy-tip" aria-hidden="true"></div><div class="toy-acts"><button class="btn small toy-shake" type="button">Shake it</button><button class="btn small toy-tidy" type="button">Tidy up</button></div>`;
const $=s=>box.querySelector(s);
function start(TOOLS){
const S=stage($('canvas'),{y:.9,look:.15}),{scene}=S;S.sun.position.set(-5,9,8);S.sun.intensity=1.25;scene.environmentIntensity=.62;
const W=new CANNON.World({gravity:new CANNON.Vec3(0,-15,0)});W.allowSleep=true;W.solver.iterations=14;W.defaultContactMaterial.friction=.45;W.defaultContactMaterial.restitution=.22;
const fade=()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,10,128,128,126);g.addColorStop(0,'#fff');g.addColorStop(.5,'#777');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,256,256);return new THREE.CanvasTexture(c)};
const back=new THREE.Group();scene.add(back);
const sun=new THREE.Mesh(new THREE.CircleGeometry(1,72),new THREE.MeshBasicMaterial({color:C.sand,toneMapped:false}));back.add(sun);const k=kid(1);back.add(k);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshStandardMaterial({color:'#3a3730',roughness:1,envMapIntensity:.25,transparent:true,depthWrite:false,alphaMap:fade()}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;ground.renderOrder=-1;scene.add(ground);
const wall=(x,y,z,rx,ry)=>{const b=new CANNON.Body({mass:0,shape:new CANNON.Plane()});b.quaternion.setFromEuler(rx,ry,0);b.position.set(x,y,z);W.addBody(b);return b};
const fl=wall(0,0,0,-Math.PI/2,0),wl=wall(0,0,0,0,Math.PI/2),wr=wall(0,0,0,0,-Math.PI/2),wb=wall(0,0,-1.25,0,0),wf=wall(0,0,1.9,0,Math.PI);
const things=[];
function put(mesh,shape,mass,info){const b=new CANNON.Body({mass,linearDamping:.06,angularDamping:.18,sleepSpeedLimit:.14,sleepTimeLimit:.6});b.addShape(shape);W.addBody(b);scene.add(mesh);const o={mesh,b,info};mesh.traverse(m=>m.userData.o=o);things.push(o);return o}
let U=1,letters=[],y0=0;
function build(){things.splice(0).forEach(o=>{W.removeBody(o.b);scene.remove(o.mesh)});letters=[];const n=S.narrow;U=n?Math.min(.62,S.vw/6.6):Math.min(1,S.vw/12.5,S.vh/7.2);y0=-S.vh/2+(n?1.05:.95);
 fl.position.y=y0;ground.position.set(0,y0,.3);ground.scale.set(S.vw*1.25,7,1);wl.position.x=-S.vw/2*.93;wr.position.x=S.vw/2*.93;
 const kh=n?S.vh*.46:S.vh*.53;k.scale.setScalar(kh);k.position.set(0,y0-kh*.03,-1.75);const R=n?S.vw*.42:S.vh*.23;sun.scale.setScalar(R);sun.position.set(0,y0+kh*.52,-2.1);
 const size=(n?1.75:2.35)*U,gap=(n?1.02:1.42)*U,mid=(n?.42:1.1)*U;
 [['F',-mid-gap*1.5],['R',-mid-gap*.5],['E',mid+gap*.5],['E',mid+gap*1.5]].forEach(([c,x],i)=>{const g=textGeo(c,size,.62*U,.05*U),bb=g.boundingBox,m=new THREE.Mesh(g,mat(C.paper));m.castShadow=m.receiveShadow=true;const h=new CANNON.Vec3((bb.max.x-bb.min.x)/2,(bb.max.y-bb.min.y)/2,(bb.max.z-bb.min.z)/2),o=put(m,new CANNON.Box(h),6,null);o.home=[x,y0+h.y+.01,.55];letters.push(o)});
 TOOLS.slice(0,n?9:20).forEach(([name,job],i)=>{const r=(n?.66:.6)*U*(.84+(i*7%5)*.1),g=tile((name.normalize('NFKD').match(/[a-z0-9]/i)||['F'])[0],i,r),round=i%5!==2,sh=round?new CANNON.Cylinder(r*.97,r*.97,r*.56,12):new CANNON.Box(new CANNON.Vec3(r*.9,r*.9,r*.28));const o=put(g,sh,1.1,[name,job]);if(round){o.b.shapes.length=0;o.b.shapeOffsets.length=0;o.b.shapeOrientations.length=0;o.b.addShape(sh,new CANNON.Vec3(),new CANNON.Quaternion().setFromEuler(Math.PI/2,0,0))}o.i=i});
 for(let i=0;i<(n?3:6);i++){const r=.24*U,o=put(star(r*1.25),new CANNON.Sphere(r),.3,null);o.i=20+i}
 tidy(true)}
const zero=b=>{b.velocity.setZero();b.angularVelocity.setZero();b.wakeUp()};
function rain(){const loose=things.filter(o=>!o.home);loose.forEach((o,j)=>{const side=j%2?1:-1,x=side*(S.vw*(.2+.25*((j*13%10)/10)));o.b.position.set(x,S.vh/2+1.2+j*.55*U,.25+(j%3)*.35);o.b.quaternion.setFromEuler(j*.3,j*.5,j);zero(o.b)})}
function tidy(hard){letters.forEach(o=>{const [x,y,z]=o.home;if(hard||calm){o.b.position.set(x,y,z);o.b.quaternion.set(0,0,0,1);zero(o.b);return}
 o.b.type=CANNON.Body.KINEMATIC;o.b.collisionResponse=false;zero(o.b);const p=o.b.position.clone(),q=o.b.quaternion.clone(),e=new CANNON.Quaternion(),s={v:0};gsap.to(s,{v:1,duration:.7,ease:'power3.inOut',onUpdate(){o.b.position.set(p.x+(x-p.x)*s.v,p.y+(y-p.y)*s.v+Math.sin(s.v*Math.PI)*.9,p.z+(z-p.z)*s.v);q.slerp(e,s.v,o.b.quaternion)},onComplete(){o.b.type=CANNON.Body.DYNAMIC;o.b.collisionResponse=true;zero(o.b)}})});rain()}
build();let bw=S.w;const fit=()=>{if(Math.abs(S.w-bw)<2)return;bw=S.w;build();if(calm)settle()};addEventListener('resize',fit);
// Turn each tool gently towards the viewer, so its letter stays readable in the pile
const nz=new CANNON.Vec3(),want=new CANNON.Vec3(),tq=new CANNON.Vec3(),Z=new CANNON.Vec3(0,0,1),Y=new CANNON.Vec3(0,1,0),up=new CANNON.Vec3();
function face(){for(const o of things){const b=o.b;if(b.sleepState===2||b.type!==CANNON.Body.DYNAMIC)continue;if(o.home){b.force.z+=(.55-b.position.z)*b.mass*6;continue}b.quaternion.vmult(Z,nz);want.set(Math.sin(o.i*2.4)*.34,Math.cos(o.i*1.7)*.16,1);if(nz.z<0)want.scale(-1,want);want.normalize();nz.cross(want,tq);const k=b.mass*13*U;b.torque.x+=tq.x*k-b.angularVelocity.x*k*.09;b.torque.y+=tq.y*k-b.angularVelocity.y*k*.09;b.quaternion.vmult(Y,up);const lean=Math.sin(o.i*1.9)*.3,ex=up.x+lean*up.y;b.torque.z+=(up.y<0?Math.sign(ex)||1:ex)*k*.7-b.angularVelocity.z*k*.07;b.force.z+=(.55-b.position.z)*b.mass*16-b.velocity.z*b.mass*2}}
const sync=()=>things.forEach(o=>{o.mesh.position.copy(o.b.position);o.mesh.quaternion.copy(o.b.quaternion)});
const settle=()=>{for(let i=0;i<420;i++){face();W.step(1/60)};sync()};if(calm)settle();
// Grab and throw
const ray=new THREE.Raycaster(),v2=new THREE.Vector2(),plane=new THREE.Plane(),hitp=new THREE.Vector3(),cv=$('canvas'),tip=$('.toy-tip');let held=null;
const aim=e=>{const b=cv.getBoundingClientRect();v2.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(v2,S.cam)};
const pick=e=>{aim(e);const h=ray.intersectObjects(things.map(o=>o.mesh),true)[0];return h&&{o:h.object.userData.o,p:h.point}};
cv.addEventListener('pointerdown',e=>{const h=pick(e);if(!h)return;cv.setPointerCapture(e.pointerId);const {o,p}=h;held={o,t:o.b.position.clone(),off:new THREE.Vector3().copy(o.b.position).sub(p)};plane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),p);held.z=p.z;o.b.wakeUp();cv.classList.add('hold');tell(o)});
cv.addEventListener('pointermove',e=>{if(held){aim(e);if(ray.ray.intersectPlane(plane,hitp)){const t=held.t;t.x=THREE.MathUtils.clamp(hitp.x+held.off.x,-S.vw/2+.3,S.vw/2-.3);t.y=Math.max(y0+.3,hitp.y+held.off.y);t.z=.6}}else if(e.pointerType==='mouse'){const h=pick(e);tell(h?h.o:null)}});
const drop=()=>{if(!held)return;const v=held.o.b.velocity,s=v.length(),max=17;if(s>max)v.scale(max/s,v);held=null;cv.classList.remove('hold');tell(null)};cv.addEventListener('pointerup',drop);cv.addEventListener('pointercancel',drop);cv.addEventListener('pointerleave',()=>{if(!held)tell(null)});
let told=null;function tell(o){told=o&&o.info?o:null;if(told){const b=document.createElement('strong');b.textContent=told.info[0];tip.replaceChildren(b,told.info[1])};tip.style.opacity=told?1:0}
$('.toy-shake').onclick=()=>things.forEach((o,i)=>{o.b.wakeUp();const q=o.home?.55:1;o.b.velocity.set((Math.random()-.5)*9*q,(6+Math.random()*6)*q,(Math.random()-.5)*2);o.b.angularVelocity.set((Math.random()-.5)*9*q,(Math.random()-.5)*9*q,(Math.random()-.5)*9*q)});
$('.toy-tidy').onclick=()=>{tidy(false);if(calm)settle()};
const m={x:0};let acc=0;
S.ticks.push((dt,t)=>{acc=Math.min(acc+dt,.05);while(acc>=1/90){if(held){const b=held.o.b;b.velocity.set((held.t.x-b.position.x)*16,(held.t.y-b.position.y)*16,(held.t.z-b.position.z)*16);b.angularVelocity.scale(.94,b.angularVelocity);b.wakeUp()}face();W.step(1/90);acc-=1/90}sync();
 // Bring back anything that escapes
 things.forEach(o=>{const p=o.b.position;if(p.y<y0-3||Math.abs(p.x)>S.vw||Math.abs(p.z)>6){p.set(0,S.vh/2+1,.4);zero(o.b)}});
 if(!calm){m.x+=(S.mouse.x-m.x)*Math.min(1,dt*3);S.cam.position.x=m.x*.45;S.cam.lookAt(0,.15,0);k.rotation.y=m.x*.1}
 if(told){const s=S.toScreen(told.mesh),b=tip.offsetWidth/2+8;tip.style.transform=`translate(${Math.min(Math.max(s.x,b),S.w-b)}px,${s.y-S.h/S.vh*.62*U-10}px) translate(-50%,-100%)`}});
if(!calm)gsap.from(back.position,{y:-S.vh*.7,duration:.9,ease:'power4.out'});
refit=()=>{S.size();fit()}}
export function mount(slot,tools){slot.append(box);refit?refit():start(tools)}
