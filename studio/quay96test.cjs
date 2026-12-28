const fs=require('fs'),{chromium}=require('playwright')
;(async()=>{
let b=await chromium.launch({channel:'chrome',headless:true})
try{
const p=await b.newPage({viewport:{width:950,height:600}})
p.on('console',e=>{if(e.type()==='error')console.log(e.text().slice(0,200))});p.on('pageerror',e=>console.log(e.message.slice(0,182)))
const files=fs.readFileSync('city95build.mjs','utf8').match(/contents:\[(.*?)\.map/)[1].split('...(')[0].match(/'[^']+'/g).map(s=>s.slice(1,-1)).concat('joint91loop')
let src=files.map(n=>fs.readFileSync(n+'.js','utf8')).join('\n')
const test=`
const oldMotion90=motion
motion=()=>{}
function view90(x,z){return quay12(831.97+.98157*x+.1911*z,162.85-.1911*x+.98157*z)}
function measure90(p){const [x,z]=local12(p);return [(x-831.97)*.98157-(z-162.85)*.1911,(z-162.85)*.98157+(x-831.97)*.1911,p.y]}
window.sample90=()=>{
 let ground=[],surfaces=[],T90=[],P90=[]
 for(let i=0;i<69;i++){
 const x=-12+i*.5,row=[]
 for(let j=0;j<=54;j++){
 const z=j*.5-13,p=view90(x,z)
 p.y=floor(p.x,p.z);row.push(+p.y.toFixed(4))
 if(j===23||j===30||j===1)surfaces.push([x,z,surface61(p)])
 }ground.push(row)}
 for(const [k,x,z,size,y] of trees){const [X,Z]=measure90({x,z});if(X>-10&&X<22&&Z>-12&&Z<16)T90.push([k,X,Z,size,y])}
 for(const o of parked){const [x,z]=measure90(o.position)
 if(x< -12||x>22||z< -11||z>16)continue
 o.updateMatrixWorld(true)
 const wheels=[]
 o.children[0].traverse(n=>{if(/^wheel_[FR][LR]$/i.test(n.name)){let bb=new T.Box3().setFromObject(n,true),c=bb.getCenter(V());wheels.push(Math.round(1000*(bb.min.y-floor(c.x,c.z))))}})
 P90.push([x,z,wheels,o.position.y])
 }
 return {ground,surfaces,trees:T90,cars:P90}
}
window.walk90=(i,n)=>{
 const [x,z,X,Z,pitch90,weather,third]=[
 [4.57,-11.2,4.87,1.2,.22,0,false],[17.71,-11.9,5.1,.47,.12,0,true],[-6.3,-10.65,5,0,.147,0,false],[13.88,-1.27,9.44,4,.27,0,false],[-2.8,-6.34,4,-.54,.21,0,false],[4.28,-4.51,4.6,-.2,.15,0,false],[4,-16,5,2,.157,1,false],[13.1,-13.21,6,.22,.11,4,true],[-7.45,-10.71,18,-11.74,-.08,0,true],[18.1,-11.73,-7,-10.72,-.09,0,false],[-.75,-7.41,-.52,3,-.08,0,false],[4.95,-5.7,5.0,2.1,-.12,0,true],[5.3,14,4.91,8,.35,0,false],[13.65,13.2,8,7,.21,0,false],[9.85,-23.53,5,0,.124,0,false],[-4.32,2.64,1,2.9,.26,0,false],[14.52,10.43,8.52,9.3,-.17,0,false],[-4.8,12.77,3.54,10,-.179,0,false]][i]
 if(!n){
 stop();place(southBeach89.id);if(fp===third)changeView()
 manual();$('season').selectedIndex=weather===4?2:0;setWeather(weather);$('time').value=weather===1?1168:868;update()
 const a=view90(x,z),b=view90(X,Z);a.y=floor(a.x,a.z)
 cam.position.copy(a);cam.lookAt(b.x,a.y,b.z);resetWalk();pitch=pitch90
 for(let j=0;j<7;j++)oldMotion90(.04,j*40)
 return [fp,...measure90(walker)]
 }
 let step=0,eye=0,where=[]
 for(let j=0;j<n;j++){
 let y=walker.y,h=eye35;oldMotion90(.04,j*40)
 if(Math.abs(y-walker.y)>step){step=Math.abs(y-walker.y);where=measure90(walker)}
 eye=Math.max(eye,Math.abs(h-eye35))
 }
 return [...measure90(walker),step,eye,where]
}
window.follow93=()=>{
 const result=[]
 for(let j=0;j<2;j++){
 if(fp===!!j)changeView()
 beachStart89(northLane95.id)
 let worst=0,eye=0,at=[],n=0,ex=[],dist=99,atCamera=[]
 for(;n<2220&&squareTour;n++){
 let y=walker.y,h=eye35
 oldMotion90(.04,40*n)
 if(Math.abs(y-walker.y)>worst){worst=Math.abs(y-walker.y);at=measure90(walker)}
 eye=Math.max(eye,Math.abs(h-eye35))
 if(j===1&&n%4===0){
 const rayCam=cam.position.clone().sub(walker).setY(0)
 for(const [,xx,zz,r]of trees){
 const v=V(xx-walker.x,0,zz-walker.z),d=v.distanceTo(rayCam.clone().multiplyScalar(cl(v.dot(rayCam)/Math.max(.001,rayCam.lengthSq()),0,1)))-r*.21
 if(d<dist){dist=d;atCamera=measure90(walker)}
 }}
 if(n%106===0)ex.push([...measure90(walker),surface61(walker)])
 }
 result.push([n,worst,eye,at,measure90(walker),ex,dist,atCamera]);stop()
 }
 return result}
window.perf90=()=>[r.info.render.calls,r.info.render.triangles]
`
for(const variant of process.argv.slice(2)){
let js=variant==='old'?src:require('./quay96patch.cjs')(src)
const res=await require('esbuild').build({stdin:{contents:js+'\n'+test,resolveDir:process.cwd()},minify:true,bundle:true,format:'esm',write:false})
await p.route('**/city95app.js*',r=>r.fulfill({body:res.outputFiles[0].text,contentType:'text/javascript'}))
await p.goto('http://127.0.0.1:8745/city95.html#hss73')
await p.waitForFunction(()=>window.walk90!=null||document.querySelector('#load p')?.textContent.includes('Kunde inte'),null,{timeout:120000})
await p.keyboard.press('h')
let output=[]
await p.evaluate(()=>window.walk90(0))
const data=await p.evaluate(()=>window.sample90())
fs.writeFileSync('quay96'+variant+'grid.json',JSON.stringify(data))
console.log(data.cars.length,data.trees.length)
const ids=variant==='finish'?[0,2,11,13,16,17]:Array.from({length:variant==='old'?10:16},(_,i)=>i)
for(let i of ids){
 const init=await p.evaluate(i=>window.walk90(i),i)
 await p.waitForTimeout(i===0?1020:375)
 await p.screenshot({path:'quay96'+variant+i+'.jpg',quality:92})
 if([8,9,10,11].includes(i)){
 await p.keyboard.down('w')
 const result=await p.evaluate(i=>window.walk90(i,[0,0,0,0,0,0,0,0,426,424,152,152][i]),i)
 await p.keyboard.up('w')
 output.push([i,init,result])
 fs.writeFileSync('quay96'+variant+'.json',JSON.stringify(output))
 }}
if(variant!=='old'&&variant!=='finish'){
 const tours=await p.evaluate(()=>window.follow93())
 fs.writeFileSync('quay96'+variant+'tours.json',JSON.stringify(tours))
}
await p.evaluate(()=>window.walk90(0));await p.keyboard.down('w')
const perf=await p.evaluate(async()=>{
 const data=[]
 for(let j=0;j<100;j++){await new Promise(r=>requestAnimationFrame(r));data.push([performance.now(),...window.perf90()])}
 return data
})
await p.keyboard.up('w')
fs.writeFileSync('quay96'+variant+'perf.json',JSON.stringify(perf))
console.log(variant,80000/(perf.at(-1)[0]-perf[19][0]))
await p.goto('about:blank');await p.unroute('**/city95app.js*')
}
}finally{await b.close()}})()
