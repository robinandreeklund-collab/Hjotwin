 vec2 qu71=p-frame71.xy;
 float along71=dot(qu71,frame71.zw);
 float inland71=dot(qu71,vec2(-frame71.w,frame71.z));
 float band71=0.,gap71=100.,rise71=0.,wash71=0.;
 if((along71< -218.||along71>210.)&&distance(eye,worldPosition.xyz)<130.){
 vec3 grid71=texture2D(coast71,vec2((along71+900.5)/1800.,.5)).rgb;
 float ref71=dot(grid71.rg,vec2(65280.,255.))/128.-200.;
 gap71=ref71-inland71;
 band71=grid71.b*(1.-smoothstep(70.,130.,distance(eye,worldPosition.xyz)))*(1.-smoothstep(4.,15.,gap71))*smoothstep(-2.,-.32,gap71);
 if(band71>.001){
 float f71=gap71*(4.24-.08*min(12.,breeze))+time*(2.5+.09*breeze)+.57*sin(along71*1.11+time*.61)+rip.x*1.31;
 float crest71=max(0.,cos(f71));
 rise71=crest71*crest71*crest71;
 float attack71=clamp(breeze*.093,.12,1.);
 wash71=band71*attack71*(.2+.8*rise71)*exp(-abs(gap71-.34+.18*sin(f71))*1.81);
 rip+=vec2(-frame71.w,frame71.z)*band71*(.17*sin(f71)+.24*rise71)*(.37+attack71);
 }
 }
