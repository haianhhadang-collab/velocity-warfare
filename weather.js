'use strict';
// V136: fixed dry, clear conditions. Keep the interface for existing physics and rendering.
const Weather28=(()=>{
 const clear=Object.freeze({mode:'clear',old:'clear',blend:1,grip:1,wet:0,snow:0,dust:0,visibility:1,wind:0,windX:0,windY:0,next:Infinity});
 return {reset(){},info(){return clear;},grips:Object.freeze({clear:1}),label:()=>'',schedule:()=>[{at:0,mode:'clear'}]};
})();

// V96: deterministic, bounded lightning envelope, independent of the race RNG.
// One diffuse pulse per 9 s slot with variable timing and location, no rapid strobe.
const Storm96=(()=>{
 const unit=(n,salt)=>{let x=(Math.imul(n+1,0x9e3779b1)^salt)>>>0;x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);return ((x^(x>>>16))>>>0)/4294967296;};
 const sat=x=>Math.max(0,Math.min(1,x));
 function event(slot){return {at:slot*9+1.5+4*unit(slot,19),duration:.36+.12*unit(slot,91),x:.12+.76*unit(slot,71),y:.12+.40*unit(slot,57),strength:.72+.28*unit(slot,83)};}
 function sample(t,w){t=Number.isFinite(t)?Math.max(0,t):0;const slot=Math.floor(t/9),e=event(slot),phase=(t-e.at)/e.duration,f=phase>0&&phase<1?Math.sin(Math.PI*phase)**2*e.strength:0;
 const blend=sat(w?.blend??1),storm=w?((w.old==='storm'?1:0)*(1-blend)+(w.mode==='storm'?1:0)*blend):1;
 return {...e,slot,flash:f*storm};}
 function rain(w){const rate=k=>k==='rain'?.48:k==='heavyRain'?.85:k==='storm'?1:0,f=sat(w.blend??1);return rate(w.old)*(1-f)+rate(w.mode)*f;}
 function local(f,x,y){return f.flash*(.22+.78*Math.exp(-((x-f.x)**2+(y-f.y)**2)*4.2));}
 return {event,sample,rain,local};
})();

// V97: delayed thunder synchronized to the race clock and the V96 flash event.
function createThunder97(){
 let cursor=0,pending=[];
 function reset(t=0){cursor=t;pending=[];}
 function advance(t,weatherAt,listeners,enabled=true){
  if(!Number.isFinite(t)||t<0)return [];
  if(t<cursor||!enabled||t-cursor>4){reset(t);return [];}
  for(let slot=Math.floor(cursor/9);slot<=Math.floor(t/9);slot++){
   const e=Storm96.event(slot),at=e.at+e.duration*.5;
   if(at<=cursor||at>t)continue;
   const f=Storm96.sample(at,weatherAt(at));if(f.flash<.035)continue;
   const points=listeners.length?listeners:[{x:.5,y:.5}];
   let d=2,pan=0,sum=0;
   for(const p of points){const dx=e.x-p.x,dy=e.y-p.y,r=Math.hypot(dx,dy),weight=1/(.2+r);d=Math.min(d,r);pan+=Math.max(-1,Math.min(1,dx*1.65))*weight;sum+=weight;}
   d=Math.min(1.4,d);pending.push({slot,due:at+.45+1.6*d,level:f.flash*(.85-.34*d),pan:pan/sum,distance:d});
  }
  cursor=t;const ready=pending.filter(e=>e.due<=t&&t-e.due<.6);pending=pending.filter(e=>e.due>t);return ready;
 }
 return {reset,advance};
}
// Band-limited seeded rolling thunder, independent of physics RNG.
function thunderWave97(rate,seconds=2.8){const a=new Float32Array(Math.round(rate*seconds));let seed=0x8cd971a3,low=0,mid=0;const k1=1-Math.exp(-2*Math.PI*52/rate),k2=1-Math.exp(-2*Math.PI*270/rate);for(let i=0;i<a.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const n=seed/2147483648-1,t=i/rate;low+=k1*(n-low);mid+=k2*(n-mid);const attack=Math.min(1,t/.075),tail=Math.max(0,1-t/seconds),roll=.64+.36*Math.sin(t*8.4+.7)**2;const crack=Math.exp(-t*9)*mid*.35;a[i]=Math.max(-.5,Math.min(.5,(low*4.4*roll+mid*.62+crack)*attack*tail**1.65));}return a;}
