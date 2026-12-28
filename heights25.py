from area25 import *
x,z,h,k=scan()
for a,b,c,d in [(-92,264,-28,324),(8,264,76,320)]:
 print('    ',*['%4d'%i for i in range(a,c,4)])
 for j in range(b,d,4):
  print(j,' '.join('%4.1f'%np.percentile(t,80) if len(t:=h[(x>i)&(x<=i+4)&(z>j)&(z<=j+4)]-88.74) else '   -' for i in range(a,c,4)))
for q in e:
 if q.get('type')=='node':
  a,b=local(np.array((q['lon']-geo.LON0)*geo.MX-724.7152),np.array((geo.LAT0-q['lat'])*geo.MY-320.284))
  if -93<a<76 and 263<b<323:print(round(a,1),round(b,1),str(q.get('tags'))[:89])
 if q['id'] in [612639796,1540017906]:print(q['id'],np.stack(local(*path(q).T),1).round(1).tolist())
