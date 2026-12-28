{
 const extra98=[[53, -43, 1.939], [-50, -39, 1.939], [54, 31, 1.939], [43, -4, 1.939], [47, 39, 1.939], [14, -42, 1.939], [-38, -35, 1.939], [39, 31, 1.939], [67, -34, 1.939], [59, 43, 1.939], [3, 31, 1.939], [54, -3, 1.939], [37, 42, 1.939], [-15, -46, 1.939], [67, -4, 1.939], [31, -50, 1.939], [2, -39, 1.939], [-42, 58, 1.939], [58, 102, 1.939], [-20, 40, 1.939], [-64, -46, 1.939], [-28, 32, 1.939], [-28, 97, 1.939], [-38, -49, 1.939], [-11, 98, 1.939], [41, 52, 1.939], [26, 99, 1.844], [-74, -46, 1.826], [39, 97, 1.824], [31, 20, 1.802], [35, 104, 1.757], [21, 52, 1.585], [-20, 52, 1.578], [8, 53, 1.55]]
 const list98=extra98.map(([u,v,f])=>{const p=point98(u,v);return ['leaf',p.x,p.z,f,h98(u,v)-.115]})
 for(let i=0;i<trees.length;i++){
 const t=trees[i],p=loc98(...local12({x:t[1],z:t[2]}))
 if(limit98(...p)>.041)trees[i]=list98.pop()||['leaf',t[1],t[2],.001,-11]}
 for(let t of list98)trees.push(t)
}

for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(edge74(-x,z)<1)continue
 t[4]=floor(t[1],t[2])-.079
}
for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x> -931||x< -1024||z> -79||z< -228)continue
 t[4]=floor(t[1],t[2])-.079
}
for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x> -872||x< -958||z> -81||z< -189)continue
 t[4]=floor(t[1],t[2])-.079
}
for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x> -811||x< -882||z> -49||z< -147)continue
 t[4]=floor(t[1],t[2])-.079
}
for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x> -756||x< -821||z> -40||z< -136)continue
 t[4]=floor(t[1],t[2])-.079
}
for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x> -642||x< -772||z> -30||z< -136)continue
 t[4]=floor(t[1],t[2])-.079
}
for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x> -559||x< -659||z> -8||z< -107)continue
 if(Math.hypot(x+578.77,z+37.93)<.4){const q=quay12(-578.21,-40.65);t[1]=q.x;t[2]=q.z}
 t[4]=floor(t[1],t[2])-.079
}
for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x> -509||x< -575||z>48||z< -42)continue
 t[4]=floor(t[1],t[2])-.079
}
for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x> -448||x< -522||z>68||z< -18)continue
 t[4]=floor(t[1],t[2])-.079
}
for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x> -394||x< -467||z>83||z<16)continue
 t[4]=floor(t[1],t[2])-.079
}
for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x> -366||x< -417||z>89||z<27)continue
 if(Math.hypot(x+382.29,z-68.18)<.3){const q=quay12(-380.85,72.27);t[1]=q.x;t[2]=q.z}
 t[4]=floor(t[1],t[2])-.079
}
// Smaller leaves carried on a branching spray, shared across the park.
const sprayMap63=(()=>{
 const sheet=document.createElement('canvas');sheet.width=sheet.height=512
 const g=sheet.getContext('2d')
 let seed=56214
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function leaflet(x,y,a,l){
 g.save();g.translate(x,y);g.rotate(a)
 const fill=g.createLinearGradient(0,-l*.4,l,l*.3),c=Math.round(128+rand()*87)
 fill.addColorStop(0,'rgb('+c+','+c+','+(c-24)+')')
 fill.addColorStop(.52,'rgb('+(c+26)+','+(c+34)+','+c+')')
 fill.addColorStop(1,'rgb('+(c-18)+','+(c-18)+','+(c-34)+')')
 g.fillStyle=fill;g.beginPath();g.moveTo(0,0)
 g.bezierCurveTo(l*.09,-l*.42,l*.5,-l*.39,l,0);g.bezierCurveTo(l*.59,l*.21,l*.22,l*.5,0,0);g.fill()
 g.strokeStyle='rgba(236,245,200,.58)';g.lineWidth=.85;g.beginPath();g.moveTo(0,0);g.lineTo(l*.88,0);g.stroke();g.restore()
 }
 for(let j=0;j<12;j++){
 const a=j*2.399+rand()*.31,L=122+rand()*90
 let x=256,y=256
 for(let k=0;k<6;k++){
 const dx=x+L/6*Math.cos(a+.41*rand()),dy=y+L/6*Math.sin(a+.41*rand())
 g.strokeStyle='#756454';g.lineWidth=3.1-k*.42;g.beginPath();g.moveTo(x,y);g.lineTo(dx,dy);g.stroke()
 x=dx;y=dy
 for(let t of [-1,1]){
 const b=a+t*(.57+rand()*.85),l=28+rand()*20
 leaflet(x,y,b,l)
 leaflet(x+Math.cos(b)*l*.67,y+Math.sin(b)*l*.67,b+t*.64,23+rand()*18)
 }
 }}
 const map=new T.CanvasTexture(sheet);map.anisotropy=4;return map
})()

for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x> -321||x< -398||z>121||z<35)continue
 if(Math.hypot(x+367.21,z-58.32)<.4){
   const q=quay12(-367.21,62.4)
   t[1]=q.x;t[2]=q.z
 }
 t[4]=floor(t[1],t[2])-.066
}
for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x> -215||x< -287||z<112||z>171)continue
 const [u,v]=court61(x,z)
 if(u>-.8&&u<37&&v>-.7&&v<40.3){
    const p=quay12(v<20?-239.62:-238.06,v<20?134.07:142.26)
    t[1]=p.x;t[2]=p.z
 }
 t[4]=floor(t[1],t[2])-.055
}
// Shift canopy-derived centres off the parking apron, before collision and tree batches.
for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x<138||x>148||z<136||z>151.1)continue
 if(t[0]==='bush')continue
 const target=z<140?(x>145.76?[151.84,136.97]:[151,134.25]):z<144?(x>145?[151.9,141.55]:[153.5,139]):z<148?[151.9,z]:[x<144?141.38:148.49,154]
 const q=quay12(...target)
 t[1]=q.x;t[2]=q.z;t[4]=floor(q.x,q.z)-.078
}
for(const t of trees){
 const [x,z]=local12({x:t[1],z:t[2]})
 if(x<115||x>152||z<147||z>203||t[0]==='bush')continue
 t[5]='align55'
 if(z<159&&Math.abs(x-144.5)<1.76){
 const p=quay12(x>144.5?147.1:141.51,z)
 t[1]=p.x;t[2]=p.z}
 t[4]=floor(t[1],t[2])-.079}
// Tree clusters from 2022 point returns. Keep 1294873024 and 1294873025 clear.
 const grove57=[[196.89,133.6,16.52],[120.36,226.37,17.4],[121.8,235.9,16.3],[128.4,242,16],[130.8,228.4,15.7],[133.2,223.2,14.4],[137.6,228,15.9],[141.3,223.9,11.27],[136.6,240.6,13.3],[142.3,231,9.12],[130.8,234.7,10.97],[127.3,200.9,16.6],[142,202,7.96]]
 for(let j=trees.length-1;j>=0;j--){
 const t=trees[j],[x,z]=local12({x:t[1],z:t[2]})
 if((x>565&&x<589&&z>155&&z<178)||(x>488&&x<492&&z>180&&z<184)||(x>514&&x<522&&z>166&&z<183)||grove57.some(([X,Z])=>Math.hypot(X-x,Z-z)<2.13)){trees.splice(j,1);continue}
 if(x>119&&x<148&&z>220&&z<244&&t[0]!=='bush'){t[5]='align55';t[4]=floor(t[1],t[2])-.09}}
 grove57.push([173.53,131.21,6.53],[177.03,125.99,4.59],[181.96,132.13,5.75],[185.05,131.78,8.52],[189.44,132.27,8.18],[201.17,134.25,4.49])
 for(let j=trees.length-1;j>=0;j--){
 const t=trees[j],[x,z]=local12({x:t[1],z:t[2]})
 if(x>172.2&&x<190.7&&z>115&&z<132.6)trees.splice(j,1)}
 stands50.push(...grove57);wood47.push(...grove57)
 for(let j=trees.length-1;j>=0;j--){
   const t=trees[j],[x,z]=local12({x:t[1],z:t[2]})
   if(x>687&&x<694&&z>191&&z<194)trees.splice(j,1)
 }

 // Heights include the terminal branchlets. Reuse measured centres from trees.json.
 stands50.push(...hssTrees74);wood47.push(...hssTrees74)
 {
 const tree78=[63.85,145.06,5.04]
 stands50.push(tree78);wood47.push(tree78)
 const p=quay12(tree78[0],tree78[1])
 physics.createCollider(RAPIER.ColliderDesc.cylinder(1.38,.107).setTranslation(p.x,floor(p.x,p.z)+1.34,p.z))
 }
 for(let i=trees.length-1;i>=0;i--){
 const [x,z]=local12({x:trees[i][1],z:trees[i][2]})
 if(hssTrees74.some(([a,b])=>Math.hypot(x-a,z-b)<.035))trees.splice(i,1)}
 
// The bush in trees.json lands inside bay 2. Keep the instance order and the foliage seed.
 for(const t of trees)if(t[0]==='bush'&&Math.hypot(t[1]+434.102,t[2]-153.951)<.022){
   const b=quay12(481.56,242.63)
   t[1]=b.x;t[2]=b.z;t[4]=floor(b.x,b.z)-.035
 }
 for(let i=trees.length-1;i>=0;i--){
 const t=trees[i],[x,z]=local12({x:t[1],z:t[2]})
 if(x>=589&&x<1340&&z>=bankZ89(x)-26&&z<bankZ89(x)+6.1)trees.splice(i,1)
 }
 for(const tree90 of avenue89){
 const [x,z,h]=tree90[0]===604.295?[602.953,180.614,tree90[2]]:tree90
 const off=z-bankZ89(x)
 if(x>=1339||off> -2.52&&off<3.12)continue
 const q=quay12(x,z),y=floor(q.x,q.z)
 if(y>.23)trees.push(['birch',q.x,q.z,T.MathUtils.clamp(h/8.4,.51,2.1),y-.39,'align55'])
 }
 // Peak heights are laser returns, not surveyed trunks. Keep clearance to the mapped walk.
{
 const crowns93=[[1339.86,-14.5,7.9],[1344.53,-12.49,13.2],[1347.11,-16.39,17.6],[1352.34,-14.6,14],[1358,-16.16,8.6],[1364.42,-8.3,13.6],[1373.31,-9.9,24.1],[1379.42,-12.5,22.6],[1391.5,-20.8,17.6],[1399.7,-9.53,11.1],[1401.7,-17.35,16.7],[1407.6,-19.1,21.3],[1413.1,-16.8,18.3],[1408.72,-9.2,14.6],[1411.9,-25.3,17.4],[1400.2,-27.1,16.8]]
 for(const [x,z,height] of crowns93){
 const p=quay12(x,z),y=floor(p.x,p.z)
 if(y<.32)continue
 const scale=cl((height-y)/11.48,.57,1.98)
 trees.push(['birch',p.x,p.z,scale,y-.11,'align55'])
 physics.createCollider(RAPIER.ColliderDesc.cylinder(1.86,.177*scale).setTranslation(p.x,y+1.62,p.z))
 }
 let rr=198933
 const rng=()=>((rr=Math.imul(rr,1664525)+1013904223>>>0)/4294967296)
 for(const [x,z,count] of [[1344,-14,8],[1352.34,-14.6,7],[1356,-15.72,5],[1369,-9.83,6],[1374.49,-13.1,9],[1385,-19.66,6],[1395,-20.9,9],[1400.84,-18.54,8],[1404,-10.04,4]]){
 for(let j=0;j<count;j++){
 const u=x+6.32*(rng()-.5),t=z+3.68*(rng()-.5),d=t-pathEnd93(u)
 if(Math.abs(d)<1.76)continue
 const p=quay12(u,t),y=floor(p.x,p.z)
 if(y>.41&&y<3.51&&sandEnd93(u,d,y)<.2)trees.push(['bush',p.x,p.z,.31+.59*rng(),y-.12])
 }}
}
{
 const camera94=new T.MeshBasicMaterial({side:T.DoubleSide})
 function collision(x,z,y,r,h,label){
 const p=quay12(x,z,y+h/2)
 physics.createCollider(RAPIER.ColliderDesc.cylinder(h/2,r).setTranslation(p.x,p.y,p.z))
 const proxy=new T.Mesh(new T.CylinderGeometry(r+.082,r+.082,h,8),camera94)
 proxy.position.copy(p);proxy.name='Gårdhemsvägen · '+label;proxy.updateMatrixWorld(true);cameraWalls79.push(proxy)
 }
 for(const [x,z,height] of [[892.13,127.13,5.75],[897.42,123.82,8.16],[901.46,123.01,10.48],[905.7,121.42,9.91]]){
 const q=quay12(x,z),y=floor(q.x,q.z),s=cl((height-y)/10.53,.46,1.08)
 trees.push(['leaf',q.x,q.z,s,y-.079,'align55']);collision(x,z,y,.21*s,4.76,'träd')
 }
 const group=new T.Group();group.name='Gårdhemsvägen · vägmärken och papperskorg';scene.add(group)
 const steel=new T.MeshStandardMaterial({color:0x939c9e,metalness:.45,roughness:.5}),navy=new T.MeshStandardMaterial({color:0x11395f,roughness:.51}),dark=new T.MeshStandardMaterial({color:0x162326,metalness:.31,roughness:.56}),blue=new T.MeshStandardMaterial({color:0x175b9e}),white=new T.MeshStandardMaterial({color:0xe9ebe4})
 const c=document.createElement('canvas');c.width=c.height=256
 const ctx=c.getContext('2d')
 ctx.fillStyle='#135ca7';ctx.fillRect(0,0,256,256);ctx.lineWidth=7;ctx.strokeStyle='white';ctx.strokeRect(8,8,240,240)
 ctx.fillStyle='white';ctx.beginPath();ctx.moveTo(128,18);ctx.lineTo(236,221);ctx.lineTo(20,221);ctx.closePath();ctx.fill()
 ctx.fillStyle='#16171b';ctx.strokeStyle='#16171b'
 for(let i=0;i<5;i++)ctx.fillRect(47+34*i,202,23,9)
 ctx.beginPath();ctx.arc(116,96,10,0,Math.PI*2);ctx.fill()
 ctx.lineWidth=15;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(122,116);ctx.lineTo(130,148);ctx.stroke()
 ctx.lineWidth=11
 for(const a of [[[122,115],[102,138],[87,143]],[[126,118],[148,129],[155,146]],[[130,147],[108,165],[91,192]],[[130,147],[143,173],[166,191]]]){
 ctx.beginPath();for(const [x,y] of a)ctx.lineTo(x,y);ctx.stroke()}
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const face=new T.MeshStandardMaterial({map:tex,roughness:.59})
 function place(x,z){
 const p=quay12(x,z);p.y=floor(p.x,p.z)
 const obj=new T.Group();obj.position.copy(p)
 const dir=quay12(x+1,z-.232).sub(p);obj.rotation.y=Math.atan2(dir.x,dir.z);group.add(obj)
 return obj}
 function make(o,g,m,x,y,z){const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);mesh.receiveShadow=mesh.castShadow=true;o.add(mesh);return mesh}
 const box=(o,m,w,h,d,x,y,z)=>make(o,new T.BoxGeometry(w,h,d),m,x,y,z)
 const tube=(o,m,r,h,x,y,z)=>make(o,new T.CylinderGeometry(r,r,h,12),m,x,y,z)
 for(const [x,z,side] of [[889.75,128.97,1],[887.75,139.27,-1]]){
 const o=place(x,z);if(side===-1)o.rotation.y+=Math.PI
 tube(o,steel,.037,2.81,0,1.347,0)
 tube(o,white,.042,1.83,0,1.153,0)
 for(let i=0;i<5;i++)tube(o,blue,.043,.182,0,.32+i*.364,0)
 box(o,steel,.62,.62,.043,0,2.4,.046)
 make(o,new T.PlaneGeometry(.606,.606),face,0,2.4,.068)
 collision(x,z,o.position.y,.075,2.79,'skylt')
 }
 const x=889.52,z=127.87,b=place(x,z)
 for(const i of [-1,1])tube(b,dark,.027,.94,i*.241,.425,0)
 tube(b,dark,.212,.518,0,.688,0)
 tube(b,navy,.217,.078,0,.54,0)
 make(b,new T.SphereGeometry(.213,16,7,0,Math.PI*2,0,Math.PI/2),dark,0,.948,0)
 box(b,new T.MeshStandardMaterial({color:0x040808}),.228,.12,.028,0,.866,.195)
 collision(x,z,b.position.y,.227,1.15,'papperskorg')
}
{
 const hide=new T.MeshBasicMaterial({side:T.DoubleSide})
 const stalk=(p,r,h,label)=>{
 physics.createCollider(RAPIER.ColliderDesc.cylinder(h/2,r).setTranslation(p.x,p.y+h/2,p.z))
 const proxy=new T.Mesh(new T.CylinderGeometry(r+.082,r+.082,h,8),hide)
 proxy.position.copy(p);proxy.position.y+=h/2;proxy.name='Jönköpingsvägen · '+label;proxy.updateMatrixWorld(true);cameraWalls79.push(proxy)
 }
 for(let i=trees.length-1;i>=0;i--){
 const [x,z]=local12({x:trees[i][1],z:trees[i][2]}),d=z-lineNorth95(x)
 if(x>790&&x<875&&d<-3.52&&d> -7.11)trees.splice(i,1)
 }
 for(const [x,d,h]of [[794.96,-5.51,8.94],[800.81,-5.57,12.09],[809.16,-5.49,12.3],[819.81,-5.46,13.61],[829.31,-5.5,10.96],[838.62,-5.36,11.06],[847.36,-5.72,13.14],[864.15,-6.39,18.48],[868.85,-6.12,16.91]]){
 const q=posNorth95(x,d);q.y=floor(q.x,q.z)
 const r=cl((h-q.y)/11.1,.56,1.56)
 trees.push(['birch',q.x,q.z,r,q.y-.167,'align55'])
 stalk(q,.215*r,4.1,'stam')
 }
 // Three light heads and their shadows visible in the orthophoto. Two elevations backed by laser.
 const steel=new T.MeshStandardMaterial({color:0x808689,metalness:.52,roughness:.48})
 const bulbs=new T.MeshStandardMaterial({color:0xe9e9e1,roughness:.41})
 bulbs.onBeforeCompile=shader=>{
 shader.uniforms.dayL95=U.day
 shader.fragmentShader='uniform float dayL95;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vec3(3.21,2.38,1.49)*(1.-smoothstep(.08,.51,dayL95));')}
 const axis=V(0,1,0),geos=[],diff=[]
 function pipe(a,b,r,s){
 const v=b.clone().sub(a),m=a.clone().lerp(b,.5)
 geos.push(new T.CylinderGeometry(s,r,v.length(),10).applyQuaternion(new T.Quaternion().setFromUnitVectors(axis,v.normalize())).translate(...m.toArray()).toNonIndexed())
 }
 for(const [x,d,y] of [[808.47,5.08,9.94],[840.49,5.94,9.97],[871.32,5.86,10.12]]){
 const p=posNorth95(x,d);p.y=floor(p.x,p.z)
 const a=posNorth95(x,d,y-.43),b=posNorth95(x-.117,d-.33,y-.16),t=posNorth95(x-.62,3.8,y)
 stalk(p,.091,6.8,'lyktstolpe')
 pipe(p.clone().addScaledVector(axis,-.14),a,.091,.042)
 pipe(p,p.clone().addScaledVector(axis,.37),.117,.114)
 pipe(a,b,.055,.05);pipe(b,t,.043,.033)
 const dir=t.clone().sub(b).setY(0).normalize(),angle=Math.atan2(dir.x,dir.z)
 const lens=(w,h,l,c)=>new T.SphereGeometry(1,10,6).scale(w,h,l).rotateY(angle).translate(t.x,t.y+c,t.z).toNonIndexed()
 geos.push(lens(.172,.092,.325,0));diff.push(lens(.145,.044,.27,-.071))
 }
 for(const [list,m]of [[geos,steel],[diff,bulbs]]){
 const g=new T.BufferGeometry()
 for(const key of ['position','normal'])g.setAttribute(key,new T.Float32BufferAttribute(list.flatMap(q=>Array.from(q.attributes[key].array)),3))
 const mesh=new T.Mesh(g,m);mesh.name='Jönköpingsvägen · vägbelysning';mesh.receiveShadow=mesh.castShadow=m===steel;scene.add(mesh)
 }
}
{
// FID 3435. Local axes follow the lakeside wall and the western return, heights are lake-relative.
 const q=(x,z,h=0)=>quay12(831.97+.98157*x+.1911*z,162.85-.1911*x+.98157*z,h)
 const ground=(x,z)=>{const a=q(x,z);return floor(a.x,a.z)}
 const convert=(x,z)=>{const [u,v]=local12({x,z});return [(u-831.97)*.98157-(v-162.85)*.1911,(v-162.85)*.98157+(u-831.97)*.1911]}
 const origin=q(0,0),east=q(1,0).sub(origin),yaw=Math.atan2(-east.z,east.x)
 const buckets=new Map(),paint=new Map()
 const C96=v=>{if(!paint.has(v))paint.set(v,new T.Color(v));return paint.get(v)}
 function add(g,k,c,uv=1){
 const geo=g.index?g.toNonIndexed():g,at=geo.attributes
 if(!at.normal)geo.computeVertexNormals()
 let b=buckets.get(k)
 if(!b){b={p:[],n:[],uv:[],rgb:[]};buckets.set(k,b)}
 const tint=C96(c)
 for(let i=0;i<at.position.count;i++){
 let x=at.position.getX(i),y=at.position.getY(i),z=at.position.getZ(i)
 const p=q(x,z,y),n=V().fromBufferAttribute(at.normal,i)
 const u=at.uv?.getX(i),v=at.uv?.getY(i)
 if(!uv)b.uv.push(u,v)
 else if(Math.abs(n.y)>.77)b.uv.push(x/uv,z/uv)
 else b.uv.push((Math.abs(n.z)>.65?x:z)/uv,y/uv)
 n.applyAxisAngle(V(0,1,0),yaw)
 b.p.push(p.x,p.y,p.z);b.n.push(n.x,n.y,n.z);b.rgb.push(tint.r,tint.g,tint.b)
 }}
 const cub=(k,c,x,y,z,w,h,d)=>add(new T.BoxGeometry(w,h,d).translate(x,y,z),k,c,k==='wall'?3.26:k==='slab'?2.9:1.55)
 const box=(...v)=>cub('frame',...v)
 const pole=(c,a,b,r,k='frame',edges=8)=>{
 const p=V(...a),d=V(...b).sub(p)
 const g=new T.CylinderGeometry(r,r,d.length(),edges).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize())).translate(...p.addScaledVector(d,.5).toArray())
 add(g,k,c)}
 function plane(k,c,a,b,d,e,uv){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([a,b,d,a,d,e].flat(),3))
 if(uv)g.setAttribute('uv',new T.Float32BufferAttribute([uv[0],uv[1],uv[2],uv[0],uv[2],uv[3]].flat(),2))
 add(g,k,c,uv?0:2.31)
 }
 const ghost=new T.MeshBasicMaterial({side:T.DoubleSide})
 function barrier(x,y,z,w,h,d,angle=0){
 const p=q(x,z,y),rot=new T.Quaternion().setFromAxisAngle(V(0,1,0),yaw+angle)
 physics.createCollider(RAPIER.ColliderDesc.cuboid(w/2,h/2,d/2).setTranslation(p.x,y,p.z).setRotation(rot))
 const m=new T.Mesh(new T.BoxGeometry(w+.021,h,d+.021),ghost);m.name='Jönköpingsvägen 9 · kollision';m.position.copy(p);m.quaternion.copy(rot);m.updateMatrixWorld(true);cameraWalls79.push(m)
 }
 const trim=0xf5eddb,ivory=0xfff9ef,shade=0x9a9280,slate=0x413f3d,dark=0x303935,stone=0x92877a,wall=0xf0dfbb,brass=0xb39465,green=0x39594c
 const W=9.993,D=8.807,H=7.106
 // High basement on the landward slope and a broken hipped roof.
 cub('plinth',stone,W/2,2.81,D/2,W+.043,2.53,D+.034)
 cub('wall',wall,W/2,5.631,D/2,W,3.184,D)
 cub('wall',wall,W/2,8.52,D/2,W,2.997,5.776)
 for(const x of [0,W])for(const i of [1,-1]){
 const z=i===1?0:D
 plane('wall',wall,[x,7.05,z],[x,7.05,z+i*1.59],[x,10.02,z+i*1.59],[x,7.64,z])
 }
 box(shade,W/2,4.059,D/2,W+.137,.079,D+.132)
 box(trim,W/2,4.136,D/2,W+.159,.091,D+.169)
 for(const x of [.073,W-.073])for(const z of [.061,D-.061])box(trim,x,5.613,z,.207,2.934,.186)
 barrier(W/2,5.48,D/2,W,6.91,D)
 barrier(W/2,9.42,D/2,W-.03,2.29,5.69)
 const brick=0xa5543e
 const eaves=[[-.42,7.065,-.448],[W+.42,7.065,-.448],[W+.42,7.065,D+.448],[-.42,7.065,D+.448]]
 const base=[[-.42,10.021,1.56],[W+.42,10.021,1.56],[W+.42,10.021,D-1.56],[-.42,10.021,D-1.56]]
 const L=[2.55,11.704,D/2],R=[W-2.55,11.704,D/2]
 for(const i of [0,2]){
 const a=eaves[i],b=eaves[i+1],A=base[i],B=base[i+1],l=i===0?L:R,r=i===0?R:L
 const uv=(p,h)=>[p[0],h]
 plane('tile',brick,a,A,B,b,[uv(a,0),uv(A,3.573),uv(B,3.573),uv(b,0)])
 plane('tile',brick,A,l,r,B,[uv(A,0),uv(l,3.31),uv(r,3.31),uv(B,0)])
 const z=i===0?-.43:D+.43
 box(trim,5,6.966,z,W+.91,.209,.081)
 box(shade,5,6.986,z+(i===0?.194:-.194),W+.78,.056,.398)
 pole(slate,[-.48,7.06,z+(i===0?-.077:.077)],[W+.48,7.06,z+(i===0?-.077:.077)],.073)
 pole(0x9d4734,A,B,.061)
 for(let n=0;n<19;n++){let x=-.23+.585*n;box(0x675a50,x,6.985,z+(i===0?-.064:.064),.031,.109,.147)}
 for(const x of [.075,W-.075]){
 const sign=i===0?1:-1,t=z+.307*sign
 pole(slate,[x,7.028,z],[x,6.629,t],.049)
 pole(slate,[x,6.66,t],[x,3.51,t],.047)
 pole(slate,[x,3.55,t],[x,3.43,t-.126*sign],.048)
 for(const y of [6.41,4.14,3.64])pole(shade,[x,y,t],[x,y+.047,t],.057)
 }}
 for(const [a,b,r] of [[0,3,L],[2,1,R]]){
 const A=base[a],B=base[b]
 plane('tile',brick,A,B,r,r,[[A[2],0],[B[2],0],[r[2],3.42],[r[2],3.42]])
 for(const j of [a,b]){
 pole(0xa65239,base[j],r,.098,'frame',12)
 pole(trim,eaves[j],base[j],.084)
 pole(0xba6648,[eaves[j][0],eaves[j][1]+.063,eaves[j][2]],[base[j][0],10.101,base[j][2]],.063)}
 box(trim,A[0],9.907,D/2,.116,.204,D-2.91)
 }
 pole(0xaf5033,L,R,.113,'frame',12)
 for(let i=0;i<14;i++){const x=L[0]+i*.355;pole(0x913e2c,[x,11.698,D/2],[x+.026,11.698,D/2],.121)}
 cub('plinth',0x773c2c,4.16,11.73,4.11,1.16,1.96,.79)
 box(dark,4.16,12.722,4.11,1.28,.127,.91)
 for(let i=0;i<4;i++)box(0x261e1b,3.744+i*.259,12.795,4.11,.173,.027,.58)
