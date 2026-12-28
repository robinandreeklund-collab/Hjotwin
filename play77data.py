from area25 import *
from shapely import LineString,box
from shapely.affinity import rotate,translate
def shape(x,z,r,L,W):return translate(rotate(box(-L/2,-W/2,L/2,W/2),r),x,z)
m=json.loads((S/'play77geo.json').read_text())
line=LineString(m["p"])
spots=[(x,shape(x,z,r,L,3.8 if a else 2.34)) for x,z,r,L,a,*_ in m["lots"]]+[(x,shape(x,z,r,L,2.38)) for x,z,r,L,*_ in m["rigs"]]+[(x,shape(x,z,r,4.59,1.96)) for x,z,r,*_ in m["cars"]]
spots+=[(1044.86,shape(1044.86,-55.39,-8.8,17.73,9.33)),(1066.91,shape(1066.91,-59.28,-8.8,4.98,4.61)),(1063.47,shape(1063.47,-60.72,-98.8,1.73,.42)),(1058.62,shape(1058.62,-60.72,-22,.89,.98))]
print("closest path",sorted((round(line.distance(f),2),x) for x,f in spots)[:8])
for x,f in spots:
 if x in m["new"]:
  print(x,round(line.distance(f),2),min((round(f.distance(g),2),j)for j,g in spots if x!=j))
from PIL import Image,ImageDraw
img=Image.fromarray(ortho(-1092,-128,72,95,.109).transpose(1,2,0));d=ImageDraw.Draw(img)
def uv(x,z):return ((1092-x)/.109,(z+128)/.109)
for x,g in spots:
 if x in m['new']:d.line([uv(*i) for i in g.exterior.coords],fill='cyan',width=2)
d.line([uv(*i) for i in line.coords],fill='red',width=2)
img.thumbnail((540,620));img.save('play77overlay.jpg',quality=95)
