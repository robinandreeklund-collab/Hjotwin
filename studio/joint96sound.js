// Short stereo response for the timber ceiling and plaster sides of the Sjögatan 9 passage.
// Image-source distances use floor-to-ear height and the opening between the posts.
function passage82(ctx,output){
 const input=ctx.createGain(),damp=ctx.createBiquadFilter(),room=ctx.createConvolver()
 input.channelCount=1;input.channelCountMode='explicit'
 input.gain.value=1.38;damp.frequency.value=3680;damp.Q.value=.34
 const rate=ctx.sampleRate,ir=ctx.createBuffer(2,Math.ceil(rate*.31),rate)
 const ear=1.56,width=2.623,ceiling=2.939
 let seed=8129
 for(let c=0;c<2;c++){
 const channel=ir.getChannelData(c)
 for(let n=1;n<9;n++){
 for(const side of [-1,1]){
 const length=Math.hypot(n*width+side*(c?-.086:.086),ear)
 channel[Math.round(rate*(length-ear)/343)]+=(side===1?.091:.084)*Math.pow(.68,n-1)
 }}
 channel[Math.round(rate*2*(ceiling-ear)/343)]+=.092
 for(let i=Math.ceil(rate*.014);i<channel.length;i++){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0
 channel[i]+=(seed/2147483648-1)*.0053*Math.sqrt(48000/rate)*Math.exp(-(i/rate-.014)*25)
 }}
 room.normalize=false;room.buffer=ir
 input.connect(damp).connect(room).connect(output)
 return input
}


// Reuse the six timed foot contacts, filter away the grit and add a short rustle on toe-off.
function meadowFoot74(ctx,steps){
 const src=steps.path.getChannelData(0),hz=steps.path.sampleRate
 const b=ctx.createBuffer(1,src.length,hz),out=b.getChannelData(0)
 let seed=824177,body=0,mid=0,hi=0,env=0
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let k=0;k<6;k++){
  const start=Math.round(.4*k*hz),len=Math.min(out.length-start,Math.round(.394*hz)),toe=.123+.056*rand()
  for(let i=0;i<len;i++){
   const j=start+i,t=i/hz,x=src[j],n=rand()-.5
   body+=(x-body)*(1-Math.exp(-4400/hz))
   env+=(Math.abs(x)-env)*(1-Math.exp(-(Math.abs(x)>env?250:29)/hz))
   mid+=(n-mid)*(1-Math.exp(-5650/hz))
   hi+=(n-hi)*(1-Math.exp(-21000/hz))
   const sweep=Math.exp(-(((t-toe)/.062)**2))
   out[j]=Math.min(1,i/(.005*hz),(len-i)/(.03*hz))*(body*1.12+(hi-mid)*(.89*env+.069*sweep))
  }
 }
 return b
}
function verge74(hit){
 const g=hit.object.geometry,f=hit.face
 if(!f)return null
 let mask,key
 for(let k=74;k>=66;k--)if(g.attributes['track'+k]){mask=g.attributes['track'+k];key=k;break}
 if(!mask)return null
 const p=g.attributes.position
 const at=i=>V().fromBufferAttribute(p,i)
 const bary=T.Triangle.getBarycoord(hit.object.worldToLocal(hit.point.clone()),at(f.a),at(f.b),at(f.c),V())
 if(!bary)return null
 const val=axis=>mask[axis](f.a)*bary.x+mask[axis](f.b)*bary.y+mask[axis](f.c)*bary.z
 const off=val('getX')
 if(key===74){const [x,z]=local12(hit.point);if(bank86(-x,z))return 'path';const tone=ground85(-x,z);if(tone)return tone}
 if(key>=73&&off<1.02&&val('getZ')>.5)return 'street'
 const lane=g.attributes.lane81
 if(lane){
  const turf=lane.getY(f.a)*bary.x+lane.getY(f.b)*bary.y+lane.getY(f.c)*bary.z
  if(turf>.5)return 'grass'
 }
 if(off>1.045&&val('getY')>.83)return 'grass'
 return 'path'
}

// Pressure of the wind against the shore. Alpha encodes the angle of the local tangent.
function surf73(target,dist){
 const [x,z]=local12(target)
 if(x>=-218&&x<=210)return 1
 const i=4*(1536+Math.round(x)),data=coastMap71.image.data
 if(!data[i+2])return 1
 const shore=(data[i+3]/255-.5)*Math.PI
 const [c,d]=dock12.u,windAngle=U.bearing.value
 const angle=Math.atan2(d,c)+shore+Math.PI*.5
 const pressure=Math.cos(windAngle-angle)
 const gust=Math.min(1,wind/9)
 const phase=w.time.value*(2.5+.09*wind)+.57*Math.sin(x*1.11+w.time.value*.61)
 const peak=Math.max(0,Math.cos(phase-.65))**3
 return (1+gust*(.32*pressure-.05))*(1-U.ice.value)*(1+(.44*peak-.092)*(1-T.MathUtils.smoothstep(dist,6,36)))
}
function tyres73(ctx){
 const b=ctx.createBuffer(1,3*ctx.sampleRate,ctx.sampleRate),a=b.getChannelData(0)
 let seed=7331,low=0
 for(let j=0;j<a.length;j++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const x=seed/2147483648-1
  low+=.093*(x-low)
  a[j]=(x-low)*.33
 }
 return b
}
function tread73(ctx,voice,noise){
 const s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter()
 s.buffer=noise;s.loop=true;f.type='bandpass';f.Q.value=.72;f.frequency.value=2950;g.gain.value=0
 s.connect(f).connect(g).connect(voice.filter)
 s.start(0,Math.random()*noise.duration)
 voice.spray73={s,g,f}
}

// Six short bursts of compressed snow grains layered on the existing steps.
function crunch67(ctx,steps){
 const src=steps.path.getChannelData(0),out=ctx.createBuffer(1,steps.path.length,steps.path.sampleRate),dst=out.getChannelData(0)
 const hz=out.sampleRate
 let seed=127618
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let k=0;k<6;k++){
 const start=Math.round(.4*k*hz),len=Math.min(Math.round(.392*hz),dst.length-start)
 for(let j=0;j<len;j++)dst[start+j]=src[start+j]*.46
 const delay=.084+rand()*.05
 for(let j=0;j<370;j++){
 const t=(j<200?0:delay)+Math.pow(rand(),1.7)*.154,at=Math.floor(t*hz)
 const duration=.002+rand()*.017,scale=(.008+rand()*.086)*(j<200?1:.72)
 const freq=460+rand()**2*3950
 let grain=0
 for(let p=0;p<duration*hz&&p+at<len;p++){
 const u=p/(duration*hz)
 grain=grain*.59+(rand()-.5)
 dst[start+at+p]+=scale*Math.sin(Math.PI*u)*(1-u)*(.74*grain+.36*Math.sin(6.283*freq*p/hz))
 }
 }
 }
 return out
}

