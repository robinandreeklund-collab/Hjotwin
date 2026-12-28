"""Hjo bathing-water observations. No safety inference from historical samples."""
import json
import re
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from pathlib import Path

API = 'https://gw.havochvatten.se/external-public/bathing-waters/v2/bathing-waters'
BASE = 'https://www.havochvatten.se/badplatser-och-badvatten/kommuner/badplatser-i-hjo-kommun'
ENERGI = 'https://hjoenergi.se/badtemperaturer/'
SITES = {'1190':'vattern-guldkroken', '6280':'vattern-strandpromenaden',
         '1191':'vattern-campingen', '1187':'mullsjon-varpet'}
SENSORS = {22: ('Vättern', 'vattern'), 21: ('Mullsjön', 'mullsjon')}


def now():
    return datetime.now(timezone.utc).isoformat(timespec='seconds').replace('+00:00','Z')


def local_date(iso):
    # Modern EU summer time rules, including Windows hosts without tzdata.
    t = datetime.fromisoformat(iso.replace('Z','+00:00')).astimezone(timezone.utc)
    def transition(month):
        last = datetime(t.year, month, 31, 1, tzinfo=timezone.utc)
        return last - timedelta(days=(last.weekday()+1)%7)
    return (t + timedelta(hours=2 if transition(3)<=t<transition(10) else 1)).date().isoformat()


def temperature(raw):
    try:
        value = float(str(raw).replace(',', '.'))
        return value if -0.5 <= value <= 35 else None
    except ValueError:
        return None


def sample(r):
    def count(k):
        n = r.get(k+'Count')
        return None if n is None else (r.get(k+'Prefix') or '').replace('=', '') + str(n)
    return dict(sampleDate=local_date(r['takenAt']) if r.get('takenAt') else None,
                takenAt=r.get('takenAt'), temperature=temperature(r.get('waterTemp')),
                quality=r.get('sampleAssessIdText'), algae=r.get('algalIdText'),
                eColi=count('escherichiaColi'), enterococci=count('intestinalEnterococci'),
                complete=r.get('sampleComplete'))


def site(code):
    uid = 'SE0A2149700000'+code
    with urllib.request.urlopen(API+'/'+uid, timeout=7) as f:
        d = json.load(f)
    b = d['bathingWater']
    if b['id'] != uid or b['municipality']['id'] != 1497:
        raise ValueError('Fel badplats')
    pos = b['samplingPointPosition']
    history = sorted([sample(r) for r in d['results'] if r.get('takenAt')],
                     key=lambda r:r['takenAt'], reverse=True)
    classes = (d.get('profile') or {}).get('lastFourClassifications') or []
    latest = max(classes, key=lambda c:c['year'], default={})
    advice = d['adviceAgainstBathing']
    if not isinstance(advice, list):
        raise ValueError('Okänd avrådansstatus')
    warning = ' | '.join('Avrådan från bad · ' + ' '.join(str(a.get(k) or '') for k in
                           ('startsAt','typeIdText','description')).strip() for a in advice)
    return dict(id=uid, name=b['name'], lat=float(pos['latitude']), lon=float(pos['longitude']),
                url=BASE+'/'+SITES[code]+'.html', fetchedAt=now(),
                advisory=warning or None, advisories=advice,
                abnormalSituations=d.get('abnormalSituations'),
                classification=latest.get('qualityClassIdText'), classificationYear=latest.get('year'),
                classifications=classes, history=history, **(history[0] if history else sample({})))


def sensor(key):
    name, slug = SENSORS[key]
    with urllib.request.urlopen('https://portal.loggamera.se/PublicViews/OverviewInside',
                                data=('id='+str(key)).encode(), timeout=7) as f:
        page = f.read().decode()
    if '/'+slug+'-' not in page.lower() or 'Badtemperatur' not in page:
        raise ValueError('Okänd mätvy')
    match = re.search(r'display-value">\s*(-?[\d.,]+)\s*°C', page)
    value = temperature(match[1]) if match else None
    return dict(name=name, temperature=value, observedAt=None, fetchedAt=now(), url=ENERGI,
                note='Mättid saknas' if value is not None else 'Mätvärde saknas eller utanför rimligt intervall')


def fetch_baths():
    data = dict(source=BASE+'.html', sites=[], sensors=[], errors=[])
    with ThreadPoolExecutor(max_workers=4) as pool:
        jobs = [(kind,k,pool.submit(fn,k)) for kind,fn,keys in
                [('sites',site,SITES),('sensors',sensor,SENSORS)] for k in keys]
        for kind,k,future in jobs:
            try:
                entry = future.result()
                data[kind].append(entry)
                if kind=='sensors' and entry['temperature'] is None:
                    data['errors'].append(entry['name']+' · '+entry['note'])
            except Exception as exc:
                data['errors'].append(f'{kind} {k} · {exc}')
    data['updatedAt'] = now()
    return data


if __name__ == '__main__':
    data = fetch_baths()
    print(data['updatedAt'], data['errors'], data['sensors'])
    for item in data['sites']:
        print(*(item[k] for k in ['name','sampleDate','temperature','quality','advisory','classification']))
    if not data['sites']:
        raise SystemExit('Inga HaV-data. Befintlig fil lämnas kvar.')
    path = Path(__file__).with_suffix('.json')
    tmp = path.with_suffix('.json.tmp')
    tmp.write_text(json.dumps(data,ensure_ascii=False,indent=2,allow_nan=False),encoding='utf-8')
    tmp.replace(path)
