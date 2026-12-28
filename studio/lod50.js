import {MeshoptSimplifier as simplifier50} from 'three/addons/libs/meshopt_simplifier.module.js'
// Reuse foliage UVs and vertex normals. Only indices change, all branches and trunks remain.
const leaves50=[]
Promise.all([...loads,simplifier50.ready]).then(()=>{
 if(!simplifier50.supported)return
 const cache=new Map()
 for(const tree of nearTrees)tree.traverse(o=>{
 if(!o.isMesh||o.material.name!=='tree_small_02_leaves')return
 const g=o.geometry
 if(!cache.has(g)){
 const a=g.index.array,p=g.attributes.position.array
 const levels=[g]
 for(const [portion,error] of [[.57,.004],[.27,.011]]){
 const [idx]=simplifier50.simplify(a,p,3,Math.floor(a.length*portion/3)*3,error)
 const reduced=new T.BufferGeometry()
 for(const [key,value] of Object.entries(g.attributes))reduced.setAttribute(key,value)
 reduced.setIndex(new T.BufferAttribute(idx,1))
 reduced.boundingSphere=g.boundingSphere?.clone()||null
 levels.push(reduced)}
 cache.set(g,levels)}
 leaves50.push({o,tree,levels:cache.get(g),level:0})
 })
}).catch(err=>console.warn('Originalträd används',err))
function distance50(){
 for(const item of leaves50){
 const {o,tree,levels,level}=item
 if(!tree.visible)continue
 const d=tree.position.distanceTo(cam.position)
 const target=d>(level===2?49:55)?2:d>(level>=1?22:26)?1:0
 if(target!==level){o.geometry=levels[target];item.level=target}
 }
}
