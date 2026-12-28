// Use the walking camera and its true position. Keep the whole town interactive.
const lens65=(()=>{
 const icon=document.createElement('button'),holder=$('dock34')
 icon.id='scope65';icon.type='button';icon.title='Kikare · Z'
 icon.setAttribute('aria-label',icon.title);icon.setAttribute('aria-pressed','false')
 icon.innerHTML='<svg fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><circle cx="6" cy="16" r="4.3"/><circle cx="18" cy="16" r="4.3"/><path d="M2 14l4-9q2-3 4 0v11h4V5q2-3 4 0l4 9M10 8h4"/></svg>'
 const strip=document.createElement('div')
 strip.id='glass65';strip.hidden=true
 strip.innerHTML='<button title="Minska förstoring" aria-label="Minska förstoring">−</button><span></span><button aria-label="Öka förstoring" title="Öka förstoring">+</button><button aria-label="Stäng kikaren" title="Stäng kikaren">×</button>'
 document.body.append(strip)
 const [minus,label,plus,exit]=strip.children,dir=V()
 const normal=cam.fov,scale=Math.tan(normal*Math.PI/360)
 let active=false,mag=4,before=false
 const vary=d=>{mag=cl(mag+d,2,8);minus.disabled=mag===2;plus.disabled=mag===8}
 function show(open,restore=true){
 if(active===open)return
 active=open
 if(open){before=!fp;if(!fp)changeView();vary(0)}
 else if(before&&restore&&fp&&walk)changeView()
 strip.hidden=!active;icon.setAttribute('aria-pressed',String(active));water.userData.refresh58=true
 }
 icon.onclick=()=>show(!active);exit.onclick=()=>show(false);minus.onclick=()=>vary(-1);plus.onclick=()=>vary(1)
 document.addEventListener('place34',()=>show(false))
 window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||!walk||document.querySelector('dialog[open]')||e.target.closest?.('input,textarea,select'))return
 if(e.code==='KeyZ'){e.preventDefault();show(!active)}
 if(active&&e.code==='Escape')show(false)
 if(active&&e.code==='KeyV')show(false,false)
 })
 canvas.addEventListener('wheel',e=>{
 if(active){e.stopImmediatePropagation();e.preventDefault();vary(-Math.sign(e.deltaY))}
 },{capture:true,passive:false})
 const fork=document.createElement('button')
 fork.id='branch65';fork.hidden=true;fork.textContent='Byt vy till bryggan'
 fork.onclick=()=>{fork.hidden=true;place(jettyIndex64)}
 document.addEventListener('place34',()=>fork.hidden=true)
 document.body.append(fork)
 function step(dt){
 if(!icon.isConnected&&$('dock34'))$('perspective').before(icon)
 if(active&&(!walk||!fp))show(false,false)
 icon.hidden=!walk
 const fov=active?Math.atan(scale/mag)*360/Math.PI:normal
 if(Math.abs(cam.fov-fov)>.0001){
 cam.fov=T.MathUtils.damp(cam.fov,fov,18,dt)
 if(Math.abs(cam.fov-fov)<.01)cam.fov=fov
 cam.updateProjectionMatrix()
 }
 if(active){
 cam.getWorldDirection(dir)
 const az=Math.round((360+Math.atan2(dir.x,-dir.z)*180/Math.PI)%360)%360
 const name=['N','NO','Ö','SO','S','SV','V','NV'][Math.round(az/45)%8]
 const message=mag+'×   '+name+' '+String(az).padStart(3,'0')+'°'
 if(label.textContent!==message)label.textContent=message
 }
 if(!fork.hidden&&(squareTour||walker.distanceTo(path64.getPointAt(1).setY(walker.y))>4))fork.hidden=true
 }
 return {step,get sensitivity(){return active?1/mag:1},fork}
})()

