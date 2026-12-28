const cast95=promenade57.filter(a=>a.path===strand95)
window.check95=()=>cast95.filter(a=>a.root.visible).map(a=>[...local12(a.root.position),a.root.position.y,a.root.position.distanceTo(walker),a.shift].map(x=>+x.toFixed(3)))
window.sim95=(x,count=450)=>{
 see89(x,null,x+6,null,967,false,-.11)
 let near=100,rise=0,pair=100,jump=0,poses=0
 const prev=new Map()
 for(let i=0;i<count;i++){
 townWalk57(.04,i*.04,walker)
 for(const a of cast95)if(a.root.visible){
 const p=a.root.position,old=prev.get(a)
 poses++
 if(old){
 rise=Math.max(rise,Math.abs(old.y-p.y));jump=Math.max(jump,old.distanceTo(p))
 }
 prev.set(a,p.clone())
 near=Math.min(near,p.distanceTo(walker))
 for(const b of cast95)if(b!==a&&b.root.visible)pair=Math.min(pair,p.distanceTo(b.root.position))
 }else prev.delete(a)
 }
 return {near,rise,pair,jump,poses}
}
window.gesture95=()=>cast95.some(a=>a.root.visible&&performance.now()/1000-a.lastGreeting95>.66&&performance.now()/1000-a.lastGreeting95<1.17)
window.pair95=(offset,seat=false)=>{
 if(!seat)see89(924,bankZ89(924)+offset,930,null,967,false,-.13)
 const [x]=local12(walker),mid=metre95(x)
 for(const [j,a] of cast95.entries()){
 a.dir=j===0?1:-1;a.s=j<2?mid-a.dir*6:50+j*25;a.fresh=false;a.dodge95=0;a.turn=0;a.v=a.pace=1.28
 }
 let near=100,pair=100,jump=0,poses=0
 const prev=new Map()
 for(let i=0;i<240;i++){
 townWalk57(.04,i*.04,walker)
 for(const a of cast95.slice(0,2)){
 const p=a.root.position,old=prev.get(a)
 poses++
 if(old)jump=Math.max(jump,old.distanceTo(p))
 prev.set(a,p.clone())
 near=Math.min(near,p.distanceTo(walker))
 }
 pair=Math.min(pair,cast95[0].root.position.distanceTo(cast95[1].root.position))
 }
 return {offset,seat,near,pair,jump,poses}
}
window.routes95=()=>[northLane95.id-firstSea89,hipIndex95-firstSea89]
