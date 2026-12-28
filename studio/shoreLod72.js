// Topology only. Never alter the pick mesh, its BVH, or the prop anchor samples.
const shores72=[]
function level72(g,w,h,step,flip){
 const axis=n=>{
   const k=Math.max(1,Math.round((n-1)/step))
   return Array.from({length:k+1},(_,i)=>Math.round(i*(n-1)/k))
 }
 const xs=axis(w),ys=axis(h),out=[]
 function tri(a,b,c){if(flip)out.push(a,c,b);else out.push(a,b,c)}
 function fan(p,a,b,delta,edge){
   if(!edge){tri(p,a,b);return}
   for(let j=a;j!==b;j+=delta)tri(p,j,j+delta)
 }
 for(let i=1;i<xs.length;i++)for(let j=1;j<ys.length;j++){
    const l=xs[i-1],r=xs[i],t=ys[j-1],b=ys[j],a=t*w+l,c=t*w+r,d=b*w+r,e=b*w+l
    if(l&&t&&r<w-1&&b<h-1){tri(a,c,d);tri(a,d,e);continue}
    const p=((l+r)>>1)+w*((t+b)>>1)
    fan(p,a,c,1,!t);fan(p,c,d,w,r===w-1);fan(p,d,e,-1,b===h-1);fan(p,e,a,-w,!l)
 }
 const low=new T.BufferGeometry()
 for(const [key,value] of Object.entries(g.attributes))low.setAttribute(key,value)
 low.setIndex(out);low.boundingBox=g.boundingBox;low.boundingSphere=g.boundingSphere
 return low
}
for(const o of scene.children){
 if(!o.isMesh||o.isInstancedMesh||o.material?.map!==library.grass_ground[0])continue
 const g=o.geometry,p=g.attributes.position,n=p.count
 if(n<10000||!g.index||g.groups.length)continue
 const sum=n+1-g.index.count/6,u=Math.round((sum+Math.sqrt(sum*sum-4*n))/2),v=sum-u
 if(u*v!==n||v<16)continue
 const dx=i=>p.getX(i)-p.getX(0),dz=i=>p.getZ(i)-p.getZ(0)
 const w=[u,v].find(i=>Math.hypot(dx(i),dz(i))<4&&Math.abs(dx(i)*dx(1)+dz(i)*dz(1))<.002)
 if(!w)continue
 const h=n/w,ix=g.index.array
 function side(a,b,c){return (dz(b)-dz(a))*(dx(c)-dx(a))-(dx(b)-dx(a))*(dz(c)-dz(a))}
 const flip=side(0,1,w)*side(ix[0],ix[1],ix[2])<0
 g.computeBoundingBox();g.computeBoundingSphere();o.updateMatrixWorld()
 shores72.push({o,g,box:g.boundingBox.clone().applyMatrix4(o.matrixWorld),levels:[g,...[2,4,6].map(k=>level72(g,w,h,k,flip))],lod:0})
}
const sourceDraw72=draw,cut72=[0,95,205,395,Infinity]
draw=function(){
 const scale=Math.min(1,Math.tan(cam.fov*Math.PI/360)/(.57735*cam.zoom))
 try{
   for(const a of shores72){
     const dist=a.box.distanceToPoint(cam.position)*scale
     while(dist>cut72[a.lod+1]+6)a.lod++
     while(a.lod&&dist<cut72[a.lod]-6)a.lod--
     a.o.geometry=a.levels[a.lod]
   }
   return sourceDraw72()
 }finally{for(const a of shores72)a.o.geometry=a.g}
}
