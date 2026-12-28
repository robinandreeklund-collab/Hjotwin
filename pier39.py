import sys
sys.path.insert(0,'terrain-tools')
from road26 import *
from scipy.ndimage import map_coordinates
from PIL import Image,ImageDraw
f=-np.arctan2(39.8,83.62)
def pier(j,k):
 x=43.71-j*np.cos(f)+k*np.sin(f)
 z=-5.51+j*np.sin(f)+k*np.cos(f)
 return local(x,z)
if __name__=='__main__':
 im=ortho(70,-53,58,150,.1)
 t,b=np.meshgrid(np.arange(-4,137,.1),np.arange(-1,21,.1))
 X,Z=pier(t,b)
 img=Image.fromarray(np.stack([map_coordinates(c,[(Z+53)*10,(X-70)*10],order=1) for c in im],axis=-1))
 dr=ImageDraw.Draw(img)
 for j in range(0,137,5):
  x=40+j*10
  dr.text((x-5,0),str(j));dr.line([x,11,x,20])
  dr.line([x,194,x,204]);dr.text((x-5,205),str(j))
 img.save(D/'straight39.png')
 print(pier(73.55,13))

