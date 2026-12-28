from base66 import read,write
from fasad89 import one
import sys,subprocess,villa96,stream96,route96
b=read('city95build.mjs')
for n in ('walker','controls','main','duvan','nature','atlas','sound','scene','loop'):
 old=('coast' if n=='scene' else 'joint')+'95'+n
 new=old.replace('95','96')
 s=read(old+'.js')
 if n=='duvan':s=villa96.patch(s)
 if n=='controls':
  s=one(s,"choice28==='villa93'?","['villa93','villa96'].includes(choice28)?")
  s=one(s,"if(choice28==='folk95'){","""if(choice28==='villa96'){
 manual();$('time').value=620;setWeather(0);update();if(!fp)changeView()
 const p=quay12(614.062,187.665),q=quay12(614.68,210.47)
 p.y=floor(p.x,p.z);cam.position.copy(p);cam.lookAt(q.x,p.y,q.z);resetWalk();pitch=.109}
if(choice28==='folk95'){""")
 if '--play' in sys.argv:
  import play96
  s=route96.patch(s,n)
  if n=='atlas':s=route96.labels(s)
  f=getattr(play96,'patch' if n=='duvan' else n+'patch',None)
  if f:s=f(s)
 write(new+'.js',stream96.patch(s,n))
 if '--road' in sys.argv and n in ('main','nature','controls','atlas','sound','duvan','walker'):
  subprocess.run(['node','-e',"const fs=require('fs'),p=process.argv[1];fs.writeFileSync(p,require('./quay96patch.cjs')(fs.readFileSync(p,'utf8').replaceAll(String.fromCharCode(13),'')))",new+'.js'],check=True)
 b=b.replace(old,new)
write('city96build.mjs',stream96.build(b).replace('city95app','city96app').replace('audit95app','audit96app'))
write('city96.html',read('city95.html').replace('V95','V96').replace('city95app','city96app'))
subprocess.run(['node','city96build.mjs'],check=True)



