// South landing. The water ladder is interpretive, the slab footprint follows the orthophoto.
const bath90=(()=>{
 const origin=landing90(0),d=landing90(1).sub(origin),frame=new T.Group()
 frame.name='Strandpromenaden · södra badplatsen';frame.position.copy(origin);frame.rotation.y=Math.atan2(d.x,d.z);scene.add(frame)
 const blocks=[],fittings=[],grit=[],obj=new T.Object3D()
 let state=109184
 const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 function box(group,u,y,v,w,h,l,color,tilt=0){
 obj.position.set(u,y,v);obj.rotation.set(tilt,0,0);obj.scale.set(w,h,l);obj.updateMatrix();group.push([obj.matrix.clone(),C(color)])}
 const c=document.createElement('canvas');c.width=c.height=512
 const ctx=c.getContext('2d'),img=ctx.createImageData(512,512)
 for(let i=0;i<512*512;i++){
 const x=i%512,y=i>>9,a=2*Math.PI/512
 const shade=211+45*(random()-.5)+3*Math.sin(a*x*4+Math.sin(y*.05))*Math.cos(a*y*6)+2*Math.sin(a*(y*12-x*6)+2*Math.cos(x*.17))-(random()<.037?random()*85:0)
 img.data.set([shade,shade,shade,255],i*4)}
 ctx.putImageData(img,0,0)
 const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;map.colorSpace=T.SRGBColorSpace
 const concrete=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.0018,roughness:.89}),steel=new T.MeshStandardMaterial({metalness:.47,roughness:.31})
 const deck=1.173
 box(blocks,0,.37,3.55,3.48,1.176,7.05,'#838078')
 box(blocks,0,.052,3.54,3.49,.355,7.07,'#4e5343')
 box(blocks,0,1.023,3.55,3.53,.174,7.08,'#716960')
 for(let i=0;i<4;i++)box(blocks,0,deck-.079,(i+.5)*1.775,3.56,.158,1.765,['#cec7bb','#c5bfb3','#cbc6bc','#c4bcb1'][i])
 const end=bankH89(1091.59)+.028
 const ht=v=>v>10.45?end-(v-10.45)*.097:deck+(end-deck)*Math.max(0,(v-7.1)/3.35)
 box(blocks,0,ht(8.775)-.104,8.775,3.53,.208,3.36,'#dbc9ad',Math.atan((deck-end)/3.35))
 box(blocks,0,ht(10.855)-.095,10.855,3.53,.19,.833,'#dbc9ad',Math.atan(.097))
 const pts=[],idx=[]
 for(const v of [0,7.1,10.45,11.26]){
 for(const u of [-1.77,1.77])pts.push(...landing90(v,u).setY(ht(v)).toArray())
 const i=pts.length/3-2;if(i)idx.push(i-2,i,i-1,i,i+1,i-1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(idx);g.boundsTree=new MeshBVH(g)
 const ground=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}));ground.visible=false;ground.userData.walk69='stone';ground.updateMatrixWorld(true);floors.push(ground)
 for(const x of [.64,1.23]){
 const curve=new T.CatmullRomCurve3([V(x,-.75,-.21),V(x,1.57,-.21),V(x,1.86,-.17),V(x,1.99,.018),V(x,1.99,.33),V(x,1.86,.51),V(x,1.59,.55),V(x,deck,.55)])
 const rail=new T.Mesh(new T.TubeGeometry(curve,64,.025,10,false),steel);rail.castShadow=true;frame.add(rail)
 box(fittings,x,deck+.009,.55,.145,.018,.158,'#c2c7ca')
 for(const side of [-1,1])box(fittings,x+side*.051,deck+.021,.55,.015,.013,.018,'#585a59')
 for(const y of [.44,.88])box(fittings,x,y,-.106,.054,.045,.214,'#bfc4c6')}
 for(let i=0;i<7;i++){
 const y=.965-i*.262
 box(fittings,.935,y,-.215,.586,.039,.127,'#c3caca')
 for(let j=0;j<4;j++)box(fittings,.935,y+.021,-.251+.025*j,.493,.005,.009,'#4b504f')}
 for(const u of [-1.55,1.55])for(const v of [.25,6.85]){
 box(fittings,u,deck+.003,v,.117,.008,.102,'#65625b')
 box(fittings,u,deck+.008,v,.084,.004,.058,'#303635')
 box(fittings,u,deck+.014,v,.015,.014,.078,'#989d96')}
 for(let j=0;j<330;j++){
 const u=(random()<.5?-1:1)*(1.96+random()*2.2),v=2.2+random()*5.6,p=landing90(v,u),y=floor(p.x,p.z)
 if(y<-.48||y>1.17)continue
 const sz=.045+.26*random()**2
 obj.position.set(u,y-.016,v);obj.rotation.set(random(),random()*6,random());obj.scale.set(sz*1.25,sz*.78,sz);obj.updateMatrix()
 grit.push([obj.matrix.clone(),C(['#88837b','#a89b8c','#706663','#94847d'][j%4]).multiplyScalar(y<.24?.55:1)])}
 for(const [ary,mat] of [[blocks,concrete],[fittings,steel],[grit,new T.MeshStandardMaterial({roughness:.9})]]){
 const mesh=new T.InstancedMesh(ary===grit?new T.DodecahedronGeometry(1):new T.BoxGeometry(),mat,ary.length)
 ary.forEach(([a,b],i)=>{mesh.setMatrixAt(i,a);mesh.setColorAt(i,b)});mesh.receiveShadow=true;mesh.castShadow=ary!==grit;frame.add(mesh)}
 return ()=>{frame.visible=(walk?walker:cam.position).distanceToSquared(origin)<(walk?160:440)**2}
})()
