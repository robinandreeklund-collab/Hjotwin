import {BatchedRenderer, ParticleSystem,ConstantValue,SphereEmitter} from 'three.quarks'
const chin68=hero.root.getObjectByName('head'),mouth68=V()
const puffBatch=new BatchedRenderer()
scene.add(puffBatch)
const mistPuffs=new ParticleSystem({duration:3,looping:true,worldSpace:true,shape:new SphereEmitter({radius:.12}),startLife:new ConstantValue(.94),startSpeed:new ConstantValue(.115),startSize:new ConstantValue(.24),emissionOverTime:new ConstantValue(0),material:new T.MeshBasicMaterial({map:glowMat.map,color:0xfff9f1,transparent:true,opacity:.08,depthWrite:false})})
scene.add(mistPuffs.emitter);puffBatch.addSystem(mistPuffs)
const shade=new T.Mesh(new T.PlaneGeometry(1.34,.83),new T.MeshBasicMaterial({map:glowMat.map,color:0x070504,transparent:true,opacity:.78,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}))
shade.rotation.x=-Math.PI*.5;scene.add(shade)
const trimMat=new T.MeshStandardMaterial({roughness:.65})
const detailRoot=new T.InstancedMesh(box,trimMat,26000)
detailRoot.castShadow=true;detailRoot.receiveShadow=true
let di=0
function timber(x,y,z,w,h,d,angle,color){
 if(di>=26000)return
 instance(detailRoot,di,x,y,z,w,h,d,angle);detailRoot.setColorAt(di++,C(color))
}
const windows=[],facade=objects.Glas.geometry.attributes.position
for(let i=0;i<facade.count-5;i+=6){
 const a=V().fromBufferAttribute(facade,i),b=V().fromBufferAttribute(facade,i+1),top=V().fromBufferAttribute(facade,i+2)
 if(a.y<0)continue
 const mid=a.clone().lerp(b,.5),w=a.distanceTo(b),h=top.y-b.y
 if(w<.4||h<.45||Math.hypot(mid.x+248,mid.z+50)>254)continue
 const angle=Math.atan2(a.z-b.z,b.x-a.x),dx=Math.sin(angle),dz=Math.cos(angle)
 const x=mid.x+dx*.055,z=mid.z+dz*.055
 timber(x,a.y-.06,z,w+.32,.105,.23,angle,0xd1c7b5)
 timber(x,a.y+h+.075,z,w+.29,.115,.16,angle,0xf4eee2)
 for(const j of [a,b])timber(j.x+dx*.004,a.y+h/2,j.z+dz*.004,.098,h,.095,angle,0xeee7d8)
 if(a.y-floor(x,z)<1.9)windows.push({x,y:a.y,z,w,h,angle,dx,dz})
}
const wallPos=objects.Byggnader.geometry.attributes.position
for(let i=0;i<wallPos.count-5;i+=6){
 const a=V().fromBufferAttribute(wallPos,i),b=V().fromBufferAttribute(wallPos,i+1),top=V().fromBufferAttribute(wallPos,i+2),tip=V().fromBufferAttribute(wallPos,i+5)
 if(a.y<0)continue
 const width=a.distanceTo(b),h=top.y-b.y
 if(h<3||width<3||Math.abs(top.y-tip.y)>.12||Math.hypot(a.x+240,a.z+50)>254)continue
 const angle=Math.atan2(a.z-b.z,b.x-a.x),dx=Math.sin(angle),dz=Math.cos(angle)
 timber((a.x+b.x)/2+dx*.125,top.y-.22,(a.z+b.z)/2+dz*.125,width,.19,.29,angle,0xf2eee2)
 timber((a.x+b.x)/2+dx*.31,top.y-.19,(a.z+b.z)/2+dz*.31,width+.08,.112,.12,angle,0x424240)
 const c=a.clone().lerp(b,.2/width)
 timber(c.x+dx*.108,a.y+h/2,c.z+dz*.108,.108,h-.27,.108,angle,0x525555)
 for(const j of [a,b])timber(j.x+dx*.05,a.y+h/2,j.z+dz*.05,.175,h,.12,angle,0xe9e3ce)
}
const glassProps=new T.Group();scene.add(glassProps)
const busy=[]
for(const d of businesses.filter(d=>d.visible&&![pav42,iceShop,system18,living18,clinic18,bry43].includes(d))){
 const list=windows.filter(v=>Math.hypot(d.x-v.x,d.z-v.z)<14&&!busy.some(u=>Math.hypot(u.x-v.x,u.z-v.z)<3))
 const score=v=>{
 const outward=V(v.x+v.dx*3,80,v.z+v.dz*3)
 hitTest.set(outward,V(0,-1,0));hitTest.far=95
 const f=hitTest.intersectObjects([...floors,objects.Tak],false)[0]?.object
 return Math.hypot(v.x-d.x,v.z-d.z)+(f===objects.Tak?30:f===objects.Terrang?7:0)}
 const v=list.map(v=>[score(v),v]).sort((a,b)=>a[0]-b[0])[0]
 if(!v||v[0]>13)continue
 if(Math.hypot(v[1].x+282,v[1].z-2)<12)continue;busy.push(v[1])
 const {x,y,z,dx,dz,w,h,angle}=v[1],colour=[0x244d48,0x743c30,0x172b3a,0x345341][busy.length%4]
 const paper=document.createElement('canvas');paper.width=768;paper.height=144
 const brush=paper.getContext('2d');brush.fillStyle='#'+C(colour).getHexString();brush.fillRect(0,0,768,144)
 brush.strokeStyle='#e7c68e';brush.lineWidth=4;brush.strokeRect(10,10,748,124)
 brush.textAlign='center';brush.fillStyle='#fff1cf';brush.font='bold 59px Georgia';brush.fillText(d.name,384,92,700)
 const signTexture=new T.CanvasTexture(paper);signTexture.colorSpace=T.SRGBColorSpace;signTexture.anisotropy=4
 const sign=new T.Mesh(new T.PlaneGeometry(2.14,.4),new T.MeshStandardMaterial({map:signTexture,roughness:.75}))
 sign.position.set(x+dx*.15,y+h+.35,z+dz*.15);sign.rotation.y=angle;glassProps.add(sign)
 timber(x+dx*.09,y+h+.35,z+dz*.09,2.2,.46,.09,angle,colour)
 for(let j=-4;j<=4;j++){
 const off=j*.218
 timber(x+dx*.42+dz*off,y+h+.085,z+dz*.42-dx*off,.219,.066,.83,angle,j%2?0xe9ddc9:colour)
 timber(x+dx*.815+dz*off,y+h+.014,z+dz*.815-dx*off,.219,.16,.045,angle,j%2?0xe9ddc9:colour)
 }
}
detailRoot.count=di;scene.add(detailRoot)
function detailsFrame(dt,time){
 shade.visible=hero.root.visible;shade.position.copy(walker);shade.position.y=floor(walker.x,walker.z)+.022;shade.rotation.z=hero.root.rotation.y
 const near=walk||cam.position.y<82
 detailRoot.visible=near;glassProps.visible=near
 if(hero.root.visible&&temp<4)mistPuffs.emitter.position.copy(chin68.localToWorld(mouth68.set(0,.01,.158)))
 mistPuffs.emissionOverTime.value=hero.root.visible&&temp<4&&Math.sin(time*2.7)>.45?24:0
 puffBatch.update(dt)
 if(walk&&blend>.025&&Math.floor(time*15)!==Math.floor((time-dt)*15))r.shadowMap.needsUpdate=true
}

