import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const $=s=>document.getElementById(s),V=(...v)=>new T.Vector3(...v)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(51,1,.05,110),r=new T.WebGLRenderer({antialias:true})
document.body.append(r.domElement);r.setPixelRatio(Math.min(1.7,devicePixelRatio))
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.28
const controls=new OrbitControls(camera,r.domElement);controls.enablePan=false;controls.enableDamping=true;controls.minDistance=2;controls.maxDistance=30
scene.background=new T.Color(0x073646);scene.fog=new T.FogExp2(0x083b46,.046)
let seed=9
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const sky=new T.Mesh(new T.SphereGeometry(77,32,24),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 dir;
void main(){
vec3 n=normalize(dir);float l=pow(max(0.,dot(n,normalize(vec3(.32,1.,-.6)))),5.);
gl_FragColor=vec4(mix(vec3(.002,.026,.041),vec3(.012,.13,.17),smoothstep(-.045,.65,n.y))+l*vec3(.09,.24,.22),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb=mix(vec3(.03137,.23137,.27451),gl_FragColor.rgb,smoothstep(-.075,.56,n.y));
}`}))
scene.add(sky)
const hemi=new T.HemisphereLight(0x97e2e8,0x405964,1.4),sun=new T.DirectionalLight(0x8febee,2.1),light=new T.SpotLight(0xffedcd,355,29,.49,.86,1.55)
sun.position.set(6,17,-8);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.5,far:41});sun.shadow.normalBias=.018;sun.shadow.bias=-.00025
scene.add(hemi,sun,light,light.target)
const tex=(name,kind,n)=>{
 let t=new T.TextureLoader().load('pbr/'+name+'_'+kind+'.jpg');t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(n,n);t.anisotropy=4;if(kind==='Diffuse')t.colorSpace=T.SRGBColorSpace;return t
}
const mat=(color,opt={})=>new T.MeshStandardMaterial({color,roughness:.93,...opt})
const ground=new T.PlaneGeometry(96,96,180,180).rotateX(-Math.PI/2)
const p=ground.attributes.position
for(let i=0;i<p.count;i++){
 let x=p.getX(i),z=p.getZ(i);p.setY(i,-.12+.043*rand()+.065*Math.sin(z*1.6+x*.52)+Math.min(.6,Math.abs(z)*.027)*Math.cos(.54*x+.3*z))
}
ground.computeVertexNormals()
const bed=new T.Mesh(ground,mat(0x8e9d8b,{map:tex('coast_sand_03','Diffuse',21),normalMap:tex('coast_sand_03','nor_gl',21)}))
bed.receiveShadow=true;scene.add(bed)
const rock=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),mat(0x606259),1300),dummy=new T.Object3D()
for(let i=0;i<rock.count;i++){
 const x=(rand()-.5)*39,z=(rand()-.5)*31,s=.03+.29*rand()**5
 dummy.position.set(x,-.103+.065*Math.sin(z*1.6+x*.52)+Math.min(.6,Math.abs(z)*.027)*Math.cos(.54*x+.3*z),z)
 dummy.rotation.set(0,rand()*6,.22);dummy.scale.set(s*1.4,s*.63,s);dummy.updateMatrix();rock.setMatrixAt(i,dummy.matrix)
}
rock.receiveShadow=true;scene.add(rock)
const wood=mat(0xffffff,{vertexColors:true,map:tex('oak_wood_planks','Diffuse',1),normalMap:tex('oak_wood_planks','nor_gl',1),side:T.DoubleSide})
const hard=mat(0xffffff,{vertexColors:true,side:T.DoubleSide}),iron=0x323532,tar=0x695a41,pine=0xab9874
function build(h){
 const root=new T.Group(),parts=[[],[]],L=h?10:7
 function put(g,c,hard=false){
  if(g.index)g=g.toNonIndexed()
  const rgb=new T.Color(c).multiplyScalar(.69+rand()*.45),colors=new Float32Array(g.attributes.position.count*3)
  for(let i=0;i<colors.length;i+=3)rgb.toArray(colors,i)
  g.setAttribute('color',new T.BufferAttribute(colors,3));parts[+hard].push(g)
 }
 function box(c,x,y,z,w,d,b,rx=0,ry=0,rz=0,m=false){
  const g=new T.BoxGeometry(w,d,b),uv=g.attributes.uv
  const u=rand(),v=rand()
  for(let i=0;i<uv.count;i++)uv.setXY(i,u+uv.getX(i)*Math.min(3,w*.42),v+uv.getY(i)*Math.min(1,Math.max(d,b)*.24))
  put(g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z),c,m)
 }
 function bar(c,a,b,r,m=false,top=r){
  const dir=b.clone().sub(a),center=a.clone().lerp(b,.5)
  put(new T.CylinderGeometry(top,r,dir.length(),10).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize())).translate(...center.toArray()),c,m)
 }
 function curve(c,points,r,m=true){put(new T.TubeGeometry(new T.CatmullRomCurve3(points),Math.max(14,points.length*2),r,6),c,m)}
 const width=x=>.06+2.32*Math.max(0,1-Math.abs(x/L)**(x>0?2.45:3.9))**.72
 const top=x=>2.06+.58*(x/L)**4
 const side=(x,t,s)=>V(x,top(x)*t-.1,s*width(x)*(.15+.85*Math.sin(t*1.92)))
 box(tar,0,.1,0,L*2,.36,.33)
 for(let s of [-1,1]){
  for(let i=0;i<=30;i++){
   let x=L*(i/15-1),high=h?.95+rand()*.09:.39+rand()*.68
   if(Math.abs(x)>L*.8)high=1
   curve(pine,Array.from({length:7},(_,j)=>side(x,high*j/6,s)),.085,false)
  }
  for(let j=0;j<12;j++){
   let t=(j+.5)/12
   for(let i=0;i<48;i++){
    const x=(i/24-1)*L,b=x+L/24
    if(Math.abs(x)<.8*L && (h?rand()<.035:rand()<.12+.32*t||t>.62&&Math.sin(x*1.23+s)>.1))continue
    const a=side(x,t,s),e=side(b,t,s),mid=a.clone().lerp(e,.5)
    box(j%4===0?tar:pine,mid.x,mid.y,mid.z+s*.066,a.distanceTo(e)+.018,.183,.095,0,-Math.atan2(e.z-a.z,e.x-a.x),0)
   }
  }
  if(h)curve(tar,Array.from({length:30},(_,i)=>side((i/14.5-1)*L,1,s)),.115,false)
 }
 for(let x=-L+.4;x<L;x+=.73){
  let w=width(x)*.94,y=top(x)-.27
  if(Math.abs(x)>3||(!h&&rand()<.6))box(tar,x,y,0,.17,.22,w*2,rand()*(h?.015:.15))
  for(let z=-w+.13;z<w;z+=.24){
   if(Math.abs(x)<3&&Math.abs(z)<1.38||!h&&Math.abs(x)<5.2&&rand()<.61)continue
   box(pine,x,y+.148,z,.72,.084,.225,0,0,(rand()-.5)*(h?.018:.24))
  }
 }
 for(let s of [-1,1])box(tar,0,1.93,s*1.36,6.1,.25,.16)
 for(let i=0;i<(h?17:58);i++){
  let x=(rand()-.5)*L*2,z=(rand()>.5?1:-1)*(2.65+rand()*3.17)
  box(tar,x,.012+rand()*.085,z,.45+rand()*2.9,.09,.19,0,rand()*3,.045)
 }
 if(h){
  box(tar,0,.91,0,5.55,.14,2.32);for(let i=0;i<8;i++)for(let j=0;j<18;j++)for(let k=0;k<4;k++){
   if(rand()<.09*k)continue
   box([0xb34a29,0x924127,0xd37242][(rand()*3)|0],(j-8.5)*.291,1.02+k*.111,(i-3.5)*.25,.279,.099,.216,rand()*.08,rand()*.17,0,true)
  }
  bar(pine,V(-3.33,.25,0),V(-3.64,11,0),.216,false,.12)
  bar(pine,V(3.2,3.31,-.3),V(-1.3,.07,8.35),.17,false,.092)
  for(let y of [2.4,2.54,5.3,8.7])bar(iron,V(-3.33-y*.029,y,0),V(-3.33-y*.029,y+.11,0),.224-y*.008,true)
  for(let s of [-1,1])curve(tar,[V(-3.63,10,0),V(-4,6,1.18*s),V(-5.3,2,1.87*s)],.022)
  bar(tar,V(L-.25,1.32,0),V(L+.59,3.04,0),.162)
  for(let s of [-1,1])curve(pine,Array.from({length:19},(_,i)=>{const a=i*.349,r=.34-.013*i;return V(L+.31+Math.sin(a)*r,2.57+Math.cos(a)*r,s*(.092+.015*i))}),.059)
 }else{
  for(let z of [-.52,.52]){
   bar(iron,V(4.5,2.34,z),V(6.08,2.49,z),.075,true)
   box(pine,4.8,2.34,z,.18,.18,.96)
   curve(iron,[V(5.71,2.47,z-.39),V(6.08,2.49,z),V(5.71,2.47,z+.39)],.061)
   put(new T.TorusGeometry(.136,.033,6,16).rotateX(1.45).translate(4.48,2.34,z),iron,true)
  }
  bar(tar,V(4.1,2.26,-1.3),V(4.1,2.26,1.3),.20)
  for(let z of [-1,1])box(tar,4.1,2.13,z,.28,.67,.23)
  for(let i=0;i<4;i++)put(new T.TorusGeometry(.145,.055,7,18).rotateX(1.52).translate(3.26+rand()*.54,2.02,.21+rand()*.8),pine)
  box(iron,-5.17,2.24,.39,.61,.72,.49,0,.17,.14,true)
  box(0x161b18,-5.11,2.22,.65,.41,.38,.04,0,.17,.14,true)
  for(let y of [2.05,2.39])box(0x65523b,-5.11,y,.68,.44,.03,.04,0,.17,.14,true)
  bar(0x8c7849,V(-5.26,2.19,.716),V(-5.09,2.21,.684),.018,true)
  bar(iron,V(-5.2,2.55,.39),V(-5.32,3.04,.39),.104,true)
  bar(tar,V(-6,.12,3.18),V(3,.22,4.12),.171,false,.092)
 }
 for(let i=0;i<2;i++){
  const mesh=new T.Mesh(mergeGeometries(parts[i]),i?hard:wood)
  mesh.castShadow=mesh.receiveShadow=true;root.add(mesh)
 }
 scene.add(root);return root
}
const boats=[build(false),build(true)]
const motes=new T.BufferGeometry(),dust=[]
for(let i=0;i<4300;i++)dust.push((rand()-.5)*43,rand()*17,(rand()-.5)*43)
motes.setAttribute('position',new T.Float32BufferAttribute(dust,3))
const cloud=new T.Points(motes,new T.PointsMaterial({size:.023,color:0xa3dfda,transparent:true,opacity:.43,depthWrite:false,blending:T.AdditiveBlending}))
scene.add(cloud)
let h=false,view='all',auto=false,goal=null,at=null
const chosen=(id,on)=>$(id).setAttribute('aria-pressed',String(on))
function stopTour(){auto=controls.autoRotate=false;chosen('auto',false);goal=null}
function goto(id,snap=false){
 stopTour();view=id
 const portrait=innerWidth<innerHeight
 const L=h?10:7
 const cfg={
 all:[[L*.93,7.1,13.7],[1.3,1.36,0]],
 front:h?[[L+2.55,4.24,4.39],[L-1.11,2,0]]:[[6.48,5.03,2.82],[5.06,2.26,0]],
 cargo:h?[[1.52,6.53,2.1],[0,1.38,0]]:[[-2.85,4.76,3.8],[-5,2,.28]]
 }[id]
 at=V(...cfg[1]);goal=V(...cfg[0])
 if(portrait){goal.sub(at).multiplyScalar(id==='all'?1.25:1.26).add(at);at.y+=id==='all'?1.62:.77}
 controls.maxPolarAngle=Math.PI/2+.033
 controls.minDistance=id==='all'?6:2.6
 if(snap){camera.position.copy(goal);controls.target.copy(at);goal=null;controls.update()}
 for(const k of ['all','front','cargo'])chosen(k,k===id)
 $('story').textContent=(h?{
 all:'TageTure fraktade tegel och sjönk söder om Hjo. En mast står kvar. Den andra vilar över relingen.',
 front:'I fören beskriver dykarklubben ett vädurshorn. Här har det fått en spiralform i trä.',
 cargo:'Delar av tegellasten ligger kvar i skrovet. Stenarnas placering är en tolkning.'
 }:{
 all:'Potatisskutan sjönk norr om Hjo. Skrovet står på rätt köl, men mycket av träet har fallit sönder.',
 front:'På det skadade fördäcket syns två stockankare och ett ankarspel av trä.',
 cargo:'En dykare beskrev en gjutjärnskamin ombord 2008. Här syns en möjlig utformning vid aktern.'
 })[id]
}
function select(which){
 h=which;boats[0].visible=!h;boats[1].visible=h
 $('title').textContent=h?'Hajen':'Matilda'
 $('place').textContent=h?'Söder om Hjo · Abrahamstorp':'Norr om Hjo · Björkenäs'
 $('title').nextElementSibling.textContent=h?'31 m djup  ·  ca 20 m lång':'32 m djup  ·  ca 14 m lång'
 $('cargo').textContent=h?'Tegellasten':'Kaminen'
 chosen('m',!h);chosen('h',h);goto('all',true);history.replaceState(null,'',h?'#hajen':'#matilda')
}
$('m').onclick=()=>select(false);$('h').onclick=()=>select(true)
for(let id of ['all','front','cargo'])$(id).onclick=()=>goto(id)
$('auto').onclick=()=>{goal=null;controls.autoRotate=auto=!auto;controls.autoRotateSpeed=.68;chosen('auto',auto)}
$('lamp').onclick=()=>chosen('lamp',light.visible=!light.visible)
chosen('lamp',true)
$('info').onclick=()=>$('facts').showModal();$('close').onclick=()=>$('facts').close()
controls.addEventListener('start',stopTour)
function size(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();r.setSize(innerWidth,innerHeight)}
// Surface reference and boat-independent descent along a stylised buoy line.
camera.far=2400
const surface41=new T.Group();scene.add(surface41)
const clock41={value:0}
const bg41=new T.Mesh(new T.SphereGeometry(1550,40,22),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{t41:clock41},
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform float t41;
 float hash(vec2 p){return fract(sin(dot(mod(p,101.),vec2(33.27,76.45)))*16543.31);}
 float n(vec2 p){vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);}
 void main(){
 vec3 v=normalize(d);vec2 p=v.xz/(max(v.y,0.)+.055)*1.46;
 p.x+=t41*.006;float f=.57*n(p)+.25*n(p*2.35)+.12*n(p*5.)+.06*n(p*12.);
 float sun=max(0.,dot(v,normalize(vec3(-.44,.27,-1.))));
 vec3 c=mix(vec3(.64,.77,.81),vec3(.063,.254,.49),smoothstep(.0,.54,v.y));
 c=mix(c,vec3(.97,.92,.82),smoothstep(.48,.69,f)*smoothstep(.0,.14,v.y)*.87);
 c+=vec3(1.,.72,.44)*(.61*pow(sun,28.)+4.*pow(sun,620.)+32.*pow(sun,4900.));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}))
surface41.add(bg41)
const water41=new T.Mesh(new T.PlaneGeometry(2,2,248,248).rotateX(-Math.PI/2),new T.ShaderMaterial({
 uniforms:{t41:clock41},side:T.DoubleSide,
 vertexShader:`varying vec3 xyz;uniform float t41;
 float spread(float x){return 21.*x+sign(x)*pow(abs(x),11.)*1020.;}
 void main(){vec3 p=vec3(spread(position.x),0.,spread(position.z));
 p.y=.073*sin(p.x*1.7+p.z*.69-t41*3.1)+.042*sin(p.x*.62-p.z*2.6-t41*3.8)+.018*sin(p.z*4.4+p.x*3.67+t41*4.6);
 xyz=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`varying vec3 xyz;uniform float t41;
 vec2 wave(vec2 p,vec2 k,float t){return normalize(k)*cos(dot(p,k)+t);}
 void main(){
 vec2 p=xyz.xz;float t=t41;
 vec3 v=normalize(cameraPosition-vec3(0.,0.,0.)-vec3(xyz.x,modelMatrix[3].y+xyz.y,xyz.z));
 float dist=length(p);
 vec2 slope=.123*wave(p,vec2(1.7,.69),-t*3.1)+.111*wave(p,vec2(.62,-2.6),-t*3.8)+.103*wave(p,vec2(3.67,4.4),t*4.6);
 p+=slope*.37;
 slope+=(.049*wave(p,vec2(-7.3,9.3),t*5.7)+.043*wave(p,vec2(13.9,4.5),-t*6.2)+.052*wave(p,vec2(24.,-16.2),t*8.92)+.032*wave(p,vec2(42.4,28.),-t*10.6))*(1.-smoothstep(8.,45.,dist));
 float ring=length(p-vec2(-3.65,4.4));
 slope+=normalize(p-vec2(-3.65,4.4)+.0001)*.059*sin(20.*ring-t*5.)*exp(-ring*.74);
 vec3 N=normalize(vec3(-slope.x,1.,-slope.y));
 vec3 R=reflect(-v,N);
 float glint=max(0.,dot(R,normalize(vec3(-.44,.27,-1.))));
 float f=.035+.9*pow(1.-clamp(dot(N,v),0.,1.),4.);
 vec3 sky=mix(vec3(.65,.76,.82),vec3(.08,.27,.54),smoothstep(.0,.63,R.y));
 vec3 body=vec3(.012,.108,.139)*(.8+1.6*xyz.y);
 float shadow=smoothstep(.35,1.28,length((p-vec2(-3.65,4.75))*vec2(1.,.6)));
 vec3 c=mix(body,sky,f)*(.37+.63*shadow)+vec3(1.,.76,.49)*(.42*pow(glint,26.)+8.*pow(glint,530.));
 c=mix(c,vec3(.36,.52,.62),smoothstep(37.,550.,dist));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`.replace('modelMatrix[3].y','height41').replace('uniform float t41;', 'uniform float t41,height41;')}))
