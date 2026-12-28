await stage75('Lägger ut kajer och bryggor',.73)
import {RoundedBoxGeometry as BenchRound69} from 'three/addons/geometries/RoundedBoxGeometry.js'
// Mouth of Hjoån. Coordinates are relative to the official harbour plan.
{
 const area=new T.Group();scene.add(area)
 let seed40=14187
 const rand=()=>((seed40=Math.imul(seed40,1664525)+1013904223>>>0)/4294967296)
 function pt(x,z,offset=0){const p=quay12(x,z);p.y=floor(p.x,p.z)+offset;return p}
 const edge=x=>.532*x+24.7+Math.sin(.28*x)*.28
 const sand=x=>118.97+.39*(x-170)+.69*Math.sin(.31*x)
 const stones=[],branches=[],bunches=[]
 const outline68=[[103,149.42],[105,153.16],[106,154.84],[107,156.85],[108,158.31],[109,159.42],[110,159.75],[112,160.11],[114,160.41],[116,160.46],[118,160.32]]
 const edge68=z=>{
 let j=0;while(j<outline68.length-2&&z>outline68[j+1][0])j++
 const [a,b]=outline68[j],[c,d]=outline68[j+1]
 return T.MathUtils.lerp(b,d,(z-a)/(c-a))}
 const edge67=z=>z<118?edge68(z):159.67+.61*T.MathUtils.smoothstep(z,115,118)-1.21*T.MathUtils.smoothstep(z,121,129)-.69*T.MathUtils.smoothstep(z,128,138)+.084*Math.sin(1.33*z)
 function stem(A,B,r,t,c=0x665238){
 const v=B.clone().sub(A),m=A.clone().lerp(B,.5)
 const g=new T.CylinderGeometry(t,r,v.length(),8).applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize())).translate(m.x,m.y,m.z)
 const rgb=[],k=C(c)
 for(let j=0;j<g.attributes.position.count;j++)rgb.push(k.r,k.g,k.b)
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));branches.push(g)}
 function stone(x,z,y,r){stones.push([quay12(x,z,y),r])}
 {
 // One metre DTM profiles, samples perpendicular to the shoreline in local Z.
 const rows=[[0.05,0.17,0.39,0.55,0.69,0.83,0.98,1.07],[0.04,0.14,0.28,0.48,0.64,0.79,0.94,1.06],[0.02,0.07,0.21,0.4,0.59,0.74,0.9,1.02],[0.01,0.07,0.18,0.38,0.56,0.71,0.87,1.02],[0.02,0.08,0.21,0.4,0.59,0.74,0.88,1.01],[0.02,0.09,0.21,0.44,0.62,0.74,0.84,0.96],[0.02,0.08,0.24,0.43,0.56,0.67,0.78,0.91],[0.02,0.1,0.22,0.38,0.51,0.64,0.76,0.91],[0.03,0.12,0.26,0.41,0.54,0.63,0.76,0.92],[0.04,0.15,0.31,0.46,0.56,0.64,0.77,0.95],[0.05,0.16,0.33,0.48,0.58,0.66,0.81,0.97],[0.04,0.18,0.37,0.53,0.6,0.67,0.81,0.99],[0.06,0.2,0.39,0.52,0.56,0.67,0.8,0.95],[0.05,0.19,0.34,0.43,0.56,0.67,0.81,0.96],[0.04,0.08,0.22,0.41,0.56,0.69,0.83,0.93],[0,0.04,0.13,0.37,0.56,0.69,0.82,0.93],[0.01,0.05,0.17,0.37,0.53,0.68,0.82,0.94],[0.02,0.06,0.15,0.34,0.57,0.71,0.84,0.94],[0.01,0.04,0.13,0.34,0.55,0.72,0.83,0.93],[0.01,0.03,0.1,0.29,0.5,0.67,0.78,0.89],[0,0.03,0.12,0.26,0.45,0.64,0.77,0.87],[0.01,0.04,0.15,0.27,0.48,0.66,0.8,0.9],[0.01,0.07,0.19,0.3,0.45,0.64,0.79,0.93],[0.01,0.06,0.15,0.25,0.41,0.6,0.78,0.91],[0,0.03,0.07,0.19,0.39,0.6,0.79,0.91],[0,0.01,0.03,0.15,0.39,0.59,0.77,0.91],[0,-0.01,-0.02,0.15,0.39,0.56,0.74,0.91],[0,-0.01,0.02,0.11,0.31,0.55,0.78,0.91],[0,0,0.01,0.1,0.3,0.56,0.77,0.91],[0,0,0.01,0.09,0.31,0.59,0.81,0.96],[0,0,0.02,0.08,0.31,0.6,0.86,0.97]]
 const blend=T.MathUtils.lerp,soft=T.MathUtils.smoothstep
 const z0=x=>edge(x)+2.96
 const pos=[],uv=[],tri=[],colour=[],H=46,W=132
 for(let i=0;i<=W;i++)for(let j=0;j<=H;j++){
 const x=125+30*i/W,u=x-125,k=Math.min(29,Math.floor(u)),off=j*9.28/H-3,v=Math.max(0,off),l=Math.floor(v)
 const sample=a=>blend(rows[a][l],rows[a][l+1],v-l)
 const z=z0(x)+off-7,q=pt(x,z),h=blend(sample(k),sample(k+1),u-k)
 const fade=soft(x,125,129.2)*(1-soft(x,153.24,155))*soft(off,-3,-1.62)*(1-soft(v,5.1,6.28))
 const core=h+.23*Math.min(0,off)-.116-.198*(1-soft(v,.71,2.4))+.034*Math.cos(3.75*z)*Math.sin(7.86*x)
 const y=blend(q.y-.061,Math.max(q.y+.026+.126*(1-soft(off,1.56,2.52))*soft(x,126,129)*(1-soft(x,140,145)),core),fade)
 const n=pos.length/3
 pos.push(q.x,y,q.z);uv.push(x/2.29,(z+y*.75)/2.29)
 const c=C(0x908577).lerp(C(0x858646),soft(v+.19*Math.sin(x*3.2),4.97,6.08)).multiplyScalar(.42+soft(y,.03,.69)*1.12)
 colour.push(c.r,c.g,c.b)
 if(i&&j)tri.push(n-H-2,n-H-1,n,n-H-2,n,n-1)}
 const g=new T.BufferGeometry()
 for(const [a,b,n] of [['position',pos,3],['uv',uv,2],['color',colour,3]])g.setAttribute(a,new T.Float32BufferAttribute(b,n))
 g.setIndex(tri);g.computeVertexNormals();g.boundsTree=new MeshBVH(g)
 const [map,normalMap]=library.coast_sand_03
 const m=new T.MeshStandardMaterial({map,normalMap,vertexColors:true,side:T.DoubleSide,roughness:.93})
 m.onBeforeCompile=s=>{s.uniforms.snow69=U.snow;s.uniforms.wet69=U.wet
 s.fragmentShader='uniform float wet69,snow69;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb*(1.-wet69*.42),vec3(.76,.80,.85),snow69*.77);')}
 const bank=new T.Mesh(g,m);bank.receiveShadow=true;bank.name='Stenskoning vid Hjoåns mynning';area.add(bank);bank.updateMatrixWorld(true);floors.push(bank)
 let seed=36171
 const dice=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let j=0;j<320;j++){
 const x=126.4+27.81*dice(),z=z0(x)-5.59+1.49*dice()+.67*soft(x,141,152),p=pt(x,z)
 if(p.y<-.45)continue
 const r=.063+.281*dice()**1.49
 stone(x,z,Math.max(-.178,p.y-.016),r)}
 for(let j=0;j<90;j++){
 const x=128+dice()*14,z=z0(x)-7.31+1.45*dice(),p=pt(x,z)
 if(p.y<-.31)continue
 stone(x,z,Math.max(-.151,p.y-.065),.117+.257*dice())}
 for(let i=0;i<28;i++){
 const x=126.28+i,a=pt(x,z0(x)-1.681),b=pt(x+1,z0(x+1)-1.681)
 const axis=b.clone().sub(a),center=a.lerp(b,.5),r=new T.Quaternion().setFromAxisAngle(up,Math.atan2(-axis.z,axis.x))
 physics.createCollider(RAPIER.ColliderDesc.cuboid(Math.hypot(axis.x,axis.z)*.516,.55,.158).setTranslation(center.x,center.y+.056,center.z).setRotation(r))}
}

 for(let i=0;i<180;i++){
 const x=116+i*.24
 for(let j=0;j<5;j++){
 const z=edge(x)-1.31+j*.465+rand()*.46+.22*Math.sin(x*1.41),p=pt(x,z)
 if(p.y<-.65)continue
 {const size=.17+rand()*.29;if(x<154.37)stone(x,z,Math.max(-.21,p.y)+.021,size)}}}
 function groundStrip(start,end,width,curve,kind){
 const count=Math.ceil((end-start)/(kind?.145:.35)),N=kind?52:12,verts=[],tex=[],idx=[],fades=[]
 for(let i=0;i<=count;i++)for(let j=0;j<=N;j++){
 const x=start+(end-start)*i/count,z=curve(x)+(j/N-.5)*width,p=pt(x,z)
 const q=verts.length/3
 verts.push(p.x,p.y+(kind?.046:.024),p.z);tex.push(x*.33,z*.33)
 fades.push(Math.min(1,i*.29,(count-i)*.29,j*.59,(N-j)*.59))
 if(i&&j)idx.push(q-N-2,q-N-1,q,q-N-2,q,q-1)}
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(tex,2));g.setAttribute('border40',new T.Float32BufferAttribute(fades,1))
 g.setIndex(idx);g.computeVertexNormals()
 const [map,normalMap,roughnessMap]=library.coast_sand_03
 const mat=new T.MeshStandardMaterial({map,normalMap,roughnessMap,color:kind?0xffedc4:0xd9c499,side:T.DoubleSide,roughness:.92,alphaTest:.32})
 mat.onBeforeCompile=s=>{
 s.uniforms.snow40=U.snow;s.uniforms.wet40=U.wet
 s.vertexShader='attribute float border40;varying vec2 height40;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nheight40=vec2(position.y,border40);')
 s.fragmentShader='varying vec2 height40;uniform float wet40,snow40;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 float n40=texture2D(map,vMapUv*1.41).r;
 float dry40=smoothstep(.03,.59,height40.x+.19*n40);
 diffuseColor.a*=height40.y+.34*(n40-.47);
 diffuseColor.rgb=mix(diffuseColor.rgb*(1.16+1.12*dry40-.36*wet40),vec3(.85,.91,.94),snow40*dry40);`)}
 const o=new T.Mesh(g,mat);o.receiveShadow=true;area.add(o)}
// Orthophoto 2026: narrow grassy margin above revetment and worn area at motorcycle parking.
// Heights along inland edge of revetment interpolated from grouped RH2000 returns.
{
const damp51=T.MathUtils.smoothstep,blend51=T.MathUtils.lerp
const profile=[[106,1.055],[112,1.04],[118,1.086],[123,1.102],[129,1.088],[134,1.043],[141,.986],[147,.947],[152,.986],[155,1.016],[158,.96]]
function grade51(x){
 let i=1;while(i<profile.length-1&&profile[i][0]<x)i++
 const [u,h]=profile[i-1],[v,k]=profile[i]
 return blend51(h,k,damp51(x,u,v))}
const center51=x=>edge(x)+2.96+(1-damp51(x,107,116))*2.35
const pos=[],uv=[],col=[],ix=[],N=28
for(let j=0;j<=210;j++){
 const x=105.5+j*.25
 const c=center51(x)
 for(let i=0;i<=N;i++){
 const t=(i-14)*.273,z=c+t
 const p=pt(x,z),g=p.y
 const amt=damp51(x,105.5,111)*(1-damp51(x,154.25,158))*(1-damp51(Math.abs(t),1.06,3.8))
 const h=grade51(x)+.012*t-.116*Math.max(0,-t-.68)
 const w=amt*(1-damp51(Math.abs(t),1.43,3.82))
 p.y=blend51(g-.022,Math.max(h,g+.034),amt)
 const bare=(1-damp51(Math.abs(t+.081*Math.sin(x*2.83)),.21,.89))*damp51(x,108,116)
 const worn=damp51(x,114,120)*(1-damp51(x,149.5,156))*damp51(t,-.6,.41)*(1-damp51(t,1.14+.24*Math.cos(x*1.17),2.48+.38*Math.cos(x*.94)))
 const k=pos.length/3
 pos.push(...p.toArray());uv.push(x/2.95,z/2.95)
 const blend69=damp51(x,128,134)*(1-damp51(x,151,154))
 const light69=(1-damp51(Math.abs(t-.61+.088*Math.sin(x*2.3)),.064,.38))*(1-damp51(x,146.11,150.42))
 const gravel69=damp51(t,.7,1.76)*(1-damp51(t,3.54,4.71))*damp51(x,131.44,135)*(1-damp51(x,144.1,148.49))
 col.push(blend51(Math.max(.47*bare,.655*worn),Math.max(.489*light69,.48*gravel69,.143*bare),blend69),w,.83+.17*Math.sin(x*1.613+z*2.11))
 if(i&&j)ix.push(k-N-2,k-1,k,k-N-2,k,k-N-1)
 }}
const geom=new T.BufferGeometry()
for(const [attr,arr,n] of [['position',pos,3],['uv',uv,2],['wear51',col,3]])geom.setAttribute(attr,new T.Float32BufferAttribute(arr,n))
geom.setIndex(ix);geom.computeVertexNormals();geom.boundsTree=new MeshBVH(geom)
const [map,normalMap,roughnessMap]=library.coast_sand_03
const mat=new T.MeshStandardMaterial({map,normalMap,roughnessMap,normalScale:new T.Vector2(.29,.29),side:T.DoubleSide,roughness:.95})
mat.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{turf51:{value:library.grass_ground[0]},wet51:U.wet,frost51:U.snow})
 s.vertexShader='attribute vec3 wear51;varying vec3 mask51;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmask51=wear51;')
 s.fragmentShader='varying vec3 mask51;uniform sampler2D turf51;uniform float wet51,frost51;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 green51=texture2D(turf51,vMapUv*1.73).rgb;
 float speck51=texture2D(map,vMapUv*.41).r;
 vec3 dry51=mix(green51*vec3(.74,1.02,.52),diffuseColor.rgb*vec3(1.39,1.33,1.27),smoothstep(.085,.824,mask51.x+.58*(speck51-.198)));
 diffuseColor.rgb=mix(dry51*(1.04+.26*mask51.z)*(1.-wet51*.36),vec3(.79,.84,.93),frost51);`)}
const area51=new T.Mesh(geom,mat);area51.userData.walk69='path';area51.name='Hjoan51_strand';area51.receiveShadow=true;area.add(area51)
area51.updateMatrixWorld(true);floors.push(area51)
const rails=[],brackets=[]
function cuboid(a,b,w,h,c,arr=rails){
 const m=a.clone().lerp(b,.5),d=b.clone().sub(a)
 const g=new T.BoxGeometry(d.length(),h,w).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(1,0,0),d.normalize())).translate(m.x,m.y,m.z)
 const rgb=[],k=C(c)
 for(let i=0;i<g.attributes.position.count;i++)rgb.push(k.r,k.g,k.b)
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));arr.push(g)}
// Angular, closely spaced stone coping along the top of the revetment.
const shoulder=x=>pt(x,center51(x)-1.134,.034)
for(let j=0;j<39;j++){
 const x=115.3+j*1.012,a=shoulder(x),b=shoulder(x+.996)
 a.y-=.088+.091*T.MathUtils.smoothstep(x,151.8,154.5);b.y-=.088+.091*T.MathUtils.smoothstep(x+.996,151.8,154.5)
 cuboid(a,b,.232,.196,[0x94897b,0x997f70,0x857f78,0x958c7a][j%4])}
