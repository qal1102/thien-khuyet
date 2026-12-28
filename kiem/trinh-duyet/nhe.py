# đo nặng nhẹ: máy chậm 6 lần. python3 nhe.py save [cổng]
import asyncio,json,sys,os,glob,zlib
import os;GOC=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/tk',exist_ok=True)
from playwright.async_api import async_playwright
nap=sys.argv[1]; cong=sys.argv[2] if len(sys.argv)>2 else '8124'; HS=float(sys.argv[3]) if len(sys.argv)>3 else 6
G=GOC+'/game/img/'
async def thay(r):
    u=r.request.url
    if '127.0.0.1' not in u: return await r.abort()
    if '/img/' in u and u.endswith('.webp') and not os.path.exists(G+u.split('/')[-1]): return await r.fulfill(path=G+'lf000.webp')
    await r.continue_()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); c=await b.new_context(viewport={'width':390,'height':844},has_touch=True,device_scale_factor=2); pg=await c.new_page(); L=[]
        pg.on('pageerror',lambda e:L.append(str(e)[:300])); tong=[0,0]
        async def rs(r):
            try: n=len(await r.body()); tong[0]+=n; tong[1]+=1
            except Exception: pass
        await pg.route('**/*',thay)
        await pg.add_init_script("if(!sessionStorage.nap){sessionStorage.nap=1;localStorage.setItem('tk2_1',%s);localStorage.setItem('tk2_o','1')}"%json.dumps(open(nap).read()))
        s=await c.new_cdp_session(pg); await s.send('Emulation.setCPUThrottlingRate',{'rate':HS})
        await s.send('Network.enable'); await s.send('Network.emulateNetworkConditions',{'offline':False,'latency':60,'downloadThroughput':1.2e6,'uploadThroughput':4e5}); await s.send('Network.setCacheDisabled',{'cacheDisabled':True})
        await pg.goto('http://127.0.0.1:%s/index.html'%cong,wait_until='commit',timeout=90000)
        await pg.wait_for_function("()=>window.__tk&&!document.querySelector('#dangmo')",timeout=90000)
        t=await pg.evaluate("()=>{const e=performance.getEntriesByType('resource'),j=e.filter(x=>/\\.js/.test(x.name));return {hien:Math.round(performance.now()),js:j.length,jsKB:Math.round(j.reduce((a,x)=>a+x.encodedBodySize,0)/1024),tatca:e.length}}"); print('MỞ GAME',t)
        await pg.evaluate("()=>{const S=__tk.S();S.canh=null;S.hang=[];if(S.opt.god)S.opt.god.bat=0;__tk.ve()}")
        await pg.evaluate("()=>{const b=document.createElement('button');b.dataset.a='veTa';document.querySelector('#app').appendChild(b);b.click();b.remove()}"); await pg.wait_for_timeout(5000)
        r=await pg.evaluate("""async()=>{const ra={};const cho=ms=>new Promise(r=>setTimeout(r,ms));const khung=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));
          const S=()=>__tk.S();const bam=async(ten,a,n)=>{const x=[];for(let i=0;i<(n||3);i++){S().canh=null;S().hang=[];const b=document.createElement('button');b.dataset.a=a;document.querySelector('#app').appendChild(b);const t0=performance.now();b.click();const t1=performance.now();await khung();x.push([Math.round(t1-t0),Math.round(performance.now()-t0)]);b.remove();await cho(900)}ra[ten]=x.map(q=>q.join('/')).join(' ')};
          await bam('vẽ lại bản đồ','veTa');await bam('mở Túi đồ','moTo|tui');await bam('mở Nhân mạch','moTo|nguoi');await bam('mở Công pháp','moTo|phap');await bam('mở Thế cục','moTo|thecuc');await bam('mở Thêm','moTo|them');
          const t0=performance.now();__tk.luu&&__tk.luu();ra.luu=Math.round(performance.now()-t0);
          const t1=performance.now();const j=JSON.stringify(S());ra.json=Math.round(performance.now()-t1)+'ms '+Math.round(j.length/1024)+'KB';
          const q=[];for(let i=0;i<4;i++){S().canh=null;S().hang=[];S().L.menh=6;const a=performance.now();TKW.qua(6,1);q.push(Math.round(performance.now()-a))}ra['trôi 6 tháng']=q.join(' ');
          const g=[];for(let i=0;i<4;i++){S().canh=null;S().hang=[];S().L.menh=6;const a=performance.now();TKG.luot(1);g.push(Math.round(performance.now()-a))}ra['qua một lượt']=g.join(' ');
          let n=0,t=performance.now();S().canh=null;S().hang=[];await new Promise(r=>{const f=()=>{n++;performance.now()-t<3000?requestAnimationFrame(f):r()};requestAnimationFrame(f)});ra['khung hình mỗi giây']=Math.round(n/3);return ra}""")
        for k in r: print(' ',k,r[k])
        print('LỖI',L); await b.close()
asyncio.run(main())
