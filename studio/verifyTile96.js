window.tileReport96=()=>({stats:tileFeed96.stats,visible:tileFeed96.records?.filter(o=>o.meshes.length&&o.meshes.some(m=>m.visible)).length,p:local12(cam.position),calls:r.info.render.calls,tris:r.info.render.triangles})
window.point96=(x,z)=>see89(x,z,x+3,z,610,false,-.05)
window.sea96=()=>{stop();place(seatView89.id)}
window.square96=()=>{stop();place(7)}
window.readyTile96=()=>!tileFeed96.records||tileFeed96.records.every(o=>o.d>=325||o.meshes.length)

window.select96=i=>{stop();place([villaIndex93,street96.id,villaStop96,beachNorth89.id][i])}
window.cross96=async()=>{
 select96(3);$('guided28').click()
 const history=[],miss=[],t=performance.now()
 let before=t,cell='',n=0
 while(squareTour&&n++<260){
 await new Promise(resolve=>requestAnimationFrame(resolve))
 const now=performance.now(),dt=now-before;before=now
 for(let j=0;j<12&&squareTour;j++)move89(.04,(n*12+j)*40)
 tileFeed96()
 const p=cam.position,k=Math.floor(p.x/144)+'_'+Math.floor(p.z/144)
 if(k!==cell){cell=k;history.push([cell,n,dt,local12(p)])}
 if(tileFeed96.records?.some(o=>o.d<210&&!o.meshes.length))miss.push(n)
 }
 return {history,miss,n,elapsed:performance.now()-t,pos:local12(walker)}
}
window.up96=()=>going94(street96.id-firstSea89)
