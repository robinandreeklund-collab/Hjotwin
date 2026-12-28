 if(al13.x>590.&&al13.x<690.&&al13.y>147.&&al13.y<186.){
   float s95=al13.x;
   float t95=(s95-590.)*.2;
   int j95=min(19,int(t95));
   vec3 abc95=mix(meadow95[j95],meadow95[j95+1],fract(t95));
   float d95=al13.y-abc95.x;
   float f95=smoothstep(0.,6.,min(s95-590.,690.-s95));
   float w95=f95*smoothstep(-.092,1.36,min(abc95.y-d95,d95+abc95.z));
   vec3 grain95=texture2D(grassTex,wp.xz*.87).rgb;
   float shade95=texture2D(grassTex,wp.xz*.107).g;
   float dry95=.312+.12*sin(s95*.23+d95*.26)+.093*sin(s95*.61-.39*d95)+.096*smoothstep(1.48,3.8,d95);
   vec3 soil95=mix(vec3(.061,.134,.039),vec3(.175,.166,.064),dry95);
   vec3 col95=(.64*soil95+lawn*vec3(.466,.676,.324)+grain95*vec3(.286,.436,.199))*(.67+1.73*shade95+.82*grain95.g);
   col95*=.79+.21*smoothstep(1.37,2.1,abs(d95));
   float chalk95=smoothstep(.04,.211,shade95+grain95.g*.26-.032);
   float cloud95=smoothstep(.16,.29,grain95.r*.78+.61*lawn.r);
   float flowers95=smoothstep(0.,5.,min(s95-618.,643.-s95))*smoothstep(1.2,3.41,-d95)*(1.-smoothstep(4.5,7.8,-d95));
   col95+=vec3(.23,.214,.147)*(chalk95*.27+cloud95*.62)*flowers95;
   float scar95=length(vec2((s95-656.7)*.99,(d95+8.1)*1.32));
   float path95=abs(s95-675.38+.313*(d95-1.08))+max(0.,1.22-d95);
   float wear95=1.-smoothstep(.59,1.16,min(scar95,path95)+grain95.r-.37*shade95);
   col95=mix(col95,vec3(.218,.176,.141)*(.82+lawn.r*1.24),wear95*.86);
   diffuseColor.rgb=mix(diffuseColor.rgb,col95,.93*w95);
 }
