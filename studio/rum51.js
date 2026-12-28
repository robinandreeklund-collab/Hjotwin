// Residential windows. Insert after duvan, before render tiles are partitioned.
// Original room back walls. No photos or code from third-party repos are bundled.
function roomWalls51(){
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=c.height=1024
 let seed=86651
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function rect(color,x,y,w,h){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function glow(x,y,r,color){
 const light=g.createRadialGradient(x,y,0,x,y,r);light.addColorStop(0,color);light.addColorStop(1,'#ffd7a800')
 rect(light,x-r,y-r,2*r,2*r)}
 for(let i=0;i<16;i++){
 g.save();g.translate((i%4)*256,(i>>2)*256);g.beginPath();g.rect(0,0,256,256);g.clip()
 rect(['#ba9776','#9a8265','#cebc99','#7f8980','#95735f','#b4a894'][i%6],0,0,256,256)
 for(let j=0;j<57;j++)rect('#261e1410',4.5*j,0,1.3,207)
 for(let j=0;j<2300;j++)rect('#1a171412',rand()*256,rand()*256,1,1)
 rect('#3a292c70',0,206,256,50);rect('#f6d19f88',0,211,256,4)
 rect('#50352f',0,226,256,30)
 rect('#fcdfae',0,3,256,5);rect('#806d54',0,8,256,2)
 const x=i%3===0?37:i%3===1?101:130
 rect('#120d0c55',x-4,56,85,58);rect('#4e3827',x,53,79,56)
 rect('#eee2be',x+3,56,73,50);rect('#a19987',x+9,62,61,38)
 for(let j=0;j<6;j++){
 g.fillStyle=['#7b816d','#71746a','#666758','#625449','#53483f','#443e32'][j];g.beginPath()
 g.moveTo(x+9,100);for(let k=0;k<=61;k++)g.lineTo(x+9+k,76+j*3+4*Math.sin((x+k)*.112+j+rand()*.21));g.lineTo(x+70,100);g.fill()}
 const L=i%3===0?182:17
 rect('#3e302a',L,51,59,157);rect('#171b19',L+3,54,53,153)
 for(let k=0;k<5;k++){
 const Y=80+29*k
 for(let j=0;j<12;j++){
 const h=12+rand()*12
 rect(['#725649','#9c8258','#594b41','#626052','#985c42','#524f49','#a6987a'][Math.floor(rand()*7)],L+4+4.3*j,Y-h,3.8,h)}
 rect('#855844',L+1,Y,57,3)}
 const lampX=i%3===0?70:170
 rect('#362a21',lampX-44,164,85,49);rect('#614436',lampX-47,162,91,5)
 rect('#a37b52',lampX-9,159,18,3);rect('#524331',lampX-1,132,2,28)
 glow(lampX,134,103,'#ffb458d0');glow(lampX,140,38,'#ffdda0e0')
 g.fillStyle='#ffefb9';g.beginPath();g.moveTo(lampX-12,112);g.lineTo(lampX+12,112);g.lineTo(lampX+18,137);g.lineTo(lampX-18,137);g.fill()
 for(let j=0;j<9;j++)rect('#efb16e66',lampX-13+j*3,113,1,23)
 const Vx=lampX+(i%2?29:-28)
 rect('#755b41',Vx-7,150,14,12)
 for(let j=0;j<34;j++){g.fillStyle=j%3?'#3b4025':'#515332';g.beginPath();g.ellipse(Vx+rand()*23-11.5,138+rand()*15,3,7,rand()*6.28,0,6.28);g.fill()}
 if(i%4===0){
 rect('#453932',66,185,148,38);rect('#766353',71,170,135,36)
 for(let j=0;j<3;j++){rect('#5f524a',73+44*j,172,42,30);rect('#4a3e34',73+44*j,202,42,8)}
 rect('#99887b',88,175,25,24)}
 g.restore()
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return t
}
const lightWalls51={value:roomWalls51()},lightTime51={value:0}
const lightStats51=[]
function addWindows51(g,m,common){
 const p=g.attributes.position,uv=g.attributes.uv
 const coord=new Float32Array(p.count*4)
 let homes=0
 for(let i=0;i+5<p.count;i+=6){
 let x=0,y=0,z=0,u0=10,v0=10,u1=-10,v1=-10
 for(let j=i;j<i+6;j++){
 x+=p.getX(j)/6;y+=p.getY(j)/6;z+=p.getZ(j)/6
 u0=Math.min(u0,uv.getX(j));v0=Math.min(v0,uv.getY(j));u1=Math.max(u1,uv.getX(j));v1=Math.max(v1,uv.getY(j))}
 if(v0<.57||u1-u0<.01||v1-v0<.01)continue
 homes++
 const random=k=>{const s=Math.sin(x*11.915+z*2.613+y*9.39+k*28.15)*5836.22;return s-Math.floor(s)}
 const seed=random(0),idx=Math.floor(random(1)*16)
 for(let j=i;j<i+6;j++){
 coord[j*4]=(uv.getX(j)-u0)/(u1-u0);coord[j*4+1]=(uv.getY(j)-v0)/(v1-v0)
 coord[j*4+2]=seed;coord[j*4+3]=idx+1}
 }
 lightStats51.push([common,homes,p.count/6])
 g.setAttribute('pane51',new T.BufferAttribute(coord,4))
 const before=m.onBeforeCompile
 m.customProgramCacheKey=()=>common?'windowNear51':'windowCraft51'
 const prior=m.onBeforeRender
 m.onBeforeRender=function(...a){prior.apply(this,a);lightTime51.value=Number($('time').value)/60}
 m.onBeforeCompile=function(s,r){
 before.call(this,s,r)
 Object.assign(s.uniforms,{roomWall51:lightWalls51,clock51:lightTime51,day51:U.day,rain51:U.wet})
 s.vertexShader='attribute vec4 pane51; varying vec4 p51;varying vec3 d51;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 p51=pane51;
 vec3 ray51=position-cameraPosition;
 vec3 normal51=normalize(normal);
 d51=vec3(dot(ray51,vec3(normal51.z,0.,-normal51.x)),ray51.y,abs(dot(ray51,normal51)));`)
 s.fragmentShader='uniform sampler2D roomWall51;uniform float clock51,day51,rain51;varying vec4 p51;varying vec3 d51;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 if(p51.w>.5){
 vec2 P=p51.xy;
 float key=p51.z,id=floor(p51.w-.5),dist=length(d51);
 float randA=fract(key*13.481+.132),randB=fract(key*71.37+.57);
 float localHour=clock51<4.?clock51+24.:clock51;
 float evening=1.-smoothstep(20.8+randA*3.41,21.5+randA*3.41,localHour);
 float wake=smoothstep(5.1+randB*3.,5.72+randB*3.,clock51)*(1.-smoothstep(8.,11.,clock51));
 float routine=max(wake,evening*smoothstep(10.,15.,localHour));
 float lit=(1.-smoothstep(.19,.89,day51-.16*rain51))*smoothstep(.26,.35,key)*mix(.027,1.,routine);
 vec2 slope=d51.xy/max(d51.z,.5);
 float front=1./sqrt(1.+dot(slope,slope));
 vec2 border=min(P,1.-P);
 float aperture=smoothstep(.011,.073,min(border.x,border.y));
 ${common?`vec2 bars=abs(vec2(P.x-.5,P.y-.728));
 aperture*=smoothstep(.037,.066,bars.x)*smoothstep(.025,.056,bars.y);
 aperture*=smoothstep(.067,.12,border.x)*smoothstep(.027,.064,border.y);`:''}
 float level=mix(.51,1.047,randB)*lit*aperture*smoothstep(.035,.57,front);
 vec3 tint=mix(vec3(1.,.61,.337),vec3(.895,.86,.744),smoothstep(.56,1.,randA));
 vec3 radiance=vec3(.33,.255,.204);
 float px=max(fwidth(P.x),fwidth(P.y));
 if(dist<95.&&level>.0001){
 // Follow the transmitted ray through a room in pane-local coordinates.
 vec2 origin=vec2(.5,.46)+(P-.5)*vec2(.34,.55);
 vec2 ray=slope*vec2(.75,.91);
 vec2 face=(step(vec2(0.),ray)-origin)/(ray+mix(vec2(-.0001),vec2(.0001),step(vec2(0.),ray)));
 float travel=min(1.,min(face.x,face.y));
 vec2 at=clamp(origin+ray*travel,.008,.992);
 vec2 tile=vec2(mod(id,4.),3.-floor(id/4.));
 vec3 back=texture2D(roomWall51,(tile+at)*.25).rgb;
 vec3 wall=vec3(.49,.39,.27)*mix(.52,1.07,at.y);
 if(face.y<face.x)wall=at.y>.5?vec3(.467,.39,.32):vec3(.12,.066,.037);
 wall*=.64+.31*travel;
 vec3 radianceNear=mix(wall,back,smoothstep(.959,1.,travel));
 // Pendant on a plane closer than the pictures and the bookcase.
 vec2 q=origin+ray*.302-vec2(.375+.25*randB,.641+.122*randA);
 float pendant=smoothstep(.262,.302,travel)*step(.21,randA);
 float halo=exp(-15.*length(q));
 float cord=(1.-smoothstep(.0007,.003,abs(q.x)))*step(.04,q.y)*(1.-smoothstep(.008,.04,px));
 float edge51=min(.017,.28*px);
 float lamp=(1.-smoothstep(.048-edge51,.057+edge51,abs(q.x)+q.y*.38))*(1.-smoothstep(.032-edge51,.039+edge51,abs(q.y)));
 radianceNear=mix(radianceNear,vec3(.039,.024,.021),cord*pendant);
 radianceNear+=vec3(1.88,1.23,.776)*(lamp+halo*.52)*pendant;
 float shade=.989-.31*randA*randA;
 radianceNear=mix(radianceNear,vec3(.106,.092,.067)*(.72+.18*cos(P.y*246.)*(1.-smoothstep(.003,.018,px))),smoothstep(shade-.012,shade,P.y)*step(.62,randB));
 // Near curtains, tied back and kept stationary with respect to the frame.
 float hem=.017+randA*.088+.11*pow(abs(P.y-.45)*1.8,2.);
 float drape=(1.-smoothstep(hem-.009,hem+.01,border.x))*step(.23,randB);
 radianceNear=mix(radianceNear,vec3(.37,.299,.246)*(.84+.21*cos(P.x*141.)*(1.-smoothstep(.005,.028,px))),drape*.91);
 radiance=mix(radianceNear,radiance,smoothstep(35.,95.,dist));
 }
 
 totalEmissiveRadiance=.007*diffuseColor.rgb+level*tint*radiance;
 totalEmissiveRadiance+=vec3(.015,.021,.029)*(1.-front)*(.29+day51)*aperture;
 }`)
 }
}
addWindows51(panelG,paneMat,true)
scene.traverse(o=>{if(o.isMesh&&o.material.map===textureAtlas&&o.material.emissiveMap===textureAtlas)addWindows51(o.geometry,o.material,false)})
if(location.hash==='#fonster51'){
 stop();place(5);manual();$('season').selectedIndex=1;$('time').value=1210;setWeather(0);update()
 cam.position.set(-356,floor(-356,55)+1.68,55);cam.lookAt(-359,cam.position.y,64);resetWalk();pitch=.27
}
