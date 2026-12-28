from river20 import *
from hojd15 import project
def view(a,b,c,d,step,f):
 x,z=np.meshgrid(np.arange(a,c,step),np.arange(b,d,step))
 east,n=project(x,z)
 rgb=np.zeros((3,*x.shape),dtype=np.uint8)
 for fn in check('orto'):
  with rasterio.open(fn) as ds:
   u,v=(~ds.transform)*(east,n)
   use=(u>=0)&(u<ds.width)&(v>=0)&(v<ds.height)
   if not use.any():continue
   ix=u[use].astype(int);iy=v[use].astype(int)
   lo,top=ix.min(),iy.min()
   rgb[:,use]=ds.read([1,2,3],window=((top,iy.max()+1),(lo,ix.max()+1)))[:,iy-top,ix-lo]
 with rasterio.open(D/(f+'.png'),'w',driver='PNG',count=3,dtype='uint8',width=rgb.shape[2],height=rgb.shape[1])as ds:ds.write(rgb)
view(-238,-139,-110,-7,.16,'mouth20')
view(-485,-277,-185,-97,.35,'upper20')
