"""Run with a Playwright Chromium installation. Use --check for a read-only comparison."""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'public'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-zygote','--disable-gpu','--disable-breakpad','--disable-features=FontationsFontBackend,UseSkiaRenderer','--disable-dev-shm-usage'])
    page=browser.new_page()
    page.goto((root/'components/maps/index.html').as_uri())
    items=page.evaluate("""()=>Array.from(document.querySelectorAll('.item'),el=>{
      const source=el.querySelector('svg'),out=source.cloneNode(true)
      const nodes=source.querySelectorAll('*')
      out.querySelectorAll('*').forEach((node,i)=>{
        if(node.matches('text,rect,circle')){
          const style=getComputedStyle(nodes[i])
          for(const attr of ['fill','stroke','stroke-width','rx'])if(attr!=='rx'||node.matches('rect'))node.setAttribute(attr,style.getPropertyValue(attr))
        }
        for(const key of ['tabindex','role','data-focus'])node.removeAttribute(key)
      })
      out.setAttribute('font-family','system-ui,sans-serif')
      return [el.querySelector('a').href.split('/').pop(),out.outerHTML]
    })""")
    assert len(items)==19
    import re
    card=page.evaluate("""()=>GuideMap.spot({name:'黄山风景区',subtitle:'登山图 ›',x:587,y:311,w:220,h:72,font:24,small:19,scene:1})""")
    for season in ('spring','summer','autumn','winter'):
        f=root/'guide/huangshan/overview'/(season+'.svg')
        svg,count=re.subn(r'<!-- spot:start -->.*?<!-- spot:end -->','<!-- spot:start --><g data-place="spot">'+card+'</g><!-- spot:end -->',f.read_text(),flags=re.S)
        assert count==1,f
        if '--check' in sys.argv:
            assert svg==f.read_text(),f
        else:
            f.write_text(svg)
    for name,svg in items:
        import re,base64
        def embed(m):
            local=root/'assets'/m[1]
            return 'href="data:image/svg+xml;base64,'+base64.b64encode(local.read_bytes()).decode()+'"'
        svg=re.sub(r'href="../../assets/([^"]+)"',embed,svg)
        f=root/'assets/maps'/name
        if '--check' in sys.argv:
            assert f.read_text()==svg,name
        else:
            f.write_text(svg)
    browser.close()

