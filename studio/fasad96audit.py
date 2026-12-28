from fasad96geo import *
arr=np.fromfile("Tak.bin",'<f4').reshape(-1,3,3)
uv=np.stack(local(arr[:,:,0],arr[:,:,2]),-1)
ts=s.polygons(uv)
ii=np.where((s.area(ts)>.0005)&(uv[:,:,0].mean(1)>545)&(uv[:,:,1].mean(1)<350))[0]
cover=s.union_all(ts[ii])
roofs=list(s.get_parts(cover))
for b in buildings:
 g=b['g']; A=g.area
 b['roof']=round(g.intersection(cover).area/A,3)
 b['area']=round(A,1)
 b['bounds']=[round(i,2) for i in g.bounds]
 b['pieces']=int(len(list(g.geoms)))
 b['near']=round(g.distance(cover),2)
 b['status']='V93' if b['fid']==69 else 'V90' if b['fid'] in [5048,5049,10589,10588,3765] else 'Utan takträff' if b['roof']<.01 else 'Svag takträff' if b['roof']<.5 else 'Grundmodell'
if __name__=='__main__':
 for b in buildings:
  if b['dist']<63 or b['typ'].startswith("Bost") and b['roof']<.5:
   print(b["fid"],round(b["x"]),round(b["z"]),b["area"],b['roof'],b['near'],b['addr'])
 print("COVER",cover.bounds)
 for f in check('orto'):
  with rasterio.open(f)as ds:print(f.name,ds.bounds)

