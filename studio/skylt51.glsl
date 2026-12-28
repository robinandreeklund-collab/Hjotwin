uniform vec4 dockLight51;
uniform float lamps51;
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

