const fs=require('fs'),path=require('path')
const src=k=>fs.readFileSync(path.join(__dirname,'quay96'+k+'.js'),'utf8').replace(/^\uFEFF/,'').trim()
module.exports=function(s){
 const put=(a,b)=>{if(!s.includes(a)||s.indexOf(a)!==s.lastIndexOf(a))throw Error(a);s=s.replace(a,()=>b)}
 const after=(a,b)=>put(a,a+'\n'+b+'\n')
 const before=(a,b)=>put(a,b+'\n'+a)
 if(s.includes('const dock12=courtMask.dock;')){
 before("g.setAttribute('position',new T.BufferAttribute(a,3))",`const villaRange96={Byggnader:[54026,54058],Tak:[12020,12024]}[name]
 if(villaRange96){for(let j=villaRange96[0]*9+1;j<villaRange96[1]*9;j+=3)a[j]=-165}`)
 }
 if(s.includes('for(const tree90 of avenue89){')){
 before('let seed=7129',['core','windows','garden','material'].map(src).join('\n'))
 }
 if(s.includes('function nextSea89(t)')){
 before('const bloomIndex90=places.length',`const villaStop96=places.length
 places.push(['Jönköpingsvägen 9 · Från gatan',quay12(834.321,150.985).toArray(),quay12(836.905,162.362).toArray()]);pitches28.push(.211)`)
 put("choice28==='jonkoping95'?", "choice28==='nio96'?villaStop96:choice28==='jonkoping95'?")
 before("const [,p,l]=places[i];cam.position.set(...p)","if(i===villaStop96){const b=$('guided28');b.textContent='Gå från övergången till Sjömansgatan';b.onclick=()=>beachStart89(northLane95.id)}")
 }
 if(s.includes('names34[northLane95.id]')){
 before('names34[northLane95.id]',"names34[villaStop96]='Jönköpingsvägen 9'\naliases[villaStop96]='jönköpingsvägen 9 strandpromenaden villa sjömansgatan'")
 put('function group(i){if(walks89','function group(i){if(i===villaStop96)return 14;if(walks89')
 }
 return s
}
