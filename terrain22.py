from west22 import *
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter
import gzip
# Grow exactly the same 621 x 959 mesh westwards. Reuse shared edge heights.
old=np.fromfile(S/'Terrang.bin','<f4').reshape(-1,3,3)
ox,oz=-2274.65,2073.956
dx,dz=3099.87/620,4788.48/958
def key(a):
 p=a.mean(1)
 return np.rint((p[:,0]-ox)/dx*3)*10000+np.rint((oz-p[:,2])/dz*3)
m=old[old[:,:,0].min(1)<-1000]
i,j=np.meshgrid(np.arange(1,254),np.arange(312,569))
v=np.stack([i,j],2).reshape(-1,1,1,2)+np.array([[[0,0],[1,0],[1,1]],[[0,0],[1,1],[0,1]]])
v=v.reshape(-1,3,2)
g=gaussian_filter(H,1.08)[::5,::5]-88.74
a=np.stack([ox+dx*v[:,:,0],g[v[:,:,1],v[:,:,0]],oz-dz*v[:,:,1]],2).astype('<f4')
a=a[~np.isin(key(a),key(m))]
# Reject triangles in centre and retain western edge
a=a[(a[:,0,0]<-1100)|(a[:,0,2]<-650)]
print(a.shape,a.min((0,1)),a.max((0,1)),len(np.unique(key(m))),len(m))
(S/'west22.bin.gz').write_bytes(gzip.compress(a.tobytes(),mtime=0))
a.tofile(S/'west22.bin')
img=Image.new('RGB',(3072,3072))
d=ImageDraw.Draw(img)
for q in e:
 t=q.get('tags',{});p=path(q)
 if not t.get('highway') or len(p)<2 or p[:,0].min()>-1250:continue
 w={'tertiary':8.2,'primary':9,'secondary':8.6,'service':4.7,'path':2.8,'footway':2.3,'cycleway':3,'track':3}.get(t['highway'],5.7)
 d.line([tuple(a)for a in (p+[2280,768])*3],(255,0,0),round(w*3),joint='curve')
img.save(S/'roads22.png')
# Coordinates digitised from the 25 cm preview. RGB stores material weights only.
img=Image.new('RGB',(2760,2316))
d=ImageDraw.Draw(img)
tar=(255,0,0);tile=(255,255,255);sand=(0,0,255);soft=(0,255,125)
def poly(p,c):d.polygon([(x*3,y*3)for x,y in p],c)
def line(p,w,c=tar):d.line([(x*3,y*3)for x,y in p],c,round(w*3),joint='curve')
def oval(x,y,r,h,c):d.ellipse(((x-r)*3,(y-h)*3,(x+r)*3,(y+h)*3),c)
poly([(0,438),(131,455),(108,527),(0,515)],tar)
line([(30,443),(91,208),(113,93),(155,96),(207,111),(265,171),(269,244),(240,306),(203,340),(163,255),(98,212)],11)
line([(36,423),(149,442),(257,399),(210,337)],9)
line([(196,112),(233,93),(269,83),(303,81),(381,87),(447,81),(470,93),(482,114),(482,179),(608,178)],10)
line([(254,171),(306,171),(339,180),(384,202),(420,189),(482,179),(509,251),(524,277)],12)
line([(323,274),(384,202)],13)
poly([(265,235),(323,268),(345,336),(341,388),(259,421),(204,338),(257,271)],tar)
poly([(258,415),(272,407),(288,505),(271,507)],tar)
line([(339,403),(348,342),(338,262)],10)
poly([(347,350),(402,341),(408,386),(345,388)],tile)
poly([(371,442),(591,400),(658,492),(557,565),(367,535)],tile)
poly([(457,282),(508,265),(550,287),(530,374),(466,381)],tile)
poly([(588,175),(617,176),(650,457),(605,442)],tar)
for a in [[413,133,64,47],[536,207,44,21],[161,356,33,49]]:oval(*a,soft)
for a in [[415,111,22,25],[534,252,23,20],[566,237,21,24],[187,79,31,24],[199,450,23,22],[235,181,20,19],[529,108,22,22]]:oval(*a,sand)
line([(289,280),(263,385)],6,(0,0,0))
for i in range(10):line([(5+12*i,444+1.6*i),(2+12*i,461+1.6*i)],.65,tile)
img.save(S/'yard22.png')
# Secondary buildings and trees
db=sqlite3.connect('file:'+str(D/'byggnad_kn1497.gpkg')+'?mode=ro',uri=True)
blocks=[];foot=[]
for fid,b in db.execute('select fid,geometri from byggnad where fid in (select id from rtree_byggnad_geometri where minx<457390 and maxx>456370 and miny<6463030 and maxy>6462450)'):
 shape=s.transform(readpoly(b),lambda a:np.stack(world(*a.T),1))
 if shape.centroid.x>-1400:continue
 foot.append(shape)
 if fid==9436 or shape.distance(sites[9436])>310:continue
 for ring in s.get_parts(shape):
  p=np.array(ring.simplify(.28).exterior.coords[:-1])
  blocks.append([p.round(2).tolist(),round(float(np.median(dtm(p))),2)])
x,z,y,k=west()
m=(k==1)&(x<-1440)&(z<-20)&(z>-470)&(x>-2230)
P=np.stack([x[m],z[m]],1);height=y[m]-dtm(P)
j=height>4.5;P=P[j];height=height[j]
tree=s.STRtree(foot)
ii=tree.query(s.points(P),predicate='dwithin',distance=3.5)[0]
height[ii]=0
T=cKDTree(P);trees=[]
for j in np.argsort(-height):
 h=height[j]
 if h<4.6:continue
 px,pz=P[j]
 if len(T.query_ball_point(P[j],2.65))<7:continue
 if -1960<px<-1850 and -247<pz<-158:continue
 trees.append([round(float(px),2),round(float(pz),2),round(float(h),2)])
 height[T.query_ball_point(P[j],max(5,h*.47))]=0
print(len(blocks),len(trees))
(S/'west22.json').write_text(json.dumps(dict(blocks=blocks,trees=trees)))
