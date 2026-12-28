const ridge65=(()=>{
 const map=new T.DataTexture(new Uint8Array(2048*16),2048,4,T.RGBAFormat,T.UnsignedByteType)
 map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true
 const info=new T.Vector4(0,0,0,0)
 const shader=sky.material
 Object.assign(shader.uniforms,{hills65:{value:map},viewer65:{value:info}})
 const token='gl_FragColor=vec4(c,1.);'
 if(!shader.fragmentShader.includes(token))throw Error('Missing atmospheric layer')
 shader.fragmentShader='uniform sampler2D hills65;uniform vec4 viewer65;\n'+shader.fragmentShader.replace(token,`
 if(viewer65.w>.001&&d.y<.13&&d.y>-.08){
 float bearing65=atan(d.x,-d.z)*57.2957795;
 if(bearing65< -10.)bearing65+=360.;
 float coord65=(bearing65+10.)/200.;
 float rise65=d.y/max(.98,length(d.xz));
 float sea65=-sqrt(max(0.,2.*cameraPosition.y/6371000.));
 float edge65=clamp(fwidth(rise65)*.64,.00008,.004);
 float strength65=viewer65.w*smoothstep(.008,.11,coord65)*(1.-smoothstep(.91,.995,coord65));
 vec3 base65=mix(vec3(.006,.011,.021),vec3(.29,.42,.55),day);
 float haze65=.000046+.000076*cloud*cloud+.00052*fog58+.00016*smoothstep(.95,.99,cloud);
 float air65=exp(-haze65*2600.);
 c=mix(c,base65,(1.-smoothstep(sea65-edge65,sea65+edge65,rise65))*strength65*.78);
 for(int layer65=3;layer65>=0;layer65--){
 vec4 profile65=texture2D(hills65,vec2(coord65,(float(layer65)+.5)*.25));
 float distance65=max(1400.,profile65.b*31110.);
 float slope65=dot(profile65.rg,vec2(65280.,255.))*.000002-.012+(viewer65.y-cameraPosition.y)/distance65;
 float visible65=(1.-smoothstep(slope65-edge65,slope65+edge65,rise65))*smoothstep(.15,.83,profile65.a);
 float shade65=.82+.17*smoothstep(.0,.004,slope65-rise65)+.12*sin(1971.*coord65+.4*float(layer65));
 vec3 land65=mix(vec3(.002,.004,.009),mix(vec3(.064,.135,.124),vec3(.115,.194,.247),smoothstep(2000.,19200.,distance65)),day);
 land65=mix(land65*shade65,vec3(.22,.176,.144)*day,warm*.33);
 float contrast65=exp(-haze65*distance65);
 vec3 mist65=mix(c,base65,.41*air65);
 c=mix(c,mix(mist65,land65,contrast65),visible65*strength65*smoothstep(.025,.19,contrast65));
 }
 }
 `+token)
 shader.needsUpdate=true
 const worker=new Worker('skyline65.js')
 let busy=false,last=-1e6,ms=null,offline=false
 function fail(e){offline=true;busy=false;worker.terminate();console.warn('Höjdprofil saknas',e)}
 worker.onerror=fail
 worker.onmessage=({data})=>{
 if(data.failure){fail(data.failure);return}
 const {x,y,z,buf}=data
 info.set(x,y,z,1)
 ms=data.ms;map.image.data=buf;map.needsUpdate=true
 water.userData.refresh58=true;busy=false
 }
 function tick(now){
 if(offline||busy||now-last<280)return
 const {x,y,z}=cam.position
 if(y>140||y<0||x< -2200||x>1800||Math.abs(z)>2000){info.w=0;return}
 if(info.w&&Math.hypot(x-info.x,z-info.z)<24&&Math.abs(y-info.y)<5)return
 last=now;busy=true;worker.postMessage([x,y,z])
 }
 return {tick,info,map,get busy(){return busy},get ms(){return ms}}
})()
if(location.hash==='#vattern65'){
 stop();manual();$('season').selectedIndex=0;$('time').value=545
 setWeather(0);update();place(jettyIndex64)
 const p=water64.getPointAt(.06)
 cam.position.set(p.x,floor(p.x,p.z)+1.62,p.z)
 cam.lookAt(cam.position.x+20,cam.position.y,cam.position.z-.8);resetWalk();pitch=-.042
}
