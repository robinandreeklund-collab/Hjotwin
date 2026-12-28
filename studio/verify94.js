const move89=motion
window.see89=(x,z,X,Z,minute=900,third=false,ang=-.12)=>{
 stop();place(longSeat89.id)
 if(fp===third)changeView()
 const p=quay12(x,z??bankZ89(x)),q=quay12(X,Z??bankZ89(X))
 manual();$('time').value=minute;setWeather(0);update()
 p.y=floor(p.x,p.z);cam.position.copy(p);cam.lookAt(q.x,p.y,q.z);resetWalk();pitch=ang
 for(let j=0;j<7;j++)move89(.04,j*40)
 return [p.y,walker.y,surface61(walker),coast89.zone.length,coast89.base,!!scene]
}

window.running94=()=>squareTour&&activePath===exit94?.path
window.going94=n=>{
 if(n==='pier'){$('guided28').click();if(activePath!==pierEntry89.path)throw Error('wrong link')}else if(n!==null){stop();place(n==='red'?redIndex94:firstSea89+n);$('guided28').click()}
 if(!squareTour)throw Error('guide')
 let rise=0,j=0
 for(;j<4500&&squareTour;j++){
 const y=walker.y;move89(.04,j*40);rise=Math.max(rise,Math.abs(walker.y-y))}
 return {n,rise,j,end:local12(walker),miss:walker.distanceTo(activePath.getPointAt(1).setY(walker.y)),next:$('guided28').textContent}}

window.back94=()=>{
 const rev=new T.CatmullRomCurve3([...walkPath94.points].reverse())
 stop();begin25(rev,redIndex94,rev.getPointAt(.23),'Returprov')
 let rise=0,j=0
 for(;j<1200&&squareTour&&squareMeters<rev.getLength()+1.3;j++){
 const h=walker.y;move89(.04,j*40);rise=Math.max(rise,Math.abs(walker.y-h))}
 return {rise,j,miss:walker.distanceTo(rev.getPointAt(1).setY(walker.y))}}

window.angles94=()=>({n:places.length-first28,m:pitches28.length,bad:places.slice(first28).filter((t,j)=>!Number.isFinite(pitches28[j])).map(a=>a[0]),pitch,redIndex94,first28})
