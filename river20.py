from ortho18 import *
from scipy.ndimage import gaussian_filter1d,median_filter
from scipy.interpolate import PchipInterpolator
S=P/'studio'
e=json.loads((P/'osm_hjo.json').read_bytes())['elements']
def path(a):
 return np.array([[(n['lon']-geo.LON0)*geo.MX-724.7152,(geo.LAT0-n['lat'])*geo.MY-320.284] for n in a.get('geometry',[])])
def dtm(p):return ground(*local(*p.T))-88.74
pts=np.vstack([path(next(a for a in e if a['id']==fid))[:-1 if fid!=885939399 else None] for fid in [24761538,885939400,885939399]])
d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(pts,axis=0),axis=1))]
ln=d[-1];d=ln-d
cross=[(a,path(a))for a in e if a.get('tags',{}).get('bridge') and len(path(a))>1 and s.LineString(path(a)).distance(s.LineString(pts))<14]
if __name__=='__main__':
 print(ln,pts[:,0].min(),geo.XMIN-724.7152)
 print([(a['id'],a['tags'].get('name'),np.round(p[[0,-1]],1).tolist(),dtm(p[[0,-1]]).round(2).tolist()) for a,p in cross])
 print(np.c_[d,pts,dtm(pts)][-47:].round(1))
 print('terrain',np.fromfile(S/'Terrang.bin','<f4').reshape(-1,3).min(0))

from scipy.spatial import cKDTree
from hojd15 import sample
import gzip
def write(name,t):
 raw=t.tobytes()
 (S/'river20'/name).write_bytes(raw)
 (S/'river20'/(name+'.gz')).write_bytes(gzip.compress(raw,mtime=0))
def generate():
 (S/'river20').mkdir(exist_ok=True)
 # Hand stations below the long straight segment follow minima on 4m DTM transects.
 line=np.vstack(([[-124,-14],[-136.26,-23.19],[-145,-31],[-154.5,-39],[-161,-47],[-170,-55],[-178.4,-63],[-184.4,-71],[-188.8,-79],[-191.8,-87],[-196.7,-95],[-196,-103],[-193.2,-110],[-196.4,-118.4],[-206,-126.3],[-226,-135.3]],pts[(d>=178)&(d<405)][::-1],[-453,-226],[-461.4,-235],[-464.65,-244.7],[-472,-247],pts[(d>=447)&(d<710)][::-1],[-686.9,-87.1],pts[(d>730)&(d<1069)][::-1],[-842,-375.4],pts[d>1100][::-1]))
 ss=np.r_[0,np.cumsum(np.linalg.norm(np.diff(line,axis=0),axis=1))]
 off=ss[1];r=np.arange(0,1640,.5)
 center=gaussian_filter1d(PchipInterpolator(ss,line,axis=0)(r),3.7,axis=0)
 use=np.linalg.norm(center,axis=1)<1347
 center=center[use];r=r[use]-off
 tan=np.gradient(center,axis=0);tan/=np.linalg.norm(tan,axis=1)[:,None]
 normal=tan[:,::-1]*[1,-1]
 widths=np.interp(r,[0,16,36,55,72,93,113,129,150,194,228,306,330,375,430,480,598,950,1360,1600],[5.3,3.8,3.22,3.05,2.4,2.53,2.45,3.04,3.54,2.87,2.67,3.92,3.48,2.81,2.14,2.34,2.71,2.22,2.1,1.94])
 widths+=.165*np.sin(r*.43)+.19*np.sin(r*.153)
 probe=np.arange(-5,5.1,.5)
 vals=dtm((center[:,None,:]+probe[None,:,None]*normal[:,None,:]).reshape(-1,2)).reshape(-1,len(probe))
 # Use a monotone low envelope to reject bridges and dry bank elevations.
 heights=gaussian_filter1d(median_filter(np.percentile(vals,8,axis=1),size=53),11)
 heights=np.maximum.accumulate(np.minimum(heights,np.roll(heights,-14))[:-14])
 heights=np.r_[heights,np.repeat(heights[-1],14)]
 shallow=np.interp(r,[-20,0,9,45,103,145,205,340,380,460,580,735,880,960],[0,.013,.046,.09,.19,.268,.34,.502,.72,.92,1.106,1.207,1.328,1.39])
 y=np.where(r<960,shallow,np.interp(r,[960,1020,1086,1160,1240,1310,1390,1440,1480,1540,1610],[1.39,1.51,1.696,1.83,2.033,2.22,2.48,2.88,4.14,5.55,7.44]))
 y=gaussian_filter1d(y,7)
 print('length',r[-1],'upstream elevations',np.round(y[::200],2))
 tree=cKDTree(center)
 T=np.fromfile(S/'Terrang.bin','<f4').reshape(-1,3,3)
 dst,ids=tree.query(T.mean(1)[:,[0,2]])
 pick=np.where(dst<widths[ids]+8.2)[0]
 write('remove.bin',pick.astype('<u4'))
 # Shared vertices on a six-way subdivision of original faces.
 n=6;wt=[]
 for i in range(n):
  for j in range(n-i):
   wt.extend([(i,j),(i+1,j),(i,j+1)])
   if i+j<n-1:wt.extend([(i+1,j),(i+1,j+1),(i,j+1)])
 w=np.array(wt)/n;w=np.c_[1-w.sum(1),w]
 a=T[pick].astype(float)
 delta=np.fromfile(S/'rh18/delta.bin','<i2').reshape(959,621)*.001
 a[:,:,1]+=sample(delta,a[:,:,0],a[:,:,2])
 p=(w@a).reshape(-1,3)
 unique,idx,inverse=np.unique(np.rint(p[:,[0,2]]*1000).astype(int),axis=0,return_index=True,return_inverse=True)
 p=p[idx];distance,i=tree.query(p[:,[0,2]]);edge=distance-widths[i]
 t=np.clip((edge-1.42)/2.39,0,1);t=t*t*(3-2*t)
 h=y[i]+np.clip(edge*.52,-.72,.59)+np.sin(p[:,0]*3+p[:,2]*2)*.034
 h=np.where(r[i]<-1,np.minimum(h,p[:,1]),h)
 h=np.where((r[i]<10)&(edge>0),np.minimum(h,p[:,1]),h)
 p[:,1]=(1-t)*h+t*p[:,1]
 write('bank.bin',np.c_[p,edge].astype('<f4'))
 write('indices.bin',inverse.astype('<u4'))
 print('bank',len(p),len(inverse)//3)
 data=np.c_[center,y,widths,normal,r]
 write('flow.bin',data.astype('<f4'))
 bridges=[]
 for a,path0 in cross:
  if path0[0,0]<-1190 or a['id']==1294873024:continue
  p0,p1=path0[[0,-1]];mid=(p0+p1)*.5
  dist,j=tree.query(mid)
  print(a['id'],round(r[j]),round(dist,2),round(y[j],2))
  bridges.append([a['id'],*p0,*p1,round(float(y[j]),3)])
 trees=json.loads((S/'trees.json').read_bytes())
 td,ti=tree.query(np.asarray([t[1:3] for t in trees]))
 cut=np.where(td<widths[ti]+.63)[0]
 print('trees removed',len(cut))
 (S/'river20/info.json').write_text(json.dumps(dict(bridges=bridges,cut=[trees[i][1:3] for i in cut])))
if __name__=='__main__':generate()
