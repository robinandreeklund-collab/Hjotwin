// Local precipitation around the viewer
const N=3800,drop=new Float32Array(N*3)
for(let i=0;i<drop.length;i++)drop[i]=Math.random()*40-20
const particles=new T.BufferGeometry();particles.setAttribute('position',new T.BufferAttribute(drop,3))
const flakes=new T.Points(particles,new T.PointsMaterial({color:0xffffff,size:.085,transparent:true,opacity:.83,depthWrite:false}))
const streaks=new Float32Array(N*6),sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(streaks,3))
const drops=new T.LineSegments(sg,new T.LineBasicMaterial({color:0xc2e0ff,transparent:true,opacity:.31,depthWrite:false}))
scene.add(flakes,drops)
// Project a roof footprint onto world xz once. Shader clipping and the sound
// envelope use the same axes. Keep visual rain outside the open ends.
const shelter64=(()=>{
 const roofs=[]
 function cover(frame,x,z,w,d,y,depth,amount){
 const o=frame(x,z),axis=frame(x+1,z).sub(o).normalize()
 roofs.push({o,c:axis.x,s:axis.z,w:w/2,d:d/2,y,depth,amount})
 }
 cover(front62,13.04,-6.0515,25.9,12.103,9.62,3.8,1)
 cover(mag63,12.0785,-4.5785,24.157,9.157,8.91,3.25,1)
 for(const x of [9.592,19.255])cover(mag63,x,-14.439,6.224,4.308,9.19,1.56,.64)
 for(const [a,b] of [[.587,4.433],[6.434,10.586]])cover(front62,(a+b)*.5,.51,b-a+.144,.818,8.83,.43,.42)
 cover(campRoof77,0,0,23.54,huts74[0][4]+.742,huts74[0][6]-.115,1.52,.91)
 roofs.at(-1).metal=true
 const a77=Math.atan2(-14.85,-.68)
 function gable77(x,z){return quay12(459.25+Math.cos(a77)*x-Math.sin(a77)*z,239.42+Math.sin(a77)*x+Math.cos(a77)*z)}
 cover(gable77,7.433,-5.0445,15.446,10.84,9.78,1.88,.83)
 for(const i of [1,2,3]){
 const [s,z,degrees,width,length,,eaves]=huts74[i],a=degrees*Math.PI/180
 const area=(u,v)=>quay12(-s+Math.cos(a)*u+Math.sin(a)*v,z-Math.sin(a)*u+Math.cos(a)*v)
 cover(area,0,0,width+(i===1?1.334:.732),length+(i===1?1.186:.818),eaves-.32,1.42,.84)

 }
 const f=v=>v.toFixed(7)
 // Gästgivaregården, same rotation and bounds as the passage under the upper floor.
 const a82=Math.atan2(18.54,-1.81),c82=Math.cos(a82),s82=Math.sin(a82)
 function gate82(u,v){return quay12(462.67+c82*u-s82*v,300.18+s82*u+c82*v)}
 cover(gate82,16.9845,-5.536,2.623,11.072,9.423,1,1)
 roofs.at(-1).gate=true
 const glsl=roofs.map(({o,c,s,w,d,y})=>`{
 vec2 offset64=rainWorld.xz-vec2(${f(o.x)},${f(o.z)});
 vec2 box64=abs(vec2(dot(offset64,vec2(${f(c)},${f(s)})),dot(offset64,vec2(${f(-s)},${f(c)}))));
 if(rainWorld.y<${f(y)} && box64.x<${f(w)} && box64.y<${f(d)})discard;}`).join('\n')
 function exposure(p,right){
 let cover=0,pan=0,inside=false,metal=0,passage=0
 for(const roof of roofs){
 const {o,c,s,w,d,y,depth,amount}=roof
 if(p.y>y+.05)continue
 const dx=p.x-o.x,dz=p.z-o.z
 if(dx*dx+dz*dz>340)continue
 const u=dx*c+dz*s,v=dz*c-dx*s
 const edge=Math.min(w-Math.abs(u),d-Math.abs(v))
 if(edge>0)inside=true
 if(roof.gate){
 passage=T.MathUtils.smoothstep(d-Math.abs(v),-.32,2.4)*T.MathUtils.smoothstep(w-Math.abs(u),-.18,.23)
 }
 const k=roof.gate?amount*T.MathUtils.smoothstep(d-Math.abs(v),-.28,1.96)*T.MathUtils.smoothstep(w-Math.abs(u),-.16,.19):amount*T.MathUtils.smoothstep(edge,-.43,depth)
 if(k>cover){
 cover=k
 metal=roof.metal?k:0
 if(right&&roof.metal){
 const into=right.x*c+right.z*s,across=right.z*c-right.x*s
 pan=.52*(w-Math.abs(u)<d-Math.abs(v)?into*Math.sign(u):across*Math.sign(v))*T.MathUtils.smoothstep(edge,-.42,.84)
 }else if(right)pan=.42*(right.z*c-right.x*s)*Math.tanh(v*.64)*T.MathUtils.smoothstep(edge,-.42,.84)
 }}
 return {cover,pan,inside,metal,passage}
 }
 return {roofs,exposure,glsl}
})()
// Ejected droplets use the actual falling streaks. Test a short vertical
// interval only once per descent near the court. No physics bodies or extra lights.
const splash64=(()=>{
 const total=96,geo=new T.BufferGeometry(),verts=new Float32Array(total*18)
 const coords=new T.BufferAttribute(verts,3).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',coords)
 const mat=new T.LineBasicMaterial({transparent:true,opacity:.26,color:0xdfedfa,depthWrite:false})
 const mesh=new T.LineSegments(geo,mat)
 mesh.name='Kihlbergsgården · regnstänk';mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh)
 const pool=Array.from({length:total},()=>({age:1,p:V()})),hit=V(),groundY=new Float32Array(N).fill(-100)
 let cursor=0,count=0,active=false
 function start(p,wet){
 const a=front62(13,-24)
 active=wet&&walk&&a.distanceToSquared(p)<47*47
 if(!active&&mesh.visible){for(const item of pool)item.age=1}
 mesh.visible=false
 }
 function contact(j,x,y,z,fall,dt){
 if(!active||y<4.7||y>8.6)return
 if(y+fall*dt>=8.6||groundY[j]===-100){
 groundY[j]=floor(x,z)
 }
 const h=groundY[j]
 if(y<=h&&y+fall*dt>h&&h>4.7&&h<7.3){
 hit.set(x,h+.014,z)
 if(hit.distanceToSquared(cam.position)>100||shelter64.exposure(hit).inside)return
 const [a,b]=axis62(hit)
 if(a<2||a>23||b< -43||b>9)return
 const item=pool[cursor++%total];item.p.copy(hit);item.age=0;item.phase=j*.823;count++
 }}
 function finish(dt){
 if(!active)return
 let k=0
 for(const item of pool){
 const t=item.age;if(t>.145)continue
 item.age+=dt
 const p=item.p
 for(let j=0;j<3;j++){
 const a=item.phase+j*2.094,v=.69+.16*Math.cos(a*4)
 for(const q of [t,t+.025]){
 const r=q*.51
 verts[k++]=p.x+Math.sin(a)*r;verts[k++]=p.y+q*(v-4.9*q);verts[k++]=p.z+Math.cos(a)*r
 }}}
 mesh.visible=k>0;geo.setDrawRange(0,k/3)
 if(k){coords.needsUpdate=true;mat.opacity=.14+.25*U.day.value}
 }
 return {start,contact,finish,mesh,get count(){return count}}
})()


