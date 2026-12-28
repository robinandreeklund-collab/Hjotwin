// Hamngatan 16–18. Reuse the three light sources and heads in the original street mesh.
const roadLighting52=(()=>{
 const local=[],steel=[],rubber=[],diffusers=[],lamps52=new Set()
 const positions=la.position
 const axis=V(0,1,0)
 const isHere=(x,z)=>Math.hypot(x-34.86,z-218.87)<.7||Math.hypot(x-71.8,z-218.42)<.7||Math.hypot(x-55.86,z-196.75)<.7
 function cylinder(arr,p,q,r1,r2,n=12){
 const d=q.clone().sub(p),v=new T.Quaternion().setFromUnitVectors(axis,d.clone().normalize()),o=p.clone().lerp(q,.5)
 arr.push(new T.CylinderGeometry(r2,r1,d.length(),n).applyQuaternion(v).translate(...o.toArray()))}
 for(const light of lamps){
 const [x,z]=local12(light)
 if(!isHere(x,z)||light.canopy)continue
 let head=-1
 for(let k=60;k+35<positions.count;k+=96){
 const v=V()
 for(let j=k;j<k+36;j++)v.add(V().fromBufferAttribute(positions,j))
 if(v.divideScalar(36).distanceToSquared(light)<.03){head=k;break}}
 if(head<60)continue
 const pole=V()
 for(let j=head-60;j<head-30;j++)pole.add(V().fromBufferAttribute(positions,j))
 pole.divideScalar(30);pole.y=floor(pole.x,pole.z)
 const d=light.clone().sub(pole);d.y=0;d.normalize()
 const point=(u,y,v)=>light.clone().addScaledVector(d,u).addScaledVector(V(-d.z,0,d.x),v).addScaledVector(axis,y)
 const yaw=Math.atan2(-d.z,d.x)
 function body(list,u,y,v,w,h,l){list.push(new T.BoxGeometry(w,h,l).rotateY(yaw).translate(...point(u,y,v).toArray()))}
 // The original head is the metal housing. Reduce its albedo and remove the old unshielded glare.
 for(let j=head;j<head+36;j++)la.color.setXYZ(j,.12,.143,.15)
 la.color.needsUpdate=true
 for(const o of scene.children)if(o.isSprite&&o.material===glowMat&&o.position.distanceToSquared(light)<.045)o.visible=false
 cylinder(steel,pole.clone().addScaledVector(axis,-.12),pole.clone().addScaledVector(axis,.458),.148,.134,16)
 cylinder(rubber,pole.clone().addScaledVector(axis,.442),pole.clone().addScaledVector(axis,.481),.14,.135,16)
 cylinder(steel,pole.clone().addScaledVector(axis,.47),pole.clone().addScaledVector(axis,.568),.134,.093,16)
 const crown=V(pole.x,light.y+.203,pole.z)
 cylinder(steel,crown.clone().addScaledVector(axis,-.335),crown,.097,.097)
 cylinder(rubber,crown,crown.clone().addScaledVector(axis,.029),.102,.088)
 cylinder(steel,point(-1.35,.13,0),point(-.24,.088,0),.071,.063)
 cylinder(steel,point(-1.35,-.118,0),point(-.77,.093,0),.026,.026)
 body(steel,0,.052,0,.696,.05,.255)
 body(steel,-.22,.079,0,.192,.032,.15)
 body(rubber,0,-.055,0,.702,.017,.252)
 for(let s of [-1,1]){
 body(steel,.025,-.066,s*.114,.63,.036,.023)
 body(steel,.025+s*.301,-.066,0,.02,.036,.222)}
 for(let j=0;j<3;j++)body(diffusers,-.164+.189*j,-.076,0,.178,.017,.187)
 const halo=new T.Sprite(new T.SpriteMaterial({map:glowMat.map,depthWrite:false,transparent:true,color:0xffe6c6,blending:T.AdditiveBlending}))
 halo.position.copy(point(.022,-.11,0));halo.renderOrder=12;halo.raycast=()=>{};scene.add(halo)
 lamps52.add(light);local.push({light,halo,x,z})
 }
 function put(parts,mat){
 if(!parts.length)return
 const m=new T.Mesh(mergeGeometries(parts),mat)
 m.receiveShadow=!mat.isMeshBasicMaterial;m.raycast=()=>{};scene.add(m)}
 put(steel,new T.MeshStandardMaterial({color:0x626563,metalness:.43,roughness:.43}))
 put(rubber,new T.MeshStandardMaterial({color:0x24272b,roughness:.78}))
 const diode=new T.MeshBasicMaterial({color:0xb6b5ad})
 put(diffusers,diode)
 // Existing lamp geometry is shared. Limit the direct reflection of the bulb in the housing.
 const mat=objects.Lyktstolpar.material,prior=mat.onBeforeCompile
 mat.onBeforeCompile=function(s,r){
 prior.call(this,s,r)
 s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
 if(${local.map(({light})=>'distance(wp.xz,vec3('+light.toArray().map(q=>q.toFixed(5)).join(',')+').xz)<1.70').join('||')||'false'}){
 outgoingLight=outgoingLight/(1.+outgoingLight*mix(3.21,.04,day));
 }
 #include <opaque_fragment>`)}
 mat.customProgramCacheKey=()=> 'HamngatanArmatur52'
 // Use a world-locked lobe on horizontal ground only, bounded by the street edges.
 const src=effect.fragmentShader
 effect.fragmentShader=src.replace('vec3 lampsAt51',`
 vec3 spill52(vec3 world,vec3 l,vec3 n,vec3 col,float wet52){
 vec3 rel=l-world;
 float h=rel.y;
 vec3 L=normalize(rel);
 vec3 look=normalize(eyeWorld-world);
 float c=max(0.,dot(n,L));
 vec2 along=vec2(dot(rel.xz,dockLight51.zw),dot(rel.xz,vec2(-dockLight51.w,dockLight51.z)));
 vec2 q=(along-vec2(0.,1.4))/vec2(11.9,8.35);
 float radius=dot(q,q);
 float fade=1.-smoothstep(.48,1.58,radius);
 float field=fade*smoothstep(3.92,5.62,h)*(1.-smoothstep(7.5,9.,h))*smoothstep(.47,.83,n.y);
 vec3 halfVector=normalize(look+L);
 float glint=pow(max(.0001,dot(n,halfVector)),56.);
 float grain=.8+.20*sin(104.*world.z+sin(world.x*127.));
 vec3 amber=vec3(1.,.746,.50);
 vec3 bounce=vec3(.012,.012,.014)+min(col,vec3(.105))*.65;
 float ground52=1.-smoothstep(.07,.17,col.b);
 return amber*field*(bounce*c*(.77+.53*fade)+wet52*glint*.298*grain*ground52);
 }
 vec3 lampsAt51`).replace('float haze=(1.-exp(-.00195*min(d,360.)))',`
 if(lamps51>.001&&d<84.&&wp51.y>1.8&&wp51.y<5.9&&n51.y>.46){
 vec2 a52=wp51.xz-dockLight51.xy;
 vec2 p52=vec2(dot(a52,dockLight51.zw),dot(a52,vec2(-dockLight51.w,dockLight51.z)));
 if(p52.y>207.8&&p52.y<225.&&p52.x>18.&&p52.x<89.){
 float edge52=smoothstep(207.8,209.6,p52.y)*(1.-smoothstep(222.,225.,p52.y));
 vec3 source52=p52.x>53.?vec3(${quay12(71.8,218.42,9.43).toArray().map(q=>q.toFixed(4))}):vec3(${quay12(34.86,218.87,10.5).toArray().map(q=>q.toFixed(4))});
 c+=lamps51*edge52*(1.-smoothstep(57.,84.,d))*spill52(wp51,source52,n51,c,wet);
 }}
 float haze=(1.-exp(-.00195*min(d,360.)))`)
 effect.needsUpdate=true
 return ()=>{
 const night=1.-T.MathUtils.smoothstep(U.day.value,.04,.89)
 diode.color.setRGB(.37+night*1.52,.391+night*1.079,.372+night*.53)
 for(const {halo,light} of local){
 const dist=cam.position.distanceTo(light),h=light.y-cam.position.y
 const visibility=T.MathUtils.smoothstep(h/Math.max(1,dist),.018,.266)
 const thickness=.63*U.rain.value+.18*U.cloud.value+.23*U.snow.value
 halo.visible=night>.001&&visibility>.002&&dist<146
 halo.scale.setScalar(1.75+thickness*2.05)
 halo.material.opacity=night*visibility*(.224+.157*thickness)*(1.-T.MathUtils.smoothstep(dist,83,146))
 }
 for(let j=0;j<bulbs.length;j++){
 const regular=lamps52.has(lamps[j])
 const l=bulbs[j]
 if(regular){l.intensity=night*35;l.color.set(0xffd19b);l.position.y-=.53}
 else l.color.set(0xffbb67)
 }
 }
})()
const lightTick52=animateLife
animateLife=(dt,t)=>{lightTick52(dt,t);roadLighting52()}
if(location.hash==='#gatuljus52'){
 stop();place(38);manual();$('season').selectedIndex=1;$('time').value=1210;setWeather(0);update()
 const p=quay12(25,210.85),q=quay12(34.86,218.87);cam.position.copy(p);cam.position.y=floor(p.x,p.z)+1.68;cam.lookAt(q.x,cam.position.y,q.z);resetWalk();pitch=.168
}

