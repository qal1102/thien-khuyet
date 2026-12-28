// nhiều kiếp liên tiếp trong cùng một bản lưu
const {G,W,D,X}=require(require('path').join(__dirname,'..','game','nap.js'));const H=TKMD,KM=TKKBM;
const KH=+(process.env.KH||.75);const N=+process.argv[2]||6,XEM=process.argv[3]==='x',SD=+process.argv[4]||1;let sd=5000+SD*31;const R=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
G.moi(sd);const S=()=>G.state();const log=(...a)=>XEM&&console.log(...a);let loiN=0;const BD={};
for(let k=0;k<N;k++){const f=R()<.4;G.taoDoi({ten:(f?'Lê Vân ':'Lê Minh ')+(k+1),gt:f?'f':'m',anh:f?'mc_f1':'mc_m9',bc:R()<.25?'hd':'co',than:'nong'});
 log('\n################ KIẾP',k+1);let cu='',ket=0,dem=0;const tan=R()<.3;const buoc=[];
 const xl=()=>{let lap=0;while(S().canh&&S().canh.k!=='het'&&lap++<90){const c=S().canh;
  if(c.k==='thi'){tan?G.thi(null):G.thi('kiem',99)}else if(c.k==='tp')G.chonTp(c.ds.slice(0,c.n));
  else if(c.k==='chon'){let a=c.lua.filter(x=>!x[4]);if(!a.length)throw Error('hết lựa '+c.txt);let l=a[Math.floor(R()*a.length)];const rt=a.find(x=>x[2]==='mdDanh');if(rt){const vm=a.find(x=>x[2]==='kbVm'),th=a.find(x=>x[2]==='kbThat');l=th?th:vm&&R()<.6?vm:R()<.05&&a.find(x=>x[2]==='kbRe')||rt}
   const cu=a.find(x=>x[2]==='kbCuoi');if(cu){const b=a.filter(x=>x[2]==='kbCuoi');l=b[Math.floor(R()*b.length)]}
   const kh=a.find(x=>x[2]==='kbKhep');if(kh)l=R()<KH?kh:a[1]||kh;if(a.some(x=>x[2]==='mdLieu'))l=a[0];
   log('  ?'+(c.vang?' <'+c.vang+'>':'')+(c.vi?' ['+c.vi+']':''),(c.txt||'').slice(0,600),'=>',c.lua.map(x=>(x[4]?'✗':'')+x[0]+(x[1]?' ('+x[1]+')':'')).join(' / '),'|',l[0]);const r=G[l[2]](...(l[3]||[]));if(r===null&&S().canh===c)S().canh=null}
  else if(c.k==='tran'){const e=c.T.d;G.tuDanh();log('  ⚔',e.ten,c.T.xong);G.xongTran()}
  else if(c.k==='kiep')G.doKiep('ho');
  else if(c.k==='kq'){log('  =',(c.vang?'<'+c.vang+'> ':'')+(c.vi?'['+c.vi+'] ':'')+c.txt.slice(0,700),'|',(c.ch||[]).map(x=>x[0]).join('; '));G.tiep()}
  else if(c.k==='thoai'){log(c.ds.map(x=>'  "'+(x[0]?(x[0]==='T'?'TA':(G.nv(x[0])||{ten:'???'+x[0]}).ten)+': ':'')+G.chu(x[1])).join('\n'));G.tiep()}
  else if(c.k==='quyen'){log('\n===== QUYỂN',c.r+1,c.ten);G.tiep()}else if(c.k==='ketmoi'){log('  ★ KẾT:',c.ten,c.moi?'MỚI':'');G.tiep()}
  else if(c.k==='daoan')G.anChon(c.ds[0]);else if(c.k==='daidao')G.chonDao(Object.keys(D.DD)[0]);else if(c.k==='dathieu')G.datHieu('');else if(!G.tiep()&&S().canh===c)S().canh=null}
  if(lap>=90)throw Error('kẹt cảnh '+JSON.stringify(S().canh).slice(0,300))};
 try{xl();
  for(let i=0;i<1500;i++){const L=S().L;if(!L||S().canh&&S().canh.k==='het')break;if(L.lyDo){G.tiep();xl();continue}
   if(R()<.9)L.menh=3;L.vtc=null;L.dan.phacanh=2;if(L.r>2){L.vv.atk=Math.max(L.vv.atk||0,L.r*22);L.vv.hp=Math.max(L.vv.hp||0,L.r*26);L.vv.loikiep=Math.max(L.vv.loikiep||0,30)};L.tuoi=Math.min(L.tuoi,G.thoMax()*.6);
   const t=W.T();if(t.bc){W.roiBi(null);xl();continue}
   const v=H.viec();if(!v){log('không có việc');break}const key=v.a+'|'+v.tx+L.t;if(key!==cu){log('>>',G.canh(L.r,L.t),'|',v.nho,'|',v.tx);cu=key;ket=0;buoc.push(L.md.b)}else if(++ket>60)throw Error('kẹt việc '+key+' r'+L.r+' '+JSON.stringify(H.kiep())+' ma'+L.ma+' nen'+L.nen+' tat'+L.tat+' lc'+L.lc+' hp'+JSON.stringify(L.vv));
   const [a,...b]=v.a.split('|');L.mau=1;
   if(a==='dichM'){const n=W.noiId(b[0].slice(2));if(!n)throw Error('không thấy nơi '+v.a);t.x=n.x;t.y=n.y;W.qua(1,1);G.luot()}
   else if(a==='viecm')G.tgLam(b[0],...b.slice(1));else if(a==='mach')b[0]==='mo'?G.mdMoQ():G.mdLam(b[0]);
   else if(a==='dotPha')G.dotPha();else if(a==='lamChuong'){L.ket='Vá Trời';G.khep();xl();break}
   else {if(KM.nhap())G.kbNhap(),xl();if(KM.binh()===0)G.kbBinh('hoixuan'),xl();
     if(L.t<3){if(L.xp>=100)G.dotPha();else{L.xp+=50;G.luot()}}else if(L.xp<100){L.xp+=50;G.luot()}else if(/linhmach/.test(v.a)){const n=t.noi.find(x=>['linh','khoang'].includes(x.k)&&x.cua!=='ta');n.cua='ta'}else if(/ghetien/.test(v.a)){TKLG.LG().muon.push({ghe:L.r+1,han:L.luot+30})}else{G.luot()}}
   if(!S().canh&&S().hang.length)G.tiep();xl()}
  const L=S().L,x=KM.lh();console.log('kiếp',k+1,G.canh(L.r,L.t),'| bàn tay:',L.kb&&L.kb.id,L.kb&&L.kb.v,L.kb&&L.kb.xong,'| kết:',L.ketTen||L.ket||L.lyDo,'| lượt',L.luot,'| dị biến',(L.md.bienDa||[]).join(','),'| vm',Object.keys(x.vm).length,'| kết',Object.keys(x.ket).length);
  if(S().canh&&S().canh.k==='het')G.sangKiep();else{console.log('  chưa khép');G.khep();if(S().canh.k!=='het')xl();G.sangKiep()}
 }catch(e){loiN++;console.log('LỖI kiếp',k+1,e.stack.split('\n').slice(0,6).join('\n'));S().L=null;S().canh=null;S().hang=[]}}
console.log('lỗi',loiN,JSON.stringify(KM.lh()).slice(0,900));
