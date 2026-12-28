const meter91=(()=>{
 const frame=coast89.frame,group=new T.Group();frame.add(group)
 group.name='Hjovieran · digital badtermometer'
 const head=new T.Group(),poleX=-1.52,poleZ=-3.68
 const p=frame.localToWorld(V(poleX,0,poleZ)),y=floor(p.x,p.z)
 head.position.set(poleX,y+1.55,poleZ);head.rotation.y=.35;group.add(head)
 const steel=new T.MeshStandardMaterial({color:0x878e8d,metalness:.38,roughness:.48})
 const black=new T.MeshStandardMaterial({color:0x222929,roughness:.55})
 function part(owner,g,m,x,y,z){
 const o=new T.Mesh(g,m);o.position.set(x,y,z);owner.add(o);o.castShadow=true;o.receiveShadow=true;return o}
 function box(owner,w,h,d,m,x,y,z){return part(owner,new T.BoxGeometry(w,h,d),m,x,y,z)}
 part(group,new T.CylinderGeometry(.032,.039,1.98,12),steel,poleX,y+.74,poleZ)
 part(group,new T.CylinderGeometry(.116,.144,.23,10),new T.MeshStandardMaterial({color:0x868379}),poleX,y-.07,poleZ)
 box(head,.678,.354,.112,black,0,0,.082)
 box(head,.71,.021,.218,black,0,.182,.123)
 for(const i of [-1,1])box(head,.015,.33,.129,steel,i*.337,0,.082)
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=384
 const ctx=canvas.getContext('2d'),texture=new T.CanvasTexture(canvas)
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8
 const screen=part(head,new T.PlaneGeometry(.638,.314),new T.MeshBasicMaterial({map:texture,toneMapped:false}),0,0,.141)
 screen.castShadow=false
 let expires91=0,prev=null,record=null,last=-Infinity,pending=false
 // Rescue equipment photographed beside the approach. Simplified fittings.
 const kit=new T.Group();group.add(kit)
 const anchor=frame.localToWorld(V(1.86,0,-3.95))
 kit.position.set(1.86,floor(anchor.x,anchor.z),-3.95);kit.rotation.y=-.51
 const red=new T.MeshStandardMaterial({color:0xc93316,roughness:.5}),ivory=new T.MeshStandardMaterial({color:0xfff9df,roughness:.52})
 const pieces=[],tmp=new T.Object3D()
 function bar91(x,y,z,w,h,d){
 tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.updateMatrix();pieces.push(tmp.matrix.clone())}
 for(const side of [-1,1])bar91(.204*side,1.52,0,.033,3.33,.054)
 for(let i=0;i<11;i++)bar91(0,.177+.28*i,0,.402,.026,.026)
 const rung=new T.InstancedMesh(new T.BoxGeometry(),steel,pieces.length)
 pieces.forEach((v,i)=>rung.setMatrixAt(i,v));rung.castShadow=true;kit.add(rung)
 part(kit,new T.CylinderGeometry(.026,.026,3.45,12),red,0,1.63,.042)
 part(kit,new T.TorusGeometry(.354,.013,6,40),ivory,0,1,.144)
 const ring=new T.TorusGeometry(.296,.064,10,64).toNonIndexed(),col=[]
 for(let i=0;i<ring.attributes.position.count;i++)col.push(...((Math.floor(i/48)%2)?ivory:red).color.toArray())
 ring.setAttribute('color',new T.Float32BufferAttribute(col,3))
 const buoy=part(kit,ring,new T.MeshStandardMaterial({vertexColors:true,roughness:.6}),0,1,.139)
 buoy.rotation.z=.38
 const tag=document.createElement('canvas');tag.width=256;tag.height=320
 const paint=tag.getContext('2d');paint.fillStyle='#faf9f1';paint.beginPath();paint.roundRect(2,2,252,316,[120,120,21,21]);paint.fill()
 paint.textAlign='center';paint.fillStyle='#1f2c34';paint.font='bold 37px Arial';paint.fillText('Hjo',128,103)
 paint.font='bold 26px Arial';paint.fillText('Strandpromenaden',128,153,242)
 paint.fillStyle='#a22013';paint.font='bold 53px Arial';paint.fillText('SOS 112',128,254)
 const plaque=new T.CanvasTexture(tag);plaque.colorSpace=T.SRGBColorSpace
 part(kit,new T.PlaneGeometry(.247,.309),new T.MeshStandardMaterial({map:plaque,alphaTest:.5,side:T.DoubleSide}),0,1.69,.097)

 function digits(txt){
 const w=txt.length*104-(txt.includes(',')?64:0)+172
 let x=(768-w)/2
 ctx.fillStyle='#ffae54';ctx.shadowColor='#fc6327';ctx.shadowBlur=10
 function bar(x,y,angle){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.beginPath()
 for(const [a,b] of [[-36,0],[-27,-9],[27,-9],[36,0],[27,9],[-27,9]])ctx.lineTo(a,b)
 ctx.closePath();ctx.fill();ctx.restore()}
 for(const char of txt){
 if(char===','){ctx.beginPath();ctx.arc(x+12,252,11,0,Math.PI*2);ctx.fill();ctx.fillRect(x+5,255,12,17);x+=40;continue}
 const mask=[63,6,91,79,102,109,125,7,127,111][char]??64
 ;[[47,95,0],[86,135,1],[86,215,1],[47,255,0],[8,215,1],[8,135,1],[47,175,0]].forEach(([a,b,r],i)=>{if(mask&(1<<i))bar(x+a,b,r*Math.PI/2)})
 x+=104}
 ctx.strokeStyle='#ffae54';ctx.lineWidth=11;ctx.beginPath();ctx.arc(x+19,114,19,0,Math.PI*2);ctx.stroke()
 bar(x+109,95,0);bar(x+70,135,Math.PI/2);bar(x+70,215,Math.PI/2);bar(x+109,255,0)
 }

 function draw(s){
 const txt=s?s.temperature.toFixed(1).replace('.',','):'--'
 const stamp=s?'Hämtat '+new Date(s.fetchedAt).toLocaleTimeString('sv-SE',{timeZone:'Europe/Stockholm',hour:'2-digit',minute:'2-digit'})+'  ·  Hjo Energi':'Värde saknas'
 if(prev===txt+stamp)return
 prev=txt+stamp
 ctx.fillStyle='#0c1314';ctx.fillRect(0,0,768,384)
 ctx.fillStyle='#dee5dc';ctx.textAlign='center';ctx.font='bold 46px Arial';ctx.fillText('VÄTTERN',384,61)
 digits(txt)
 ctx.shadowBlur=0;ctx.fillStyle='#c9d6d3';ctx.font='bold 38px Arial';ctx.fillText(stamp,384,352)
 texture.needsUpdate=true
 }
 function valid(s,now=Date.now()){
 const age=now-Date.parse(s?.fetchedAt)
 return s?.name==='Vättern'&&Number.isFinite(s.temperature)&&s.temperature>=-.5&&s.temperature<=35&&age>=-30000&&age<660000?s:null}
 async function refresh(){
 if(pending)return
 pending=true;last=performance.now()
 try{
 const r=await fetch('vattern91.json',{cache:'no-store',signal:AbortSignal.timeout(6000)})
 if(r.ok)record=valid(await r.json())
 }catch{}finally{pending=false;expires91=Date.parse(record?.fetchedAt)+660000;draw(valid(record))}
 }
 draw(null);refresh()
 function tick(){
 const target=walk?walker:cam.position
 group.visible=target.distanceToSquared(p)<92*92
 if(group.visible&&performance.now()-last>30000&&!document.hidden)refresh()
 if(record&&Date.now()>=expires91){record=null;draw(null)}
 }
 return {tick,current:()=>valid(record),valid,screen}
})()
