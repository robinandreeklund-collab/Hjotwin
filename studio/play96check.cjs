const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{const b=await chromium.launch({channel:'chrome'})
const tag='play96'+(process.argv[2]||'A'),before=process.argv[2]==='A',log={}
try{
const p=await b.newPage({viewport:{width:1024,height:648}});p.setDefaultTimeout(60000)
p.on('pageerror',e=>console.log(e.stack.slice(0,420)));p.on('console',m=>{if(m.type()==='error'){log.errors??=[];log.errors.push(m.text().slice(0,320));console.log(m.text().slice(0,320))}})
await p.route('**/play96app.js*',r=>r.fulfill({path:before?'play96beforeauditapp.js':'play96auditapp.js',contentType:'text/javascript'}))
await p.goto('http://127.0.0.1:8745/play96index.html#'+(before?'strand89':'strand89'))
await p.waitForFunction(()=>window.chessCam51!=null||document.querySelector('#load')?.textContent?.includes('Error'));if(!await p.evaluate(()=>!!window.chessCam51))throw Error(await p.evaluate(()=>document.querySelector('#load')?.textContent))
await p.waitForTimeout(1000);await p.keyboard.press('h')
const shot=async n=>{await p.evaluate(()=>new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>res()))));await p.screenshot({path:tag+'_'+n+'.jpg',quality:90})}

const data=await p.evaluate(()=>window.scan93())
fs.writeFileSync(tag+"terrain.json",JSON.stringify(data))
log.bench=[];log.views=[];log.steps=[]
for(const i of [0,1,2,3,4,5,7,8,9,10,11,12,13]){
 const pos=await p.evaluate(i=>window.chessCam51(i),i)
 log.views.push(pos)
 if([0,2].includes(i)){
 const q=await p.evaluate(async()=>{
    const frames=[]
    for(let k=0;k<51;k++){
       await new Promise(resolve=>requestAnimationFrame(resolve))
       if(k>=10)frames.push(window.stats51())
    }
    return frames
 })
 log.bench.push(q)
 console.log(i,q.length,40000/(q.at(-1)[0]-q[0][0]),q[21].slice(2))
 }
 log.clear??=[];log.clear.push([i,await p.evaluate(()=>window.buffer93())]);await shot(i)
}

for(const i of [13,2,4]){
 await p.evaluate(i=>window.chessCam51(i),i)
 await p.keyboard.down('w')
 const q=await p.evaluate(()=>window.step51(62))
 await p.keyboard.press('v')
 const r=await p.evaluate(()=>window.step51(58))
 await p.keyboard.up('w')
 log.steps.push([i,q,r])
 await shot('key'+i)
}

log.winter=await p.evaluate(()=>window.snow93());fs.writeFileSync(tag+'walk.json',JSON.stringify(log))
}finally{await b.close()}})().catch(e=>{console.error(e.message.slice(0,370));process.exitCode=1})
