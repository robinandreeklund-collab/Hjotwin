exec(open("fasad61scan.py").read().split("Image.fromarray")[0])
if not Path('fasad93laser.npz').exists():
 arrays=[]
 es,ns=project(*world(np.array([578,652,578,652]),np.array([174,174,265,265])))
 print(es,ns)
 for fn in check("laser"):
  with laspy.open(fn) as ds:
   for pts in ds.chunk_iterator(500000):
    e1,n1=np.asarray(pts.x),np.asarray(pts.y)
    i=(e1>es.min()-3)&(e1<es.max()+3)&(n1>ns.min()-3)&(n1<ns.max()+3)
    if not i.any():continue
    print(fn.name,i.sum())
    x,z=fromtm(e1[i],n1[i])
    arrays.append(np.array([x,z,np.asarray(pts.z)[i],np.asarray(pts.classification)[i]],dtype='f'))
 np.savez_compressed('fasad93laser.npz',data=np.concatenate(arrays,axis=1))
X,Z,h,k=np.load('fasad93laser.npz')['data'];h-=88.74
db=sqlite3.connect('file:'+str(D/'byggnad_kn1497.gpkg')+'?mode=ro',uri=True)
for fid,wkb,name,typ in db.execute('select fid,geometri,byggnadsnamn1,andamal1 from byggnad where fid in (select id from rtree_byggnad_geometri where minx<459050 and maxx>458100 and miny<6463000 and maxy>6462090)'):
 g=readpoly(wkb)
 if g.intersects(s.box(582,191,650,257)):
  z=h[s.contains_xy(g,X,Z)]
  print(fid,typ,np.array(g.geoms[0].simplify(.097).exterior.coords).round(2).tolist()[:17],np.percentile(z,[5,30,70,95,99]).round(2) if len(z) else None)
Image.fromarray(ortho(583,178,64,76,.073).transpose(1,2,0)).save('fasad93ortho.jpg',quality=97)
