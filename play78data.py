from area25 import *
from shapely import LineString,box
from shapely.affinity import rotate,translate
def shape(x,z,r,L,W,offset=0):
 return translate(rotate(box(-L/2,offset-W/2,L/2,offset+W/2),r,origin=(0,0)),x,z)
m=json.loads((S/'play78geo.json').read_text())
line=LineString(m["p"])
spots=[(x,shape(x,z,r,L,3.8 if a else 2.34)) for x,z,r,L,a,*_ in m["lots"]]+[(x,shape(x,z,r,L,2.38)) for x,z,r,L,*_ in m["rigs"]]+[(x,shape(x,z,r,4.59,1.96)) for x,z,r,*_ in m["cars"]]
for x,z,r,L,rv,a in m["rigs"]:
 if not a:continue
 spots.append((x,shape(x,z,r,L-.39,2.25,2.24)))
hedge=[(x,LineString([(x,z),(u,v)]).buffer(d*.5,cap_style=2))for x,z,u,v,H,d in m["hedge"]]
spots+=hedge+[(1044.86,shape(1044.86,-55.39,-8.8,17.73,9.33))]
print("closest path",sorted((round(line.distance(f),2),x) for x,f in spots)[:8])
for x,f in spots:
 if x in m["new"]:
  print(x,round(line.distance(f),2),min((round(f.distance(g),2),j)for j,g in spots if x!=j),round(min(f.distance(LineString(r))for r in m["roads"]),2))
for x,f in hedge:
 print(x,sorted((round(f.distance(g),2),j)for j,g in spots if j not in [h[0]for h in hedge])[:6])
from PIL import Image,ImageDraw
img=Image.fromarray(ortho(-1049,-68,88,56,.097).transpose(1,2,0));d=ImageDraw.Draw(img)
def uv(x,z):return ((1049-x)/.097,(z+68)/.097)
for x,g in spots:
 if x in m['new']:d.line([uv(*i) for i in g.exterior.coords],fill='cyan',width=2)
for x,g in hedge:d.line([uv(*i) for i in g.exterior.coords],fill='yellow',width=2)
d.line([uv(*i) for i in line.coords],fill='red',width=2)
img.thumbnail((810,620));img.save('play78overlay.jpg',quality=95)
