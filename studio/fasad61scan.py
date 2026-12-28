import sys
sys.path.insert(0,'..')
from area25 import *
from PIL import Image
Image.fromarray(ortho(280,172,49,65,.081).transpose(1,2,0)).save('fasad61ortho.jpg',quality=95)
for fid,g,name,typ in footprints():
 if g.intersects(s.box(286,176,314,229)):print(fid,np.array(g.geoms[0].simplify(.11).exterior.coords).round(2).tolist()[:17])
A=np.array([287.819,220.036]);B=np.array(local(-252.95-52.85*77.86/77.877869,-22.96+57.2*77.86/77.877869))
C,D=(B-A)/18.71;print(A,B,C,D)
print('K',local(-310.16,30.48),local(-331.99,56.27))
X,Z,h,k=scan();h-=88.74
x=((X-A[0])*C+(Z-A[1])*D)/(C*C+D*D)+59.15;z=(-(X-A[0])*D+(Z-A[1])*C)/np.hypot(C,D)
for v in [5,4,3,2,1,0,-1,-2,-4,-5,-6,-7,-8,-10,-11,-12,-13,-14,-15,-16,-17,-18,-20,-22,-24,-26,-28,-31,-35]:
 print('%03d'%v,' '.join('%4.1f'%np.percentile(t,71) if len(t:=h[(abs(x-u)<.53)&(abs(z-v)<.51)]) else '    ' for u in range(59,79)))

