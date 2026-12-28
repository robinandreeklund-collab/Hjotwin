from pathlib import Path
src=Path('road44.py').read_text(encoding="utf-8-sig")
for a,b in [('street44','street47'),('street27','street45'),('<48)','<110)'),('>16)','>103)'),('207.42','154.25'),('0,16,1','0,103,1'),('0,48,-1','0,110,-1'),('223','205.83'),('arange(16,49)','arange(97,121)'),('arange(207,225)','arange(153,208)')]:src=src.replace(a,b)
exec(src)
