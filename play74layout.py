from area25 import *
import math
roads=[
 [[1014,-116],[1033.5,-120],[1064.5,-125.31],[1118.8,-135.8],[1124.6,-142.9],[1124,-156],[1119,-160.7],[1060.1,-152.1],[1021,-145.8]],
 [[1056.8,-174],[1060.1,-152.1],[1064.5,-125.31],[1068.3,-100.3],[1072.5,-73.4],[1078.1,-37.8],[1083,-5.9],[1080.2,2.2],[1075.1,6.5],[1034.7,12.1],[999.73,18.42]],
 [[1072.5,-73.4],[1121.1,-81],[1130,-89],[1130.7,-100.3],[1122.3,-108.1],[1068.3,-100.3]],
 [[1078.1,-37.8],[1130.9,-45.7]],
 [[944,-87.9],[947.7,-50],[950.6,-24.8],[953.6,1.7],[956.5,26.4]],
 [[947.7,-50],[900.8,-42.9]],[[950.6,-24.8],[905.2,-13.6]],[[1073.5,-67.1],[1056,-64.25],[1031,-59.2]],
 [[1068.6,-98.5],[1030.5,-94.4]],[[1079.8,-26.3],[1046.5,-22.7]],
 [[951.7,-14.7],[968.5,-19.6],[977.7,-16.3],[1015.4,-22.2]],[[951,-18],[979,-32],[1012.8,-38.7]],
 [[951,-83],[944,-87.9]],[[944,-87.9],[890.6,-78]]
]
active=[5,6,7,8,9,10,11,12,13,19,21,22,23,24]
huts=[(1044.86,-55.39,-8.8,17.73,9.33,5.732,8.64,10.22),(939.9,-64.1,83.1,15.2,8.56,5.58,8.87,11.8),(931.84,-66.35,-6.9,7.88,7.2,5.58,8.79,10.33),(926.17,-55.27,-7.3,8.44,6.18,5.5,8.09,10.12),(943.14,-41.74,-13.7,2.24,2.41,5.7,7.29,7.51)]
def box(x,z,a,w,d):
 c=math.cos(math.radians(a));h=math.sin(math.radians(a))
 return s.Polygon(np.array([[w,d],[-w,d],[-w,-d],[w,-d]])*.5@np.array([[-c,-h],[-h,c]])+[x,z])
occupied=[box(*q[:5])for q in huts]
lanes=s.union_all([s.LineString(r) for r in roads])
route=s.LineString([(985.8,-169.4),(1008,-177.8),(1030,-180),(1057.2,-180)])
old=json.loads((S/'play73ground.js').read_text(encoding='utf-8-sig').split('rigs73=')[1].split('const track73')[0])
for x,z,ang,L,rv,awn in old:occupied.append(box(x,z,ang,L+1,2.5+2*awn))
spots=json.load(open('play74places.json'))
full=[];lo=[];om=[]
for j in active+[i for i in range(len(spots)) if i not in active]:
 x,z,a,L,w=spots[j]
 if x>1135 or z>10 or (x<940 and z< -78):continue
 if j in active:
  if j in [19,21,22,23,24]:a+=180
  g=box(x,z,a,L+1.5,2.5)
 else:g=box(x,z,a,L+.24,2.48 if w<3.51 else 3.9)
 if min(b.distance(g) for b in occupied)<.09 or lanes.distance(g)<1.76 or route.distance(g)<1.19:
  om.append(j);continue
 occupied.append(g)
 if j in active: full.append([x,z,a,L,int(j%3!=0),0])
 else:lo.append([x,z,a,L,int(w>=3.51)])
print(len(full),len(lo),om)
(S/'play74layout.js').write_text('const roads74='+json.dumps(roads)+'\nconst huts74='+json.dumps(huts)+'\nconst lots74='+json.dumps(lo)+'\nrigs73.push(...'+json.dumps(full)+')\n',encoding='utf-8')
