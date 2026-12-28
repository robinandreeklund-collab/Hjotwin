from ortho18 import *
S=P/'studio'
ids=[681,1996,10348,2799,4229]
fp={fid:p for fid,p,n,t in footprints() if fid in ids}
x,z,h,k=scan()
for fid in ids:
 p=fp[fid]
 u,v=np.array(p.simplify(.35).exterior.coords).T
 print(fid,'ground',np.round(ground(u,v)-88.74,2))
 a,b,c,d=np.rint(p.bounds).astype(int)
 for j in range(b,d,4):
  print(j,' '.join('%4.1f'%np.percentile(t,80) if len(t:=h[(x>i)&(x<=i+4)&(z>j)&(z<=j+4)]-88.74) else '   -' for i in range(a,c,4)))
for n in ['Byggnader','Glas','Tak','Snickerier']:
 t=np.fromfile(S/(n+'.bin'),'<f4').reshape(-1,3,3)
 u,v=local(*t.mean(1)[:,[0,2]].T)
 old=json.loads((S/'seaside18.json').read_bytes())[n]
 for fid,p in fp.items():
  i=np.where(s.contains_xy(p.buffer(1),u,v))[0]
  print(n,fid,len(i),len(set(old)&set(i)))
for fid,a,b,w,h in [(681,50,135,68,85),(1996,185,197,72,80),(10348,-115,234,203,119)]:
 rgb=ortho(a,b,w,h,max(.105,w/960))
 with rasterio.open(D/f'block{fid}.png','w',driver='PNG',count=3,dtype='uint8',width=rgb.shape[2],height=rgb.shape[1]) as ds:ds.write(rgb)