// Positive radial speed means a closing distance. Use audio time, not frame rate.
function pass66(v,vehicle,d,t,jump,temp){
 const dt=t-v.sampleTime66
 const delta=v.sampleRange66-d
 const valid=!jump&&v.sampleCar66===vehicle&&dt>.02&&dt<.36&&Math.abs(delta)<22*dt
 const radial=valid?delta/dt:0
 v.velocity66=valid?v.velocity66+(radial-v.velocity66)*(1-Math.exp(-dt/.12)):0
 v.sampleCar66=vehicle;v.sampleTime66=t;v.sampleRange66=d
 const c=331.3+.606*(Number.isFinite(temp)?Math.max(-30,Math.min(40,temp)):15)
 return c/(c-v.velocity66)
}

function surface61(point){
 const [u89,v89]=local12(point)
 if(playStair90(u89,v89))return 'stone'
 if(bankGrass89(u89,v89))return 'path'
if(u89>773&&u89<883&&beltNorth95(u89,v89-lineNorth95(u89))>.15)return stripNorth95(u89,v89-lineNorth95(u89))

if(onNeck94(u89,v89))return v89-roadAt94(u89)< -4.81?'path':'stone'

if(u89>1340&&u89<1413){
 const d=v89-pathEnd93(u89)
 if(blendEnd93(u89,d)>.13)return sandEnd93(u89,d,point.y)>.26?'path':'grass'
 }

 const footRay=new T.Raycaster(point.clone().add(up),V(0,-1,0),0,2);footRay.firstHitOnly=true
 const hit=footRay.intersectObjects(floors,false)[0],ground=hit?.object
 if(ground?.userData?.walk69)return ground.userData.walk69
 if(ground?.name==='Stadsparken · Norra bäckbron'||ground?.name==='Norra trätrappan')return 'deck'
 if(ground?.name==='Strandbadet · norra gången')return local12(point)[0]< -188.965?'deck':'stone'
 if(ground?.name==='Stugtrall 72'||ground?.name==='Bäckbron · trädäck')return 'deck'
 if(ground?.geometry?.attributes?.track71){
  const [x,z]=local12(point)
  if(x<=-825&&x>=-845.5&&Math.abs(z+114.986-.159845*(-x-825))<1.09)return 'deck'
 }
 if(hit){const type=verge74(hit);if(type)return type}
 if(ground?.name==='Norra strandstråket · Skogsbrynet'||ground?.name==='Norra strandstråket · grus')return 'path'
 if(['Norra strandstråket · trappa','Norra strandstråket · bryggdäck'].includes(ground?.name))return 'deck'
 if(ground?.name==='Stadsparken · bryggdäck'||ground?.name==='Stadsparken · gångbro'||ground===objects.Pirar||ground?.userData.timber52)return 'deck'
 if(ground?.name==='Stadsparken · Gamleparken'||ground?.name==='Stadsparken · ravinen'||ground?.name==='Sandrevel vid Hjoåns mynning'||ground===objects.Terrang||ground?.userData.beach15||ground?.geometry?.attributes?.surf15||ground?.name?.includes('parkstig')||ground?.name==='Bellevueterrassen'||ground?.name==='Stadsparken · strandstigen'||ground?.name==='Sidogången vid åmynningen'||ground?.name==='Stadsparken · runda stigen'||ground?.name==='Stadsparken · nedre strandgången'||ground?.name==='Stadsparken · Parkbanorna'||ground?.name==='Strandbadet · Södra långhuset')return 'path'
 return 'stone'
}
// Positional mixer. Load only after an explicit gesture. One shared bus, including the avatar.
const townSound52=(()=>{
 const button=$('audio'),slider=$('level52'),readout=$('value52'),status=$('status52')
// First-order approximation. Use a private raycaster so acoustics never changes picking or locomotion.
function streetAcoustics53(context,output){
 // Static double-sided wall boxes are batched only for acoustic queries.
 const faces70=[],v70=V(),walls=[]
 for(const m of [objects.Byggnader,...southObstacles,...bathWalls62]){
 if(!m?.isMesh)continue
 const g=m.geometry
 if(g.boundsTree||g.attributes.position.count>300||m.material.side!==T.DoubleSide||m.isInstancedMesh){walls.push(m);continue}
 const vertex=g.attributes.position
 m.updateWorldMatrix(true,false)
 for(let i=0;i<(g.index?.count??vertex.count);i++){
 v70.fromBufferAttribute(vertex,g.index?g.index.getX(i):i).applyMatrix4(m.matrixWorld)
 faces70.push(v70.x,v70.y,v70.z)
 }}
 if(faces70.length){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(faces70,3))
 g.boundsTree=new MeshBVH(g)
 const proxy=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}));proxy.name='Ljud · samlade väggar'
 walls.push(proxy)
 }

 const ray53=new T.Raycaster(),hits=[],ear=V(),dir53=V(),last53=V(1e6,0,0)
 ray53.firstHitOnly=true
 const send=context.createGain(),filter=context.createBiquadFilter()
 send.channelCount=1;send.channelCountMode='explicit'
 filter.frequency.value=2650;filter.Q.value=.15;send.connect(filter)
 // Fixed delay taps, interpolated by facade range, avoid pitch shifts during camera movement.
 const taps=[.013,.028,.052,.086,.129].map(seconds=>{
 const delay=context.createDelay(.18),volume=context.createGain(),pan=context.createStereoPanner()
 delay.delayTime.value=seconds;volume.gain.value=0
 filter.connect(delay).connect(volume).connect(pan).connect(output)
 return {range:seconds*171.5,volume,pan,strength:0,x:0,z:0}
 })
 const access=new Map()
 function trace(origin,dir,far){
 ray53.near=.12;ray53.far=far;ray53.set(origin,dir)
 hits.length=0
 ray53.intersectObjects(walls,false,hits)
 return hits[0]?.distance??Infinity
 }
 function reflect(p,right,now,jump){
 ear.copy(p);ear.y+=walk?1.56:0
 access.clear()
 if(last53.distanceToSquared(ear)>.85){
 last53.copy(ear)
 for(const t of taps)t.x=t.z=t.strength=0
 for(let j=0;j<10;j++){
 const a=j*Math.PI/5,dx=Math.sin(a),dz=Math.cos(a)
 const r=trace(ear,dir53.set(dx,0,dz),25)
 if(!Number.isFinite(r))continue
 let hi=taps.findIndex(t=>t.range>=r)
 if(hi<0)hi=taps.length-1
 const lo=Math.max(0,hi-1),k=hi===lo?1:smooth(r,taps[lo].range,taps[hi].range)
 function add(i,w){
 const t=taps[i],s=w*.054*(1-smooth(r,17,25))/(1+r*.16)
 t.strength+=s;t.x+=dx*s;t.z+=dz*s
 }
 add(lo,1-k);add(hi,k)
 }}
 for(const t of taps){
 t.volume.gain.setTargetAtTime(walk?Math.min(.18,t.strength):0,now,jump?.04:.24)
 t.pan.pan.setTargetAtTime(.8*(t.x*right.x+t.z*right.z)/Math.max(t.strength,.001),now,.09)
 }
 }
 function coverage(target,kind){
 if(!walk)return 0
 if(access.has(target))return access.get(target)
 const x=target.x-ear.x,z=target.z-ear.z,d=Math.hypot(x,z)
 if(d<2.8)return 0
 const y=kind==='car'?target.y+.68:kind==='river'?(target.y??0)+.3:(kind==='bird'||kind==='rustle')?(target.y??ear.y+2.7):kind==='gull'||kind==='rig78'?target.y:kind==='person'?target.y+.13:.22
 let blocked=0
 const width=kind==='car'?.73:1.75
 for(const s of [-1,0,1]){
 dir53.set(x+s*width*z/d,y-ear.y,z-s*width*x/d)
 const far=dir53.length()-.28
 if(trace(ear,dir53.normalize(),far)<Infinity)blocked+=s===0?.5:.25
 }
 access.set(target,blocked);return blocked
 }
 return {send,reflect,coverage,taps}
}

 let gateBus82,reflections53
 const mix53=Object.fromEntries(['nature','birds','weather','traffic','feet'].map(key=>{
 const input=$('mix53'+key),output=$('read53'+key)
 input.oninput=()=>{output.textContent=input.value+' %'}
 return [key,input]}))
 const steps={}
 let pauseTimer,ctx,bus,master,enabled=false,loading=false,voices=[],last=-1,previous=V(1e6,0,0),ready=false,foot=1
 const shore=shorePoints52.map(([x,z])=>quay12(x,z))
 for(let i=104;i<=214;i+=2)shore.push(quay12(-i,strand15(i)))
 // DTM contour 0.28 m above the model's lake reference along the park.
 ;[81.25, 82.5, 83.5, 84.5, 85.0, 85.75, 86.5, 87.5, 88.25, 88.75, 89.75, 90.5, 91.0, 91.5, 92.0, 92.5, 93.25, 93.5, 93.75, 94.25, 94.75, 95.25, 96.0, 97.25, 98.25, 98.75, 99.25, 99.75, 100.5, 101.25, 101.5, 101.75, 102.5, 103.25, 104.0, 104.25, 105.25, 105.75, 106.5, 107.0, 107.5, 108.25, 109.0, 110.0, 111.5, 116.25, 117.0, 117.75, 117.75, 116.75, 116.25, 116.0, 116.0, 116.5, 116.75, 116.75, 116.75, 117.25, 117.75, 118.5, 119.25, 119.75, 120.25, 120.75, 121.25, 121.75, 122.0, 122.75, 123.0, 123.5, 124.0, 124.5, 124.75, 125.25, 126.0, 126.25, 126.25, 126.75, 127.5, 127.75, 128.25, 128.75, 129.25, 129.75, 130.0, 130.25, 130.5, 130.75, 131.25, 132.0, 132.5, 132.5, 133.0, 133.25, 133.25, 131.25, 130.0, 130.0, 130.25, 130.5, 130.5, 130.25, 130.25, 130.25, 130.25, 130.25, 130.25, 130.25, 130.25, 130.5, 130.5, 130.5, 130.5, 130.75, 130.75, 130.75, 130.75, 131.0, 131.25, 129.25, 128.25, 128.0, 127.75, 127.75, 132.5, 132.75, 133.0, 133.0, 133.25, 133.0, 131.5, 129.75, 129.25, 129.75, 131.0, 138.0, 138.25, 138.75, 139.25, 139.75, 140.25, 140.5, 140.75, 141.25, 141.75, 142.5, 142.5, 142.5, 142.25, 142.25, 142.0, 142.0, 141.75, 141.25, 140.75, 140.25, 140.25, 140.0, 140.25, 141.75, 142.0, 142.0, 142.0, 142.25, 142.25, 142.0, 141.25, 139.75, 139.5, 139.75, 140.0, 140.25, 140.5, 141.75, 142.5, 142.5, 142.5, 142.5, 142.5, 142.25, 142.0, 139.0, 137.25, 137.25, 137.5, 137.5, 138.0, 142.25, 141.75, 141.5, 141.5, 141.5, 141.5, 139.75, 140.5, 140.75, 140.75, 140.75, 141.0, 140.75, 140.25, 140.5, 139.75, 139.25, 139.25, 140.0, 139.5, 136.5, 136.0, 135.75, 135.75, 135.5, 135.5, 135.5, 135.75, 135.75, 135.5, 135.25, 135.0, 134.5, 134.5, 133.5, 132.25, 131.5, 131.25, 131.0, 131.5, 134.0, 134.25, 134.25, 133.75, 133.5, 133.25, 133.5, 134.0, 135.0, 135.25, 135.5, 135.25, 135.25, 135.25, 135.75, 136.25, 136.5, 137.0, 137.5, 137.25, 137.25, 137.25, 137.5, 137.75, 137.5, 137.5, 137.5, 137.25, 137.25, 137.25, 137.0, 137.25, 137.75, 138.0, 137.75, 135.75, 135.25, 135.5, 135.75, 139.0, 140.5, 141.75, 142.0, 142.25, 142.25, 141.5, 138.75, 138.0, 138.25, 138.25, 138.25, 138.0, 138.0, 138.0, 138.25, 138.5, 138.25, 138.0, 138.0, 138.25, 138.75, 139.0, 139.0, 138.75, 139.0, 139.5, 139.5, 139.75, 139.75, 140.0, 140.5, 141.0, 141.5, 142.0, 142.5, 142.25, 141.25, 141.0, 140.75, 140.25, 140.25, 140.25, 139.0, 137.75, 137.5, 137.25, 137.5, 142.5, 143.5, 144.0, 144.5, 144.25, 144.0, 144.25, 144.25, 144.0, 143.75, 143.5, 143.5, 143.5, 143.0, 143.25, 143.25, 143.25, 143.25, 143.25, 143.25, 143.25, 143.75, 144.0, 137.25, 137.0, 137.5, 138.0, 139.25, 142.0, 142.5, 142.75, 143.0, 143.25, 143.25, 143.25, 142.75, 141.0, 141.0, 141.0, 141.25, 141.25, 141.25, 141.5, 141.5, 141.75, 142.0, 142.25, 142.5, 142.75, 142.75, 143.25, 143.0, 143.25, 143.5, 143.75, 144.0, 144.0, 144.0, 144.25, 144.5, 144.5, 144.75, 144.75, 145.0, 145.25, 145.5, 145.75, 146.25, 146.75, 147.0, 147.25, 147.0, 147.0, 147.0, 146.75, 146.0, 146.0, 147.0, 147.0, 147.0, 146.75, 146.5, 146.5, 146.5, 146.25, 146.25, 146.25, 146.25, 146.25, 146.25, 146.0, 146.5, 146.75, 146.5, 146.5, 146.5, 146.5, 146.25, 146.25, 146.0, 145.75, 145.75, 145.75, 145.75, 146.0, 146.0, 146.0, 146.0, 146.0, 146.25, 146.5, 146.75, 147.0, 147.0, 147.25, 147.5, 148.25, 148.5, 148.5, 148.25, 148.75, 149.25, 149.5, 149.75, 150.25, 151.0, 151.25, 151.5, 151.5, 151.75, 152.0, 152.5, 153.0, 153.25, 153.5, 153.75, 154.0, 153.75, 154.0, 154.25, 149.75, 148.25, 147.75, 147.5, 147.75, 148.5, 150.5, 152.5, 155.25, 155.5, 156.0, 156.0, 156.0, 156.25, 156.5, 157.0, 158.25, 157.75, 157.5, 157.75, 158.0, 158.25, 158.25, 158.5, 158.75, 158.75, 158.75, 159.25, 159.5, 159.5, 159.5, 159.5, 159.5, 159.75, 159.75, 160.0, 160.0, 160.25, 160.25, 160.5, 160.5, 160.5, 160.5, 160.75, 161.0, 161.0, 161.25, 161.25, 161.25, 161.5, 161.5, 161.75, 162.0, 162.0, 162.25, 162.0, 162.25, 162.5, 162.75, 163.0, 163.25, 163.25, 163.5, 163.5, 163.5, 163.25, 163.25, 162.75, 162.75, 162.75, 163.0, 163.0, 163.0, 163.0, 163.25, 163.25, 163.0, 163.0, 162.75, 163.0, 162.75, 162.75, 162.5, 162.25, 162.0, 161.5, 161.5, 161.25, 161.25, 161.25, 161.0, 160.75, 160.5, 160.25, 160.0, 159.75, 159.75, 159.75, 159.75, 159.5, 159.5, 159.25, 159.25, 159.0, 158.5, 158.0, 157.75, 157.75, 157.5, 157.25, 157.25, 157.0, 157.0, 157.25, 157.75, 157.75, 157.25, 156.5, 156.25, 156.0, 156.0].forEach((z,i)=>shore.push(quay12(116+i,i>=325&&i<=362?coast69(116+i):z)))
 for(let i=0;i<11;i++)for(const side of [-1,1])shore.push(quay12(455.38-.098*i+side*1.78,141.7-i))
 const bank62=[[214,105.3],[217,105.4],[220,105.1],[223,105],[226,104.8],[229,104.4],[232,103.9],[235,103.2],[238,101.2],[241,100.5],[244,99.9],[247,99.9],[250,99.1],[253,98.4],[256,97.6],[259,96.2],[262,94.9],[264,94.32],[268,94.25],[272,91.04],[280,89.77],[288,85.88],[296,84.27],[304,79.57],[320,72.52],[337,64.12],[350,61.93],[357,58.74],[369,58.49],[381,54.71],[390,47.94],[397,46.6]]
 // Extend the previous 28 cm DTM contour. Sample the first dry grid cell inland.
 for(let x=398;x<=573;x++){
 const [grid,x0,z0]=x<454?[levels65,393,15]:x<516?[levels66,447,-19]:[levels67,508,-43]
 const row=grid.findIndex(r=>r[x-x0]>28)
 if(row>0){
 const lo=grid[row-1][x-x0],hi=grid[row][x-x0]
 bank62.push([x,z0+row-1+(28-lo)/(hi-lo)])
 }}
 const lake68=[-37.6,-39,-41,-42.6,-44.2,-46.4,-48.4,-50.6,-53,-55.2,-57.4,-58.8,-61,-63.4,-67.6,-70.6,-73.2,-77,-80,-82.6,-85.2,-87.6,-89.4,-91.4,-93,-94.2,-94.8,-94.8,-95.4,-96.6,-96.4,-96.2]
 for(let j=3;j<lake68.length;j++)bank62.push([565+3*j,lake68[j]])
 const lake69=[-96.2,-96,-95.8,-96.4,-95.8,-95.6,-95.6,-95.6,-95.4,-95.2,-95.6,-96.2,-96.6,-96.4,-96.4,-96.6,-97,-96.4,-97.6,-97,-97.2,-97.8,-100.4,-104.2,-104.6,-103.6,-102.4,-101,-100.8,-101.2,-101.8,-102,-103.4,-103,-104,-104.6,-105.8]
 lake69.forEach((v,i)=>bank62.push([658+i*3,v]))
 const lake70=[-106,-107.2,-108,-108.8,-109.6,-110.6,-111.6,-112.4,-114,-115.2,-115.8,-117,-118.4,-119.6,-121,-122.8,-124]
 lake70.forEach((v,i)=>bank62.push([769+i*3,v]))
 const lake71=[-125.2,-127.4,-126.6,-125.8,-126,-126.2,-124.6,-124.6,-126.2,-127.4,-128.6,-129.6,-130.4,-131.2,-132,-132.6,-133.4,-134.4,-135.6,-136.8]
 lake71.forEach((v,i)=>bank62.push([820+i*3,v]))
 const lake72=[-137.8,-139.2,-140.4,-142.6,-144.2,-146,-148,-149.8,-152,-153.2,-155,-156.6,-159.4,-161,-163.8,-165.4,-168,-168,-168.6,-170,-172.4,-173.8,-174.8,-176.6,-178.2]
 lake72.forEach((v,i)=>bank62.push([880+i*3,v]))
 const lake73=[-179.2,-179.8,-180.2,-181.4,-181.8,-182.2,-184,-185.6,-187,-188.4,-190.2,-193.4,-199.4,-202.6,-204.8,-206.6,-209.4,-209.6,-212,-213.2,-214,-214.6]
 lake73.forEach((v,i)=>bank62.push([955+i*3,v]))
 const lake74=[-214.8,-215.4,-216,-216.6,-217,-217.2,-217.6,-218,-218.6,-219.6,-220.6,-221.2,-221.2,-222,-222.2,-223.4,-223.5,-223.3,-224.2,-224.5,-225.1,-226.1,-226.7,-228.6,-230.1,-231.7,-231.7,-233,-234.1,-234.2,-235.4,-235.5,-236.3,-236.4,-236.4,-235.7,-237.3,-238.8,-240.4,-241.4,-243.1,-243.1,-243.8,-244.2,-245.2,-246.5,-247.7]
 lake74.forEach((v,i)=>bank62.push([1021+i*3,v]))
 const lake75=[-251.2,-253.6,-253.6,-254.9,-254.9,-253.4,-254.0,-255.8,-257.1,-258.1,-259.7,-259.8,-264.1,-268.2,-270.4,-270.9,-272.2,-273.7,-274.1,-276.3,-276.3,-278.3,-279.5,-280.5,-282.2,-283.0,-284.8,-285.8,-287.3,-287.7,-289.7,-289.8,-291.3,-292.3,-294.1]
 lake75.forEach((v,i)=>bank62.push([1162+i*3,v]))
 for(let j=1;j<bank62.length;j++){
 const [a,b]=bank62[j-1],[x,z]=bank62[j]
 for(let i=a;i<x;i++)shore.push(quay12(-i,b+(z-b)*(i-a)/(x-a)))
 }
 for(const [x,z]of rim89)shore.push(quay12(x,x>889&&x<909?109.48-.286*(x-900):z));bakeShore71(shore)
 const stream=[]
 // Sample actual channel under the footbridge. Shallow flow has shorter reach than Hjoån.
 for(let j=1;j<creek71.length;j++){
 const [a,b,h]=creek71[j-1],[x,z,y]=creek71[j],n=Math.ceil(2*Math.hypot(x-a,z-b))
 for(let i=0;i<n;i++){
 const u=i/n,p=quay12(-a-u*(x-a),b+u*(z-b),h+u*(y-h))
 stream.push({x:p.x,z:p.z,y:p.y,w:.34,small64:true,brook71:true})
 }}
 for(let j=1;j<stream67.length;j++){
 const [s0,z0,y0]=stream67[j-1],[s1,z1,y1]=stream67[j],steps=Math.ceil(Math.hypot(s0-s1,z0-z1)*2)
 for(let t=0;t<steps;t++){
 const u=t/steps,q=quay12(-s0+(s0-s1)*u,z0+(z1-z0)*u,y0+(y1-y0)*u)
 stream.push({x:q.x,z:q.z,y:q.y,w:.38,small64:true})
 }}
 for(let j=1;j<ravine64.length;j++){
 const [s0,z0,y0]=ravine64[j-1],[s1,z1,y1]=ravine64[j],steps=Math.ceil(Math.hypot(s0-s1,z0-z1)*2)
 for(let t=0;t<steps;t++){
 const u=t/steps,q=quay12(-s0+(s0-s1)*u,z0+(z1-z0)*u,y0+(y1-y0)*u)
 stream.push({x:q.x,z:q.z,y:q.y,w:.38,small64:true})
 }}
 const channel88=[]
 let along88=0
 for(let i=0;i<riverRows20;i++){
 const [x,z,y,w]=station20(i),prev=channel88[i-1]
 if(prev)along88+=Math.hypot(x-prev.x,z-prev.z)
 const q={x,z,y,w,i,s:along88}
 stream.push(q);channel88.push(q)
 }
 // Project on the two adjacent river segments, then sample the course on both sides.
 function riverEar88(q,p,side){
 let at=q.s,d=(q.x-p.x)**2+(q.z-p.z)**2
 for(const n of [q.i-1,q.i+1]){
 const b=channel88[n];if(!b)continue
 const x=b.x-q.x,z=b.z-q.z
 const u=T.MathUtils.clamp(((p.x-q.x)*x+(p.z-q.z)*z)/(x*x+z*z||1),0,1)
 const d2=(q.x+u*x-p.x)**2+(q.z+u*z-p.z)**2
 if(d2<d){at=q.s+u*(b.s-q.s);d=d2}
 }
 const s=T.MathUtils.clamp(at+(side?1:-1)*6.8,0,along88)
 let i=q.i
 while(i>0&&channel88[i].s>s)i--
 while(i<channel88.length-2&&channel88[i+1].s<s)i++
 const a=channel88[i],b=channel88[i+1]||a,u=(s-a.s)/(b.s-a.s||1)
 return {x:a.x+u*(b.x-a.x),z:a.z+u*(b.z-a.z),y:a.y+u*(b.y-a.y)}
 }
 const treesAt=trees.filter(t=>t[0]!=='bush').map(t=>({x:t[1],z:t[2]}))
 for(const plot of [grove62,grove63,grove64,grove65,grove66,grove67,grove68,sjogatan69,grove69,grove70,grove71,grove72,grove73,grove74])for(const [x,z] of plot)treesAt.push(quay12(x,z))
 const smooth=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
 treesAt.push(...garden83.perches)
 for(const [x,z] of brush75)treesAt.push(quay12(-x,z))
 // Split trees into two stable banks in world space. Blend energy rather than switching at a Voronoi boundary.
 function canopy85(points){
 const bins=new Map(),cell=22
 for(const t of points){
 const key=Math.floor(t.x/cell)+','+Math.floor(t.z/cell)
 if(!bins.has(key))bins.set(key,[])
 bins.get(key).push(t)
 }
 return function(p,now,breeze,snow,cover){
 const banks=[{w:0,x:0,z:0},{w:0,x:0,z:0}]
 if(breeze<.002||snow>.98)return banks
 const i=Math.floor(p.x/cell),j=Math.floor(p.z/cell)
 for(let a=i-1;a<=i+1;a++)for(let b=j-1;b<=j+1;b++){
 const group=bins.get(a+','+b);if(!group)continue
 for(const t of group){
 const x=t.x-p.x,z=t.z-p.z,r=x*x+z*z
 if(r>=441)continue
 const bank=banks[(Math.floor(t.x*.21)+Math.floor(t.z*.16))&1]
 const w=(1-r/441)**2/(1+r/32)
 bank.w+=w;bank.x+=w*x;bank.z+=w*z
 }}
 for(const [k,g] of banks.entries())if(g.w){
 g.target={x:p.x+g.x/g.w,z:p.z+g.z/g.w,y:p.y+4.4}
 const phase=now*.81+k*2.7+.036*g.target.x-.043*g.target.z
 const flutter=.81+.16*Math.sin(phase)+.075*Math.cos(phase*2.74)
 g.gain=.148*(1-Math.exp(-1.6*g.w))*Math.sqrt(breeze)*flutter*(1-snow)**2*(1-.82*cover)
 }
 return banks
 }
 }
 const leavesNear85=canopy85(treesAt)


 function volume(){
 readout.textContent=slider.value+' %'
 clearTimeout(pauseTimer)
 if(ctx&&(!enabled||document.hidden))pauseTimer=setTimeout(()=>{if(!enabled||document.hidden)ctx.suspend().catch(()=>{})},350)
 if(master)master.gain.setTargetAtTime(enabled&&!document.hidden?Math.pow(+slider.value/100,1.42)*1.24:0,ctx.currentTime,.037)
 }
 slider.oninput=volume;volume()
 function display(){
 const label=loading?'Laddar stadsljud':enabled?'Stäng av ljud':'Slå på ljud'
 button.title=label;button.setAttribute('aria-label',label);button.setAttribute('aria-pressed',String(enabled))
 button.textContent=enabled?'Ljud på':'Ljud av'
 status.textContent=loading?'Laddar ljud…':enabled?'Stadsljud på':'Stadsljud av'
 }
 function voice(buffer,kind){
 const pan=ctx.createStereoPanner(),gain=ctx.createGain(),filter=ctx.createBiquadFilter()
 gain.gain.value=0;filter.Q.value=.3;filter.frequency.value=15000
 filter.connect(gain).connect(pan).connect(bus);if(kind==="car")pan.connect(reflections53.send)
 const v={pan,gain,filter,kind,buffer,source:null,due:0,car:null}
 voices.push(v);return v
 }
 function play(v,loop,offset=0,length){
 const s=ctx.createBufferSource();s.buffer=v.buffer;s.loop=loop;v.source=s
 if(loop){
 s.connect(v.filter)
 if(v.kind==='rain'){
 // Delayed, damped rain reflections at the sheet-metal roof, mixed separately from the exposed air.
 const pan=ctx.createStereoPanner(),gain=ctx.createGain(),delay=ctx.createDelay(.1)
 delay.delayTime.value=.019;gain.gain.value=0
 s.connect(delay);gain.connect(pan).connect(bus)
 for(const [hz,q,amp] of [[535,1.24,.81],[1620,1.5,.51],[3240,.76,.21]]){
 const filter=ctx.createBiquadFilter(),weight=ctx.createGain()
 filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=q;weight.gain.value=amp
 delay.connect(filter).connect(weight).connect(gain)
 }
 v.roof77={gain,pan}
 }
 s.start(0,offset)}
 else{s.playbackRate.value=.93+Math.random()*.15;const fade=ctx.createGain(),t=ctx.currentTime
 const end=t+Math.min(length,v.buffer.duration-offset)/s.playbackRate.value
 fade.gain.setValueAtTime(0,t);fade.gain.linearRampToValueAtTime(1,t+.065)
 fade.gain.setValueAtTime(1,end-.31);fade.gain.linearRampToValueAtTime(0,end-.015)
 s.connect(fade).connect(v.filter);s.start(t,offset,length)}
 s.onended=()=>{s.disconnect();if(v.source===s)v.source=null}
 }
 async function start(){
 if(!ctx){
 ctx=new AudioContext()
 bus=ctx.createDynamicsCompressor();bus.threshold.value=-16;bus.knee.value=9;bus.ratio.value=5;bus.attack.value=.005;bus.release.value=.24
 master=ctx.createGain();master.gain.value=0;bus.connect(master).connect(ctx.destination);reflections53=streetAcoustics53(ctx,bus)
 }
 await ctx.resume()
 if(ready)return
 const clips=await Promise.all(['wind','lake','river','rain','car','gull','bird','path','stone','deck','rig78'].map(async k=>{
 const r=await fetch((k==='rig78'?'sfx78/':'sfx52/')+k+'.mp3');if(!r.ok)throw Error(k)
 return [k,await ctx.decodeAudioData(await r.arrayBuffer())]}))
 const noise73=tyres73(ctx)
 try{
 const res=await fetch('sfx85/rustle.mp3')
 if(res.ok){
 const buf=await ctx.decodeAudioData(await res.arrayBuffer())
 for(const n of [0,1]){
 const leaf=voice(buf,'rustle');leaf.bank=n;play(leaf,true,(.08+.44*n)*buf.duration)
 }}
 }catch(err){console.warn('Lövljud saknas',err)}
 for(const [k,b] of clips){
 if(['path','stone','deck'].includes(k)){steps[k]=b;continue}
 for(let j=0;j<(k==='car'?4:k==='lake'||k==='river'||k==='rig78'?2:1);j++){
 const v=voice(b,k);if(k==="river")v.side88=j;if(k==="rig78")v.side78=j;if(k==="car")tread73(ctx,v,noise73)
 if(k!=='bird'&&k!=='gull')play(v,true,k==='river'?(.09+.471*j)*b.duration:k==='rig78'?(.12+.46*j)*b.duration:Math.random()*b.duration)
 }}
 steps.snow=crunch67(ctx,steps);steps.grass=meadowFoot74(ctx,steps)
 ready=true
 }
 button.onclick=async()=>{
 if(loading)return
 if(enabled){enabled=false;display();volume();return}
 clearTimeout(pauseTimer);loading=true;display()
 try{await start();enabled=true;last=-1;button.removeAttribute('data-error')}
 catch(e){button.dataset.error='1';console.warn('Ljud kunde inte starta',e)}
 finally{loading=false;display();volume();if(!enabled)status.textContent='Ljud saknas · försök igen'}
 }
 document.addEventListener('visibilitychange',()=>{volume();if(!document.hidden&&enabled)ctx.resume().catch(()=>{})})
 display()
 // Two points sampled along the local coast. Keep the two source identities
