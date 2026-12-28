// Sample the terrain in a worker. Distances are horizontal metres in a local
// east/south tangent plane. Height is decimetres above the flattened lake.
let terrain
const ready=fetch('ridge65.bin.gz').then(async response=>{
 if(!response.ok)throw Error('Missing DEM')
 const heights=new Int16Array(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
 if(heights.length!==1251*2001)throw Error('Wrong terrain dimensions')
 for(let j=0;j<heights.length;j+=1251)for(let k=j+1;k<j+1251;k++)heights[k]+=heights[k-1]
 terrain=heights
})
onmessage=async({data:[x,y,z]})=>{
 try{
 await ready
 const start=performance.now(),size=2048,buf=new Uint8Array(size*16)
 for(let i=0;i<size;i++){
 const a=((i+.5)*200/size-10)*Math.PI/180
 const dx=Math.sin(a)/32,dz=-Math.cos(a)/32
 const originX=250+x/32,originZ=1000+z/32
 let j=0,limit=6500,top=-10,range=0
 for(let r=1650;r<=30530;r+=32){
 const sx=Math.round(originX+dx*r),sz=Math.round(originZ+dz*r)
 if(sx<0||sx>1250||sz<0||sz>2000)break
 const h=terrain[sz*1251+sx]*.1
 if(h>1.3){
 const elevation=(h-y)/r-r/12742000
 if(elevation>top){top=elevation;range=r}
 }
 if(r+32>limit){
 const b=(i+j*size)*4
 const q=Math.max(0,Math.min(65535,Math.round((top+.012)*500000)))
 buf[b]=q>>8;buf[b+1]=q&255;buf[b+2]=Math.round(range/122);buf[b+3]=range?255:0
 j++;limit=j===1?15000:j===2?24000:30500
 top=-10;range=0
 if(j===4)break
 }
 }
 }
 postMessage({x,y,z,buf,ms:performance.now()-start},[buf.buffer])
 }catch(e){postMessage({failure:String(e)})}
}
