const {chromium}=require('playwright'),fs=require('fs'),esbuild=require('esbuild')
const folder='joint97'+(process.argv[2]||'v1')
fs.mkdirSync(folder,{recursive:true})
const manifest=fs.readFileSync('city97build.mjs','utf8').split('contents:[')[1].split("'joint97loop'")[0]
const modules=Array.from(manifest.matchAll(/'([^']+)'/g),q=>q[1])
const bundle=esbuild.buildSync({stdin:{contents:[...modules,'audit94','verify94','verify95','verifyTile96','verify97','joint97loop'].map(m=>fs.readFileSync(m+'.js','utf8')).join('\n'),resolveDir:process.cwd()},minify:false,bundle:true,write:false,format:'esm'}).outputFiles[0].contents
;(async()=>{const b=await chromium.launch({channel:'chrome'})
const log={errors:[],routes:[],views:[]}
try{
 const p=await b.newPage({viewport:{width:1072,height:660}}),errors=log.errors
 p.on('pageerror',e=>{errors.push(e.message);if(errors.length<4)console.log(e.message.slice(0,125),e.stack.slice(0,256))})
 p.on('console',m=>{if(m.type()==='error'||m.text().includes('GL_INVALID')){if(errors.length<2)console.log(m.text().slice(-460));errors.push(m.text().slice(0,400))}})
 await p.route('**/city97app.js*',r=>r.fulfill({body:Buffer.from(bundle),contentType:'text/javascript'}))
 const t=Date.now();await p.goto('http://127.0.0.1:8745/city97.html'+(process.argv[2]==='full'?'?full96':'')+'#stad97')
 await p.waitForFunction(()=>!document.getElementById('load')||document.getElementById('load').innerText.includes('Kunde inte starta'),null,{timeout:145000})
 const failure=await p.evaluate(()=>document.getElementById('load')?.innerText);if(failure)throw Error(failure)
 const snap=async i=>{await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))));await p.screenshot({path:folder+'/'+i+'.jpg',quality:92})}
 console.log('load',Date.now()-t)
 for(const j of [3,1,2,4,0]){
 console.log(await p.evaluate(j=>window.show97(j),j));await snap(j)
 for(const x of ({0:[218,771],2:[431],4:[341]}[j]||[])){
 await p.mouse.click(x,409)
 const actual=await p.evaluate(()=>{let a=document.querySelector('#shops h2')?.innerText;window.close97();return a}); console.log(x,actual);if(actual!==({431:'Fastighetsbyrån',341:'Tidaholms Sparbank',218:'Aoptik Hjo',771:'Hjogotten'})[x])throw Error('Fel butik')
 }}
 console.log('errors',errors.length);if(errors.length)throw Error(errors[0])
}finally{await b.close()}})()