// Fascia, painted sashes, recessed panes and contrasting muntins are separate surfaces.
 function face(side){
 const at=(u,t)=>[[u,-t],[-t,D-u],[W-u,D+t],[W,u]][side]
 return (c,u,y,t,w,h,d,k='frame')=>{
 const [x,z]=at(u,t)
 cub(k,c,side===3?x+t:x,y,z,side%2?d:w,h,side%2?w:d)}
 }
 function sash(side,u,y,w,h,t=0,mode=0){
 const o=face(side),mini=mode===1
 const a=mini?.049:.107
 o(0x5f564a,u,y,t+.014,w+.08,h+.093,.043)
 o(trim,u,y,t+.042,w,h,.074)
 o(dark,u,y,t+.079,w-a*1.6,h-a*1.7,.032)
 o(0x627776,u,y,t+.099,w-a*2.35,h-a*2.23,.019,'glass')
 for(const s of [-1,1]){
 o(ivory,u+s*(w-a*.58)/2,y,t+.079,a*.64,h-.019,.095)
 o(trim,u,y+s*(h-a*.56)/2,t+.084,w-.03,a*.58,.088)
 o(ivory,u+s*(w*.5-a),y,t+.114,.032,h-a*1.8,.044)
 }
 o(trim,u,y,t+.132,.049,h-a*1.47,.05)
 if(!mini)for(const d of mode===2?[.16]:[-.144,.144])o(ivory,u,y+h*d,t+.132,w-a*1.89,.034,.039)
 o(0xada795,u,y-h*.5-.041,t+.131,w+.171,.071,.213)
 o(trim,u,y+h*.5+.02,t+.097,w+.197,.076,.133)
 }
 for(const side of [0,2]){
 for(const u of [1.73,8.24]){sash(side,u,5.64,1.71,1.734);sash(side,u,3.682,.89,.408,0,1)}
 if(side===2)sash(side,4.997,5.64,1.52,1.73)}
 for(const side of [1,3]){
 for(const u of [2.28,6.53]){
 sash(side,u,5.653,1.49,1.739)
 sash(side,u,3.678,.812,.419,0,1)}
 for(const u of [3.19,5.61])sash(side,u,8.543,1.19,1.575,0,2)
 const o=face(side)
 o(trim,4.405,7.089,.066,8.92,.124,.141)
 o(trim,4.405,9.875,.194,5.73,.107,.452)
 }
 // FID 3434, covered bay, plus the deeper white projection visible in the orthophoto.
 const centre=4.775
 cub('wall',wall,centre,8.33,.945,2.139,2.454,1.86)
 box(trim,centre,9.612,.856,2.36,.171,2.121)
 box(slate,centre,9.728,.858,2.417,.072,2.167)
 sash(0,centre,8.419,1.681,2.114,-.01,2)
 for(let s of [-1,1])box(trim,centre+1.031*s,8.31,-.018,.143,2.363,.143)
 cub('plinth',stone,centre,3.54,-.523,2.491,1.13,1.042)
 cub('wall',wall,centre,5.54,-.49,2.472,2.975,.988)
 box(trim,centre,6.86,-.889,2.94,.229,1.866)
 box(slate,centre,6.995,-.912,3.045,.084,1.917)
 for(const i of [-1,1]){
 const x=centre+i*1.32
 box(trim,x,5.403,-1.544,.173,2.764,.173)
 box(trim,x,6.57,-1.544,.261,.223,.261)
 box(trim,x,4.23,-1.544,.242,.226,.242)
 box(trim,x,7.525,-.85,.087,.959,1.625,'frame')
 box(0xece5d8,x,7.997,-.85,.138,.074,1.788)}
 for(let j=0;j<=16;j++)box(trim,centre-1.312+j*.164,7.494,-1.674,j%4===0?.077:.045,.93,.066)
 for(let y of [7.132,7.951])box(ivory,centre,y,-1.674,2.782,.095,.116)
 box(shade,centre,7.994,-1.674,2.822,.039,.158)
 box(trim,centre,5.291,-1.036,1.78,2.448,.167)
 box(green,centre,5.289,-1.141,1.527,2.326,.115)
 for(let i of [-1,1]){
 const x=centre+i*.374
 box(0x244133,x,4.634,-1.204,.602,.729,.067)
 box(0x466654,x,4.633,-1.242,.527,.632,.039)
 cub('glass',0x64879a,x,5.74,-1.219,.564,1.161,.053)
 for(let y of [5.569,5.929])box(green,x,y,-1.257,.57,.038,.049)
 box(green,x,5.738,-1.257,.026,1.176,.046)
 }
 box(brass,centre+.096,5.067,-1.284,.049,.235,.047)
 box(brass,centre+.156,5.106,-1.326,.157,.031,.034)
 for(let i=0;i<2;i++){
 const x=centre+(i===0?-1:1)*1.063
 box(trim,x,5.364,-1.05,.17,2.593,.167)
 }
 barrier(centre,5.04,-.585,2.518,4.61,1.177)
 barrier(centre,8.043,-.773,2.94,2.348,1.805)
 for(const i of [-1,1])barrier(centre+1.32*i,5.57,-1.544,.174,2.83,.174)
 cub('stair',0xb7afa4,centre,3.552,-1.598,2.936,1.111,1.121)
 for(let j=0;j<5;j++){
 const z=-2.32-j*.316,top=4.108-(j+1)*.153
 cub('stair',0xb0aaa2,centre,top-.438,z,2.416,.875,.328)
 box(0xcec4af,centre,top-.024,z-.143,2.437,.039,.061)}
 for(const i of [-1,1]){
 const x=centre+i*1.138
 for(let j=0;j<=5;j++){
 const y=4.103-j*.153
 box(dark,x,y+.407,-2.14-j*.316,.034,.858,.034)}
 pole(dark,[x,4.962,-2.09],[x,4.129,-3.827],.035)}
 // Side entrance towards the small garden path.
 const left=face(1)
 left(trim,4.43,5.337,.068,1.33,2.388,.156)
 left(green,4.43,5.264,.168,1.061,2.236,.118)
 left(0x567770,4.43,5.691,.235,.734,.889,.049,'glass')
 left(brass,4.812,5.065,.283,.169,.045,.039)
 left(slate,4.43,6.645,.513,1.67,.132,1.219)
 for(let i=0;i<5;i++)cub('stair',0xa49685,-.493-.296*i,3.71-i*.138,4.397,.326+(i===0?.373:0),.812,1.63)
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
for(const [k,b] of buckets){
 const g=new T.BufferGeometry()
 for(const [id,v,n] of [['position',b.p,3],['normal',b.n,3],['uv',b.uv,2],['color',b.rgb,3]])g.setAttribute(id,new T.Float32BufferAttribute(v,n))
 const [map,normalMap]=library[k==='tile'?'large_red_bricks':k==='leaf'?'grass_ground':'grey_plaster']
 const glass=k==='glass',roof=k==='tile'
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:glass?.26:.81,metalness:glass?.21:.018,normalMap:glass?null:normalMap,normalScale:new T.Vector2(.143,.143)})
 mat.customProgramCacheKey=()=> 'nio96_'+k
 mat.onBeforeCompile=shader=>{
 Object.assign(shader.uniforms,{snow96:U.snow,damp96:U.wet,day96:U.day,tex96:{value:map}})
 shader.vertexShader='varying vec3 world96,norm96;varying vec2 tile96;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworld96=position;norm96=normal;tile96=uv;')
 shader.fragmentShader='varying vec3 world96,norm96;varying vec2 tile96;uniform sampler2D tex96;uniform float snow96,damp96,day96;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float g96=texture2D(tex96,tile96*.78).r;
 float hash96=fract(sin(dot(floor(world96*37.),vec3(19.2,38.52,4.76)))*43658.);
 diffuseColor.rgb*=.914+.09*hash96+.185*g96;
 ${roof?`
 vec2 cap96=tile96*vec2(4.09,3.124);
 float row96=fract(cap96.y),flute96=fract(cap96.x);
 float wave96=cos(flute96*6.283);
 float variation96=fract(sin(dot(floor(cap96),vec2(22.5,91.74)))*4764.);
 float oc96=mix(.53,1.,smoothstep(.0,.11,row96));
 diffuseColor.rgb*=mix(1.,oc96*(.96+.12*variation96+.188*wave96+.204*cos(12.566*flute96)),1.-smoothstep(.32,1.,length(fwidth(cap96))));
 `:''}
 ${glass?`
 vec3 to96=normalize(cameraPosition-world96);
 vec3 refl96=reflect(-to96,normalize(norm96));
 float horizon96=smoothstep(-.212,.09,refl96.y+.039*sin(world96.x*.73)*cos(world96.z*1.35));
 vec3 sky96=mix(vec3(.026,.046,.039),vec3(.118,.216,.271),horizon96);
 float sheen96=.33+.52*pow(1.-abs(dot(to96,normalize(norm96))),3.);
 diffuseColor.rgb=sky96*(.51+sheen96)+vec3(.023,.018,.012)*(.72+.28*sin(world96.x*31.));
 `:`diffuseColor.rgb=mix(diffuseColor.rgb*(1.-damp96*.25),vec3(.742,.807,.871),snow96*smoothstep(.25,.852,abs(norm96.y))*.96);`}
 `)
 if(glass)shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 float light96=1.-smoothstep(.058,.427,day96);
 totalEmissiveRadiance+=mix(vec3(.015,.021,.029),vec3(.69,.355,.108)*(.68+.12*sin(world96.x*29.)),light96);
 `)
 }
 const mesh=new T.Mesh(g,mat);mesh.name='Jönköpingsvägen 9 · '+k;scene.add(mesh);mesh.castShadow=!glass;mesh.receiveShadow=true
 if(k==='stair'||k==='slab'){g.boundsTree=new MeshBVH(g);mesh.userData.walk69='stone';floors.push(mesh)}
 }
}
{
// FID 3759. Local axes follow the lakeside wall and the western return, heights are lake-relative.
 const q=(x,z,h=0)=>quay12(757.9+.98518*x+.17155*z,186.18-.17155*x+.98518*z,h)
 const ground=(x,z)=>{const a=q(x,z);return floor(a.x,a.z)}
 const convert=(x,z)=>{const [u,v]=local12({x,z});return [(u-757.9)*.98518-(v-186.18)*.17155,(v-186.18)*.98518+(u-757.9)*.17155]}
 const origin=q(0,0),east=q(1,0).sub(origin),yaw=Math.atan2(-east.z,east.x)
 const buckets=new Map(),paint=new Map()
 const C97=v=>{if(!paint.has(v))paint.set(v,new T.Color(v));return paint.get(v)}
 function add(g,k,c,uv=1){
 const geo=g.index?g.toNonIndexed():g,at=geo.attributes
 if(!at.normal)geo.computeVertexNormals()
 let b=buckets.get(k)
 if(!b){b={p:[],n:[],uv:[],rgb:[]};buckets.set(k,b)}
 const tint=C97(c)
 for(let i=0;i<at.position.count;i++){
 let x=at.position.getX(i),y=at.position.getY(i),z=at.position.getZ(i)
 const p=q(x,z,y),n=V().fromBufferAttribute(at.normal,i)
 const u=at.uv?.getX(i),v=at.uv?.getY(i)
 if(!uv)b.uv.push(u,v)
 else if(Math.abs(n.y)>.77)b.uv.push(x/uv,z/uv)
 else b.uv.push((Math.abs(n.z)>.65?x:z)/uv,y/uv)
 n.applyAxisAngle(V(0,1,0),yaw)
 b.p.push(p.x,p.y,p.z);b.n.push(n.x,n.y,n.z);b.rgb.push(tint.r,tint.g,tint.b)
 }}
 const cub=(k,c,x,y,z,w,h,d)=>add(new T.BoxGeometry(w,h,d).translate(x,y,z),k,c,k==='wall'?1.0:k==='slab'?2.9:1.55)
 const box=(...v)=>cub('frame',...v)
 const pole=(c,a,b,r,k='frame',edges=8)=>{
 const p=V(...a),d=V(...b).sub(p)
 const g=new T.CylinderGeometry(r,r,d.length(),edges).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize())).translate(...p.addScaledVector(d,.5).toArray())
 add(g,k,c)}
 function plane(k,c,a,b,d,e,uv){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([a,b,d,a,d,e].flat(),3))
 if(uv)g.setAttribute('uv',new T.Float32BufferAttribute([uv[0],uv[1],uv[2],uv[0],uv[2],uv[3]].flat(),2))
 add(g,k,c,uv?0:2.31)
 }
 const ghost=new T.MeshBasicMaterial({side:T.DoubleSide})
 function barrier(x,y,z,w,h,d,angle=0){
 const p=q(x,z,y),rot=new T.Quaternion().setFromAxisAngle(V(0,1,0),yaw+angle)
 physics.createCollider(RAPIER.ColliderDesc.cuboid(w/2,h/2,d/2).setTranslation(p.x,y,p.z).setRotation(rot))
 const m=new T.Mesh(new T.BoxGeometry(w+.021,h,d+.021),ghost);m.name='Jönköpingsvägen 7 · kollision';m.position.copy(p);m.quaternion.copy(rot);m.updateMatrixWorld(true);cameraWalls79.push(m)
 }
const W=12.235,D=9.553,mid=4.775
 const timber=0x52342a,steel=0x393336,trim=0xedece2,shadow=0x241d1b,brick=0xd5b87e,roof=0xd76648
 // 1953. Main shell and brick returns. The long facade faces Vättern.
 cub('plinth',0x8c8275,W/2,5.121,D/2,W-.029,1.206,D-.028)
 cub('wall',brick,W/2,7.27,D/2,W,3.187,D)
 barrier(W/2,7.141,D/2,W,4.84,D)
 for(const x of [0,W]){
 plane('wall',brick,[x,8.85,0],[x,8.85,D],[x,12.049,mid],[x,12.049,mid])
 pole(steel,[x,8.532,-.529],[x,12.121,mid],.072)
 pole(steel,[x,8.532,D+.529],[x,12.121,mid],.072)}
 const pitch=3.506/(mid+.486)
 for(const s of [-1,1]){
 const z=mid+s*(mid+.486)
 plane('tile',roof,[-.373,8.583,z],[-.373,12.089,mid],[W+.373,12.089,mid],[W+.373,8.583,z],[[0,0],[0,6.32],[W+.746,6.32],[W+.746,0]])
 // Battens against the front and back edges. 
 box(timber,W/2,8.468,z,W+.779,.216,.072)
 box(0x9a744d,W/2,8.478,z-s*.251,W+.73,.051,.502)
 for(let i=0;i<36;i++){
 const x=-.302+i*.365
 box(0x744436,x,8.525,z-s*.222,.043,.115,.541)
 pole(0xc25435,[x,8.596,z+s*.038],[x,8.667,z-s*.105],.043)}
 for(const x of [-.366,W+.366]){
 const a=V(x,8.567,z),b=V(x,12.071,mid),v=b.clone().sub(a)
 const tilt=Math.atan2(v.y,v.z)
 add(new T.BoxGeometry(.128,.152,v.length()+.05).rotateX(-tilt).translate(...a.clone().lerp(b,.5).toArray()),'frame',steel)
 }
 pole(steel,[-.42,8.515,z+s*.044],[W+.42,8.515,z+s*.044],.071)
 for(const x of [.102,W-.102]){
 pole(steel,[x,8.52,z],[x,8.061,z-s*.37],.047)
 pole(steel,[x,8.098,z-s*.37],[x,5.268,z-s*.37],.046)
 for(const y of [5.593,7.957])pole(0x7e6752,[x,y,z-s*.37],[x,y+.043,z-s*.37],.057)
 }}
 pole(0xc55037,[-.439,12.087,mid],[W+.42,12.087,mid],.098,'frame',12)
 for(let i=0;i<=37;i++)pole(0xae432b,[-.393+i*.35,12.088,mid],[-.365+i*.35,12.088,mid],.108)
 // Flat shed dormer. Dark rolled-metal trim and yellow vertical boards.
 const left=3.038,right=8.075,w=right-left,u=(right+left)/2
 cub('wall',0xd3c18d,u,9.992,1.428,w,2.095,2.595)
 const panel=0xe6ca8b
 box(panel,u,10.03,.099,w,2.038,.106)
 for(let i=0;i<36;i++)box(0xf3d796,left+.071+i*.14,10.041,.039,.037,2.036,.024)
 for(const x of [left,right]){
 plane('frame',panel,[x,8.918,.03],[x,11.02,.03],[x,12.073,mid],[x,12.073,mid])
 pole(steel,[x,8.944,.034],[x,11.175,.034],.051)
 pole(steel,[x,8.914,.005],[x,12.091,mid],.044)}
 plane('frame',0x423e37,[left-.221,11.057,-.223],[right+.221,11.057,-.223],[right+.221,12.092,mid],[left-.221,12.092,mid])
 box(steel,u,11.054,-.212,w+.528,.117,.126)
 pole(timber,[left-.268,11.067,-.257],[right+.268,11.067,-.257],.055)
 box(steel,u,8.97,.003,w+.086,.074,.15)
 // Red chimney and small black vent to the right in the street photo.
 cub('wall',0xb46344,10.04,12.407,4.891,.868,1.622,.786)
 for(const y of [13.143,13.43])box(steel,10.04,y,4.891,1.041,.078,.953)
 for(const x of [9.671,10.408])for(const z of [4.564,5.218])box(steel,x,13.267,z,.061,.321,.057)
 pole(steel,[2.19,10.062,2.101],[2.19,11.164,2.101],.057)
 pole(steel,[2.19,10.155,2.101],[2.19,10.316,2.101],.147)
 function face(side){
 return (c,u,y,r,w,h,d,k='frame')=>{
 const [x,z]=[[u,-r],[-r,D-u],[W-u,D+r],[W+r,u]][side]
 cub(k,c,x,y,z,side%2?d:w,h,side%2?w:d)}
 }
 function glass(side,u,y,w,h,t=0,count=1){
 const make=face(side)
 make(shadow,u,y,t+.023,w+.1,h+.104,.062)
 make(timber,u,y,t+.064,w,h,.076)
 for(let i=0;i<count;i++){
 const x=u+((i+.5)/count-.5)*w
 make(0x667c89,x,y,t+.109,w/count-.083,h-.107,.018,'glass')
 for(const s of [-1,1])make(0x614434,x+s*(w/count-.05)/2,y,t+.133,.046,h,.033)}
 make(steel,u,y-h/2-.022,t+.11,w+.168,.055,.217)
 make(0x86563d,u,y+h/2,t+.081,w+.126,.062,.105)
 }
 glass(0,u,9.953,3.298,1.614,.064,3)
 glass(0,8.637,7.031,2.277,1.777)
 for(const x of [1.764,2.891])glass(0,x,7.018,.753,1.718)
 for(const x of [1.832,8.718])glass(0,x,5.492,.827,.372)
 for(const a of [1,3]){
 glass(a,mid,9.701,1.165,2.217,0,2)
 const side=face(a)
 for(const r of [-.771,.771])side(steel,mid+r,9.17,.239,.047,1.112,.045)
 for(let i=0;i<13;i++)side(steel,mid-.725+i*.121,9.152,.221,.016,1.03,.018)
 for(const y of [8.637,9.705])side(steel,mid,y,.224,1.592,.038,.045)
 glass(a,1.986,7.05,1.193,1.71)
 glass(a,6.653,7.042,1.398,1.697,0,2)}
 for(const x of [2.41,6.1,10.17])glass(2,x,7.201,1.467,1.33,0,2)
 // Timber front door, inset glass and wrought iron stair rail.
 const door=4.903
 box(shadow,door,6.904,-.034,1.272,2.352,.109)
 box(0x8f4e28,door,6.886,-.127,1.117,2.215,.096)
 for(let i=0;i<16;i++)box(0xbb7243,door-.502+i*.0669,6.887,-.19,.051,2.184,.031)
 box(0x704627,door,7.148,-.213,.61,1.327,.037)
 cub('glass',0x769494,door,7.148,-.241,.532,1.233,.041)
 box(0xcca064,door-.438,6.81,-.231,.051,.173,.035)
 box(0xc8b396,door-.369,6.847,-.284,.181,.028,.051)
 box(0x8d7465,door,8.291,-.692,2.497,.128,1.435)
 box(steel,door,8.383,-.692,2.556,.082,1.495)
 for(const i of [-1,1]){
 pole(steel,[door+i*.996,7.832,-.073],[door+i*.996,8.266,-1.167],.023)
 pole(steel,[door+i*.996,8.273,-.043],[door+i*.996,8.273,-1.323],.027)}
 cub('stair',0x98938b,door,5.367,-.703,1.913,.849,1.488)
 for(let i=0;i<3;i++)cub('stair',0xb0a99c,door,5.258-i*.148,-1.606-i*.306,1.786,.761,.313)
 for(const s of [-1,1]){
 const x=door+s*.837
 for(let j=0;j<=6;j++){
 const z=-.244-j*.327,y=5.796-Math.max(0,j-3)*.153
 box(steel,x,y+.418,z,.023,.852,.026)}
 pole(steel,[x,6.661,-.181],[x,6.661,-1.231],.027)
 pole(steel,[x,6.661,-1.231],[x,6.171,-2.29],.027)
 }
 box(steel,door-1,7.634,-.099,.185,.328,.166);box(trim,door-1,7.65,-.184,.126,.198,.116)
// Glazed 2000s sunroom. The detached view in the municipal inventory shows its white framing.
 cub('plinth',0x716966,13.787,5.092,6.17,3.319,1.116,5.104)
 plane('frame',0xc6c2b6,[12.19,8.52,3.48],[15.578,7.991,3.48],[15.578,7.991,8.89],[12.19,8.52,8.89])
 for(let i=0;i<5;i++){
 const z=4.16+i*1.004
 cub('glass',0x8097a0,15.419,6.798,z,.065,2.305,.97)
 box(trim,15.491,6.794,z-.5,.094,2.355,.084)
 pole(trim,[12.19,8.517,z-.507],[15.563,8.005,z-.507],.052)}
 for(const z of [3.636,8.71]){
 for(let i=0;i<3;i++){
 const x=12.78+i*1.045
 cub('glass',0x839791,x,6.803,z,1.031,2.324,.077)
 box(trim,x-.521,6.787,z,.086,2.372,.094)}
 pole(trim,[12.19,8.514,z],[15.578,7.991,z],.081)
 box(trim,13.86,7.982,z,3.33,.115,.104)
 box(trim,15.482,6.77,z,.102,2.431,.113)
 }
 box(trim,15.519,7.952,6.192,.174,.181,5.498)
 barrier(13.811,6.565,6.172,3.259,3.1,5.127)
 // Low return volume aligned with 1445211521 and the 7.8 m roof returns.
 cub('wall',0xc7b373,10.839,6.129,11.774,8.756,3.111,4.613)
 box(steel,10.834,7.848,11.774,9.032,.267,4.924)
 for(const x of [7.6,10.3,13.3]){box(timber,x,6.728,14.116,1.21,.948,.127);cub('glass',0x75889a,x,6.728,14.193,1.116,.84,.042)}
 barrier(10.839,6.52,11.774,8.763,2.944,4.621)
 function path(x,z,X,Z,width){
 const len=Math.hypot(X-x,Z-z),dx=(Z-z)*width/(len*2),dz=(x-X)*width/(len*2)
 const f=(t,s)=>{let u=x+(X-x)*t+s*dx,v=z+(Z-z)*t+s*dz;return [u,ground(u,v)+.021,v]}
 const n=Math.ceil(len/.324)
 for(let j=0;j<n;j++)plane('slab',0xb4a99a,f(j/n,1),f(j/n,-1),f((j+1)/n,-1),f((j+1)/n,1))
 }
 path(4.81,-11.308,4.88,-1.935,1.238)
 path(-2.272,-11.149,-2.433,5.634,2.874)
 function fence(a,b){
 const n=Math.round((b-a)/.173),s=(b-a)/n
 for(let j=0;j<n;j++){
 const x=a+(j+.5)*s,z=-10.89-x*.016,y=ground(x,z)
 box(0x513831,x,y+.398,z,.123,.861,.043)
 add(new T.ConeGeometry(.087,.117,4).rotateY(Math.PI*.25).scale(1,1,.356).translate(x,y+.882,z),'frame',0x513831)
 }
 const m=Math.ceil((b-a)/1.92)
 for(let j=0;j<m;j++){
 const x=a+(j+.5)*(b-a)/m,z=-10.829-x*.016,y=ground(x,z)
 for(const dy of [.276,.681])box(0x56352e,x,y+dy,z,(b-a)/m+.01,.066,.059)
 box(timber,x-(b-a)/m*.5,y+.401,z,.064,.891,.081)}
 barrier((a+b)*.5,5.379,-10.89-(a+b)*.008,b-a,1.04,.086,.016)
 }
 fence(-.68,4.063);fence(5.562,17.4)
 let seed=9701
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function foliage(x,z,sz,hh){
 const y=ground(x,z)
 for(let i=0;i<7;i++){
 const p=r()*6.283,t=r()*.73
 const sh=.5+.4*r(),u=x+sz*Math.cos(p)*t,v=z+sz*Math.sin(p)*t
 add(new T.IcosahedronGeometry(1,1).rotateY(p).scale(sh*sz*.901,sh*hh*.915,sh*sz*.922).translate(u,y+.39*hh,v),'leaf',[0x354826,0x495d31,0x354729,0x596c35][i%4])
 const radius=sh*sz
 for(let j=0;j<14;j++){
 const az=r()*6.283,slope=r()*1.97-.582,k=Math.cos(slope),sn=Math.sin(az),cs=Math.cos(az)
 const a=u+radius*k*cs,b=v+radius*k*sn,h=y+.39*hh+sh*hh*Math.sin(slope)
 const size=sz*(.213+.181*r()),dy=size*.849
 const flower=x>10.6&&x<11.2&&j%3===0
 plane('twig',flower?0xedece3:[0x587041,0x617b31,0x627c49,0x819947][j%4],
 [a-sn*size,h-dy,b+cs*size],[a+sn*size,h-dy,b-cs*size],[a+sn*size+cs*.096,h+dy,b-cs*size+sn*.096],[a-sn*size+cs*.096,h+dy,b+cs*size+sn*.096],
 [[0,0],[1,0],[1,1],[0,1]])
 }
 }}
 for(const [x,z,r,h]of [[1.14,-1.03,1.11,1.25],[2.5,-1.82,.81,1.03],[3.655,-1.13,.37,1.46],[6.396,-1.113,.325,1.28],[7.95,-1.107,.822,.919],[10.824,-1.426,.791,1.926],[11.68,-1.409,.61,1.342],[15.285,-8.024,.494,.782]])foliage(x,z,r,h)
 for(let i=0;i<17;i++)foliage(-4.031,-10.25+i*.705,.567,1.175)
 for(let i=0;i<10;i++)foliage(17.557,-9.764+i*.704,.515,1.211)
 barrier(-4.031,5.613,-4.619,.745,1.321,11.967)
 barrier(17.557,5.474,-6.564,.761,1.321,7.014)
