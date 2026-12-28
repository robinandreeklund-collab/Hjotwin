import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
const textureAtlas=await tex('pbr/fonster.png')
textureAtlas.colorSpace=T.SRGBColorSpace;textureAtlas.anisotropy=8
const photoRoot=new T.Group();scene.add(photoRoot)
const verts=[],uvList=[],cellLight=[]
function opening(a,b,top,cell,extra){
 const tangent=b.clone().sub(a).normalize(),outward=V(-tangent.z,0,tangent.x)
 const l=a.clone().addScaledVector(outward,extra).addScaledVector(tangent,-.035),rr=b.clone().addScaledVector(outward,extra).addScaledVector(tangent,.035)
 const h=top.y-b.y,lit=(cell===4||cell===5)?0:(Math.sin(a.x*38+a.z*22)>.05?1:.06)
 const corners=[l,rr,rr.clone().addScaledVector(up,h),l.clone().addScaledVector(up,h)]
 for(const i of [0,1,2,0,2,3]){
 const p=corners[i];verts.push(p.x,p.y,p.z)
 uvList.push((cell%4)*.25+(i===1||i===2?.245:.005),cell<4?(i>1?.99:.575):(i>1?.546:.016));cellLight.push(lit)
 }}
for(const mesh of [objects.Glas,objects.Snickerier]){
 const points=mesh.geometry.attributes.position
 for(let i=0;i<points.count-5;i+=6){
 const a=V().fromBufferAttribute(points,i),b=V().fromBufferAttribute(points,i+1),top=V().fromBufferAttribute(points,i+2)
 if(a.y<0)continue
 const h=top.y-b.y
 if(mesh===objects.Snickerier&&(Math.abs(h-2.07)>.005||Math.abs(a.distanceTo(b)-.96)>.005))continue
 if(a.length()>492||h<.75||h>2.65)continue
 const id=Math.abs(Math.floor(Math.sin(a.x*71+a.z*17)*287))
 const shop=busy.find(v=>Math.hypot((a.x+b.x)*.5-v.x,(a.z+b.z)*.5-v.z)<.25&&Math.abs(v.y-a.y)<.2)
 opening(a,b,top,mesh===objects.Snickerier?4+id%2:shop?6+id%2:id%4,.028)
 }}
