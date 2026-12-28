{
 // The survey photograph shows five granite treads at the foot of Fiskaregränd.
 const keep=tr.clone(),stone=[0x91877b,0x998e7c,0x928379,0x7d7772]
 function edge(x,z,X,Z,y){const a=quay12(x,z),b=quay12(X,Z);return segment6(a.x,a.z,b.x,b.z,y)}
 const at=d=>{const x=675.38-.313*(d-1.08);return [x,bankZ89(x)+d]}
 const a=at(1.32),b=at(3.88),l=Math.hypot(a[0]-b[0],a[1]-b[1])
 const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l
 const edgePoint=(d,t)=>[a[0]+u*d+v*t,a[1]+v*d-u*t]
 const width=1.753
 for(let j=0;j<5;j++){
   const h=2.353+(j+1)*.164
   const D=l/5
   const q=edgePoint(D*j,-width*.5),r=edgePoint(D*j,width*.5)
   edge(...q,...r,h)
   for(let k=0;k<3;k++){
      const W=width/3
      slab('wallRock96'+((k+3*j)%4),(k+.5)*W,-.182,D*.5,W-.005,.359,D+.001)
      slab(0xaaa18e,(k+.5)*W,-.018,.02,W-.012,.028,.034)
   }
 }
 // Two rows of kerbstones follow the gravel, interrupted by the stair opening.
 for(const [X,Y] of [[665.2,674.37],[676.08,684.3]]){
    for(let j=0;j<2;j++){
      const n=Math.ceil((Y-X)/(j?.361:.419))
      for(let k=0;k<n;k++){
        const x=X+(Y-X)*k/n,t=X+(Y-X)*(k+1)/n
        const z=bankZ89(x)+1.426,Z=bankZ89(t)+1.426
        const fade=T.MathUtils.smoothstep(x,665.2,667.16)*(1-T.MathUtils.smoothstep(x,682.33,684.3))
        const h=bankH89(x)-.302+fade*.328+j*.134
        const L=edge(x,z,t,Z,h)
        slab('wallRock96'+((3*k+j)%4),L*.5,-.023,.095,L-.011,.181+.012*Math.sin(5.3*k),.228+.018*Math.sin(k*13.4))
      }
    }
 }
 tr=keep
}
