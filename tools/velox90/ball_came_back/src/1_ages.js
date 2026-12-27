// The same two faces at four ages, and the child at the end.
// ids: M1 R1 child, M2 R2 young, M R grown, M4 R4 old, C0 the new child
const young=(I,k,e,wide)=>{const y=v=>v>0?v*k:v;I.face=I.face.map(([a,b],i)=>[a*(b>.5&&b<1.5?wide:1),y(b)]);I.eye=[I.eye[0],I.eye[1]+.02,I.eye[2]*(1+(e-1)*.45),I.eye[3]*e,I.eye[4]*.5];I.nose=[I.nose[0]*(1-(1-k)*1.1),I.nose[1]*k];I.mouth=[I.mouth[0]*(1-(1-k)*.7),I.mouth[1]*k];I.brow=I.brow.map(([a,b],i)=>[a,b-(e-1)*.05+(i>4?-1:1)*.018*(e>1.3?1:0)]);I.deep=I.mid;I.ear=[...I.ear];I.ear[1]*=k};
const KID=mkAlt({young:1,kid:1,jt:.78,tweak(D){for(const q of['M','R','K'])young(D[q],.76,2.3,1.12);for(const q of['M','R','K']){D[q].eye[2]=.2;D[q].eye[4]=0;D[q].brow=D[q].brow.map(([a,b],i)=>{const m=[-.3,-.36,-.41,-.41,-.3,-.35,-.36,-.31][i];return[a*.97,m]})}Object.assign(D.R,{skin:'#e8b07e',hi:'#ffdcb0'});Object.assign(D.M,{hair:'#4a3020',h2:'#6d4a32',h3:'#94694a'});
 Object.assign(D.K,{skin:'#b07a50',mid:'#8d5b36',deep:'#8d5b36',hi:'#d9a577',hair:'#1a100c',h2:'#36241a',h3:'#5b4030',bc:'#1a100c',iris:'#24140c'})}});
const TEEN=mkAlt({young:1,jt:.87,tweak(D){for(const q of['M','R'])young(D[q],.92,1.25,1.0)}});
const GREY={};for(const x of['#1a100b','#1d120c','#0c0808','#3a251a','#030305','#38200f','#150d09'])GREY[x]='#77787f';for(const x of['#4a3f3c','#7d573f','#8c7a6c','#7d4a2e','#5d3623','#3b2a22','#2a1a14'])GREY[x]='#a3a4aa';for(const x of['#9c8878','#b98055','#6a6c86','#9a9cb4'])GREY[x]='#e4e5ea';
const OLD=mkAlt({old:1,map:GREY,tweak(D){for(const q of['M','R'])Object.assign(D[q],{hair:'#8b8c93',h2:'#b4b5bc',h3:'#e9e9ee',bc:'#6d6d73'})}});
for(const[id,b,v,ch]of[['M1','M',KID,.77],['R1','R',KID,.77],['C0','K',KID,.77],['M2','M',TEEN,.92],['R2','R',TEEN,.92],['M4','M',OLD,1],['R4','R',OLD,1]]){H4.ID[id]={...H4.ID[b],chin:H4.ID[b].chin*ch};H4.alt[id]=v[b];HD[id]={...HD[b]};}
HD.C0={s:'#ab764d',h:'#1a100c'};
