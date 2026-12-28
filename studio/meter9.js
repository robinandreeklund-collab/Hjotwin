const diag9=new URLSearchParams(location.search).has('profil')
const gl9=r.getContext(),gpu9=gl9.getExtension('WEBGL_debug_renderer_info')
const label9=gpu9?gl9.getParameter(gpu9.UNMASKED_RENDERER_WEBGL):'WebGL2'
const perf9=document.createElement('div')
if(diag9){
 perf9.style.cssText='position:fixed;left:8px;top:145px;background:#071e2be8;color:#fff;padding:7px;max-width:90vw;font:12px monospace;white-space:pre-line;pointer-events:none;z-index:5'
 document.body.append(perf9)
}
const meter9={start:0,last:0,render:0,update:0,frames:0,peak:0}
r.info.autoReset=false
function tick9(start,submit){
 const now=performance.now(),m=meter9
 if(!m.start)m.start=start
 m.render+=now-submit;m.update+=submit-start;m.frames++
 const span=now-m.start
 if(span>1150){
 const fps=1000*m.frames/span,stats=r.info.render
 $('fps').textContent=fps.toFixed(1)+(backup9?' FPS · reservtakt · ':' FPS · ')+canvas.width+' × '+canvas.height
 if(diag9)perf9.innerText=[label9,backup9?'Reservtakt · renderade bildrutor':'Bildsynk · renderade bildrutor',document.visibilityState+' · '+document.hasFocus()+' · '+$('fps').textContent,'Uppdatering '+(m.update/m.frames).toFixed(1)+' ms · ritning '+(m.render/m.frames).toFixed(1)+' ms · intervall '+(span/m.frames).toFixed(1)+' ms',stats.calls+' anrop · '+stats.triangles.toLocaleString('sv-SE')+' trianglar'].join('\n')
 m.start=now;m.frames=0;m.render=m.update=0
 }
}
