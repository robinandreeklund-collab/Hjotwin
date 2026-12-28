from living18 import *
to=Transformer.from_crs(4326,3006,always_xy=True)
db=sqlite3.connect('file:'+str(D/'byggnad_kn1497.gpkg')+'?mode=ro',uri=True)
def near(lat,lon):
 x,y=to.transform(lon,lat)
 for i,b,t in db.execute('select fid,geometri,andamal1 from byggnad where fid in (select id from rtree_byggnad_geometri where minx<? and maxx>? and miny<? and maxy>?)',(x+65,x-65,y+65,y-65)):
  g=s.from_wkb(b[8+[0,32,48,48,64][(b[3]>>1)&7]:])
  yield i,t,s.affinity.translate(g,-x,-y) if hasattr(s,'affinity') else s.transform(g,lambda a:a-[x,y])
if __name__=='__main__':
 for i,t,g in near(58.3031763849,14.0983607469):
  print(i,t,round(g.area),round(g.distance(s.Point(0,0)),2),[round(x,2)for x in g.bounds])
def enrich(rows):
 for x in rows:
  if not (x.get('lat') and x.get('lon')):continue
  loc=s.Point(0,0)
  shapes=[(g.distance(loc),i,g) for i,t,g in near(x['lat'],x['lon']) if t and t.startswith('Bostad') and g.area>38]
  if not shapes:continue
  distance,i,g=min(shapes,key=lambda t:t[0])
  if distance>11:continue
  g=max(g.geoms,key=lambda q:q.area) if g.geom_type=='MultiPolygon' else g
  x['shape']=[[round(a,2),round(b,2)]for a,b in list(g.simplify(.18).exterior.coords)[:-1]]
  x['gap']=round(distance,1);x['fid']=i
