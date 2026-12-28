const vecs59=n=>({value:Array.from({length:n},()=>new T.Vector4())})
Object.assign(effect.uniforms,{cars59:vecs59(3),heading59:vecs59(3),street59:vecs59(5),count59:{value:0},night59:{value:0}})
const movers59=agents.filter(a=>a.car)
function lights59(){
 const u=effect.uniforms
 u.night59.value=walk?1-T.MathUtils.smoothstep(U.day.value,.035,.68):0
 for(const a of movers59)if(a.root.visible)lensTick59(a)
 if(!u.night59.value)return
 let n=0
 for(const a of movers59)a.d59=a.root.visible?a.root.position.distanceToSquared(cam.position):Infinity
 movers59.sort((a,b)=>a.d59-b.d59)
 for(const a of movers59){
 if(a.d59>61*61||n===3)break
 const m=a.root,p=m.position,y=m.rotation.y
 u.cars59.value[n].set(p.x,p.y,p.z,1-T.MathUtils.smoothstep(Math.sqrt(a.d59),38,61))
 u.heading59.value[n++].set(Math.sin(y),Math.cos(y),-Math.tan(m.rotation.x),m.children[0].brake59?1.34:.32)
 }
 u.count59.value=n
 for(const [i,l] of bulbs.entries()){
 const p=l.position
 u.street59.value[i].set(p.x,p.y,p.z,Math.min(1,l.intensity/35))
 }
}
if(location.hash==='#regngata59'){
 stop();place(38);showEvening51(true)
 // Phase only the demonstration traffic so one oncoming car is visible immediately.
 const demo59=agents[11]
 if(demo59?.car&&Math.abs(local12(demo59.curve.getPoint(.047))[0]-44)<4)demo59.t=.047
 const p=quay12(24,210.85),q=quay12(45,216)
 cam.position.copy(p);cam.position.y=floor(p.x,p.z)+1.68;cam.lookAt(q.x,cam.position.y,q.z);resetWalk();pitch=-.084
}
const dir59=V()
function lensTick59(a){
 const m=a.root
 const len=dir59.copy(cam.position).sub(m.position).length()
 const dot=(dir59.x*Math.sin(m.rotation.y)+dir59.z*Math.cos(m.rotation.y))/Math.max(len,.1)
 const k=effect.uniforms.night59.value*T.MathUtils.smoothstep(dot,.22,.975)*(1-T.MathUtils.smoothstep(len,50,78))
 for(const s of m.children[0].lens59){
 s.visible=k>.01
 s.material.opacity=k*(.98+U.rain.value*.48)
 s.scale.setScalar((.89+Math.min(1.54,len*.031))*(.7+.3*dot))
 }
}
