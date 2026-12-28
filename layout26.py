from section26 import *
import gzip,math
from shapely import box,LineString,Polygon,Point
from shapely.affinity import translate
from shapely.ops import triangulate
O=S/'street26'
O.mkdir(exist_ok=True)
def write(n,b):
 (O/n).write_bytes(b);(O/(n+'.gz')).write_bytes(gzip.compress(b,6))
def union(*a):return s.unary_union(a)
def strip(p,r):return LineString(p).buffer(r,quad_segs=7)
def rounded(p,r):return p.buffer(-r).buffer(r,quad_segs=5)
area=union(box(-73,227.32,-45.6,236.03),box(-112,246.05,7.99,267.305),box(-105.4,267,-91.55,350),box(-103.63,235.89,-32.3,247.31),box(-91.55,321.33,-88.77,350))
# clip the pre-V26 layers in the local metre frame while retaining legacy source indices
def crop(n):
 t,uv=raw(n)
 c=np.fromfile(files(n)/(n+'.rgb'),np.uint8).reshape(-1,3)
 assert len(t)==len(c)
 active=np.where((uv[:,:,0].min(1)<8)&(uv[:,:,0].max(1)>-112)&(uv[:,:,1].min(1)<350)&(uv[:,:,1].max(1)>227))[0]
 omit=set(mask.get(n,[]));more=[];color=[];cnt=0
 for i in active:
  if i in omit:continue
  p=Polygon(uv[i])
  if p.area<.0000001:
   if area.contains(Point(*uv[i].mean(0))):t[i,:,1]=-130
   continue
  if not p.intersects(area):continue
  cnt+=1
  d=p.difference(area)
  if d.area>.000001:
   M=np.c_[uv[i],np.ones(3)]
   coeff=np.linalg.solve(M,t[i])
   for g in s.get_parts(s.constrained_delaunay_triangles(d)):
    a=np.asarray(g.exterior.coords)[:3]
    if g.exterior.is_ccw!=p.exterior.is_ccw:a=a[::-1]
    more.append(np.c_[a,np.ones(3)]@coeff);color.append(c[i])
  t[i,:,1]=-130
 if more:t=np.concatenate([t,more]);c=np.concatenate([c,color])
 write(n+'.bin',t.astype('<f4').tobytes());write(n+'.rgb',c.tobytes())
 print(n,cnt,len(more))
 return len(t)*3
avenue=[[-118,255.06],[-97.42,254.47],[-51.74,254.4],[-26.62,254.35],[-17.97,254.17],[-14,253.76],[-10,252.37],[-7.74,250.9],[-5.86,249.07],[-3.26,245.03],[0,238.13]]
flora=[[-5.86,249.07],[-2.33,254.5],[-.31,258.24],[.55,262.93],[.8,266.41],[.45,276]]
vasa=[[-97.42,254.47],[-97.32,261.52],[-97.34,274.99],[-98.29,353.23]]
surf=union(strip(avenue,3.75),strip(flora,3.75),strip(vasa,3.75),box(-59.2,252,-47,258),box(-101,317,-89,324.8))
# Narrow medians clear of crossings
isles=union(*[rounded(box(a,253.68,b,255.25),.669)for a,b in [(-86.5,-57.12),(-46.36,-29.035),(-24.44,-17.85)]])
parking=union(rounded(box(-85.96,257.24,-32.31,263.02),.71),rounded(box(-102.98,278,-99.6,295.31),.65),rounded(box(-96.32,278,-91.51,312),.61),rounded(box(-96.49,266.17,-91.73,272.77),.44))
drive=union(box(-123,230,-100,240.55),box(-102.78,230,-32.37,240.77),rounded(box(-88,230,-32.37,242.12),1.25),box(-55.34,234,-47.18,252))
asphalt=surf.union(parking).union(drive)
asphalt=asphalt.buffer(1.384,quad_segs=6).buffer(-1.384,quad_segs=6).difference(isles)
# south footway, walking track, hotel verge
walk=union(box(-109,259,-32.4,267.36),box(-32.42,259.22,-9.6,267.36),box(-93.65,266,-88,318.2),strip([[-92.28,282],[-92.92,354]],1.478),strip([[-104.39,263.67],[-104.35,352]],1.36),strip([[-109,247.56],[-70,247.19],[-21,247.19]],1.443),strip([[-107,261.374],[-86,264.67],[-26.6,263.10],[1,262.83],[9,261.66]],1.537),strip([[-26.59,232],[-26.59,267]],1.479),strip([[-3.62,265.04],[-3.84,245.3],[-1.71,231]],1.305),box(-91.81,318.07,-88,352),box(-13.1,259.58,7.99,265.37))
asphalt=asphalt.difference(box(-73,226.98,-45.6,233.57))
walk=union(box(-73,227.32,-45.6,233.57),walk,asphalt.buffer(1.46)).difference(asphalt).difference(isles).intersection(area)
cross=union(box(-69,232,-49,234),box(-28.5,249.18,-24.71,259.935),box(-4.3,261.279,5.08,264.5),box(-102.98,273.3,-92.32,276.39),box(-101.64,315.2,-90.84,326.36),box(-56.8,241.88,-45.99,251.47))
curb=asphalt.buffer(.181).difference(asphalt).difference(cross).intersection(area)
lawn=area.difference(asphalt).difference(walk).difference(curb).difference(isles)
lines=[]
for x,z,n,sz,step,th,vertical in [(-26.6,249.08,13,3.28,.884,.425,1),(-4.01,262.98,10,2.658,.986,.473,0),(-102.154,274.91,10,2.566,1.04,.459,0)]:
 for j in range(n):
  a,b=(x,z+j*step)if vertical else (x+j*step,z)
  l,d=(sz,th)if vertical else(th,sz)
  lines.append(box(a-l/2,b-d/2,a+l/2,b+d/2))
