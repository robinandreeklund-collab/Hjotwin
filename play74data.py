from area25 import *
from scipy.ndimage import label,find_objects,binary_closing
from shapely import Polygon
shore=[-214.6,-214.8,-215.4,-216,-216.6,-217,-217.2,-217.6,-218,-218.6,-219.6,-220.6,-221.2,-221.2,-222,-222.2,-223.4,-223.5,-223.3,-224.2,-224.5,-225.1,-226.1,-226.7,-228.6,-230.1,-231.7,-231.7,-233,-234.1,-234.2,-235.4,-235.5,-236.3,-236.4,-236.4,-235.7,-237.3,-238.8,-240.4,-241.4,-243.1,-243.1,-243.8,-244.2,-245.2,-246.5,-247.7]
x,z,h,k=np.load('play74scan.npz')['data'];ok=k==2
tree=cKDTree(np.stack([x[ok],z[ok]],axis=1))
A,B=np.meshgrid(np.arange(904,1168),np.arange(-269,17));dem=ground(-A,B)-88.74
d,j=tree.query(np.c_[A.ravel(),B.ravel()],k=8)
w=1/(d+.055)**2
laser=((w*h[ok][j]).sum(1)/w.sum(1)).reshape(A.shape)
m=np.clip((A-1044)/17,0,1)
water=B-np.interp(A,1018+np.arange(len(shore))*3,shore)
laser=np.where(water<0,np.maximum(-3,.16+.52*water),laser)
Y=np.where(dem<-26,laser,dem*(1-m)+laser*m)
Y=np.where((B<-200)&(A<1009),-1,Y)
Y=np.where((A<1009)&(B<-145),-1,Y)
print('D',np.percentile(Y,[0,20,50,98,100]))
(S/'play74levels.js').write_text('const levels74='+json.dumps(np.rint(Y*100).astype(int).tolist(),separators=(',',':'))+'\nconst sea74='+json.dumps(shore)+'\n')
q=ortho(-1142,-234,238,249,.18).transpose(1,2,0)
a=label(binary_closing((q.mean(2)>212.),iterations=2))
from PIL import Image,ImageDraw
img=Image.fromarray(q);draw=ImageDraw.Draw(img)
t=[]
for n,(sl,sr) in enumerate(find_objects(a[0])):
 v,u=np.where(a[0][sl,sr]==n+1)
 if len(v)<135:continue
 zz=-234+(v+sl.start)*.18;xx=1142-(u+sr.start)*.18
 eig=np.linalg.eigh(np.cov([-xx,zz]));dx,dz=eig[1][:,-1]; angle=np.arctan2(-dz,dx)*180/np.pi
 a1,b1=xx.mean(),zz.mean()
 if b1<-80 and a1<1014:continue
 if b1<-148 and a1<1016:continue
 if b1>=-80 and b1<-69 and a1<943:continue
 w,L=np.sqrt(eig[0]*12)
 if w<1.6 or w>5.9 or L<4.2 or L>8.95:continue
 t.append([round(float(a1),2),round(float(b1),2),round(float(angle),1),round(float(min(7.21,L)),1),round(float(w),1)])
 draw.text((sr.start,sl.start),str(len(t)-1),fill='#ff0044')
img.resize((900,940)).save('play74places.png')
Path('play74places.json').write_text(json.dumps(t))
print(len(t),t[:11])
