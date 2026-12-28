// A separate depth pass for nearby moving silhouettes. No rebake of buildings.
const contact61=(()=>{
 const stage=new T.Scene(),eye=new T.OrthographicCamera(-12,12,12,-12,.2,78)
 const dim=768,rt=new T.WebGLRenderTarget(dim,dim,{depthTexture:new T.DepthTexture(dim,dim,T.UnsignedIntType)})
 rt.depthTexture.compareFunction=T.LessEqualCompare
 rt.depthTexture.minFilter=rt.depthTexture.magFilter=T.LinearFilter
 const mat=new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false})
 const batches=[],U61=effect.uniforms
 Object.assign(U61,{depth61:{value:rt.depthTexture},shadow61:{value:new T.Matrix4()},amount61:{value:0}})
 function register(root,model,player){
 const pairs=[]
 model.traverse(o=>{
 if(!o.isMesh||o.material?.transparent&&o.material.opacity<.45)return
 const proxy=o.isSkinnedMesh?new T.SkinnedMesh(o.geometry,mat):new T.Mesh(o.geometry,mat)
 if(o.isSkinnedMesh){
 proxy.skeleton=o.skeleton;proxy.bindMatrix.copy(o.bindMatrix)
 }
 proxy.matrixAutoUpdate=false;proxy.frustumCulled=false;stage.add(proxy);pairs.push([o,proxy])
 })
 batches.push({root,player,pairs})
 }
 for(const body of people60)register(body.parent,body,body.parent===hero.root)
 for(const a of movers59)register(a.root,a.root.children[0].children.find(o=>o.isGroup),false)
 const target=V(),tmp=V(),snap=V(),bounds=new T.Sphere(),clip=new T.Frustum(),pv=new T.Matrix4()
 return ()=>{
 U61.amount61.value=0;U61.depth61.value=U61.lightDepth.value
 if(!walk||dir.y<.048||sun.intensity<.13||$('quality').selectedIndex===2)return
 cam.getWorldDirection(tmp);tmp.y=0;tmp.normalize()
 target.copy(cam.position).addScaledVector(tmp,5.4);target.y=walker.y+.85
 eye.position.copy(target).addScaledVector(dir,36);eye.lookAt(target)
 snap.copy(target).applyQuaternion(eye.quaternion.clone().invert())
 snap.set(Math.round(snap.x*dim/24)*24/dim-snap.x,Math.round(snap.y*dim/24)*24/dim-snap.y,0).applyQuaternion(eye.quaternion)
 eye.position.add(snap);eye.updateMatrixWorld()
 clip.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
 let active=0
 for(const {root,pairs,player} of batches){
 let ok=player||root.visible
 if(ok&&!player){for(let q=root.parent;q;q=q.parent)if(!q.visible){ok=false;break}}
 if(ok){root.getWorldPosition(tmp);ok=tmp.distanceToSquared(target)<19**2
 if(ok&&!player){
 const length=Math.min(11,1/dir.y)
 bounds.center.copy(tmp).addScaledVector(dir,-length);bounds.center.y=tmp.y+.67
 bounds.radius=length+2.9
 ok=clip.intersectsSphere(bounds)
 }}
 if(ok){
 if(player&&!root.visible)root.updateMatrixWorld(true)
 active++
 }
 for(const [o,proxy] of pairs){
 proxy.visible=ok
 if(ok){proxy.matrix.copy(o.matrixWorld);proxy.matrixWorldNeedsUpdate=true}
 }
 }
 if(!active)return
 const old=r.getRenderTarget()
 r.setRenderTarget(rt);r.clear();r.render(stage,eye);r.setRenderTarget(old)
 U61.depth61.value=rt.depthTexture;U61.shadow61.value.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
 U61.amount61.value=T.MathUtils.smoothstep(sun.intensity,.13,2.77)*T.MathUtils.smoothstep(dir.y,.048,.155)
 }
})()
if(location.hash==='#pirljus61'){
 stop();manual();$('season').selectedIndex=0;$('time').value=1050
 setWeather(0);update();place(launch50)
 if(fp)changeView()
 const p=southPath50.getPointAt(0),q=south39(110,3)
 cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(q.x,cam.position.y,q.z);resetWalk();pitch=-.19
}
