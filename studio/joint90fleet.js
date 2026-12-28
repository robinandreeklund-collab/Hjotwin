const glass59=(()=>{
 const cv=document.createElement('canvas');cv.width=cv.height=128
 const ctx=cv.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
 for(const [x,a] of [[0,1],[.045,.95],[.10,.42],[.25,.134],[.49,.045],[1,0]])g.addColorStop(x,'rgba(255,255,255,'+a+')')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 const tex=new T.CanvasTexture(cv)
 return (model,root)=>{
 model.updateMatrixWorld(true)
 const lamps=[]
 model.traverse(o=>{
 if(!o.isMesh||!o.material.name.includes('light_front'))return
 const v=o.geometry.attributes.position
 for(const sign of [-1,1]){
 let n=0,z=-10
 const p=V()
 for(let j=0;j<v.count;j++){
 const q=V().fromBufferAttribute(v,j).applyMatrix4(o.matrixWorld)
 if(sign*q.x<.3)continue
 p.add(q);n++;z=Math.max(z,q.z)
 }
 if(!n)continue
 p.divideScalar(n);p.z=z+.042
 const m=new T.SpriteMaterial({map:tex,color:0xfff4db,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const s=new T.Sprite(m)
 s.position.copy(p);root.add(s);lamps.push(s)
 }
 })
 root.lens59=lamps
 }
})()
function placeCar15(m,p,d){
 const side=V(d.z,0,-d.x)
 function height(x,z){
  const q=p.clone().addScaledVector(side,x).addScaledVector(d,z)
  ray.set(V(q.x,95,q.z),V(0,-1,0));ray.far=120;ray.firstHitOnly=true
  const [a52,b52]=local12(q)
 if(a52> -238&&a52< -199&&b52>240&&b52<246.2)return floor(q.x,q.z)
 if(a52>=109.88&&a52<=193.8&&b52>=kerb52(a52)&&b52<=218.31)return highway52(a52,b52)
 return ray.intersectObject(objects.Vagar,false)[0]?.point.y??floor(q.x,q.z)
 }
 const a=height(-.78,1.34),b=height(.78,1.34),c=height(-.78,-1.34),e=height(.78,-1.34)
 if(Math.min(a,b,c,e)<0||Math.max(a,b,c,e)-Math.min(a,b,c,e)>.61)return false
 m.position.copy(p);m.position.y=(a+b+c+e)*.25-.008
 m.rotation.set(-Math.atan2(a+b-c-e,5.36),Math.atan2(d.x,d.z),Math.atan2(b+e-a-c,3.12),'YXZ')
 return true
}
function carShadow15(){
 if(carShadow15.mat)return carShadow15.mat
 const c=document.createElement('canvas');c.width=128;c.height=256
 const g=c.getContext('2d')
 g.filter='blur(8px)';g.fillStyle='rgba(8,6,5,.82)';g.fillRect(22,35,84,187)
 g.filter='blur(3px)';g.fillStyle='rgba(6,5,4,.93)'
 for(const x of [30,98])for(const y of [71,185])g.fillRect(x-8,y-10,16,20)
 return carShadow15.mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3})
}
const farCache15=new Map(),paintFar15=new T.MeshStandardMaterial({vertexColors:true,roughness:.48,metalness:.22,side:T.DoubleSide})
function distantCar15(id,color){
 const key=id+color
 if(farCache15.has(key))return farCache15.get(key).clone()
 const source=cast15[id+'-far'].scene
 source.updateMatrixWorld(true)
 const xyz=[],rgb=[],normals=[],v=V()
 source.traverse(o=>{
  if(!o.isMesh)return
  const g=o.geometry,idx=g.index,attr=g.attributes,m=o.material
  const c=/^paint(_body)?$/.test(m.name)?C(color):m.name.includes('glass')?C(0x263344):m.color
  const nm=new T.Matrix3().getNormalMatrix(o.matrixWorld)
  for(let i=0;i<(idx?idx.count:attr.position.count);i++){
   const j=idx?idx.getX(i):i
   v.fromBufferAttribute(attr.position,j).applyMatrix4(o.matrixWorld);xyz.push(v.x,v.y,v.z)
   v.fromBufferAttribute(attr.normal,j).applyMatrix3(nm).normalize();normals.push(v.x,v.y,v.z)
   rgb.push(c.r,c.g,c.b)
  }
 })
 const g=new T.BufferGeometry()
 for(const [name,arr] of [['position',xyz],['color',rgb],['normal',normals]])g.setAttribute(name,new T.Float32BufferAttribute(arr,3))
 const mesh=new T.Mesh(g,paintFar15);mesh.receiveShadow=true;farCache15.set(key,mesh)
 return mesh.clone()
}

