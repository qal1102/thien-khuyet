// mở bản lưu cũ rồi chơi tiếp: node luucu.js
process.env.TMLOI='1';const {G,W}=require(require('path').join(__dirname,'..','game','nap.js'));const fs=require('fs');
for(let i=0;i<5;i++){if(!fs.existsSync(`${__dirname}/ban-luu/mau${i}.json`))continue;let s=JSON.parse(fs.readFileSync(`${__dirname}/ban-luu/mau${i}.json`));G.nap(s);let n=0,v={},r0=s.L.r;const S=()=>G.state();
 while(n++<900&&S().L&&!(S().canh&&S().canh.k==='het')){const c=S().canh;try{if(!c){if(S().hang.length)G.tiep();else if(!G.vuong())G.dotPha();else {S().L.xp=Math.min(100,S().L.xp+40);G.luot()}}
 else if(c.k==='chon'){const a=c.lua.filter(x=>!x[4]),l=a[Math.random()*a.length|0];if(G[l[2]](...(l[3]||[]))===null&&S().canh===c)G.tiep()||(S().canh=null)}else if(c.k==='tran'){G.tuDanh();G.xongTran()}else if(c.k==='kiep')G.doKiep('ho');else if(c.k==='tp')G.chonTp(c.ds.slice(0,c.n));else if(!G.tiep())S().canh=null}catch(e){const k=e.stack.split('\n').slice(0,3).join('|');v[k]=(v[k]||0)+1;S().canh=null;if(v[k]>30)break}}
 const L=S().L;console.log(i,'từ',r0,'tới',L&&L.r,L&&L.lyDo,'luot',L&&L.luot,'chờ',L&&L.nhip&&L.nhip.cho.length,'mc',JSON.stringify(L&&L.mc&&{x:L.mc.xong,s:L.mc.sai}),JSON.stringify(v))}
