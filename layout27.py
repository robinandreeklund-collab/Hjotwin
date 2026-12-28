import layout26 as layoutBase
from layout26 import *
O=S/'street27';O.mkdir(exist_ok=True);layoutBase.O=O
# use same source indices and clip V26 + park together
park=box(-183.8,259.18,-105.4,350)
layoutBase.area=area.union(park)
mask=json.loads((S/'seaside26.json').read_bytes())
q=next(q for q in e if q['id']==1073980146)
b=Polygon(np.stack(local(*path(q).T),1)).buffer(1.02)
for n in ['Byggnader','Tak','Glas','Snickerier']:
 t=np.fromfile(S/(n+'.bin'),'<f4').reshape(-1,3,3)
 ii=s.contains_xy(b,*local(*t.mean(1)[:,[0,2]].T))
 if n in ['Glas','Snickerier']:ii=np.repeat(ii.reshape(-1,2).any(1),2)
 i=np.where(ii)[0];print(n,len(i));mask[n]=sorted(set(mask[n])|set(i.tolist()))
(S/'seaside27.json').write_text(json.dumps(mask,separators=(',',':')))
def crop(n):
 t,uv=raw(n)
 c=np.fromfile(files(n)/(n+'.rgb'),np.uint8).reshape(-1,3)
 assert len(t)==len(c)
 active=np.where((uv[:,:,0].min(1)<8)&(uv[:,:,0].max(1)>-184)&(uv[:,:,1].min(1)<350)&(uv[:,:,1].max(1)>227))[0]
 omit=set(mask.get(n,[]));more=[];color=[];cnt=0
 for i in active:
  if i in omit:continue
  p=Polygon(uv[i])
  if p.area<.0000001:
   if layoutBase.area.contains(Point(*uv[i].mean(0))):t[i,:,1]=-130
   continue
  if not p.intersects(layoutBase.area):continue
  cnt+=1
  d=p.difference(layoutBase.area)
  if d.area>.000001:
   M=np.c_[uv[i],np.ones(3)]
   coeff=np.linalg.solve(M,t[i])
   for g in s.get_parts(s.constrained_delaunay_triangles(d)):
    a=np.asarray(g.exterior.coords)[:3]
    if g.exterior.is_ccw!=p.exterior.is_ccw:a=a[::-1]
    more.append(np.c_[a,np.ones(3)]@coeff);color.append(c[i])
  t[i,:,1]=-130
 if more:t=np.concatenate([t,more]);c=np.concatenate([c,color])
 write(n+'.bin',t.astype('<f4').tobytes());write(n+'.rgb',c.tobytes())
 print(n,cnt,len(more))
 return len(t)*3
counts={n:crop(n)for n in ['Vagar','Stigar','Gangbana','Kant','Vaglinjer']}
(O/'counts.json').write_text(json.dumps(counts))
# central tree retained on gravel island
c=Point(-143.47,306.25)
gravel=union(c.buffer(11.13),strip([(-185,265.36),(-181.57,267.68),(-149.4,299.67)],1.26),strip([(-179.1,259),(-181.55,267.9)],.943),strip([(-136.58,299.6),(-120.6,282.7),(-114.38,277.06),(-109.71,275.29),(-104.87,274.91)],1.296),strip([(-149.64,313.31),(-183.95,350.72)],1.28),strip([(-137,312.64),(-106.79,349.47),(-104.4,350.52)],1.151)).intersection(park).difference(c.buffer(2.42))
front=union(box(-186,259.16,-105,263.17),rounded(box(-163.37,259.31,-150.29,269.38),1.03),box(-107.96,259,-105,351),strip([(-184,261),(-183.53,352)],1.55)).intersection(park)
gravel=gravel.difference(front)
for tag,g,r in [('street',asphalt.intersection(area),1.45),('walk',walk.difference(curb).union(front),1.43),('paint',mark,.827),('kerb',curb,1.12),('refuge',isles.difference(curb),1.01),('gravel',gravel,1.58)]:mesh(g,tag,r)
d=np.load('park27.npz');x,z,h=d['x'],d['z'],d['h']
stems=[(83,38),(161,44),(217,49),(326,48),(388,48),(459,42),(541,43),(605,44),(665,50),(672,119),(663,201),(668,273),(668,352),(667,430),(668,509),(663,582),(658,660),(661,737),(382,406),(128,407),(115,525),(107,599),(255,202),(294,184),(331,703),(245,712),(457,768),(530,765),(589,764),(169,771)]
roots=[]
for i,(a,b) in enumerate(stems):
 X=-187+a*.114;Z=260+b*.114
 if i==3:X,Z=-149.23,264.89
 if i==18:X,Z=-143.47,306.25
 samples=h[(x-X)**2+(z-Z)**2<4.2**2]
 height=np.clip(np.percentile(samples,97)-float(ground(X,Z))+88.74,4,22)
 roots.append([round(X,2),round(Z,2),round(float(height),2)])
print(roots)
(O/'roots.json').write_text(json.dumps(roots))

xx,zz=np.meshgrid(-184+(np.arange(790)+.5)*.1,259+(np.arange(910)+.5)*.1)
(O/'edge.bin').write_bytes(s.contains_xy(gravel.buffer(.096),xx,zz).astype(np.uint8).tobytes())