for x in np.arange(-84.97,-31.92,5.921):
 lines.append(box(x,260.67,x+.097,262.812))
 lines.append(box(x,260.64,x+1.037,260.734))
 lines.append(box(x-.934,260.64,x,260.734))
for i in range(10):
 x=-103.65+i*1.117
 lines.append(Polygon([(x,261.15),(x+.76,261.15),(x+.38,262.29)]))
for x in [-95.32,-102.3]:
 for z in np.arange(278.2,312 if x>-100 else 295,5.6):
  lines.append(box(x-.95,z,x+1.32,z+.102))
for z in np.arange(284.,351.,7.53):
 x=-97.34-(z-274.99)*.01214
 lines.append(box(x-.053,z,x+.053,z+2.86))
for x in [-111.6,-105.8,-90.22,-56.6,-49.31,-13.21]:
 lines.append(box(x,254.42,x+2.69,254.535))
mark=s.unary_union(lines).intersection(asphalt).intersection(area)
def mesh(p,tag,grid=2.1):
 p=s.set_precision(p,.003)
 if grid:
  x,z,X,Z=p.bounds
  xx,zz=np.meshgrid(np.arange(x,X,grid),np.arange(z,Z,grid))
  polys=s.intersection(s.box(xx.ravel(),zz.ravel(),xx.ravel()+grid,zz.ravel()+grid),p)
 else:polys=[p]
 g=s.get_parts(s.constrained_delaunay_triangles(polys))
 g=g[s.area(g)>1e-7]
 pts=s.get_coordinates(g).reshape(-1,4,2)[:,:3]
 pts[s.is_ccw(s.get_exterior_ring(g))]=pts[s.is_ccw(s.get_exterior_ring(g)),::-1]
 write(tag+'.bin',np.ascontiguousarray(pts,dtype='<f4').tobytes())
 print(tag,len(pts),round(p.area,2))
if __name__=='__main__':
 counts={n:crop(n)for n in ['Vagar','Stigar','Gangbana','Kant','Vaglinjer']}
 (O/'counts.json').write_text(json.dumps(counts))
 mesh(asphalt.intersection(area),'street',1.45)
 mesh(walk.difference(curb),'walk',1.431)
 mesh(mark,'paint',.827)
 mesh(curb,'kerb',1.113)
 mesh(isles.difference(curb),'refuge',1.011)
 print('lawn',lawn.area)