const flash=new T.HemisphereLight(0xdbeaff,0x809cff,0);scene.add(flash)
// Small pools of warm light at the nearest street lamps
flakes.material.map=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='white';g.beginPath();g.arc(32,32,28,0,Math.PI*2);g.fill();return new T.CanvasTexture(c)})();flakes.material.size=.064;drops.material.opacity=.19
const lamps=[],la=objects.Lyktstolpar.geometry.attributes
for(let i=0;i<la.position.count-35;i++){
 if(la.color.getX(i)<.8)continue
 const p=V()
 for(let j=0;j<36;j++)p.add(V().fromBufferAttribute(la.position,i+j))
 lamps.push(p.divideScalar(36));i+=35
}
const glow=document.createElement('canvas');glow.width=glow.height=128
const gc=glow.getContext('2d'),grad=gc.createRadialGradient(64,64,0,64,64,64)
for(const [k,v] of [[0,1],[.09,.77],[.18,.28],[.5,.07],[1,0]])grad.addColorStop(k,'rgba(255,215,146,'+v+')')
gc.fillStyle=grad;gc.fillRect(0,0,128,128)
const glowMat=new T.SpriteMaterial({map:new T.CanvasTexture(glow),depthWrite:false,blending:T.AdditiveBlending})
lamps.forEach(p=>{const s=new T.Sprite(glowMat);s.position.copy(p);s.position.y-=.11;s.scale.setScalar(3.2);scene.add(s)})
for(const side of [1,2])for(let x=1;x<32;x+=6.36){
 const light=pos8(side,x,side===1?1.33:1.08);light.y=15.79;light.canopy=true;lamps.push(light)
}
const bulbs=Array.from({length:5},()=>{const l=new T.PointLight(0xffbb67,0,21,2);scene.add(l);return l})
// Local OSM routes, simulated movement
const agents=[],box=new T.BoxGeometry(),ball=new T.SphereGeometry(1,10,8)
function part(parent,x,y,z,w,h,d,color,round=false){
 const m=new T.Mesh(round?ball:box,new T.MeshStandardMaterial({color}));m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m);return m
}
const through26=[[58.97,214.95],[48,215.25],[39,215.94],[29.94,215.94],[23,216.14],[17.42,218.2],[11.43,221.1],[7.41,224.25],[-.12,238.13],[-3.26,245.03],[-5.86,249.07],[-9.83,252.54],[-17.97,254.17],[-26.62,254.35],[-51.74,254.4],[-97.42,254.47],[-131,254.95],[-177,255.295],[-215,255.56]]
const way26=p=>p.map(([x,z])=>{let q=quay12(x,z);return [q.x,q.z]})
// Follow each path in both directions. Turn at idle instead of teleporting.
const paths27=[
 [[-151.4,306],[-148.91,312.1],[-143.47,314.43],[-137.62,312.12],[-135.31,306.25],[-137.45,300.38],[-143.43,298.07],[-149.23,300.41]],
 [[-183.2,349.85],[-166.07,331.1],[-150.14,313.89],[-147.85,311.52],[-147.46,306.17],[-149.81,299.12],[-168.1,280.78],[-180.95,267.61],[-179.34,262.27],[-174.62,261.72],[-157.07,261.92],[-153.48,262.37]],
 [[-107.32,348.6],[-125.37,326.78],[-137.1,312.68],[-138.71,309.92],[-137.86,301.96],[-132.19,295.14],[-120.91,283.1],[-115.68,278.1],[-110.16,275.72],[-106.67,275.15]],
 [[-108.06,261.64],[-125.43,261.28],[-151.12,261.09],[-165.12,261.35],[-177.83,261.44],[-180.54,262.54],[-181.11,266.47],[-177.85,270.56],[-149.34,299.75],[-144.21,302.15]]
]
paths27.push([[16.92,209.61],[24.36,209.45],[32.18,209.55],[39.18,209.56],[46.9,209.33]],[[41.1,209.97],[37.22,210.3],[32.37,210.68],[24.2,211.5],[21,211.1],[19.9,209.8],[17.62,209.5]])
const walkers27=[]
function addFoot27(i,root,walkerModel){
 const curve=new T.CatmullRomCurve3(paths27[i].map(([x,z])=>quay12(x,z)),i===0,'catmullrom',.278)
 curve.arcLengthDivisions=460
 const len=curve.getLength()
 walkers27.push({i,root,walkerModel,curve,len,s:[.11,.76,.53,.143,.26,.23][i]*len,dir:i===2?-1:1,step:0,v:0,turn:0})
}
function moveFoot27(dt,t,p){
 for(let f of walkers27){
 const {root,walkerModel,curve,len,i}=f
 const v=curve.getPointAt(f.s/len),d=curve.getTangentAt(f.s/len).multiplyScalar(f.dir)
 const gap=f.dir>0?len-f.s:f.s
 const dx=walker.x-v.x,dz=walker.z-v.z,side=d.x*dz-d.z*dx,along=dx*d.x+dz*d.z
 const distance=Math.hypot(dx,dz)
 if(!f.pass&&walk&&distance<3.16&&Math.abs(side)<1.17)f.pass=side>0?-1:1
 if(f.pass&&distance>3.32)f.pass=0
 const shift=walk&&f.pass?f.pass*.91*(1-T.MathUtils.smoothstep(distance,.9,3.32)):0
 f.shift=T.MathUtils.damp(f.shift||0,shift,7,dt)
 v.x-=d.z*f.shift;v.z+=d.x*f.shift
 // Keep space beside the player if they turn or stop mid-pass.
 const ax=v.x-walker.x,az=v.z-walker.z,rr=Math.hypot(ax,az)
 if(walk&&rr<.735&&rr>.001){
 v.x+=ax*(.735/rr-1);v.z+=az*(.735/rr-1)}
 const wait=walk&&along>0&&along<1.36&&Math.abs(side-f.shift)<.54
 const turning=f.turn>0
 let pace=[1.046,1.32,1.19,1.45,1.15,1.32][i]
 let target=turning||wait?0:pace*(i===0?1:T.MathUtils.smoothstep(gap,0,1.06))
 f.v=T.MathUtils.damp(f.v,target,wait?8:4.7,dt)
 const delta=Math.min(i===0?1:gap,f.v*dt)
 f.step+=delta
 f.s+=f.dir*delta
 if(i===0)f.s%=len
 else if(turning){
 f.turn-=dt
 if(f.turn<=0){f.dir*=-1;f.turn=0}
 }else if(gap<.096)f.turn=3.12
 root.visible=v.distanceToSquared(p)<8100
 if(!root.visible)continue
 v.y=floor(v.x,v.z);root.position.copy(v)
 const angle=Math.atan2(d.x,d.z)+Math.PI*(f.turn>0?1-T.MathUtils.smoothstep(f.turn,.32,1.69):0)
 root.rotation.y=angle
 walkerModel.pose(f.step/(1.33*walkerModel.root.scale.x)%1,Math.min(1,f.v/.81),0,t,false)
 }}


