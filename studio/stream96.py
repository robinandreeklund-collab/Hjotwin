from base66 import read,write
from fasad89 import one
def patch(s,n):
 if n!='main':return s
 i=s.index('delete data.Batar;await Promise.all(')
 s=s[:i]+"""const index96=window.DecompressionStream&&!location.search.includes('full96')?"""+read('tiles96/index.json')+""":[]
"""+s[i:]
 s=one(s," let g=new T.BufferGeometry(),a=new Float32Array(await bin(name+'.bin'))",""" const lazy96=index96.length&&(name==='Glas'||name==='Snickerier')
 let g=new T.BufferGeometry(),a=lazy96?new Float32Array():new Float32Array(await bin(name+'.bin'))""")
 s=one(s," await terrain18(name,a);regrade12(name,a);sink52(name,a);"," if(!lazy96){\n await terrain18(name,a);regrade12(name,a);sink52(name,a);")
 s=one(s,"g.setAttribute('position',new T.BufferAttribute(a,3))\n if(land){","}else count=0\ng.setAttribute('position',new T.BufferAttribute(a,3))\n if(land){")
 return one(s,"const col=new Uint8Array(await bin(name+'.rgb'))","const col=lazy96?new Uint8Array():new Uint8Array(await bin(name+'.rgb'))")
def build(b):
 s=read('cull80.js')
 s=one(s,'const beforeTiles25=',read('tiles96.js')+'\nconst beforeTiles25=')
 s=one(s,' sync9();detail56()', ' tileFeed96();sync9();detail56()')
 write('cull96.js',s)
 return b.replace('cull80','cull96')

