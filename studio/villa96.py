from base66 import read,write
from fasad89 import one
def patch(s):
 a=read('fasad93house.js').strip()
 h=a
 def cut(start,end,new):
  nonlocal h
  i=h.index(start)
  h=h[:i]+new+h[h.index(end,i):]
 cut('stone93=',' edge(601.',"""stone93=0xf5f2ea,trim93=0x332c29,shadow93=0x332d2a,flint93=0x716966,steel93=0x352e2b,seam93=0x252327,oak93=0x574034,gold93=0x9b8669
""")
 cut(' function flank93',' function dormer93',read('tile96.js'))
 cut(' hip(steel93,x,z-d',' for(let s of [-1,1])slab(trim93,x+',""" tile96(x,z-d*.5,y+h,d+.335,w+.248,r,true)
""")
 cut(' win(x,y+h*.5',' function block93',""" pane96(x,y+h*.45,w-.408,h-.408,1,z+.056)}
""")
 cut(' hip(steel93,w/2',' bar(seam93,[',' tile96(w/2,-d/2,h,w+.773,d+.893,r)\n')
 cut(' for(let i=0;i<Math.floor(w/.535)',' for(let x of [.238',""" bar(steel93,[-.371,h-.02,.435],[w+.371,h-.02,.435],.078)
""")
 h=h.replace('d*.5+.332','d*.5+.446').replace('d*.25+.166','d*.25+.223').replace('h+r*.5,.205','h+r*.5,.345').replace('h+r*.5+.089,.238','h+r*.5+.089,.35')
 cut(' for(let i of [9.119',' at93(0,18.344)',""" // East-facing openings inferred from the footprint. No assumed ornamental front door.
 for(let i of [9.135,16.81])pane96(i,1.365,1.726,1.557)
 dormer93(12.929,3.789,-.842,2.369,1.522,3.388)
 for(let side of [0,1]){
 at93(side?25.946:0,side?18.344:5.77,side?pi/2:-pi/2)
 for(let x of [1.73,9.943])pane96(x,1.41,1.512,1.314)
 for(let x of [5.26,7.23])pane96(x,4.245,.716,1.291)
 if(!side){
 slab(oak93,5.785,1.154,.071,1.467,2.306,.147)
 pane96(5.47,1.315,.443,1.781,1,.145)
 bar(gold93,[6.207,.944,.193],[6.207,1.285,.193],.024)
 }}
""")
 cut(' for(let i of [10.394',' for(let [x,z] of [[10.197',""" pane96(12.883,1.38,4.273,1.476,3)
 slab(oak93,16.759,1.15,.048,1.061,2.279,.13)
 pane96(16.76,1.42,.746,1.412,1,.123)
""")
 h=h.replace('slab(steel93,0,7.027,0,.502,.966,.502)','slab(stone93,0,7.082,0,.761,1.129,.703)').replace('7.561,0,.698,.143,.698','7.695,0,.945,.238,.858')
 cut(' for(let t of [1.399',' // Rear garage',""" pane96(d*.5,1.353,4.474,1.649,3)
 at93(x+d,5.788,pi/2)
 pane96(2.94,1.21,4.132,2.193,3)}
""")
 h=h.replace('0xb5ab96','0x433d38')
 cut(' for(let i of [7.831',' at93(26.178',""" pane96(8.392,1.438,1.43,1.583)
 pane96(13.294,1.204,6.105,2.259,4)
 pane96(18.86,1.43,2.847,1.483,2)
""")
 cut(' at93(-.865,33.981)',' tr=old93',""" // Blank rear gables and small projecting shed from the Forsbergs photograph.
 at93(18.67,33.91)
 block93(3.84,3.652,2.231,1.172)
 at93(18.67,30.258,-pi/2)
 pane96(1.748,1.653,.769,.393)
 at93(25.946,5.77,pi)
 pane96(13.021,1.228,4.914,2.273,4)
 slab(0x958e83,13.021,.003,.665,5.119,.145,1.382)
 for(let s of [-1,1]){
 slab(steel93,13.021+2.821*s,1.88,.124,.144,.265,.182)
 slab(0xe4ddca,13.021+2.821*s,1.853,.207,.128,.139,.079)}
""")
 h=h.replace('at93(18.67,33.91)\n block93(3.84,3.652','at93(18.67,30.258,-pi/2)\n block93(3.652,3.84')
 h=h.replace(' flank93(d,h)','').replace('slab(stone93,0,7.082','slab(stone93,0,7.082')
 s=s.replace('[614.561,225.96],','')
 s=one(s,a[a.index(' const old93='):],h[h.index(' const old93='):])
 return 'const dayForGlass96=U.day;\n'+one(s,'[610.743,190.322],[616.831,190.092],','')