routes.forEach(([name,foot,points],i)=>{
 if((i===15&&name==='Sjögatan')||i===34||i>48||squareData.skipCars.includes(i))return
 if(i===17)points=way26([[135.2,128.04],[126.2,128.55],[116.84,128.6],[112.6,129.5],[110.97,132.39],[109.11,138.6],[107.51,143.84],[105.29,147.81],[102.38,149.45],[85.45,149.59],[57.6,150.42]])
 if(i===12)points=way26([[109,216.14],[74,216.20],[61.8,216.37],[55.2,216.28],[52,216.03],...through26.slice(1)])
 // OSM 24761544 into one-way 670069180. Car centreline, in quay coordinates.
 if(i===36){
 const turn=[[108.89,213.96],[79.6,214.02],[65.4,214.21]]
 for(let k=0;k<=18;k++){
 const angle=Math.PI*k/36
 turn.push([62.72-4.38*Math.sin(angle),209.83+4.38*Math.cos(angle)])
 }
 turn.push([58.24,199.9],[57.82,165],[57.6,150.5])
 points=way26(turn)
 }
 if(i===40)points=way26([[-3.9,263.38],[-26.7,263.26],[-86.25,264.67],[-89.4,266.48],[-90.418,270.43],[-90.34,317.34],[-91.268,321.39],[-92.638,339.15],[-92.694,358.388]])
 if(i===24){
 const waypoints=[[1.5,1.42],[10,1.41],[16.4,1.39],[23,1.22],[31.7,1.14],[33.5,1.4],[34,4],[33.7,8]]
 points=[...points.slice(0,-2),...waypoints.map(([a,b])=>{const p=pos8(1,a,b);return [p.x,p.z]})]
 }
 const curve=new T.CurvePath()
 for(let j=1;j<points.length;j++){let [x,z]=points[j-1],[a,b]=points[j];if(x!==a||z!==b)curve.add(new T.LineCurve3(V(x,0,z),V(a,0,b)))}
 const len=curve.getLength();if(len<20)return
 const car=!foot&&i%3!==1,root=new T.Group(),body=[0x3f6277,0xb64c2e,0xc7b48a,0xe6e1d6,0x293d43][i%5],limbs=[];let walkerModel
 if(car){
 root.add(wagon(body,true))
 }else{
 walkerModel=figure(body,[0x48515b,0x972d32,0xc79462][i%3],[0xc98865,0xaf7251,0x874934][i%3],i%2===0,false,i>=27&&i<=30?[1,2,1,2][i-27]:null)
 walkerModel.root.scale.setScalar(.9+.04*(i%5));root.add(walkerModel.root)
 for(const m of walkerModel.root.children)m.traverse(n=>n.castShadow=false)
 }
 scene.add(root);if(i>=27&&i<=30){addFoot27(i-27,root,walkerModel);return}agents.push({route48:i,root,curve,len,car,walkerModel,limbs,t:i*.327%1,offset:i===36?0:i===12?2.185:foot?0:car?1.12:3.88})
})
for(let [path,offset,phase,color] of [[through26.slice().reverse(),1.65,.424,0x4c5f6b],[[[-98.38,398],[-98.29,353.23],[-97.34,274.99],[-97.32,264.25],[-96.03,258.997],[-92.86,255.55],[-87,254.49],[-51.74,254.4],[-26.62,254.35],[-17.97,254.17],[-9.83,252.54],[-5.86,249.07],[-.12,238.13],[7.41,224.25],[17.42,218.2],[23,216.14],[29.94,215.94],[39,215.94],[48,215.25],[58.97,214.95],[87,215.25],[110.4,215.38],[126,215.3],[145,215.3]],1.58,.283,0x9c3d3a]]){
 const root=new T.Group();root.add(wagon(color,true));scene.add(root)
 const curve=new T.CatmullRomCurve3(path.map(([x,z])=>quay12(x,z)))
 const even=new T.CurvePath(),p=curve.getSpacedPoints(165)
 for(let i=1;i<p.length;i++)even.add(new T.LineCurve3(p[i-1],p[i]))
 agents.push({root,curve:even,len:even.getLength(),car:true,limbs:[],t:phase,offset,traffic26:true})}
