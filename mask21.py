from read21 import *
polys={f:p for f,p in sites.items() if f!=9436}
foot=s.union_all(list(polys.values()))
near=foot.buffer(2.35)
osm=[]
for a in e:
 if 'building' not in a.get('tags',{}) or len(path(a))<4:continue
 b=s.Polygon(path(a)).buffer(0)
 if a['id']==1435154015 or b.area and b.intersection(near).area>.41*b.area:osm.append(b)
cover=near.union(s.union_all(osm).buffer(.81))
out={}
for f,g in polys.items():
 p=max(g.geoms,key=lambda q:q.area) if hasattr(g,'geoms')else g
 out[f]=np.array(p.simplify(.35).exterior.coords).round(3).tolist()[:-1]
print('osm',len(osm),'cover',cover.area)
mask=json.loads((S/'seaside18.json').read_bytes())
for n in ['Byggnader','Tak','Glas','Snickerier']:
 t=np.fromfile(S/(n+'.bin'),'<f4').reshape(-1,3,3)
 a,b=t.mean(1)[:,[0,2]].T
 i=np.where(s.contains_xy(cover,a,b))[0];print(n,len(i))
 mask[n]=sorted(set(mask[n])|set(i.tolist()))
(S/'seaside21.json').write_text(json.dumps(mask,separators=(',',':')))
(S/'campus21.json').write_text(json.dumps(out))
# Check residuals in the courtyard.
for f in [5842,4327,11091,5375]:
 print(f,out[f][:5])

