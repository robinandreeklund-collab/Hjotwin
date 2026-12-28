from area25 import *
def show(x,z,w,h,step,n):
 rgb=ortho(x,z,w,h,step)
 with rasterio.open(D/f'road26{n}.png','w',driver='PNG',count=3,dtype='uint8',width=rgb.shape[2],height=rgb.shape[1])as ds:ds.write(rgb)
if __name__=='__main__':
 show(-118,219,147,72,.137,'b')
 show(-114,255,37,96,.115,'v')
 for f,p,n,t in footprints():
  if p.intersects(s.box(-141,202,18,266)):print(f,n,t,np.round(p.bounds,2))
 mask=json.loads((S/'seaside25.json').read_bytes())
 print(mask['counts'])
 for name in ['Vagar','Gangbana','Stigar','Kant','Vaglinjer']:
  ff=S/('north10'if mask['counts'].get(name) else 'plaza5')/(name+'.bin')
  print(name,ff.exists(),(S/(name+'.bin')).stat().st_size)

