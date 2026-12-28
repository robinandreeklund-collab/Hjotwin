from pathlib import Path
import numpy as np,geo
from PIL import Image
P=Path(__file__).parent
grid=np.array(Image.open(P/'geodata16/east65.tif'))
# Build a metric grid. Horizontal origin matches river20.py. Relative heights
# use the dominant lake value in this DEM, avoiding the RH2000/EGM2008 offset.
lat0=np.deg2rad(geo.LAT0-320.284/geo.MY)
lon0=np.deg2rad(geo.LON0+724.7152/geo.MX)
lake=float(np.median(grid[2410:2510,980:1290]))
print("Central lake level",lake)
a,e2=6378137.,.00669437999014
N=a/(1-e2*np.sin(lat0)**2)**.5
xx=np.arange(-8000,32001,32,dtype=float);zz=np.arange(-32000,32001,32,dtype=float)
out=np.zeros((len(zz),len(xx)),dtype='<i2')
for i in range(0,len(zz),64):
 east=xx[None,:];north=-zz[i:i+64,None]
 X=(N+lake)*np.cos(lat0)-north*np.sin(lat0)
 Z=(N*(1-e2)+lake)*np.sin(lat0)+north*np.cos(lat0)
 r=np.hypot(X,east)
 angle=np.arctan2(Z,r*(1-e2))
 for j in range(3):angle=np.arctan2(Z+e2*a*np.sin(angle)/np.sqrt(1-e2*np.sin(angle)**2),r)
 u=(np.rad2deg(lon0+np.arctan2(east,X))-14)*2400
 v=(59-np.rad2deg(angle))*3600
 x=u.astype(int);y=v.astype(int)
 assert x.min()>0 and x.max()<2399 and y.min()>0 and y.max()<3599
 h=(grid[y,x]*(1-u+x)+grid[y,x+1]*(u-x))*(1-v+y)+(grid[y+1,x]*(1-u+x)+grid[y+1,x+1]*(u-x))*(v-y)
 out[i:i+64,:]=np.rint((h-lake)*10)
# Delta code rows before gzip. Data is fetched once from the local server.
import gzip
encoded=out.copy()
encoded[:,1:]=np.diff(out,axis=1)
with gzip.open(P/'studio/ridge65.bin.gz','wb',compresslevel=5) as f:f.write(encoded.tobytes())
print('shape',out.shape,'bytes',(P/'studio/ridge65.bin.gz').stat().st_size)
for az in [5,20,35,45,62,75,90,110,130,155,175]:
 d=np.arange(2000,31001,32)
 h=out[np.rint(1000-np.cos(np.deg2rad(az))*d/32).astype(int),np.rint(250+np.sin(np.deg2rad(az))*d/32).astype(int)]/10
 el=np.rad2deg(np.arctan((h-1.7-d**2/(2*6371000))/d))
 j=np.argmax(el)
 print(az,'first m',d[np.argmax(h>3)],'ridge m',d[j],round(h[j],1),'angle',round(el[j],3))
