// The guests as old men, for the last minute
for(const x of['#0a0706','#15100f','#1a0f0a','#0a0605','#080504','#1d120e'])GREY[x]='#77787f';for(const x of['#33211a','#241811','#1c0f0a','#4d3a30','#8a6432','#a87a3c','#b98743','#6a4630'])GREY[x]='#a9aab0';
const OLD2=mkAlt({old:1,map:GREY,tweak(D){for(const q of['J','K','I'])Object.assign(D[q],{hair:'#8b8c93',h2:'#b4b5bc',h3:'#e9e9ee',bc:'#6d6d73'});for(const q of['n','h'])Object.assign(D[q],{h2:'#b4b5bc',bc:'#77777d'})}});
for(const b of['J','K','I','n','h']){const id=b+'4';H4.ID[id]={...H4.ID[b]};H4.alt[id]=OLD2[b];HD[id]={...HD[b]}}
for(const id of['M1','M2','M4'])H4.altBack[id]=H4.altBack.M;for(const id of['R1','R2','R4'])H4.altBack[id]=H4.altBack.R;
for(const b of['M','R'])H4.altBack[b+'4']=(...a)=>{window.GREYBACK=1;const q=H4.altBack[b](...a);window.GREYBACK=0;return q};
