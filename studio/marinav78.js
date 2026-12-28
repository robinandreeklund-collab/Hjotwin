const rigging78=[]
// Origin of each berth is its anchor on the mapped edge. Local +Z points into water.
const marina11=await (async()=>{
const {slots:rawSlots68,docks,guestZ}=await json('berths36.json')
const slots=rawSlots68.filter(([x,z,nx,nz,s,k,i])=>!(i===8&&x< -310&&z>199))
const white=0xe6e1d3,steel=0xa8afb3,rubber=0x20262b,teak=0xad794e,ink=0x182732,navy=0x223356,ice=0xacc5cf
const hulls=[0xefe9de,0x243f55,0xdeddd5,0x21544d,0xf6f2e7,0x7d3029],covers=[navy,0xb09269,0x33404a,0xe6dcc8,0x315367,0x292a30]
const M=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.48,metalness:.09})
const dark=C(ink)
M.onBeforeCompile=s=>{
 s.uniforms.sun11=U.day
 s.fragmentShader='uniform float sun11;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 float win=1.-step(.004,distance(vColor.rgb,vec3(${dark.r},${dark.g},${dark.b})));
 roughnessFactor=mix(roughnessFactor,.115,win);
 totalEmissiveRadiance+=win*(vec3(.17,.089,.034)*pow(1.-sun11,3.)+sun11*vec3(.04,.081,.11)*pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),2.));
 `)
}
let p=[],colors=[]
function vert(c,x,y,z){p.push(x,y,z);colors.push(c.r,c.g,c.b)}
function quad(c,a,b,d,e){let k=C(c);for(let t of [a,b,d,d,e,a])vert(k,...t)}
function add(c,g,x=0,y=0,z=0){
 if(g.index)g=g.toNonIndexed()
 let k=C(c),a=g.attributes.position
 for(let j=0;j<a.count;j++)vert(k,a.getX(j)+x,a.getY(j)+y,a.getZ(j)+z)
}
function box(c,x,y,z,w,h,d,r=0,a=0){add(c,new T.BoxGeometry(w,h,d).rotateX(r).rotateZ(a),x,y,z)}
function pipe(c,a,b,r=.016,n=6){
 let v=V(...a),d=V(...b).sub(v)
 add(c,new T.CylinderGeometry(r,r,d.length(),n).applyQuaternion(new T.Quaternion().setFromUnitVectors(up,d.clone().normalize())),...v.addScaledVector(d,.5).toArray())
}
function shell(){
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();p=[];colors=[];return g
}
function loft(c,y,z,w,d,Y,Z,W,D){
 let prev
 for(let j=0;j<=4;j++){let i=j%4,x=i<2?1:-1,l=i==0||i==3?-1:1
 let a=[x*w,y,z+l*d],b=[x*W,Y,Z+l*D]
 if(prev)quad(c,...prev,b,a)
 prev=[a,b]}
 box(c,0,Y,Z,2*W,.026,2*D)
}
function vessel(k,fine){
 const sail=k%3!==2,paint=hulls[k],accent=covers[k]
 const ribs=[[-3.9,.024,1.08],[-3.21,.483,.967],[-2.49,.846,.88],[-1.42,1.135,.81],[-.18,1.254,.786],[1.1,1.243,.766],[2.46,1.119,.739],[3.38,.938,.75]]
 const belts=[[-.48,.46,0],[.025,.82,0],[.1,.884,0],[.83,.994,1],[.87,1,1],[.947,1,1],[1,.992,1],[1,.846,1]]
 const at=(i,j,s)=>{let [z,w,h]=ribs[i],[a,b,d]=belts[j];return [s*w*b,d?h*a:a,z-(1-b)*z*.21]}
 for(let s of [-1,1])for(let i=1;i<ribs.length;i++){
 for(let j=1;j<belts.length;j++){
 if(!fine&&[4,5].includes(j))continue
 let t=!fine&&j==6?3:j-1
 quad([0,0x293438,0xcfbda0,paint,accent,white,rubber,white][j],at(i-1,t,s),at(i,t,s),at(i,j,s),at(i-1,j,s))}
 let a=at(i-1,7,s),b=at(i,7,s)
 quad(i<6?white:teak,a,b,[0,b[1],b[2]],[0,a[1],a[2]])
 }
 for(let j=1;j<=6;j++)quad(j===1?rubber:paint,at(7,j,-1),at(7,j,1),at(7,j-1,1),at(7,j-1,-1))
 if(sail){
 loft(white,.77,-.32,.89,1.88,1.07,-.29,.738,1.56)
 loft(ink,1.063,-.29,.738,1.56,1.3,-.17,.648,1.33)
 box(white,0,1.33,-.17,1.42,.09,2.77)
 pipe(steel,[0,1.37,-.76],[0,10.36,-.76],.067,8)
 pipe(accent,[0,2.17,-.68],[0,2.13,3.04],.121,8)
 box(accent,0,2.22,1.13,.205,.28,3.46)
 if(fine){
 for(let y of [4.79,7.36])pipe(steel,[-.88,y,-.76],[.88,y,-.76],.024)
 for(let z of [.47,-.53,-1.23])box(white,0,1.18,z,1.44,.22,.077)
 for(let s of [-1,1]){
 pipe(steel,[s*1.16,.83,-.28],[0,10.28,-.76],.011,4)
 pipe(steel,[s*.869,.76,3.23],[0,10.28,-.76],.008,4)
 box(teak,s*.77,.867,2.28,.348,.156,1.85)
 for(let z of [1.71,2.63])pipe(steel,[s*.895,.87,z],[s*.895,1.012,z],.081)}
 pipe(white,[0,1.11,-3.81],[0,10.28,-.76],.027,6)
 for(let z=-.43;z<3;z+=.68)box(white,0,2.213,z,.236,.332,.038)
 box(teak,0,1.31,1.13,.738,.21,.56)
 box(ink,0,1.4,-1.05,.72,.059,.61)
 add(steel,new T.TorusGeometry(.317,.017,5,21),0,1.39,2.76)
 pipe(steel,[0,.78,2.78],[0,1.42,2.78],.042)
 for(let j=0;j<3;j++){let x=.317*Math.sin(j*1.047),y=.317*Math.cos(j*1.047);pipe(steel,[-x,1.39-y,2.76],[x,1.39+y,2.76],.012)}
 }
 }else{
 loft(white,.77,-.12,1.015,1.92,1.27,-.11,.947,1.651)
 loft(ink,1.27,-.11,.945,1.65,2.065,.169,.84,1.18)
 box(white,0,2.123,.173,1.939,.113,2.66)
 box(accent,0,2.195,.172,1.771,.054,2.56)
 box(rubber,0,.574,3.61,.585,.914,.61)
 box(steel,0,.64,3.61,.595,.1,.623)
 if(fine){
 for(let z of [-.42,.56,1.33])box(white,0,1.666,z,1.792,.799,.082)
 pipe(white,[0,1.28,-1.76],[0,2.09,-1.012],.049)
 pipe(steel,[0,2.2,.96],[.13,3.49,1.25])
 box(white,0,2.32,.51,.51,.253,.34)
 for(let s of [-1,1])box(accent,s*.937,.946,2.346,.21,.395,1.719)
 }}
 if(fine){
 for(let s of [-1,1]){
 let prev
 for(let j of [0,1,2,3,4,5,6,7]){
 let [x,y,z]=at(j,6,s),b=[x*.954,y+.539,z]
 pipe(steel,[x*.954,y,z],b,.019)
 if(prev)pipe(j<3||j>6?steel:white,prev,b,j<3||j>6?.022:.01,5)
 prev=b
 }
 for(let z of [-1.13,.82,1.94]){
 let x=s*(Math.abs(z)>1.5?1.265:1.319)
 pipe(white,[x*.88,1.274,z],[x,.643,z],.012)
 pipe(white,[x,.224,z],[x,.656,z],.095,10)
 for(let y of [.22,.652])add(navy,new T.SphereGeometry(.094,8,5),x,y,z)}
 for(let z of [-1.63,-.82,.017])add(ink,new T.SphereGeometry(.115,10,5).scale(.31,.67,1.449),s*(z< -1.5?1.083:1.222),.497,z)
 }
 pipe(steel,[0,.754,3.26],[0,2.33,3.497],.024)
 for(let [x,y,w,h,c] of [[.39,2.057,.78,.452,0x12528a],[.39,2.057,.78,.084,0xfdcd38],[.273,2.057,.083,.452,0xfdcd38]])
 box(c,x,y,3.49,w,h,h<.1?.016:w<.1?.024:.008)
 }
 return shell()
}

// Double-ended Vättern hull, local bow at -Z. Stations follow the sheer line.
function snipa36(k,fine){
 const wood36=[0x9b5931,0xaa713e,0x854127][k],varnish=[0x613a23,0x744425,0x4f3122][k]
 const stripe=[0x28514a,0xe4ddca,0x2d4556][k],oak=0x9b7047
 const N=fine?24:12
 // Nine overlapping strakes on each side with a narrow raised edge.
 function skin(u,v,side,lip=0){
  const above=Math.pow(Math.abs(u),2.65),beam=.846*(1-Math.pow(Math.abs(u),2.18))*(1-.067*u)
  const half=.018+beam*(.051+.949*Math.sin(v*1.445)**.69)
  const keel=-.358+.462*above,rim=.512+.264*above-.048*u
  return [side*(half+lip),keel+(rim-keel)*v,u*(2.71+.241*v)]
 }
 const bands=fine?9:4
 for(const sign of [-1,1]){
  for(let i=0;i<N;i++){
   const u=2*i/N-1,v=2*(i+1)/N-1
   for(let j=0;j<bands;j++){
    const a=j/bands,b=(j+1)/bands
    const l=skin(u,a,sign,.012),r=skin(v,a,sign,.012)
    quad(j===bands-1?stripe:j/bands<.29?0x44332a:j%2?wood36:new T.Color(wood36).multiplyScalar(.86).getHex(),
         l,r,skin(v,b,sign),skin(u,b,sign))
    if(fine&&j>0)quad(varnish,skin(u,a,sign),skin(v,a,sign),r,l)
   }
   const a=skin(u,1,sign),b=skin(v,1,sign)
   quad(varnish,a,b,[b[0]*.91,b[1]+.016,b[2]],[a[0]*.91,a[1]+.016,a[2]])
   if(fine)pipe(oak,a,b,.027,5)
   const f=skin(u,.42,sign),g=skin(v,.42,sign)
   quad(0x885738,f,g,[0,g[1]-.02,g[2]],[0,f[1]-.02,f[2]])
  }
  if(fine){
   for(let i=-5;i<=5;i++){
    const u=i*.147
    for(let j=0;j<3;j++)pipe(oak,skin(u,.42+.19*j,sign,-.023),skin(u,.61+.19*j,sign,-.023),.02,5)
   }
   for(let i=1;i<=3;i++)box(wood36,sign*(i-.54)*.146,.047,0,.136,.049,4.16-.24*i)
   for(let z of [-.54,1.14]){
    let rail=skin(z/2.95,1,sign);pipe(steel,rail,[rail[0],rail[1]+.107,rail[2]],.012)
    add(steel,new T.TorusGeometry(.049,.009,4,10),rail[0],rail[1]+.134,rail[2])
   }
   for(let u of [-.99,.99])pipe(varnish,skin(u,0,sign),skin(u,1,sign),.035,5)
   for(let z of [-1.22,.71]){
    let rail=skin(z/2.95,1,sign)
    const x=rail[0]*1.094
    pipe(0xe4d5b9,rail,[x,.36,z],.007,4)
    add(0xe3dece,new T.SphereGeometry(.081,7,5).scale(1,1.58,1),x,.267,z)
   }
  }
 }
 for(let z of [-1.72,-.83,.52,1.69]){
  const w=Math.abs(skin(z/2.89,.81,1)[0])
  box(0xc4935a,0,.355+.021*z*z,z,2*w,.053,.272)
 }
 for(let side of [-1,1]){
  const a=skin(.74*side,1,1),b=skin(.74*side,1,-1)
  quad(wood36,a,b,skin(side,1,-1),skin(side,1,1))
  if(fine){
   pipe(0xb38251,[side*.27,.442,-1.58],[side*.48,.474,.98],.024)
   box(0xc0935a,side*.48,.474,1.32,.128,.029,.681)
  }
 }
 if(k!==2){
  // Rigged alongside with the sail struck and a canvas cover on the boom.
  pipe(varnish,[0,.04,-.83],[0,4.936,-.83],.048,8)
  pipe(wood36,[0,4.88,-.83],[0,5.397,-.83],.035,7)
  pipe(oak,[0,.967,-.85],[0,1.106,2.1],.035)
  pipe(k?0x354858:0xd9cdb5,[0,1.045,-.736],[0,1.172,1.985],.091,8)
  if(fine){
   for(let z=-.62;z<2;z+=.51)pipe(varnish,[0,1.076+.047*z,z],[0,1.077+.047*z,z+.025],.097)
   for(let sign of [-1,1])pipe(0x6a685a,[sign*.789,.54,-.54],[0,4.763,-.83],.006,4)
   pipe(0x6a685a,[0,.79,-2.889],[0,4.844,-.83],.007,4)
   pipe(0x867454,[0,1.124,2.016],[0,5.263,-.83],.007,4)
  }
 }
 if(fine){
  for(let r of [.117,.142,.166])add(0xb9905e,new T.TorusGeometry(r,.012,4,14).rotateX(Math.PI/2),.12,.451,-1.72)
  box(0x7b4028,0,.233,2.996,.059,.778,.218,-.16)
  pipe(oak,[0,.655,2.983],[.19,.681,1.362],.029)
 }
 return shell()
}
const batches=[]
function batch(g,n,shadow=true){
 let obj=new T.InstancedMesh(g,M,n);obj.frustumCulled=false;obj.castShadow=shadow;obj.receiveShadow=true;obj.count=0;scene.add(obj);batches.push(obj);return obj
}
const models=hulls.map((_,k)=>[batch(vessel(k,false),slots.length,false),batch(vessel(k,true),slots.length)])
for(let k=0;k<3;k++)models.push([batch(snipa36(k,false),5,false),batch(snipa36(k,true),5)])
// Cleats and tie lines. End points follow each hull independently.
box(rubber,0,.023,0,.394,.046,.169)
for(let x of [-.084,.084])pipe(steel,[x,.04,0],[x,.124,0],.033)
pipe(steel,[-.227,.129,0],[.227,.129,0],.034)
const cleats=batch(shell(),slots.length*2)
pipe(0xdac6a0,[0,0,0],[0,1,0],.014,5)
const cord=batch(shell(),slots.length*4,false)

for(let j=0;j<5;j++)box([0xa78a71,0x92745d,0x9c8170,0xa28772,0x947968][j],.185*j-.37,-.061,0,.18,.122,2.64)
for(let z of [-1.257,1.257]){
 box(0x5f4b39,0,-.256,z,.925,.363,.161)
 for(let x of [-.356,.382])quad(steel,[x-.02,.003,z-.02],[x+.02,.003,z-.02],[x+.02,.003,z+.02],[x-.02,.003,z+.02])
}
const timber=batch(shell(),1200)
pipe(0x493931,[0,-1.62,0],[0,.23,0],.128,9);pipe(steel,[0,.15,0],[0,.26,0],.14,9)
pipe(rubber,[0,-.91,0],[0,-.19,0],.156,10)
const post=batch(shell(),220)
pipe(steel,[0,0,0],[0,1.62,0],.05)
box(0xe8dfce,0,1.058,0,.795,.83,.089)
for(let j=0;j<8;j++)add(j%2?0xd84717:white,new T.TorusGeometry(.298,.073,8,7,Math.PI/4).rotateZ(j*Math.PI/4),0,1.058,.113)
const rescue=batch(shell(),20)
// Sample timber in pier space so grain follows each board.
const [oakMap,oakNormal,oakRough]=library.oak_wood_planks
const wood=new T.MeshStandardMaterial({vertexColors:true,roughness:.89,side:T.DoubleSide,map:oakMap,normalMap:oakNormal,normalScale:new T.Vector2(.47,.47),roughnessMap:oakRough})
wood.onBeforeCompile=s=>{
 s.uniforms.moist11=U.wet;s.uniforms.frost11=U.snow
 s.vertexShader=s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
 vec2 grain11=position.zx*.49+vec2(fract(instanceMatrix[3].x*.479),fract(instanceMatrix[3].z*.709));
 vMapUv=grain11;vNormalMapUv=grain11;vRoughnessMapUv=grain11;`)
 s.fragmentShader='uniform float moist11,frost11;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 diffuseColor.rgb*=vec3(3.2,3.8,4.4)*(1.-moist11*.52);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.86,.96),.93*frost11);`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.24,moist11);`)
}
timber.material=wood
// Short cones spaced along the timber walkway at the mooring edge.
pipe(0x394249,[0,0,0],[0,.789,0],.068,9)
pipe(0x394249,[0,0,0],[0,.091,0],.116,9)
pipe(0xffdb91,[0,.78,0],[0,.959,0],.075,10)
pipe(0x283039,[0,.956,0],[0,1.008,0],.097,10)
const marker=batch(shell(),32)
const lights=[0,1,2].map(()=>{let light=new T.PointLight(0xffcf93,0,5.6,2);scene.add(light);return light})
const beacons=[];for(let x of [-9,2.73,5.98])beacons.push(quay12(x,-1.23,2.61))
for(let z of [13,39,58])for(let x of [-5.486,7.307])beacons.push(quay12(x,z,4.11))
const beam=M.clone()
beam.onBeforeCompile=s=>{
 s.uniforms.sun11=U.day
 s.fragmentShader='uniform float sun11;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 totalEmissiveRadiance+=vec3(2.4,1.59,.66)*step(.81,vColor.r)*(1.-sun11);`)
}
beam.customProgramCacheKey=()=>'beacon11'
marker.material=beam

