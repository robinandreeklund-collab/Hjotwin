from river20 import *
from hojd15 import project
data=np.fromfile(S/'river20/flow.bin','<f4').reshape(-1,7)
cache=D/'corridor20.npz'
if not cache.exists():
 blocks=[]
 for fn in check('laser'):
  with laspy.open(fn) as ds:
   for pts in ds.chunk_iterator(600000):
    a,b=np.asarray(pts.x),np.asarray(pts.y)
    ii=(a>457500)&(a<458620)&(b>6462180)&(b<6463400)
    if not ii.any():continue
    x,z=world(*fromtm(a[ii],b[ii]))
    blocks.append(np.array([x,z,np.asarray(pts.z)[ii]-88.74,np.asarray(pts.classification)[ii]],dtype='f'))
 np.savez_compressed(cache,data=np.concatenate(blocks,axis=1))
x,z,h,k=np.load(cache)['data']
print('coverage',x.min(),x.max(),z.min(),z.max())
tree=cKDTree(data[:,:2])
pick=(k==1)&(x<-126)&(z<-27)
p=np.stack((x[pick],z[pick]),axis=1)
d,ind=tree.query(p,distance_upper_bound=36)
ok=(d<35)
p=p[ok];j=ind[ok];d=d[ok];height=h[pick][ok]-dtm(p)
q=(height>3.1)&(height<26)&(d>data[j,3]+1.07)
p=p[q];height=height[q];j=j[q]
# Keep peak returns away from buildings, pedestrian routes and the road network.
db=sqlite3.connect('file:'+str(D/'byggnad_kn1497.gpkg')+'?mode=ro',uri=True)
buildings=[s.transform(readpoly(g),lambda a:np.stack(world(*a.T),1)) for (g,) in db.execute('select geometri from byggnad where fid in (select id from rtree_byggnad_geometri where minx<458640 and maxx>457500 and miny<6463000 and maxy>6462350)')]
ex=[q.buffer(2.4)for q in buildings]
for a in e:
 t=a.get('tags',{})
 if not ('highway' in t or 'building' in t):continue
 b=path(a)
 if len(b)<2:continue
 if 'building' in t and len(b)>2:ex.append(s.Polygon(b).buffer(1.8))
 else:ex.append(s.LineString(b).buffer(1.66 if t.get('highway') in ('track','path','footway','cycleway') else 5.2))
out=s.STRtree(ex)
exclude=set(out.query(s.points(p),predicate='intersects')[0])
exist=cKDTree(np.array([v[1:3] for v in json.loads((S/'trees.json').read_bytes())]))
rng=np.random.default_rng(77)
selected=[]
def keep(a,b,H):
 if exist.query([a,b])[0]<3.2 or any((a-X)**2+(b-Z)**2<max(4.7,H*.39)**2 for X,Z,_ in selected):return
 if len(out.query(s.Point(a,b),predicate='intersects')):return
 selected.append([round(float(a),2),round(float(b),2),round(float(H),2)])
for i in np.argsort(-height):
 if i not in exclude:keep(*p[i],height[i])
print('lidar peaks',len(selected))
for x0,z0,y,r,nx,nz,u in data[::6]:
 if x0>x.min()+8:continue
 for sign in [-1,1]:
  step=sign*(r+rng.uniform(1.2,15))
  keep(x0+nx*step,z0+nz*step,rng.uniform(6,16))
print('total',len(selected))
(S/'river20/trees.json').write_text(json.dumps(selected))

