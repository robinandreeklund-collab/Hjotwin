if(location.hash==='#regn64'){
 stop();manual();$('season').selectedIndex=0;$('time').value=1130
 setWeather(2);update();place(7)
}
let frames=0,last=0
function animate(now){
 const start9=performance.now();r.info.reset();const dt=Math.min(.06,(now-old)/1000);old=now
 motion(dt,now);lens65.step(dt);tracks67.tick(dt);refreshRock30();foliage();photoFrame();squareFrame();marketFrame();duvanFrame();shopLights();parkFrame();shopTick()
 lake38(dt);drift58(dt);w.time.value+=dt;U.elapsed.value+=dt
 sky.position.copy(cam.position);ridge65.tick(now)
 animateLife(dt,now*.001);buses89.tick();coast89.tick();bath90();meter91.tick();seatTick89(dt);flight62.tick(dt);townSound52.tick();summerFrame15(dt,now*.001);detailsFrame(dt,now*.001)
 lightFrame37(now*.001);tickMouth40();marina11();stream9();const submit9=performance.now();draw();tick9(start9,submit9)
 if(!frames&&last===0)$('load').remove()
 frames++;
}
// Some embedded views deliver rAF only once a second. Avoid a backlog of frames.
let lastRaf9=0,lastPaint9=-1e6,backup9=false,good9=0
function paint9(){
 const now=performance.now()
 if(document.hidden||now-lastPaint9<4)return
 lastPaint9=now;animate(now)
}
r.setAnimationLoop(()=>{
 const now=performance.now(),gap=now-lastRaf9
 lastRaf9=now
 if(backup9){
 good9=gap<55?good9+1:0
 if(good9<4)return
 backup9=false
 }
 paint9()
})
const check9=()=>{
 if(!document.hidden&&lastRaf9&&performance.now()-lastRaf9>220)backup9=true
 
 setTimeout(check9,180)
}
document.addEventListener('visibilitychange',()=>{lastRaf9=0;good9=0;backup9=false;old=performance.now()})
check9()

setInterval(()=>{if(backup9&&!document.hidden&&performance.now()-lastPaint9>=22)paint9()},30)