const panelG=new T.BufferGeometry()
panelG.setAttribute('position',new T.Float32BufferAttribute(verts,3))
panelG.setAttribute('uv',new T.Float32BufferAttribute(uvList,2))
panelG.setAttribute('illum',new T.Float32BufferAttribute(cellLight,1));panelG.computeVertexNormals()
const paneMat=new T.MeshStandardMaterial({map:textureAtlas,roughness:.43,side:T.DoubleSide})
paneMat.onBeforeCompile=s=>{
 s.uniforms.day=U.day
 s.vertexShader='attribute float illum;varying float lumen;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlumen=illum;')
 s.fragmentShader='uniform float day;varying float lumen;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 pigment=diffuseColor.rgb;
 float edge=smoothstep(.03,.14,fract(vMapUv.x*4.))*smoothstep(.03,.14,1.-fract(vMapUv.x*4.));
 totalEmissiveRadiance+=lumen*(1.-day)*vec3(1.45,.65,.26)*(.092+.78*sqrt(pigment.r))*edge;
 diffuseColor.rgb+=vec3(.01,.024,.05)*day*edge;`)
}
const panes=new T.Mesh(panelG,paneMat);panes.receiveShadow=true;photoRoot.add(panes)
const hdr=new HDRLoader().loadAsync('pbr/evening_road_01_puresky/evening_road_01_puresky.hdr')
const loader=new GLTFLoader()
const props={}
const loads=['tree_small_02','painted_wooden_bench','shrub_02','planter_box_02','flower_gazania','street_lamp_02'].map(async key=>{
 const asset=await loader.loadAsync('pbr/'+key+'/'+(key==='tree_small_02'?'alley.glb':key+'.gltf'))
 let ob=asset.scene
 if(key==='shrub_02'||key==='flower_gazania')ob=ob.children[0]
 ob.updateMatrixWorld(true)
 const bounds=new T.Box3().setFromObject(ob),scale=bounds.getSize(V()),mid=bounds.getCenter(V())
 const pivot=new T.Group()
 ob.position.sub(V(mid.x,bounds.min.y,mid.z));pivot.add(ob)
 pivot.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.material.envMapIntensity=.36}})
 const root20=V()
 if(key==='tree_small_02'){
 pivot.updateMatrixWorld(true)
 const stem20=new T.Box3(),point20=V()
 pivot.traverse(o=>{if(!o.isMesh)return
 const p=o.geometry.attributes.position
 for(let i=0;i<p.count;i++){
 point20.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld)
 if(point20.y<scale.y*.053)stem20.expandByPoint(point20)
 }})
 if(!stem20.isEmpty())stem20.getCenter(root20)
 root20.y=0
 }
 props[key]={pivot,scale,root20}
})
function install(key,x,y,z,height,angle=0){
 const {pivot,scale}=props[key],ob=pivot.clone()
 ob.scale.setScalar(height/scale.y);ob.position.set(x,y,z);ob.rotation.y=angle
 photoRoot.add(ob);return ob
}
const sunlightSky=await hdr
sunlightSky.mapping=T.EquirectangularReflectionMapping
scene.environment=sunlightSky;scene.environmentIntensity=.22
sky.material.uniforms.realSky={value:sunlightSky}
sky.material.fragmentShader='uniform sampler2D realSky;\n'+sky.material.fragmentShader.replace('gl_FragColor=vec4(mix(night,c,day),1.);',`
 float phi=atan(d.z,d.x)-atan(dir.z,dir.x)+.05;
 vec2 envUV=vec2(fract(phi*.15915494+.5+elapsed*.00018),.5+asin(clamp(d.y,-.999,.999))*.31830989);
 vec3 realSkyCol=texture2D(realSky,envUV).rgb;
 realSkyCol=realSkyCol/(.43+dot(realSkyCol,vec3(.11,.19,.04)));
 c=mix(c,realSkyCol*vec3(1.,.98,.96),.36*(1.-cloud)*smoothstep(.01,.16,d.y));
 gl_FragColor=vec4(mix(night,c,day),1.);`)
sky.material.needsUpdate=true
const nearTrees=[]
let photoReady=false,focusAt=V(2000,0,0)
function putPot(x,z,rot){
 const h=floor(x,z);if(h<=0)return
 install('planter_box_02',x,h,z,.48,rot)
 install('shrub_02',x,h+.33,z,.63,rot)
 for(let i=0;i<4;i++)install('flower_gazania',x+Math.sin(i*1.6)*.22,h+.39,z+Math.cos(i*1.6)*.22,.44+rnd()*.27,rot+i)
}
Promise.all(loads).then(()=>{
 for(let i=0;i<45;i++)nearTrees.push(install('tree_small_02',0,-200,0,9))
 const installed=[]
 const spot=(x,z)=>{hitTest.set(V(x,90,z),V(0,-1,0));hitTest.far=96;return hitTest.intersectObjects([...floors,objects.Tak,objects.Bilar],false)[0]?.object}
 for(const v of [...busy,...windows.filter(v=>v.x>-325&&v.x<-218&&v.z>-82&&v.z<38).sort((a,b)=>Math.sin(a.x)-Math.sin(b.x))]){
 const {x,y,z,dx,dz,angle}=v
 const sx=x+dx*.61,sz=z+dz*.61
 if(y-floor(sx,sz)>2.35||installed.some(a=>Math.hypot(sx-a[0],sz-a[1])<7.2))continue
 if(spot(sx,sz)!==objects.Gangbana||spot(sx+dx*.39,sz+dz*.39)!==objects.Gangbana)continue
 putPot(sx,sz,angle)
 if(installed.length%2===0)install('street_lamp_02',x+.27*dx,y+1.83,z+.27*dz,.81,angle)
 installed.push([sx,sz])
 if(installed.length>=20)break
 }
 for(const [x,z,a] of [[-361,41,1.56],[-361,33,1.56],[-220,-79,-.98],[-215,-87,-.98],[-314,56,0]]){
 if(spot(x,z)===objects.Terrang)install('painted_wooden_bench',x,floor(x,z),z,.92,a)}
 photoReady=true
}).catch(e=>console.error(e))
const origTrunks=trunks.instanceMatrix.array.slice(),origLeaves=crowns.instanceMatrix.array.slice()
function photoFrame(){
 scene.environmentIntensity=(.048+U.day.value*.15)*(1-cloud*.34)
 if(!photoReady)return
 const p=walk?walker:cam.position
 if(p.distanceTo(focusAt)<9)return
 focusAt.copy(p)
 trunks.instanceMatrix.array.set(origTrunks);crowns.instanceMatrix.array.set(origLeaves)
 const local=trees.map(([k,x,z,size,y],i)=>({k,x,z,size,y,i,d:Math.hypot(p.x-x,p.z-z)})).filter(q=>q.k!=='bush'&&q.d<139).sort((a,b)=>a.d-b.d)
 if(p.z< -220){
 const [sx,sz]=local12(p)
 if(sz<120&&sx< -95)local.sort((a,b)=>{
 const priority=t=>{const [x,z]=local12(t);return t.d*(z<138&&x< -106?.38:1)}
 return priority(a)-priority(b)})}
 nearTrees.forEach((ob,n)=>{
 const t=local[n];ob.visible=!!t&&walk&&($('quality').selectedIndex!==2||n<5)
 if(!ob.visible)return
 ob.position.set(t.x,t.y-.04,t.z);ob.rotation.y=t.i*2.39
 ob.scale.setScalar(t.size*2.26*(t.x<-331&&t.x>-375&&t.z<5&&t.z>-21?.76:1))
 if(t.k==="park27"){ob.scale.setScalar(t.size*11.2/props.tree_small_02.scale.y);ob.scale.x*=1.22+.24*Math.cos(t.i);ob.scale.z*=1.33+.13*Math.sin(t.i)}
 if(trees[t.i][5]==="align55"||t.k==="park27"||channel20(t.x,t.z))ob.position.sub(props.tree_small_02.root20.clone().multiply(ob.scale).applyQuaternion(ob.quaternion))
 const pivot=props.tree_small_02.pivot
 
 trunks.instanceMatrix.array[t.i*16+13]=-240
 for(let j=0;j<7;j++)crowns.instanceMatrix.array[(t.i*7+j)*16+13]=-240
 })
 trunks.instanceMatrix.needsUpdate=true;crowns.instanceMatrix.needsUpdate=true
 leaves.visible=walk
 r.shadowMap.needsUpdate=true
}
