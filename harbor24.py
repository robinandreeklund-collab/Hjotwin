from river20 import *
ids=[681,3873,9119]
fp={fid:p for fid,p,n,t in footprints() if fid in ids}
def geo24():
 x,z,h,k=scan()
 for fid,p in fp.items():
  g=p.geoms[0]
  pts=np.array(g.simplify(.155).exterior.coords)
  print(fid,'building',pts.round(2).tolist(),'ground',np.round(ground(*pts.T)-88.74,2))
  a,b,c,d=np.rint(p.bounds).astype(int)
  for j in range(b,d,3):
   print(j,' '.join('%4.1f'%np.percentile(t,74) if len(t:=h[(x>i)&(x<=i+3)&(z>j)&(z<=j+3)]-88.74) else '   -' for i in range(a,c,3)))
 for q in e:
  t=q.get('tags',{})
  if len(path(q))<2:continue
  p=np.stack(local(*path(q).T),1)
  if not s.LineString(p).intersects(s.box(49,141,111,214)):continue
  if 'highway'in t or 'building'in t:print(q['id'],t.get('building')or t.get('name')or t.get('highway'),p[:4].round(1).tolist())
if __name__=='__main__':geo24()
