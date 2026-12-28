 if(al13.x>96.9&&al13.x<117.7&&al13.y>154.&&al13.y<206.){
 vec2 p47=al13;
 float side47=104.78+.038*(p47.y-154.)+.58*smoothstep(201.,207.,p47.y);
 float edge47=abs(p47.x-side47)-1.245-.36*smoothstep(201.,207.,p47.y);
 float t47=texture2D(grassTex,wp.xz*.052).g;
 float rim47=smoothstep(.03,.31,edge47+.26*lawn.r);
 float mix47=smoothstep(154.,157.,p47.y)*(1.-smoothstep(204.6,206.,p47.y))*(1.-smoothstep(112.,117.7,p47.x))*smoothstep(96.9,97.3,p47.x);
 float x47=p47.x-97.25;
 float oc47=.51+.49*smoothstep(.0,1.35,x47);
 vec3 green47=lawn*vec3(.69,1.027,.417)*(.61+1.98*t47);
 vec3 edgeColor47=mix(vec3(.167,.125,.09)*(.7+1.2*lawn.g),green47,rim47);
 edgeColor47=mix(vec3(.117,.103,.08)*(.72+1.39*lawn.r),edgeColor47,smoothstep(.06,.27,x47+.125*lawn.g));
 diffuseColor.rgb=mix(diffuseColor.rgb,edgeColor47*oc47,mix47);
 }
