 if(band71>.001){
 float view71=clamp(dot(normalize(eye-worldPosition.xyz),vec3(0.,1.,0.)),.0,1.);
 vec2 uv71=p*.36+rip*(.021+.002*breeze);
 vec4 bed71=texture2D(stones71,uv71);
 vec4 gravel71=texture2D(stones71,uv71.yx*.591+vec2(.73,.135));
 float h71=mix(bed71.g,gravel71.g,bed71.b);
 float g71=mix(bed71.r,gravel71.r,bed71.b);
 float ray71=1.-abs(sin(p.x*5.7+t*.89+rip.x*7.31+bed71.b*2.)*cos(p.y*6.4-t*.66+rip.y*8.21+gravel71.b*2.));
 float light71=pow(max(0.,ray71),12.)*(.08+.22*h71);
 float z71=smoothstep(.15,8.35,gap71+gravel71.b*1.17);
 vec3 stone71=mix(vec3(.29,.277,.236),vec3(.118,.18,.122),bed71.b)*(.17+1.32*g71);
 vec3 bottom71=mix(stone71+vec3(.6,.81,.68)*light71,vec3(.025,.167,.163),z71);
 float clear71=band71*smoothstep(.02,.6,view71)*(1.-.73*z71)*(.88-.3*rain);
 albedo=mix(albedo,bottom71*(.046+.96*day)*(.54+.46*shadowMask),clear71);
 albedo+=vec3(.72,.79,.75)*wash71*smoothstep(.37,.79,bed71.a+.26*rip.x)*(.045+.91*day);
 }