import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
// Fictional plates, a single atlas and cached bumper depth per vehicle type.
const plate48=(()=>{
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=2048;c.height=1024
 for(let i=0;i<64;i++){
 const x=(i%8)*256,y=Math.floor(i/8)*128
 g.fillStyle='#242626';g.fillRect(x,y+33,256,62)
 g.fillStyle='#f8f6ec';g.fillRect(x+4,y+37,248,54)
 g.fillStyle='#244e95';g.fillRect(x+4,y+37,26,54)
 g.fillStyle='#fff';g.font='bold 17px Arial';g.fillText('S',x+11,y+83)
 g.fillStyle='#e6c430';for(let j=0;j<10;j++)g.fillRect(x+16+7*Math.cos(j*.628),y+51+7*Math.sin(j*.628),2,2)
 g.font='bold 47px Arial';g.fillStyle='#182127'
 g.fillText(['HJO','VAG','HJN','VTR','HKJ','BOD','GUL','SKB'][i%8]+' '+(123+i*13),x+38,y+81,206)}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const m=new T.MeshStandardMaterial({map,roughness:.5}),cache=new Map()
 return (id,model,i)=>{
 if(!cache.has(id)){
 const faces=[],test=new T.Raycaster()
 model.updateMatrixWorld(true)
 for(let sign of [-1,1]){
 const y=sign>0?.453:id==='delivery-van'?.477:.563
 let depth=0
 for(let x of [-.225,0,.225])for(let dy of [-.043,.043]){
 test.set(V(x,y+dy,sign*4),V(0,0,-sign))
 const h=test.intersectObject(model,true)[0]
 if(h)depth=Math.max(depth,sign*h.point.z)}
 if(depth>1.3)faces.push(new T.PlaneGeometry(.526,.125).rotateY(sign>0?0:Math.PI).translate(0,y,sign*(depth+.009)))}
 cache.set(id,faces.length?mergeGeometries(faces):null)}
 const base=cache.get(id);if(!base)return
 const geo=base.clone(),uv=geo.attributes.uv
 for(let k=0;k<uv.count;k++)uv.setXY(k,((i%8)+uv.getX(k))/8,1-(Math.floor(i%64/8)+.74-.48*uv.getY(k))/8)
 const obj=new T.Mesh(geo,m);obj.receiveShadow=true;model.add(obj)}
})()