const cutout97=(()=>{
const c=document.createElement('canvas');c.width=c.height=128
const ctx=c.getContext('2d');ctx.fillStyle='#fff'
for(let j=0;j<57;j++){
const t=j*2.39,d=49*Math.sqrt(j/57)
ctx.beginPath();ctx.ellipse(64+d*Math.cos(t),64+d*Math.sin(t),10.4,5.8,j*.31,0,Math.PI*2);ctx.fill()
}
return new T.CanvasTexture(c)
})()
for(const [k,b] of buckets){
 const g=new T.BufferGeometry()
 for(const [id,v,n] of [['position',b.p,3],['normal',b.n,3],['uv',b.uv,2],['color',b.rgb,3]])g.setAttribute(id,new T.Float32BufferAttribute(v,n))
 const [map,normalMap]=library[k==='tile'?'large_red_bricks':k==='leaf'?'grass_ground':'grey_plaster']
 const glass=k==='glass',roof=k==='tile'
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:glass?.26:.81,metalness:glass?.21:.018,normalMap:glass?null:normalMap,normalScale:new T.Vector2(.143,.143)})
 if(k==='twig'){mat.map=cutout97;mat.normalMap=null;mat.alphaTest=.46;mat.alphaToCoverage=true}
 mat.customProgramCacheKey=()=> 'sju97_'+k
 mat.onBeforeCompile=shader=>{
 Object.assign(shader.uniforms,{snow97:U.snow,damp97:U.wet,day97:U.day,tex97:{value:map}})
 shader.vertexShader='varying vec3 world97,norm97;varying vec2 tile97;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworld97=position;norm97=normal;tile97=uv;')
 shader.fragmentShader='varying vec3 world97,norm97;varying vec2 tile97;uniform sampler2D tex97;uniform float snow97,damp97,day97;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float g97=texture2D(tex97,tile97*.78).r;
 float hash97=fract(sin(dot(floor(world97*37.),vec3(19.2,38.52,4.76)))*43658.);
 diffuseColor.rgb*=.914+.09*hash97+.185*g97;
 ${roof?`
 vec2 cap97=tile97*vec2(4.09,3.124);
 float row97=fract(cap97.y),flute97=fract(cap97.x);
 float wave97=cos(flute97*6.283);
 float variation97=fract(sin(dot(floor(cap97),vec2(22.5,91.74)))*4764.);
 float oc97=mix(.53,1.,smoothstep(.0,.11,row97));
 diffuseColor.rgb*=mix(1.,oc97*(.97+.12*variation97+.188*wave97+.204*cos(12.566*flute97)),1.-smoothstep(.32,1.,length(fwidth(cap97))));
 `:''}
 ${glass?`
 vec3 to97=normalize(cameraPosition-world97);
 vec3 refl97=reflect(-to97,normalize(norm97));
 float horizon97=smoothstep(-.212,.09,refl97.y+.039*sin(world97.x*.73)*cos(world97.z*1.35));
 float a97=atan(refl97.x,refl97.z);
 float ridge97=.0035+.016*cos(8.*a97)+.006*sin(45.*a97);
 float mirror97=smoothstep(ridge97-.007,ridge97+.009,refl97.y);
 vec3 over97=mix(vec3(.45,.582,.665),vec3(.13,.317,.492),smoothstep(.0,.45,refl97.y));
 float haze97=texture2D(tex97,vec2(a97*.682,refl97.y*1.98)).r;
 vec3 sky97=mix(mix(vec3(.049,.097,.064),vec3(.101,.162,.183),horizon97),over97*(.771+.836*haze97),mirror97);
 float sheen97=.33+.52*pow(1.-abs(dot(to97,normalize(norm97))),3.);
 diffuseColor.rgb=sky97*(.51+sheen97)+vec3(.046,.036,.027)*(.68+.32*sin(world97.x*31.));
 `:`diffuseColor.rgb=mix(diffuseColor.rgb*(1.-damp97*.25),vec3(.742,.807,.871),snow97*smoothstep(.25,.852,abs(norm97.y))*.97);`}
 `)
 if(k==='wall')shader.fragmentShader=shader.fragmentShader.replace('float g97=',`
 vec2 brick97=tile97*vec2(3.887,12.587);
 brick97.x+=.5*mod(floor(brick97.y),2.);
 vec2 cell97=fract(brick97);
 float brickShade97=fract(sin(dot(floor(brick97),vec2(23.21,75.32)))*3562.47);
 vec2 aa97=fwidth(brick97)*.51;
 vec2 body97=smoothstep(vec2(.014,.059)-aa97,vec2(.027,.111)+aa97,min(cell97,1.-cell97));
 vec3 clay97=diffuseColor.rgb*mix(vec3(.652,.586,.501),vec3(1.386,1.311,1.223),brickShade97);
 vec3 grout97=mix(vec3(.29,.261,.203),clay97,body97.x*body97.y);
 diffuseColor.rgb=mix(grout97,diffuseColor.rgb,smoothstep(.33,1.25,max(aa97.x,aa97.y)));
 float g97=`)
 if(glass)shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 float light97=1.-smoothstep(.058,.427,day97);
 totalEmissiveRadiance+=mix(vec3(.015,.021,.029),vec3(.69,.355,.108)*(.68+.12*sin(world97.x*29.)),light97);
 `)
 }
 const mesh=new T.Mesh(g,mat);mesh.name='Jönköpingsvägen 7 · '+k;scene.add(mesh);mesh.castShadow=!glass;mesh.receiveShadow=true
 if(k==='stair'||k==='slab'){g.boundsTree=new MeshBVH(g);mesh.userData.walk69='stone';floors.push(mesh)}
 }
}
let seed=7129
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const matrix=new T.Object3D()
function instance(o,i,x,y,z,w,h,d,rot,tilt=0){
 matrix.position.set(x,y,z);matrix.scale.set(w,h,d);matrix.rotation.set(tilt,rot,0);matrix.updateMatrix();o.setMatrixAt(i,matrix.matrix)
}
const bark=new T.MeshStandardMaterial({map:library.bark_brown_01[0],normalMap:library.bark_brown_01[1]})
const trunks=new T.InstancedMesh(new T.CylinderGeometry(.13,.25,1,7),bark,trees.length)
const leaf=new T.MeshStandardMaterial({roughness:.89,side:T.DoubleSide})
// Four planes per cluster with rounded normals and shared branch artwork.
const crownG=(()=>{
 const sheet=document.createElement('canvas');sheet.width=sheet.height=512
 const g=sheet.getContext('2d')
 let state=21667
 const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<114;i++){
 const a=i*2.39996,rho=Math.sqrt(rand())*(176+16*Math.sin(a*7)+12*Math.cos(a*3))
 const x=256+rho*Math.cos(a),y=256+rho*Math.sin(a),s=111+rand()*55
 g.save();g.translate(x,y);g.rotate(a+rand()*2);g.drawImage(sprayMap63.image,-s/2,-s/2,s,s);g.restore()
 }
 const pix=g.getImageData(0,0,512,512),d=pix.data
 for(let j=0;j<d.length;j+=4){
 const x=j/4%512,y=j>>11
 const shade=.91+(256-y)*.00074+.08*Math.sin(x*.075+y*.05)+.06*Math.sin(y*.13-x*.043)
 d[j]*=shade;d[j+1]*=shade;d[j+2]*=shade
 }
 g.putImageData(pix,0,0)
 leaf.map=new T.CanvasTexture(sheet);leaf.map.anisotropy=2;leaf.alphaTest=.34
 const p=[],uv=[],norm=[],ids=[]
 for(let k=0;k<4;k++){
 const angle=Math.PI*k/3,co=Math.cos(angle),si=Math.sin(angle)
 const axis=k===3?V(1,0,0):V(co,0,si),up=k===3?V(0,.18,-1):V(0,1,0)
 const front=V().crossVectors(axis,up).normalize()
 for(let j=0;j<4;j++){
 const u=j%2,v=j>>1
 const pos=axis.clone().multiplyScalar(u*2-1).addScaledVector(up,v*2-1)
 norm.push(...pos.clone().addScaledVector(front,.85).normalize().toArray())
 p.push(...pos.multiplyScalar(1.19).toArray());uv.push(u,v)
 }
 const b=k*4;ids.push(b,b+1,b+2,b+1,b+3,b+2)
 }
 const geo=new T.BufferGeometry()
 for(const [key,a,n] of [['position',p,3],['normal',norm,3],['uv',uv,2]])geo.setAttribute(key,new T.Float32BufferAttribute(a,n))
 geo.setIndex(ids);return geo
})()

leaf.onBeforeCompile=s=>{
 Object.assign(s.uniforms,U)
 s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 transformed.x+=.006*breeze*sin(elapsed*1.6+instanceMatrix[3].x+position.z);
 transformed.x+=.004*breeze*position.y*sin(elapsed+instanceMatrix[3].z);`)
 s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=faceDirection;')
 s.fragmentShader='uniform float snow;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.87,.94),snow*smoothstep(.15,.83,normal.y));'.replace('normal.y','vNormal.y'))
}
let winter66=false
const summer66=leaf.map
const twigMap66=(()=>{
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d')
 let s=9124
 const rand=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
 function branch(x,y,a,l,w,n){
 const u=x+l*Math.cos(a),v=y+l*Math.sin(a)
 g.strokeStyle='#e6d6c6';g.lineCap='round';g.lineWidth=w
 g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 if(n>0)for(let k of [-1,1])branch(u,v,a+k*(.16+rand()*.63),l*(.62+rand()*.26),Math.max(1.7,w*.69),n-1)
 }
 for(let i=0;i<9;i++)branch(256,256,i*2.399,52+rand()*19,7,5)
 return new T.CanvasTexture(c)
})()
function twigs66(tips){
 if(!tips.length)return new T.Group()
 const pts=[]
 let seed=3411
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function split(a,dir,l,n){
 for(let sign of [-1,1]){
 const u=dir.clone().add(V(sign*(rand()*.71+.17),rand()*.47-.06,rand()*1.23-.61)).normalize()
 const b=a.clone().addScaledVector(u,l*(.76+rand()*.46))
 pts.push(...a.toArray(),...b.toArray())
 if(n>0)split(b,u,l*.74,n-1)
 }}
 for(const [a,b,w] of tips)split(b,b.clone().sub(a).normalize(),w>.012?.54:.27,3)
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 const o=new T.LineSegments(g,new T.LineBasicMaterial({color:0x493e37,transparent:true,opacity:.69,depthWrite:false}))
 scene.add(o);o.visible=false;return o
}
function cold66(cold){
 winter66=cold
 leaf.map=cold?twigMap66:summer66
 if(cold)leaf.color.setRGB(.63,.35,.45)
}

const crowns=new T.InstancedMesh(crownG,leaf,trees.length*7)
objects.Trad=crowns
let n=0
trees.forEach(([kind,x,z,size,y],i)=>{
 const bush=kind==='bush',h=bush?.75:kind==='birch'?6.1:5
 instance(trunks,i,x,y+h*size*.48,z,size,h*size*1.07,size,rnd()*6)
 const tint=C(['#739444','#456c34','#69883c','#547939','#829647'][i%5])
 for(let j=0;j<7;j++){
 const a=j*2.39+i,radius=bush?.65:1.55,reach=j===6?0:radius*size
 const width=size*(bush?.87:1.92)*(.77+rnd()*.38)
 instance(crowns,n,x+Math.cos(a)*reach,y+(h+(bush?.2:(j===6?3.5:1.5)+rnd()*1.7))*size,z+Math.sin(a)*reach,width,width*(bush?.8:1.44),width,a)
 crowns.setColorAt(n++,tint.clone().multiplyScalar(.68+rnd()*.56))
 }
})
for(const x of [crowns,trunks]){scene.add(x);x.receiveShadow=x.castShadow=true}
// Leaf sprays on trees close to the camera
const blade=new T.PlaneGeometry(1,1),spray=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.94,alphaTest:.47})
const atlas=document.createElement('canvas');atlas.width=atlas.height=256
const ctx=atlas.getContext('2d')
for(let i=0;i<200;i++){
 const a=rnd()*tau,radius=rnd()**.5*107
 ctx.fillStyle='hsl(80, 14%, '+(52+rnd()*47)+'%)';ctx.beginPath()
 ctx.ellipse(128+Math.cos(a)*radius,128+Math.sin(a)*radius,4+rnd()*4,7+rnd()*10,rnd()*6,0,tau);ctx.fill()
}
spray.map=new T.CanvasTexture(atlas);spray.map.anisotropy=4
const leaves=new T.InstancedMesh(blade,spray,20000)
leaves.frustumCulled=false;leaves.receiveShadow=true;scene.add(leaves)
const grassG=new T.BufferGeometry()
grassG.setAttribute('position',new T.Float32BufferAttribute([-.018,0,0,.018,0,0,.032,1,0,0,0,-.013,0,0,.013,.045,.84,.05],3))
const blades=new T.InstancedMesh(grassG,new T.MeshLambertMaterial({side:T.DoubleSide}),36000)
blades.frustumCulled=false;blades.receiveShadow=true;scene.add(blades)
const pixels=green.image.data
const lastTree=V(2000,0,0)
// A bucket contains exactly the vehicles whose exclusion disc could overlap this square.
const rigIndex74=new Map()
for(const rig of rigs73){
 const [x,z]=rig
 for(let i=Math.floor((x-3.64)/6);i<=Math.floor((x+3.64)/6);i++)
 for(let j=Math.floor((z-3.64)/6);j<=Math.floor((z+3.64)/6);j++){
   const k=i*4096+j
   if(!rigIndex74.has(k))rigIndex74.set(k,[])
   rigIndex74.get(k).push(rig)
 }
}
function atRig74(x,z){
 const ids=rigIndex74.get(Math.floor(x/6)*4096+Math.floor(z/6))
 if(ids)for(const r of ids)if((x-r[0])**2+(z-r[1])**2<3.64**2)return true
 return false
}

const tuft74=new T.BufferGeometry(),mat74=new T.MeshLambertMaterial({side:T.DoubleSide}),old74=blades.material
// Four tapered blades anchored to the terrain. Heights in the instance transform are metres.
{
 const pos=[],norm=[],shade=[]
 for(const [x,z,a,l] of [[-.017,.003,.5,1],[.012,-.018,2.38,.8],[.016,.014,4.27,.89],[-.006,.013,5.63,.65]]){
  const c=Math.cos(a),s=Math.sin(a)
  function pt(h,w){
   const b=.036*h*h+.007*h
   pos.push(x+b*c-w*s,l*h,z+b*s+w*c)
   norm.push(c*.58,.64+.24*h,s*.58)
   shade.push(.51+.65*h,.54+.58*h,.44+.72*h)
  }
  pt(0,-.006);pt(0,.006);pt(.56,-.0048)
  pt(.56,-.0048);pt(0,.006);pt(.56,.0048)
  pt(.56,-.0048);pt(.56,.0048);pt(1,0)
 }
 for(const [k,a] of [['position',pos],['normal',norm],['color',shade]])tuft74.setAttribute(k,new T.Float32BufferAttribute(a,3))
}
const walkGrass74={value:new T.Vector3()}
function sway74(mat){
 mat.vertexColors=true
 mat.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{walker74:walkGrass74,time74:U.elapsed,speed74:U.breeze,dir74:U.bearing,wet74:U.wet})
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=faceDirection;')
  shader.vertexShader='uniform vec3 walker74;uniform float time74,speed74,dir74,wet74;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
   vec2 root74=instanceMatrix[3].xz;
   vec2 delta74=root74-walker74.xz;
   float gap74=length(delta74);
   float far74=1.-smoothstep(6.6,9.7,gap74);
   float step74=(1.-smoothstep(.085,.344,gap74))*(1.-smoothstep(.19,.62,abs(walker74.y-instanceMatrix[3].y)));
   vec2 flow74=vec2(cos(dir74),sin(dir74));
   float along74=dot(root74,flow74),wind74=min(1.,speed74*.092);
   float phase74=along74*1.72-time74*(2.1+wind74*2.9);
   float flutter74=sin(phase74+.8*sin(dot(root74,vec2(.38,1.08))))+.32*sin(2.4*phase74+root74.x);
   float pull74=wind74*(.37+.24*flutter74);
   vec3 blade74=mvPosition.xyz-instanceMatrix[3].xyz;
   blade74.xz+=position.y*blade74.y*(flow74*pull74+step74*delta74/max(.08,gap74)*.69);
   blade74.y*=1.-.67*step74-.39*pull74*pull74-.087*wet74;
   mvPosition.xyz=instanceMatrix[3].xyz+far74*blade74;
   mvPosition=modelViewMatrix*mvPosition;
   gl_Position=projectionMatrix*mvPosition;
  `)
 }
}

sway74(mat74)
// Group local grass by metre. Cache visible cells; no new render pass or material.
const fine93=new T.BufferGeometry()
{
 const pos=[],norm=[],col=[]
 for(let j=0;j<6;j++){
   const a=j*2.39,c=Math.cos(a),s=Math.sin(a),l=.62+.37*((j*13)%7)/6
   const x=.033*c,z=.033*s
   for(const [w,h] of [[-.011,0],[.011,0],[0,l]]){
     pos.push(x-w*s+.041*h*c,h,z+w*c+.041*h*s)
     norm.push(.43*c,.79+.16*h,.43*s)
     col.push(.68+.59*h,.72+.58*h,.55+.73*h)
   }
 }
 for(const [key,value] of [['position',pos],['normal',norm],['color',col]])fine93.setAttribute(key,new T.Float32BufferAttribute(value,3))
}
const cells93=new Map()
function plot93(ix,iz){
 const id=ix*64+iz
 if(cells93.has(id))return cells93.get(id)
 const group=[]
 let seed93=(id*3483271^812465)>>>0
 const rand=()=>((seed93=(Math.imul(seed93,1664525)+1013904223)>>>0)/4294967296)
 for(let j=0;j<8;j++){
   const x=ix+rand(),d=iz+rand()
   if(d<0&&x>1083.9&&x<1093.7)continue
   if(x<690?bare95(x,d):x<875&&gap94(x,d))continue
   if(x>=875&&x<940){
    if(d>0&&Math.abs(x-887.2-.28*d)<2.57)continue
    if(d<0&&(Math.abs(x-904.49-.237*d)<1.02||x>875.7&&x<881.7||x>895.8&&x<899.8))continue
    if(d>0&&((x-925.1)**2+(d-3.1)**2<1.6||(x-931.9)**2+(d-4.1)**2<1.14))continue
   }
   const meadow=x<690?meadow95:x<875?meadow94:meadow93
   const c=x<690?(x-590)*.2:(x-(x<875?690:870))*.1,t=Math.min(meadow.length-2,Math.floor(c)),v=c-t,a=meadow[t],b=meadow[t+1]
   const top=a.y+v*(b.y-a.y),bottom=a.z+v*(b.z-a.z)
   if(d>top-.43||d<.26-bottom)continue
   const z=bankZ89(x)+d,offset=d/bankSample89(x,2)
   if(offset<1.88&&offset> -1.65)continue
   const soil=Math.min(((x-1027.9)*.67)**2+((d-12.4)*.53)**2,((x-1037.9)*.41)**2+((d-13.9)*.61)**2,((x-1077.6)*.28)**2+((d-15.8)*.49)**2,((x-1144.7)*.73)**2+((d-10.7)*.65)**2)
   if(soil<.82||x<875&&Math.min(((x-755.7)*1.13)**2+((d-3.23)*1.05)**2,((x-766.15)*1.24)**2+((d-3.1)*1.26)**2,((x-868.5)*.65)**2+((d-4.02)*1.44)**2)<.84)continue
   const patchiness=.42+.19*Math.sin(x*1.41+.6*d)+.18*Math.cos(3.21*d-.26*x)+.13*Math.sin(.63*x-1.42*d)
   if(rand()>.36+.77*patchiness)continue
   const p=quay12(x,z),y=floor(p.x,p.z)
   if(y<.724||d<0&&y>bankH89(x)+.24)continue
   const tall=d>3.1&&d<top-1,dry=.26+.21*Math.sin(.13*x+.37*d)+.12*Math.sin(.47*x-.21*d)+(tall?.17:0)
   const size=(tall?.086:.056)+patchiness*.063+rand()*.04
   const strength=.57+.51*rand()
   const count=1+Math.floor(rand()*3)
   for(let k=0;k<count;k++){
     const dx=(rand()-.5)*.12,dz=(rand()-.5)*.12
     const color=C(rand()<dry?(rand()>.42?0x95944c:0xaba065):(rand()>.39?0x72873d:0x537033)).multiplyScalar(strength)
     group.push([p.x+dx,y-.016-.68*Math.hypot(dx,dz),p.z+dz,.86+.48*rand(),size*(.74+.49*rand()),.8+.51*rand(),rand()*tau,color])
   }
 }
 cells93.set(id,group)
 return group
}
function drawMeadow93(p,x,z){
 let count=0
 const north94=x<900
 for(let ix=Math.max(590,Math.floor(x)-14);ix<=Math.min(1159,x+13.8);ix++){
   const off=z-bankZ89(ix+.5)
   for(let iz=Math.max(north94?-19:-10,Math.floor(off)-15);iz<=Math.min(21,off+14);iz++){
     const q=quay12(ix+.5,bankZ89(ix+.5)+iz+.5)
     if((q.x-p.x)**2+(q.z-p.z)**2>13.17**2)continue
     for(const [x,y,z,w,h,d,r,c] of plot93(ix,iz)){
       instance(blades,count,x,y,z,w,h,d,r)
       blades.setColorAt(count++,c)
     }
   }
 }
 return count
}

