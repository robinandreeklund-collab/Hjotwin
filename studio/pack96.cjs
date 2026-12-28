const fs=require('fs'),{chromium}=require('playwright'),z=require('zlib'),build=require('esbuild')
const base='tiles96'
fs.mkdirSync(base,{recursive:true})
const manifest=fs.readFileSync('city96build.mjs','utf8').split('contents:[')[1].split('...(')[0]
const modules=Array.from(manifest.matchAll(/'([^']+)'/g),q=>q[1])
const data=modules.slice(0,modules.indexOf('cull96')).map(n=>fs.readFileSync(n+'.js','utf8')).join('\n')
const exporter=`
window.dumpTile96=async function(name){
 const {position:p,color:c}=objects[name].geometry.attributes
 const raw=new Uint8Array(p.count/3*40)
 for(let j=0;j<p.count;j+=3){
 const start=j/3*40
 raw.set(new Uint8Array(p.array.buffer,p.array.byteOffset+j*12,36),start)
 raw.set(c.array.subarray(j*3,j*3+3),start+36)
 raw[start+39]=name==='Glas'?1+j/3%2:0
 }
 const zip=new Response(raw).body.pipeThrough(new CompressionStream('gzip'))
 const a=new Uint8Array(await new Response(zip).arrayBuffer())
 let str='';for(let i=0;i<a.length;i+=16000)str+=String.fromCharCode(...a.subarray(i,i+16000))
 return btoa(str)
}
`
const js=build.buildSync({stdin:{contents:data+'\n'+exporter+'\nawait new Promise(()=>{});\n'+modules.slice(modules.indexOf('cull96')).concat('joint96loop').map(n=>fs.readFileSync(n+'.js','utf8')).join('\n'),resolveDir:process.cwd()},minify:true,bundle:true,write:false,format:'esm'}).outputFiles[0].contents
;(async()=>{const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({viewport:{width:720,height:420}})
 p.on('pageerror',e=>console.log(e.message.slice(0,128)))
 await p.route('**/city96app.js*',r=>r.fulfill({body:Buffer.from(js),contentType:'text/javascript'}))
 await p.goto('http://127.0.0.1:8745/city96.html?full96#villa96')
 await p.waitForFunction(()=>window.dumpTile96!==undefined,null,{timeout:145000})
 const buckets=new Map(),index=[]
 for(const n of ['Snickerier','Glas']){
 const a=z.gunzipSync(Buffer.from(await p.evaluate(n=>window.dumpTile96(n),n),'base64'))
 let kept=0
 for(let j=0;j<a.length;j+=40){
 const u=new Float32Array(a.buffer,a.byteOffset+j,9)
 if(Math.max(u[1],u[4],u[7])< -60)continue
 if(!u.every(Number.isFinite))throw Error(n)
 const x=Math.floor((u[0]+u[3]+u[6])/432),y=Math.floor((u[2]+u[5]+u[8])/432)
 const k=x+'_'+y
 if(!buckets.has(k))buckets.set(k,{x,y,a:[],sn:0})
 const bin=buckets.get(k)
 bin.a.push(a.subarray(j,j+40));if(n==='Snickerier')bin.sn++
 kept++
 }
 console.log(n,a.length/40,kept)
 }
 for(const [key,{x,y,a,sn}]of buckets){
 const bytes=Buffer.concat(a),zip=z.gzipSync(bytes,{level:9})
 fs.writeFileSync(base+'/'+key+'.bin.gz',zip)
 index.push([x,y,sn,a.length,zip.length])
 }
 fs.writeFileSync(base+'/index.json',JSON.stringify(index))
 console.log('tiles',index.length,index.reduce((v,a)=>v+a[4],0))
}finally{await b.close()}})()

