// View-space depth agrees with Three's fogDepth, including the edges of wide views.
{
 const assets=[],sphere=new T.Sphere(),hidden=[],dir=new T.Vector3(),v=new T.Vector3()
 scene.traverse(o=>{
   if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||!o.frustumCulled||o.children.length||o===sky||o===water||!o.material?.fog||o.material.isShaderMaterial||o.material.transparent)return
   if(o.geometry.boundingSphere==null)o.geometry.computeBoundingSphere()
   if(o.geometry.boundingSphere?.radius<100)assets.push(o)
 })
 const f=draw
 draw=()=>{
   if(!walk||frames<3||!scene.fog?.density)return f()
   const far=Math.max(515,2.1/scene.fog.density)
   cam.getWorldDirection(dir)
   for(const o of assets){
     if(!o.parent||!o.visible||!o.parent.visible||!o.geometry.boundingSphere)continue
     sphere.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld)
     if(v.subVectors(sphere.center,cam.position).dot(dir)>far+sphere.radius){
        o.visible=false;hidden.push(o)
     }
   }
   try{return f()}finally{for(const o of hidden)o.visible=true;hidden.length=0}
 }
}
