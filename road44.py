from ortho18 import *
import gzip
S=P/'studio'
O=S/'street44'
O.mkdir(exist_ok=True)
counts=json.loads((S/'street27/counts.json').read_bytes())
def write(n,b):
 (O/n).write_bytes(b);(O/(n+'.gz')).write_bytes(gzip.compress(b,6,mtime=0))
def clip(p,k,b,sign):
 out=[]
 for a,c in zip(p,p[1:]+p[:1]):
  l,r=sign*(a[k]-b),sign*(c[k]-b)
  if l>=0:out.append(a)
  if (l<0)!=(r<0):out.append(a+(c-a)*l/(l-r))
 return out
for n in counts:
 t=np.fromfile(S/'street27'/(n+'.bin'),'<f4').reshape(-1,3,3)
 rgb=np.fromfile(S/'street27'/(n+'.rgb'),np.uint8).reshape(-1,3)
 assert len(t)==len(rgb)
 x,z=local(t[:,:,0].astype(float),t[:,:,2].astype(float))
 sel=np.where((x.min(1)<48)&(x.max(1)>16)&(z.min(1)<223)&(z.max(1)>207.42)&(t[:,:,1].max(1)>-40))[0]
 more=[];colors=[]
 for i in sel:
  p=list(np.column_stack([x[i],z[i],t[i]]))
  for k,b,sig in [(0,16,1),(0,48,-1),(1,207.42,1),(1,223,-1)]:
   outer=clip(p,k,b,-sig)
   for j in range(2,len(outer)):
    pts=np.array([outer[0],outer[j-1],outer[j]])[:,2:]
    if np.linalg.norm(np.cross(pts[1]-pts[0],pts[2]-pts[0]))>1e-8:more.append(pts);colors.append(rgb[i])
   p=clip(p,k,b,sig)
   if not p:break
  t[i,:,1]=-130
 if more:t=np.concatenate([t,more]);rgb=np.concatenate([rgb,colors])
 print(n,len(sel),len(more))
 counts[n]=3*len(t)
 write(n+'.bin',t.astype('<f4').tobytes());write(n+'.rgb',rgb.tobytes())
(O/'counts.json').write_text(json.dumps(counts))
x,z=np.meshgrid(np.arange(16,49),np.arange(207,225))
(O/'dtm.json').write_text(json.dumps(np.rint((ground(x,z)-88.74)*1000).astype(int).tolist()))
