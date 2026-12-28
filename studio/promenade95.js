// Path coordinates come from the surveyed pedestrian routes. Both directions share a centreline.
// Arc length measured on the same axis as the guided walk, in metres.
const strand95=new T.CatmullRomCurve3(Array.from({length:366},(_,i)=>seaside89(599+2*i)))
strand95.arcLengthDivisions=2300
let lastWave95=-60
const len95=strand95.getLength()
function metre95(x){
 let lo=0,hi=1
 for(let i=0;i<18;i++){
 const u=(lo+hi)*.5
 if(local12(strand95.getPointAt(u))[0]<x)lo=u;else hi=u
 }
 return len95*(lo+hi)*.5
}
const beachCast95=[
 [606,-1,1.14,2,.95],[671,1,1.27,1,1.02],[730,-1,1.38,0,1.01],
 [799,1,1.06,2,.97],[875,1,1.32,1,1.047],[915,-1,1.23,2,1.014],
 [935,-1,1.42,1,.97],[985,1,1.28,0,.98],[1051,-1,1.16,2,.94],
 [1114,1,1.37,1,1.018],[1177,-1,1.24,2,1.03],[1242,1,1.16,0,1.02],[1304,-1,1.3,1,.984]
].map(([x,dir,v,id,size])=>[strand95,0,1,metre95(x)/len95,dir,v,id,size])
function lane95(a,dt,distance,lateral,ahead,t){
 // Stay on the right, with opposing lanes and a soft bend outwards when passing the viewer.
 const s=T.MathUtils.smoothstep, turn=a.turn>0?1-s(a.turn,.34,1.88):0
 let lane=.453+.052*Math.sin(a.s*.19+a.pace*12)+.031*Math.sin(t*.53)
 if(walk&&distance<5&&Math.abs(walker.y-bankH89(local12(a.p)[0]))<2.1){
 const gap=1-s(distance,1.2,ahead>0?4.7:2.9)
  const [x,z]=local12(walker),centre=(z-bankZ89(x))/bankSample89(x,2)*a.dir
 if(!a.dodge95&&gap>0)a.dodge95=centre>.41?-1:1
 let side=cl(lateral+(a.dodge95||1)*.86,-.82,.82)
 // Three people abreast: keep through traffic on separate sides, or pass together in the free half.
 if(Math.abs(centre)<1.9&&promenade57.some(b=>b.path===strand95&&b.dir!==a.dir&&Math.abs(a.s-b.s)<10)){
 side=centre>.41?cl(centre-.78,-.31,.17):centre<-.41?.965:cl(centre+.83,.44,.964)
 }
 lane=T.MathUtils.lerp(lane,side,gap)
 }else a.dodge95=0
 const dest=lane*Math.cos(turn*Math.PI)
 a.shift=a.fresh?T.MathUtils.damp(a.shift,dest,8,dt):dest
}
function pace95(a){
 let v=a.pace
 for(const b of promenade57)if(b!==a&&b.path===a.path&&b.dir===a.dir){
 const headway=(b.s-a.s)*a.dir
 if(headway>=0&&headway<5)v=Math.min(v,Math.max(0,b.v+(headway-2.25)*.66))
 }
 return v
}


