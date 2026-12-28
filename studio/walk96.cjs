const {chromium}=require('playwright'),fs=require('fs'),esbuild=require('esbuild')
const folder='joint96'+(process.argv[2]||'v1')
fs.mkdirSync(folder,{recursive:true})
const manifest=fs.readFileSync('city96build.mjs','utf8').split('contents:[')[1].split('...(')[0]
const modules=Array.from(manifest.matchAll(/'([^']+)'/g),q=>q[1])
const bundle=esbuild.buildSync({stdin:{contents:[...modules,'audit94','verify94','verify95','verifyTile96','joint96loop'].map(m=>fs.readFileSync(m+'.js','utf8')).join('\n'),resolveDir:process.cwd()},minify:false,bundle:true,write:false,format:'esm'}).outputFiles[0].contents
;(async()=>{const b=await chromium.launch({channel:'chrome'})
const log={errors:[],routes:[],views:[]}
try{
 const p=await b.newPage({viewport:{width:1072,height:660}}),errors=log.errors
 p.on('pageerror',e=>{errors.push(e.message);if(errors.length<4)console.log(e.message.slice(0,125),e.stack.slice(0,256))})
 p.on('console',m=>{if(m.type()==='error'||m.text().includes('GL_INVALID')){if(errors.length<2)console.log(m.text().slice(-460));errors.push(m.text().slice(0,400))}})
 await p.route('**/city96app.js*',r=>r.fulfill({body:Buffer.from(bundle),contentType:'text/javascript'}))
 const t=Date.now();await p.goto('http://127.0.0.1:8745/city96.html'+(process.argv[2]==='full'?'?full96':'')+'#villa96')
 await p.waitForFunction(()=>!document.getElementById('load')||document.getElementById('load').innerText.includes('Kunde inte starta'),null,{timeout:145000})
 const failure=await p.evaluate(()=>document.getElementById('load')?.innerText);if(failure)throw Error(failure)
 const snap=async i=>{await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))));await p.screenshot({path:folder+'/'+i+'.jpg',quality:92})}
 console.log('load',Date.now()-t)
 log.load=Date.now()-t
 await p.waitForFunction(()=>readyTile96(),null,{timeout:35000})
 console.log(await p.evaluate(()=>angles94()))
 const info=async k=>{await snap(k);const v=await p.evaluate(()=>tileReport96());console.log(k,JSON.stringify(v));log.views.push(v)}
 await info(0)
 for(const i of [1,2,3]){
 await p.evaluate(i=>select96(i),i)
 await info(i)
 if(i===1){const data=await p.evaluate(()=>up96());console.log(data);log.routes.push(data);await info('top')}
 }
 const walk=await p.evaluate(()=>cross96());console.log(JSON.stringify(walk).slice(0,440));log.routes.push(walk)
 await info('end')
 console.log('errors',errors.length)
}finally{fs.writeFileSync(folder+'/results.json',JSON.stringify(log,null,2));await b.close()}})()