function foliage(){
 garden83.update(walk?walker:cam.position)
 const p=walk?walker:cam.position
 const [u93,z93]=local12(p)
 const coast93=walk&&(u93>=589.1&&u93<1173)&&z93-bankZ89(u93)<34&&z93-bankZ89(u93)>-23
 const north74=walk&&(u93< -732||coast93)
 walkGrass74.value.copy(p)
 const sceneGrass93=coast93?fine93:north74?tuft74:grassG
 if(blades.geometry!==sceneGrass93){
   blades.geometry=sceneGrass93;blades.material=north74?mat74:old74
   lastTree.set(2000,0,0)
 }
 spray.color.copy(leaf.color)
 blades.visible=walk&&U.snow.value<.5;leaves.visible=walk&&!winter66
 if(!walk||p.distanceTo(lastTree)<(north74?3.9:p.distanceToSquared(quay12(150,129))<33*33?5.7:11))return
 lastTree.copy(p);let i=0
 for(const [kind,x,z,size,y] of trees){
 if(Math.hypot(x-p.x,z-p.z)>76)continue
 seed=Math.abs(Math.floor(x*1564+z*479))
 for(let j=0;j<180&&i<20000;j++){
 const a=rnd()*tau,radius=(2.35+rnd()*1.06)*size*(kind==="park27"?1.19:1),lat=(rnd()-.5)*2.65
 const bush=kind==='bush',m=bush?.45:1
 instance(leaves,i,x+radius*Math.cos(a)*Math.cos(lat)*m,y+size*(bush?.93:kind==='birch'?8.22:kind==='park27'?7.58:7.18)+radius*Math.sin(lat)*1.12*m,z+radius*Math.sin(a)*Math.cos(lat)*m,1.52*size*m,1.66*size*m,1,1.57-a,-lat)
 leaves.setColorAt(i++,C('#72933d').multiplyScalar(.48+rnd()*.99))
 }}
 leaves.count=i;i=0
 if(coast93){
   blades.count=drawMeadow93(p,u93,z93)
   for(const o of [leaves,blades]){o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true}
   return
 }
 for(let gx=Math.floor(p.x)-14;gx<p.x+14;gx++)for(let gz=Math.floor(p.z)-14;gz<p.z+14;gz++){
 if(north74&&(gx+.5-p.x)**2+(gz+.5-p.z)**2>14.4**2)continue
 seed=(gx*97873^gz*14641)>>>0
 for(let k=0;k<46&&i<36000;k++){
 const x=gx+rnd(),z=gz+rnd()
 if(x< -202&&x> -284&&z< -16&&z> -118){
 const [u,v]=back23({x,z}),a=(u-50.09)*.98169-(v+1.82)*.1905,b=(u-50.09)*.1905+(v+1.82)*.98169
 if(a>-.13&&a<18.35&&b> -10.21&&b<.769||a>17.51&&a<23.25&&b> -6.31&&b< -3.471||u>-.34&&u<47&&v<2.1&&v> -1)continue}
 const [swX,swZ]=local12({x,z});
 if((swX>773&&swX<883&&beltNorth95(swX,swZ-lineNorth95(swX))>.02&&stripNorth95(swX,swZ-lineNorth95(swX))==='stone')||onNeck94(swX,swZ)||(swX>1337&&swX<1415&&(Math.abs(swZ-pathEnd93(swX))<.61||sandEnd93(swX,swZ-pathEnd93(swX),.35)>.07))||maskGrass90(swX,swZ)||bankGrass89(swX,swZ)||(swX>900&&swX<906&&swZ>105&&swZ<117&&Math.abs(swX-904.49-(swZ-117.24)*.23)<1.02)){rnd();rnd();rnd();continue}
 if(swX> -256&&swX< -182&&swZ>214.9&&swZ<254.5&&(terminalMargin89(swX,swZ)>-.085||swZ>245&&(swX< -244||swX> -192.5)))continue
 if(swZ>154.68&&swZ<158.84&&swX>44.25+.49*(swZ-155.94)&&swX<53.57&&swZ>154.65+.257*Math.max(0,49-swX)){rnd();rnd();rnd();continue}
 if(swZ>145.47&&swZ<148.09&&swX>46.91&&swX<49.34){rnd();rnd();rnd();continue}
 if(swX>43.7&&swX<56.1&&swZ>131.84&&swZ<146.48&&(
  Math.abs(swX-48.167+.0068*(swZ-132))<.96||swX>48.2&&swZ>138.12&&swZ<140.42)){rnd();rnd();rnd();continue}
 if(swX>55.95&&swX<70.65&&swZ>131.95&&swZ<140.41&&(
  (swZ>138.18&&swZ<140.38)||(swX>58.81&&swX<60.94)||(swX>67.91&&swX<69.08))){rnd();rnd();rnd();continue}
 
 if(swX>65.9&&swX<84.28&&swZ>138.25&&swZ<140.52&&trail75(swX,swZ)<.093){rnd();rnd();rnd();continue}
 
 if(swX>83.75&&swX<99.22&&swZ>132&&swZ<141.15){
 const border=westWidth72(swZ)[0]
 if(swX>border-.09||swZ>140.96||swZ<132.16||swX<84.13)continue
 const root=Math.min(Math.hypot(swX-89.015,swZ-136.222),Math.hypot(swX-88.295,swZ-138.395))
 const margin=Math.min(swX-84.13,border-swX,swZ-132.08,141-swZ,root-.29)
 if(margin<.02)continue
 const fade=(1-T.MathUtils.smoothstep(Math.hypot(p.x-x,p.z-z),7.4,13.4))*T.MathUtils.smoothstep(margin,0,.32)
 if(fade<.03)continue
 const h=floor(x,z)
 for(let j=0;j<2&&i<35999;j++){
 instance(blades,i,x+j*.021,h-.01,z-j*.012,.37+.31*fade,(.025+.055*rnd())*fade,.65,rnd()*tau)
 blades.setColorAt(i++,C(k%3===0?0xa9b97a:0x78984a).multiplyScalar(.79+.73*rnd()))}continue}
 
 if(edge74(-swX,swZ)>4){
   if(-swX>992&&-swX<995.54&&Math.abs(swZ+43.34)<2.96){
      const x=-swX-993.77,v=swZ+43.34
      if(Math.abs(x*.986-v*.168)<1.213&&Math.abs(x*.168+v*.986)<2.652)continue
   }

   if(Math.abs(swX+1044.86)<14&&Math.abs(swZ+55.39)<8){
     const u=swX+1044.86,v=swZ+55.39
     if(Math.abs(.98823*u+.15298*v)<12.04&&Math.abs(-.15298*u+.98823*v)<4.985)continue
   }
   if(atRig74(-swX,swZ))continue
   if(bank86(-swX,swZ))continue
   if(swZ< -140&&swZ> -164&&swX< -1022&&swX> -1055&&ground85(-swX,swZ))continue
   const gap=flowerHeight74(-swX,swZ,true)
   if(gap<1.104||k>25)continue
   const h74=flowerHeight74(-swX,swZ)
   if(h74<.59)continue
   const fade=north74?1:1-T.MathUtils.smoothstep(Math.hypot(p.x-x,p.z-z),8.74,14.01)
   if(fade<.033)continue
   instance(blades,i,x,h74-.016,z,.58+.29*fade,(.046+.108*rnd())*fade,.78,rnd()*tau)
   blades.setColorAt(i++,C(k%2?0x87904a:0x6e8e43).multiplyScalar(.43+rnd()*.74))
   continue
 }
 if(edge74(-swX,swZ)>0&&terrain74(-swX,swZ)[0]<1.136)continue
 
 if(swX< -935&&swX> -1020&&swZ> -224&&swZ< -83){
   if(atRig74(-swX,swZ))continue
   const gap=flowerHeight73(-swX,swZ,true)
   if(gap<1.104||k>25)continue
   const h73=flowerHeight73(-swX,swZ)
   if(h73<.59)continue
   const fade=north74?1:1-T.MathUtils.smoothstep(Math.hypot(p.x-x,p.z-z),8.73,14.01)
   if(fade<.033)continue
   instance(blades,i,x,h73-.016,z,.58+.29*fade,(.046+.108*rnd())*fade,.78,rnd()*tau)
   blades.setColorAt(i++,C(k%2?0x87904a:0x6e8e43).multiplyScalar(.43+rnd()*.73))
   continue
 }
 if(swX< -931&&swX> -1024&&swZ> -228&&swZ< -79&&terrain73(-swX,swZ)[0]<1.136)continue
 
 if(swX< -876&&swX> -954&&swZ> -185&&swZ< -85){
   if(cabins72.some(([s,z])=>Math.hypot(swX+s,swZ-z)<3.64))continue
   const gap=flowerHeight72(-swX,swZ,true)
   if(gap<1.104||k>25)continue
   const h72=flowerHeight72(-swX,swZ)
   if(h72<.59)continue
   const fade=north74?1:1-T.MathUtils.smoothstep(Math.hypot(p.x-x,p.z-z),8.72,14.01)
   if(fade<.033)continue
   instance(blades,i,x,h72-.016,z,.58+.29*fade,(.046+.108*rnd())*fade,.78,rnd()*tau)
   blades.setColorAt(i++,C(k%2?0x87904a:0x6e8e43).multiplyScalar(.43+rnd()*.72))
   continue
 }
 if(swX< -872&&swX> -958&&swZ> -189&&swZ< -81&&terrain72(-swX,swZ)[0]<1.136)continue
 
 if(swX< -815&&swX> -878&&swZ> -143&&swZ< -53){
   if(swX< -824.7&&swX> -845.88&&Math.abs(swZ+114.986-.159845*(-swX-825))<1.306)continue
   const gap=flowerHeight71(-swX,swZ,true)
   if(gap<1.104||k>25)continue
   const h71=flowerHeight71(-swX,swZ)
   if(h71<.59)continue
   const fade=north74?1:1-T.MathUtils.smoothstep(Math.hypot(p.x-x,p.z-z),8.71,14.01)
   if(fade<.033)continue
   instance(blades,i,x,h71-.016,z,.58+.29*fade,(.046+.108*rnd())*fade,.78,rnd()*tau)
   blades.setColorAt(i++,C(k%2?0x87904a:0x6e8e43).multiplyScalar(.43+rnd()*.71))
   continue
 }
 if(swX< -811&&swX> -882&&swZ> -147&&swZ< -49&&terrain71(-swX,swZ)[0]<1.136)continue
 
 if(swX< -759&&swX> -818&&swZ> -132&&swZ< -44){
   const gap=flowerHeight70(-swX,swZ,true)
   if(gap<1.104||k>25)continue
   const h70=flowerHeight70(-swX,swZ)
   if(h70<.59)continue
   const fade=north74?1:1-T.MathUtils.smoothstep(Math.hypot(p.x-x,p.z-z),8.71,14.01)
   if(fade<.033)continue
   instance(blades,i,x,h70-.016,z,.58+.29*fade,(.046+.108*rnd())*fade,.78,rnd()*tau)
   blades.setColorAt(i++,C(k%2?0x87904a:0x6e8e43).multiplyScalar(.43+rnd()*.71))
   continue
 }
 if(swX< -756&&swX> -821&&swZ> -136&&swZ< -40&&terrain70(-swX,swZ)[0]<1.136)continue
 
 if(swX< -646&&swX> -768&&swZ> -132&&swZ< -34){
   const gap=flowerHeight69(-swX,swZ,true)
   if(gap<1.104||k>25)continue
   const h69=flowerHeight69(-swX,swZ)
   if(h69<.59)continue
   const fade=north74?1:1-T.MathUtils.smoothstep(Math.hypot(p.x-x,p.z-z),8.71,14.01)
   if(fade<.033)continue
   instance(blades,i,x,h69-.016,z,.58+.29*fade,(.046+.108*rnd())*fade,.78,rnd()*tau)
   blades.setColorAt(i++,C(k%2?0x87904a:0x6e8e43).multiplyScalar(.43+rnd()*.71))
   continue
 }
 if(swX< -642&&swX> -772&&swZ> -136&&swZ< -30&&terrain69(-swX,swZ)[0]<1.136)continue
 
 if(swX< -563&&swX> -655&&swZ> -103&&swZ< -12){
   const gap=flowerHeight68(-swX,swZ,true)
   if(gap<1.104||k>25)continue
   const h68=flowerHeight68(-swX,swZ)
   if(h68<.59)continue
   const fade=north74?1:1-T.MathUtils.smoothstep(Math.hypot(p.x-x,p.z-z),8.71,14.01)
   if(fade<.033)continue
   instance(blades,i,x,h68-.016,z,.58+.29*fade,(.046+.108*rnd())*fade,.78,rnd()*tau)
   blades.setColorAt(i++,C(k%2?0x87904a:0x6e8e43).multiplyScalar(.43+rnd()*.71))
   continue
 }
 if(swX< -559&&swX> -659&&swZ> -107&&swZ< -8&&terrain68(-swX,swZ)[0]<1.136)continue
 
 if(swX< -513&&swX> -571&&swZ> -38&&swZ<44){
   const gap=flowerHeight67(-swX,swZ,true)
   if(gap<1.104||k>26||swX< -521&&swX> -548&&swZ> -16&&swZ<5&&gap64(-swX,swZ,stream67)[0]<.72)continue
   const h67=flowerHeight67(-swX,swZ)
   if(h67<.59)continue
   const fade=north74?1:1-T.MathUtils.smoothstep(Math.hypot(p.x-x,p.z-z),8.71,14.01)
   if(fade<.033)continue
   instance(blades,i,x,h67-.016,z,.58+.29*fade,(.046+.108*rnd())*fade,.78,rnd()*tau)
   blades.setColorAt(i++,C(k%2?0x87904a:0x6e8e43).multiplyScalar(.43+rnd()*.71))
   continue
 }
 if(swX< -509&&swX> -575&&swZ> -42&&swZ<48&&terrain67(-swX,swZ)[0]<1.136)continue
 
 if(swX< -452&&swX> -518&&swZ> -14&&swZ<64){
   const gap=flowerHeight66(-swX,swZ,true)
   if(gap<1.104||k>26)continue
   const h66=flowerHeight66(-swX,swZ)
   if(h66<.59)continue
   const fade=north74?1:1-T.MathUtils.smoothstep(Math.hypot(p.x-x,p.z-z),8.71,14.01)
   if(fade<.033)continue
   instance(blades,i,x,h66-.016,z,.58+.29*fade,(.046+.108*rnd())*fade,.78,rnd()*tau)
   blades.setColorAt(i++,C(k%2?0x87904a:0x6e8e43).multiplyScalar(.43+rnd()*.71))
   continue
 }
 if(swX< -448&&swX> -522&&swZ> -18&&swZ<68&&terrain66(-swX,swZ)[0]<1.136)continue
 
 if(swX< -394&&swX> -467&&swZ>16&&swZ<83&&terrain65(-swX,swZ)[0]<1.136)continue
 
 if(swX< -376&&swX> -384&&swZ>41&&swZ<56.6)continue
 if(swX< -366&&swX> -417&&swZ>27&&swZ<89&&(gap64(-swX,swZ,track64)[0]<1.136||gap64(-swX,swZ,ravine64)[0]<.69))continue
 
 if(swX< -321&&swX> -398&&swZ>35&&swZ<121&&(pathGap63(-swX,swZ)[0]<1.136||Math.hypot((swX+360.55)*.71,(swZ-65)*1.1)<1.32))continue
 
 if(swX< -262&&swX> -341&&swZ>56&&swZ<123&&pathGap62(-swX,swZ)[0]<1.215)continue
 
 if(swX< -215&&swX> -287&&swZ>112&&swZ<171){
   const [u,v]=court61(swX,swZ)
   if(u>-.04&&u<36.16&&v>-.04&&v<39.62||pathGap61(-swX,swZ)<1.02)continue
 }
 if(swZ>96&&swZ<155.24&&swX> -20&&swX<3&&(
       (swZ<144.98&&swX> -8.88)||Math.abs(swX+3.72+.009*(swZ-143)+2.38*T.MathUtils.smoothstep(swZ,151,155))<1.346||
       (swZ>140.39&&swZ<149.88&&Math.abs(swX+14.94+.344*(swZ-145.28))<.645)))continue;if(swX< -4&&swX> -85&&swZ>138&&swZ<178&&field51(swX,swZ)<.16)continue;if(swX>95.9&&swX<101.67&&swZ>193.42&&swZ<206.22||inside48(swX,swZ)||swX>107&&swX<136&&swZ>154&&swZ<155.6)continue;if(swX>48&&swX<109&&swZ>205.8&&swZ<223||swX>96&&swX<100&&swZ>195&&swZ<206)continue;if(swZ>154&&swZ<208&&Math.abs(swX-line47(swZ))<1.38)continue;if(inPlay45(swX,swZ)||swX>84&&swX<104.2&&swZ>114&&swZ<133||swZ>87&&swZ<145&&swX>96.8+.146*(swZ-94)&&swX<Math.min(135,104.2+1.8*(swZ-91)))continue;if(swX>115.76+.08*(swZ-104.81)&&swX<Math.min(151.1-.334*(swZ-111),146.25-.103*(swZ-125),137.53+(swZ-104.81)*1.32)&&swZ>104.81&&swZ<144.76)continue;if(swX>116.6&&swX<155.6&&Math.abs(swZ-.532*swX-27.66-.28*Math.sin(.28*swX))<.72||swX>170&&swX<190.7&&Math.abs(swZ-119.7-.39*(swX-170)-.69*Math.sin(.31*swX))<3.12)continue;if(swX> -184&&swX< -105.4&&swZ>259&&swZ<350&&parkClear27(swX,swZ))continue;if(swX> -112&&swX<8&&swZ>246&&swZ<267.32||swX> -105.4&&swX< -91.55&&swZ>267&&swZ<350||swX> -103.64&&swX< -32.3&&swZ>235.89&&swZ<247.31)continue;if(swX> -92&&swX< -32&&swZ>308&&swZ<356||swX>8.6&&swX<46.5&&swZ>261&&swZ<271||swX>41&&swX<72&&swZ>259&&swZ<267||swX>8.46&&swX<12.93&&swZ>264&&swZ<319)continue;if(swX>61&&swX<98&&swZ>153&&swZ<210&&(swZ>191||swX<74||swX>86||swZ<168))continue
 if(Math.abs(swX+156.8)<1.07&&swZ>158.7&&swZ<170.3||Math.abs(swX+181.55)<1.23&&swZ>143.4&&swZ<159.3||Math.abs(swX+186.61)<1.59&&swZ>160&&swZ<171.5||Math.abs(swX+185.51)<5.82&&swZ>167.52&&swZ<171.5)continue
 if(swX< -101&&swX> -209&&swZ<back15(-swX)+4.22)continue
 if(swX< -6&&swX> -107&&swZ>64&&swZ<Math.max(122,126+.076*(swX+35))||swX< -107&&swX> -205&&swZ<102-.24*(swX+112)||Math.hypot(swX+125.23,swZ-110.69)<5.22)continue
 if(x>-303&&x<-271&&z>-17&&z<15){const [a,b]=local8(2,{x,z});if(a>=-1&&a<=32.5&&b<3.6&&b>-11)continue}if(x>-260&&x<-210&&z<-20&&z>-76&&[0,1,2,3].some(i=>{let [a,b]=local10(i,{x,z});return a>-1&&a<[10,26,10,12][i]&&b>-12&&b<[5,9,3,3][i]}))continue;if(x>-137&&x<10&&z>-175&&z<-76){const [p,q]=local12({x,z});if(p>-7&&p<87&&q<139&&q>70)continue}const [hx16,hz16]=local12({x,z});if((hx16>4&&hx16<10.35&&hz16>165&&hz16<207.84)||(hx16>14.68&&hx16<55.55&&hz16>158.54&&hz16<212.55)||(hx16>9&&hx16<17&&hz16>199&&hz16<204))continue
 if(hx16> -73&&hx16< -45&&hz16>227&&hz16<238.32)continue;const [aa7,zz7]=point7({x,z});if((aa7>=-1&&aa7<79&&zz7>-14&&zz7<6)||onSquare(x,z)||inCourt(x,z))continue; const grass47=swZ>156&&swZ<205.44&&swX>97.64&&swX<115&&!(swX<103&&swZ<163.24)&&!(swZ>193.5&&swX<101.15)&&Math.abs(swX-line47(swZ))>1.34+.42*T.MathUtils.smoothstep(swZ,201,207);if(!grass47&&(x< -1260?!grass22(x,z):Math.abs(x)>=512||Math.abs(z)>=512||!(swX> -184&&swX< -105.4&&swZ>259&&swZ<350)&&!pixels[(Math.floor((x+512)*4)+4096*Math.floor((z+512)*4))]))continue
 const lawn27=swX> -184&&swX< -105.4&&swZ>259&&swZ<350;const h=lawn27?grassHeight27(swX,swZ):floor(x,z);if(h<=0||!lawn27&&(channel20(x,z)?.[0]??10)<.5)continue
 const u50=-(x-43.71)*.902945-(z+5.51)*.429755,v50=-(x-43.71)*.429755+(z+5.51)*.902945
 if(u50>58&&u50<148&&v50> -2&&(v50<4.76||u50>141.5&&v50<12.5||u50>98&&u50<113&&v50<9.21||u50<76&&v50>8.85)){rnd();rnd();rnd();continue}
 if(swX>110&&swX<155){
 const t51=swZ-.532*swX-27.66-.28*Math.sin(.28*swX)-(1-T.MathUtils.smoothstep(swX,107,116))*2.35
 if(t51>-.87&&t51<(swX>115?1.52:.84)+.13*Math.sin(swX*3.1)){rnd();rnd();rnd();continue}}
 if(swX>92.2&&swX<111.2&&swZ>124.35&&swZ<146.77&&(swZ<131.93||swX>westWidth72(swZ)[0]-.12)){rnd();rnd();rnd();continue}
 // Fade the near grass at a variable radius within the streamed square.
 if(exclude90(swX,swZ)){rnd();rnd();rnd();continue}
 if(swX>135&&swZ>142&&swZ<147.5&&swX<146.25-.103*(swZ-125)){rnd();rnd();rnd();continue}
 if(swX>104.96&&swX<120&&Math.abs(swZ-206.49+.627*(swX-107.5))<1.17||
 swX>138&&swX<147&&swZ>144.75&&swZ<155&&Math.abs(swX-(swZ<147.57?141.45+.821*(swZ-144.16):144.25+.0515*(swZ-147.57)))<.899){
 rnd();rnd();rnd();continue}
 if(swX>303.8&&swX<328.79&&swZ>159.3&&swZ<217.1){rnd();rnd();rnd();continue}
 if(swX>572.21&&swX<590.347&&swZ>216.87&&swZ<241.98){rnd();rnd();rnd();continue} if(swX>554.713&&swX<574.7&&swZ>237.39&&swZ<275.17){rnd();rnd();rnd();continue} if(swX>698.693&&swX<725.926&&swZ>178.331&&swZ<203.771){rnd();rnd();rnd();continue} if(swX>461&&swX<744&&swZ>394&&swZ<648&&limit98(...loc98(swX,swZ))>-.326){rnd();rnd();rnd();continue} if(swX>595.986&&swX<631.427&&swZ>189.053&&swZ<241.91){rnd();rnd();rnd();continue} if(swX>638&&swX<669.52&&swZ>184.11&&swZ<207.031){rnd();rnd();rnd();continue} if(swX>355&&swX<421&&swZ>343&&swZ<407&&blend89(...frame89(swX,swZ))>.37){rnd();rnd();rnd();continue} if(swX>366&&swX<405&&swZ>381&&swZ<430&&blend88(...frame88(swX,swZ))>.37){rnd();rnd();rnd();continue} if(swX>378&&swX<445&&swZ>363&&swZ<438&&blend87(...frame87(swX,swZ))>.36){rnd();rnd();rnd();continue} if(swX>409&&swX<462&&swZ>367&&swZ<448&&blend86(...frame86(swX,swZ))>.42){rnd();rnd();rnd();continue} if(swX>432.2&&swX<482.964&&swZ>school82(swX)+3.869&&swZ<429.511){rnd();rnd();rnd();continue} if(swX>493.385&&swX<588.169&&swZ>268.226&&swZ<school82(swX)+.824){rnd();rnd();rnd();continue} if(swX>431.3&&swX<455&&swZ>352.99&&swZ<school82(swX)+4.55&&(swZ>school82(swX)-3.92||swX>433.14+.31*(swZ-355.4)&&swZ>355.45-.124*(swX-433.14))){rnd();rnd();rnd();continue} if(swX>alley82(swZ)-2.695&&swX<502.485&&swZ>320.011&&swZ<school82(swX)+.25){rnd();rnd();rnd();continue} if(swX>curb81(swZ)-.311&&swX<497.481&&swZ>276.452&&swZ<321.118){rnd();rnd();rnd();continue} if(swX>420.211&&swX<460.783&&swZ>215.52&&(swZ<244.194||swX>446.6&&swZ<254.5||swX>431.16&&swZ<fence80(swX)+2.171)){rnd();rnd();rnd();continue} if(swX>458.751&&swX<498.131&&swZ>220.78&&swZ<264.33){rnd();rnd();rnd();continue} if(swX>533&&swX<594&&swZ>curb74(swX)-1.527&&swZ<(swX>540&&swX<590?216.465:205.711)){rnd();rnd();rnd();continue} if(swX>542&&swX<589&&swZ>line73(swX)-17.683&&swZ<line73(swX)+5.289){rnd();rnd();rnd();continue} if(swX>504&&swX<542&&swZ>190&&swZ<222.31){rnd();rnd();rnd();continue} if(swX>459.593&&swX<531&&swZ>kerb71(swX)-1.332&&swZ<(swX<464?216.92:kerb71(swX)+2.32)){rnd();rnd();rnd();continue} if(swX>474.928&&swX<499.114&&swZ>160.177&&swZ<189.311){rnd();rnd();rnd();continue} if(swX>478.927&&swX<548.36&&swZ>153.481&&swZ<195.779){rnd();rnd();rnd();continue} if(swX>452.76&&swX<481.26&&swZ>141.5&&swZ<198.87){rnd();rnd();rnd();continue} if(swX>422&&swX<459.41&&swZ>188.13&&swZ<204.78){rnd();rnd();rnd();continue} if(swX>391.62&&swX<424.61&&swZ>157.61&&swZ<207.09){rnd();rnd();rnd();continue} if(swX>358&&swX<399.24&&swZ>153&&swZ<217.86){rnd();rnd();rnd();continue} if(swX>328.5&&swX<362.38&&swZ>179.2&&swZ<232.82){rnd();rnd();rnd();continue}
 if(swX>303.1&&swX<334.1&&swZ>216.1&&swZ<232.7){rnd();rnd();rnd();continue}
 if(swX>289.4&&swX<307.98&&swZ>178.21&&swZ<224.32){rnd();rnd();rnd();continue}
 if(swX>267.12&&swX<290.76&&swZ>169.03&&swZ<219.55){rnd();rnd();rnd();continue}
 if(swX>249&&swX<267.08&&swZ>189.11&&swZ<214){rnd();rnd();rnd();continue}
 if(swX>229.33&&swX<248.97&&swZ>169.01&&swZ<200.6){rnd();rnd();rnd();continue}
 if(swX>207.29&&swX<230.72&&swZ>170.19&&swZ<199.5&&(swZ>175.07||swX<214)){
 rnd();rnd();rnd();continue}
 if(swX>105&&swX<110.06&&swZ>204.7&&swZ<210.07&&swX<line47(swZ)+1.78+.64*T.MathUtils.smoothstep(swZ,205,209.6)){rnd();rnd();rnd();continue}
 if(swZ>181&&swZ<209.7){const [l58,r58]=edge58(swZ);if(swX>l58-.08&&swX<r58+.08){rnd();rnd();rnd();continue}}
 if(swX>161&&swX<185.4&&swZ>175&&swZ<211&&yardBand59(swX,swZ,.08)){rnd();rnd();rnd();continue}
 if(swX>173&&swX<193.48&&swZ>148.38&&swZ<176.3&&branchMargin61(swX,swZ)>-.037){rnd();rnd();rnd();continue}
 if(swX>190&&swX<201&&swZ>139&&swZ<155&&(gardenEdge62(swX,swZ)>-.13||swX>196.1&&swX<200.25&&swZ>139.81&&swZ<144.15)){rnd();rnd();rnd();continue}
 if(swX>166.31&&swX<193.5&&swZ<123.16+.3625*(swX-173.16)&&swZ>111){rnd();rnd();rnd();continue}
 const blade53=swX>117&&swX<150&&swZ>216&&swZ<249||swX>135&&swX<163&&swZ>96&&swZ<155
 const fadeBlade53=blade53?1-T.MathUtils.smoothstep(Math.hypot(p.x-x,p.z-z)+.43*Math.sin(x*5+z*2),6.2,13.33):1
 instance(blades,i,x,h-.013,z,.54+.46*fadeBlade53,(grass47?.03+.051*rnd():.042+.078*rnd())*fadeBlade53,1,rnd()*tau)
 blades.setColorAt(i++,C('#729145').multiplyScalar(.45+rnd()*.92))
 }}
// Low grass tufts break the edge of the sand. Reuse the grass batch and its snow switch.
 if(p.distanceToSquared(play45(0,0))<35*35){
   let seed49=183
   const rand49=()=>((seed49=Math.imul(seed49,1664525)+1013904223>>>0)/4294967296)
   for(let j=0;j<620&&i<35995;j++){
     const a=rand49()*tau,u=5.83*Math.cos(a),v=9*Math.sin(a)
     const f=(.957+.127*rand49()**1.4+.019*Math.cos(21*a))/sand45(u,v)
     const at=play45(u*f,v*f),h=floor(at.x,at.z)
     for(let k=0;k<4;k++){
       instance(blades,i,at.x+.116*(rand49()-.5),h-.022,at.z+.116*(rand49()-.5),.67,(f*sand45(u,v)<.994?.041:.076)*(.81+.57*rand49()),.71,rand49()*tau)
       blades.setColorAt(i++,C(k%2?'#9c995b':'#819345').multiplyScalar(.49+rand49()*.6))
     }
   }
 }



// The outer verge is clipped to the channel and the bank, independent of the old grass mask.
 if(p.distanceToSquared(quay12(138,180))<72*72){
   let seed50=71256
   const rand50=()=>((seed50=Math.imul(seed50,1664525)+1013904223>>>0)/4294967296)
   for(const [a,b,nx,nz,u] of bankSpots50){
    for(let j=0;j<21&&i<35996;j++){
     const off=.917+2.18*rand50()**1.55,dz=1.18*(rand50()-.5)
     const x=a+nx*off+nz*dz,z=b+nz*off-nx*dz
     const g=quay12(x,z),h=floor(g.x,g.z)
     if(h<.36||g.distanceToSquared(p)>34*34||inPlay45(x,z))continue
     const scale=.62+.65*rand50()
     for(let k=0;k<3;k++){
      instance(blades,i,g.x+.103*(rand50()-.5),h-.015,g.z+.103*(rand50()-.5),.69,scale*(.05+.054*rand50()),.68,rand50()*tau)
      blades.setColorAt(i++,C(k%2?'#799049':'#9b9554').multiplyScalar(.45+rand50()*.64))
     }
    }
   }
 }

 blades.count=i
 for(const o of [leaves,blades]){o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true}
}

{
// Branch collars and overlapping leaf sprays for the mature stand east of Vågen
let seed47=73627
const r=()=>((seed47=Math.imul(seed47,1664525)+1013904223>>>0)/4294967296)
const wood=[],uvs=[],faces=[],leaves47=[]
const thick66=[],tips66=[]
function limb(a,b,r0,r1,sides=6){
 if(r1<.024&&r0<.08)tips66.push([a,b,r1])
 if(r0>=.088)for(let f=0;f<6*sides;f++)thick66.push(faces.length+f)
 
 const n=b.clone().sub(a).normalize(),u=n.clone().cross(V(.71,0,.7)).normalize(),v=n.clone().cross(u)
 const k=wood.length/3,stop=a.distanceTo(b)
 for(let i=0;i<=sides;i++){
 const t=i/sides*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
 wood.push(...a.clone().addScaledVector(d,r0).toArray(),...b.clone().addScaledVector(d,r1).toArray())
 uvs.push(i/sides,0,i/sides,stop/Math.max(1.7,r0*6))
 const l=k+2*i
 if(i)faces.push(l-2,l,l+1,l-2,l+1,l-1)}}
for(let [x,z,h] of wood47){
 const local74=x>87&&x<90&&z>135&&z<140||x===63.85&&z===145.06,from57=grove57.some(([X,Z])=>X===x&&Z===z)
 const colour57=from57?(x===130.8&&z===228.4?0x623b36:x===137.6?0x4c772e:0x517735):null
 const base=quay12(x,z);base.y=floor(base.x,base.z)-.09
 const base50=stands50.some(([X,Z])=>x===X&&z===Z),scale=h/16,rad=(.24*scale+.04)*(base50?.84+.12*Math.sin(z*1.6):1)
 const lean63=Math.sin(x*53+z*8)*(local74?.55:1.48),arc63=Math.cos(x*17+z)*(local74?.34:.82),form63=Math.sin(z*1.23+x*.32)
 const pos=(t,dx,dz)=>base.clone().add(V(dx+t*lean63+arc63*Math.sin(t*5)*t,t*h,dz+arc63*t))
 for(let i=0;i<8;i++){
 const a=tau*i/8+(base50?.21*Math.sin(i*x):0),ext50=base50?.759+.29*Math.cos(i*2.7+z):.88,q=pos(0,ext50*Math.sin(a),ext50*Math.cos(a));q.y=floor(q.x,q.z)-.072
 if(local74){
 if(x===63.85&&z===145.06)continue;const keep74=tips66.length
 const u=pos(.013+(i%3)*.003,0,0)
 const r1=u.clone().lerp(q,.33+.17*Math.sin(i+z))
 r1.x+=.068*Math.cos(i*2+x)
 r1.y=floor(r1.x,r1.z)-.003
 const r2=u.clone().lerp(q,.62+.08*Math.sin(i+x))
 r2.z+=.093*Math.cos(i*4+z)
 r2.y=floor(r2.x,r2.z)-.023
 limb(u,r1,rad*.78,.055,7);limb(r1,r2,.055,.034,6);limb(r2,q,.034,.009,5)
 if(i%2===0){const r3=r2.clone().lerp(q,.64);r3.z+=.17;r3.y=floor(r3.x,r3.z)-.03;limb(r1,r3,.029,.012,5)}
 tips66.length=keep74
 }else limb(pos(.023,0,0),q,rad*.66,.047)}
 let p=pos(0,0,0)
 const angle=r()*tau
 for(let i=0;i<10;i++){
 const t=.058+i*.092+.045*form63*Math.sin(i*.63),q=pos(t,.59*t*Math.sin(i*.68+angle),t*.59*Math.cos(i*.47+angle))
 limb(base50?p.clone().lerp(q,-.031):p,q,rad*(i===0?1.52:1-.087*i),rad*(.912-.087*i),10)
 if(i>=(x===63.85&&z===145.06?5:form63>.69?3:2))for(let j=0;j<3;j++){
 const a=angle+i*2.39+j*2.097+r()*.48,d=h*(.12+r()*.14)*(1-.71*S47(i)),b=a+.43*(r()-.5)
 function at(f,g,l){return q.clone().add(V(d*f*Math.sin(l),g*h,d*f*Math.cos(l)))}
 const reach63=.95+.17*form63,angle63=.044*Math.sin(i*53+j*12+angle)
 const joint63=q.clone().lerp(p,.14+.52*Math.abs(Math.sin(j*13+x+i)))
 const knee=at(.446*reach63,.032+r()*.063+angle63,b),tip=at(reach63,.047+r()*.08+angle63,a)
 const collar63=joint63.clone().lerp(knee,.26)
 collar63.y-=.088
 limb(joint63,collar63,rad*.68*(1-t),rad*.45*(1-t),7);limb(collar63,knee,rad*.46*(1-t),rad*.27*(1-t));limb(knee,tip,rad*.27*(1-t),.018)
 for(let k=0;k<4;k++){
 const c=tip.clone().lerp(knee,r()*.92),ang=a+(r()-.5)*2.8
 const end=c.clone().add(V(Math.cos(ang)*scale,scale*(.44+r()*1.23),Math.sin(ang)*scale))
 limb(c,end,.038*scale,.009,4)
 for(let l=0;l<(from57?2:base50?3:5);l++){
 const center=end.clone().add(V(r()-.5,r()-.5,r()-.5).multiplyScalar(1.65*scale))
 leaves47.push([center,(x===63.85&&z===145.06?.82:1)*(1.93+r()*1.42)*scale,r()*tau,r()*Math.PI,0.59+.56*t+.28*r()+.16*form63,colour57])}
 }}
 p=q}}
// Low shoots only around clusters of low returns. Preserve views across the water.
for(const [x,z,radius] of [[129.02,229.9,.85],[129.77,228.63,.67],[132.31,226.76,.58],[142.68,223.41,.84],[144.22,223.35,.67],[143.68,225.18,.79],[141.45,222.96,.79],[124.9,233.27,.91],[125.83,232.73,.64],[127.26,233.39,.81],[122.62,236.02,.57],[132.82,221.24,.43],[129.69,230.86,.94],[130.67,230.94,.76],[130.05,232.9,.55],[140.8,221.75,.71],[142.14,221.6,.88],[143.36,221.47,.74],[144.52,221.46,.86],[145.84,221.55,.63],[138.14,221.52,.47],[135.62,221.81,.57],[140.4,204.1,.94],[139.84,204.56,.72],[149.2,168.83,.87],[148.42,171.26,.94],[136.19,195.33,.68],[134.74,197.67,1.04],[134.62,198.8,.89],[150.4,159.73,.68],[146.49,178.32,.56]]){
 const root=quay12(x,z);root.y=floor(root.x,root.z)-.085
 for(let j=0;j<13;j++){
  const t=tau*j/13,span=(.39+r()*.77)*radius,H=radius*(.54+r()*.88)
  const A=root.clone().add(V(.085*Math.sin(t),0,.085*Math.cos(t)))
  A.y=floor(A.x,A.z)-.073
  const B=root.clone().add(V(span*Math.sin(t),H,span*Math.cos(t)))
  const knee=A.clone().lerp(B,.53);knee.y-=.14
  limb(A,knee,.027,.014,5);limb(knee,B,.014,.006,4)
  for(let k=0;k<5;k++){
    const q=B.clone().lerp(knee,r()*.99).add(V(r()-.5,r()-.5,r()-.5).multiplyScalar(radius*.32))
    leaves47.push([q,radius*(.63+r()*.32),r()*tau,r()*Math.PI,.46+.32*r()])
  }
 }
}


function S47(i){return T.MathUtils.smoothstep(i,5,9)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(wood,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setIndex(faces);g.computeVertexNormals()
const trunks47=new T.Mesh(g,bark);trunks47.castShadow=trunks47.receiveShadow=true;scene.add(trunks47)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
const m=spray.clone();m.alphaTest=.35;m.map=sprayMap63
m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
float wave47=elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14;
transformed.z+=min(.055,breeze*.005)*sin(wave47+position.y*1.6);
transformed.y+=.018*sin(wave47*1.53+position.x*2.);`)
s.fragmentShader='uniform float frost47;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),frost47*.65);`);s.uniforms.frost47=U.snow}
const sprays=new T.InstancedMesh(blade,m,leaves47.length)
leaves47.forEach(([p,s,a,b,t,colour57],i)=>{
 instance(sprays,i,p.x,p.y,p.z,s,s,1,a,b)
 sprays.setColorAt(i,C(colour57||[0x669235,0x597928,0x719942,0x728a36][i%4]).multiplyScalar(t))})
sprays.receiveShadow=sprays.castShadow=true;scene.add(sprays)
const distant=new T.InstancedMesh(crownG,leaf,Math.ceil(leaves47.length/20))
for(let i=0;i<leaves47.length;i+=20){
 const [p,s,a,b,t]=leaves47[i]
 instance(distant,i/20,p.x,p.y,p.z,s*.6,s*.62,s*.6,a,b);distant.setColorAt(i/20,C(0x60843b).multiplyScalar(t))}
scene.add(distant)
const center=quay12(117,180)
const parkLOD=()=>{const d=cam.position.distanceTo(center);sprays.visible=d<106;distant.visible=!sprays.visible&&d<430;trunks47.visible=d<210;twigs.visible=winter66&&d<124;bare66.visible=d>=210&&d<430;m.color.copy(leaf.color);if(winter66){sprays.visible=false;distant.visible=d>=172&&d<430}}
parkLOD();const oldFoliage47=foliage;foliage=()=>{parkLOD();oldFoliage47()}
}
{
const wood47=[[365.363,172.012,3.988],[368.423,174.414,3.526],[377.061,184.54,4.24],[379.863,185.85,4.873],[447.507,186.383,5.407],[444.135,179.769,5.083],[446.631,173.633,6.421],[436.251,178.254,4.007],[431.004,172.38,3.588],[451.227,147.799,7.53],[474.661,149.168,7.98],[471.426,166.802,4.9],[479.583,147.774,6.87],[489.223,158.126,6.961],[511.237,182.557,3.676],[519.311,169.669,4.039],[523.179,161.765,3.566],[482.811,184.545,4.383],[486.605,168.971,3.586],[483.182,152.086,7.218]],grove57=wood47,stands50=wood47
let seed47=635785
const r=()=>((seed47=Math.imul(seed47,1664525)+1013904223>>>0)/4294967296)
const wood=[],uvs=[],faces=[],leaves47=[]
const thick66=[],tips66=[]
function limb(a,b,r0,r1,sides=6){
 if(r1<.024&&r0<.08)tips66.push([a,b,r1])
 if(r0>=.088)for(let f=0;f<6*sides;f++)thick66.push(faces.length+f)
 
 const n=b.clone().sub(a).normalize(),u=n.clone().cross(V(.71,0,.7)).normalize(),v=n.clone().cross(u)
 const k=wood.length/3,stop=a.distanceTo(b)
 for(let i=0;i<=sides;i++){
 const t=i/sides*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
 wood.push(...a.clone().addScaledVector(d,r0).toArray(),...b.clone().addScaledVector(d,r1).toArray())
 uvs.push(i/sides,0,i/sides,stop/Math.max(1.7,r0*6))
 const l=k+2*i
 if(i)faces.push(l-2,l,l+1,l-2,l+1,l-1)}}
for(let [x,z,h] of wood47){
 const from57=grove57.some(([X,Z])=>X===x&&Z===z)
 const colour57=from57?(x===130.8&&z===228.4?0x623b36:x===137.6?0x4c772e:0x517735):null
 const base=quay12(x,z);base.y=floor(base.x,base.z)-.09
 const base50=stands50.some(([X,Z])=>x===X&&z===Z),scale=h/16,rad=(.24*scale+.04)*(base50?.84+.12*Math.sin(z*1.6):1)
 const lean63=Math.sin(x*53+z*8)*.413,arc63=Math.cos(x*17+z)*.323,form63=Math.sin(z*1.23+x*.32)
 const pos=(t,dx,dz)=>base.clone().add(V(dx+t*lean63+arc63*Math.sin(t*5)*t,t*h,dz+arc63*t))
 for(let i=0;i<8;i++){
 const a=tau*i/8+(base50?.21*Math.sin(i*x):0),ext50=base50?.759+.29*Math.cos(i*2.7+z):.88,q=pos(0,ext50*Math.sin(a),ext50*Math.cos(a));q.y=floor(q.x,q.z)-.072
 limb(pos(.023,0,0),q,rad*.66,.047)}
 let p=pos(0,0,0)
 const angle=r()*tau
 for(let i=0;i<10;i++){
 const t=.058+i*.092+.045*form63*Math.sin(i*.63),q=pos(t,.59*t*Math.sin(i*.68+angle),t*.59*Math.cos(i*.47+angle))
 limb(base50?p.clone().lerp(q,-.031):p,q,rad*(i===0?1.52:1-.087*i),rad*(.912-.087*i),10)
 if(i>=(form63>.69?4:3))for(let j=0;j<3;j++){
 const a=angle+i*2.39+j*2.097+r()*.48,d=h*(.18+r()*.18)*(1-.71*S47(i)),b=a+.43*(r()-.5)
 function at(f,g,l){return q.clone().add(V(d*f*Math.sin(l),g*h,d*f*Math.cos(l)))}
 const reach63=.95+.17*form63,angle63=.044*Math.sin(i*53+j*12+angle)
 const joint63=q.clone().lerp(p,.14+.52*Math.abs(Math.sin(j*13+x+i)))
 const knee=at(.446*reach63,.032+r()*.063+angle63,b),tip=at(reach63,.047+r()*.08+angle63,a)
 const collar63=joint63.clone().lerp(knee,.26)
 collar63.y-=.088
 limb(joint63,collar63,rad*.68*(1-t),rad*.45*(1-t),7);limb(collar63,knee,rad*.46*(1-t),rad*.27*(1-t));limb(knee,tip,rad*.27*(1-t),.018)
 for(let k=0;k<4;k++){
 const c=tip.clone().lerp(knee,r()*.92),ang=a+(r()-.5)*2.8
 const end=c.clone().add(V(Math.cos(ang)*scale,scale*(.44+r()*1.23),Math.sin(ang)*scale))
 limb(c,end,.038*scale,.009,4)
 for(let l=0;l<(from57?2:base50?3:5);l++){
 const center=end.clone().add(V(r()-.5,r()-.5,r()-.5).multiplyScalar(1.65*scale))
 leaves47.push([center,(1.93+r()*1.42)*scale,r()*tau,r()*Math.PI,0.59+.56*t+.28*r()+.16*form63,colour57])}
 }}
 p=q}}
function S47(i){return T.MathUtils.smoothstep(i,5,9)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(wood,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setIndex(faces);g.computeVertexNormals()
const trunks47=new T.Mesh(g,bark);trunks47.castShadow=trunks47.receiveShadow=true;scene.add(trunks47)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
const m=spray.clone();m.alphaTest=.35;m.map=sprayMap63
m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
float wave47=elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14;
transformed.z+=min(.055,breeze*.005)*sin(wave47+position.y*1.6);
transformed.y+=.018*sin(wave47*1.53+position.x*2.);`)
s.fragmentShader='uniform float frost47;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),frost47*.65);`);s.uniforms.frost47=U.snow}
const sprays=new T.InstancedMesh(blade,m,leaves47.length)
leaves47.forEach(([p,s,a,b,t,colour57],i)=>{
 instance(sprays,i,p.x,p.y,p.z,s,s,1,a,b)
 sprays.setColorAt(i,C(colour57||[0x669235,0x597928,0x719942,0x728a36][i%4]).multiplyScalar(t))})
sprays.receiveShadow=sprays.castShadow=true;scene.add(sprays)
const distant=new T.InstancedMesh(crownG,leaf,Math.ceil(leaves47.length/20))
for(let i=0;i<leaves47.length;i+=20){
 const [p,s,a,b,t]=leaves47[i]
 instance(distant,i/20,p.x,p.y,p.z,s*.6,s*.62,s*.6,a,b);distant.setColorAt(i/20,C(0x60843b).multiplyScalar(t))}
scene.add(distant)
const center=quay12(373,179)
const parkLOD=()=>{const d=cam.position.distanceTo(center);sprays.visible=d<94;distant.visible=!sprays.visible&&d<430;trunks47.visible=d<177;twigs.visible=winter66&&d<124;bare66.visible=d>=177&&d<430;m.color.copy(leaf.color);if(winter66){sprays.visible=false;distant.visible=d>=172&&d<430}}
parkLOD();const oldFoliage47=foliage;foliage=()=>{parkLOD();oldFoliage47()}
}