// stable in world space even if the listener turns through 180 degrees.
function pair70(p,b,d){
 if(d>=56)return [b,b]
 const dx=b.x-p.x,dz=b.z-p.z,span=Math.min(13,3.8+d*.315)
 const u=d>.55?dz/d:1,v=d>.55?-dx/d:0
 const left=b.clone(),right=b.clone()
 let a=Infinity,c=Infinity
 for(const q of shore){
 const x=q.x-b.x,z=q.z-b.z
 if(Math.abs(x)>span*1.67||Math.abs(z)>span*1.67)continue
 const r=x*x+z*z,t=2*span*(x*u+z*v)
 if(r+t<a){a=r+t;left.copy(q)}
 if(r-t<c){c=r-t;right.copy(q)}
 }
 return [right,left]
}
function lakeVoice70(p,shorePair,side,near,north,cx,along,cxN,line){
 const sign=side?1:-1,target=shorePair[side]
 if(near>.001){
 const q=north?quay12(cxN+sign*1.72,-103.98-line+sign*.255):quay12(cx+sign*2.08,142.49-along-sign*.2)
 target.lerp(q,near)
 }
 return target
}


function nearest(p,list){
 let q=null,d=Infinity
 for(const a of list){const f=(p.x-a.x)**2+(p.z-a.z)**2;if(f<d){d=f;q=a}}
 return [q,Math.sqrt(d)]
 }
 function tick(){
 if(!ready||!enabled||ctx.state!=='running'||document.hidden)return
 const now=ctx.currentTime,p=walk?walker:cam.position
 if(now-last<.065)return
 last=now
 const jump=p.distanceToSquared(previous)>625;previous.copy(p)
 const [sx68,sz68]=local12(p),along68=Math.min(10.85,Math.max(0,142.49-sz68)),middle68=455.397-.0966*along68
 const north69=sx68< -700
 const line69=Math.min(10.3,Math.max(0,-103.98-sz68))
 const center69=-729.58+.149*line69
 const near68=north69?(1-smooth(Math.abs(sx68-center69),1.44,4))*(1-smooth(Math.abs(sz68+109.13),5.37,9.33)):(1-smooth(Math.abs(sx68-middle68),2,5))*(1-smooth(Math.abs(sz68-137),5.6,9))
 const [bank,dist]=nearest(p,shore),[water,r]=nearest(p,stream),[tree,near]=nearest(p,treesAt)
 const rain=Math.min(1,U.rain.value),day=U.day.value,breeze=Math.min(1,wind/13)
 const green=1-smooth(near,6,36),lake=1-smooth(dist,2,56),flow=1-smooth(Math.max(0,r-(water?.w||0)),1,29)
 const right=V(1,0,0).applyQuaternion(cam.quaternion),forward=V(0,0,-1).applyQuaternion(cam.quaternion)
 const roof64=walk?shelter64.exposure(p,right):{cover:0,pan:0}
 reflections53.reflect(p,right,now,jump)
 const leaves=leavesNear85(p,now,breeze,smooth(U.snow.value,0,.62),roof64.cover)
 const cars=agents.concat(station89.vehicles.map(v=>v.traffic89).filter(Boolean)).filter(a=>a.car&&a.root.visible&&a.root.position.distanceToSquared(p)<76*76).sort((a,b)=>a.root.position.distanceToSquared(p)-b.root.position.distanceToSquared(p)).slice(0,4)
 for(const v of voices)if(v.car&&!cars.includes(v.car))v.car=null
 for(const a of cars)if(!voices.some(v=>v.car===a)){const v=voices.find(v=>v.kind==='car'&&!v.car);if(v)v.car=a}
 // Use the animation phase instead of a separate timer. Silence distant or waiting walkers.
 if(walk&&+mix53.feet.value>0){
 const close=[]
 for(const a of [...walkers27,...agents,...promenade57]){
 if(a.car||!a.walkerModel||!a.root.visible)continue
 const q=a.root.position,dist=q.distanceTo(p)
 if(dist>10.5)continue
 const metres=a.step??(a.t*a.len)
 const half=Math.floor((metres/(1.33*a.walkerModel.root.scale.x)+.937)*2)
 const active=now-(a.last53??-10)<.31&&a.half53!==half&&!jump&&(a.v??a.speed)>.3
 a.last53=now;a.half53=half
 if(active){
 const shoe=a.walkerModel.shoePoint86?.(half&1)??q
 close.push({q:shoe,dist:shoe.distanceTo(p),half})
 }
 }
 for(const {q,dist,half} of close.sort((a,b)=>a.dist-b.dist).slice(0,3)){
 const stereo=((q.x-p.x)*right.x+(q.z-p.z)*right.z)/Math.max(dist,.85)
 const amp=.49*(1-smooth(dist,1,10.5))/(1+.25*dist)*(1-.9*reflections53.coverage(q,'person'))
 if(amp>.018)step(q,amp,stereo*.87,half%2===0?-1:1)
 }
 }

 const shorePair70=pair70(p,bank,dist)
 let side=0
 for(const v of voices){
 let level=0,target=null,rate=1,cut=13200,spread=.84
 if(jump&&['bird','gull'].includes(v.kind))v.due=now+.25
 switch(v.kind){
 case 'rustle':{
 const g=leaves[v.bank]
 target=g.target;level=g.gain||0;spread=.86
 cut=4800+5600*breeze;rate=.77+.09*v.bank+.25*breeze
 break}
 case 'wind':level=(.068+.26*breeze)*(.63+.45*green);level*=1-.76*roof64.cover;cut=(410+560*breeze)*(1-.42*roof64.cover);rate=.77+.34*breeze;break
 case 'rain':level=rain*.97*(1-.67*roof64.cover);cut=10800-9000*roof64.cover;break
 case 'river':level=flow*.35/(1+(Math.max(0,r-water.w)/8)**2.5);target=water;spread=.53;cut=10500-9000*smooth(r,4,16)
 if(!water.small64&&flow>0){
 target=riverEar88(water,p,v.side88);level*=Math.SQRT1_2;spread=.84
 cut=10400-8660*smooth(Math.max(0,r-water.w),2,16)
 }else if(v.side88){level=0;break}
 if(water.small64){
 const distance=Math.hypot(r,water.y-p.y)
 level*=(water.brook71?.35:.49)*(1-smooth(distance,3,14));cut=8950-6450*smooth(distance,4,13);rate=1.09
 }break
 case 'rig78':{
 // Keep the active boat while passing adjacent masts. Only change source when clearly closer.
 let nearest=v.boat78,limit=nearest?nearest.point.distanceToSquared(p)*.64:35*35
 for(const a of rigging78){
  if(a.side!==v.side78)continue
  const ds=a.point.distanceToSquared(p)
  if(ds<limit){nearest=a;limit=ds}
 }
 if(!nearest)break
 v.boat78=nearest;target=nearest.point
 const dist78=target.distanceTo(p)
 level=(.125+.195*breeze)*(1-smooth(dist78,4,34))/(1+.108*Math.max(dist78-3,0))*(1-U.ice.value)*(1-.42*rain)
 rate=.838+.057*v.side78+.19*breeze+.055*Math.sin(w.time.value*.43+nearest.j);cut=11000-8500*smooth(dist78,4,30);spread=.83
 break}
 case 'lake':{
 target=lakeVoice70(p,shorePair70,side,near68,north69,middle68,along68,center69,line69)
 const distance=Math.hypot(target.x-p.x,target.z-p.z)
 const dist73=surf73(target,dist)
 const distanceGain=1/(1+.066*Math.max(0,distance-dist-1.6))
 const deck=.82/(1+.14*Math.max(0,distance-1))
 const channelGain=T.MathUtils.lerp(.789*distanceGain,deck,near68)
 level=lake*(.49+.32*breeze)*(1-.57*smooth(dist,2,24))*(1-.36*smooth(p.y,1,6))*channelGain*dist73
 rate=(.83+.27*breeze)*(side?.89:1);spread=.83-.08*near68;side++
 break}
 case 'car':if(v.car){
 target=v.car.root.position;const d=target.distanceTo(p),speed=Math.min(1.3,v.car.speed/5.7)
 level=(.29+.48*speed)*(1-smooth(d,17,75))/(1+(d/10)**1.68)
 const spray=v.spray73
 const roll=T.MathUtils.smoothstep(speed,.04,.94)
 spray.g.gain.setTargetAtTime(roll*(.013+.31*U.wet.value)*(1-.68*U.snow.value),now,.098)
 spray.f.frequency.setTargetAtTime(1480+1320*roll,now,.14)
 rate=(.74+speed*.36)*pass66(v,v.car,d,now,jump,temp);spray.s.playbackRate.setTargetAtTime(rate,now,.1);cut=1100+7600*(1-smooth(d,4,43))+memory*1600
 }break
 case 'bird':case 'gull':{
 const gull=v.kind==='gull',activity=gull?lake*(.21+.79*day):green*smooth(day,.24,.89)*smooth(temp,-4,9)
 const roadMask=cars.length?.48+.52*smooth(cars[0].root.position.distanceTo(p),5,29):1
 level=activity*(1-.88*rain)*(gull?.18:.164*roadMask)
 if(!v.source&&now>=v.due&&level>.015){
 v.target=gull?flight62.nearest(p):tree
 if(!v.target){v.due=now+.65;level=0;break}
 const start=gull?0:[0,5.75,10][Math.floor(Math.random()*3)]
 play(v,false,start,gull?4.8:5.25)
 v.due=now+(gull?17:8)+Math.random()*(gull?23:14)}
 target=v.target
 if(gull&&target){
 const distance=target.distanceTo(p)
 level*=1.24*(1-smooth(distance,10,55))
 cut=12000-5800*smooth(distance,6,52)
 spread=.94*Math.hypot(target.x-p.x,target.z-p.z)/Math.max(1,distance)
 }else if(target){
 const horizontal=Math.hypot(target.x-p.x,target.z-p.z)
 const d83=Math.hypot(horizontal,(target.y??(p.y+4.26))-p.y-1.56)
 level*=1-smooth(d83,14,44)
 spread=.9*horizontal/Math.max(1.7,d83)
 }
 break}
 }
 let balance=v.kind==='rain'?roof64.pan:0
 if(target){
 const x=target.x-p.x,z=target.z-p.z,d=Math.max(2,Math.hypot(x,z))
 balance=spread*(x*right.x+z*right.z)/d
 cut*=1-.56*Math.max(0,-(x*forward.x+z*forward.z)/d)
 }
 if(target&&level>.001&&(v.source||v.kind==='car')){
 const blocked=reflections53.coverage(target,v.kind)
 level*=1-.8*blocked
 cut=Math.min(cut,cut*(1-blocked)+Math.min(cut,640)*blocked)
 balance*=1-.57*blocked
 }
 const channel=v.kind==='gull'||v.kind==='bird'?'birds':v.kind==='car'?'traffic':v.kind==='rain'||v.kind==='wind'?'weather':'nature'
 if(v.roof77){
 const shelterGain=rain*(roof64.metal||0)*.62*Number(mix53.weather.value)/100
 v.roof77.gain.gain.setTargetAtTime(shelterGain,now,jump?.034:.12)
 v.roof77.pan.pan.setTargetAtTime(-.47*roof64.pan,now,.095)
 }
 level*=Number(mix53[channel].value)/100
 const gain=level*(walk?1:.27*(1-smooth(cam.position.y,20,180)))
 v.gain.gain.setTargetAtTime(gain,now,jump?.055:v.kind==='car'?.085:.24)
 v.pan.pan.setTargetAtTime(balance,now,.08)
 v.filter.frequency.setTargetAtTime(cut,now,.12)
 if(v.source?.loop)v.source.playbackRate.setTargetAtTime(rate,now,v.kind==="car"?.08:.2)
 }
 }
 const recent86=new Int8Array([-1,-1])
 function step(point=walker,amp=1,stereo=null,farFoot=0,run86=0,shoe86=-1){
 if(!enabled||!ready||document.hidden)return
 const kind61=surface61(point),wood=kind61==='deck',soft=kind61==='path'
 const t=ctx.currentTime,pan=ctx.createStereoPanner();const leg=stereo==null?(foot*=-1):farFoot;pan.pan.value=stereo??(leg*.14);pan.connect(bus);pan.connect(reflections53.send)
 const s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter()
 const gateWet82=shelter64.exposure(point).passage
 if(gateWet82>.001){
 if(!gateBus82)gateBus82=passage82(ctx,bus)
 const wet=ctx.createGain()
 wet.gain.value=gateWet82
 pan.connect(wet).connect(gateBus82)
 }
 const asphalt73=kind61==="street"

 const grass74=kind61==='grass'
 const snow67=(soft||grass74)&&U.snow.value>.47
 s.buffer=steps[snow67?'snow':grass74?'grass':wood?'deck':soft?'path':'stone']
 f.frequency.value=snow67?6400:grass74?4750:soft?5700:wood?3950:asphalt73?4850:7900
 g.gain.value=amp*Number(mix53.feet.value)/100*(snow67?.29:grass74?.256:soft?.235:wood?.27:asphalt73?.264:.32)*(.88+.21*Math.random())*(fp?1:.76)
 s.playbackRate.value=(asphalt73?.907:.945)+.115*Math.random()
 s.playbackRate.value+=.073*run86
 let take=Math.floor(Math.random()*3)
 if(shoe86>=0){
 if(take===recent86[shoe86])take=(take+1+(Math.random()<.5?1:0))%3
 recent86[shoe86]=take
 }
 const offset=.4*(take*2+(leg===1?0:1))
 s.connect(f).connect(g).connect(pan);s.start(t,offset,.396);s.onended=()=>pan.disconnect()
 }
 return {tick,step}
})()