for(let j=0;j<2;j++){
 const m=figure(j?0x916247:0x263e5a,j?0x343e45:0x484739,0xce966e,j===0,false,j?1:2)
 const root=new T.Group();m.root.scale.setScalar(j?.94:1.04);root.add(m.root);scene.add(root);addFoot27(4+j,root,m)
}
let shadowCenter=V(10000,0,0),memory=0
// Follow the same offset/tangent as the renderer, including through the turn.
function centre85(a,d){
 const t=Math.min(1,a.t+d/a.len),c=a.curve,p=c.getPoint(t),h=2.45/a.len
 const dir=c.getPoint(Math.min(1,t+h)).sub(c.getPoint(Math.max(0,t-h))).normalize()
 p.x-=dir.z*a.offset;p.z+=dir.x*a.offset
 return {p,dir}
}
function move85(a,x,z,dt){
 const turn=a.route48===36,along=a.t*a.len
 const v=Math.max(0,a.speed??4.9),{p,dir}=centre85(a,0)
 const free=turn?3.16+1.78*T.MathUtils.smoothstep(Math.abs(along-49.39),6.5,12.6):4.94
 if(a.t<.0085&&x>103&&(turn||a.route48===12)){
 const tooClose=q=>q.distanceToSquared(p)<8.6*8.6
 if((walk&&tooClose(walker))||agents.some(b=>b!==a&&b.root.visible&&tooClose(b.root.position))){
 a.speed=0;a.brake85=true;return
 }
 }
 let gap=Infinity,blocked=false
 let future
 const test=(pos,velocity,vehicle)=>{
 const dx=pos.x-p.x,dz=pos.z-p.z,dist2=dx*dx+dz*dz
 if(dist2>21*21)return
 const front=dx*dir.x+dz*dir.z
 if(!vehicle&&dist2<22){
 const l=Math.abs(dx*dir.z-dz*dir.x)
 const next=centre85(a,(v+1.67*dt)*dt)
 const u=pos.x-next.p.x,w=pos.z-next.p.z
 if(Math.abs(u*next.dir.x+w*next.dir.z)<2.88&&Math.abs(u*next.dir.z-w*next.dir.x)<1.43)blocked=true
 if(l<1.46&&front>.1)gap=Math.min(gap,front-3.54)
 }
 if(front<=0&&vehicle)return
 if(vehicle){
 const side=Math.abs(dx*dir.z-dz*dir.x)
 if(side<2.06)gap=Math.min(gap,front-6.46)
 return
 }
 const [px,pz]=local12(pos)
 // Hold before the turn as long as a pedestrian is using either half of the crossing.
 if(turn&&pz>206.3&&pz<211.58&&along<49.2){
 const now=px>53.45&&px<62.46
 const towards=(velocity?.dot(quay12(1,0).sub(quay12(0,0)))||0)*Math.sign(58.3-px)
 const commit=towards>.18&&px>50.7&&px<65.76
 if(now||commit)gap=Math.min(gap,Math.max(45.26-along,Math.min(v*v/6.4,49.34-along)))
 }
 if(front<=0)return
 if(!future){
 future=[]
 for(let j=0;j<=16;j++)future.push(centre85(a,j))
 }
 for(let j=0;j<future.length;j++){
 const {p:q,dir:n}=future[j],lead=Math.min(1.61,Math.max(0,(j-2.59)/Math.max(2.84,v)))
 for(let k=0;k<=(velocity?2:0);k++){
 const X=pos.x-q.x+(velocity?.x||0)*lead*k*.5,Z=pos.z-q.z+(velocity?.z||0)*lead*k*.5
 const lateral=Math.abs(X*n.z-Z*n.x),forward=X*n.x+Z*n.z
 if(lateral<1.73&&Math.abs(forward)<.84&&j+forward>0){
 gap=Math.min(gap,j+forward-3.71);return
 }
 }
 }
 }
 if(walk)test(walker,vel,false)
 for(const b of agents){
 if(b===a||!b.root.visible)continue

 test(b.root.position,null,b.car)
 }
 for(const group of [walkers27,promenade57])for(const b of group)if(b.root.visible)test(b.root.position,null,false)
 const target=Math.min(free,Math.sqrt(Math.max(0,4.35*gap)),Math.max(0,1.53*gap))
 const speed=target<v?Math.max(target,v-3.46*dt):Math.min(target,v+1.67*dt)
 a.speed=blocked?0:speed
 if(a.speed<.031&&target<.031)a.speed=0
 a.brake85=a.speed<v-.02||a.speed<.16
}
// A pedestrian can reach the flank after a passing car has already entered the crossing.
// Reject only motion deeper into its local box. Escape and tangential motion stay possible.
function entry85(w,next){
 const [x,z]=local12(w)
 if(x<39||x>111||z<190||z>220)return false
 for(const a of agents){
 if(!a.car||!a.root.visible)continue
 const p=a.root.position,dx=w.x-p.x,dz=w.z-p.z
 if(dx*dx+dz*dz>18)continue
 const u=Math.sin(a.root.rotation.y),v=Math.cos(a.root.rotation.y)
 const edge=(x,z)=>Math.max(Math.abs(x*u+z*v)-2.94,Math.abs(x*v-z*u)-1.51)
 const before=edge(dx,dz),after=edge(next.x-p.x,next.z-p.z)
 if(after<0&&after<before-.00001)return true
 }
 return false
}