// Two slatted seats on the inland side, outside the walking line.
for(const [x,z,r] of [[120.56,94.08,.295],[134.33,101.34,.446]]){
 const q=pt(x,z),t=quay12(x+Math.cos(r),z+Math.sin(r)).sub(quay12(x,z)),f=V(t.z,0,-t.x)
 const Q=(u,v,h)=>q.clone().addScaledVector(t,u).addScaledVector(f,v).setY(q.y+h)
 {
 const boards=[],pins=[]
 const slat=(u,h,tilt,i)=>{
 const g=new BenchRound69(1.882,tilt?.106:.057,tilt?.053:.097,2,.006)
 const v=g.attributes.uv,c=[]
 for(let j=0;j<v.count;j++){
 const p=g.attributes.position
 const x=p.getX(j),y=p.getY(j),z=p.getZ(j)
 v.setXY(j,x*.35+.46,(tilt?y:z)*.387+(i+.49)*.117)
 const base=C(i%2?0x956f53:0x8e694e).multiplyScalar((2.26+.26*Math.cos(i*3.23))*(.96+.12*Math.sin(1.73*x+i)))
 c.push(base.r,base.g,base.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3))
 g.rotateX(tilt).rotateY(Math.atan2(-t.z,t.x)).translate(...Q(0,u,h).toArray());boards.push(g)
 for(const x of [-.708,.708]){
 const a=Q(x,u,h),normal=tilt?f.clone().multiplyScalar(.98).addScaledVector(up,.205).normalize():up
 const p=a.addScaledVector(normal,tilt?.027:.029),g=new T.CylinderGeometry(.008,.013,.008,8).applyQuaternion(new T.Quaternion().setFromUnitVectors(up,normal)).translate(...p.toArray())
 pins.push(g)}}
 for(let i=0;i<5;i++)slat((i-2)*.108,.467,0,i)
 for(let i=0;i<3;i++)slat(-.218-.025*i,.63+.119*i,.203,5+i)
 const [map,normalMap]=library.oak_wood_planks
 const material=new T.MeshStandardMaterial({map,normalMap,vertexColors:true,roughness:.713})
 material.onBeforeCompile=s=>{s.uniforms.snow69=U.snow;s.uniforms.wet69=U.wet
 s.fragmentShader='uniform float wet69,snow69;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n float up69=inverseTransformDirection(normal,viewMatrix).y;diffuseColor.rgb=mix(diffuseColor.rgb*(1.-wet69*.28),vec3(.85,.89,.93),snow69*smoothstep(.22,.93,up69));')}
 for(const [g,m] of [[boards,material],[pins,new T.MeshStandardMaterial({color:0x99938c,roughness:.54,metalness:.59})]]){
 const o=new T.Mesh(join37(g),m)
 o.receiveShadow=o.castShadow=true;area.add(o)}
}

 for(const u of [-.708,.708]){
 cuboid(Q(u,-.277,.408),Q(u,.277,.408),.069,.071,0x344041,brackets)
 cuboid(Q(u,-.257,.391),Q(u,-.332,.941),.053,.052,0x3c4749,brackets)
 for(const v of [-.19,.19]){
 const p=Q(u,v,0);p.y=floor(p.x,p.z)-.038
 cuboid(p,Q(u,v,.405),.059,.063,0x354046,brackets)
 cuboid(p.clone().addScaledVector(t,-.096).addScaledVector(up,.047),p.clone().addScaledVector(t,.096).addScaledVector(up,.047),.111,.03,0x40484b,brackets)}}
 physics.createCollider(RAPIER.ColliderDesc.cuboid(.935,.541,.313).setTranslation(q.x,q.y+.437,q.z).setRotation(new T.Quaternion().setFromAxisAngle(up,Math.atan2(-t.z,t.x))))}
