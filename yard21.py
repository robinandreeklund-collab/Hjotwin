from read21 import *
from PIL import Image,ImageDraw
# RGBA masks: pavement, grass, sand, sports lines. Modelled from ortho plan features.
def uv(p):return tuple(round(i*4)for i in [p[0]+980,p[1]-150])
img=Image.new('RGB',(1536,896))
ctx=ImageDraw.Draw(img)
def poly(xy,c):ctx.polygon([uv(p)for p in xy],fill=c)
def line(a,b,c,width=1):ctx.line([uv(a),uv(b)],fill=c,width=width)
def ellipse(x,z,w,d,c,r=0):
 a,b=uv((x-w,z-d));u,v=uv((x+w,z+d))
 if r:ctx.ellipse((a,b,u,v),outline=c,width=r)
 else:ctx.ellipse((a,b,u,v),fill=c)
pav=(255,0,0);grass=(0,255,0);sand=(0,0,255);white=(255,255,255)
poly([(-948,219),(-931,222),(-912,230),(-904,252),(-889,272),(-861,259),(-840,199),(-658,211),(-662,228),(-712,288),(-776,346),(-879,332),(-932,318)],grass)
poly([(-888,239),(-848,200),(-758,202),(-654,213),(-658,225),(-718,289),(-737,294),(-746,298),(-770,324),(-782,337),(-848,331),(-903,293)],pav)
poly([(-766,225),(-729,225),(-744,267),(-751,295),(-785,313),(-796,305),(-789,260)],grass)
poly([(-875,230),(-845,230),(-855,242),(-877,244)],grass)
poly([(-722,237),(-703,232),(-705,239),(-691,247),(-695,257),(-711,247),(-723,247)],grass)
poly([(-727,277),(-717,273),(-708,277),(-724,289),(-734,284)],grass)
poly([(-759,337),(-774,347),(-915,321),(-948,296),(-952,230),(-913,182),(-839,189),(-842,201),(-883,234),(-902,295),(-850,329)],pav)
poly([(-944,271),(-927,268),(-916,274),(-923,286),(-946,282)],grass)
poly([(-907,294),(-876,292),(-844,317),(-849,332),(-886,327),(-912,311)],grass)
poly([(-897,189),(-859,193),(-876,218),(-903,221)],grass)
for args in [(-777,245,10.3,9.7),(-712,259,8.35,7.36),(-920,300,5,7.1),(-720,245,5,3.98)]:ellipse(*args,sand)
for x,z,w,d,t in [(-933.3,246.45,25.9,33.6,.049),(-697.04,259.49,11.38,18.16,.629)]:
 def pt(u,v):return x+u*np.cos(t)-v*np.sin(t),z+u*np.sin(t)+v*np.cos(t)
 def corners(a,b):return [pt(-a,-b),pt(a,-b),pt(a,b),pt(-a,b)]
 poly(corners(w/2,d/2),(0,194,81))
 verts=corners(w/2-1.6,d/2-1.5)
 for a,b in zip(verts,verts[1:]+verts[:1]):line(a,b,white)
 line(pt(-w/2+1.6,0),pt(w/2-1.6,0),white)
 for i in [-1,1]:
  for j in [-1,1]:line(pt(j*w*.22,i*(d/2-1.5)),pt(j*w*.22,i*(d/2-4.1)),white)
  line(pt(-w*.22,i*(d/2-4.1)),pt(w*.22,i*(d/2-4.1)),white)
for x,z in [(-791,269.8),(-852,242),(-722,248),(-725,283)]:
 ellipse(x,z,2.44,2.44,white,1)
for k in range(6):
 line((-766.7,226.1+2.42*k),(-761.8,226.1+2.42*k),white)
for i in [-1,1]:line((-766.7,226.1),(-766.7,238.2),white)
for j in range(12):
 line((-881,221+j*1.52),(-875.6,221+j*1.52),white)
img.save(S/'yard21.png')
