 // Tiled slopes in metre UV space. One repeated eight-course field and continuous ridge caps.
 const canvas96=document.createElement('canvas')
 canvas96.width=512;canvas96.height=512
 const ctx96=canvas96.getContext('2d'), pixels96=ctx96.createImageData(512,512)
 for(let j=0;j<512;j++)for(let i=0;i<512;i++){
 const u=i/64,v=j/64,f=v%1,roll=(u*2)%1,k=(j*512+i)*4
 const n=Math.sin(47*i+53*j)*2.1+Math.sin(7*Math.floor(u)+19*Math.floor(v))*3.8
 const c=(54+11*Math.cos(roll*tau)+n+6*f)*(1-.56*Math.exp(-32*f))*(u%1<.035?.62:1)
 pixels96.data.set([c,c*.974,c*.947,255],k)
 }
 ctx96.putImageData(pixels96,0,0)
 const baked96=new T.CanvasTexture(canvas96)
 baked96.wrapS=baked96.wrapT=T.RepeatWrapping;baked96.colorSpace=T.SRGBColorSpace;baked96.anisotropy=8
 swatches.set('tile96',basic(0xffffff,.71,0,{map:baked96,bumpMap:baked96,bumpScale:.043,side:T.DoubleSide}))
 function tile96(x,z,y,w,d,h,turn=false){
 const L=Math.hypot(d/2,h)
 for(const s of [-1,1]){
 const g=new T.PlaneGeometry(w,L)
 const uv=g.attributes.uv
 for(let j=0;j<4;j++)uv.setXY(j,uv.getX(j)*w/2.39,uv.getY(j)*L/2.69)
 g.rotateX(-Math.atan2(d*.5,h)).translate(0,h/2,d*.25).rotateY((turn?pi/2:0)+(s<0?pi:0))
 put('tile96',g,x,y,z)
 }
 }
 // A single pane across each opening, with separate physical mullions and recessed blinds.
 const window96=new T.ShaderMaterial({
 uniforms:{day96:dayForGlass96},side:T.DoubleSide,
 vertexShader:`varying vec3 p96,n96;varying vec2 q96;
 void main(){p96=position;n96=normal;q96=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 p96,n96;varying vec2 q96;uniform float day96;
 void main(){
 vec3 N=normalize(n96),E=normalize(cameraPosition-p96);
 float f=abs(dot(N,E)),light=clamp(day96,0.,1.);
 vec3 R=reflect(-E,N);
 vec2 slope=vec2(dot(E,cross(N,vec3(0.,1.,0.))),-E.y)/max(.21,f);
 vec2 q=q96+.123*slope;
 float id=floor(q.x);
 q.x=fract(q.x);
 float height=sin(id*12.23)*.103+.86;
 float edge=abs(q.x-.5);
 float drape=smoothstep(.285,.31,edge+.038*cos(q.y*4.+id)+.034*sin(id*55.));
 float blinds=smoothstep(height-.007,height+.007,q.y);
 float folds=.64+.15*sin(176.*q.x)+.105*cos(q.x*98.+q.y*.45);
 vec3 tint=mix(vec3(.032,.023,.014),vec3(.236,.157,.073),smoothstep(.15,.83,fract(id*.38)))*(1.-light);
 vec3 roomLight=tint+vec3(.027,.024,.021)*light;
 roomLight+=vec3(.138,.123,.093)*(folds*drape+.6*blinds)*(.27+.67*light);
 float band=.038*sin(R.x*26.+R.z*14.)+.026*cos(R.z*31.-R.x*18.);
 float sky=smoothstep(-.046,.13,R.y+band);
 vec3 reflection=mix(vec3(.051,.069,.056),vec3(.28,.432,.566),sky)*(light+.038);
 float fres=.25+.67*pow(1.-f,3.);
 vec3 col=mix(roomLight,reflection,fres);
 col*=.67+.33*smoothstep(.0,.087,min(q96.y,1.-q96.y));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})
 swatches.set('panorama96',window96)

 function pane96(x,y,w,h,n=1,z=.025){
 const m=0x392f2a
 slab(0x282320,x,y,z,w+.127,h+.111,.059)
 plane('panorama96',x,y,z+.064,w,h,Math.round(17*x+2*y),0,1,1)
 for(let j=0;j<=n;j++)slab(m,x+w*(j/n-.5),y,z+.077,.069,h+.062,.088)
 for(const s of [-1,1])slab(m,x,y+s*h*.5,z+.075,w+.101,.065,.091)
 slab(0x615c57,x,y-h/2-.055,z+.109,w+.169,.035,.206,.075)
 }
 function flank93(w,h){
 slab(0x312c29,w/2,h-.072,.12,w+.31,.185,.27)
 slab(flint93,w/2,.081,.017,w+.012,.114,.05)
 }
 function pane93(x,y,w,h,n=1){pane96(x,y,w,h,n)}



