from fasad89 import one
def patch(s,n):
 if n=='controls':
  s=one(s,'const northLane95=tripSea89',"""const street96=tripSea89([[674.95,172.18],[674.18,175.61],[673.46,178.32],[673,181.6],[672.71,185.6],[672.48,189.5],[672.4,192.65]].map(a=>quay12(...a)),'Fiskaregränd 1 · Wallinsstugan','Gå upp mot villan')
const northLane95=tripSea89""")
  s=one(s,"choice28==='jonkoping95'?", "choice28==='fisk96'?street96.id:choice28==='jonkoping95'?")
  s=one(s,'if(t===northLane95)return','if(t===street96||t===northLane95)return')
  s=one(s,'if(t===northLane95){','if(t===street96)return q.lerp(quay12(686.48,199.53),.08+.91*T.MathUtils.smoothstep(u,.29,.94))\n if(t===northLane95){')
  s=one(s,'arcSea89===northLane95?','arcSea89===street96?-.088+.273*T.MathUtils.smoothstep(u,.15,.86):arcSea89===northLane95?')
 if n=='atlas':
  s=one(s,'names34[crossTrip94.id]',"""names34[street96.id]='Fiskaregränd 1 · Wallinsstugan'
aliases[street96.id]='fiskaregränd 1 wallinsstugan 5 strandpromenaden trappa'
names34[crossTrip94.id]""")
 return s
def labels(s):
 return one(s,"if(walk&&onNeck94(x44,z44))","""if(walk&&x44>=671&&x44<=697&&z44>=171.2&&z44<=203.4)updated=x44<678&&z44<186?'Fiskaregränd · Trappan':'Fiskaregränd 1 · Wallinsstugan'
 if(walk&&x44>827&&x44<846&&z44>=148.7&&z44<178)updated='Jönköpingsvägen 9'
 if(walk&&onNeck94(x44,z44))""")
