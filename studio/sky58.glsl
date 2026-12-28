varying vec3 p;
uniform vec3 dir,moon58;
uniform float day,warm,cloud,threshold58,phase58,fog58;
uniform vec2 offset58;
uniform sampler2D field58;
float star58(vec2 q){
 vec3 p3=fract(vec3(q.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
void main(){
 vec3 d=normalize(p);
 float h=max(.0,d.y),s=max(0.,dot(d,dir)),twilight=smoothstep(-.24,.018,dir.y);
 float glow=pow(s,5.);
 float band=exp(-h*5.7);
 vec3 rim=mix(vec3(.74,1.04,1.35),vec3(1.05,.48,.235)+vec3(1.43,.34,.047)*glow,warm);
 vec3 blue=mix(vec3(.041,.20,.53),vec3(.039,.084,.195),warm);
 vec3 clear=mix(blue,rim,band);
 clear+=vec3(.72,.74,.72)*pow(s,23.)*(1.-.78*warm);
 float grey=max(fog58,cloud*cloud);
 clear=mix(clear,vec3(.41,.488,.57)*(.76+.74*band),grey*.91);
 vec3 night=vec3(.002,.005,.018)+vec3(.023,.026,.037)*band;
 vec2 stars=d.xz/(1.+h)*552.;
 float star=star58(floor(stars));
 night+=vec3(.67,.79,.96)*smoothstep(.9982,1.,star)*smoothstep(.1,.45,h)*(1.-smoothstep(.1,.46,length(fract(stars)-.5)));
 vec3 c=mix(night,clear,day*day);
 c+=vec3(.72,.17,.047)*glow*band*twilight*warm*(1.-grey);
 float disk=1.-smoothstep(.0041,.0055,length(d-dir));
 c+=vec3(1.,.89-.33*warm,.69-.48*warm)*(disk*24.+pow(s,515.)*1.35)*twilight*(1.-grey);
 vec3 qmoon=(d-moon58)/.00455;
 float mr=length(qmoon);
 float visible=smoothstep(-.008,.029,moon58.y);
 if(mr<1.17){
 vec3 normal=normalize(qmoon-moon58*sqrt(max(.0,1.-mr*mr)));
 float lit=smoothstep(-.07,.04,dot(normal,dir));
 c+=visible*(1.-smoothstep(.86,1.12,mr))*vec3(.77,.85,1.)*(lit*1.19+.016);
 }
 c+=visible*phase58*vec3(.032,.043,.066)*pow(max(0.,dot(d,moon58)),317.)*(1.-day);
 vec2 coord=cameraPosition.xz/7200.+d.xz*(.121/max(.085,h+.061))-offset58;
 vec3 field=texture2D(field58,coord).rgb;
 float wisps=texture2D(field58,(coord+offset58)*vec2(.55,1.64)-offset58*1.46).b;
 float high=smoothstep(.57,.84,wisps)*smoothstep(.02,.31,h)*.32;
 c=mix(c,vec3(.96,1.12,1.25)*day+night,high);
 float detail=texture2D(field58,coord*3.1+offset58*.33).g;
 float mass=field.r+.052*(detail-.5);
 float cover=smoothstep(-.043,.061,mass-threshold58)*smoothstep(.006,.126,h);
 float edge=texture2D(field58,coord+dir.xz*.013).r;
 float light=clamp(.53+(mass-edge)*2.9-(mass-threshold58)*1.21+.28*(detail-.5),0.,1.);
 vec3 shade=mix(vec3(.49,.59,.78),vec3(.12,.154,.193),grey);
 vec3 top=mix(vec3(1.73,1.68,1.59),vec3(.82,.89,.98),grey);
 top=mix(top,vec3(1.78,.74,.34),warm*(.36+.63*glow)*(1.-grey));
 vec3 litCloud=mix(shade,top,light);
 litCloud+=vec3(1.42,1.23,.99)*pow(s,18.)*(1.-smoothstep(.018,.19,mass-threshold58))*(1.-grey);
 litCloud=mix(litCloud,rim,.46*band*(1.-grey));
 c=mix(c,mix(vec3(.012,.017,.031)+.012*light,litCloud,day*day),cover);
 c=mix(c,vec3(.43,.5,.56)*day, .86*fog58);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
