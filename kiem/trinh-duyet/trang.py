# chụp nhiều trang: python3 trang.py save W H trang1 trang2...  → /tmp/tk/tr_*.png và /tmp/c.png (cả trang dài)
import asyncio,json,sys,os
import os;GOC=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/tk',exist_ok=True)
from playwright.async_api import async_playwright
nap,W,H=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); G=GOC+'/game/img/'
async def thay(r):
    u=r.request.url
    if '127.0.0.1' not in u: return await r.abort()
    if '/img/' in u and u.endswith('.webp') and not os.path.exists(G+u.split('/')[-1]): return await r.fulfill(path=G+'lf000.webp')
    await r.continue_()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); c=await b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=1); pg=await c.new_page(); L=[]
        pg.on('pageerror',lambda e:L.append(str(e)[:300])); await pg.route('**/*',thay)
        await pg.add_init_script("if(!sessionStorage.nap){sessionStorage.nap=1;localStorage.setItem('tk2_1',%s);localStorage.setItem('tk2_o','1')}"%json.dumps(open(nap).read()))
        await pg.goto('http://127.0.0.1:8124/index.html'); await pg.wait_for_timeout(2000)
        await pg.evaluate("()=>{const S=__tk.S();S.canh=null;S.hang=[];if(S.opt.god)S.opt.god.bat=0;const t=TKW.T(),n=t.noi.filter(q=>q.k==='thanh'&&!q.mat).sort((a,b)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y))[0];t.x=n.x;t.y=n.y;window.__noi=n.id;window.__ng=(TKW.ngO(n).filter(p=>!p.q&&p.tu>=18)[1]||{}).id;TKW.nhin();__tk.ve()}")
        for i,k in enumerate(sys.argv[4:]):
            k=k.replace('@',await pg.evaluate('__noi')).replace('%',str(await pg.evaluate('__ng')))
            await pg.evaluate("(k)=>{const b=document.createElement('button');b.dataset.a='moTo|'+k;document.querySelector('#app').appendChild(b);b.click();b.remove()}",k); await pg.wait_for_timeout(1200); await pg.screenshot(path='/tmp/tk/tr_%d.png'%i)
            tx=await pg.evaluate("()=>{const process_a=b=>b.dataset&&b.dataset.a?'{'+b.dataset.a+'} ':'';const e=document.querySelector('#to');return e.hidden?'(đóng)':[...e.querySelectorAll('h2,h3,button,summary')].map(b=>(process_a(b)+(b.innerText||b.textContent)).replace(/\\n+/g,' · ').slice(0,90)).join('\\n   ')}"); print('==',k,'\n  ',tx)
        print('LỖI',L); await b.close()
    from PIL import Image
    n=len(sys.argv)-4; w=Image.new('RGB',(W*n,H)); [w.paste(Image.open('/tmp/tk/tr_%d.png'%i).convert('RGB'),(W*i,0)) for i in range(n)]; w.save('/tmp/c.png')
asyncio.run(main())
