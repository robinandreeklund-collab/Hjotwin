 if(day<.66){
 float r47=min(distance(p47,vec2(108.73,161.05)),min(distance(p47,vec2(107.8,181.3)),distance(p47,vec2(109.1,200.3))));
 float power47=(1.-smoothstep(.19,.66,day))*(1.-smoothstep(2.3,6.1,r47))/(1.+.147*r47*r47);
 totalEmissiveRadiance+=vec3(.87,.53,.24)*diffuseColor.rgb*power47;
 }
