from fasad96height import *
import csv,html
from collections import Counter
import math
facts={
69:"Repslagaregatan 1 · V93. Granska huvudvolym, båda flyglar och indrag mot orto och gatuvy.",
5048:"V90 · Gavel och panel endast tolkade.",5049:"V90 · Tillbyggnad vid FID 5048.",10589:"V90 · Buren 10, Blombacka (s.194). Inventeringen anger Jönköpingsvägen 3, OSM Fiskaregränd 2.",10588:"V90 · Del vid FID 10589.",3765:"V90 · Komplement vid Blombacka.",
4044:"Buren 8 · s.194. Samordna med Blombackas bakgård.",9780:"Buren 4 · s.194. Gård bakom nr 4.",
9097:"Wallinsstugan 5 · s.199. Vit puts, grind och smide på stödmur vid Fiskaregränd.",
2061:"Sjöbacka, Wallinsstugan 6 · s.199. Kontrollera glasveranda under sadeltak mellan flacka valmade sidopartier.",
1414:"Sjövik, Wallinsstugan 7 · s.200. Benvit puts, röda fönster, veranda med balkong, namnskylt på fasaden.",3759:"Wallinsstugan 11 · s.200. Kontrollera fasad och tomt.",
2309:"Snipan 4 · s.197–198. Kontrollera Gärdhemsvägen 2A–B som grupp.",7803:"Snipan 4 · s.197–198. Kontrollera båda husen på tomten.",
3275:"Snipan 8 · s.198.",2967:"Snipan 11 · s.198.",8719:"Harren 16 · s.197. Vinkelhus och uthus.",
12495:"Möjlig Gösen 1, Jönköpingsvägen 14 i inventeringen s.196. Kontrollera adress kontra Kosackvägen 1 och valmat tak.",
5759:"Möjlig Gösen 2, Jönköpingsvägen 15 i inventeringen s.196. Kontrollera utkragning och adress kontra Kosackvägen 3.",
2046:"Gösen 3 · s.196–197. Ljust plåttak och torn. Säkerställ gårdshus.",
7365:"Större bostad utan grundtak. Stöd i orto och laser. Kontrollera tillsammans med FID 3363.",3363:"Komplement till området vid FID 7365. Stöd i orto och laser.",
5248:"Liten mörk takyta mellan vägarna. Kontrollera funktion på plats, vegetation påverkar laser.",
2483:"OSM anger endast nummer 18. Bekräfta gatunamn före skyltning."}
for i in [6078,8290,8291,8289,115,8292,4723]:facts[i]="Harren 14 · s.197. Kontrollera anslutningarna i gruppen vid Gärdhemsvägen 1."
P1={69,9097,2061,1414,3759,5248,2046,12495,5759,7365,3363}
# Identify the first row in plan using rays from the actual waterfront path. It does not imply line of sight.
for b in buildings:
 f=b['fid'];g=b['g']
 p=g.representative_point()
 n=walk.interpolate(walk.project(p));ray=s.LineString([n,p])
 b['front']=not any(o is not b and o['area']>24 and ray.intersection(o['g']).length>1 for o in buildings)
 b['note']=facts.get(f,'')
 b['key']=str(f)
 b['rank']=1 if f in P1 else 2 if (b['front']and b['area']>50 and b['dist']<70) or b["dist"]<45 or f in facts or b['typ']=="OSM" else 3
 b['address']=b['addr'] if b['match']>.38 and b['addr'] and not b['addr'].isdigit() else "—"
 b['evidence']="OSM" if b['address']!="—" else "osäker"
 if b['match']<=.38 and b['addr']:
  b['address']=b['addr']+" (?)";b['evidence']="svag överlappning"
 if f==2061:b['address']="Jönköpingsvägen 5 A–B (?)";b['evidence']="s.199, tolkning"
 if f==2483:b['address']="nr 18, gata okänd"
 b['altitude']=str(b['alt'] or "—")
 b['grade']=str(b['ground']or "—")
 b['ratio']=round(b['roof']*100)
 b['percent']=round(b['match']*100)
 b['nearline']='första rad' if b['front'] else 'bakom'
 b['color']='#49f7d8' if b['status'].startswith('V') else '#fca5fc' if b['typ']=='OSM' else '#ff795d' if b['roof']<.5 else '#ffdf62' if b['rank']<3 else '#e4eff7'
 if not b['note']:b['note']="Stäm av mot orto före komplettering." if b['roof']<.5 or b['typ']=='OSM' else 'Kontrollera läge, volym och fasad.'
