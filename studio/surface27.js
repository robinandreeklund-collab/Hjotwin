// Build the pedestrian corridor on top of the same terrain triangles as the original scene.
const sections26=['street','walk','kerb','refuge','paint','gravel']
const surfaces26=await Promise.all(sections26.map(async tag=>{
 const res=await fetch('street27/'+tag+'.bin'+(window.DecompressionStream?'.gz':''))
 if(!res.ok)throw Error('Missing street surface '+tag)
 return new Float32Array(await (window.DecompressionStream?new Response(res.body.pipeThrough(new DecompressionStream('gzip'))):res).arrayBuffer())
}))
const base26=new Map(),layers26={}
function y26(x,z){
 const k=Math.round(x*1000)*1000000+Math.round(z*1000)
 if(base26.has(k))return base26.get(k)
 const p=quay12(x,z)
 ray.set(V(p.x,110,p.z),V(0,-1,0));ray.far=170;ray.firstHitOnly=true
 const h=ray.intersectObject(objects.Terrang,false)[0]?.point.y??floor(p.x,p.z)
 base26.set(k,h)
 return h
}
function at26(x,z){const p=quay12(x,z);p.y=floor(p.x,p.z);return p}
function ramp26(x,z){
 const d=Math.min(Math.max(Math.abs(x+26.6)-1.77,Math.abs(z-254.34)-5.74),Math.max(Math.abs(z-262.94)-1.52,Math.abs(x-.54)-4.31),Math.max(Math.abs(z-274.89)-1.42,Math.abs(x+97.4)-5.83),Math.max(Math.abs(z-321)-3,Math.abs(x+96)-5),Math.max(Math.abs(x+52.35)-4.11,Math.abs(z-246.87)-5.36))
 return T.MathUtils.smoothstep(d,.01,1.08)}
