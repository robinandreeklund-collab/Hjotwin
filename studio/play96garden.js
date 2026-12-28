{
 const restore=tr.clone(),wrought=0x333632,stone96=[0xcfcac5,0xb5b3b1,0xd1cdc9,0xc0c1c2]
 for(const [i,t] of stone96.entries()){
    const src=library.grey_plaster
    swatches.set('wallRock96'+i,basic(t,.93,0,{map:src[0],normalMap:src[1],normalScale:new T.Vector2(.97,.97)}))
 }
 const top=(x,z)=>{const a=quay12(x,z);return floor(a.x,a.z)}
 function boundary(x,z,X,Z,y,Y,iron){
   const L=edge(x,z,X,Z,y),base=tr.clone(),N=Math.ceil(L/1.76)
   const grade=(Y-y)/L
   tr.multiply(new T.Matrix4().makeRotationZ(Math.atan(grade)))
   const length=Math.hypot(L,Y-y)
   slab(0x706256,length*.5,-.553,0,length,1.05,.334)
   for(let j=0;j<2;j++){
      const n=Math.ceil(length/(j?1.67:1.51))
      for(let k=0;k<n;k++)slab('wallRock96'+((k+j*3)%4),length*(k+.5)/n,-.168-.328*j,.006,length/n-.014,.323,.387)
   }
   for(let j=0;j<N;j++){
     const l=j*length/N,r=(j+1)*length/N
     for(const h of [.119,.793])slab(wrought,(l+r)/2,h,0,r-l,.027,.039)
     if(iron){
       for(let k=0;k<11;k++)slab(wrought,l+k*(r-l)/11,.45,0,k?.018:.043,k?.679:.931,k?.018:.059)
     }else{
       for(let k=0;k<10;k++)slab(0xd8d2bf,l+k*(r-l)/10,.504,.032,.094,.864+.036*Math.cos(k*2),.034)
     }
   }
   mass(length*.5,.221,0,length,1.34,.238)
   tr=base
 }
 boundary(699.08,183.86,678.01,186.12,4.987,4.36,true)
 boundary(678.01,186.12,676.04,187.31,4.36,4.323,true)
 boundary(676.04,187.31,675.79,197.67,4.323,4.631,true)
 boundary(675.79,197.67,675.82,211.01,4.631,4.843,false)
 boundary(675.84,214.36,675.97,218.76,4.92,5.044,false)
 garden83.separate87(()=>{
   for(const [x,z,r] of [[691.14,188.36,1.89],[679.78,189.14,.59],[695.42,191.61,.71],[677.49,193.33,.53],[682.15,187.71,.492]]){
      edge(x,z,x+1,z,top(x,z)-.014)
      tr.multiply(new T.Matrix4().makeScale(r,r,r))
      garden83.tree(tr,0,0)
   }
 })
 let rs=21697
 const n96=()=>((rs=Math.imul(rs,1664525)+1013904223>>>0)/4294967296)
 for(const [x,z,h]of [[678.55,187.26,1.24],[679.84,187.28,1.31],[681.36,187.32,1.15],[682.89,187.08,1.06],[685.24,186.46,.69],[687.48,186.12,.72]]){
    edge(x,z,x+1,z,top(x,z)-.026)
    garden83.separate87(()=>{
       const t=tr.clone().multiply(new T.Matrix4().makeTranslation(-.439,0,.07))
       garden83.hedge(t,.889,h*.92,()=>0)
    })
    for(let i=0;i<5;i++){
      const a=i*2.39,l=.24+n96()*.281,H=h*(.54+n96()*.43),u=l*Math.cos(a),v=.66*l*Math.sin(a)
      bar(0x50452e,[.05,0,0],[u,H,v],.014,4)
      for(let k=0;k<2;k++){
        const w=.087+n96()*.066
        put([0x516331,0x516b39,0x667842,0x394e2e][k],new T.IcosahedronGeometry(w,0).scale(1.09,.88,.86),u+.163*Math.cos(k*1.57),H+k*.064-.093,v+.149*Math.sin(k*1.57))
      }
      if(i%3!==0)put(i%2?0xa64c54:0xdf9797,new T.IcosahedronGeometry(.043,0),u,H+.173,v+.166)
    }
 }
 // Street name in the municipal inventory photograph, not a landmark marker.
 const H=top(675.76,186.82)
 edge(675.76,186.82,675.71,187.82,H)
 bar(0x969995,[0,-.077,0],[0,2.638,0],.039)
 slab(0x4a4b45,.49,2.552,.001,1.153,.201,.039)
 sign('Fiskaregränd',.49,2.552,.026,1.124,.175,'#eeeee8','#1f2623','Arial')
 tr=restore
}