{
// Branch collars and overlapping leaf sprays for the mature stand east of Vågen
let seed47=73854
const r=()=>((seed47=Math.imul(seed47,1664525)+1013904223>>>0)/4294967296)
const wood=[],uvs=[],faces=[],leaves47=[]
const thick66=[],tips66=[]
function limb(a,b,r0,r1,sides=6){
 if(r1<.024&&r0<.08)tips66.push([a,b,r1])
 if(r0>=.088)for(let f=0;f<6*sides;f++)thick66.push(faces.length+f)
 
 const n=b.clone().sub(a).normalize(),u=n.clone().cross(V(.71,0,.7)).normalize(),v=n.clone().cross(u)
 const k=wood.length/3,stop=a.distanceTo(b)
 for(let i=0;i<=sides;i++){
 const t=i/sides*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
 wood.push(...a.clone().addScaledVector(d,r0).toArray(),...b.clone().addScaledVector(d,r1).toArray())
 uvs.push(i/sides,0,i/sides,stop/Math.max(1.7,r0*6))
 const l=k+2*i
 if(i)faces.push(l-2,l,l+1,l-2,l+1,l-1)}}
for(let [x,z,h] of stands51){
 const base=quay12(x,z);base.y=floor(base.x,base.z)-.09
 const base50=stands51.some(([X,Z])=>x===X&&z===Z),scale=h/16,rad=(.24*scale+.04)*(base50?.84+.12*Math.sin(z*1.6):1)
 const lean63=Math.sin(x*53+z*8)*1.48,arc63=Math.cos(x*17+z)*.82,form63=Math.sin(z*1.23+x*.32)
 const pos=(t,dx,dz)=>base.clone().add(V(dx+t*lean63+arc63*Math.sin(t*5)*t,t*h,dz+arc63*t))
 for(let i=0;i<8;i++){
 const a=tau*i/8+(base50?.21*Math.sin(i*x):0),ext50=base50?.759+.29*Math.cos(i*2.7+z):.88,q=pos(0,ext50*Math.sin(a),ext50*Math.cos(a));q.y=floor(q.x,q.z)-.072
 limb(pos(.023,0,0),q,rad*.66,.047)}
 let p=pos(0,0,0)
 const angle=r()*tau
 for(let i=0;i<10;i++){
 const t=.058+i*.092+.045*form63*Math.sin(i*.63),q=pos(t,.59*t*Math.sin(i*.68+angle),t*.59*Math.cos(i*.47+angle))
 limb(base50?p.clone().lerp(q,-.031):p,q,rad*(i===0?1.52:1-.087*i),rad*(.912-.087*i),10)
 if(i>=(form63>.69?3:2))for(let j=0;j<3;j++){
 const a=angle+i*2.39+j*2.097+r()*.48,d=h*(.12+r()*.14)*(1-.71*S47(i)),b=a+.43*(r()-.5)
 function at(f,g,l){return q.clone().add(V(d*f*Math.sin(l),g*h,d*f*Math.cos(l)))}
 const reach63=.95+.17*form63,angle63=.044*Math.sin(i*53+j*12+angle)
 const joint63=q.clone().lerp(p,.14+.52*Math.abs(Math.sin(j*13+x+i)))
 const knee=at(.446*reach63,.032+r()*.063+angle63,b),tip=at(reach63,.047+r()*.08+angle63,a)
 const collar63=joint63.clone().lerp(knee,.26)
 collar63.y-=.088
 limb(joint63,collar63,rad*.68*(1-t),rad*.45*(1-t),7);limb(collar63,knee,rad*.46*(1-t),rad*.27*(1-t));limb(knee,tip,rad*.27*(1-t),.018)
 for(let k=0;k<3;k++){
 const c=tip.clone().lerp(knee,r()*.92),ang=a+(r()-.5)*2.8
 const end=c.clone().add(V(Math.cos(ang)*scale,scale*(.44+r()*1.23),Math.sin(ang)*scale))
 limb(c,end,.038*scale,.009,4)
 for(let l=0;l<(base50?2:5);l++){
 const center=end.clone().add(V(r()-.5,r()-.5,r()-.5).multiplyScalar(1.65*scale))
 leaves47.push([center,(1.93+r()*1.42)*scale,r()*tau,r()*Math.PI,0.59+.56*t+.28*r()+.16*form63])}
 }}
 p=q}}
function S47(i){return T.MathUtils.smoothstep(i,5,9)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(wood,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setIndex(faces);g.computeVertexNormals()
const trunks47=new T.Mesh(g,bark);trunks47.castShadow=trunks47.receiveShadow=true;scene.add(trunks47)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
const m=spray.clone();m.alphaTest=.35;m.map=sprayMap63
m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
float wave47=elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14;
transformed.z+=min(.055,breeze*.005)*sin(wave47+position.y*1.6);
transformed.y+=.018*sin(wave47*1.53+position.x*2.);`)
s.fragmentShader='uniform float frost47;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),frost47*.65);`);s.uniforms.frost47=U.snow}
const sprays=new T.InstancedMesh(blade,m,leaves47.length)
leaves47.forEach(([p,s,a,b,t],i)=>{
 instance(sprays,i,p.x,p.y,p.z,s,s,1,a,b)
 sprays.setColorAt(i,C([0x669235,0x597928,0x719942,0x728a36][i%4]).multiplyScalar(t))})
sprays.receiveShadow=sprays.castShadow=true;scene.add(sprays)
const distant=new T.InstancedMesh(crownG,leaf,Math.ceil(leaves47.length/20))
for(let i=0;i<leaves47.length;i+=20){
 const [p,s,a,b,t]=leaves47[i]
 instance(distant,i/20,p.x,p.y,p.z,s*.6,s*.62,s*.6,a,b);distant.setColorAt(i/20,C(0x60843b).multiplyScalar(t))}
scene.add(distant)
const center=quay12(-51,157)
const parkLOD=()=>{const d=cam.position.distanceTo(center);sprays.visible=d<94;distant.visible=!sprays.visible&&d<430;trunks47.visible=d<175;twigs.visible=winter66&&d<124;bare66.visible=d>=175&&d<430;m.color.copy(leaf.color);if(winter66){sprays.visible=false;distant.visible=d>=172&&d<430}}
parkLOD();const oldFoliage47=foliage;foliage=()=>{parkLOD();oldFoliage47()}
}

const grove62=[[-320.7, 97.02, 24.0], [-321.5, 74.5, 23.4], [-267.1, 106.9, 23.2], [-304.7, 102.67, 23.2], [-309.5, 98.21, 21.9], [-299.9, 98.13, 21.6], [-316.7, 78.71, 21.4], [-296.7, 87.14, 20.9], [-303.9, 84.25, 21.0], [-328.7, 81.79, 20.6], [-320.7, 88.52, 20.3], [-311.9, 92.16, 20.4], [-267.9, 90.49, 20.1], [-327.9, 74.56, 20.2], [-299.9, 107.48, 19.9], [-273.5, 108.17, 20.3], [-302.3, 90.65, 19.4], [-327.1, 88.57, 19.2], [-282.3, 103.12, 19.2], [-310.3, 84.86, 18.7], [-286.3, 110.48, 19.0], [-271.9, 101.91, 18.5], [-272.7, 94.84, 19.5], [-293.5, 93.14, 17.6], [-279.1, 96.37, 17.4], [-274.3, 114.71, 17.9], [-332.7, 70.35, 17.1], [-288.7, 103.0, 17.3], [-283.1, 90.99, 15.4], [-295.1, 102.89, 15.1]]

{
let seed47=76492
const r=()=>((seed47=Math.imul(seed47,1664525)+1013904223>>>0)/4294967296)
const wood=[],uvs=[],faces=[],leaves47=[]
const thick66=[],tips66=[]
function limb(a,b,r0,r1,sides=6){
 if(r1<.024&&r0<.08)tips66.push([a,b,r1])
 if(r0>=.088)for(let f=0;f<6*sides;f++)thick66.push(faces.length+f)
 
 const n=b.clone().sub(a).normalize(),u=n.clone().cross(V(.71,0,.7)).normalize(),v=n.clone().cross(u)
 const k=wood.length/3,stop=a.distanceTo(b)
 for(let i=0;i<=sides;i++){
 const t=i/sides*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
 wood.push(...a.clone().addScaledVector(d,r0).toArray(),...b.clone().addScaledVector(d,r1).toArray())
 uvs.push(i/sides,0,i/sides,stop/Math.max(1.7,r0*6))
 const l=k+2*i
 if(i)faces.push(l-2,l,l+1,l-2,l+1,l-1)}}
for(let [x,z,h] of grove62){
 const base=quay12(x,z);base.y=floor(base.x,base.z)-.09
 const base50=grove62.some(([X,Z])=>x===X&&z===Z),scale=h/16,rad=(.24*scale+.04)*(base50?.84+.12*Math.sin(z*1.6):1)
 const lean63=Math.sin(x*53+z*8)*1.48,arc63=Math.cos(x*17+z)*.82,form63=Math.sin(z*1.23+x*.32)
 const pos=(t,dx,dz)=>base.clone().add(V(dx+t*lean63+arc63*Math.sin(t*5)*t,t*h,dz+arc63*t))
 for(let i=0;i<8;i++){
 const a=tau*i/8+(base50?.21*Math.sin(i*x):0),ext50=base50?.759+.29*Math.cos(i*2.7+z):.88,q=pos(0,ext50*Math.sin(a),ext50*Math.cos(a));q.y=floor(q.x,q.z)-.072
 limb(pos(.023,0,0),q,rad*.66,.047)}
 let p=pos(0,0,0)
 const angle=r()*tau
 for(let i=0;i<10;i++){
 const t=.058+i*.092+.045*form63*Math.sin(i*.63),q=pos(t,.59*t*Math.sin(i*.68+angle),t*.59*Math.cos(i*.47+angle))
 limb(base50?p.clone().lerp(q,-.031):p,q,rad*(i===0?1.52:1-.087*i),rad*(.912-.087*i),10)
 if(i>=(form63>.69?3:2))for(let j=0;j<3;j++){
 const a=angle+i*2.39+j*2.097+r()*.48,d=h*(.12+r()*.14)*(1-.71*S47(i)),b=a+.43*(r()-.5)
 function at(f,g,l){return q.clone().add(V(d*f*Math.sin(l),g*h,d*f*Math.cos(l)))}
 const reach63=.95+.17*form63,angle63=.044*Math.sin(i*53+j*12+angle)
 const joint63=q.clone().lerp(p,.14+.52*Math.abs(Math.sin(j*13+x+i)))
 const knee=at(.446*reach63,.032+r()*.063+angle63,b),tip=at(reach63,.047+r()*.08+angle63,a)
 const collar63=joint63.clone().lerp(knee,.26)
 collar63.y-=.088
 limb(joint63,collar63,rad*.68*(1-t),rad*.45*(1-t),7);limb(collar63,knee,rad*.46*(1-t),rad*.27*(1-t));limb(knee,tip,rad*.27*(1-t),.018)
 for(let k=0;k<3;k++){
 const c=tip.clone().lerp(knee,r()*.92),ang=a+(r()-.5)*2.8
 const end=c.clone().add(V(Math.cos(ang)*scale,scale*(.44+r()*1.23),Math.sin(ang)*scale))
 limb(c,end,.038*scale,.009,4)
 for(let l=0;l<(base50?2:5);l++){
 const center=end.clone().add(V(r()-.5,r()-.5,r()-.5).multiplyScalar(1.65*scale))
 leaves47.push([center,(1.93+r()*1.42)*scale,r()*tau,r()*Math.PI,0.59+.56*t+.28*r()+.16*form63])}
 }}
 p=q}}
// Low shoots only around clusters of low returns. Preserve views across the water.
for(const [x,z,radius] of [[-283.8,89.1,.68],[-278.4,91.1,.73],[-274.6,93,.83],[-280.4,90.9,.63],[-286.2,88.2,.847],[-300.3,86.5,.76]]){
 const root=quay12(x,z);root.y=floor(root.x,root.z)-.085
 for(let j=0;j<13;j++){
  const t=tau*j/13,span=(.39+r()*.77)*radius,H=radius*(.54+r()*.88)
  const A=root.clone().add(V(.085*Math.sin(t),0,.085*Math.cos(t)))
  A.y=floor(A.x,A.z)-.073
  const B=root.clone().add(V(span*Math.sin(t),H,span*Math.cos(t)))
  const knee=A.clone().lerp(B,.53);knee.y-=.14
  limb(A,knee,.027,.014,5);limb(knee,B,.014,.006,4)
  for(let k=0;k<5;k++){
    const q=B.clone().lerp(knee,r()*.99).add(V(r()-.5,r()-.5,r()-.5).multiplyScalar(radius*.32))
    leaves47.push([q,radius*(.63+r()*.32),r()*tau,r()*Math.PI,.46+.32*r()])
  }
 }
}


function S47(i){return T.MathUtils.smoothstep(i,5,9)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(wood,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setIndex(faces);g.computeVertexNormals()
const trunks47=new T.Mesh(g,bark);trunks47.castShadow=trunks47.receiveShadow=true;scene.add(trunks47)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
const m=spray.clone();m.alphaTest=.35;m.map=sprayMap63
m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
float wave47=elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14;
transformed.z+=min(.055,breeze*.005)*sin(wave47+position.y*1.6);
transformed.y+=.018*sin(wave47*1.53+position.x*2.);`)
s.fragmentShader='uniform float frost47;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),frost47*.65);`);s.uniforms.frost47=U.snow}
const sprays=new T.InstancedMesh(blade,m,leaves47.length)
leaves47.forEach(([p,s,a,b,t],i)=>{
 instance(sprays,i,p.x,p.y,p.z,s,s,1,a,b)
 sprays.setColorAt(i,C([0x669235,0x597928,0x719942,0x728a36][i%4]).multiplyScalar(t))})
sprays.receiveShadow=sprays.castShadow=true;scene.add(sprays)
const distant=new T.InstancedMesh(crownG,leaf,Math.ceil(leaves47.length/20))
for(let i=0;i<leaves47.length;i+=20){
 const [p,s,a,b,t]=leaves47[i]
 instance(distant,i/20,p.x,p.y,p.z,s*.6,s*.62,s*.6,a,b);distant.setColorAt(i/20,C(0x60843b).multiplyScalar(t))}
scene.add(distant)
const center=quay12(-298,98)
const parkLOD=()=>{const d=cam.position.distanceTo(center);sprays.visible=d<96;distant.visible=!sprays.visible&&d<430;trunks47.visible=d<202;twigs.visible=winter66&&d<124;bare66.visible=d>=202&&d<430;m.color.copy(leaf.color);if(winter66){sprays.visible=false;distant.visible=d>=172&&d<430}}
parkLOD();const oldFoliage47=foliage;foliage=()=>{parkLOD();oldFoliage47()}
}

const grove63=[[-354.5, 116.09, 23.4], [-390.5, 76.05, 23.1], [-381.5, 105.17, 22.8], [-372.5, 87.88, 22.3], [-381.5, 79.69, 21.8], [-346.5, 90.61, 21.2], [-387.5, 84.24, 21.5], [-353.5, 63.31, 21.2], [-347.5, 114.27, 20.5], [-392.5, 92.43, 20.0], [-383.5, 72.41, 19.8], [-365.5, 91.52, 19.3], [-367.5, 82.42, 19.1], [-352.5, 108.81, 19.5], [-354.5, 91.52, 18.9], [-392.5,65.93,19.2], [-379.5, 58.76, 18.2], [-360.5, 69.68, 18.8], [-339.5, 88.79, 18.5], [-376.5, 74.23, 18.2], [-386.5, 99.71, 18.5], [-363.5, 61.49, 18.2], [-391.5, 106.99, 17.5], [-353.5, 71.5, 17.7], [-372.5, 95.16, 18.0], [-382.5, 112.45, 17.2], [-337.5, 68.77, 15.8], [-346.5, 65.13, 15.3], [-367.5, 71.5, 14.8], [-345.5, 83.33, 12.6], [-372.5, 63.31, 12.5], [-336.5, 78.78, 12.1], [-386.5, 56.94, 12.1], [-336.5, 103.35, 11.7], [-392.5, 114.27, 10.9], [-358.5, 85.15, 10.7], [-362.5, 112.45, 10.5]]

{
 let seed=381234
 const rand63=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pos=[],uv=[],ix=[],sprigs=[],crowns63=[]
 const thick66=[],tips66=[]
function limb(a,b,r,s,n=5){
 if(s<.024&&r<.17&&s>.009)tips66.push([a,b,s])
 if(r>=.088)for(let f=0;f<6*n;f++)thick66.push(ix.length+f)
 
  const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(.62,0,.81)).normalize(),v=axis.clone().cross(u)
  const k=pos.length/3,stop=a.distanceTo(b)
  for(let i=0;i<=n;i++){
    const t=i/n*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
    pos.push(...a.clone().addScaledVector(d,r).toArray(),...b.clone().addScaledVector(d,s).toArray())
    uv.push(i/n,0,i/n,stop/Math.max(1.7,r*6))
    const j=k+2*i
    if(i)ix.push(j-2,j,j+1,j-2,j+1,j-1)
  }
 }
 for(const [x,z,h] of grove63){
    const root=quay12(x,z);root.y=floor(root.x,root.z)-.145
    const a=rand63()*tau,r=.0142*h+.036,tone=[0x658130,0x597928,0x789244,0x54752e][Math.floor(rand63()*4)]
    const at=(d,k,l)=>root.clone().add(V(d*Math.sin(l),h*k,d*Math.cos(l)))
    for(let i=0;i<5;i++){
      const end=at(.65+.4*rand63(),0,a+i*tau/5)
      end.y=floor(end.x,end.z)-.084;limb(at(0,.026,0),end,r*.56,.045,4)
    }
    let prev=root
    for(let j=0;j<6;j++){
      const t=.137+j*.143,p=at(t*(.4+rand63()*.37),t,a+j*.42)
      limb(prev.clone().lerp(p,-.04),p,r*(j?1-.141*j:1.32),r*(.88-.145*j),j<2?8:6)
      if(j>=1)for(let k=0;k<3;k++){
        const d=h*(.166+.08*rand63())*(1.-.49*T.MathUtils.smoothstep(t,.5,.9)),l=a+2.39*j+2.09*k+rand63()*.5
        const elbow=at(.46*d,t+.055,l+.18),tip=at(d,t+.081+.053*rand63(),l)
        limb(p,elbow,r*(1.-t)*.62,r*.197)
        limb(elbow,tip,r*.23,.021,4)
        const center=elbow.clone().lerp(tip,.63)
        crowns63.push([center,h*.122,tone])
        for(let q=0;q<7;q++){
          const phi=rand63()*tau,rho=h*.091*rand63()
          const m=center.clone().add(V(Math.cos(phi)*rho,(rand63()-.29)*h*.111,Math.sin(phi)*rho))
          sprigs.push([m,h*(.154+rand63()*.079),rand63()*tau,rand63()*Math.PI,tone,.63+.44*t+.229*rand63()])
        }
      }
      prev=p
    }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 const trunks63=new T.Mesh(g,bark);trunks63.castShadow=trunks63.receiveShadow=true;scene.add(trunks63)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
 const material=spray.clone();material.alphaTest=.363;material.map=sprayMap63
 material.onBeforeCompile=s=>{
   Object.assign(s.uniforms,U,{snow63:U.snow})
   s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=min(.054,breeze*.005)*sin(elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14+position.y*1.6);')
   s.fragmentShader='uniform float snow63;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),snow63*.65);')
 }
 const leaves63=new T.InstancedMesh(blade,material,sprigs.length)
 sprigs.forEach(([p,s,a,b,tone,t],i)=>{
    instance(leaves63,i,p.x,p.y,p.z,s,s,1,a,b)
    leaves63.setColorAt(i,C(tone).multiplyScalar(t))})
 leaves63.receiveShadow=leaves63.castShadow=true;scene.add(leaves63)
 const far=new T.InstancedMesh(crownG,leaf,crowns63.length)
 crowns63.forEach(([p,s,tone],i)=>{
   instance(far,i,p.x,p.y,p.z,s*.89,s*1.07,s*.89,i*2.39,i*1.78);far.setColorAt(i,C(tone))})
 scene.add(far)
 const center=quay12(-364,85)
 const update63=()=>{const d=cam.position.distanceTo(center);leaves63.visible=d<91;far.visible=d>=91&&d<430;trunks63.visible=d<174;twigs.visible=winter66&&d<124;bare66.visible=d>=174&&d<430;material.color.copy(leaf.color);if(winter66){leaves63.visible=false;far.visible=d>=150&&d<430}}
 update63();const old=foliage;foliage=()=>{update63();old()}
}

