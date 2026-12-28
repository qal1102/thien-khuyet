// soi lãng khách: mọi chuyện, mọi hồi, mọi lựa chọn, đồng môn, bái sơn, trong nhà. node lk.js seed
const {G,W,D,X}=require(require('path').join(__dirname,'..','game','nap.js'));const H=globalThis.TKLKH,DL=globalThis.TKLD;const seed=+process.argv[2]||1,VET=process.env.VET;
const S=()=>G.state();let loi={},dem=0;const ghi=(k,e)=>{const m=k+' :: '+(e.stack||e).toString().split('\n').slice(0,3).join(' | ').replace(/\/home\/claude\/v4\//g,'').slice(0,300);loi[m]=(loi[m]||0)+1};
const chu=(c)=>{const t=(c.txt||'')+(c.vi||'')+(c.lua||[]).map(x=>x[0]+x[1]).join()+(c.ch||[]).map(x=>x[0]).join();if(/undefined|NaN|null|\{\w*\}/.test(t))ghi('chữ hỏng',new Error(t.slice(0,200)));};
function moi(tong){G.moi(seed+dem);G.taoDoi({ten:'Lê Minh',gt:dem%2?'f':'m',anh:'m1'});let n=0;while(!S().L.tgs&&n++<80){const c=S().canh;if(!c){G.tiep();continue}if(c.k==='thi')G.thi('kiem');else if(c.k==='tp')G.chonTp(c.ds.slice(0,c.n));else if(c.k==='chon'){const l=c.lua.filter(x=>!x[4])[0];G[l[2]](...(l[3]||[]))}else G.tiep()}S().canh=null;S().hang=[];const l=S().L;l.nm=null;l.r=3;l.t=1;l.lt=1e6;l.menh=9;if(tong)l.tong='kiem';l.vtc=0;return l}
const chay=(c,i)=>{chu(c);const x=c.lua[i];S().canh=c;const r=G[x[2]](...x[3]);if(!r)throw Error('không ra gì '+x[0]);chu(r);if(VET)console.log('\n['+c.vi+'] '+c.txt.slice(0,VET>1?900:90)+'\n > '+x[0]+' ('+x[1]+')\n '+r.txt+'\n '+JSON.stringify(r.ch));S().canh=null;S().hang=[];return r};
let l=moi();dem++;const s=H.lk();
for(const key of Object.keys(DL.LK))for(let i=0;i<3;i++)for(const cu of['moi','long','nghia','di']){if(i&&cu!=='moi')continue;try{
 l.lk=null;const t=W.T(),p=W.taoNg({o:t.noi.find(n=>n.k==='thon'||n.k==='thanh').id,phe:null,gt:(i+key.length)%2?'f':'m',lv:10});p.phe=null;p.tu=22;const q=H.lk();p.lk=p.lk0=key;q.p[p.id]={h:0,den:0};
 for(let h=0;h<2;h++){const c=H.canh(p);if(!c){break}chay(c,i);if(!q.p[p.id].het)q.p[p.id].den=0}
 if(q.p[p.id].het)continue;p.qh=Math.max(p.qh,cu==='long'?100:60);const c=H.canh(p);if(!c)throw Error('không có hồi cuối '+key);const j=c.lua.findIndex(x=>x[3][1]===cu);if(j<0)continue;chay(c,j);l.lu=[];X.NV&&0;H.nha().forEach(H.ra);}catch(e){ghi(key+i+cu,e)}}
for(let i=0;i<DL.DUONG.length;i++)for(let j=0;j<3;j++)try{l.lk=null;const p=W.taoNg({o:W.T().noi[0].id,phe:null,lv:9});p.phe=null;p.tu=25;H.lk().dg={};DL.DUONG.forEach((d,k)=>{if(k!==i)H.lk().dg[k]=5});chay(H.canh(p),j)}catch(e){ghi('đường'+i+j,e)}
// nhà
try{l.lk=null;const a=[1,2,3].map(()=>{const p=W.taoNg({o:W.T().noi[0].id,phe:null,lv:9});p.phe=null;p.tu=25;p.qh=70;return p});a.forEach(p=>{const r=W.f.lkMoi(p.id);if(!r)throw Error('mời không được');chu(r)});for(let i=0;i<12;i++){l.luot+=30;S().hang=[];for(let k=0;k<30&&!S().hang.length;k++)H.nhip();const c=S().hang.find(x=>x.vi==='Trong nhà');if(c)chay(c,i%2);S().hang=[]}console.log('góp:',H.lk().so.map(x=>x[1]).join(' / '));chu(W.f.lkDi(a[0].id))}catch(e){ghi('nhà',e)}
// tông
l=moi(1);dem++;const n=W.T().noi.find(x=>x.tk==='kiem');console.log('tông',n&&n.ten,'phe',n&&n.phe);if(n){W.T().x=n.x;W.T().y=n.y;H.nhip();console.log('đồng môn',H.dongMon().length);const thay={};for(let i=0;i<60;i++){try{const c=H.tongCanh();if(!c)continue;thay[c.txt.slice(0,12)]=1;chay(c,i%2)}catch(e){ghi('tông',e)}}console.log('cảnh tông',Object.keys(thay).length,'đồng môn',H.dongMon().length,'thân nhất',Math.max(...H.dongMon().map(W.qh)))}
// bái sơn
for(let i=0;i<4;i++)try{l=moi();dem++;l.tm={ten:'Thanh Vân Các',dt:30,danh:0,ct:{dien:0,duoc:0,khi:0,kinh:0,vo:0,kho:0}};H.lk().son=0;let c;for(let k=0;k<20&&!c;k++){l.luot+=5;S().hang=[];H.nhip();c=S().hang.find(x=>/bái sơn/.test(x.vi))}if(!c)throw Error('không ai tới');chay(c,i)}catch(e){ghi('sơn'+i,e)}
console.log('LỖI',Object.keys(loi).length);for(const k in loi)console.log(loi[k]+'×',k);
