// Six seconds: two rivals wait, one ball drops between them, nobody dares to move. Replace this file with your story.
const T={drop:1.7,land:2.2,look:2.9,ask:4.0};            // every important moment has a name; audio.py reads the same ones
const CUT=[T.look];                                      // hard cuts
const CAST=['R','M'];
const CAP=[[0,1.5,470,150,'#ffd84a','ONLY ONE BALL'],[T.ask,TOTAL,470,160,'#ffd84a','WHO GETS IT?']];
const ballAt=V=>{const u=cl((V-T.drop)/(T.land-T.drop)),e=V-T.land;return[0,e<0?L(6,.13,u*u):.13+Math.abs(Math.sin(e*8))*.6*Math.exp(-e*4),.5]};
const man=(d,V)=>({id:d<0?'R':'M',kt:d<0?1:0,n:d<0?7:10,x:d*.8,hd:-d*at(V,T.look,T.look+.4)*.7,hyaw:-d*(V<T.land?.1:.35),h:jump(V,T.land,T.land+.4,.25),
 mood:V<T.drop?0:V<T.land?7:V<T.look+.3?3:V<T.ask?5:0,pose:V<T.land?'idle':V<T.look+.3?'head':V<T.ask?'idle':'shrug'});
function film(V){const j=pulse(V,T.land)*.05,hx=Math.sin(V*71)*j,hy=Math.cos(V*83)*j;
 if(V<T.look)setCam([hx,1.6+hy,4.6-.3*at(V,0,2)],[hx,1.35+hy,0],1380);
 else{const u=at(V,T.look,TOTAL);setCam([0,1.55,L(4.1,3.5,u)],[0,1.3,0],1380)}
 land(2,0);lines();
 for(const d of[-1,1])actor(V,v=>man(d,v));
 if(V>T.drop)footy(ballAt(V),.14,V*6);
 puff(0,.2,.5,V-T.land,.6);vign(.32)}
