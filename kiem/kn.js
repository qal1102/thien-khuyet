// đi hết mọi nhánh của từng kiếp nạn: node kn.js seed realm vòng
const {G,W,D}=require(require('path').join(__dirname,'..','game','nap.js'));const H=TKKN;let sd=+process.argv[2]||1;const R=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};const S=()=>G.state(),loi={},dem={};
const ghi=(k,e)=>{const m=k+' :: '+(e.stack||e).split('\n').slice(0,3).join(' | ').slice(0,330);loi[m]=(loi[m]||0)+1};
G.moi(sd);G.taoDoi({ten:'Lê Minh',gt:process.argv[5]||'m',anh:'mc_m9',bc:'co',than:'nong'});
let NHAT=null;
const mot=()=>{const c=S().canh;try{if(c.k==='kq'&&(/undefined|NaN|null/.test(c.txt+(c.ch||[]).map(x=>x[0]).join())))ghi('chữ hỏng',c.txt+JSON.stringify(c.ch));if(c.k==='chon'&&/undefined|NaN|null/.test(c.txt+c.lua.map(x=>x[0]+x[1]).join()))ghi('chữ hỏng',c.txt);if(c.k==='thi')G.thi('kiem');else if(c.k==='tp')G.chonTp(c.ds.slice(0,c.n));else if(c.k==='chon'){const a=c.lua.filter(x=>!x[4]);const l=a[Math.floor(R()*a.length)];if(NHAT&&l[2]==='knChon')NHAT.push(l[3].join('/'));const r=G[l[2]](...(l[3]||[]));if(r===null&&S().canh===c)S().canh=null}else if(c.k==='tran'){G.tuDanh();if(NHAT)NHAT.push('trận '+c.T.xong);G.xongTran()}else if(c.k==='daoan')G.anChon(c.ds[0]);else if(!G.tiep()&&S().canh===c)S().canh=null}catch(e){ghi('cảnh '+c.k+' '+JSON.stringify((c.lua||[]).map(x=>x[3])).slice(0,100),e);S().canh=null}};
const xl=()=>{let n=0;while(S().canh&&S().canh.k!=='het'&&n++<80)mot();const L=S().L;if(L.lyDo||(S().canh&&S().canh.k==='het')){dem['CHẾT '+(L.lyDo||'')]=(dem['CHẾT '+(L.lyDo||'')]||0)+1;L.lyDo=null;S().canh=null;S().hang=[]}L.menh=3;L.mau=1;L.tuoi=Math.min(L.tuoi,G.thoMax()*.5);L.thoThem=0};
let n=0;while(!S().L.tgs&&n++<40){xl();if(!S().canh)G.tiep()}xl();const L=S().L;L.r=+process.argv[3]||2;L.lc='thien';L.lt=1e6;L.danhvong=200;L.acdanh=30;L.danDoc=80;if(L.nm)L.nm.xong=1;
const N=+process.argv[4]||40;const phan={};
for(const id in H.N){for(let i=0;i<N;i++){L.danDoc=80;L.lt=1e6;S().hang=[];S().canh=null;L.canhBao=i%2;const t=W.T();
 if(id==='phanboi'){const p=t.ng.filter(p=>!p.chet&&!p.q)[Math.floor(R()*5)];if(p){p.qh=50;p.lv=Math.max(p.lv,L.r*4)}}
 if(id[0]==='c'){const c={id:'c'+(1000+L.con.length+i),ten:'Lê Con '+i,gt:'f',tuoi:id==='conlon'?22:8,lv:4,than:50,lc:'thien'};L.con=L.con.filter(c=>c.chet).slice(-3);L.con.push(c)}
 L.vtc=null;const k=H.kn();k.dang=null;k.cho=1e9;let ok;NHAT=[];try{ok=H.batDau(id)}catch(e){ghi('bắt đầu '+id,e);continue}if(!ok){dem['không khởi '+id]=(dem['không khởi '+id]||0)+1;continue}
 let v=0;while(k.dang&&v++<14){try{G.tiep()}catch(e){ghi('tiếp',e)}xl();if(k.dang&&k.dang.no!=null){L.luot=Math.max(L.luot,k.dang.no);L.vtc=null;G.luot();L.vtc=null;}}
 if(k.dang)dem['kẹt '+id]=(dem['kẹt '+id]||0)+1;xl();
 const o=(phan[id]=phan[id]||{});const key=NHAT.join(' > ');o[key]=(o[key]||0)+1}}
if(process.env.VET)for(const id in phan)console.log(id,JSON.stringify(phan[id],null,0).slice(0,900));
console.log(JSON.stringify(dem));console.log('LỖI',Object.keys(loi).length);for(const k in loi)console.log(loi[k]+'×',k);
const cc=L.con.filter(c=>c.chet).length;console.log('con chết',cc,'thù',W.T().ng.filter(p=>p.giet).map(p=>p.ten+'/'+p.giet).join());
// con cái
for(const r of [1,3,5,7,9,12,15]){L.r=r;const q=W.T().ng.find(p=>!p.chet);q.lv=r*4;const d={};for(let i=0;i<3000;i++){const l=G.lcTruyen(q.id);d[l]=(d[l]||0)+1}console.log('cảnh',r,'tỉ lệ',H.tiLeCon(q.id)+'%',JSON.stringify(d))}
