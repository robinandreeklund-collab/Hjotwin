// Pool of snow impressions. The character rig supplies world-space foot and toe contacts.
const tracks67=(()=>{
 const sheet=document.createElement('canvas');sheet.width=128;sheet.height=256
 const g=sheet.getContext('2d')
 function sole(){
 g.beginPath();g.moveTo(28,220);g.bezierCurveTo(22,196,42,158,24,107)
 g.bezierCurveTo(-3,4,91,-24,107,63);g.bezierCurveTo(118,109,91,178,101,216)
 g.bezierCurveTo(102,248,35,257,28,220);g.closePath()
 }
 g.fillStyle='rgba(243,252,255,.55)';g.translate(3,5);sole();g.fill();g.translate(-3,-5)
 g.fillStyle='rgba(47,65,84,.42)';sole();g.fill();g.clip()
 g.strokeStyle='rgba(20,35,54,.59)';g.lineWidth=7;g.stroke()
 for(let j=0;j<12;j++){
 const y=26+j*18
 for(const x of [18,70]){
 g.fillStyle='rgba(28,47,76,.47)';g.beginPath();g.moveTo(x,y);g.lineTo(x+40,y+(x===18?10:-10));g.lineTo(x+40,y+(x===18?19:-1));g.lineTo(x,y+9);g.fill()
 }}
 const cap=144,geo=new T.PlaneGeometry(.134,.297)
 const material=new T.MeshBasicMaterial({map:new T.CanvasTexture(sheet),side:T.DoubleSide,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 material.map.colorSpace=T.SRGBColorSpace
 const opacity=new T.InstancedBufferAttribute(new Float32Array(cap),1)
 geo.setAttribute('depth67',opacity)
 material.onBeforeCompile=s=>{
 s.vertexShader='attribute float depth67; varying float weight67;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nweight67=depth67;')
 s.fragmentShader='varying float weight67;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.a*=weight67;')
 }
 const pool=new T.InstancedMesh(geo,material,cap)
 pool.name='Spår i snö';pool.count=0;pool.visible=false;pool.frustumCulled=false;pool.renderOrder=2;scene.add(pool)
 let next=0,clock=0,elapsed=0
 const born=new Float64Array(cap),m=new T.Matrix4(),side=V(),front=V(),normal=V()
 const ray=new T.Raycaster(V(),V(0,-1,0),0,.55);ray.firstHitOnly=true
 function stamp(foot,pos,tip,lift,left,phase){
 const progress=T.MathUtils.euclideanModulo(phase+(left?0:.5)-.03,1)
 if(progress>.29){foot.planted67=false;return}
 if(foot.planted67)return
 if(U.snow.value<.47||lift>.047||!walk)return
 if(foot.last67&&foot.last67.distanceToSquared(pos)<.128)return
 if(!foot.last67)foot.last67=V()
 foot.last67.copy(pos);foot.planted67=true
 if(!['grass','path'].includes(surface61(pos)))return
 ray.ray.origin.copy(pos);ray.ray.origin.y+=.21
 const h=ray.intersectObjects(floors,false)[0]
 if(!h?.face||Math.abs(h.point.y-pos.y)>.16)return
 normal.copy(h.face.normal).transformDirection(h.object.matrixWorld)
 if(normal.y<0)normal.negate()
 if(normal.y<.85)return
 front.subVectors(tip,pos);front.y=0
 if(front.lengthSq()<.00001)return
 side.crossVectors(front,normal).normalize();front.crossVectors(normal,side)
 side.multiplyScalar(left?-1:1)
 m.makeBasis(side,front,normal);m.setPosition(h.point.addScaledVector(normal,.006))
 pool.setMatrixAt(next,m);pool.instanceMatrix.needsUpdate=true
 born[next]=clock;opacity.setX(next,1);opacity.needsUpdate=true
 next=(next+1)%cap;pool.count=Math.min(cap,pool.count+1)
 }
 function tick(dt){
 if(U.snow.value<.47){pool.count=0;pool.visible=false;next=0;return}
 pool.visible=walk&&pool.count>0
 material.opacity=.78*Math.min(1,U.day.value+.16)
 clock+=dt*(U.snow.value>.8?3:1);elapsed+=dt
 if(elapsed<.16||!pool.count)return
 elapsed=0
 for(let j=0;j<pool.count;j++)opacity.setX(j,1-T.MathUtils.smoothstep(clock-born[j],34,71))
 opacity.needsUpdate=true
 }
 return {stamp,tick,pool}
})()
