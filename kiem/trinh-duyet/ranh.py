# máy bận bao nhiêu khi không làm gì: bản đồ, một cảnh, một bảng; và khi kéo bản đồ
import asyncio,json,sys,os
import os;GOC=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/tk',exist_ok=True)
from playwright.async_api import async_playwright
nap=sys.argv[1]; cong=sys.argv[2] if len(sys.argv)>2 else '8124'; G=GOC+'/game/img/'
async def thay(r):
    u=r.request.url
    if '127.0.0.1' not in u: return await r.abort()
    if '/img/' in u and u.endswith('.webp') and not os.path.exists(G+u.split('/')[-1]): return await r.fulfill(path=G+'lf000.webp')
    await r.continue_()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); c=await b.new_context(viewport={'width':390,'height':844},has_touch=True,device_scale_factor=2); pg=await c.new_page(); L=[]
        pg.on('pageerror',lambda e:L.append((e.stack or str(e))[:400]))
        await pg.route('**/*',thay)
        await pg.add_init_script("if(!sessionStorage.nap){sessionStorage.nap=1;localStorage.setItem('tk2_1',%s);localStorage.setItem('tk2_o','1')}"%json.dumps(open(nap).read()))
        s=await c.new_cdp_session(pg); await s.send('Performance.enable')
        await pg.goto('http://127.0.0.1:%s/index.html'%cong); await pg.wait_for_timeout(2500)
        async def do(ten,ms=5000,viec=None):
            async def m(): return {x['name']:x['value'] for x in (await s.send('Performance.getMetrics'))['metrics']}
            a=await m(); 
            if viec: await viec()
            else: await pg.wait_for_timeout(ms)
            z=await m(); t=(z['Timestamp']-a['Timestamp']); print('%-22s bận %4.1f%%  js %4.1f%%  kiểu %4.1f%%  bố cục %4.1f%%  bộ nhớ JS %dMB nút DOM %d'%(ten,100*(z['TaskDuration']-a['TaskDuration'])/t,100*(z['ScriptDuration']-a['ScriptDuration'])/t,100*(z['RecalcStyleDuration']-a['RecalcStyleDuration'])/t,100*(z['LayoutDuration']-a['LayoutDuration'])/t,z['JSHeapUsedSize']/1e6,z['Nodes']))
        bam=lambda a: pg.evaluate("(a)=>{const b=document.createElement('button');b.dataset.a=a;document.querySelector('#app').appendChild(b);b.click();b.remove()}",a)
        await do('cảnh truyện')
        await pg.evaluate("()=>{const S=__tk.S();S.canh=null;S.hang=[];if(S.opt.god)S.opt.god.bat=0;__tk.ve()}"); await bam('veTa'); await pg.wait_for_timeout(5000)
        await do('bản đồ, đứng yên')
        async def keo():
            await pg.mouse.move(200,400); await pg.mouse.down()
            for i in range(90): await pg.mouse.move(200+(i%45)*3-60,400+(i%30)*4-50); await pg.wait_for_timeout(16)
            await pg.mouse.up()
        await do('bản đồ, đang kéo',viec=keo); await pg.wait_for_timeout(600)
        await bam('moTo|nguoi'); await pg.wait_for_timeout(1500); await do('bảng Nhân mạch',4000)
        print('LỖI',L[:3]); await b.close()
asyncio.run(main())
