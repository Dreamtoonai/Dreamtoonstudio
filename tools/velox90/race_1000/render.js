// node render.js            every frame -> out/frames, timings -> out/meta.json
// node render.js 2.4 6.1    only these seconds, for a quick look
// node render.js faces      all five faces -> out/faces.jpg
const{chromium}=require('playwright'),fs=require('fs'),os=require('os'),FPS=60,out=__dirname+'/out/';
(async()=>{const a=process.argv.slice(2),b=await chromium.launch(),n=Math.max(1,Math.min(4,os.cpus().length));
const open=async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.error(e.message);process.exitCode=1});await p.goto('file://'+out+'video.html');await p.evaluate(()=>document.fonts.load('40px Anton'));return p};
const save=(f,u)=>fs.writeFileSync(out+f,Buffer.from(u.split(',')[1],'base64'));
const pages=await Promise.all(Array.from({length:n},open));
const m=await pages[0].evaluate(()=>META());fs.writeFileSync(out+'meta.json',JSON.stringify(m));
if(a[0]=='faces')save('faces.jpg',await pages[0].evaluate(()=>sheet()));
else{const l=a.length?a.map(x=>Math.round(x*FPS)):[...Array(Math.round(m.total*FPS)).keys()];
await Promise.all(pages.map(async(p,k)=>{for(let i=k;i<l.length;i+=n)save('frames/'+String(l[i]).padStart(4,'0')+'.jpg',await p.evaluate(v=>draw(v),l[i]/FPS))}));console.log(l.length+' frames')}
await b.close()})();
