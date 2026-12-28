// The closed slabs in Vallgården and Vågen are opaque. An object can be dropped only
// when its complete world bounds project inside a single solid wall.
{
 const assets=[],walls=[],blocked=[],save=[],tmp=new T.Box3(),dir=V()
 const last=V(0,-9999,0),look=V(),delta=V(),frustum=new T.Frustum(),vp=new T.Matrix4()
 const plane=(a,b,c,mid)=>{
 const p=new T.Plane().setFromCoplanarPoints(a,b,c)
 if(p.distanceToPoint(mid)<0)p.negate()
 return p
 }
 function prepare(){
 const bins=new Map()
 scene.traverse(o=>{
 if(!o.isMesh||o.isSkinnedMesh||o.children.length||o===sky||o===water||!o.frustumCulled||o.material?.isShaderMaterial)return
 const g=o.isInstancedMesh?o:o.geometry
 if(!g.boundingSphere)g.computeBoundingSphere()
 if(!g.boundingSphere||g.boundingSphere.radius>390||g.boundingSphere.radius<.025)return
 if(!g.boundingBox)g.computeBoundingBox()
 if(!g.boundingBox||g.boundingBox.isEmpty())return
 tmp.copy(g.boundingBox).applyMatrix4(o.matrixWorld)
 const c=tmp.getCenter(V()),d=g.boundingSphere.radius
 if(tmp.max.y>53||!Number.isFinite(c.x))return
 const id=d>48?o.uuid:[Math.floor(c.x/37),Math.floor(c.z/37),Math.floor(c.y/12),d>9?1:0].join(',')
 if(!bins.has(id))bins.set(id,{box:new T.Box3(),records:[]})
 const b=bins.get(id);b.box.union(tmp)
 b.records.push({obj:o,geo:g,mat:o.matrixWorld.clone(),version:o.instanceMatrix?.version})

 })
 assets.push(...bins.values())
 }
 function volume(a,b,y,h,eye){
 const mid=a.clone().lerp(b,.5);mid.y=(y+h)/2
 const dx=mid.x-eye.x,dz=mid.z-eye.z
 if(dx*dx+dz*dz>78*78||dir.dot(delta.subVectors(mid,eye))< -mid.distanceTo(a))return
 const A=a.clone().setY(y+.253),B=b.clone().setY(y+.253),C=b.clone().setY(h-.253),D=a.clone().setY(h-.253)
 const front=new T.Plane().setFromCoplanarPoints(A,B,C)
 if(front.distanceToPoint(eye)>0)front.negate()
 if(front.distanceToPoint(eye)>-.48)return
 walls.push([front,plane(eye,B,C,mid),plane(eye,D,A,mid),plane(eye,A,B,mid),plane(eye,C,D,mid)])
 }
 // Interiors of opaque blocks modelled in town87duvan54, including the setback
 // behind the retail space. Do not mask the glazing or bridge the two courtyards.
 const sealed88=[
 [63.30,168.12,97.25,168.12,9.22,.04,12.10],
 [66.36,187.8,74.10,187.8,19.68,.04,12.1],
 [86.45,187.8,97.25,187.8,19.68,.04,12.1],
 [63.26,198.61,72.43,198.61,4.68,.04,13.76],
 [72.45,203.39,94.44,203.39,9.46,.04,13.76],
 [63.91,193.9,69.94,193.9,3.35,.04,13.76],
 [90.09,193.9,96.12,193.9,3.35,.04,13.76]]
 let shop88=false
 function faces(eye){
 walls.length=0
 for(const [x,z,X,Z,D,Y,E] of shop88?sealed88:[[495.45, 360.83, 547.49, 369.75, 12.148, 7.004, 13.114], [484.547, 359.901, 496.122, 361.518, 11.347, 6.972, 13.093], [486.411, 350.539, 504.39, 352.231, 13.648, 7.297, 10.691], [503.36, 325.85, 502.19, 351.351, 9.362, 7.279, 10.313], [514.695, 351.441, 515.76, 326.723, 4.306, 7.087, 9.886], [507.405, 326.78, 540.68, 327.96, 12.974, 7.118, 10.469], [504.28, 299.84, 503.75, 314.56, 11.446, 6.823, 10.136], [518.191, 314.073, 518.933, 297.412, 4.224, 7.055, 9.968], [509.125, 297.584, 541.9, 298.35, 12.56, 6.751, 13.002], [535.79, 355.237, 547.74, 357.258, 19.569, 7.119, 10.41], [547.612, 368.932, 549.61, 357.269, 6.282, 7.234, 10.29], [556.19, 349.66, 556.42, 339.86, 9.571, 7.127, 10.17]]){
 const a=quay12(x,z),b=quay12(X,Z),v=b.clone().sub(a).normalize()
 const step=V(v.z,0,-v.x).multiplyScalar(D)
 a.addScaledVector(v,.27);b.addScaledVector(v,-.27)
 const c=a.clone().add(step),d=b.clone().add(step)
 a.lerp(c,.25/D);b.lerp(d,.25/D);c.lerp(a,.25/(D-.25));d.lerp(b,.25/(D-.25))
 volume(a,b,Y,E,eye);volume(c,d,Y,E,eye)
 volume(a,c,Y,E,eye);volume(b,d,Y,E,eye)
 }
 }
 function hides(box,ps){
 const l=box.min,h=box.max
 for(let j=0;j<5;j++){
 const p=ps[j],{x,y,z}=p.normal
 if(x*(x<0?h.x:l.x)+y*(y<0?h.y:l.y)+z*(z<0?h.z:l.z)+p.constant<.12)return false
 }
 return true
 }
 function refresh(){
 if(!assets.length)prepare()
 blocked.length=0;last.copy(cam.position);look.copy(dir)
 faces(last)
 if(!walls.length)return
 cam.updateMatrixWorld()
 frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
 for(let i=0;i<assets.length;i++){
 const bin=assets[i],box=bin.box
 if(box.distanceToPoint(last)<(shop88?38:86)||!frustum.intersectsBox(box))continue
 for(let j=0;j<walls.length;j++)if(hides(box,walls[j])){blocked.push(bin.records);break}
 }
 }
 const base=draw
 draw=()=>{
 if(!walk||frames<4||cam.position.y>10.9)return base()
 const [x,z]=local12(cam.position)
 shop88=x>43&&x<115&&z>144&&z<232
 if(!shop88&&(x<471||x>592||z<261||z>392))return base()
 cam.getWorldDirection(dir)
 if(last.distanceToSquared(cam.position)>.04||dir.dot(look)<.996)refresh()
 let n=0
 for(let j=0;j<blocked.length;j++){
 const list=blocked[j]
 for(let k=0;k<list.length;k++){
 const {obj:o,geo:g,mat,version}=list[k]
 if(!o.visible||!(o.layers.mask&1)||g!==(o.isInstancedMesh?o:o.geometry)||!mat.equals(o.matrixWorld)||version!==o.instanceMatrix?.version)continue
 save[n++]=o;o.layers.mask&=~1
 }}
 try{return base()}finally{for(let j=0;j<n;j++)save[j].layers.mask|=1}
 }
}
