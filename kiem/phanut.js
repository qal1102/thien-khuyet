// phá trong máy: nhảy cảnh giới, đổi bàn tay vàng, giết/xoá nhân vật và nơi mà quyển đang cần, rồi chơi tiếp
const fs=require('fs');const {G,W,D,X}=require(require('path').join(__dirname,'..','game','nap.js'));const H=TKMD;const KB=globalThis.TKKB,LH=globalThis.TKLH,KM=globalThis.TKKBM;
let sd=+process.argv[2]||1;const R=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};const loi={};
const ghi=(k,e)=>{const m=k+' :: '+(e.stack||e).toString().split('\n').slice(0,4).join(' | ').replace(/file:\/\/|\/home\/claude\/v4\//g,'').slice(0,420);loi[m]=(loi[m]||0)+1};
const S=()=>G.state();
const xl=()=>{let n=0;while(S().canh&&S().canh.k!=='het'&&n++<160){const c=S().canh;try{
 if(c.k==='thi')G.thi('kiem');else if(c.k==='tp')G.chonTp(c.ds.slice(0,c.n));else if(c.k==='chon'){const a=c.lua.filter(x=>!x[4]);const l=a[Math.floor(R()*a.length)],r=G[l[2]](...(l[3]||[]));if(r===null&&S().canh===c)S().canh=null}
 else if(c.k==='tran'){G.tuDanh();G.xongTran()}else if(c.k==='kiep')G.doKiep(['do','ho','ne','nuot'][Math.floor(R()*4)]);else if(c.k==='daoan'){const x=c.ds[0];(G.daChon||G.anChon||(()=>{S().canh=null}))(x.i||x)}
 else if(c.k==='daidao')G.chonDao(Object.keys(D.DD)[0]);else if(c.k==='dathieu')G.datHieu('');else if(!G.tiep()&&S().canh===c)S().canh=null}catch(e){ghi('cảnh '+c.k,e);S().canh=null}}if(n>=160)ghi('lặp cảnh',new Error(JSON.stringify(S().canh).slice(0,200)))};
const dung=()=>{if(S().L&&S().L.lyDo){S().L.lyDo=null;S().L.menh=3}if(S().canh&&S().canh.k==='het')S().canh=null};
const buoc=()=>{try{dung();const v=H.viec();if(v){const [a,...b]=v.a.split('|');if(a==='dichM'){const n=W.noiId(b[0].slice(2));if(!n)throw Error('HUD chỉ nơi không có '+v.a);const r=W.di(n.x,n.y,{m:b[0]});if(r.loi){const t=W.T();t.x=n.x;t.y=n.y;W.toi(n)}}else if(a==='viecm')G.tgLam(b[0],...b.slice(1));else if(a==='mach')b[0]==='mo'?G.mdMoQ():G.mdLam(b[0]);else if(a==='dotPha')G.dotPha();else W.beQuan(1)}else W.beQuan(1);if(!S().canh&&S().hang.length)G.tiep()}catch(e){ghi('bước',e);S().canh=null}xl();dung()};
const PHA={
 nhay(){const r=Math.floor(R()*20);S().L.r=r;S().L.t=Math.floor(R()*4);S().L.xp=R()<.5?0:1e9;return 'nhảy r'+r},
 tut(){S().L.r=Math.max(0,S().L.r-Math.ceil(R()*6));return 'tụt r'+S().L.r},
 giet(){const t=W.T(),a=t.ng.filter(p=>!p.chet);for(let i=0;i<20&&a.length;i++){const p=a[Math.floor(R()*a.length)];if(!p.chet)W.chetNg(p,'thử')}return 'giết 20 người'},
 chiem(){W.T().noi.forEach(n=>{if(R()<.5)n.cua='ta'});return 'chiếm nửa bản đồ'},
 matnoi(){W.T().noi.forEach(n=>{if(R()<.35)n.mat=1});return 'mất 1/3 nơi'},
 pheTan(){W.T().phe.forEach(f=>{if(R()<.6)f.luc=0});return 'phe tàn'},
 btv(){const k=[...Object.keys(D.BTV||{}),'khong'];const x=k[Math.floor(R()*k.length)];try{G.kbGod(x)}catch(e){ghi('kbGod '+x,e)}return 'bàn tay vàng '+x},
 tien(){S().L.lt=R()<.5?1e18:0;return 'tiền '+S().L.lt},
 tuoi(){S().L.tuoi=R()<.5?1:G.thoMax()-1;return 'tuổi'},
 mang(){S().L.mang=R()<.5?[]:S().L.mang.slice(0,1);return 'bỏ chiêu'},
 tui(){S().L.tui=[];S().L.mac={};return 'mất đồ'},
 lu(){S().L.lu=[];S().L.ban=null;S().L.de=[];return 'mất đạo lữ, đồ đệ'},
 mau(){S().L.mau=.01;S().L.danDoc=200;S().L.tat=4;return 'hấp hối'},
 nap(){const s=JSON.stringify(S());G.nap(JSON.parse(s));return 'lưu nạp'},
};
const N=+process.argv[3]||6;const vet=[];
for(let k=0;k<N;k++){if(process.argv[4]){const raw=JSON.parse(fs.readFileSync(process.argv[4],'utf8'));G.nap(raw);if(S().opt.god)S().opt.god.bat=0}else{G.moi(sd%1e6);G.taoDoi({ten:'Thử '+k,gt:R()<.5?'f':'m',anh:'mc_m9',bc:'co',than:Object.keys(D.THANTHE)[0]})}
 xl();for(let i=0;i<14;i++)buoc();for(let j=0;j<22;j++){const c=Object.keys(PHA),p=c[Math.floor(R()*c.length)];try{const m=PHA[p]();vet.push(m);if(process.env.V)console.log(m)}catch(e){ghi('phá '+p,e)}for(let i=0;i<7;i++)buoc();
  try{G.st();G.luc();H.viec();JSON.stringify(S());const L=S().L;for(const q of ['lt','xp','tuoi','mau','menh','danhvong'])if(typeof L[q]!=='number'||Number.isNaN(L[q]))ghi('số hỏng '+q,new Error(String(L[q])+' sau '+vet.slice(-3).join(', ')))}catch(e){ghi('kiểm',e)}}}
console.log('xong',N,'đời, lỗi',Object.keys(loi).length);for(const k in loi)console.log(loi[k]+'×',k);
