// One indexed, articulated mesh per bird. Local +Z points towards the bill.
const flight62=(()=>{
 const feather=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.8})
 const flock=[],routes=[]
 function bird(){
 const pos=[],rgb=[],idx=[],flex=[]
 const put=(x,y,z,tint)=>{const j=pos.length/3;pos.push(x,y,z);rgb.push(...C(tint).toArray());return j}
 const tile=(a,b,c,d,flip=false)=>flip?idx.push(a,c,b,a,d,c):idx.push(a,b,c,a,c,d)
 function spindle(rings,tint,x=0,n=12){
 let prev
 for(const [z,y,w,h,coat] of rings){
 const start=pos.length/3
 for(let k=0;k<n;k++){
 const a=k*tau/n
 put(x+w*Math.cos(a),y+h*Math.sin(a),z,Math.sin(a)>.31&&coat?coat:tint)
 }
 if(prev!=null)for(let k=0;k<n;k++){
 const j=(k+1)%n;tile(prev+k,prev+j,start+j,start+k)
 }
 prev=start
 }}
 const pearl=0xf5f4ed,back=0x9caab5,ink=0x212329
 spindle([[-.245,.025,.004,.004,back],[-.146,.018,.052,.045,back],[-.054,.003,.082,.073,back],[.066,.001,.076,.079,back],[.125,.022,.054,.064],[.162,.059,.046,.048],[.197,.076,.052,.052],[.229,.075,.042,.04],[.25,.069,.004,.004]],pearl)
 spindle([[.222,.068,.022,.016],[.278,.062,.014,.013],[.296,.057,.009,.011],[.299,.049,.001,.001]],0xe4ae36,0,8)
 for(const sign of [-1,1]){
 spindle([[.199,.084,0,0],[.207,.084,.006,.007],[.215,.084,0,0]],ink,sign*.049,6)
 for(let j=0;j<5;j++){
 const u=j/5,v=(j+1)/5
 tile(put(sign*u*.04,.025,-.148,back),put(sign*v*.04,.025,-.148,back),put(sign*v*.109,.033,-.285+v*v*.034,pearl),put(sign*u*.109,.033,-.289+u*u*.034,pearl),sign<0)
 }
 // Shoulder, elbow, wrist, then overlapping outer flight feathers.
 let prev
 for(const [x,y,z,chord] of [[.042,.035,.092,.183],[.163,.057,.086,.211],[.242,.062,.112,.202],[.33,.034,.15,.211],[.423,.014,.105,.174],[.523,-.006,.014,.117],[.592,-.021,-.077,.058],[.636,-.031,-.138,.005]]){
 const row=[]
 for(let j=0;j<=4;j++){
 const t=j/4
 const a=put(sign*x,y+.021*Math.sin(Math.PI*t),z-chord*t,x>.52&&j<4?ink:j===4?pearl:back)
 row.push(a);flex.push([a,x,sign,t])
 if(prev&&j)tile(prev[j-1],row[j-1],a,prev[j],sign<0)
 }
 prev=row
 }
 }
 const geo=new T.BufferGeometry(),p=new T.Float32BufferAttribute(pos,3)
 geo.setAttribute('position',p);geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(idx)
 geo.computeVertexNormals();geo.boundingSphere=new T.Sphere(V(),.83)
 p.setUsage(T.DynamicDrawUsage)
 const o=new T.Mesh(geo,feather);o.name='Mås över Vättern';scene.add(o)
 return {o,wing(t,weight){
 const angle=weight*(.24+.63*Math.sin(t)),fold=weight*(.67*Math.sin(t-.96)-.21)
 for(const [j,x,s,u] of flex){
 const l=Math.min(.29,x-.042),q=Math.max(0,x-.332)
 const twist=angle+fold-.22*weight*u
 p.setXYZ(j,s*(.042+l*Math.cos(angle)+q*Math.cos(twist)),pos[j*3+1]+l*Math.sin(angle)+q*Math.sin(twist),pos[j*3+2]-.044*weight*q*Math.cos(t))
 }
 p.needsUpdate=true;geo.computeVertexNormals()
 }}
 }
 function route(pts,arr){
 const curve=new T.CatmullRomCurve3(pts.map(a=>quay12(...a)),true)
 routes.push(curve)
 for(const [phase,speed,h,size] of arr){
 const b=bird();b.o.scale.setScalar(size)
 flock.push({...b,curve,s:phase,rate:speed/curve.getLength(),h,seed:flock.length*2.79})
 }}
 route([[121,31,3.8],[106.6,19,3.0],[112,-10,5.3],[134,-26,8.5],[158,3,7.4],[157,47,5.3],[139,58,4.2]],[[.01,8,0,1],[.086,8,1.15,.94],[.49,8,1.6,.89]])
 route([[-107,77,4.6],[-153,86,2.7],[-211,90,4.8],[-236,74,7],[-181,41,9],[-91,54,7]],[[.17,8.7,0,1],[.52,8.7,.77,.94]])
 route([[-54,40,18],[12,57,20],[74,47,18],[80,-14,16],[22,-48,21],[-46,-24,20]],[[.01,9.7,0,.98],[.11,9.7,2,1.08],[.65,9.7,1,1]])
 route([[-247,77,5.6],[-280,79,3.6],[-303,62,4.6],[-347,41,7.2],[-314,24,10.6],[-250,43,9.6]],[[.14,8.5,0,.96],[.67,8.5,1.9,1.02]])
 let seconds=0
 const ahead=V(),d=V(),tangent=V()
 function tick(dt){
 seconds+=dt
 const rain=U.rain.value
 for(const b of flock){
 const {o,seed,curve}=b
 b.s=(b.s+dt*b.rate*(1+.017*speed38))%1
 curve.getPointAt(b.s,o.position)
 o.position.y+=b.h+.27*Math.sin(seconds*1.1+seed)
 const dist=cam.position.distanceToSquared(o.position)
 o.visible=walk&&dist<175**2&&U.day.value>.09&&rain<.75&&U.snow.value<.6
 if(!o.visible)continue
 curve.getPointAt((b.s+.004)%1,ahead)
 d.copy(ahead).sub(curve.getPointAt(b.s,tangent)).normalize()
 curve.getPointAt((b.s+.018)%1,tangent).sub(ahead).normalize()
 const bank=cl((d.x*tangent.z-d.z*tangent.x)*3.1,-.73,.73)
 o.rotation.set(-Math.asin(d.y),Math.atan2(d.x,d.z),bank,'YXZ')
 const stroke=T.MathUtils.smoothstep(Math.sin(seconds*1.37+seed)+.72*d.y,.31,.89)
 if(dist<85**2||b.last!==0)b.wing(seconds*(18+Math.sin(seed))+seed,dist<85**2?stroke:0)
 b.last=dist<85**2?stroke:0
 }}
 function nearest(p){
 let best=52**2,source=null;cam.getWorldDirection(ahead)
 for(const {o} of flock)if(o.visible){
 const d=o.position.distanceToSquared(p)
 const view=ahead.dot(tangent.copy(o.position).sub(p).normalize())
 const score=d*(1+.94*(1-view))
 if(d<52**2&&score<best){best=score;source=o.position}
 }
 return source
 }
 return {tick,nearest,flock,routes}
})()
if(location.hash==='#masar62'){
 stop();manual();$('season').selectedIndex=0;$('time').value=910
 setWeather(6);update();place(swim39)
 const p=south39(73.73,15.26),q=quay12(113,18)
 cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(q.x,cam.position.y,q.z);resetWalk();pitch=.07
}
