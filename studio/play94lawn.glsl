 if(al13.x>690.&&al13.x<875.&&al13.y>104.&&al13.y<177.){
   float u94=(al13.x-690.)*.1;
   int t94=min(18,int(u94));
   vec3 abc94=mix(meadow94[t94],meadow94[t94+1],fract(u94));
   float d94=al13.y-abc94.x;
   float x94=al13.x;
   float f94=smoothstep(0.,4.,min(x94-690.,875.-x94));
   float w94=f94*smoothstep(-.36,1.16,min(abc94.y-d94,d94+abc94.z));
   vec3 near94=texture2D(grassTex,wp.xz*.883).rgb;
   float grass94=texture2D(grassTex,wp.xz*.136).g;
   float dry94=.32+.145*sin(.154*x94+.218*d94)+.12*sin(.53*x94-.56*d94)+.14*smoothstep(1.6,3.3,d94);
   vec3 turf94=mix(vec3(.061,.137,.037),vec3(.195,.17,.073),dry94);
   vec3 col94=(.62*turf94+lawn*vec3(.446,.684,.32)+near94*vec3(.29,.422,.21))*(.695+1.63*grass94+.84*near94.g);
   col94*=.82+.18*smoothstep(1.32,2.1,abs(d94));
   diffuseColor.rgb=mix(diffuseColor.rgb,col94,.94*w94);
   vec2 p94=vec2(x94,d94);
   float gap94=min(length((p94-vec2(755.7,3.23))*vec2(1.13,1.05)),length((p94-vec2(766.15,3.1))*vec2(1.24,1.26)));
   gap94=min(gap94,length((p94-vec2(868.5,4.02))*vec2(.65,1.44)));
   if(d94< -1.32){
     for(int k94=0;k94<10;k94++){
       vec4 a94=slips94[k94];
       float g94=(x94-a94.x-(d94+8.)*a94.y)/a94.z;
       gap94=min(gap94,length(vec2(g94,max(0.,d94-a94.w)*1.23)));
     }
   }
   float soil94=f94*(1.-smoothstep(.64,1.22,gap94+near94.r*.92-grass94*.73))*smoothstep(-15.4,-12.,d94);
   vec3 s94=vec3(.248,.197,.133)*(.69+1.15*near94.r+.76*lawn.g);
   diffuseColor.rgb=mix(diffuseColor.rgb,s94,soil94*(.93-.21*step(0.,d94)));
 }
