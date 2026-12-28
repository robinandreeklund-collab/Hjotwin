for(const v of process.argv.slice(2)){
 const fs=require('fs'),data=n=>JSON.parse(fs.readFileSync('quay96'+v+n+'.json','utf8')),grid=data('grid'),g=grid.ground
 console.log(v,'trees',grid.trees.length)
 if(fs.existsSync('quay96'+v+'.json'))for(let [i,init,[x,z,y,h,eye,L]] of data(''))console.log(i,init[0]?'1p':'3p',x.toFixed(2),z.toFixed(2),'mm',(h*1e3).toFixed(1),(eye*1e3).toFixed(1),L.slice(0,2).map(a=>a.toFixed(1)).join('/'))
 for(const z of [-.5,3]){
 const labels=grid.surfaces.filter(a=>a[1]===z).map(a=>a[2]);console.log(z,labels.reduce((o,a)=>(o[a]=(o[a]||0)+1,o),{}))}
 if(fs.existsSync('quay96'+v+'tours.json'))for(let [n,e,w,at,end,ex]of data('tours'))console.log(n,Math.round(e*1e3),Math.round(w*1e3),at[0],end,ex.map(a=>a[3]).join(','))
 if(fs.existsSync('quay96'+v+'perf.json')){
 const p=data('perf').slice(19)
 console.log('fps',80000/(p.at(-1)[0]-p[0][0]),'calls tris',...[-2,-1].map(j=>p.reduce((s,v)=>s+v.at(j),0)/p.length))
 }
}
