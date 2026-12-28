for(const [k,b] of buckets){
 const g=new T.BufferGeometry()
 for(const [id,v,n] of [['position',b.p,3],['normal',b.n,3],['uv',b.uv,2],['color',b.rgb,3]])g.setAttribute(id,new T.Float32BufferAttribute(v,n))
 const [map,normalMap]=library[k==='tile'?'large_red_bricks':k==='leaf'?'grass_ground':'grey_plaster']
 const glass=k==='glass',roof=k==='tile'
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:glass?.26:.81,metalness:glass?.21:.018,normalMap:glass?null:normalMap,normalScale:new T.Vector2(.143,.143)})
 mat.customProgramCacheKey=()=> 'nio96_'+k
 mat.onBeforeCompile=shader=>{
 Object.assign(shader.uniforms,{snow96:U.snow,damp96:U.wet,day96:U.day,tex96:{value:map}})
 shader.vertexShader='varying vec3 world96,norm96;varying vec2 tile96;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworld96=position;norm96=normal;tile96=uv;')
 shader.fragmentShader='varying vec3 world96,norm96;varying vec2 tile96;uniform sampler2D tex96;uniform float snow96,damp96,day96;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float g96=texture2D(tex96,tile96*.78).r;
 float hash96=fract(sin(dot(floor(world96*37.),vec3(19.2,38.52,4.76)))*43658.);
 diffuseColor.rgb*=.914+.09*hash96+.185*g96;
 ${roof?`
 vec2 cap96=tile96*vec2(4.09,3.124);
 float row96=fract(cap96.y),flute96=fract(cap96.x);
 float wave96=cos(flute96*6.283);
 float variation96=fract(sin(dot(floor(cap96),vec2(22.5,91.74)))*4764.);
 float oc96=mix(.53,1.,smoothstep(.0,.11,row96));
 diffuseColor.rgb*=mix(1.,oc96*(.96+.12*variation96+.188*wave96+.204*cos(12.566*flute96)),1.-smoothstep(.32,1.,length(fwidth(cap96))));
 `:''}
 ${glass?`
 vec3 to96=normalize(cameraPosition-world96);
 vec3 refl96=reflect(-to96,normalize(norm96));
 float horizon96=smoothstep(-.212,.09,refl96.y+.039*sin(world96.x*.73)*cos(world96.z*1.35));
 vec3 sky96=mix(vec3(.026,.046,.039),vec3(.118,.216,.271),horizon96);
 float sheen96=.33+.52*pow(1.-abs(dot(to96,normalize(norm96))),3.);
 diffuseColor.rgb=sky96*(.51+sheen96)+vec3(.023,.018,.012)*(.72+.28*sin(world96.x*31.));
 `:`diffuseColor.rgb=mix(diffuseColor.rgb*(1.-damp96*.25),vec3(.742,.807,.871),snow96*smoothstep(.25,.852,abs(norm96.y))*.96);`}
 `)
 if(glass)shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 float light96=1.-smoothstep(.058,.427,day96);
 totalEmissiveRadiance+=mix(vec3(.015,.021,.029),vec3(.69,.355,.108)*(.68+.12*sin(world96.x*29.)),light96);
 `)
 }
 const mesh=new T.Mesh(g,mat);mesh.name='Jönköpingsvägen 9 · '+k;scene.add(mesh);mesh.castShadow=!glass;mesh.receiveShadow=true
 if(k==='stair'||k==='slab'){g.boundsTree=new MeshBVH(g);mesh.userData.walk69='stone';floors.push(mesh)}
 }
}
