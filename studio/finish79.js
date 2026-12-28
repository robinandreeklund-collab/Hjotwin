// Same travelling waves drive the water mesh, its optical slope and moored hulls.
const wave38=Array.from({length:4},()=>new T.Vector4())
const waveTime38={value:0},wind38={value:0}
const coast38=await new T.TextureLoader().loadAsync('shore38.png')
coast38.flipY=false;coast38.generateMipmaps=false;coast38.minFilter=T.LinearFilter
const grid=new T.PlaneGeometry(2,2,352,328),pos=grid.attributes.position
for(let j=0;j<pos.count;j++){
 const spread=x=>x*194+Math.pow(x,15)*4800
 const p=quay12(spread(pos.getX(j)),spread(-pos.getY(j))-25)
 pos.setXYZ(j,p.x,-p.z,0)
}
grid.computeBoundingSphere();water.geometry=grid
const spec38=[[12.7,.0,.53],[7.3,.39,.255],[5.3,-.56,.156],[3.72,.92,.059]]
let az38=U.bearing.value,speed38=U.breeze.value
function lake38(dt){
 const diff=U.bearing.value-az38
 az38+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-dt*1.35))
 speed38=T.MathUtils.damp(speed38,U.breeze.value,1.35,dt)
 const [c,d]=dock12.u
 const exposure=cl(-d*Math.cos(az38)+c*Math.sin(az38),0,1)
 const amplitude=(.004+Math.min(1.25,Math.pow(speed38/13,1.48))*(.13+.24*exposure))*cl(w.strength.value/.55,0,1.35)*(1-U.ice.value)
 wind38.value=exposure;waveTime38.value+=dt
 for(const [i,[length,a,weight]] of spec38.entries()){
 const k=2*Math.PI/length
 wave38[i].set(k*Math.cos(az38+a),k*Math.sin(az38+a),Math.sqrt(9.81*k),weight*amplitude)}
}
lake38(0)
function shelter38(x,z){
 const sm=T.MathUtils.smoothstep
 const bank=-117+.00208*x*x
 const lee=sm(z-bank,-3,9)*(1-sm(Math.abs(x),98,130))
 const port=sm(z,-49,12)*(1-sm(Math.abs(x),76,107))
 return (1-lee*(.36+.44*wind38.value))*(1-port*.49)*(1-sm(z,115,148))
}
const buoy38={y:0,dx:0,dz:0}
function hull38(p){
 const [x,z]=local12(p),f=shelter38(x,z)
 let y=0,dx=0,dz=0
 for(const v of wave38){
 const a=v.x*p.x+v.y*p.z-v.z*waveTime38.value,k=v.w*Math.cos(a)
 y+=v.w*Math.sin(a);dx+=v.x*k;dz+=v.y*k}
 buoy38.y=y*f;buoy38.dx=dx*f;buoy38.dz=dz*f;return buoy38
}
Object.assign(w,{sets38:{value:wave38},beat38:waveTime38,fetch38:wind38,coast38:{value:coast38}})
const vary38='varying vec4 sea38; varying vec2 uv38;\n'
water.material.vertexShader=vary38+'uniform vec4 sets38[4]; uniform float beat38,fetch38;\n'+water.material.vertexShader.replace('mirrorCoord = modelMatrix * vec4( position, 1.0 );',`
 vec3 shifted=position;vec2 p=shifted.xy*vec2(1.,-1.);
 vec2 r38=p-vec2(47.608005,-96.873568);
 float x38=dot(r38,vec2(-.55456148,.83214276)),z38=dot(r38,vec2(-.83214276,-.55456148));
 uv38=vec2(x38,z38)/320.+.5;
 float bank38=-117.+.00208*x38*x38;
 float lee38=smoothstep(-3.,9.,z38-bank38)*(1.-smoothstep(98.,130.,abs(x38)));
 float port38=smoothstep(-49.,12.,z38)*(1.-smoothstep(76.,107.,abs(x38)));
 float gain38=(1.-lee38*(.36+.44*fetch38))*(1.-port38*.49)*(1.-smoothstep(115.,148.,z38))*(1.-smoothstep(155.,350.,length(vec2(x38,z38+25.))));
 gain38*=1.-smoothstep(86.,101.,z38)*(1.-smoothstep(7.,13.,abs(x38-164.)));
 vec3 sum38=vec3(0.);
 for(int j=0;j<4;j++){
 vec4 v=sets38[j];float a=dot(v.xy,p)-v.z*beat38;
 sum38+=v.w*vec3(sin(a),v.xy*cos(a));}
 sea38=vec4(sum38*gain38,gain38);
 shifted.z=sea38.x;
 mirrorCoord=modelMatrix*vec4(shifted,1.);
`).replace('modelViewMatrix * vec4( position, 1.0 )','modelViewMatrix * vec4( shifted, 1.0 )')
water.material.fragmentShader=vary38+'uniform sampler2D coast38;\n'+water.material.fragmentShader.replace('vec3 surfaceNormal=normalize',`
 vec4 contact38=texture2D(coast38,uv38);
 float range38=contact38.r*8.;
 vec2 inward38=(contact38.gb*2.-1.);
 vec2 normal38=mat2(-.55456148,.83214276,-.83214276,-.55456148)*inward38;
 float amp38=(1.-ice)*clamp(breeze*.083,0.,1.24);
 float broken38=exp(-range38*.62)*contact38.a*amp38;
 float crest38=sin(range38*5.-time*3.+rip.x*5.);
 rip=mat2(b.x,b.y,-b.y,b.x)*rip*(.52+.48*sea38.w)+normal38*broken38*crest38*.29;
 vec3 surfaceNormal=normalize`).replace('vec3(0.,1.,0.)+vec3(rip.x','vec3(-sea38.y,1.,-sea38.z)+vec3(rip.x').replace('albedo=mix(albedo',`
 float approach38=max(0.,-dot(b,normal38));
 range38=max(0.,range38-1.42*approach38*step(.95,contact38.a));
 vec2 outlet40=uv38*320.-160.;
 float bankDist40=outlet40.y-(.532*outlet40.x+24.7+.28*sin(.28*outlet40.x));
 float shore40=smoothstep(115.,121.,outlet40.x)*(1.-smoothstep(153.,159.,outlet40.x));
 if(shore40>.01){range38=mix(range38,max(.0,-bankDist40-1.),shore40);contact38.a=.87;approach38=.66;}
 float mouth40=(1.-smoothstep(2.,9.,abs(outlet40.x-164.+1.06*sin(outlet40.y*.32+t))))*smoothstep(89.,111.,outlet40.y);
 albedo=mix(albedo,albedo*.76+vec3(.118,.054,.014)*day,mouth40);
 float proximity38=1.-smoothstep(0.,7.8,range38);
 if(proximity38>.001){
 vec2 wash38=p+normal38*(.28*sin(time*1.91+range38)+.47*sea38.x)+rip*.38;
 vec2 bubble38=texture2D(normalSampler,wash38*.39+time*vec2(.046,-.06)).rg;
 float lace38=texture2D(normalSampler,wash38*1.3+vec2(time*.013,0.)).r;
 float impact38=clamp(.5+sea38.x*2.7+.23*crest38+.27*(bubble38.g-.5),0.,1.);
 float surf38=smoothstep(.43,.75,bubble38.r*.7+lace38*.31+broken38*.51+.22*approach38*exp(-range38*.66)+.26*impact38-.23);
 float laceMask38=(.32+.92*approach38)*proximity38*smoothstep(.1,.63,amp38)*contact38.a*exp(-range38*.45);
 albedo=mix(albedo,albedo*.42+vec3(.012,.082,.077)*day,proximity38*.72);
 albedo=mix(albedo,vec3(.76,.86,.82)*(.05+.92*day)*(.68+.32*shadowMask),min(.91,laceMask38*surf38*(.65+impact38)));
 }
 albedo=mix(albedo`)


