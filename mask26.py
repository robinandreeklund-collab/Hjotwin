from area25 import *
q=next(q for q in e if q['id']==612639798)
b=s.Polygon(np.stack(local(*path(q).T),1)).buffer(1.05)
mask=json.loads((S/'seaside25.json').read_bytes())
for n in ['Byggnader','Tak','Glas','Snickerier']:
 t=np.fromfile(S/(n+'.bin'),'<f4').reshape(-1,3,3)
 ii=s.contains_xy(b,*local(*t.mean(1)[:,[0,2]].T))
 if n in ['Glas','Snickerier']:ii=np.repeat(ii.reshape(-1,2).any(1),2)
 i=np.where(ii)[0]
 print(n,len(i),len(set(i)-set(mask[n])))
 mask[n]=sorted(set(mask[n])|set(i.tolist()))
(S/'seaside26.json').write_text(json.dumps(mask,separators=(',',':')))
