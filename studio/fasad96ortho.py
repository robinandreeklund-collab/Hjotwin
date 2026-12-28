from fasad96audit import *
from PIL import Image,ImageDraw,ImageFont
for o,q in osm:
 if o.distance(walk)<112 and 590<=o.centroid.x<=1425 and not any(o.intersection(b['g']).area/o.area>.04 for b in buildings):
  buildings.append(dict(fid="O"+str(q['id'])[-5:],x=round(o.centroid.x,2),z=round(o.centroid.y,2),g=o,typ="OSM",addr="",match=0,osm=q['id'],roof=round(o.intersection(cover).area/o.area,3),area=round(o.area,1),dist=round(o.distance(walk),2),street=round(o.distance(street),2),bounds=[round(i,2)for i in o.bounds],status="Enbart OSM"))
buildings.sort(key=lambda b:b['x'])
def atlas():
 for i in range(6):
  x=590+i*140
  sector=[b for b in buildings if x<=b['x']<x+140]
  lo=int(min([b['bounds'][1]for b in sector]+[np.interp(x+140,*axis.T)]))-17
  hi=int(max([b['bounds'][3]for b in sector]))+13
  for b in sector:b['sheet']=i+1
  yield x-20,lo,180,hi-lo,i+1,sector
if __name__=="__main__":
 for x,z,w,h,i,sector in atlas():
  pathi=Path(f"fasad96ortho{i}.jpg")
  if not pathi.exists():
   im=Image.fromarray(ortho(x,z,w,h,.125).transpose(1,2,0));im.save(pathi,quality=95)
  print(i,x,z,w,h,len(sector))

