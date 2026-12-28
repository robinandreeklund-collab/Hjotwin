{
 const id=new URLSearchParams(location.search).get('house')
 if(id){
  const row=(await fetch('homes33.json',{cache:'no-store'}).then(r=>r.json()).catch(()=>({items:[]}))).items.find(x=>x.id===id)
  if(row){
   const x=(row.lon-14.2815)*58488.06533-724.7152,z=(58.3045-row.lat)*111360-320.284
   if(Math.abs(x)<1310&&x<790&&Math.abs(z)<1300){
    const y=floor(x,z)
    if(y>-3.99){
     stop();place(0);cam.position.set(x+24,y+43,z+41);cam.lookAt(x,y+3,z);resetWalk()
     const ring=new T.Mesh(new T.RingGeometry(8,8.35,72).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xffca71,transparent:true,opacity:.93,depthTest:false,depthWrite:false,side:T.DoubleSide}))
     ring.position.set(x,y+.3,z);ring.renderOrder=999;scene.add(ring)
     const label=$('hint')
     label.textContent=row.address+' · Ungefärlig kartpunkt · Hjo Hem'
     const back=document.querySelector('a[href="./city97.html"]')
     back.href='./city97.html#'+id
     const clear=()=>{scene.remove(ring);if(label.textContent.includes('kartpunkt'))label.textContent='Dra för att titta · WASD för att flyga'}
     canvas.addEventListener('pointerdown',clear,{once:true});nav.addEventListener('click',clear,{once:true});window.addEventListener('keydown',clear,{once:true})
    }
   }
  }
 }
}
