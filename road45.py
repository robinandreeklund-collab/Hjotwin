from pathlib import Path
src=Path('road44.py').read_text(encoding="utf-8-sig")
for a,b in [('street44','street45'),('street27','street44'),('<48)','<109.5)'),('>16)','>48)'),('207.42','205.83'),('0,16,1','0,48,1'),('0,48,-1','0,109.5,-1'),('arange(16,49)','arange(48,111)'),('arange(207,225)','arange(205,225)')]:src=src.replace(a,b)
exec(src)
