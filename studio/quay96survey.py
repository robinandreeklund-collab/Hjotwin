# From studio, reads existing local data only.
exec(open('fasad61scan.py').read().split('Image.fromarray')[0])
A=np.array([831.97,162.85])
u=np.array([.98157,-.1911]);v=np.array([.1911,.98157])
def world96(x,z):return A[0]+u[0]*x+v[0]*z,A[1]+u[1]*x+v[1]*z
def local96(x,z):return (x-A[0])*u[0]+(z-A[1])*u[1],(x-A[0])*v[0]+(z-A[1])*v[1]
X,Z,H,K=np.load('coast89.npz')['data'];H-=88.74
M=(X>813)&(X<860)&(Z>139)&(Z<184)
x,z=local96(X[M],Z[M]);h,k=H[M],K[M]
db=sqlite3.connect('file:'+str(D/'byggnad_kn1497.gpkg')+'?mode=ro',uri=True)
for fid,geom in db.execute('select fid,geometri from byggnad where fid in (3434,3435)'):
 p=readpoly(geom)
 print(fid,np.array(p.geoms[0].exterior.coords).round(2).tolist())
arr=ortho(815,145,42,38,.061).transpose(1,2,0)
p,q=world96(*np.mgrid[-9:19:.031,-11:16:.031]);im=Image.fromarray(arr[np.round((q-145)/.061).astype(int).T,np.round((p-815)/.061).astype(int).T])
im.save('quay96site.jpg',quality=97)
for tag,X0,X1,Z0,Z1,h0,h1 in [('front',0,10,-7,-3,2,4),('eaves',-.5,10.5,8.52,9.12,6,8),('crease',-.5,10.5,1.3,1.74,9,10.5),('ridge',2.62,7.44,4.1,4.54,10,12),('chimney',3.3,5,3.55,4.6,12.25,13)]:
 points=h[(x>=X0)&(x<=X1)&(z>=Z0)&(z<=Z1)&(h>=h0)&(h<=h1)]
 print(tag,len(points),np.percentile(points,[10,50,90]).round(3))

