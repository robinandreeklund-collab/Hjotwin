{
 // Repslagaregatan 1. Coordinate origin at the north-west photographed gable corner.
 const old93=tr.clone(),stone93=0xd6c6ab,trim93=0xefe9d8,shadow93=0x5c5145,flint93=0x908679,steel93=0x38414a,seam93=0x293239,oak93=0x855536,gold93=0xa79061
 edge(601.58,204.53,627.52,204.05,5.977)
 const B93=tr.clone()
 function at93(x,z,r=0,h=0){
 set65(B93,x,z,r);tr.multiply(new T.Matrix4().makeTranslation(0,h,0))}
 function pediment93(m,x,y,z,w,h,d){
 const s=new T.Shape()
 s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath()
 put(m,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),x,y,z)}
 function flank93(w,h){
 for(let x of [.085,w-.085]){
 slab(trim93,x,h*.49+.049,.055,.168,h-.064,.138)
 for(let j=0;j<7;j++)slab(0xe4dece,x,.293+j*.371,.091,j%2?.267:.163,.318,.074)}
 slab(trim93,w/2,h-.087,.061,w+.227,.167,.164)
 slab(trim93,w/2,.132,.064,w+.041,.113,.132)}
 function pane93(x,y,w=1.36,h=1.684,n=2){
 slab(shadow93,x,y,.048,w+.113,h+.099,.089)
 win(x,y,w,h,trim93,trim93,n,.096)
 slab(0xb7af9c,x,y-h/2-.078,.129,w+.221,.067,.228,.088)
 slab(trim93,x,y+h/2+.065,.133,w+.206,.118,.145)
 for(let s of [-1,1])slab(trim93,x+s*(w/2+.034),y,.115,.076,h+.084,.161)}
 function dormer93(x,y,z,w,h,d){
 const r=w*.327
 slab(stone93,x,y+h*.5,z-d/2,w,h,d)
 pediment93(stone93,x,y+h-.036,z-d,w,r,d+.032)
 hip(steel93,x,z-d*.5,y+h,w+.248,d+.335,.024,d+.335,r,65)
 for(let s of [-1,1])slab(trim93,x+s*(w*.25+.058),y+h+r*.5,z+.184,Math.hypot(w*.5+.116,r),.109,.117,0,-s*Math.atan2(r,w*.5+.116))
 win(x,y+h*.5,w-.332,h-.211,trim93,trim93,1,z+.087)}
 function block93(w,d,h,r){
 const b=tr.clone()
 slab(stone93,w/2,h*.5+.053,-d/2,w,h-.106,d)
 slab(flint93,w/2,-.592,-d/2,w-.024,1.411,d-.024)
 mass(w/2,h*.5-.617,-d/2,w,h+1.236,d)
 hip(steel93,w/2,-d/2,h,w+.494,d+.663,w+.494,.032,r,true)
 bar(seam93,[-.246,h+r,-d/2],[w+.246,h+r,-d/2],.062)
 for(let k=0;k<2;k++){
 set65(b,k?w:0,k?-d:0,k*pi)
 flank93(w,h)
 bar(seam93,[-.247,h-.015,.332],[w+.247,h-.015,.332],.066)
 for(let i=0;i<Math.floor(w/.535)+1;i++){
 const x=w*(i+.33)/(Math.floor(w/.535)+1)
 bar(seam93,[x,h+.019,.331],[x,h+r+.019,-d/2],.018,4)}
 for(let x of [.238,w-.238]){
 bar(steel93,[x,-.383,.122],[x,h-.284,.122],.052)
 bar(steel93,[x,h-.291,.122],[x,h,.326],.052)}
 set65(b,k?w:0,k?0:-d,k?pi/2:-pi/2)
 pediment93(stone93,d/2,h-.029,-.137,d+.396,r+.035,.149)
 flank93(d,h)
 for(let s of [-1,1]){
 const length=Math.hypot(d*.5+.332,r)
 slab(trim93,d*.5+s*(d*.25+.166),h+r*.5,.205,length,.147,.147,0,-s*Math.atan2(r,d*.5+.332))
 slab(seam93,d*.5+s*(d*.25+.166),h+r*.5+.089,.238,length+.081,.048,.118,0,-s*Math.atan2(r,d*.5+.332))}}
 tr=b}
 // Crossbar and four gabled ends. Outer roof ridge runs parallel with Jönköpingsvägen.
 at93(25.946,5.77,pi)
 block93(25.946,12.574,2.966,4.339)
 for(let i of [9.119,16.827])pane93(i,1.476,1.327,1.915)
 dormer93(12.929,3.789,-.842,2.693,1.562,3.388)
 for(let side of [0,1]){
 at93(side?25.946:0,side?18.344:5.77,side?pi/2:-pi/2)
 for(let x of (side?[1.672,4.664,7.918,10.81]:[1.672,7.918,10.81]))pane93(x,1.466,1.451,1.814)
 if(!side){
 const x=4.735
 slab(trim93,x,1.163,.077,2.426,2.517,.167)
 for(let s of [-1,1]){
 const u=x+s*.512
 slab(oak93,u,1.142,.177,.999,2.343,.139)
 win(u,1.543,.709,1.141,oak93,oak93,1,.261)
 slab(0x96603b,u,.479,.259,.733,.649,.047)
 bar(gold93,[x+s*.094,.862,.338],[x+s*.094,1.223,.338],.027)}
 slab(flint93,x,-.101,.709,2.806,.214,1.464)
 slab(0xb7aa96,x,-.162,1.544,2.976,.105,.287)}
 for(let x of [4.875,7.729])pane93(x,4.327,1.124,1.529,1)
 slab(trim93,6.287,5.889,.157,1.203,.313,.151)
 for(let j=0;j<5;j++)slab(shadow93,6.287,5.787+j*.049,.251,1.044,.023,.039)}
 at93(0,18.344)
 for(let i of [8.321,11.44,14.611,17.738])dormer93(i,3.315,-.191,1.598,1.746,3.015)
 for(let i of [10.394,15.567])pane93(i,1.294,1.721,2.341)
 for(let [x,z] of [[10.197,11.527],[15.136,11.603]]){
 at93(x,z)
 slab(steel93,0,7.027,0,.502,.966,.502)
 slab(seam93,0,7.561,0,.698,.143,.698)}
 for(let [x,d] of [[0,7.94],[17.923,8.023]]){
 at93(x,0,-pi/2)
 block93(11.45,d,2.672,2.434)
 pane93(1.862,1.411,1.397,1.621);pane93(4.411,1.411,1.205,1.621)
 at93(x+d,0,pi)
 for(let t of [1.399,d/2,d-1.399])pane93(t,1.399,1.306,1.688)
 pane93(d/2,3.401,.936,.976,1)
 at93(x+d,5.788,pi/2)
 pane93(1.503,1.411,1.163,1.634);pane93(4.105,1.411,1.327,1.634)}
 // Rear garage-shaped block, lower connector and long garden wing.
 at93(-.865,23.255,-pi/2)
 block93(10.726,9.122,2.901,2.327)
 for(let x of [2.841,7.866]){
 slab(shadow93,x,1.168,.064,4.15,2.463,.142)
 for(let j=0;j<10;j++)slab(0xb5ab96,x,.146+j*.218,.145,3.949,.197,.082)
 for(let t of [-1.415,-.465,.465,1.415])plane(glass,x+t,1.768,.194,.784,.185)
 slab(0x484139,x,.692,.216,.216,.056,.037)}
 at93(0,18.3,-pi/2)
 slab(stone93,2.494,1.097,-4.117,4.993,2.827,8.237)
 slab(steel93,2.494,2.511,-4.117,5.153,.184,8.628)
 mass(2.494,1.22,-4.117,4.993,2.663,8.237)
 pane93(1.145,1.56,1.272,1.093)
 slab(oak93,3.254,1.038,.106,1.087,2.264,.138)
 win(3.256,1.467,.821,.932,trim93,trim93,1,.199)
 at93(17.031,12.12,-pi/2)
 block93(21.79,9.147,2.848,2.421)
 for(let i of [7.831,11.265,14.729,18.214])pane93(i,1.45,1.693,1.674)
 at93(26.178,33.91,pi/2)
 for(let i=0;i<5;i++)pane93(1.971+i*3.14,1.453,1.539,1.681)
 at93(-.865,33.981)
 for(let x of [1.728,7.207])pane93(x,1.618,1.006,1.205)
 at93(17.031,33.91)
 for(let x of [2.124,6.847])pane93(x,1.359,1.526,1.581)
 pane93(4.565,3.572,1.122,1.114)
 // Glazed central vestibule on the axis of the garden walk, dimensions interpreted.
 at93(25.946,5.77,pi)
 const m=13.021
 slab(shadow93,m,1.344,.128,3.411,2.707,.223)
 for(let s of [-1,1]){
 const x=m+.462*s
 slab(oak93,x,1.298,.287,.905,2.401,.152)
 win(x,1.724,.617,1.178,oak93,oak93,1,.373)
 for(let j of [0,1])slab(0x996543,x,.401+j*.448,.385,.708,.377,.067)
 bar(gold93,[m+.108*s,.91,.481],[m+.108*s,1.286,.481],.025)
 win(m+s*1.288,1.278,.577,2.222,trim93,trim93,2,.277)
 slab(trim93,m+1.664*s,1.331,.827,.168,2.603,.164)
 slab(flint93,m+1.664*s,.166,.827,.271,.376,.277)
 slab(trim93,m+1.664*s,2.552,.827,.276,.214,.276)
 slab(shadow93,m+2.268*s,1.73,.124,.143,.678,.102)
 slab(0xe7dcb6,m+2.268*s,1.753,.269,.192,.354,.217)}
 slab(trim93,m,2.731,.642,3.869,.182,1.431)
 slab(steel93,m,2.871,.642,3.982,.154,1.487)
 slab(flint93,m,.02,.768,3.965,.157,1.529)
 mass(m,1.276,.472,3.488,2.687,.921)
 tr=old93
}