const q49=new T.Matrix4(),board=[]
for(const [x,z,X,Z,i] of docks){
 const l=Math.hypot(X-x,Z-z),a=Math.atan2(z-Z,X-x),n=Math.ceil(l/.925)
 if(i>2)continue
 for(let j=0;j<n;j++){
 let t=(j+.5)/n
 const pt=V(x+t*(X-x),i===0&&x+t*(X-x)>-77.3?1.066:1.014,z+t*(Z-z))
 if(i===0&&pt.x< -77.4){
 const [,z50]=local12(pt)
 if(z50<=95)pt.y=1.014+.052*(1-T.MathUtils.smoothstep(z50,85.22,94.7))
 const [,z49]=local12(pt)
 if(z49>95){
 const top=quayTop49(z49)
 pt.y=top
 const dz=(Z-z)/n,dx=(X-x)/n,dz49=(dz*dock12.u[0]-dx*dock12.u[1])
 const slope=Math.atan((quayTop49(z49+.5*dz49)-quayTop49(z49-.5*dz49))/(l/n))
 board.push({pt,a,s:l/(.925*n)/Math.cos(slope),slope,pile:j%5===1&&(z49>105.9||z49<101),ring:false})
 continue}}
 if(i===0&&j%13===4&&pt.x>-72){
 const mp=V(0,0,1.134).applyAxisAngle(up,a).add(pt)
 beacons.push(mp)
 physics.createCollider(RAPIER.ColliderDesc.cylinder(.5,.099).setTranslation(mp.x,mp.y+.5,mp.z))}
 board.push({pt,a,s:l/(.925*n),pile:i===0?j%5===1:j%14===7,
   ring:i===0?(j===n-5&&n<65||n>65&&j===n-44):n>60&&(j===n-2||j===(i===1?46:52))})
 }
}
{
const a= -Math.atan2(39.8,83.62),D=(x,z,y=1.42)=>V(-x,y-.35,z).applyAxisAngle(up,a).add(V(43.71,0,-5.51))
const shore=[[1.52,12.11],[5.02,14.09],[9.77,15.3],[39.71,15.03],[52.68,14.96],[62.47,17.89],[69.08,18.27],[72.76,17.54],[72.13,15.43],[72.39,12.83],[74.9,12.77],[76.18,13.63],[77.96,15.34],[85.95,14.69],[125.89,16.06],[130.8,16.85]]
function patch(points,tex,size,y,color){
 const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x,z)))
 const g=new T.ShapeGeometry(shape),p=g.attributes.position,uv=g.attributes.uv
 for(let j=0;j<p.count;j++){
 let x=p.getX(j),z=p.getY(j);uv.setXY(j,x/size,z/size);p.setXYZ(j,...D(x,z,y).toArray())}
 g.computeVertexNormals()
 const [map,normalMap,roughnessMap]=library[tex]
 const mat=new T.MeshStandardMaterial({side:T.DoubleSide,map,normalMap,normalScale:new T.Vector2(.71,.71),roughness:.88,roughnessMap,color})
 mat.onBeforeCompile=s=>{s.uniforms.moist11=U.wet;s.uniforms.frost11=U.snow
 s.fragmentShader='uniform float moist11,frost11;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb*(1.-moist11*.37),vec3(.78,.87,.96),.96*frost11);`)}
 if(tex==='grass_ground'){mat.roughnessMap=null;mat.roughness=1;mat.color.multiplyScalar(1.43)}else mat.color.multiplyScalar(1.37);const obj=new T.Mesh(g,mat);obj.receiveShadow=true;scene.add(obj)
 {
 g.boundsTree=new MeshBVH(g);obj.updateMatrixWorld(true);floors.push(obj)}
}
patch([[.28,1.31],[130,1.31],[130,4.56],[.28,4.56]],'patterned_cobblestone',3.09,1.425,0xe9ddd4)
patch([[1.52,4.56],...shore,[130.8,4.56]],'grass_ground',6.9,1.422,0xadd363)
const group=new T.Group();scene.add(group)
function fixed(g,m,pts){
 const ob=new T.InstancedMesh(g,m,pts.length);ob.castShadow=ob.receiveShadow=true
 pts.forEach(([x,z,y,s=1,angle=a],j)=>ob.setMatrixAt(j,new T.Matrix4().makeRotationY(angle).scale(V(s,s,s)).setPosition(D(x,z,y))))
 group.add(ob)
}
// HSS approach, pier coordinates U towards the port and V across the lawn.
{
 const build50=(verts,tex,size,light)=>{
 const g=new T.BufferGeometry(),verts3=[],uv=[]
 for(const [x,z,height] of verts){
 verts3.push(...D(x,z,height+.35).toArray());uv.push(x/size,z/size)}
 g.setAttribute('position',new T.Float32BufferAttribute(verts3,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.computeVertexNormals();g.boundsTree=new MeshBVH(g)
 const [map,normalMap,roughnessMap]=library[tex]
 const mat=new T.MeshStandardMaterial({map,normalMap,roughnessMap,side:T.DoubleSide,color:light,roughness:.88,normalScale:new T.Vector2(.47,.47)})
 mat.onBeforeCompile=s=>{s.uniforms.moist50=U.wet;s.uniforms.frost50=U.snow
 s.fragmentShader='uniform float moist50,frost50;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb*(1.34-.51*moist50),vec3(.78,.83,.91),.96*frost50);')}
 const mesh=new T.Mesh(g,mat);mesh.name='HSS50_'+tex;mesh.receiveShadow=true
 group.add(mesh);mesh.updateMatrixWorld(true);floors.push(mesh)}
 // Match the narrow timber section to the landing without a 5 cm lip.
 const boardFloor50=[]
 for(let j=0;j<=24;j++){
 const z=85.2+j*.4,h=1.014+.052*(1-T.MathUtils.smoothstep(z,85.22,94.7))
 for(const u of [-1.32,1.32])boardFloor50.push(...quay12(quayAxis49(z)+u,z,h).toArray())}
 const floorGeom50=new T.BufferGeometry()
 floorGeom50.setAttribute('position',new T.Float32BufferAttribute(boardFloor50,3))
 floorGeom50.setIndex(Array.from({length:24},(_,j)=>[j*2,j*2+2,j*2+1,j*2+1,j*2+2,j*2+3]).flat())
 floorGeom50.computeVertexNormals();floorGeom50.boundsTree=new MeshBVH(floorGeom50)
 const floorBoard50=new T.Mesh(floorGeom50,new T.MeshBasicMaterial({side:T.DoubleSide,visible:false}))
 floorBoard50.updateMatrixWorld(true);floorBoard50.userData.timber52=true;floors.push(floorBoard50)
 const stone=[],turf=[],strip=(out,a,b,c,d)=>out.push(a,b,c,a,c,d)
 const curve=x=>1.075-.021*T.MathUtils.smoothstep(x,137,143.5)
 for(let j=0;j<28;j++){
 const u=130+j*.5,v=u+.5
 strip(stone,[u,1.284,curve(u)],[v,1.284,curve(v)],[v,4.56,curve(v)],[u,4.56,curve(u)])
 if(j>0){
 const h=x=>curve(x)-.006
 strip(turf,[u,4.56,h(u)],[v,4.56,h(v)],[v,11.67,1.059],[u,11.67,1.059])}}
 strip(turf,[130.5,11.67,1.059],[134,11.67,1.059],[134,14.01,1.064],[130.5,16.58,1.073])
 strip(turf,[134,11.67,1.059],[142.5,11.67,1.059],[142.5,12.41,1.031],[134,14.01,1.064])
 build50(stone,'patterned_cobblestone',3.09,0xe9ddd4)
 build50(turf,'grass_ground',6.9,0xadd363)
 // Pale edging on the lawn side of the setts.
 for(const side of [-1,1]){
 box(0x959590,0,.017,side*.075,.846,.068,.011)}
 box(0xbdb9ad,0,.007,0,.846,.074,.143)
 fixed(shell(),M,Array.from({length:16},(_,i)=>[130.392+i*.85,4.56,curve(130.392+i*.85)+.329]))
 // Timber perimeter rail between the parking apron and grass, interpreted from 2026 imagery.
 const oak50=0x897157,iron50=0x545353
 box(oak50,0,.362,0,.124,.74,.124)
 box(iron50,0,.074,0,.142,.16,.142)
 box(0xa6a49c,0,.742,0,.139,.028,.138)
 fixed(shell(),M,[0,1,2,3,4,5].map(i=>[141.76,5.25+1.23*i,1.403]))
 for(let j of [.268,.593]){
 box(oak50,0,j,0,.087,.124,1.224)
 for(let z of [-.54,.54])pipe(iron50,[-.059,j,z],[.06,j,z],.015,6)}
 fixed(shell(),M,[0,1,2,3,4].map(i=>[141.76,5.865+1.23*i,1.403]))
 const p=D(141.76,8.325,1.76)
 physics.createCollider(RAPIER.ColliderDesc.cuboid(.079,.402,3.151).setTranslation(...p.toArray()).setRotation(new T.Quaternion().setFromAxisAngle(up,a)))
}


// South pier head. U runs towards town, local +X in fixed() points out to the lake.
{
const steel51=0x9ca5a5,iron51=0x3e4849,pale51=0xe5e2d4,red51=0xbb4726,teak51=0x997356
const P=(u,v,h=1.078)=>[u,v,h+.35]
const limit=(u,v,y,w,h,d,r=a)=>{
 const q=D(...P(u,v,y))
 physics.createCollider(RAPIER.ColliderDesc.cuboid(w/2,h/2,d/2).setTranslation(...q.toArray()).setRotation(new T.Quaternion().setFromAxisAngle(up,r)))}
const arc=(angle,r=2.691)=>[-2.324+r*Math.cos(angle),4.189+r*Math.sin(angle)]
// Paved half-round and short rectangular neck. No link to the detached breakwater.
const crown=[[.279,1.32],[-2.324,1.498]]
for(let j=1;j<=32;j++)crown.push(arc(-Math.PI/2-j*Math.PI/32))
crown.push([.335,6.12],[.278,4.561])
patch(crown,'patterned_cobblestone',3.09,1.428,0xe9ddd4)
patch([[.323,4.56],[1.53,4.56],[1.53,11.91],[-.65,9.24],[-1.42,6.74],[.337,6.115]],'grass_ground',6.9,1.422,0xadd363)
// Jointed granite edge, curved block courses and damp band.
const arcSlots=[]
for(let j=0;j<16;j++){
 const t=Math.PI*.5+(j+.5)*Math.PI/16
 arcSlots.push([...P(...arc(t,2.597),0),1,a+t+Math.PI*.5])}
for(let j=0;j<5;j++){
 arcSlots.push([...P(-2.063+j*.517,1.58-.035*j,0),1,a-.068])
 arcSlots.push([...P(-2.063+j*.517,6.771-.151*j,0),1.019,a-.283])}
box(0x706c63,0,.331,0,.532,1.334,.252)
for(const [y,c] of [[.118,0x5b5e58],[.46,0x89857e],[.802,0x989287]])box(c,0,y,0,.511,.331,.337)
box(0xc5beb3,0,1.019,0,.519,.145,.372)
fixed(shell(),M,arcSlots)
// Slatted object visible in the orthophoto, interpreted as a bench facing the channel.
for(let j=-2;j<=2;j++)box(j%2?teak51:0xad8460,0,.475,j*.106,1.967,.055,.098)
for(const x of [-.747,.747]){
 box(iron51,x,.242,0,.068,.452,.094)
 box(iron51,x,.025,0,.14,.043,.511)
 box(steel51,x,.418,0,.073,.053,.519)
 for(const z of [-.178,.178])pipe(steel51,[x,.04,z],[x,.058,z],.02)}
for(const x of [-.747,.747])for(const z of [-.212,.212])pipe(iron51,[x,.501,z],[x,.506,z],.011)
fixed(shell(),M,[[...P(-.95,4.565),1,a+Math.PI*.5]])
limit(-.95,4.565,1.347,1.968,.534,.517,a+Math.PI*.5)
// Deep stone mooring post and through-eye.
box(0x797977,0,.055,0,.433,.114,.421)
box(0xa6a39c,0,.296,0,.316,.48,.316)
box(0xb9b5ad,0,.529,0,.342,.083,.342)
pipe(iron51,[0,.401,-.19],[0,.401,.198],.034)
add(iron51,new T.TorusGeometry(.098,.019,6,16).rotateX(.13),0,.341,-.205)
fixed(shell(),M,[P(-2.31,4.193)])
limit(-2.31,4.193,1.379,.34,.603,.344)
// Rescue ring, line and safety ladder per municipal harbour plan.
pipe(steel51,[0,0,0],[0,5.975,0],.053,10)
pipe(iron51,[0,.004,0],[0,.18,0],.121,10)
pipe(steel51,[0,5.961,0],[.28,5.961,0],.029)
box(iron51,.309,5.977,0,.411,.109,.281)
box(0xede8cf,.309,5.904,0,.358,.051,.23)
box(pale51,0,1.247,-.087,.786,.864,.053)
for(let i=0;i<8;i++)add(i%2?pale51:red51,new T.TorusGeometry(.293,.072,7,5,Math.PI/4).rotateZ(i*Math.PI/4),0,1.247,-.196)
add(0xb29571,new T.TorusGeometry(.383,.009,5,24),0,1.247,-.212)
for(let j of [-1,1])pipe(iron51,[j*.26,1.057,-.083],[j*.26,1.057,-.245],.015)
fixed(shell(),M,[P(.85,5.29,1.073)])
limit(.85,5.29,1.915,.751,1.714,.26)
for(const x of [-.268,.268]){
 pipe(steel51,[x,-2.026,.018],[x,.637,.018],.028,9)
 for(let j=0;j<9;j++){
 const t=i=>[x,.637+.19*Math.sin(i*Math.PI/9),.208-.19*Math.cos(i*Math.PI/9)]
 pipe(steel51,t(j),t(j+1),.027,8)}
 pipe(steel51,[x,.637,.398],[x,0,.398],.027,9)
 box(iron51,x,.019,.398,.141,.04,.143)}
for(let i=0;i<7;i++)pipe(steel51,[-.27,-.071-i*.286,.018],[.27,-.071-i*.286,.018],.023,8)
fixed(shell(),M,[P(.45,-1.401,1.066)])
limit(.45,-1.206,1.483,.606,.921,.401)
// Harbour service post near berth 642. Not an indication of availability.
box(0x656764,0,.046,0,.324,.089,.273)
box(0xd0cec3,0,.526,0,.277,.951,.221)
box(iron51,0,1.041,0,.313,.087,.254)
box(pale51,0,1.003,0,.279,.057,.228)
for(const j of [-1,1]){
 pipe(0x294e7a,[j*.068,.732,.107],[j*.068,.732,.16],.049,10)
 pipe(steel51,[j*.068,.799,.145],[j*.068,.799,.164],.02)}
pipe(steel51,[.138,.497,0],[.253,.497,0],.019)
pipe(steel51,[.253,.5,0],[.253,.435,0],.018)
pipe(0x284873,[.13,.554,0],[.235,.554,0],.016)
fixed(shell(),M,[P(17.91,.36,1.066)])
limit(17.91,.36,1.619,.435,1.087,.278)
}


box(0xbdb9ad,0,0,0,.953,.074,.18)
fixed(shell(),M,Array.from({length:135},(_,i)=>[.764+i*.96,4.56,1.414]))
let stones=[]
for(let j=1;j<shore.length;j++){
 const [x,z]=shore[j-1],[X,Z]=shore[j],l=Math.hypot(X-x,Z-z)
 for(let t=0;t<l;t+=.459)for(let k=0;k<4;k++){
 let w=1.07-k*.602+rnd()*.23
 stones.push([x+(X-x)*t/l+(Z-z)*w/l,z+(Z-z)*t/l-(X-x)*w/l,1.385-Math.max(0,k-1)*.471+rnd()*.145,.29+rnd()*.276,t*9.3+k])
 }}
for(let j=0;j<13;j++)for(let k=0;k<4;k++){
 const u=-1.87+j*.281-.334*k+.097*Math.sin(j+8*k),v=7.03+j*.392+.239*k
 stones.push([u,v,1.235-.309*k+.069*Math.sin(j*2.71-k),.492+.079*Math.cos(j*2.28+k),j*7.9+k])}
stones=stones.filter(([j,k])=>!(k>10.23&&j>71.83&&j<75.62))
for(let side of [-1,1])for(let n=0;n<10;n++)for(let row=0;row<3;row++){
 const u=73.73+side*(1.48+row*.43+.086*Math.sin(n*7.7)),k=12.58+.546*n
 const down=Math.max(0,k-(side<0?16.32:13.6))
 stones.push([u,k,1.281-.13*row-.37*down+.097*Math.sin(2.36*n),.446+.062*Math.cos(n*9.41+row),n*3.4+row])}
const rock=new T.DodecahedronGeometry(1,1).scale(1.11,.838,1.09)
 const pos50=rock.attributes.position
 for(let j=0;j<pos50.count;j++){
 const x=pos50.getX(j),y=pos50.getY(j),z=pos50.getZ(j)
 const m=1+.096*Math.sin(6*x+3*y+4*z)*Math.cos(5*y-2*z)
 pos50.setXYZ(j,x*m,Math.min(.67,y*m+.08*x-.053*z),z*m)}
 rock.computeVertexNormals()
const rockMat=new T.MeshStandardMaterial({map:library.grey_plaster[0],roughness:.99,flatShading:true})
rockMat.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 rock39;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrock39=(instanceMatrix*vec4(position,1.)).xyz;')
 s.fragmentShader='varying vec3 rock39;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec2 tile39=rock39.xz+rock39.y*vec2(.73,.61);
 float grit39=texture2D(map,tile39*1.35).r;
 float dry39=smoothstep(.15,1.15,rock39.y+.3*grit39);
 diffuseColor.rgb*=(.34+1.66*grit39)*mix(vec3(.33,.45,.38),vec3(1.),dry39);`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.13,.96,dry39);')}
 // Keep the full-resolution geometry, split the long rock row for frustum culling.
for(let j=0;j<6;j++){
 const t=j/5
 stones.push([71.55+.77*t,15.78+1.91*t,1.426+.016*Math.cos(j),.435+.097*Math.sin(j),j*7.61])}
const rockColors50=stones.map((v,i)=>C([0xa79687,0x9a9997,0x968983,0x736e68][i%4]).multiplyScalar(1.63+rnd()*1.11))
for(let l=0;l<5;l++){
const idx=stones.map((v,i)=>i).filter(i=>Math.min(4,Math.floor(stones[i][0]/27))===l)
if(!idx.length)continue
fixed(rock,rockMat,idx.map(i=>stones[i]))
const o=group.children.at(-1)
idx.forEach((j,i)=>o.setColorAt(i,rockColors50[j]))}
const table=[]
patch([[21.42,4.52],[42.28,4.52],[42.28,8.64],[21.42,8.64]],'patterned_paving',2.4,1.443,0xeae3da)
patch([[98.94,4.52],[112.36,4.52],[112.36,8.94],[98.94,8.94]],'patterned_paving',2.4,1.443,0xeae3da)
for(let x of [26.19,36.64,39.61,101.4,108.1,131.83]){
 const k50=x>130?8.18:6.6;table.push([x,k50,x>130?1.412:1.451])
 let pt=D(x,k50,1.87)
 physics.createCollider(RAPIER.ColliderDesc.cuboid(1.06,.444,1.142).setTranslation(...pt.toArray()).setRotation(new T.Quaternion().setFromAxisAngle(up,a)))
}
for(let j=-3;j<=3;j++)box(teak,0,.79,j*.132,2.1,.07,.124)
for(let s of [-1,1]){
 for(let j=-1;j<=1;j++)box(teak,0,.468,s*.91+j*.145,2.1,.072,.135)
 for(let x of [-.836,.836]){
 box(0x485453,x,.39,s*.458,.081,.922,.083,s*-.633)
 box(0x485453,x,.263,s*.981,.091,.491,.087)
 box(0x485453,x,.395,0,.102,.079,2.18)}
}
fixed(shell(),M,table)
// East apron and bathing staircase, in the original Pier 11 frame.
{
 const center=73.73,go=13.12,pitch=.309,top=1.445,rise=.127
 const concrete=0xa79e8a,edge=0xd5ccaf,brushed=0x9ea9ad,bolt=0x444648
 const deck=[],xyz=(u,k,y)=>D(center+u,k,y)
 function tread(u,v,k,h,y){
 for(let [x,z] of [[u,k],[u,h],[v,k],[v,k],[u,h],[v,h]])deck.push(...xyz(x,z,y).toArray())}
 function barrier(u,k,y,w,d,h){
 const pt=xyz(u,k,y)
 physics.createCollider(RAPIER.ColliderDesc.cuboid(w/2,h/2,d/2).setTranslation(...pt.toArray()).setRotation(new T.Quaternion().setFromAxisAngle(up,a)))}
 patch([[59.37,9.24],[74.73,9.24],[74.93,11.44],[71.7,12.24],[64.2,12.28],[62.68,11.99],[60.69,10.94]],'patterned_paving',2.24,1.441,0xccc6b6)
 box(concrete,0,1.351,11.91,2.053,.188,2.42)
 tread(-1.026,1.026,10.70,go,top)
 for(let j=0;j<7;j++)box(0x877e6c,0,top+.001,10.74+j*.359,2.04,.002,.009)
 const ramp=k=>top-rise*(k-go)/pitch
 for(let j=0;j<13;j++){
 const z=go+(j+.5)*pitch,y=top-(j+1)*rise
 const darken=C(concrete).multiplyScalar(j<4?1.13:j<7?.91:.62)
 box(darken,0,y-.089,z,1.852,.178,pitch+.001)
 box(j<6?edge:0x87816f,0,y-.016,z+pitch*.45,1.854,.032,.032)
 for(let i=0;i<3;i++)box(0x665f55,0,y+.001,z+.045+i*.031,1.665,.003,.008)
 if(j<8)tread(-.926,.926,go+j*pitch,go+(j+1)*pitch,y)
 }
 for(let s of [-1,1]){
 const u=s*.842
 box(0x656765,s*.89,.45,go+6.5*pitch,.122,.285,Math.hypot(13*pitch,13*rise),Math.atan(rise/pitch))
 for(let i of [-5,-1,2,6,10,12]){
 const z=go+i*pitch,y=i<0?top:ramp(z)-.072
 box(brushed,u,y+.012,z,.138,.026,.162)
 for(let t of [-1,1])box(bolt,u+.044*t,y+.031,z+.038*t,.021,.015,.021)
 pipe(brushed,[u,y,z],[u,Math.min(top,ramp(z))+.934,z],.027,10)}
 for(let h of [.455,.937]){
 pipe(brushed,[u,top+h,go-1.54],[u,top+h,go],.033,12)
 pipe(brushed,[u,top+h,go],[u,ramp(go+3.84)+h,go+3.84],.033,12)}
 for(let [k,d] of [[go-1.54,-1],[go+3.84,1]]){
 let y=Math.min(top,ramp(k))
 for(let j=0;j<10;j++){
 const tip=i=>[u,y+.696+.241*Math.cos(i*Math.PI/10),k+d*.241*Math.sin(i*Math.PI/10)]
 pipe(brushed,tip(j),tip(j+1),.033,8)}}
 barrier(s*.842,13.54,1.61,.086,4.59,2.17)
 }
 barrier(0,go+8*pitch+.257,.55,1.78,.057,1.42)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(deck,3));g.computeVertexNormals();g.boundsTree=new MeshBVH(g)
 const surface=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,visible:false}))
 surface.updateMatrixWorld(true);floors.push(surface)
 const railMat=new T.MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.48,side:T.DoubleSide})
 railMat.onBeforeCompile=s=>{
 s.uniforms.moist39=U.wet;s.vertexShader='varying vec3 stair39;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstair39=position;')
 s.fragmentShader='varying vec3 stair39; uniform float moist39;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float wet39=max(moist39*.69,1.-smoothstep(.15,.83,stair39.y+.07*sin(stair39.x*7.)));
 diffuseColor.rgb*=1.-wet39*.37;`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.15,wet39);')}
 fixed(shell(),railMat,[[center,0,0]])
 // Low slatted seat behind the gravel apron.
 for(let i=0;i<6;i++)box(i%2?0xa67952:0xb98455,0,.448,(i-2.5)*.084,3.54,.052,.076)
 for(let i=0;i<4;i++)box(teak,0,.588+i*.091,-.236-i*.013,3.53,.075,.037,-.145)
 for(let x of [-1.46,0,1.46]){
 box(ink,x,.41,0,.065,.066,.551)
 box(ink,x,.652,-.296,.057,.59,.056,-.145)
 for(let z of [-.173,.173]){
 box(ink,x,.201,z,.065,.409,.068)
 box(iron39(),x,.019,z,.159,.034,.113)}}
 function iron39(){return 0x4c4947}
 fixed(shell(),M,[[67.49,10.314,1.444]])
 barrier(67.49-center,10.314,1.84,3.58,.59,.88)
 physics.step()
}

