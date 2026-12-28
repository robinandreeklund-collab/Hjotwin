from pathlib import Path
import re,datetime as dt,json,html
def read(n,p):
 return html.unescape(Path(f'bus89{n}_{p}.html').read_text(encoding="utf-8"))
def valid(d,note):
 md=d.month*100+d.day
 def m(t):
  day,mo=t.strip().split()
  return ('jan feb mar apr maj jun jul aug sep okt nov dec'.split().index(mo)+1)*100+int(day)
 for cond,r in re.findall(r'Går (inte|endast) ([^.\n]+)',note):
  r=r.split('Anmärkning')[0].strip()
  if 'fredag' in r.lower():return d.weekday()==4 or md==325
  ok=False
  for v in r.split(','):
   a,b=m(v.split('-')[0]),m(v.split('-')[-1])
   ok|=(a<=md<=b if a<=b else md>=a or md<=b)
  if ok!=(cond=='endast'):return False
 return 'förbeställ' not in note.lower()
lines={402:'A',406:'C',415:'B'}
rules=[]
for n,p in lines.items():
 for j,part in enumerate(read(n,p).split('hour00')[1:]):
  for t in re.findall(r'class="minute" title="([^"]+)',part):
   dest=t[6:].split(' Anmärkning')[0].strip()
   if 'Slutar vid ' in t:dest=t.split('Slutar vid ')[-1].strip()
   rules.append((j,n,t[:5],p,dest,t))
 for y,part in enumerate(re.split('<h2 class="daytype [^>]+>',read(n,'0_line'))[1:]):
  j=0 if 'MÅNDAG' in part[:100] else 1 if 'LÖRDAG' in part[:100] else 2
  for h in re.split('<h3 class="(?:columnStops|screen-reader)">',part)[1:]:
   name=re.sub('<[^>]+>','',h.split('</span>')[0]).strip()
   if n==402 and not name.startswith('Skövde'):continue
   for note,time in re.findall(r'title="(Avgång [^"]*?Ankommer till Hjo busstation )(\d\d:?\d?\d?)',h):
    times=[time]
    if len(time)==2:
     assert n==402
     if j:hours=range(10,19)
     elif y==0:hours=([10] if time=='34' else [7,8] if time in ['35','50'] else [8,9] if time=='05' else [8])
     elif y==1:hours=[13]
     elif y==2:hours=[20,21]
     times=[f'{i:02}:{time}' for i in hours]
    for v in times:rules.append((j,n,v,'',name,note))
patterns=[];days={}
for k in range(364):
 d=dt.date(2026,12,13)+dt.timedelta(days=k)
 md=d.month*100+d.day
 j=2 if md in [1225,1226,101,106,326,328,329,501,506,606,626,1106] else 1 if md in [1224,1231,625] else max(0,d.weekday()-4)
 items={}
 for day,n,t,p,name,note in rules:
  service=d
  group=j
  if t=='00:04' and not p and n==402:
   service=d-dt.timedelta(days=1)
   group=2 if service.month*100+service.day in [1225,1226,101,106,326,328,329,501,506,606,626,1106] else 1 if service.month*100+service.day in [1224,1231,625] else max(0,service.weekday()-4)
  if day!=group or not valid(service,note) or (md==1224 and t<'04:00'):continue
  key=(t,n,p)
  if key not in items:items[key]=name
 rows=[[*key,items[key]]for key in sorted(items)]
 if rows not in patterns:patterns.append(rows)
 days[str(d)]=patterns.index(rows)
assert all(any(v[1]==402 and not v[2] for v in r)for r in patterns)
Path('bus89times.json').write_text(json.dumps(dict(days=days,patterns=patterns),ensure_ascii=False,separators=(',',':')),encoding='utf8')
for d in ['2026-12-28','2027-01-11','2027-01-16']:
 r=patterns[days[d]]
 print(d,len(r),sum(bool(v[2]) for v in r),r[:6],r[-3:])

