const tick51=motion;motion=()=>{}
const stations51=[[674.95,172.18,685.82,197,-.012],[673,179.75,685,198,.055],[673,185.6,686,199,.184],[672.4,192.65,681,201,.146],[688,183.17,686,198,.181],[698,182.44,686,198,.107],[674,159,684,198,-.09],[672,203,682,201,.164],[674,173,675,176,-.29],[687,186,685,196,.12],[676,188,684,198,.246],[677,196,685,198,.305],[677,201,684,201,.308],[675.31,171.9,673.76,176,-.271]]
window.chessCam51=(i,first=true,met=0,time=851)=>{
 stop();place(16);if(fp!==first)changeView()
 manual();$('weather').children[met].click();$('time').value=time;update()
 const [u,v,U,V,ang]=stations51[i],p=quay12(u,v),q=quay12(U,V);p.y=floor(p.x,p.z)
 cam.position.copy(p);cam.lookAt(q.x,p.y,q.z);resetWalk();pitch=ang
 for(let j=0;j<10;j++)tick51(.04,j*40)
 return state51()}
function state51(){return [...local12(walker),walker.y,fp,local12(cam.position),cam.position.y,squareTour,frames]}

window.step51=steps=>{let max=0;for(let i=0;i<steps;i++){let old=walker.y;tick51(.04,i*40);max=Math.max(max,Math.abs(walker.y-old))}return [max,...state51()]}
window.stats51=()=>[performance.now(),frames,r.info.render.calls,r.info.render.triangles,blades.count]
window.scan93=()=>Array.from({length:73},(_,k)=>{
 const x=k*.5+666,Z=172
 return [x,Z,...Array.from({length:110},(_,i)=>{const a=quay12(x,Z-4+i*.5);return floor(a.x,a.z)})]
})

window.buffer93=()=>{
 const edge=[999,999,999]
 for(let j=0;j<blades.count;j++){
   const a=blades.instanceMatrix.array
   const [u,v]=local12({x:a[16*j+12],z:a[16*j+14]})
   const d=(v-bankZ89(u))/bankSample89(u,2)
   const gap=(u-1087.84)*.949-(v-43.02)*.316
   if(d<0){
      edge[0]=Math.min(edge[0],Math.abs(d))
      edge[2]=Math.min(edge[2],Math.abs(gap))
   }else edge[1]=Math.min(edge[1],d)
 }
 return edge
}
window.snow93=()=>{ $('season').selectedIndex=2;U.snow.value=.82;foliage();return blades.visible}