const positions=[],sprouts=[]
for(let x of [4.76,18.16,22.72,44.88,47.51,52.12,85.62,94.08,96.22,118.84,121.82]){
 const z=5.91
 positions.push([x,z,1.44,.83+rnd()*.385])
 const pt=D(x,z,2.55);physics.createCollider(RAPIER.ColliderDesc.cylinder(1.11,.516).setTranslation(...pt.toArray()))
}
pipe(0x564437,[0,-.08,0],[0,2.4,0],.134,9)
pipe(0x665342,[0,2.37,0],[0,5.87,0],.081,8)
for(let a of [0,2.1,4.2])pipe(0x564437,[0,.74,0],[.34*Math.sin(a),0,.34*Math.cos(a)],.074,6)
for(let s of [-1,1]){
 for(let j of [-1,1])box(teak,s*.474,.811,j*.474,.076,1.64,.076)
 box(teak,0,1.519,s*.476,1.039,.102,.072);box(teak,s*.478,1.519,0,.079,.102,1.039)
}
for(let j=0;j<21;j++){
 let ang=j*2.39,y=1.94+j*.168,r=.41+rnd()*.858,tip=V(Math.cos(ang)*r,y+.87,Math.sin(ang)*r)
 pipe(0x594637,[0,y,0],tip.toArray(),.046,6)
 for(let k=0;k<15;k++)sprouts.push(tip.clone().multiplyScalar(.69+rnd()*.375).add(V(rnd()-.5,rnd()-.44,rnd()-.5)))
}
fixed(shell(),M,positions)
// Soft-sided green watering bags within the timber guard, per Hjo inventory photo.
 const bag50=0x456349
 add(bag50,new T.CylinderGeometry(.123,.347,.514,9),0,.249,0)
 add(0x324d35,new T.CylinderGeometry(.352,.304,.103,9),0,.049,0)
 for(let j=0;j<6;j++){
 const u=Math.sin(j*1.047),v=Math.cos(j*1.047)
 pipe(0x39563b,[.336*u,.057,.336*v],[.128*u,.505,.128*v],.012,4)}
 for(const x of [-.464,.464])for(const z of [-.465,.465])for(const y of [.812,1.519])box(0x64635b,x,y,z+Math.sign(z)*.051,.028,.028,.014)
 fixed(shell(),M,positions)
 const copse=new T.InstancedMesh(blade,spray.clone(),positions.length*sprouts.length)
