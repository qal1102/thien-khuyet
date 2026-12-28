# chạm thật vào một vật trên bản đồ rồi đi tới, mở bảng, làm việc
import asyncio,json,sys
import os;GOC=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/tk',exist_ok=True)
from playwright.async_api import async_playwright
W,H,nap=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); c=await b.new_context(viewport={'width':W,'height':H},has_touch=True); pg=await c.new_page(); L=[]
        pg.on('pageerror',lambda e:L.append(str(e)[:300]))
        await pg.route('**/*',lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
        await pg.add_init_script("if(!sessionStorage.nap){sessionStorage.nap=1;localStorage.setItem('tk2_1',%s);localStorage.setItem('tk2_o','1')}"%json.dumps(open(nap).read()))
        await pg.goto('http://127.0.0.1:8124/index.html'); await pg.wait_for_timeout(1500)
        await pg.evaluate("""()=>{const S=__tk.S();S.canh=null;S.hang=[];if(S.opt.god)S.opt.god.bat=0;const t=TKW.T();const n=t.noi.find(q=>q.v===2&&q.k==='thon')||t.noi[5];t.x=n.x+60;t.y=n.y+40;TKW.nhin();TKW.moMu(t,t.x,t.y,300);__tk.ve()}""")
        await pg.evaluate("()=>{const b=document.createElement('button');b.dataset.a='veTa';document.querySelector('#app').appendChild(b);b.click();b.remove()}")
        for i in range(3):
            x=await pg.query_selector('[data-a^="choi"],[data-a="vao"],[data-a="tieptuc"]')
            await pg.wait_for_timeout(700)
        print('app',(await pg.inner_text('#app'))[:120].replace('\n',' / '))
        ds=await pg.evaluate("""()=>[...document.querySelectorAll('.vtg')].map(e=>{const r=e.getBoundingClientRect();return [e.dataset.a||e.dataset.moc||e.outerHTML.slice(0,80),Math.round(r.left),Math.round(r.top)]}).filter(r=>r[1]>30&&r[1]<innerWidth-70&&r[2]>170&&r[2]<innerHeight-300)""")
        print('vật trong tầm chạm',len(ds),ds[:4])
        ok=0
        for d in ds[:3]:
            await pg.mouse.click(d[1],d[2]-6); await pg.wait_for_timeout(350); await pg.screenshot(path='/tmp/tk/cv%d.png'%ok)
            tx=await pg.evaluate("()=>{const e=document.querySelector('#to');return e&&!e.hidden?e.innerText.slice(0,200):(document.querySelector('#app').innerText.slice(-260))}"); print('sau chạm',d[0],'=>',tx.replace('\n',' / ')[:260]); ok+=1
            await pg.wait_for_timeout(200)
        await pg.evaluate("()=>{const b=[...document.querySelectorAll('#app button')].find(b=>/Tới gần/.test(b.innerText));b&&b.click()}")
        for i in range(12):
            await pg.wait_for_timeout(800)
            t=await pg.evaluate("()=>{const e=document.querySelector('#to');return e&&!e.hidden?'TO '+e.innerText:'APP '+(__tk.S().canh?__tk.S().canh.k+' '+(__tk.S().canh.txt||'').slice(0,80):'')}")
            if t!='APP ': break
        await pg.wait_for_timeout(500); await pg.screenshot(path='/tmp/tk/cv0.png'); print('tới nơi:',t[:260].replace('\n',' / '))
        await pg.evaluate("()=>{const b=document.querySelector('#to .nut, #to button[data-a^=\"viecm\"]')||[...document.querySelectorAll('#to button')].find(b=>/viec/.test(b.dataset.a||''));b&&b.click()}"); await pg.wait_for_timeout(1500); await pg.screenshot(path='/tmp/tk/cv1.png')
        print('LỖI',L); await b.close()
asyncio.run(main())