const buffer=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,samples:4})
buffer.depthTexture=new T.DepthTexture(1,1)
const post=new T.Scene(),screenCam=new T.OrthographicCamera(-1,1,1,-1,0,1)
const effect=new T.ShaderMaterial({uniforms:{lamps51:{value:0},dockLight51:{value:new T.Vector4(...dock12.o,...dock12.u)},sunScreen:{value:V()},sunTint:{value:sun.color},wet:{value:0},horizon:{value:.5},picture:{value:buffer.texture},depthMap:{value:buffer.depthTexture},px:{value:new T.Vector2()},mini:{value:0},eyeWorld:{value:cam.position},lightDepth:{value:null},invCam:{value:new T.Matrix4()},shadowUV:{value:sun.shadow.matrix},scatter:{value:0},lightVec:U.dir,focusM:{value:0},air:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 uniform vec3 sunScreen,sunTint;uniform sampler2D picture,depthMap;uniform vec2 px;uniform highp sampler2DShadow lightDepth;uniform mat4 invCam,shadowUV;uniform vec3 eyeWorld,lightVec;uniform float scatter;uniform float focusM,air,mini,wet,horizon;varying vec2 v;
uniform vec4 dockLight51;
uniform float lamps51;
uniform highp sampler2DShadow depth61;
uniform mat4 shadow61;
uniform float amount61;
float body61(vec3 world,vec3 N){
 vec3 p=(shadow61*vec4(world+N*.017,1.)).xyz*.5+.5;
 float edge=max(abs(p.x-.5),abs(p.y-.5));
 if(edge>.492||p.z<.0||p.z>1.)return 0.;
 p.z-=.00038;
 vec3 a=vec3(.00089,.00039,0.);
 vec3 b=vec3(-a.y,a.x,0.);
 float v=texture(depth61,p+a)+texture(depth61,p-a)+texture(depth61,p+b)+texture(depth61,p-b);
 if(v>=3.999)return 0.;
   vec3 stat=(shadowUV*vec4(world+N*.056,1.)).xyz;
 float sunlight=texture(lightDepth,stat-vec3(0.,0.,.000037));
 if(sunlight<.01)return 0.;
return amount61*sunlight*(1.-smoothstep(.38,.492,edge))*(1.-v*.25);
}

uniform vec4 cars59[3],heading59[3],street59[5];
uniform int count59;
uniform float night59;
vec3 drive59(vec3 p,vec3 n,vec3 c){
 vec3 E=normalize(eyeWorld-p);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 vec3 sum=vec3(0.);
 float ground=smoothstep(.72,.97,n.y);
 vec3 albedo=clamp(sqrt(max(c,vec3(.0)))*2.8+.085,.1,.79);
 for(int i=0;i<3;i++){
 if(i>=count59)break;
 vec3 rel=p-cars59[i].xyz;
 vec2 f=heading59[i].xy;
 float along=dot(rel.xz,f);
 float signF=along>0.?1.:-1.;
 float t=abs(along)-1.96;
 if(t<-.08||t>23.)continue;
 float x=dot(rel.xz,vec2(f.y,-f.x));
 float y=rel.y-.64-along*heading59[i].z;
 float width=.28+t*.47;
 float reach=(1.-smoothstep(.72,1.42,abs(x-.18*t)/(width+.72)))*(1.-smoothstep(-.075,.012,y/max(.2,t)));
 if(signF<0.)reach=heading59[i].w*(1.-smoothstep(0.,3.8,t))*(1.-smoothstep(.68,1.6,abs(x)))*(1.-smoothstep(.05,.5,y));
 if(reach<=.001||y< -1.6)continue;
 vec3 tint=signF>0.?vec3(.89,.94,1.):vec3(1.,.026,.007);
 float rim=smoothstep(-.08,.32,t)*(1.-smoothstep(13.,23.,t));
 for(int j=0;j<2;j++){
 float dx=x+(j==0?.67:-.67);
 vec3 L=normalize(vec3(-f.x*t*signF-f.y*dx,-y,-f.y*t*signF+f.x*dx));
 float spot=1.-smoothstep(.24,1.46,abs(dx-.12*t)/(width+.12));
 float shine=max(dot(reflect(-L,n),E),0.);
 float spec=ground*wet*(.21+grain*.29)*pow(shine,58.)*exp(-abs(dx)*.24);
 float lambert=max(dot(L,n),0.);
 sum+=cars59[i].w*tint*reach*rim*spot*.63*(albedo*(.14+.92*lambert)+spec)/(1.+.042*t*t);
 }
 }
 if(ground>.01&&wet>.01){
 for(int i=0;i<5;i++){
 vec3 r=street59[i].xyz-p;
 if(dot(r,r)>490.||r.y<1.6)continue;
 vec3 L=normalize(r);
 float k=max(dot(reflect(-L,n),E),0.);
 sum+=street59[i].w*vec3(1.,.62,.29)*ground*wet*(.18+grain*.35)*pow(k,30.)/(1.+.019*dot(r,r));
 }}
 return sum;
}

// p = along the facade, elevation, outward distance. Lighting is evaluated on visible surfaces.
vec3 bay51(vec3 p,float w,float h,float base,float temperature,vec3 color,vec3 normal,vec3 eye){
 float side=abs(p.x),front=p.z;
 float aperture=1.-smoothstep(w-.19,w+.03,side);
 float inRoom=(1.-smoothstep(-.19,.01,front))*aperture*smoothstep(base-.05,base+.09,p.y)*(1.-smoothstep(h+.02,h+.28,p.y));
 float extension=max(0.,front);
 float soft=1.-smoothstep(w-.13,w+.24+extension*.52,side);
 float beam=soft*exp(-extension*extension*.25)*smoothstep(-.12,.06,front);
 float down=clamp(h-p.y,0.,3.);
 float dx=side-.544*w;
 float dz=front+.58;
 vec3 tint=mix(vec3(1.,.51,.19),vec3(1.,.82,.58),temperature);
 float spot=exp(-(dx*dx+dz*dz*.43)/(.05+down*down*.19));
 float radial=1./(1.+.42*down*down+dz*dz*.68+dx*dx);
 float light=inRoom*(.145+.89*spot+.44*radial);
 float ground=smoothstep(.42,.89,normal.y);
 float drop=1.-smoothstep(base+.08,base+1.39,p.y);
 light+=beam*(.14+.46*ground+.067*cos(5.*p.x))*drop;
 // Reflection of a recessed lamp on wet, rough horizontal paving.
 vec3 R=reflect(normalize(p-eye),vec3(0.,1.,0.));
 vec2 projected=p.xz+R.xz*down/max(.08,R.y);
 float glint;
 float streak=abs(abs(projected.x)-.544*w);
 glint=exp(-1.7*streak*streak-.22*(projected.y+.58)*(projected.y+.58));
 float grain=.7+.3*sin(78.*p.z+sin(p.x*66.));
 vec3 baseCol=min(vec3(1.),color*4.8+.022);
 return tint*(light*baseCol+wet*ground*glint*grain*soft*drop*.42);
}
vec3 lampsAt51(vec3 world,vec3 N,vec3 color){
 vec2 a=world.xz-dockLight51.xy,b=eyeWorld.xz-dockLight51.xy;
 mat2 Q=mat2(dockLight51.z,-dockLight51.w,dockLight51.w,dockLight51.z);
 vec2 p=Q*a,e=Q*b;
 float y=world.y;
 vec3 lum=vec3(0.);
 if(p.x>94.46&&p.x<102.2&&p.y>193.4&&p.y<206.34){
  float x=205.9-p.y,z0=p.x-96.94;
  float mid=x<4.63?2.315:x>7.35?9.665:5.99;
  lum+=bay51(vec3(x-mid,y,z0),mid==5.99?1.36:2.315,5.67,3.04,.55,color,N,vec3(205.9-e.y-mid,eyeWorld.y,e.x-96.94));
  vec3 rel=vec3(abs(x-5.99)-1.47,y-5.14,z0-.287);
  float near=dot(rel,rel);
  lum+=vec3(1.,.59,.27)*(.023+color*3.)*smoothstep(-.08,.04,z0)*exp(-near*.39)*(.9/(.12+near));
 }
 if(p.x>72.4&&p.x<96.94&&p.y>203.86&&p.y<211.8){
  float w=33.69/11.,k=floor((p.x-63.25)/w),mid=63.25+(k+.5)*w;
  lum+=bay51(vec3(p.x-mid,y,p.y-205.9),w*.5,5.67,k<7.?3.45:3.19,k<5.?.22:k<9.?.78:.45,color,N,vec3(e.x-mid,eyeWorld.y,e.y-205.9));
 }
 if(p.x>71.6&&p.x<94.5&&p.y>150.9&&p.y<158.86){
  float x=97.25-p.x;
  float mid=x<5.51?4.4:x<8.11?6.62:x<10.56?9.6:x<12.35?11.52:x<14.22?13.17:x<16.49?15.28:x<18.67?17.71:x<20.8?19.63:x<23.22?21.98:24.46;
  vec3 diff=vec3(x-mid-.11,y-4.666,157.66-p.y);
  float d2=dot(diff,diff);
  float fall=1.-smoothstep(1.3,1.66,abs(diff.x));
  float rim=smoothstep(2.65,2.88,y)*(1.-smoothstep(5.36,5.68,y));
  float interior=smoothstep(156.51,156.63,p.y);
  float cone=exp(-(diff.x*diff.x+diff.z*diff.z)*1.3);
  float L=.77*interior*rim*(.34+fall*(.73+cone)/(.46+d2));
  L+=.39*fall*exp(-diff.z*diff.z*.13)*(1.-smoothstep(2.94,3.65,y));
  lum+=vec3(1.,.485,.153)*L*min(vec3(1.),color*5.+.036);
 }
 return lum;
}


 float z(vec2 uv){return .15/(1.-texture2D(depthMap,uv).r*(1.-.15/4700.));}
 void main(){
 vec3 c=texture2D(picture,v).rgb,blur=vec3(0.),halo=vec3(0.);
 float d=z(v),ao=0.,scale=clamp(1250./d,3.,26.);
 for(int i=0;i<16;i++){
 float a=float(i)*2.39996;vec2 r=vec2(cos(a),sin(a))*px*sqrt((float(i)+1.)/16.);
 float diff=d-z(v+r*scale);
 ao+=smoothstep(.015,.25,diff)*(1.-smoothstep(.3,2.1,diff));
 vec3 sampleC=texture2D(picture,v+r*12.).rgb;halo+=max(vec3(0.),sampleC-.95);
 if(focusM>0.){
 float coc=clamp(abs(d-focusM)/max(.3,d)*3.1,0.,6.);
 vec2 tap=v+r*coc;
 blur+=mix(texture2D(picture,tap).rgb,c,step(z(tap),d*.58)*step(focusM*.88,d));
 }
 }
 if(focusM>0.)c=mix(c,blur/16.,.86);
 vec3 wp51=eyeWorld+(invCam*vec4(v*2.-1.,1.,1.)).xyz*d;
 vec3 n51=cross(dFdx(wp51),dFdy(wp51));n51/=max(.0000001,length(n51));
 if(amount61>.001&&d<27.&&n51.y>.5)c*=vec3(1.)-vec3(.69,.64,.53)*body61(wp51,n51);
 if(night59>.001&&d<66.)c+=night59*drive59(wp51,n51,c);
 if(lamps51>.001&&d<95.&&wp51.y>1.8&&wp51.y<7.){
 c+=lamps51*(1.-smoothstep(66.,95.,d))*lampsAt51(wp51,n51,c);
 }
 float haze=(1.-exp(-.00195*min(d,360.)))*air*(1.-smoothstep(600.,1150.,d));
 c=mix(c,mix(vec3(.33,.51,.73),vec3(dot(c,vec3(.2126,.7152,.0722))),.55),haze);
 c*=1.-min(.36,ao*.042)*(1.-smoothstep(60.,220.,d));
 if(wet>.01&&v.y<horizon&&d<45.){
 float grain=fract(sin(dot(floor(v*vec2(900.,720.)),vec2(17.,31.)))*425.35);
 float road=1.-smoothstep(.29,.75,texture2D(picture,v).a);
 float pond=smoothstep(.22,.87,.52+.26*sin(v.x*25.+v.y*67.)+.17*sin(v.y*163.)+.08*grain);
 vec2 uv=vec2(v.x+(grain-.5)*.003,2.*horizon-v.y+(grain-.5)*.017);
 vec3 reflected=texture2D(picture,clamp(uv,.001,.999)).rgb;
 c+=wet*road*(.065+.21*pond)*min(vec3(1.7),reflected)*smoothstep(.002,.045,horizon-v.y);
 }
 c+=halo*.012;c*=1.06-.42*dot(v-.5,v-.5);
 if(sunScreen.z>.001){
 vec2 delta=sunScreen.xy-v;
 float light=0.;
 for(int i=1;i<=16;i++){
 vec2 uv=v+delta*(float(i)/17.);
 light+=smoothstep(600.,1600.,z(uv))*(1.-float(i)/17.);
 }
 c+=sunTint*sunScreen.z*light*.035*max(0.,1.-length(delta)*1.3);
 }
 if(scatter>.00001){
 vec3 rayDir=(invCam*vec4(v*2.-1.,1.,1.)).xyz;
 float span=min(95.,d*length(rayDir));
 rayDir=normalize(rayDir);
 vec3 start=(shadowUV*vec4(eyeWorld,1.)).xyz;
 vec3 travel=(shadowUV*vec4(rayDir*span,0.)).xyz;
 float phase=.25+pow(max(dot(rayDir,lightVec),0.),6.);
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float density=0.;
 for(int j=0;j<12;j++){
  float t=(float(j)+jitter)/12.;
  vec3 p=start+travel*t;
  if(all(lessThan(abs(p.xy-.5),vec2(.498))))density+=texture(lightDepth,p)*exp(-t*span*.014);
 }
 c+=sunTint*scatter*density*span*phase/12.;
 }
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})
post.add(new T.Mesh(new T.PlaneGeometry(2,2),effect))
const split=$('divider')
$('compare').onclick=()=>{split.hidden=!split.hidden;$('compare').classList.toggle('on',!split.hidden)}
$('swipe').oninput=()=>split.style.setProperty('--split',$('swipe').value+'%')
function renderWorld(){
 r.render(scene,cam)
 if(split.hidden)return
 for(const [o,m] of simpleModels)o.material=m
 const extras=[photoRoot,detailRoot,glassProps,leaves,blades],visible=extras.map(o=>o.visible)
 extras.forEach(o=>o.visible=false)
 const was=water.visible
 water.visible=false;plain.visible=true
 const rt=r.getRenderTarget()
 r.setScissorTest(true);r.setScissor(0,0,Math.round((rt?rt.width:innerWidth)*$('swipe').value/100),rt?rt.height:innerHeight)
 sync9();r.render(scene,cam);r.setScissorTest(false)
 extras.forEach((o,i)=>o.visible=visible[i])
 for(const [o,m,full] of simpleModels)o.material=full
 water.visible=was;plain.visible=!was;sync9()
}
function draw(){
 cam.updateMatrixWorld()
 const sp=cam.position.clone().addScaledVector(dir,100).project(cam)
 effect.uniforms.sunScreen.value.set(.5+.5*sp.x,.5+.5*sp.y,sp.z<1&&Math.abs(sp.x)<1.17&&Math.abs(sp.y)<1.15?sun.intensity*.36:0)

 if($('quality').selectedIndex===2){renderWorld();return}
 lights59()
 const [x51,z51]=local12(cam.position)
 effect.uniforms.lamps51.value=walk&&x51> -23&&x51<197&&z51>55&&z51<307?1-T.MathUtils.smoothstep(U.day.value,.04,.89):0
 effect.uniforms.air.value=U.day.value
 effect.uniforms.focusM.value=walk&&!fp&&hero.root.visible?cam.position.distanceTo(walker):$('style').selectedIndex===2?18:0
 const {width,height}=canvas
 effect.uniforms.horizon.value=.5-Math.tan(cam.rotation.x)*.866;effect.uniforms.wet.value=walk?memory:0;buffer.setSize(width,height);effect.uniforms.px.value.set(1/width,1/height);effect.uniforms.mini.value=$('style').selectedIndex===2?1:0
 r.setRenderTarget(buffer);renderWorld();r.setRenderTarget(null);effect.uniforms.lightDepth.value=sun.shadow.map.depthTexture
 effect.uniforms.invCam.value.copy(cam.matrixWorld).setPosition(0,0,0).multiply(cam.projectionMatrixInverse)
 effect.uniforms.scatter.value=walk?sun.intensity*(.00032+.0009*U.warm.value):0
 contact61()
 r.render(post,screenCam)
}