copse.material.color.set(0x7e9c47);copse.material.alphaTest=.333;copse.castShadow=copse.receiveShadow=true
let index=0
for(let [x,z,y,s] of positions)for(let v of sprouts){
 let m=D(x,z,y).addScaledVector(V(v.x*1.41,v.y,v.z*1.41).applyAxisAngle(up,x),s)
 instance(copse,index++,m.x,m.y,m.z,.973,1.21,.893,rnd()*6.28,rnd()*2.94)
 copse.setColorAt(index-1,C(0xe4f6c2).multiplyScalar(.46+rnd()*.93))
}
copse.material.onBeforeCompile=s=>{
 s.uniforms.breeze11=U.breeze;s.uniforms.clock11=U.elapsed
 s.vertexShader='uniform float breeze11,clock11;\n'+s.vertexShader.replace('#include <project_vertex>',`transformed.x+=.018*min(breeze11,10.)*sin(clock11*1.72+instanceMatrix[3].z*.971+position.y*.75);
 #include <project_vertex>`)}
group.add(copse)
}


const matrix=new T.Matrix4(),o=new T.Object3D(),tmp=V(),vec=V(),q=new T.Quaternion(),scale=V()
function set(b,m){b.setMatrixAt(b.count++,m)}
function stick(a,b){
 vec.subVectors(b,a);let l=vec.length()
 set(cord,matrix.compose(a,q.setFromUnitVectors(up,vec.normalize()),scale.set(1,l,1)))
}
const fleet=slots.map(([x,z,nx,nz,s,k,i,no],j)=>{
 const center=V(x,0,z),rot=Math.atan2(nx,nz),forward=V(nx,0,nz),along=V(nz,0,-nx)
 const open=i===36
 const base=center.clone().addScaledVector(forward,open?3.01*s+1.92:4.52*s+.28)
 const [X,Z]=local12(center)
 const h=open?terrace13(X,120.2)+.003:i===6?(Z<71?1.046:grade12(X,Z)):i===0?1.017+.049*(1-T.MathUtils.smoothstep(Z,85.22,94.7)):1.017
 return {base,s,rot,k,j,along,lines:[-1,1].map(side=>{
  if(i===6&&no){
   // Share the actual quay ironwork drawn by edge36. Local +X faces smaller z.
   const bz=(Z+(guestZ[no-1+side]??50.13))*.5,bx=edge36(bz)-.38
   return {side,point:quay12(bx,bz,grade12(bx,bz)+.11),bollard:true}
  }
  return {side,point:center.clone().addScaledVector(along,side*(open ? .866 : 1.22)*s).addScaledVector(forward,-.197).setY(h)}
 })}
})
// Leave the two previously occupied moorings beside the crane clear, as seen in the orthophoto.
 for(let j=fleet.length-1;j>=0;j--){
 const [x,z]=local12(fleet[j].base)
 if(x>88&&x<101&&z>97&&z<113)fleet.splice(j,1)}
