if(choice28==='bron71'){
 manual();place(bridgeIndex71);$('season').selectedIndex=0
 $('time').value=990;setWeather(0);update()
 const p=quay12(-823.59,-114.62),q=quay12(-834.8,-113.42)
 cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(q.x,cam.position.y-.81,q.z)
 resetWalk();pitch=-.19
 $('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 walkBridge71()
 let best=Infinity,at=0
 for(let j=0;j<=500;j++){const v=bridgeRoute71.getPointAt(j/500);v.y=p.y
 const d=v.distanceToSquared(p);if(d<best){best=d;at=j/500}}
 if(best<1.6){squareMeters=at*bridgeRoute71.getLength();walker.copy(p);eye35=p.y;yaw=a;pitch=b}
 }
}
if(choice28==='strandljus71'){
 manual();place(schoolIndex68);$('season').selectedIndex=0
 $('time').value=944;setWeather(0);update()
 const p=quay12(455.53,140.05),q=quay12(460.62,136.72)
 cam.position.set(p.x,floor(p.x,p.z)+1.68,p.z);cam.lookAt(q.x,cam.position.y-.81,q.z)
 resetWalk();pitch=-.46
 $('guided28').onclick=()=>{
 const p=walker.clone(),a=yaw,b=pitch
 school68()
 let best=Infinity,at=0
 for(let j=0;j<=500;j++){const v=walkPath68.getPointAt(j/500);v.y=p.y
 const d=v.distanceToSquared(p);if(d<best){best=d;at=j/500}}
 if(best<1.6){squareMeters=at*walkPath68.getLength();walker.copy(p);eye35=p.y;yaw=a;pitch=b}
 }
}
