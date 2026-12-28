import asyncio,json,sys
import os;GOC=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/tk',exist_ok=True)
from playwright.async_api import async_playwright
W,H,nap=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
import os,glob,zlib
CO={k:sorted(glob.glob(GOC+'/game/img/'+k+'[0-9]*.webp')) for k in ('lf','lm','hhf','cpf','cpm','hhm','pf','pm')}
async def thay(r):
    u=r.request.url
    if '127.0.0.1' not in u: return await r.abort()
    if '/img/' in u and u.endswith('.webp'):
        n=u.split('/')[-1]; f=GOC+'/game/img/'+n
        if not os.path.exists(f):
            k=''.join(c for c in n[:-5] if not c.isdigit()); a=[x for x in CO.get(k) or CO['lf'] if '_m' not in x] or CO['lf']; return await r.fulfill(path=a[zlib.crc32(n.encode())%len(a)])
    await r.continue_()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); c=await b.new_context(viewport={'width':W,'height':H},has_touch=True,device_scale_factor=2); pg=await c.new_page(); L=[]
        pg.on('response',lambda r: r.status>=400 and L.append(r.url[-40:])); pg.on('pageerror',lambda e:L.append(str(e)[:300]))
        await pg.route('**/*',lambda r: thay(r))
        await pg.add_init_script("if(!sessionStorage.nap){sessionStorage.nap=1;localStorage.setItem('tk2_1',%s);localStorage.setItem('tk2_o','1')}"%json.dumps(open(nap).read()))
        await pg.goto('http://127.0.0.1:8124/index.html'); await pg.wait_for_timeout(1500)
        await pg.evaluate("""()=>{const S=__tk.S();S.canh=null;S.hang=[];if(S.opt.god)S.opt.god.bat=0;const t=TKW.T();const a=t.noi.filter(q=>['thon','tran','thanh'].includes(q.k)&&!q.mat);let m=null,mx=-1;a.forEach(n=>{const d=a.filter(x=>Math.hypot(x.x-n.x,x.y-n.y)<220).length;if(d>mx){mx=d;m=n}});t.x=m.x;t.y=m.y;TKW.nhin();TKW.moMu(t,t.x,t.y,420);TKLKH.lk();for(let i=0;i<4;i++)TKLKH.bu();__tk.ve()}""")
        await pg.evaluate("()=>{const b=document.createElement('button');b.dataset.a='veTa';document.querySelector('#app').appendChild(b);b.click();b.remove()}")
        await pg.wait_for_timeout(9000); await pg.screenshot(path='/tmp/tk/lk0.png')
        ds=await pg.evaluate("""()=>TKDI.ds().filter(v=>v.ng&&v.o.isConnected).map(v=>{const r=v.o.querySelector('em .ava').getBoundingClientRect(),p=TKW.ngId(v.ng),t=TKW.T(),m=/matrix\\(([^)]+)\\)/.exec(getComputedStyle(v.o).transform)[1].split(',').map(Number);return [v.ng,p.ten,Math.round(r.left+r.width/2),Math.round(r.top+r.height/2),TKLKH.co(p),Math.round(Math.hypot(m[4]-t.x,m[5]-t.y))]})""")
        print('người thật trên đường',len(ds),ds,'tầm',await pg.evaluate('TKW.tam()'))
        gan=[d for d in ds if 20<d[2]<W-60 and 120<d[3]<H-220 and d[4]=='lk']
        gan.sort(key=lambda d:abs(d[5]-90))
        if gan:
            d=gan[0]; q=await pg.evaluate("(id)=>{const v=TKDI.ds().find(v=>v.ng===id);v.a1.pause();v.a2.pause();const r=v.o.querySelector('em .ava').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}",d[0])
            print('trúng',await pg.evaluate('(q)=>document.elementsFromPoint(q[0],q[1]).slice(0,5).map(e=>e.tagName+"."+(e.className.baseVal??e.className))',q),q); print(await pg.evaluate('''(id)=>{const v=TKDI.ds().find(v=>v.ng===id),e=v.o.querySelector('em .ava'),r=e.getBoundingClientRect(),c=getComputedStyle(e),o=getComputedStyle(v.o);return {het:v.het,con:v.o.isConnected,w:r.width,x:r.left,vis:c.visibility,op:o.opacity,pe:o.pointerEvents,bg:c.backgroundImage.slice(0,40),dv:e.dataset.v,disp:getComputedStyle(v.o.parentNode).display,k:o.getPropertyValue('--k'),pr:v.a1.playState,t:v.a1.currentTime}}''',d[0])); await pg.screenshot(path='/tmp/tk/lk1b.png'); await pg.mouse.click(q[0],q[1]); await pg.wait_for_timeout(1800); await pg.screenshot(path='/tmp/tk/lk1.png')
            print('sau chạm',await pg.evaluate("()=>{const c=__tk.S().canh,e=document.querySelector('#to');return c?c.vi+' | '+c.txt.slice(0,90):e&&!e.hidden?e.innerText.slice(0,160):''}"))
        # cho 3 người về ở cùng rồi xem Nhân mạch và bảng người
        await pg.evaluate("""()=>{const S=__tk.S();S.canh=null;S.hang=[];const t=TKW.T();const a=t.ng.filter(p=>!p.chet&&!p.q&&!p.phe&&!p.chu&&p.tu>=18&&p.tu<40).slice(0,4);a.slice(0,3).forEach(p=>{p.qh=80;TKW.f.lkMoi(p.id)});S.canh=null;S.hang=[];TKLKH.lk().so.unshift([32,'Đấu với '+a[0].ten+' trong sân, ngộ ra đôi chút']);window.__nx=a[0].id;window.__ny=t.ng.find(p=>p.lk&&!TKLKH.oCung(p.id)).id;__tk.ve()}""")
        async def mo(k,f):
            await pg.evaluate("(k)=>{const b=document.createElement('button');b.dataset.a='moTo|'+k;document.querySelector('#app').appendChild(b);b.click();b.remove()}",k); await pg.wait_for_timeout(900); await pg.screenshot(path='/tmp/tk/%s.png'%f)
        await mo('nguoi','lk2'); await mo('ng|'+await pg.evaluate('__nx'),'lk3')
        await pg.evaluate("()=>{const p=TKW.ngId(__ny),n=TKW.noiDay()||TKW.T().noi[0];p.o=n.id}"); await mo('ng|'+await pg.evaluate('__ny'),'lk4')
        print('LỖI',L); await b.close()
asyncio.run(main())
