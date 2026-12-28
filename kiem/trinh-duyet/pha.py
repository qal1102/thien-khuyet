import sys,asyncio,json,os,random
import os;GOC=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('/tmp/tk',exist_ok=True)
from playwright.async_api import async_playwright
MODE=sys.argv[1];SEED=int(sys.argv[2]);N=int(sys.argv[3]);NAP=sys.argv[4] if len(sys.argv)>4 else None
random.seed(SEED)
SVG='<svg xmlns="http://www.w3.org/2000/svg" width="60" height="80"><rect width="60" height="80" fill="#456"/></svg>'
STEP=r'''
([r,dup,cam])=>{const B=window.__b||(window.__b={dem:{},vet:[]});const T=window.__tk;if(!T)return {hong:'không có __tk'};
 const re=new RegExp(cam);const ds=[...document.querySelectorAll('[data-a]')].filter(e=>!e.disabled&&e.offsetParent!==null&&!e.closest('[inert]')&&!re.test(e.dataset.a));
 const S=T.S();if(!ds.length)return {k:S.canh&&S.canh.k,n:0,tx:document.body.innerText.slice(0,120)};
 const w=ds.map(e=>{const c=e.dataset.a.split('|').slice(0,2).join('|').replace(/[pn]\d+/g,'#');return [e,c,1/(1+(B.dem[c]||0))]});let t=w.reduce((a,b)=>a+b[2],0)*r,x=w[0];for(const q of w){t-=q[2];if(t<=0){x=q;break}}
 B.dem[x[1]]=(B.dem[x[1]]||0)+1;const nh=x[0].dataset.a+' «'+x[0].innerText.replace(/\s+/g,' ').slice(0,50)+'»';
 x[0].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));for(let i=0;i<dup;i++){x[0].click()} if(dup>1&&ds.length>1){const y=ds[Math.floor(r*1000)%ds.length];y.click()}
 const m=document.body.innerText.match(/.{0,50}(undefined|NaN|\[object|Infinity|\bnull\b|\$\{).{0,40}/);const L=S.L;
 return {k:S.canh&&S.canh.k,n:ds.length,nh,xau:m&&m[0].replace(/\s+/g,' '),r:L&&L.r,lt:L&&L.lt,luot:L&&L.luot,ten:L&&L.ten}}
'''
SO=['1e30','-5','abc','999999999999999999999','0','','3 tỷ','1,5tr','<b>x</b>','NaN','Infinity','-0','😀','٣','1.2.3.4']
CHEAT=r'''([i,v])=>{const e=[...document.querySelectorAll('input[data-so],input[data-mon],input[data-god],input[data-tg],input[type=text],input[type=range]')].filter(x=>x.offsetParent);if(!e.length)return null;const x=e[Math.floor(i*e.length)];x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}));return (x.dataset.so||x.dataset.mon||x.dataset.god||x.id||'?')+'='+v}'''
CAM=r'xoaThat|taiVe|chepSave|xuat' if MODE!='cheat' and not NAP else r'xoa|taiVe|chepSave|xuat|boKiep|oLuu|sangKiep|taoMoi|veNgoai|phucHoi|moc'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        cx=await b.new_context(viewport={'width':390,'height':844});loi={};vet=[]
        def them(k,e): 
            k=k[:420]; loi.setdefault(k,[0,list(vet[-5:])]); loi[k][0]+=1
        async def rt(r):
            u=r.request.url;f=GOC+'/game/'+u.split('/',3)[3].split('?')[0]
            if '/img/' in u and not os.path.exists(f): await r.fulfill(status=200,content_type='image/svg+xml',body=SVG)
            elif '127.0.0.1' not in u: await r.abort()
            else: await r.continue_()
        await cx.route('**/*',rt)
        def gan(pg):
            pg.on('pageerror',lambda e:them('JS '+(e.stack or str(e)),0))
            pg.on('console',lambda m:them('console '+m.text,0) if m.type=='error' and 'ERR_FAILED' not in m.text else None)
            pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        U='http://127.0.0.1:8124/index.html'
        pg=await cx.new_page();gan(pg)
        if MODE=='hetcho': await pg.add_init_script("Storage.prototype.setItem=function(){throw new DOMException('đầy','QuotaExceededError')}")
        if MODE=='camluu': await pg.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new DOMException('cấm','SecurityError')}});Object.defineProperty(window,'indexedDB',{get(){throw new DOMException('cấm','SecurityError')}})")
        await pg.goto(U);await pg.wait_for_timeout(600)
        if NAP:
            await pg.evaluate("t=>{localStorage.clear();localStorage.setItem('tk2_1',t);localStorage.setItem('tk2_o','1')}",open(NAP).read());await pg.reload();await pg.wait_for_timeout(700)
        ps=[pg]
        if NAP: print(await pg.evaluate("()=>{const S=__tk.S();return ['nạp',S&&S.L&&S.L.ten,S&&S.canh&&S.canh.k,[...document.querySelectorAll('[data-a]')].map(e=>e.dataset.a).slice(0,14)]}"))
        if MODE=='haitab':
            q=await cx.new_page();gan(q);await q.goto(U);await q.wait_for_timeout(500);ps.append(q)
        treo=0;tk={'nap':0,'mat':[],'xau':{}}
        for i in range(N):
            g=ps[i%len(ps)] if MODE!='haitab' or random.random()<.5 else random.choice(ps)
            dup=1
            if MODE=='dup': dup=random.choice([1,2,3,5])
            try: r=await asyncio.wait_for(g.evaluate(STEP,[random.random(),dup,CAM]),8)
            except Exception as e:
                them('TREO/VỠ '+str(e)[:200],0);
                try: await g.reload();await g.wait_for_timeout(600)
                except Exception: pass
                continue
            if r.get('nh'): vet.append(f"{i}:{r['k']}|{r['nh']}")
            if r.get('xau'): tk['xau'].setdefault(r['xau'],vet[-3:])
            if r.get('n')==0:
                treo+=1
                if treo>80: them('KHÔNG CÒN NÚT '+str(r),0);treo=0;await g.reload();await g.wait_for_timeout(600)
            else: treo=0
            await g.wait_for_timeout(random.choice([5,15,40,90]))
            if MODE=='cheat' and random.random()<.35:
                if random.random()<.3: await g.evaluate("(k)=>{const a=document.querySelector('#app')||document.body;for(const d of ['moTo|cheat','muCheat|'+k]){const b=document.createElement('button');b.dataset.a=d;a.appendChild(b);b.click();b.remove()}}",random.choice(['tien','so','bao','phap','doi','gioi','nguoi','god']))
                x=await g.evaluate(CHEAT,[random.random(),random.choice(SO)])
                if x: vet.append(f"{i}:GÕ {x}")
            if MODE=='tailai' and random.random()<.14:
                t=await g.evaluate("()=>{const S=__tk.S(),L=S.L;return L?[L.ten,L.r,L.t,Math.round(L.lt),L.luot,S.canh&&S.canh.k,S.hang.length]:null}")
                await g.reload();await g.wait_for_timeout(450);tk['nap']+=1
                s=await g.evaluate("()=>{const S=__tk&&__tk.S(),L=S&&S.L;return L?[L.ten,L.r,L.t,Math.round(L.lt),L.luot,S.canh&&S.canh.k,S.hang.length]:null}")
                if t and s!=t: tk['mat'].append([t,s,vet[-1:]])
        cl=await ps[0].evaluate("()=>{const S=__tk.S(),L=S.L;return [S.canh&&S.canh.k,L&&L.r,L&&L.luot,JSON.stringify(S).length,document.body.innerText.slice(0,80)]}")
        await ps[0].screenshot(path=f'/tmp/pha_{MODE}_{SEED}.png')
        print(f'== {MODE} {SEED}: {N} bước, tải lại {tk["nap"]}, lệch sau tải {len(tk["mat"])}',cl)
        for x in tk['mat'][:6]: print('  LỆCH',x)
        for k,v in list(tk['xau'].items())[:8]: print('  CHỮ',k,'<=',v)
        for k,v in list(loi.items())[:10]: print('  LỖI',v[0],k.replace('\n',' ')[:420],'\n      <=',v[1])
        await b.close()
asyncio.run(main())
