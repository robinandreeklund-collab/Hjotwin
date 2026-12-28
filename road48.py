from pathlib import Path
src=Path('road44.py').read_text(encoding="utf-8-sig")
for a,b in [('street44','street48'),('street27','street47'),('<48)','<136)'),('>16)','>65)'),('207.42','141'),('0,16,1','0,65,1'),('0,48,-1','0,136,-1'),('223','155.65'),('arange(16,49)','arange(64,138)'),('arange(207,225)','arange(131,158)')]:src=src.replace(a,b)
exec(src)

