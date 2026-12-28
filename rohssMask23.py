from anden23 import *
foot=next(conv(v)for f,v,n,t in footprints()if f==8635)
osm=next(q for q in e if q['id']==738613169)
b=conv(s.Polygon(np.stack(local(*path(osm).T),1)))
mask=json.loads((S/'seaside23.json').read_bytes())
for n in ['Byggnader','Tak','Glas','Snickerier']:
 t=np.fromfile(S/(n+'.bin'),'<f4').reshape(-1,3,3)
 uv=(np.stack(local(*t.mean(1)[:,[0,2]].T),1)-o)@a
 ii=s.contains_xy(b.buffer(.385),*uv.T)
 if n in ['Glas','Snickerier']:ii=np.repeat(ii.reshape(-1,2).any(1),2)
 i=np.where(ii)[0]
 print(n,len(i))
 mask[n]=sorted(set(mask[n])|set(i.tolist()))
(S/'seaside23r.json').write_text(json.dumps(mask,separators=(',',':')))
print([(q['tags'].get('name'),q['tags'].get('highway'),s.to_wkt(conv(s.LineString(np.stack(local(*path(q).T),1))).intersection(s.box(42,-35,81,12)),rounding_precision=1)[:145])for q in e if ('highway'in q.get('tags',{})or 'waterway'in q.get('tags',{}))and len(path(q))>1 and conv(s.LineString(np.stack(local(*path(q).T),1))).intersects(s.box(42,-35,81,12))])
rgb=ortho(147,201,77,68,.10)
with rasterio.open(D/'garden23.png','w',driver='PNG',count=3,dtype='uint8',width=rgb.shape[2],height=rgb.shape[1])as ds:ds.write(rgb)
print([np.round((np.array(local(np.array(x),np.array(z)))-o)@a,1).tolist()for _,x,z,*rest in json.load(open('studio/trees.json'))if s.box(42,-35,81,12).contains(s.Point((np.array(local(np.array(x),np.array(z)))-o)@a))])
