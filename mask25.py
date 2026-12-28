from area25 import *
osm=[s.Polygon(np.stack(local(*path(q).T),1)).buffer(1.11)for q in e if q['id'] in [612639796,1540017906,1268378826]]
b=s.union_all(osm)
mask=json.loads((S/'seaside24.json').read_bytes())
for n in ['Byggnader','Tak','Glas','Snickerier']:
 t=np.fromfile(S/(n+'.bin'),'<f4').reshape(-1,3,3)
 ii=s.contains_xy(b,*local(*t.mean(1)[:,[0,2]].T))
 if n in ['Glas','Snickerier']:ii=np.repeat(ii.reshape(-1,2).any(1),2)
 i=np.where(ii)[0]
 print(n,len(i),len(set(i)-set(mask[n])))
 mask[n]=sorted(set(mask[n])|set(i.tolist()))
(S/'seaside25.json').write_text(json.dumps(mask,separators=(',',':')))
for kind,x,z,size,y in json.loads((S/'trees.json').read_bytes()):
 a,c=local(np.array(x),np.array(z))
 if -94<a<75 and 260<c<341:print(kind,round(a,1),round(c,1),round(size,1))
for i,(a,c,w,d) in enumerate([(-99,299,68,48),(1,249,75,78)]):
 rgb=ortho(a,c,w,d,.112)
 with rasterio.open(D/f'view25{i}.png','w',driver='PNG',count=3,dtype='uint8',width=rgb.shape[2],height=rgb.shape[1])as ds:ds.write(rgb)