let serial15=0
function wagon(color,moving=false,variant=null){
 const n48=serial15++,id=cars15[variant??[0,1,2,1,0,3,1,2,0][n48%9]],model=cast15[id].scene.clone(),root=new T.Group(),wheels=[],lights=[]
 model.traverse(o=>{
  if(/^wheel_[FR][LR]$/i.test(o.name))wheels.push(o)
  if(!o.isMesh)return
  o.receiveShadow=true;o.castShadow=!moving&&o.material.name.includes('paint')
  const m=o.material,n=m.name
  if(/^paint(_body)?$/.test(n)){o.material=m.clone();o.material.color.set(color)}
  if(/glass/.test(n)&&!n.includes('mirror')){m.transmission=0;m.transparent=true;m.opacity=.76;m.color.set(0x46525b);m.roughness=.16;m.depthWrite=false;m.side=T.FrontSide}
  if(moving&&/light_front|lamp_red|light_rear/.test(n)){
   o.material=m.clone();o.material.emissive.set(n.includes('front')?0xffeed9:0xff1709)
   lights.push(o.material)
  }
 })
 if(moving)glass59(model,root);plate48(id,model,n48);root.add(model)
 const far=distantCar15(id,color);root.add(far)
 root.setDistance=d=>{model.visible=d<29*29;far.visible=!model.visible}
 const shade=new T.Mesh(new T.PlaneGeometry(3.12,6.45),carShadow15());shade.rotation.x=-Math.PI/2;shade.position.y=.033;root.add(shade)
 root.drive=(travel,steer,stop)=>{root.brake59=stop;
  for(const w of wheels){w.rotation.order='YXZ';w.rotation.x=travel/Math.max(.25,Math.abs(w.position.y));if(w.name.includes('_F'))w.rotation.y=steer}
  for(const m of lights)m.emissiveIntensity=m.name.includes('front')?.26+(1-U.day.value)*5:stop?1.7:.12+(1-U.day.value)*.73
 }
 return root
}
const parked=[],carGeo=objects.Bilar.geometry.attributes.position
objects.Bilar.visible=false
for(let i=0;i+15<carGeo.count;i+=3){
 const a=V().fromBufferAttribute(carGeo,i),b=V().fromBufferAttribute(carGeo,i+6),c=V().fromBufferAttribute(carGeo,i+12)
 if(Math.abs(a.distanceTo(b)-4)>.03||Math.abs(c.distanceTo(b)-1.78)>.03||Math.abs(a.y-c.y)>.01)continue
 const d=b.clone().sub(a).normalize(),center=a.clone().lerp(c,.5)
 i+=93
 if(a.y<0||onSquare(center.x,center.z)||parked.some(o=>o.position.distanceToSquared(center)<2.1))continue
 const model=wagon([0xb4b7bc,0x35414b,0x384652,0x8e291c,0xddd8cd,0x1d3650,0xedece4][parked.length%7])
 if(!placeCar15(model,center,d))continue
 scene.add(model);parked.push(model)
}
// Body centres from the 2026 orthophoto. Keep other districts' vehicle and plate sequence untouched.
{
 const start90=serial15
 const layout90=[[1214.49,8.52,0xe5e4d9,0],[1219.86,8.72,0x76232b,1],[1239.52,8.51,0xe8e5dc,3],[1244.84,8.49,0x2a3036,1],[1251.45,8.42,0x8d9da1,0],[1261.77,8.62,0xeeeae0,3],[1269.54,8.98,0xb32f29,1],[1277.66,9.78,0xb42b27,2]]
 const camMat=new T.MeshBasicMaterial({side:T.DoubleSide})
 for(const [x,d,color,id] of layout90){
 const p=world90(x,d)
 p.y=floor(p.x,p.z)
 if(parked.some(q=>q.position.distanceToSquared(p)<15))continue
 const m=wagon(color,false,id),model=m.children[0]
 const bb=new T.Box3().setFromObject(model,true),mid=bb.getCenter(V()),size=bb.getSize(V())
 const heading=world90(x+1,d+(lip90(x+1)-lip90(x-1))*.5).sub(world90(x,d)).normalize()
 const yaw=Math.atan2(heading.x,heading.z)
 const h=(dx,dz)=>floor(p.x+dx*heading.z+dz*heading.x,p.z-dx*heading.x+dz*heading.z)
 const L=1.36,W=.788
 const A=h(-W,L),B=h(W,L),C=h(-W,-L),D=h(W,-L)
 m.position.copy(p);m.position.y=(A+B+C+D)*.25-.008
 m.rotation.set(-Math.atan2(A+B-C-D,4*L),yaw,Math.atan2(B+D-A-C,4*W),'YXZ')
 m.updateMatrixWorld(true)
 const wheels=[]
 model.traverse(o=>{if(/^wheel_[FR][LR]$/i.test(o.name))wheels.push(o)})
 if(wheels.length){
 const dy=o=>{const box=new T.Box3().setFromObject(o,true),c=box.getCenter(V());return floor(c.x,c.z)-.005-box.min.y}
 m.position.y+=wheels.reduce((v,o)=>v+dy(o),0)/wheels.length
 m.updateMatrixWorld(true)
 for(const o of wheels){const q=o.getWorldPosition(V());q.y+=cl(dy(o),-.063,.063);o.position.copy(o.parent.worldToLocal(q))}
 }
 m.updateMatrixWorld(true);parked.push(m);scene.add(m)
 const at=mid.clone().applyMatrix4(m.matrixWorld)
 const w=Math.max(1.74,size.x-.122),l=size.z-.053
 physics.createCollider(RAPIER.ColliderDesc.cuboid(w/2,size.y*.5,l/2).setTranslation(at.x,at.y,at.z).setRotation(m.quaternion))
 const box=new T.BoxGeometry(w+.115,size.y+.11,l+.13).translate(mid.x,mid.y+.043,mid.z).applyMatrix4(m.matrixWorld)
 const proxy=new T.Mesh(box,camMat);proxy.name='Strandpromenaden · parkerad bil';proxy.updateMatrixWorld(true);cameraWalls79.push(proxy)
 }
 serial15=start90
}
function parkFrame(){for(const o of parked){const d=o.position.distanceToSquared(cam.position);o.visible=d<(walk?145**2:375**2);if(o.visible)o.setDistance(d)}}
