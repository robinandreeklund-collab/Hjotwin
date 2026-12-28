 // A single pane across each opening, with separate physical mullions and recessed blinds.
 const window96=new T.ShaderMaterial({
 uniforms:{day96:U.day},side:T.DoubleSide,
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
