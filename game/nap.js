const ds='data truyen giao engine chuyen gioi gioi2 vanlinh thienha tongmon giatoc nhanqua vui vui2 vui3 vui4 vui5 vui6 vui7 vui8 vui9 vui10 vui11 vui12 vui13 vui14 vui15 vui16 vui17 vui18 vui19 nhapmon tuoitho chuyendai tiengtam nhip cuc daitran luatgioi daoan vantuong chiendia quyen machchinh bantay nghich luanhoi kichban duongdi thegioi thegioimo tuluyen coduyen vatdata vatthe kiepnan dongkiep langdata langkhach songchung tonhanqua giaokeo phamnhan'.split(' ');
const ten={data:'TKD',truyen:'TKX',engine:'TKG',chuyen:'TKC',gioi:'TKW'};
const tr0=Object.keys(globalThis);for(const d of ds){const m=require('./'+d+'.js');if(ten[d]&&!globalThis[ten[d]])globalThis[ten[d]]=m}
module.exports={G:TKG,W:TKW,D:TKD,X:TKX,C:TKC};
