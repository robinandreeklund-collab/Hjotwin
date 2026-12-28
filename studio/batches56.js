// Pool opaque parts of stationary cars. Keep the original material, paint tint,
 // glass sorting, plates, collision roots, and the animated traffic hierarchy.
const garage56=(()=>{
 const parts=new Map(),vehicles=[]
 for(const root of parked){
 const model=root.children[0]
 if(!model||!root.setDistance)continue
 root.updateMatrixWorld(true)
 const items=[]
 model.traverse(o=>{
 const m=o.material
 if(!o.isMesh||!o.visible||m.transparent||!m.name||o.matrixWorld.determinant()<0)return
 let part=parts.get(o.geometry)
 if(!part){
 const paint=/^paint(_body)?$/.test(m.name)
 const mat=paint?m.clone():m
 if(paint)mat.color.set(0xffffff)
 part={g:o.geometry,mat,paint,cast:o.castShadow,capacity:0}
 parts.set(o.geometry,part)
 }
 part.capacity++
 items.push({o,part,transform:o.matrixWorld.clone(),color:m.color})
 })
 vehicles.push({root,model,items,near:false,sphere:new T.Box3().setFromObject(model).getBoundingSphere(new T.Sphere())})
 }
 const batches=[...parts.values()]
 for(const part of batches){
 const m=part.mesh=new T.InstancedMesh(part.g,part.mat,part.capacity)
 m.name='Parkering '+part.mat.name
 m.instanceMatrix.setUsage(T.DynamicDrawUsage)
 m.castShadow=part.cast;m.receiveShadow=true;m.count=0;m.visible=false;scene.add(m)
 }
 const visible=new T.Frustum(),matrix=new T.Matrix4(),mirror=new T.Sphere()
 let previous=false
 return function(optimized){
 cam.updateMatrixWorld()
 visible.setFromProjectionMatrix(matrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
 let change=previous!==optimized
 for(const car of vehicles){
 let near=optimized&&car.root.visible&&car.model.visible
 if(near&&!visible.intersectsSphere(car.sphere)){
 mirror.copy(car.sphere)
 mirror.center.y=2*water.position.y-mirror.center.y
 near=visible.intersectsSphere(mirror)
 }
 if(car.near!==near){car.near=near;change=true}
 }
 if(!change)return
 previous=optimized
 for(const part of batches)part.mesh.count=0
 for(const car of vehicles){
 for(const {o,part,transform,color} of car.items){
 o.visible=!car.near
 if(!car.near||!optimized)continue
 const m=part.mesh
 m.setMatrixAt(m.count,transform)
 if(part.paint)m.setColorAt(m.count,color)
 m.count++
 }}
 for(const {mesh:m} of batches){
 m.visible=m.count>0
 if(!m.visible)continue
 m.instanceMatrix.needsUpdate=true
 if(m.instanceColor)m.instanceColor.needsUpdate=true
 m.computeBoundingSphere()
 }
 }
})()
// Preserve silhouettes and all terrain anchors. Keep the centre and three staggered branches at long range.
const forest56=(()=>{
 const tiles=tiles9.find(t=>t.source===crowns).root
 const layers=[],mat=new T.Matrix4(),tint=C(0)
 for(const full of tiles.children){
 const selected=[]
 full.userData.ids9.forEach((id,j)=>{if([0,2,4,6].includes(id%7))selected.push(j)})
 if(!selected.length)continue
 const low=new T.InstancedMesh(full.geometry,full.material,selected.length)
 low.name='Avlägsna trädkronor'
 selected.forEach((id,k)=>{
 full.getMatrixAt(id,mat)
 mat.scale(V(1.11,1.035,1.11))
 low.setMatrixAt(k,mat)
 full.getColorAt(id,tint);low.setColorAt(k,tint)
 })
 low.castShadow=low.receiveShadow=true;low.visible=false;low.computeBoundingSphere();scene.add(low)
 layers.push({full,low})
 }
 return enabled=>{
 for(const {full,low} of layers){
 const far=enabled&&walk&&full.visible&&full.boundingSphere.distanceToPoint(cam.position)>(low.visible?182:212)
 low.visible=far&&tiles.visible
 if(far)full.visible=false
 }
 }
})()
let optimize56=true
function detail56(){
 garage56(optimize56);forest56(optimize56)
}
