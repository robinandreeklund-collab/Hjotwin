from living18 import *
import rasterio
from scipy.ndimage import map_coordinates
from hojd15 import index
H=np.load(P/'data15/78ceac6851b8/rh2000.npy',mmap_mode='r')
def ground(x,z):
 X,Z=world(np.asarray(x),np.asarray(z))
 ij=np.asarray(index(X,Z))*5
 return map_coordinates(H,ij.reshape(2,-1),order=1).reshape(np.shape(X))
def ortho(x0,z0,w,h,step=.16):
 x,z=np.meshgrid(np.arange(x0,x0+w,step),np.arange(z0,z0+h,step))
 e,n=project(*world(x,z))
 result=np.zeros((3,*x.shape),dtype=np.uint8)
 for f in check('orto'):
  with rasterio.open(f) as ds:
   u,v=(~ds.transform)*(e,n)
   use=(u>=0)&(u<ds.width)&(v>=0)&(v<ds.height)
   if not use.any():continue
   ix=u[use].astype(int);iy=v[use].astype(int)
   a,b=ix.min(),iy.min()
   window=((b,iy.max()+1),(a,ix.max()+1))
   result[:,use]=ds.read([1,2,3],window=window)[:,iy-b,ix-a]
 return result
if __name__=='__main__':
 for z in [155,165,175,185,195,205,212]:
  print(z,np.round(ground(np.arange(0,61,5),z),2))
 print('Lake',np.percentile(ground(np.arange(-100,101),-155),[5,50,95]))
 rgb=ortho(-34,145,112,95)
 with rasterio.open(D/'analysis18.png','w',driver='PNG',count=3,dtype='uint8',width=rgb.shape[2],height=rgb.shape[1]) as ds:ds.write(rgb)
