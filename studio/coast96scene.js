// Five small dinghies visible in the May orthophoto. One vertex-coloured mesh.
{
 const vertices=[],colors=[]
 function face(a,b,c,d,paint,shade=1){
    const tint=C(paint).multiplyScalar(shade)
    for(const p of [a,b,c,a,c,d]){
       vertices.push(p.x,p.y,p.z)
       colors.push(tint.r,tint.g,tint.b)
    }
 }
 for(const [which,[x,z,f,L,W]] of hauled94.entries()){
    const g=Math.sqrt(1-f*f),open=which===3
    const base=(u,v)=>quay12(x+f*u+g*v,z+g*u-f*v)
    function terrain(u,v){const p=base(u,v);return floor(p.x,p.z)}
    const grade=(terrain(L*.46,0)-terrain(-L*.46,0))/(.92*L)
    const camber=T.MathUtils.clamp((terrain(0,.37*W)-terrain(0,-.37*W))/(.74*W),-.144,.144)
    const keel=.38+W*.092
    const shape=t=>(.75+.366*Math.sin(Math.PI*t)-.72*t**2.51)*W*.5
    const line=t=>(t-.5)*L
    const shear=t=>.072*(t-.41)**2+.057*t**6
    const curved=t=>.083*(2*t-1)**2+.103*t**5
    const rib=(t,k,inside=0)=>{
       const q=Math.abs(k),rim=shape(t)
       const v=k*(rim-inside*.69)
       const h=curved(t)+(keel+shear(t)-curved(t))*(.33*q+.33*q*q+.34*q**6)+inside
       return [line(t),v,open?h:keel-h]
    }
    let bed=-100
    for(let i=0;i<=24;i++)for(const k of (open?[-.51,-.22,0,.22,.51]:[-1,1])){
      const [u,v,h]=rib(i/24,k)
      bed=Math.max(bed,terrain(u,v)-h-grade*u-camber*v)
    }
    bed-=open?.023:.056
    function point(u,v,h){const p=base(u,v);p.y=bed+grade*u+camber*v+h;return p}
    function strip(a,b,w,h,col){
      const [u,v,y]=a,[U,V,Y]=b
      const p=[point(u,v-w,y),point(u,v+w,y),point(u,v+w,y+h),point(u,v-w,y+h)]
      const q=[point(U,V-w,Y),point(U,V+w,Y),point(U,V+w,Y+h),point(U,V-w,Y+h)]
      for(let j=0;j<4;j++)face(p[j],p[(j+1)%4],q[(j+1)%4],q[j],col,j===2?1:.81)
      face(...p,col);face(...q,col)
    }
    const tone=[0xedece0,0xe6eae9,0xf0f0e9,0xd7d4be,0xc3d3d9][which]
    const trim=[0x385162,0x69767a,0x3e5257,0x874629,0x405b68][which]
    const width=[-1,-.981,-.934,-.848,-.635,-.365,-.094,0,.094,.365,.635,.848,.934,.981,1]
    const R=(t,k,inside=0)=>point(...rib(t,k,inside))
    const shell=[]
    for(let n=0;n<18;n++){
      const a=n/18,b=(n+1)/18
      for(let j=0;j<width.length-1;j++){
        const k=width[j],l=width[j+1]
        const wet=Math.abs((k+l)*.5)
        const paint=wet>.975?0x3c3934:wet>.938?trim:tone
        face(R(a,k),R(b,k),R(b,l),R(a,l),paint, .91+.08*Math.sin(1.42*j+.19*which)+.025*Math.cos(n*5.2))
        if(open)face(R(a,k,.041),R(a,l,.041),R(b,l,.041),R(b,k,.041),wet>.93?0x7d462b:0xab987c,.61+.22*wet)
      }
      for(const sign of [-1,1]){
        const rim=t=>{const [u,v,h]=rib(t,sign);return [u,v,h-.02]}
        strip(rim(a),rim(b),.028,.051,open?0x854733:0x454947)
        const band=t=>{const [u,v,h]=rib(t,sign*.616);return [u,v,h-.009]}
        if(!open)strip(band(a),band(b),.015,.026,0xd0cec2)
        shell.push(...R(a,sign).toArray(),...R(a,0).toArray())
      }
      if(!open){
        const ridge=t=>{const [u,v,h]=rib(t,0);return [u,v,h-.012]}
        strip(ridge(a),ridge(b),.022,.052,which===4?0x93aeb9:0xe4ddca)
      }
    }
    for(const t of [0,1]){
      const [u,v,h]=rib(t,1)
      for(let j=0;j<width.length-1;j++){
        const k=width[j],l=width[j+1]
        face(R(t,k),R(t,l),point(u,v*l,h),point(u,v*k,h),open?0x995738:tone,.79)
      }
      shell.push(...R(t,1).toArray(),...R(t,-1).toArray(),...R(t,0).toArray())
    }
    if(open)for(const t of [.18,.47,.77]){
      const q=shape(t)*.88,u=line(t)
      for(const d of [-.058,.058])strip([u+d-.053,0,.382],[u+d+.053,0,.382],q,.036,d<0?0x9e6d44:0xad7d55)
    }
    const hull=RAPIER.ColliderDesc.convexHull(new Float32Array(shell))
    if(hull)physics.createCollider(hull)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.computeVertexNormals()
 const obj=new T.Mesh(geometry,new T.MeshStandardMaterial({roughness:.72,side:T.DoubleSide,vertexColors:true}))
 obj.name='Strandpromenaden · Upplagda ekor';obj.receiveShadow=true;obj.castShadow=true;scene.add(obj)
}

const coast89=(()=>{
 const zone=[],stones=new T.DodecahedronGeometry(1,0),rock=new T.MeshStandardMaterial({roughness:.84}),v=new T.Object3D()
 let seed89=89134
 const rng=()=>{seed89=(Math.imul(seed89,1664525)+1013904223)>>>0;return seed89/4294967296}
 // Locate the waterline in the rendered (resampled) terrain, excluding the two landings.
 const shore90=rim89.map(([x,z])=>{
 if(x<913||x>1336||x>1085&&x<1092)return [x,z]
 let a=z-4.8,b=Math.min(z+2.9,bankZ89(x)-2)
 const terrain=t=>{const p=quay12(x,t);return floor(p.x,p.z)}
 if(terrain(a)>.06||terrain(b)<.06)return [x,z]
 for(let j=0;j<7;j++){
 const mid=.5*(a+b)
 if(terrain(mid)>.06)b=mid;else a=mid}
 return [x,b]})
 for(let i=0;i<rim89.length-1;i+=30){
 const entries=[]
 for(let j=i;j<Math.min(i+30,rim89.length-1);j++){
 const [a,raw]=shore90[j],b=a>=889&&a<909?109.48-.286*(a-900):raw,next=a>=889&&a<909?b-.286:shore90[j+1][1]
 if(a>1085&&a<1092||a>1383||a>=1354&&a<=1376||a>900&&a<905||a>870&&a<874||a>1040&&a<1046)continue
 if(a>=913&&a<=1336){
 for(let f=0;f<18;f++){
 const t=(f%6+rng())/6,x=a+t,z=b+(next-b)*t+(f/6|0)*.24-.24+(rng()-.5)*.24
 const p=quay12(x,z);p.y=floor(p.x,p.z)
 if(p.y<-.32||p.y>.54)continue
 const sz=.105+.116*rng()
 v.position.copy(p);v.position.y-=sz*.23
 v.scale.set(sz*1.52,sz*(.42+.41*rng()),sz*1.14);v.rotation.set(rng()*.52,rng()*6,rng()*.21);v.updateMatrix()
 entries.push([v.matrix.clone(),C(['#867a68','#928a79','#aba190','#7f6f62'][f%4]).multiplyScalar(T.MathUtils.lerp(.35,.91,T.MathUtils.smoothstep(p.y,-.06,.3)))])
 }}
 for(let n=0;n<12;n++){
 const t=(n%4+rng())/4,u=a+t,z=b+(next-b)*t+(n/4|0)*.47-.43+(rng()-.5)*.51
 const size=.092+rng()**1.53*.27
 const p=quay12(u,z);p.y=floor(p.x,p.z)
 if(p.y<-.42||p.y>1.85)continue
 v.position.copy(p);v.position.y-=size*.16
 v.scale.set(size*(.88+rng()*.52),size*(.6+rng()*.37),size*1.14);v.rotation.set(rng()*.97,rng()*6,rng()*.5);v.updateMatrix()
 if(u>690&&u<875&&gap94(u,z-bankZ89(u),true)){rng();continue}
 entries.push([v.matrix.clone(),C(['#7f7069','#8c877f','#ae9d8e','#695e58','#a69b90','#91847b'][Math.floor(rng()*6)]).multiplyScalar(p.y<.24?.55:.92)])
 }}
 if(!entries.length)continue
 const m=new T.InstancedMesh(stones,rock,entries.length)
 entries.forEach(([a,c],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,c)})
 m.name='Hjovieran · svallsten';m.receiveShadow=true;m.computeBoundingSphere();scene.add(m)
 zone.push([m,m.boundingSphere.center])
 }
 const slab=new T.BoxGeometry(),frame=new T.Group();scene.add(frame)
 const mid=quay12(904.49,117.24),out=quay12(900.05,97.98).sub(mid).normalize()
 const yaw=Math.atan2(-out.x,-out.z)
 frame.position.copy(mid);frame.rotation.y=yaw
 const decks=[],metal='#9ca5a0',timber=['#b5a48a','#ae9c81','#baac95','#c0b29d','#af9f8c']
 function block(x,y,s,w,h,l,c,rot=0){
 const o=new T.Object3D();o.position.set(x,y,-s);o.scale.set(w,h,l);o.rotation.x=rot;o.updateMatrix()
 decks.push([o.matrix.clone(),C(c)])}
 // T-piren. The two measured grades meet at the seaward end of the ramp.
 const base=floor(mid.x,mid.z)+.018,end=.885
 function level(s){
 if(s<6.45)return base+(1.14-base)*s/6.45
 if(s<8.65)return 1.14-(s-6.45)*.096
 return .9288-(Math.min(s,18.48)-8.65)*.0438/9.83}
 function walkplane(a,b,w,kind){
 const geo=new T.BufferGeometry(),pts=[],idx=[]
 const n=Math.ceil((b-a)*3)
 for(let j=0;j<=n;j++){
 const s=a+(b-a)*j/n
 for(const x of [-w/2,w/2]){
 const p=V(x,level(s),-s).applyAxisAngle(up,yaw).add(mid)
 pts.push(...p.toArray())}
 const i=2*j;if(j)idx.push(i-2,i-1,i,i,i-1,i+1)
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(idx);geo.boundsTree=new MeshBVH(geo)
 const m=new T.Mesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide}));m.visible=false;m.userData.walk69=kind;m.name='Strandpromenaden · norra badbryggan';m.updateMatrixWorld(true);floors.push(m)
 }
 walkplane(0,6.45,1.66,'path');walkplane(6.45,18.48,2.54,'deck');walkplane(18.48,21.08,7.88,'deck')
 const sand=library.coast_sand_03
 const approachGeo=new T.BoxGeometry(1.68,.346,6.48)
 const uv=approachGeo.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*.7,uv.getY(j)*2.65)
 const approach=new T.Mesh(approachGeo,new T.MeshStandardMaterial({map:sand[0],normalMap:sand[1],normalScale:new T.Vector2(.39,.39),color:0xe1d7c6,roughness:.92}))
 approach.material.onBeforeCompile=shader=>{
 Object.assign(shader.uniforms,{snow92:U.snow,wet92:U.wet})
 shader.fragmentShader='uniform float snow92,wet92;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 diffuseColor.rgb=(diffuseColor.rgb+vec3(.062,.055,.048))*(1.-.38*wet92);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.785,.84,.891),snow92*.94);`)}
 approach.material.customProgramCacheKey=()=>'gravel92'
 approach.position.set(0,level(3.225)-.173,-3.225);approach.rotation.x=Math.atan((1.14-base)/6.45)
 approach.receiveShadow=true;frame.add(approach)
 const planks=[],fittings=[],rails=[],spare=new T.Object3D()
 const tint=['#aa9580','#ae9a83','#a5937f','#af9d89','#b3a28b']
 function pack(dst,x,y,s,w,h,d,c,rot=0){
 spare.position.set(x,y,-s);spare.scale.set(w,h,d);spare.rotation.set(rot,0,0);spare.updateMatrix();dst.push([spare.matrix.clone(),C(c)])}
 function beam(dst,a,b,w,h,c){
 const dir=b.clone().sub(a)
 spare.position.copy(a).lerp(b,.5);spare.scale.set(w,h,dir.length())
 spare.quaternion.setFromUnitVectors(V(0,0,1),dir.normalize());spare.updateMatrix()
 dst.push([spare.matrix.clone(),C(c)])}
 const tex=document.createElement('canvas');tex.width=1024;tex.height=128
 const ctx=tex.getContext('2d'),img=ctx.createImageData(1024,128)
 const bands=Array.from({length:128},()=>rng()*17)
 for(let j=0;j<128;j++)for(let i=0;i<1024;i++){
 const y=j+2.7*Math.sin(.014*i+.058*j)+.87*Math.sin(.056*i+.13*j)+6*Math.exp(-(((i-746)/62)**2+((j-66)/18)**2))
 const v=238+8*Math.sin(.37*y)+6*Math.cos(1.48*y)+rng()*8-bands[(y+128|0)%128]-24*Math.exp(-(((i-746)/31)**2+((j-66)/6)**2))
 img.data.set([v,v,v,255],4*(i+j*1024))}
 ctx.putImageData(img,0,0)
 const map=new T.CanvasTexture(tex);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;map.wrapS=map.wrapT=T.RepeatWrapping
 const wood=new T.MeshStandardMaterial({map,roughness:.79})
 wood.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
 vMapUv.x=vMapUv.x*max(1.,length(instanceMatrix[0].xyz)*.392)+fract(instanceMatrix[3].z*31.37);`)}
 const woodUV92=wood.onBeforeCompile
 wood.onBeforeCompile=shader=>{
 woodUV92(shader)
 Object.assign(shader.uniforms,{frost92:U.snow,rain92:U.wet})
 shader.fragmentShader='uniform float frost92,rain92;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 float rim92=smoothstep(.35,.5,abs(vMapUv.y-.5));
 diffuseColor.rgb*=1.-.33*rain92;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.7,.768,.84),frost92*(.1+.36*rim92));`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.32,.83*rain92);`)}
 wood.customProgramCacheKey=()=>'vattern92'
 for(const [a,b,w,count] of [[6.45,8.65,16*.15875,16],[8.65,18.48,2.54,71],[18.48,21.08,7.88,19]]){
 const pitch=(b-a)/count,tilt=Math.atan((level(b)-level(a))/(b-a))
 for(let i=0;i<count;i++){
 const s=a+(i+.5)*pitch
 pack(planks,0,level(s)-.036,s,w,.072,pitch-.004,tint[Math.floor(rng()*5)],tilt)
 for(const x of (w<3?[-1.126,1.126]:[-3.79,-1.23,1.23,3.79]))
 for(const sign of [-1,1])pack(fittings,x,level(s)+.0007,s+sign*.032,.012,.002,.013,'#544f44',tilt)
 }
 for(const x of [-w*.5+.073,0,w*.5-.073])
 block(x,level((a+b)*.5)-.174,(a+b)*.5,.14,.204,b-a,'#766650',tilt)
 }
 for(const s of [8.52,12.25,15.91,18.59,20.87]){
 const w=s<18?2.54:7.88
 block(0,level(s)-.308,s,w,.14,.179,'#635646')
 for(const x of (w<3?[-1.03,1.03]:[-2.81,-.97,.97,2.81])){
 block(x,-.018,s,.237,1.24,.249,'#61513f')
 block(x,.05,s,.243,.34,.255,'#3b3b2e')}
 }
 for(const x of [-3.23,-2.61,-1.96,-1.31,-.655,.655,1.31,1.96,2.61,3.23])
 block(x,end-.176,19.78,.108,.205,2.58,'#695644')
 for(const d of [18.526,21.033])block(0,end-.142,d,7.88,.176,.085,'#98836b')
 for(const side of [-1,1]){
 for(const d of [18.526,21.033]){
 block(side*2.79,-.08,d,.97,1.22,.47,'#5d594f')
 block(side*2.79,.02,d,.99,.33,.48,'#434337')}
 for(const [d,e] of [[8.52,12.25],[12.25,15.91],[15.91,18.59]]){
 const a=V(1.03*side,level(d)-.332,-d),b=V((e>18?.97:1.03)*side,.144,-e)
 beam(decks,a,b,.101,.101,'#645744')}
 }
 // Rock armour along the ramp, including below the water line.
 const stones92=[],rock92=new T.DodecahedronGeometry(1,0)
 for(const side of [-1,1])for(let i=0;i<100;i++){
 const x=side*(1.46+(i%20)*.177+.11*rng()),s=7.65+Math.floor(i/20)*.37+rng()*.23
 const q=V(x,0,-s).applyAxisAngle(up,yaw).add(mid),h=floor(q.x,q.z)
 if(h<-.45||h>1.3)continue
 const r=.125+rng()*.176
 spare.position.set(x,h-.04,-s);spare.scale.set(r*1.1,r*.84,r*1.23);spare.rotation.set(.41*rng(),rng()*6,.59*rng());spare.updateMatrix()
 stones92.push([spare.matrix.clone(),C(['#88807b','#8e7c68','#73685c','#8d887e'][i%4]).multiplyScalar(h<.24?.5:.84)])
 }
 const rubble=new T.InstancedMesh(rock92,rock,stones92.length)
 stones92.forEach(([a,c],i)=>{rubble.setMatrixAt(i,a);rubble.setColorAt(i,c)})
 rubble.receiveShadow=true;frame.add(rubble)
 // Winter cross bracing as seen in the cold bathing photo.
 function span(a,b,c,d,steps){
 const pt=(i,t)=>{const s=b+(d-b)*i/steps;return V(a+(c-a)*i/steps,level(s)+t,-s)}
 for(let i=0;i<=steps;i++){
 const p=pt(i,.415)
 pack(rails,p.x,p.y,-p.z,.08,1.236,.08,'#85765f')
 if(!i)continue
 for(const h of [.075,.839,1.01])beam(rails,pt(i-1,h),pt(i,h),.081,.061,'#ac9b80')
 for(const h of [.11,.804])beam(rails,pt(i-1,h),pt(i,.914-h),.046,.044,'#988467')
 }}
 for(const side of [-1,1]){
 span(side*1.214,6.45,side*1.214,8.65,1)
 span(side*1.214,8.65,side*1.214,18.57,5)
 span(side*1.214,18.57,side*3.86,18.57,1)}
 const inox=new T.MeshStandardMaterial({roughness:.31,metalness:.44})
 const ladders=new T.Group();frame.add(ladders)
 function ladder(ox,os,dx,ds){
 const at=(u,v,h)=>V(ox+u*ds+v*dx,end+h,-os+u*dx-v*ds)
 for(const u of [-.305,.305]){
 const curve=new T.CatmullRomCurve3([at(u,.222,-1.6),at(u,.222,.473),at(u,.178,.72),at(u,.02,.854),at(u,-.28,.854),at(u,-.445,.683),at(u,-.47,.378),at(u,-.47,.003)])
 const tube=new T.Mesh(new T.TubeGeometry(curve,48,.025,9,false),inox);tube.castShadow=true;ladders.add(tube)
 const p=at(u,-.47,.009);pack(fittings,p.x,p.y,-p.z,.122,.017,.122,'#d7dcde')
 beam(fittings,at(u,-.02,-.158),at(u,.22,-.158),.039,.042,'#bfc9cf')}
 for(let j=0;j<8;j++){
 const y=-.186-j*.244
 beam(fittings,at(-.298,.22,y),at(.298,.22,y),.123,.042,'#bdc5cc')
 beam(fittings,at(-.271,.22,y+.024),at(.271,.22,y+.024),.089,.007,'#424745')}
 }
 ladder(-2.961,21.08,0,1);ladder(-3.94,19.36,-1,0)
 function batch(data,mat,shadows=true){
 const o=new T.InstancedMesh(slab,mat,data.length)
 data.forEach(([a,c],i)=>{o.setMatrixAt(i,a);o.setColorAt(i,c)})
 o.castShadow=shadows;o.receiveShadow=true;frame.add(o);return o}
 batch(decks,new T.MeshStandardMaterial({roughness:.85}))
 batch(planks,wood)
 const rails92=batch(rails,new T.MeshStandardMaterial({roughness:.77}))
 const fix92=batch(fittings,inox,false)

 function tick(){const p=walk?walker:cam.position;for(const [m,c]of zone)m.visible=p.distanceToSquared(c)<(walk?122:345)**2;const dist=p.distanceToSquared(mid)
 frame.visible=dist<420**2
 rails92.visible=$('season').selectedIndex===2
 ladders.visible=fix92.visible=dist<118**2}
 return {tick,base,zone,frame}
})()
