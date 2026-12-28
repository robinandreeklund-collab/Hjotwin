from pathlib import Path
src=Path('studio/v27duvan.js').read_text(encoding='utf-8')
r=src[src.index('const ribs=[[-15.81'):src.index(' for(let x=-13.36;')]
r=r.replace('[0,scarlet,black,brass,navy,enamel,black,navy,black,enamel]','[0,scarlet,black,steel,enamel,enamel,steel,enamel,enamel,enamel]').replace('bar(black,a,b,.073,8)','bar(steel,a,b,.052,8)\n bar(enamel,hull(i-1,5,s),hull(i,5,s),.037,7)')
Path('studio/hamn28.js').write_text("""{
// Hjo, S/S Trafik. Local Y is the surface of Vättern.
// Keep the V12 frame stations, fair the hull with white-painted strakes.
const restore28=tr.clone(),black=0x202126,steel=0x8c8981,enamel=0xf5f2e7,honey=0x885327,brass=0xb48541,scarlet=0xa13425,window28=0x20323b,rope=0x998968
function align(x,z,h=0){
 const p=quay12(x,z);orient(p.x,p.z,Math.atan2(-dock12.u[1],dock12.u[0]),h)
}
align(0,-3.993)
const deckTr=tr.clone()
function tube(m,coords,r,n=7){
 const path=new T.CatmullRomCurve3(coords.map(a=>V(...a)))
 put(m,new T.TubeGeometry(path,Math.max(8,coords.length*3),r,n,false),0,0,0)}
function ring(x,y,z){
 put(scarlet,new T.TorusGeometry(.298,.073,7,24),x,y,z)
 for(let k=0;k<4;k++)put(enamel,new T.TorusGeometry(.298,.075,6,3,.32).rotateZ(pi*k/2-.16),x,y,z)
 put(rope,new T.TorusGeometry(.394,.011,4,22),x,y,z)}
"""+r,encoding='utf8')
