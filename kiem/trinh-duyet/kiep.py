# một vòng sang kiếp thật trong trình duyệt
import asyncio,json,sys
import os;GOC=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/tk',exist_ok=True)
from playwright.async_api import async_playwright
W,H,nap,mu=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); c=await b.new_context(viewport={'width':W,'height':H}); pg=await c.new_page(); L=[]
        pg.on('pageerror',lambda e:L.append((e.stack or str(e))[:300]))
        await pg.route('**/*',lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
        await pg.add_init_script("if(!sessionStorage.nap){sessionStorage.nap=1;localStorage.setItem('tk2_1',%s);localStorage.setItem('tk2_o','1')}"%json.dumps(open(nap).read()))
        await pg.goto('http://127.0.0.1:8124/index.html'); await pg.wait_for_timeout(1500); n=0
        async def bam(chu):
            return await pg.evaluate("""(t)=>{const a=[...document.querySelectorAll('#to:not([hidden]) button,#app button,#app [data-a]')].filter(e=>e.offsetParent&&!e.disabled);const e=a.find(e=>new RegExp(t).test(e.innerText));if(!e)return 0;e.scrollIntoView({block:'center'});e.click();return e.innerText.slice(0,60)}""",chu)
        async def anh(t):
            nonlocal n; await pg.wait_for_timeout(1300); await pg.screenshot(path=f'/tmp/tk/kp{n}.png'); n+=1; print(t,'|',(await pg.inner_text('#app'))[:160].replace('\n',' / '))
        await pg.evaluate("""()=>{const S=__tk.S(),L=S.L;S.canh=null;S.hang=[];if(S.opt.god)S.opt.god.bat=0;const t=TKW.T(),p=t.ng.filter(p=>!p.q&&p.tu>=18);L.menh=1;L.r=3;L.tuoi=214;p[3].qh=90;L.lu=[p[3].id];TKDK.su('phan',p[6]);if(L.tgs[1]&&L.tg===1){}L.lyDo='chết dưới tay '+p[5].ten;TKG.khep();let k=0;while(S.canh&&S.canh.k!=='het'&&k++<30)TKG.tiep();__tk.ve()}""")
        await anh('hết'); print(await bam('Sang kiếp sau')); await anh('cầu'); print(await bam({'do':'Đổ xuống','nghich':'ngược cầu','uong':'Uống cạn','nhap':'Nhấp'}[mu])); await anh('sau cầu')
        x=await bam('Rẽ sang|Về nhà cũ'); 
        if x: print(x); await anh('tựa')
        print(await bam('Vào kiếp|Mở mắt')); await anh('vào')
        if mu!='nghich': print(await bam('Bước lên đài')); await anh('đầu đời')
        for i in range(60):
            k=await pg.evaluate("()=>{const S=__tk.S();return S.canh?S.canh.k:'ban'}")
            if k=='ban': break
            await pg.evaluate("""()=>{const S=__tk.S(),c=S.canh;if(c.k==='thi')TKG.thi('kiem');else if(c.k==='tp')TKG.chonTp(c.ds.slice(0,c.n));else if(c.k==='chon'){const l=c.lua.find(x=>!x[4]);TKG[l[2]](...(l[3]||[]))}else if(c.k==='tran'){TKG.tuDanh();TKG.xongTran()}else TKG.tiep();if(S.L&&S.L.nm&&S.L.nm.b>2)S.L.nm.xong=1;__tk.ve()}"""); await pg.wait_for_timeout(120)
            if i==2: await anh('mở đầu')
        await anh('bản đồ'); await pg.evaluate("()=>{const b=document.createElement('button');b.dataset.a='moTo|dongkiep';document.querySelector('#app').appendChild(b);b.click();b.remove()}"); await anh('dòng kiếp')
        await pg.reload(); await pg.wait_for_timeout(1500); await anh('tải lại'); print('LỖI',L); await b.close()
asyncio.run(main())