const step26=(x,z)=>.074+.092*ramp26(x,z)
function mat26(tag){
 const street=tag==='street',paint=tag==='paint',walk26=tag==='walk',grass=tag==='refuge'
 const [map,normalMap,roughnessMap]=library[tag==='gravel'?'coast_sand_03':street?'asphalt_02':walk26?'patterned_paving':grass?'grass_ground':'grey_plaster']
 const m=new T.MeshStandardMaterial({map:paint?null:map,normalMap,roughnessMap,color:tag==='gravel'?0xbba68c:paint?0xe9e6d9:grass?0x9ca965:0xffffff,roughness:.92,side:T.DoubleSide,normalScale:new T.Vector2(.45,.45),polygonOffset:paint,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 m.customProgramCacheKey=()=>tag+'26'
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{wet26:U.wet,snow26:U.snow,grit26:{value:library.asphalt_02[0]},noise26:{value:library.grass_ground[0]}})
 s.vertexShader='varying vec2 world26;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworld26=position.xz;')
 s.fragmentShader='varying vec2 world26;uniform float wet26,snow26;uniform sampler2D grit26,noise26;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
 #include <roughnessmap_fragment>
 vec2 pos26=mat2(-.55456148,-.83214276,.83214276,-.55456148)*(world26-vec2(47.608005,-96.87357));
 float micro26=texture2D(grit26,world26*.675).r;
 float cloud26=texture2D(noise26,world26*.063).g;
 float pool26=smoothstep(.058,.148,cloud26*.73+micro26*.46)*wet26;
 float p26=pos26.y<262.?pos26.y-254.42:pos26.x+97.39+.012*(pos26.y-275.);
 float tyre26=1.-smoothstep(.083,.287,abs(abs(abs(p26)-1.984)-.78));
 float road26=${street?'1.':'0.'};
 ${street?'diffuseColor.rgb=diffuseColor.rgb*vec3(.69,.741,.783)*(.841+micro26*.72+cloud26*.83)*(1.-tyre26*.17);':walk26?'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.268,.247,.221),.335)*(.79+cloud26*.83+micro26*.76);':paint?'diffuseColor.rgb*=.55+.45*smoothstep(.008,.113,micro26);':'diffuseColor.rgb*=.82+micro26*.76;'}
 diffuseColor.rgb*=1.-wet26*.18-pool26*.28;
 roughnessFactor=mix(max(.67,roughnessFactor),.43-.155*road26,wet26*.53+pool26*.47);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.806,.859,.935),snow26*clamp(.87+cloud26-tyre26*road26*.508,0.,1.));
 `)}
 return m}
for(let n=0;n<sections26.length;n++){
 const tag=sections26[n],a=surfaces26[n],v=[],uv=[],outline=new Map()
 const span=[7.76,3.54,2.4,2.8,4,3.8][n]
 const point=(x,z)=>quay12(x,z,y26(x,z)+(n===5?.073:n===0?.064:n===4?.077:step26(x,z)+(n===2?.007:0)))
 function push(p,x,z){v.push(p.x,p.y,p.z);uv.push(x/span,z/span)}
 for(let j=0;j<a.length;j+=2){
 const x=a[j],z=a[j+1],p=point(x,z)
 push(p,x,z)
 if(n!==1&&n!==2&&n!==0)continue
 const k=j%6===4?j-4:j+2,b=a[k],d=a[k+1]
 const key=x<b||x===b&&z<d?[x,z,b,d].join():[b,d,x,z].join()
 if(outline.has(key))outline.delete(key);else outline.set(key,[x,z,b,d])}
 const g=new T.BufferGeometry()
 function finish(geo,positions,uvs){
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));geo.computeVertexNormals()}
 finish(g,v,uv)
 const m=mat26(tag),o=layers26[tag]=new T.Mesh(g,m)
 o.receiveShadow=true;scene.add(o)
 if(n!==4){g.boundsTree=new MeshBVH(g);floors.push(o)}
 if(outline.size){
 const ps=[],us=[]
 for(let [x,z,b,d]of outline.values()){
 const p=point(x,z),q=point(b,d),l=Math.hypot(b-x,d-z)
 if(l<.002)continue
 const y=n===2?.134:.248
 for(let [a,dy,t] of [[p,0,0],[p,y,0],[q,0,l],[q,0,l],[p,y,0],[q,y,l]]){ps.push(a.x,a.y-dy,a.z);us.push(t,dy)}}
 const sides=new T.BufferGeometry();finish(sides,ps,us)
 const edge=new T.Mesh(sides,new T.MeshStandardMaterial({color:n===0?0x55514b:0x938e83,side:T.DoubleSide,roughness:.92}))
 edge.receiveShadow=true;scene.add(edge)}}
base26.clear()

for(let i=trees.length-1;i>=0;i--){
 const [x,z]=local12({x:trees[i][1],z:trees[i][2]})
 if(x> -184.3&&x< -105.4&&z>258.96&&z<350.92)trees.splice(i,1)}
const stems27=await (await fetch('street27/roots.json')).json()
for(const [x,z,h]of stems27){
 let p=at26(x,z)
 trees.push(['park27',p.x,p.z,h/11.2,p.y-.065])}
function parkClear27(x,z){
 if(z<263.34||x< -181.72||x> -108.18||x> -164&&x< -143&&z<273.36||Math.hypot(x+143.47,z-306.25)<11.34)return true
 return parkMask27[Math.floor((z-259)*10)*790+Math.floor((x+184)*10)]!==0
}
// Cache a half-metre lattice of heights only inside the park.
// Bilinear sampling here affects grass blades only, never physics.
const grassCache27=new Float32Array(164*190).fill(NaN)
function grassHeight27(x,z){
 const gx=(x+185)*2,gz=(z-258)*2,i=gx|0,j=gz|0
 function sample(i,j){
 const k=i+j*164
 const h=grassCache27[k]
 if(!Number.isNaN(h))return h
 return grassCache27[k]=y26(i*.5-185,j*.5+258)}
 return T.MathUtils.lerp(T.MathUtils.lerp(sample(i,j),sample(i+1,j),gx-i),T.MathUtils.lerp(sample(i,j+1),sample(i+1,j+1),gx-i),gz-j)}
const parkMask27=new Uint8Array(await (await fetch('street27/edge.bin')).arrayBuffer())
