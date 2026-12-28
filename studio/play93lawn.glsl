 if(al13.x>940.&&al13.x<1160.&&al13.y>26.&&al13.y<121.){
   float u93=(al13.x-940.)*.1;
   int t93=min(21,int(u93));
   vec3 cross93=mix(meadow93[t93],meadow93[t93+1],fract(u93));
   float d93=al13.y-cross93.x;
   float lip93=min(cross93.y-d93,d93+cross93.z);
   if(lip93>-.25){
     float w93=smoothstep(-.25,1.1,lip93)*smoothstep(0.,5.,min(al13.x-940.,1160.-al13.x));
     float shore=smoothstep(1.37,2.1,abs(d93));
     float lee=smoothstep(1.25,3.,d93);
     vec2 u=vec2(al13.x,d93);
     float grass=texture2D(grassTex,wp.xz*.087).g;
     vec3 near93=texture2D(grassTex,wp.xz*.853).rgb;
     float streak=sin(.91*d93+al13.x*.27+grass*2.9);
     float a=sin(.13*al13.x+.37*d93)+.45*sin(.47*al13.x-.21*d93)+.3*streak;
     float dry=clamp(.19+.2*a+.17*lee+grass*.53,0.,.74);
     vec3 turf=mix(vec3(.073,.135,.036),vec3(.175,.158,.061),dry);
     vec3 c93=(.61*turf+lawn*vec3(.42,.64,.31)+near93*vec3(.28,.39,.2))*(.63+1.78*grass+.055*streak+.83*near93.g);
     float bare93=min(length((u-vec2(1027.9,12.4))*vec2(.67,.53)),length((u-vec2(1037.9,13.9))*vec2(.41,.61)));
     bare93=min(bare93,length((u-vec2(1077.6,15.8))*vec2(.28,.49)));
     bare93=min(bare93,length((u-vec2(1144.7,10.7))*vec2(.73,.65)));
     float wear=1.-smoothstep(.42,1.29,bare93+.62*near93.g-.6*grass);
     c93=mix(c93,vec3(.201,.165,.118)*(.71+1.17*lawn.g),.83*wear);
     c93*=.81+.19*shore;
     diffuseColor.rgb=mix(diffuseColor.rgb,c93,.92*w93);
   }
 }
