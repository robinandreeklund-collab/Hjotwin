from river20 import *
ids=[10348,2799,4229]
fp={f:p for f,p,n,t in footprints() if f in ids}
if __name__=='__main__':
 for f,p in fp.items():
  g=p.geoms[0];a=np.array(g.simplify(.25).exterior.coords)
  print(f,np.c_[a,ground(*a.T)-88.74].round(1).tolist())
 for q in e:
  t=q.get('tags',{})
  if len(path(q))<2:continue
  p=np.stack(local(*path(q).T),1)
  if not s.LineString(p).intersects(s.box(-98,243,79,328)):continue
  if 'highway'in t or 'building'in t:print(q['id'],t.get('building')or t.get('name')or t.get('highway'),p[::max(1,len(p)//5)].round(1).tolist())
