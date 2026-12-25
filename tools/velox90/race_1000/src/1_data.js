// Goals per calendar year (club + country). Year totals add up to 992 and 937 (24 Dec 2026).
const GY={R:[5,1,13,15,25,34,35,30,48,60,63,69,61,57,55,53,49,39,44,47,16,54,43,41,35],
          M:[0,0,0,3,12,31,22,41,60,59,91,45,58,52,59,54,51,50,27,43,35,28,29,46,41]},Y0=2002;
const K=.13; // metres of road per goal: distance on screen is the real gap
const CUM={};for(const k in GY){let s=0;CUM[k]=[0,...GY[k].map(x=>s+=x)]}
const goals=(k,y)=>{const u=cl(y-Y0,0,GY[k].length),i=Math.min(GY[k].length-1,Math.floor(u));return CUM[k][i]+(CUM[k][i+1]-CUM[k][i])*(u-i)};
// [video second, calendar position]; 2013 = the very end of 2012
const END_Y=Y0+GY.R.length,TOTAL=25,TK=[[0,END_Y],[2.0,END_Y],[2.75,2002],[3.7,2005],[4.3,2006],[4.9,2007],[5.5,2008],[6.1,2009],[6.7,2010],[7.4,2011],[8.2,2012],[10.7,2012.97],[11.6,2013],[12.4,2014],[13.1,2015],[13.5,2015.55],[14.25,2015.86],[14.5,2016],[15.1,2017],[15.7,2018],[16.3,2019],[17.3,2020],[17.9,2021],[18.5,2022],[19.0,2023],[19.6,2024],[20.05,2024.5],[20.75,2024.82],[20.95,2025],[21.6,2026],[22.9,2026.84],[TOTAL,END_Y]];
const yr=v=>{v=cl(v,0,TOTAL-1e-4);let i=0;while(TK[i+1][0]<=v)i++;const u=(v-TK[i][0])/(TK[i+1][0]-TK[i][0]);return L(TK[i][1],TK[i+1][1],i==1?ss(u):i==TK.length-2?1-(1-u)**2:u)};
const GOAL=(k,v)=>goals(k,yr(v)),ZP=(k,v)=>-GOAL(k,v)*K,XR=-.85,XM=.85;
const hitV=n=>{let a=2.8,b=TOTAL;for(let i=0;i<40;i++){const m=(a+b)/2;GOAL('R',m)*K+.25<n*K?a=m:b=m}return a}; // when he reaches the wall
const WALL=[1,2,3,4,5,6,7,8,9].map(n=>({n:n*100,z:-n*100*K,t:hitV(n*100)}));
const IN=0,SC=[],IS={pl:[]};let S={pl:[{},{}],tg:1e9,to:[0,1,-1e6],ball:[['p',0,1e9,[0,0,-1e6]]],w:''};
