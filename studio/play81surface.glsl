// Keep a mottled strip of turf between two worn tracks.
    float soft81=laneDetail81.y;
    if(soft81>.001){
      float y81=laneDetail81.x;
      float shift81=.038*sin(vMapUv.x*6.4)+.097*(noise-.31)+.071*(spot-.14);
      float tyre81=abs(y81-.773+shift81);
      float scuff81=1.-smoothstep(.069,.416,tyre81+.037*sin(vMapUv.x*11.)+.047*speck);
      float distance81=1.-smoothstep(1.11,2.13,y81+.413*(spot-.147)+.449*(noise-.22));
      float earth81=clamp(.17+.326*scuff81+.197*noise+.112*spot-.072*sin(vMapUv.x*2.166+spot*6.),0.,.78);
      vec3 straw81=mix(lawn*vec3(1.28,1.116,1.04),dirt*vec3(.967,.892,.764),earth81);
      vec3 worn81=mix(lawn,straw81,distance81);
      tint=mix(tint,worn81,soft81*(1.-amt));
    }

