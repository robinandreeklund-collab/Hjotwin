exec(open('refs23.py',encoding='utf-8-sig').read().split('urls=')[0])
import re
page=subprocess.check_output(['curl.exe','-fsSL','https://www.wennergrens.se/rohska-huset']).decode('utf8')
urls=list(dict.fromkeys(re.findall(r'data-image="([^"]+)',page)))[:3]
def fetch(t):
 i,url=t
 try:
  a=Image.open(io.BytesIO(subprocess.check_output(['curl.exe','-fsSL','--max-time','15',url+'?format=1500w'])));a.thumbnail((950,705));a.save('geodata16/rohss%d.png'%i)
 except Exception as e:print(e)
with f.ThreadPoolExecutor(4)as pool:list(pool.map(fetch,enumerate(urls)))
