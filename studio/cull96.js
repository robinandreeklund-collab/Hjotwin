// The source geometries stay intact for BVH picks, height queries and physics.
// Render tiles share the source attributes. Only the small triangle index lists differ.
const tiles9=[]
function tile9(source,size,far=Infinity){
 const g=source.geometry,p=g.attributes.position
 if(p.count<9000||source.isInstancedMesh)return
 const bins=new Map(),idx=g.index?.array,limit=idx?.length||p.count
 let group=0
 for(let j=0;j<limit;j+=3){
 if(g.groups.length&&group+1<g.groups.length&&j>=g.groups[group+1].start)group++
 const a=idx?idx[j]:j,b=idx?idx[j+1]:j+1,c=idx?idx[j+2]:j+2
 if(p.getY(a)<-60&&p.getY(b)<-60&&p.getY(c)<-60)continue
 const X=(p.getX(a)+p.getX(b)+p.getX(c))/3,Z=(p.getZ(a)+p.getZ(b)+p.getZ(c))/3
 const key=Math.floor(X/size)*10000+Math.floor(Z/size)
 let bin=bins.get(key)
 if(!bin){bin=[];bin.spans=[];bins.set(key,bin)}
 if(g.groups.length){
 let span=bin.spans.at(-1),id=g.groups[group].materialIndex
 if(!span||span.id!==id){span={id,start:bin.length,count:0};bin.spans.push(span)}
 span.count+=3
 }
 bin.push(a,b,c)
 }
 if(bins.size<2)return
 const root=new T.Group()
 for(const list of bins.values()){
 const geo=new T.BufferGeometry()
 for(const [name,attr] of Object.entries(g.attributes))geo.setAttribute(name,attr)
 geo.setIndex(list);for(const q of list.spans)geo.addGroup(q.start,q.count,q.id)
 const bounds=new T.Box3(),point=V()
 for(let i=0;i<list.length;i++)bounds.expandByPoint(point.fromBufferAttribute(p,list[i]))
 geo.boundingBox=bounds;geo.boundingSphere=bounds.getBoundingSphere(new T.Sphere())
 const m=new T.Mesh(geo,source.material)
 m.castShadow=source.castShadow;m.receiveShadow=source.receiveShadow
 m.raycast=()=>{};root.add(m)
 }
 source.removeFromParent();scene.add(root);tiles9.push({root,source,far})
}
for(const [k,s,f] of [['Terrang',310],['Vagar',160],['Gangbana',160],['Kant',155,350],['Byggnader',135],['Tak',155],['Snickerier',115,310],['Glas',115,380]])tile9(objects[k],s,f)
// Independently baked facade detail. Collision, ground and building silhouettes stay resident.
const tileFeed96=(()=>{
 const records=index96.map(([x,z,sn,n,bytes])=>({x,z,sn,n,bytes,meshes:[],retry:0,d:Infinity}))
 if(!records.length)return ()=>{}
 const groups=['Snickerier','Glas'].map((name,i)=>{
 const source=objects[name],root=new T.Group()
 source.removeFromParent();scene.add(root)
 tiles9.push({root,source,far:i?245:218})
 return {source,root}
 })
 const stats={resident:0,loaded:0,evicted:0,failed:0,active:0,bytes:0}
 const span=144
 async function start(o){
 o.loading=true;stats.active++
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),12000)
 try{
 const res=await fetch('tiles96/'+o.x+'_'+o.z+'.bin.gz',{signal:ctrl.signal})
 if(!res.ok)throw Error('HTTP '+res.status)
 const data=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 if(data.byteLength!==o.n*40)throw Error('tile size')
 if(o.d>445)return
 const f=new Float32Array(data),b=new Uint8Array(data)
 for(let k=0;k<2;k++){
 const first=k?o.sn:0,end=k?o.n:o.sn,count=end-first
 if(!count)continue
 const pos=new Float32Array(count*9),colors=new Uint8Array(count*9),uv=k?new Float32Array(count*6):null
 for(let j=first;j<end;j++){
 const p=(j-first)*9
 pos.set(f.subarray(10*j,10*j+9),p)
 const c=b.subarray(j*40+36,j*40+39)
 colors.set(c,p);colors.set(c,p+3);colors.set(c,p+6)
 if(k)uv.set(b[j*40+39]===1?[0,0,1,0,1,1]:[0,0,1,1,0,1],(j-first)*6)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(pos,3))
 geo.setAttribute('color',new T.BufferAttribute(colors,3,true))
 if(k)geo.setAttribute('uv',new T.BufferAttribute(uv,2))
 geo.computeVertexNormals();geo.computeBoundingSphere()
 const {source,root}=groups[k],m=new T.Mesh(geo,source.material)
 m.raycast=()=>{};m.castShadow=source.castShadow;m.receiveShadow=true
 root.add(m);o.meshes.push(m)
 }
 stats.resident++;stats.loaded++;stats.bytes+=o.bytes
 }catch(e){
 for(const m of o.meshes){m.removeFromParent();m.geometry.dispose()}o.meshes.length=0
 stats.failed++;o.retry=performance.now()+8000;console.warn('Glas och snickerier',o.x,o.z,e)
 }finally{clearTimeout(timeout);stats.active--;o.loading=false}
 }
 let last=-1e5
 const prev=V(),heading=V()
 function update(){
 const now=performance.now(),p=cam.position
 if(now-last<108&&p.distanceToSquared(prev)<16)return
 last=now;prev.copy(p);cam.getWorldDirection(heading)
 for(const o of records){
 const dx=(o.x+.5)*span-p.x,dz=(o.z+.5)*span-p.z
 o.d=Math.hypot(Math.max(0,Math.abs(dx)-span*.5),Math.max(0,Math.abs(dz)-span*.5))
 o.priority=o.d-.14*(dx*heading.x+dz*heading.z)
 if(o.meshes.length&&o.d>440){
 for(const m of o.meshes){m.removeFromParent();m.geometry.dispose()}
 o.meshes.length=0;stats.evicted++;stats.resident--
 }
 }
 records.sort((a,b)=>a.priority-b.priority)
 for(const o of records){
 if(stats.active>=2)break
 if(o.retry<=now&&!o.loading&&!o.meshes.length&&o.d<325)start(o)
 }
 }
 update.stats=stats;update.records=records;return update
})()

