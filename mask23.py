from anden23 import *
q=next(q for q in e if q['id']==738613176)
b=s.Polygon(np.stack(local(*path(q).T),1))
cover=b.union(p).buffer(.4)
mask=json.loads((S/'seaside21.json').read_bytes())
for n in ['Byggnader','Tak','Glas','Snickerier']:
 t=np.fromfile(S/(n+'.bin'),'<f4').reshape(-1,3,3)
 uv=np.stack(local(*t.mean(1)[:,[0,2]].T),1)
 ii=s.contains_xy(cover,*uv.T)
 if n in ['Glas','Snickerier']:ii=np.repeat(ii.reshape(-1,2).any(1),2)
 i=np.where(ii)[0]
 print(n,len(i),len(set(i)&set(mask[n])))
 mask[n]=sorted(set(mask[n])|set(i.tolist()))
 if n=='Byggnader':
  print(np.round(((uv[ii]-o)@a),1)[:32])
(S/'seaside23.json').write_text(json.dumps(mask,separators=(',',':')))
x,z,h,k=scan();u,v=((np.stack([x,z],1)-o)@a).T
for j in range(0,-11,-2):
 print(j,' '.join('%.1f'%np.percentile(b,67)if len(b:=h[(u>i)&(u<i+2)&(v>j-2)&(v<j)]-88.74)else '-'for i in range(24,44,2)))
