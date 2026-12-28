// Hjo kyrka, way/612639812. Local X follows the nave, +Z faces the square.
const squareFrame=await (async()=>{
const stone=0x9f998d,white=0xf5eedc,trim=0xdcd6c8,bronze=0x303435,patina=0x4c706a,slate=0x343b43,gold=0xd9b36b
const hands=[];const root=new T.Group(),batch=new Map(),pi=Math.PI
root.position.set(-352.9,floor(-355,-15.1),-31.05);root.rotation.y=-.131;scene.add(root)
const add=(m,g,x,y,z,angle=0)=>{if(g.index)g=g.toNonIndexed();g.rotateY(angle).translate(x,y,z);if(!batch.has(m))batch.set(m,[]);batch.get(m).push(g)}
const box=(m,x,y,z,w,h,d)=>add(m,new T.BoxGeometry(w,h,d),x,y,z)
const drum=(m,x,y,z,b,t,h,n=48)=>add(m,new T.CylinderGeometry(t,b,h,n),x,y,z,n===4?pi/4:0)
const tower=12.1
box(white,0,4.2,0,25.25,10.3,18.86)
box(stone,0,-.26,0,25.44,1.66,19)
box(white,0,3,-12.35,7.35,8,6.17)
box(patina,0,7.12,-12.35,7.88,.28,6.68)
for(const s of [-1,1]){
 drum(white,s*8.8,4,0,6.83,6.83,9.85)
 drum(stone,s*8.8,-.25,0,6.94,6.94,1.68)
 drum(trim,s*8.8,8.94,0,7.05,7.16,.5)
 drum(patina,s*8.8,10.56,0,7.25,.04,2.77)
 for(let row=0;row<20;row++)for(const f of [-1,1])box(trim,s*12.44,.8+row*.43,f*9.24,.63,.39,.62)
}
for(const [y,w,h] of [[8.9,25.6,.18],[9.18,26,.36],[9.44,26.35,.17]])box(trim,0,y,0,w,h,w-6.28)
const hip=(y,a,b)=>[[-a,y,b],[a,y,b],[a,y,-b],[-a,y,-b]]
const lo=hip(9.49,13.3,10.1),hi=hip(12.81,6,.02),v=[]
for(let j=0;j<4;j++){const k=(j+1)%4;v.push(...lo[j],...lo[k],...hi[k],...lo[j],...hi[k],...hi[j])}
const roof=new T.BufferGeometry();roof.setAttribute('position',new T.Float32BufferAttribute(v,3));roof.computeVertexNormals();roof.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(48),2));add(patina,roof,0,0,0)
function face(angle,x,z){
const b=(m,u,y,w,h,d,offset=0,tilt=0)=>add(m,new T.BoxGeometry(w,h,d).rotateZ(tilt),x+u*Math.cos(angle)+offset*Math.sin(angle),y,z-u*Math.sin(angle)+offset*Math.cos(angle),angle)
const disc=(m,y,r,o)=>add(m,new T.CircleGeometry(r,48),x+o*Math.sin(angle),y,z+o*Math.cos(angle),angle)
return {b,disc}}
for(const s of [-1,1])for(const x of [-10.05,-5.95,5.95,10.05]){
 const {b,disc}=face(s===1?0:pi,x,9.44*s)
 for(const [m,w,o] of [[trim,1.23,.055],[bronze,1.06,.105],[0x40525b,.95,.14]]){
 disc(m,6.38,w,o);b(m,0,4.18,2*w,4.42,.022,o)}
 for(let i=-2;i<=2;i++)b(bronze,i*.34,4.56,.046,4.97,.06,.18)
 for(let i=0;i<9;i++)b(bronze,0,2.21+i*.51,2,.043,.05,.19)
 b(stone,0,1.92,2.47,.16,.46)
}
box(white,0,10.5,tower,7,23,7)
box(stone,0,-.24,tower,7.24,1.55,7.24)
for(const [y,w,h,m] of [[8.94,7.33,.23,trim],[9.18,7.52,.17,slate],[12.52,7.42,.3,trim],[12.86,7.86,.34,white],[13.17,7.46,.14,slate],[13.9,7.24,.13,slate],[21.98,7.52,.3,trim],[22.29,7.89,.38,white],[22.54,8.08,.17,slate]])box(m,0,y,tower,w,h,w)
for(let i=0;i<4;i++){
 let a=i*pi/2
 const {b,disc}=face(a,3.5*Math.sin(a),tower+3.5*Math.cos(a))
 for(let j=0;j<44;j++)for(const s of [-1,1])b(j%2?trim:stone,(3.29-j%2*.055)*s,.82+j*.48,.53+j%2*.13,.43,.15)
 for(let j=-5;j<=5;j++)for(const y of [12.26,21.69])b(trim,.61*j,y,.22,.33,.31)
 b(stone,0,15.77,1.96,3.72,.24)
 b(0x1e2224,0,15.7,1.54,3.6,.08,.14)
 for(let j=0;j<22;j++)b(slate,0,14.06+j*.155,1.47,.066,.132,.2)
 b(trim,0,17.63,2.28,.34,.47);b(slate,0,17.86,2.47,.11,.48)
 disc(bronze,19.91,.96,.08);disc(0xfaf1d9,19.91,.81,.11)
 for(let j=0;j<12;j++){const t=j*pi/6;b(bronze,.65*Math.sin(t),19.91+.65*Math.cos(t),.086,.22,.04,.155,-t)}
 for(const minute of [true,false]){
 const arm=new T.Mesh(new T.BoxGeometry(.061,minute?.74:.55,.052).translate(0,minute?.27:.17,0),new T.MeshStandardMaterial({color:bronze}))
 const dial=new T.Group();dial.position.set(3.71*Math.sin(a),19.91,tower+3.71*Math.cos(a));dial.rotation.y=a;root.add(dial);dial.add(arm);hands.push({arm,minute})
 }
 b(bronze,0,25.9,1.7,2.27,.1,-1.69)
 for(const s of [-1,1])b(0x505054,s*1.28,26.15,.22,2.68,.22,-1.8)
 disc(slate,23.38,.49,-.13)
}
for(const [y,b,t,h,n] of [[23.46,5.57,4.04,1.9,4],[24.57,4.1,2.8,.4,4],[26,2.56,2.2,2.7,4],[27.49,2.83,2.54,.35,4],[28.12,2.56,1.95,.96,8],[32.5,1.96,.07,7.86,8]])drum(slate,0,y,tower,b,t,h,n)
drum(gold,0,36.73,tower,.085,.057,1.8);box(gold,0,37.1,tower,.96,.113,.11)
box(stone,0,10.69,15.66,3.94,1.24,.17)
box(trim,0,2.73,15.76,3.5,4.73,.41)
box(0x293d39,0,2.56,16,2.67,4.16,.2)
for(let j=-5;j<=5;j++)box(bronze,j*.239,2.53,16.12,.025,4.09,.05)
for(let j=0;j<4;j++)box(stone,0,.4-.14*j,16.15+j*.32,3.85+.22*j,.32,.5)
for(const [m,list] of batch){
 const geom=mergeGeometries(list)
 const metal=[bronze,patina,slate,gold].includes(m)
 const mat=new T.MeshStandardMaterial({color:m,metalness:metal?.43:.02,roughness:metal?.47:.9,side:T.DoubleSide})
 if(m===white||m===trim||m===stone){
 const coords=geom.attributes.position,ns=geom.attributes.normal,uv=geom.attributes.uv
 for(let j=0;j<coords.count;j++)uv.setXY(j,(Math.abs(ns.getX(j))>.65?coords.getZ(j):coords.getX(j))/4.3,coords.getY(j)/4.3)
 mat.normalMap=library.grey_plaster[1];mat.normalScale.set(.27,.27);mat.roughnessMap=library.grey_plaster[2]
 mat.onBeforeCompile=s=>{s.uniforms.plaster={value:library.grey_plaster[0]};s.fragmentShader='uniform sampler2D plaster;\n'+s.fragmentShader.replace('#include <map_fragment>','diffuseColor.rgb*=.79+.58*texture2D(plaster,vNormalMapUv).r;')}
 }
 const obj=new T.Mesh(geom,mat);obj.receiveShadow=obj.castShadow=true;root.add(obj)
}
for(const [x,z,w,d] of [[0,0,25.25,18.86],[0,tower,7,7],[0,-12.35,7.35,6.17],[0,16.66,4,1.77]]){
 const p=root.localToWorld(V(x,4,z))
 physics.createCollider(RAPIER.ColliderDesc.cuboid(w/2,5,d/2).setTranslation(p.x,p.y,p.z).setRotation(root.quaternion))
}
for(const x of [-8.8,8.8]){
 const p=root.localToWorld(V(x,4,0));physics.createCollider(RAPIER.ColliderDesc.cylinder(5,6.83).setTranslation(p.x,p.y,p.z))
}
return ()=>{for(const {arm,minute} of hands)arm.rotation.z=-tau*Number($("time").value)/(minute?60:720)}
})()