const beforeTiles25=tiles9.length
for(const o of scene.children.slice())if(o.userData.facade25&&o.geometry.attributes.position.count>=18500)tile9(o,o.userData.flowers50?19:132,o.userData.flowers50?68:410)
const facadeTiles25=tiles9.slice(beforeTiles25)
function inland25(camera){
 if(!walk)return false
 if(camera.position.x< -194&&camera.position.z> -100)return true
 const [x,z]=local12(camera.position)
 return z>237&&x> -146&&x<92
}
// Batch instances geographically. Preserve the full logical instance list for near-tree swaps.
function partition9(source,size,far){
 const groups=new Map(),tmp=new T.Matrix4(),color=C(0)
 for(let i=0;i<source.count;i++){
 source.getMatrixAt(i,tmp)
 const key=Math.floor(tmp.elements[12]/size)*10000+Math.floor(tmp.elements[14]/size)
 if(!groups.has(key))groups.set(key,[])
 groups.get(key).push(i)
 }
 const root=new T.Group()
 for(const ids of groups.values()){
 const m=new T.InstancedMesh(source.geometry,source.material,ids.length)
 m.castShadow=source.castShadow;m.receiveShadow=source.receiveShadow
 m.userData.ids9=ids
 for(let j=0;j<ids.length;j++){
 source.getMatrixAt(ids[j],tmp);m.setMatrixAt(j,tmp)
 if(source.instanceColor){source.getColorAt(ids[j],color);m.setColorAt(j,color)}
 }
 m.computeBoundingSphere()
 root.add(m)
 }
 source.removeFromParent();scene.add(root);tiles9.push({root,source,far,version:source.instanceMatrix.version})
}
for(const o of scene.children.slice())if(o.userData.bank50)partition9(o,17,88)
for(const o of scene.children.slice())if(o.userData.tile60)partition9(o,38,o.userData.tile60)
partition9(detailRoot,68,200)
partition9(crowns,148,Infinity)
partition9(trunks,148,Infinity)
const cheapGrid9=new T.PlaneGeometry(2,2,68,68)
const low9=cheapGrid9.attributes.position
for(let j=0;j<low9.count;j++){
 const spread=x=>x*245+Math.pow(x,9)*3000
 low9.setXY(j,spread(low9.getX(j)),spread(low9.getY(j)))
}
function upload9(group){
 const {source,root}=group
 if(!source.isInstancedMesh||source.instanceMatrix.version===group.version)return
 group.version=source.instanceMatrix.version
 for(const m of root.children){
 const ids=m.userData.ids9,src=source.instanceMatrix.array,dst=m.instanceMatrix.array
 let dirty=false
 for(let j=0;j<ids.length;j++){
 const y=src[ids[j]*16+13]
 if(dst[j*16+13]!==y){dst[j*16+13]=y;dirty=true}
 }
 if(dirty)m.instanceMatrix.needsUpdate=true
 }
}

