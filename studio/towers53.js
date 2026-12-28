import {mergeGeometries as join37} from 'three/addons/utils/BufferGeometryUtils.js'
// Breakwater geometry in the same frame as the harbour plan.
const lightFrame37=(()=>{
 const pi=Math.PI,grp=new T.Group(),parts=[],glass=[],lamps=[],collisions=[],rim=[[-104.68099975585938, -92.31800079345703], [-100.86399841308594, -93.35700225830078], [-94.73100280761719, -95.13899993896484], [-66.94400024414062, -104.40799713134766], [-30.988000869750977, -111.0790023803711], [-13.70199966430664, -112.61100006103516], [1.9129999876022339, -112.59400177001953], [2.5880000591278076, -110.85800170898438], [33.12699890136719, -107.52400207519531], [33.61199951171875, -109.26599884033203], [39.25600051879883, -108.50800323486328], [65.9800033569336, -102.78600311279297], [86.43000030517578, -97.68299865722656], [99.8239974975586, -93.36799621582031], [103.65399932861328, -91.41500091552734], [105.88099670410156, -87.31099700927734], [108.447998046875, -86.49099731445312], [110.71700286865234, -87.08300018310547], [112.39800262451172, -88.45600128173828], [114.21900177001953, -91.68699645996094], [113.91500091552734, -93.95099639892578], [113.26200103759766, -94.83000183105469], [112.96199798583984, -98.13099670410156], [108.94100189208984, -99.08499908447266], [103.27200317382812, -101.5479965209961], [93.06400299072266, -104.81700134277344], [73.1500015258789, -110.19999694824219], [44.46500015258789, -116.41500091552734], [2.311000108718872, -121.57499694824219], [-5.298999786376953, -121.94999694824219], [-34.422000885009766, -118.98200225830078], [-79.25700378417969, -109.71099853515625], [-105.44000244140625, -100.18299865722656], [-109.4020004272461, -98.49800109863281], [-113.25399780273438, -96.20600128173828], [-113.9800033569336, -94.322998046875], [-111.41100311279297, -92.31700134277344], [-110.64299774169922, -88.77300262451172], [-108.2699966430664, -87.4020004272461], [-106.43900299072266, -88.48899841308594], [-105.19000244140625, -90.2699966430664], [-104.68099975585938, -92.31800079345703]]
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.79})
 const concrete=0xdedbc8,iron=0x323838,white=0xfbf9ee,coal=0x202426
 let seed=365,random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function add(g,color,x,y,z,dest=parts){
 const p=g.attributes.position,c=C(color),rgb=[]
 for(let i=0;i<p.count;i++){
 let k=.945+.075*random()
 rgb.push(c.r*k,c.g*k,c.b*k)}
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.translate(x,y,z);dest.push(g.index?g.toNonIndexed():g)
 }
 function box(c,x,y,z,w,h,d,a=0){add(new T.BoxGeometry(w,h,d).rotateY(a),c,x,y,z)}
 function pipe(c,a,b,r,n=7){
 const v=b.clone().sub(a),center=a.clone().lerp(b,.5)
 add(new T.CylinderGeometry(r,r,v.length(),n).applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize())),c,...center.toArray())}
 function stack(x,z,y,r,t,h,c,n=36){add(new T.CylinderGeometry(t,r,h,n),c,x,y,z)}
 function ring(x,z,y,r,t,c){add(new T.TorusGeometry(r,t,6,40).rotateX(pi/2),c,x,y,z)}
 // Segment edges are extracted from the original mesh top, clockwise in this frame.
 for(let i=1;i<rim.length;i++){
 const [x,z]=rim[i-1],[X,Z]=rim[i],L=Math.hypot(X-x,Z-z),dx=(X-x)/L,dz=(Z-z)/L,angle=-Math.atan2(dz,dx),N=Math.ceil(L/2.1)
 for(let j=0;j<N;j++){
 const t=(j+.5)*L/N,u=x+t*dx,v=z+t*dz
 box([0x99978c,0x908d84,0x868379][j%3],u-.076*dz,1.328,v+.076*dx,L/N-.013,.203,.294,angle)
 box(0x64645b,u-.021*dz,.81,v+.021*dx,L/N-.009,.87,.084,angle)
 box(0x484739,u-.024*dz,.057,v+.024*dx,L/N-.009,.69,.096,angle)
 if(j%3===0)box(0x494137,u-.062*dz,.79,v+.062*dx,.036,1.16,.06,angle)
 }
 }
 const geo=new T.IcosahedronGeometry(1,2)
 geo.deleteAttribute('normal');geo.deleteAttribute('uv')
 const rocks=[]
 for(let i=1;i<rim.length;i++){
 const [x,z]=rim[i-1],[X,Z]=rim[i],L=Math.hypot(X-x,Z-z),dx=(X-x)/L,dz=(Z-z)/L
 for(let j=.1;j<L;j+=.72+.41*random()){
 const outer=i>18&&i<37
 for(let k=0;k<(outer?3:1);k++){
 const dist=.23+k*.62+random()*.23
 rocks.push([x+j*dx-dist*dz,(outer?.61:.24)-k*.29+random()*.29,z+j*dz+dist*dx])}}}
 const rp=geo.attributes.position
 for(let i=0;i<rp.count;i++){
 const x=rp.getX(i),y=rp.getY(i),z=rp.getZ(i),scale=.99+.09*Math.sin(x*6+z*4)*Math.cos(y*7-x*3)
 rp.setXYZ(i,x*scale,Math.min(.86,y*scale),z*scale)}
 geo.computeVertexNormals()
 const stones=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.95,flatShading:true}),rocks.length)
 rocks.forEach(([x,y,z],i)=>{
 stones.setMatrixAt(i,new T.Matrix4().makeRotationFromEuler(new T.Euler(random(),random()*5,random())).scale(V(.43+random()*.39,.38+random()*.21,.48+random()*.23)).setPosition(x,y,z))
 stones.setColorAt(i,C([0x766c62,0x6a695e,0x807d72,0x8b807a,0x767370][i%5]).multiplyScalar(.62+random()*.47))})
 stones.material.onBeforeCompile=shader=>{
 shader.uniforms.stone38={value:library.grey_plaster[0]}
 shader.vertexShader='varying vec3 rock38;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrock38=(instanceMatrix*vec4(position,1.)).xyz;')
 shader.fragmentShader='varying vec3 rock38;uniform sampler2D stone38;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec2 p38=rock38.xz+rock38.y*vec2(.37,.84);
 float spot38=texture2D(stone38,p38*1.35).r;
 float damp38=1.-smoothstep(.19,.79,rock38.y+.29*spot38);
 diffuseColor.rgb*=(.37+1.54*spot38)*mix(vec3(1.),vec3(.39,.46,.41),damp38);`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.92,.23,damp38);')}
 // Batch in pier coordinates. Keep the same colours, rotations and weather shader at all distances.
 const breaks53=new Map(),tmp53=new T.Matrix4(),rgb53=C(0)
 for(let i=0;i<rocks.length;i++){
 const [x,y,z]=rocks[i],id=Math.floor(x/32)*1024+Math.floor(z/32)
 if(!breaks53.has(id))breaks53.set(id,[])
 breaks53.get(id).push(i)
 }
 const blocks53=[]
 const middle53=new T.IcosahedronGeometry(1,1),far53=new T.IcosahedronGeometry(1,0)
 for(const shape of [middle53,far53]){
 const p=shape.attributes.position
 for(let j=0;j<p.count;j++){
 const x=p.getX(j),y=p.getY(j),z=p.getZ(j),k=(shape===far53?1.088:1.021)+.085*Math.sin(x*6+z*4)*Math.cos(y*7-x*3)
 p.setXYZ(j,x*k,Math.min(.86,y*k),z*k)}
 shape.computeVertexNormals();shape.deleteAttribute('uv')
 }
 for(const ids of breaks53.values()){
 const mesh=new T.InstancedMesh(geo,stones.material,ids.length)
 ids.forEach((id,j)=>{
 stones.getMatrixAt(id,tmp53);mesh.setMatrixAt(j,tmp53)
 stones.getColorAt(id,rgb53);mesh.setColorAt(j,rgb53)})
 mesh.receiveShadow=true;mesh.computeBoundingSphere();mesh.boundingSphere.radius+=.35
 grp.add(mesh);blocks53.push(mesh)
 }
 function updateBreakwater53(){
 const [x,z]=local12(cam.position)
 for(const mesh of blocks53){
 const b=mesh.boundingSphere,c=b.center
 const d=Math.hypot(x-c.x,cam.position.y-c.y,z-c.z)-b.radius
 mesh.geometry=d<(mesh.geometry===geo?43:38)?geo:d<(mesh.geometry===far53?94:104)?middle53:far53
 }
 }

 // Short sprays are emitted only on the lake side when a crest reaches the rock foot.
const spray38=(()=>{
 const emit=[],count=1800,coords=new Float32Array(count*3),g=new T.BufferGeometry()
 const coord=new T.BufferAttribute(coords,3).setUsage(T.DynamicDrawUsage);g.setAttribute('position',coord)
 const mat=new T.PointsMaterial({color:0xc9dce2,size:.043,transparent:true,opacity:.66,depthWrite:false})
 mat.onBeforeCompile=s=>{
 s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.a*=1.-smoothstep(.17,.5,length(gl_PointCoord-.5));')}
 const particles=new T.Points(g,mat);particles.frustumCulled=false;scene.add(particles)
 let seed=511,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=19;i<=36;i++){
 const [x,z]=rim[i-1],[X,Z]=rim[i],len=Math.hypot(X-x,Z-z),a=(X-x)/len,b=(Z-z)/len
 for(let j=.13;j<len;j+=1.29+rand()){
 const p=quay12(x+j*a-b*1.72,z+j*b+a*1.72)
 emit.push({p,last:-10,h:0,items:[]})}}
 const drops=[]
 return dt=>{
 const time=waveTime38.value
 particles.visible=water.visible&&speed38>5.5&&wind38.value>.08&&!document.hidden
 if(!particles.visible){drops.length=0;return}
 for(const e of emit){
 if(cam.position.distanceToSquared(e.p)>43**2)continue
 const h=hull38(e.p).y
 if(h>.064&&h>e.h&&time-e.last>.89){
 const power=Math.min(1.35,h*4+.035*speed38+.22*wind38.value)
 for(let n=0;n<34&&drops.length<count;n++){
 const a=rand()*6.283,l=.1+rand()*1.04
 drops.push([time+rand()*.16,e.p.x+Math.sin(a)*l,e.p.z+Math.cos(a)*l,(rand()-.5)*3+Math.cos(az38)*1.21,(rand()-.5)*3+Math.sin(az38)*1.21,(1.98+rand()*3.24)*power,h+.32])}
 e.last=time}
 e.h=h}
 let n=0
 for(let i=drops.length-1;i>=0;i--){
 const [t,x,z,vx,vz,vy,y]=drops[i],a=time-t
 if(a<0)continue
 const H=y+vy*a-4.905*a*a
 if(H<.03){drops[i]=drops[drops.length-1];drops.pop();continue}
 coord.setXYZ(n++,x+a*vx,H,z+a*vz)}
 mat.color.setRGB(.75,.86,.92).multiplyScalar(.15+.91*U.day.value)
 g.setDrawRange(0,n);coord.needsUpdate=true
 }
})()

 const map=document.createElement('canvas');map.width=map.height=96
 const k=map.getContext('2d'),g=k.createRadialGradient(48,48,0,48,48,48)
 for(let [t,a] of [[0,1],[.09,.92],[.21,.34],[.49,.082],[1,0]])g.addColorStop(t,'rgba(255,255,255,'+a+')')
 k.fillStyle=g;k.fillRect(0,0,96,96)
 const halo=new T.CanvasTexture(map)
 for(let [x,z,s] of [[-108.8,-91.6,-1],[107.4,-90.7,1]]){
 const face=s>0?-1.77:1.75,rad=(a,r,h)=>V(x+r*Math.sin(a),1.4+h,z+r*Math.cos(a))
 const block=(c,a,r,h,w,H,d)=>box(c,...rad(a,r,h).toArray(),w,H,d,a)
 stack(x,z,1.49,1.265,1.24,.2,0x777368)
 stack(x,z,1.68,1.087,1.074,.21,0xada99d)
 stack(x,z,3.71,1.055,.861,3.98,white,48)
 stack(x,z,5.63,.88,1.059,.26,concrete)
 stack(x,z,5.795,1.5,1.5,.106,iron)
 stack(x,z,5.861,1.51,1.51,.045,0x676958)
 stack(x,z,6.265,.806,.806,.79,concrete)
 for(let h of [5.903,6.29,6.725])ring(x,z,h,1.459,.022,iron)
 for(let j=0;j<20;j++){
 const a=j*Math.PI/10
 pipe(iron,rad(a,1.46,4.4),rad(a,1.46,5.34),.023)
 if(j%2===0)pipe(iron,rad(a,.855,3.93),rad(a,1.419,4.36),.033)
 }
 for(let j=0;j<12;j++){
 const a=j*Math.PI/6
 pipe(coal,rad(a,.77,5.214),rad(a,.77,5.84),.027)
 const lens=new T.CylinderGeometry(.76,.76,.55,4,1,true,a,Math.PI/6)
 add(lens,Math.cos(a+.25)>.36?0x398478:Math.cos(a+.25)<-.39?0xb43329:0xc2ded8,x,6.936,z,glass)
 }
 stack(x,z,6.644,.836,.836,.083,iron)
 for(let h of [6.82,6.97,7.12])ring(x,z,h,.769,.012,iron)
 stack(x,z,7.23,.89,.891,.07,coal)
 add(new T.SphereGeometry(.863,32,12,0,Math.PI*2,0,Math.PI/2).scale(1,.39,1),iron,x,7.245,z)
 stack(x,z,7.625,.119,.09,.181,iron)
 stack(x,z,7.727,.171,.062,.105,coal)
 block(iron,face,.985,1.352,.863,2.1,.145)
 block(0x777d74,face,1.068,1.346,.77,1.966,.047)
 for(let h of [.48,1.32,2.21])block(coal,face,1.098,h,.732,.027,.023)
 for(let h of [.74,2])block(iron,face+.3,1.13,h,.15,.059,.059)
 block(0xb4a980,face-.23,1.164,1.3,.159,.044,.069)
 for(let h of [.065,.18,.293])block(0x908c7e,face,1.49-h,h*.5,1.08,h,.82-h)
 for(let j=0;j<8;j++){
 const a=j*Math.PI/4+.21
 if(Math.abs(a-(face+Math.PI*2)%(Math.PI*2))<.62)continue
 pipe(0x88867b,rad(a,1.14,.216),rad(a,1.14,.31),.042)}
 for(let a of [face-1.42,face+1.42]){
 const p=rad(a,2.1,0)
 stack(p.x,p.z,1.52,.203,.182,.239,0x67665f,10)
 stack(p.x,p.z,1.705,.101,.102,.21,iron,10)
 stack(p.x,p.z,1.823,.142,.133,.071,iron,10)
 }
 const p=quay12(x,z,4.25)
 physics.createCollider(RAPIER.ColliderDesc.cylinder(3.1,1.238).setTranslation(...p.toArray()))
 const lamp=new T.Mesh(new T.SphereGeometry(.293,14,9),new T.MeshBasicMaterial({toneMapped:false}))
 lamp.position.set(x,6.954,z);grp.add(lamp)
 const glow=new T.Sprite(new T.SpriteMaterial({map:halo,depthWrite:false,transparent:true,blending:T.AdditiveBlending,toneMapped:false}))
 glow.position.copy(lamp.position);grp.add(glow)
 lamps.push({lamp,glow,p:quay12(x,z,6.954),s})
 }
 m.onBeforeCompile=shader=>{
 shader.uniforms.patina37={value:library.grey_plaster[0]}
 shader.uniforms.rain37=U.wet
 shader.vertexShader='varying vec3 q37;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nq37=position;')
 shader.fragmentShader='varying vec3 q37; uniform sampler2D patina37; uniform float rain37;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec2 wall=vec2(q37.x+q37.z*.68,q37.y);
 float pore=texture2D(patina37,wall*.92).r;
 float marks=texture2D(patina37,wall*vec2(.78,.069)).r;
 float fade=smoothstep(1.43,2.52,q37.y+.62*(marks-.53));
 float drip=(1.-smoothstep(.21,.57,marks))*(1.-smoothstep(.13,1.3,abs(q37.y-5.67)));
 diffuseColor.rgb*=mix(vec3(.51,.46,.39),vec3(1.),fade)*(.75+.46*pore+.13*marks)*(1.-.26*drip-.23*rain37);`)
}


const surface=new T.Mesh(join37(parts),m)
 surface.castShadow=surface.receiveShadow=true;grp.add(surface)
 const panes=new T.Mesh(join37(glass),new T.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.61,roughness:.19,depthWrite:false,side:T.DoubleSide}))
 grp.add(panes)
 grp.position.copy(quay12(0,0));grp.rotation.y=Math.atan2(-dock12.u[1],dock12.u[0]);scene.add(grp)
 return t=>{
 spray38();const dark=1-U.day.value
 grp.visible=cam.position.distanceToSquared(grp.position)<1100*1100
 if(!grp.visible)return
 updateBreakwater53()
 m.emissive.setRGB(.043*dark,.039*dark,.031*dark)
 for(const {lamp,glow,p,s} of lamps){
 const d=cam.position.distanceTo(p),phase=t%6,on=s<0?(t%1<.36):(phase<.42||phase>1.14&&phase<1.56)
 const f=on?.24+dark*.76:0
 lamp.material.color.setRGB(.15+f*3,.13+f*2.35,.09+f*1.52)
 glow.material.color.setRGB(1,.79,.53);glow.material.opacity=f;glow.scale.setScalar(Math.min(14,3+d*.042));glow.visible=on
 }}
})()