for(const b of board){
 const {pt,a,s,pile,ring,slope=0}=b
 b.tm=new T.Matrix4().makeRotationY(a).multiply(q49.makeRotationZ(slope)).scale(scale.set(s,1,1)).setPosition(pt)
 if(pile)b.pm=new T.Matrix4().makeRotationY(a).setPosition(tmp.set(0,0,-1.347).applyAxisAngle(up,a).add(pt))
 if(ring)b.rm=new T.Matrix4().makeRotationY(a+Math.PI).setPosition(tmp.set(0,0,1.118).applyAxisAngle(up,a).add(pt))
}
for(const {k,j,base} of fleet)if(k<6&&k%3!==2){
 const point=base.clone();point.y=1.65;rigging78.push({j,point,side:local12(base)[0]>46?1:0})
 }
const mid=V(),tip=V()
return ()=>{
 const t=w.time.value,A=(1-U.ice.value)*Math.min(1,.198+.066*U.breeze.value)
 for(const b of batches)b.count=0
 const nearby=[]
 for(const m of beacons){
 if(m.y<2&&cam.position.distanceToSquared(m)<175**2)set(marker,matrix.makeTranslation(m.x,m.y,m.z))
 if(cam.position.distanceToSquared(m)<18**2)nearby.push(m)}
 nearby.sort((a,b)=>a.distanceToSquared(cam.position)-b.distanceToSquared(cam.position))
 lights.forEach((v,i)=>{v.intensity=nearby[i]?(nearby[i].y>2?21.4:6.9)*Math.pow(1-U.day.value,1.46):0
 if(nearby[i])v.position.copy(nearby[i]).add(nearby[i].y>2?V(-.27,.738,-.24):V(.13,.883,-.271))})
 for(const {pt,tm,pm,rm} of board){
 if(pt.distanceToSquared(cam.position)>220**2)continue
 set(timber,tm);if(pm)set(post,pm);if(rm)set(rescue,rm)
 }
 for(let {base,s,rot,k,j,along,lines} of fleet){
 let d=base.distanceToSquared(cam.position)
 if(d>535**2)continue
 let fine=d<(k>=6?78:66)**2,phase=t*1.58+base.x*.676+base.z*.291
 o.position.copy(base).addScaledVector(along,.045*A*Math.sin(phase*.47));const heave=hull38(base)
 o.position.y=heave.y+.009*A*Math.sin(phase)
 o.rotation.set(-.62*(heave.dx*Math.sin(rot)+heave.dz*Math.cos(rot))+.006*A*Math.sin(phase+.58),rot+.015*A*Math.cos(phase*.79),.78*(heave.dx*Math.cos(rot)-heave.dz*Math.sin(rot))+.009*A*Math.sin(phase*.78+j),'YXZ')
 o.scale.setScalar(s);o.updateMatrix();set(models[k][+fine],o.matrix)
 if(!fine)continue
 for(let {point,side,bollard} of lines){
 if(!bollard)set(cleats,matrix.makeRotationY(rot).setPosition(point))
 if(k>=6)tip.set(side*.101,.747,-2.793)
 else tip.set(side*.479,1,-3.213)
 tip.applyMatrix4(o.matrix)
 tmp.copy(point).y+=.114
 mid.copy(tmp).lerp(tip,.5);mid.y-=.14
 stick(tmp,mid);stick(mid,tip)
 }
 }
 for(const b of batches){b.visible=b.count>0;if(b.visible)b.instanceMatrix.needsUpdate=true}
}
})()
