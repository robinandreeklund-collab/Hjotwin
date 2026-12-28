// Garden paths, threshold, ironwork and wall coping read from the 2026 roof-aligned image.
 for(let i=trees.length-1;i>=0;i--){
 const t=trees[i],[x,z]=convert(t[1],t[2])
 if(x>-.12&&x<8.88&&z>8.85&&z<12.93)trees.splice(i,1)
 }
 function path(a,b,w){
 const [x,z]=a,[X,Z]=b,len=Math.hypot(X-x,Z-z),dx=(Z-z)/len*w/2,dz=(x-X)/len*w/2
 const p=(u,i)=>{const a=x+(X-x)*u+i*dx,c=z+(Z-z)*u+i*dz;return [a,ground(a,c)+.026,c]}
 const n=Math.ceil(len/.389)
 for(let i=0;i<n;i++)plane('slab',0xd1cdc3,p(i/n,1),p(i/n,-1),p((i+1)/n,-1),p((i+1)/n,1))
 }
 path([-.77,-9.285],[-.655,-1.906],1.118);path([-.655,-2.16],[-1.88,4.91],.931)
 path([-.7,-2.075],[3.602,-2.172],.915);path([5.958,-2.07],[10.61,-2.119],.898)
 path([10.333,-2.169],[13.07,.07],.93);path([10.58,-1.97],[11.68,8.35],.811)
 // Gate, paired concrete posts and low boundary facing Jönköpingsvägen.
 const fenceZ=x=>-9.014-.041*x
 function fence(a,b,n){
 const s=(b-a)/n
 for(let j=0;j<n;j++){
 const x=a+(j+.5)*s,z=fenceZ(x),y=ground(x,z)
 cub('plinth',0x907f71,x,y+.066,z,s+.01,.347,.181)
 box(0xe4ddca,x,y+.247,z,s+.017,.06,.226)
 for(const i of [1,2])box(dark,x,y+.223+i*.277,z,s+.01,.034,.039)
 for(let k=0;k<11;k++)box(green,x+s*(k/11-.5),y+.577,z,.021,.633,.026)
 }
 for(let j=0;j<=n;j++){
 const x=a+j*s,z=fenceZ(x),y=ground(x,z)
 box(trim,x,y+.439,z,.166,1.079,.208)
 box(shade,x,y+.989,z,.213,.072,.258)}
 barrier((a+b)*.5,3.396,fenceZ((a+b)*.5),b-a,.98,.18,.041)
 }
 fence(-2.39,-1.457,1);fence(-.057,13.43,8)
 const post=-.055
 box(dark,post,3.797,fenceZ(post)-.173,.336,.313,.087)
 box(green,post,3.941,fenceZ(post)-.178,.373,.046,.132)
 // Evergreen border on the side adjacent to the driveway.
 let seed=812345
 const jitter=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<20;i++){
 const x=12.731-.103*i,z=-8.82+i*.357,y=ground(x,z)
 const blob=new T.DodecahedronGeometry(1,1).scale(.453+.123*jitter(),.851+.105*jitter(),.538).translate(x,y+.451,z)
 add(blob,'leaf',[0x687942,0x596936,0x637441][i%3])}
 barrier(11.754,3.276,-5.431,.729,1.446,7.026,-.283)
 // The low rear addition is present in the orthophoto, the enclosure is uncertain.
 cub('stair',0xb7aa9c,4.903,2.77,10.629,8.254,1.957,3.742)
 barrier(4.903,2.783,10.629,8.254,1.935,3.742)
 for(let j=0;j<=33;j++)box(trim,.837+j*.245,4.119,12.41,.039,.77,.043)
 box(trim,4.913,4.513,12.408,8.259,.094,.1)
 for(const x of [.817,8.98]){
 box(trim,x,4.513,10.598,.091,.092,3.723)
 for(let j=0;j<15;j++)box(trim,x,4.119,8.979+j*.245,.043,.776,.042)}
 barrier(4.91,4.13,12.411,8.244,.881,.123)
 for(const x of [.82,8.99])barrier(x,4.13,10.6,.083,.904,3.702)
