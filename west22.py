from read21 import *
def west():
 target=D/'west22.npz'
 if not target.exists():
  arrays=[]
  fn=next(q for q in check('laser') if '64625_4550' in q.name)
  with laspy.open(fn)as ds:
   for chunk in ds.chunk_iterator(600000):
    a,b=np.asarray(chunk.x),np.asarray(chunk.y)
    ii=(a>456350)&(b<6463250)
    if not ii.any():continue
    u,v=world(*fromtm(a[ii],b[ii]))
    arrays.append(np.array([u,v,np.asarray(chunk.z)[ii]-88.74,np.asarray(chunk.classification)[ii]],dtype='<f4'))
  np.savez_compressed(target,data=np.concatenate(arrays,axis=1))
 return np.load(target)['data']
if __name__=='__main__':
 a,b,y,K=west()
 print('extent',a.min(),a.max(),b.min(),b.max())
 for j in range(-246,-162,6):
  print(j,' '.join('%.1f'%np.percentile(v,80) if len(v:=y[(a>=i)&(a<i+6)&(b>=j)&(b<j+6)]) else '-'for i in range(-1955,-1853,6)))
 print('interior percentiles',np.percentile(y[s.contains_xy(sites[9436].buffer(-.6),a,b)],[5,25,50,80,95]))
 if (downloads/'o64625_4550_25_mr26.tif').exists():view(-2020,-305,-1790,-112,.25,'estrid22')

