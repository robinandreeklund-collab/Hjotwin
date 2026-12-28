{
// FID 3435. Local axes follow the lakeside wall and the western return, heights are lake-relative.
 const q=(x,z,h=0)=>quay12(831.97+.98157*x+.1911*z,162.85-.1911*x+.98157*z,h)
 const ground=(x,z)=>{const a=q(x,z);return floor(a.x,a.z)}
 const convert=(x,z)=>{const [u,v]=local12({x,z});return [(u-831.97)*.98157-(v-162.85)*.1911,(v-162.85)*.98157+(u-831.97)*.1911]}
 const origin=q(0,0),east=q(1,0).sub(origin),yaw=Math.atan2(-east.z,east.x)
 const buckets=new Map(),paint=new Map()
 const C96=v=>{if(!paint.has(v))paint.set(v,new T.Color(v));return paint.get(v)}
 function add(g,k,c,uv=1){
 const geo=g.index?g.toNonIndexed():g,at=geo.attributes
 if(!at.normal)geo.computeVertexNormals()
 let b=buckets.get(k)
 if(!b){b={p:[],n:[],uv:[],rgb:[]};buckets.set(k,b)}
 const tint=C96(c)
 for(let i=0;i<at.position.count;i++){
 let x=at.position.getX(i),y=at.position.getY(i),z=at.position.getZ(i)
 const p=q(x,z,y),n=V().fromBufferAttribute(at.normal,i)
 const u=at.uv?.getX(i),v=at.uv?.getY(i)
 if(!uv)b.uv.push(u,v)
 else if(Math.abs(n.y)>.77)b.uv.push(x/uv,z/uv)
 else b.uv.push((Math.abs(n.z)>.65?x:z)/uv,y/uv)
 n.applyAxisAngle(V(0,1,0),yaw)
 b.p.push(p.x,p.y,p.z);b.n.push(n.x,n.y,n.z);b.rgb.push(tint.r,tint.g,tint.b)
 }}
 const cub=(k,c,x,y,z,w,h,d)=>add(new T.BoxGeometry(w,h,d).translate(x,y,z),k,c,k==='wall'?3.26:k==='slab'?2.9:1.55)
 const box=(...v)=>cub('frame',...v)
 const pole=(c,a,b,r,k='frame',edges=8)=>{
 const p=V(...a),d=V(...b).sub(p)
 const g=new T.CylinderGeometry(r,r,d.length(),edges).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize())).translate(...p.addScaledVector(d,.5).toArray())
 add(g,k,c)}
 function plane(k,c,a,b,d,e,uv){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([a,b,d,a,d,e].flat(),3))
 if(uv)g.setAttribute('uv',new T.Float32BufferAttribute([uv[0],uv[1],uv[2],uv[0],uv[2],uv[3]].flat(),2))
 add(g,k,c,uv?0:2.31)
 }
 const ghost=new T.MeshBasicMaterial({side:T.DoubleSide})
 function barrier(x,y,z,w,h,d,angle=0){
 const p=q(x,z,y),rot=new T.Quaternion().setFromAxisAngle(V(0,1,0),yaw+angle)
 physics.createCollider(RAPIER.ColliderDesc.cuboid(w/2,h/2,d/2).setTranslation(p.x,y,p.z).setRotation(rot))
 const m=new T.Mesh(new T.BoxGeometry(w+.021,h,d+.021),ghost);m.name='Jönköpingsvägen 9 · kollision';m.position.copy(p);m.quaternion.copy(rot);m.updateMatrixWorld(true);cameraWalls79.push(m)
 }
 const trim=0xf5eddb,ivory=0xfff9ef,shade=0x9a9280,slate=0x413f3d,dark=0x303935,stone=0x92877a,wall=0xf0dfbb,brass=0xb39465,green=0x39594c
 const W=9.993,D=8.807,H=7.106
 // High basement on the landward slope and a broken hipped roof.
 cub('plinth',stone,W/2,2.81,D/2,W+.043,2.53,D+.034)
 cub('wall',wall,W/2,5.631,D/2,W,3.184,D)
 cub('wall',wall,W/2,8.52,D/2,W,2.997,5.776)
 for(const x of [0,W])for(const i of [1,-1]){
 const z=i===1?0:D
 plane('wall',wall,[x,7.05,z],[x,7.05,z+i*1.59],[x,10.02,z+i*1.59],[x,7.64,z])
 }
 box(shade,W/2,4.059,D/2,W+.137,.079,D+.132)
 box(trim,W/2,4.136,D/2,W+.159,.091,D+.169)
 for(const x of [.073,W-.073])for(const z of [.061,D-.061])box(trim,x,5.613,z,.207,2.934,.186)
 barrier(W/2,5.48,D/2,W,6.91,D)
 barrier(W/2,9.42,D/2,W-.03,2.29,5.69)
 const brick=0xa5543e
 const eaves=[[-.42,7.065,-.448],[W+.42,7.065,-.448],[W+.42,7.065,D+.448],[-.42,7.065,D+.448]]
 const base=[[-.42,10.021,1.56],[W+.42,10.021,1.56],[W+.42,10.021,D-1.56],[-.42,10.021,D-1.56]]
 const L=[2.55,11.704,D/2],R=[W-2.55,11.704,D/2]
 for(const i of [0,2]){
 const a=eaves[i],b=eaves[i+1],A=base[i],B=base[i+1],l=i===0?L:R,r=i===0?R:L
 const uv=(p,h)=>[p[0],h]
 plane('tile',brick,a,A,B,b,[uv(a,0),uv(A,3.573),uv(B,3.573),uv(b,0)])
 plane('tile',brick,A,l,r,B,[uv(A,0),uv(l,3.31),uv(r,3.31),uv(B,0)])
 const z=i===0?-.43:D+.43
 box(trim,5,6.966,z,W+.91,.209,.081)
 box(shade,5,6.986,z+(i===0?.194:-.194),W+.78,.056,.398)
 pole(slate,[-.48,7.06,z+(i===0?-.077:.077)],[W+.48,7.06,z+(i===0?-.077:.077)],.073)
 pole(0x9d4734,A,B,.061)
 for(let n=0;n<19;n++){let x=-.23+.585*n;box(0x675a50,x,6.985,z+(i===0?-.064:.064),.031,.109,.147)}
 for(const x of [.075,W-.075]){
 const sign=i===0?1:-1,t=z+.307*sign
 pole(slate,[x,7.028,z],[x,6.629,t],.049)
 pole(slate,[x,6.66,t],[x,3.51,t],.047)
 pole(slate,[x,3.55,t],[x,3.43,t-.126*sign],.048)
 for(const y of [6.41,4.14,3.64])pole(shade,[x,y,t],[x,y+.047,t],.057)
 }}
 for(const [a,b,r] of [[0,3,L],[2,1,R]]){
 const A=base[a],B=base[b]
 plane('tile',brick,A,B,r,r,[[A[2],0],[B[2],0],[r[2],3.42],[r[2],3.42]])
 for(const j of [a,b]){
 pole(0xa65239,base[j],r,.098,'frame',12)
 pole(trim,eaves[j],base[j],.084)
 pole(0xba6648,[eaves[j][0],eaves[j][1]+.063,eaves[j][2]],[base[j][0],10.101,base[j][2]],.063)}
 box(trim,A[0],9.907,D/2,.116,.204,D-2.91)
 }
 pole(0xaf5033,L,R,.113,'frame',12)
 for(let i=0;i<14;i++){const x=L[0]+i*.355;pole(0x913e2c,[x,11.698,D/2],[x+.026,11.698,D/2],.121)}
 cub('plinth',0x773c2c,4.16,11.73,4.11,1.16,1.96,.79)
 box(dark,4.16,12.722,4.11,1.28,.127,.91)
 for(let i=0;i<4;i++)box(0x261e1b,3.744+i*.259,12.795,4.11,.173,.027,.58)