const promenade57=[]
for(const [path,start,end,initial,dir57,pace,style,size] of [
 [joinRoute55,.097,.94,.18,-1,1.21,1,.987],[joinRoute55,.097,.94,.62,1,1.39,2,1.031],
 [path55,.015,.69,.19,-1,1.28,2,.945],[path55,.015,.69,.59,1,1.15,1,1.025],...beachCast95
]){
 const person=figure(0,0,0,false,false,style),root=new T.Group()
 root.add(person.root);person.root.scale.setScalar(size);scene.add(root)
 const len=path.getLength()
 const a={path,len,root,walkerModel:person,s:initial*len,start:start*len,end:end*len,dir:dir57,pace,v:pace,step:initial*len,shift:0,turn:0,normal:V(),p:V()}
 promenade57.push(a)
}
function townWalk57(dt,t,eye){
 for(const a of promenade57){
 a.path.getPointAt(a.s/a.len,a.p)
 a.path.getTangentAt(a.s/a.len,a.normal)
 a.normal.y=0;a.normal.normalize().multiplyScalar(a.dir)
 }
 for(const a of promenade57){
 const {root,walkerModel:m,normal:d,p,dir}=a
 const gap=dir>0?a.end-a.s:a.s-a.start
 const target=a.turn>0?0:(a.path===strand95?pace95(a):a.pace)*T.MathUtils.smoothstep(gap,0,1.12)
 const oldSpeed=a.v
 a.v=T.MathUtils.damp(oldSpeed,target,5,dt)
 const delta=Math.min(gap,dt*a.v)
 a.s+=dir*delta
 if(a.turn>0){
 a.turn-=dt
 if(a.turn<=0){a.turn=0;a.dir*=-1;if(a.path===strand95){a.reverse95=true;a.dodge95=0}}
 }else if(gap<.103)a.turn=2.7
 const dist2=(eye.x-p.x)**2+(eye.z-p.z)**2
 root.visible=dist2<68*68
 if(!root.visible){a.fresh=false;continue}
 const side=V(-d.z,0,d.x)
 const dx=walker.x-p.x,dz=walker.z-p.z,lateral=dx*side.x+dz*side.z
 const distance=Math.hypot(dx,dz),ahead=d.x*dx+d.z*dz
 if(a.path===strand95){
 if(a.reverse95&&dir===a.dir){a.reverse95=false;a.shift*=-1}
 if(dir===a.dir)lane95(a,dt,distance,lateral,ahead,t)
 }else{
 let offset=.115
 for(const b of promenade57)if(b.path===a.path&&b!==a){
 const along=(b.s-a.s)*dir
 if(a.dir!==b.dir&&along> -2.3&&along<4.2)offset+=.36*(1-T.MathUtils.smoothstep(Math.abs(along),1,along>0?4.2:2.3))
 }
 if(!walk||distance>4.5)a.pass=0
 else if(!a.pass&&distance<4.2&&Math.abs(lateral)<1.36)a.pass=lateral>.18?-1:1
 if(a.pass){
 const free=cl(lateral+a.pass*.87,-.84,.84)
 offset=T.MathUtils.lerp(offset,free,1-T.MathUtils.smoothstep(distance,1.02,ahead>0?4.25:2.42))
 }
 a.shift=T.MathUtils.damp(a.shift,offset,6.8,dt)
 }
 const pos=p.clone().addScaledVector(side,a.shift)
 pos.y=floor(pos.x,pos.z)
 const move=pos.clone().sub(root.position);move.y=0
 const metres=move.length()
 const heading=Math.atan2(d.x,d.z)+Math.PI*(a.turn>0?1-T.MathUtils.smoothstep(a.turn,.34,1.88):0)
 if(a.fresh&&metres<.4){
 const lean=cl(Math.atan2(move.dot(side),Math.max(.0001,move.dot(d))),-.52,.52)
 const err=heading+lean*T.MathUtils.smoothstep(a.v,.28,.97)-root.rotation.y
 root.rotation.y+=Math.atan2(Math.sin(err),Math.cos(err))*(1-Math.exp(-11*dt))
 a.step+=metres
 }else root.rotation.y=heading
 root.position.copy(pos);a.fresh=true
 const phase=a.step/(1.33*m.root.scale.x)%1
 m.pose(phase,Math.min(1,a.v/.89),0,t,false)
 if(a.path===strand95){
 if(walk&&distance<5.4&&ahead>3.9&&Math.abs(lateral)<1.8&&a.pace>1.18&&t-(a.lastGreeting95??-60)>32&&t-lastWave95>14){
 lastWave95=t;a.lastGreeting95=t
 }
 const elapsed=t-(a.lastGreeting95??-60)
 if(elapsed>=0&&elapsed<1.68)m.greet95(elapsed)
 }
 }
}
// Steer on the pavement and allow the turning camera to pass a nearby head.
function pass57(a,p,d,dt){
 const dx=walker.x-p.x,dz=walker.z-p.z,side=d.x*dz-d.z*dx,along=dx*d.x+dz*d.z
 const distance=Math.hypot(dx,dz)
 if(!walk||distance>4.5||Math.abs(walker.y-a.root.position.y)>3)a.pass57=0
 else if(!a.pass57&&distance<4.2&&Math.abs(side)<1.36)a.pass57=side>.04?-1:1
 let offset=0
 if(a.pass57){
 const free=cl(side+a.pass57*.855,-.86,.86)
 offset=free*(1-T.MathUtils.smoothstep(distance,1.08,along>0?4.25:2.52))
 }
 const prev=a.shift57??0
 a.shift57=T.MathUtils.damp(prev,offset,7.8,dt)
 if(Math.abs(a.shift57)>.003){
 const x=p.x-d.z*a.shift57,z=p.z+d.x*a.shift57
 const dh=floor(x,z)-floor(p.x,p.z)
 if(Math.abs(dh)<.235){p.x=x;p.z=z}
 }
 return cl(Math.atan2(a.shift57-prev,Math.max(dt*a.speed,.001)),-.5,.5)
}
function nearFace57(){
 for(const a of [...agents,...walkers27,...promenade57]){
 if(a.car||!a.walkerModel||!a.root.visible)continue
 const q=a.root.position,dy=cam.position.y-q.y
 if(dy>-.12&&dy<2.1&&(cam.position.x-q.x)**2+(cam.position.z-q.z)**2<.35**2)a.root.visible=false
 }
}
