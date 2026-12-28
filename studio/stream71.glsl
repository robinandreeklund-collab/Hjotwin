     vec2 v=vMapUv;
     float flow71=current71*(.085+.005*min(8.,wind71)+.038*rain71)*(1.-freeze71);
     vec2 meander71=texture2D(drift71,v*vec2(.72,.49)+vec2(0.,flow71)).rg-.5;
     vec2 wave71=texture2D(drift71,v*vec2(2.4,.86)+vec2(-.017*current71,flow71*1.72)+.19*meander71).rg-.5;
     vec2 swirl71=wave71+.82*meander71;
     vec4 rocks71=texture2D(map,v*vec2(1.11,1.31)+.052*swirl71);
     float margin71=smoothstep(.15,.43,abs(v.x)+.055*swirl71.x);
     float slope71=clamp(dot(normalize(vViewPosition),normalize(vNormal)),.0,1.);
     float fres71=.18+.69*pow(1.-slope71,3.);
     vec3 pebbles71=mix(vec3(.092,.119,.079),vec3(.243,.217,.138),margin71)*(.36+rocks71.r);
     vec3 tint71=mix(vec3(.034,.091,.101),pebbles71,.16+.63*margin71);
     vec3 env71=mix(vec3(.033,.067,.041),vec3(.196,.326,.398),smoothstep(-.44,.45,swirl71.x+.51*swirl71.y));
     float foam71=smoothstep(.49,.84,abs(swirl71.x)+.21*rocks71.a)*(.14+.49*margin71);
     diffuseColor.rgb=mix(mix(tint71,env71,fres71)+foam71*vec3(.58,.65,.58),vec3(.43,.58,.64),freeze71);

