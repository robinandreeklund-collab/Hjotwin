// Reduce reflected detail only. No changes to the main view, ray tests or input.
const reflection80=(()=>{
 const entries=[],held=[],parkedLOD=[],savedGeometry=[]
 const sphere=new T.Sphere()
 for(const {root,source} of tiles9){
  if(source===objects.Terrang||source===objects.Byggnader||source===objects.Tak)continue
  for(const o of root.children){
    const bounds=o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere
    if(bounds)entries.push({o,bounds,decor:source.userData.facade25||source.userData.bank50||source===detailRoot,trees:source===crowns||source===trunks})
  }
 }
 function lower(){
  for(const o of parked){
   if(!o.visible||o.children.length<2||!o.children[0].visible||o.children[1].visible||o.position.distanceToSquared(cam.position)<14**2)continue
   o.children[0].visible=false;o.children[1].visible=true;parkedLOD.push(o)
  }
  for(const {o,g,geos} of farDetail63.entries){
   if(!o.visible||!o.parent.visible||o.geometry!==g)continue
   const gap=sphere.copy(g.boundingSphere).applyMatrix4(o.matrixWorld).distanceToPoint(cam.position)
   if(gap<63)continue
   const h=geos[gap>126?1:0]
   if(h===g)continue
   if(h){savedGeometry.push([o,g]);o.geometry=h}
   else{held.push(o);o.visible=false}
  }
  for(const {o,bounds,decor,trees} of entries){
    if(!o.visible||!o.parent.visible)continue
    const d=sphere.copy(bounds).applyMatrix4(o.matrixWorld).distanceToPoint(cam.position)
    if(d<(trees?690:decor?210:460))continue
    held.push(o);o.visible=false
  }
 }
 function restore(){
   for(const o of parkedLOD){o.children[0].visible=true;o.children[1].visible=false}
   for(const o of held)o.visible=true
   for(const [o,g] of savedGeometry)o.geometry=g
   savedGeometry.length=held.length=parkedLOD.length=0
 }
 return {lower,restore}
})()
