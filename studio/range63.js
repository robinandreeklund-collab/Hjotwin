// Keep structural surfaces; only thin out subpixel ornament on distant facades.
// These are temporary render indices, never used by floor, collision or shop rays.
const farDetail63=(()=>{
 const entries=[],levels=[.32,.68],ab=V(),ac=V(),a=V(),bound=new T.Sphere()
 function prepare(o){
 const g=o.geometry,p=g.attributes.position
 if(!p||g.groups.length||!p.count||o.isInstancedMesh||o.isSkinnedMesh)return
 if(!g.boundingSphere)g.computeBoundingSphere()
 const idx=g.index?.array,n=idx?.length||p.count
 if(n<36||n>900000)return
 let slices=levels.map(()=>[]),big=0
 for(let j=0;j<n;j+=3){
 const ia=idx?idx[j]:j,ib=idx?idx[j+1]:j+1,ic=idx?idx[j+2]:j+2
 a.fromBufferAttribute(p,ia);ab.fromBufferAttribute(p,ib).sub(a);ac.fromBufferAttribute(p,ic).sub(a)
 const l=Math.max(ab.lengthSq(),ac.lengthSq(),ab.distanceToSquared(ac))
 big=Math.max(big,l)
 for(let t=0;t<2;t++)if(l>=levels[t]**2)slices[t].push(ia,ib,ic)
 }
 const geos=slices.map(q=>{
 if(q.length>.82*n)return g
 if(q.length===0)return null
 const h=new T.BufferGeometry()
 for(const key in g.attributes)h.setAttribute(key,g.attributes[key])
 h.setIndex(q);h.boundingSphere=g.boundingSphere;h.boundingBox=g.boundingBox
 return h
 })
 if(geos.some(x=>x!==g))entries.push({o,g,geos})
 }
 for(const o of scene.children)if(o.userData.facade25&&!o.userData.flowers50)prepare(o)
 for(const {root} of facadeTiles25)for(const o of root.children)prepare(o)
 const restore=[]
 return {
 set(){
 const screen=2*Math.tan(cam.fov*Math.PI/360)/Math.max(540,canvas.height)
 for(const entry of entries){
 const {o,g,geos}=entry
 if(!o.visible||o.geometry!==g)continue
 bound.copy(g.boundingSphere).applyMatrix4(o.matrixWorld)
 const d=bound.distanceToPoint(cam.position)
 if(d<155||d*screen<.22)continue
 const h=geos[d>295&&d*screen>.46?1:0]
 if(h===g)continue
 if(h)o.geometry=h;else o.visible=false
 restore.push(entry)
 }},
 reset(){for(const {o,g} of restore){o.geometry=g;o.visible=true}restore.length=0},entries
 }
})()

// The character bounds include limbs in every phase of the walk cycle.
const people60=[]
scene.traverse(o=>{if(o.userData.body60)people60.push(o)})
const walkingVolume60=new T.Sphere(V(),1.86),frustum60=new T.Frustum(),projection60=new T.Matrix4()
function cullPeople60(list,mirror){
 if(!mirror){
 cam.updateMatrixWorld()
 frustum60.setFromProjectionMatrix(projection60.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
 }
 for(const body of people60){
 if(!body.visible||!body.parent.visible)continue
 body.getWorldPosition(walkingVolume60.center)
 walkingVolume60.center.y+=.88
 if(mirror?walkingVolume60.center.distanceToSquared(cam.position)>42*42:!frustum60.intersectsSphere(walkingVolume60)){
 list.push(body);body.visible=false
 }
 }
}
// Subpixel details and mirror-only visibility. Each pass restores the original flags.
const simplify60=(()=>{
 const candidates=scene.children.filter(o=>o.isMesh&&o!==water&&o!==sky&&o.frustumCulled&&!o.isSkinnedMesh)
 const lists=[[],[]],sphere=new T.Sphere(),center=new T.Vector3()
 function hide(mirror){
 const list=lists[+mirror],eye=cam.position
 cullPeople60(list,mirror)
 const [x,z]=local12(eye)
 const beach=mirror&&x< -121&&x> -223&&z>=94&&z<135
 const unit=2*Math.tan(cam.fov*Math.PI/360)/(mirror?768:canvas.height)
 const {o:[a,b],u:[c,d]}=dock12
 for(const o of candidates){
 if(!o.visible||!o.parent)continue
 const box=o.isInstancedMesh?o:o.geometry
 if(!box.boundingSphere)box.computeBoundingSphere()
 sphere.copy(box.boundingSphere).applyMatrix4(o.matrixWorld)
 const p=sphere.center,r=sphere.radius
 const sq=p.distanceToSquared(eye)
 if(sq<(r+12)**2)continue
 const far=Math.sqrt(sq)-r
 const tiny=r<far*unit*(mirror?7:2.1)
 const detail=far>(mirror?79:135)&&r<(mirror?6:2.3)
 const behind=beach&&(p.z-b)*c-(p.x-a)*d-r>Math.max(112,z+4)
 if(tiny||detail||behind){list.push(o);o.visible=false}
 }
 }
 function restore(mirror){const list=lists[+mirror];for(const o of list)o.visible=true;list.length=0}
 return {hide,restore}
})()
const drawBase60=draw
draw=function(){
 if(!walk||frames<2)return drawBase60()

 farDetail63.set();simplify60.hide(false)
 try{return drawBase60()}finally{simplify60.restore(false);farDetail63.reset()}
}