for(const [arr,m] of [[rails,.05],[brackets,.44]]){
 const obj=new T.Mesh(join37(arr),new T.MeshStandardMaterial({vertexColors:true,metalness:m,roughness:.77}))
 if(arr===rails)obj.material.onBeforeCompile=s=>{s.uniforms.snowKerb69=U.snow
 s.fragmentShader='uniform float snowKerb69;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n float y69=inverseTransformDirection(normal,viewMatrix).y;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.89,.92),snowKerb69*smoothstep(.22,.93,y69));')}
 obj.castShadow=obj.receiveShadow=true;area.add(obj)}
}



 {
 // Transverse profiles from DTM 646_45. Successive sections every three metres.
 const profiles=[
 [.00,.12,.32,.44,.52,.58,.65,.75,.83,.91,1.01,1.03],
 [.02,.19,.39,.47,.52,.57,.59,.62,.70,.69,.76,.97],
 [.06,.23,.35,.42,.48,.53,.57,.58,.67,.81,.98,1.08],
 [.06,.16,.27,.40,.46,.52,.54,.59,.70,.85,.98,1.30],
 [.01,.08,.21,.34,.49,.55,.57,.57,.65,.96,1.10,1.11],
 [.00,.05,.17,.30,.47,.57,.62,.79,1.03,1.19,1.18,1.16],
 [.00,.02,.10,.26,.45,.57,.70,.97,1.23,1.17,1.16,1.21],
 [.00,.02,.10,.25,.42,.58,.74,.94,1.13,1.20,1.22,1.27],
 [.00,.01,.06,.24,.40,.57,.82,1.10,1.21,1.27,1.29,1.36],
 [.00,.00,.04,.15,.36,.63,.99,1.27,1.31,1.33,1.35,1.42],
 [.00,.00,.02,.10,.30,.59,1.0,1.35,1.47,1.53,1.61,1.81],
 [.00,.00,.03,.09,.29,.68,1.17,1.71,1.84,1.88,1.89,2.12]]
 const line=x=>120.13+.3625*(x-173.16),blend=T.MathUtils.lerp,soft=T.MathUtils.smoothstep
 function section(x,d){
 const t=(x-168)/3,k=Math.min(10,Math.floor(t)),u=d<6?Math.max(0,d+4):10+(d-6)/2,j=Math.min(10,Math.floor(u))
 const h=a=>blend(a[j],a[j+1],u-j)
 return blend(h(profiles[k]),h(profiles[k+1]),t-k)-.18*Math.max(0,-d-3.46)}
 const g=new T.BufferGeometry(),pts=[],uv=[],ix=[],weights=[],N=70,M=144
 for(let i=0;i<=M;i++){
 const x=168+i*33/M,edge=3.12-.32*Math.sin(x*1.14)-.29*Math.sin(x*2.37)-2.55*soft(x,183,194)
 for(let j=0;j<=N;j++){
 const d=j*.19-5.31,z=line(x)+d,p=pt(x,z),old=p.y
 const fade=soft(x,168,170.23)*(1-soft(x,197.17,201))*(1-soft(d,5.116,7.99))*soft(d,-5.31,-4.05)
 const rise=section(x,d)+.022+.006*Math.sin(6*x-z*4)+.003*Math.sin(x*16+z)
 const target=Math.max(old+.017,rise)
 const y=blend(old-.02,target,fade),n=pts.length/3
 pts.push(p.x,y,p.z);uv.push(x/3,z/3);weights.push(edge-d,y,.08*Math.sin(z*1.66)+.06*Math.sin(x*1.22))
 if(i&&j)ix.push(n-N-2,n-N-1,n,n-N-2,n,n-1)
 }}
 for(const [n,b,a] of [['position',pts,3],['uv',uv,2],['rim64',weights,3]])g.setAttribute(n,new T.Float32BufferAttribute(b,a))
 g.setIndex(ix);g.computeVertexNormals();g.boundsTree=new MeshBVH(g)
 const [map,normalMap]=library.coast_sand_03
 const m=new T.MeshStandardMaterial({map,normalMap,roughness:.928,color:0xffe6be,side:T.DoubleSide})
 m.onBeforeCompile=s=>{
 s.uniforms.moist64=U.wet;s.uniforms.frost64=U.snow;s.uniforms.grass64={value:library.grass_ground[0]}
 s.vertexShader='attribute vec3 rim64;varying vec3 bank64;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n bank64=rim64;')
 s.fragmentShader='varying vec3 bank64;uniform float moist64,frost64;uniform sampler2D grass64;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 chipping64=texture2D(map,vMapUv*2.8).rgb;
 vec3 grassPatch64=texture2D(grass64,vMapUv*.687).rgb;
 float mix64=smoothstep(-.97,.94,bank64.x+bank64.z+(grassPatch64.g-.23)*2.1+(chipping64.g-.22)*2.3);
 float dry64=smoothstep(.04,.487,bank64.y+.07*bank64.z);
 vec3 beach64=diffuseColor.rgb*(.82+1.55*dry64+.47*bank64.z+.485*chipping64);
 diffuseColor.rgb=mix(mix(grassPatch64*vec3(.75,.91,.51),beach64,mix64)*(1.-moist64*.46),vec3(.88,.9,.91),frost64*dry64);`)}
 const apron=new T.Mesh(g,m);apron.name='Sandrevel vid Hjoåns mynning';apron.receiveShadow=true;area.add(apron);apron.updateMatrixWorld(true);floors.push(apron)
{
 // North bank beneath the two tree canopies, ground 646_45 minus 88.74.
 const profiles67=[[1.05,1.09,1.12,1.14,1.14,1.13,1.13,1.13,1.13,1.09,1.08,1.04,1.02,1.03,1.04,1.01,1,0.97,0.94,0.92,0.95,0.93,0.89,0.89,0.91,0.94,0.97,0.99,1.03,1.06,1.08,1.09],[1.06,1.09,1.13,1.14,1.13,1.11,1.09,1.09,1.07,1.03,1.01,0.98,0.96,0.94,0.94,0.91,0.9,0.88,0.86,0.86,0.88,0.88,0.85,0.9,0.9,0.92,0.94,0.94,0.95,0.97,0.97,0.95],[1.06,1.06,1.08,1.1,1.12,1.08,1.06,1.05,1.01,0.99,0.96,0.94,0.92,0.9,0.89,0.87,0.86,0.87,0.87,0.89,0.85,0.88,0.9,0.9,0.88,0.87,0.88,0.88,0.87,0.86,0.85,0.83],[1.05,1.03,1.03,1.03,1.04,1.02,0.99,1,0.97,0.96,0.93,0.9,0.89,0.88,0.88,0.87,0.86,0.89,1.03,1.03,0.96,0.91,0.91,0.9,0.84,0.83,0.81,0.79,0.77,0.75,0.74,0.73],[0.98,1,1,1,0.99,0.98,0.96,0.94,0.93,0.92,0.89,0.87,0.86,0.87,0.9,0.9,0.86,0.94,1.1,1.15,1.06,0.89,0.84,0.85,0.79,0.75,0.72,0.68,0.65,0.61,0.55,0.52],[0.93,0.97,0.96,0.91,0.9,0.89,0.91,0.9,0.89,0.88,0.87,0.86,0.86,0.87,0.92,0.95,0.9,0.88,1.01,1.1,0.96,0.83,0.74,0.75,0.74,0.7,0.66,0.61,0.55,0.5,0.44,0.4],[0.76,0.85,0.85,0.79,0.76,0.77,0.82,0.84,0.86,0.83,0.83,0.83,0.83,0.79,0.78,0.83,0.76,0.73,0.82,0.86,0.77,0.67,0.66,0.71,0.71,0.68,0.66,0.6,0.54,0.47,0.41,0.39],[0.48,0.64,0.68,0.66,0.71,0.73,0.75,0.74,0.77,0.76,0.72,0.69,0.68,0.69,0.63,0.59,0.6,0.61,0.68,0.73,0.65,0.6,0.62,0.67,0.68,0.65,0.66,0.61,0.54,0.46,0.4,0.38],[0.23,0.35,0.38,0.41,0.4,0.58,0.73,0.64,0.65,0.7,0.66,0.6,0.62,0.65,0.6,0.54,0.51,0.53,0.61,0.63,0.58,0.54,0.59,0.65,0.65,0.64,0.65,0.62,0.55,0.45,0.4,0.39],[0.1,0.17,0.18,0.17,0.18,0.26,0.49,0.62,0.58,0.68,0.68,0.65,0.61,0.62,0.58,0.52,0.49,0.49,0.53,0.56,0.5,0.51,0.57,0.63,0.63,0.61,0.65,0.64,0.55,0.47,0.42,0.41]]
 const lake68=[[0,0.08,0.25,0.48,0.73,0.88,0.96,1.01],[0,0.02,0.13,0.36,0.61,0.8,0.93,1.01],[0,0,0.05,0.2,0.48,0.75,0.91,1.01],[0,0,0.02,0.08,0.32,0.61,0.86,0.97],[0,0,0,0.02,0.16,0.46,0.65,0.87],[0,0,0,0,0.05,0.26,0.52,0.77],[0,0,0,0,0,0.05,0.37,0.63],[0,0,0,0,0,0.01,0.14,0.3],[0,0,0,0,0,0,0,0.08],[0,0,0,0,0,0,0,0.02]];profiles67.forEach((v,i)=>v.unshift(...lake68[i]))
 const height=(x,z)=>{
 const t=Math.max(0,Math.min(9,x-152)),u=z-103,j=Math.min(38,Math.floor(u)),i=Math.min(8,Math.floor(t))
 const h=a=>blend(profiles67[a][j],profiles67[a][j+1],u-j)
 return blend(h(i),h(i+1),t-i)}
 let random=667631
 const dice=()=>((random=Math.imul(random,1664525)+1013904223>>>0)/4294967296)
 const W=51,H=189,pos=[],tri=[],uv67=[],shade=[]
 for(let i=0;i<=W;i++)for(let j=0;j<=H;j++){
 const x=152+i*10/W,z=103+j*39/H,p=pt(x,z),off=edge67(z)-x
 const fade=soft(z,103,106.24)*(1-soft(z,137.63,142))*soft(x,152,154.84)
 *(1-(1-soft(z,111.41,114.57))*(1-soft(x,154,156.1)))*(1-soft(x,161.14,162))
 const y0=height(x,z)+.011+.014*Math.sin(x*5.31+z*2.85)*Math.sin(z*3.26-x*1.71)
 const toe=.025*Math.sin(z*5.76)*Math.cos(x*7.7)
 const shoulder=y0-(.108+.073*soft(z,125,133))*(1-soft(off,.37,1.56))
 const rise=blend(-.49,shoulder,soft(off+toe,-.41,.478))
 const y=blend(p.y-.047,Math.max(p.y+.017,rise),fade),n=pos.length/3
 pos.push(p.x,y,p.z);uv67.push(x/2.39,(z+.74*y)/2.39)
 shade.push(-2.51+2.55*(1-soft(y,.06,.52)),y,.26*Math.sin(z*1.66)+.06*Math.sin(x*1.22))
 if(i&&j)tri.push(n-H-2,n-H-1,n,n-H-2,n,n-1)}
 const land=new T.BufferGeometry()
 for(const [a,b,n] of [['position',pos,3],['uv',uv67,2],['rim64',shade,3]])land.setAttribute(a,new T.Float32BufferAttribute(b,n))
 land.setIndex(tri);land.computeVertexNormals();land.boundsTree=new MeshBVH(land)
 const bankMat=m.clone();bankMat.onBeforeCompile=shader=>{
 m.onBeforeCompile(shader)
 shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n vec2 ground68=vMapUv*2.39-vec2(0.,bank64.y*.74);float edgeJoin68=smoothstep(152.77,157.64,ground68.x+.44*bank64.z)*smoothstep(107.42,113.56,ground68.y+.63*bank64.z);float inner68=1.-edgeJoin68;vec3 turf68=texture2D(grass64,ground68*.25).rgb*vec3(1.09,1.3,.74);float tread68=.532*ground68.x+27.66+.28*sin(.28*ground68.x);float track68=(1.-smoothstep(.24,1.49,abs(ground68.y-tread68)))*(1.-smoothstep(154.7,157.88,ground68.x));vec3 tint68=mix(turf68,texture2D(map,ground68/2.95).rgb*vec3(1.32,1.22,1.12),.44*track68);diffuseColor.rgb=mix(diffuseColor.rgb,mix(tint68*(1.-moist64*.352),vec3(.82,.861,.891),frost64),inner68*smoothstep(.57,.845,bank64.y));')
 
 shader.fragmentShader=shader.fragmentShader.replace('frost64*dry64','frost64*dry64*(.85+.15*smoothstep(63.9,65.6,vMapUv.x))')
 }
 const verge=new T.Mesh(land,bankMat);verge.userData.walk69='path';verge.name='Hjoån – parkeringssidan';verge.receiveShadow=true;area.add(verge);verge.updateMatrixWorld(true);floors.push(verge)
{
 // Shoreline tie-in from the open lake stone armour to the river revetment.
 let state=326815
 const choose=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 function join(t,d=0){
 const z=105.42+t,x=edge68(z)
 const a=.43+.556*soft(z,107.68,109.96)
 return [x-d*a,z+d*Math.sqrt(1-a*a)]}
 for(let i=0;i<111;i++){
 const t=(i+choose()*.66)*.047
 for(let j=0;j<3;j++){
 const [x,z]=join(t,.21+j*.53+(choose()-.5)*.51),q=pt(x,z)
 const r=.069+choose()**1.76*.35
 stone(x,z,Math.max(-.13,q.y)-.116,r)}}
 for(let i=0;i<77;i++){
 const z=109.22+choose()*7.43,x=edge68(z)-.7-choose()*.77
 stone(x,z,pt(x,z).y-.043,.042+choose()**2*.095)}
 const collider=(a,b)=>{
 const p=pt(...a),q=pt(...b),mid=p.clone().lerp(q,.5),axis=q.clone().sub(p)
 const angle=new T.Quaternion().setFromAxisAngle(up,Math.atan2(-axis.z,axis.x))
 physics.createCollider(RAPIER.ColliderDesc.cuboid(Math.hypot(axis.x,axis.z)*.506+.042,.61,.163).setTranslation(mid.x,mid.y+.082,mid.z).setRotation(angle))}
 let prev=join(0,1.44)
 for(let j=1;j<=25;j++){
 const t=j*.421,next=join(t,1.44-.62*soft(t,2.4,6.76))
 collider(prev,next);prev=next}
 collider(prev,[edge67(116.51)-.243,116.51])
 // Short scattered seed heads on the higher grass edge.
 const verts=[],colors=[]
 for(let i=0;i<205;i++){
 const z=109.4+choose()*7.68,x=edge68(z)-1.12-choose()**1.53*1.35,p=pt(x,z,-.064)
 if(p.y<.46)continue
 for(let j=0;j<8;j++){
 const phase=choose()*6.28,dx=Math.sin(phase),dz=Math.cos(phase),r=choose()*.15,w=.008+.009*choose(),h=.129+choose()**1.7*.26
 const q=p.clone().add(V(dx*r,0,dz*r))
 verts.push(q.x+w*dz,q.y,q.z-w*dx,q.x-w*dz,q.y,q.z+w*dx,q.x+dx*h*.61,q.y+h,q.z+dz*h*.61)
 const c=C([0x829940,0x848645,0xb3a357,0x7d9138][j%4])
 for(const b of [.64,.63,1.12])colors.push(c.r*b,c.g*b,c.b*b)}}
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
 const mat=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.96,vertexColors:true})
 mat.onBeforeCompile=s=>{s.uniforms.snow68=U.snow;s.fragmentShader='uniform float snow68;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.75,.73),.87*snow68);')}
 const tufts=new T.Mesh(g,mat);tufts.receiveShadow=true;area.add(tufts)
}

 const stems=[],colors=[]
 for(let i=0;i<470;i++){
 const z=116.96+dice()*21.91,x=edge67(z)-.185-dice()**1.45*2.23,q=pt(x,z,-.052)
 if(q.y<.006)continue
 const h=.126+.41*dice()**1.67
 for(let k=0;k<6;k++){
 const angle=dice()*6.28,dx=Math.sin(angle),dz=Math.cos(angle),r=.091*dice(),bend=(.36+dice()*.88)*h,t=.006+dice()*.009
 const P=q.clone().add(V(r*dx,-.02,r*dz)),M=P.clone().add(V(.23*bend*dx,h*.64,.23*bend*dz)),E=P.clone().add(V(bend*dx,h*(.64+.57*dice()),bend*dz))
 const T1=V(t*dz,0,-t*dx),T2=T1.clone().multiplyScalar(.73),D=V(0,0,0)
 const c=C([0x608331,0x729344,0x819752,0xa69b59][k%4])
 for(const [a,b,f] of [[P,T1,.39],[P,T1,-.39],[M,T2,-.81],[P,T1,.39],[M,T2,-.81],[M,T2,.81],[M,T2,.81],[M,T2,-.81],[E,D,1.28]]){
 const v=a.clone().addScaledVector(b,Math.sign(f));stems.push(v.x,v.y,v.z)
 colors.push(c.r*Math.abs(f),c.g*Math.abs(f),c.b*Math.abs(f))}}}
 const gg=new T.BufferGeometry()
 gg.setAttribute('position',new T.Float32BufferAttribute(stems,3));gg.setAttribute('color',new T.Float32BufferAttribute(colors,3));gg.computeVertexNormals()
 const mat67=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.96,vertexColors:true})
 mat67.onBeforeCompile=s=>{s.uniforms.snow67=U.snow;s.fragmentShader='uniform float snow67;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.75,.73),.87*snow67);')}
 const tufts=new T.Mesh(gg,mat67);tufts.receiveShadow=true;area.add(tufts)
 // Match the height and inland face of the revetment.
 for(let j=0;j<22;j++){
 const z=116.48+j,x=edge67(z)-.243,a=quay12(edge67(z-.5)-.243,z-.5),b=quay12(edge67(z+.5)-.243,z+.5)
 const q=pt(x,z),axis=b.clone().sub(a)
 const rotation=new T.Quaternion().setFromAxisAngle(up,Math.atan2(-axis.z,axis.x))
 physics.createCollider(RAPIER.ColliderDesc.cuboid(axis.length()*.524,.48,.236).setTranslation(q.x,.52,q.z).setRotation(rotation))}
 for(let j=0;j<179;j++){
 const z=116.34+dice()*22.76,x=edge67(z)+.39-dice()*.82,q=pt(x,z)
 stone(x,z,Math.max(-.11,q.y)-.049,.058+.142*dice()**2)}
 for(const [x,z,r] of [[158.93,118.88,.59],[158.36,120.52,.62],[158.97,122.4,.74],[158.76,123.92,.291],[158.41,125.54,.35],[157.19,130.3,.52],[157.33,134.84,.77],[156.22,136.87,.41]]){
 const base=pt(x,z,-.09)
 for(let j=0;j<6;j++){
 const side=dice()*2-1,tip=pt(x+.5*dice(),z+side,.35+r*dice()),b=base.clone().lerp(tip,.5).add(V(.05,dice()*.189,.063))
 stem(base,b,.027,.014);stem(b,tip,.019,.005);bunches.push([tip,.372+r*.19])}
 physics.createCollider(RAPIER.ColliderDesc.cylinder(.79,r).setTranslation(base.x,base.y+.63,base.z))}
}

{
 // Retaining piles at the mouth, matching DTM sections every metre.
 const rows=[[0.05,0.08,0.12,0.17,0.35,0.6,0.74,0.81,0.83,0.78,0.72,0.72,0.76,0.8,0.77,0.73],[0.02,0.09,0.18,0.35,0.48,0.66,0.86,0.88,0.87,0.84,0.84,0.88,0.97,1.05,1.03,0.97],[0.02,0.11,0.26,0.47,0.63,0.71,0.78,0.83,0.85,0.88,0.93,0.98,1.05,1.12,1.11,1.06],[0,0.07,0.28,0.45,0.55,0.64,0.71,0.77,0.83,0.92,1,1.03,1.07,1.1,1.09,1.06],[0,0.07,0.29,0.42,0.5,0.57,0.63,0.72,0.81,0.88,1,1.01,1.03,1.05,1.08,1.07],[0,0.02,0.23,0.37,0.48,0.52,0.56,0.6,0.77,0.83,0.91,0.95,0.98,1.01,1.07,1.09],[0,0,0.15,0.33,0.46,0.5,0.54,0.6,0.67,0.74,0.82,0.84,0.89,0.96,1.05,1.09],[0,0,0.1,0.34,0.44,0.51,0.55,0.59,0.59,0.69,0.69,0.74,0.83,0.93,1.06,1.08],[0,0,0.11,0.32,0.41,0.48,0.54,0.55,0.59,0.62,0.61,0.69,0.81,0.92,1.02,1.06]]
 const slope=(x,z)=>{
 const u=Math.max(0,x-164),i=Math.min(7,Math.floor(u)),v=Math.max(0,z-114),j=Math.min(14,Math.floor(v))
 const at=k=>blend(rows[k][j],rows[k][j+1],v-j)
 return blend(at(i),at(i+1),u-i)}
 const wall=z=>164.48+.071*Math.sin(2*z)-.22*soft(z,118,121)+2.12*soft(z,121,129)
 const W=69,H=105,positions=[],tri=[],coords=[],shade=[]
 for(let i=0;i<=W;i++)for(let j=0;j<=H;j++){
 const x=163+i*9/W,z=112.8+j*16.2/H,p=pt(x,z),off=x-wall(z)
 const cut=soft(off,-.19,.18),water=z-114.39-.205*(x-165)+.12*Math.sin(1.63*x)
 const h=slope(x,z)+.014+.009*Math.sin(12*x+z)*Math.cos(5*z-x)
 const apronH=blend(-.58,h,cut*soft(water,-1.67,.61))
 const f=(1-soft(x,169,172))*(1-soft(z,124,129))*(soft(z,112.8,113.72))*soft(x,163,163.77)
 const y=blend(p.y-.047,Math.max(p.y+.017,apronH),f),n=positions.length/3
 positions.push(p.x,y,p.z);coords.push(x/3,z/3)
 shade.push(Math.min((x-166.51)*1.46+.72*Math.cos(z*1.12),119.6+.42*(x-166)-z),y,.08*Math.sin(z*1.66)+.06*Math.sin(x*1.22))
 if(i&&j)tri.push(n-H-2,n-H-1,n,n-H-2,n,n-1)}
 const land=new T.BufferGeometry()
 for(const [a,b,n] of [['position',positions,3],['uv',coords,2],['rim64',shade,3]])land.setAttribute(a,new T.Float32BufferAttribute(b,n))
 land.setIndex(tri);land.computeVertexNormals();land.boundsTree=new MeshBVH(land)
 const lip=new T.Mesh(land,m);lip.userData.walk69='path';lip.name='Hjoån – strandspetsen';lip.receiveShadow=true;area.add(lip);lip.updateMatrixWorld(true);floors.push(lip)
{
 // Shoreline interpolated between ground returns under overhanging canopy.
 const levels=[[0.56,0.65,0.69,0.71,0.67,0.64,0.58,0.5,0.47,0.46,0.48,0.48,0.45,0.48,0.56,0.61,0.61,0.6,0.65,0.67,0.61],[0.52,0.65,0.74,0.77,0.74,0.67,0.61,0.52,0.54,0.5,0.49,0.46,0.46,0.48,0.59,0.62,0.64,0.64,0.69,0.73,0.74],[0.6,0.74,0.81,0.83,0.78,0.72,0.72,0.76,0.8,0.77,0.73,0.72,0.69,0.7,0.76,0.76,0.77,0.77,0.77,0.79,0.79],[0.66,0.86,0.88,0.87,0.84,0.84,0.88,0.97,1.05,1.03,0.97,0.95,0.97,0.93,0.93,0.9,0.88,0.86,0.84,0.83,0.83],[0.71,0.78,0.83,0.85,0.88,0.93,0.98,1.05,1.12,1.11,1.06,1.04,1.04,0.99,0.95,0.96,0.95,0.91,0.88,0.87,0.87],[0.64,0.71,0.77,0.83,0.92,1,1.03,1.07,1.1,1.09,1.06,1.05,1.04,0.99,0.97,0.95,0.95,0.94,0.92,0.92,0.91],[0.57,0.63,0.72,0.81,0.88,1,1.01,1.03,1.05,1.08,1.07,1.04,1.03,1.02,1,0.97,0.97,0.99,0.96,0.96,0.97],[0.52,0.56,0.6,0.77,0.83,0.91,0.95,0.98,1.01,1.07,1.09,1.07,1.05,1.05,1.01,0.99,1.01,1.01,1,1,1.01],[0.5,0.54,0.6,0.67,0.74,0.82,0.84,0.89,0.96,1.05,1.09,1.07,1.06,1.05,1.02,1.01,1.03,1.04,1.04,1.04,1.05],[0.51,0.55,0.59,0.59,0.69,0.69,0.74,0.83,0.93,1.06,1.08,1.07,1.05,1.05,1.04,1.03,1.05,1.05,1.06,1.06,1.08]]
 const bankEdge=z=>164.28-1.48*soft(z,119.35,124.91)-.36*soft(z,124,132)-.71*soft(z,132,138.9)+.092*Math.sin(z*1.67)
 function profile(x,z){
 const t=Math.max(0,x-162),u=z-119,j=Math.min(19,Math.floor(u)),i=Math.min(8,Math.floor(t))
 const h=a=>blend(levels[a][j],levels[a][j+1],u-j)
 return blend(h(i),h(i+1),t-i)}
 let random=65834
 const dice=()=>((random=Math.imul(random,1664525)+1013904223>>>0)/4294967296)
 const W=48,H=103,positions=[],tri=[],coords=[],shade=[]
 for(let i=0;i<=W;i++)for(let j=0;j<=H;j++){
 const x=161+i*10/W,z=119+j*20/H,p=pt(x,z),off=x-bankEdge(z)
 const fade=soft(z,119.31,120.66)*(1-soft(z,134.25,139))*soft(x,161,161.59)*(1-soft(x,168,171))
 const y0=profile(x,z)+.027+.026*Math.sin(x*5.31+z*2.85)*Math.sin(z*7.26-x*3.71)
 const toe=.025*Math.sin(z*5.76)*Math.cos(x*7.7)
 const rise=blend(-.47,y0,soft(off+toe,-.71,1.08+.31*Math.cos(.997*z)))
 const y=blend(p.y-.047,Math.max(p.y+.023,rise),fade),n=positions.length/3
 positions.push(p.x,y,p.z);coords.push(x/2.1,(z+.74*y)/2.1)
 shade.push(-2.51+2.55*(1-soft(y,.06,.52)),y,.26*Math.sin(z*1.66)+.06*Math.sin(x*1.22))
 if(i&&j)tri.push(n-H-2,n-H-1,n,n-H-2,n,n-1)}
 const land=new T.BufferGeometry()
 for(const [a,b,n] of [['position',positions,3],['uv',coords,2],['rim64',shade,3]])land.setAttribute(a,new T.Float32BufferAttribute(b,n))
 land.setIndex(tri);land.computeVertexNormals();land.boundsTree=new MeshBVH(land)
 const lip=new T.Mesh(land,m);lip.userData.walk69='path';lip.name='Hjoån – albrink';lip.receiveShadow=true;area.add(lip);lip.updateMatrixWorld(true);floors.push(lip)
 const stems=[],colors=[]
 for(let i=0;i<391;i++){
 const z=119.62+dice()*15.4,x=bankEdge(z)+.18+dice()**1.5*2.62,q=pt(x,z,-.052)
 if(q.y<.006)continue
 const h=.121+.379*dice()**1.67
 for(let k=0;k<8;k++){
 const angle=dice()*6.28,dx=Math.sin(angle),dz=Math.cos(angle),r=.091*dice(),bend=(.36+dice()*.88)*h,t=.006+dice()*.009
 const P=q.clone().add(V(r*dx,-.02,r*dz)),M=P.clone().add(V(.23*bend*dx,h*.64,.23*bend*dz)),E=P.clone().add(V(bend*dx,h*(.64+.57*dice()),bend*dz))
 const T1=V(t*dz,0,-t*dx),T2=T1.clone().multiplyScalar(.73),D=V(0,0,0)
 const c=C([0x648331,0x729344,0x849a52,0xa09d5a][k%4])
 for(const [a,b,f] of [[P,T1,.39],[P,T1,-.39],[M,T2,-.81],[P,T1,.39],[M,T2,-.81],[M,T2,.81],[M,T2,.81],[M,T2,-.81],[E,D,1.28]]){
 const v=a.clone().addScaledVector(b,Math.sign(f));stems.push(v.x,v.y,v.z)
 colors.push(c.r*Math.abs(f),c.g*Math.abs(f),c.b*Math.abs(f))}}}
 const gg=new T.BufferGeometry()
 gg.setAttribute('position',new T.Float32BufferAttribute(stems,3));gg.setAttribute('color',new T.Float32BufferAttribute(colors,3));gg.computeVertexNormals()
 const tufts=new T.Mesh(gg,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.96,vertexColors:true}));tufts.receiveShadow=true;area.add(tufts)
 for(let j=0;j<139;j++){
 const z=119.64+dice()*15.38,x=bankEdge(z)-.39+dice()*1.04,q=pt(x,z)
 stone(x,z,Math.max(-.11,q.y)-.049,.066+.179*dice()**2)}
 for(const [x,z,r] of [[164.87,122.63,1.34],[164.16,123.67,1.72],[164.41,125.82,1.95],[164.03,128.52,1.28],[163.28,131.63,1.25],[163.3,133.12,1.52]]){
 const a=pt(x,z,-.11)
 for(let i=0;i<7;i++){
 const b=a.clone().add(V(dice()*1.9-.94,.57*r+dice()*.67,dice()*1.9-.94))
 const q=a.clone().lerp(b,.5).add(V(.18*dice(),.17*dice(),.21*dice()))
 stem(a,q,.044,.024);stem(q,b,.025,.009);bunches.push([b,.46+.32*dice()])}
 physics.createCollider(RAPIER.ColliderDesc.cylinder(.91,.42).setTranslation(a.x,a.y+.56,a.z))
 for(let i=0;i<6;i++){
 const Z=z+.85*(dice()-.5),X=bankEdge(Z)+.06+.47*dice(),q=pt(X,Z,-.09),b=pt((X+x)/2,(Z+z)/2,.035)
 const start=a.clone().add(V(.092*dice(),.19+.23*dice(),0))
 stem(start,b,.049,.036);stem(b,q,.036,.007)}}
}

 let state65=27211
 const pick=()=>((state65=Math.imul(state65,1664525)+1013904223>>>0)/4294967296)
 const timbers=[]
 function post(x,z){
 const r=.098+pick()*.016,h=Math.max(.31,Math.min(.69,slope(x,z)+.134))+pick()*.092
 const g=new T.CylinderGeometry(r*.946,r,h+1.08,11,8),p=quay12(x,z),colors=[]
 const a=g.attributes.position
 const tone=C([0x907556,0x846548,0x736047,0x786952][timbers.length%4])
 const angle=pick()*6.28,tilt=pick()*.06-.03
 for(let i=0;i<a.count;i++){
 let u=a.getX(i),v=a.getY(i)+(h-1.08)*.5,w=a.getZ(i),t=Math.atan2(w,u)
 const d=1+.057*Math.cos(8*t+angle)+.045*Math.sin(t*4-angle)
 a.setXYZ(i,u*d+p.x+tilt*v,v+Math.max(0,v/h)**8*(.012*Math.sin(4*t+angle)+.007*Math.sin(3*t)),w*d+p.z)
 const c=tone.clone().multiplyScalar((1.1+.44*Math.sin(9*t+angle)+.17*pick())*(.47+2.35*soft(v,.06,.42)))
 if(v>.08&&v<.23)c.lerp(C(0x505329),.43)
 if(Math.abs(g.attributes.normal.getY(i))>.8)c.multiplyScalar(1.24)
 colors.push(c.r,c.g,c.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();timbers.push(g)}
 for(let j=0;j<24;j++){const z=115.14+j*.194;post(wall(z)-.024,z)}
 for(let j=1;j<=7;j++)post(wall(115.14)+j*.19,115.13+.045*Math.sin(j))
 const posts=new T.Mesh(join37(timbers),new T.MeshStandardMaterial({map:library.bark_brown_01[0],vertexColors:true,roughness:.79}))
 posts.name='Låg träskoning vid åmynningen';posts.castShadow=posts.receiveShadow=true;area.add(posts)
 for(let i=0;i<64;i++){
 const x=164.83+pick()*3.43,z=114.73+.24*(x-164.83)+(pick()-.5)*1.62
 const r=.088+.355*pick()**1.67
 stone(x,z,Math.max(-.13,pt(x,z).y*.78)-.052,r)}
 // Exposed roots and the pale branch tips visible in the municipal photograph.
 const a=pt(166.77,116.98,-.085),b=quay12(166.23,116.28,1.58),c=quay12(165.52,115.68,2.1),d=quay12(165.16,115.45,3.32)
 const mid=a.clone().lerp(b,.62).add(V(.061,.08,-.13)),tip=c.clone().lerp(d,.54).add(V(.101,.071,-.06))
 // Bent, tapered bleached limbs. Branch attachment follows the trunk curve.
 const curve66=(nodes,r,t,color,segments=12)=>{
 const path=new T.CatmullRomCurve3(nodes)
 const g=new T.TubeGeometry(path,segments,1,r>.08?10:6,false)
 const a=g.attributes.position,colors=[],rgb=C(color)
 for(let i=0;i<a.count;i++){
 const u=g.attributes.uv.getX(i),v=g.attributes.uv.getY(i),o=path.getPointAt(u)
 const p=V(a.getX(i),a.getY(i),a.getZ(i)).sub(o)
 const s=blend(r,t,u**.91)*(1+.058*Math.sin(v*18.85+u*1.72)+.049*Math.sin(10.47*u))
 p.multiplyScalar(s).add(o);a.setXYZ(i,p.x,p.y,p.z)
 const f=.53+.63*u+.22*Math.sin(v*12.566+.69*u)
 colors.push(rgb.r*f,rgb.g*f,rgb.b*f)}
 g.computeVertexNormals()
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));branches.push(g)
 return path}
 const trunk=curve66([a,mid,b,c,tip,d,d.clone().add(V(-.06,.34,.11)),d.clone().add(V(-.22,.42,.035)),d.clone().add(V(-.25,.78,.28))],.15,.003,0xa89b80,34)
 function fork66(p,q,w,s){
 const axis=q.clone().sub(p),v=V(-axis.z,.09,axis.x).normalize()
 return curve66([p,p.clone().lerp(q,.27).addScaledVector(v,.15*s),p.clone().lerp(q,.64).addScaledVector(v,-.085*s).add(V(0,.14*s,0)),q],w,.002,0xcbbb9e,w>.02?10:6)}
 for(let j=0;j<11;j++){
 const u=.223+.061*j,beg=trunk.getPointAt(u),a=j*2.39,h=.73+.52*Math.cos(1.13*j)
 const q=beg.clone().add(V(.98*Math.sin(a)*h,h*.76+.24,.91*Math.cos(a)*h)),dir=fork66(beg,q,.042*(1-u)+.014,h)
 for(let i=0;i<4;i++){
 const p=dir.getPointAt(.216+.172*i),s=(i%2?.37:-.37)*h
 const t=p.clone().add(V(.17*Math.sin(a)+Math.cos(a)*s,.29+.155*Math.sin(i+3*j),.17*Math.cos(a)-s*Math.sin(a)))
 const twig=fork66(p,t,.014,.37)
 const m=twig.getPointAt(.46),r=m.clone().add(V(-s*.36,.11,s*.72))
 stem(m,r,.006,.001,0xe7d9c4)
 if((j===0||j===3||j===7)&&i<3)bunches.push([r,.187])}}

for(let i=0;i<13;i++){
 const angle=i*2.4,r=.51+.87*pick(),x=166.77+Math.sin(angle)*r,z=116.98+Math.cos(angle)*r
 const q=pt(x,z,-.135),o=a.clone().lerp(mid,.164+pick()*.142)
 const p=pt(.54*x+.46*166.77,.54*z+.46*116.98,.011)
 const m=o.clone().lerp(p,.44),n=p.clone().lerp(q,.38)
 m.y-=.036;m.x+=.112*(pick()-.5);n.z+=.15*(pick()-.5);n.y-=.023
 m.y=Math.min(m.y,floor(m.x,m.z)+.053);n.y=floor(n.x,n.z)-.013
 if(i%3===0){m.y-=.088;p.y-=.045}
 stem(o,m,.05,.043);stem(m,p,.044,.032);stem(p,n,.033,.021);stem(n,q,.022,.005)
 const t=p.clone().add(V(.62*(pick()-.5),-.18,.81*(pick()-.5)))
 t.y=floor(t.x,t.z)-.071;stem(p,t,.021,.004)}
 for(let i=0;i<24;i++){
 const a=pt(165.44+.66*pick(),116.8+1.5*pick(),-.03),b=a.clone().add(V(.83*(pick()-.5),.17+.54*pick(),.81*(pick()-.5)))
 stem(a,b,.018,.006,0x948965);bunches.push([b,.293])}
 for(const [x,z,r] of [[166.78,116.96,.29],[165.46,117.88,.85],[166.51,119.35,1.28],[168.09,120.16,1.12],[165.35,121.55,1.02]]){
 const q=pt(x,z);physics.createCollider(RAPIER.ColliderDesc.cylinder(1,r).setTranslation(q.x,q.y+.54,q.z))}
}

 let state=17839
 const dice=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 for(let j=0;j<514;j++){
 const x=169.5+30*dice(),z=line(x)-2.11+(dice()-.5)*2.24,p=pt(x,z)
 stone(x,z,p.y-.006,.015+dice()**4*.069)}
 const blades=[],col=[]
 for(let j=0;j<650;j++){
 const x=169.55+29.7*dice(),d=3.19-.32*Math.sin(x*1.14)-2.55*soft(x,183,194)+dice()**2*3.86
 const z=line(x)+d,root=pt(x,z,-.038),h=.085+dice()**2*.348
 for(let i=0;i<9;i++){
 const a=6.28*dice(),r=.11*dice(),dx=Math.sin(a),dz=Math.cos(a),q=root.clone().add(V(dx*r,0,dz*r)),w=.009+.011*dice()
 blades.push(q.x+w*dz,q.y,q.z-w*dx,q.x-w*dz,q.y,q.z+w*dx,q.x+dx*h*.51,q.y+h*(.6+.58*dice()),q.z+dz*h*.51)
 const c=C([0x829649,0x959c58,0xb3a263,0x7b923c][i%4])
 for(const b of [.58,.56,1.08])col.push(c.r*b,c.g*b,c.b*b)}}
 const gg=new T.BufferGeometry()
 gg.setAttribute('position',new T.Float32BufferAttribute(blades,3));gg.setAttribute('color',new T.Float32BufferAttribute(col,3));gg.computeVertexNormals()
 const tufts=new T.Mesh(gg,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:1,vertexColors:true}))
 tufts.receiveShadow=true;area.add(tufts)
 for(const [x,z,r] of [[171.8,124.22,1.15],[175.6,126.2,1.17],[177.26,126.8,1.32],[180.12,129.24,1.79],[181.6,128.76,1.86],[183.07,129.94,1.72],[185.1,130.3,1.82],[186.41,130.02,1.39],[188.11,130.32,1.82],[189.9,130.02,1.23],[192,130.84,1.6],[193.86,131.55,1.67],[195.28,131.65,1.4],[200,133.21,1.54]]){
 const p=pt(x,z,-.058)
 for(let j=0;j<15;j++){
 const q=p.clone().add(V((dice()-.5)*r,r*(.27+dice()*.76),(dice()-.5)*r))
 stem(p,q,.038,.009);bunches.push([q,.485+r*.228])}}
}

 for(let i=0;i<200;i++){
 const x=170+rand()*19,z=sand(x)-1.34+rand()*2.85,p=pt(x,z)
 if(p.y>-.36)stone(x,z,p.y-.004,(.021+rand()**3*.094)*(.42+.58*T.MathUtils.smoothstep(Math.abs(z-120.13-.3625*(x-173.16)),.25,1.43)))}
 for(let j=0;j<224;j++)rand()
 const rockShape=new T.OctahedronGeometry(1,1)
 const posRock51=rockShape.attributes.position
 for(let j=0;j<posRock51.count;j++){
 const x=posRock51.getX(j),y=posRock51.getY(j),z=posRock51.getZ(j)
 const m=1+.168*Math.sin(5.6*x+2.3*y+3.1*z)*Math.cos(2.3*y-1.6*z)
 posRock51.setXYZ(j,x*m,Math.min(.78,y*m+.09*x-.11*z),z*m)}
 rockShape.computeVertexNormals()
 const wetStone68=new T.MeshStandardMaterial({map:library.grey_plaster[0],roughness:.71})
 wetStone68.onBeforeCompile=s=>{
 s.uniforms.snow68=U.snow;s.uniforms.wet68=U.wet
 s.vertexShader='varying float level68;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n level68=(instanceMatrix*vec4(transformed,1.)).y;')
 s.fragmentShader='varying float level68;uniform float snow68,wet68;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n float dry68=smoothstep(.04,.31,level68);diffuseColor.rgb=mix(diffuseColor.rgb*(1.-wet68*.25),vec3(.77,.85,.91),snow68*.91*dry68);')}
 const rocks=new T.InstancedMesh(rockShape,wetStone68,stones.length)
 for(const [i,[p,r]] of stones.entries()){
 instance(rocks,i,p.x,p.y,p.z,r*1.19,r*.87,r,rand()*6.28,rand()*.55)
 rocks.setColorAt(i,C([0x897368,0x928978,0x736a5c,0x9b8a7a,0x65594f][i%5]).multiplyScalar((.65+rand()*.81)*(p.y<.24?.84:1.78)))}
 rocks.castShadow=rocks.receiveShadow=true;area.add(rocks)
 const A=pt(166.77,116.98);for(const [x,z,r] of [[165.38,116.59,1.17],[165.09,117.86,1.63],[165.79,118.76,2.1],[167.04,119.27,1.9],[167.6,120.4,2.37],[165.35,121.55,2.38],[171.94,122.48,1.35],[169.32,121.19,1.42],[169.77,123.51,2.1],[168.71,124.47,2.45],[158.81,119.11,1.43],[158.63,120.45,1.86],[158.16,121.93,2.13],[158.78,122.58,1.38],[158.46,125.82,.91],[161.22,141.95,2.45]]){
 const p=pt(x,z,-.07)
 for(let j=0;j<13;j++){
 const q=p.clone().add(V((rand()-.5)*r,r*(.27+rand()*.84),(rand()-.5)*r))
 stem(p,q,.055,.012);bunches.push([q,.49+r*.17])}}
 const wood=new T.Mesh(join37(branches),new T.MeshStandardMaterial({vertexColors:true,map:library.bark_brown_01[0],roughness:.94}))
 wood.material.color.multiplyScalar(2.61);wood.castShadow=wood.receiveShadow=true;area.add(wood)
 const avoid40=quay12(171,121);const thicket=new T.InstancedMesh(blade,spray.clone(),bunches.length*27)
 thicket.material.alphaTest=.39;thicket.material.color.setHex(0x82a34b)
 let l=0
 for(const [p,r] of bunches)for(let k=0;k<27;k++){
 if(Math.hypot(p.x-avoid40.x,p.z-avoid40.z)<1.17)continue;instance(thicket,l,p.x+(rand()-.5)*r,p.y+(rand()-.5)*r,p.z+(rand()-.5)*r,.63*r,.66*r,1,rand()*6.283,rand()*2.75)
 thicket.setColorAt(l++,C(0xcee79a).multiplyScalar(.32+rand()*.83))}
 {
 // Use crown bounds to shorten the chase camera before it meets foreground leaves.
 const origin=quay12(165,125,2),guard=new T.Object3D(),q=V(0,0,0)
 const spheres=bunches.filter(([p])=>p.distanceToSquared(origin)<11*11||p.distanceToSquared(quay12(157,129,2))<13*13).map(([p,r])=>new T.Sphere(p,.81*r))
 for(const [x,z,r] of [[155.51,128.8,.34],[156.34,120.8,.224],[154.56,133.62,.24],[166.2,130.97,.28],[167.78,127.04,.34],[166.74,136.42,.34],[169.36,132.22,.31]])
 for(let h=1.6;h<4.2;h+=.36)spheres.push(new T.Sphere(quay12(x,z,h),r))
 spheres.push(new T.Sphere(quay12(158.57,119.57,2.56),1.31))
 guard.raycast=(caster,hits)=>{
 const ray=caster.ray
 if(ray.origin.distanceToSquared(origin)>18*18)return
 let best=caster.far+.001
 for(const s of spheres){
 if(!ray.intersectSphere(s,q))continue
 const d=q.distanceTo(ray.origin)
 if(d>=caster.near&&d<best)best=d}
 if(best<=caster.far)hits.push({distance:best,point:ray.at(best,V(0,0,0)),object:guard})}
 southObstacles.push(guard)
 }
 thicket.count=l;thicket.castShadow=thicket.receiveShadow=true;area.add(thicket)
// Parking edge, small coping blocks and angular shore protection. Quay coordinates.
const lotEdge53=z=>Math.min(151.1-.334*(z-111),146.25-.103*(z-125),137.53+(z-104.81)*1.32)
{
 const curb=[],moss=[],stems=[]
 let state=218
 const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 function tint(g,c,out){
 const rgb=[],k=C(c).multiplyScalar(.82+.26*random())
 for(let i=0;i<g.attributes.position.count;i++)rgb.push(k.r,k.g,k.b)
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));out.push(g)}
 const soften70=(x,z)=>T.MathUtils.smoothstep(x,132.7,136.8)*(1-T.MathUtils.smoothstep(z,118.2,121.21))
 const edge53=z=>{const x=lotEdge53(z),v=soften70(x,z)
 return pt(x+.099+.056*v*(1-T.MathUtils.smoothstep(z,111.4,112.5)),z,-.022-.014*v)}
 for(let j=0;j<49;j++){
 const z=104.9+j*.812,p=edge53(z),q=edge53(z+.799),d=q.clone().sub(p),mid=p.clone().lerp(q,.5)
 const g=new T.BoxGeometry(d.length(),.119,.21).rotateZ(Math.asin(d.y/d.length())).rotateY(Math.atan2(-d.z,d.x)).translate(...mid.toArray())
 tint(g,[0x948f84,0x928678,0x938e82,0x9a8f82][j%4],curb)}
 const spine=[]
 for(let i=0;i<flow20.length/7;i++){
 const [a,b,y,r]=station20(i),[x,z]=local12({x:a,z:b})
 if(x>151&&z>109.5&&z<162)spine.push([T.MathUtils.lerp(x-r,edge67(z),T.MathUtils.smoothstep(z,107.81,109.48)*(1-T.MathUtils.smoothstep(z,137.74,141.62))),z,y])}
 for(let i=1;i<spine.length;i++){
 const [x,z,h]=spine[i]
 const water=z<117?0:h
 for(let j=0;j<(z<118?4:2);j++){
 const u=x+.19-.31*j+(random()-.5)*.24,v=z+.42*random()
 const p=pt(u,v)
 p.y=Math.max(water-.098,p.y-.123+.103*random())
 const r=.159+random()*.29
 const g=new T.DodecahedronGeometry(r,z>109.5&&z<138?1:0).scale(.98,.66,1.3).rotateX(.3*random()).rotateY(random()*2).translate(...p.toArray())
 if(z>109.5&&z<138){
 const a=g.attributes.position
 for(let k=0;k<a.count;k++){
 const X=a.getX(k),Y=a.getY(k),Z=a.getZ(k)
 const factor=1+.14*Math.sin(X*11+Z*8.15)*Math.cos(Y*21.18-Z*4.52)
 a.setXYZ(k,p.x+(X-p.x)*factor,p.y+(Y-p.y)*factor,p.z+(Z-p.z)*factor)}
 g.computeVertexNormals()}
 tint(g,p.y<.24?0x645d4c:[0x937e68,0x95836f,0x756d61][i%3],moss)}
 if(z>116&&random()<.7){
 const p=pt(x-(z>116.5&&z<138.4?.49:1.42)-.9*random(),z)
 for(let k=0;k<15;k++){
 const angle=random()*6.28,dx=Math.cos(angle),dz=Math.sin(angle)
 const root=p.clone().add(V(dx*.12,-.086,dz*.12))
 const g=new T.ConeGeometry(.019+random()*.024,.21+random()*.49,3).translate(0,.176,0).rotateZ(.23+.62*random()).rotateY(-angle+Math.PI).translate(...root.toArray())
 tint(g,k%3?0x657939:0x96a246,stems)}}}
 for(const [a,roughness] of [[curb,.82],[moss,.83],[stems,.91]]){
 if(!a.length)continue
 const m=new T.MeshStandardMaterial({roughness,vertexColors:true});if(a===curb){m.map=library.grey_plaster[0];m.color.multiplyScalar(1.86)}if(a===moss){m.map=library.grey_plaster[0];m.color.multiplyScalar(2.07)}
 m.onBeforeCompile=s=>{s.uniforms.wet53=U.wet;s.uniforms.snow53=U.snow
 s.fragmentShader='uniform float wet53,snow53;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb*(1.-wet53*.31),vec3(.77,.85,.91),.91*snow53);')}
 const o=new T.Mesh(join37(a),m);o.castShadow=o.receiveShadow=true;area.add(o)}
}
// Restore the grass margin previously covered by the parking footprint.
// Blend the step of the older path mesh into the parking exit.
{
 const smooth=T.MathUtils.smoothstep
 for(let mode=0;mode<2;mode++){
 const p=[],uv=[],ix=[],fades=[],N=mode?55:33,M=mode?34:160
 for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
 const z=mode?141.2+j*.25:104.32+j*.25
 const x=mode?135+i*.25:lotEdge53(z)+.1+i*.313
 const v=pt(x,z),k=p.length/3
 const fade=mode?(1-smooth(x,lotEdge53(z)-.23,lotEdge53(z)+.18))*smooth(z,141.2,142.8)*(1-smooth(z,147.2,149.5)):Math.max(.94*smooth(j,2,7)*(1-smooth(i,1,6)),smooth(j,32,51)*(1-smooth(i,13,N)))*(1-smooth(j,M-24,M))*(1-smooth(x,152.9,155.24))
 fades.push(fade)
 p.push(...v.toArray());uv.push(x/4,z/4)
 if(i&&j)ix.push(k-N-2,k-1,k,k-N-2,k,k-N-1)}
 const original=p.slice()
 if(mode)for(let pass=0;pass<2;pass++)for(let a=0;a<p.length/3;a++){
 const k=pass?p.length/3-a-1:a,d=pass?1:-1
 if((pass?k%56<55:k%56>0))p[3*k+1]=Math.max(p[3*k+1],p[3*(k+d)+1]-.027)
 if(k+d*56>=0&&k+d*56<p.length/3)p[3*k+1]=Math.max(p[3*k+1],p[3*(k+d*56)+1]-.027)}
 for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
 const k=3*(i+j*(N+1))+1
 const a=smooth(j,0,mode?7:4)*(1-smooth(j,M-7,M))*(1-smooth(i,N-6,N))*(mode?smooth(i,0,7):T.MathUtils.lerp(.47*(1-smooth(i,2,5)),1,smooth(j,32,45)))
 p[k]=T.MathUtils.lerp(original[k]-.012,p[k]+(mode?.032:.026),a)}
 const g=new T.BufferGeometry();g.setAttribute('edge53',new T.Float32BufferAttribute(fades,1))
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(ix);g.computeVertexNormals();g.boundsTree=new MeshBVH(g)
 const [map,normalMap,roughnessMap]=mode?library.asphalt_02:library.grass_ground
 const m=new T.MeshStandardMaterial({transparent:true,depthWrite:false,map,normalMap,roughnessMap,side:T.DoubleSide,color:mode?0xbebebb:0xc9dba3,roughness:.95})
 if(!mode)m.color.setHex(0xe9ffdc).multiplyScalar(1.56)
 m.onBeforeCompile=s=>{s.uniforms.wet53=U.wet;s.uniforms.snow53=U.snow
 s.vertexShader='varying float q53;attribute float edge53;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nq53=edge53;')
 s.fragmentShader='varying float q53;uniform float wet53,snow53;\n'+s.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a*=q53;\n#include <opaque_fragment>').replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb*(1.-wet53*.39),vec3(.85,.89,.92),.94*snow53);')}
 const o=new T.Mesh(g,m);o.receiveShadow=true;area.add(o)
 o.name=mode?'Hamnplan53':'parkstig53';o.updateMatrixWorld(true);floors.push(o)}
}

// The shore parking patch follows the ground. Its eastern boundary follows the air photo.
{
 const uv=[],idx=[],points=[],N=65,M=94
 for(let i=0;i<=M;i++){
 const z=104.81+i*.425
 const left=T.MathUtils.lerp(115.73+.08*(z-104.81),109.72,T.MathUtils.smoothstep(z,109.96,112.29)),right=lotEdge53(z)
 for(let j=0;j<=N;j++){
 const x=left+(right-left)*j/N
 const joint70=T.MathUtils.smoothstep(x,132.7,136.8)*(1-T.MathUtils.smoothstep(z,118.2,121.21))*(1-T.MathUtils.smoothstep(Math.min(z-104.81,right-x),0,1.52))
 const p=pt(x,z,.021-.016*T.MathUtils.smoothstep(z,143.56,144.76)*(1-T.MathUtils.smoothstep(x,112.3,115.76))-.017*joint70-.016*(1-T.MathUtils.smoothstep(x-left,0,1.35))*T.MathUtils.smoothstep(z,110.41,112.1)),a=points.length/3
 points.push(...p.toArray());uv.push(x/4,z/4)
 if(i&&j)idx.push(a-N-2,a-N-1,a,a-N-2,a,a-1)
 }}
 // Ease in the 43 mm overlap with Hamnplan48_road before the third row.
 for(let i=64;i>=56;i--)for(let j=0;j<=N;j++){
 const k=i*(N+1)+j, x=uv[k*2]*4
 if(x>110&&x<137){
 const mix=T.MathUtils.smoothstep(x,110,113)*(1-T.MathUtils.smoothstep(x,134,137))
 points[3*k+1]+=mix*Math.max(0,points[3*(k+N+1)+1]-.017-points[3*k+1])
 }}
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals()
 const [map,normalMap,roughnessMap]=library.asphalt_02
 const lot=new T.MeshStandardMaterial({map,normalMap,roughnessMap,side:T.DoubleSide,roughness:.92,color:0xbebebb})
 lot.onBeforeCompile=s=>{
 s.uniforms.moist40=U.wet;s.uniforms.frost40=U.snow
 s.fragmentShader=`float bay71(vec2 xy,vec2 origin,float dx,float depth,float slope){
 vec2 p=xy-origin;
 float u=p.x-p.y*slope;
 float across=abs(fract(u/dx+.5)-.5)*dx*inversesqrt(1.+slope*slope);
 float ends=min(abs(p.y),abs(depth-p.y));
 float paint=1.-smoothstep(.028,.057,min(across,ends));
 return paint*step(-.046,p.y)*step(p.y,depth+.046)*step(-.048,u)*step(u,6.*dx+.048);
 }\n`+s.fragmentShader
 s.fragmentShader='uniform float moist40,frost40;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec2 t40=vMapUv*4.;
 float line40=1.-smoothstep(.028,.052,abs(fract((t40.x-120.99)/2.816+.5)-.5)*2.816);
 line40*=step(120.85,t40.x)*step(t40.x,138.)*step(105.41,t40.y)*step(t40.y,110.51);
 float ed53=min(151.1-.334*(t40.y-111.),146.25-.103*(t40.y-125.));
 float delta53=ed53-t40.x;
 float u53=t40.y-(delta53-2.69)*mix(.334,.103,smoothstep(121.,128.,t40.y));
 float cross40=1.-smoothstep(.028,.052,abs(fract((u53-114.49)/2.82+.5)-.5)*2.82);
 cross40*=step(114.34,u53)*step(u53,142.79)*step(.18,delta53)*step(delta53,5.17);
 float wear40=texture2D(map,vMapUv*3.2).g;
 if(t40.x<136.&&t40.y>116.6){
 float first71=bay71(t40,vec2(117.04,116.8),2.966,5.4,-.675);
 float second71=bay71(t40,vec2(113.395,122.2),2.966,5.5,.585);
 float third71=bay71(t40,vec2(116.33,132.98),3.148,5.50,-.76);
 if(t40.y>138.44&&t40.y<144.13&&t40.x>111.55&&t40.x<116.){
 float v72=t40.y-138.48;
 float left72=t40.x-112.15+.094*v72;
 float h72=abs(fract((t40.x-.76*v72)/1.12+.43)-.5);
 float bar72=1.-smoothstep(.032,.077,min(abs(left72),h72));
 line40=max(line40,bar72*step(-.032,left72)*step(t40.x,115.9-.76*v72)*.79);}
 float fourth71=bay71(t40,vec2(115.9,138.48),3.148,5.64,-.76);
 line40=max(line40,max(max(first71,second71),max(third71,fourth71))*(.81+.16*smoothstep(.03,.24,wear40)));
 }
 float corner70=smoothstep(133.1,138.,t40.x)*(1.-smoothstep(115.5,118.7,t40.y));
 float lip70=min(delta53,(137.53+(t40.y-104.81)*1.32-t40.x)*.604);
 float seal70=1.-smoothstep(.007,.021,abs(lip70-.064-.004*sin(t40.y*8.15)));
 float dust70=1.-smoothstep(.04,.44+wear40,lip70);
 float track70=abs(length((t40-vec2(138.24,116.8))*vec2(.92,1.)) - 4.5);
 float tire70=1.-smoothstep(.06,.27,abs(track70-.783));
 diffuseColor.rgb*=1.-corner70*(.099*tire70+.38*seal70);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.183,.153,.127),corner70*dust70*(.06+.34*wear40));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.64,.62,.54),max(line40,cross40)*(.14+min(.42,wear40)));
 diffuseColor.rgb=mix(diffuseColor.rgb*(1.-moist40*.43),vec3(.88,.9,.91),frost40*.82);`)}
 const obj=new T.Mesh(g,lot);obj.name='Hamnplan · parkering';obj.userData.walk69='stone';obj.receiveShadow=true;area.add(obj);g.boundsTree=new MeshBVH(g);obj.updateMatrixWorld(true);floors.push(obj)
}

 // Trace of OSM way 171538056 where it leaves the parking apron.
