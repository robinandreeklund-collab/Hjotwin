from harbor24 import *
b=s.union_all([s.Polygon(np.stack(local(*path(q).T),1)).buffer(1.25) for q in e if q['id'] in [1446365197,1446365198]])
mask=json.loads((S/'seaside23r.json').read_bytes())
for n in ['Byggnader','Tak','Glas','Snickerier']:
 t=np.fromfile(S/(n+'.bin'),'<f4').reshape(-1,3,3)
 ii=s.contains_xy(b,*local(*t.mean(1)[:,[0,2]].T))
 if n in ['Glas','Snickerier']:ii=np.repeat(ii.reshape(-1,2).any(1),2)
 i=np.where(ii)[0]
 print(n,len(i),len(set(i)-set(mask[n])))
 mask[n]=sorted(set(mask[n])|set(i.tolist()))
(S/'seaside24.json').write_text(json.dumps(mask,separators=(',',':')))
for a in json.loads((S/'shops.json').read_bytes()):
 if a.get('x') is None:continue
 x,z=local(np.array(a['x']),np.array(a['z']))
 if 54<x<107 and 150<z<210:print(a['name'],a.get('address'),round(x,2),round(z,2))


