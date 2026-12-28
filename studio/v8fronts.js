// Illustrative ground-floor shop assemblies on four specific stretches of wall.
const fronts=[]
const shopTex=await tex('pbr/butiker.png');shopTex.colorSpace=T.SRGBColorSpace;shopTex.anisotropy=8
const retail=new T.Group();photoRoot.add(retail)
const litDisplays=[]
for(const [x,z,nx,nz,id,title,width] of fronts){
 const v=V(x,0,z)
 const floorY=floor(x+nx*.32,z+nz*.32)
 const group=new T.Group()
 group.position.set(x,floorY-.03,z);group.rotation.y=Math.atan2(nx,nz)
 retail.add(group);const collision=RAPIER.ColliderDesc.cuboid(width/2,1.53,.172).setTranslation(x+nx*.17,floorY+1.53,z+nz*.17).setRotation(group.quaternion);physics.createCollider(collision)
 const baseColor=[0x243b35,0xded0b5,0x542a1c,0x6a2b2b][id]
 const h=3.34
 const face=new T.PlaneGeometry(width,h),uv=face.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,id%2*.5+.003+uv.getX(i)*.494,id<2?.505+uv.getY(i)*.49:.005+uv.getY(i)*.49)
 const mat=new T.MeshStandardMaterial({map:shopTex,roughness:.48,emissiveMap:shopTex,emissive:0xffae6d})
 litDisplays.push(mat)
 const storeWindow=new T.Mesh(face,mat)
 storeWindow.position.set(0,h/2,.247);storeWindow.receiveShadow=true;group.add(storeWindow)
 function plank(x,y,z,w,h,d,c){
 const m=part(group,x,y,z,w,h,d,c);m.castShadow=true;m.receiveShadow=true;return m
 }
 plank(0,h/2,.095,width+.11,h+.015,.265,baseColor)
 plank(0,-.045,.16,width+.13,.34,.3,0x645c54)
 for(const side of [-1,1]){
 plank(side*(width/2-.022),h/2,.265,.123,h,.12,baseColor)
 plank(side*(width/2-.022),.15,.282,.18,.38,.15,0x655f59)
 }
 plank(0,h-.01,.292,width+.24,.115,.29,baseColor)
 plank(0,h+.075,.312,width+.32,.049,.35,0x363735)
 plank(0,h*.847,.285,width+.04,.07,.124,baseColor)
 plank(width*.176,h*.48,.265,.079,h*.74,.08,baseColor)
 if(title){
 const card=document.createElement('canvas');card.width=1024;card.height=144
 const c=card.getContext('2d');c.fillStyle=['#243833','#e2d6c1','#45271e','#582420'][id];c.fillRect(0,0,1024,144)
 c.strokeStyle=c.fillStyle=id===1?'#392920':'#ecd297';c.lineWidth=3;c.strokeRect(8,8,1008,128)
 c.font='65px Georgia';c.textAlign='center';c.fillText(title.toLocaleUpperCase('sv-SE').split('').join(' '),512,96,934)
 const image=new T.CanvasTexture(card);image.colorSpace=T.SRGBColorSpace;image.anisotropy=8
 const label=new T.Mesh(new T.PlaneGeometry(3.12,.405),new T.MeshStandardMaterial({map:image,roughness:.67}))
 label.position.set(0,h-.29,.302);group.add(label)
 const d=businesses.find(b=>b.name.replace("'","’")===title)
 if(d){label.userData.business=d;storeWindow.userData.business=d}
 }
}
Promise.all(loads).then(()=>{
 for(const [x,z,nx,nz,id,title,width] of fronts){
 if(id===0)continue
 putPot(x+nx*.78-nz*(width/2-.31),z+nz*.78+nx*(width/2-.31),Math.atan2(nx,nz))
 install('street_lamp_02',x+nx*.51+nz*(width/2-.18),floor(x+nx*.6,z+nz*.6)+2.13,z+nz*.51-nx*(width/2-.18),.78,Math.atan2(nx,nz))
 }
})
canvas.addEventListener('click',e=>{
 hitTest.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);hitTest.far=32
 const hit=hitTest.intersectObjects([retail,objects.Byggnader],true)[0]
 if(hit?.object.userData.business){$('info').hidden=true;details(hit.object.userData.business)}
})
function shopLights(){for(const mat of litDisplays)mat.emissiveIntensity=.1+1.12*(1-U.day.value)}

physics.step()
