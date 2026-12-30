// The same two people at three ages. Each age is the grown head with a few colours and lines swapped, so they stay the same person.
const GOLD='#ffc43c';
const swap=(f,R)=>{let s=f.toString();for(const[a,b]of R){if(!s.includes(a))throw Error('missing '+a);s=s.split(a).join(b)}return eval('('+s+')')};
const kidR=swap(rHead,[["rgba(120,50,30,.30)","rgba(120,50,30,0)"],["rgba(60,30,30,.13)","rgba(60,30,30,0)"],["-140,30,17,","-132,37,27,"],["for(const k of[-1,1])line([[X+k*32","if(0)for(const k of[-1,1])line([[X+k*32"],["w:13,arch:9","w:11,arch:8"],["iris:.95","iris:.7"],[",S,Sd,1)",",S,Sd)"],["[80+C*.6,14+J*.72],[60+C*.2,52+J],[36,70+J],[0,72+J]","[95,-2+J*.7],[74,32+J],[40,48+J],[0,50+J]"],["line([[X-16,36+J],[X,42+J],[X+16,36+J]],5,Sd);line([[X+1,50+J],[X+2,64+J]],7,Sd);",""]]);
const kidM=swap(mHead,[["shape(B,bd,","if(0)shape(B,bd,"],["-112,27,17,","-106,34,26,"],["w:14,arch:5","w:11,arch:6"],["iris:.98","iris:.74"]]);
const wr=(X,ys,Sd)=>{for(const y of ys)line([[X-46,y+3],[X-16,y-3],[X+14,y+1],[X+44,y-2]],4.5,Sd)};
const oldR0=swap(rHead,[["#1d1217","#d4d6df"],["rgba(29,18,23,.92)","rgba(206,208,218,.9)"],["rgba(29,18,23,0)","rgba(206,208,218,0)"],["#5b4350","#f8f9ff"],["#7b5a55","#9a9cab"],["rgba(60,30,30,.13)","rgba(235,235,240,.42)"]]);
const oldM0=swap(mHead,[["#5f3a22","#cfcdd2"],["#9a5a34","#e3e0e2"],["#794122","#b3aeb4"],["#c68050","#ffffff"],["#8d5f3f","#f7f6fa"],["#43271a","#a3a0a8"],["#5b3721","#c4c0c6"]]);
const aged=(h,ey,ex,fy)=>(p,S,Sd)=>{h(p,S,Sd);const X=p.turn*29;wr(X,fy,Sd);for(const k of[-1,1]){for(const a of[-9,0,9])line([[X+k*(ex+34),ey+a*.6],[X+k*(ex+50),ey+a*1.5]],4,Sd);line([[X+k*(ex-22),ey+30],[X+k*ex,ey+37],[X+k*(ex+24),ey+29]],4.5,Sd)}};
const oldR=aged(oldR0,-138,43,[-214,-199]),oldM=aged(oldM0,-110,39,[-168]);
// child-sized body: Messi's small cartoon body with any kit and any head
const small=swap(messi,[["function messi(p,t)","function(p,t,C)"],["S='#f3bd94',Sd='#c47b55',K='#f58fbb',D='#1d1822'","S=C.S,Sd=C.Sd,K=C.K,D=C.D"],["w,s<0)","w,0)"],["word('10',0,0,92,D)","word(C.num,0,0,92,C.nc)"],["mHead(p,S,Sd)","C.head(p,S,Sd)"]]);
const MSK={S:'#f3bd94',Sd:'#c47b55'},RSK={S:'#dc9b68',Sd:'#a35f38'};
const KM={...MSK,K:'#d8323c',D:'#1d1822',num:'10',nc:'#fff',head:kidM},KR={...RSK,K:'#2f9d5c',D:'#f4f6fb',num:'7',nc:'#fff',head:kidR};
const bars=(c,h)=>{g.fillStyle='#a8243f';for(const x of[-140,-48,48,140])g.fillRect(c[0]+x-24,c[1]-60,48,460)};
const PM={...MSK,Y:'#23409a',B:'#f0b93a',sho:'#1b2c66',tr:'#c42f4e',num:'10',nc:'#ffd24a',q:.84,fold:'rgba(0,0,30,.35)',head:mHead,deco:bars};
const PR={...RSK,Y:'#fafbff',B:'#22305e',sho:'#fafbff',tr:'#c9a24a',num:'7',nc:'#22305e',q:1,fold:'rgba(60,60,110,.4)',head:rHead};
const OM={...PM,S:'#efc0a0',q:.76,head:oldM},OR={...PR,S:'#d8a078',q:.86,head:oldR};
