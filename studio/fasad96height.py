from fasad96ortho import *
if not Path('fasad96laser.npz').exists():
 arrays=[]
 for f in check('laser'):
  with laspy.open(f)as ds:
   for pts in ds.chunk_iterator(500000):
    e1,n1=np.asarray(pts.x),np.asarray(pts.y)
    i=(e1>457550)&(e1<458500)&(n1>6461000)&(n1<6462400)
    if not i.any():continue
    x,z=fromtm(e1[i],n1[i]);h=np.asarray(pts.z)[i];k=np.asarray(pts.classification)[i]
    j=(x>567)&(x<1454)&(z>-35)&(z<322)
    if j.any():arrays.append(np.stack([x[j],z[j],h[j]-88.74,k[j]],0).astype('f'))
 np.savez_compressed('fasad96laser.npz',data=np.concatenate(arrays,axis=1))
X,Z,H,K=np.load('fasad96laser.npz')['data']
for b in buildings:
 g=b['g'];x,z,u,v=g.bounds
 i=(X>x-7)&(X<u+7)&(Z>z-7)&(Z<v+7)
 h=H[i][s.contains_xy(g,X[i],Z[i])]
 ground=H[i][(K[i]==2)&~s.contains_xy(g,X[i],Z[i])]
 b['alt']=round(float(np.percentile(h,92)),2)if len(h)>2 else None
 b['ground']=round(float(np.median(ground)),2)if len(ground)>3 else None
 b['laser']=len(h)
if __name__=="__main__":
 print(X.size)
 for b in buildings:
  if b['roof']<.1 or b['typ']=='OSM':print(b['fid'],b['x'],b['z'],b['area'],b['laser'],b['alt'],b['ground'])

