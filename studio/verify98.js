const advance98=motion
motion=()=>{}
let steps98=0,max98=0
window.progress98=(n,third=false)=>{
 if(third===fp)changeView()
 const t=performance.now()
 for(let j=0;j<n;j++){
 const h=walker.y
 advance98(.04,t+j*40)
 max98=Math.max(max98,Math.abs(walker.y-h));steps98++
 }
 return {steps98,max98,pos:loc98(...local12(walker)),y:walker.y,at:index,active:squareTour}
}

window.night98=()=>{stop();place(chapelIndex98);walkChapel98();progress98(335);$('time').value=1360;setWeather(0);update()};window.more98=i=>{
 if(i===-1){stop();place(villaEight98);$('time').value=900;setWeather(0);update();return angles94()}
 if(i===0){stop();place(side98);cornerWalk98()}
 if(i>0)progress98(128)
 const p=walker.x+377.72,z=walker.z-56.2
 return [p*.124675-z*.992198,p*.992198+z*.124675,walker.y,pitch,squareTour]
}
