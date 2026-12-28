from pathlib import Path
def read(n):return Path(n).read_text(encoding="utf-8-sig")
def write(n,s):Path(n).write_text(s,encoding="utf-8")
from timber66 import support
def forest(s):
 s=support(s)
 assert s.count("const crownG=new T.IcosahedronGeometry(1,0)")==1
 return s.replace("const crownG=new T.IcosahedronGeometry(1,0)",read("forest66.js")).replace('transformed*=1.+.117*sin(dot(position,vec3(19.,9.,21.)));','transformed.x+=.004*breeze*position.y*sin(elapsed+instanceMatrix[3].z);').replace("s.fragmentShader='uniform float snow;","s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\\nnormal*=faceDirection;')\n s.fragmentShader='uniform float snow;",1)
if __name__=='__main__':
 write('town66nature53.js',forest(read('town65nature53.js')))
 write('v66index.html',read('v65index.html').replace('V65','V66').replace('v65app','v66app'))
 write('v66build.mjs',read('v65build.mjs').replace('town65nature53','town66nature53').replace('65app','66app'))
