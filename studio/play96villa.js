{
 const save96=tr.clone(),lime='trowel96',white=0xf5f2e8,sage=0x375947,rail=0xebe8dc,slate=0x7d817a,brick=0x844332
 swatches.set(lime,basic(0xf1efe4,.96,0,{normalMap:library.grey_plaster[1],normalScale:new T.Vector2(.47,.47)}))
 // Origin at the south-east front corner. The façade faces the lake.
 const w=edge(693.113,198.011,680.031,200.619,4.84),b=tr.clone(),d=9.42,h=5.29,r=2.92,m=w/2+.088
 const ridge=h+r
 function tri96(m,x,y,z,w,h,d){
 const shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(0,h);shape.lineTo(w/2,0);shape.closePath()
 put(m,new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}),x,y,z)}
 function pane96(x,y,W,H,z=0,c=sage,cross=.179,grille=false){
   const f=z+.055
   plane(room,x,y,f-.015,W,H,.255*(Math.round(3*x)%4)+.036,.644,.159,.285)
   plane(glass,x,y,f+.009,W,H)
   for(const a of [-1,1]){
     slab(white,x+a*(W/2+.049),y,z+.021,.119,H+.229,.065)
     slab(white,x,y+a*(H/2+.041),z+.025,W+.207,.104,.073)
     slab(c,x+a*(W/2-.034),y,f+.046,.071,H+.035,.083)
     slab(c,x,y+a*(H/2-.026),f+.046,W,.068,.084)
   }
   slab(c,x,y,f+.058,.062,H,.072)
   slab(c,x,y+H*cross,f+.069,W-.018,.064,.071)
   if(grille){
     for(const a of [-1,1])slab(c,x+a*W*.25,y,f+.067,.022,H,.051)
     for(const t of [-.24,0,.24])slab(c,x,y+t*H,f+.081,W,.026,.047)
   }
   slab(slate,x,y-H/2-.037,z+.092,W+.162,.041,.217,.168)
 }
 function trim96(x,y,z,W,H){
   const rise=Math.atan2(H,W/2)
   for(const a of [-1,1]){
     slab(white,x+a*(W/4+.031),y+H*.5-.043,z,Math.hypot(H,W*.5)+.193,.177,.155,0,-a*rise)
     slab(rail,x+a*(W/4+.027),y+H*.5-.137,z+.007,Math.hypot(H,W*.5)+.184,.062,.141,0,-a*rise)
   }
 }
 function roof96(x0,x1,z0,z1,y0,y1){
   const pos=[x0,y0,z0,x1,y0,z0,x1,y1,z1,x0,y0,z0,x1,y1,z1,x0,y1,z1],uv=[]
   for(let j=0;j<18;j+=3)uv.push(pos[j]/3.12,(pos[j+1]-pos[j+2]*.49)/2.58)
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   g.computeVertexNormals();put(tile,g,0,0,0)
 }
 slab(lime,w/2,(h+.441)/2,-d/2,w,h-.441,d)
 mass(w/2,2.52,-d/2,w,6.35,d)
 slab(0x70685e,w/2,-.398,-d/2,w+.044,1.687,d+.044)
 for(let a=0;a<2;a++){
   set65(b,a?w:0,a?-d:0,pi*a)
   const low=h-.247,hi=ridge+.035
   const door=m
   const top=t=>low+(hi-low)*(t+.405)/(d*.5+.405)
   const cupboards=[2.474,w-2.483]
   const bands=[[-.36,1.412],[3.537,door-2.023],[door+2.023,w-3.546],[w-1.42,w+.36]]
   if(a)roof96(-.36,w+.36,.405,-d/2,low,hi)
   else{
     for(const [x,X] of bands){
       roof96(x,X,.405,-2.16,low,top(2.16))
       slab(white,(x+X)/2,low-.065,.382,X-x,.135,.117)
       bar(slate,[x,low-.055,.454],[X,low-.055,.454],.056)
     }
     roof96(-.36,w+.36,-2.16,-d/2,top(2.16),hi)
     for(const x of cupboards){
        slab(lime,x,h-.056,.196,1.847,.94,.421)
        const lower=5.998
        roof96(x-1.078,x+1.078,.679,-2.17,lower,top(2.17)+.038)
        slab(white,x,lower-.077,.625,2.178,.137,.129)
        slab(white,x,lower-.149,.513,1.856,.119,.242)
        slab(white,x,4.051,.235,1.849,.151,.444)
        for(const y of [5.82,5.77])slab(rail,x,y,.513,1.872,.037,.191)
        for(const s of [-1,1]){
          slab(white,x+s*.949,5.421,.218,.14,.98,.511)
          slab(rail,x+s*1.024,(lower+top(2.17))*.5-.043,-.748,.093,.149,2.933,.233)
          slab(lime,x+s*.924,5.654,-.747,.091,1.171,1.752)
        }
        // Recessed cross-post window below its projecting metal sill.
        slab(lime,x,4.82,.169,1.844,1.402,.468)
        pane96(x,4.943,1.096,1.66,.416)
     }
   }
   let wallSeed=103
   for(let j=0;j<17;j++){
     wallSeed=(wallSeed*9187+17)%479
     slab([0x968d7e,0x897d6d,0x887f73,0x9e9588][wallSeed%4],(j+.5)*w/17,.115,.029,w/17-.013,.657,.049)
   }
   slab(white,w/2,.488,.041,w,.09,.093)
   for(const x of cupboards){
     pane96(x,1.97,1.102,1.885)
     if(a)pane96(x,4.218,1.038,1.399)
   }
   for(const x of [.082,w-.082]){
      slab(white,x,2.762,.029,.153,4.588,.06)
      bar(white,[x,.04,.109],[x,4.696,.109],.054)
      bar(white,[x,4.69,.109],[x,4.977,.425],.06)
      for(const y of [.413,2.377,4.164])bar(slate,[x,y,.109],[x,y+.04,.109],.062)
   }
   if(a){
     slab(lime,w/2,1.593,.684,3.54,2.902,1.368)
     slab(0x646a60,w/2,3.057,.811,3.759,.14,1.81,.11)
     pane96(w/2,1.822,2.609,1.728,1.384,sage,0,true)
   }
 }
 tr=b.clone()
 bar(0x99492e,[-.39,ridge+.045,-d*.5],[w+.39,ridge+.045,-d*.5],.098,8)
 // Front gable and central double doors above the conservatory.
 const gableTop=7.117
 slab(lime,m,4.37,.259,3.46,2.475,.546)
 tri96(lime,m,5.534,-1.842,3.59,gableTop-5.439,2.466)
 hip(tile,m,-.657,5.49,4.078,3.073,.046,3.075,1.68,65)
 trim96(m,5.51,.928,4.079,1.681)
 for(const x of [m-1.174,m+1.174])pane96(x,4.53,.506,1.43,.558)
 pane96(m,4.266,1.057,2.107,.561,sage,.144,true)
 put(white,new T.CylinderGeometry(.351,.351,.067,20).rotateX(pi/2),m,6.067,.585)
 put(sage,new T.CylinderGeometry(.298,.298,.07,20).rotateX(pi/2),m,6.067,.615)
 put(0x303d3b,new T.CylinderGeometry(.248,.248,.055,20).rotateX(pi/2),m,6.067,.636)
 for(const x of [4.526,w-4.248]){
   slab(brick,x,ridge-.029,-4.41,.686,2.038,.713)
   for(let i=0;i<11;i++)slab(0x8e5847,x,ridge-.145+i*.106,-4.41,.693,.012,.72)
   for(const [j,l] of [.756,.831,.809,.895].entries())slab(j===2?0x70392a:brick,x,ridge+.831+j*.082,-4.41,l,.087,l+.032)
   slab(0x3e3731,x,ridge+1.139,-4.41,.883,.041,.901)
 }
 for(let a=0;a<2;a++){
    set65(b,a?w:0,a?0:-d,a?pi/2:-pi/2)
    tri96(lime,d*.5,h-.057,-.094,d+.139,r+.039,.192)
    trim96(d*.5,h-.261,.374,d+.829,r+.331)
    for(const x of [2.523,d-2.471]){
      pane96(x,1.944,1.151,1.868)
      pane96(x,4.96,1.146,1.708)
    }
    pane96(d*.5,6.732,.643,.848)
    slab(0x888075,d/2,.088,.034,d,.675,.087)
 }
 tr=b.clone()
 const dw=4.031,depth=2.248
 slab(0x807667,m,.079,depth/2,dw,.768,depth)
 slab(white,m,.581,depth/2,dw,.256,depth)
 slab(white,m,3.238,depth*.5,dw+.21,.217,depth+.19)
 slab(0x8d938a,m,3.366,depth*.5,dw+.224,.059,depth+.209)
 mass(m,1.615,depth*.5,dw,3.523,depth)
 for(let a=0;a<3;a++){
    if(a===0)set65(b,m-dw/2,depth)
    else set65(b,a===1?m+dw/2:m-dw/2,a===1?depth:0,a===1?pi/2:-pi/2)
    const W=a?depth:dw,n=a?2:4
    for(let i=0;i<n;i++){
      const x=(i+.5)*W/n
      slab(0x405655,x,1.927,-.039,W/n-.037,2.377,.08)
      pane96(x,1.932,W/n-.091,2.286,.021,a?sage:0x768578,0,true)
    }
    for(let i=0;i<=n;i++)slab(white,i*W/n,1.883,.143,.097,2.46,.157)
    for(const y of [.709,3.106,3.226])slab(white,W*.5,y,.13,W+.148,.091,.171)
    const run=a?W-.544:W
    for(let i=0;i<=Math.ceil(run/.138);i++)slab(rail,(a===2?.544:0)+i*run/Math.ceil(run/.138),3.951,.057,.055,1.047,.063)
    for(const y of [3.465,4.464])slab(white,(a===2?.544:0)+run*.5,y,.061,run+.092,.103,.119)
    for(let i=0;i<=(a?1:2);i++)slab(white,(a===2?.544:0)+i*run/(a?1:2),3.915,.067,.126,1.187,.137)
 }
 tr=save96
}
