exec(open('refs23.py',encoding='utf-8-sig').read().split('urls=')[0])
import re
page=subprocess.check_output(['curl.exe','-fsSL','https://www.kanslahjo.se/']).decode('utf8')
urls=list(dict.fromkeys(['7fecf3_d541eb0caf334fa9a21f2e749bf3d130~mv2.jpg']+re.findall('media/([a-z0-9_]+~mv2[.](?:jpg|jpeg))',page)))[:26]
print(len(urls))
out=Image.new('RGB',(960,860))
def fetch(t):
 i,url=t
 try:
  a=Image.open(io.BytesIO(subprocess.check_output(['curl.exe','-fsSL','--max-time','8','https://static.wixstatic.com/media/'+url+'/v1/fill/w_185,h_142,al_c,q_75/pic.jpg'])));out.paste(a,(190*(i%5),143*(i//5)))
 except Exception:pass
with f.ThreadPoolExecutor(5)as pool:list(pool.map(fetch,enumerate(urls)))
out.save('geodata16/kansla23.png')
