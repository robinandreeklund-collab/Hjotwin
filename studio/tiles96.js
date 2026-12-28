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
