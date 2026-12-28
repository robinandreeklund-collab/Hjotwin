from ortho18 import *
from hojd15 import old
from scipy.ndimage import gaussian_filter
import gzip
S=P/'studio'
out=S/'rh18';out.mkdir(exist_ok=True)
def write(name,data):
 raw=data.tobytes()
 (out/name).write_bytes(raw)
 (out/(name+'.gz')).write_bytes(gzip.compress(raw,compresslevel=7,mtime=0))
lake=88.74
new=gaussian_filter(H,1.08)[::5,::5]-lake
# Retain a submerged bed only where the DTM records the lake surface.
new=np.where((np.abs(new)<.04)&(old<86.3),-2.5,new)
delta=new-(old-86)
write('delta.bin',np.rint(delta*1000).astype('<i2'))
write('depth.bin',np.clip(128+new*22,0,255).astype('uint8'))
def offset(x,z):return sample(delta,x,z)
mask=json.loads((S/'seaside16.json').read_bytes())
original=[]
for key,t,pts in geo.load_features()['buildings']:
 ring=s.Polygon([(x-724.7152,-320.284-y) for x,y in pts])
 if ring.area>=5 and ring.distance(s.Point(0,0))<1400:original.append(ring)
tree=s.STRtree(original)
anchors=s.get_coordinates(s.centroid(original))
lifts=offset(*anchors.T)
# Assign same vertical shift to all surfaces belonging to each house, including roof trim.
for name in ['Byggnader','Tak','Glas','Snickerier']:
 t=np.fromfile(S/(name+'.bin'),'<f4').reshape(-1,3,3)
 x,z=t.mean(1)[:,[0,2]].T
 ids=tree.nearest(s.points(x,z))
 dy=lifts[ids]
 assert np.all(np.isfinite(dy))
 write(name+'.bin',np.rint(dy*1000).astype('<i2'))
 u,v=local(x,z)
 omit=np.where((u>14.45)&(u<48.65)&(v>164.2)&(v<208.6))[0]
 print(name,len(omit),np.percentile(dy,[1,50,99]))
 mask[name]=sorted(set(mask.get(name,[]))|set(omit.tolist()))
(S/'seaside18.json').write_text(json.dumps(mask,separators=(',',':')))
print(delta.min(),delta.max())

# A separate 1 m cursor grid for the walking area, independent of the graded mesh.
from hojd15 import index
xx,zz=np.meshgrid(np.arange(-512,513),np.arange(-512,513))
rh=map_coordinates(H,np.array(index(xx,zz))*5,order=1)
assert np.all((rh>60)&(rh<150))
write('cursor.bin',np.rint(rh*100).astype('<u2'))