const apron86=[[110.56,211.35],[107.78,211.32],[104.2,210.47],[101.33,209.16],[98,208.79],[93.4,208.93],[85.1,209.03],[79.2,209.24],[76.46,209.44],[74.2,209.28],[69.8,209.13],[66.1,208.7],[64,208.6],[61.12,208.65],[54.1,208.65],[50,208.94],[46.9,209.53],[37.22,210.3],[32.37,210.68],[29.94,211.79]]
 function animateLife(dt,t){
 const p=cam.position,night=1-U.day.value
 if(shadowCenter.distanceTo(p)>28){
 shadowCenter.copy(p);const span=walk?59:Math.max(300,p.y*2.7)
 sun.target.position.set(walk?p.x:-130,0,walk?p.z:-60);sun.position.copy(dir).multiplyScalar(700).add(sun.target.position)
 Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span});sun.shadow.camera.updateProjectionMatrix();r.shadowMap.needsUpdate=true
 }
 glowMat.opacity=night
 if(night>.04)lamps.sort((a,b)=>a.distanceToSquared(p)-b.distanceToSquared(p))
 bulbs.forEach((l,i)=>{if(lamps[i])l.position.copy(lamps[i]);l.position.y-=.28;l.intensity=lamps[i]?.canopy?night*15+1:night*65})
 flash.intensity=weather===5&&Math.sin(t*.89)>.991?Math.max(0,Math.sin(t*66))*3:0
 flakes.visible=weather===4;drops.visible=!!U.rain.value
 splash64.start(p,drops.visible&&!flakes.visible)
 if(flakes.visible||drops.visible){
 const snow=flakes.visible

 const field=snow?flakes:drops,offset59=field.position.clone().sub(p)
 if(offset59.lengthSq()>225)offset59.set(0,0,0)
 const vx59=Math.cos(az38)*speed38*.46,vz59=Math.sin(az38)*speed38*.46
 const wrap59=x=>x>20?x-40:x< -20?x+40:x
 drops.material.opacity=.068+.066*U.day.value
 for(let i=0;i<drop.length;i+=3){
 const f=(i*17%101)/101,fall=snow?1.12+f:6.7+f*3.1
 const drift=snow?Math.sin(t+i)*.51:0
 drop[i]=wrap59(drop[i]+offset59.x+dt*(vx59+drift))
 drop[i+1]=wrap59(drop[i+1]+offset59.y-dt*fall)
 drop[i+2]=wrap59(drop[i+2]+offset59.z+dt*(vz59-drift))
 if(!snow){
 splash64.contact(i/3,drop[i]+p.x,drop[i+1]+p.y,drop[i+2]+p.z,fall,dt)
 const j=i*2,exposure=.018+f*.014
 streaks[j]=drop[i];streaks[j+1]=drop[i+1];streaks[j+2]=drop[i+2]
 streaks[j+3]=drop[i]+vx59*exposure;streaks[j+4]=drop[i+1]-fall*exposure;streaks[j+5]=drop[i+2]+vz59*exposure
 }
 }
  const o=snow?flakes:drops;o.position.copy(p);o.geometry.attributes.position.needsUpdate=true
 }
 splash64.finish(dt);moveFoot27(dt,t,p);townWalk57(dt,t,p)
 for(const a of agents){
 const {root,curve,car,limbs,walkerModel}=a
 const previous=a.curve.getPoint(a.t)
 const dWalk=walk?Math.hypot(previous.x-walker.x,previous.z-walker.z):100
 const ahead=a.curve.getTangent(a.t).dot(walker.clone().sub(previous))
 const tangent17=curve.getTangent(a.t)
 const side17=(walker.z-previous.z)*tangent17.x-(walker.x-previous.x)*tangent17.z-a.offset
 const rate17=vel.z*tangent17.x-vel.x*tangent17.z
 const offset17=side17+rate17*cl((ahead-2.36)/Math.max(3,a.speed||0),0,.87)
 const [qx44,qz44]=local12(previous)
 const at44=car&&qx44>8&&qx44<54&&qz44>210&&qz44<224
 const slow48=car&&qx44>60&&qx44<137&&qz44>124&&qz44<154;const near26=slow48||at44||car&&previous.x< -64&&previous.x> -240&&previous.z< -188&&previous.z> -396
 let yieldToWalker=car&&walk&&ahead>0&&ahead<(near26?12.4:8.5)&&Math.min(Math.abs(side17),Math.abs(offset17))<(near26?2.17:1.66)
 if(at44&&walk){
 const [x,z]=local12(walker)
 if(Math.abs(x-29.18)<1.86&&z>=212.4&&z<220.75&&ahead>0&&ahead<14.8)yieldToWalker=true
 }
 let limit26=4.94
 if(near26&&yieldToWalker){
 limit26=Math.min(4.94,Math.sqrt(Math.max(0,4.3*(ahead-5.22))),Math.max(0,(ahead-5.22)*1.6))
 yieldToWalker=limit26<.02}
 if(near26&&!yieldToWalker){
 for(const b of agents){
 if(b===a||!b.root.visible)continue
 const q=b.root.position.clone().sub(previous),gap=q.dot(tangent17)
 if(gap<.15||gap>(b.car?10:9))continue
 if(Math.abs(q.z*tangent17.x-q.x*tangent17.z-a.offset)<(b.car?1.884:1.66)){yieldToWalker=true;break}}}
 if(slow48){
 limit26=Math.min(2.58,limit26)
 if(a.route48===17&&walk){
 const [px,pz]=local12(walker)
 const waiting=squareTour&&(activePath===whole48||activePath===arrival48)&&pz>153&&pz<156
 if(waiting&&qz44>135.89&&qx44>100.3){limit26=2.58;yieldToWalker=false}
 else if(px>99&&px<108.5&&pz>137.5&&pz<158.6&&qz44<135.9&&qx44>105){
 limit26=Math.min(limit26,Math.max(0,(134.63-qz44)*1.13));yieldToWalker=limit26<.02}
 else if(px>97&&px<114&&pz>133&&pz<154){
 for(let j=1;j<=12;j++){
 const t=Math.min(1,a.t+j/a.len),p=a.curve.getPoint(t),d=a.curve.getTangent(t)
 const distance=Math.hypot(walker.x-p.x+d.z*a.offset,walker.z-p.z-d.x*a.offset)
 if(distance<2.35){limit26=Math.min(limit26,Math.max(0,(j-4)*.69));if(j<=4)yieldToWalker=true;break}}
 }
 }
 }const street85=car&&qx44>39&&qx44<111&&qz44>190&&qz44<220
 const targetSpeed=car?(yieldToWalker?0:near26?limit26:5.7):1.16+.2*Math.sin(a.len)
 if(street85)move85(a,qx44,qz44,dt)
 else a.speed=T.MathUtils.damp(a.speed??targetSpeed,targetSpeed,yieldToWalker?3.92:near26&&limit26<4.94?6.6:1.55,dt)
 a.t=(a.t+dt*a.speed/a.len)%1
 const v=curve.getPoint(a.t),span=(car?2.45:.66)/a.len
 const d=curve.getPoint(Math.min(1,a.t+span)).sub(curve.getPoint(Math.max(0,a.t-span))).normalize()
 v.x-=d.z*a.offset;v.z+=d.x*a.offset
 if(a.route48===13&&qx44>29.94){
 const [x,z]=local12(v)
 let j=1
 while(j<apron86.length-1&&x<apron86[j][0])j++
 const [u,w]=apron86[j-1],[X,Z]=apron86[j],t=cl((x-u)/(X-u),0,1)
 v.copy(quay12(x,T.MathUtils.lerp(z,T.MathUtils.lerp(w,Z,t),T.MathUtils.smoothstep(x,29.94,33))))
 const tangent=quay12(X,Z).sub(quay12(u,w)).normalize()
 d.lerp(tangent,T.MathUtils.smoothstep(x,29.94,33)).normalize()
 }
 root.visible=v.distanceTo(p)<(car?205:85)&&a.t>.008&&a.t<.992
 if(car&&onSquare(v.x,v.z))root.visible=false; if(!root.visible)continue
 if(!car&&root.position.distanceToSquared(v)<.25&&entry85(root.position,v)){a.t=Math.max(0,a.t-dt*a.speed/a.len);continue}
 const lean57=car?0:pass57(a,v,d,dt)
 if(a.route48===13){
 const [x,z]=local12(v)
 if(x>64.12&&x<99){
 const S=T.MathUtils.smoothstep
 const z86=cl(z,208.5+.47*(1-S(Math.abs(x-76.47),1.03,2.1)),209.76-.142*(1-S(Math.abs(x-65.5),.4,1.3)))
 if(z!==z86)v.copy(quay12(x,z86))
 }
 }
 v.y=floor(v.x,v.z);if(v.y<0){root.visible=false;continue}
 if(!car&&v.distanceTo(cam.position)<95){
  ray.set(V(v.x,90,v.z),V(0,-1,0));ray.far=96
  if(ray.intersectObject(objects.Tak,false).length){root.visible=false;continue}
 }
 root.position.copy(v)
 if(car){
 const aheadDir=curve.getTangent(Math.min(1,a.t+span))
 root.children[0].setDistance(v.distanceToSquared(p));root.children[0].drive(a.t*a.len,cl(Math.atan2(aheadDir.x*d.z-aheadDir.z*d.x,aheadDir.dot(d)),-.5,.5),street85?a.brake85:yieldToWalker||limit26<(slow48?2.54:4.94))
 root.visible=placeCar15(root,v,d)
 if(street85&&root.visible){const h=floor(v.x,v.z);if(Math.abs(h-root.position.y)<.31)root.position.y=h-.006}
 }
 root.rotation.y=Math.atan2(d.x,d.z)-lean57
 if(walkerModel)walkerModel.pose(a.t*a.len/(1.33*walkerModel.root.scale.x)%1,1,0,t,false);limbs.forEach((m,j)=>{const a=Math.sin(t*6.8)*[1,-1,-1,1][j];m.rotation.x=a*.29;m.position.z=a*.12})
 }
 nearFace57()
 memory=U.rain.value?1:Math.max(0,memory-dt*.017)
 U.wet.value=memory;objects.Vagar.material.roughness=.86-.74*memory
}
for(const weatherParticles of [flakes,drops]){
 weatherParticles.material.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 rainWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrainWorld=(modelMatrix*vec4(position,1.)).xyz;')
 s.fragmentShader='varying vec3 rainWorld;\n'+s.fragmentShader.replace('void main() {',`void main() {
 ${shelter64.glsl}
 vec2 c8=rainWorld.xz+vec2(299.57715,-10.62224);
 if(rainWorld.y<15.88){
 vec2 a8=vec2(dot(c8,vec2(.8008,.599)),dot(c8,vec2(-.599,.8008)));
 vec2 b8=vec2(dot(c8,vec2(.71545,-.69868)),dot(c8,vec2(.69868,.71545)));
 if((a8.x> -32.74&&a8.x<1.38&&a8.y<1.9&&a8.y> -1.)||(b8.x> -1.38&&b8.x<32.34&&b8.y<1.54&&b8.y> -1.))discard;
 }
 vec2 slot=rainWorld.xz+vec2(252.95,22.96);
 float u7=dot(slot,vec2(-.67863,.73447)),v7=dot(slot,vec2(-.73447,-.67863));
 if(rainWorld.y<18.7&&u7>0.&&u7<77.87&&v7<0.&&v7> -12.9)discard;
 if(rainWorld.y<15.1&&u7>43.72&&u7<54.&&v7<1.46&&v7>0.)discard;
 vec2 gate=rainWorld.xz+vec2(321.17,-43.46);
 float inward=dot(gate,vec2(.763,.646));
 if(inward>0.&&inward<11.18&&rainWorld.y<19.7&&abs(dot(gate,vec2(-.646,.763)))<2.1)discard;`)
 }}

