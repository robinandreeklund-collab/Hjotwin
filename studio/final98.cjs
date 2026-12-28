const {chromium}=require('playwright'),fs=require('fs'),esbuild=require('esbuild')
const folder='joint98'+(process.argv[2]||'v1')
fs.mkdirSync(folder,{recursive:true})
const manifest=fs.readFileSync('city98build.mjs','utf8').split('contents:[')[1].split("'joint98loop'")[0]
const modules=Array.from(manifest.matchAll(/'([^']+)'/g),q=>q[1])
const bundle=esbuild.buildSync({stdin:{contents:[...modules,'audit94','verify94','verify95','verifyTile96','verify98','joint98loop'].map(m=>fs.readFileSync(m+'.js','utf8')).join('\n'),resolveDir:process.cwd()},minify:false,bundle:true,write:false,format:'esm'}).outputFiles[0].contents
;(async()=>{const b=await chromium.launch({channel:'chrome'})
const log={errors:[],routes:[],views:[]}
try{
 const p=await b.newPage({viewport:{width:1072,height:660}}),errors=log.errors
 p.on('pageerror',e=>{errors.push(e.message);if(errors.length<4)console.log(e.message.slice(0,125),e.stack.slice(0,256))})
 p.on('console',m=>{if(m.type()==='error'||m.text().includes('GL_INVALID')){if(errors.length<2)console.log(m.text().slice(-460));errors.push(m.text().slice(0,400))}})
 await p.route('**/city98app.js*',r=>r.fulfill({body:Buffer.from(bundle),contentType:'text/javascript'}))
 const t=Date.now();await p.goto('http://127.0.0.1:8745/city98.html'+(process.argv[2]==='full'?'?full96':'')+'#kapell98')
 await p.waitForFunction(()=>!document.getElementById('load')||document.getElementById('load').innerText.includes('Kunde inte starta'),null,{timeout:145000})
 const failure=await p.evaluate(()=>document.getElementById('load')?.innerText);if(failure)throw Error(failure)
 const snap=async i=>{await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))));await p.screenshot({path:folder+'/'+i+'.jpg',quality:92})}
 console.log('load',Date.now()-t)

 await snap('gate')
 await p.locator('#guided28').click()
 for(let j=0;j<7;j++){
 let res=await p.evaluate(j=>progress98(205,j===3||j===4),j)
 console.log(j,res.pos,res.y,res.max98,res.active)
 if(res.max98>.03||j===6&&(res.active||Math.abs(res.pos[0]+5.465)>.4))throw Error('Gångprov i allén');if([0,2,3,5,6].includes(j))await snap(j)}
 await p.mouse.click(529,339)
 console.log('info',await p.locator('#info').textContent())
 await p.evaluate(()=>night98());await snap('dusk')
 for(let j of [-1,0,1,2,3,4,5]){
 const out=await p.evaluate(j=>more98(j),j)
 console.log('side',j,JSON.stringify(out).slice(0,160))
 if(j===-1&&(out.bad.length||out.n!==out.m)||j===5&&(out[4]||Math.abs(out[0]-6.79)>.35))throw Error('Gångprov vid hörnet');if(j!==1&&j!==2)await snap('new'+j)}
 console.log('errors',errors.length)
 if(errors.length)throw Error(errors[0])
}finally{await b.close()}})()