water41.material.uniforms.height41={value:32};water41.frustumCulled=false;surface41.add(water41)
// Distant wooded shore. The silhouettes are illustrative and carry no navigational data.
const far41=new T.Group();surface41.add(far41)
const land41=[],shade41=[]
for(let i=0;i<720;i++){
 const a=i/720*2.9-1.42,dist=391+43*Math.sin(a*7)+17*Math.cos(a*11)
 const y=5+3*Math.sin(a*8)+1.2*Math.sin(a*31)+rand()*3.2
 const b=new T.BoxGeometry(5,y+5,9).translate(dist*Math.sin(a),y*.5-2.5,-dist*Math.cos(a))
 const c=new T.Color(0x415e56).multiplyScalar(.64+.46*rand()),cols=[]
 for(let j=0;j<b.attributes.position.count;j++)cols.push(c.r,c.g,c.b)
 b.setAttribute('color',new T.Float32BufferAttribute(cols,3));land41.push(b)}
far41.add(new T.Mesh(mergeGeometries(land41),mat(0xffffff,{vertexColors:true})))
const buoy41=new T.Group();scene.add(buoy41)
const paint41=mat(0xf0480a,{roughness:.36}),band41=mat(0xfff7db,{roughness:.26}),metal41=mat(0x49585c,{metalness:.27,roughness:.38})
function part41(g,m,y){const o=new T.Mesh(g,m);o.position.y=y;buoy41.add(o);return o}
part41(new T.SphereGeometry(.474,48,32).scale(1,1.02,1),paint41,.112)
part41(new T.CylinderGeometry(.454,.477,.134,48),band41,.212)
part41(new T.CylinderGeometry(.117,.209,.19,28),paint41,.592)
part41(new T.TorusGeometry(.098,.021,10,26),metal41,.75)
part41(new T.CylinderGeometry(.06,.099,.126,18),metal41,-.356)
for(let i=0;i<4;i++)part41(new T.TorusGeometry(.473,.008,7,48).rotateX(Math.PI/2),paint41,.09+.013*i)
const tether41=new T.Group();scene.add(tether41)
const anchor41=V(-3.65,0,4.4)
const line41=new T.Mesh(new T.CylinderGeometry(.029,.033,1,14),mat(0xc9aa65,{roughness:.85}))
tether41.add(line41)
const knot41=new T.Mesh(new T.TorusGeometry(.095,.021,8,24),metal41);knot41.position.y=.35;tether41.add(knot41)
const weight41=new T.Mesh(new T.BoxGeometry(.78,.418,.65),mat(0x666557));weight41.position.y=.11;tether41.add(weight41);tether41.position.copy(anchor41)
const beads41=[]
for(let i=1;i<=6;i++){
 const o=new T.Mesh(new T.CylinderGeometry(.041,.041,.134,12),mat(i%2?0xe8c584:0xd8541f))
 beads41.push(o);tether41.add(o)}
