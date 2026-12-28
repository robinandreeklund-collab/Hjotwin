
 // Hamngatan 16. Two crown groups in the LiDAR. Reuse earlier stem if present.
 const plot88=[]
 for(const [x,z,r] of [[81.43,210.04,.49],[96.81,210.76,.66]]){
 const q=quay12(x,z)
 let t=trees.find(a=>a[0]!=='bush'&&Math.hypot(q.x-a[1],q.z-a[2])<2.1)
 if(!t){t=['leaf2',q.x,q.z,r,floor(q.x,q.z)-.04];trees.push(t)}
 t[5]='align55';plot88.push(t)
 }
 const cameraWalls79=[]

 // Visible tree has a bent stem. Keep its existing player collider and add a tapered camera proxy.
 for(const t86 of trees){
 const [kind,x,z,size,y]=t86
 const [X,Z]=local12({x,z})
 if(kind==='bush'||(Math.hypot(X-65.5,Z-210.55)>.45&&!plot88.includes(t86)))continue
 t86[5]="align55"
 const m=new T.Mesh(new T.CylinderGeometry(.56*size,.25*size,4.33,10).translate(x,y+2.123,z),new T.MeshBasicMaterial({side:T.DoubleSide}))
 m.name='Hamngatan · träd vid övergången';m.updateMatrixWorld(true);cameraWalls79.push(m)
 }
// Additive motion in the character frame. Restore animated bones before sampling the clip.
function upper57(model,root){
 const bones=['neck','head','upperarm_L','forearm_L','upperarm_R','forearm_R'].map(k=>model.getObjectByName(k))
 const original=bones.map(o=>o.quaternion.clone())
 const q=new T.Quaternion(),r0=q.clone(),delta=q.clone(),v=V(),x=V(1,0,0),y=V(0,1,0)
 let touched=false,look=0,last=0
 function rotate(j,axis,theta){
 const o=bones[j]
 o.parent.getWorldQuaternion(q)
 delta.setFromAxisAngle(v.copy(axis).applyQuaternion(r0).applyQuaternion(q.invert()),theta)
 o.quaternion.premultiply(delta).normalize()
 }
 return {
 restore(){if(touched)bones.forEach((b,j)=>b.quaternion.copy(original[j]));touched=false},
 apply(phase,run,time,near){
 if(!run&&!near)return
 root.getWorldQuaternion(r0);touched=true
 bones.forEach((b,j)=>original[j].copy(b.quaternion))
 if(run){
 for(let side=0;side<2;side++){
 const swing=(side===0?1:-1)*Math.cos(tau*(phase+.012))
 rotate(2+side*2,x,run*(.36*swing+.205))
 rotate(3+side*2,x,-run*(.94+.14*swing))
 }
 rotate(0,x,-.044*run)
 }else if(near){
 root.getWorldPosition(v);v.sub(walker).multiplyScalar(-1).applyQuaternion(r0.invert())
 const angle=Math.atan2(v.x,v.z),d=Math.hypot(v.x,v.z)
 const target=cl(angle,-.84,.84)*(1-T.MathUtils.smoothstep(d,2.4,5.5))*(1-T.MathUtils.smoothstep(Math.abs(angle),1.14,1.81))
 look=T.MathUtils.damp(look,target,5,cl(time-last,0,.07));last=time
 rotate(0,y,look*.43);rotate(1,y,look*.57)
 }
 }}
}
function sprint57(phase){
 const u=T.MathUtils.euclideanModulo(phase-.03,1)
 if(u<.30)return [.315-2.45*u,.081]
 const t=(u-.30)/.70
 // Continuous horizontal speed through foot strike. The heel recovers early.
 return [-.42+.735*t*t*(3-2*t)-1.715*t*(1-t)*(1-2*t),.081+.298*Math.sin(Math.PI*t)**2*(1+.69*Math.cos(Math.PI*t))]
}

