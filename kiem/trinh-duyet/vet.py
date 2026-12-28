# việc gì tốn máy khi bản đồ đứng yên. python3 vet.py save [js chạy trước]
import asyncio,json,sys,os,collections
import os;GOC=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/tk',exist_ok=True)
from playwright.async_api import async_playwright
nap=sys.argv[1]; js=sys.argv[2] if len(sys.argv)>2 else ''; G=GOC+'/game/img/'
async def thay(r):
    u=r.request.url
    if '127.0.0.1' not in u: return await r.abort()
    if '/img/' in u and u.endswith('.webp') and not os.path.exists(G+u.split('/')[-1]): return await r.fulfill(path=G+'lf000.webp')
    await r.continue_()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); c=await b.new_context(viewport={'width':390,'height':844},has_touch=True,device_scale_factor=2); pg=await c.new_page()
        await pg.route('**/*',thay)
        await pg.add_init_script("if(!sessionStorage.nap){sessionStorage.nap=1;localStorage.setItem('tk2_1',%s);localStorage.setItem('tk2_o','1')}"%json.dumps(open(nap).read()))
        s=await c.new_cdp_session(pg); await s.send('Performance.enable'); await s.send('LayerTree.enable'); lay=[0]; s.on('LayerTree.layerTreeDidChange',lambda e: lay.__setitem__(0,len(e.get('layers') or []) or lay[0]))
        await pg.goto('http://127.0.0.1:8124/index.html'); await pg.wait_for_timeout(2000)
        await pg.evaluate("()=>{const S=__tk.S();S.canh=null;S.hang=[];if(S.opt.god)S.opt.god.bat=0;__tk.ve()}"); await pg.evaluate("()=>{const b=document.createElement('button');b.dataset.a='veTa';document.querySelector('#app').appendChild(b);b.click();b.remove()}"); await pg.wait_for_timeout(5000)
        if js: await pg.evaluate(js); await pg.wait_for_timeout(1500)
        print('hoạt ảnh',await pg.evaluate("()=>{const d={};document.getAnimations().forEach(a=>{const e=a.effect.target,k=(a.animationName||'js')+' '+(e.tagName+'.'+(e.className.baseVal??e.className)).slice(0,24)+' '+a.playState;d[k]=(d[k]||0)+1});return d}")); ev=[]; s.on('Tracing.dataCollected',lambda e: ev.extend(e['value'])); xong=asyncio.Event(); s.on('Tracing.tracingComplete',lambda e:xong.set())
        async def m(): return {x['name']:x['value'] for x in (await s.send('Performance.getMetrics'))['metrics']}
        a=await m(); await s.send('Tracing.start',{'categories':'devtools.timeline,disabled-by-default-devtools.timeline','transferMode':'ReportEvents'}); await pg.wait_for_timeout(4000); await s.send('Tracing.end'); await xong.wait(); z=await m()
        d=collections.Counter(); n=collections.Counter()
        for e in ev:
            if e.get('ph')=='X': d[e['name']]+=e.get('dur',0)/1000; n[e['name']]+=1
        print('bận %.1f%%'%(100*(z['TaskDuration']-a['TaskDuration'])/(z['Timestamp']-a['Timestamp']))); print(' '.join('%s:%dms/%d'%(k,v,n[k]) for k,v in d.most_common(16))); await b.close()
asyncio.run(main())
