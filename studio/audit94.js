window.angle94=(a,p=-.17,d=2.23)=>{if(fp)changeView();yaw=chair94.facing+a;pitch=p;dist=d}
window.profile94=()=>{
 const model=hero.root.children[0],local=b=>hero.root.worldToLocal(b.getWorldPosition(V()))
 const data={}
 hero.root.updateMatrixWorld(true)
 for(const name of ['hips','head','thigh_L','calf_L','foot_L','toe_L','forearm_L','hand_L'])data[name]=local(model.getObjectByName(name)).toArray().map(n=>+n.toFixed(3))
 let low=5,seam=5
 model.traverse(o=>{
 if(!o.isSkinnedMesh)return
 o.skeleton.update()
 const p=V(),mx=hero.root.matrixWorld.clone().invert().multiply(o.matrixWorld)
 for(let i=0;i<o.geometry.attributes.position.count;i++){
 o.getVertexPosition(i,p).applyMatrix4(mx)
 if(p.z<-.206&&Math.abs(p.x)<.22)seam=Math.min(seam,p.y)
 low=Math.min(low,p.y)
 }})
 return {seat89,fp,position:local12(walker),data,low,seam,chair:chair94?.anchor.y-walker.y,eye:cam.position.y-walker.y}
}