import RAPIER from '@dimforge/rapier3d-compat'
await RAPIER.init()
const physics=new RAPIER.World({x:0,y:-9.81,z:0})
for(const key of ['Byggnader','Bilar','Lyktstolpar']){
 const g=objects[key].geometry
 physics.createCollider(RAPIER.ColliderDesc.trimesh(g.attributes.position.array,g.index?.array||Uint32Array.from({length:g.attributes.position.count},(_,i)=>i)))
}
for(const [kind,x,z,size,y] of trees)if(kind!=='bush'&&(Math.hypot(x,z)<485||Math.hypot(x+738,z-267)<89||Math.hypot(x+1900,z+200)<163))physics.createCollider(RAPIER.ColliderDesc.cylinder(1.7,.215*size).setTranslation(x,y+1.6,z))
const body=physics.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased())
const capsule=physics.createCollider(RAPIER.ColliderDesc.capsule(.58,.265),body)
const controller=physics.createCharacterController(.018)
controller.setSlideEnabled(true);physics.step()
const up=V(0,1,0),tau=Math.PI*2
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {KTX2Loader} from 'three/addons/loaders/KTX2Loader.js'
import {clone as skinClone15} from 'three/addons/utils/SkeletonUtils.js'
const ktx15=new KTX2Loader().setTranscoderPath('assets15/').setWorkerLimit(2).detectSupport(r)
const library15=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).setKTX2Loader(ktx15)
const people15=['hiker','casual-walker','dog-walker','road-worker'],cars15=['estate-car','hatchback','suv','delivery-van']
const cast15=Object.fromEntries(await Promise.all([...people15,...cars15,...cars15.map(id=>id+'-far')].map(async id=>[id,await library15.loadAsync('assets15/'+id+'.glb')])))
ktx15.dispose()
let person15=0
// Two-link analytic knee bend, preserving the clip's ankle orientation.
// Restore pose before AnimationMixer updates (Three can skip unchanged keys).
function legs35(model,feet,root){
 const records=feet.map(({ankle,toe})=>{
  const calf=ankle.parent,hip=calf.parent,bones=[hip,calf,ankle]
  return {ankle,toe,calf,hip,bones,base:bones.map(b=>b.quaternion.clone()),offset:0}
 })
 const H=V(),K=V(),A=V(),B=V(),D=V(),F=V(),P=V(),goal=V(),joint=V(),qa=new T.Quaternion(),qb=qa.clone(),qc=qa.clone(),keep=qa.clone()
 let last=0,px=0,pz=0,applied=false
 function turn(bone,from,to){
  qa.setFromUnitVectors(from.normalize(),to.normalize())
  bone.parent.getWorldQuaternion(qb);qc.copy(qb).invert().multiply(qa).multiply(qb)
  bone.quaternion.premultiply(qc).normalize()
  bone.updateWorldMatrix(false,false)
 }
 function restore(){
  if(!applied)return
  for(const leg of records)for(let k=0;k<3;k++)leg.bones[k].quaternion.copy(leg.base[k])
  applied=false
 }
 function apply(time,phase,run){
  const dt=cl(time-last,0,.09),jump=time-last>.24||Math.hypot(root.matrixWorld.elements[12]-px,root.matrixWorld.elements[14]-pz)>.7
  px=root.matrixWorld.elements[12];pz=root.matrixWorld.elements[14];last=time
  for(const leg of records){
   const {ankle,toe,hip,calf,bones,base}=leg
   for(let k=0;k<3;k++)base[k].copy(bones[k].quaternion)
   hip.getWorldPosition(H);calf.getWorldPosition(K);ankle.getWorldPosition(A);toe.getWorldPosition(B)
   const anchor=root.getWorldPosition(goal)
   const scale=root.scale.x
   let runTarget=null
   if(run){
   const [z,y]=sprint57(phase+(leg===records[0]?0:.5))
   runTarget=A.clone().sub(anchor).applyQuaternion(qa.copy(root.quaternion).invert())
   runTarget.set(runTarget.x*.8,y,z).applyQuaternion(root.quaternion).add(anchor).lerp(A,1-run)
   B.add(runTarget).sub(A)
   }
   const heel=floor(runTarget?.x??A.x,runTarget?.z??A.z),tip=floor(B.x,B.z)
   const y=anchor.y,ground=Math.max(heel,tip),diff=ground-y
   // Keep the original sole clearance on flat ground. Fade corrections over large drops.
   const clearance=Math.max(heel+.079*scale-(runTarget?.y??A.y),tip+.022*scale-B.y)
   const target=Math.abs(diff)<.46?cl(Math.max(clearance,Math.min(diff,.19)),-.16,.40):0
   leg.offset=jump?target:T.MathUtils.damp(leg.offset,target,target>leg.offset?37:16,dt)
   const delta=Math.max(leg.offset,target-.004)
   const rise=delta<0?leg.offset:target<=0?leg.offset:delta
   if(!run&&Math.abs(rise)<.002)continue
   const upper=H.distanceTo(K),lower=K.distanceTo(A)
   goal.copy(runTarget??A);goal.y+=rise
   D.subVectors(goal,H)
   const reach=cl(D.length(),Math.abs(upper-lower)+.005,upper+lower-.002)
   D.normalize();goal.copy(H).addScaledVector(D,reach)
   P.subVectors(K,H);P.addScaledVector(D,-P.dot(D))
   F.set(0,0,1).applyQuaternion(root.quaternion);F.addScaledVector(D,-F.dot(D)).normalize()
   if(P.lengthSq()<.001||P.dot(F)<0)P.copy(F)
   P.normalize()
   const along=(upper*upper-lower*lower+reach*reach)/(2*reach)
   joint.copy(H).addScaledVector(D,along).addScaledVector(P,Math.sqrt(Math.max(0,upper*upper-along*along)))
   ankle.getWorldQuaternion(keep)
   turn(hip,F.subVectors(K,H),P.subVectors(joint,H))
   calf.getWorldPosition(K);ankle.getWorldPosition(A)
   turn(calf,F.subVectors(A,K),P.subVectors(goal,K))
   calf.getWorldQuaternion(qb);ankle.quaternion.copy(qb.invert().multiply(keep)).normalize()
  }
  applied=true
 }
 return {restore,apply}
}