const grove64=[[-402,65.43,24.2],[-396,65.43,22.1],[-399.75,70.92,21.5],[-394.5,76.41,20.7],[-405.75,61.16,18],[-380.25,62.38,17.5],[-388.5,71.53,18.3],[-405,73.36,17.3],[-396,57.5,16.4],[-412.5,71.53,12.5],[-412.5,65.43,11.7],[-386.25,60.55,9.7],[-402.77,50.35,8.6]]
{
let seed=934724
 const rand64=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pos=[],uv=[],ix=[],sprigs=[],crowns64=[]
 const thick66=[],tips66=[]
function limb(a,b,r,s,n=5){
 if(s<.024&&r<.17&&s>.009)tips66.push([a,b,s])
 if(r>=.088)for(let f=0;f<6*n;f++)thick66.push(ix.length+f)
 
  const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(.62,0,.81)).normalize(),v=axis.clone().cross(u)
  const k=pos.length/3,stop=a.distanceTo(b)
  for(let i=0;i<=n;i++){
    const t=i/n*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
    pos.push(...a.clone().addScaledVector(d,r).toArray(),...b.clone().addScaledVector(d,s).toArray())
    uv.push(i/n,0,i/n,stop/Math.max(1.7,r*6))
    const j=k+2*i
    if(i)ix.push(j-2,j,j+1,j-2,j+1,j-1)
  }
 }
 for(const [x,z,h] of grove64){
    const root=quay12(x,z);root.y=floor(root.x,root.z)-.145
    const skew=rand64()*.87+.28,baseH=.081+.112*rand64(),branchPhase=rand64()*1.14,reach=.792+.421*rand64(),curl=rand64()-.48,twist=.26+.53*rand64(),a=rand64()*tau,r=(.0142*h+.036)*(.78+.46*rand64()),tone=[0x658130,0x597928,0x789244,0x54752e][Math.floor(rand64()*4)]
    const at=(d,k,l)=>root.clone().add(V(d*Math.sin(l),h*k,d*Math.cos(l)))
    for(let i=0;i<5;i++){
      const end=at(.65+.4*rand64(),0,a+i*tau/5)
      end.y=floor(end.x,end.z)-.084;limb(at(0,.026,0),end,r*.56,.045,4)
    }
    let prev=root
    for(let j=0;j<6;j++){
      const t=baseH+(j+(j>0&&j<5?(rand64()-.5)*.49:0))*(.842-baseH)/5,p=at(.16*skew+t*skew*1.315+.233*Math.sin(j*1.7),t,a+j*curl+.15*Math.sin(j))
      limb(prev.clone().lerp(p,-.04),p,r*(j?1-.141*j:1.32),r*(.88-.145*j),j<2?8:6)
      if(j>=1||baseH>.145)for(let k=0;k<(j?3:1);k++){
        const d=h*reach*(.119+.15*rand64())*(1.-.49*T.MathUtils.smoothstep(t,.5,.9)),l=a+branchPhase+2.39*j+2.09*k+rand64()*.83
        const elbow=at((.38+.25*rand64())*d,t+.022+rand64()*.092,l+.2*curl),tip=at(d,t+.051+.117*rand64(),l+twist*.42)
        limb(p,elbow,r*(1.-t)*.62,r*.197)
        limb(elbow,tip,r*.23,.021,4)
        const center=elbow.clone().lerp(tip,.63)
        crowns64.push([center,h*.122,tone])
        for(let q=0;q<7;q++){
          const phi=rand64()*tau,rho=h*.091*rand64()
          const m=center.clone().add(V(Math.cos(phi)*rho,(rand64()-.29)*h*.111,Math.sin(phi)*rho))
          sprigs.push([m,h*(.154+rand64()*.079),rand64()*tau,rand64()*Math.PI,tone,.63+.44*t+.229*rand64()])
        }
      }
      prev=p
    }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 const trunks64=new T.Mesh(g,bark);trunks64.castShadow=trunks64.receiveShadow=true;scene.add(trunks64)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
 const material=spray.clone();material.alphaTest=.363;material.map=sprayMap63
 material.onBeforeCompile=s=>{
   Object.assign(s.uniforms,U,{snow63:U.snow})
   s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=min(.054,breeze*.005)*sin(elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14+position.y*1.6);')
   s.fragmentShader='uniform float snow63;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),snow63*.65);')
 }
 const leaves64=new T.InstancedMesh(blade,material,sprigs.length)
 sprigs.forEach(([p,s,a,b,tone,t],i)=>{
    instance(leaves64,i,p.x,p.y,p.z,s,s,1,a,b)
    leaves64.setColorAt(i,C(tone).multiplyScalar(t))})
 leaves64.receiveShadow=leaves64.castShadow=true;scene.add(leaves64)
 const far=new T.InstancedMesh(crownG,leaf,crowns64.length)
 crowns64.forEach(([p,s,tone],i)=>{
   instance(far,i,p.x,p.y,p.z,s*.89,s*1.07,s*.89,i*2.39,i*1.78);far.setColorAt(i,C(tone))})
 scene.add(far)
 const center=quay12(-392,65)
 const update63=()=>{const d=cam.position.distanceTo(center);leaves64.visible=d<76;far.visible=d>=76&&d<430;trunks64.visible=d<174;twigs.visible=winter66&&d<124;bare66.visible=d>=174&&d<430;material.color.copy(leaf.color);if(winter66){leaves64.visible=false;far.visible=d>=150&&d<430}}
 update63();const old=foliage;foliage=()=>{update63();old()}
}

const grove65=[[-418.8,59.72,20.3],[-422.26,40.5,21.8],[-425.86,72.4,28.2],[-430.5,79,28],[-432.57,62.2,28],[-436,74,28.3],[-441.79,57.23,28.7],[-442.68,38.44,30.5],[-451.22,28.05,28.3],[-452.72,57.38,26.5],[-452.1,72.3,25.5],[-457.36,31.72,27.3],[-457.12,46.85,28.2],[-462.15,61.76,21.9],[-437.69,43.46,8.74],[-432.22,37.28,7.19],[-425.97,47.94,5.23],[-453.55,42.57,6.17]]
{
let seed=35612890
 const rand65=()=>((seed=Math.imul(seed,1665525)+1013904223>>>0)/4294967296)
 const pos=[],uv=[],ix=[],sprigs=[],crowns65=[]
 const thick66=[],tips66=[]
function limb(a,b,r,s,n=5){
 if(s<.024&&r<.17&&s>.009)tips66.push([a,b,s])
 if(r>=.088)for(let f=0;f<6*n;f++)thick66.push(ix.length+f)
 
  const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(.62,0,.81)).normalize(),v=axis.clone().cross(u)
  const k=pos.length/3,stop=a.distanceTo(b)
  for(let i=0;i<=n;i++){
    const t=i/n*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
    pos.push(...a.clone().addScaledVector(d,r).toArray(),...b.clone().addScaledVector(d,s).toArray())
    uv.push(i/n,0,i/n,stop/Math.max(1.7,r*6))
    const j=k+2*i
    if(i)ix.push(j-2,j,j+1,j-2,j+1,j-1)
  }
 }
 for(const [x,z,h] of grove65){
    const root=quay12(x,z);root.y=floor(root.x,root.z)-.145
    const skew=rand65()*.87+.28,baseH=.081+.112*rand65(),branchPhase=rand65()*1.14,reach=.792+.421*rand65(),curl=rand65()-.48,twist=.26+.53*rand65(),a=rand65()*tau,r=(.0142*h+.036)*(.78+.46*rand65()),tone=[0x658130,0x597928,0x789244,0x54752e][Math.floor(rand65()*4)]
    const at=(d,k,l)=>root.clone().add(V(d*Math.sin(l),h*k,d*Math.cos(l)))
    for(let i=0;i<5;i++){
      const end=at(.65+.4*rand65(),0,a+i*tau/5)
      end.y=floor(end.x,end.z)-.084;limb(at(0,.026,0),end,r*.56,.045,4)
    }
    let prev=root
    for(let j=0;j<6;j++){
      const t=baseH+(j+(j>0&&j<5?(rand65()-.5)*.49:0))*(.842-baseH)/5,p=at(.16*skew+t*skew*1.315+.233*Math.sin(j*1.7),t,a+j*curl+.15*Math.sin(j))
      limb(prev.clone().lerp(p,-.04),p,r*(j?1-.141*j:1.32),r*(.88-.145*j),j<2?8:6)
      if(j>=1||baseH>.145)for(let k=0;k<(j?3:1);k++){
        const d=h*reach*(.119+.15*rand65())*(1.-.49*T.MathUtils.smoothstep(t,.5,.9)),l=a+branchPhase+2.39*j+2.09*k+rand65()*.83
        const elbow=at((.38+.25*rand65())*d,t+.022+rand65()*.092,l+.2*curl),tip=at(d,t+.051+.117*rand65(),l+twist*.42)
        limb(p,elbow,r*(1.-t)*.62,r*.197)
        limb(elbow,tip,r*.23,.021,4)
        const center=elbow.clone().lerp(tip,.63)
        crowns65.push([center,h*.109,tone])
        for(let q=0;q<6;q++){
          const phi=rand65()*tau,rho=h*.083*rand65()
          const m=center.clone().add(V(Math.cos(phi)*rho,(rand65()-.29)*h*.111,Math.sin(phi)*rho))
          sprigs.push([m,h*(.154+rand65()*.079),rand65()*tau,rand65()*Math.PI,tone,.63+.44*t+.229*rand65()])
        }
      }
      prev=p
    }
 }
 for(const [x,z,r] of [[-437.23,43,3.5],[-427.58,43.88,2.15],[-432.38,37.61,2.79],[-446.18,65.6,2.53],[-452.83,42.78,2.13]]){
   for(let i=0;i<36;i++){
      const a=rand65()*tau,d=r*rand65()
      const X=x+d*Math.cos(a),Z=z+d*Math.sin(a),q=quay12(X,Z)
      if(terrain65(-X,Z)[0]<1.46)continue
      q.y=floor(q.x,q.z)+.058
      const t=rand65()*.48+.225
      const tip=q.clone().add(V(.19*Math.sin(a),t,.18*Math.cos(a)))
      limb(q.clone().add(V(0,-.17,0)),tip,.015,.006,3)
      for(let j=0;j<3;j++)sprigs.push([tip,t*1.93,rand65()*tau,rand65()*2.2,0x697b29,.41+.45*rand65()])
   }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 const trunks65=new T.Mesh(g,bark);trunks65.castShadow=trunks65.receiveShadow=true;scene.add(trunks65)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
 const material=spray.clone();material.alphaTest=.363;material.map=sprayMap63
 material.onBeforeCompile=s=>{
   Object.assign(s.uniforms,U,{snow63:U.snow})
   s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=min(.054,breeze*.005)*sin(elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14+position.y*1.6);')
   s.fragmentShader='uniform float snow63;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),snow63*.65);')
 }
 const leaves65=new T.InstancedMesh(blade,material,sprigs.length)
 sprigs.forEach(([p,s,a,b,tone,t],i)=>{
    instance(leaves65,i,p.x,p.y,p.z,s,s,1,a,b)
    leaves65.setColorAt(i,C(tone).multiplyScalar(t))})
 leaves65.receiveShadow=leaves65.castShadow=true;scene.add(leaves65)
 const far=new T.InstancedMesh(crownG,leaf,crowns65.length)
 crowns65.forEach(([p,s,tone],i)=>{
   instance(far,i,p.x,p.y,p.z,s*.89,s*1.07,s*.89,i*2.39,i*1.78);far.setColorAt(i,C(tone))})
 scene.add(far)
 const center=quay12(-440,52)
 const update63=()=>{const d=cam.position.distanceTo(center);leaves65.visible=d<76;far.visible=d>=76&&d<430;trunks65.visible=d<174;twigs.visible=winter66&&d<124;bare66.visible=d>=174&&d<430;material.color.copy(leaf.color);if(winter66){leaves65.visible=false;far.visible=d>=150&&d<430}}
 update63();const old=foliage;foliage=()=>{update63();old()}
}

const grove66=[[-479.65,46.84,28.6],[-483.1,62.12,26.9],[-486.21,44.57,28.7],[-486.88,9.98,14],[-489.78,49.05,27.5],[-495.69,5.59,14.2],[-496.03,12.41,19.2],[-496.36,26.03,18.4],[-502.71,31.24,15.4],[-505.02,47.11,19.5],[-510.52,-3.76,12.8],[-511.5,62.03,28.7],[-514.38,21.88,20.7],[-517.01,-2.61,19.7],[-520.26,46.61,22.5],[-498.5,39.3,7.87],[-505.39,23.88,7.47],[-509.31,38.67,6.11]]
{
let seed=8394816
 const rand66=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pos=[],uv=[],ix=[],sprigs=[],crowns66=[]
 const thick66=[],tips66=[]
function limb(a,b,r,s,n=5){
 if(s<.024&&r<.17&&s>.009)tips66.push([a,b,s])
 if(r>=.088)for(let f=0;f<6*n;f++)thick66.push(ix.length+f)
 
  const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(.62,0,.81)).normalize(),v=axis.clone().cross(u)
  const k=pos.length/3,stop=a.distanceTo(b)
  for(let i=0;i<=n;i++){
    const t=i/n*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
    pos.push(...a.clone().addScaledVector(d,r).toArray(),...b.clone().addScaledVector(d,s).toArray())
    uv.push(i/n,0,i/n,stop/Math.max(1.7,r*6))
    const j=k+2*i
    if(i)ix.push(j-2,j,j+1,j-2,j+1,j-1)
  }
 }
 for(const [x,z,h] of grove66){
    const root=quay12(x,z);root.y=floor(root.x,root.z)-.145
    const skew=rand66()*.87+.28,baseH=.081+.112*rand66(),branchPhase=rand66()*1.14,reach=.792+.421*rand66(),curl=rand66()-.48,twist=.26+.53*rand66(),a=rand66()*tau,r=(.0142*h+.036)*(.78+.46*rand66()),tone=[0x668130,0x597928,0x789244,0x54752e][Math.floor(rand66()*4)]
    const at=(d,k,l)=>root.clone().add(V(d*Math.sin(l),h*k,d*Math.cos(l)))
    for(let i=0;i<5;i++){
      const end=at(.66+.4*rand66(),0,a+i*tau/5)
      end.y=floor(end.x,end.z)-.084;limb(at(0,.026,0),end,r*.56,.045,4)
    }
    let prev=root
    for(let j=0;j<6;j++){
      const t=baseH+(j+(j>0&&j<5?(rand66()-.5)*.49:0))*(.842-baseH)/5,p=at(.16*skew+t*skew*1.315+.233*Math.sin(j*1.7),t,a+j*curl+.15*Math.sin(j))
      limb(prev.clone().lerp(p,-.04),p,r*(j?1-.141*j:1.32),r*(.88-.145*j),j<2?8:6)
      if(j>=1||baseH>.145)for(let k=0;k<(j?3:1);k++){
        const d=h*reach*(.119+.15*rand66())*(1.-.49*T.MathUtils.smoothstep(t,.5,.9)),l=a+branchPhase+2.39*j+2.09*k+rand66()*.83
        const elbow=at((.38+.25*rand66())*d,t+.022+rand66()*.092,l+.2*curl),tip=at(d,t+.051+.117*rand66(),l+twist*.42)
        limb(p,elbow,r*(1.-t)*.62,r*.197)
        limb(elbow,tip,r*.23,.021,4)
        const center=elbow.clone().lerp(tip,.63)
        crowns66.push([center,h*.109,tone])
        for(let q=0;q<5;q++){
          const phi=rand66()*tau,rho=h*.083*rand66()
          const m=center.clone().add(V(Math.cos(phi)*rho,(rand66()-.29)*h*.111,Math.sin(phi)*rho))
          sprigs.push([m,h*(.154+rand66()*.079),rand66()*tau,rand66()*Math.PI,tone,.63+.44*t+.229*rand66()])
        }
      }
      prev=p
    }
 }
 for(const [x,z,r] of [[-509.41,38.64,2.62],[-504.77,23.74,2.47],[-487.13,9.97,1.95],[-499.4,48.51,2.94],[-506.13,45.83,1.41],[-490.72,48.32,2.91],[-480.96,41.71,1.95]]){
   for(let i=0;i<36;i++){
      const a=rand66()*tau,d=r*rand66()
      const X=x+d*Math.cos(a),Z=z+d*Math.sin(a),q=quay12(X,Z)
      if(terrain66(-X,Z)[0]<1.46)continue
      q.y=flowerHeight66(-X,Z)+.058
      const t=rand66()*.48+.225
      const tip=q.clone().add(V(.19*Math.sin(a),t,.18*Math.cos(a)))
      limb(q.clone().add(V(0,-.17,0)),tip,.015,.006,3)
      for(let j=0;j<3;j++)sprigs.push([tip,t*1.93,rand66()*tau,rand66()*2.2,0x697b29,.41+.45*rand66()])
   }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 const trunks66=new T.Mesh(g,bark);trunks66.castShadow=trunks66.receiveShadow=true;scene.add(trunks66)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
 const material=spray.clone();material.alphaTest=.363;material.map=sprayMap63
 material.onBeforeCompile=s=>{
   Object.assign(s.uniforms,U,{snow63:U.snow})
   s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=min(.054,breeze*.005)*sin(elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14+position.y*1.6);')
   s.fragmentShader='uniform float snow63;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),snow63*.66);')
 }
 const leaves66=new T.InstancedMesh(blade,material,sprigs.length)
 sprigs.forEach(([p,s,a,b,tone,t],i)=>{
    instance(leaves66,i,p.x,p.y,p.z,s,s,1,a,b)
    leaves66.setColorAt(i,C(tone).multiplyScalar(t))})
 leaves66.receiveShadow=leaves66.castShadow=true;scene.add(leaves66)
 const far=new T.InstancedMesh(crownG,leaf,crowns66.length)
 crowns66.forEach(([p,s,tone],i)=>{
   instance(far,i,p.x,p.y,p.z,s*.89,s*1.07,s*.89,i*2.39,i*1.78);far.setColorAt(i,C(tone))})
 scene.add(far)
 const center=quay12(-485,29)
 const update63=()=>{const d=cam.position.distanceTo(center);leaves66.visible=d<76;far.visible=d>=76&&d<430;trunks66.visible=d<174;twigs.visible=winter66&&d<124;bare66.visible=d>=174&&d<430;material.color.copy(leaf.color);if(winter66){leaves66.visible=false;far.visible=d>=150&&d<430}}
 update63();const old=foliage;foliage=()=>{update63();old()}
}

