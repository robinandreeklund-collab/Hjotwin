const marketFrame=(()=>{
 const m=cobbleMaterial
 const stalls=new T.Group();scene.add(stalls)
 const colliders=[],batches=new Map()
 const cloth=0xfff3d9,oak=0x9b6941,iron=0x393e39
 let seed=414
 const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function stand(x,z,rot,tone,flowers){
 const transform=new T.Matrix4().makeRotationY(rot).setPosition(x,floor(x,z),z)
 const add=(m,geo,X,Y,Z)=>{if(geo.index)geo=geo.toNonIndexed();geo.translate(X,Y,Z).applyMatrix4(transform);if(!batches.has(m))batches.set(m,[]);batches.get(m).push(geo)}
 const box=(m,X,Y,Z,w,h,d,t=0)=>add(m,new T.BoxGeometry(w,h,d).rotateX(t),X,Y,Z)
 for(const i of [-1,1])for(const j of [-1,1]){
 box(iron,i*1.82,1.08,j*1.21,.046,2.38,.046)
 box(iron,i*1.82,2.55,j*.6,.049,.05,1.58,j*.4)
 box(iron,i*1.82,.05,j*1.21,.24,.14,.24)
 }
 for(let i=0;i<20;i++)for(const j of [-1,1]){
 const X=(i-9.5)*.216,c=i%2?tone:cloth
 box(c,X,2.53,j*.76,.217,.024,1.66,j*.406)
 box(c,X,2.134,j*1.515,.217,.19,.023)
 add(c,new T.CircleGeometry(.108,12).rotateY(j<0?Math.PI:0),X,2.05,j*1.515)
 }
 for(const j of [-1,1])for(let i=0;i<24;i++)box(cloth,2.11*j,2.2,i*.121-1.39,.02,.025+.58*(1-Math.abs(i-11.5)/12),.123)
 box(oak,0,.7,.97,3.54,.12,.87)
 box(tone,0,.39,1.36,3.52,.68,.04)
 for(let i=-2;i<=2;i++){
 let X=i*.69
 for(const j of [-1,1]){
 for(let l=0;l<2;l++)box(oak,X,.81+l*.103,.97+j*.353,.676,.084,.019)
 box(oak,X+j*.326,.87,.97,.028,.22,.71)}
 for(let j=0;j<68;j++){
 const u=X+R()*.55-.28,v=.695+R()*.55
 const y=.96+R()*(flowers?.32:.075)
 const col=flowers?[0xf5c939,0xcc4236,0xffeee0,0x9665aa,0xe68b9a]:[0xbe3c20,0xaec453,0xeb8837,0xf2bd56,0x91323d]
 if(flowers)add(0x415726,new T.CylinderGeometry(.017,.032,y-.86,5),u,(y+.86)/2,v)
 if(flowers){
 for(let f=0;f<6;f++){
 const angle=f*Math.PI/3
 add(col[i+2],new T.OctahedronGeometry(.036).scale(1,.42,.69).rotateZ(.59).rotateY(-angle),u+.036*Math.cos(angle),y,v+.036*Math.sin(angle))
 }
 add(0xd99b24,new T.IcosahedronGeometry(.025,0),u,y+.012,v)
 }else add(col[2+i],new T.IcosahedronGeometry(.032+R()*.032,1),u,y,v)
 }}
 const p=V(0,.52,1).applyMatrix4(transform)
 colliders.push(physics.createCollider(RAPIER.ColliderDesc.cuboid(1.82,.67,.5).setTranslation(p.x,p.y,p.z).setRotation(new T.Quaternion().setFromRotationMatrix(transform))))
 }
 stand(-352,36,.85,0x8e3831,true);stand(-354.8,29,.92,0x384f44,false)
 stand(-338.4,32,-.82,0xdbbc80,true);stand(-335,25,-.9,0x883b32,false)
 stand(-358.4,22,1.04,0xd4a652,true)
 for(const [color,list] of batches){const o=new T.Mesh(mergeGeometries(list),new T.MeshStandardMaterial({color,roughness:.88,side:T.DoubleSide}));o.castShadow=o.receiveShadow=true;stalls.add(o)}
 const toggle=$('market')
 toggle.onclick=()=>{stalls.visible=!stalls.visible;toggle.textContent=stalls.visible?'Torghandel · på':'Torghandel · av';colliders.forEach(c=>c.setEnabled(stalls.visible));r.shadowMap.needsUpdate=true}
 let lastShadow=-1
 const visitors=[]
 for(let i=0;i<8;i++){
 const actor=figure([0x6a483d,0x59645c,0xa98056,0x303f58,0xb05d43,0x435b6e,0xbdb6a4,0x283831][i],0x473632,i%3?0xcd9576:0x986548,i%2===0)
 actor.root.scale.setScalar(.91+.034*(i%4));stalls.add(actor.root);visitors.push(actor)
 }
 const stationary=[[-354.8,29,.92],[-335,25,-.9],[-353,30,-2.14],[-336.6,26.5,2.1]]
 return ()=>{
 m.roughness=.92-.62*memory
 if(!stalls.visible)return
 const now=U.elapsed.value
 if(walk&&Math.hypot(walker.x+346,walker.z-23)<78&&now-lastShadow>.12){lastShadow=now;r.shadowMap.needsUpdate=true}
 visitors.forEach(({root,pose},i)=>{
 root.visible=Math.hypot(cam.position.x+346,cam.position.z-23)<76
 if(!root.visible)return
 let x,z,angle
 if(i<4){[x,z,angle]=stationary[i];angle+=.17*Math.sin(now*.81+i*2)}
 else{
 const t=now*.118+1.57*i,radius=8.7+(i%2)*2
 x=-346+radius*Math.cos(t);z=16+4.4*Math.sin(t)
 angle=Math.atan2(-radius*Math.sin(t),4.4*Math.cos(t))
 }
 root.position.set(x,floor(x,z),z);root.rotation.y=angle
 pose((now*.72+i*.24)%1,i<4?0:.73,0,now+i,false)
 })
 }
})()