function wear68(model,id,i){
 const cache=wear68.cache??=new Map()
 const head=model.getObjectByName('head'),neck=model.getObjectByName('neck')
 if(!head||!neck)return ()=>{}
 const hat=id==='hiker'||id==='casual-walker',worker=id==='road-worker'
 const looks=[[0xf6d8a2,0xa53826],[0xa04327,0x243b53],[0x2b383c,0xa68242],[0x474945,0x40526c],[0x407472,0xdfb773],[0x702d48,0x634249],[0xe2ba68,0x485c4d],[0x414257,0xa84b3e]]
 const colors=looks[i%looks.length]
 if(!cache.has('knit')){
 const c=document.createElement('canvas');c.width=c.height=256
 const g=c.getContext('2d');g.fillStyle='#949494';g.fillRect(0,0,256,256)
 for(let x=0;x<256;x+=16)for(let y=-12;y<=260;y+=12){
 for(let side of [-1,1]){
 const X=x+8+side*2
 g.beginPath();g.moveTo(X,y+12);g.quadraticCurveTo(X+side*6,y+3,X+side*3,y)
 g.lineWidth=6.9;g.strokeStyle=side>0?'#dcdcdc':'#eeeeee';g.stroke()
 g.lineWidth=2;g.strokeStyle='#ffffff';g.stroke()
 }}
 const tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;cache.set('knit',tex)
 }
 const parts=[],paint=fabric68(model,id,i)
 model.updateMatrixWorld(true)
 function piece(parent,key,profile,color,n,offset,size,ribs){
 if(!cache.has(key)){
 const geom=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r*.001,y*.001)),n)
 const uv=geom.attributes.uv,p=geom.attributes.position
 for(let j=0;j<p.count;j++){
 const a=uv.getX(j)*Math.PI*2,y=p.getY(j)
 const radius=1+(ribs?.013*Math.cos(32*a):.032*Math.sin(5*a+11*y))
 p.setXYZ(j,p.getX(j)*radius,y+(ribs?0:.007*Math.sin(a*2-13*y)+.005*Math.sin(a-3*y)),p.getZ(j)*radius)
 uv.setXY(j,uv.getX(j)*5,y*7.7)
 }
 geom.computeVertexNormals();cache.set(key,geom)
 }
 if(!cache.has(color))cache.set(color,new T.MeshStandardMaterial({color,map:cache.get('knit'),roughness:.96,side:T.DoubleSide}))
 const mesh=new T.Mesh(cache.get(key),cache.get(color))
 mesh.name='Kläder · '+key
 const q=parent.getWorldQuaternion(new T.Quaternion()).invert()
 mesh.quaternion.copy(q);mesh.scale.set(...size)
 mesh.position.copy(V(...offset).applyQuaternion(q))
 mesh.receiveShadow=true;mesh.frustumCulled=false;mesh.visible=false
 parent.add(mesh);parts.push(mesh)
 }
 if(hat){
 const small=id==='hiker'
 piece(head,'mössa',[[84,68],[94,69],[98,73],[98,106],[96,110],[90,111],[92,114],[89,133],[81,155],[67,176],[48,193],[25,202],[0,205]],colors[0],96,[0,small?0:.004,small?-.009:-.004],[small?.98:1,small?.98:1.04,1.19],true)
 }
 const hiker=id==='hiker',scale=worker?1.09:id==='casual-walker'?1.1:1
 piece(neck,'halsduk',[[83,44],[121,40],[136,51],[136,64],[128,71],[135,82],[132,92],[122,99],[128,105],[127,116],[116,121],[65,116]],colors[1],40,[0,hiker?-.012:id==="dog-walker"?-.002:-.018,hiker?.004:.019],[id==="dog-walker"?scale*1.13:scale,1,(hiker?1.14:1.04)*scale],false)
 return active=>{paint(active);for(const m of parts)m.visible=active}
}

