"""Lantmäteriet m646_45.tif -> separate local RH2000 grids for Hjo. No source scene modifications."""
import sys,json,hashlib,csv
from pathlib import Path
P=Path(__file__).resolve().parent
sys.path.insert(0,str(P/'terrain-tools'))
import numpy as np,rasterio
from pyproj import Transformer
from scipy.ndimage import map_coordinates
import geo
S=P/'studio'
a=json.loads((S/'terrain15/official.json').read_bytes())['features'][0]['assets']['data']
to_tm=Transformer.from_crs(4326,3006,always_xy=True)
ox,oz=724.7152,-320.284
old=np.load(P/'data/height.npy')
def project(x,z):
 return to_tm.transform(geo.LON0+(x+ox)/geo.MX,geo.LAT0+(oz-z)/geo.MY)
def index(x,z):
 return [(oz-z-geo.YMIN)*(old.shape[0]-1)/(geo.YMAX-geo.YMIN),(x+ox-geo.XMIN)*(old.shape[1]-1)/(geo.XMAX-geo.XMIN)]
def sample(h,x,z):
 return map_coordinates(h,index(x,z),order=1,mode='constant',cval=np.nan)
def anchors(h=None):
 v=np.fromfile(S/'Terrang.bin','<f4').reshape(-1,3)
 err=np.abs(sample(old,v[:,0].astype(float),v[:,2].astype(float))-v[:,1]-86)
 print('Old export check (metres), median / max:',np.median(err),np.max(err))
 if not np.all(np.isfinite(err)) or err.max()>.005:raise ValueError('Check Blender offset')
 pts=[('Stora torget',-345,40),('Duvan',-354.5,38.3),('Kihlberg',-331.91,34.38),('Bryggan',32.35,-7.2)]
 for name,i,j in [('Magasinet',1,94),('Parkvagen',-10,155),('Badet',-80.2,135.52),('Stranden',-108.27,81.79)]:
  pts.append((name,47.608-.55456*i-.83214*j,-96.87357+.83214*i-.55456*j))
 rows=[]
 for name,x,z in pts:
  e,n=project(x,z)
  y=sample(old,np.array([x]),np.array([z]))[0]
  r=[name,x,z,e,n,float(y)]
  if h is not None:
   i,j=index(x,z)
   rh=float(map_coordinates(h,[[5*i],[5*j]],order=1)[0])
   r.extend([rh,rh-y])
  rows.append(r);print(name,*[round(t,2) for t in r[3:]])
 return rows
def grid(src,out):
 ny,nx=[5*(i-1)+1 for i in old.shape]
 h=np.lib.format.open_memmap(out,mode='w+',dtype='<f4',shape=(ny,nx))
 x=np.linspace(geo.XMIN,geo.XMAX,nx)-ox
 z=oz-np.linspace(geo.YMIN,geo.YMAX,ny)
 for k in range(0,ny,128):
  e,n=project(*np.meshgrid(x,z[k:k+128]))
  c,r=(~src.transform)*(e,n)
  c-=.5;r-=.5
  l,t=int(np.floor(c.min())),int(np.floor(r.min()))
  b,d=int(r.max())+2,int(c.max())+2
  if min(l,t)<0 or b>src.height or d>src.width:raise ValueError('Incomplete tile coverage')
  block=src.read(1,window=((t,b),(l,d)),masked=True,out_dtype='float32').filled(np.nan)
  y=map_coordinates(block,[r-t,c-l],order=1)
  if not np.isfinite(y).all():raise ValueError('Missing elevation values')
  h[k:k+len(y)]=y
 h.flush()
 return h
def test():
 import tempfile
 with tempfile.TemporaryDirectory(dir=P) as tmp:
  p=Path(tmp)
  e,n=project(-ox,oz)
  with rasterio.open(p/'plane.tif','w',driver='GTiff',width=3600,height=5100,count=1,dtype='float32',crs='EPSG:3006',transform=rasterio.transform.from_origin(e-1800,n+2550,1,1)) as ds:
   ds.write((100+(np.arange(3600)-1799.5)*.01+(2549.5-np.arange(5100)[:,None])*.02).astype('f'),1)
  with rasterio.open(p/'plane.tif') as ds:h=grid(ds,p/'test.npy')
  E,N=project(*np.meshgrid(np.linspace(geo.XMIN,geo.XMAX,old.shape[1])-ox,oz-np.linspace(geo.YMIN,geo.YMAX,old.shape[0])))
  err=np.abs(h[::5,::5]-100-(E-e)*.01-(N-n)*.02)
  print('Synthetic plane test',h.shape,err.max());assert err.max()<.00003
  del h
def run(f):
 with f.open('rb') as stream:sha=hashlib.file_digest(stream,'sha256').hexdigest()
 if '1220'+sha!=a['file:checksum']:raise ValueError('Wrong file or changed version. Verify new catalogue before import.')
 out=P/'data15'/sha[:12];out.mkdir(parents=True,exist_ok=True)
 with rasterio.open(f) as ds:
  if ds.crs.to_epsg() not in (5845,3006) or list(ds.bounds)!=a['proj:bbox'] or list(ds.shape)!=a['proj:shape'] or ds.res!=(1,1):raise ValueError('Unexpected CRS or grid')
  h=grid(ds,out/'rh2000.npy')
 np.save(out/'height.npy',h[::5,::5])
 with (out/'comparison.csv').open('w',newline='',encoding='utf-8-sig') as file:
  w=csv.writer(file);w.writerow(['place','x','z','E3006','N3006','old_terrain','RH2000','delta']);w.writerows(anchors(h))
 (out/'source.json').write_text(json.dumps(dict(asset=a,shape=h.shape,rows='south to north',bbox=geo.CFG['bbox'],height='RH2000 metres',sha256=sha)))
 print(out)
if __name__=='__main__':
 anchors()
 if '--test' in sys.argv:test()
 else:run(Path(sys.argv[1]) if len(sys.argv)>1 else S/'terrain15'/a['title'])

