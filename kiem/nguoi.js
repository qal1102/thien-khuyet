// Người chơi thật, không bơm gì: đi theo khung vàng, luyện, mặc đồ, mua thuốc, đánh bằng gợi ý
const {G,W,D,X}=require(require('path').join(__dirname,'..','game','nap.js'));const H=TKMD,KM=TKKBM;
const CH={di:0,duoi:0,cuop:0,thu:0,buon:0,ng:0,duong:0,ke:0};{const c0=W.canhTok;W.canhTok=function(k){CH[k.k]++;return c0.apply(this,arguments)};const g0=W.gapDuong;W.gapDuong=function(){const r=g0.apply(this,arguments);if(r)CH.duong++;return r};const k0=G.danhKe;G.danhKe=function(){CH.ke++;return k0.apply(this,arguments)}};const TH={};{const t0=W.themDuoi;W.themDuoi=function(o){const e=new Error().stack.split('\n').slice(2,4).map(x=>x.replace(/.*v4\//,'').replace(/:\d+\)?$/,'')).join('<');TH[e]=(TH[e]||0)+1;return t0.apply(this,arguments)}}
const N=+process.argv[2]||10,SD=+process.argv[3]||1,NOI=process.env.NOI==='1',GIOI=+(process.env.GIOI||.6);let sd=9000+SD*77;const R=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
const med=a=>{a=a.slice().sort((x,y)=>x-y);return a[a.length>>1]};{const v0=G.vaoTran;G.vaoTran=function(o){try{global.PD=G.coThang(Object.assign({},o))}catch(e){global.PD=0}return v0.apply(this,arguments)}}{const t0=H.thuTran;}let TT=0,TN=0;const rs=[],ly={},tg={},lk={},chet=[];
G.moi(sd);const S=()=>G.state();let bam=0;
for(let k=0;k<N;k++){if(!NOI&&k)G.moi(sd+k*991);if(NOI&&k){let g=0;const ks=Object.keys(D.LH);while(g++<60){const x=ks.sort((a,b)=>G.giaLh(a)-G.giaLh(b)).find(q=>G.giaLh(q)<=S().W.diem&&(S().W.lh[q]||0)<D.LH[q][2]);if(!x||!G.muaLh(x))break}}const f=R()<.4;G.taoDoi({ten:(f?'Lê Vân ':'Lê Minh ')+(k+1),gt:f?'f':'m',anh:f?'mc_f1':'mc_m9',bc:'co',than:Object.keys(D.THANTHE)[Math.floor(R()*6)]});bam=0;let cu='',ket=0,rL=0,bR=0,tran=0,thua=0,m0=S().L.menh;const L0=S().L;const vao={};const PP=Object.keys(TKDA.DUONG),DG=[PP[Math.floor(R()*PP.length)],PP[Math.floor(R()*PP.length)]];
 const kiepCach=c=>{const mau=c.mau,con=c.n-c.i;const d=G.satLoi(c);let t=0;const cc=Object.assign({},c);for(let j=c.i;j<c.n;j++){cc.i=j;t+=G.satLoi(cc)}/* gồng hết còn an toàn thì đứng thẳng chịu */if(mau>t*1.05)return d*1.55<mau-(t-d)*1.0?'nuot':'do';if(mau>t*.45+d*.6&&R()<GIOI)return 'do';return mau>d*.45+1?'ho':'ne'};
 const chon=c=>{const a=c.lua.filter(x=>!x[4]);if(!a.length)throw Error('hết lựa '+c.txt);const L=S().L;
  const rt=a.find(x=>x[2]==='mdDanh');if(rt){const th=a.find(x=>x[2]==='kbThat'),vm=a.find(x=>x[2]==='kbVm');if(th)return th;if(vm&&R()<.6)return vm;const re=a.find(x=>x[2]==='kbRe');if(re&&R()<.05)return re;return rt}
  if(a.some(x=>x[2]==='mdLieu')){const mua=a.find(x=>x[2]==='mdMua');return mua&&R()<.3?mua:a[0]}
  const kp=a.find(x=>x[2]==='kbKhep');if(kp)return a.find(x=>x[2]!=='kbKhep')||kp;const cu=a.filter(x=>x[2]==='kbCuoi');if(cu.length)return cu[Math.floor(R()*cu.length)];
  // người chơi tránh đánh khi yếu máu
  const danh=a.filter(x=>x[2]==='danhKe'),kh=a.filter(x=>x[2]!=='danhKe');if(danh.length&&kh.length&&(L.mau<.6||L.menh<2)&&R()<.8)return kh[Math.floor(R()*kh.length)];return a[Math.floor(R()*a.length)]};
 const xl=()=>{let lap=0;while(S().canh&&S().canh.k!=='het'&&lap++<140){const c=S().canh;bam++;
  if(c.k==='thi')G.thi('kiem');else if(c.k==='tp')G.chonTp(c.ds.slice(0,c.n));else if(c.k==='chon'){const l=chon(c),r=G[l[2]](...(l[3]||[]));if(r===null&&S().canh===c)S().canh=null}
  else if(c.k==='tran'){const L=S().L,e=c.T.d;tran++;bam+=4;const ten=e.ten;const mm=L.menh;const aa=G.st(),HS=TKDA.heSo(),XX=(aa.CONG*(1.7+L.r*.07)*(1+aa.bao*aa.bst/1e4)*aa.MAU*(c.T.hp/c.T.max))/(c.T.d.cong*c.T.d.max*.92),PX=1/(1+Math.pow(.62/Math.max(1e-9,XX*Math.pow(HS,3.2)),2.2));const MZ=[HS.toFixed(2),(c.T.hp/c.T.max).toFixed(2),'thuong'+(L.thuong||0),'n'+Object.keys(e).filter(k=>!['ten','anh','lv','h','loai','cong','hp','max','trum','dm','ta','kho','tay'].includes(k)).map(k=>k+JSON.stringify(e[k])).join(',').slice(0,150)];G.tuDanh();if(c.T.xong!=='thang'&&c.T.xong!=='thắng'){thua++;}if(process.env.VET)console.log([S().L.r,e.trum?'TRÙM':'',ten,e.lv-(S().L.r*4+S().L.t),global.PD&&global.PD.toFixed(2),'',e.trum?H.chuanBi().filter(x=>x.x).length+'/6 p'+(S().L.md.can&&S().L.md.can.p)+' k'+(S().L.md.can&&S().L.md.can.kho):'' ,c.T.xong,'menh'+S().L.menh,e.trum?MZ.join(' '):''].join(' '));G.xongTran()}
  else if(c.k==='kiep')G.doKiep(kiepCach(c));else if(c.k==='daoan'){const A=TKDA.A,g=q=>{const p=(A[q]||{}).p;return (p===DG[0]?3:p===DG[1]?2:p==='hop'?4:0)+((A[q]||{}).h||0)*.8};let bi=0;c.ds.forEach((q,z)=>{if(g(q.id||q)>g(c.ds[bi].id||c.ds[bi]))bi=z});G.anChon(c.ds[bi])}
  else if(c.k==='daidao')G.chonDao(Object.keys(D.DD)[Math.floor(R()*3)]);else if(c.k==='dathieu')G.datHieu('');else if(!G.tiep()&&S().canh===c)S().canh=null}
  if(lap>=140)throw Error('kẹt cảnh '+JSON.stringify(S().canh).slice(0,300))};
 const DI=n=>{let g=0;while(g++<14&&!S().canh&&W.xa(n,W.T())>=9&&!L0.lyDo){CH.di++;const r=W.di(n.x,n.y,{m:'n:'+n.id});if(r.loi){const t=W.T();t.x=n.x;t.y=n.y;W.toi(n);W.qua(1,1);break}if(!S().canh&&S().hang.length)G.tiep();if(S().canh){xl();if(S().L.lyDo)return}if(r.con<=0&&W.xa(n,W.T())>=9)break}};
 const bq=()=>{const L=S().L,t=W.T();bam+=2;
  // hết lịch luyện thì đi lại, làm việc quanh vùng trước khi ngồi (như bảng Bế quan khuyên)
  if((L.ll||0)<25&&R()<.75&&L.mau>.5){const n=W.noiDay();if(n&&W.viecTai){const a=(W.viecTai(n).A||[]).filter(x=>!x[4]&&!/bequan|dotPha|chiem|cong|pha|danh/i.test(x[2]));if(a.length){const x=a[Math.floor(R()*a.length)];const r=G.tgLam(x[2],...(x[3]||[]));if(r||S().canh||S().hang.length){if(!S().canh)G.tiep();return}}}
   const g=t.noi.filter(x=>x.th&&!x.mat&&!x.an&&x!==n&&W.muc(x.lv||0)<=1);if(g.length){const x=g.sort((a,b)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y))[Math.floor(R()*Math.min(4,g.length))];DI(x);return}}
  {const q=W.tinhBq(1),con=G.thoMax()-L.tuoi;if(q.nam>con*.12&&!global.KLK){const lk=x=>(x.lk||0)+(x.dp||0),nn=W.noiDay(),c0=nn?lk(nn):1;const g=t.noi.filter(x=>x.th&&!x.mat&&!x.an&&lk(x)>c0&&W.muc(x.lv||0)<=1&&!['sao','ma','cam','mo','di'].includes(x.k)).sort((a,b)=>lk(b)-lk(a))[0];if(g){DI(g);if(S().canh||L.lyDo)return}}}
  const r=W.beQuan(1);if(!r&&!S().canh&&!S().hang.length)W.qua(3,1)};
 const lo=()=>{const L=S().L;G.macTotNhat&&G.macTotNhat();while(L.lt>G.giaThan()*3&&L.than_tu<30&&!S().canh){const r=G.luyenThe();bam+=2;if(!r)break;xl();if(S().canh||L.lyDo)return}
  if(L.lt>G.giaMach()*2.5&&L.mach<12){G.muaMach();bam++}
  if(L.cho&&L.cho.h)L.cho.h.forEach((x,i)=>{if(x.het)return;const g=G.giaMua(x);if((x.k==='dan'&&/phacanh|hoixuan|bothien/.test(x.d||x.id||x.m||'')&&g<L.lt*.5)||(x.k==='sach'&&g<L.lt*.4)||(x.k==='do'&&g<L.lt*.35)){G.mua(i);bam++}});
  if(L.dan.tukhi&&L.xp<60){G.uong('tukhi');bam++}
  // luyện Độ Kiếp Đan nếu đủ thảo dược
  if(!L.dan.phacanh&&L.t>=2){const ct=D.CTDAN.phacanh[0];if(G.duNl(ct)){G.luyenDan('phacanh',0);bam++}else if(L.lt>800*1&&R()<.5){G.muaNl();bam++}}};
 try{xl();
  for(let i=0;i<2600;i++){const L=S().L;if(!L||S().canh&&S().canh.k==='het')break;if(L.lyDo){G.tiep();xl();continue}if(L.r!==rL){(global.TU=global.TU||[]).push([rL,+(L.tuoi/G.thoMax()).toFixed(2),L.lc,+(global.UT||0).toFixed(2)]);(tg[rL]=tg[rL]||[]).push([L.luot-(vao.l||0),bam-(vao.b||0)]);vao.l=L.luot;vao.b=bam;rL=L.r}
   global.UT=L.tuoi/G.thoMax();if(L.vtc){L.vtc=null}const t=W.T();if(t.bc){W.roiBi(null);xl();continue}
   lo();if(S().canh){xl();continue}if(L.lyDo)continue;
   if(L.mau<.55){if(L.dan.hoixuan&&R()<.7){G.uong('hoixuan');bam++}else{W.qua(3,1);bam++;if(!S().canh&&S().hang.length)G.tiep();xl();continue}}
   const v=H.viec();if(!v){lk['không có việc']=(lk['không có việc']||0)+1;break}bam++;const key=v.a+'|'+v.tx+'|'+L.t;if(key!==cu){cu=key;ket=0}else if(++ket>90){const kk=(v.tx+' r'+L.r).replace(/[A-ZĐ]\S+ \S+ (Sơn|Thôn)/g,'X');lk[kk]=(lk[kk]||0)+1;throw Error('kẹt '+v.a+' | '+v.tx+' r'+L.r+' t'+L.t+' xp'+Math.round(L.xp)+' menh'+L.menh+' '+JSON.stringify(H.kiep()&&H.kiep().con))}
   const [a,...b]=v.a.split('|');
   if(L.md&&L.md.b==='trum'&&H.uoc()[1]<3&&ket<8){let g=0;while((L.dan.hoixuan||0)<2&&g++<4){if(G.duNl(D.CTDAN.hoixuan[0])){G.luyenDan('hoixuan',0);bam+=2;xl()}else if(L.lt>600){G.muaNl();bam++}else break;if(S().canh||L.lyDo)break}if(!S().canh&&!L.lyDo&&G.thinhGiao){const r=G.thinhGiao();if(r){bam+=2;xl()}}if(L.lyDo)continue}
   if(a==='dichM'){const n=W.noiId(b[0].slice(2));if(!n)throw Error('không thấy nơi '+v.a);DI(n)}
   else if(a==='viecm'){if(b[0]==='mdLam'&&L.md.b==='trum'){const cb=H.demCb();if(cb<2&&ket<6&&R()<.7){W.qua(2,1);if(!S().canh&&S().hang.length)G.tiep();xl();continue}}G.tgLam(b[0],...b.slice(1))}
   else if(a==='mach')b[0]==='mo'?G.mdMoQ():G.mdLam(b[0]);else if(a==='dotPha')G.dotPha();else if(a==='lamChuong'){L.ket='Vá Trời';G.khep();xl();break}
   else if(L.t<3&&L.xp>=100)G.dotPha();
   else if(L.xp<100)bq();
   else if(/linhmach/.test(v.a)){const n=t.noi.filter(x=>['linh','khoang'].includes(x.k)&&x.cua!=='ta').sort((x,y)=>(x.sl||0)-(y.sl||0))[0];const r=n&&G.tgLam('chiem',n.id);if(!r&&n)n.cua='ta'}
   else if(/ghetien/.test(v.a))TKLG.LG().muon.push({ghe:L.r+1,han:L.luot+30});else W.qua(3,1);
   if(!S().canh&&S().hang.length)G.tiep();xl()}
 }catch(e){chet.push('kiếp '+(k+1)+' '+e.message.slice(0,260))}
 const L=S().L||L0,r=L.r;rs.push(r);const y=String(L.ket||L.lyDo||'dừng').replace(/dưới tay .*/,'dưới tay ai');ly[y]=(ly[y]||0)+1;console.log((k+1)+'.',DG.join('+'),G.canh(L.r,L.t),'| lc',L.lc,'| lượt',L.luot,'bấm',bam,'| trận',tran,'thua',thua,'|',L.ketTen||L.ket||L.lyDo,'| kb',L.kb&&L.kb.id,L.kb&&L.kb.xong,'| đ',S().W.diem,'| vm',Object.keys(KM.lh().vm).length,'| tuổi',Math.round(L.tuoi)+'/'+Math.round(G.thoMax()));
 try{if(!(S().canh&&S().canh.k==='het')){S().hang=[];S().canh=null;L.lyDo=L.lyDo||'dừng';G.khep();if(S().canh&&S().canh.k!=='het')xl()}G.sangKiep()}catch(e){console.log('  khép lỗi',e.message);G.moi(sd+k*991+5)}}
const d={};rs.forEach(r=>d[D.R[r]]=(d[D.R[r]]||0)+1);console.log('PHÂN BỐ',JSON.stringify(d),'giữa',D.R[med(rs)]);console.log('LÝ DO',JSON.stringify(ly));console.log('MỖI CẢNH GIỚI [lượt,bấm]',Object.keys(tg).map(r=>D.R[r]+':'+med(tg[r].map(x=>x[0]))+'/'+med(tg[r].map(x=>x[1]))+' ('+tg[r].length+')').join(', '));console.log('KẸT',JSON.stringify(lk));chet.forEach(x=>console.log(' !',x));

console.log('CHẶN',JSON.stringify(CH));console.log('SINH KẺ ĐUỔI',JSON.stringify(TH));
if(process.env.VET)0

if(process.env.TUOI){const m={};for(const [r,a,lc,u] of global.TU||[])(m[r]=m[r]||[]).push(u);console.log('TUỔI KHI RỜI CẢNH',Object.keys(m).map(r=>r+':'+m[r].sort((a,b)=>a-b)[m[r].length>>1]).join(' '))}
