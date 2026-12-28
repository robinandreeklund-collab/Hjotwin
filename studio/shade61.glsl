uniform highp sampler2DShadow depth61;
uniform mat4 shadow61;
uniform float amount61;
float body61(vec3 world,vec3 N){
 vec3 p=(shadow61*vec4(world+N*.017,1.)).xyz*.5+.5;
 float edge=max(abs(p.x-.5),abs(p.y-.5));
 if(edge>.492||p.z<.0||p.z>1.)return 0.;
 p.z-=.00038;
 vec3 a=vec3(.00089,.00039,0.);
 vec3 b=vec3(-a.y,a.x,0.);
 float v=texture(depth61,p+a)+texture(depth61,p-a)+texture(depth61,p+b)+texture(depth61,p-b);
 if(v>=3.999)return 0.;
   vec3 stat=(shadowUV*vec4(world+N*.056,1.)).xyz;
 float sunlight=texture(lightDepth,stat-vec3(0.,0.,.000037));
 if(sunlight<.01)return 0.;
return amount61*sunlight*(1.-smoothstep(.38,.492,edge))*(1.-v*.25);
}
