from area25 import *
from scipy.spatial import Delaunay
x,z,h,k=np.load('play75larger.npz')['data'];ok=k==2
tree=cKDTree(np.stack([x[ok],z[ok]],axis=1))
def heights(x,z):
 d,j=tree.query(np.c_[x,z],k=8)
 w=1/(d+.055)**2
 return ((w*h[ok][j]).sum(1)/w.sum(1))
shoreX=np.r_[1162:1265:3,1276:1613:12]
shore=[round(float(z[(abs(x-i)<(2.4 if i<1266 else 3))&ok&(z<-180)&(h>.04)].min()),1) for i in shoreX]
print(shore)
# Laser-sampled apron with exact 1 m boundary and densified coastline
A,B=np.meshgrid(np.r_[1167,1169,1172:1200:4,1200:1280:6,1280:1613:10],np.r_[-530:232:8])
c=np.c_[A.ravel(),B.ravel()]
c=c[c[:,1]>=np.interp(c[:,0],shoreX,shore)-8]
q=np.arange(1167,1613,3)
c=np.vstack([c,*[np.c_[q,np.round(np.interp(q,shoreX,shore),2)+v] for v in [-4,0,2,5,9,16]],np.c_[np.full(284,1166),np.arange(-268,16)]])
A,B=np.meshgrid(np.r_[1070:1166:6],np.r_[17:232:6])
c=np.unique(np.vstack([c,np.c_[A.ravel(),B.ravel()],np.c_[np.arange(1070,1167),np.full(97,15)]]),axis=0)
a,b=c.T
y=heights(a,b)
water=b-np.interp(a,shoreX,shore)
y=np.where(water<0,np.maximum(-3,.16+.52*water),y)
idx=Delaunay(c).simplices
m=c[idx].mean(1)
idx=idx[((m[:,0]>=1166)|(m[:,1]>=15))&(m[:,1]>np.interp(m[:,0],shoreX,shore)-5)]
# exclude diagonals cutting across inside corner
idx=idx[~((a[idx].min(1)<1166)&(b[idx].min(1)<15))]
# woodland outside walkable zone
j=(k==1)&(h>10)&((x>1166)|(z>25))&(z<211)&(x<1611)&(x>1122)
px,pz,ph=x[j],z[j],h[j]
y0=heights(px,pz)
tops=[]; cells=set()
for v in np.argsort(y0-ph):
 if ph[v]-y0[v]<5.5 or ph[v]-y0[v]>37:continue
 a0,b0=int(px[v]/11),int(pz[v]/11)
 if (a0,b0) in cells:continue
 cells.add((a0,b0))
 tops.append([round(float(i),1) for i in [px[v],pz[v],y0[v],ph[v]-y0[v]]])
# woodland edge returns
j=(k==1)&(h>4.78)&(h<7.7)&(x>1119)&(x<1147)&(z<-138)&(z>-225)&(np.abs(x-(1133+.13*(z+186)))<5.55)
px,pz,ph=x[j],z[j],h[j]
y0=heights(px,pz)
brush=[];cells=set()
for v in np.argsort(y0-ph):
 if not .48<ph[v]-y0[v]<3.2: continue
 a0,b0=int(px[v]/1.25),int(pz[v]/1.25)
 if (a0,b0) in cells:continue
 cells.add((a0,b0))
 brush.append([round(float(i),2) for i in [px[v],pz[v],ph[v]-y0[v]]])
print(len(brush),len(tops),len(idx),len(c))
def save(name,data):
 return 'const '+name+'='+json.dumps(data,separators=(',',':'))+'\n'
(S/'play75levels.js').write_text('sea74.push('+json.dumps(shore[:35])[1:-1]+')\n'+save('field75',np.rint(np.c_[a,b,y]*100).astype(int).tolist())+save('faces75',idx.ravel().tolist())+save('tops75',tops)+save('brush75',brush))

