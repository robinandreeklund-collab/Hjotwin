from road26 import *
mask=json.loads((S/'seaside25.json').read_bytes())
def files(n):
 return S/('north10'if mask['counts'].get(n)else 'plaza5')
def raw(n):
 f=files(n)
 t=np.fromfile(f/(n+'.bin'),'<f4').reshape(-1,3,3)
 a,b=local(t[:,:,0],t[:,:,2])
 return t,np.stack([a,b],-1)
if __name__=='__main__':
 for n in ['Vagar','Gangbana','Kant','Stigar','Vaglinjer','Lyktstolpar','Bilar']:
  t,uv=raw(n)
  print(n,t.shape,(files(n)/(n+'.rgb')).stat().st_size)
  a,b=uv.mean(1).T
  idx=np.where(((a>-113)&(a<6)&(b>229)&(b<267))|((a>-110)&(a< -88)&(b>267)&(b<353)))[0]
  if n in ['Lyktstolpar','Bilar']:
   print(np.unique(np.round(uv[idx].mean(1)/2)*2,axis=0).tolist()[:18])
   continue
  g=s.union_all([s.Polygon(u)for u in uv[idx]if s.Polygon(u).area>0.00001])
  for x in [-112,-76,-24,-6,0,295,347]:
   c=g.intersection(s.LineString([(x,230),(x,272)]if x<200 else [(-114,x),(-78,x)]))
   print(x,s.to_wkt(c,rounding_precision=1)[:146])