function fabric68(model,id,i){
 let obj;model.traverse(m=>{if(m.isSkinnedMesh)obj=m})
 if(!obj)return ()=>{}
 const g=obj.geometry
 if(!g.getAttribute('cloth68')){
 const {skinIndex:skin,skinWeight:w}=g.attributes
 const mask=new Float32Array(skin.count*3)
 const attrs=obj.skeleton.bones.map(b=>{
 const hand=/^(hand|index|middle|pinky|ring|thumb)/.test(b.name),arm=/^(forearm|upperarm)/.test(b.name)
 return [hand?1:0,arm?1:0,/^(chest|spine|shoulder)/.test(b.name)?1:0]
 })
 for(let j=0;j<skin.count;j++)for(let k=0;k<4;k++){
 const a=attrs[skin.getComponent(j,k)]
 for(let t=0;t<3;t++)mask[j*3+t]+=w.getComponent(j,k)*a[t]
 }
 g.setAttribute('cloth68',new T.BufferAttribute(mask,3))
 }
 const m=obj.material=obj.material.clone()
 const cold={value:0},work={value:id==='road-worker'?1:0}
 const hue={value:C([0xc3b5a2,0x345989,0x994c36,0x7f526c,0x366960,0x50516a,0x643a39,0x586348][i%8])}
 const variant={value:id==='casual-walker'&&i%3!==1?.8:0}
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{cold68:cold,work68:work,hue68:hue,variant68:variant})
 s.vertexShader='attribute vec3 cloth68;varying vec3 fabric68;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfabric68=cloth68;')
 s.fragmentShader='varying vec3 fabric68;uniform float cold68,work68,variant68;uniform vec3 hue68;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 float coat68=smoothstep(.15,.83,fabric68.z+fabric68.y);
 float hands68=smoothstep(.025,.20,fabric68.x);
 float sleeves68=smoothstep(.41,.84,fabric68.y+fabric68.x)*work68;
 vec3 src68=diffuseColor.rgb;
 float tone68=dot(src68,vec3(.21,.72,.07));
 diffuseColor.rgb=mix(src68,hue68*(.21+tone68*2.15),variant68*coat68);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.038,.063,.099)*(.49+tone68),cold68*sleeves68);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.029,.033,.039)*(.58+tone68),cold68*hands68);`)
 }
 return yes=>cold.value=+yes
}

// Work in the actor frame. Convert desired joint directions back into each bone's parent.
function chairRig94(model,root,feet){
 const find=k=>model.getObjectByName(k),hip=find('hips'),spine=find('spine'),neck=find('neck'),eye=find('eye_L')
 const limbs=['L','R'].map((side,i)=>{
 const b=k=>find(k+'_'+side)
 return {leg:[b('thigh'),b('calf'),b('foot')],arm:[b('upperarm'),b('forearm'),b('hand')],side:i?-1:1}
 })
 const nodes=[spine,neck,...limbs.flatMap(k=>[...k.leg,...k.arm])]
 const saved=nodes.map(b=>b.quaternion.clone()),origin=model.position.clone()
 const inv=new T.Matrix4(),localQ=new T.Quaternion(),actorQ=localQ.clone()
 const xyz=b=>b.getWorldPosition(V()).applyMatrix4(inv)
 const contact=new T.Mesh(new T.PlaneGeometry(.61,.349),contact15().clone())
 contact.rotation.x=-Math.PI*.5;contact.visible=false;root.add(contact)
 let changed=false
 function restore(){
 if(!changed)return
 contact.visible=false;model.position.copy(origin)
 for(let i=0;i<nodes.length;i++)nodes[i].quaternion.copy(saved[i])
 changed=false}
 function rotate(b,q){
 b.parent.getWorldQuaternion(localQ).invert().multiply(actorQ)
 b.quaternion.premultiply(localQ.clone().multiply(q).multiply(localQ.invert())).normalize()
 b.updateWorldMatrix(false,false)}
 function point(b,from,to){rotate(b,new T.Quaternion().setFromUnitVectors(from.normalize(),to.normalize()))}
 function solve([a,b,c],dest,pole,amount,hand){
 const p=xyz(a),j=xyz(b),k=xyz(c),l=p.distanceTo(j),m=j.distanceTo(k)
 const delta=dest.sub(p),dist=cl(delta.length(),Math.abs(l-m)+.0001,l+m-.0001)
 delta.normalize()
 const along=(l*l-m*m+dist*dist)/(2*dist)
 pole.addScaledVector(delta,-pole.dot(delta)).normalize()
 const first=delta.clone().multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,l*l-along*along)))
 const last=c.getWorldQuaternion(new T.Quaternion())
 const qa=a.quaternion.clone(),qb=b.quaternion.clone(),qc=c.quaternion.clone()
 point(a,j.sub(p),first.clone())
 point(b,xyz(c).sub(xyz(b)),delta.multiplyScalar(dist).sub(first))
 c.quaternion.copy(b.getWorldQuaternion(new T.Quaternion()).invert().multiply(last))
 if(hand)rotate(c,new T.Quaternion().setFromAxisAngle(V(1,0,0),-.35))
 for(const [bone,base] of [[a,qa],[b,qb],[c,qc]])bone.quaternion.copy(base.slerp(bone.quaternion,amount))
 }
 function apply(t,seatY,depth){
 if(!t)return
 changed=true
 contact.visible=t>.64;contact.material.opacity=T.MathUtils.smoothstep(t,.64,1)
 contact.position.set(0,seatY+.009,-.379)
 nodes.forEach((b,j)=>saved[j].copy(b.quaternion))
 root.updateWorldMatrix(true,true);inv.copy(root.matrixWorld).invert();root.getWorldQuaternion(actorQ)
 const pelvis=xyz(hip),bend=Math.sin(Math.PI*t)
 const slide=t*depth-.045*bend
 model.position.y+=(seatY+.183-pelvis.y)*t
 model.position.z-=slide
 model.position.x-=pelvis.x*t
 model.updateWorldMatrix(false,true)
 rotate(spine,new T.Quaternion().setFromAxisAngle(V(1,0,0),.49*bend+.105*t))
 rotate(neck,new T.Quaternion().setFromAxisAngle(V(1,0,0),-.34*bend-.087*t))
 for(let i=0;i<2;i++){
 const {leg,arm,side}=limbs[i]
 const shoe=V(.132*side,0,.026).applyMatrix4(root.matrixWorld)
 const ankleY=floor(shoe.x,shoe.z)-root.position.y+.081
 solve(leg,V(.132*side,ankleY,.026),V(.11*side,0,1),T.MathUtils.smoothstep(t,0,.23),false)
 const knee=xyz(leg[1])
 solve(arm,V(.159*side,knee.y+.118,knee.z-.069),V(.65*side,-1,-.28),T.MathUtils.smoothstep(t,.04,.94),true)
 const {shadow,ankle,toe}=feet[i]
 const a=xyz(ankle),b=xyz(toe)
 shadow.position.copy(a).lerp(b,.57);shadow.position.y=ankleY-.061
 shadow.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);shadow.scale.setScalar(1)
 shadow.material.opacity=.83
 }
 root.updateWorldMatrix(true,true)
 return xyz(eye)
 }
 return {restore,apply}
}

function figure(coat,hat,skin,bag,beach,person27){
 const i=person15++,id=people15[person27??(i===0?0:beach?[1,2][i%2]:[1,2,1,2,1,3,2,1,2][i%9])]
 const source=cast15[id],model=skinClone15(source.scene),root=new T.Group()
 root.add(model);model.userData.body60=true
 const dress68=wear68(model,id,i)
 model.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;o.frustumCulled=false}})
 const mixer=new T.AnimationMixer(model)
 const clip=key=>source.animations.find(c=>c.name.toLowerCase().includes(key))
 let gesture95,raised95
 function greet95(t){
 if(!gesture95){
 const wave=clip('wave')
 if(!wave)return
 gesture95=wave.tracks.filter(o=>/^(shoulder|upperarm|forearm|hand)_R[.]quaternion$/.test(o.name)).map(o=>[model.getObjectByName(o.name.split('.')[0]),o.createInterpolant(),new T.Quaternion(),new T.Quaternion()])
 }
 raised95=true;const w=T.MathUtils.smoothstep(t,0,.24)*(1-T.MathUtils.smoothstep(t,1.18,1.68))
 for(const [bone,curve,ref,q] of gesture95){
 ref.copy(bone.quaternion)
 bone.quaternion.slerp(q.fromArray(curve.evaluate(t*1.14)),w)
 }
 }
 const idle=mixer.clipAction(clip(i%3?'idle':'look')||clip('idle')).play()
 const walkClip=clip('walk'),stride=mixer.clipAction(walkClip).play()
 const contact=new T.Mesh(new T.PlaneGeometry(1.09,.76),contact15())
 contact.rotation.x=-Math.PI/2;contact.position.y=.024;root.add(contact)
 // Foot contacts on the near characters. Use sole position, not pelvis height.
 const feet28=['L','R'].map(side=>{
 const ankle=model.getObjectByName('foot_'+side),toe=model.getObjectByName('toe_'+side)
 const shadow=new T.Mesh(new T.PlaneGeometry(.31,.53),contact15().clone())
 shadow.rotation.order='YXZ';shadow.rotation.x=-Math.PI*.5;shadow.visible=false;shadow.renderOrder=1
 root.add(shadow)
 return {ankle,toe,shadow,point:V(),tip:V()}})
 const chair=i===0?chairRig94(model,root,feet28):null
 const ik35=legs35(model,feet28,root),upper=upper57(model,root),baseY=model.position.y
 const inverse28=new T.Matrix4(),base28=V()
 function pose(phase,amount,run,time,terrain,strike86=-1,impact86=1){
  chair?.restore()
  if(strike86<0&&!root.visible&&!(i===0&&walk&&(U.snow.value>.47||dir.y>.048&&sun.intensity>.13)))return
  if(raised95)for(const [bone,,ref] of gesture95)bone.quaternion.copy(ref)
  raised95=false
  ik35.restore();upper.restore()
  stride.time=T.MathUtils.euclideanModulo(phase,1)*walkClip.duration
  idle.time=(time+i*.74)%idle.getClip().duration
  stride.setEffectiveWeight(amount);idle.setEffectiveWeight(1-amount);mixer.update(0)
  model.rotation.x=.103*run;model.position.y=baseY+run*(-.068-.038*Math.cos(2*tau*(phase-.174)))
 if(!time)return
 root.updateWorldMatrix(true,false)

 base28.setFromMatrixPosition(root.matrixWorld)
 dress68((temp<=5||U.snow.value>.47)&&cam.position.distanceToSquared(base28)<36*36)
 const nearby28=cam.position.distanceToSquared(base28)<18*18
 const person=i>0&&nearby28&&cam.position.distanceToSquared(base28)<100&&!beach
 if(i===0||person)ik35.apply(time,phase,run)
 upper.apply(phase,run,time,person&&walk)
 contact.visible=!nearby28
 if(nearby28)inverse28.copy(root.matrixWorld).invert()
 for(const {ankle,toe,shadow,point,tip} of feet28){
 shadow.visible=nearby28
 const striking=strike86>=0&&feet28[strike86].ankle===ankle
 if(!nearby28&&!striking)continue
 ankle.getWorldPosition(point);toe.getWorldPosition(tip)
 if(striking){
 const sole=point.clone().lerp(tip,.29)
 sole.y=floor(sole.x,sole.z)
 // Pan from the actual heel position so side steps, reversing and turning keep the right ear.
 const pan=cl(((sole.x-walker.x)*Math.cos(yaw)-(sole.z-walker.z)*Math.sin(yaw))*.95,-.29,.29)
 townSound52.step(sole,impact86,pan,strike86===0?-1:1,run,strike86)
 }
 if(!nearby28)continue
 point.lerp(tip,.57)
 const ground28=floor(point.x,point.z)
 const lift=Math.max(0,point.y-ground28-.056)
 if(amount>.34&&U.snow.value>.47)tracks67.stamp(feet28[0].ankle===ankle?feet28[0]:feet28[1],point,tip,lift,feet28[0].ankle===ankle,phase)
 shadow.material.opacity=.86*(1-T.MathUtils.smoothstep(lift,.012,.16))
 point.y=ground28+.016
 shadow.position.copy(point.applyMatrix4(inverse28))
 tip.applyMatrix4(inverse28)
 shadow.rotation.y=Math.atan2(tip.x-point.x,tip.z-point.z)
 shadow.scale.setScalar(1+lift*.82)
 }
 }
 pose(0,0,0,0,false)
 function shoePoint86(index){
 const {ankle,toe}=feet28[index]
 const p=ankle.getWorldPosition(V()).lerp(toe.getWorldPosition(V()),.29)
 p.y=floor(p.x,p.z)
 return p
 }
 return {root,pose,shoePoint86,chair,greet95}
}
function contact15(){
 if(contact15.mat)return contact15.mat
 const c=document.createElement('canvas');c.width=c.height=64
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(32,32,1,32,32,32)
 g.addColorStop(0,'rgba(15,10,5,.65)');g.addColorStop(.52,'rgba(15,10,5,.29)');g.addColorStop(1,'rgba(15,10,5,0)')
 ctx.fillStyle=g;ctx.fillRect(0,0,64,64)
 return contact15.mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})
}

const hero=figure(0xd98b30,0x974637,0xca8b62)
scene.add(hero.root)
let eye35=0
let orbitSchool=0,fp=true,yaw=0,pitch=0,dist=4.25,gait=0,blend=0,zoom=4.25,footfall=1
const vel=V(),walker=hero.root.position
function resetWalk(){
 document.dispatchEvent(new Event('spawn80'))
 yaw=cam.rotation.y;pitch=-.046;vel.setScalar(0);blend=0
 walker.copy(cam.position);walker.y=floor(walker.x,walker.z);eye35=walker.y
 hero.root.rotation.y=yaw+Math.PI;hero.root.visible=walk&&!fp
 $('perspective').hidden=!walk
}
function changeView(){fp=!fp;if(!squareTour)pitch=fp?-.038:-.15;$('perspective').textContent=fp?'Visa figur · V':'Förstaperson · V'}
$('perspective').onclick=changeView
window.addEventListener('keydown',e=>{if(e.code==='KeyV'&&!e.repeat&&walk&&e.target.tagName!=='INPUT')changeView()})
function walkFrame(dt,t,forward,right,auto){
 const v=V(right,0,-forward).applyAxisAngle(up,yaw).normalize().multiplyScalar(Math.min(1,Math.hypot(right,forward))*(keys.ShiftLeft||keys.ShiftRight?3.65:1.55))
 if(auto){
 const goal=squareTour?activePath.getPointAt(Math.min(1,auto)):stroll.getPointAt(.29+.0105*auto)
 v.copy(goal).sub(walker);v.y=0;v.clampLength(0,1.8)
 if(!squareTour&&v.lengthSq()>.1)yaw+=Math.atan2(Math.sin(Math.atan2(-v.x,-v.z)-yaw),Math.cos(Math.atan2(-v.x,-v.z)-yaw))*.08
 }
 vel.lerp(v,1-Math.exp(-9*dt))
 const delta=vel.clone().multiplyScalar(dt)
 body.setTranslation({x:walker.x,y:walker.y+.855,z:walker.z},true)
 physics.propagateModifiedBodyPositionsToColliders()
 controller.computeColliderMovement(capsule,delta)
 const mv=controller.computedMovement(),next=V(walker.x+mv.x,0,walker.z+mv.z)
 if(entry85(walker,next)||buses89.blocks(next)||againstSeat89(walker,next)||againstPier92(walker,next)||againstHulls94(walker,next)){mv.x=mv.z=0;next.x=walker.x;next.z=walker.z}
 const h=floor(next.x,next.z),len=Math.hypot(mv.x,mv.z)
 let speed=0
 const bankCheck20=channel20(next.x,next.z);if((!bankCheck20||bankCheck20[0]>.13||h>bankCheck20[1]+.45)&&h>-.05&&Math.abs(h-walker.y)<.49&&(Math.hypot(next.x,next.z)<1260||safeEnd93(next,h)||accessible74(next,h)||next.x< -1040&&next.x> -2240&&next.z> -720&&next.z<456)){
 walker.set(next.x,T.MathUtils.damp(walker.y,h,26,dt),next.z)
 speed=len/Math.max(.0001,dt)
 if(len>.0002){const target=Math.atan2(mv.x,mv.z),diff=target-hero.root.rotation.y
 hero.root.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-13*dt))}
 }
 
 blend=T.MathUtils.damp(blend,cl(speed/1.1,0,1),16,dt)
 // Interpolate cadence, not stride length. Preserve measured walk and sprint endpoints.
 const hz86=speed<=1.55?speed/1.33:T.MathUtils.lerp(1.55/1.33,3.65/2.45,cl((speed-1.55)/2.10,0,1))
 // Blend pose using the distance covered in one cycle. The loaded ankle stays planted.
 const run=hz86>0?cl((speed/hz86-1.33)/1.12,0,1):0
 gait=(gait+hz86*dt)%1
 const contactPhase28=Math.floor(((gait+.937)%1)*2)
 const strike86=contactPhase28!==footfall&&speed>.35?contactPhase28:-1
 footfall=contactPhase28
 const bob=$('bob').checked?blend:0
 const look=V(0,0,-1).applyEuler(new T.Euler(pitch,yaw,0,'YXZ'))
 // Keep the chase camera above ground when the player looks up at the gable.
 const clockView=squareTour&&(activePath===skolPath21||activePath===route22||activePath===route23||activePath===climb23||activePath===quayWalk24||activePath===cross26||activePath===link25||activePath===culture25||activePath===market25)&&!fp
 orbitSchool=clockView?1:fp?0:T.MathUtils.damp(orbitSchool,0,5,dt);if(orbitSchool>.001)look.set(0,0,-1).applyEuler(new T.Euler(T.MathUtils.lerp(pitch,-.035,orbitSchool),yaw,0,'YXZ'))
 eye35=Math.abs(eye35-walker.y)>.57?walker.y:T.MathUtils.damp(eye35,walker.y,13,dt)
 const center=V(walker.x,eye35+1.44,walker.z)
 ray.set(center,look.clone().negate());ray.far=dist+.26
 const hit=ray.intersectObjects([objects.Byggnader,objects.Tak,objects.Terrang,objects.Bilar,retail,...cameraWalls79,...southObstacles],true)[0]
 const desired=hit?Math.max(.08,hit.distance-.29):dist
 zoom=Math.min(desired,T.MathUtils.damp(zoom,desired,6,dt))
 const eyes=fp||zoom<.78
 hero.root.visible=!eyes
 hero.pose(gait,blend,run,t,true,strike86,(.43+.57*blend)*(1+.24*run))
 // The hiker's measured head apex falls at 0.32 and 0.82 of the stride.
 const cycle28=gait*tau,vertical28=-Math.cos(2*(cycle28-.44))
 const offset=V(Math.sin(cycle28)*.022*bob,(.017+.014*run)*bob*vertical28+.0033*Math.sin(t*2.3),.007*bob*Math.cos(cycle28*2)).applyAxisAngle(up,hero.root.rotation.y-Math.PI)
 if(!eyes)offset.multiplyScalar(.32)
 cam.position.copy(center).add(offset)
 if(eyes)cam.position.y+=.23
 else cam.position.addScaledVector(look,-zoom)
 cam.rotation.set((eyes?pitch:pitch*(1-.64*orbitSchool))+.0027*bob*Math.sin(2*(cycle28-.44)),yaw,(eyes?.0045:.0014)*bob*Math.sin(cycle28),'YXZ')
}

function accessible74(p,y){
 const [x,z]=local12(p)
 if(edge74(-x,z)<5||y<.38)return false
 const surface=flowerHeight74(-x,z)
 return Number.isFinite(surface)&&Math.abs(surface-y)<.17
}

function againstSeat89(p,q){
 const [x,z]=local12(q)
 if(!(x>906.25&&x<1163.4||x>690.75&&x<872))return false
 const [a,b]=local12(p)
 return Math.abs(z-bankZ89(x)-1.65)<.46&&Math.abs(z-bankZ89(x)-1.65)<Math.abs(b-bankZ89(a)-1.65)
}

function againstPier92(p,q){
 const [x,z]=local12(q)
 if(x<894||x>909||z<93||z>119)return false
 const test=(x,z)=>{
 const u=.97445*(x-904.49)-.22465*(z-117.24),d=-.22465*(x-904.49)-.97445*(z-117.24)
 const post=Math.min(Math.hypot(u+1.52,d-3.68)-.43,Math.hypot(u-1.86,d-3.95)-.56)
 const ladder=Math.min(Math.hypot(u+2.961,d-20.86)-.622,Math.hypot(u+3.74,d-19.36)-.624)
 const rail=$('season').selectedIndex===2?Math.min(Math.max(Math.abs(Math.abs(u)-1.214)-.235,6.21-d,d-18.79),Math.max(1.015-Math.abs(u),Math.abs(d-18.57)-.238)):1
 return Math.min(post,ladder,rail)}
 const dist=test(x,z)
 return dist<0&&dist<test(...local12(p))
}