for(const north55 of [false,true]){
 const S=T.MathUtils.smoothstep,L=T.MathUtils.lerp
 const verts=[],uv=[],mask=[],ix=[],N=55,M=58
 for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
 const x=(north55?104.6:136)+i*.2,z=(north55?198:142.8)+j*.2
 const p=pt(x,z),k=verts.length/3
 const dx=x-(144.25+.0515*(z-147.57))
 const side=north55?(z-206.49+.627*(x-107.5))*.852:L((x-141.45-.821*(z-144.16))*.773,dx,S(z,146.83,148.14))
 const a=(north55?S(x,106.24,107.81)*(1-S(x,113.1,115.13)):S(z,143.68,145.72)*(1-S(z,151.8,154.12)))*(1-S(Math.abs(side),.87,2.52))
 verts.push(...p.toArray());mask.push(side,a,north55?x+36:z);uv.push(x*.41,z*.41)
 if(i&&j)ix.push(k-N-2,k-1,k,k-N-2,k,k-N-1)}
 const original=verts.slice()
 for(let pass=0;pass<2;pass++)for(let j=0;j<verts.length/3;j++){
 const i=pass?verts.length/3-j-1:j,d=pass?1:-1,k=i*3+1
 if(pass?i%(N+1)<N:i%(N+1)>0)verts[k]=Math.max(verts[k],verts[k+3*d]-.021)
 if(i+d*(N+1)>=0&&i+d*(N+1)<verts.length/3)verts[k]=Math.max(verts[k],verts[k+3*d*(N+1)]-.021)}
 for(let i=0;i<verts.length;i+=3)verts[i+1]=L(original[i+1]-.017,verts[i+1]+.019,S(mask[i+1],0,.47))
 const g=new T.BufferGeometry()
 for(const [key,arr,m]of [['position',verts,3],['uv',uv,2],['track55',mask,3]])g.setAttribute(key,new T.Float32BufferAttribute(arr,m))
 g.setIndex(ix);g.computeVertexNormals();g.boundsTree=new MeshBVH(g)
 const [map,normalMap]=library.asphalt_02
 const m=new T.MeshStandardMaterial({map,normalMap,transparent:true,side:T.DoubleSide,depthWrite:false,roughness:.945,normalScale:new T.Vector2(.31,.31)})
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{grass55:{value:library.grass_ground[0]},soil55:{value:library.coast_sand_03[0]},rain55:U.wet,frost55:U.snow})
 s.vertexShader='attribute vec3 track55;varying vec3 lane55;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlane55=track55;')
 s.fragmentShader='varying vec3 lane55;uniform sampler2D grass55,soil55;uniform float rain55,frost55;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 float grain=texture2D(map,vMapUv*1.29).r;
 float grit=texture2D(soil55,vMapUv*.48).r;
 float d=abs(lane55.x)+.055*sin(lane55.z*3.)+.18*(grit-.31)+.17*(grain-.2);
 vec3 gravel=vec3(.385,.31,.234)*(.53+grain*1.94+grit*.73);
 vec3 grass=texture2D(grass55,vMapUv*.67).rgb*vec3(1.02,1.25,1.03)+vec3(.033,.039,.018);
 vec3 surface=mix(gravel,grass,smoothstep(.686,1.07,d));
 float t=smoothstep(145.3,148.4,lane55.z+grit*.52-d*.25);
 diffuseColor.rgb=mix(vec3(grain*.68),surface,t)*(1.-rain55*.43);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.884,.92,.962),frost55*.82);
 diffuseColor.a*=lane55.y;`)}
 const o=new T.Mesh(g,m);o.renderOrder=3;o.name='parkstig55';o.receiveShadow=true;area.add(o);o.updateMatrixWorld(true);floors.push(o)
}
// Scattered pea gravel and curled leaves at the path margins. Two triangles per leaf.
{
 let seq=58
 const rnd55=()=>((seq=Math.imul(seq,1664525)+1013904223>>>0)/4294967296)
 const pos=[],rgb=[]
 for(let i=0;i<620;i++){
 const u=.018+.96*rnd55(),off=(i%2?1:-1)*(.18+.806*Math.pow(rnd55(),.47))
 const p=lane50(u,off);p.y=floor(p.x,p.z)+.004
 const a=rnd55()*6.283,b=.012+rnd55()*.035
 const color=C([0xada58a,0x898273,0xb9ac99,0x89826a,0x807944,0x846741,0x786138,0x996c39][Math.floor(rnd55()*(Math.abs(off)<.52?4:8))])
 for(let [x,z,y,k] of [[-1,0,0,.78],[.12,.51,.15,1],[1,0,.13,.86],[-1,0,0,.78],[1,0,.13,.86],[-.17,-.37,.19,.61]]){
 pos.push(p.x+b*(x*Math.cos(a)-z*Math.sin(a)),p.y+y*b,p.z+b*(x*Math.sin(a)+z*Math.cos(a)))
 rgb.push(color.r*k,color.g*k,color.b*k)}}
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals()
 const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=s=>{s.uniforms.snow55=U.snow
 s.fragmentShader='uniform float snow55;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(snow55>.3)discard;')}
 const o=new T.Mesh(g,m);o.receiveShadow=true;area.add(o)
}

 // Blend verge into pavement, following the height of the existing walkway.
{
 const S=T.MathUtils.smoothstep,L=T.MathUtils.lerp
 const verts=[],uv=[],mask=[],ix=[],N=80,M=84
 for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
 const x=128.48+i*.25,z=219.61+j*.25
 const p=pt(x,z),k=verts.length/3,h=p.y
 const e=220.21-.012*(x-129),width=z-e
 const d=grove57.reduce((m,[u,v])=>Math.min(m,Math.hypot(u-x,v-z)),17)
 const shade=(1-S(d,.14,1.31))*(1-S(width,16,19))
 const blend=S(i,0,6)*(1-S(i,N-13,N))*S(j,0,3)*(1-S(j,M-13,M))
 const curb=width<4?pt(x,e-.42).y:h
 p.y=L(h-.018,Math.max(h+.022,curb+.005-.094*Math.max(0,width)),blend)
 if(width>1.21)p.y=L(p.y,h+blend*.04-.018,S(width,1.21,3.8))
 verts.push(...p.toArray());mask.push(width,blend,shade);uv.push(x*.4,z*.4)
 if(i&&j)ix.push(k-N-2,k-1,k,k-N-2,k,k-N-1)}
 const g=new T.BufferGeometry()
 for(const [key,arr,m]of [['position',verts,3],['uv',uv,2],['soil57',mask,3]])g.setAttribute(key,new T.Float32BufferAttribute(arr,m))
 g.setIndex(ix);g.computeVertexNormals();g.boundsTree=new MeshBVH(g)
 const [map,normalMap]=library.grass_ground
 const m=new T.MeshStandardMaterial({map,normalMap,transparent:true,side:T.DoubleSide,depthWrite:false,roughness:.962,normalScale:new T.Vector2(.29,.29)})
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{dirt57:{value:library.coast_sand_03[0]},rain57:U.wet,frost57:U.snow})
 s.vertexShader='attribute vec3 soil57;varying vec3 mask57;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmask57=soil57;')
 s.fragmentShader='varying vec3 mask57;uniform sampler2D dirt57;uniform float rain57,frost57;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 float w=mask57.x,shade=mask57.z;
 float noise57=texture2D(map,vMapUv*.41).r;
 vec3 earth=texture2D(dirt57,vMapUv*1.72).rgb*vec3(.62,.49,.356);
 vec3 green57=texture2D(map,vMapUv).rgb*vec3(1.22,1.31,.84)*(1.02+.46*noise57);
 vec3 col57=mix(green57,earth,smoothstep(.22,.91,shade+.38*noise57+.38*(1.-smoothstep(.0,.32,w))));
 diffuseColor.rgb=mix(col57*(1.-.49*shade)*(1.-rain57*.41),vec3(.81,.87,.94),frost57*.93);
 diffuseColor.a*=mask57.y*smoothstep(-.009,.187,w)*smoothstep(.01,.44,noise57+.276);`)}
 const o=new T.Mesh(g,m);o.renderOrder=2;o.name='parkstig57';o.receiveShadow=true;area.add(o);o.updateMatrixWorld(true);floors.push(o)
}