// Removable summer equipment. One vertex-colour batch, no changes to older versions.
const summerFrame15=(()=>{
 const parts=[],fabric=0xefe9ce,teal=0x327c75,deep=0x273945,beech=0xc89964,ochre=0xe6a037,red=0xc05445
 function basis(s,d,yaw=0){
 const z=strand15(s)+d,p=quay12(-s,z)
 p.y=floor(p.x,p.z)
 const north=quay12(-s-.25,strand15(s+.25)+d)
 north.y=floor(north.x,north.z)
 const inland=quay12(-s,z+.25);inland.y=floor(inland.x,inland.z)
 const x=north.sub(p).normalize(),y=x.clone().cross(inland.sub(p)).normalize()
 return new T.Matrix4().makeBasis(x,y,x.clone().cross(y).normalize()).setPosition(p).multiply(new T.Matrix4().makeRotationY(yaw))
 }
 let tr
 function put(m,g,x,y,z){
 if(g.index)g=g.toNonIndexed()
 g.translate(x,y,z).applyMatrix4(tr)
 const rgb=new Float32Array(g.attributes.position.count*3),c=C(m)
 for(let i=0;i<rgb.length;i+=3)c.toArray(rgb,i)
 g.setAttribute('color',new T.BufferAttribute(rgb,3));parts.push(g)}
 function box(m,x,y,z,w,h,d,r=0){put(m,new T.BoxGeometry(w,h,d).rotateX(r),x,y,z)}
 function towel(s,d,m,r){
 tr=basis(s,d,r)
 box(m,0,.022,0,.87,.023,1.81)
 for(let y of [-1,1]){
 for(let v of [.67,.766,.808])box(fabric,0,.038,y*v,.869,.008,.024)
 for(let j=0;j<21;j++)box(fabric,-.405+.04*j,.023,y*.926,.013,.008,.061)}
 }
 function seat(s,d,m,r){
 tr=basis(s,d,r)
 for(let x of [-.298,.298]){
 box(beech,x,.399,-.161,.036,.998,.039,-.713)
 box(beech,x,.184,-.084,.038,.61,.039,.92)
 box(beech,x,.513,.069,.056,.031,.376)
 box(deep,x,.463,.144,.025,.165,.029)}
 for(let j=-4;j<=4;j++){
 const c=j%2?m:fabric
 box(c,j*.061,.619,-.22,.061,.612,.018,-.36)
 box(c,j*.061,.331,.056,.061,.016,.372,-.104)}
 }
 towel(125,5.55,teal,-.41);towel(126.48,5.61,red,-.33);towel(143.37,4.27,ochre,.31);towel(152.54,3.98,0x5979bf,.52)
 seat(124.41,6.69,teal,.29);seat(126.94,6.97,teal,-.277);seat(151.51,4.41,red,.25)
 tr=basis(125.87,7.24)
 put(fabric,new T.CylinderGeometry(.021,.029,2.095,10),0,1.027,0)
 for(let i=0;i<12;i++){
 let theta=i*Math.PI/6
 put(i%2?0x358866:0x508d59,new T.ConeGeometry(1.261,.447,3,1,true,theta,Math.PI/6),0,2.016,0)
 put(i%2?0x358866:0x508d59,new T.CylinderGeometry(1.258,1.264,.124,3,1,true,theta,Math.PI/6),0,1.739,0)}
 put(fabric,new T.SphereGeometry(.067,9,6),0,2.272,0)
 box(teal,.45,.181,.07,.45,.368,.306)
 box(fabric,.45,.39,.07,.473,.061,.336)
 tr=basis(133.79,1.34,.182)
 put(0x397e9a,new T.SphereGeometry(1,28,12).scale(1.753,.134,.438),0,.135,0)
 put(fabric,new T.SphereGeometry(1,28,12).scale(1.736,.108,.438),0,.177,0)
 box(0x336d78,.081,.278,0,1.61,.027,.598)
 box(deep,0,.332,.141,2.001,.032,.031)
 put(deep,new T.SphereGeometry(1,14,9).scale(.328,.043,.115),1.171,.322,.141)
 tr=basis(157.49,3.81)
 put(red,new T.TorusGeometry(.376,.115,9,29).rotateX(-Math.PI/2),0,.12,0)
 for(let i=0;i<5;i++)put(fabric,new T.TorusGeometry(.376,.119,9,4,.392).rotateZ(i*1.257).rotateX(-Math.PI/2),0,.12,0)
 const mesh=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.825}))
 mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh)
 const visitors=[[0xf2e5c4,0x43595f,0xbb825c],[0x3e7e8d,0xc96a37,0x8e573b],[0xc25c48,0xe3bb75,0xd3936a]].map(([shirt,cap,skin],i)=>{
 const f=figure(shirt,cap,skin,false,true)
 scene.add(f.root);f.root.scale.setScalar([.94,1.02,.92][i])
 f.root.traverse(m=>{m.castShadow=false})
 return f})
 let last=false,clock=0
 return function(dt,time){
 const summer=walk&&temp>15&&U.day.value>.4&&U.rain.value<.05&&wind<11&&U.snow.value<.15&&cam.position.distanceToSquared(quay12(-147,97))<12100
 if(summer!==last)r.shadowMap.needsUpdate=true
 last=mesh.visible=summer
 if(!summer){for(const f of visitors)f.root.visible=false;return}
 clock+=dt
 visitors.forEach(({root,pose},i)=>{
 const phase=clock*(i===2?.055:.039)+(i===2?3.5:.047*i),d=Math.cos(phase)
 const s=i===2?143+13*Math.sin(phase):151+24*Math.sin(phase)
 const depth=i===2?3.11:1.04+i*.782+1.75*Math.exp(-((s-133.79)**2)/10)
 const pos=quay12(-s,strand15(s)+depth),target=quay12(-s-.12,strand15(s+.12)+depth)
 root.visible=pos.distanceToSquared(cam.position)<4600
 if(!root.visible)return
 pos.y=floor(pos.x,pos.z);root.position.copy(pos)
 const heading=Math.atan2(target.x-pos.x,target.z-pos.z)
 root.rotation.y=heading+Math.PI*(1-T.MathUtils.smoothstep(d,-.086,.086))
 pose(((i===2?13:24)*(Math.floor(phase/Math.PI+.5)*2+Math.sin(phase)*(d<0?-1:1))/1.27+i*.32)%1,Math.min(1,Math.abs(d)*1.54),0,time,true)
 })
 }
})()
