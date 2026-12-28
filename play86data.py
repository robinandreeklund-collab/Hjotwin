from area25 import *
from shapely import LineString,box
from shapely.affinity import rotate,translate
def shape(x,z,r,L,W,offset=0):
 return translate(rotate(box(-L/2,offset-W/2,L/2,offset+W/2),r,origin=(0,0)),x,z)
m=json.loads((S/'play86geo.json').read_text())
line=LineString(m["p"])
spots=[(x,shape(x,z,r,L,3.8 if a else 2.34)) for x,z,r,L,a,*_ in m["lots"]]+[(x,shape(x,z,r,L,2.38)) for x,z,r,L,*_ in m["rigs"]]+[(x,shape(x,z,r,4.59,1.96)) for x,z,r,*_ in m["cars"]]
for x,z,r,L,rv,a in m["rigs"]:
 if not a:continue
 spots.append((x,shape(x,z,r,L-.39,2.25,2.24)))
hedge=[(x,LineString([(x,z),(u,v)]).buffer(d*.5,cap_style=2))for x,z,u,v,H,d in m["hedge"]]
spots+=[(897.54,shape(897.54,-83.66,-10.71,3.54,3.65)),(914.38,shape(914.38,-83.99,0,.531,.529)),(926.17,shape(926.17,-55.27,-7.3,8.44,6.18)),(913.84,shape(913.84,-61.87,0,.7,.7))]+hedge+[(939.9,shape(939.9,-64.1,83.1,15.2,8.56)),(931.84,shape(931.84,-66.35,-6.9,7.88,7.2)),(957.67,shape(957.67,-46.77,-7.12,5.55,6.1)),(940.04,shape(940.04,-55.74,-6.9,3.825,1.63))]
from shapely.geometry import Point
spots.append((1004.07,Point(1004.07,-104.48).buffer(1.573)))
m["new"].append(1004.07)
asphalt85=[LineString([(1067,-151),(1065,-149.87),(1060.1,-149.23),(1056.04,-148.61)]),LineString([(1056.8,-174),(1061.81,-149.47),(1063.47,-140.77),(1064.83,-132.57),(1065.49,-127.7),(1065.59,-123.47)])]
oldhedge=LineString([(1009.38,-173.44),(1012.43,-142)]).buffer(.915,cap_style=2)
spots.append((1009.38,oldhedge))
for a,b in [(1048.12,-159.53),(1055.588,-209.602)]:
 lamp=Point(a,b).buffer(.29)
 print("lamp",a,"path",line.distance(lamp),"nearest object",min((lamp.distance(g),x) for x,g in spots))
 spots.append((a,lamp))
patio=shape(1041.62,-194.5,-11.6,2.88,.831)
print("patio",line.distance(patio),min((patio.distance(g),x) for x,g in spots))
spots.append((1041.62,patio))
print("closest asphalt", sorted((round(min(r.distance(g)for r in asphalt85),3),x) for x,g in spots)[:8])
print("closest path",sorted((round(line.distance(f),2),x) for x,f in spots)[:8])
for x,f in spots:
 if x in m["new"]:
  print(x,round(line.distance(f),2),min((round(f.distance(g),2),j)for j,g in spots if x!=j),round(min(f.distance(LineString(r))for r in m["roads"]),2))

from PIL import Image,ImageDraw
img=Image.fromarray(ortho(-1074,-218,48,75,.09).transpose(1,2,0));d=ImageDraw.Draw(img)
def uv(x,z):return ((1074-x)/.09,(z+218)/.09)
for x,g in spots:
 if True:d.line([uv(*i) for i in g.exterior.coords],fill='cyan',width=2)
for x,g in hedge:d.line([uv(*i) for i in g.exterior.coords],fill='yellow',width=2)
d.line([uv(*i) for i in line.coords],fill='red',width=2)
img.thumbnail((535,836));img.save('play86overlay.jpg',quality=95)
