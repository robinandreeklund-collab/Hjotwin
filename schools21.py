from river20 import *
db=sqlite3.connect('file:'+str(D/'byggnad_kn1497.gpkg')+'?mode=ro',uri=True)
sites=[]
for fid,g,name,typ in db.execute('select fid,geometri,byggnadsnamn1,andamal1 from byggnad where fid in (select id from rtree_byggnad_geometri where minx<458160 and maxx>456200 and miny<6463000 and maxy>6461900)'):
 b=s.transform(readpoly(g),lambda a:np.stack(world(*a.T),1))
 c=b.centroid
 if not ((-1020<c.x<-615 and 170<c.y<370)or(-2300<c.x<-900 and -430<c.y<160 and (b.area>700 or 'Samhällsfunktion' in typ))):continue
 sites.append([fid,name,typ,s.to_wkt(b,rounding_precision=3)])
 if b.area>250:print(fid,name,typ,round(b.area),np.round(c.coords[0]).tolist())
(D/'schools21.json').write_text(json.dumps(sites))