{
 let seed=76243
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const draw66=()=>{
  const pos=[],rgb=[]
  function tri(a,b,c,col){
   for(const p of [a,b,c]){pos.push(...p);rgb.push(...col)}
  }
  const green=[.061,.158,.016],leaf66=[.081,.218,.019],white66=[.996,.922,.882],gold=[.936,.626,.063]
  tri([-.004,-.05,0],[.005,-.05,0],[.008,.144,0],green)
  tri([0,-.045,.004],[0,-.045,-.004],[.008,.144,0],green)
  for(let i=0;i<6;i++){
    const a=tau*i/6,P=(r,h,angle)=>[.008+Math.cos(angle)*r,h,Math.sin(angle)*r]
    const base=P(.001,.144,a),left=P(.018,.147,a-.56),right=P(.018,.147,a+.56),tip=P(.025,.149,a)
    tri(base,left,right,white66);tri(left,tip,right,white66)
    tri(P(0,.15,a),P(.007,.147,a-.57),P(.007,.147,a+.57),gold)
    if(i%2===0)for(let f of [-1,0,1])tri(P(.002,.079,a),P(.047,.094,a+f*.42-.28),P(.058,.093,a+f*.42+.21),leaf66)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals()
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const plants=[]
  for(let j=0;j<175;j++){
   const s=454+rand()*53,z=47.26-.582*(s-451.19)+(rand()>.32?1:-1)*(2.65+rand()*6.65)
   for(let i=0;i<35;i++){
    const angle=rand()*tau,d=Math.sqrt(rand())*(.87+rand()*1.74),a=s+d*Math.cos(angle),b=z+d*Math.sin(angle)
    if(terrain66(a,b)[0]<1.16||b<2.1)continue
    const p=quay12(-a,b);p.y=flowerHeight66(a,b)
    plants.push([p,.73+.56*rand()])
   }
  }
  const mesh=new T.InstancedMesh(g,mat,plants.length)
  plants.forEach(([p,scale],i)=>{instance(mesh,i,p.x,p.y,p.z,scale,scale,scale,tau*rand(),.58*rand()-.29)})
  mesh.name='Gamleparken · vitsippor';mesh.receiveShadow=true;scene.add(mesh);return mesh
 }
 let bed66
 const mid=quay12(-481,30),old66=foliage
 foliage=()=>{
   old66()
   const show=$('season').selectedIndex===3&&U.snow.value<.1&&mid.distanceTo(cam.position)<68
   if(show&&!bed66)bed66=draw66()
   if(bed66)bed66.visible=show
 }
}

const grove67=[[-527.82,-10.02,17.9],[-526.12,-6.33,20.5],[-528.8,20.11,18.6],[-532.43,-13.57,20.1],[-533.53,-8.38,19.8],[-534.2,19.04,18.6],[-535.61,43.11,27.4],[-541.8,-20.71,13.6],[-541.37,10.48,11.1],[-545.51,-24.12,13.9],[-548.23,3.51,22.5],[-547.21,37.22,26.8],[-556.22,5.47,25.4],[-560.12,-30.44,16.1],[-560.19,21.13,27.4],[-565.24,.85,25.9],[-570.07,-28.24,18],[-570.36,41.28,26.2],[-571.58,29.83,27.6]]
{
let seed=827639
 const rand67=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pos=[],uv=[],ix=[],sprigs=[],crowns67=[]
 const thick66=[],tips66=[]
function limb(a,b,r,s,n=5){
 if(s<.024&&r<.17&&s>.009)tips66.push([a,b,s])
 if(r>=.088)for(let f=0;f<6*n;f++)thick66.push(ix.length+f)
 
  const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(.62,0,.81)).normalize(),v=axis.clone().cross(u)
  const k=pos.length/3,stop=a.distanceTo(b)
  for(let i=0;i<=n;i++){
    const t=i/n*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
    pos.push(...a.clone().addScaledVector(d,r).toArray(),...b.clone().addScaledVector(d,s).toArray())
    uv.push(i/n,0,i/n,stop/Math.max(1.7,r*6))
    const j=k+2*i
    if(i)ix.push(j-2,j,j+1,j-2,j+1,j-1)
  }
 }
 for(const [x,z,h] of grove67){
    const root=quay12(x,z);root.y=floor(root.x,root.z)-.145
    const skew=rand67()*.87+.28,baseH=.081+.112*rand67(),branchPhase=rand67()*1.14,reach=.792+.421*rand67(),curl=rand67()-.48,twist=.26+.53*rand67(),a=rand67()*tau,r=(.0142*h+.036)*(.78+.46*rand67()),tone=[0x668130,0x597928,0x789244,0x54752e][Math.floor(rand67()*4)]
    const at=(d,k,l)=>root.clone().add(V(d*Math.sin(l),h*k,d*Math.cos(l)))
    for(let i=0;i<5;i++){
      const end=at(.66+.4*rand67(),0,a+i*tau/5)
      end.y=floor(end.x,end.z)-.084;limb(at(0,.026,0),end,r*.56,.045,4)
    }
    let prev=root
    for(let j=0;j<6;j++){
      const t=baseH+(j+(j>0&&j<5?(rand67()-.5)*.49:0))*(.842-baseH)/5,p=at(.16*skew+t*skew*1.315+.233*Math.sin(j*1.7),t,a+j*curl+.15*Math.sin(j))
      limb(prev.clone().lerp(p,-.04),p,r*(j?1-.141*j:1.32),r*(.88-.145*j),j<2?8:6)
      if(j>=1||baseH>.145)for(let k=0;k<(j?3:1);k++){
        const d=h*reach*(.119+.15*rand67())*(1.-.49*T.MathUtils.smoothstep(t,.5,.9)),l=a+branchPhase+2.39*j+2.09*k+rand67()*.83
        const elbow=at((.38+.25*rand67())*d,t+.022+rand67()*.092,l+.2*curl),tip=at(d,t+.051+.117*rand67(),l+twist*.42)
        limb(p,elbow,r*(1.-t)*.62,r*.197)
        limb(elbow,tip,r*.23,.021,4)
        const center=elbow.clone().lerp(tip,.63)
        crowns67.push([center,h*.109,tone])
        for(let q=0;q<5;q++){
          const phi=rand67()*tau,rho=h*.083*rand67()
          const m=center.clone().add(V(Math.cos(phi)*rho,(rand67()-.29)*h*.111,Math.sin(phi)*rho))
          sprigs.push([m,h*(.154+rand67()*.079),rand67()*tau,rand67()*Math.PI,tone,.63+.44*t+.229*rand67()])
        }
      }
      prev=p
    }
 }
 for(const [x,z,r] of [[-533.25,-3.13,1.42],[-527.02,-8.64,1.63],[-540.12,2.97,1.68],[-531.97,21.74,2.94],[-546.13,11.83,1.41],[-550.72,16.32,2.91],[-560.96,33.71,1.95]]){
   for(let i=0;i<36;i++){
      const a=rand67()*tau,d=r*rand67()
      const X=x+d*Math.cos(a),Z=z+d*Math.sin(a),q=quay12(X,Z)
      if(terrain67(-X,Z)[0]<1.46)continue
      q.y=flowerHeight67(-X,Z)+.058
      const t=rand67()*.48+.225
      const tip=q.clone().add(V(.19*Math.sin(a),t,.18*Math.cos(a)))
      limb(q.clone().add(V(0,-.17,0)),tip,.015,.006,3)
      for(let j=0;j<3;j++)sprigs.push([tip,t*1.93,rand67()*tau,rand67()*2.2,0x697b29,.41+.45*rand67()])
   }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 const trunks67=new T.Mesh(g,bark);trunks67.castShadow=trunks67.receiveShadow=true;scene.add(trunks67)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
 const material=spray.clone();material.alphaTest=.363;material.map=sprayMap63
 material.onBeforeCompile=s=>{
   Object.assign(s.uniforms,U,{snow63:U.snow})
   s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=min(.054,breeze*.005)*sin(elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14+position.y*1.6);')
   s.fragmentShader='uniform float snow63;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),snow63*.66);')
 }
 const leaves67=new T.InstancedMesh(blade,material,sprigs.length)
 sprigs.forEach(([p,s,a,b,tone,t],i)=>{
    instance(leaves67,i,p.x,p.y,p.z,s,s,1,a,b)
    leaves67.setColorAt(i,C(tone).multiplyScalar(t))})
 leaves67.receiveShadow=leaves67.castShadow=true;scene.add(leaves67)
 const far=new T.InstancedMesh(crownG,leaf,crowns67.length)
 crowns67.forEach(([p,s,tone],i)=>{
   instance(far,i,p.x,p.y,p.z,s*.89,s*1.07,s*.89,i*2.39,i*1.78);far.setColorAt(i,C(tone))})
 scene.add(far)
 const center=quay12(-542,1)
 const update63=()=>{const d=cam.position.distanceTo(center);leaves67.visible=d<76;far.visible=d>=76&&d<430;trunks67.visible=d<174;twigs.visible=winter66&&d<124;bare66.visible=d>=174&&d<430;material.color.copy(leaf.color);if(winter66){leaves67.visible=false;far.visible=d>=150&&d<430}}
 update63();const old=foliage;foliage=()=>{update63();old()}
}
const grove68=[[-581.82,-45.14,22.2],[-584.99,-37.53,24.7],[-588.43,-28.32,21.7],[-592.24,-52.46,16.1],[-597.11,-19.58,28.6],[-603.35,-34.04,25.9],[-610.21,-53.01,20.5],[-612.59,-68.24,8.1],[-613.56,-31.44,26],[-615.57,-58.72,21.4],[-615.83,-24.29,27.3],[-616.22,-40.83,15.2],[-617.21,-53.56,21.2],[-623.73,-66.14,15],[-629.51,-61.32,25.2],[-633.44,-41.55,24.1],[-635.13,-60.45,24.9],[-636.12,-14.47,22.6],[-637.11,-89.63,12.2],[-644.01,-76.31,20.2],[-644.67,-32.37,25.2],[-647.23,-69.71,22],[-648.89,-60.11,24],[-651.39,-87.56,15.3],[-652.05,-41.16,26],[-655.3,-73.14,22.3],[-656.01,-54.22,24.4]]
for(let zone=0;zone<2;zone++){
let seed=9324159+zone*23
 const rand68=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pos=[],uv=[],ix=[],sprigs=[],crowns68=[]
 const thick66=[],tips66=[]
function limb(a,b,r,s,n=5){
 if(s<.024&&r<.098&&s>.009)tips66.push([a,b,s])
 if(r>=.088)for(let f=0;f<6*n;f++)thick66.push(ix.length+f)
 
  const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(.62,0,.81)).normalize(),v=axis.clone().cross(u)
  const k=pos.length/3,stop=a.distanceTo(b)
  for(let i=0;i<=n;i++){
    const t=i/n*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
    pos.push(...a.clone().addScaledVector(d,r).toArray(),...b.clone().addScaledVector(d,s).toArray())
    uv.push(i/n,0,i/n,stop/Math.max(1.7,r*6))
    const j=k+2*i
    if(i)ix.push(j-2,j,j+1,j-2,j+1,j-1)
  }
 }
 for(const [x,z,h] of grove68){
    if((x< -620?1:0)!==zone)continue
    const root=quay12(x,z);root.y=floor(root.x,root.z)-.145
    const skew=rand68()*.87+.28,baseH=.081+.112*rand68(),branchPhase=rand68()*1.14,reach=.792+.421*rand68(),curl=rand68()-.48,twist=.26+.53*rand68(),a=rand68()*tau,r=(.0142*h+.036)*(.78+.46*rand68()),tone=[0x668130,0x597928,0x789244,0x54752e][Math.floor(rand68()*4)]
    const at=(d,k,l)=>root.clone().add(V(d*Math.sin(l),h*k,d*Math.cos(l)))
    for(let i=0;i<5;i++){
      const end=at(.66+.4*rand68(),0,a+i*tau/5)
      end.y=floor(end.x,end.z)-.084;limb(at(0,.026,0),end,r*.56,.045,4)
    }
    let prev=root
    for(let j=0;j<6;j++){
      const t=baseH+(j+(j>0&&j<5?(rand68()-.5)*.49:0))*(.842-baseH)/5,p=at(.16*skew+t*skew*1.315+.233*Math.sin(j*1.7),t,a+j*curl+.15*Math.sin(j))
      limb(prev.clone().lerp(p,-.04),p,r*(j?1-.141*j:1.32),r*(.88-.145*j),j<2?8:6)
      if(j>=1||baseH>.145)for(let k=0;k<(j?3:1);k++){
        const d=h*reach*(.119+.15*rand68())*(1.-.49*T.MathUtils.smoothstep(t,.5,.9)),l=a+branchPhase+2.39*j+2.09*k+rand68()*.83
        const elbow=at((.38+.25*rand68())*d,t+.022+rand68()*.092,l+.2*curl),tip=at(d,t+.051+.117*rand68(),l+twist*.42)
        limb(p,elbow,r*(1.-t)*.62,r*.197)
        limb(elbow,tip,r*.23,.021,4)
        const center=elbow.clone().lerp(tip,.63)
        crowns68.push([center,h*.109,tone])
        for(let q=0;q<4;q++){
          const phi=rand68()*tau,rho=h*.083*rand68()
          const m=center.clone().add(V(Math.cos(phi)*rho,(rand68()-.29)*h*.111,Math.sin(phi)*rho))
          sprigs.push([m,h*(.154+rand68()*.079),rand68()*tau,rand68()*Math.PI,tone,.63+.44*t+.229*rand68()])
        }
      }
      prev=p
    }
 }
 for(const [x,z,r] of [[-588.04,-46.98,1.85],[-579.52,-41.86,2.77],[-567.88,-33.95,1.84],[-613.08,-68.48,1.76],[-621.26,-63.86,2.05],[-625.56,-66.44,2.32],[-633.58,-46.71,3.25],[-647.21,-86.34,1.91]]){
   if((x< -620?1:0)!==zone)continue
   for(let i=0;i<30;i++){
      const a=rand68()*tau,d=r*rand68()
      const X=x+d*Math.cos(a),Z=z+d*Math.sin(a),q=quay12(X,Z)
      if(terrain68(-X,Z)[0]<1.46)continue
      q.y=flowerHeight68(-X,Z)+.058
      const t=rand68()*.48+.225
      const tip=q.clone().add(V(.19*Math.sin(a),t,.18*Math.cos(a)))
      limb(q.clone().add(V(0,-.17,0)),tip,.015,.006,3)
      for(let j=0;j<3;j++)sprigs.push([tip,t*1.93,rand68()*tau,rand68()*2.2,0x697b29,.41+.45*rand68()])
   }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 const trunks68=new T.Mesh(g,bark);trunks68.castShadow=trunks68.receiveShadow=true;scene.add(trunks68)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
 const material=spray.clone();material.alphaTest=.363;material.map=sprayMap63
 material.onBeforeCompile=s=>{
   Object.assign(s.uniforms,U,{snow63:U.snow})
   s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=min(.054,breeze*.005)*sin(elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14+position.y*1.6);')
   s.fragmentShader='uniform float snow63;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),snow63*.66);')
 }
 const leaves68=new T.InstancedMesh(blade,material,sprigs.length)
 sprigs.forEach(([p,s,a,b,tone,t],i)=>{
    instance(leaves68,i,p.x,p.y,p.z,s,s,1,a,b)
    leaves68.setColorAt(i,C(tone).multiplyScalar(t))})
 leaves68.receiveShadow=leaves68.castShadow=true;scene.add(leaves68)
 const far=new T.InstancedMesh(crownG,leaf,crowns68.length)
 crowns68.forEach(([p,s,tone],i)=>{
   instance(far,i,p.x,p.y,p.z,s*.89,s*1.07,s*.89,i*2.39,i*1.78);far.setColorAt(i,C(tone))})
 scene.add(far)
 const center=zone?quay12(-641,-59):quay12(-601,-39)
 const update63=()=>{const d=cam.position.distanceTo(center);leaves68.visible=d<76;far.visible=d>=76&&d<430;trunks68.visible=d<174;twigs.visible=winter66&&d<124;bare66.visible=d>=174&&d<430;material.color.copy(leaf.color);if(winter66){leaves68.visible=false;far.visible=d>=150&&d<430}}
 update63();const old=foliage;foliage=()=>{update63();old()}
}
const grove69=[[-658.82,-63.17,22.4],[-676.43,-90.96,25.5],[-679.42,-75.7,5.8],[-697.1,-48.42,8.3],[-698.8,-68.11,4.4],[-704.42,-92.63,8.6],[-708.2,-77.92,4.1],[-710.45,-40.12,4.1],[-715.21,-92.23,18],[-715.46,-68.18,12.5],[-717.84,-54.77,14.7],[-721.68,-43.27,14.8],[-724.25,-32.19,14.0],[-734.87,-92.52,15.5],[-744.42,-65.82,21],[-749.44,-74.55,16.2],[-753.09,-98.6,18.3],[-753.23,-40.38,14],[-756.3,-48.47,15.6],[-764.18,-88.71,5.1],[-686.75,-76.03,4.22],[-694.22,-77.36,4.41],[-701.04,-77.7,4.65],[-715.67,-78.92,4.23],[-723.16,-79.57,4.12],[-730.21,-80.35,3.84],[-736.25,-79.02,4.35],[-687.57,-59.43,3.82],[-688.03,-51.24,3.23],[-696.61,-57.95,3.63],[-709.16,-58.63,4.01],[-700.06,-45.67,3.85],[-677.87,-54.17,3.97]]
for(let zone=0;zone<2;zone++){
let seed=3775426+zone*23
 const rand69=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pos=[],uv=[],ix=[],sprigs=[],crowns69=[]
 const thick66=[],tips66=[]
function limb(a,b,r,s,n=5){
 if(s<.024&&r<.098&&s>.009)tips66.push([a,b,s])
 if(r>=.088)for(let f=0;f<6*n;f++)thick66.push(ix.length+f)
 
  const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(.62,0,.81)).normalize(),v=axis.clone().cross(u)
  const k=pos.length/3,stop=a.distanceTo(b)
  for(let i=0;i<=n;i++){
    const t=i/n*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
    pos.push(...a.clone().addScaledVector(d,r).toArray(),...b.clone().addScaledVector(d,s).toArray())
    uv.push(i/n,0,i/n,stop/Math.max(1.7,r*6))
    const j=k+2*i
    if(i)ix.push(j-2,j,j+1,j-2,j+1,j-1)
  }
 }
 for(const [x,z,h] of grove69){
    if((x< -709?1:0)!==zone)continue
    const root=quay12(x,z);root.y=floor(root.x,root.z)-.145
    const skew=rand69()*.87+.28,baseH=.081+.112*rand69(),branchPhase=rand69()*1.14,reach=.792+.421*rand69(),curl=rand69()-.48,twist=.26+.53*rand69(),a=rand69()*tau,r=(.0142*h+.036)*(.78+.46*rand69()),tone=[0x668130,0x597928,0x789244,0x54752e][Math.floor(rand69()*4)]
    const at=(d,k,l)=>root.clone().add(V(d*Math.sin(l),h*k,d*Math.cos(l)))
    for(let i=0;i<5;i++){
      const end=at(.66+.4*rand69(),0,a+i*tau/5)
      end.y=floor(end.x,end.z)-.084;limb(at(0,.026,0),end,r*.56,.045,4)
    }
    let prev=root
    for(let j=0;j<6;j++){
      const t=baseH+(j+(j>0&&j<5?(rand69()-.5)*.49:0))*(.842-baseH)/5,p=at(.16*skew+t*skew*1.315+.233*Math.sin(j*1.7),t,a+j*curl+.15*Math.sin(j))
      limb(prev.clone().lerp(p,-.04),p,r*(j?1-.141*j:1.32),r*(.88-.145*j),j<2?8:6)
      if(j>=1||baseH>.145)for(let k=0;k<(j?3:1);k++){
        const d=(h<6?1.38:1.)*h*reach*(.119+.15*rand69())*(1.-.49*T.MathUtils.smoothstep(t,.5,.9)),l=a+branchPhase+2.39*j+2.09*k+rand69()*.83
        const elbow=at((.38+.25*rand69())*d,t+.022+rand69()*.092,l+.2*curl),tip=at(d,t+.051+.117*rand69(),l+twist*.42)
        limb(p,elbow,r*(1.-t)*.62,r*.197)
        limb(elbow,tip,r*.23,.021,4)
        const center=elbow.clone().lerp(tip,.63)
        crowns69.push([center,h*.109,tone])
        for(let q=0;q<4;q++){
          const phi=rand69()*tau,rho=h*.083*rand69()
          const m=center.clone().add(V(Math.cos(phi)*rho,(rand69()-.29)*h*.111,Math.sin(phi)*rho))
          sprigs.push([m,(h<6?1.53:1.)*h*(.154+rand69()*.079),rand69()*tau,rand69()*Math.PI,tone,.63+.44*t+.229*rand69()])
        }
      }
      prev=p
    }
 }
 for(const [x,z,r] of [[-675.13,-89.62,1.45],[-684.81,-90.83,1.71],[-702.12,-91.77,1.83],[-716.42,-95.31,1.58],[-725.1,-92.21,1.96],[-738.55,-93.83,2.07],[-746.12,-93.24,1.87]]){
   if((x< -709?1:0)!==zone)continue
   for(let i=0;i<30;i++){
      const a=rand69()*tau,d=r*rand69()
      const X=x+d*Math.cos(a),Z=z+d*Math.sin(a),q=quay12(X,Z)
      if(terrain69(-X,Z)[0]<1.46)continue
      q.y=flowerHeight69(-X,Z)+.058
      const t=rand69()*.48+.225
      const tip=q.clone().add(V(.19*Math.sin(a),t,.18*Math.cos(a)))
      limb(q.clone().add(V(0,-.17,0)),tip,.015,.006,3)
      for(let j=0;j<3;j++)sprigs.push([tip,t*1.93,rand69()*tau,rand69()*2.2,0x697b29,.41+.45*rand69()])
   }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 const trunks69=new T.Mesh(g,bark);trunks69.castShadow=trunks69.receiveShadow=true;scene.add(trunks69)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
 const material=spray.clone();material.alphaTest=.363;material.map=sprayMap63
 material.onBeforeCompile=s=>{
   Object.assign(s.uniforms,U,{snow63:U.snow})
   s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=min(.054,breeze*.005)*sin(elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14+position.y*1.6);')
   s.fragmentShader='uniform float snow63;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),snow63*.66);')
 }
 const leaves69=new T.InstancedMesh(blade,material,sprigs.length)
 sprigs.forEach(([p,s,a,b,tone,t],i)=>{
    instance(leaves69,i,p.x,p.y,p.z,s,s,1,a,b)
    leaves69.setColorAt(i,C(tone).multiplyScalar(t))})
 leaves69.receiveShadow=leaves69.castShadow=true;scene.add(leaves69)
 const far=new T.InstancedMesh(crownG,leaf,crowns69.length)
 crowns69.forEach(([p,s,tone],i)=>{
   instance(far,i,p.x,p.y,p.z,s*.89,s*1.07,s*.89,i*2.39,i*1.78);far.setColorAt(i,C(tone))})
 scene.add(far)
 const center=zone?quay12(-740,-77):quay12(-683,-67)
 const update63=()=>{const d=cam.position.distanceTo(center);leaves69.visible=d<76;far.visible=d>=76&&d<430;trunks69.visible=d<174;twigs.visible=winter66&&d<124;bare66.visible=d>=174&&d<430;material.color.copy(leaf.color);if(winter66){leaves69.visible=false;far.visible=d>=150&&d<430}}
 update63();const old=foliage;foliage=()=>{update63();old()}
}
// A curved leaf cluster keeps volume at grazing angles. Reuse its geometry.
const tuft70=new T.PlaneGeometry(1,1,2,2)
{
 const p=tuft70.attributes.position
 for(let j=0;j<p.count;j++){
 const u=p.getX(j),v=p.getY(j)
 p.setXYZ(j,u,v-.17*u*u,.5*(u*u+v*v)-.088+.19*u*v)
 }
 tuft70.computeVertexNormals()
}

const sjogatan69=[[450.51,148.38,20.36],[446.78,149.41,14.2],[462.19,145.88,7.17],[465.44,147.44,5.84],[474.53,149.51,6.42]]
for(let zone=0;zone<1;zone++){
let seed=6411832+zone*23
 const rand68=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pos=[],uv=[],ix=[],sprigs=[],crowns68=[]
 const thick66=[],tips66=[]
function limb(a,b,r,s,n=5){
 if(s<.024&&r<.098&&s>.009)tips66.push([a,b,s])
 if(r>=.088)for(let f=0;f<6*n;f++)thick66.push(ix.length+f)
 
  const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(.62,0,.81)).normalize(),v=axis.clone().cross(u)
  const k=pos.length/3,stop=a.distanceTo(b)
  for(let i=0;i<=n;i++){
    const t=i/n*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
    pos.push(...a.clone().addScaledVector(d,r).toArray(),...b.clone().addScaledVector(d,s).toArray())
    uv.push(i/n,0,i/n,stop/Math.max(1.7,r*6))
    const j=k+2*i
    if(i)ix.push(j-2,j,j+1,j-2,j+1,j-1)
  }
 }
 for(const [x,z,h] of sjogatan69){
    if((x< -620?1:0)!==zone)continue
    const root=quay12(x,z);root.y=floor(root.x,root.z)-.145
    const skew=rand68()*.87+.28,baseH=.081+.112*rand68(),branchPhase=rand68()*1.14,reach=.792+.421*rand68(),curl=rand68()-.48,twist=.26+.53*rand68(),a=rand68()*tau,r=(.0142*h+.036)*(.78+.46*rand68()),tone=[0x668130,0x597928,0x789244,0x54752e][Math.floor(rand68()*4)]
    const at=(d,k,l)=>root.clone().add(V(d*Math.sin(l),h*k,d*Math.cos(l)))
    for(let i=0;i<5;i++){
      const end=at(.66+.4*rand68(),0,a+i*tau/5)
      end.y=floor(end.x,end.z)-.084;limb(at(0,.026,0),end,r*.56,.045,4)
    }
    let prev=root
    for(let j=0;j<6;j++){
      const t=baseH+(j+(j>0&&j<5?(rand68()-.5)*.49:0))*(.842-baseH)/5,p=at(.16*skew+t*skew*1.315+.233*Math.sin(j*1.7),t,a+j*curl+.15*Math.sin(j))
      limb(prev.clone().lerp(p,-.04),p,r*(j?1-.141*j:1.32),r*(.88-.145*j),j<2?8:6)
      if(j>=1||baseH>.145)for(let k=0;k<(j?3:1);k++){
        const d=h*reach*(.119+.15*rand68())*(1.-.49*T.MathUtils.smoothstep(t,.5,.9)),l=a+branchPhase+2.39*j+2.09*k+rand68()*.83
        const elbow=at((.38+.25*rand68())*d,t+.022+rand68()*.092,l+.2*curl),tip=at(d,t+.051+.117*rand68(),l+twist*.42)
        limb(p,elbow,r*(1.-t)*.62,r*.197)
        limb(elbow,tip,r*.23,.021,4)
        const center=elbow.clone().lerp(tip,.63)
        crowns68.push([center,h*.109,tone])
        if(h<12||j===1){
         const twig=tip.clone().lerp(elbow,.24)
         twig.y+=h*.062
         limb(center,twig,.022,.009,4)
         sprigs.push([twig,h*(h<9?.217:.141),l+.96,.34+.43*Math.sin(l),tone,.84+.11*t])
        }
        for(let q=0;q<4;q++){
          const phi=rand68()*tau,rho=h*.083*rand68()
          const m=center.clone().add(V(Math.cos(phi)*rho,(rand68()-.29)*h*.111,Math.sin(phi)*rho))
          sprigs.push([m,h*(.154+rand68()*.079),rand68()*tau,rand68()*Math.PI,tone,.63+.44*t+.229*rand68()])
        }
      }
      prev=p
    }
 }
 for(const [x,z,r] of [[446,145.85,1.48],[449.6,145.15,1.25],[461.2,145,1.1],[465,145.73,1.16],[470.44,147,1.4]]){
   if((x< -620?1:0)!==zone)continue
   for(let i=0;i<30;i++){
      const a=rand68()*tau,d=r*rand68()
      const X=x+d*Math.cos(a),Z=z+d*Math.sin(a),q=quay12(X,Z)
      if(terrain68(-X,Z)[0]<1.46)continue
      q.y=flowerHeight68(-X,Z)+.058
      const t=rand68()*.48+.225
      const tip=q.clone().add(V(.19*Math.sin(a),t,.18*Math.cos(a)))
      limb(q.clone().add(V(0,-.17,0)),tip,.015,.006,3)
      for(let j=0;j<3;j++)sprigs.push([tip,t*1.93,rand68()*tau,rand68()*2.2,0x697b29,.41+.45*rand68()])
   }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 const trunks68=new T.Mesh(g,bark);trunks68.castShadow=trunks68.receiveShadow=true;scene.add(trunks68)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
 const material=spray.clone();material.alphaTest=.363;material.map=sprayMap63
 material.onBeforeCompile=s=>{
   Object.assign(s.uniforms,U,{snow63:U.snow})
   s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=min(.054,breeze*.005)*sin(elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14+position.y*1.6);')
   s.fragmentShader='uniform float snow63;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),snow63*.66);')
 }
 const leaves68=new T.InstancedMesh(tuft70,material,sprigs.length)
 sprigs.forEach(([p,s,a,b,tone,t],i)=>{
    instance(leaves68,i,p.x,p.y,p.z,s,s,1,a,b)
    leaves68.setColorAt(i,C(tone).multiplyScalar(t))})
 leaves68.receiveShadow=leaves68.castShadow=true;scene.add(leaves68)
 const far=new T.InstancedMesh(crownG,leaf,crowns68.length)
 crowns68.forEach(([p,s,tone],i)=>{
   instance(far,i,p.x,p.y,p.z,s*.89,s*1.07,s*.89,i*2.39,i*1.78);far.setColorAt(i,C(tone))})
 scene.add(far)
 const center=quay12(455,148)
 const update63=()=>{const d=cam.position.distanceTo(center);leaves68.visible=d<76;far.visible=d>=76&&d<430;trunks68.visible=d<174;twigs.visible=winter66&&d<124;bare66.visible=d>=174&&d<430;material.color.copy(leaf.color);if(winter66){leaves68.visible=false;far.visible=d>=150&&d<430}}
 update63();const old=foliage;foliage=()=>{update63();old()}
}
const grove70=[[-771.06,-89.96,3.47],[-778.14,-91.99,3.94],[-785.03,-94.01,4.28],[-791.91,-96.43,4.22],[-798.46,-98.92,3.59],[-805.87,-101.32,4.08],[-772.75,-104.24,18.5],[-776.41,-72.53,21.8],[-782.12,-62.33,22.2],[-784.68,-51.44,15],[-785.17,-74.18,22],[-793.52,-59.76,20],[-794.51,-110.88,16.3],[-795.63,-82.33,23.8],[-798.55,-77.2,23.7],[-804.43,-67.31,19],[-805.42,-54.37,13.3],[-807.79,-116.01,15.9],[-816.27,-117.09,8.9],[-818.13,-71.24,22.4],[-818.61,-94.04,25.6]]
{
let seed=2867665
 const rand70=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pos=[],uv=[],ix=[],sprigs=[],crowns70=[]
 const thick66=[],tips66=[]
function limb(a,b,r,s,n=5){
 if(s<.024&&r<.098&&s>.009)tips66.push([a,b,s])
 if(r>=.088)for(let f=0;f<6*n;f++)thick66.push(ix.length+f)
 
  const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(.62,0,.81)).normalize(),v=axis.clone().cross(u)
  const k=pos.length/3,stop=a.distanceTo(b)
  for(let i=0;i<=n;i++){
    const t=i/n*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
    pos.push(...a.clone().addScaledVector(d,r).toArray(),...b.clone().addScaledVector(d,s).toArray())
    uv.push(i/n,0,i/n,stop/Math.max(1.7,r*6))
    const j=k+2*i
    if(i)ix.push(j-2,j,j+1,j-2,j+1,j-1)
  }
 }
 for(const [x,z,h] of grove70){
    
    const root=quay12(x,z);root.y=floor(root.x,root.z)-.145
    const skew=(h<6?.29:1.)*(rand70()*.87+.28),baseH=h<6?.284+.076*rand70():.081+.112*rand70(),branchPhase=rand70()*1.14,reach=.792+.421*rand70(),curl=rand70()-.48,twist=.26+.53*rand70(),a=rand70()*tau,r=(.0142*h+.036)*(.78+.46*rand70()),tone=[0x668130,0x597928,0x789244,0x54752e][Math.floor(rand70()*4)]
    const at=(d,k,l)=>root.clone().add(V(d*Math.sin(l),h*k,d*Math.cos(l)))
    for(let i=0;i<5;i++){
      const end=at(.66+.4*rand70(),0,a+i*tau/5)
      end.y=floor(end.x,end.z)-.084;limb(at(0,.026,0),end,r*.56,.045,4)
    }
    let prev=root
    for(let j=0;j<6;j++){
      const t=baseH+(j+(j>0&&j<5?(rand70()-.5)*.49:0))*(.842-baseH)/5,p=at(.16*skew+t*skew*1.315+.233*Math.sin(j*1.7),t,a+j*curl+.15*Math.sin(j))
      limb(prev.clone().lerp(p,-.04),p,r*(j?1-.141*j:1.32),r*(.88-.145*j),j<2?8:6)
      if(j>=1||baseH>.145)for(let k=0;k<(j?3:1);k++){
        const d=(h<6?1.26:1.)*h*reach*(.119+.15*rand70())*(1.-.49*T.MathUtils.smoothstep(t,.5,.9)),l=a+branchPhase+2.39*j+2.09*k+rand70()*.83
        const elbow=at((.38+.25*rand70())*d,t+.022+rand70()*.092,l+.2*curl),tip=at(d,t+.051+.117*rand70(),l+twist*.42)
        limb(p,elbow,r*(1.-t)*.62,r*.197)
        limb(elbow,tip,r*.23,.021,4)
        const center=elbow.clone().lerp(tip,.63)
        crowns70.push([center,h*.109,tone])
        if(h<12||j===1){
         const twig=tip.clone().lerp(elbow,.24)
         twig.y+=h*.062
         limb(center,twig,.022,.009,4)
         sprigs.push([twig,h*(h<9?.217:.141),l+.96,.34+.43*Math.sin(l),tone,.84+.11*t])
        }
        for(let q=0;q<4;q++){
          const phi=rand70()*tau,rho=h*.083*rand70()
          const m=center.clone().add(V(Math.cos(phi)*rho,(rand70()-.29)*h*.111,Math.sin(phi)*rho))
          sprigs.push([m,(h<6?1.41:1.)*h*(.154+rand70()*.079),rand70()*tau,rand70()*Math.PI,tone,.63+.44*t+.229*rand70()])
        }
      }
      prev=p
    }
 }
 for(const [x,z,r] of [[-766.91,-102.47,1.82],[-773.33,-103.91,1.69],[-776.08,-74.91,2.13],[-789.51,-79.14,2.84],[-793.14,-110.32,1.61],[-799.41,-112.82,1.74],[-813.11,-91.24,3.04],[-816.27,-99.56,2.18],[-817.72,-81.74,2.47]]){
   
   for(let i=0;i<30;i++){
      const a=rand70()*tau,d=r*rand70()
      const X=x+d*Math.cos(a),Z=z+d*Math.sin(a),q=quay12(X,Z)
      if(terrain70(-X,Z)[0]<1.46)continue
      q.y=flowerHeight70(-X,Z)+.058
      const t=rand70()*.48+.225
      const tip=q.clone().add(V(.19*Math.sin(a),t,.18*Math.cos(a)))
      limb(q.clone().add(V(0,-.17,0)),tip,.015,.006,3)
      for(let j=0;j<3;j++)sprigs.push([tip,t*1.93,rand70()*tau,rand70()*2.2,0x697b29,.41+.45*rand70()])
   }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 const trunks70=new T.Mesh(g,bark);trunks70.castShadow=trunks70.receiveShadow=true;scene.add(trunks70)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
 const material=spray.clone();material.alphaTest=.363;material.map=sprayMap63
 material.onBeforeCompile=s=>{
   Object.assign(s.uniforms,U,{snow63:U.snow})
   s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=min(.054,breeze*.005)*sin(elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14+position.y*1.6);')
   s.fragmentShader='uniform float snow63;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),snow63*.66);')
 }
 const leaves70=new T.InstancedMesh(tuft70,material,sprigs.length)
 sprigs.forEach(([p,s,a,b,tone,t],i)=>{
    instance(leaves70,i,p.x,p.y,p.z,s,s,1,a,b)
    leaves70.setColorAt(i,C(tone).multiplyScalar(t))})
 leaves70.receiveShadow=leaves70.castShadow=true;scene.add(leaves70)
 const far=new T.InstancedMesh(crownG,leaf,crowns70.length)
 crowns70.forEach(([p,s,tone],i)=>{
   instance(far,i,p.x,p.y,p.z,s*.89,s*1.07,s*.89,i*2.39,i*1.78);far.setColorAt(i,C(tone))})
 scene.add(far)
 const center=quay12(-790,-83)
 const update63=()=>{const d=cam.position.distanceTo(center);leaves70.visible=d<76;far.visible=d>=76&&d<430;trunks70.visible=d<174;twigs.visible=winter66&&d<124;bare66.visible=d>=174&&d<430;material.color.copy(leaf.color);if(winter66){leaves70.visible=false;far.visible=d>=150&&d<430}}
 update63();const old=foliage;foliage=()=>{update63();old()}
}
const grove71=[[-823.82,-101.27,19.5],[-827.01,-83.3,26.6],[-829.6,-57.14,25.9],[-832.94,-121.4,16.9],[-841.39,-90.45,26.3],[-838.1,-61.32,23.4],[-843.17,-74.7,21.1],[-844.21,-104.53,12.4],[-850.53,-98.22,10.9],[-853.48,-119.27,18.3],[-866.31,-121.6,16.9],[-872.33,-129.77,20.7]]
{
let seed=9038421
 const rand71=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pos=[],uv=[],ix=[],sprigs=[],crowns71=[]
 const thick66=[],tips66=[]
function limb(a,b,r,s,n=5){
 if(s<.024&&r<.098&&s>.009)tips66.push([a,b,s])
 if(r>=.088)for(let f=0;f<6*n;f++)thick66.push(ix.length+f)
 
  const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(.62,0,.81)).normalize(),v=axis.clone().cross(u)
  const k=pos.length/3,stop=a.distanceTo(b)
  for(let i=0;i<=n;i++){
    const t=i/n*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
    pos.push(...a.clone().addScaledVector(d,r).toArray(),...b.clone().addScaledVector(d,s).toArray())
    uv.push(i/n,0,i/n,stop/Math.max(1.7,r*6))
    const j=k+2*i
    if(i)ix.push(j-2,j,j+1,j-2,j+1,j-1)
  }
 }
 for(const [x,z,h] of grove71){
    
    const root=quay12(x,z);root.y=floor(root.x,root.z)-.145
    const skew=(h<6?.29:1.)*(rand71()*.87+.28),baseH=h<6?.284+.076*rand71():.081+.112*rand71(),branchPhase=rand71()*1.14,reach=.792+.421*rand71(),curl=rand71()-.48,twist=.26+.53*rand71(),a=rand71()*tau,r=(.0142*h+.036)*(.78+.46*rand71()),tone=[0x668130,0x597928,0x789244,0x54752e][Math.floor(rand71()*4)]
    const at=(d,k,l)=>root.clone().add(V(d*Math.sin(l),h*k,d*Math.cos(l)))
    for(let i=0;i<5;i++){
      const end=at(.66+.4*rand71(),0,a+i*tau/5)
      end.y=floor(end.x,end.z)-.084;limb(at(0,.026,0),end,r*.56,.045,4)
    }
    let prev=root
    for(let j=0;j<6;j++){
      const t=baseH+(j+(j>0&&j<5?(rand71()-.5)*.49:0))*(.842-baseH)/5,p=at(.16*skew+t*skew*1.315+.233*Math.sin(j*1.7),t,a+j*curl+.15*Math.sin(j))
      limb(prev.clone().lerp(p,-.04),p,r*(j?1-.141*j:1.32),r*(.88-.145*j),j<2?8:6)
      if(j>=1||baseH>.145)for(let k=0;k<(j?3:1);k++){
        const d=(h<6?1.26:1.)*h*reach*(.119+.15*rand71())*(1.-.49*T.MathUtils.smoothstep(t,.5,.9)),l=a+branchPhase+2.39*j+2.09*k+rand71()*.83
        const elbow=at((.38+.25*rand71())*d,t+.022+rand71()*.092,l+.2*curl),tip=at(d,t+.051+.117*rand71(),l+twist*.42)
        limb(p,elbow,r*(1.-t)*.62,r*.197)
        limb(elbow,tip,r*.23,.021,4)
        const center=elbow.clone().lerp(tip,.63)
        crowns71.push([center,h*.109,tone])
        for(let q=0;q<4;q++){
          const phi=rand71()*tau,rho=h*.083*rand71()
          const m=center.clone().add(V(Math.cos(phi)*rho,(rand71()-.29)*h*.111,Math.sin(phi)*rho))
          sprigs.push([m,(h<6?1.41:1.)*h*(.154+rand71()*.079),rand71()*tau,rand71()*Math.PI,tone,.63+.44*t+.229*rand71()])
        }
      }
      prev=p
    }
 }
 for(const [x,z,r] of [[-824.32,-106.5,2.4],[-829.9,-110.1,1.9],[-827.4,-118.81,1.7],[-832.5,-119.3,1.8],[-842.47,-106.61,2.4],[-838.5,-101.9,1.9],[-848.67,-105.9,1.93],[-829.8,-91,3.54],[-845.32,-96.33,2.98],[-824.9,-99.2,1.98],[-833.9,-98.51,1.38],[-837.73,-95.12,1.88],[-830.9,-104.5,1.41],[-835.5,-108.8,1.81],[-839.1,-116.8,1.57],[-834.41,-118.5,1.674],[-839.13,-69.88,2.76],[-842.91,-64.75,2.13]]){
   
   for(let i=0;i<30;i++){
      const a=rand71()*tau,d=r*rand71()
      const X=x+d*Math.cos(a),Z=z+d*Math.sin(a),q=quay12(X,Z)
      if(terrain71(-X,Z)[0]<1.46)continue
      if(gap64(-X,Z,creek71)[0]<1.04)continue
      q.y=flowerHeight71(-X,Z)+.058
      const t=rand71()*.48+.225
      const tip=q.clone().add(V(.19*Math.sin(a),t,.18*Math.cos(a)))
      limb(q.clone().add(V(0,-.17,0)),tip,.015,.006,3)
      for(let j=0;j<3;j++)sprigs.push([tip,t*1.93,rand71()*tau,rand71()*2.2,0x697b29,.41+.45*rand71()])
   }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 const trunks71=new T.Mesh(g,bark);trunks71.castShadow=trunks71.receiveShadow=true;scene.add(trunks71)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
 const material=spray.clone();material.alphaTest=.363;material.map=sprayMap63
 material.onBeforeCompile=s=>{
   Object.assign(s.uniforms,U,{snow63:U.snow})
   s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=min(.054,breeze*.005)*sin(elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14+position.y*1.6);')
   s.fragmentShader='uniform float snow63;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),snow63*.66);')
 }
 const leaves71=new T.InstancedMesh(blade,material,sprigs.length)
 sprigs.forEach(([p,s,a,b,tone,t],i)=>{
    instance(leaves71,i,p.x,p.y,p.z,s,s,1,a,b)
    leaves71.setColorAt(i,C(tone).multiplyScalar(t))})
 leaves71.receiveShadow=leaves71.castShadow=true;scene.add(leaves71)
 const far=new T.InstancedMesh(crownG,leaf,crowns71.length)
 crowns71.forEach(([p,s,tone],i)=>{
   instance(far,i,p.x,p.y,p.z,s*.89,s*1.07,s*.89,i*2.39,i*1.78);far.setColorAt(i,C(tone))})
 scene.add(far)
 const center=quay12(-843,-101)
 const update63=()=>{const d=cam.position.distanceTo(center);leaves71.visible=d<76;far.visible=d>=76&&d<430;trunks71.visible=d<174;twigs.visible=winter66&&d<124;bare66.visible=d>=174&&d<430;material.color.copy(leaf.color);if(winter66){leaves71.visible=false;far.visible=d>=150&&d<430}}
 update63();const old=foliage;foliage=()=>{update63();old()}
}
const grove72=[[-882.64,-130.97,13.4],[-892.29,-137.19,10.7],[-905.37,-144.08,13.1],[-920.35,-154.96,18.5],[-928.19,-140.04,13.2],[-931.42,-129.2,19.8],[-931.84,-119.12,17.8],[-932.86,-159,16.4],[-938.3,-164.4,14.9],[-952.41,-173.6,9.0]]
{
let seed=432854
 const rand72=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pos=[],uv=[],ix=[],sprigs=[],crowns72=[]
 const thick66=[],tips66=[]
function limb(a,b,r,s,n=5){
 if(s<.024&&r<.098&&s>.009)tips66.push([a,b,s])
 if(r>=.088)for(let f=0;f<6*n;f++)thick66.push(ix.length+f)
 
  const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(.62,0,.81)).normalize(),v=axis.clone().cross(u)
  const k=pos.length/3,stop=a.distanceTo(b)
  for(let i=0;i<=n;i++){
    const t=i/n*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
    pos.push(...a.clone().addScaledVector(d,r).toArray(),...b.clone().addScaledVector(d,s).toArray())
    uv.push(i/n,0,i/n,stop/Math.max(1.7,r*6))
    const j=k+2*i
    if(i)ix.push(j-2,j,j+1,j-2,j+1,j-1)
  }
 }
 for(const [x,z,h] of grove72){
    
    const root=quay12(x,z);root.y=floor(root.x,root.z)-.145
    const skew=(h<6?.29:1.)*(rand72()*.87+.28),baseH=h<6?.284+.076*rand72():.081+.112*rand72(),branchPhase=rand72()*1.14,reach=.792+.421*rand72(),curl=rand72()-.48,twist=.26+.53*rand72(),a=rand72()*tau,r=(.0142*h+.036)*(.78+.46*rand72()),tone=[0x668130,0x597928,0x789244,0x54752e][Math.floor(rand72()*4)]
    const at=(d,k,l)=>root.clone().add(V(d*Math.sin(l),h*k,d*Math.cos(l)))
    for(let i=0;i<5;i++){
      const end=at(.66+.4*rand72(),0,a+i*tau/5)
      end.y=floor(end.x,end.z)-.084;limb(at(0,.026,0),end,r*.56,.045,4)
    }
    let prev=root
    for(let j=0;j<6;j++){
      const t=baseH+(j+(j>0&&j<5?(rand72()-.5)*.49:0))*(.842-baseH)/5,p=at(.16*skew+t*skew*1.315+.233*Math.sin(j*1.7),t,a+j*curl+.15*Math.sin(j))
      limb(prev.clone().lerp(p,-.04),p,r*(j?1-.141*j:1.32),r*(.88-.145*j),j<2?8:6)
      if(j>=1||baseH>.145)for(let k=0;k<(j?3:1);k++){
        const d=(h<6?1.26:1.)*h*reach*(.119+.15*rand72())*(1.-.49*T.MathUtils.smoothstep(t,.5,.9)),l=a+branchPhase+2.39*j+2.09*k+rand72()*.83
        const elbow=at((.38+.25*rand72())*d,t+.022+rand72()*.092,l+.2*curl),tip=at(d,t+.051+.117*rand72(),l+twist*.42)
        limb(p,elbow,r*(1.-t)*.62,r*.197)
        limb(elbow,tip,r*.23,.021,4)
        const center=elbow.clone().lerp(tip,.63)
        crowns72.push([center,h*.109,tone])
        for(let q=0;q<4;q++){
          const phi=rand72()*tau,rho=h*.083*rand72()
          const m=center.clone().add(V(Math.cos(phi)*rho,(rand72()-.29)*h*.111,Math.sin(phi)*rho))
          sprigs.push([m,(h<6?1.41:1.)*h*(.154+rand72()*.079),rand72()*tau,rand72()*Math.PI,tone,.63+.44*t+.229*rand72()])
        }
      }
      prev=p
    }
 }
 for(const [x,z,r] of [[-891.78,-139.78,1.35],[-900.2,-142.86,1.82],[-904.29,-146.47,1.31],[-910.31,-150.49,1.8],[-924.4,-156.03,1.5],[-931.73,-161.48,1.94],[-938.47,-162.5,2.1],[-949.31,-167.6,2.03]]){
   
   for(let i=0;i<30;i++){
      const a=rand72()*tau,d=r*rand72()
      const X=x+d*Math.cos(a),Z=z+d*Math.sin(a),q=quay12(X,Z)
      if(terrain72(-X,Z)[0]<1.46)continue
      
      q.y=flowerHeight72(-X,Z)+.058
      const t=rand72()*.48+.225
      const tip=q.clone().add(V(.19*Math.sin(a),t,.18*Math.cos(a)))
      limb(q.clone().add(V(0,-.17,0)),tip,.015,.006,3)
      for(let j=0;j<3;j++)sprigs.push([tip,t*1.93,rand72()*tau,rand72()*2.2,0x697b29,.41+.45*rand72()])
   }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 const trunks72=new T.Mesh(g,bark);trunks72.castShadow=trunks72.receiveShadow=true;scene.add(trunks72)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
 const material=spray.clone();material.alphaTest=.363;material.map=sprayMap63
 material.onBeforeCompile=s=>{
   Object.assign(s.uniforms,U,{snow63:U.snow})
   s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=min(.054,breeze*.005)*sin(elapsed*1.72+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14+position.y*1.6);')
   s.fragmentShader='uniform float snow63;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.72),snow63*.66);')
 }
 const leaves72=new T.InstancedMesh(blade,material,sprigs.length)
 sprigs.forEach(([p,s,a,b,tone,t],i)=>{
    instance(leaves72,i,p.x,p.y,p.z,s,s,1,a,b)
    leaves72.setColorAt(i,C(tone).multiplyScalar(t))})
 leaves72.receiveShadow=leaves72.castShadow=true;scene.add(leaves72)
 const far=new T.InstancedMesh(crownG,leaf,crowns72.length)
 crowns72.forEach(([p,s,tone],i)=>{
   instance(far,i,p.x,p.y,p.z,s*.89,s*1.07,s*.89,i*2.39,i*1.78);far.setColorAt(i,C(tone))})
 scene.add(far)
 const center=quay12(-913,-131)
 const update63=()=>{const d=cam.position.distanceTo(center);leaves72.visible=d<76;far.visible=d>=76&&d<430;trunks72.visible=d<174;twigs.visible=winter66&&d<124;bare66.visible=d>=174&&d<430;material.color.copy(leaf.color);if(winter66){leaves72.visible=false;far.visible=d>=150&&d<430}}
 update63();const old=foliage;foliage=()=>{update63();old()}
}
const grove73=[[-950.94,-167.86,6.3],[-960.37,-176.74,9],[-998.5,-195.41,12.7],[-1006,-201.32,13.1],[-1012.43,-145.71,7.2],[-1018.81,-210.11,8.17]]
{
let seed=379178
 const rand73=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967396)
 const pos=[],uv=[],ix=[],sprigs=[],crowns73=[]
 const thick66=[],tips66=[]