const specks41=new T.BufferGeometry(),dots41=[]
for(let i=0;i<2400;i++)dots41.push(rand()*22-11,rand()*34,rand()*22-9)
specks41.setAttribute('position',new T.Float32BufferAttribute(dots41,3))
const dust41=new T.Points(specks41,new T.PointsMaterial({color:0xb7e6ec,transparent:true,size:.018,opacity:.35,depthWrite:false}));scene.add(dust41)
const air41=new T.Color(0xb9cfd9),blue41=new T.Color(0x176974),dark41=new T.Color(0x083b46)
const ambient41=new T.Color(0xe4f6ff),sub41=new T.Color(0x97e2e8)
const warm41=new T.Color(0xffebc8),sun41=new T.Color(0x8febee)


let progress41=0,direction41=0,mode41='surface',paused41=false,bottom41,look41,prior41=-1
const smooth41=T.MathUtils.smoothstep,clamp41=T.MathUtils.clamp
function site41(which){
 stopTour();select(which);progress41=0;direction41=0;paused41=false
 mode41='surface';$('place').textContent=h?'Söder om Hjo · Abrahamstorp':'Norr om Hjo · Björkenäs'
 bottom41=camera.position.clone();look41=controls.target.clone()
 controls.enabled=false
 $('north41').setAttribute('aria-pressed',String(!h));$('south41').setAttribute('aria-pressed',String(h))
 show41()
}
function show41(){
 const surface=mode41==='surface',explore=mode41==='wreck'
 document.body.dataset.mode=mode41
 $('story').textContent=surface?'Den orange bojen visar var du kan börja dyket.':explore?$('story').textContent:'Följ bojlinan till '+(direction41>0?'vraket':'ytan')+'.'
 $('go41').textContent=surface?'↓  Dyk till '+(h?'Hajen':'Matilda'):explore?'↑  Till ytan':paused41?'Fortsätt':'Pausa'
 $('skip41').textContent=direction41>0?'Visa vraket direkt':'Visa ytan direkt'
 $('skip41').hidden=surface||explore
 $('flip41').hidden=surface||explore
 $('flip41').textContent=direction41>0?'Vänd upp':'Vänd ner'
 $('meter41').hidden=surface
 $('guide41').hidden=!surface
 $('hint41').textContent=surface?'Välj vrak och följ bojen ner · Fri 3D-tolkning':explore?'Dra för att rotera · Zooma med hjul eller två fingrar · Fri 3D-tolkning':'Animerad färd · Djupet visar kamerans läge'
}
function transit41(){
 if(mode41==='moving'){paused41=!paused41;show41();return}
 if(mode41==='wreck'){direction41=-1;stopTour();bottom41=camera.position.clone();look41=controls.target.clone()}
 else direction41=1
 controls.enabled=false;paused41=false;mode41='moving';show41()
}
function finish41(){
 if(direction41>0){
 progress41=1;mode41='wreck';controls.enabled=true;goto('all',true);show41()
 }else site41(h)
}
$('go41').onclick=transit41
$('skip41').onclick=finish41
$('flip41').onclick=()=>{direction41*=-1;paused41=false;show41()}
$('m').onclick=$('north41').onclick=()=>site41(false)
$('h').onclick=$('south41').onclick=()=>site41(true)
r.domElement.addEventListener('click',e=>{
 if(mode41!=='surface')return
 const ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera)
 if(ray.intersectObject(buoy41,true).length)transit41()
})
function update41(t,dt){
 const H=h?31:32
 clock41.value=t
 const bob=.077*Math.sin(t*3.1+3.173)+.042*Math.sin(t*3.8+13.702)
 buoy41.position.copy(anchor41);buoy41.position.y=H+bob
 buoy41.rotation.z=.071*Math.sin(2.5*t);buoy41.rotation.x=.047*Math.cos(t*2.7)
 line41.position.y=(H+bob)/2;line41.scale.y=H+bob-.693
 beads41.forEach((v,i)=>v.position.y=H-5*(i+1))
 water41.position.y=H;water41.material.uniforms.height41.value=H
 far41.position.y=H;far41.rotation.y=h?.78:-.68
 if(mode41==='moving'&&!paused41&&!$('facts').open){
 progress41=clamp41(progress41+direction41*dt/11,0,1)
 if(progress41>=1||progress41<=0)finish41()
 }
 const u=progress41
 if(mode41!=='wreck'){
 const near=smooth41(u,0,.225),down=smooth41(u,.074,.872),reveal=smooth41(u,.57,1)
 const pan=1-smooth41(u,.02,.72)
 const portrait=innerWidth<innerHeight
 camera.position.set(-3.65+1.23+pan*1.78,H+1.38+(1-near)*.34+.071*Math.sin(t*1.3)*(1-near)-(H-7)*down,4.4+1.38+pan*(portrait?3.23:2.78))
 camera.position.lerp(bottom41,reveal)
 const aim=V(-3.65,H+.62-4.11*near-(H-7)*down,4.4)
 controls.target.copy(aim.lerp(look41,reveal));camera.lookAt(controls.target)
 }
 const depth=Math.max(0,H-camera.position.y),below=camera.position.y<H+.015
 const fog=smooth41(depth,.2,19),top=!below
 surface41.visible=top;sky.visible=below;dust41.visible=below
 bg41.position.copy(camera.position)
 cloud.visible=below;boats[0].visible=below&&!h;boats[1].visible=below&&h
 bed.visible=rock.visible=below
 hemi.color.copy(top?ambient41:sub41);hemi.intensity=top?2.23:1.75-.35*fog
 sun.color.copy(top?warm41:sun41);sun.intensity=top?2.86:2.63-.53*fog
 scene.fog.color.copy(top?air41:blue41).lerp(dark41,top?0:fog)
 scene.fog.density=top?.00186:mode41==='wreck'?scene.fog.density:.071-.017*fog
 if(top)light.intensity=0
 if(below&&mode41==='moving')light.intensity=84+fog*135
 dust41.position.set(.13*Math.sin(t),.27*Math.sin(.63*t),.17*Math.cos(t*.55))
 $('depth41').textContent=depth.toFixed(1).replace('.',',')+' m'
 $('depthBar41').style.height=(depth/H*100)+'%'
 $('wash41').style.opacity=String(.53*(1-smooth41(Math.abs(H-camera.position.y),0,.51)))
}
window.addEventListener('resize',()=>{size();if(mode41==='wreck')goto(view,true);else if(mode41==='surface')site41(h)})
size();site41(location.hash==='#hajen')
document.addEventListener('visibilitychange',()=>prior41=-1)


let prev=0
r.setAnimationLoop(ms=>{
 const dt=Math.min(.05,(ms-prev)/1000);prev=ms
 if(goal){
  const k=1-Math.exp(-dt*5.2)
  camera.position.lerp(goal,k);controls.target.lerp(at,k)
  if(camera.position.distanceTo(goal)<.008)goal=null
 }
 if(mode41==="wreck")controls.update(dt);sky.position.copy(camera.position);scene.fog.density=.039+Math.min(.035,.24/camera.position.distanceTo(controls.target))
 light.position.copy(camera.position);light.position.y+=.36;light.target.position.copy(controls.target)
 light.intensity=4.2*camera.position.distanceTo(controls.target)**1.55
 cloud.position.set(Math.sin(ms*.00011)*1.44,.3*Math.sin(ms*.00018),0)
 update41(ms*.001,prior41<0?0:Math.min(.2,(ms-prior41)*.001));prior41=ms;sky.position.copy(camera.position);r.render(scene,camera)
})



