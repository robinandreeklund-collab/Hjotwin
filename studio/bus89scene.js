const station89=(()=>{
 const root=new T.Group(),cube=new T.BoxGeometry(),mats=new Map(),posts=[],vehicles=[],bays={A:[-204.2,226.1],B:[-212.9,226],C:[-222.2,226.7],D:[-233,228.04]}
 root.name='Hjo busstation · Bangatan';scene.add(root)
 root.position.copy(quay12(0,0));root.rotation.y=-Math.atan2(dock12.u[1],dock12.u[0])
 function ground(x,z){const q=quay12(x,z);return floor(q.x,q.z)}
 function mat(c){
 if(typeof c!=='string')return c
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.7}))
 return mats.get(c)}
 function box(g,x,y,z,w,h,d,c,geo=cube){
 const m=new T.Mesh(geo,mat(c));g.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);m.receiveShadow=true;return m}
 function panel(g,x,y,z,w,h,ang,bg,fg,title,sub='',light=false){
 const c=document.createElement('canvas');c.width=512;c.height=Math.max(68,Math.round(512*h/w))
 const a=c.getContext('2d');a.fillStyle=bg;a.fillRect(0,0,512,c.height);a.fillStyle=fg;a.textAlign='center';a.textBaseline='middle'
 a.font='bold '+Math.floor(c.height*(sub?.45:.76))+'px Arial';a.fillText(title,256,c.height*(sub?.34:.53),473)
 if(sub){a.font='bold '+Math.floor(c.height*.24)+'px Arial';a.fillText(sub,256,c.height*.77,466)}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,toneMapped:!light}))
 g.add(m);m.position.set(x,y,z);m.rotation.y=ang;return m}
 function pack(g){
 const bins=new Map()
 for(const m of [...g.children])if(m.geometry===cube&&!m.material.transparent){if(!bins.has(m.material))bins.set(m.material,[]);bins.get(m.material).push(m)}
 for(const [a,ls]of bins)if(ls.length>1){let m=new T.InstancedMesh(cube,a,ls.length);ls.forEach((v,i)=>{v.updateMatrix();m.setMatrixAt(i,v.matrix);g.remove(v)});m.receiveShadow=true;g.add(m)}
 }
 const dark='#243d43',rail='#8c9794',white='#e5e6db',glass=new T.MeshStandardMaterial({color:'#759d9d',roughness:.21,transparent:true,opacity:.32,depthWrite:false})
 const island=new T.Group();root.add(island)
 for(const [id,[x,z]]of Object.entries(bays)){
 const y=ground(x,z)
 const pole=x+2.01
 box(island,pole,y+1.5,z,.072,3,.072,rail)
 box(island,pole,y+2.49,z,.64,.76,.105,dark)
 for(const side of [-1,1])panel(island,pole,y+2.49,z+side*.054,.6,.71,side<0?Math.PI:0,'#063859','#ffffff',id,'Hjo busstation')
 box(island,pole,y+1.42,z,.39,.61,.09,rail)
 panel(island,pole,y+1.42,z+.05,.36,.56,0,'#f3f2ea','#184768',({A:'402',B:'415',C:'406',D:'D'})[id],'Västtrafik')
 for(let j=-4;j<=4;j++){
 const u=x+j*.88,v=z-.56-(j*.88)*(id==='D'||id==='C'?.12:0),h=ground(u,v)
 box(island,u,h+.022,v,.873,.048,.29,'#c6bda8').rotation.y=id==='D'||id==='C'?.115:0
 for(let k=0;k<4;k++)box(island,u,h+.052,v-.096+k*.065,.84,.013,.024,'#e1d6b7').rotation.y=id==='D'||id==='C'?.115:0
 }
 }
 for(const [x,z,len] of [[-233.3,231.38,7.36],[-219.2,230.45,15.48],[-205.94,231.29,7.26]]){
 const y=ground(x,z)
 for(let j=0;j<=Math.round(len/1.82);j++){
 const v=x+len*(j/Math.round(len/1.82)-.5)
 for(const k of [-1,1])box(island,v,y+1.24,z+k*1.1,.07,2.73,.072,dark)
 if(j)box(island,v-len/Math.round(len/1.82)/2,y+2.54,z,len/Math.round(len/1.82)-.04,.065,2.66,'#607877')
 }
 for(const k of [-1,1]){
 box(island,x+k*len/2,y+1.35,z,.028,2.19,2.2,glass)
 box(island,x,y+2.49,z+k*1.29,len+.14,.169,.093,dark)
 box(island,x,y+1.28,z+k*1.09,len,k===1?.06:.035,.042,rail)
 }
 box(island,x,y+1.32,z+1.1,len,2.22,.025,glass)
 for(let j=-1;j<2;j++)box(island,x,y+.51,z+.52+j*.159,len-.68,.067,.144,'#a47b51')
 for(let u=-len/2+.63;u<len/2;u+=2.2)box(island,x+u,y+.22,z+.51,.09,.55,.42,dark)
 posts.push([x,z,len])
 }
 pack(island)
 const route=new T.CatmullRomCurve3([[-250,256],[-249.4,245],[-248.8,233],[-246,227.5],[-238,224.3],[-229,223.31],[-219,222.05],[-208,221.86],[-200,221.93],[-193,224],[-189,229],[-187.7,240],[-186.7,255]].map(([x,z])=>V(x,0,z)))
 const L=route.getLength(),track=Array.from({length:401},(_,i)=>{let v=route.getPointAt(i/400);v.y=ground(v.x,v.z);return v})
 const sample=s=>{let u=T.MathUtils.clamp(s/L*400,0,399.999),i=Math.floor(u);return track[i].clone().lerp(track[i+1],u-i)}
 const marks={}
 for(const [id,[x]]of Object.entries(bays))marks[id]=track.findIndex(q=>q.x>=x-4.6)*L/400
 const rubber='#181e22',blue='#0877b8',windowMat=new T.MeshStandardMaterial({color:'#162f3d',roughness:.17,metalness:.27}),lamp=new T.MeshBasicMaterial({color:0xfff3cf})
 function coach(){
 const g=new T.Group();root.add(g)
 const wheels=[],doors=[]
 box(g,0,1.66,0,11.94,2.53,2.44,blue)
 box(g,0,3.019,0,11.89,.18,2.43,white)
 box(g,-.65,3.23,0,5.55,.27,1.84,'#bdc9cb')
 box(g,0,.32,0,11.82,.33,2.38,blue)
 box(g,0,.14,0,11.95,.07,2.6,new T.MeshBasicMaterial({color:0x11151c,transparent:true,opacity:.25}))
 for(const k of [-1,1]){
 box(g,0,2.065,k*1.23,11.89,1.52,.038,rubber)
 for(let i=0;i<10;i++){
 const x=-5.35+i*1.186
 if(k>0&&[4,5,9].includes(i))continue
 box(g,x,2.02,k*1.258,1.136,1.247,.037,windowMat)
 box(g,x,2.53,k*1.279,1.11,.034,.018,'#446774')
 }
 box(g,0,1.179,k*1.236,11.86,.072,.036,white)
 for(let j=0;j<14;j++)box(g,-5.64+j*.094,.86,k*1.242,.042,.46,.032,dark)
 for(const x of [-3.23,3.39]){
 const wheel=new T.Group();g.add(wheel);wheel.position.set(x,.5,k*1.222);wheels.push(wheel)
 for(const [r,d,offset,c]of [[.547,.13,0,rubber],[.34,.14,.025,rail],[.165,.14,.052,dark]]){
 const m=box(wheel,0,0,k*offset,r,d,r,c,new T.CylinderGeometry(1,1,1,28));m.rotation.x=Math.PI/2}
 for(let i=0;i<8;i++)box(wheel,.246*Math.sin(i*.7854),.246*Math.cos(i*.7854),k*.107,.048,.048,.025,dark)
 }
 box(g,5.48,2.56,k*1.449,.073,.06,.47,rubber)
 box(g,5.48,2.29,k*1.69,.122,.47,.194,rubber)
 box(g,5.99,.74,k*.91,.06,.15,.46,lamp)
 box(g,-5.992,.98,k*1.08,.052,.46,.13,'#b52f20')
 }
 for(const x of [-.56,.62,5.32]){
 box(g,x,1.477,1.281,1.168,2.557,.044,rubber)
 for(const k of [-1,1]){
 const m=box(g,x+k*.281,1.504,1.311,.511,2.29,.047,windowMat);doors.push([m,m.position.x,k])
 }}
 box(g,5.985,1.904,0,.056,1.865,2.425,windowMat)
 for(const k of [-1,1])box(g,6.019,1.387,k*.51,.029,.035,.92,rubber).rotation.x=.26
 box(g,-5.991,2.132,0,.042,1.34,2.321,windowMat)
 box(g,6.012,.539,0,.04,.32,1.43,dark)
 for(let i=0;i<5;i++)box(g,6.039,.436+i*.055,0,.022,.018,1.36,rail)
 panel(g,6.063,.31,0,.5,.122,Math.PI/2,'#eeeeea','#142035','HJO 089')
 pack(g)
 return {g,wheels,doors,signs:[]}
 }
 function drive(bus,s,entry,open){
 const {g,wheels,doors,signs}=bus,a=sample(s-3.23),b=sample(s+3.39),v=sample(s),axis=b.clone().sub(a)
 g.visible=true;g.position.copy(v);g.position.y=(a.y+b.y)*.5+.042
 g.rotation.order='YXZ';g.rotation.y=-Math.atan2(axis.z,axis.x);g.rotation.z=Math.atan2(axis.y,6.62)
 for(const m of wheels)m.rotation.z=-s/.547
 for(const [m,x,k]of doors){m.position.x=x+k*open*.453;m.position.z=1.311+.12*open}
 const label=entry.n+'   '+(entry.p?entry.name:'Hjo busstation')
 if(label!==bus.label){
 for(const m of signs){g.remove(m);m.material.map.dispose();m.material.dispose();m.geometry.dispose()}
 bus.label=label;signs.length=0
 for(const [x,y,z,w,h,r] of [[6.024,2.597,0,2.34,.395,Math.PI/2],[3.25,2.46,1.3,2.28,.374,0],[-6.026,2.49,0,1.95,.37,-Math.PI/2]])signs.push(panel(g,x,y,z,w,h,r,'#101715','#ffcd57',label,'',true))
 }
 }
 return {root,track,L,marks,vehicles,sample,coach,drive,posts}
})()