function limb(a,b,r,s,n=5){
 if(s<.024&&r<.098&&s>.009)tips66.push([a,b,s])
 if(r>=.088)for(let f=0;f<6*n;f++)thick66.push(ix.length+f)
 
  const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(.62,0,.81)).normalize(),v=axis.clone().cross(u)
  const k=pos.length/3,stop=a.distanceTo(b)
  for(let i=0;i<=n;i++){
    const t=i/n*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
    pos.push(...a.clone().addScaledVector(d,r).toArray(),...b.clone().addScaledVector(d,s).toArray())
    uv.push(i/n,0,i/n,stop/Math.max(1.7,r*6))
    const j=k+2*i
    if(i)ix.push(j-2,j,j+1,j-2,j+1,j-1)
  }
 }
 for(const [x,z,h] of grove73){
    
    const root=quay12(x,z);root.y=floor(root.x,root.z)-.145
    const skew=(h<6?.29:1.)*(rand73()*.87+.28),baseH=h<6?.284+.076*rand73():.081+.112*rand73(),branchPhase=rand73()*1.14,reach=.792+.421*rand73(),curl=rand73()-.48,twist=.26+.53*rand73(),a=rand73()*tau,r=(.0142*h+.036)*(.78+.46*rand73()),tone=[0x668130,0x597928,0x789244,0x54752e][Math.floor(rand73()*4)]
    const at=(d,k,l)=>root.clone().add(V(d*Math.sin(l),h*k,d*Math.cos(l)))
    for(let i=0;i<5;i++){
      const end=at(.66+.4*rand73(),0,a+i*tau/5)
      end.y=floor(end.x,end.z)-.084;limb(at(0,.026,0),end,r*.56,.045,4)
    }
    let prev=root
    for(let j=0;j<6;j++){
      const t=baseH+(j+(j>0&&j<5?(rand73()-.5)*.49:0))*(.842-baseH)/5,p=at(.16*skew+t*skew*1.315+.233*Math.sin(j*1.7),t,a+j*curl+.15*Math.sin(j))
      limb(prev.clone().lerp(p,-.04),p,r*(j?1-.141*j:1.32),r*(.88-.145*j),j<2?8:6)
      if(j>=1||baseH>.145)for(let k=0;k<(j?3:1);k++){
        const d=(h<6?1.26:1.)*h*reach*(.119+.15*rand73())*(1.-.49*T.MathUtils.smoothstep(t,.5,.9)),l=a+branchPhase+2.39*j+2.09*k+rand73()*.83
        const elbow=at((.38+.25*rand73())*d,t+.022+rand73()*.092,l+.2*curl),tip=at(d,t+.051+.117*rand73(),l+twist*.42)
        limb(p,elbow,r*(1.-t)*.62,r*.197)
        limb(elbow,tip,r*.23,.021,4)
        const center=elbow.clone().lerp(tip,.63)
        crowns73.push([center,h*.109,tone])
        for(let q=0;q<(x< -1018?7:4);q++){
          const phi=rand73()*tau,rho=h*.083*rand73()
          const m=center.clone().add(V(Math.cos(phi)*rho,(rand73()-.29)*h*.111,Math.sin(phi)*rho))
          sprigs.push([m,(h<6?1.41:1.)*h*(.154+rand73()*.079),rand73()*tau,rand73()*Math.PI,tone,.63+.44*t+.229*rand73()])
        }
      }
      prev=p
    }
 }
 for(const [x,z,r] of [[-949.85,-165.23,1.96],[-958.9,-174.11,1.32],[-964.73,-176.33,1.8],[-970.39,-180.3,1.34],[-988.64,-188.82,1.19],[-1001.1,-196.31,1.88],[-1011.61,-199.9,1.49]]){
   
   for(let i=0;i<30;i++){
      const a=rand73()*tau,d=r*rand73()
      const X=x+d*Math.cos(a),Z=z+d*Math.sin(a),q=quay12(X,Z)
      if(terrain73(-X,Z)[0]<1.46)continue
      
      q.y=flowerHeight73(-X,Z)+.058
      const t=rand73()*.48+.225
      const tip=q.clone().add(V(.19*Math.sin(a),t,.18*Math.cos(a)))
      limb(q.clone().add(V(0,-.17,0)),tip,.015,.006,3)
      for(let j=0;j<3;j++)sprigs.push([tip,t*1.93,rand73()*tau,rand73()*2.2,0x697b29,.41+.45*rand73()])
   }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 const trunks73=new T.Mesh(g,bark);trunks73.castShadow=trunks73.receiveShadow=true;scene.add(trunks73)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
 const material=spray.clone();material.alphaTest=.363;material.map=sprayMap63
 material.onBeforeCompile=s=>{
   Object.assign(s.uniforms,U,{snow63:U.snow})
   s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=min(.054,breeze*.005)*sin(elapsed*1.73+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14+position.y*1.6);')
   s.fragmentShader='uniform float snow63;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.73),snow63*.66);')
 }
 const leaflet86=new T.PlaneGeometry(1,1,3,2)
 const leafPos86=leaflet86.attributes.position
 for(let j=0;j<leafPos86.count;j++){
   const x=leafPos86.getX(j),y=leafPos86.getY(j)
   leafPos86.setZ(j,.14-.56*x*x-.4*y*y+.26*x*y)
 }
 leaflet86.computeVertexNormals()
 const leaves73=new T.InstancedMesh(leaflet86,material,sprigs.length)
 sprigs.forEach(([p,s,a,b,tone,t],i)=>{
    instance(leaves73,i,p.x,p.y,p.z,s,s,s,a,b)
    leaves73.setColorAt(i,C(tone).multiplyScalar(t))})
 leaves73.receiveShadow=leaves73.castShadow=true;scene.add(leaves73)
 const far=new T.InstancedMesh(crownG,leaf,crowns73.length)
 crowns73.forEach(([p,s,tone],i)=>{
   instance(far,i,p.x,p.y,p.z,s*.89,s*1.07,s*.89,i*2.39,i*1.78);far.setColorAt(i,C(tone))})
 scene.add(far)
 const center=quay12(-978,-176)
 const update63=()=>{const d=cam.position.distanceTo(center);leaves73.visible=d<88;far.visible=d>=88&&d<430;trunks73.visible=d<174;twigs.visible=winter66&&d<124;bare66.visible=d>=174&&d<430;material.color.copy(leaf.color);if(winter66){leaves73.visible=false;far.visible=d>=150&&d<430}}
 update63();const old=foliage;foliage=()=>{update63();old()}
}
const grove74=[[-913.84, -61.87, 11.5], [-1095.7,-225.9,14.2], [-1122.28, -120.46, 18.4], [-1126.41, -211.82, 30.2], [-1130.43, -191.3, 31.9], [-1136.52, -172.71, 26.8], [-1138.14, -161.25, 26.1], [-1137.84, -151.77, 27.2], [-1137.4, -68, 18], [-1144.75, -136.21, 27.6], [-1144.49, -19.09, 19.5], [-1145.6, -109.82, 27.4], [-1148.7, -237.88, 19.1], [-1148.94, -97.42, 25.9], [-1149.52, -119.27, 26.7], [-1150.12, -87.29, 27], [-1153.39, -74.18, 26.5], [-1154.33, -46.17, 27.1], [-1159.42, -25.1, 27.6], [-1160.33, -36.57, 27.8], [-1121.9, -232.95, 17.64], [-1128.33, -233.48, 18.64], [-1128.0, -226.12, 20.65], [-1121.48, -219.2, 23.0], [-1133.92, -218.93, 23.16], [-1135.71, -199.5, 24.35], [-1139.31, -179.65, 24.24], [-1136.53, -141.99, 21.74], [-1136.43, -134.65, 24.98], [-1142.0, -128.41, 25.58], [-1136.46, -120.33, 17.17], [-1142.64, -116.35, 23.98], [-1137.36, -109.07, 23.02], [-1142.85, -103.05, 22.43], [-1155.14, -93.91, 24.47], [-1143.38, -87.18, 24.16], [-1144.04, -80.57, 20.47], [-1141.49, -73.14, 16.22], [-1148.74, -66.31, 24.37], [-1155.01, -66.53, 23.86], [-1143.58, -60.93, 14.62], [-1149.71, -59.52, 21.28], [-1156.01, -58.25, 24.2], [-1156.19, -52.14, 25.93], [-1151.07, -39.49, 23.8], [-1151.47, -31.3, 14.11], [-1137.43, -21.61, 11.38], [-1149.33, -23.91, 19.14], [-1156.46, -17.33, 24.22], [-1150.3, -12.59, 14.88], [-1156.21, -9.75, 22.84], [-1157.49, -3.02, 25.99]]
{
let seed=558431
 const rand74=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967496)
 const pos=[],uv=[],ix=[],sprigs=[],crowns74=[]
 const thick66=[],tips66=[]
function limb(a,b,r,s,n=5){
 if(s<.024&&r<.098&&s>.009)tips66.push([a,b,s])
 if(r>=.088)for(let f=0;f<6*n;f++)thick66.push(ix.length+f)
 
  const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(.62,0,.81)).normalize(),v=axis.clone().cross(u)
  const k=pos.length/3,stop=a.distanceTo(b)
  for(let i=0;i<=n;i++){
    const t=i/n*tau,d=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
    pos.push(...a.clone().addScaledVector(d,r).toArray(),...b.clone().addScaledVector(d,s).toArray())
    uv.push(i/n,0,i/n,stop/Math.max(1.7,r*6))
    const j=k+2*i
    if(i)ix.push(j-2,j,j+1,j-2,j+1,j-1)
  }
 }
 grove74.push([-871.83,-27.76,19.92],[-877.83,-36.17,14.4],[-872.03,-39.93,15.38],[-881.69,-29.32,18.64],[-875.51,-29.06,18.95],[-887.58,-24.86,11.21],[-856.7,-49.67,23.5],[-849.89,-56.35,22.37],[-850.03,-61.51,20.78],[-847.3,-79.34,17.1],[-845.96,-91.59,19.43])
 grove74.push([-1089.94,-225.36,14.12],[-1101.83,-228.9,13.93],[-1113.6,-230.3,10.4])
 let saved89
 grove74.push([-1062.86,-216.95,5.06],[-1065.86,-216.31,5.06])
 for(const [x,z,h] of grove74){
   if(x===-1062.86)saved89=seed
    
    const root=quay12(x,z);root.y=floor(root.x,root.z)-.145
    const skew=(h<6?.29:1.)*(rand74()*.87+.28),baseH=h<6?.284+.076*rand74():.081+.112*rand74(),branchPhase=rand74()*1.14,reach=.813+.723*rand74(),curl=rand74()-.48,twist=.26+.53*rand74(),a=rand74()*tau,r=(.0142*h+.036)*(.78+.46*rand74()),tone=[0x668130,0x597928,0x789244,0x54752e][Math.floor(rand74()*4)]
    const at=(d,k,l)=>root.clone().add(V(d*Math.sin(l),h*k,d*Math.cos(l)))
    for(let i=0;i<5;i++){
      const end=at(.66+.4*rand74(),0,a+i*tau/5)
      end.y=floor(end.x,end.z)-.084;limb(at(0,.026,0),end,r*.56,.045,4)
    }
    let prev=root
    for(let j=0;j<6;j++){
      const t=baseH+(j+(j>0&&j<5?(rand74()-.5)*.49:0))*(.842-baseH)/5,p=at(.16*skew+t*skew*1.315+.233*Math.sin(j*1.7),t,a+j*curl+.15*Math.sin(j))
      limb(prev.clone().lerp(p,-.04),p,r*(j?1-.141*j:1.32),r*(.88-.145*j),j<2?8:6)
      if(j>=1||baseH>.145)for(let k=0;k<(j?3:1);k++){
        const d=(h<6?1.26:1.)*h*reach*(.119+.15*rand74())*(1.-.49*T.MathUtils.smoothstep(t,.5,.9)),l=a+branchPhase+2.39*j+2.09*k+rand74()*.83
        const elbow=at((.38+.25*rand74())*d,t+.022+rand74()*.092,l+.2*curl),tip=at(d,t+.051+.117*rand74(),l+twist*.42)
        limb(p,elbow,r*(1.-t)*.62,r*.197)
        limb(elbow,tip,r*.23,.021,4)
        const center=elbow.clone().lerp(tip,.63)
        crowns74.push([center,h*.134,tone])
        for(let q=0;q<4;q++){
          const phi=rand74()*tau,rho=h*.083*rand74()
          const m=center.clone().add(V(Math.cos(phi)*rho,(rand74()-.29)*h*.111,Math.sin(phi)*rho))
          sprigs.push([m,(h<6?1.41:1.)*h*(.154+rand74()*.079),rand74()*tau,rand74()*Math.PI,tone,.63+.44*t+.229*rand74()])
        }
      }
      prev=p
    }
 }
 for(const [x,z,r] of [[-1092.51,-223.32,1.79],[-1083.97,-222.13,1.3],[-1106.64,-228.22,1.49],[-1123.7,-222.91,2.79],[-1136.28,-174.18,2.47],[-1135.29,-145,2.95],[-1142,-115.3,1.99]]){
   
   for(let i=0;i<30;i++){
      const a=rand74()*tau,d=r*rand74()
      const X=x+d*Math.cos(a),Z=z+d*Math.sin(a),q=quay12(X,Z)
      if(terrain74(-X,Z)[0]<1.46)continue
      
      q.y=flowerHeight74(-X,Z)+.058
      const t=rand74()*.48+.225
      const tip=q.clone().add(V(.19*Math.sin(a),t,.18*Math.cos(a)))
      limb(q.clone().add(V(0,-.17,0)),tip,.015,.006,3)
      for(let j=0;j<3;j++)sprigs.push([tip,t*1.93,rand74()*tau,rand74()*2.2,0x697b29,.41+.45*rand74()])
   }
 }
 seed=saved89
 for(const [x,z,h] of brush75){
   const root=quay12(-x,z)
   root.y=flowerHeight74(x,z)-.069
   const color=[0x52632d,0x657c29,0x557c31,0x485321][Math.floor(rand74()*4)]
   const origin=root.clone().add(V((rand74()-.5)*.24,.17*h,(rand74()-.5)*.17))
   limb(root,origin,.054,.038,5)
   for(let j=0;j<4;j++){
     const a=rand74()*tau,t=h*(j?.47+rand74()*.49:1),d=t*(.15+.23*rand74())+.085
     const p=root.clone().add(V(d*Math.cos(a),t*(.33+.21*rand74()),d*Math.sin(a)))
     const tip=p.clone().add(V(d*.473*Math.cos(a+.6),t*.461,d*.473*Math.sin(a+.6)))
     limb(origin,p,.029,.016,4);limb(p,tip,.017,.007,3)
     const side=p.clone().add(V(.23*Math.cos(a+.83),t*.221,.19*Math.sin(a+.83)))
     limb(p,side,.014,.006,3)
     sprigs.push([side,Math.min(1.46,.63+t*.473),rand74()*tau,rand74()*1.84,color,.62+rand74()*.19])
     for(let k=0;k<4;k++){
       const q=p.clone().lerp(tip,k*.414-.29)
       sprigs.push([q,Math.min(1.46,.68+t*.476),rand74()*tau,rand74()*1.84,color,.55+.133*k])
     }
   }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 const trunks74=new T.Mesh(g,bark);trunks74.castShadow=trunks74.receiveShadow=true;scene.add(trunks74)
 const twigs=twigs66(tips66)
 const stem66=new T.BufferGeometry()
 for(const key in g.attributes)stem66.setAttribute(key,g.attributes[key])
 stem66.setIndex(thick66.map(i=>g.index.array[i]))
 const bare66=new T.Mesh(stem66,bark)
 bare66.visible=false;bare66.receiveShadow=true;scene.add(bare66)
 
 const material=spray.clone();material.alphaTest=.363;material.map=sprayMap63
 material.onBeforeCompile=s=>{
   Object.assign(s.uniforms,U,{snow63:U.snow})
   s.vertexShader='uniform float breeze,elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=min(.054,breeze*.005)*sin(elapsed*1.74+instanceMatrix[3].x*.58+instanceMatrix[3].z*.14+position.y*1.6);')
   s.fragmentShader='uniform float snow63;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.78,.74),snow63*.66);')
 }
 const leaflet87=new T.PlaneGeometry(1,1,2,2)
 const pos87=leaflet87.attributes.position
 for(let j=0;j<pos87.count;j++){const x=pos87.getX(j),y=pos87.getY(j);pos87.setZ(j,.14-.56*x*x-.4*y*y+.26*x*y)}
 leaflet87.computeVertexNormals()
 const leaves74=new T.InstancedMesh(leaflet87,material,sprigs.length)
 sprigs.forEach(([p,s,a,b,tone,t],i)=>{
    instance(leaves74,i,p.x,p.y,p.z,s,s,s,a,b)
    leaves74.setColorAt(i,C(tone).multiplyScalar(t))})
 leaves74.receiveShadow=leaves74.castShadow=true;scene.add(leaves74)
 const far=new T.InstancedMesh(crownG,leaf,crowns74.length)
 crowns74.forEach(([p,s,tone],i)=>{
   instance(far,i,p.x,p.y,p.z,s*1.23,s*.911,s*1.23,i*2.39,i*1.78);far.setColorAt(i,C(tone))})
 scene.add(far)
 const center=quay12(-1127,-182)
 const update63=()=>{const d=cam.position.distanceTo(center);leaves74.visible=d<96;far.visible=d>=96&&d<470;trunks74.visible=d<174;twigs.visible=winter66&&d<124;bare66.visible=d>=174&&d<430;material.color.copy(leaf.color);if(winter66){leaves74.visible=false;far.visible=d>=150&&d<430}}
 update63();const old=foliage;foliage=()=>{update63();old()}
}
{
 const crowns=[],stems=[]
 for(const [s,z,y,h] of tops75){
   const p=quay12(-s,z)
   p.y=y-.8
   stems.push([p,h])
   for(let j=0;j<3;j++){
     const a=j*2.39+s,t=h*(j===0?.34:.27)
     crowns.push([p.clone().add(V(Math.cos(a)*h*.128,h*(.689-.1*j),Math.sin(a)*h*.128)),t,a])
   }
 }
 const can=new T.InstancedMesh(crownG,leaf,crowns.length),wood=new T.InstancedMesh(new T.CylinderGeometry(.13,.21,1,4,1,true),bark,stems.length)
 stems.forEach(([p,h],i)=>instance(wood,i,p.x,p.y+h*.34,p.z,1,h*.68,1,0))
 crowns.forEach(([p,t,a],i)=>{
    instance(can,i,p.x,p.y,p.z,t,t*1.17,t,a)
    can.setColorAt(i,C([0x47702e,0x597928,0x6a8c34,0x54752e][i%4]).multiplyScalar(.69+.19*Math.sin(i)))
 })
 scene.add(can,wood)
 const old=foliage,center=quay12(-1350,-110)
 foliage=()=>{old();can.visible=wood.visible=cam.position.distanceToSquared(center)<850*850}
}

