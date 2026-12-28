from road26 import *
if __name__=='__main__':
 for q in e:
  if len(path(q))<2:continue
  p=np.stack(local(*path(q).T),1)
  if s.LineString(p).intersects(s.box(-190,250,-107,345)):print(q['id'],q.get('tags',{}).get('highway','?'),p[::max(1,len(p)//7)].round(1).tolist())
 g=next(p for f,p,n,t in footprints() if f==4025)
 print(g)
 x,z,h,k=scan();i=(x>-190)&(x<-103)&(z>241)&(z<360)
 x,z,h,k=x[i],z[i],h[i]-88.74,k[i]
 np.savez('park27.npz',x=x,z=z,h=h,k=k)
 i=(x>-161)&(x<-142)&(z>262)&(z<275)
 print(len(h),len(x[i]),np.round(np.percentile(h[i],[0,20,45,65,80,95,100]),2))
 print(np.unique(k,return_counts=True))
