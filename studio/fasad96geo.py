import sys
sys.path.insert(0,'..')
from area25 import *
from PIL import Image,ImageDraw,ImageFont
import pyproj
def geom(q):return np.stack(local(*path(q).T),1)
axis=geom(next(q for q in e if q['id']==599258787))[::-1]
walk=s.LineString(axis)
street=s.LineString(geom(next(q for q in e if q['id']==27258019))[::-1])
db=sqlite3.connect('file:'+str(D/'byggnad_kn1497.gpkg')+'?mode=ro',uri=True)
buildings=[]
osm=[]
for q in e:
 if len(path(q))>2 and 'building'in q.get('tags',{}):
  g=s.Polygon(geom(q)).buffer(0)
  if g.distance(walk)<155:osm.append((g,q))
zone=walk.buffer(112)
for fid,wkb,name,typ in db.execute('select fid,geometri,byggnadsnamn1,andamal1 from byggnad where fid in (select id from rtree_byggnad_geometri where minx<458800 and maxx>457520 and miny<6462700 and maxy>6461230)'):
 g=readpoly(wkb)
 if not zone.intersects(g) or g.centroid.x<590 or g.centroid.x>1425:continue
 rank,q=max(((g.intersection(o).area/g.union(o).area,q)for o,q in osm if o.intersects(g)),key=lambda a:a[0],default=(0,{}))
 t=q.get('tags',{});addr=' '.join(t.get('addr:'+k,'')for k in ['street','housenumber']).strip()or t.get('name','')
 buildings.append(dict(fid=fid,x=round(g.centroid.x,2),z=round(g.centroid.y,2),dist=round(g.distance(walk),2),station=round(street.project(g.centroid),2),street=round(g.distance(street),2),typ=typ,addr=addr,match=round(rank,3),osm=q.get('id',0),g=g))
buildings.sort(key=lambda b:b['station'])
sys.stdout.reconfigure(encoding='utf-8')
if __name__=="__main__":
 print(len(buildings),walk.length,axis[0],axis[-1],len(osm))
 for b in buildings:
  print(b["fid"],b["x"],b["z"],int(b["dist"]),int(b["street"]),b['typ'][:4],b['addr'],b['match'])