// Deciduous litter, ground cover and uneven root shade only behind the footway.
{
 let seq=1757
 const rnd57=()=>((seq=Math.imul(seq,1664525)+1013904223>>>0)/4294967296)
 const pos=[],rgb=[]
 for(let i=0;i<1700;i++){
 const [x,z]=grove57[i%10],theta=rnd57()*6.283,r=.48+3.46*rnd57()**1.56
 const X=x+r*Math.cos(theta),Z=z+r*Math.sin(theta)
 if(Z<220.51||X<122||X<128.64&&Z<231.63||X>147.5)continue
 const p=pt(X,Z,.007)
 if(p.y<.39)continue
 const a=rnd57()*6.283,b=.024+rnd57()*.047
 const c=C([0x93744b,0x96693d,0x79733b,0x5c5d2f,0x777337,0x9c774b][i%6])
 for(const [u,v,h,k] of [[-1,0,0,.79],[-.18,.49,.11,1],[1,0,.22,.85],[-1,0,0,.79],[1,0,.22,.85],[.01,-.4,.15,.68]]){
 pos.push(p.x+b*(u*Math.cos(a)-v*Math.sin(a)),p.y+b*h,p.z+b*(u*Math.sin(a)+v*Math.cos(a)))
 rgb.push(c.r*k,c.g*k,c.b*k)}}
 const g=new T.BufferGeometry()
 for(const [k,a] of [['position',pos],['color',rgb]])g.setAttribute(k,new T.Float32BufferAttribute(a,3))
 g.computeVertexNormals()
 const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=s=>{s.uniforms.snow57=U.snow
 s.fragmentShader='uniform float snow57;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(snow57>.27)discard;')}
 const o=new T.Mesh(g,m);o.receiveShadow=true;area.add(o)
}


 {
 const g=new T.BufferGeometry(),pts=[],uv=[],ix=[],colors=[],N=51
 for(let i=0;i<=150;i++){
 const z=180.3+i*.2,[l,r,h]=edge58(Math.max(181,Math.min(209.6,z)))
 for(let j=0;j<=N;j++){
 const t=(j-1)/(N-2),x=j===0?l-.66:j===N?r+.66:l+(r-l)*t
 const p=quay12(x,z),old=floor(p.x,p.z),fade=T.MathUtils.smoothstep(z,180.3,181.1)*(1-T.MathUtils.smoothstep(z,209.6,210.3))
 const y=j===0||j===N?old-.018:T.MathUtils.lerp(old-.018,Math.max(old+.017,grade58(x,z,h)+.17*T.MathUtils.smoothstep(x,158.7,162.2)*(1-T.MathUtils.smoothstep(Math.abs(z-188.6),1.85,5.6))),fade)
 const k=pts.length/3,shade=.76+.213*T.MathUtils.smoothstep(Math.min(x-l,r-x),0,1.3)+.025*Math.cos(x*7+z*2)-.14*Math.exp(-((Math.abs(x-(159.75-(z-190)*.381))-.76)**2/.19))
 pts.push(p.x,y,p.z);colors.push(shade,shade,shade);uv.push(x/5.38,z/5.38)
 if(i&&j)ix.push(k-N-2,k-1,k,k-N-2,k,k-N-1)
 }}
 for(const [n,b,a] of [['position',pts,3],['uv',uv,2],['color',colors,3]])g.setAttribute(n,new T.Float32BufferAttribute(b,a))
 g.setIndex(ix);g.computeVertexNormals();g.boundsTree=new MeshBVH(g)
 const [map,normalMap,roughnessMap]=library.asphalt_02
 const m=new T.MeshStandardMaterial({map,normalMap,roughnessMap,vertexColors:true,roughness:.92,color:0xfff7e9,side:T.DoubleSide})
 m.onBeforeCompile=s=>{
 s.uniforms.moist58=U.wet;s.uniforms.frost58=U.snow
 s.fragmentShader='uniform float moist58,frost58;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 grit58=texture2D(map,vMapUv*2.7).rgb;
 vec3 aggregate58=texture2D(map,mat2(.537,.843,-.843,.537)*vMapUv*.874).rgb;
 diffuseColor.rgb=mix((.42*diffuseColor.rgb+.58*aggregate58*vec3(1.,.932,.81))*(1.12+.92*grit58)*(1.-moist58*.43),vec3(.88,.9,.91),frost58*.82);`)}
 const apron=new T.Mesh(g,m);apron.name='Åkanten vid Hamngatan';apron.receiveShadow=true;area.add(apron);apron.updateMatrixWorld(true);floors.push(apron)
 for(const [x,z,id,color,sign] of [[154.2,188.36,1,0xc0c6ce,1],[153.15,190.94,0,0xedece4,-1],[150.9,195.8,2,0x69232a,-1],[148.62,203.5,0,0x9ca6af,1],[163.7,188.6,1,0x444c4c,-1],[161.8,195.6,0,0x852827,1],[160.35,200.3,2,0x909a9f,1],[159.38,203.28,1,0xe3e4de,-1]]){
 const car=wagon(color,false,id),model=car.children[0],wheels=[]
 let p=quay12(x,z);const d=quay12(x+sign,z+.414*sign).sub(p).normalize(),side=V(d.z,0,-d.x)
 model.updateMatrixWorld(true)
 const body=new T.Box3().setFromObject(model,true)
 model.traverse(o=>{if(/^wheel_[FR][LR]$/i.test(o.name)){
 const b=new T.Box3().setFromObject(o,true),c=b.getCenter(V());c.y=b.min.y;wheels.push(c)}})
 if(wheels.length!==4)throw Error('wheel count '+wheels.length)
 let best=Infinity,chosen
 for(const offset of [0,-.09,.09,-.18,.18,-.27,.27,-.36,.36,-.45,.45]){
 p=quay12(x+offset,z+.414*offset)
 const data=wheels.map(c=>{
 const q=p.clone().addScaledVector(side,c.x).addScaledVector(d,c.z)
 return V(c.x,floor(q.x,q.z)-c.y,c.z)})
 const mean=data.reduce((a,b)=>a.add(b),V()).multiplyScalar(.25)
 const slope=k=>data.reduce((s,v)=>s+(v[k]-mean[k])*(v.y-mean.y),0)/data.reduce((s,v)=>s+(v[k]-mean[k])**2,0)
 const sx=slope('x'),sz=slope('z')
 const penalty=Math.max(...data.map(v=>Math.abs(v.y-mean.y-sx*(v.x-mean.x)-sz*(v.z-mean.z))))+Math.abs(offset)*.014
 if(penalty<best){best=penalty;chosen=[p,sx,sz,mean]}
 if(best<.005)break
 }
 const [base,sx,sz,mean]=chosen
 car.rotation.set(-Math.atan(sz),Math.atan2(d.x,d.z),Math.atan(sx),'YXZ')
 car.position.copy(base).setY(mean.y-sx*mean.x-sz*mean.z-.002)
 const lod=car.setDistance;car.setDistance=d=>lod(d*(29/18)**2)
 scene.add(car);parked.push(car)
 const center=car.localToWorld(body.getCenter(V())),half=body.getSize(V()).multiplyScalar(.5)
 physics.createCollider(RAPIER.ColliderDesc.cuboid(half.x-.083,half.y,half.z-.084).setTranslation(...center.toArray()).setRotation(car.quaternion))
 parked58.push([...local12(car.position),half.x,half.y,half.z,...wheels.map(c=>{const q=car.localToWorld(c.clone());return q.y-floor(q.x,q.z)})])
 }
}



 {
 // The two sides of the elbow lead to the stone thresholds on Hamngatan.
 const cross=[[161.19,183.65,164.85,186.33],[162.09,182.18,166.67,185.25],[164.9,179.6,168.65,183.17],[168.73,177.15,171.1,181.87],[173.3,176.1,174.59,181.07],[178,175.82,177.64,180.49],[181.55,175.82,178.79,180.81],[183.42,176.01,179.14,181.53],[184.52,177.15,179.24,182.76],[184.58,181,179.26,184.79],[184.4,186,179.2,187.39],[184.22,189.14,179.18,189.2],[183.97,196.78,179.16,196.78],[183.84,202.96,179.12,202.96],[183.63,208.83,179.1,208.83],[183.64,210.11,179.11,210.11],[183.81,211.35,178.95,211.35],[183.87,211.81,178.84,211.81]]
 const g=new T.BufferGeometry(),pts=[],uv=[],ix=[],colors=[],N=22
 let row=0
 for(let k=1;k<cross.length;k++){
 const a=cross[k-1],b=cross[k],count=Math.ceil(Math.max(Math.hypot(a[0]-b[0],a[1]-b[1]),Math.hypot(a[2]-b[2],a[3]-b[3]))/.196)
 for(let i=k===1?0:1;i<=count;i++,row++){
 const [X,Z,B,D]=a.map((v,j)=>T.MathUtils.lerp(v,b[j],i/count))
 for(let j=0;j<=N;j++){
 const t=(j-1)/(N-2),x=T.MathUtils.lerp(X,B,t),z=T.MathUtils.lerp(Z,D,t)
 const p=quay12(x,z),old=floor(p.x,p.z)
 const fade=T.MathUtils.smoothstep(row,0,9)*(1-T.MathUtils.smoothstep(z,211.26,211.81))
 const y=j===0||j===N?old-.018:T.MathUtils.lerp(old-.018,Math.max(old+.014,yardHeight59(x,z)+.065*T.MathUtils.smoothstep(x,163,165)*(1-T.MathUtils.smoothstep(x,169,172))*T.MathUtils.smoothstep(z,179,182)),fade)
 const n=pts.length/3,shade=.65+.35*T.MathUtils.smoothstep(Math.min(j,N-j),1,4)+.036*Math.cos(x*7+z*2)
 pts.push(p.x,y,p.z);colors.push(shade,shade,shade);uv.push(x/4,z/4)
 if(row&&j)ix.push(n-N-2,n,n-1,n-N-2,n-N-1,n)
 }}}
 for(const [n,b,a] of [['position',pts,3],['uv',uv,2],['color',colors,3]])g.setAttribute(n,new T.Float32BufferAttribute(b,a))
 g.setIndex(ix);g.computeVertexNormals();g.boundsTree=new MeshBVH(g)
 const [map,normalMap,roughnessMap]=library.asphalt_02
 const m=new T.MeshStandardMaterial({map,normalMap,roughnessMap,vertexColors:true,roughness:.93,color:0xfff8ea,side:T.DoubleSide})
 m.onBeforeCompile=s=>{
 s.uniforms.moist59=U.wet;s.uniforms.frost59=U.snow
 s.fragmentShader='uniform float moist59,frost59;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 grit59=texture2D(map,vMapUv*3.1).rgb;
 vec3 aggregate59=texture2D(map,mat2(.537,.843,-.843,.537)*vMapUv*.874).rgb;
 diffuseColor.rgb=mix((.33*diffuseColor.rgb+.39*aggregate59*vec3(1.,.945,.84)+.28*grit59)*(1.36+.99*grit59)*(1.-moist59*.43),vec3(.88,.9,.91),frost59*.82);`)}
 const apron=new T.Mesh(g,m);apron.name='Gårdsgången vid Hjoån';apron.receiveShadow=true;area.add(apron);apron.updateMatrixWorld(true);floors.push(apron)
 const pieces=[],p0=quay12(0,0),e=quay12(1,0).sub(p0),angle=Math.atan2(-e.z,e.x)
 function block(x,z,y,w,d,h,col,pitch=0,bearing=angle){
 const geo=new T.BoxGeometry(w,h,d).rotateZ(pitch).rotateY(bearing).translate(...quay12(x,z,y).toArray())
 const rgb=[],c=C(col)
 for(let j=0;j<24;j++)rgb.push(c.r,c.g,c.b)
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));pieces.push(geo)}
 const bx=170.74,bz=185.1
 block(bx,bz,2.12,3.98,4.14,.91,0x6a6860)
 block(bx,bz,3.52,3.98,4.14,2.09,0x8e4633)
 for(let s of [-1,1]){
 for(let j=-15;j<=15;j++){
 block(bx+j*.127,bz+s*2.081,3.55,.105,.032,2.11,0x9a4935)
 block(bx+s*2.004,bz+j*.134,3.55,.044,.116,2.11,0x914932)}
 block(bx+s*1.065,bz,4.739,2.17,4.56,.102,0x9e4935,-s*.162)
 for(let j=-11;j<=11;j++)block(bx+s*1.066,bz+j*.201,4.8,2.17,.036,.038,0xbf7050,-s*.162)
 block(bx+s*2.126,bz,4.548,.067,4.59,.188,0xe2dbbf)
 block(bx,bz+s*2.11,4.627,3.98,.094,.218,0x804330)
 block(bx+s*1.063,bz-2.27,4.74,2.16,.065,.162,0xe5ddbe,-s*.162)
 for(let q of [-1,1])block(bx+s*1.98,bz+q*2.078,3.57,.14,.12,2.14,0xe5ddc9)
 }
 block(bx,bz,4.74,2.4,4.21,.19,0x874631)
 block(bx,bz,4.958,.157,4.62,.088,0xb26043)
  // Timber leaves on the courtyard side. No signage or public entrance inferred.
 block(bx,bz-2.139,3.54,1.98,.064,2.1,0x603a31)
 for(let s of [-1,1]){
 for(let j=0;j<7;j++)block(bx+s*(.074+.128*j),bz-2.19,3.535,.12,.048,2.01,j%2?0x8c4334:0x87432e)
 block(bx+s*.975,bz-2.203,3.54,.114,.111,2.13,0xe1d7bc)
 for(let y of [2.77,4.28])block(bx+s*.742,bz-2.225,y,.342,.032,.048,0x383633)
 block(bx+s*1.935,bz+2.18,3.386,.079,.081,2.333,0x604e40)
 block(bx+s*.105,bz-2.241,3.462,.061,.071,.172,0x392f2c)}
 block(bx,bz-2.203,4.56,2.146,.116,.114,0xe1d7bc)
 for(let j=0;j<2;j++)block(bx,bz-2.356-j*.34,2.448-j*.162,2.06,.35,.28+j*.07,j?0x88847b:0x97928c)
 for(let i=0;i<28;i++){
 const z=181.68+i*.521,x=185.21-(z-182)*.082,y=pt(x,z).y
 block(x,z,y+.007,.195,.512,.083,i%3===0?0x89857e:i%3===1?0x9b998d:0x888581)}
 const obs=quay12(bx,bz,3.391)
 physics.createCollider(RAPIER.ColliderDesc.cuboid(2,1.3,2.08).setTranslation(...obs.toArray()).setRotation(new T.Quaternion().setFromAxisAngle(up,angle)))
 for(let i=0;i<41;i++){
 const z=189.57+i*.51,x=179.45,y=pt(x,z).y
 block(x,z,y+.005,.195,.499,.076,i%3===0?0x8b8880:i%3===1?0xaaa79c:0x96948d)}
 for(let i=0;i<11;i++)block(181.01+i*.041,196.98,pt(181.01+i*.041,196.98).y+.013,.026,.431,.027,0x3e3b34)
 const hedges=[[166.94,185.27,1.08],[167.27,186.68,1.28],[166.43,187.31,.84],[168.12,184.73,.86],[175.35,181.92,.427],[175.88,181.87,.39],[176.31,181.96,.29],[174.08,174.59,.912],[174.87,174.48,.943],[175.48,174.53,.81]]
 const bushMat=spray.clone()
 bushMat.onBeforeCompile=s=>{s.uniforms.snow59=U.snow;s.fragmentShader='uniform float snow59;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),snow59*.65);')}
 const lobes=new T.InstancedMesh(blade,bushMat,hedges.length*136)
 let state=7123,item=0
 const dice=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 for(const [x,z,r] of hedges){
 const p=pt(x,z)
 for(let j=0;j<136;j++){
 const az=dice()*6.283,lat=dice()*1.97-.89,scale=r*(.71+dice()*.35),dx=Math.cos(az)*scale*Math.cos(lat),dz=Math.sin(az)*scale*Math.cos(lat)
 const v=.96+Math.sin(lat)*.96,s=r*(.71+.48*dice())
 instance(lobes,item,p.x+dx,p.y+r*v,p.z+dz,s,s,1,1.571-az,-lat)
 lobes.setColorAt(item++,C([0x64803a,0x698337,0x798c3b,0x4e692a][j%4]).multiplyScalar(.51+v*.27+dice()*.24))}
 block(x,z,p.y+r*.43,.093,.092,r,0x594638)}
 lobes.castShadow=lobes.receiveShadow=true;area.add(lobes)
 const obj=new T.Mesh(join37(pieces),new T.MeshStandardMaterial({vertexColors:true,roughness:.835}))
 obj.castShadow=obj.receiveShadow=true;area.add(obj)
}




 {
 {
 // One continuous heightfield for the two OSM footways and their T-junction.
 const g=new T.BufferGeometry(),pts=[],uv=[],ix=[],colors=[],N=140,M=187
 const ids=new Int32Array((M+1)*(N+1)).fill(-1)
 for(let i=0;i<=M;i++)for(let j=0;j<=N;j++){
 const z=148.59+i*.15,x=173+j*.15,margin=branchMargin61(x,z)
 if(margin<-.415)continue
 const p=quay12(x,z),old=floor(p.x,p.z)
 const fade=T.MathUtils.smoothstep(margin,-.35,.028)
 const target=Math.max(old+.022,branchHeight61(x,z))
 const y=T.MathUtils.lerp(old-.021,target,fade)
 const n=pts.length/3,shade=.694+.292*T.MathUtils.smoothstep(margin,.01,.58)+.032*Math.sin(1.7*x-2.1*z)+.011*Math.cos(z*4.28)
 pts.push(p.x,y,p.z);colors.push(shade,shade,shade);uv.push(x/4,z/4)
 const k=i*(N+1)+j,a=ids[k-N-2],b=ids[k-1],c=ids[k-N-1]
 ids[k]=n
 if(i&&j&&a>=0&&b>=0&&c>=0)ix.push(a,b,n,a,n,c)
 }
 for(const [n,b,a] of [['position',pts,3],['uv',uv,2],['color',colors,3]])g.setAttribute(n,new T.Float32BufferAttribute(b,a))
 g.setIndex(ix);g.computeVertexNormals();g.boundsTree=new MeshBVH(g)
 const [map,normalMap,roughnessMap]=library.asphalt_02
 const m=new T.MeshStandardMaterial({map,normalMap,roughnessMap,vertexColors:true,roughness:.957,color:0xfff8ea,side:T.DoubleSide})
 m.onBeforeCompile=s=>{
 s.uniforms.moist61=U.wet;s.uniforms.frost61=U.snow
 s.fragmentShader='uniform float moist61,frost61;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 grit61=texture2D(map,vMapUv*3.1).rgb;
 vec3 aggregate61=texture2D(map,mat2(.537,.843,-.843,.537)*vMapUv*.874).rgb;
 diffuseColor.rgb=mix((.33*diffuseColor.rgb+.39*aggregate61*vec3(1.,.945,.84)+.28*grit61)*(1.36+.99*grit61)*(1.-moist61*.43),vec3(.88,.9,.91),frost61*.82);`)}
 const apron=new T.Mesh(g,m);apron.name='Gårdsstråk 1110967716';apron.receiveShadow=true;area.add(apron);apron.updateMatrixWorld(true);floors.push(apron)
 const pieces=[],p0=quay12(0,0),e=quay12(1,0).sub(p0),angle=Math.atan2(-e.z,e.x)
 function block(x,z,y,w,d,h,col,bearing=angle){
 const geo=new T.BoxGeometry(w,h,d).rotateY(bearing).translate(...quay12(x,z,y).toArray())
 const rgb=[],c=C(col)
 for(let j=0;j<24;j++)rgb.push(c.r,c.g,c.b)
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));pieces.push(geo)}
 for(let i=0;i<42;i++){
 const z=154.95+i*.492,x=184.85-.061*(z-167)-.095,y=pt(x,z).y
 block(x,z,y-.018,.183,.48,.074,[0x9e9b91,0x948e83,0x99978c,0x8e8d82][i%4],angle-.061)}
 for(let i=0;i<24;i++){
 const z=153.91+i*.472,x=180.29-.072*(z-165)-.93*T.MathUtils.smoothstep(z,166.4,169)-.61*T.MathUtils.smoothstep(162.6-z,0,3.8)+.091
 if(z>154.5&&z<160.35)continue
 block(x,z,pt(x,z).y-.018,.149,.463,.061,[0x99958c,0x868179,0xa7a495][i%3],angle-.073)}
 for(const z of [155.27,167.88]){
 const x=184.85-.061*(z-167)-.398,y=pt(x,z).y
 block(x,z,y+.003,.405,.411,.026,0x56514c,angle-.061)
 for(let i=-4;i<=4;i++)block(x+i*.042,z+i*.002,y+.016,.021,.373,.016,0x2d2925,angle-.061)}
 const obj=new T.Mesh(join37(pieces),new T.MeshStandardMaterial({vertexColors:true,roughness:.866}))
 obj.castShadow=obj.receiveShadow=true;area.add(obj)
}

 const bx=187.57,bz=154.26,si=.082118,co=.996622
 const pos=(u,d,y=0)=>quay12(bx-si*u-co*d,bz+co*u-si*d,y)
 const base=(u,d)=>{const a=pos(u,d);return floor(a.x,a.z)}
 const e=pos(1,0).sub(pos(0,0)),angle=Math.atan2(-e.z,e.x),rot=new T.Quaternion().setFromAxisAngle(up,angle)
 const pieces=[],milk=0xe6dfc9,pine=0x5d6958,rust=0x923c28,iron=0x3e4544
 function colour(g,col,f=pieces){
 const c=C(col),rgb=[]
 for(let j=0;j<g.attributes.position.count;j++)rgb.push(c.r,c.g,c.b)
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));f.push(g)}
 function slab(u,d,y,w,t,h,col,f){
 const v=pos(u,d,y),g=new T.BoxGeometry(w,h,t).rotateY(angle).translate(v.x,v.y,v.z)
 colour(g,col,f)}
 function rod(u,d,y,U,D,H,r,col){
 const a=pos(u,d,y),b=pos(U,D,H),v=b.clone().sub(a),m=a.lerp(b,.5)
 const g=new T.CylinderGeometry(r,r,v.length(),8).applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize())).translate(m.x,m.y,m.z)
 colour(g,col)}
 function block(u,d,y,w,t,h){
 const v=pos(u,d,y)
 physics.createCollider(RAPIER.ColliderDesc.cuboid(w*.5,h*.5,t*.5).setTranslation(...v.toArray()).setRotation(rot))}
 const door=22.635,top=3.564
 // Lower the exposed base and split it where the courtyard rises.
 for(let k=0;k<43;k++){
 const u=k+.49,v=3.222+.436*T.MathUtils.smoothstep(u,16.9,26.42)
 slab(u,.019,v-.91,.997,.071,1.82,k%3?0x938776:0x958a79)
 slab(u,.048,v+.018,1.002,.117,.074,0x755e45)
 if(k%3===0&&Math.abs(u-door)>2&&base(u,.17)<v-.286){
 slab(u,.06,v-.203,.37,.025,.113,iron)
 for(let j=0;j<6;j++)slab(u-.136+j*.056,.085,v-.203,.015,.025,.12,0x8c8778)}
 }
 for(const u of [.19,9.52,21.43,30.96,42.66]){
 const y=base(u,.2)
 rod(u,.164,y+.18,u,.164,8.885,.056,iron)
 rod(u,.164,8.885,u,.537,9.17,.064,iron)
 rod(u,.164,y+.21,u,.301,y+.111,.061,iron)
 for(let j=0;j<3;j++)rod(u,.164,y+.49+2.35*j,u,.164,y+.546+2.35*j,.073,0x64605a)}
 for(const [u,landing] of [[6.51,3.55],[16.91,3.476],[26.74,3.954],[37.76,3.974]]){
 const width=3.21,depth=1.665
 for(let level=0;level<2;level++){
 const y=landing+level*2.731,gate=u<9?5.956:u<19?17.862:u<30?27.39:36.91
 slab(gate,.139,y+1.068,1.172,.057,2.139,milk)
 slab(gate,.18,y+1.074,.985,.057,2.02,pine)
 slab(gate,.218,y+1.243,.813,.031,1.519,0x40525c)
 slab(gate,.242,y+1.243,.046,.026,1.519,milk)
 slab(gate,.242,y+1.598,.817,.026,.051,milk)
 slab(gate-.444,.256,y+1.034,.041,.092,.146,0xc0ad75)
 slab(gate,.221,y+.21,.802,.041,.247,0x85927c)
 slab(u,.832,y-.094,width+.117,depth,.182,0x968673)
 slab(u,depth,y-.074,width+.145,.083,.162,milk)
 slab(u,depth,y+.993,width+.182,.121,.077,pine)
 slab(u,depth,y+.115,width+.105,.074,.082,milk)
 for(let k=0;k<=24;k++)slab(u-width*.5+width*k/24,depth,y+.559,k%6===0?.092:.074,k%6===0?.101:.044,.855,k%6===0?0xc6bda8:milk)
 for(const s of [-1,1]){
 const U=u+s*width*.5
 slab(U,.836,y+.995,.111,depth,.072,pine)
 slab(U,.836,y+.113,.062,depth,.079,milk)
 for(let k=1;k<12;k++)slab(U,k*depth/12,y+.56,.049,.077,.851,milk)
 const low=level===0?base(U,depth-.08)-.13:y-2.73
 slab(U,depth-.08,(y+1+low)*.5,.117,.125,y+1-low,0xd3cbb6)}
 if((u<20)===!!level){
 slab(u-.49,depth+.108,y+.895,.913,.194,.171,0x744234)
 for(let j=0;j<10;j++)slab(u-.89+j*.09,depth+.123,y+.988+.042*Math.sin(j),.105,.157,.109,j%4?0x577338:0x9a3943)}
 }
 block(u,.815,(landing+base(u,1.42))*.5,width,1.71,2.52)
 }
 for(let s of [-1,1]){
 const u=door+s*.729
 slab(u,.103,top+1.092,.126,.184,2.224,milk)
 slab(u,.205,top+2.32,.109,.415,.187,0xd3c0a3)
 rod(u,.155,top+1.915,u,.618,top+2.35,.034,pine)}
 slab(door,.452,top+2.405,1.94,.974,.14,milk)
 slab(door,.458,top+2.516,2.029,1.066,.093,0x4a514f)
 for(const side of [-1,1]){
 const U=door+side*.639
 slab(U,.144,top+1.84,.107,.099,.311,0x403f36)
 slab(U,.212,top+1.84,.126,.094,.194,0xe6dfbe)}
 slab(door,.136,top+.292,.915,.052,.26,0x314337)
 slab(door,.139,top+1.423,.743,.073,.973,0x253d44)
 for(let s of [-1,1])slab(door+s*.372,.172,top+1.423,.034,.04,.992,0x708273)
 slab(door,.181,top+1.425,.745,.04,.027,pine)
 slab(door,.182,top+1.425,.028,.04,.978,pine)
 const low=base(door,2.412),n=Math.max(2,Math.round((top-low)/.163)),dh=(top-low)/n
 const steps=[]
 for(let j=0;j<n;j++){
 const y=top-j*dh,t=j?.31:.91,d=j?.91+(j-.5)*t:.455
 slab(door,d,(y+low-.27)/2,1.795,t,y-low+.27,j%2?0xb7af9f:0xaea694,steps)
 slab(door,d+t/2-.022,y-.018,1.801,.049,.032,0xd5cdbb)}
 for(let s of [-1,1]){
 const u=door+s*.813
 for(let j=0;j<n;j++){
 const y=top-j*dh,d=.757+j*.31
 rod(u,d,y-.026,u,d,y+.912,.024,iron)
 if(j===0)rod(u,.07,y+.912,u,d,y+.912,.034,iron)}
 rod(u,.757,top+.912,u,.757+(n-1)*.31,low+dh+.912,.036,iron)
 block(u,.99,top+.27,.09,1.895,1.13)}
 block(door,.02,top+1,1.48,.21,2.53)
 for(const [arr,walk] of [[pieces,false],[steps,true]]){
 const g=join37(arr),ob=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.805}))
 ob.castShadow=ob.receiveShadow=true;area.add(ob)
  }
 // Continuous foot support between the stair nosings.
 const vs=[],idx=[]
 for(const [d,y] of [[.02,top],[.755,top],[.755+n*.31,low],[1.23+n*.31,low-.19]]){
 for(const s of [-1,1])vs.push(...pos(door+s*.91,d,y).toArray())}
 for(let i=0;i<6;i+=2)idx.push(i,i+1,i+2,i+1,i+3,i+2)
 const ramp=new T.BufferGeometry()
 ramp.setAttribute('position',new T.Float32BufferAttribute(vs,3));ramp.setIndex(idx);ramp.boundsTree=new MeshBVH(ramp)
 const support=new T.Mesh(ramp,new T.MeshBasicMaterial({side:T.DoubleSide}))
 support.name='Gårdshus · trappstöd';support.updateMatrixWorld(true);floors.push(support)
}


 {
 const g=new T.BufferGeometry(),pts=[],uv=[],ix=[],colors=[],N=90,M=98
 const ids=new Int32Array((M+1)*(N+1)).fill(-1)
 for(let i=0;i<=M;i++)for(let j=0;j<=N;j++){
 const z=142.46+i*.084,x=190.6+j*.078,b=gardenEdge62(x,z)
 if(b<-.344)continue
 const p=quay12(x,z),old=floor(p.x,p.z)
 const fade=T.MathUtils.smoothstep(b,-.276,.053)
 const y=T.MathUtils.lerp(old-.019,Math.max(old+.014,gardenY62(x,z)),fade)
 const n=pts.length/3,shade=.673+.319*T.MathUtils.smoothstep(b,-.08,.22)+.032*Math.sin(1.7*x-2.1*z)+.011*Math.cos(z*4.28)
 pts.push(p.x,y,p.z);colors.push(shade,shade,shade);uv.push(x/2.26,z/2.26)
 const k=i*(N+1)+j,a=ids[k-N-2],q=ids[k-1],c=ids[k-N-1]
 ids[k]=n
 if(i&&j&&a>=0&&q>=0&&c>=0)ix.push(a,q,n,a,n,c)
 }
 for(const [n,b,a] of [['position',pts,3],['uv',uv,2],['color',colors,3]])g.setAttribute(n,new T.Float32BufferAttribute(b,a))
 g.setIndex(ix);g.computeVertexNormals();g.boundsTree=new MeshBVH(g)
 const [map,normalMap]=library.coast_sand_03
 const m=new T.MeshStandardMaterial({map,normalMap,vertexColors:true,roughness:.966,color:0xe9e9ea,side:T.DoubleSide})
 m.onBeforeCompile=s=>{
 s.uniforms.moist62=U.wet;s.uniforms.frost62=U.snow;s.uniforms.grit62={value:library.asphalt_02[0]}
 s.fragmentShader='uniform float moist62,frost62;uniform sampler2D grit62;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 chipping62=texture2D(grit62,vMapUv*1.7).rgb;
 diffuseColor.rgb=mix(diffuseColor.rgb*(.82+2.6*chipping62)*(1.-moist62*.49),vec3(.88,.9,.91),frost62*.82);`)}
 const apron=new T.Mesh(g,m);apron.name='Sidogången vid åmynningen';apron.receiveShadow=true;area.add(apron);apron.updateMatrixWorld(true);floors.push(apron)
 const pieces=[],p0=quay12(0,0),e=quay12(1,0).sub(p0),angle=Math.atan2(-e.z,e.x)-.0763
 const ivory=0xdedbc8,oxide=0x8e3727,iron=0x423e37
 function block(x,z,y,w,d,h,col,pitch=0,bearing=angle){
 const geo=new T.BoxGeometry(w,h,d).rotateZ(pitch).rotateY(bearing).translate(...quay12(x,z,y).toArray())
 const rgb=[],c=C(col)
 for(let j=0;j<24;j++)rgb.push(c.r,c.g,c.b)
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));pieces.push(geo)}
 function stopAt(x,z,y,w,d,h,bearing=angle){
 physics.createCollider(RAPIER.ColliderDesc.cuboid(w*.5,h*.5,d*.5).setTranslation(...quay12(x,z,y).toArray()).setRotation(new T.Quaternion().setFromAxisAngle(up,bearing)))}
 const bx=199.204,bz=141.814
 function timber(X,Z,y,w,d,h,col,tilt=0){block(bx+.9971*X-.0762*Z,bz+.0762*X+.9971*Z,y,w,d,h,col,tilt)}
 // FID 2474. East side of the garden divider, roof falling to the east.
 timber(0,0,2.284,1.798,3.789,1.624,0x776b5e)
 timber(0,0,3.864,1.779,3.77,1.928,0x783623)
 for(let sign of [-1,1]){
 for(let j=-15;j<=15;j++){
 const h=4.978-.172*sign
 timber(.902*sign,j*.121,(h+2.89)*.5,.049,.107,h-2.89,j%3?oxide:0x9c4332)}
 for(let j=-7;j<=7;j++){
 const X=j*.117,h=4.985-.194*X
 timber(X,sign*1.896,(h+2.89)*.5,.106,.039,h-2.89,j%2?0xa24632:oxide)}
 for(let q of [-1,1]){
 const h=5.015-.176*sign
 timber(sign*.882,q*1.88,(h+2.856)*.5,.106,.102,h-2.856,ivory)}
 timber(sign*1.015,0,5.013-.186*sign,.072,4.228,.172,ivory)
 timber(0,sign*2.091,5.042,2.129,.076,.169,ivory,-.187)}
 timber(0,0,5.103,2.185,4.258,.122,0x833522,-.187)
 for(let j=-11;j<=11;j++)timber(0,j*.186,5.172,2.172,.036,.027,0xb45840,-.187)
 for(let j of [-1.56,1.56]){
 timber(-.923,j,4.632,.071,.478,.287,0x654039)
 for(let q=-2;q<=2;q++)timber(-.978,j,4.634+q*.05,.056,.434,.022,0x482b22)}
 timber(-1.041,0,5.071,.078,4.197,.084,iron)
 timber(-.983,-1.839,3.861,.084,.085,2.411,iron)
 for(let q=0;q<3;q++)timber(-.986,-1.839,3.07+.716*q,.106,.106,.039,0x62574a)
 timber(.931,0,3.88,.078,1.12,1.974,0x562b23)
 for(let j=-4;j<=4;j++)timber(.981,j*.113,3.869,.047,.107,1.866,j%2?oxide:0x9d4534)
 for(let q of [-1,1])timber(.996,q*.547,3.875,.075,.069,1.973,ivory)
 timber(1.023,.35,3.886,.084,.085,.134,iron)
 stopAt(bx,bz,3.431,1.82,3.86,3.45)
 // Sloped retaining wall and a planted hedge on its raised side.
 const wallX=z=>197.248-.083*(z-143.86)
 for(let j=0;j<33;j++){
 const z=138.92+j*.497,x=wallX(z),t=2.622+.088*(z-141),y=Math.max(2.596,t)
 block(x,z,(y+1.23)*.5,.444,.499,y-1.23,j%3?0x80766b:0x786f63)
 block(x,z,y+.028,.483,.489,.076,j%2?0xa39786:0x918d80)
 for(let row=0;row<5;row++){
 const a=x-.239-(row%2)*.018,b=z+(row%2)*.239
 block(a,b,y-.103-row*.212,.057,.481,.196,[0x9a8b79,0x897d6e,0x857867,0x928979,0x81796a][(j+row*2)%5],0,angle)}
 if(j%3===0)stopAt(x,z+.49,y-.01,.45,1.48,2.79)}
 for(let j=0;j<76;j++){
 const z=143.94+j*.144,x=wallX(z),h=2.622+.088*(z-141)
 block(x-.046,z,h+.739,.058,.116,1.36,j%3?0x918678:0x877966)
 if(j%10===0)block(x-.102,z,h+.741,.12,.136,1.525,0x665748)}
 const leaves62=new T.InstancedMesh(blade,spray.clone(),25*110)
 let state=63546,item=0
 const dice=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 for(let j=0;j<25;j++){
 const z=144.26+j*.432,x=wallX(z)+.319,y=2.622+.088*(z-141)
 for(let i=0;i<110;i++){
 const a=dice()*6.283,l=dice()*2.38-.986,w=.497+dice()*.144,s=.5+.274*dice()
 const p=quay12(x+Math.cos(a)*w*Math.cos(l),z+Math.sin(a)*w*Math.cos(l),y+.853+Math.sin(l)*.814+.044*Math.sin(z*1.56))
 instance(leaves62,item,p.x,p.y,p.z,s,s,1,1.571-a+dice()*.84-.42,-l+(dice()-.5)*.49)
 leaves62.setColorAt(item++,C([0x576a3d,0x58683b,0x707c46,0x495c31][i%4]).multiplyScalar(.69+.26*Math.sin(l)+.27*dice()))}}
 leaves62.material.onBeforeCompile=s=>{s.uniforms.snow62=U.snow;s.fragmentShader='uniform float snow62;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),snow62*.66);')}
 leaves62.castShadow=leaves62.receiveShadow=true;area.add(leaves62)
 const obj=new T.Mesh(join37(pieces),new T.MeshStandardMaterial({vertexColors:true,roughness:.866}))
 obj.castShadow=obj.receiveShadow=true;area.add(obj)
}

 {
 const pos=(u,d,y)=>quay12(174.98+.99915*u-.0412*d,138.71+.0412*u+.99915*d,y)
 const e=pos(1,0,0).sub(pos(0,0,0)),angle=Math.atan2(-e.z,e.x)
 const trim=[],roof=[],flag=[],milk=0xe6e1d3,linen=0xd4cab4,iron=0x414341,green=0x36554b
 function slab(u,d,y,w,t,h,col,pitch=0,arr=trim){
 const p=pos(u,d,y),g=new T.BoxGeometry(w,h,t).rotateZ(pitch).rotateY(angle).translate(...p.toArray())
 const rgb=[],c=C(col)
 for(let j=0;j<24;j++)rgb.push(c.r,c.g,c.b)
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));arr.push(g)}
 function rod(u,d,y,U,D,H,r,col){
 const a=pos(u,d,y),b=pos(U,D,H),v=b.clone().sub(a),center=a.lerp(b,.5)
 const g=new T.CylinderGeometry(r,r,v.length(),8).applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize())).translate(...center.toArray())
 const rgb=[],c=C(col)
 for(let j=0;j<g.attributes.position.count;j++)rgb.push(c.r,c.g,c.b)
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));trim.push(g)}
 for(const [center,front,span,peak,sign] of [[8.19,11.685,5.992,10.81,1],[8.022,-1.81,9.292,10.32,-1]]){
 const pitch=Math.atan((peak-9.041)/(span*.5)),depth=sign>0?6.96:5.44
 for(let side of [-1,1]){
 const length=(span*.5+.236)/Math.cos(pitch),u=center+side*(span*.25+.118),y=peak-(span*.25+.118)*Math.tan(pitch)
 slab(u,front-sign*(depth*.5-.3),y,length,depth,.132,0x985446,-side*pitch,roof)
 slab(u,front+sign*.297,y-.046,length,.121,.181,milk,-side*pitch)
 for(let i=0;i<32;i++){
 const offset=span*.5*(i+.5)/32,h=peak-offset*Math.tan(pitch)-8.952
 slab(center+side*offset,front,8.944+h/2,span/64+.003,.16,h,i%2?milk:0xe1dfd4)}
 rod(center+side*(span*.5+.21),front+sign*.26,8.879,center+side*(span*.5+.21),front-sign*2.9,8.879,.075,iron)}
 slab(center,front+.075*sign,9.652,1.056,.107,.678,milk)
 slab(center,front+.143*sign,9.652,.876,.068,.554,0x344351)
 for(let j of [-1,0,1])slab(center+j*.212,front+.19*sign,9.652,.035,.054,.588,milk)
 slab(center,front+.205*sign,9.318,1.117,.181,.064,linen)}
 for(const d of [.304,8.538]){
 const p=pos(16.02,d,0),y=floor(p.x,p.z)
 rod(16.04,d,y+.145,16.04,d,8.665,.056,iron)
 rod(16.04,d,8.665,16.04,d<1?-.216:9.056,8.893,.058,iron)
 rod(16.04,d,y+.176,16.203,d,y+.121,.058,iron)
 for(let i=0;i<4;i++)rod(16.04,d,2.4+i*1.94,16.04,d,2.452+i*1.94,.071,0x5d5e59)}
 for(const d of [.61,2.35,5.32,7.87]){
 slab(15.91,d,1.996,.054,.357,.138,0x41413c)
 for(let k=-2;k<=2;k++)slab(15.95,d+k*.063,1.996,.039,.017,.142,0x736d5f)}
 const D=3.838,F=15.863,y=1.868
 slab(F+.094,D,y+1.069,.107,1.029,2.12,green)
 for(const s of [-1,1]){
 slab(F+.112,D+s*.564,y+1.122,.185,.127,2.299,milk)
 slab(F+.172,D+s*.221,y+1.456,.061,.398,1.129,0x314654)
 slab(F+.219,D+s*.224,y+.433,.053,.384,.58,0x49695d)
 slab(F+.24,D+s*.221,y+1.456,.034,.023,1.12,linen)
 slab(F+.221,D+s*.221,y+1.494,.052,.398,.032,linen)
 rod(F+.142,D+s*.724,y+1.921,F+.709,D+s*.724,y+2.291,.029,iron)}
 slab(F+.112,D,y+2.191,.191,1.384,.127,linen)
 slab(F+.487,D,y+2.366,1.086,1.74,.139,milk,-.106)
 slab(F+.494,D,y+2.476,1.132,1.817,.089,0x586056,-.106)
 slab(F+.223,D-.417,y+1.021,.053,.049,.242,0xb7a775)
 rod(F+.272,D-.417,y+1.046,F+.278,D-.259,y+1.046,.026,0xd3be7a)
 // Single landing, with a shallower outer stone approaching the existing gravel.
 slab(F+.588,D,y-.327,1.19,1.752,.654,0xb1a594,0,flag)
 slab(F+1.344,D,1.764-.216,.33,1.784,.432,0xa39c8b,0,flag)
 slab(F+1.735,D,1.736-.197,.446,1.713,.394,0xb6aea1,0,flag)
 slab(F+.674,D,y+.004,.521,.836,.009,0x625246)
 physics.createCollider(RAPIER.ColliderDesc.cuboid(.105,1.143,.641).setTranslation(...pos(F+.103,D,y+1.122).toArray()).setRotation(new T.Quaternion().setFromAxisAngle(up,angle)))
 for(const [arr,mat] of [[trim,{roughness:.736}],[roof,{map:library.clay_roof_tiles[0],roughness:.83}],[flag,{roughness:.876}]]){
 const g=join37(arr),ob=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,...mat}))
 ob.castShadow=ob.receiveShadow=true;area.add(ob)
 }
 const support=[],indices=[]
 for(const [x,h] of [[.013,y],[1.013,y],[1.464,1.764],[1.873,1.732],[2.015,1.68]])for(const t of [-1,1])support.push(...pos(F+x,D+t*.865,h).toArray())
 for(let i=0;i<8;i+=2)indices.push(i,i+1,i+2,i+1,i+3,i+2)
 const gg=new T.BufferGeometry()
 gg.setAttribute('position',new T.Float32BufferAttribute(support,3));gg.setIndex(indices);gg.boundsTree=new MeshBVH(gg)
 const sup=new T.Mesh(gg,new T.MeshBasicMaterial({side:T.DoubleSide}));sup.updateMatrixWorld(true);floors.push(sup)
}

 {
 // The resurfaced lane and the paved return around the west parking bay.
 const S=T.MathUtils.smoothstep,L=T.MathUtils.lerp
 const edgeHeights=[]
 const shape=(key,N,M,gen)=>{
 const a=[],ix=[],uv=[],cols=[]
 for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
 const k=j*(N+1)+i,[x,z,h,b=1]=gen(i/N,j/M,i,j)
 const p=quay12(x,z,h)
 a.push(...p.toArray())
 const f=key==='lane'?4:key==='pavers'?2.54:1.55
 uv.push(x/f,z/f)
 cols.push(b,b,b)
 if(j&&i)ix.push(k-N-2,k-N-1,k,k-N-2,k,k-1)}
 const g=new T.BufferGeometry()
 for(const [name,v,n] of [['position',a,3],['uv',uv,2],['color',cols,3]])g.setAttribute(name,new T.Float32BufferAttribute(v,n))
 g.setIndex(ix);g.computeVertexNormals()
 const lane=key==='lane',walk=key==='pavers'
 const [map,normalMap,roughnessMap]=library[lane?'asphalt_02':walk?'patterned_paving':'grey_plaster']
 const m=new T.MeshStandardMaterial({side:T.DoubleSide,map,normalMap,roughnessMap,normalScale:new T.Vector2(lane?1:.49,lane?1:.49),vertexColors:true,color:lane?0xbebebb:walk?0xeed6c4:0xd9d3be,roughness:.92})
 m.onBeforeCompile=s=>{
 s.uniforms.snow72=U.snow;s.uniforms.wet72=U.wet
 s.fragmentShader='uniform float wet72,snow72;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb*(1.-wet72*.43),vec3(.88,.9,.91),snow72*.82);`)}
 const obj=new T.Mesh(g,m)
 obj.name='Västra Hamnplan · '+key;obj.receiveShadow=true;obj.userData.walk69='stone'
 area.add(obj);obj.updateMatrixWorld(true)
 if(key!=='trim'){g.boundsTree=new MeshBVH(g);floors.push(obj)}
 }
 const M=111,N=64
 const rows=[]
 for(let j=0;j<=M;j++){
 const z=124.58+j*.2,row=[]
 const left=z<131.87?L(100.26,95.91,(z-124.58)/7.29):westWidth72(z)[1]-.4
 for(let i=0;i<=N;i++){
 const u=i/N,x=L(left,110.85,u),g=pt(x,z).y
 const w=S(j,0,6)*(1-S(j,M-7,M))*(1-S(i,N-6,N))*(z<131.86?S(i,0,6):1)
 row.push([x,z,L(g+.003,Math.max(westLevel72(x,z)+.034,g+.013),w),1-.07*(1-S(i,1,6))])}
 rows.push(row)}
 for(let pass=0;pass<4;pass++){
 const d=pass%2===0?1:-1
 for(let v=0;v<=M;v++)for(let u=0;u<=N;u++){
 const j=d>0?v:M-v,i=d>0?u:N-u,p=rows[j][i]
 if(u>0)p[2]=Math.max(p[2],rows[j][i-d][2]-.012)
 if(v>0)p[2]=Math.max(p[2],rows[j-d][i][2]-.013)}}
 shape('lane',N,M,(u,v,i,j)=>rows[j][i])
 shape('pavers',18,106,(u,v,i,j)=>{
 const z=131.87+v*14.77,[left,right]=westWidth72(z),x=L(left,right,u)
 const g=pt(x,z).y,q=pt(right,z).y
 const y=L(g+.005,Math.max(g+.003,L(westLevel72(x,z)+.042,q+.005,S(u,.37,1))),S(v,0,.13)*(1-S(v,.87,1))*S(u,0,.23))
 if(i===18)edgeHeights.push([x,z,y])
 return [x,z,y,1.58+.06*Math.sin(z*1.6+x*.22)]})
 shape('trim',3,106,(u,v,i,j)=>{
 const [x,z,y]=edgeHeights[j]
 const [d,h]=[[-.15,.004],[-.016,.005],[.003,.002],[.004,-.047]][i]
 return [x+d,z,y+h,1.44+.14*Math.sin(Math.floor(j/7)*4.7)]})

 // Dark rectangular return on the paved curve. Flush inspection cover.
 const parts=[],base=pt(100.89,143.32),t=pt(101.39,143.14).sub(base).normalize(),n=pt(101.07,143.82).sub(base).normalize()
 const normal=n.clone().cross(t).normalize(),mat=new T.Matrix4().makeBasis(t,normal,t.clone().cross(normal).normalize())
 const piece=(x,z,h,w,l,color)=>{
 const g=new T.BoxGeometry(w,.012,l).translate(x,h,z).applyMatrix4(mat).translate(...base.toArray()),v=[]
 const c=C(color)
 for(let i=0;i<g.attributes.position.count;i++)v.push(c.r,c.g,c.b)
 g.setAttribute('color',new T.Float32BufferAttribute(v,3));parts.push(g)}
 piece(0,0,.001,.813,.317,0x514f47)
 for(const x of [-.196,.196]){
 piece(x,0,.004,.377,.284,0x796f63)
 for(let i=-5;i<=5;i++)piece(x+.029*i,0,.006,.009,.221,0x453e39)}
 const m=new T.MeshStandardMaterial({vertexColors:true,metalness:.43,roughness:.71})
 m.onBeforeCompile=s=>{s.uniforms.snowCover72=U.snow;s.fragmentShader='uniform float snowCover72;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.9,.91),snowCover72);')}
 const cover=new T.Mesh(join37(parts),m);cover.receiveShadow=true;area.add(cover)
}
 function landCar71(car,p,dir){
 // The buried legacy road can no longer be used to support stationary cars.
 const side=V(dir.z,0,-dir.x)
 function he70(u,v){
 const q=p.clone().addScaledVector(side,u).addScaledVector(dir,v)
 return floor(q.x,q.z)}
 const a=he70(-.78,1.34),b=he70(.78,1.34),c=he70(-.78,-1.34),d=he70(.78,-1.34)
 if(Math.max(a,b,c,d)-Math.min(a,b,c,d)>.61)return false
 car.position.copy(p);car.position.y=(a+b+c+d)*.25-.008
 car.rotation.set(-Math.atan2(a+b-c-d,5.36),Math.atan2(dir.x,dir.z),Math.atan2(b+d-a-c,3.12),'YXZ')
 car.updateMatrixWorld(true)
 const tires=[]
 car.children[0].traverse(obj=>{
 if(!/^wheel_[FR][LR]$/i.test(obj.name))return
 const box=new T.Box3().setFromObject(obj,true)
 if(box.isEmpty())return
 const q=box.getCenter(V())
 tires.push([obj,floor(q.x,q.z)-box.min.y-.002])})
 if(tires.length===4){
 const he=tires.reduce((n,[w,y])=>n+y,0)/4
 car.position.y+=he
 for(const [w,y] of tires){
 const pt=w.getWorldPosition(V());pt.y+=T.MathUtils.clamp(y-he,-.048,.048)
 w.position.copy(w.parent.worldToLocal(pt))}
 }
 
 
 return true}
 for(const slot of bays48){
 const {id,x,z,car,size,box}=slot
 if(!car||id===1||id>5)continue
 const p=pt(x,z),dir=V(0,0,1).applyQuaternion(car.quaternion)
 dir.y=0;dir.normalize()
 const k=box.getCenter(V());k.y=0
 const offset=k.clone().applyQuaternion(car.quaternion)
 p.x-=offset.x;p.z-=offset.z
 if(!landCar71(car,p,dir))throw Error('Hamnplan 71: grade')
 k.y=box.min.y+size.y*.5
 const mid=k.applyQuaternion(car.quaternion).add(car.position)
 physics.createCollider(RAPIER.ColliderDesc.cuboid(size.x*.48,size.y*.499,size.z*.486).setTranslation(mid.x,mid.y,mid.z).setRotation(car.quaternion))}
 let palette40=0;for(let [x,z] of [[122.4,108.1],[125.27,108.1],[128.05,108.14],[133.76,108.22],[136.59,108.26],[146,115.9],[146,118.72],[146,121.54],[146,124.36],[146,132.82],[146,135.64],[146,138.46]]){
 const side53=x>143;if(side53)x=lotEdge53(z)-2.69;const p=pt(x,z),axis=side53?quay12(x+1,z-(.334-.231*T.MathUtils.smoothstep(z,121,128))):quay12(x+.011,z+1)
 if(parked.some(o=>o.position.distanceToSquared(p)<6.65))continue
 const car=wagon([0x6a2533,0x323546,0xe3e4de,0x42546c,0x777d82,0xd5d4ce][palette40++%6])
 const dir=axis.sub(quay12(x,z)).normalize().multiplyScalar(rand()<.43?-1:1)
 
 if(!landCar71(car,p,dir))continue;
 scene.add(car);parked.push(car)
 physics.createCollider(RAPIER.ColliderDesc.cuboid(.919,.737,2.173).setTranslation(p.x,car.position.y+.702,p.z).setRotation(car.quaternion))}
 physics.step()
 tickMouth40=()=>{area.visible=cam.position.distanceToSquared(A)<375**2;thicket.visible=cam.position.distanceToSquared(A)<220**2;thicket.material.color.copy(leaf.color).multiply(C(0x759553))}
}