function sync9(){
 water.geometry=inland25(cam)?cheapGrid9:grid
 lakeTiles55()
 for(const group of tiles9)upload9(group)
 for(const {root,source,far} of tiles9){
 root.visible=source.visible
 for(const m of root.children){
 m.material=source.material
 m.visible=!walk||(m.isInstancedMesh?m.boundingSphere:m.geometry.boundingSphere).distanceToPoint(cam.position)<far
 }}
}
// Throttle planar updates inland. The water material continues to animate every frame.
const reflect9=water.onBeforeRender
let lastMirror9=-1e6,prevAngle9=V(),prevPoint9=V()
water.renderOrder=10
water.onBeforeRender=function(renderer,stage,camera,...args){
 const time=performance.now(),angle=camera.getWorldDirection(V())
 const inland=inland25(camera)
 if(!water.userData.refresh58&&reuseMirror55(camera,angle,time,inland))return
 water.userData.refresh58=false
 if(walk){simplify60.hide(true);reflection80.lower()}
 try{reflect9.call(this,renderer,stage,camera,...args)}finally{if(walk){reflection80.restore();simplify60.restore(true)}}
 lastMirror9=time;prevAngle9.copy(angle);prevPoint9.copy(camera.position)
}
const extra9=[]
function cacheExtra9(){
 for(const o of photoRoot.children)if(!nearTrees.includes(o)&&o.isGroup)extra9.push(o)
}
Promise.all(loads).then(cacheExtra9)
function stream9(){
 distance50()
 tileFeed96();sync9();detail56()
 for(const o of extra9)o.visible=!walk||o.position.distanceToSquared(cam.position)<115*115
}

// Share all positions and wave parameters with the original lake. Cull only complete patches.
const lakeTiles55=(()=>{
 const blocks=[],source=grid.index.array.slice(),points=grid.attributes.position
 const stride=grid.parameters.widthSegments,rows=grid.parameters.heightSegments
 for(let y=0;y<rows;y+=16)for(let x=0;x<stride;x+=16){
 const box=new T.Box3(),idx=[],v=V()
 for(let j=y;j<Math.min(y+16,rows);j++){
 const offset=6*(j*stride+x)
 for(let k=offset;k<offset+6*Math.min(16,stride-x);k++){
 const id=source[k];box.expandByPoint(v.fromBufferAttribute(points,id));idx.push(id)
 }}
 box.expandByScalar(2)
 blocks.push({box,indices:new Uint32Array(idx),show:false})
 }
 const frustum=new T.Frustum(),matrix=new T.Matrix4()
 grid.index.setUsage(T.DynamicDrawUsage)
 let first=true
 return ()=>{
 if(water.geometry!==grid||!water.visible)return
 cam.updateMatrixWorld();water.updateWorldMatrix(true,false)
 matrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(water.matrixWorld)
 frustum.setFromProjectionMatrix(matrix)
 let changed=first
 for(const block of blocks){
 const show=frustum.intersectsBox(block.box)
 if(show!==block.show){block.show=show;changed=true}
 }
 if(!changed)return
 first=false
 let cursor=0
 for(const block of blocks)if(block.show){
 grid.index.array.set(block.indices,cursor);cursor+=block.indices.length
 }
 grid.setDrawRange(0,cursor)
 if(cursor){grid.index.clearUpdateRanges();grid.index.addUpdateRange(0,cursor);grid.index.needsUpdate=true}
 }
})()
let fov55=0,aspect55=0
function reuseMirror55(camera,angle,time,inland){
 if(water.geometry===grid&&grid.drawRange.count===0)return true
 const moved=prevPoint9.distanceToSquared(camera.position)
 const aligned=prevAngle9.dot(angle)
 const sameLens=camera.fov===fov55&&camera.aspect===aspect55
 if(sameLens){
 const stationary=moved<.000025&&aligned>.999999
 // The asynchronous query is refreshed even when the previous reflection is reused.
 if(scope55(time)&&aligned>.9996&&moved<.25&&time-lastMirror9<2200)return true
 if(scope55(time)&&aligned>.991&&moved<1&&time-lastMirror9<310)return true
 const ttl=inland?450:stationary?119:94
 if(time-lastMirror9<ttl&&aligned>(inland?.978:.9991)&&moved<(inland?2.25:.085))return true
 }
 fov55=camera.fov;aspect55=camera.aspect
 return false
}
// Asynchronous depth feedback from the lake's ordinary draw. Never wait for the GPU.
const scope55=(()=>{
 const gl=r.getContext(),target=gl.ANY_SAMPLES_PASSED
 let pending=null,active=false,hidden=false,at=0
 const before=water.onBeforeRender,after=water.onAfterRender
 water.onBeforeRender=function(renderer,scene,camera,...args){
 if(camera!==cam||!target||gl.isContextLost())return before.call(this,renderer,scene,camera,...args)
 if(pending&&!active&&gl.getQueryParameter(pending,gl.QUERY_RESULT_AVAILABLE)){
 hidden=!gl.getQueryParameter(pending,gl.QUERY_RESULT)
 gl.deleteQuery(pending);pending=null;at=performance.now()
 }
 before.call(this,renderer,scene,camera,...args)
 if(!pending){
 pending=gl.createQuery()
 if(pending){gl.beginQuery(target,pending);active=true}
 }
 }
 water.onAfterRender=function(...args){
 if(active){gl.endQuery(target);active=false}
 after.apply(this,args)
 }
 canvas.addEventListener('webglcontextrestored',()=>{active=false;pending=null;hidden=false})
 return time=>hidden&&time-at<200
})()


