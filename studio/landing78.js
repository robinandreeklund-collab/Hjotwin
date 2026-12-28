// Modelled transition from stone quay to floating timber. Surveyed axis, interpolated incline.
{
 const vertices=[],colors=[],indices=[],uv=[]
 const top=(t)=>1.024+.235*t
 function quad(x,X,t,T2,h,H,col){
  const n=vertices.length/3,colour=new T.Color(col)
  for(const [a,b,y] of [[x,t,h],[x,T2,H],[X,T2,H],[X,t,h]]){
   const p=quay12(45.71+.065*b+a,118.19+1.815*b,y)
   vertices.push(p.x,p.y,p.z);colors.push(colour.r,colour.g,colour.b);uv.push(a,b)
  }
  indices.push(n,n+1,n+2,n,n+2,n+3)
 }
 for(let i=0;i<16;i++){
  const t=i/16,b=t+.004,u=(i+1)/16
  quad(-1.135,1.135,t,b,top(t),top(b),0x55412f)
  quad(-1.135,1.135,b,u,top(b),top(u),[0xa47853,0xa77b57,0xb1855e,0xaa7e57,0x99704d][i%5])
 }
 for(const s of [-1,1]){
  const a=1.135*s,b=1.171*s
  quad(Math.min(a,b),Math.max(a,b),0,1,top(0),top(1),0x858785)
  const n=vertices.length/3
  for(const [t,h] of [[0,top(0)],[1,top(1)],[1,.984],[0,.984]]){
   const p=quay12(45.71+.065*t+b,118.19+1.815*t,h)
   vertices.push(p.x,p.y,p.z);colors.push(.165,.123,.089);uv.push(0,0)
  }
  indices.push(n,n+1,n+2,n,n+2,n+3)
 }
 const g=new T.BufferGeometry()
 for(const [k,v,d] of [['position',vertices,3],['color',colors,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(v,d))
 g.setIndex(indices);g.computeVertexNormals()
 const deck=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.79}))
 deck.name='Hamnplan · Landgång';deck.userData.walk69='deck';deck.receiveShadow=true
 scene.add(deck);deck.updateMatrixWorld();floors.push(deck)
}