def labelMap():
 for x,z,w,h,i,sector in atlas():
  img=Image.open(f"fasad96ortho{i}.jpg")
  img=Image.blend(img,Image.new("RGB",img.size,"#0a1d24"),.19)
  dr=ImageDraw.Draw(img)
  def xy(q):return [round((q[0]-x)*8),round((q[1]-z)*8)]
  font=ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf",17)
  head=ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf",23)
  dr.line([xy(p)for p in axis],fill="#002234",width=7)
  dr.line([xy(p)for p in axis],fill="#5ddded",width=3)
  dr.line([xy(p)for p in street.coords],fill="#b5cada",width=2)
  other=[]
  for b in buildings:
   for g in s.get_parts(b['g']):
    if g.geom_type!="Polygon":continue
    dr.line([xy(p)for p in g.exterior.coords],fill=b['color']if b in sector else "#868d8e",width=3 if b in sector else 1)
  dr.rounded_rectangle((14,12,633,56),8,fill="#0b2637")
  dr.text((27,19),f"STRANDPROMENADEN    /    {i} av 6    /    x {x+20}–{x+160}",font=head,fill="white")
  dr.line([(img.width-202,36),(img.width-42,36)],width=5,fill="white")
  dr.text((img.width-121,14),"20 m",anchor="mm",font=font,fill="white",stroke_width=2,stroke_fill="#062739")
  for b in sorted(sector,key=lambda b:b['area']):
   u,v=xy((b["x"],b["z"]));txt=b["key"];l=dr.textlength(txt,font)/2+5
   best=None
   for r in [0,25,40,59,74,93,119,150]:
    for q in range(16):
     X=round(u+r*math.cos(q*math.pi/8));Y=round(v+r*math.sin(q*math.pi/8))
     box=(X-l,Y-12,X+l,Y+12)
     if all(not (box[0]<c+4 and box[2]>a-4 and box[1]<d+4 and box[3]>y-4) for a,y,c,d in other):
      best=(X,Y,box);break
    if best:break
   X,Y,box=best;other.append(box)
   if (X,Y)!=(u,v):
    dr.line([(u,v),(X,Y)],fill='#04131d',width=4);dr.line([(u,v),(X,Y)],fill=b['color'],width=2)
    dr.ellipse((u-3,v-3,u+3,v+3),fill=b['color'])
   dr.rounded_rectangle(box,4,fill="#061926",outline=b['color'])
   dr.text((X,Y),txt,font=font,fill=b['color'],anchor="mm")
   b['mapx']=round(100*u/img.width,3);b['mapy']=round(100*v/img.height,3)
  dr.text((12,img.height-18),"© Lantmäteriet 2026   •   © OpenStreetMap-bidragsgivare   •   Lokala quay12-koordinater   •   Vättern upptill",font=font,fill="white",stroke_width=2,stroke_fill="#041926",anchor="lm")
  img.save(f"fasad96karta{i}.jpg",quality=94)
if __name__=="__main__":
 labelMap()
 keys="key sheet rank x z dist nearline address evidence typ area status ratio alt ground laser osm percent note".split()
 with open("../fasad96.csv","w",encoding="utf-8-sig",newline="")as file:
  w=csv.writer(file,delimiter=';')
  w.writerow(["FID eller OSM-kod","Karta","Prioritet","x","z","Till gångväg m","Planläge","Adress","Belägg","Kartkategori","Yta m²","Status","Taköverlapp %","Laser p92","Mark","Laserantal","OSM id","OSM IoU %","Kontroll"])
  for b in buildings:w.writerow([str(b[k]).replace('.',',')if isinstance(b[k],float)else b[k]for k in keys])
 features=[]
 for b in buildings:
  g=s.transform(b['g'],lambda c:np.stack(back.transform(*project(*world(*c.T))),1))
  features.append(dict(type="Feature",geometry=g.__geo_interface__,properties={k:b[k]for k in keys}))
 Path("../fasad96.geojson").write_text(json.dumps(dict(type="FeatureCollection",features=features),ensure_ascii=False),encoding="utf8")
 Path("fasad96list.json").write_text(json.dumps([{k:v for k,v in b.items() if k!='g'}for b in buildings],ensure_ascii=False),encoding="utf8")
 for k in ["status","rank","nearline","evidence"]:print(k,Counter(b[k]for b in buildings))

