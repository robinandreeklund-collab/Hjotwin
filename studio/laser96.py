exec(open("fasad93measure.py",encoding="utf-8-sig").read().split("for z in range")[0])
from PIL import ImageDraw
img=Image.new("RGB",(800,620), "white")
g=ImageDraw.Draw(img)
for u in range(-2,29,2):
 g.line((60+24*u,0,60+24*u,620),fill='#dddddd')
 g.text((60+24*u,4),str(u),fill='black')
for z in range(-10,14,2):
 g.line((0,266+24*z,800,266+24*z),fill='#dddddd')
 g.text((5,266+24*z),str(z),fill='black')
for i in np.flatnonzero((a>-2)&(a<29)&(b>-11)&(b<15)&(h>6.36)):
 x,y=60+24*a[i],266+24*b[i]
 c=int(255*np.clip((h[i]-6.4)/7,0,1))
 g.ellipse((x-2,y-2,x+2,y+2),fill=(c,90,255-c))
img.save('laser96.jpg',quality=97)

