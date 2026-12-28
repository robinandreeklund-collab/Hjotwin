import sys
sys.path.insert(0,'..')
from area25 import *
from PIL import Image
for q in e:
 if len(path(q))>1 and q.get('tags',{}):
  t=q['tags'];p=np.stack(local(*path(q).T),1)
  if t.get('highway') and (t.get('name','').lower() in ('gamla landsvägen','strandpromenaden','jönköpingsvägen','fiskaregränd','södra vägen') or s.LineString(p).intersects(s.Polygon([(587,110),(1450,-74),(1580,40),(607,265)]))):
   print(q["id"],t.get('name','-'),t.get('highway'),p[::max(1,len(p)//7)].round(1).tolist(),p[-1].round(1).tolist())
print("ortho",list(check('orto')))
print(project(*world(np.array([575,1400,1400,575]),np.array([120,-115,150,301]))))
