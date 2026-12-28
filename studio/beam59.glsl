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
 sum+=cars59[i].w*tint*reach*rim*spot*(albedo*(.14+.92*lambert)+spec)/(1.+.042*t*t);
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
