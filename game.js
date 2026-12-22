'use strict';
const $=id=>document.getElementById(id), canvas=$('world'), ctx=canvas.getContext('2d'), W=3600,H=1600, TAU=Math.PI*2;let renderScale=1,autoLightV12=false,autoTier141=0,measuredFps141=0,view30={x:0,y:0,w:W,h:H,scale:1,dx:0,dy:0};
// V141: preserve high-resolution artwork first; reduce dynamic FX before backing pixels.
function canvasSize125(w,h,device,q,level=0){
 w=Math.max(1,w);h=Math.max(1,h);const d=Number.isFinite(device)&&device>0?device:1,compact=Math.min(w,h)<=600;
 const tier=typeof level==='boolean'?(level?1:0):Math.max(0,Math.min(3,Math.floor(level)||0));
 const presets={low:[.95,1000000],medium:[1.5,2200000],high:[2.25,3500000],ultra:[2.75,4000000]};
 const [maxDpr,limit]=presets[q]||[(compact?[2.25,2.25,1.65,1.15]:[1.85,1.85,1.5,1.15])[tier],[3500000,3500000,2400000,1400000][tier]];
 const dpr=Math.min(d,maxDpr,Math.sqrt(limit/(w*h)));return {w:Math.max(1,Math.floor(w*dpr)),h:Math.max(1,Math.floor(h*dpr)),limit,dpr};
}
// V143: keep CSS geometry separate from backing pixels. No layout read in the hot render path.
const display143={w:0,h:0,dpr:1,profile:null};
const cameraCss145={scale:1,dx:0,dy:0};
// V144: viewport profiles are independent. Do not carry phone throttling into a larger display.
const profileTiers144={desktop:0,tablet:0,phone:0};
function displayProfile144(w,h,touch){return touch?(Math.min(w,h)<=600?'phone':'tablet'):'desktop';}
function currentProfile144(w,h){return displayProfile144(w,h,!!(navigator.maxTouchPoints>0||window.matchMedia?.('(pointer: coarse)').matches));}
function syncProfile144(w,h){const next=currentProfile144(w,h),old=display143.profile;if(old===next)return false;if(old){profileTiers144[old]=autoTier141;measuredFps141=0;perfFramesV12=perfSumV12=slowWindowsV12=fastWindowsV12=0;resetCadence142();}display143.profile=next;autoTier141=profileTiers144[next];autoLightV12=autoTier141>0;return true;}
function staticDpr144(w,h){const q=$('quality').value;return canvasSize125(w,h,display143.dpr,q,0).dpr;}
function displayDpr143(){return canvas.width/Math.max(1,display143.w||canvas.width);}
function resizeCanvas(){const r=canvas.getBoundingClientRect();if(r.width<=0||r.height<=0)return false;syncProfile144(r.width,r.height);display143.w=r.width;display143.h=r.height;display143.dpr=window.devicePixelRatio||1;const size=canvasSize125(r.width,r.height,display143.dpr,$('quality')?.value,autoTier141);if(canvas.width!==size.w)canvas.width=size.w;if(canvas.height!==size.h)canvas.height=size.h;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';return true;}
function vehicleLow141(){return $('quality').value==='low';}
function effectsLow141(){return vehicleLow141()||$('quality').value==='auto'&&autoTier141>=1;}
function qualityStatus141(){const r=canvas.getBoundingClientRect(),q=$('quality').value,tier=q==='auto'?autoTier141:0;return {q,tier,profile:display143.profile,fps:measuredFps141,w:canvas.width,h:canvas.height,dpr:canvas.width/Math.max(1,r.width),detail:vehicleLow141()?'low':'full'};}
function qualityWindow141(mean){if(!Number.isFinite(mean)||mean<=0)return;measuredFps141=Math.round(1000/mean);if($('quality').value!=='auto')return;
 slowWindowsV12=mean>23?slowWindowsV12+1:0;fastWindowsV12=mean<18?fastWindowsV12+1:0;
 const next=slowWindowsV12>=2?Math.min(3,autoTier141+1):fastWindowsV12>=4?Math.max(0,autoTier141-1):autoTier141;
 if(next!==autoTier141){const previous=autoTier141;autoTier141=next;if(display143.profile)profileTiers144[display143.profile]=next;autoLightV12=next>0;slowWindowsV12=fastWindowsV12=0;if(previous>=2||next>=2){resizeCanvas();camera30();}}
}
function camera30(){let p=path.length?path:[{x:0,y:0},{x:W,y:H}],pad=road/2+60,x0=Math.min(...p.map(v=>v.x))-pad,x1=Math.max(...p.map(v=>v.x))+pad,y0=Math.min(...p.map(v=>v.y))-pad,y1=Math.max(...p.map(v=>v.y))+pad;
// V145: compute framing in CSS coordinates, not rounded backing pixels. Keep the same framing at every automatic tier.
const a=canvas.getBoundingClientRect();if(a.width<=0||a.height<=0)return;const top=a.height<500?57:76,bottom=a.height<500?6:12,side=a.width<1000?5:12,k=Math.max(.001,Math.min((a.width-2*side)/(x1-x0),(a.height-top-bottom)/(y1-y0)));
const dx=(a.width-(x1-x0)*k)/2-x0*k,dy=top+(a.height-top-bottom-(y1-y0)*k)/2-y0*k;Object.assign(cameraCss145,{scale:k,dx,dy});const d=Math.min(canvas.width/a.width,canvas.height/a.height);view30={x:x0,y:y0,w:x1-x0,h:y1-y0,scale:k*d,dx:dx*d+(canvas.width-a.width*d)/2,dy:dy*d+(canvas.height-a.height*d)/2};}
window.addEventListener('resize',()=>{resizeCanvas();camera30()});resizeCanvas();const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), mix=(a,b,t)=>a+(b-a)*t, wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)), rand=(a,b)=>a+Math.random()*(b-a);let seed=118;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}const colors=['#f34d46','#28b5ef','#ffd044','#6fe052','#b26cf4','#e7f3f4'], names=['Phoenix','Azure','Solaris','Viper','Phantom','Frost'];const CAR_SCALE41=1.5,CAR_HIT41=27,CAR_OBSTACLE41=24,CAR_MUZZLE41=36,CAR_MINE41=40.5;const CAR_EDGE412=16.5*CAR_SCALE41, BRANCH_EDGE412=12*CAR_SCALE41, BRIDGE_EDGE412=18*CAR_SCALE41, MINE_TRIGGER412=33+(CAR_HIT41-18), MINE_DAMAGE412=48+(CAR_HIT41-18);const road=509, MAX_HP=100, MAX_BULLETS=24, START_BULLETS=15, AMMO_PICKUP=4, START_MINES=3, MAX_MINES=5, MINE_PICKUP=1, RESPAWN_SECONDS=3; let laps=6;
// V19: one shared vehicle performance envelope, regardless of AI role or difficulty.
const NORMAL_SPEED=205, NITRO_SPEED=305, NITRO_DRAIN=30, NITRO_REGEN=5;
// V43: 1.5x launch velocity and 2x lifetime = 3x nominal free-flight range.
const BULLET_LIFE43=1.8, MINE_HP43=50, BULLET_HP48=MAX_HP/5;
function bulletSpeed43(c){return (c.v+360)*1.5;}
function trafficMineDamage43(o){return (o.vehicle==='armor'?60:30)*.5;}
function trafficBulletDamage48(o){return (o.vehicle==='armor'?60:30)/5;}

function speedLimit19(c){return c.boosting&&c.nitro>0?NITRO_SPEED:NORMAL_SPEED}
function capSpeed19(c){c.v=clamp(c.v,0,speedLimit19(c))}
// V35: bounded hit reaction shared by all six cars; no additional HP damage.
function weaponImpact35(c,weapon,source,angle,amount=weapon==='mine'?MINE_HP43:BULLET_HP48){
 const mine=weapon==='mine',repeat=(c.weaponStagger35||0)>0;
 const incoming=Number.isFinite(angle)?angle:source&&source!==c?Math.atan2(c.y-source.y,c.x-source.x):c.a;
 const side=Math.sin(incoming-c.a),seq=(c.hitSeq35||0)+1;c.hitSeq35=seq;
 // V177: the outer mine annulus transfers proportionally less impulse and stun.
 if(mine&&amount<MINE_HP43){const f=clamp(amount/MINE_HP43,0,1),sign=Math.abs(side)>.12?Math.sign(side):((seq+c.id)%2?1:-1);
  c.v*=1-.72*f;if(f>=.30){c.boosting=false;c.stun=Math.max(c.stun||0,.75*f);}capSpeed19(c);c.weaponStagger35=Math.max(c.weaponStagger35||0,.75*f);
  if(f>=.7)c.stop35=Math.max(c.stop35||0,.12*f);c.yaw35=clamp((c.yaw35||0)+sign*1.65*f,-1.65,1.65);c.a=wrap(c.a+sign*.17*f);suspensionKick57(c,incoming+Math.PI,150*f);return;
 }
 const sign=Math.abs(side)>.12?Math.sign(side):((seq+c.id)%2?1:-1);
 c.v=mine||repeat?0:c.v*.55;c.boosting=false;capSpeed19(c);
 c.weaponStagger35=mine?.75:repeat?.58:.48;
 c.stop35=Math.max(c.stop35||0,mine?.34:repeat?.20:0);
 c.stun=Math.max(c.stun,c.weaponStagger35);
 c.yaw35=sign*(mine?1.65:repeat?1.35:1.10);
 c.a=wrap(c.a+sign*(mine?.17:repeat?.12:.085));suspensionKick57(c,incoming+Math.PI,mine?150:90);
}
// V178: modest relative mass classes based on vehicle silhouettes, not real-world kilograms.
// Same engine/speed/HP for every model; mass only changes contact response.
const CONTACT_MASS178=Object.freeze([1,.88,1.02,1.12,.92,1.16]);
function contactMass178(c){return CONTACT_MASS178[c.model]??1;}
// V179: combined braking/cornering tire budget. Only actual deceleration consumes grip.
function cornerBrake179(c,oldSpeed,dt,grip){
 if(!c.brake65||dt<=0)return 1;
 const decel=Math.max(0,(oldSpeed-c.v)/dt),demand=clamp(decel/(350*Math.max(.4,grip)),0,1);
 return Math.sqrt(1-.36*demand*demand);
}
function steeringRate178(v){const speed=Math.max(0,v);return Math.min(2.35+Math.min(speed,200)*.003,650/Math.max(1,speed))*clamp(speed/35,0,1);}
// V37: collision energy, lateral yaw and bounded radial blast displacement.
function collision37(a,b){
 if(a.finished||b.finished||a.dead>0||b.dead>0)return false;
 let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>=66)return false;
 // V76: coincident centers need an order-independent normal. Use relative
 // motion first; if stationary together, use the lower ID's heading.
 let angle;if(d>.001)angle=Math.atan2(dy,dx);else{const ah=a.a+(a.slip45||0),bh=b.a+(b.slip45||0),vx=Math.cos(ah)*a.v-Math.cos(bh)*b.v,vy=Math.sin(ah)*a.v-Math.sin(bh)*b.v;angle=Math.hypot(vx,vy)>.001?Math.atan2(vy,vx):a.id<b.id?a.a:b.a+Math.PI;}
 let nx=Math.cos(angle),ny=Math.sin(angle);
 let limit=1.5*(26+8*(Math.abs(Math.cos(a.a-angle))+Math.abs(Math.cos(b.a-angle))));
 if(d>=limit)return false;
 const ma=contactMass178(a),mb=contactMass178(b),sum=ma+mb,overlap=limit-d;
 a.x-=nx*overlap*mb/sum;a.y-=ny*overlap*mb/sum;b.x+=nx*overlap*ma/sum;b.y+=ny*overlap*ma/sum;
 const ah=a.a+(a.slip45||0),bh=b.a+(b.slip45||0);
 const closing=(Math.cos(ah)*a.v-Math.cos(bh)*b.v)*nx+(Math.sin(ah)*a.v-Math.sin(bh)*b.v)*ny;
 if(closing<=0)return false;
 // Low-speed compression still transfers momentum; no damage or heavy audiovisual effects.
 const impulse=closing*ma*mb/sum,impactHP=closing>65?Math.min(9,1.4+Math.pow((closing-65)/105,1.35)*2.6):0;
 const pending124=[];
 for(const [c,sign] of [[a,-1],[b,1]]){
  const before=c.a,heading=before+(c.slip45||0),side=Math.sin(angle-before)*sign,dv=impulse/contactMass178(c),vx=Math.cos(heading)*c.v+sign*nx*dv,vy=Math.sin(heading)*c.v+sign*ny*dv;
  // V178: mass-weighted inelastic normal impulse; never turn reverse momentum into forward speed.
  const magnitude=Math.hypot(vx,vy),direction=magnitude>1e-6?Math.atan2(vy,vx):before;
  c.a=softAnalogContact187(c,closing)?before:wrap(before+clamp(wrap(direction-before),-.48,.48));c.v=Math.max(0,vx*Math.cos(c.a)+vy*Math.sin(c.a))*(closing<=15?1:.91);capSpeed19(c);c.heading45=c.a;const recovery93=impactGrip93(c);c.slip45=c.v>1e-6?clamp(wrap(direction-c.a),-recovery93.slip,recovery93.slip):0;
  if(closing>65){suspensionKick57(c,angle+(sign<0?0:Math.PI),closing);c.boosting=false;capSpeed19(c);c.crashYaw37=clamp(side*closing/110*recovery93.yaw,-1.8,1.8);c.crashTime37=clamp(closing/400*recovery93.time,.18,Math.min(.75,.58*recovery93.time));c.stun=Math.max(c.stun,Math.min(.30,closing/700));if(c.hit<=0&&impactHP>0)pending124.push({c,angle:angle+(sign<0?Math.PI:0)});}
 }
 // Both physical responses are complete before a fatal impact can trigger splash damage.
 const x=(a.x+b.x)/2,y=(a.y+b.y)/2;
 for(const hit of pending124)if(hit.c.dead<=0)damage(hit.c,impactHP,null,'collision',hit.angle);
 if(closing>2)cue311('crash',x,y,localCar131(a)||localCar131(b),clamp(closing/125,.15,1));
 if(closing>65){if(!demo){const strength=clamp(closing/180,.25,.75);if(a===player||b===player)window.gamepadRumble?.(140,strength,.65);if(duo24&&(a===player2||b===player2))window.gamepadRumbleSeat75?.(1,140,strength,.65);}}
 if(closing>15)particles(x,y,'#ffda9a',5,70);if(closing>38)impact21(x,y,angle,clamp(closing/140,.35,1));return true;
}
// V176: preserve 50 HP on direct contact; attenuate only the outer blast annulus.
function mineDamage176(d){return d>=MINE_DAMAGE412?0:d<=MINE_TRIGGER412?MINE_HP43:Math.max(0,Math.round(MINE_HP43*(MINE_DAMAGE412-d)/(MINE_DAMAGE412-MINE_TRIGGER412)));}
function mineObjectDamage177(o,d){const extra=o.type==='traffic27'?o.r*(1-1/CAR_SCALE41):0,inner=45+extra,outer=60+extra,base=o.type==='traffic27'?trafficMineDamage43(o):30;return Math.max(0,Math.round(base*clamp((outer-d)/(outer-inner),0,1)));}
// V182: simultaneous blast impulses combine as vectors; cap the accumulated kick for arcade balance.
function mergeBlast182(c,vx,vy){const active=c.blastTime37>0,x=(active?(c.blastVX37||0):0)+vx,y=(active?(c.blastVY37||0):0)+vy,k=Math.min(1,92/Math.max(1,Math.hypot(x,y)));c.blastVX37=x*k;c.blastVY37=y*k;c.blastTime37=.32;}
// V183: accumulate same-step impulses without clipping intermediate sums.
function queueBlast183(batch,c,vx,vy){let p=batch.get(c);if(!p){p={x:0,y:0};batch.set(c,p);}p.x+=vx;p.y+=vy;}
function flushBlast183(batch){for(const [c,p] of batch)if(c.dead<=0&&!c.finished&&c.hp>0)mergeBlast182(c,p.x,p.y);}
function mineImpact37(c,m,batch=null,pose=c){
 const dx=pose.x-m.x,dy=pose.y-m.y,d=Math.hypot(dx,dy);if(d>=MINE_DAMAGE412||c.dead>0||c.finished)return 0;
 const amount=mineDamage176(d);if(amount<=0)return 0;const angle=d>.001?Math.atan2(dy,dx):c.a,actual=damage(c,amount,m.owner,'mine',angle);
 if(actual>0&&c.hp>0){const kick=(28+64*(1-d/MINE_DAMAGE412))*amount/MINE_HP43;const vx=Math.cos(angle)*kick,vy=Math.sin(angle)*kick;if(batch)queueBlast183(batch,c,vx,vy);else mergeBlast182(c,vx,vy);}
 return actual;
}
// V90: local drainage pockets shared by physics, AI and rendering. No race RNG consumed.
const Puddles90=(()=>{
 let cache=null;
 function prepare(){if(cache&&cache.path===path)return cache;const sites=[],n=Math.max(1,Math.floor(len/240)),step=len/n,bins=Array.from({length:n},()=>[]),slots=Array(n).fill(null);
  for(let i=0;i<n;i++){const s=(i+.5)*step,lat=[-124,96,5,132,-72,55][i%6],rx=50+((i*17)%25),ry=22+((i*11)%13),p=trackXY25(s,lat);if(bridgeAt25(s,rx+65)||Math.abs(wrap(point(s-rx).a-point(s+rx).a))>.22)continue;
   const ca=Math.cos(p.a),sa=Math.sin(p.a);let safe=true;for(const dx of [-rx,0,rx])for(const dy of [-ry,0,ry]){const q=nearest(p.x+ca*dx-sa*dy,p.y+sa*dx+ca*dy);if(q.d>road/2-14||bridgeAt25(q.s,20)||zoneAt25(q.s,lateral25({x:p.x+ca*dx-sa*dy,y:p.y+sa*dx+ca*dy},q),'lava'))safe=false;}
   if(!safe)continue;const site={...p,s,lat,rx,ry,ca,sa,drain:.8+(i%5)*.05,index:i};sites.push(site);slots[i]=site;for(const j of [-1,0,1])bins[(i+j+n)%n].push(site);
  }cache={path,sites,bins,slots,step,n};return cache;}
 function fill(w,site){return clamp(((w.wet||0)-.19)/.81,0,1)*site.drain*(1-.85*shelter109(site.x,site.y));}
 function at(q,x,y,w){const dx=x-q.x,dy=y-q.y,u=(dx*q.ca+dy*q.sa)/q.rx,v=(-dx*q.sa+dy*q.ca)/q.ry;return Math.max(0,1-u*u-v*v)*fill(w,q);}
 function depth(s,x,y,w){if(!(w.wet>.19)||!len)return 0;const g=prepare(),i=Math.floor((((s%len)+len)%len)/g.step)%g.n;let d=0;for(const q of g.bins[i]){d=Math.max(d,at(q,x,y,w));}return d;}
 function laneDepth(s,lat,w){if(!(w.wet>.19))return 0;const p=trackXY25(s,lat);return depth(s,p.x,p.y,w);}
 function factor(d,v){return 1-d*(.12+.20*clamp((v-85)/170,0,1));}
 function ahead(s,lat,w,v){if(!(w.wet>.19))return 0;const g=prepare(),start=((s%len)+len)%len,h=Math.max(95,v*.85),first=Math.floor(start/g.step)-1,last=Math.floor((start+h)/g.step)+1;let risk=0;for(let i=first;i<=last;i++){const q=g.slots[((i%g.n)+g.n)%g.n];if(!q||Math.abs(q.lat-lat)>q.ry+18)continue;const delta=(i+.5)*g.step-start;if(delta < -q.rx-18||delta>h+q.rx+18)continue;const p=trackXY25(start+clamp(delta,0,h),lat);risk=Math.max(risk,at(q,p.x,p.y,w));}return risk;}
 // V98: nearest point of a predicted path segment in the puddle's normalized ellipse.
 function segmentDepth98(q,a,b,w){
  const u=((a.x-q.x)*q.ca+(a.y-q.y)*q.sa)/q.rx,v=(-(a.x-q.x)*q.sa+(a.y-q.y)*q.ca)/q.ry;
  const dx=((b.x-a.x)*q.ca+(b.y-a.y)*q.sa)/q.rx,dy=(-(b.x-a.x)*q.sa+(b.y-a.y)*q.ca)/q.ry;
  const l=dx*dx+dy*dy,t=l>1e-12?clamp(-(u*dx+v*dy)/l,0,1):0;
  return Math.max(0,1-(u+dx*t)**2-(v+dy*t)**2)*fill(w,q);
 }
 // Approximate the curved lane transition with short chords; detect crossings between samples.
 function mergeAhead97(s,from,to,w,v){if(!(w.wet>.19)||Math.abs(to-from)<8)return 0;const g=prepare(),start=((s%len)+len)%len,travel=Math.max(35,v*.65),first=Math.floor(start/g.step)-1,last=Math.floor((start+travel)/g.step)+1;let risk=0;
 for(let i=first;i<=last;i++){const q=g.slots[((i%g.n)+g.n)%g.n];if(!q||q.lat<Math.min(from,to)-q.ry-18||q.lat>Math.max(from,to)+q.ry+18)continue;const delta=(i+.5)*g.step-start,lo=Math.max(0,delta-q.rx-35),hi=Math.min(travel,delta+q.rx+35);if(hi<lo)continue;
 const pos=d=>trackXY25(start+d,mix(from,to,d/travel)),n=Math.max(1,Math.ceil((hi-lo)/28));let a=pos(lo);for(let j=1;j<=n;j++){const b=pos(mix(lo,hi,j/n));risk=Math.max(risk,segmentDepth98(q,a,b,w));a=b;}}
 return risk;}
 return {prepare,fill,depth,laneDepth,factor,ahead,mergeAhead97,segmentDepth98};
})();
// V92: vehicle-specific weather sensitivity; dry-road balance and speed caps remain unchanged.
// Columns: water, snow, dust, crosswind. Arcade tuning, not real tire data.
const weatherModels92=Object.freeze([[1,1,1,.055],[1.12,1.12,1.08,.038],[.97,1.04,1,.052],[.86,.82,.82,.075],[1.08,1.16,1.12,.044],[.92,.76,.94,.050]].map(Object.freeze));
function weatherModel92(c){return weatherModels92[c?.model]||weatherModels92[0];}
function dryWeather137(w){return w.mode==='clear'&&w.old==='clear'&&w.grip===1&&w.visibility===1&&!w.wet&&!w.snow&&!w.dust&&!w.wind&&!w.windX&&!w.windY;}
function modelGrip92(c,w){if(dryWeather137(w))return 1;const p=weatherModel92(c);return clamp(w.grip-.27*(w.wet||0)*(p[0]-1)-.32*(w.snow||0)*(p[1]-1)-.14*(w.dust||0)*(p[2]-1),.52,1);}
function aiGrip92(c,grip){return airGrip106(c,Math.min(grip,damageGrip180(c),Number.isFinite(c.gripMemory91)?clamp(c.gripMemory91,.4,1):grip));}
// V45: surface grip and bounded heading lag (arcade lateral inertia).
function grip45(c,p=nearest(c.x,c.y)){
 const lat=lateral25(c,p),local109=localWeather109(Weather28.info(elapsed),c.x,c.y),weather=modelGrip92(c,local109),ice=!c.route27&&!!zoneAt25(p.s,lat,'ice'),oil=!c.route27&&!!activeZone26(p.s,lat,'oil');
 const water=c.route27?0:Puddles90.depth(p.s,c.x,c.y,Weather28.info(elapsed));return clamp(roughGrip107(c,clamp(weather*(ice?.66:1)*(oil?.61:1)*Puddles90.factor(water,c.v),.4,1),roughAt107(c.x,c.y),local109)*damageGrip180(c),.4,1);
}
// V91: instantaneous grip loss, gradual recovery of lateral adhesion.
function lateralGrip91(c,dt,grip){
 const target=clamp(grip,.4,1),previous=Number.isFinite(c.gripMemory91)?clamp(c.gripMemory91,.4,1):target;
 const tau=.20+.30*clamp(c.v/NITRO_SPEED,0,1);
 c.gripMemory91=target<previous?target:target+(previous-target)*Math.exp(-Math.max(0,dt)/tau);
 return c.gripMemory91;
}
function slip45(c,dt,grip){
 if(c.v<8||c.stop35>0){c.slip45=0;c.gripMemory91=undefined;c.heading45=c.a;return 0;}
 grip=lateralGrip91(c,dt,grip);
 const previous=Number.isFinite(c.heading45)?c.heading45:c.a;
 const turn=wrap(c.a-previous),retention=Math.exp(-dt*(5+9*grip));
 const limit=c.route27?.065:.09+(1-grip)*.30;
 c.slip45=clamp(((c.slip45||0)-turn*(.25+.60*(1-grip)))*retention+windSlip89(c,Weather28.info(elapsed))*(1-retention),-limit,limit);
 c.heading45=c.a;return c.slip45;
}
// Wind acts sideways on moving cars, bounded so it cannot create speed or move stopped cars.
// V93: coherent travelling gusts, shared by physics, traffic and vegetation.
// Missing positions retain the reference wind (also useful for UI and unit tests).
function gustFactor93(w,x,y,t){if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(t))return 1;const strength=clamp(w.wind||0,0,1);if(!strength)return 1;const phase=x*.0028+y*.0017-t*1.25;return 1+strength*(.20*Math.sin(phase)+.10*Math.sin(phase*2.17+.8));}
function crossWind93(w,a,x,y,t){return clamp((-Math.sin(a)*(w.windX||0)+Math.cos(a)*(w.windY||0))*gustFactor93(w,x,y,t),-1,1);}
function windSlip89(c,w){if(!w.windX&&!w.windY)return 0;if(c.v<8||c.stop35>0)return 0;const cross=crossWind93(localWeather109(w,c.x,c.y),c.a,c.x,c.y,elapsed);return clamp(cross*weatherModel92(c)[3]*clamp(c.v/160,0,1.35),-.10,.10);}
// Only alter post-impact directional recovery, not HP, impulse or speed caps.
function impactGrip93(c){const g=Number.isFinite(c.gripMemory91)?clamp(c.gripMemory91,.4,1):1;return {yaw:1+(1-g)*.42,time:1+(1-g)*.55,slip:.15+(1-g)*.12};}
function windRoll93(c,w){if(!w.windX&&!w.windY)return 0;if(c.v<8||c.stop35>0||c.finished||c.dead>0)return 0;return clamp(crossWind93(localWeather109(w,c.x,c.y),c.a,c.x,c.y,elapsed)*weatherModel92(c)[3]*3*clamp(c.v/160,0,1),-.22,.22);}
function drift37(c,dt,grip=grip45(c)){
 if(c.crashTime37>0){c.a=wrap(c.a+(c.crashYaw37||0)*dt);c.crashYaw37*=Math.exp(-dt*5);c.crashTime37=Math.max(0,c.crashTime37-dt);}
 const heading=c.a+slip45(c,dt,grip);
 if(c.blastTime37<=0||!c.blastTime37)return {x:Math.cos(heading)*c.v*dt,y:Math.sin(heading)*c.v*dt};
 let vx=Math.cos(heading)*c.v+(c.blastVX37||0),vy=Math.sin(heading)*c.v+(c.blastVY37||0),scale=Math.min(1,speedLimit19(c)/Math.max(1,Math.hypot(vx,vy)));
 c.blastTime37=Math.max(0,c.blastTime37-dt);c.blastVX37*=Math.exp(-dt*6);c.blastVY37*=Math.exp(-dt*6);return {x:vx*scale*dt,y:vy*scale*dt};
}
function pickupSafe371(i){const b=bridgeAt25(i.s,18);return (!narrowBridge220(b)||Math.abs(i.lane)<=b.width/2-BRIDGE_EDGE412)&&extraSafe26(i.s,i.lane)&&!zoneAt25(i.s,i.lane,'lava')&&!obstacles.some(o=>Math.hypot(o.x-i.x,o.y-i.y)<o.r+40);}
function repairTarget37(c,p,lat){
 if(c.hp>policy39(c).repair&&wear111(c)<.28)return null;let best=null,score=-Infinity;
 for(const i of items){if(i.type!=='repair'||i.cd>0)continue;const d=(i.s-p.s+len)%len,off=Math.abs(i.lane-lat);if(d<8||d>560||off>d*.92+26)continue;
 if(!pickupSafe371(i))continue;
 let v=7-d/155-off/130-pickupContest47(c,i).penalty;if(v>score){score=v;best=i;}}
 return best;
}
// V36: shared HP-based vehicle condition; no extra HP damage.
// V63: persistent directional cosmetic damage; sum is bounded by actual missing HP.
function damageSector63(c,angle){return Number.isFinite(angle)?((Math.round(wrap(angle+Math.PI-c.a)/(Math.PI/2))%4)+4)%4:-1;}
function recordDamage63(c,amount,angle){if(!(amount>0))return;const d=c.damagePanels63??=[0,0,0,0],sector=damageSector63(c,angle);c.hitSector112=sector;if(sector<0){for(let i=0;i<4;i++)d[i]+=amount/4;}else d[sector]+=amount;repairPanels63(c);}
function repairPanels63(c,previousHP=null){const d=c.damagePanels63;if(!d)return;const total=d.reduce((a,b)=>a+b,0),missing=clamp(MAX_HP-c.hp,0,MAX_HP);let scale=total>missing&&total>0?missing/total:1;if(Number.isFinite(previousHP)&&previousHP<c.hp)scale=Math.min(scale,missing/Math.max(1,MAX_HP-previousHP));if(scale<1)for(let i=0;i<4;i++)d[i]*=scale;}
// V112: localized cosmetic effects follow the actual model silhouette. No changes to HP or hitboxes.
function damageAnchor112(model,sector){const side=model===1?4.5:9;return sector===0?[20,0]:sector===1?[0,side]:sector===2?[-20,0]:sector===3?[0,-side]:[0,0];}
function impactPoint112(c,angle){const m=c.model??0,p=damageAnchor112(m,damageSector63(c,angle)),w=m===3||m===5?1.08:1,dx=p[0]*CAR_SCALE41,dy=p[1]*CAR_SCALE41*w;return {x:c.x+Math.cos(c.a)*dx-Math.sin(c.a)*dy,y:c.y+Math.sin(c.a)*dx+Math.cos(c.a)*dy};}
function drawDamage112(g,c,model,low){const d=c.damagePanels63;if(!d||c.hp>=MAX_HP)return false;const base=g.globalAlpha;let visible=false;g.save();for(let i=0;i<4;i++){const n=clamp((d[i]||0)/34,0,1);if(n<.055)continue;visible=true;g.globalAlpha=base*(.22+.78*n)*(low?.85:1);g.drawImage(damageAtlas112[model][i],-32,-20,64,40);}g.restore();return visible;}
function drawHit112(g,c,model){const k=c.hitSector112??-1;g.save();g.globalAlpha*=clamp(c.hit*1.65,0,.38);g.drawImage(hitAtlas112[model][k>=0&&k<4?k:4],-32,-20,64,40);g.restore();}
function drawPanels63(x,c,low){const d=c.damagePanels63;if(!d||c.hp>=MAX_HP)return false;let visible=false;x.save();const inherited=x.globalAlpha;for(let i=0;i<4;i++){const n=clamp(d[i]/34,0,1);if(n<.055)continue;visible=true;x.save();x.translate(i===0?19:i===2?-20:0,i===1?8:i===3?-8:0);if(i===0||i===2)x.rotate(Math.PI/2);const w=3+n*6,h=1+n*1.8;x.globalAlpha=inherited*(.35+n*.44);ellipse(x,0,0,w,h,'#161c25');line(x,[[-w,-h*.4],[-w*.35,-h],[0,h*.25],[w*.65,-h*.45],[w,h*.1]],'#d1c1aa',.65);if(n>.38&&!low){x.globalAlpha=inherited*n*.7;line(x,[[-w*.75,h*.8],[-w*.20,h*.15],[w*.30,h*.9]],'#10171d',.8);line(x,[[w*.1,-h*.7],[w*.55,-h*1.25]],'#f0d5a7',.55);}x.restore();}x.restore();return visible;}
function condition36(c){const hp=clamp(c.hp,0,MAX_HP);return hp<=0?4:hp<=20?3:hp<=50?2:hp<=75?1:0;}
// V51: cosmetic damage is independent of lasting engine degradation. A full-health racer loses 20 HP per unshielded bullet.
// V180: bounded localized damage, scaled to actual missing HP. No extra damage or steering drift.
function panelCondition180(c){
 const d=c.damagePanels63,missing=clamp(MAX_HP-c.hp,0,MAX_HP);
 if(!d||!missing)return {engine:0,tires:0};
 const a=[0,1,2,3].map(i=>Math.max(0,Number.isFinite(d[i])?d[i]:0)),total=a[0]+a[1]+a[2]+a[3],scale=total>missing?missing/total:1;
 return {engine:clamp((a[0]*scale-12)/48,0,1),tires:clamp(((Math.max(a[1],a[3])+.65*Math.min(a[1],a[3]))*scale-12)/48,0,1)};
}
function damageGrip180(c){return 1-.12*panelCondition180(c).tires;}
function engineCondition36(c){const stage=condition36(c),phase=elapsed*8+c.id*1.7,engine=panelCondition180(c).engine;return {stage,accel:(stage===4?0:stage===3?.72:1)*(1-.18*engine),output:(stage===4?0:stage===3?.94-.025*(1+Math.sin(phase)):1)*(1-.06*engine),pitch:stage===3?1+.045*Math.sin(phase):1};}
function damageEffects36(c,dt){
 const stage=condition36(c);if(stage<2||stage===4||c.dead>0||c.finished){c.smokeClock36=0;c.sparkClock36=0;return;}
 c.smokeClock36=(c.smokeClock36||0)+dt;const interval=stage===3?.10:.25;
 if(c.smokeClock36>=interval){c.smokeClock36%=interval;if(smoke.length<150){let phase=elapsed*9+c.id*2,side=Math.sin(phase)*5;const panels=c.damagePanels63||[],sector=panels.reduce((best,v,i)=>v>(panels[best]||0)?i:best,0),anchor=damageAnchor112(c.model??0,sector),forward=anchor[0]*CAR_SCALE41,offset=anchor[1]*CAR_SCALE41+side;smoke.push({x:c.x+Math.cos(c.a)*forward-Math.sin(c.a)*offset,y:c.y+Math.sin(c.a)*forward+Math.cos(c.a)*offset,vx:Math.cos(c.a)*c.v*.42+Math.cos(phase)*7,vy:Math.sin(c.a)*c.v*.42-13,life:stage===3?1.55:1.0,max:stage===3?1.55:1.0,r:stage===3?9:5,damage36:stage,seed113:Math.sin(c.x*.039+c.y*.071)*10000});}}
 if(stage===3){c.sparkClock36=(c.sparkClock36||0)+dt;if(c.sparkClock36>=.34){c.sparkClock36%=.34;const phase=elapsed*11+c.id;for(let j=0;j<3&&fx.length<500;j++){let a=c.a+Math.PI+(j-1)*.55+.16*Math.sin(phase);fx.push({x:c.x+Math.cos(c.a)*9*CAR_SCALE41,y:c.y+Math.sin(c.a)*9*CAR_SCALE41,vx:Math.cos(a)*(45+j*23),vy:Math.sin(a)*(45+j*23),life:.22+j*.045,max:.36,col:j===1?'#fff0b1':'#ffad48',r:2.2});}}}else c.sparkClock36=0;
}
// V104: smooth world-space height field in game units. Distinct waves per circuit.
// V115: all drivable surfaces share a single level plane.
function terrain104(x,y,theme=activeLayout){return {z:150,dx:0,dy:0};}
function grade104(x,y,a,theme=activeLayout){return 0;}
// V105: signed vertical curvature and speed-dependent normal load. Arcade approximation, no airborne teleport.
function curvature105(x,y,a,theme=activeLayout){return 0;}
function contactLoad105(x,y,a,v,theme=activeLayout){return 1;}
function contactStep105(c,dt){const target=contactLoad105(c.x,c.y,c.a,c.v);const prior=c.contact105??1;c.contact105=mix(prior,target,1-Math.exp(-dt*(target<prior?17:9)));return c.contact105;}
function contactGrip105(grip,load){return clamp(grip*(1-.46*Math.max(0,1-load)),.4,1);}
// V106: bounded arcade micro-hop. Height is relative to the SAME road field as projectiles.
// Effective vertical gravity is deliberately tuned for visible small crest lifts, not a real-world unit.
const AIR_GRAVITY106=20,AIR_MAX106=8,AIR_TIME106=.75;
function resetAir106(c){c.air106=0;c.airVz106=0;c.airTime106=0;c.airPitch106=0;c.landing106=0;}
function airHeight106(c){return clamp(Number.isFinite(c.air106)?c.air106:0,0,AIR_MAX106);}
function airGrip106(c,g){return clamp(g*(airHeight106(c)>.08?.68:1-.13*clamp(c.landing106||0,0,1)),.25,1);}
function airStep106(c,oldX,oldY,dt){resetAir106(c);return 0;}
function airPose106(c,alpha=1,interpolate=false){const h=airHeight106(c);return interpolate?mix(c.prev?.air106??h,h,clamp(alpha,0,1)):h;}

// V107: local road wear, independent of the elevation field and of simulation RNG.
// Each patch is a smooth elliptical footprint, with baked artwork and a clear alternate lane.
const roughThemes107={emerald:{kind:'pothole',severity:.70,count:12,phase:.014},coast:{kind:'seam',severity:.55,count:10,phase:.035},neon:{kind:'patch',severity:.64,count:12,phase:.021},snow:{kind:'ice',severity:.83,count:12,phase:.044},canyon:{kind:'gravel',severity:.91,count:14,phase:.012},volcano:{kind:'fissure',severity:.95,count:14,phase:.029}};
const roughModels107=[1,1.19,.96,.72,1.23,.83];
let roughPatches107=[];
function prepareRough107(){
 const theme=roughThemes107[activeLayout]||roughThemes107.emerald;roughPatches107=[];
 for(let i=0;i<theme.count;i++){
  const rx=48+(i%4)*9,ry=26+(i%3)*5,side=i%2?1:-1,lane=side*(91+(i%3)*17);let found=false;
  for(let n=0;n<16&&!found;n++){
   const ss=((i+.62)/theme.count+theme.phase+n*.008)%1*len;
   if(Math.abs(ds25(ss,0))<240||bridges25.some(b=>Math.abs(ds25(ss,b.s))<b.half+rx+80))continue;
   const q=trackXY25(ss,lane),ux=Math.cos(q.a),uy=Math.sin(q.a);
   if(shortcut27&&branchNearest27(q.x,q.y).d<rx+shortcut27.width/2+25)continue;
   if(roughPatches107.some(p=>Math.hypot(p.x-q.x,p.y-q.y)<p.rx+rx+20))continue;
   if(obstacles.some(o=>!o.breakable26&&Math.hypot(o.x-q.x,o.y-q.y)<rx+o.r+12))continue;
   let safe=true;for(let k=0;k<12;k++){const a=k*TAU/12,x=q.x+ux*rx*Math.cos(a)-uy*ry*Math.sin(a),y=q.y+uy*rx*Math.cos(a)+ux*ry*Math.sin(a);if(nearest(x,y).d>road/2-23){safe=false;break;}}
   if(!safe)continue;
   roughPatches107.push({...q,s:ss,lane,rx,ry,ux,uy,kind:theme.kind,severity:theme.severity*(.78+.07*(i%4)),id:i});found=true;
  }
 }
}
function roughAt107(x,y){let v=0;for(const p of roughPatches107){const dx=x-p.x,dy=y-p.y;if(Math.abs(dx)>p.rx+3||Math.abs(dy)>p.rx+3)continue;const a=(dx*p.ux+dy*p.uy)/p.rx,b=(-dx*p.uy+dy*p.ux)/p.ry,r=a*a+b*b;if(r<1){const t=1-r;v=Math.max(v,p.severity*t*t*(3-2*t));}}return v;}
// V108: closest approach to an elliptical wear patch along each predicted lane segment.
function roughSegment108(p,a,b){
 const ax=a.x-p.x,ay=a.y-p.y,bx=b.x-p.x,by=b.y-p.y;
 if(Math.min(ax,bx)>p.rx||Math.max(ax,bx)<-p.rx||Math.min(ay,by)>p.rx||Math.max(ay,by)<-p.rx)return 0;
 const x=(ax*p.ux+ay*p.uy)/p.rx,y=(-ax*p.uy+ay*p.ux)/p.ry,dx=((bx-ax)*p.ux+(by-ay)*p.uy)/p.rx,dy=(-(bx-ax)*p.uy+(by-ay)*p.ux)/p.ry;
 const d=dx*dx+dy*dy,t=d>1e-12?clamp(-(x*dx+y*dy)/d,0,1):0,r=(x+t*dx)**2+(y+t*dy)**2;
 if(r>=1)return 0;const k=1-r;return p.severity*k*k*(3-2*k);
}
function roughForecast108(s,lat,goal,speed){
 const distance=clamp(speed*1.15,100,260);let peak=0,prev=trackXY25(s,lat);
 // Exponential lane response mirrors the steering commitment rather than teleporting into the destination lane.
 for(let i=1;i<=5;i++){const f=i/5,next=trackXY25(s+distance*f,mix(lat,goal,1-Math.exp(-2.5*1.15*f)));
  for(const p of roughPatches107){const ds=ds25(p.s,s);if(ds< -p.rx-80||ds>distance+p.rx+80)continue;peak=Math.max(peak,roughSegment108(p,prev,next));}prev=next;
 }return peak;
}
function roughPlanCost108(c,r,w){return r*roughSensitivity107(c)*(1+.30*wear111(c))*(88+42*clamp((w.wet||0)+.6*(w.snow||0),0,1))*clamp(c.v/160,.45,1.5);}
function roughSpeed108(c,r,w){return NORMAL_SPEED*(1-clamp(r*roughSensitivity107(c)*(1+.25*wear111(c))*(.14+.12*clamp((w.wet||0)+.6*(w.snow||0),0,1)),0,.28));}
function roughSensitivity107(c){return c.type==='traffic27'?(c.vehicle==='truck'?.85:c.vehicle==='armor'?.75:1):roughModels107[c.model]??1;}
function roughGrip107(c,g,r=roughAt107(c.x,c.y),w=Weather28.info(elapsed)){if(airHeight106(c)>.08)return g;const wet=clamp((w.wet||0)+.6*(w.snow||0),0,1);return clamp(g*(1-r*roughSensitivity107(c)*(.19+.10*wet))*(1-.10*wear111(c)),.27,1);}
// V111: bounded mechanical wear, independent of HP. Repair pickups restore both.
function wear111(c){return clamp(Number.isFinite(c.wear111)?c.wear111:0,0,1);}
function wearStep111(c,dt,r,w){
 if(c.dead>0||c.finished||airHeight106(c)>.08||!Number.isFinite(dt)||dt<=0)return wear111(c);
 const speed=clamp((c.v-105)/105,0,1.6),severity=clamp((r-.23)/.77,0,1),wet=clamp((w.wet||0)+.6*(w.snow||0),0,1);
 c.wear111=clamp(wear111(c)+dt*.19*severity*severity*speed*speed*roughSensitivity107(c)*(1+.22*wet),0,1);return c.wear111;
}
function repairWear111(c){c.wear111=Math.max(0,wear111(c)-.36);}
function resetRough107(c){c.roughPitch107=0;c.roughLevel107=0;}
function roughStep107(c,dt,r=roughAt107(c.x,c.y)){
 const level=c.dead>0||c.finished||airHeight106(c)>.08?0:r*clamp(c.v/170,0,1.4)*roughSensitivity107(c);
 const target=level*.038*(1+.32*wear111(c))*Math.sin(c.x*.13+c.y*.097);
 c.roughLevel107=mix(c.roughLevel107||0,level,1-Math.exp(-dt*15));
 c.roughPitch107=mix(c.roughPitch107||0,target,1-Math.exp(-dt*25));
 if(!level&&Math.abs(c.roughPitch107)<.00001)c.roughPitch107=0;
 return level;
}
function roughDrag107(c,dt,r){if(airHeight106(c)>.08||c.v<=0)return;c.v=Math.max(0,c.v-dt*14*r*roughSensitivity107(c)*clamp(c.v/75,0,1));}
function drawRough107(c){
 const palette={pothole:['#465058','#242f35','#a0a39a'],seam:['#7b7567','#454b4e','#c5bc9d'],patch:['#364354','#222f40','#879aaf'],ice:['#7d9baa','#4e6c81','#d1e7ed'],gravel:['#847463','#51483f','#d5b890'],fissure:['#56464a','#281f27','#b28b78']};
 for(const p of roughPatches107){const [base,deep,edge]=palette[p.kind];c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(p.rx,p.ry);c.beginPath();for(let k=0;k<24;k++){const a=k*TAU/24,r=.86+.09*Math.sin(k*2.7+p.id)+.04*Math.cos(k*4.1);k?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();c.fillStyle=base;c.globalAlpha=.73;c.fill();c.strokeStyle=edge;c.lineWidth=.025;c.globalAlpha=.40;c.stroke();c.clip();c.globalAlpha=.8;const shade=c.createLinearGradient(-.8,-1,.7,1);shade.addColorStop(0,'#ffffff13');shade.addColorStop(.47,'#ffffff00');shade.addColorStop(1,'#10182030');c.fillStyle=shade;c.fillRect(-1,-1,2,2);
  if(p.kind==='pothole'){for(let j=0;j<4;j++){const x=-.6+j*.36,y=.27*Math.sin(j*2.5+p.id);ellipse(c,x,y,.23,.35,'#111b2470');ellipse(c,x,y,.20,.32,deep);ellipse(c,x-.025,y+.10,.15,.18,base);line(c,[[x-.16,y-.18],[x-.06,y-.29],[x+.10,y-.24]],'#151e27',.028);line(c,[[x-.16,y+.18],[x+.04,y+.30],[x+.16,y+.12]],edge,.017);}}
  else if(p.kind==='seam'||p.kind==='patch'){for(let j=0;j<5;j++){const x=-.8+j*.37;line(c,[[x,-1],[x+.05,-.35],[x-.08,.1],[x+.07,.53],[x,1]],deep,.045);line(c,[[x+.055,-.9],[x+.11,-.34],[x-.025,.11],[x+.12,.5]],edge,.012);}}
  else{for(let j=0;j<38;j++){const a=j*2.399+p.id,r=Math.sqrt((j+.5)/38)*.93,x=Math.cos(a)*r,y=Math.sin(a)*r;ellipse(c,x,y,.035+.02*(j%3),.045+.018*(j%4),j%3?edge:deep);}}
  if(p.kind!=='seam'){for(let j=0;j<5;j++){const x=-.72+j*.34,y=.36*Math.sin(j*1.9+p.id);line(c,[[x,-.8],[x+.13,y-.12],[x-.04,y+.12],[x+.18,.83]],deep,.023);line(c,[[x-.04,y+.12],[x-.25,y+.33]],deep,.017);}}
  c.restore();
 }
}
function gradeCruise104(target,g){return target*clamp(1-g*.78,.75,1.24);}
function descentLimit104(g,grip){return NORMAL_SPEED*(1-clamp(-g-.075,0,.24)*(.45+.65*(1-grip)));}
function powertrain19(c,ctrl,dt,grip=grip45(c),grade=0){
 const oldV46=c.v;c.brake65=ctrl.manual198?!!ctrl.brake||ctrl.want===0&&c.v>2:ctrl.want<Math.min(NORMAL_SPEED,c.v-8)||ctrl.want<=76;
 if(c.stop35>0){c.v=0;c.boosting=false;c.load46=mix(c.load46||0,-1,Math.min(1,dt*9));return;}
 const hardStagger178=c.weaponStagger35>0&&(c.stun>0||c.stop35>0||c.weaponStagger35>.23);
 c.boosting=!!ctrl.boost&&!ctrl.brake&&!hardStagger178&&ctrl.want>76&&c.nitro>1&&c.stun<=0;
 let target=clamp(ctrl.want,0,NORMAL_SPEED);
 // V201: in hold-to-drive, blend Nitro in progressively above the engagement threshold.
 if(c.boosting){const extra=ctrl.manual198?(NITRO_SPEED-NORMAL_SPEED)*clamp((target-76)/(NORMAL_SPEED-76),0,1):NITRO_SPEED-NORMAL_SPEED;target=Math.min(NITRO_SPEED,target+extra);c.nitro=Math.max(0,c.nitro-dt*NITRO_DRAIN);if(c.nitro<=0){c.boosting=false;target=Math.min(target,NORMAL_SPEED)}}else c.nitro=Math.min(100,c.nitro+dt*NITRO_REGEN);
 const condition=engineCondition36(c);target*=condition.output;
 // V200: progressive traction loss across the whole manual throttle range, no 76-unit plateau.
 if(ctrl.manual198)target*=1-.24*(1-clamp(grip,0,1))*clamp(target/76,0,1);else if(target>76)target=Math.max(76,target*(1-.24*(1-grip)));
 if(c.stun>0)target*=.25;
 if(hardStagger178)target=Math.min(target,55);
 if(c.stop35>0){c.v=0;c.boosting=false;return;}
 target=gradeCruise104(target,grade);if(ctrl.brake)target=Math.min(target,oldV46);if(grade!==0){if(ctrl.manual198){if(hardStagger178)target=Math.min(target,55);}else if(ctrl.want<=76||c.stun>0||hardStagger178)target=Math.min(target,ctrl.want<=76?76:hardStagger178?55:NITRO_SPEED);}c.v=mix(c.v,target,1-Math.exp(-dt*(target<c.v?3.5*(.20+.80*grip):2.45*condition.accel*(.32+.68*grip))));if(ctrl.manual198&&ctrl.want===0){const decel=ctrl.brake?8:5.5;c.v=Math.min(c.v,oldV46*Math.exp(-dt*decel*(.30+.70*grip)));if(c.v<2)c.v=0;}if(target>0&&c.hp>0)c.v-=grade*95*dt*clamp(c.v/35,0,1)*(ctrl.manual198?clamp(target/24,0,1):1);capSpeed19(c);c.load46=mix(c.load46||0,clamp((c.v-oldV46)/Math.max(dt,1e-6)/280,-1,1),Math.min(1,dt*9));
}

// V100: independent world-space circuit designs. Constant 424-unit driving width.
// Keep stable map IDs for championships, music, weather and saved preferences.
const shapes25={
 emerald:[[350,1300],[950,260],[1600,360],[2090,690],[2740,490],[3250,1260],[2100,1300],[1250,1180]],
 coast:[[330,1300],[330,790],[850,370],[1500,270],[2240,310],[2860,510],[3260,850],[3260,1300]],
 neon:[[330,440],[830,280],[1390,610],[1950,280],[2510,590],[3240,280],[3240,1300],[2500,1110],[1750,1300],[330,1300]],
 snow:[[340,1110],[950,270],[1730,380],[2380,280],[3260,900],[2750,1320],[2050,1080],[1260,1300]].reverse(),
 canyon:[[330,300],[3270,300],[3270,1300],[2600,1300],[2180,800],[1410,800],[1000,1300],[330,1300]],
 volcano:[[340,790],[950,290],[2500,290],[3260,620],[3100,1300],[2200,1300],[1750,1000],[900,1300]]
};
const cornerRadius100={emerald:255,coast:260,neon:260,snow:265,canyon:260,volcano:265};
const mapNames={emerald:tr28('s1'),coast:tr28('s2'),neon:tr28('s3'),snow:tr28('s4'),canyon:tr28('s5'),volcano:tr28('s6')};
const legacyNames25={harbor:tr28('s7'),alpine:'Alpine',sakura:'Sakura',orbit:'Orbit',forest:'Jade',desert:'Dune'};
const mapBase={canyon:'desert',volcano:'desert'};
const challenge25={emerald:tr28('s8'),coast:tr28('s9'),neon:tr28('s10'),snow:tr28('s11'),canyon:tr28('s12'),volcano:tr28('s13')};
let dynamic26=[],broken26=[];
let path=[],len=0,N=0,activeLayout='',segments=[],obstacles=[],spatial=new Map(),CELL=160,SEARCH=330,bridges25=[],zones25=[],turrets25=[],straight25=[],landmark25={x:W/2,y:H/2,scale:1};
function buildPath(theme){
 const vertices=shapes25[theme]||shapes25.emerald, corners=[];let pts=[];
 const radius=cornerRadius100[theme]||300;
 const trims=vertices.map(([x,y],i)=>{let p=vertices[(i+vertices.length-1)%vertices.length],q=vertices[(i+1)%vertices.length],a=Math.atan2(y-p[1],x-p[0]),b=Math.atan2(q[1]-y,q[0]-x);return radius*Math.tan(Math.abs(wrap(b-a))/2);});for(let i=0;i<vertices.length;i++){let j=(i+1)%vertices.length,l=Math.hypot(vertices[j][0]-vertices[i][0],vertices[j][1]-vertices[i][1])*(theme==='volcano'?1:.96),sum=trims[i]+trims[j];if(sum>l){trims[i]*=l/sum;trims[j]*=l/sum;}}
 const add=(x,y)=>{if(!pts.length||Math.hypot(x-pts.at(-1)[0],y-pts.at(-1)[1])>.001)pts.push([x,y])};
 for(let i=0;i<vertices.length;i++){let [x,y]=vertices[i],prev=vertices[(i+vertices.length-1)%vertices.length],next=vertices[(i+1)%vertices.length],l=Math.hypot(x-prev[0],y-prev[1]),m=Math.hypot(next[0]-x,next[1]-y),ux=(x-prev[0])/l,uy=(y-prev[1])/l,vx=(next[0]-x)/m,vy=(next[1]-y)/m,turn=Math.atan2(ux*vy-uy*vx,ux*vx+uy*vy),sg=Math.sign(turn),k=Math.tan(Math.abs(turn)/2),trim=trims[i],r=trim/k,entry=[x-ux*trim,y-uy*trim],exit=[x+vx*trim,y+vy*trim],cx=entry[0]-uy*sg*r,cy=entry[1]+ux*sg*r;corners.push({entry,exit,cx,cy,r,turn});}
 let starts=[];for(let i=0;i<corners.length;i++){const q=corners[i],p=corners[(i+corners.length-1)%corners.length],d=Math.hypot(q.entry[0]-p.exit[0],q.entry[1]-p.exit[1]),n=Math.max(1,Math.ceil(d/7));let mid=pts.length+Math.round(n/2);for(let j=0;j<=n;j++)add(mix(p.exit[0],q.entry[0],j/n),mix(p.exit[1],q.entry[1],j/n));starts.push({i:Math.min(mid,pts.length-1),d});let a=Math.atan2(q.entry[1]-q.cy,q.entry[0]-q.cx),nn=Math.ceil(Math.abs(q.turn)*q.r/7);for(let j=1;j<=nn;j++)add(q.cx+q.r*Math.cos(a+q.turn*j/nn),q.cy+q.r*Math.sin(a+q.turn*j/nn));}
 if(Math.hypot(pts[0][0]-pts.at(-1)[0],pts[0][1]-pts.at(-1)[1])<.01)pts.pop();let si=starts.sort((a,b)=>b.d-a.d)[0].i;pts=pts.slice(si).concat(pts.slice(0,si));path=[];len=0;for(let [x,y] of pts){if(path.length)len+=Math.hypot(x-path.at(-1).x,y-path.at(-1).y);path.push({x,y,s:len})}len+=Math.hypot(path[0].x-path.at(-1).x,path[0].y-path.at(-1).y);N=path.length;segments=path.map((p,i)=>{let q=path[(i+1)%N],dx=q.x-p.x,dy=q.y-p.y,d2=dx*dx+dy*dy;return {x:p.x,y:p.y,s:p.s,dx,dy,inv:1/d2,l:Math.sqrt(d2),a:Math.atan2(dy,dx)}});spatial=new Map();for(let seg of segments){let x0=Math.floor((Math.min(seg.x,seg.x+seg.dx)-SEARCH)/CELL),x1=Math.floor((Math.max(seg.x,seg.x+seg.dx)+SEARCH)/CELL),y0=Math.floor((Math.min(seg.y,seg.y+seg.dy)-SEARCH)/CELL),y1=Math.floor((Math.max(seg.y,seg.y+seg.dy)+SEARCH)/CELL);for(let i=x0;i<=x1;i++)for(let j=y0;j<=y1;j++){let k=i+','+j;if(!spatial.has(k))spatial.set(k,[]);spatial.get(k).push(seg)}}activeLayout=theme;
 straight25=path.filter(p=>Math.abs(wrap(point(p.s-145).a-point(p.s+145).a))<.045).map(p=>p.s);
 // Find an interior location with enough clearance for a detailed landmark.
 landmark25={x:W/2,y:H/2,scale:.35};let best=0;for(let y=360;y<H-300;y+=50)for(let x=350;x<W-300;x+=50){let inside=false;for(let i=0,j=N-1;i<N;j=i++){let a=path[i],b=path[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)inside=!inside;}if(!inside)continue;let d=nearest(x,y).d;if(d>best){best=d;landmark25={x,y,scale:clamp((d-road/2-35)/245,.35,1.15)}}}
}
// V27: alternate routes, moving traffic, shared weather and scenic detail.
let shortcut27=null,traffic27=[],weather27='clear',scenery27=[],shortcutHazard27=null;
// V103: immutable shortcut geometry cached per route; no per-segment atan2 in projection.
const branchGeometry103=new WeakMap();
function branchSegments103(b){let seg=branchGeometry103.get(b);if(seg)return seg;seg=b.pts.slice(0,-1).map((p,i)=>{const q=b.pts[i+1],dx=q.x-p.x,dy=q.y-p.y,d2=dx*dx+dy*dy;return {x:p.x,y:p.y,dx,dy,d2,a:Math.atan2(dy,dx),l:Math.sqrt(d2)};});branchGeometry103.set(b,seg);return seg;}
function branchPoint27(b,u){u=clamp(u,0,1);const n=b.pts.length-1,i=Math.min(n-1,Math.floor(u*n)),f=u*n-i,p=b.pts[i],q=b.pts[i+1],seg=branchSegments103(b)[i];return {x:mix(p.x,q.x,f),y:mix(p.y,q.y,f),a:seg.a,u};}
function branchNearest27(x,y){const b=shortcut27;if(!b)return null;const seg=branchSegments103(b);let best=Infinity,win=0,frac=0,xx=0,yy=0;for(let i=0;i<seg.length;i++){const p=seg[i],f=clamp(((x-p.x)*p.dx+(y-p.y)*p.dy)/(p.d2||1),0,1),px=p.x+p.dx*f,py=p.y+p.dy*f,d=(x-px)**2+(y-py)**2;if(d<best){best=d;win=i;frac=f;xx=px;yy=py;}}const u=(win+frac)/seg.length;return {x:xx,y:yy,d:Math.sqrt(best),a:seg[win].a,u,s:b.start+u*b.span};}
function createRoute27(){shortcut27=null;scenery27=[];shortcutHazard27=null;
 // V101: technical S-shaped bypasses, including Coast; narrow single-file deck.
 let best=-Infinity;
 for(let start=350;start<len-1250;start+=100)for(let span of [1150,1350,1550,1750,1950,2200]){
  if(start+span>len-350||bridges25.some(b=>Math.abs(ds25(start,b.s))<b.half+230||Math.abs(ds25(start+span,b.s))<b.half+230))continue;
  let p=point(start),q=point(start+span),d=Math.hypot(q.x-p.x,q.y-p.y);if(d>span*.79||d<420)continue;
  const h=d*.25,a={x:p.x+Math.cos(p.a)*h,y:p.y+Math.sin(p.a)*h},z={x:q.x-Math.cos(q.a)*h,y:q.y-Math.sin(q.a)*h},nx=-(q.y-p.y)/d,ny=(q.x-p.x)/d;
  for(const amp of [62,-62,42,-42]){let raw=[],length=0,gap=0,ok=true;
   for(let i=0;i<=96;i++){let t=i/96,k=1-t,off=amp*Math.sin(2*Math.PI*t)*Math.sin(Math.PI*t)**2,x=k*k*k*p.x+3*k*k*t*a.x+3*k*t*t*z.x+t*t*t*q.x+nx*off,y=k*k*k*p.y+3*k*k*t*a.y+3*k*t*t*z.y+t*t*t*q.y+ny*off,n=nearest(x,y);if(x<90||x>W-90||y<90||y>H-90||n.d<265&&(n.s<start-120||n.s>start+span+120)){ok=false;break;}if(i)length+=Math.hypot(x-raw.at(-1).x,y-raw.at(-1).y);raw.push({x,y,s:length});gap=Math.max(gap,n.d);}
   if(!ok||gap<245||length>span*.87)continue;
   let pts=[],j=0;for(let i=0;i<=48;i++){let ss=length*i/48;while(j<raw.length-2&&raw[j+1].s<ss)j++;let a=raw[j],b=raw[j+1],f=(ss-a.s)/(b.s-a.s||1);pts.push({x:mix(a.x,b.x,f),y:mix(a.y,b.y,f)});}
   let bend=0,maxBend=0;for(let i=1;i<48;i++){let a=pts[i-1],b=pts[i],c=pts[i+1],v=Math.abs(wrap(Math.atan2(c.y-b.y,c.x-b.x)-Math.atan2(b.y-a.y,b.x-a.x)));bend+=v;maxBend=Math.max(maxBend,v);}
   if(maxBend/(length/48)>.016||bend<.9)continue;
   let score=span-length+gap*.2+bend*45+Math.abs(amp);if(score>best){best=score;shortcut27={start,span,pts,length,width:66,bend101:bend,amp101:amp};}
  }
 }
 if(shortcut27){shortcutHazard27={u:.53,phase:0};
  let bestClear=-Infinity,found=null;for(let y=300;y<H-260;y+=40)for(let x=300;x<W-260;x+=40){let inside=false;for(let i=0,j=N-1;i<N;j=i++){let a=path[i],b=path[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)inside=!inside;}if(!inside)continue;let clear=Math.min(nearest(x,y).d-road/2-25,branchNearest27(x,y).d-shortcut27.width/2-30);if(clear>bestClear){bestClear=clear;found={x,y,scale:clamp(clear/245,.22,1.15)};}}if(found)landmark25=found;
 }
 // Scenic mountains/waterfalls outside the road and branch, plus a transparent cutaway tunnel.
 let old=seed;seed=27037;for(let i=0;i<65;i++){let x=90+rng()*(W-180),y=110+rng()*(H-190),r=64+rng()*55;if(nearest(x,y).d<road/2+r+28||shortcut27&&branchNearest27(x,y).d<r+110||Math.hypot(x-landmark25.x,y-landmark25.y)<220||scenery27.some(a=>Math.hypot(a.x-x,a.y-y)<a.r+r+12))continue;scenery27.push({x,y,r,water:(activeLayout==='coast'||activeLayout==='snow')&&scenery27.length%3===0});if(scenery27.length>=10)break;}seed=old;
}
// V193: footprint-aware traffic avoids hazardous terrain, not just physical obstacles.
function trafficTerrain193(o,s,lane){
 const margin=Math.min(38,o.r*.66),long=Math.min(54,o.r),bridge=bridgeAt25(s,long);let risk=0;
 if(bridge)risk=Math.max(risk,Math.abs(lane)+margin-bridge.width/2);
 for(const z of [...zones25,...dynamic26]){if(!['lava','collapse','drawbridge'].includes(z.type)||Math.abs(ds25(s,z.s))>z.half+long)continue;
  if(lane+margin>z.lo&&lane-margin<z.hi)risk=Math.max(risk,Math.min(lane+margin-z.lo,z.hi-lane+margin));}
 return Math.max(0,risk);
}
function trafficTerrainPlan193(o,target,cruise){
 const look=Math.max(220,o.v*3),long=Math.min(54,o.r),hazards=[];
 for(const z of [...zones25,...dynamic26]){if(!['lava','collapse','drawbridge'].includes(z.type))continue;const d=ds25(z.s,o.s);if(d+z.half+long<0||d-z.half-long>look)continue;hazards.push({start:Math.max(0,d-z.half-long),end:d+z.half+long});}
 for(const b of bridges25){const d=ds25(b.s,o.s);if(d+b.half+long>=0&&d-b.half-long<=look)hazards.push({start:Math.max(0,d-b.half-long),end:d+b.half+long});}
 if(!hazards.length)return {target,cruise};
 const candidates=[target,o.lane,0,-50,50,-100,100,-150,150,-190,190];let best=null;
 for(const lane of candidates){let risk=0;for(const h of hazards){const t=h.start/Math.max(35,o.v),pred=mix(o.lane,lane,1-Math.exp(-2*t));const a=trafficTerrain193(o,o.s+h.start,pred),b=trafficTerrain193(o,o.s+(h.start+h.end)/2,lane);risk+=a*12+b*80;}const cost=risk+Math.abs(lane-target)*.22+Math.abs(lane-o.lane)*.05;if(!best||cost<best.cost)best={lane,cost};}
 target=best.lane;
 for(const h of hazards){const t=h.start/Math.max(35,o.v),pred=mix(o.lane,target,1-Math.exp(-2*t));if(trafficTerrain193(o,o.s+h.start,pred)>0.05)cruise=Math.min(cruise,Math.sqrt(2*85*Math.max(0,h.start-5)));}
 return {target,cruise};
}
// V261: allow traffic to react to visible mines ahead without exceeding its normal speed.
function trafficMinePlan261(o,target,cruise){
 if(!mines.length)return {target,cruise};
 const speed=Math.max(35,o.v,cruise),look=Math.min(260,Math.max(140,speed*2.5));
 const edge=road/2-o.r-8,margin=60+o.r*(1-1/CAR_SCALE41)+8,near=[];
 for(const m of mines){
  if(m.life<=0||m.age<.35||Math.hypot(m.x-o.x,m.y-o.y)>look+margin)continue;
  const p=nearest(m.x,m.y),gap=ds25(p.s,o.s);
  if(gap< -margin||gap>look||p.d>edge+margin||m.life<Math.max(0,(gap-margin)/speed))continue;
  near.push({gap,lane:lateral25(m,p),life:m.life});
 }
 if(!near.length)return {target,cruise};
 const times=[0,.25,.5,.75,1,1.25,1.5,1.75,2,2.25,2.5];
 const pose=(l,t)=>mix(o.lane,l,1-Math.exp(-2*t*(o.laneResponse89??1)));
 const risk=l=>{let d=Infinity;for(const m of near)for(const t of times){if(t>m.life)continue;d=Math.min(d,Math.hypot(m.gap-speed*t,m.lane-pose(l,t)));}return d;};
 if(risk(target)>=margin)return {target,cruise};
 const safe=l=>{
  if(risk(l)<margin)return false;
  for(const t of times){
   const s=o.s+speed*t,lane=pose(l,t);
   if(trafficTerrain193(o,s,lane)>.001)return false;
   const q=trackXY25(s,lane);
   for(const p of obstacles){
    if(p===o||Math.hypot(p.x-o.x,p.y-o.y)>look+o.r+p.r+40)continue;
    const ps=p.type==='traffic27'?trackXY25(p.s+Math.max(0,p.v||0)*t,obstacleLane58(p,t)):p;
    if(Math.hypot(q.x-ps.x,q.y-ps.y)<o.r+p.r+8)return false;
   }
   for(const c of cars){
    if(c.finished||c.dead>0||Math.hypot(c.x-o.x,c.y-o.y)>look+190)continue;
    const v=velocity59(c);if(Math.hypot(q.x-c.x-v.x*t,q.y-c.y-v.y*t)<o.r+CAR_OBSTACLE41+8)return false;
   }
  }return true;
 };
 let best=null;
 if(!bridgeApproach25(o.s))for(const l of [...new Set([o.lane,0,-edge,-edge*.65,-edge*.3,edge*.3,edge*.65,edge])]){
  if(!safe(l))continue;const cost=Math.abs(l-target)+Math.abs(l-o.lane)*.3;
  if(!best||cost<best.cost)best={l,cost};
 }
 if(best)return {target:best.l,cruise};
 // No safe lane: slow before the mine using the existing traffic powertrain.
 for(const m of near)if(m.gap>0&&(Math.abs(m.lane-o.lane)<margin+20||Math.abs(m.lane-target)<margin+20))cruise=Math.min(cruise,Math.sqrt(2*85*Math.max(0,m.gap-margin-o.v*.35)));
 return {target,cruise};
}
function trafficTerrainMove193(o,s,lane){const before=trafficTerrain193(o,o.s,o.lane),after=trafficTerrain193(o,s,lane);return after<=.001||after<before-1e-6;}
// V192: traffic plans around physical obstacles; safe replacement and final contact guard.
function trafficSpawnClear192(o,checkCars=true){
 const q=nearest(o.x,o.y);if(q.d>road/2-o.r-5||Math.abs(ds25(q.s,o.s))>50)return false;
 if(obstacles.some(p=>p!==o&&Math.hypot(p.x-o.x,p.y-o.y)<p.r+o.r+12))return false;
 if(trafficTerrain193(o,o.s,o.lane)>0)return false;
 if(checkCars&&mines.some(m=>m.life>0&&Math.hypot(m.x-o.x,m.y-o.y)<60+o.r))return false;
 if(zoneAt25(o.s,o.lane,'lava')||activeZone26(o.s,o.lane,'collapse')||activeZone26(o.s,o.lane,'drawbridge'))return false;
 return !checkCars||!cars.some(c=>!c.finished&&c.dead<=0&&Math.hypot(c.x-o.x,c.y-o.y)<150);
}
function trafficPlan192(o,target,cruise){
 const bridge=bridgeApproach25(o.s),look=Math.max(210,o.v*2.5),block=[];
 for(const p of obstacles){if(p===o||p.type==='traffic27'||!Number.isFinite(p.s))continue;const gap=ds25(p.s,o.s);if(gap < -o.r-p.r||gap>look+p.r)continue;block.push({gap,lane:p.lane,r:p.r+o.r+15});}
 if(!block.length)return {target,cruise};
 const candidates=bridge?[0]:[target,o.lane,-190,-150,-105,-50,0,50,105,150,190];let best=null;
 for(const lane of candidates){let risk=0;for(const b of block){const time=Math.max(0,b.gap-b.r)/Math.max(40,o.v),pred=mix(o.lane,lane,1-Math.exp(-2*time));const overlap=Math.max(0,b.r-Math.abs(pred-b.lane));risk+=overlap*(2+200/(Math.max(0,b.gap)+50))+Math.max(0,b.r+8-Math.abs(lane-b.lane))*12;}const cost=risk+Math.abs(lane-target)*.13+Math.abs(lane-(o.target58??o.lane))*.07;if(!best||cost<best.cost)best={lane,cost};}
 target=best.lane;
 for(const b of block){const gap=b.gap-b.r,tt=Math.max(0,gap)/Math.max(40,o.v),pred=mix(o.lane,target,1-Math.exp(-2*tt));if(Math.abs(pred-b.lane)<b.r&&b.gap>=-b.r){cruise=Math.min(cruise,Math.sqrt(Math.max(0,2*95*(gap-7))));}}
 return {target,cruise};
}
// V222: validate the whole movement segment, not just the endpoint. Existing overlap may only decrease.
function trafficSweptClear222(o,p,a,r){const dx=p.x-o.x,dy=p.y-o.y,ox=o.x-a.x,oy=o.y-a.y,old2=ox*ox+oy*oy,limit=Math.min(r,Math.sqrt(old2))-1e-5; if(limit<=0)return true;const len2=dx*dx+dy*dy;if(len2<=1e-12)return true;const t=clamp(-(ox*dx+oy*dy)/len2,0,1),x=ox+dx*t,y=oy+dy*t;return x*x+y*y>=limit*limit;}
function trafficMoveClear192(o,p){for(const c of cars){if(c.finished||c.dead>0)continue;if(!trafficSweptClear222(o,p,c,o.r+CAR_OBSTACLE41))return false;}for(const a of obstacles){if(a===o)continue;if(!trafficSweptClear222(o,p,a,o.r+a.r+2))return false;}return true;}
// V256: the two heavy traffic vehicles share level-4 cruise in real time.
// Keep velocities in simulation units so collision prediction remains consistent.
function armedTruck255(o){return o.type==='traffic27'&&(o.vehicle==='truck'||o.vehicle==='armor');}
function truckPace255(){return PACE79[3]/PACE79[racePace79-1];}
function trafficCruise255(o){return armedTruck255(o)?84*truckPace255():115;}
function createTraffic27(){traffic27=[];let n=activeLayout==='neon'?3:2;for(let i=0;i<n;i++){let s=(.12+i*.33)*len;let type=['truck','armor','service'][i%3],lane=i%2?160:-160;let o={...trackXY25(s,lane),s,lane,base:lane,id:-100-i,r:(type==='truck'?35:29)*CAR_SCALE41,type:'traffic27',vehicle:type,v:type==='truck'?84:type==='armor'?100:115,hp27:type==='armor'?60:30,phase:i*3,amp:0};o.v=trafficCruise255(o);traffic27.push(o);if(trafficSpawnClear192(o,false))obstacles.push(o);else{let found=false;for(const offset of [75,-75,150,-150,225,-225]){const ss=(s+offset+len)%len;for(const l of [lane,-lane,0]){Object.assign(o,trackXY25(ss,l),{s:ss,lane:l});if(trafficSpawnClear192(o,false)){found=true;break;}}if(found)break;}if(found){o.base=o.lane;obstacles.push(o);}else{o.down=1;Object.assign(o,trackXY25(s,lane),{s,lane});}}}weather27='clear';Weather28.reset(activeLayout);}
function trafficWeather89(o,w){if(dryWeather137(w))return {speed:1,response:1,offset:0};w=localWeather109(w,o.x,o.y);const a=point(o.s).a,cross=crossWind93(w,a,o.x,o.y,elapsed);return {speed:Math.min(1-.30*(1-w.grip),.72+.28*w.visibility),response:.32+.68*w.grip,offset:cross*(o.vehicle==='truck'?15:o.vehicle==='armor'?5:10)};}
// V182: replacement traffic is a fresh vehicle, not the destroyed vehicle's stale collision state.
function resetTraffic182(o){o.jam218=null;o.retaliation219=null;o.contactCars219=null;o.fall196=null;o.hp27=o.vehicle==='armor'?60:30;o.v=trafficCruise255(o);o.down=0;o.side58=0;o.kickSide183=0;o.decel66=0;o.target58=o.lane;o.prev58=null;o.contact105=1;resetAir106(o);o.snowCoat94=o.prevSnowCoat94=0;resetSurfaceCoat95(o);resetRough107(o);o.wear111=0;}
// V183: transient lateral velocity after impact. Lane-following gradually restores the trajectory.
function trafficLane183(o,target,dt,response,bridge=false){const k=Number.isFinite(o.kickSide183)?o.kickSide183:0,decay=Math.exp(-dt*5),shift=k*(1-decay)/5;o.kickSide183=bridge?0:k*decay;return clamp(mix(o.lane,target,1-Math.exp(-dt*2*response))+(bridge?0:shift),-(road/2-o.r-8),road/2-o.r-8);}
// V194: use time-to-contact and relative longitudinal velocity for race traffic.
function trafficRaceBrake194(o,c,cruise){
 if(c.dead>0||c.finished)return cruise;
 const q=nearest(c.x,c.y);if(q.d>road/2+CAR_OBSTACLE41)return cruise;
 const gap=ds25(q.s,o.s),along=c.v*Math.cos(wrap(c.a-q.a)),closing=o.v-along;
 if(gap<=0||closing<=0)return cruise;
 const lane=lateral25(c,q),clearance=o.r+CAR_OBSTACLE41+12;
 if(Math.abs(lane-o.lane)>clearance+18)return cruise;
 const free=Math.max(0,gap-clearance),look=Math.max(145,closing*1.7+clearance);
 if(gap>look)return cruise;
 const safe=Math.sqrt(2*95*free);
 // Oncoming drivers cannot be assumed to brake. Ease off earlier; keep the existing contact response.
 return Math.min(cruise,Math.max(0,along>=0?along+safe:safe+along*.55));
}
// V221: seek an open lane BEFORE congestion, using physical positions at shortcut merges.
function trafficRaceAvoid221(o,target,cruise){
 const edge=road/2-o.r-8,look=Math.max(220,o.v*3.1),margin=o.r+CAR_OBSTACLE41+18,block=[];
 if(bridgeApproach25(o.s))return target;
 for(const c of cars){if(c.finished||c.dead>0)continue;
  // Broad phase in world space keeps remote shortcut traffic out of the planner.
  if(Math.hypot(c.x-o.x,c.y-o.y)>look+220)continue;
  const q=nearest(c.x,c.y),gap=ds25(q.s,o.s);if(q.d>road/2+CAR_OBSTACLE41||gap<-margin||gap>look+margin)continue;
  const along=c.v*Math.cos(wrap(c.a-q.a));if(gap>margin&&along>=Math.max(o.v,cruise)+10)continue;
  block.push({gap,lane:lateral25(c,q),r:margin});
 }
 if(!block.length||!block.some(b=>Math.abs(target-b.lane)<margin+12||Math.abs(o.lane-b.lane)<margin+12))return target;
 const candidates=[clamp(target,-edge,edge),o.lane,-edge,-edge*.67,-edge*.34,0,edge*.34,edge*.67,edge];let best=null;
 for(const lane of candidates){let cost=Math.abs(lane-target)*.20+Math.abs(lane-o.lane)*.08;
  for(const b of block){const t=Math.max(0,b.gap-b.r)/Math.max(35,o.v),pred=mix(o.lane,lane,1-Math.exp(-2*t));cost+=Math.max(0,b.r-Math.abs(pred-b.lane))*3+Math.max(0,b.r+12-Math.abs(lane-b.lane))*12;}
  // Do not deliberately steer into another traffic vehicle, turret or hazardous lane.
  for(const p of obstacles){if(p===o||!Number.isFinite(p.s))continue;const gap=ds25(p.s,o.s);if(gap<-o.r-p.r||gap>look+p.r)continue;cost+=Math.max(0,o.r+p.r+12-Math.abs(lane-p.lane))*16;}
  for(const d of [0,look*.35,look*.7,look])cost+=trafficTerrain193(o,o.s+d,lane)*80;
  if(!best||cost<best.cost)best={lane,cost};
 }
 return best?best.lane:target;
}
// V195: bounded replacement search. Never teleport a live vehicle or replace one near an active racer.
function trafficReplacement195(o){
 const valid=q=>trafficSpawnClear192(q)&&!cars.some(c=>!c.finished&&c.dead<=0&&((q.s-c.s+len)%len<330&&(q.s-c.s+len)%len>0))&&!traffic27.some(p=>p!==o&&obstacles.includes(p)&&Math.hypot(p.x-q.x,p.y-q.y)<125);
 if(valid(o))return {s:o.s,lane:o.lane,x:o.x,y:o.y,a:point(o.s).a};
 // Allow the original position a short opportunity to clear; then try bounded alternatives.
 if(elapsed<(o.down||0)+2)return null;
 for(const offset of [180,-180,360,-360,540,-540,720,-720]){const s=(o.s+offset+len)%len;for(const lane of [o.base,-o.base,0]){const q={...o,...trackXY25(s,lane),s,lane};if(valid(q))return {s,lane,x:q.x,y:q.y,a:q.a};}}
 return null;
}
// V218: local congestion recovery. Check actual world-space clearance, including racers.
function jamActors218(o,traffic){const a=[];for(const p of obstacles)if(p!==o)a.push({p,r:p.r+(traffic?o.r:CAR_OBSTACLE41)+3});for(const m of mines)if(m.life>0&&m.owner!==o)a.push({p:m,r:MINE_DAMAGE412+(traffic?o.r:CAR_OBSTACLE41)+6});for(const c of cars)if(c!==o&&!c.finished&&c.dead<=0)a.push({p:c,r:(traffic?o.r+CAR_OBSTACLE41:62)+3});return a;}
function jamGround218(o,s,lane,traffic){const q=trackXY25(s,lane),n=nearest(q.x,q.y),edge=road/2-(traffic?o.r+5:CAR_EDGE412);if(n.d>edge||Math.abs(ds25(n.s,s))>50)return false;const b=bridgeAt25(s,traffic?o.r:36);if(narrowBridge220(b)&&Math.abs(lane)>b.width/2-(traffic?o.r:BRIDGE_EDGE412))return false;return traffic?trafficTerrain193(o,s,lane)<=.001:extraSafe26(s,lane)&&!zoneAt25(s,lane,'lava');}
function jamPath218(o,ss,ll,traffic,actors){const startS=o.s,startLane=traffic?o.lane:lateral25(o,nearest(o.x,o.y)),delta=ds25(ss,startS),steps=Math.max(2,Math.ceil(Math.hypot(delta,ll-startLane)/12));let previous={x:o.x,y:o.y};for(let i=1;i<=steps;i++){const t=i/steps,s=startS+delta*t,l=mix(startLane,ll,t),q=trackXY25(s,l);if(!jamGround218(o,s,l,traffic))return false;for(const a of actors){if(!trafficSweptClear222(previous,q,a.p,a.r))return false;}previous=q;}return true;}
function jamClock218(o,dt,traffic){const mark=o.jam218;if(!mark){o.jam218={s:o.s,t:0,wait:0,plan:null};return o.jam218;}if(ds25(o.s,mark.s)>=38){mark.s=o.s;mark.t=0;mark.plan=null;}else mark.t+=dt;mark.wait=Math.max(0,mark.wait-dt);return mark;}
function trafficJam218(o,dt){const m=jamClock218(o,dt,true);if(m.t<.85)return false;const actors=jamActors218(o,true).filter(a=>Math.hypot(a.p.x-o.x,a.p.y-o.y)<a.r+road+120);if(m.plan&&!jamPath218(o,m.plan.s,m.plan.lane,true,actors)){m.plan=null;m.wait=Math.max(m.wait,.12);}if(m.wait<=0){m.wait=.35;let best=null;const edge=road/2-o.r-8;for(const d of [70,35,0,-30,-65])for(const lane of [o.lane,-edge,-edge*.65,-edge*.3,0,edge*.3,edge*.65,edge]){if(Math.abs(d)+Math.abs(lane-o.lane)<24)continue;const s=(o.s+d+len)%len;if(!jamPath218(o,s,lane,true,actors))continue;const q=trackXY25(s,lane);const clearance=Math.min(160,...actors.map(a=>Math.hypot(q.x-a.p.x,q.y-a.p.y)-a.r));const continuity=m.plan&&Math.abs(ds25(s,m.plan.s))<40&&Math.abs(lane-m.plan.lane)<25?8:0;const score=d*1.3+clearance*.65-Math.abs(lane-o.lane)*.16+continuity;if(!best||score>best.score)best={s,lane,score};}m.plan=best;}
 if(!m.plan)return false;const d=ds25(m.plan.s,o.s),l=m.plan.lane-o.lane,k=Math.min(1,dt*70*(armedTruck255(o)?truckPace255():1)/Math.max(.001,Math.hypot(d,l))),s=(o.s+d*k+len)%len,lane=o.lane+l*k;if(!jamPath218(o,s,lane,true,actors)||!trafficMoveClear192(o,trackXY25(s,lane))){m.plan=null;m.wait=Math.max(m.wait,.12);return false;}const prev={x:o.x,y:o.y,a:o.a},q=trackXY25(s,lane);o.prev58=prev;o.s=s;o.lane=lane;o.v=Math.max(0,d*k/dt);o.side58=l*k/dt;o.target58=m.plan.lane;o.kickSide183=0;o.decel66=0;const dir=Math.atan2(q.y-prev.y,q.x-prev.x);const wanted=wrap(q.a+clamp(wrap(dir-q.a),-.65,.65));q.a=Number.isFinite(prev.a)?wrap(prev.a+wrap(wanted-prev.a)*(1-Math.exp(-dt*9))):wanted;Object.assign(o,q);if(k>=1){m.plan=null;m.wait=0;}return true;}
// A last-resort AI-only recovery after sustained lack of progress. No healing, no advance in ranking.
// V259: live heavy traffic must never teleport to escape a jam. Local recovery remains available.
function jamRelocate218(o,traffic){if(traffic&&armedTruck255(o))return false;const actors=jamActors218(o,traffic),origin=!traffic&&o.route27&&shortcut27?shortcut27.start:o.s,oldProgress=o.progress;for(let back=36;back<=Math.min(720,len/4);back+=36){const s=(origin-back+len)%len;for(const lane of [0,-75,75,-135,135,-185,185,-210,210]){if(!jamGround218(o,s,lane,traffic))continue;const q=trackXY25(s,lane);if(actors.some(a=>Math.hypot(q.x-a.p.x,q.y-a.p.y)<a.r+20)||cars.some(c=>c!==o&&!c.finished&&c.dead<=0&&Math.hypot(q.x-c.x,q.y-c.y)<100)||mines.some(m=>m.life>0&&Math.hypot(m.x-q.x,m.y-q.y)<MINE_DAMAGE412+20))continue;if(traffic){Object.assign(o,q,{s,lane,base:lane,v:0,prev58:null,target58:lane,kickSide183:0,side58:0});}else{const entry=o.route27&&Number.isFinite(o.routeEntryProgress121)?o.routeEntryProgress121:oldProgress;Object.assign(o,q,{s,lane,progress:Math.min(oldProgress,entry)-back,v:0,route27:false,planRoute27:false,routeEntryProgress121:null,goal20:lane,plan20:0,turn:0,steerInput:0,slip45:0,heading45:q.a,prev:null,boostTimer:0,crashTime37:0,crashYaw37:0,blastTime37:0});}o.jam218=null;o.jamRecoveries218=(o.jamRecoveries218||0)+1;return true;}}return false;}
// V228: hold a valid recovery target briefly; revalidate against moving blockers.
function racerJam218(c,dt){
 const m=jamClock218(c,dt,false);if(m.t<1.5||c.stun>0||c.stop35>0)return null;
 if(m.t>=12&&elapsed>=(m.retry||0)){m.retry=elapsed+.7;if(jamRelocate218(c,false))return {steer:0,want:0,boost:false};}
 if(c.route27)return null;
 if(m.plan&&Math.hypot(m.plan.x-c.x,m.plan.y-c.y)<12){m.plan=null;m.wait=Math.max(m.wait,.12);return null;}
 const actors=jamActors218(c,false).filter(a=>Math.hypot(a.p.x-c.x,a.p.y-c.y)<a.r+370);
 if(m.wait<=0){
  m.wait=.32;let best=null;const lat=lateral25(c,nearest(c.x,c.y)),edge=road/2-CAR_EDGE412-3;
  const lanes=[...new Set([lat,lat-38,lat+38,lat-76,lat+76,-edge,-155,-105,-55,0,55,105,155,edge].map(l=>clamp(l,-edge,edge)))];
  for(const d of [100,65,35,10,-25])for(const lane of lanes){
   if(Math.abs(d)+Math.abs(lane-lat)<25)continue;const s=(c.s+d+len)%len;if(!jamPath218(c,s,lane,false,actors))continue;
   const q=trackXY25(s,lane),clear=Math.min(140,...actors.map(a=>Math.hypot(q.x-a.p.x,q.y-a.p.y)-a.r));
   const angle=Math.abs(wrap(Math.atan2(q.y-c.y,q.x-c.x)-c.a));
   const continuity=m.plan&&Math.hypot(m.plan.x-q.x,m.plan.y-q.y)<30?12:0;
   const score=d+clear*.7-Math.abs(lane-lat)*.12-angle*40+continuity;
   if(!best||score>best.score)best={...q,s,lane,score};
  }m.plan=best;
 }
 if(!m.plan)return null;
 if(!jamPath218(c,m.plan.s,m.plan.lane,false,actors)){m.plan=null;m.wait=Math.max(m.wait,.12);return null;}
 const err=wrap(Math.atan2(m.plan.y-c.y,m.plan.x-c.x)-c.a);
 return {steer:clamp(err*2.6,-1,1),want:mix(30,86,clamp(1-Math.abs(err)/1.5,0,1)),boost:false};
}

function trafficTick27(dt){const weather89=Weather28.info(elapsed);for(let o of traffic27){if(o.down>elapsed)continue;truckDefenseTick219(o);if(!obstacles.includes(o)){if(elapsed<(o.retry195||0))continue;const place=trafficReplacement195(o);if(!place){o.retry195=elapsed+.5;continue;}Object.assign(o,place);o.base=place.lane;o.retry195=0;resetTraffic182(o);obstacles.push(o);}
 // A vehicle on missing ground cannot remain parked in mid-air.
 const gap196=activeZone26(o.s,o.lane,'drawbridge')||activeZone26(o.s,o.lane,'collapse');if(gap196){o.fall196={x:o.x,y:o.y,a:o.a,start:elapsed,zone:gap196,side:o.lane<(gap196.lo+gap196.hi)/2?-1:1,kind:gap196.type==='drawbridge'?'water':'collapse'};o.down=elapsed+12;o.retry195=0;o.v=0;o.hp27=0;obstacles=obstacles.filter(p=>p!==o);continue;}

 if(!armedTruck255(o)&&o.jam218?.t>=11&&elapsed>=(o.jam218.retry||0)){o.jam218.retry=elapsed+.7;if(jamRelocate218(o,true))continue;}if(trafficJam218(o,dt)){continue;}
 let target=bridgeApproach25(o.s)?0:o.base+Math.sin(elapsed*.33+o.phase)*28;const weatherDrive89=trafficWeather89(o,weather89);const water90=Puddles90.ahead(o.s,o.lane,weather89,o.v);weatherDrive89.speed*=1-.16*water90;weatherDrive89.response*=1-.20*water90;weatherDrive89.response*=contactGrip105(1,contactStep105(o,dt));const rough107=roughAt107(o.x,o.y);wearStep111(o,dt,rough107,localWeather109(weather89,o.x,o.y));weatherDrive89.speed*=1-.12*rough107*roughSensitivity107(o);weatherDrive89.response=roughGrip107(o,weatherDrive89.response,rough107,localWeather109(weather89,o.x,o.y));let cruise=gradeCruise104(trafficCruise255(o)*weatherDrive89.speed,grade104(o.x,o.y,point(o.s).a));if(armedTruck255(o))cruise=Math.min(cruise,trafficCruise255(o));for(let p of traffic27){if(p===o||!obstacles.includes(p))continue;let d=(p.s-o.s+len)%len;if(d>0&&d<200*CAR_SCALE41&&Math.abs(p.lane-o.lane)<95*CAR_SCALE41){cruise=Math.min(cruise,Math.max(0,p.v*(d-75*CAR_SCALE41)/(125*CAR_SCALE41)));if(!bridgeApproach25(o.s)&&!bridgeApproach25(p.s)){const margin=o.r+p.r+18,edge=road/2-o.r-8;const opts=[p.lane-margin,p.lane+margin].filter(l=>Math.abs(l)<=edge&&trafficTerrain193(o,o.s+Math.min(d,110),l)<=.001);if(opts.length)target=opts.reduce((a,b)=>Math.abs(a-o.lane)<=Math.abs(b-o.lane)?a:b);}}}
 for(const c of cars)cruise=trafficRaceBrake194(o,c,cruise);
 target=bridgeApproach25(o.s)?0:clamp(target+weatherDrive89.offset,-190,190);target=trafficRaceAvoid221(o,target,cruise);({target,cruise}=trafficPlan192(o,target,cruise));({target,cruise}=trafficTerrainPlan193(o,target,cruise));({target,cruise}=trafficMinePlan261(o,target,cruise));o.prev58={x:o.x,y:o.y,a:o.a};const laneBefore=o.lane,previousSpeed66=o.v;o.v=mix(o.v,cruise,1-Math.exp(-dt*3*weatherDrive89.response));o.decel66=Math.max(0,(previousSpeed66-o.v)/Math.max(.001,dt));const nextS=(o.s+o.v*dt)%len,nextLane=trafficLane183(o,target,dt,weatherDrive89.response,bridgeApproach25(nextS));let next=trackXY25(nextS,nextLane);if(trafficTerrainMove193(o,nextS,nextLane)&&trafficMoveClear192(o,next)){o.s=nextS;o.lane=nextLane;}else{const side=trackXY25(o.s,nextLane);if(trafficTerrainMove193(o,o.s,nextLane)&&trafficMoveClear192(o,side))o.lane=nextLane;o.v=0;o.decel66=Math.max(o.decel66,previousSpeed66/Math.max(.001,dt));}o.laneResponse89=weatherDrive89.response;o.side58=clamp((o.lane-laneBefore)/Math.max(.001,dt),-220,220);o.target58=target;const pose=trackXY25(o.s,o.lane),dx=pose.x-o.x,dy=pose.y-o.y;if(Math.hypot(dx,dy)>.04){const wanted=wrap(pose.a+clamp(wrap(Math.atan2(dy,dx)-pose.a),-.65,.65));pose.a=Number.isFinite(o.a)?wrap(o.a+wrap(wanted-o.a)*(1-Math.exp(-dt*12))):wanted;}else if(Number.isFinite(o.a))pose.a=o.a;pose.a=wrap(point(o.s).a+clamp(wrap(pose.a-point(o.s).a),-.65,.65));Object.assign(o,pose);snowCoatStep94(o,weather89,dt);surfaceCoatStep95(o,weather89,dt);}}
function blastDamage115(distance){return distance<90?Math.max(0,Math.round(8*(1-distance/90))):0;}
function vehicleSplash115(origin){
 if(state!=='race')return;const x=origin.x,y=origin.y;
 for(const c of cars){if(c===origin||c.dead>0||c.finished||c.hp<=0)continue;const n=blastDamage115(Math.hypot(c.x-x,c.y-y));if(n>0)damage(c,n,undefined,'splash',Math.atan2(c.y-y,c.x-x));}
 for(const o of [...obstacles]){if(o===origin||o.type!=='traffic27'||o.hp27<=0||!obstacles.includes(o))continue;const n=blastDamage115(Math.hypot(o.x-x,o.y-y));if(n>0)trafficHit27(o,n);}
}
function trafficHit27(o,amount){if(o.type!=='traffic27')return false;if(o.hp27<=0||o.down>elapsed)return true;o.hp27=Math.max(0,o.hp27-amount);if(o.hp27<=0){o.down=elapsed+12;obstacles=obstacles.filter(v=>v!==o);blast21(o.x,o.y,.8,'trafficBlast');particles(o.x,o.y,'#ffd197',28,160);vehicleSplash115(o);}return true;}
function weatherAt27(t){return Weather28.info(t).mode;}
function weatherGrip27(){return Weather28.info(elapsed).grip;}
// V102: map-specific hazard timing and an explicit amber warning phase.
const branchTiming102=Object.freeze({emerald:[8.4,2.4,1.1,1.8],coast:[11.2,3.1,1.5,3.4],neon:[7.2,2.1,.85,2.3],snow:[12.6,3.6,1.8,1.2],canyon:[9.8,2.8,1.3,4.1],volcano:[6.8,2.5,1,2.8]});
function branchSignal102(t=elapsed,theme=activeLayout){const [period,active,warning,offset]=branchTiming102[theme]||branchTiming102.emerald;const phase=((t+offset)%period+period)%period,remain=period-phase;return {danger:remain<=active,warning:remain>active&&remain<=active+warning,remain,period,active,warningTime:warning};}
function branchDanger27(t=elapsed){return branchSignal102(t).danger;}
// V103: continuous interval rather than three samples; estimate traversal using real segment lengths.
const branchBand103=Object.freeze({start:.485,end:.575,clear:13});
function branchWindow103(from,to,theme=activeLayout){const [period,active,,offset]=branchTiming102[theme]||branchTiming102.emerald;if(to<from)[from,to]=[to,from];const cycle=Math.floor((from+offset)/period),end=(cycle+1)*period-offset;return from>=end-active||to>=end-active;}
function branchETA103(c,b,ahead,grip,visibility){let time=Math.max(0,ahead)/clamp(c.v||145,90,155),from=0,to=0;const seg=branchSegments103(b);for(let i=0;i<seg.length;i++){const u=i/seg.length,z=(i+1)/seg.length;if(u>=branchBand103.end)break;const local=seg[i],grade=grade104(local.x,local.y,local.a),speed=gradeCruise104(branchSpeed102(b,u,130,grip,visibility),grade),duration=local.l/Math.max(55,speed);if(u<=branchBand103.start&&z>=branchBand103.start)from=time+duration*(branchBand103.start-u)/(z-u);if(z>=branchBand103.end){to=time+duration*(branchBand103.end-u)/(z-u);break;}time+=duration;}return {from:elapsed+from-.4,to:elapsed+to+.5};}

// Preview several deck segments and brake before a bend or a pinch point.
function branchSpeed102(b,u,v,grip,visibility=1){let limit=branchPinch101(u)>.15?105:150;const look=clamp(v*.85+42,80,180),step=Math.max(1,b.length/48),end=Math.min(1,u+look/b.length),g=clamp(grip,.4,1);let prev=branchPoint27(b,u).a;
 for(let j=Math.floor(u*48)+1;j<=Math.min(48,Math.ceil(end*48));j++){const z=j/48,a=branchPoint27(b,z).a,turn=Math.abs(wrap(a-prev)),distance=Math.max(0,(z-u)*b.length-step*.5),curveLimit=clamp(Math.sqrt(205*g/Math.max(.0001,turn/step)),80,150),pinch=branchPinch101(z)>.15?105:150;limit=Math.min(limit,Math.sqrt(Math.min(curveLimit,pinch)**2+2*90*g*distance));prev=a;}
 return clamp(Math.min(limit,150*(.76+.24*g),150*(.78+.22*clamp(visibility,0,1))),76,150);}

function routeProjection27(c,enter=true){let p=nearest(c.x,c.y),b=shortcut27;if(!b||!c.route27&&(!enter||!(c.elite101||(!demo&&(c===player||c===player2)))))return p;let q=branchNearest27(c.x,c.y);
 if(!c.route27&&enter&&(c.elite101||(!demo&&(c===player||c===player2)))&&q.u<.36&&q.d<b.width/2-BRANCH_EDGE412&&Math.abs(ds25(c.s,b.start))<b.span*.38&&Math.abs(wrap(c.a-q.a))<1.2&& (c.planRoute27||q.d+30<p.d&&p.d>road/2-45)){c.route27=true;if(localCar131(c)&&!demo)feedback132('shortcutIn');c.routeEntryProgress121=c.progress+ds25(b.start,c.s);c.routeEntries27=(c.routeEntries27||0)+1;}
 if(c.route27){if(q.u>.97&&p.d<road/2-25&&Math.abs(ds25(p.s,b.start+b.span))<80&&Math.abs(ds25(p.s,q.s))<55){c.route27=false;c.planRoute27=false;c.routeEntryProgress121=null;c.routeDone27=(c.routeDone27||0)+1;if(localCar131(c)&&!demo)feedback132('shortcutOut');return p;}if(q.u<.015&&Math.abs(wrap(c.a-q.a))>1.8){c.route27=false;c.planRoute27=false;c.routeEntryProgress121=null;return p;}return {...q,branch:true};}return p;}
// V40: narrower single-file shortcut, centreline guidance and risk-aware entry.
function branchRisk40(c,b,ahead,rank){
 if(!c.elite101)return false;
 const nowWeather=Weather28.info(elapsed),nowGrip=aiGrip92(c,modelGrip92(c,nowWeather)),eta=branchETA103(c,b,ahead,nowGrip,nowWeather.visibility),weather=Weather28.info((eta.from+eta.to)/2),grip=Math.min(modelGrip92(c,weather),nowGrip),window=branchETA103(c,b,ahead,grip,Math.min(nowWeather.visibility,weather.visibility)),dangerous=branchWindow103(window.from,window.to),final=c.progress>=len*(laps-1);
 const occupied=cars.some(o=>o!==c&&!o.finished&&o.dead<=0&&(o.route27||o.planRoute27)&&((o.s-b.start+len)%len<b.span+100||Math.hypot(o.x-c.x,o.y-c.y)<240));
 if(occupied||c.hp<45||c.stun>0||grip<.76||c.role==='collect'&&c.hp<=policy39(c).repair)return false;
 const clearLead=rank===1&&cars.filter(o=>o!==c&&!o.finished).every(o=>c.progress-o.progress>170);
 if(clearLead&&(final||dangerous||grip<.9))return false;
 if(dangerous&&!(rank>=4&&c.hp>80&&grip>=.9))return false;
 return rank>1||c.role==='pass'||b.span-b.length>320;
}
// V260: technical bridges are single-file; detect live mines in path coordinates.
const branchMineProjection260=new WeakMap();
function branchMineAhead260(c,b,u,approach=0){
 let best=null;
 for(const m of mines){
  if(m.owner===c||m.life<=0)continue;
  let cached=branchMineProjection260.get(m);
  if(!cached||cached.b!==b||cached.x!==m.x||cached.y!==m.y){cached={b,x:m.x,y:m.y,p:branchNearest27(m.x,m.y)};branchMineProjection260.set(m,cached);}
  const p=cached.p,gap=(p.u-u)*b.length;
  if(gap<=0||p.d>MINE_DAMAGE412+12)continue;
  const eta=(Math.max(0,approach)+gap)/Math.max(100,c.v||0);
  if(m.life<=Math.max(0,eta-.35))continue;
  if(!best||gap<best.gap)best={mine:m,gap};
 }
 return best;
}
// Abandon a planned shortcut before the single-file section, using the same risk model as normal AI.
function branchApproachBlocked260(c,b,p,ahead){
 const lat=lateral25(c,p),speed=Math.max(100,c.v),approach=ahead>len-100?0:ahead,look=Math.min(300,Math.max(125,approach+75,speed*1.25));
 for(const o of obstacles){
  const d=(o.s-p.s+len)%len;
  if(d<look&&obstacleRisk58(c,o,d,lat,0,1.4,speed)>.20)return true;
 }
 for(const o of cars){
  if(o===c||o.dead>0||o.finished||Math.hypot(o.x-c.x,o.y-c.y)>look+100)continue;
  const ds=(o.s-p.s+len)%len,back=(p.s-o.s+len)%len;
  if(ds>look&&back>100)continue;
  const op=point(o.s),rel=wrap(o.a+(o.slip45||0)-op.a),a={o,ds,back,ol:lateral25(o,op),forward49:Math.cos(rel)*o.v,side49:clamp(Math.sin(rel)*o.v,-100,100)};
  if(forecast50(c,a,lat,0,1.25,speed)>.32)return true;
 }
 return mineRisk157(mineAhead157(c,p),lat,0,speed,1.4,Math.max(0,c.inv||0))>.22||!!branchMineAhead260(c,b,0,approach);
}
function branchAI27(c,dt){let b=shortcut27;if(!b||!c.route27&&!c.planRoute27&&!c.elite101)return null;let p=nearest(c.x,c.y),q=branchNearest27(c.x,c.y),ahead=(b.start-p.s+len)%len;
 if(!c.route27&&c.elite101&&ahead<360&&(ahead>10||Math.abs(ds25(p.s,b.start))<=10)&&c.routeDecide27!==Math.floor((c.progress+320)/len)){c.routeDecide27=Math.floor((c.progress+320)/len);c.planRoute27=branchRisk40(c,b,ahead,standings().indexOf(c)+1);}
 if(!c.route27&&c.planRoute27&&ahead>450&&ds25(p.s,b.start)>Math.min(180,b.span*.15))c.planRoute27=false;
 if(!c.route27&&!c.planRoute27)return null;
 if(!c.route27&&branchApproachBlocked260(c,b,p,ahead)){c.planRoute27=false;c.plan20=0;return null;}
 let target;if(c.route27||ahead>len-100||ahead<65){target=branchPoint27(b,Math.min(1,q.u+clamp((c.v*.32+12)/b.length,.018,.055)));if(q.u>.965)target=point(b.start+b.span+55);}else{target=point(p.s+Math.min(ahead,95));}
 let err=wrap(Math.atan2(target.y-c.y,target.x-c.x)-c.a),grip=aiGrip92(c,modelGrip92(c,Weather28.info(elapsed))),want=clamp(150-Math.abs(err)*105,76,150)*(.82+.18*grip);
 if(c.route27){want=Math.min(want,branchSpeed102(b,q.u,c.v,grip,Weather28.info(elapsed).visibility));let turn=Math.abs(wrap(branchPoint27(b,q.u+.065).a-q.a));want=Math.min(want,clamp(155-turn*145,76,150),grip<.85?115:150);if(q.d>6)want=Math.min(want,90);if(branchPinch101(q.u+.035)>.15)want=Math.min(want,105);if(q.u>.35&&q.u<.62&&branchDanger27(elapsed+.5))want=Math.min(want,105);
 // V261: shortcut progress is scaled for lap timing, not physical following distance.
 c.branchLeadWait261=null;
 for(const o of cars){if(o===c||!o.route27||o.dead>0||o.finished)continue;
  const oq=branchNearest27(o.x,o.y),gap=(oq.u-q.u)*b.length;
  if(gap<=0||gap>280)continue;
  const forward=Math.max(0,o.v*Math.cos(wrap(o.a+(o.slip45||0)-oq.a)));
  const safe=followingSpeed47(c,forward,gap,grip,78);
  if(safe<want){want=safe;c.branchLeadWait261=o;}
 }
 // Slow on the actual deck rather than swerving into water. A stopped AI waits until the mine clears.
 const threat=branchMineAhead260(c,b,q.u);
 c.branchMineWait260=null;
 if(threat&&threat.gap<280){
  const safe=followingSpeed47(c,0,threat.gap,grip,MINE_DAMAGE412+12);
  if(safe<want){want=safe;c.branchMineWait260=threat.mine;}
 }
 }else{c.branchMineWait260=null;c.branchLeadWait261=null;}
 let enemy=combatTarget17(c,p,AI17[diff]||AI17.normal);if(enemy&&Math.abs(enemy.err)<.13&&(!c.route27||q.d<5&&Math.abs(err)<.12&&branchPinch101(q.u)<.1))fireAI38(c,enemy,AI17[diff]||AI17.normal);
 const g104=grade104(c.x,c.y,c.a);if(g104<-.08)want*=1-clamp(-g104-.08,0,.22)*.65;return {steer:clamp(err*5,-1,1),want,boost:false};}
// Two staggered technical pinch points; the actual visible safe corridor narrows here.
function branchPinch101(u){return Math.max(0,1-Math.abs(u-.32)/.055,1-Math.abs(u-.73)/.055);}
function branchBoundary101(b,u){return b.width/2-BRANCH_EDGE412-3*branchPinch101(u);}
function branchSurface27(c,p){if(!p.branch)return false;let b=shortcut27;if(p.d>=branchBoundary101(b,p.u)&&p.u>.12&&p.u<.88){c.inv=0;c.hazardDeaths25=(c.hazardDeaths25||0)+1;const side=Math.sign((c.x-p.x)*-Math.sin(p.a)+(c.y-p.y)*Math.cos(p.a))||1;const splashX=p.x-Math.sin(p.a)*side*(b.width/2+6),splashY=p.y+Math.cos(p.a)*side*(b.width/2+6);// Resolve the short lateral fall outside the deck before the explosion.
c.x=splashX;c.y=splashY;c.fall117={side,kind:'water'};cue311('water',splashX,splashY,localCar131(c));waterImpact116(splashX,splashY,p.a);particles(splashX,splashY,'#a5e4ee',22,115);damage(c,1000);if(c===player&&!demo)notify(L28('Rơi khỏi cầu!','Fell off the bridge!'));return true;}if(p.u>branchBand103.start&&p.u<branchBand103.end&&branchDanger27()&&p.d>branchBand103.clear&&elapsed>(c.branchCD27||0)){c.branchCD27=elapsed+.8;damage(c,18);c.v*=.75;if(c===player&&!demo)notify(tr28('s19'));}return c.dead>0;}
// V116: baked river banks, depth bands and reflections within the reserved gap.
const riverPalette116=Object.freeze({emerald:['#364b42','#477770','#245967','#3e8491'],coast:['#7c8069','#638f91','#235f78','#4797a9'],neon:['#263e50','#385b70','#193d61','#376f91'],snow:['#9eb7bf','#8eb9cc','#336b91','#64a9c5'],canyon:['#80604a','#8c9271','#285c65','#43828a'],volcano:['#4f4448','#657373','#254a5c','#3a7581']});
function riverSections116(b){const pts=b.pts,clear=pts.map(p=>Math.max(0,nearest(p.x,p.y).d-road/2-18)),out=[];for(let i=1;i<pts.length;i++){const r=Math.min(88,clear[i],clear[i-1]);if(r>=35)out.push({p:pts[i-1],q:pts[i],r,i});}return out;}
// V117: animated water only in the verified gaps outside the road and bridge.
// Fixed anchors and conservative swept-radius clearance; no gameplay RNG or per-frame geometry search.
let riverFlow117=[];
function prepareRiver117(){riverFlow117=[];const b=shortcut27;if(!b)return;for(const {p,q,r,i} of riverSections116(b)){if(r<53)continue;const a=Math.atan2(q.y-p.y,q.x-p.x),nx=-Math.sin(a),ny=Math.cos(a),dx=Math.cos(a),dy=Math.sin(a);for(const side of [-1,1])for(let j=0;j<2;j++){const off=side*(48+(r-53)*(.26+j*.48)),f=.28+j*.44,x=mix(p.x,q.x,f)+nx*off,y=mix(p.y,q.y,f)+ny*off;const span=6+j*3,drift=3,margin=span+drift+3;if(nearest(x,y).d<road/2+margin+5||branchNearest27(x,y).d<b.width/2+margin+6||Math.abs(off)+margin>r)continue;riverFlow117.push({x,y,dx,dy,nx,ny,span,drift,phase:i*2.399+j*1.71+side*.8,side});}}}
function riverWave117(p,t){const phase=t*.00165+p.phase,shift=Math.sin(phase)*p.drift,slide=Math.sin(phase*.77)*1.6,x=p.x+p.dx*shift+p.nx*slide,y=p.y+p.dy*shift+p.ny*slide,w=p.span*(.76+.24*Math.cos(phase*.8));return {x,y,w,h:1.1+.7*Math.sin(phase)};}
function drawRiver117(c,t,low,mood){if(!riverFlow117.length)return;c.save();c.lineCap='round';const colors=mood==='night'?['#639eaf66','#a8d9e342']:mood==='gold'?['#e5cba475','#d5f1e052']:['#b9e7e876','#e6f8f361'];for(let layer=0;layer<(low?1:2);layer++){c.beginPath();for(let i=layer;i<riverFlow117.length;i+=low?2:2){const p=riverFlow117[i],q=riverWave117(p,t),x=q.x,y=q.y,w=q.w;c.moveTo(x-p.dx*w,y-p.dy*w);c.quadraticCurveTo(x+p.nx*q.h,y+p.ny*q.h,x+p.dx*w,y+p.dy*w);}c.strokeStyle=colors[layer];c.lineWidth=layer?1.25:.8;c.stroke();}c.restore();}
// Sinking presentation is cosmetic: death, blast damage and respawn timing remain immediate.
function sinkPose117(t,side){const k=clamp(t/1.05,0,1),e=k*k*(3-2*k);return {alpha:(1-e)*.88,scale:1-.36*e,angle:side*.24*e,depth:6*e};}
function drawSunk117(x,c,t){const p=sinkPose117(t,c.fall117.side);if(p.alpha<=0)return;x.save();x.translate(c.deathX,c.deathY);x.rotate(c.deathA35??c.a);x.translate(0,c.fall117.side*p.depth);x.rotate(p.angle);x.scale(CAR_SCALE41*p.scale,CAR_SCALE41*p.scale);if(c.model===3||c.model===5)x.scale(1,1.08);x.globalAlpha*=p.alpha;x.filter=c.fall117.kind==='collapse'?'sepia(.35) brightness(.58)':'grayscale(.7) brightness(.48) saturate(.65)';x.drawImage(trim67[c.model??0],-32,-20,64,40);x.restore();}
function branchWater115(c,b){
 const pal=riverPalette116[activeLayout]||riverPalette116.emerald,sections=riverSections116(b);
 c.save();c.lineCap='round';c.lineJoin='round';
 for(const [factor,col] of [[1,pal[0]],[.96,pal[1]],[.87,pal[2]],[.69,pal[3]],[.46,pal[2]]])for(const {p,q,r} of sections)line(c,[[p.x,p.y],[q.x,q.y]],col,r*2*factor);
 for(const {p,q,r,i} of sections){const dx=q.x-p.x,dy=q.y-p.y,L=Math.hypot(dx,dy)||1;c.save();c.translate((p.x+q.x)/2,(p.y+q.y)/2);c.rotate(Math.atan2(dy,dx));
 for(const side of [-1,1]){const y=side*r*.89;line(c,[[-L*.39,y],[0,y+side*1.4],[L*.39,y]],'#c1e4dc65',1.2);if(r<49)continue;for(let k=0;k<3;k++){const yy=side*(36+(r-43)*(.22+k*.21)),xx=Math.sin(i*2.37+k*4.2)*L*.22,w=Math.min(L*.28,4+k*2);line(c,[[xx-w,yy],[xx,yy-1.6],[xx+w,yy]],k===1?'#b9e6e866':'#d1f3ee33',k===1?1.4:.8);}}
 c.restore();}
 riverDetail147(c,sections);riverReflection182(c,sections);c.restore();
}
// V147: deterministic baked shallow-water highlights, kept clear of the deck and main road.
function riverDetailSites147(sections){const out=[];for(const {p,q,r,i} of sections){if(r<61)continue;const dx=q.x-p.x,dy=q.y-p.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;for(const side of [-1,1])for(let k=0;k<3;k++){const f=.25+k*.25,off=side*(45+(r-51)*(.22+.21*k)),x=mix(p.x,q.x,f)+nx*off,y=mix(p.y,q.y,f)+ny*off,span=3+k*1.3,margin=span+4;if(Math.abs(off)+margin>r||nearest(x,y).d<road/2+margin+8||branchNearest27(x,y).d<shortcut27.width/2+margin+4)continue;out.push({x,y,a:Math.atan2(dy,dx),span,side,k,i,margin});}}return out;}
function riverReflection182(c,sections){c.save();c.lineCap='round';for(const q of riverDetailSites147(sections)){c.save();c.translate(q.x,q.y);c.rotate(q.a);const w=q.span*1.35;line(c,[[-w,2],[0,1.2],[w,2]],'#102e433b',1.8);line(c,[[-w*.85,-2],[0,-2.8],[w*.7,-2]],q.side<0?'#daf5e899':'#9ac8ce70',.7);c.restore();}c.restore();}
function riverDetail147(c,sections){c.save();c.lineCap='round';for(const q of riverDetailSites147(sections)){c.save();c.translate(q.x,q.y);c.rotate(q.a);line(c,[[-q.span,1],[0,0],[q.span,1]],'#102e4955',2.6);line(c,[[-q.span,-1],[0,-2],[q.span*.72,-1]],q.k===1?'#e0faf48c':'#a6dce85c',.85);c.restore();}c.restore();}
// Baked expansion joints and edge reflectors; do not alter the collision boundary.
function bridgeFinish116(c,b){const n=b.pts.length-1;c.save();c.lineCap='butt';for(let i=2;i<n-1;i+=2){const p=branchPoint27(b,i/n);c.save();c.translate(p.x,p.y);c.rotate(p.a);line(c,[[0,-b.width/2+7],[0,b.width/2-7]],'#182b3677',1.7);line(c,[[2,-b.width/2+7],[2,b.width/2-7]],'#c0d0d333',1);for(const side of [-1,1]){let y=side*(b.width/2-6);line(c,[[-8,y],[8,y]],'#e5e7d5a0',1.5);if(i%6===2){rr(c,-4,y-2,8,4,1,'#273b48');rr(c,-2,y-1,4,2,1,side<0?'#b7e9ef':'#ffd48d');}}c.restore();}c.restore();}
// A short-lived visual water ring, with no additional damage or RNG.
function waterImpact116(x,y,a){if(rings.filter(f=>f.water116).length>=12)return;rings.push({x,y,a,water116:true,life:1.1,max:1.1});}
function drawWaterImpact116(c,f,alpha,low){const k=clamp(1-effectLife71(f,alpha)/f.max,0,1),base=c.globalAlpha;c.save();c.translate(f.x,f.y);c.rotate(f.a);for(let j=0;j<(low?2:3);j++){const t=clamp(k-j*.12,0,1);if(t<=0)continue;const r=5+t*38;c.globalAlpha=base*(1-t)*.72;c.strokeStyle=j===0?'#e0faff':'#a4dce9';c.lineWidth=1.5*(1-t)+.6;c.beginPath();c.ellipse(0,0,r,r*.60,0,0,TAU);c.stroke();}c.restore();}
// V122: baked bridge wear, narrow metal edge strips and recessed fasteners.
function bridgeDeck122(c,b){
 const n=b.pts.length-1;c.save();c.lineCap='butt';c.lineJoin='round';
 for(const side of [-1,1]){for(const [offset,width,color] of [[b.width/2-5,4,'#253541'],[b.width/2-5,1.2,'#b6c6ca'],[b.width/2-11,1,'#273641a0']]){
 const points=[];for(let i=0;i<=n;i++){const p=branchPoint27(b,i/n);points.push([p.x-Math.sin(p.a)*offset*side,p.y+Math.cos(p.a)*offset*side]);}line(c,points,color,width);}}
 for(let i=2;i<n;i+=2){const p=branchPoint27(b,i/n);c.save();c.translate(p.x,p.y);c.rotate(p.a);for(const side of [-1,1]){const y=side*(b.width/2-11);ellipse(c,0,y,1.5,1.5,'#152832');ellipse(c,-.3,y-.5,.65,.65,'#b6c5ca');line(c,[[-7,side*15],[5,side*15]],'#1e303b24',1.2);}c.restore();}c.restore();
}
// Recessed drainage grates and rivets on the existing metal edge strips. Cosmetic only.
function bridgeDetail147(c,b){c.save();for(let i=4;i<46;i+=4){const p=branchPoint27(b,i/48);c.save();c.translate(p.x,p.y);c.rotate(p.a);for(const side of [-1,1]){const y=side*(b.width/2-10);rr(c,-5,y-2,10,4,.8,'#233440');for(let k=-3;k<=3;k+=2)line(c,[[k,y-1.4],[k,y+1.4]],'#9baeb4',.65);ellipse(c,7,y,1.1,1.1,'#bacad0');/* V173: inset bridge deck metal bevel and fasteners, static bake. */line(c,[[-5,y-2.2],[5,y-2.2]],'#c3d3d77a',.55);line(c,[[-5,y+2.2],[5,y+2.2]],'#14232b99',.65);for(const x of [-7,7]){ellipse(c,x,y,1.4,1.4,'#253540');ellipse(c,x-.25,y-.25,.65,.65,'#c6d4d6');}}c.restore();}c.restore();}
function drawRoute27(c){let b=shortcut27;if(!b)return;let pts=b.pts.map(p=>[p.x,p.y]);branchWater115(c,b);c.save();c.lineCap='butt';c.lineJoin='round';for(let i=6;i<44;i+=4){let p=branchPoint27(b,i/48);if(nearest(p.x,p.y).d>road/2+15){c.save();c.translate(p.x,p.y);c.rotate(p.a);ellipse(c,13,9,29,b.width/2+5,'#132c3d60');for(let side of [-1,1]){rr(c,-12,side*(b.width/2-6)-5,29,10,4,'#63777c','#a7b5b4');rr(c,-8,side*(b.width/2-6)-3.5,19,7,3,'#9caeac');}c.restore();}}line(c,pts,'#14252ec9',b.width+13);line(c,pts,'#8c9fa8',b.width+7);line(c,pts,'#303e4a',b.width);line(c,pts,'#485864',b.width-7);bridgeDeck122(c,b);bridgeFinish116(c,b);bridgeDetail147(c,b);c.setLineDash([18,15]);line(c,pts,'#e9d8a6',2);c.setLineDash([]);for(let i=0;i<=48;i+=3){let p=branchPoint27(b,i/48);for(let side of [-1,1]){let x=p.x-Math.sin(p.a)*side*(b.width/2-2),y=p.y+Math.cos(p.a)*side*(b.width/2-2);c.save();c.translate(x,y);c.rotate(p.a);rr(c,-8,-3,16,6,2,'#bfc9c8');rr(c,-5,-1.5,10,3,1,'#f6c75a');c.restore();}}for(let u of [.055,.16,.85]){let p=branchPoint27(b,u);c.save();c.translate(p.x,p.y);c.rotate(p.a);for(let y of [-15,0,15])line(c,[[-10,y-5],[0,y],[ -10,y+5]],'#ffda7d',4);c.restore();}for(const u of [.32,.73]){let p=branchPoint27(b,u);c.save();c.translate(p.x,p.y);c.rotate(p.a);for(const side of [-1,1]){rr(c,-18,side*(b.width/2-4)-4,36,8,2,'#c87839','#ffe3a2');for(let k=-13;k<=13;k+=8)line(c,[[k,side*(b.width/2-4)-3],[k+4,side*(b.width/2-4)+3]],'#26323b',2);}c.restore();}let p=branchPoint27(b,.13);c.save();c.translate(p.x,p.y);c.rotate(p.a);c.font='bold 13px Arial';c.textAlign='center';c.fillStyle='#ffe7ab';c.fillText(tr28('s20'),0,-19);c.restore();c.restore();}
// V99: environment-specific scenic districts. All artwork is baked into bg;
// each district is clipped to its reserved footprint, outside the road/shortcut.
function scenicDistrict99(c,a,theme){
 const palettes={emerald:['#c1d39a','#769d68','#345e4e','#243d42'],coast:['#e9d3a0','#8ea78b','#486e69','#244f62'],snow:['#f5fcff','#b3cbd9','#6689a4','#344f6c'],canyon:['#f1c48d','#bf8257','#8b5847','#513e40'],volcano:['#a18782','#63565a','#3a3c47','#242933'],neon:['#577a9e','#304c70','#1f3454','#101c35']};
 const p=palettes[theme]||palettes.emerald;let n=(Math.round(a.x*31+a.y*17)>>>0)||1;const rand=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};
 c.save();c.translate(a.x,a.y);c.scale(a.r/100,a.r/100);c.beginPath();c.arc(0,0,100,0,TAU);c.clip();
 const shade=c.createRadialGradient(7,20,9,7,20,78);shade.addColorStop(0,p[3]+'aa');shade.addColorStop(.68,p[3]+'55');shade.addColorStop(1,p[3]+'00');ellipse(c,7,20,86,55,shade);
 const base=[[-89,15],[-73,-22],[-42,-38],[5,-37],[62,-25],[87,8],[76,45],[30,65],[-31,58],[-69,43]];
 poly(c,base,grad(c,-70,-40,68,60,[[0,p[0]],[.42,p[1]],[1,p[2]]]));
 c.save();c.beginPath();base.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();
 for(let i=0;i<100;i++){let x=rand()*180-90,y=rand()*110-40;line(c,[[x,y],[x+2+rand()*6,y-1]],i%3?p[0]+'44':p[3]+'55',.8);}
 c.restore();
 if(theme==='neon'){
  // A small urban block, with a raised plaza, service lanes and roof details.
  rr(c,-68,-29,136,81,9,'#243951','#668ba5');rr(c,-64,-25,128,73,7,'#344b66');
  for(const y of [-10,28])line(c,[[-61,y],[61,y]],'#8db6cb55',1);
  for(const x of [-17,19])line(c,[[x,-22],[x,44]],'#8db6cb55',1);
  for(const [x,y,w,h] of [[-57,-47,34,45],[-14,-57,29,49],[25,-37,30,42],[-51,10,31,26],[28,12,24,23]])cityBlock(c,x,y,w,h,p[2]);
  ellipse(c,5,23,15,11,'#132b4c','#5ba8c9');c.beginPath();c.ellipse(5,23,12,8,0,0,TAU);c.strokeStyle='#77f0ef';c.lineWidth=1.7;c.stroke();ellipse(c,5,23,4,3,'#d3f6ff');
  for(const x of [-60,60])for(const y of [-18,40]){ellipse(c,x,y,4,4,'#18334b');ellipse(c,x,y,2,2,'#c6ecff');}
 }else if(theme==='canyon'){
  // Flat-topped sedimentary cliffs, not generic triangular mountains.
  for(const [x,y,s] of [[-31,-8,.78],[31,4,.85],[-7,28,.94]])mesa(c,x,y,s);
  for(let i=0;i<5;i++){let x=-55+i*24;line(c,[[x,44],[x+8,48],[x+13,45]],'#f9d5a080',1.1);}cactus(c,-60,36,.45);cactus(c,57,42,.45);
 }else{
  const peaks=[[-45,1,58,34],[15,-9,73,42],[48,19,50,32]];
  for(const [x,y,h0,w] of peaks){const h=h0*(.88+.20*rand()),tip=x-7+rand()*14;
   const shape=[[x-w,y+18],[x-w*.80,y-h*.22],[x-w*.38,y-h*.58],[tip,y-h],[x+w*.25,y-h*.55],[x+w*.75,y-h*.16],[x+w,y+18],[x+w*.15,y+29]];
   poly(c,shape,grad(c,x-w,y-h,x+w,y+30,[[0,p[0]],[.36,p[1]],[1,p[2]]]),p[2]);
   poly(c,[[tip,y-h],[x+w*.25,y-h*.55],[x+w*.75,y-h*.16],[x+w,y+18],[x+w*.15,y+29],[tip+5,y-h*.25]],p[3]+'88');
   c.save();c.beginPath();shape.forEach(([xx,yy],i)=>i?c.lineTo(xx,yy):c.moveTo(xx,yy));c.closePath();c.clip();
   for(let j=0;j<8;j++){let f=.21+j*.09,yy=y-h*(1-f),xx=x-w*f;line(c,[[xx,yy],[tip-5,yy+5+rand()*5],[x+w*f,yy+10]],j%2?p[3]+'65':p[0]+'66',.8+j*.08);}
   if(theme==='snow')poly(c,[[tip,y-h],[x-w*.38,y-h*.58],[x-w*.53,y-h*.39],[tip-8,y-h*.48],[tip+5,y-h*.40],[x+w*.25,y-h*.55]],grad(c,tip-10,y-h,tip+15,y-h*.35,[[0,'#ffffff'],[1,'#c3e0ef']]));
   if(theme==='volcano'){for(let j=0;j<3;j++){let xx=tip+5+j*4;const points=[[xx,y-h*.67],[xx-5,y-h*.44],[xx+7,y-h*.2],[xx+3,y+12]];line(c,points,'#c4482a99',3.4);line(c,points,'#ffb45c',1.05);}}
   c.restore();
  }
  if(a.water){let x=18;const pts=[[x,-65],[x-4,-25],[x+8,17]];line(c,pts,'#244c60',27);line(c,pts,'#6cbaca',17);line(c,[[x-5,-65],[x-9,-25],[x+3,17]],'#c2edf3',2);ellipse(c,x+8,25,48,22,p[2]);ellipse(c,x+8,25,45,19,grad(c,-20,4,65,46,[[0,'#d1f0eb'],[.36,'#67b6c1'],[1,'#326c86']]));ellipse(c,x+8,22,24,8,'#d1f3eb99');}
  if(theme!=='volcano')for(const [x,y,s] of [[-59,28,.48],[-43,46,.58],[43,48,.48],[59,31,.40]]){if(theme==='snow')pine(c,x,y,s,true);else if(theme==='coast')palm(c,x,y,s);else tree(c,x,y,s);}
  if(theme==='volcano'){for(let i=0;i<8;i++){let x=-57+i*15,y=41+Math.sin(i)*6;rock(c,x,y,.42);line(c,[[x-3,y],[x+1,y+3],[x+5,y]],'#f29a50aa',1.4);}}
 }
 districtDetail119(c,theme,a.water,rand);
 c.restore();
}
// V119: baked, clipped micro-landscapes; independent local random source.
function districtDetail119(c,theme,water,rand){
 c.save();
 if(theme==='neon'){
  // Rooftop service equipment, plaza tile grid and planted islands.
  for(const [x,y,w,h] of [[-57,-47,34,45],[-14,-57,29,49],[25,-37,30,42],[-51,10,31,26],[28,12,24,23]]){
   rr(c,x+w*.55,y+3,w*.31,8,1,'#102338','#9bb7c7');rr(c,x+w*.55+1,y+4,w*.31-2,6,1,'#637b8a');
   for(let j=0;j<3;j++)line(c,[[x+w*.55+2,y+5+j*1.5],[x+w*.86-2,y+5+j*1.5]],'#263e52',.55);
   line(c,[[x+3,y+2],[x+3,y+h-3]],'#a0c6e577',.8);
  }
  for(const y of [43,47,51])line(c,[[-48,y],[49,y]],'#8ca4b34d',.7);
  for(let x=-48;x<50;x+=8)line(c,[[x,43],[x,51]],'#8ca4b34d',.7);
  for(const x of [-61,58]){rr(c,x-6,26,12,10,2,'#152e3b','#6c98a4');ellipse(c,x,29,4,4,'#5f9e91');}
  for(const x of [-12,23]){line(c,[[x,34],[x,45]],'#111f31',2);ellipse(c,x,33,2.3,2.3,'#b9f4fa');}
 }else if(theme==='canyon'||theme==='volcano'){
  // Angular talus and material-specific rock strata along the foot of the cliffs.
  for(let i=0;i<19;i++){const x=-65+130*rand(),y=45+rand()*16,r=2+rand()*5;if(Math.hypot(x,y)+r>97)continue;
   const dark=theme==='canyon'?'#63453b':'#272a31',mid=theme==='canyon'?'#b88461':'#65585b',light=theme==='canyon'?'#e7bb8d':'#9f8175';
   ellipse(c,x+2,y+2,r*1.25,r*.6,dark+'99');poly(c,[[x-r,y],[x-r*.5,y-r*.7],[x+r*.3,y-r],[x+r,y],[x+r*.4,y+r*.5]],mid,dark);poly(c,[[x-r,y],[x-r*.5,y-r*.7],[x+r*.3,y-r],[x,y]],light);
  }
  if(theme==='volcano'){for(const [x,y] of [[-32,51],[5,55],[38,48]]){line(c,[[x-7,y+6],[x,y],[x+4,y-7],[x+11,y-8]],'#2c262e',3.2);line(c,[[x-7,y+6],[x,y],[x+4,y-7],[x+11,y-8]],'#f18b47',.8);}}
  else for(const [x,y] of [[-42,57],[12,59],[51,55]]){line(c,[[x-9,y],[x,y-3],[x+9,y]],'#e4ba88aa',1);line(c,[[x-7,y+3],[x+5,y+2]],'#6d493e99',.8);}
 }else{
  // Foreground vegetation / alpine scree / coastal reed beds. Keep water clear.
  for(let i=0;i<26;i++){const x=-76+152*rand(),y=43+rand()*20,r=1.8+rand()*3.1;if(Math.hypot(x,y)+r>97||(water&&Math.abs(x-26)<43&&y<49))continue;
   if(theme==='snow'){ellipse(c,x+1.8,y+2,r*1.3,r*.55,'#42678266');poly(c,[[x-r,y],[x,y-r],[x+r,y],[x+r*.25,y+2]],'#9ab6c5','#66899f');line(c,[[x-r,y],[x,y-r],[x+r*.5,y-r*.3]],'#f4fcff',1.4);}
   else{const coast=theme==='coast';ellipse(c,x+1,y+2,r*1.35,r*.6,coast?'#375d5466':'#203e3866');for(let j=0;j<3;j++){const u=x+(j-1)*r*.65;line(c,[[x,y+1],[u,y-r*(.9+j*.18)]],coast?'#d3d7a2':'#b4cd83',.8);ellipse(c,u,y-r*(.9+j*.18),r*.55,r*.8,coast?'#86a57b':'#679b60');}}
  }
  if(water){const col=theme==='snow'?'#e6fbff':'#c3efdf';for(let i=0;i<5;i++){const x=4+i*10,y=24+Math.sin(i*1.6)*5;line(c,[[x-5,y],[x,y-1],[x+6,y]],col+'99',.9);}for(let j=0;j<4;j++){const x=12+j*3;line(c,[[x,-50],[x-3,-28],[x+5,7]],'#ebffff66',.65);}}
 }
 c.restore();
}
// V109: roof-cutaway tunnel with a smooth spatial exposure field. No new collision walls.
let tunnel109=null;
function prepareTunnel109(){
 tunnel109=null;const targets={neon:.60,snow:.42,canyon:.42};if(!(activeLayout in targets))return;
 const half=108,width=road/2,options=straight25.filter(s=>s>360&&s<len-360&&bridges25.every(b=>Math.abs(ds25(s,b.s))>b.half+half+90)).sort((a,b)=>Math.abs(a-len*targets[activeLayout])-Math.abs(b-len*targets[activeLayout]));
 for(const s of options){const p=point(s),ux=Math.cos(p.a),uy=Math.sin(p.a);let ok=true;
  for(const d of [-half,0,half])for(const n of [-width,0,width]){const x=p.x+ux*d-uy*n,y=p.y+uy*d+ux*n;if(x<25||x>W-25||y<25||y>H-25||shortcut27&&branchNearest27(x,y).d<shortcut27.width/2+38)ok=false;}
  if(!ok)continue;tunnel109={s,x:p.x,y:p.y,a:p.a,ux,uy,half,width};break;
 }
}
function smooth109(t){t=clamp(t,0,1);return t*t*(3-2*t);}
function shelter109(x,y){const q=tunnel109;if(!q||!Number.isFinite(x)||!Number.isFinite(y)||Math.abs(x-q.x)>q.width+q.half||Math.abs(y-q.y)>q.width+q.half)return 0;const dx=x-q.x,dy=y-q.y,u=dx*q.ux+dy*q.uy,v=-dx*q.uy+dy*q.ux;return smooth109((q.half-Math.abs(u))/48)*smooth109((q.width-Math.abs(v))/18);}
function localWeather109(w,x,y){const s=shelter109(x,y);if(!s)return w;const wet=(w.wet||0)*(1-.80*s),snow=(w.snow||0)*(1-.85*s),dust=(w.dust||0)*(1-.75*s),wind=(w.wind||0)*(1-.90*s);return {...w,wet,snow,dust,wind,windX:(w.windX||0)*(1-.90*s),windY:(w.windY||0)*(1-.90*s),visibility:1-(1-(w.visibility??1))*(1-.80*s),grip:clamp((w.grip??1)+.27*((w.wet||0)-wet)+.32*((w.snow||0)-snow)+.14*((w.dust||0)-dust)+.035*((w.wind||0)-wind),.52,1),exposure109:1-s};}
function tunnelArt109(c){const q=tunnel109;if(!q)return;const {half:h,width:w}=q;c.save();c.translate(q.x,q.y);c.rotate(q.a);
 const wall=activeLayout==='snow'?['#637d90','#c6e0e9','#f2f9fc']:activeLayout==='canyon'?['#765a45','#af8b66','#d4b189']:['#223d54','#53718d','#81d9e9'];for(const side of [-1,1]){const y=side*(w+20);rr(c,-h-16,y-13,2*h+32,26,5,wall[0],wall[1]);for(let x=-h-7;x<h;x+=25){line(c,[[x,y-side*9],[x+5,y+side*9]],wall[1],2);line(c,[[x+5,y+side*9],[x+18,y+side*9]],wall[2],2);}}
 const g=c.createLinearGradient(-h,0,h,0);g.addColorStop(0,'#152b3b00');g.addColorStop(.23,'#142535a6');g.addColorStop(.77,'#142535a6');g.addColorStop(1,'#152b3b00');c.fillStyle=g;c.fillRect(-h,-w,2*h,2*w);
 for(const side of [-1,1]){const y=side*(w+7);rr(c,-h-12,y-14,2*h+24,28,5,'#182b35','#a1aeb0');rr(c,-h-9,y-10,2*h+18,10,3,'#647980');line(c,[[-h,y+7],[h,y+7]],'#b3c5c9',2);for(let x=-h+26;x<h;x+=43){rr(c,x-8,y-6,16,12,2,'#304b59');rr(c,x-5,y-3,10,6,2,'#f8df9d');}}
 for(const side of [-1,1]){const x=side*h;for(const y of [-w,w]){rr(c,x-15,y-16,30,32,4,'#52636b','#bcc7c5');rr(c,x-10,y-10,20,20,3,'#84979d');}line(c,[[x,-w+12],[x,w-12]],'#c1d6dc66',3);for(let y=-w+28;y<w-20;y+=40)rr(c,x-3,y-6,6,12,1,'#f5d78b');}
 c.restore();}
// Weather layers are clipped only inside the roof core; portal exposure fades smoothly in physics.
function weatherClip109(c){const q=tunnel109;if(!q)return;const h=q.half-28,w=q.width-8,dx=q.ux,dy=q.uy;c.beginPath();c.rect(-1,-1,W+2,H+2);for(const [i,p] of [[-h,-w],[h,-w],[h,w],[-h,w]].entries()){const x=q.x+dx*p[0]-dy*p[1],y=q.y+dy*p[0]+dx*p[1];i?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();c.clip('evenodd');}
function tunnelLight109(c,mood){const q=tunnel109;if(!q)return;c.save();c.translate(q.x,q.y);c.rotate(q.a);const h=q.half,w=q.width;const g=c.createLinearGradient(-h,0,h,0);g.addColorStop(0,'#13263800');g.addColorStop(.25,mood==='night'?'#152c3a40':'#13263848');g.addColorStop(.75,mood==='night'?'#152c3a40':'#13263848');g.addColorStop(1,'#13263800');c.fillStyle=g;c.fillRect(-h,-w,2*h,2*w);for(const side of [-1,1])for(let x=-h+26;x<h;x+=43){c.globalAlpha=mood==='night'?.40:.23;c.drawImage(glowSprite,x-31,side*(w-40)-45,62,90);}c.restore();}
function scenic27(c){const old=seed;seed=2777;try{for(const a of scenery27)scenicDistrict99(c,a,activeLayout);}finally{seed=old;}
 tunnelArt109(c);drawRoute27(c);}
function trafficPose58(o,alpha=1){const p=o.prev58;return p&&Math.hypot(o.x-p.x,o.y-p.y)<30?{x:mix(p.x,o.x,alpha),y:mix(p.y,o.y,alpha),a:p.a+wrap(o.a-p.a)*alpha}:{x:o.x,y:o.y,a:o.a};}
// V66: static traffic bodywork is rasterized once at 3x resolution; dynamic lights and HP stay live.
const trafficArt66=new Map();
function trafficSprite66(type){
 type=['truck','armor','service'].includes(type)?type:'service';if(trafficArt66.has(type))return trafficArt66.get(type);
 const v=document.createElement('canvas');v.width=324;v.height=216;const c=v.getContext('2d');c.translate(162,108);c.scale(3,3);
 const truck=type==='truck',armor=type==='armor',w=truck?78:60,h=truck?35:34;
 ellipse(c,6,8,w*.58,h*.69,'#07182688');
 for(const x of [-w*.34,w*.34])for(const y of [-h*.51,h*.51]){rr(c,x-8,y-5,16,10,3,'#101a21','#62717b');for(let j=-5;j<=5;j+=5)line(c,[[x+j,y-3],[x+j,y+3]],'#35454e',.8);rr(c,x-3,y-2,6,4,1,'#596a73');}
 rr(c,-w/2,-h/2,w,h,6,grad(c,0,-h/2,0,h/2,[[0,armor?'#c7d0af':'#e0e9ed'],[.24,armor?'#899a6d':truck?'#a2bac5':'#f4ce6e'],[.53,armor?'#687b54':truck?'#718f9e':'#d6ad4e'],[1,'#344b53']]),'#172a35');
 line(c,[[-w/2+5,-h/2+2],[w/2-5,-h/2+2]],'#e4edeb99',.9);line(c,[[-w/2+5,h/2-2],[w/2-5,h/2-2]],'#263741',1.1);
 if(truck){rr(c,-w/2+4,-h/2+4,w*.56,h-8,3,grad(c,0,-h/2,0,h/2,[[0,'#e0e8e8'],[.53,'#a8bcc6'],[1,'#788e99']]),'#506c7b');for(let i=0;i<6;i++){let xx=-w/2+8+i*7;line(c,[[xx,-h/2+5],[xx,h/2-5]],'#607e8d',1.2);line(c,[[xx+1,-h/2+5],[xx+1,h/2-5]],'#f3f9fbaa',.7);}line(c,[[-w/2+6,-h/2+7],[-w/2+6,h/2-7]],'#354b58',1.5);}
 else if(armor){rr(c,-18,-12,32,24,5,grad(c,0,-12,0,12,[[0,'#a4af88'],[.5,'#5d7153'],[1,'#344b3b']]),'#c3cbb1');rr(c,5,-4,24,8,3,'#263b36');rr(c,-12,-6,11,12,2,'#52654e','#9ca689');for(const xx of [-22,-15,12,19])for(const yy of [-13,13])ellipse(c,xx,yy,.9,.9,'#c0c8a5');}
 else{rr(c,-17,-10,28,20,4,'#354c5c');for(let i=-12;i<12;i+=7)rr(c,i,-6,4,12,1,'#efc960');rr(c,-18,-2,5,4,1,'#b9d1d8');}
 rr(c,w/2-20,-h/2+4,15,h-8,4,grad(c,0,-h/2,0,h/2,[[0,'#a5c5d3'],[.45,'#345465'],[1,'#142a3c']]),'#142c3d');line(c,[[w/2-15,-h/2+5],[w/2-9,h/2-5]],'#c7e3ed77',1.2);
 for(const y of [-h/2+3,h/2-7]){rr(c,w/2-4,y,4,4,1,'#f8fbdd');rr(c,-w/2+1,y,3,4,1,'#b53a32');}
 rr(c,w/2-2,-6,3,12,1,'#25333a');rr(c,-w/2-1,-8,3,16,1,'#36454b');
 // V186: baked vehicle-specific body panels, trim, glass and reflected light.
 for(const side of [-1,1]){const y=side*(h/2-2.3);line(c,[[-w/2+7,y],[w/2-8,y]],side<0?'#f0f8ef99':'#101e2a99',.7);for(const xx of [-w*.32,w*.32]){rr(c,xx-7,y-side*3,14,3,1,'#26343d');line(c,[[xx-5,y-side*2],[xx+5,y-side*2]],'#afbec088',.6);}rr(c,w/2-8,side*(h/2+1)-1.7,5,3.4,1,'#18252e','#87999e');}
 // Windshield reflection follows the glass surface, with a dark seal and separate wipers.
 const wx=w/2-19; c.save();c.beginPath();c.roundRect(wx,-h/2+5,12,h-10,3);c.clip();c.fillStyle=grad(c,wx,-h/2,wx+12,h/2,[[0,'#d9f0f46b'],[.42,'#91c6df28'],[.56,'#0b263a00'],[1,'#0b263a88']]);c.fillRect(wx,-h/2,12,h);for(const y of [-7,4])line(c,[[wx+10,y],[wx+4,y+4]],'#142b38',.65);c.restore();
 if(truck){for(const side of [-1,1]){const y=side*(h/2-7);line(c,[[-w/2+6,y],[w*.06,y]],side<0?'#f3f8f8b0':'#405762a0',1.1);for(let j=0;j<5;j++)ellipse(c,-w/2+8+j*8,y, .65,.65,'#566b77');}rr(c,-w/2+6,-4,7,8,1,'#7b9199','#c9d5d9');line(c,[[-w/2+7,-1],[-w/2+12,-1]],'#e7eeed',.7);}
 else if(armor){for(const side of [-1,1]){const y=side*10;line(c,[[-15,y],[-9,y-side*3],[9,y-side*3],[13,y]],'#d0d7ba99',.9);for(const x of [-15,-5,5,13])ellipse(c,x,y,.7,.7,'#273d35');}rr(c,-14,-5,10,10,2,'#3e5245','#a4b396');for(let j=0;j<4;j++)line(c,[[-12+j*2,-3],[-12+j*2,3]],'#182f29',.65);}
 else{for(const side of [-1,1]){rr(c,-15,side*10-1.4,26,2.8,1,'#dce4d3');for(let x=-14;x<10;x+=6)line(c,[[x,side*10-1],[x+3,side*10+1]],'#bd7c32',1.4);}rr(c,-7,-3,12,6,2,'#394d56','#a5c2cd');rr(c,-5,-2,4,4,1,'#c8e9ef');rr(c,0,-2,3,4,1,'#f3b85b');}
 // V192: model-specific recessed vents, loading hinges, inspection panels and edge highlights.
 if(truck){for(const yy of [-10,10]){rr(c,-w/2+4,yy-2,6,4,1,'#465966','#bfced1');line(c,[[-w/2+5,yy],[-w/2+9,yy]],'#d6e3e2',.7);}for(let j=-16;j<=2;j+=6){line(c,[[j,-9],[j+2,-9]],'#e3edef90',.7);line(c,[[j,9],[j+2,9]],'#344b5c',.7);}}else if(armor){rr(c,-4,-8,11,16,2,'#293e32','#a6b69b');for(let j=-5;j<=5;j+=2.5)line(c,[[-2,j],[5,j]],'#72846b',.8);for(const yy of [-12,12])rr(c,-22,yy-1.2,7,2.4,1,'#303d32','#a7b59d');}else{rr(c,-19,-5,4,10,1,'#263e4b','#c7d3cf');for(let j=-3;j<=3;j+=2)line(c,[[-18,j],[-16,j]],'#889f9f',.7);for(const yy of [-11,11])rr(c,4,yy-1.5,8,3,1,'#c1d0cc','#425563');}
 // V194: baked recessed wheel arches, rim highlights, cab seams and roof trim.
 for(const side of [-1,1]){const y=side*(h/2-1.8);for(const xx of [-w*.34,w*.34]){line(c,[[xx-7,y],[xx-5,y-side*2],[xx+5,y-side*2],[xx+7,y]],'#182a32b8',1.2);line(c,[[xx-5,y+side*2],[xx+5,y+side*2]],'#a6b2b37a',.6);}line(c,[[w/2-23,side*(h/2-5)],[w/2-23,side*3]],'#233b47a0',.85);rr(c,w/2-25,side*(h/2-6)-.6,4,1.3,.6,'#d6e6e8');}
 if(truck){for(let x=-29;x<4;x+=5)line(c,[[x,-4],[x+2,-4]],'#ebf4f150',.65);}else if(armor){line(c,[[-17,-11],[-13,-8],[-6,-8]],'#e1e4bd9c',.8);}else{rr(c,-11,-4,15,8,2,'#294653','#a3bdc8');line(c,[[-9,-2],[1,-2]],'#d6edee8c',.8);}
 // V196: roof and body material details, cached once per model.
 if(truck){for(const side of [-1,1]){const y=side*10;line(c,[[-32,y],[-2,y]],'#526e7c88',1.1);line(c,[[-31,y-.8],[-3,y-.8]],'#eff5f388',.55);}for(const x of [-28,-8])for(const y of [-11,11])rr(c,x-1.5,y-1.5,3,3,.6,'#697f8a','#d9e5e3');rr(c,24,-5,6,10,1,'#435966','#adc4ca');for(let y=-3;y<=3;y+=2)line(c,[[25,y],[29,y]],'#152d38',.65);}
 else if(armor){for(const side of [-1,1]){const y=side*12;rr(c,-23,y-1.6,7,3.2,.8,'#263c34','#b2bf9e');for(let x=-13;x<=12;x+=8)ellipse(c,x,y,.85,.85,'#d0d5b7');}rr(c,9,-3,10,6,1.2,'#34483d','#9aaa91');line(c,[[11,-1],[17,-1]],'#d1d7be',.65);}
 else{rr(c,-14,-7,7,14,1.2,'#243b48','#a9bac2');for(let y=-5;y<=5;y+=2)line(c,[[-13,y],[-9,y]],'#7f9ca8',.65);rr(c,14,-3,4,6,1,'#b4c9cc','#38515d');}
 for(const y of [-7,7]){rr(c,-w/2+1,y-1.4,3,2.8,.7,'#182a34','#9aa8aa');}
 // V229: baked roof bevels and cab separation.
 for(const side of [-1,1]){const y=side*(h/2-3);line(c,[[-w/2+5,y],[-w/2+11,y-side*1.2],[w/2-12,y-side*1.2]],side<0?'#f4f8ecaa':'#102733b0',.8);rr(c,w/2-22,side*(h/2-5)-1,4,2,.65,'#1b2d39','#aab9b8');}
 if(truck){rr(c,-w/2+5,-h/2+5,w*.48,h-10,2,'#ffffff00','#e2eef16a');line(c,[[w/2-22,-h/2+3],[w/2-22,h/2-3]],'#152b3a',1.1);}
 else if(armor){for(const side of [-1,1])line(c,[[-24,side*9],[-19,side*6],[-15,side*6]],'#dbe4c28c',1.0);}
 else{for(const side of [-1,1])rr(c,-20,side*11-1,8,2,.6,'#e4c168','#323d42');}
 trafficArt66.set(type,v);return v;
}
// V98: cached directional glints for traffic roof and windscreen, excluding wheels/shadow.
const trafficGlint98=new Map();
function trafficGlintArt98(type){type=['truck','armor','service'].includes(type)?type:'service';if(trafficGlint98.has(type))return trafficGlint98.get(type);
 const w=type==='truck'?78:60,h=type==='truck'?35:34;
 const art=Array.from({length:4},(_,i)=>{const v=document.createElement('canvas');v.width=216;v.height=144;const c=v.getContext('2d');c.translate(108,72);c.scale(2,2);
 const a=i*Math.PI/2,dx=Math.cos(a),dy=Math.sin(a),g=c.createLinearGradient(dx*w*.5,dy*h*.5,-dx*w*.5,-dy*h*.5);g.addColorStop(0,'#e0f5ffdb');g.addColorStop(.33,'#a8d7f879');g.addColorStop(.72,'#86b5e315');g.addColorStop(1,'#86b5e300');
 rr(c,-w/2+2,-h/2+2,w-4,h-4,5,g);return v;});trafficGlint98.set(type,art);return art;
}
function drawTrafficGlint98(c,o,pose,f=stormFrame97,low=false){if(low||!f||f.flash<.008)return;const art=trafficGlintArt98(o.vehicle),a=Math.atan2(f.y*H-pose.y,f.x*W-pose.x)-pose.a,phase=((a%TAU+TAU)%TAU)*4/TAU,i=Math.floor(phase)%4,k=phase-Math.floor(phase),strength=Storm96.local(f,pose.x/W,pose.y/H)*.65*(1-.92*shelter109(pose.x,pose.y));
 c.save();const alpha=c.globalAlpha;c.globalAlpha=alpha*strength*(1-k);c.drawImage(art[i],-54,-36,108,72);if(k>.001){c.globalAlpha=alpha*strength*k;c.drawImage(art[(i+1)%4],-54,-36,108,72);}c.restore();
}
function trafficBrake66(o){return clamp((o.decel66||0)/45,0,1);}
// V196: a short, clipped fall animation, drawn below live vehicles. No collision or weapon target.
function trafficFallPose196(o,t=elapsed){const f=o.fall196;if(!f||obstacles.includes(o))return null;const age=t-f.start;if(age<0||age>=1.05||phase26(f.zone,t)!=='active')return null;const k=age/1.05,e=k*k*(3-2*k);return {...f,age,k,alpha:1-e,scale:1-.42*e,tilt:f.side*.27*e,depth:10*e};}
const fallenTrafficArt196=new Map();
function fallenTrafficSprite196(type,kind){const key=type+':'+kind;if(fallenTrafficArt196.has(key))return fallenTrafficArt196.get(key);const base=trafficSprite66(type),v=document.createElement('canvas');v.width=base.width;v.height=base.height;const g=v.getContext('2d');g.filter=kind==='water'?'grayscale(.45) brightness(.65) saturate(.75)':'sepia(.35) brightness(.72)';g.drawImage(base,0,0);fallenTrafficArt196.set(key,v);return v;}
function drawTrafficFalls196(c){for(const o of traffic27){const p=trafficFallPose196(o);if(!p)continue;c.save();strip25(c,p.zone.s,p.zone.half,p.zone.lo,p.zone.hi);c.clip();c.translate(p.x,p.y);c.rotate(p.a);c.save();c.translate(0,p.depth*p.side);c.rotate(p.tilt);c.scale(CAR_SCALE41*p.scale,CAR_SCALE41*p.scale);c.globalAlpha*=p.alpha;c.drawImage(fallenTrafficSprite196(o.vehicle,p.kind),-54,-36,108,72);c.restore();const r=12+p.k*38;c.globalAlpha*=.55*(1-p.k);c.strokeStyle=p.kind==='water'?'#c5e9ec':'#b6a18a';c.lineWidth=1.6;c.beginPath();c.ellipse(0,0,r,r*.6,0,0,TAU);c.stroke();c.restore();}}
function drawTraffic27(c,alpha=1,vehicles=traffic27,preparedPose146=null){const night=$('lighting').value==='night',low=vehicleLow141();for(const o of vehicles){if(!preparedPose146&&!obstacles.includes(o))continue;const pose=preparedPose146||trafficPose58(o,alpha),w=o.vehicle==='truck'?78:60,h=o.vehicle==='truck'?35:34,armor=o.vehicle==='armor';c.save();c.translate(pose.x,pose.y);c.rotate(pose.a);c.scale(CAR_SCALE41,CAR_SCALE41);const inherited=c.globalAlpha;c.drawImage(trafficSprite66(o.vehicle),-54,-36,108,72);drawSurfaceCoat95(c,o,o.vehicle,alpha,true);const snow=snowCoatPose94(o,alpha);if(snow>.008){c.globalAlpha=inherited*snow*.82;c.drawImage(trafficSnow94(o.vehicle),-54,-36,108,72);c.globalAlpha=inherited;}drawTrafficGlint98(c,o,pose,stormFrame97,low);tunnelGlint110(c,pose,o.vehicle,true,low);drawBlastBody120(c,pose,o.vehicle,true,low,alpha);if(armedTruck255(o)){c.save();c.rotate(wrap((o.gunAim219??pose.a)-pose.a));ellipse(c,0,0,7,7,'#263b48');ellipse(c,-1,-1,5,5,'#82949c');rr(c,2,-2.5,13,5,1,'#344653','#9baeb4');rr(c,13,-3.5,4,7,1,'#26333b');c.restore();}const brake=trafficBrake66(o);if(brake>.04||night){for(const side of [-1,1]){const y=side*(h/2-5);c.globalAlpha=inherited*((night?.16:.04)+brake*.45);c.drawImage(light65.halo,-w/2-6,y-6,14,12);c.globalAlpha=inherited;if(brake>.2)rr(c,-w/2+1,y-1.5,2.6,3,1,'#ffd2ad');}}const health=clamp(o.hp27/(armor?60:30),0,1);if(health>0)rr(c,-w/2,-h/2-7,w*health,3,1,'#e9ce83');c.restore();}}
// V103: paint the same danger band used by collision, including its safe centre.
const branchStyle103=Object.freeze({emerald:['#68745a','#aab58a','gate'],coast:['#547b8c','#aadce3','wave'],neon:['#594c89','#b8a6fb','electric'],snow:['#6a8ba5','#e4f6ff','ice'],canyon:['#987450','#e9bf85','rock'],volcano:['#7d443b','#ffac64','heat']});
const branchBandCache103=new WeakMap();
function branchBandPoints103(b,side,offset){let cache=branchBandCache103.get(b);if(!cache){cache=new Map();branchBandCache103.set(b,cache);}const key=side+":"+offset;if(cache.has(key))return cache.get(key);const points=[],n=b.pts.length-1;const us=[branchBand103.start];for(let i=1;i<n;i++){const u=i/n;if(u>branchBand103.start&&u<branchBand103.end)us.push(u);}us.push(branchBand103.end);for(const u of us){const p=branchPoint27(b,u);points.push([p.x-Math.sin(p.a)*side*offset,p.y+Math.cos(p.a)*side*offset]);}cache.set(key,points);return points;}
function drawBranchHazard27(c,t){if(!shortcut27)return;const b=shortcut27,p=branchPoint27(b,.53),time=state==='menu'?t*.001:elapsed,signal=branchSignal102(time),danger=signal.danger,warning=signal.warning,color=danger?'#ff7955':warning?'#ffcf67':'#80e0bc',[base,accent,kind]=branchStyle103[activeLayout]||branchStyle103.emerald;c.save();
 for(const side of [-1,1]){const inner=branchBandPoints103(b,side,branchBand103.clear),outer=branchBandPoints103(b,side,b.width/2-1);poly(c,inner.concat(outer.slice().reverse()),danger?'#bf503aab':warning?'#ba8b477f':base+'88',color);line(c,inner,color,1.6);for(let i=0;i<7;i++){const u=mix(branchBand103.start,branchBand103.end,(i+.5)/7),q=branchPoint27(b,u);c.save();c.translate(q.x,q.y);c.rotate(q.a);c.translate(0,side*23);if(kind==='electric'){line(c,[[-6,-6],[1,-2],[-2,2],[6,6]],accent,2);}else if(kind==='wave'){line(c,[[-7,-4],[-3,1],[1,-2],[6,3]],accent,2);}else if(kind==='ice'){line(c,[[-6,0],[6,0]],accent,1.7);line(c,[[-3,-5],[3,5]],accent,1.4);line(c,[[-3,5],[3,-5]],accent,1.4);}else if(kind==='rock'){poly(c,[[-6,4],[-4,-4],[2,-6],[6,1],[2,6]],accent,base);}else if(kind==='heat'){line(c,[[-5,6],[-2,0],[-4,-5],[2,-2],[5,-6]],accent,2);}else{line(c,[[-6,-6],[6,6]],accent,3);}c.restore();}}
 c.translate(p.x,p.y);c.rotate(p.a);for(const side of [-1,1]){rr(c,-26,side*38-5,52,10,3,'#17242c',base);const span=danger?signal.active:warning?signal.warningTime:signal.period-signal.active-signal.warningTime,remain=signal.remain-(danger?0:warning?signal.active:signal.active+signal.warningTime);rr(c,-24,side*38-3,48*clamp(remain/span,0,1),6,2,color);ellipse(c,-32,side*38,4,4,color);ellipse(c,32,side*38,4,4,color);}c.restore();}
// V64: cached atmospheric tints, depth-separated precipitation, continuous light transitions.
const WeatherVisual64=(()=>{
 const palette={clear:['#00000000','#00000000','#00000000'],fog:['#d6eaf067','#c7dfe321','#d6e5ec54'],dust:['#b58e5870','#b792542a','#a9804c70'],wind:['#d7e9f113','#c7dfe308','#d7e9f113'],rain:['#314e742f','#2948641b','#243d5a32'],heavyRain:['#203c6358','#29496738','#203c6355'],storm:['#20334e66','#263d5a41','#20334e60'],snow:['#d9edf827','#cfe7fa11','#d9edf82b']};
 const tints=new Map();let mist;
 function tint(mode){if(tints.has(mode))return tints.get(mode);const v=document.createElement('canvas');v.width=256;v.height=160;const c=v.getContext('2d'),g=c.createLinearGradient(0,0,256,160),colors=palette[mode]||palette.clear;colors.forEach((x,i)=>g.addColorStop(i/2,x));c.fillStyle=g;c.fillRect(0,0,256,160);tints.set(mode,v);return v;}
 function fogTexture(){if(mist)return mist;mist=document.createElement('canvas');mist.width=256;mist.height=96;const c=mist.getContext('2d');c.translate(128,48);c.scale(2.65,1);let g=c.createRadialGradient(0,0,0,0,0,47);g.addColorStop(0,'#e6f3f5a0');g.addColorStop(.45,'#dcecf267');g.addColorStop(1,'#dcecf200');c.fillStyle=g;c.fillRect(-48,-48,96,96);for(const [x,y,r,a] of [[-20,-9,23,.23],[15,7,27,.21],[-3,12,18,.17]]){const h=c.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,`rgba(236,248,250,${a})`);h.addColorStop(1,'#e6f3f500');c.fillStyle=h;c.fillRect(x-r,y-r,r*2,r*2);}return mist;}
 const mod=(v,m)=>((v%m)+m)%m;
 function layers(w){const f=clamp(w.blend,0,1);return w.old===w.mode?[[w.mode,1]]:[[w.old,1-f],[w.mode,f]].filter(q=>q[1]>0);}
 const cloud={clear:.05,wind:.23,fog:.65,rain:.6,heavyRain:.86,storm:1,snow:.75,dust:.58};
 function cloudiness(w){return layers(w).reduce((n,[mode,a])=>n+(cloud[mode]??0)*a,0);}
 function particleCount(mode,low){return mode==='storm'||mode==='heavyRain'?(low?96:240):mode==='snow'?(low?54:135):mode==='rain'?(low?54:132):mode==='dust'||mode==='wind'?(low?36:102):0;}
 function particle(mode,i,depth,time,w){const snow=mode==='snow',dust=mode==='dust'||mode==='wind',heavy=mode==='heavyRain'||mode==='storm',d=depth+1,margin=48,dx=snow?-(18+depth*13):dust?-(110+depth*55):-(85+depth*36),dy=snow?28+depth*20:dust?20+depth*8:(heavy?440:320)+depth*(heavy?185:125);const wx=clamp(w?.windX||0,-1,1),wy=clamp(w?.windY||0,-1,1),gust=Math.sin(time*.8+i*.017),shift=(snow?24:dust?19:12)*d;return {x:mod(i*193.7+depth*79+time*dx+wx*shift*(1+.3*gust)+(snow?Math.sin(time*.8+i*.31)*18:0),W+margin*2)-margin,y:mod(i*97.3+depth*127+time*dy+wy*shift*(1+.3*gust)+(dust?Math.sin(time*.7+i)*9:0),H+margin*2)-margin,r:.6+d*.58+(snow?.35*(1+Math.sin(i*2.39996)):0),dx:snow?0:dust?-9-d*5+wx*9:-3-d*3+wx*9,dy:snow?0:dust?3.5+wy*5:9+d*(heavy?8:5)+wy*5};}
 let lightningGlow92;
 function stormGlow92(){if(lightningGlow92)return lightningGlow92;const v=document.createElement('canvas');v.width=256;v.height=128;const g=v.getContext('2d'),r=g.createRadialGradient(128,64,0,128,64,64);r.addColorStop(0,'#e8f5ffcc');r.addColorStop(.45,'#c9dfff55');r.addColorStop(1,'#c9dfff00');g.save();g.translate(128,64);g.scale(2,1);g.translate(-128,-64);g.fillStyle=r;g.fillRect(64,0,128,128);g.restore();lightningGlow92=v;return v;}
 function lightning(time){return Storm96.sample(time).flash;}
 function drawLayer(c,mode,alpha,time,low,w){if(mode==='clear'||alpha<.005)return;c.save();const inherited=c.globalAlpha;c.globalAlpha=inherited*alpha;c.drawImage(tint(mode),0,0,W,H);
  if(mode==='fog'||mode==='wind'||mode==='dust'){const n=low?3:7,drift=mode==='fog'?25:mode==='dust'?85:65;for(let i=0;i<n;i++){const x=mod(i*431-time*drift+(w.windX||0)*120,W+680)-340,y=mod(i*281+Math.sin(time*.12+i)*32+(w.windY||0)*85,H+140)-70;c.globalAlpha=inherited*alpha*(mode==='wind'?.08:mode==='dust'?.15:.28);c.drawImage(mode==='dust'?softSmokeV12:fogTexture(),x-290,y-90,mode==='fog'?760:580,mode==='fog'?230:180);}}
  const n=particleCount(mode,low),snow=mode==='snow',dust=mode==='dust'||mode==='wind';
  for(let depth=0;depth<3&&n;depth++){c.globalAlpha=inherited*alpha*(.26+depth*.15);c.beginPath();for(let i=depth;i<n;i+=3){const p=particle(mode,i,depth,time,w);if(snow){c.moveTo(p.x+p.r,p.y);c.arc(p.x,p.y,p.r,0,TAU);}else{c.moveTo(p.x,p.y);c.lineTo(p.x+p.dx,p.y+p.dy);}}
   if(snow){c.fillStyle='#f5fcff';c.fill();}else{c.strokeStyle=dust?(mode==='dust'?'#e8c995':'#dcebd9'):'#c1e6ff';c.lineWidth=.65+depth*.4;c.lineCap='round';c.stroke();}}
  // V93: low drifting spray haze in heavy precipitation, behind the flash.
  if(mode==='storm'||mode==='heavyRain'){const n=low?2:4;for(let i=0;i<n;i++){const x=mod(i*970-time*38+(w.windX||0)*155,W+900)-450,y=mod(i*389+time*12+(w.windY||0)*95,H+180)-90;c.globalAlpha=inherited*alpha*(mode==='storm'?.12:.075);c.drawImage(fogTexture(),x-360,y-82,720,164);}}
  c.restore();}
 function draw(c,w,time,low){for(const [mode,a] of layers(w))drawLayer(c,mode,a,time,low,w);const f=Storm96.sample(time,w);if(f.flash<=.001)return;c.save();const inherited=c.globalAlpha;c.globalAlpha=inherited*f.flash*.10;c.fillStyle='#e4f0ff';c.fillRect(0,0,W,H);c.globalAlpha=inherited*f.flash*.46;c.drawImage(stormGlow92(),W*(f.x-.48),H*(f.y-.45),W*.96,H*.90);c.restore();}
 return {draw,layers,cloudiness,particleCount,particle,lightning,tint,fogTexture,stormGlow92};
})();
function drawWeather27(c,t,low){if(state==='menu')return;c.save();weatherClip109(c);WeatherVisual64.draw(c,Weather28.info(elapsed),elapsed,low);c.restore();}
// V61: one continuous waterfall pass, clipped to the actual waterfall and plunge pool.
function drawWater27(c,t,low=false){for(const a of scenery27){if(!a.water)continue;const r=a.r,x=a.x+r*.18,y=a.y,px=x+r*.08,py=y+r*.25;
 c.save();c.beginPath();c.moveTo(x-r*.085,y-r*.65);c.lineTo(x+r*.085,y-r*.65);c.lineTo(x+r*.045,y-r*.25);c.lineTo(x+r*.165,y+r*.17);c.lineTo(x-r*.005,y+r*.17);c.lineTo(x-r*.125,y-r*.25);c.closePath();c.clip();
 for(let i=0;i<(low?5:12);i++){const f=(t*.00105+i*.193)%1,cy=y-r*.65+f*r*.82,cx=x+(f<.49?-f/.49*.04:-.04+(f-.49)/.51*.12)*r,dx=Math.sin(i*2.4)*r*.075;c.globalAlpha=.18+.40*Math.sin(Math.PI*f);line(c,[[cx+dx,cy],[cx+dx+r*.012,cy+r*(.07+i%3*.015)]],'#eaffff',1.4+i%2*.65);}c.restore();
 c.save();c.beginPath();c.ellipse(px,py,r*.48,r*.22,0,0,TAU);c.clip();for(let i=0;i<(low?3:6);i++){let f=(t*.00060+i/6)%1;c.globalAlpha=.39*(1-f);c.beginPath();c.ellipse(px,py,r*(.09+.37*f),r*(.035+.17*f),0,0,TAU);c.lineWidth=1.4;c.strokeStyle='#f3ffff';c.stroke();}for(let i=0;i<(low?4:9);i++){let f=(t*.0011+i*.143)%1;c.globalAlpha=.42*(1-f);ellipse(c,px+Math.sin(i*2.4)*r*.25*f,py-r*.065+f*r*.14,1.5+f*r*.035,1+f*r*.017,'#f4ffff');}c.restore();}}

buildPath('emerald');
function point(s){s=((s%len)+len)%len;let lo=0,hi=N-1;while(lo<hi){let m=Math.ceil((lo+hi)/2);if(path[m].s<=s)lo=m;else hi=m-1}let p=path[lo],q=path[(lo+1)%N],t=(s-p.s)/((lo===N-1?len:q.s)-p.s||1),a=segments[lo].a;return{x:mix(p.x,q.x,t),y:mix(p.y,q.y,t),a}}function nearest(x,y,full=false){let best=Infinity,win,t0=0;let local=full?segments:spatial.get(Math.floor(x/CELL)+','+Math.floor(y/CELL));for(let p of local||segments){let t=clamp(((x-p.x)*p.dx+(y-p.y)*p.dy)*p.inv,0,1),dx=x-p.x-p.dx*t,dy=y-p.y-p.dy*t,d=dx*dx+dy*dy;if(d<best){best=d;win=p;t0=t}}if(!full&&best>SEARCH*SEARCH)return nearest(x,y,true);return{x:win.x+win.dx*t0,y:win.y+win.dy*t0,s:win.s+t0*win.l,a:win.a,d:Math.sqrt(best)}}function track(c){c.beginPath();c.moveTo(path[0].x,path[0].y);for(let p of path)c.lineTo(p.x,p.y);c.closePath()}function line(c,pts,col,w=1){c.beginPath();c.moveTo(...pts[0]);for(let p of pts.slice(1))c.lineTo(...p);c.strokeStyle=col;c.lineWidth=w;c.stroke()}function ellipse(c,x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=col;c.fill()}function poly(c,pts,col,stroke){c.beginPath();c.moveTo(...pts[0]);for(let p of pts.slice(1))c.lineTo(...p);c.closePath();c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}}function rr(c,x,y,w,h,r,col,stroke){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}}function grad(c,x,y,x2,y2,stops){let g=c.createLinearGradient(x,y,x2,y2);stops.forEach(([s,k])=>g.addColorStop(s,k));return g}
// V182: static leaf clusters with layered color, veins and small occlusion pockets.
function leafDetail182(c,x,y,r,pal){c.save();c.beginPath();c.ellipse(x,y,r*.98,r*.79,0,0,TAU);c.clip();for(let i=0;i<17;i++){const a=i*2.399963+Math.sin(x*1.17+y*.53),d=r*.82*Math.sqrt((i+.5)/17),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.79,w=1.5+(i%4)*.37,h=.7+(i%3)*.24;c.save();c.translate(px,py);c.rotate(a+.5);ellipse(c,.6,.8,w*1.22,h*1.3,'#152e2955');ellipse(c,0,0,w,h,i%3===0?pal[0]+'b0':pal[1]+'bb');line(c,[[-w*.65,0],[w*.55,0]],pal[2]+'66',.38);c.restore();}c.restore();}
const bg=document.createElement('canvas');bg.width=W*1.5;bg.height=H*1.5;const b=bg.getContext('2d');b.scale(1.5,1.5);function tree(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);ellipse(c,14,11,29,12,'#183b31a0');ellipse(c,7,6,23,11,'#19382e44');rr(c,-3,-16,6,25,2,grad(c,-3,0,3,0,[[0,'#c2a46a'],[1,'#60462e']]));let pal=[['#d3ec87','#6fab53','#225b3e'],['#b9df77','#4e9753','#164b39'],['#e9d895','#b7a24f','#597347']][Math.floor(rng()*3)];for(let [xx,yy,r] of [[-12,-9,13],[12,-10,14],[-5,-26,16],[9,-23,14],[0,-12,16]]){let g=c.createRadialGradient(xx-6,yy-7,0,xx,yy,r*1.15);g.addColorStop(0,pal[0]);g.addColorStop(.52,pal[1]);g.addColorStop(1,pal[2]);ellipse(c,xx,yy,r,r*.82,g);for(let k=0;k<20;k++){let a=rng()*TAU,dd=Math.sqrt(rng())*r*.87,px=xx+Math.cos(a)*dd,py=yy+Math.sin(a)*dd*.79;ellipse(c,px,py,1.8+rng()*2,1+rng()*1.5,(px<xx&&py<yy)?'#edffc039':'#143c3033')}leafDetail182(c,xx,yy,r,pal);}c.restore()}
// V181: layered rock facets, mineral seams and contact shadow; baked into scenery.
function rock(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);const dry=['desert','canyon','volcano'].includes(currentTheme),cold=currentTheme==='snow',p=dry?['#bca17e','#91775c','#625345','#e0bd94']:cold?['#c5d9e1','#809eaf','#506d83','#edf8fb']:['#a1b3a2','#718c86','#405e60','#c8d7b8'];ellipse(c,4,4,14,7,'#122c3466');ellipse(c,1,3,10,4,'#12252e66');const outline=[[-12,0],[-10,-7],[-5,-10],[1,-12],[9,-9],[13,1],[7,5],[-4,4]];poly(c,outline,grad(c,-10,-10,12,5,[[0,p[0]],[.55,p[1]],[1,p[2]]]),p[2]);poly(c,[[-10,-7],[-5,-10],[1,-12],[5,-5],[-3,-2],[-12,0]],p[0]);poly(c,[[1,-12],[9,-9],[13,1],[5,-5]],p[1]);poly(c,[[-3,-2],[5,-5],[13,1],[7,5],[-4,4]],p[2]);line(c,[[-9,-5],[-4,-7],[1,-6],[5,-5]],p[3]+'9c',.7);line(c,[[-4,4],[-3,-2],[5,-5]],'#172a325c',.55);line(c,[[5,-2],[8,-1],[9,1]],p[0]+'8c',.6);if(cold)poly(c,[[-9,-8],[-5,-10],[1,-12],[7,-10],[2,-8],[-2,-8],[-5,-6]],'#f6ffffd8');else if(!dry){ellipse(c,-7,-1,2.6,1.5,'#7eaa69a8');ellipse(c,-4,-2,1.6,1,'#b2c77e88');}c.restore();}function wall(c,x,y,w,h){rr(c,x+9,y+12,w,h,3,'#10343a65');rr(c,x,y,w,h,2,grad(c,x,y,x,y+h,[[0,'#e2d9b8'],[.35,'#a8b3ab'],[1,'#627d81']]),'#728b85');for(let yy=y+8;yy<y+h;yy+=11){line(c,[[x,yy],[x+w,yy]],'#526b7150');for(let xx=x+((yy%22)>10?7:16);xx<x+w;xx+=22)line(c,[[xx,yy-10],[xx,yy]],'#516f7250')}rr(c,x-3,y-6,w+6,9,2,'#e6dfc7');for(let xx=x;xx<x+w-4;xx+=17)rr(c,xx,y-12,11,10,1,'#d3d5bf','#8fa5a0')}
function tower(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);ellipse(c,12,21,36,20,'#143a3d65');rr(c,-25,-51,50,75,12,grad(c,-25,0,25,0,[[0,'#d8d8bf'],[.5,'#a7b6ac'],[1,'#647e83']]),'#748b88');for(let yy=-41;yy<20;yy+=11){line(c,[[-23,yy],[23,yy]],'#586e7755');for(let xx=-17+(yy%2?7:0);xx<24;xx+=16)line(c,[[xx,yy-10],[xx,yy]],'#586e7744')}rr(c,-5,-28,10,22,5,'#233e50');rr(c,-2,-28,3,18,1,'#f4c666');ellipse(c,0,-52,30,12,'#7c453f');poly(c,[[-31,-52],[0,-103],[31,-52],[13,-44],[-13,-44]],'#b6483e','#6f3c3b');poly(c,[[0,-103],[31,-52],[13,-44],[5,-50]],'#733e4b');poly(c,[[0,-103],[-31,-52],[-13,-44],[-5,-53]],'#e17b54');for(let k=0;k<7;k++){let xx=-24+k*8;line(c,[[0,-102],[xx,-51]],'#512c3440',.8)}for(let yy=-88;yy<-49;yy+=5){let dx=(yy+103)*.59;line(c,[[-dx,yy],[0,yy+4],[dx,yy]],'#773f3b80')}line(c,[[0,-101],[0,-123]],'#d4d4b7',2);poly(c,[[0,-123],[25,-118],[20,-109],[0,-113]],'#eec75a');c.restore()}
function stoneBlock(c,x,y,w,h){rr(c,x+7,y+8,w,h,3,'#173f3b77');rr(c,x,y,w,h,2,grad(c,x,y,x+w,y+h,[[0,'#f3e5c4'],[.45,'#c2b99d'],[1,'#778a88']]),'#7b8a83');for(let yy=y+8;yy<y+h;yy+=8){line(c,[[x+1,yy],[x+w-1,yy]],'#526b6a55',.65);for(let xx=x+((yy%16)<8?5:12);xx<x+w;xx+=15)line(c,[[xx,yy-8],[xx,yy]],'#526b6a44',.7)}rr(c,x-2,y-3,w+4,4,1,'#f5e5bf')}
function roof(c,x,y,w,h){let pts=[[x-w/2,y],[x-w/2+12,y-h],[x+w/2-12,y-h],[x+w/2,y]];poly(c,pts,grad(c,x-w/2,y-h,x+w/2,y,[[0,'#e3a16b'],[.28,'#ad604c'],[.65,'#85494a'],[1,'#512f44']]),'#6b3b3d');for(let j=4;j<h;j+=4){let l=x-w/2+12*j/h,r=x+w/2-12*j/h;line(c,[[l,y-j],[r,y-j]],'#582b3655',.8);for(let k=l+((j%8)?5:0);k<r;k+=9)line(c,[[k,y-j],[k-1,y-j+4]],'#f3bc7a55',.5)}line(c,[[x-w/2+12,y-h],[x+w/2-12,y-h]],'#f0c09b',2)}
function windowArch(c,x,y,w=8,h=17){rr(c,x-1,y-1,w+2,h+2,w/2+1,'#e6d3ad');rr(c,x,y,w,h,w/2,'#263e49');rr(c,x+2,y+3,w-4,h-5,2,'#b9834f');line(c,[[x+w/2,y+2],[x+w/2,y+h-1]],'#314c56',1);line(c,[[x+1,y+h*.54],[x+w-1,y+h*.54]],'#314c56',1)}
function spire(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);ellipse(c,13,10,30,16,'#162e3277');rr(c,-22,-35,44,47,9,grad(c,-22,0,22,0,[[0,'#f2e2be'],[.48,'#bdb9a4'],[1,'#617f86']]),'#83928a');for(let yy=-26;yy<11;yy+=7){line(c,[[-20,yy],[20,yy]],'#53686c55',.65);for(let xx=-16+(yy%2?4:0);xx<20;xx+=12)line(c,[[xx,yy-7],[xx,yy]],'#53686c44',.65)}for(let xx of [-12,5])windowArch(c,xx,-22,7,16);ellipse(c,0,-36,25,9,'#563d49');poly(c,[[-25,-36],[0,-79],[25,-36],[10,-30],[-10,-30]],grad(c,-25,-75,25,-30,[[0,'#ffe0a4'],[.28,'#d18b63'],[.55,'#b35a48'],[1,'#59334d']]),'#75474c');for(let yy=-70;yy<-34;yy+=4){let d=(yy+79)*.58;line(c,[[-d,yy],[0,yy+2],[d,yy]],'#6a354a66',.85)}for(let k=-2;k<=2;k++)line(c,[[0,-79],[k*10,-35]],'#eac1a64d',.65);line(c,[[0,-78],[0,-90]],'#e2c48b',1.6);ellipse(c,0,-90,2.5,2.5,'#ffdc91');c.restore()}
function castle(c){
// Moat, masonry terrace and ornamental gardens
ellipse(c,610,400,193,112,'#153a3570');rr(c,422,285,356,211,38,'#4d815b');rr(c,434,291,334,201,30,grad(c,435,290,768,490,[[0,'#9cddd1'],[.32,'#479a9a'],[1,'#1d5b71']]),'#c2d9be');for(let i=0;i<120;i++){let x=438+rng()*325,y=296+rng()*190;if(x>461&&x<739&&y>305&&y<475)continue;line(c,[[x,y],[x+4+rng()*12,y-1]],'#e0ffed50',.7)}rr(c,453,307,294,167,12,'#a29d80');rr(c,458,310,284,159,9,'#dbd0b0');for(let y=313;y<468;y+=9)for(let x=460;x<739;x+=13){rr(c,x+((y%18)<9?4:0),y,11,7,1,['#e0d5b6','#c3c0a4','#d4c8a6','#b5b4a1'][Math.floor(rng()*4)])}
// rear curtain wall and buttresses
stoneBlock(c,465,324,270,20);for(let x=465;x<735;x+=16)rr(c,x,317,10,9,1,'#ded6bb','#9ca49a');stoneBlock(c,465,345,19,108);stoneBlock(c,716,345,19,108);for(let x of [465,716])for(let y=351;y<444;y+=18)rr(c,x-2,y,23,8,1,'#e1d5b9','#a8aa96');
// great hall, two wings, upper keep
stoneBlock(c,506,351,188,82);roof(c,600,359,201,48);for(let x of [520,543,650,673])windowArch(c,x,374,10,24);stoneBlock(c,553,335,94,84);roof(c,600,341,111,47);for(let x of [566,589,612,635])windowArch(c,x,354,8,21);rr(c,582,387,36,33,15,'#263c43','#e6d3ac');rr(c,587,394,26,26,10,'#795c48');for(let i=0;i<6;i++)line(c,[[588+i*5,402],[588+i*5,420]],'#3c4340',.7);
// courtyard front facade, guard towers and bridge
stoneBlock(c,469,442,263,17);for(let x=469;x<730;x+=16)rr(c,x,435,10,10,1,'#e7dac0','#9da49b');for(let x of [548,652]){rr(c,x-7,426,14,30,2,'#4b6584');poly(c,[[x-7,453],[x,461],[x+7,453]],'#4b6584');poly(c,[[x,433],[x+4,441],[x,449],[x-4,441]],'#e6bd61')}
for(let [x,y,z] of [[475,335,.8],[725,335,.8],[546,372,.75],[654,372,.75],[474,448,1],[726,448,1]])spire(c,x,y,z);
rr(c,575,449,50,32,4,'#776951');rr(c,579,451,42,29,3,'#c6a875');for(let y=454;y<480;y+=5)line(c,[[581,y],[619,y]],'#776044',1);for(let x of [578,622])rr(c,x,450,3,31,1,'#dfc798');rr(c,583,437,34,21,11,'#273e47','#d8c9a9');for(let x of [589,611])line(c,[[x,442],[x,456]],'#9c8263',1.1);
// small flower beds, topiary and lamps by the moat
for(let [x,y] of [[437,353],[763,353],[437,425],[763,425]]){ellipse(c,x+4,y+5,15,10,'#153d3470');ellipse(c,x,y,13,10,'#cbc9a0');ellipse(c,x,y,10,7,'#376846');for(let i=0;i<10;i++){let a=i*TAU/10;ellipse(c,x+Math.cos(a)*7,y+Math.sin(a)*4,1.8,1.6,i%2?'#fff0a0':'#ef96b2')}}
}
// Cached scenery; road and collision boundary use the same centerline.
function offsetTrack(c,n){c.beginPath();for(let i=0;i<N;i++){let p=point(path[i].s),x=p.x-Math.sin(p.a)*n,y=p.y+Math.cos(p.a)*n;i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath()}
function landscapeDetail(c,theme){
 const palette={emerald:['#b2d28c','#315e45','#d8dfa9'],coast:['#9de7df','#1a708c','#fff0cb'],neon:['#516a8d','#141c35','#6df0fa'],snow:['#f8ffff','#477b9b','#cae7ed'],desert:['#f6d6a2','#a16a43','#dca86c'],forest:['#a1bd78','#25483e','#ccd4a2']}[theme];
 // Layered terrain bands, placed behind the road.
 for(let i=0;i<60;i++){let x=rng()*W,y=rng()*H,r=35+rng()*120;if(nearest(x,y).d<road/2+22)continue;let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,palette[0]+'55');g.addColorStop(.65,palette[1]+'22');g.addColorStop(1,palette[1]+'00');ellipse(c,x,y,r,r*.65,g)}
 }
function infieldDetail(c,theme){
 // Additional planting, paved terraces and decorative shoreline, restricted to the infield.
 for(let i=0;i<76;i++){let x=470+rng()*860,y=500+rng()*200;if(nearest(x,y).d<road/2+36||Math.abs(x-900)<270)continue;let r=3+rng()*7;ellipse(c,x+3,y+3,r+2,r*.55,'#102c3d44');ellipse(c,x,y,r,r*.62,theme==='snow'?'#e5f5fa':theme==='desert'?'#c39462':theme==='neon'?'#526b88':'#8fb76b')}
 for(let x of [570,1230])for(let y of [560,640]){if(nearest(x,y).d<road/2+62)continue;if(theme==='emerald'||theme==='forest'){tree(c,x,y,.9);for(let k=0;k<8;k++){let a=k*TAU/8;ellipse(c,x+Math.cos(a)*25,y+Math.sin(a)*15,3,2,k%2?'#ffdf8a':'#f5a9ac')}}else if(theme==='snow')pine(c,x,y,.92,true);else if(theme==='desert')mesa(c,x,y,.55);else if(theme==='coast')palm(c,x,y,1.05);else{cityBlock(c,x-21,y-22,42,44,'#33425d');rr(c,x-20,y-23,40,3,1,'#5bd6e9')}}
 }

// V12: additional hand-built scene details, painted once into the background.
function scenicV12(c,theme){
 const land={emerald:['#d4dc9d','#779655','#315b42'],coast:['#f9e5b4','#b4c9a0','#168b9e'],snow:['#f8ffff','#a3cbdc','#476a90'],desert:['#ffe4b3','#cf9a62','#895c42'],forest:['#a7bc78','#5c8b52','#254f43'],neon:['#9be8ff','#415c82','#172d50']}[theme];
 // Safe decorative islands with shoreline, rock strata and vegetation. No drawing over the road.
 for(let [x,y] of [[95,100],[1705,100],[95,1100],[1705,1100]]){
  if(nearest(x,y).d<road/2+66)continue;
  c.save();c.translate(x,y);ellipse(c,7,9,54,33,'#0b243744');ellipse(c,0,0,51,31,land[2]);ellipse(c,-2,-3,46,26,land[1]);ellipse(c,-4,-7,40,20,land[0]);
  for(let j=0;j<13;j++){let a=j*TAU/13;ellipse(c,Math.cos(a)*43,Math.sin(a)*23,5,3,j%2?land[1]:land[2])}
  if(theme==='snow'){pine(c,-17,2,.95,true);pine(c,15,5,.72,true);crystal(c,7,13,.65)}else if(theme==='desert'){mesa(c,-5,5,.85);cactus(c,22,8,.65)}else if(theme==='coast'){palm(c,-12,3,1.1);palm(c,15,8,.8);rock(c,29,7,.6)}else if(theme==='neon'){cityBlock(c,-29,-30,30,39,'#283e62');cityBlock(c,7,-18,23,30,'#3c5476')}else{tree(c,-13,0,.82);tree(c,14,9,.7);rock(c,29,10,.6)}c.restore();
 }
 // Ornamental border and fine racing markings on the safe inner verge.
 for(let k=0;k<48;k++){let q=point((k+.5)*len/48),n=road/2+20,x=q.x-Math.sin(q.a)*n,y=q.y+Math.cos(q.a)*n;if(nearest(x,y).d<road/2+13)continue;c.save();c.translate(x,y);c.rotate(q.a);rr(c,-10,-3,20,6,2,land[2]);rr(c,-8,-2,16,3,1,land[0]);c.restore()}
 // Separate architectural accents at the sides of the central landmark.
 for(let x of [540,1260]){let y=600;if(nearest(x,y).d<road/2+60)continue;
  if(theme==='emerald'){ellipse(c,x,y,33,30,'#355e48');ellipse(c,x,y,30,27,'#d9d1ad');ellipse(c,x,y,23,21,'#84b8b0');ellipse(c,x,y,15,13,'#407f87');ellipse(c,x,y,5,5,'#eee3ca');for(let a=0;a<TAU;a+=TAU/8){line(c,[[x+Math.cos(a)*9,y+Math.sin(a)*9],[x+Math.cos(a)*18,y+Math.sin(a)*18]],'#e4f8eb',1)}}
  else if(theme==='coast'){hut(c,x,y+4,1.05);palm(c,x-24,y+16,.75);palm(c,x+24,y+12,.85)}
  else if(theme==='neon'){ellipse(c,x,y,31,27,'#0f2440');ellipse(c,x,y,26,22,'#426282');c.strokeStyle='#7df6ff';c.lineWidth=2;c.beginPath();c.ellipse(x,y,22,18,0,0,TAU);c.stroke();ellipse(c,x,y,10,8,'#cc7cff')}
  else if(theme==='snow'){pine(c,x-17,y+10,.8,true);crystal(c,x+14,y+6,.95)}else if(theme==='desert'){mesa(c,x,y,.8);cactus(c,x+23,y+10,.68)}else{tree(c,x-14,y+3,.9);tree(c,x+18,y+12,.75)}
 }
}
function drawRelief104(c){
 // Baked, continuously shaded ribbon. Main route and bypass share the exact same height field.
 c.save();c.beginPath();for(const side of [-1,1]){for(let i=0;i<N;i++){const p=path[i],a=segments[i].a,n=side*(road/2-17),x=p.x-Math.sin(a)*n,y=p.y+Math.cos(a)*n;i?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();}c.clip('evenodd');
 const shade=document.createElement('canvas');shade.width=180;shade.height=80;const g2=shade.getContext('2d'),pix=g2.createImageData(shade.width,shade.height);for(let j=0;j<shade.height;j++)for(let i=0;i<shade.width;i++){const h=terrain104(i/(shade.width-1)*W,j/(shade.height-1)*H),light=clamp((h.z-150)/115*.65+(h.dx*.6+h.dy*.8)*1.7,-1,1),k=(j*shade.width+i)*4;pix.data[k]=light>=0?239:12;pix.data[k+1]=light>=0?235:25;pix.data[k+2]=light>=0?210:43;pix.data[k+3]=Math.round(Math.abs(light)*58);}g2.putImageData(pix,0,0);c.drawImage(shade,0,0,W,H);c.restore();c.save();
 // Small shoulder boards spaced along the lap, showing slope in the direction of travel.
 for(let i=0;i<9;i++){const p=point((i+.36)*len/9),g=grade104(p.x,p.y,p.a);if(Math.abs(g)<.055)continue;c.save();c.translate(p.x,p.y);c.rotate(p.a);for(const side of [-1,1]){const y=side*(road/2-34);rr(c,-24,y-13,48,26,4,'#162b36e8',g>0?'#efce8c':'#a9dcf1');c.strokeStyle=g>0?'#efce8c':'#a9dcf1';c.lineWidth=2.8;c.beginPath();c.moveTo(-15,y+6);c.lineTo(0,y+(g>0?-6:6));c.lineTo(13,y+(g>0?-6:6));c.stroke();c.fillStyle='#f6f7ef';c.font='bold 10px Arial';c.textAlign='center';c.fillText((g>0?'+':'−')+Math.round(Math.abs(g)*100),0,y+3);}c.restore();}c.restore();
}
function drawCrests106(c){
 const candidates=[];for(let i=0;i<100;i++){const s=i*len/100,p=point(s),k=curvature105(p.x,p.y,p.a);if(k<-.00020&&!bridgeAt25(s,80))candidates.push({s,p,k});}
 candidates.sort((a,b)=>a.k-b.k);const used=[];c.save();
 for(const q of candidates){if(used.length>=5||used.some(s=>Math.abs(ds25(s,q.s))<len*.14))continue;used.push(q.s);const p=q.p;c.save();c.translate(p.x,p.y);c.rotate(p.a);
 for(const side of [-1,1]){const y=side*(road/2-48);rr(c,-19,y-12,38,24,4,'#142732e8','#e7c477');c.strokeStyle='#f4dda1';c.lineWidth=2.7;c.beginPath();c.moveTo(-13,y+5);c.quadraticCurveTo(0,y-15,13,y+5);c.stroke();c.fillStyle='#f4dda1';c.fillRect(-2,y+5,4,3);}
 c.restore();}c.restore();return used;
}
// V183: static asphalt resurfacing, sealed joints and grain, placed only on safe flat road.
function asphaltSites183(){const out=[],n=Math.max(1,Math.floor(len/135));for(let i=0;i<n;i++){const s=(i+.37)*len/n,lat=[-104,48,108,-48][i%4],q=trackXY25(s,lat),L=19+i%5*4,B=7+i%3*2;if(Math.min(s,len-s)<95||bridgeAt25(s,L+50)||Math.abs(wrap(point(s-L).a-point(s+L).a))>.16)continue;const ca=Math.cos(q.a),sa=Math.sin(q.a);let safe=true;for(const u of [-L,L])for(const v of [-B,B]){const x=q.x+u*ca-v*sa,y=q.y+u*sa+v*ca,p=nearest(x,y);if(p.d>road/2-23||bridgeAt25(p.s,20)||zoneAt25(p.s,lateral25({x,y},p),'ice')||zoneAt25(p.s,lateral25({x,y},p),'lava')||(shortcut27&&branchNearest27(x,y).d<shortcut27.width/2+20))safe=false;}if(safe)out.push({...q,L,B});}return out;}
function asphaltDetail183(c){const sites=asphaltSites183();c.save();for(const q of sites){c.save();c.translate(q.x,q.y);c.rotate(q.a);const L=q.L,B=q.B;rr(c,-L,-B,2*L,2*B,3,'#15273420');rr(c,-L+1,-B+1,2*L-2,2*B-2,2,grad(c,-L,-B,L,B,[[0,'#c7d1d315'],[.5,'#87969b12'],[1,'#102b3924']]));line(c,[[-L+2,B-1],[L-2,B-1]],'#12263242',.8);line(c,[[-L+2,-B+1],[L-2,-B+1]],'#d3ddd62e',.65);for(let j=0;j<19;j++){const px=-L+3+(2*L-6)*((j*.6180339)%1),py=-B+2+(2*B-4)*((j*.381966)%1);ellipse(c,px,py,.65+(j%3)*.2,.42,j%3?'#e2e9dc22':'#142b3b3c');}c.restore();}c.restore();return sites.length;}
function roadFinishV12(c){
 // Fine continuous rim shading; distinct surface accents without narrowing the driveable road.
 for(let side of [-1,1]){offsetTrack(c,side*(road/2-25));c.lineWidth=2;c.strokeStyle=currentTheme==='neon'?'#79eaff55':'#ffffff25';c.stroke();}
 for(let k=0;k<8;k++){let q=point((k+.24)*len/8);c.save();c.translate(q.x,q.y);c.rotate(q.a);for(let side of [-1,1]){let n=side*(road/2-37);line(c,[[-18,n-6],[-7,n],[-18,n+6]],currentTheme==='neon'?'#92eeff9c':'#f1e3be88',2);line(c,[[0,n-6],[11,n],[0,n+6]],currentTheme==='neon'?'#92eeff9c':'#f1e3be88',2)}c.restore()}
}

// V145: inset road drainage plates, warm/cool studs and fine rim highlights; artwork only.
function roadDetailSites145(){const sites=[],n=Math.max(1,Math.floor(len/155));for(let i=0;i<n;i++){const s=(i+.5)*len/n;if(Math.min(s,len-s)<80||bridgeAt25(s,65))continue;const p=point(s);if(Math.abs(wrap(point(s-25).a-point(s+25).a))>.24)continue;for(const side of [-1,1]){const q=trackXY25(s,side*(road/2-25)),near=nearest(q.x,q.y);if(near.d<road/2-37||near.d>road/2-14)continue;if(shortcut27&&branchNearest27(q.x,q.y).d<shortcut27.width/2+34)continue;sites.push({s,side,x:q.x,y:q.y,a:p.a});}}return sites;}
function roadDetail145(c){const sites=roadDetailSites145();c.save();for(const q of sites){c.save();c.translate(q.x,q.y);c.rotate(q.a);rr(c,-12,-4,24,8,1.5,'#172d3f88');rr(c,-10,-3,20,6,1,'#71838b');rr(c,-9,-2,18,4,.8,'#3a4b56');for(let x=-7;x<=7;x+=3){line(c,[[x,-1.7],[x,1.7]],'#172b36',1.1);line(c,[[x+.7,-1.7],[x+.7,1.7]],'#b6c6c98c',.6);}line(c,[[-10,-3],[10,-3]],'#e1eae080',.8);/* V170: recessed grate channels, edge bevel and fasteners, baked once into the map. */line(c,[[-10,3],[10,3]],'#14232dbb',.85);for(const x of [-10.5,10.5]){ellipse(c,x,0,1.35,1.35,'#152a36');ellipse(c,x-.25,-.3,.65,.65,'#c3c9c6');}/* V172: recessed drainage surround and road-edge seal, baked into static road. */line(c,[[-14,-5],[14,-5]],'#172b3670',.7);line(c,[[-14,5],[14,5]],'#a4b3b54a',.65);const col=currentTheme==='neon'?(q.side<0?'#f1a3fc':'#9ff7ff'):(q.side<0?'#f7d79d':'#d9eef2');for(const x of [-21,21]){rr(c,x-3,-2,6,4,1,'#20343e90');rr(c,x-2,-1,4,2,1,col);/* V171: recessed reflective lens with dark rim and bright inset. */line(c,[[x-1.4,-.65],[x+1.4,-.65]],'#fff6d6b0',.55);line(c,[[x-1.5,.85],[x+1.5,.85]],'#122b3a90',.55); }c.restore();}c.restore();return sites.length;}

// V191: pre-baked road details and large scenery; no per-frame texture cost or simulation RNG.
function roadPatina191(g){g.save();g.lineCap='round';const n=Math.floor(len/115);for(let i=0;i<n;i++){const s=(i+.39)*len/n;if(bridgeAt25(s,85))continue;for(const side of [-1,1]){const p=trackXY25(s,side*(road/2-27));if(nearest(p.x,p.y).d>road/2-12)continue;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle='#17293435';g.fillRect(-14,-7,28,14);g.fillStyle='#84929330';g.fillRect(-13,-6,26,12);g.strokeStyle='#13252f70';g.lineWidth=1;for(let j=-11;j<=11;j+=4){g.beginPath();g.moveTo(j,-5);g.lineTo(j,5);g.stroke();}g.restore();}if(i%3===0){const p=trackXY25(s,((i%5)-2)*36);g.save();g.translate(p.x,p.y);g.rotate(p.a);line(g,[[-18,1],[-8,-3],[0,1],[9,-2],[17,3]],'#182b3440',1.2);line(g,[[-17,2],[-7,-2],[0,2],[9,-1],[17,4]],'#c2ceca25',.7);g.restore();}}g.restore();}
function largeVerge191(g){const theme=activeLayout;if(!['emerald','snow','canyon','coast','volcano'].includes(theme))return;const sites=[];for(let i=0;i<64;i++){const side=i%2?1:-1,p=trackXY25((i+.27)*len/64,side*(road/2+116+(i%3)*18)),r=theme==='canyon'||theme==='volcano'?40:46;if(p.x<r+10||p.x>W-r-10||p.y<r+10||p.y>H-r-10||nearest(p.x,p.y).d<road/2+r+24||shortcut27&&branchNearest27(p.x,p.y).d<shortcut27.width/2+r+24||Math.hypot(p.x-landmark25.x,p.y-landmark25.y)<230||sites.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<100))continue;sites.push(p);g.save();g.translate(p.x,p.y);ellipse(g,12,11,r,18,'#10242b44');if(theme==='canyon'||theme==='volcano'){const hot=theme==='volcano',a=hot?'#be8a6d':'#d4ac7b',b=hot?'#735451':'#947452',d=hot?'#493b40':'#65513e';poly(g,[[-36,9],[-28,-15],[-10,-29],[17,-24],[37,-5],[28,15],[-12,20]],b,d);poly(g,[[-36,9],[-28,-15],[-10,-29],[4,-2]],a);poly(g,[[-10,-29],[17,-24],[37,-5],[4,-2]],hot?'#8b6860':'#b9956b');poly(g,[[4,-2],[37,-5],[28,15],[-12,20]],d);line(g,[[-25,-12],[-9,-19],[3,-7]],'#f6d6a470',1.8);}else if(theme==='snow')pine(g,0,0,1.48,true);else if(theme==='coast')palm(g,0,0,1.36);else{tree(g,0,0,1.5);tree(g,-23,11,.77);}g.restore();}}
// V192: baked surface repairs and curve warning reflectors, no work in the frame loop.
function roadFinish192(g){g.save();g.lineJoin='round';const n=Math.floor(len/150);for(let i=0;i<n;i++){const s=(i+.63)*len/n;if(bridgeAt25(s,100))continue;const p=trackXY25(s,((i%3)-1)*92+20),bend=wrap(point(s+85).a-point(s-85).a);if(i%4===1&&activeLayout!=='neon'){g.save();g.translate(p.x,p.y);g.rotate(p.a);poly(g,[[-29,-10],[-15,-14],[22,-12],[31,-3],[26,11],[-20,12]],'#2d414b38');line(g,[[-28,-9],[-15,-13],[22,-11],[30,-3]],'#d1d9d326',.8);for(let j=-22;j<24;j+=7)line(g,[[j,-7],[j+4,-6]],'#10232c35',.8);g.restore();}if(Math.abs(bend)<.18||i%2)continue;const side=bend>0?-1:1,q=trackXY25(s,side*(road/2+15));if(nearest(q.x,q.y).d<road/2+5||shortcut27&&branchNearest27(q.x,q.y).d<shortcut27.width/2+25)continue;g.save();g.translate(q.x,q.y);g.rotate(q.a);rr(g,-11,-5,22,10,2,'#162b36a0');rr(g,-10,-4,20,7,1,'#ead5a0','#58636a');for(let j=-6;j<8;j+=7)line(g,[[j-3,-3],[j,0],[j-3,3]],'#20333a',1.7);g.restore();}g.restore();}
// V193: static rubber arcs at bends and shoulder reflectors; no runtime drawing.
function roadFinish193(g){g.save();g.lineCap='round';const n=Math.floor(len/110);for(let i=0;i<n;i++){const s=(i+.72)*len/n,bend=wrap(point(s+55).a-point(s-55).a);if(Math.min(s,len-s)<120||bridgeAt25(s,100))continue;
 if(Math.abs(bend)>.14){const side=bend>0?1:-1;for(const lateral of [side*64-12,side*64+12]){const pts=[-34,-17,0,17,34].map(d=>{const q=trackXY25(s+d,lateral);return [q.x,q.y]});if(pts.some(([x,y])=>nearest(x,y).d>road/2-25))continue;line(g,pts,'#12243230',3.2);line(g,pts,'#14212d21',1.3);}}
 for(const side of [-1,1]){const q=trackXY25(s,side*(road/2-16));if(nearest(q.x,q.y).d>road/2-6)continue;g.save();g.translate(q.x,q.y);g.rotate(q.a);rr(g,-3,-2.3,6,4.6,1.1,'#132a35a0');rr(g,-2.5,-1.8,5,2.2,.7,activeLayout==='neon'?'#89eaff':'#eee3bc');g.restore();}}
 g.restore();}
// V194: baked road markings at hazardous approaches, in matching map coordinates.
function warningPaint194(g){g.save();g.lineCap='butt';for(const z of [...zones25,...dynamic26]){if(!['lava','collapse','drawbridge'].includes(z.type))continue;const lane=(z.lo+z.hi)/2,span=Math.min(58,(z.hi-z.lo)*.64);for(const side of [-1,1]){const q=trackXY25(z.s+side*(z.half+15),lane);if(nearest(q.x,q.y).d>road/2-18)continue;g.save();g.translate(q.x,q.y);g.rotate(q.a);rr(g,-7,-span/2,14,span,2,'#1b2937a0');g.save();g.beginPath();g.rect(-6,-span/2+1,12,span-2);g.clip();for(let y=-span/2-12;y<span/2+12;y+=12)poly(g,[[-6,y],[6,y+8],[6,y+13],[-6,y+5]],'#e6bf68b5');g.restore();line(g,[[-7,-span/2],[7,-span/2]],'#f5dfa674',.8);g.restore();}}g.restore();}
// V195: subtle shoulder milling at curves, baked into the static map.
function shoulderDetail195(g){g.save();const n=Math.floor(len/125);for(let i=0;i<n;i++){const s=(i+.48)*len/n;if(Math.min(s,len-s)<130||bridgeAt25(s,85)||Math.abs(wrap(point(s+50).a-point(s-50).a))<.14)continue;for(const side of [-1,1]){const q=trackXY25(s,side*(road/2-10));if(nearest(q.x,q.y).d>road/2-5||shortcut27&&branchNearest27(q.x,q.y).d<shortcut27.width/2+25)continue;g.save();g.translate(q.x,q.y);g.rotate(q.a);for(let x=-20;x<=20;x+=8){rr(g,x-2,-3,4,6,1,'#152b394d');line(g,[[x-2,-2],[x+1,-2]],'#d5dcd64c',.8);}g.restore();}}g.restore();}
// V227: paired rubber traces, baked once per course, independent of simulation RNG.
function roadFinish227(g){g.save();g.lineCap='round';const n=Math.floor(len/150);for(let i=0;i<n;i++){const s=(i+.54)*len/n;if(Math.min(s,len-s)<160||bridgeAt25(s,110))continue;const bend=wrap(point(s+65).a-point(s-65).a);if(Math.abs(bend)<.12)continue;const lane=(bend>0?1:-1)*Math.min(75,road*.15);for(const off of [-14,14]){const pts=[-46,-30,-14,2,18,34,50].map(d=>trackXY25(s+d,lane+off));if(pts.some((q,j)=>nearest(q.x,q.y).d>road/2-28||!extraSafe26(s-46+j*16,lane+off)||zoneAt25(s-46+j*16,lane+off,'lava')||zoneAt25(s-46+j*16,lane+off,'ice')))continue;const xy=pts.map(q=>[q.x,q.y]);line(g,xy,'#14232b22',4.1);line(g,xy,'#13212b35',1.65);for(let j=0;j<pts.length-1;j++){const q=pts[j];ellipse(g,q.x,q.y,.9,.55,'#d0d3cc25');}}}g.restore();}
function staticScene(){let theme=currentTheme,neon=theme==='neon',coast=theme==='coast',snow=theme==='snow',desert=theme==='desert',forest=theme==='forest';
b.fillStyle=grad(b,0,0,W,H,activeLayout==='volcano'?[[0,'#6c4c4a'],[.5,'#382e38'],[1,'#171e2b']]:activeLayout==='orbit'?[[0,'#131c39'],[.55,'#0a1430'],[1,'#271d48']]:snow?[[0,'#b5dbe9'],[.5,'#6a9dc1'],[1,'#335977']]:desert?[[0,'#f4d6a2'],[.5,'#bf8b54'],[1,'#8e5a39']]:forest?[[0,'#274f3e'],[.5,'#568057'],[1,'#193c37']]:neon?[[0,'#121a3b'],[1,'#23375d']]:coast?[[0,'#1769a0'],[.6,'#38cfca'],[1,'#126f92']]:[[0,'#10475d'],[.6,'#28a6a5'],[1,'#124f68']]);b.fillRect(0,0,W,H);
landscapeDetail(b,theme);if(activeLayout==='orbit'||activeLayout==='volcano'){for(let j=0;j<550;j++){let x=rng()*W,y=rng()*H;if(nearest(x,y).d<road/2+45||x>550&&x<1250&&y>490&&y<710)continue;if(activeLayout==='orbit'){let r=.5+rng()*1.8;ellipse(b,x,y,r,r,rng()>.8?'#c0aaff':'#d5faff90')}else{let a=rng()*TAU;line(b,[[x,y],[x+Math.cos(a)*9,y+Math.sin(a)*9],[x+Math.cos(a+.35)*16,y+Math.sin(a+.35)*16]],'#f79a4970',.85)}}}for(let i=0;i<4300;i++){let x=rng()*W,y=rng()*H;line(b,[[x,y],[x+5+rng()*23,y-2]],neon?'#a3a4ff12':'#c9fff11c',.8)}
Landscape42.ground(b);Landscape42.verge(b);b.lineJoin='round';b.lineCap='round';track(b);b.fillStyle=activeLayout==='volcano'?'#594048':snow?'#d7e8ed':desert?'#d8b17b':forest?'#355c3c':neon?'#26354d':coast?'#d8c592':'#68955d';b.fill();
for(let [w,col] of [[road+80,snow?'#8cb9d0':desert?'#a56d43':forest?'#274638':neon?'#181b36':'#62c0b5'],[road+58,snow?'#dceff7':desert?'#e4be88':forest?'#769061':neon?'#4d506e':'#c8d3ae'],[road+36,snow?'#c3dce8':desert?'#be9468':forest?'#74845e':neon?'#26273c':'#c5b999'],[road+20,snow?'#f1f5f4':neon?'#6f81a0':'#e5d9b8'],[road+4,'#74808a']]){track(b);b.lineWidth=w;b.strokeStyle=col;b.stroke()}
track(b);b.lineWidth=road;b.strokeStyle=grad(b,0,0,W,H,snow?[[0,'#829dac'],[.5,'#69808f'],[1,'#506779']]:desert?[[0,'#8c8980'],[1,'#505e61']]:neon?[[0,'#59647e'],[.5,'#3f4b64'],[1,'#29344c']]:[[0,'#7e8b90'],[.45,'#65737a'],[1,'#445866']]);b.stroke();
Landscape42.roadMaterial(b);asphaltDetail183(b);roadPatina191(b);roadFinish192(b);roadFinish193(b);warningPaint194(b);shoulderDetail195(b);roadFinish227(b);drawRough107(b);
// asphalt wear, broad lane shading and inset drainage details
for(let n of [-145,-50,50,145]){offsetTrack(b,n);b.lineWidth=38;b.strokeStyle=neon?'#09183212':'#152d3711';b.stroke();offsetTrack(b,n-13);b.lineWidth=1.8;b.strokeStyle='#edf6ef14';b.stroke()}
for(let i=0;i<24000;i++){let p=point(rng()*len),off=(rng()-.5)*(road-8);ellipse(b,p.x-Math.sin(p.a)*off,p.y+Math.cos(p.a)*off,.4+rng()*1.2,.35+rng()*.65,i%3?'#f2f9ec13':'#0b26351d')}
for(let side of [-1,1]){offsetTrack(b,side*(road/2-12));b.lineWidth=14;b.strokeStyle='#20344435';b.stroke();b.lineWidth=2;b.strokeStyle='#e9f2e7b0';b.stroke();}
for(let k of [-1/3,-1/6,0,1/6,1/3]){offsetTrack(b,k*road);b.setLineDash([19,28]);b.lineWidth=1.5;b.strokeStyle='#f7f7e64d';b.stroke();b.setLineDash([])}
for(let s=0;s<len;s+=23){let p=point(s),q=point(s+21);for(let side of [-1,1]){let n=side*(road/2+4);line(b,[[p.x-Math.sin(p.a)*n,p.y+Math.cos(p.a)*n],[q.x-Math.sin(q.a)*n,q.y+Math.cos(q.a)*n]],Math.floor(s/23)%2?(neon?'#6eeaff':'#fff2d5'):(neon?'#bd67e8':'#d94b41'),10)}}
let start=point(0);b.save();b.translate(start.x,start.y);b.rotate(start.a);for(let x=0;x<2;x++)for(let y=0;y<Math.ceil(road/10);y++)rr(b,-10+x*10,-road/2+y*10,10,Math.min(10,road-y*10),0,(x+y)%2?'#253c4c':'#fff5df');b.restore();
if(coast){let p=point(len*.48);b.save();b.translate(p.x,p.y);b.rotate(p.a);for(let side of [-1,1]){let yy=side*(road/2-8);line(b,[[-65,yy],[65,yy]],'#e7d2a8',5);for(let j=-60;j<=60;j+=20)rr(b,j-2,yy-4,5,8,1,'#7d827a')}for(let x of [-58,58])line(b,[[x,-road/2+12],[x,road/2-12]],'#e1d5b45e',4);b.restore()}for(let k=0;k<9;k++){let p=point((k+.55)*len/9);b.save();b.translate(p.x,p.y);b.rotate(p.a);for(let lane of [-120,120])for(let j=0;j<3;j++){line(b,[[-18+j*16,lane-12],[-6+j*16,lane],[-18+j*16,lane+12]],neon?'#8eecff90':'#f2d47690',4)}b.restore()}
// Perimeter lights and vegetation are placed only on verges, never on asphalt.
for(let k=0;k<32;k++){let p=point((k+.4)*len/32),n=-road/2-25,x=p.x-Math.sin(p.a)*n,y=p.y+Math.cos(p.a)*n;ellipse(b,x+4,y+5,13,7,'#142b3955');rr(b,x-3,y-14,6,18,2,neon?'#8899be':'#c3c5ab');ellipse(b,x,y-15,6,4,neon?'#96f8ff':'#fff0ba')}
for(let i=0;i<220;i++){let x=25+rng()*(W-50),y=30+rng()*(H-60);if(nearest(x,y).d<road/2+55||x>600&&x<1200&&y>430&&y<775)continue;if(snow){if(i%3===0)pine(b,x,y,.65+rng()*.5,true);else if(i%4===0)crystal(b,x,y,.6)}else if(desert){if(i%4===0)cactus(b,x,y,.8+rng()*.4);else if(i%3===0)mesa(b,x,y,.45)}else if(forest){if(i%3===0)tree(b,x,y,.7+rng()*.6);else if(i%5===0)pine(b,x,y,.9,false)}else if(neon){if(i%5===0)cityBlock(b,x-19,y-22,38,44,'#2d435a')}else if(coast){if(i%3===0){ellipse(b,x,y+6,26,15,'#77d4c3');ellipse(b,x,y+4,20,10,'#e2d2a4');palm(b,x,y,.7+rng()*.35)}else if(i%5===0)rock(b,x,y,.8)}else{if(i%4===0)rock(b,x,y,.65+rng()*.6);else{ellipse(b,x,y+4,30,17,'#71b9a1');ellipse(b,x,y+2,24,12,'#7aab67');tree(b,x,y,.65+rng()*.5)}}}
// Decorative clusters on the inner and outer verges. Bounding clearance protects the racing surface.
if(snow||desert||forest){for(let i=0;i<1100;i++){let x=35+rng()*(W-70),y=35+rng()*(H-70);if(nearest(x,y).d<road/2+35||Math.abs(x-900)<245&&Math.abs(y-600)<95)continue;let r=2+rng()*8;ellipse(b,x,y,r,r*.46,snow?(i%3?'#e9f7fa46':'#5584a344'):desert?(i%3?'#edc58a55':'#80533d33'):(i%3?'#a8bb6d30':'#183d3060'))}for(let [x,y] of [[590,590],[1210,590],[600,645],[1200,645],[100,115],[1700,110],[110,1080],[1690,1080]]){if(nearest(x,y).d<road/2+67)continue;if(snow){crystal(b,x,y,.88);pine(b,x-26,y+18,.7,true);pine(b,x+28,y+12,.8,true)}else if(desert){mesa(b,x,y,.8);cactus(b,x+34,y+16,.68)}else{tree(b,x,y,1.1);tree(b,x-24,y+16,.78);tree(b,x+22,y+19,.82)}}}
// Main landmark safely inside the loop.
b.save();b.translate(landmark25.x,landmark25.y);b.scale(landmark25.scale,landmark25.scale);b.translate(-900,-600);
if(mapBase[activeLayout])landmarkV13(b,activeLayout);
else if(theme==='emerald'){b.save();b.translate(900,600);b.scale(.75,.75);b.translate(-600,-390);castle(b);b.restore();for(let x of [650,1150]){ellipse(b,x,600,58,70,'#a7bf8d');ellipse(b,x,600,48,61,grad(b,x-25,550,x+30,650,[[0,'#8edac9'],[1,'#317f83']]));for(let i=0;i<12;i++){let a=i*TAU/12;ellipse(b,x+Math.cos(a)*38,600+Math.sin(a)*49,5,3,'#b3db80')}for(let side of [-1,1])for(let j=0;j<5;j++){let px=x-42+j*21,py=600+side*88;ellipse(b,px,py,8,5,'#d2d1a4');ellipse(b,px,py,6,3.5,'#41714d');ellipse(b,px-2,py-1,2,1.5,j%2?'#f5b4a1':'#ffdf7d')}}}
else if(coast){ellipse(b,900,600,245,93,'#e4d6aa');ellipse(b,900,600,191,71,grad(b,720,540,1080,650,[[0,'#8de7e2'],[1,'#2389a2']]));for(let i=0;i<8;i++){let a=i*TAU/8;palm(b,900+Math.cos(a)*205,610+Math.sin(a)*69,.75)}for(let x of [720,780,1020,1080])hut(b,x,642,.9);rr(b,889,555,22,63,7,'#e6e8d5','#8a9ba0');for(let y=563;y<610;y+=16)rr(b,889,y,22,8,1,'#d95d53');ellipse(b,900,553,16,8,'#f6dfb0');poly(b,[[884,550],[900,531],[916,550]],'#b4423e');}
else if(snow||desert||forest){newLandmark(b,theme)}else{rr(b,664,499,472,202,30,'#131e34','#8792ba');for(let x of [690,749,1000,1060])for(let y of [530,601])cityBlock(b,x,y,46,54,'#344460');ellipse(b,900,600,82,67,'#192743');for(let r of [67,49,30]){b.beginPath();b.ellipse(900,600,r,r*.8,0,0,TAU);b.strokeStyle=r===49?'#d67bf5':'#70dfff';b.lineWidth=4;b.stroke()}ellipse(b,900,600,17,13,'#d8fcff')}
b.restore();infieldDetail(b,theme);
// Edge reflectors and guardrail detail follow the same track geometry.
for(let s=0;s<len;s+=42){let p=point(s);for(let side of [-1,1]){let n=side*(road/2+13),x=p.x-Math.sin(p.a)*n,y=p.y+Math.cos(p.a)*n;b.save();b.translate(x,y);b.rotate(p.a);rr(b,-7,-2,14,4,1,'#24374765');rr(b,-5,-1,10,2,1,neon?'#85e9fa':'#f4e5be');b.restore()}}
scenicV12(b,theme);scenicV14(b,activeLayout);roadFinishV12(b);roadDetail145(b);scenicV13(b,activeLayout);scenicV21(b,activeLayout);scenic23(b,activeLayout);scenic24(b,activeLayout);scenic26(b,activeLayout);verge230(b,activeLayout);diorama28(b);drawTerrain25(b);bridgeDeck108(b);scenic27(b);largeVerge191(b);Landscape42.lights(b);Landscape45.details(b);let v=b.createRadialGradient(W/2,H/2,400,W/2,H/2,1500);v.addColorStop(0,'#0000');v.addColorStop(1,'#061d3440');b.fillStyle=v;b.fillRect(0,0,W,H);
}
let currentTheme='emerald';let nightMap=null,waterPatches=[],foliageAnchors=[];
function palm(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);ellipse(c,5,8,23,10,'#15343d55');line(c,[[0,0],[4,-15],[8,-29]],'#694f35',5);line(c,[[-1,0],[3,-15],[7,-29]],'#b59a64',1.5);for(let j=0;j<6;j++){let f=j/6,xx=8*f,yy=-29*f;line(c,[[xx-2,yy],[xx+2,yy-1]],'#573d2d99',.8);}for(let a of [-2.65,-1.83,-1.04,-.3,.42,1.10,2.05]){c.save();c.translate(8,-29);c.rotate(a);let g=grad(c,0,-5,29,9,[[0,'#a4c980'],[.42,'#438c5e'],[1,'#205b47']]);poly(c,[[0,0],[8,-5],[18,-5],[28,0],[33,7],[23,3],[12,3]],g);line(c,[[0,0],[12,-1],[24,1],[33,7]],'#bdd69a88',.75);for(let j=1;j<=4;j++){let xx=j*5;line(c,[[xx,-1],[xx+4,-4+j*.5]],'#1e5a4788',.6);line(c,[[xx,0],[xx+3,3]],'#245b4388',.6);}c.restore()}ellipse(c,8,-29,2.6,2.4,'#a69a55');c.restore()}
function hut(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);ellipse(c,4,10,22,9,'#0c213044');poly(c,[[-16,-8],[16,-8],[16,10],[-16,10]],grad(c,-16,-8,16,10,[[0,'#f6e2bd'],[.65,'#d8b98d'],[1,'#a58363']]),'#80634c');poly(c,[[16,-8],[20,-5],[20,9],[16,10]],'#927459');poly(c,[[-20,-8],[0,-23],[20,-8],[13,-5],[-13,-5]],grad(c,-18,-22,18,-4,[[0,'#e8a078'],[.45,'#c3694e'],[1,'#914631']]),'#7b4337');for(let j=0;j<4;j++){let q=(j+1)/5,yy=-23+15*q;line(c,[[-19*q,yy],[19*q,yy]],'#783f3266',.6);}line(c,[[0,-23],[13,-5]],'#f3b88a80',.85);rr(c,-5,0,10,10,1,'#6b5442');for(let xx of [-12,8]){rr(c,xx,-2,5,6,1,'#42606b','#a48f6f');line(c,[[xx+2.5,-2],[xx+2.5,4]],'#c4aa82',.6);}line(c,[[-16,10],[16,10]],'#aa9273',1.2);/* V148: roof seams, eaves and doorstep are baked into the existing hut. */for(let j=1;j<=3;j++){const q=j/4;line(c,[[0,-22],[-16*q,-8]],'#e9b38a55',.55);line(c,[[0,-22],[16*q,-8]],'#5e302d55',.55);}line(c,[[-18,-7],[18,-7]],'#f0c09788',.9);rr(c,-6,9,12,2,1,'#b59c7a');c.restore()}
function cityFacade183(c,x,y,w,h,d){c.save();c.beginPath();c.rect(x+2,y+2,w-4,h-4);c.clip();for(let yy=y+7;yy<y+h-6;yy+=8)for(let xx=x+6;xx<x+w-5;xx+=8){line(c,[[xx-.6,yy+3.7],[xx+4.4,yy+3.7]],'#0b1529a0',.75);line(c,[[xx-.6,yy-.5],[xx-.6,yy+3]],'#0a1a2f95',.55);line(c,[[xx+.4,yy+.3],[xx+2.8,yy+.3]],'#d4ebf166',.48);}if(w>32&&h>35){rr(c,x+w-11,y+4,6,10,1,'#172a3b','#66879d');for(let j=0;j<3;j++)line(c,[[x+w-10,y+6+j*2],[x+w-6,y+6+j*2]],'#b4c6cd88',.65);}c.restore();c.save();c.beginPath();c.moveTo(x+w,y);c.lineTo(x+w+d,y+d);c.lineTo(x+w+d,y+h+d);c.lineTo(x+w,y+h);c.closePath();c.clip();for(let yy=y+10;yy<y+h-6;yy+=8){line(c,[[x+w+1,yy],[x+w+d-1,yy+d-1]],'#abc5d25c',1.2);line(c,[[x+w+1,yy+2],[x+w+d-1,yy+d+1]],'#071326aa',1);}c.restore();}
function cityBlock(c,x,y,w,h,col='#203548'){
let d=Math.min(10,w*.23,h*.22);c.save();rr(c,x+d+4,y+d+5,w,h,3,'#07162288');
poly(c,[[x+w,y],[x+w+d,y+d],[x+w+d,y+h+d],[x+w,y+h]],'#13233e','#56759455');
poly(c,[[x,y+h],[x+w,y+h],[x+w+d,y+h+d],[x+d,y+h+d]],'#1b2f4c','#6083a855');
rr(c,x,y,w,h,2,grad(c,x,y,x+w,y+h,[[0,'#6984a4'],[.22,col],[1,'#23374e']]),'#8baedb77');
rr(c,x+3,y+3,w-6,h-6,2,'#20324c','#81ddff33');
for(let yy=y+7;yy<y+h-6;yy+=8)for(let xx=x+6;xx<x+w-5;xx+=8)if(rng()>.22){rr(c,xx,yy,3.8,3,1,rng()>.28?'#86e6ff':'#ffdc92');}
line(c,[[x+2,y+h-1],[x+w-1,y+h-1]],'#60ddfa',1.1);line(c,[[x+w-1,y+2],[x+w-1,y+h-1]],'#b281e6',1.1);
// V64: parapets, glass mullions and rooftop mechanical structures are baked with the map.
for(let yy=y+9;yy<y+h-8;yy+=8){line(c,[[x+w+1,yy],[x+w+d-1,yy+d]],'#6388a765',.9);}
for(let xx=x+7;xx<x+w-5;xx+=8){line(c,[[xx,y+h+1],[xx+d,y+h+d-1]],'#6388a755',.8);}
line(c,[[x+1,y+h-1],[x+1,y+1],[x+w-1,y+1]],'#c1d8e876',1.3);cityFacade183(c,x,y,w,h,d);
// V148: baked window reflections and rooftop drainage, contained within existing building.
if(w>=28&&h>=28){c.save();c.beginPath();c.rect(x+3,y+3,w-6,h-6);c.clip();for(let yy=y+12;yy<y+h-6;yy+=16)line(c,[[x+5,yy],[x+w-5,yy]],'#9cc5dc36',.8);for(let xx=x+8;xx<x+w-8;xx+=16)line(c,[[xx,y+5],[xx,y+h-5]],'#0d203b46',.75);line(c,[[x+4,y+5],[x+w-5,y+5],[x+w-5,y+h-5]],'#bde7ff50',.8);c.restore();}
if(w>35){rr(c,x+w*.34,y+4,w*.32,8,2,'#394c66','#89a0b5');for(let j=0;j<3;j++)line(c,[[x+w*.37,y+6+j*2],[x+w*.63,y+6+j*2]],'#a3bacb',.65);line(c,[[x+w*.48,y+4],[x+w*.48,y-5]],'#a1e5fa',1.2);if(h>44){rr(c,x+w-13,y+h-13,7,7,1,'#4c657b','#91a7ba');ellipse(c,x+w-9.5,y+h-9.5,2.2,2.2,'#172e46');}}c.restore();}
function pine(c,x,y,s=1,snow=false){c.save();c.translate(x,y);c.scale(s,s);ellipse(c,12,8,27,10,'#102c3d55');rr(c,-3,-5,6,16,1,grad(c,-3,0,3,0,[[0,'#a48a65'],[1,'#554333']]));for(let i=0;i<4;i++){let yy=-i*12,ww=25-i*4.5,h=32-i*2;let outline=[[-ww,yy],[-ww*.69,yy-6],[-ww*.78,yy-10],[-ww*.38,yy-16],[0,yy-h],[ww*.38,yy-16],[ww*.78,yy-10],[ww*.69,yy-6],[ww,yy],[ww*.36,yy+3],[0,yy+7],[-ww*.36,yy+3]];poly(c,outline,grad(c,-ww,yy-h,ww,yy,[[0,'#a1bd91'],[.34,'#4d8870'],[.7,'#2c6257'],[1,'#163d43']]));for(let j=0;j<4;j++){let q=(j+1)/5,by=yy-h*(1-q),bw=ww*q*.78;line(c,[[0,by-3],[-bw,by+4]],'#b9d0a653',.75);line(c,[[0,by-3],[bw,by+4]],'#153b3f66',.8);/* V175: branchlet highlights and shade baked into scenery. */for(const side of [-1,1]){for(const f of [.42,.72]){const bx=side*bw*f,ey=by-3+7*f;line(c,[[bx,ey],[bx+side*bw*.19,ey-3]],side<0?'#d3e4b34d':'#102d3755',.65);}}}if(snow){poly(c,[[-ww*.73,yy-8],[-ww*.40,yy-15],[0,yy-h],[ww*.36,yy-16],[ww*.70,yy-8],[ww*.34,yy-11],[ww*.12,yy-6],[-ww*.14,yy-10],[-ww*.37,yy-6]],grad(c,-ww,yy-h,ww,yy,[[0,'#ffffff'],[.55,'#dcecf3'],[1,'#a2bfd0']]));}}c.restore()}
function crystal(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);ellipse(c,5,5,26,10,'#234a6755');for(let [dx,h,w] of [[-15,34,11],[8,48,14],[22,25,9]]){poly(c,[[dx-w,0],[dx-w*.6,-h*.72],[dx,-h],[dx+w,-h*.6],[dx+w,0]],'#68c4ea','#e6fcff');poly(c,[[dx,-h],[dx+w,-h*.6],[dx+w,0],[dx,4]],'#347eae');line(c,[[dx-w*.4,-h*.66],[dx-w*.3,-5]],'#dcfaff',2)}c.restore()}
function mesa(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);ellipse(c,12,10,59,22,'#51393666');let outline=[[-55,8],[-48,-9],[-42,-35],[-23,-52],[25,-52],[46,-32],[55,8],[22,20],[-35,18]];poly(c,outline,grad(c,-55,-52,55,20,[[0,'#e4b07b'],[.40,'#b57850'],[.75,'#926048'],[1,'#604744']]));poly(c,[[25,-52],[46,-32],[55,8],[22,20],[10,-21]],'#72504788');poly(c,[[-42,-35],[-23,-52],[25,-52],[46,-32],[0,-23]],grad(c,-40,-52,35,-23,[[0,'#f4cf98'],[1,'#d99b65']]));c.save();c.beginPath();outline.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.clip();for(let i=0;i<7;i++){let yy=-28+i*7;line(c,[[-53,yy-3],[-25,yy+2],[2,yy+5],[28,yy+2],[55,yy-5]],i%2?'#71483c66':'#f7c68a66',i%2?2.3:1.3);}for(let i=0;i<6;i++){let xx=-35+i*13;line(c,[[xx,-29],[xx-3,-12],[xx+2,3],[xx+1,14]],'#573f363e',1.1);}c.restore();c.restore()}
function cactus(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);ellipse(c,8,7,18,7,'#77533d55');rr(c,-5,-37,10,43,5,'#49866b','#37634e');rr(c,-17,-24,8,18,4,'#5a9470');rr(c,-15,-12,13,8,3,'#49866b');rr(c,9,-29,8,21,4,'#679a70');rr(c,4,-13,12,8,3,'#49866b');line(c,[[-2,-32],[-2,3]],'#a5b77d',1.5);c.restore()}
function newLandmark(c,theme){if(theme==='snow'){ellipse(c,900,600,220,84,'#f1f7fa');ellipse(c,900,601,184,65,grad(c,760,548,1020,655,[[0,'#e6faff'],[.45,'#85c9e5'],[1,'#5599c2']]));for(let x of [710,750,1030,1080])pine(c,x,615,1.05,true);for(let x of [785,1020])crystal(c,x,586,1.1);c.save();c.translate(900,615);c.scale(1.4,1.4);hut(c,0,0,1.4);poly(c,[[-28,-12],[0,-35],[28,-12],[14,-14],[0,-19],[-15,-14]],'#f5ffff');c.restore();for(let i=0;i<7;i++)line(c,[[850+i*13,640],[866+i*13,638]],'#e6faff99',1.8)}else if(theme==='desert'){ellipse(c,900,600,244,86,'#edcc91');for(let i=0;i<7;i++){let x=700+i*62;ellipse(c,x,630-Math.sin(i)*18,53,14,'#dca66f');}mesa(c,780,612,1.25);mesa(c,1030,615,1.1);ellipse(c,902,617,78,30,'#98b9a1');ellipse(c,902,617,65,23,'#469b9e');for(let x of [840,957])palm(c,x,603,1);for(let x of [690,1115])cactus(c,x,620,1.25)}else{ellipse(c,900,600,242,88,'#668b55');ellipse(c,900,608,182,64,grad(c,720,560,1080,650,[[0,'#6fc5b1'],[1,'#205766']]));for(let x of [720,780,1030,1080])tree(c,x,610,.95);for(let x of [815,990])pine(c,x,585,.85);rr(c,865,542,70,100,6,'#5d4636','#b39a6c');for(let y=545;y<638;y+=8)rr(c,867,y,66,6,1,'#bf9b65','#6e553d');for(let x of [865,932])line(c,[[x,541],[x,643]],'#e5cba0',3);ellipse(c,900,647,42,7,'#143b3c55');for(let x of [835,960])hut(c,x,588,.9)}}
function trackXY25(s,lane=0){let p=point(s);return {x:p.x-Math.sin(p.a)*lane,y:p.y+Math.cos(p.a)*lane,a:p.a}}
function ds25(a,b){return (((a-b+len/2)%len+len)%len)-len/2}
function lateral25(c,p){return (c.x-p.x)*-Math.sin(p.a)+(c.y-p.y)*Math.cos(p.a)}
function bridgeAt25(s,pad=0){return bridges25.find(b=>Math.abs(ds25(s,b.s))<=b.half+pad)}
function zoneAt25(s,lane,type){return zones25.find(z=>z.type===type&&Math.abs(ds25(s,z.s))<=z.half&&lane>=z.lo&&lane<=z.hi)}
// V219: continuous six-lane main road; only four centerline gun emplacements are solid stationary objects.
function createBarriers(){obstacles=[];bridges25=[];zones25=[];turrets25=[];
 const zone=(f,half,lo,hi,type)=>zones25.push({s:f*len,half,lo,hi,type});
 const bridge=f=>{let target=f*len,s=straight25.filter(s=>Math.abs(ds25(s,0))>420&&bridges25.every(b=>Math.abs(ds25(s,b.s))>600)).sort((a,b)=>Math.abs(ds25(a,target))-Math.abs(ds25(b,target)))[0]??target;bridges25.push({s,half:125,width:road});};
 if(activeLayout==='coast'){bridge(.27);bridge(.74);}
 if(activeLayout==='snow'){zone(.20,145,-road/2,road/2,'ice');zone(.62,135,-road/2,road/2,'ice');}
 if(activeLayout==='volcano'){zone(.18,110,-road/2,-20,'lava');zone(.43,95,24,road/2,'lava');zone(.70,120,-road/2,-30,'lava');}
 for(const f of [.17,.40,.63,.86]){
  const target=f*len,valid=x=>Math.abs(ds25(x,0))>380&&bridges25.every(b=>Math.abs(ds25(x,b.s))>b.half+200)&&zones25.every(z=>z.type!=='lava'||Math.abs(ds25(x,z.s))>z.half+100)&&turrets25.every(g=>Math.abs(ds25(x,g.s))>len*.12&&Math.hypot(point(x).x-g.x,point(x).y-g.y)>300);
  const candidates=path.map(p=>p.s).filter(valid).sort((a,b)=>{const cost=x=>Math.abs(ds25(x,target))+Math.abs(wrap(point(x-100).a-point(x+100).a))*260;return cost(a)-cost(b);});
  const s=candidates[0];if(!Number.isFinite(s))throw Error('No safe turret position: '+activeLayout);const p=trackXY25(s,0),o={...p,s,lane:0,base:0,r:22,type:'turret',amp:0,phase:0};obstacles.push(o);turrets25.push({...o,id:-10-turrets25.length,aim:o.a,cd:1.5+f*2,lock:0,target:null});
 }
 broken26=[];createDynamic26();
}
// Keep non-solid surface challenges; no physical gates, rockfalls, crates, collapsing road or opening bridge.
function createDynamic26(){dynamic26=[];const zone=(f,half,lo,hi,type,period,phase)=>dynamic26.push({s:f*len,half,lo,hi,type,period,phase:phase+Math.random()*1.6});
 if(activeLayout==='neon'){zone(.32,72,-190,-18,'electric',8,0);zone(.66,65,20,190,'electric',9,3);}
 if(activeLayout==='canyon')zone(.39,90,-198,-25,'oil',8,0);
 if(activeLayout==='volcano'){zone(.55,72,-195,-30,'steam',8,1);zone(.93,68,25,195,'steam',9,4);}
}
function phase26(z,t=elapsed){if(z.type==='oil')return 'active';let x=((t+z.phase)%z.period+z.period)%z.period;return x<z.period-3.6?'safe':x<z.period-2.2?'warning':'active'}
function activeZone26(s,lane,type,t=elapsed){return dynamic26.find(z=>(!type||z.type===type)&&Math.abs(ds25(s,z.s))<=z.half&&lane>=z.lo&&lane<=z.hi&&phase26(z,t)==='active')}
function extraCost26(s,lane,c){let cost=0;for(let z of dynamic26){let d=(z.s-s+len)%len;let inside=Math.abs(ds25(s,z.s))<z.half+40;if(!inside&&d>z.half+320)continue;if(lane<z.lo-30||lane>z.hi+30)continue;let tt=inside?0:Math.max(0,d-z.half)/Math.max(100,c.v);let phase=phase26(z,elapsed+tt);cost+=z.type==='collapse'||z.type==='drawbridge'?950:z.type==='oil'?220:phase==='active'?600:phase==='warning'?410:80;}return cost;}
function hitObstacle26(o,amount){if(!o.breakable26)return false;o.hp26-=amount;if(o.hp26<=0){blast21(o.x,o.y,.58,'crateBreak');particles(o.x,o.y,'#ffcf88',22,140);obstacles=obstacles.filter(x=>x!==o);broken26.push({...o,restore:elapsed+16});}return true;}
function updateExtra26(dt){for(let i=broken26.length-1;i>=0;i--){let o=broken26[i];if(elapsed>=o.restore&&!(Number.isFinite(o.s)&&Number.isFinite(o.lane)&&gapOpen194(o.s,o.lane))&&!cars.some(c=>!c.finished&&c.dead<=0&&Math.hypot(c.x-o.x,c.y-o.y)<85)&&!obstacles.some(a=>Math.hypot(a.x-o.x,a.y-o.y)<a.r+o.r+12)&&!mines.some(m=>m.life>0&&Math.hypot(m.x-o.x,m.y-o.y)<Math.max(60,o.r+13))){o.hp26=20;obstacles.push(o);broken26.splice(i,1);}}}
function surfaceExtra26(c,p,dt){let lat=lateral25(c,p);for(let z of dynamic26){if(Math.abs(ds25(p.s,z.s))>z.half||lat<z.lo||lat>z.hi||phase26(z)!=='active')continue;
 if(z.type==='drawbridge'||z.type==='collapse'){cue311(z.type==='drawbridge'?'bridgeFall':'collapseFall',c.x,c.y,localCar131(c));const kind=z.type==='drawbridge'?'water':'collapse';c.fall117={side:lat<(z.lo+z.hi)/2?-1:1,kind};if(kind==='water')waterImpact116(c.x,c.y,p.a);c.inv=0;c.hazardDeaths25=(c.hazardDeaths25||0)+1;damage(c,1000);if(c===player&&!demo)notify(z.type==='drawbridge'?tr28('s21'):tr28('s22'));return true;}
 if(z.type==='oil'){c.v*=Math.exp(-dt*.35);if(c===player&&!demo&&elapsed>(c.notice26||0)){c.notice26=elapsed+2;cue311('oilSlip',c.x,c.y,true,.75);notify(tr28('s23'));}continue;}
 if(elapsed<(c.hazardCD26||0))continue;c.hazardCD26=elapsed+.7;let amount=z.type==='falling'?22:z.type==='electric'?16:12;let hit=damage(c,amount,undefined,'hazard');if(hit>0){c.v*=z.type==='falling'?.7:.84;c.stun=Math.max(c.stun,.32);cue311(({falling:'fallingHit',electric:'electricHit',steam:'steamHit'})[z.type]||'obstacle',c.x,c.y,localCar131(c));impact21(c.x,c.y,c.a,1);if(c===player&&!demo)notify(z.type==='falling'?tr28('s24'):z.type==='electric'?tr28('s25'):tr28('s26'));}if(c.dead>0)return true;}
 return false;}
function extraSafe26(s,lane){return !dynamic26.some(z=>Math.abs(ds25(s,z.s))<z.half+18&&lane>=z.lo-12&&lane<=z.hi+12);}
let crateArt194=null;
function crateSprite194(){if(crateArt194)return crateArt194;const v=document.createElement('canvas');v.width=256;v.height=224;const g=v.getContext('2d');g.setTransform(4,0,0,4,128,112);
 ellipse(g,5,6,26,20,'#101a2555');rr(g,-23,-20,46,40,4,'#5c4235','#d6b17d');rr(g,-20,-17,40,34,2,grad(g,-20,-17,20,17,[[0,'#e1bb84'],[.45,'#b58a55'],[1,'#805338']]),'#6b4a32');
 for(let i=0;i<5;i++){const x=-16+i*8;line(g,[[x,-16],[x,16]],'#684932aa',.8);line(g,[[x+1,-15],[x+1,15]],'#e8c89482',.6);for(let j=0;j<3;j++){const y=-12+j*11+i%2;line(g,[[x+2,y],[x+4,y+2],[x+5,y+1]],'#7c533c66',.55);}}
 for(const side of [-1,1]){line(g,[[-17,-side*13],[17,side*13]],'#775035',5.5);line(g,[[-17,-side*13-1],[17,side*13-1]],'#e3b980',3.5);}
 for(const x of [-19,19])for(const y of [-16,16]){rr(g,x-3,y-3,6,6,1,'#58636b','#9aa29d');ellipse(g,x,y,1,1,'#222e37');}line(g,[[-19,-18],[19,-18]],'#f4d7a4',1);for(const x of [-17,17]){rr(g,x-1.3,-15,2.6,30,.5,'#646c6c','#aeb7ad');for(const y of [-11,0,11])ellipse(g,x,y,.62,.62,'#d9dcd1');}line(g,[[-20,17],[20,17]],'#503726',.8);crateArt194=v;return v;}
// V195: separate cached artwork for deep water and broken asphalt; no extra live texture loops.
const gapArt195=new WeakMap();
function gapSurface195(z){let art=gapArt195.get(z);if(art)return art;
 const edge=[];for(let j=0;j<=20;j++){const s=z.s-z.half+2*z.half*j/20;for(const lane of [z.lo,z.hi])edge.push(trackXY25(s,lane));}
 const x=Math.floor(Math.min(...edge.map(p=>p.x)))-5,y=Math.floor(Math.min(...edge.map(p=>p.y)))-5,w=Math.ceil(Math.max(...edge.map(p=>p.x)))-x+6,h=Math.ceil(Math.max(...edge.map(p=>p.y)))-y+6;
 const v=document.createElement('canvas');v.width=w*2;v.height=h*2;const g=v.getContext('2d');g.setTransform(2,0,0,2,-x*2,-y*2);strip25(g,z.s,z.half,z.lo,z.hi);g.clip();const water=z.type==='drawbridge';g.fillStyle=grad(g,x,y,x+w,y+h,water?[[0,'#174959'],[.55,'#123443'],[1,'#081d30']]:[[0,'#604c46'],[.35,'#282c35'],[1,'#121b27']]);g.fillRect(x,y,w,h);
 const width=z.hi-z.lo;for(let j=0;j<20;j++){const ss=z.s-z.half+7+(2*z.half-14)*j/19,lat=z.lo+width*(.15+.7*((j*.618)%1)),p=trackXY25(ss,lat);g.save();g.translate(p.x,p.y);g.rotate(p.a);if(water){line(g,[[-9,-1],[0,-2],[13,0]],j%3?'#73b6bd55':'#b4e0df88',1.2);line(g,[[-5,4],[7,4]],'#78b9b64c',.7);}else{poly(g,[[-8,2],[-5,-6],[2,-9],[9,-2],[5,5]],j%2?'#72655a':'#4c4c4e','#252d36');line(g,[[-5,-6],[2,-9],[8,-2]],'#b0a08a70',1);}g.restore();}
 for(const lane of [z.lo,z.hi]){const pts=[];for(let j=0;j<=18;j++){const p=trackXY25(z.s-z.half+2*z.half*j/18,lane+(lane===z.lo?1:-1)*(water?3:3+(j%3)*3));pts.push([p.x,p.y]);}line(g,pts,water?'#081d28':'#151f28',8);line(g,pts,water?'#83b1b1':'#bba18a',2.2);}
 // V196: exposed deck beams / broken layered asphalt at longitudinal ends.
 for(const side of [-1,1]){const ss=z.s+side*(z.half-4);const n=Math.max(3,Math.floor(width/13));for(let j=0;j<n;j++){const lat=z.lo+(j+.5)*width/n,p=trackXY25(ss,lat);g.save();g.translate(p.x,p.y);g.rotate(p.a);if(water){rr(g,-4,-4,8,8,.8,'#344953','#90a9ad');line(g,[[-3,-2],[3,-2]],'#bbd0ce',.7);ellipse(g,0,1,1,1,'#182d35');}else{poly(g,[[-5,-5],[3,-5],[6,0],[2,5],[-4,4]],j%2?'#826c59':'#61564f','#222b32');line(g,[[-4,-3],[2,-4],[5,-1]],'#d1b59b88',.8);}g.restore();}}
 art={canvas:v,x,y,w,h};gapArt195.set(z,art);return art;
}
function drawDynamic26(c,t){for(let z of dynamic26){const phase=phase26(z,state==='menu'?t*.001:elapsed),danger=phase==='active',warning=phase==='warning',oil=z.type==='oil',gap=z.type==='collapse'||z.type==='drawbridge';let q=trackXY25(z.s,(z.lo+z.hi)/2);c.save();strip25(c,z.s,z.half,z.lo,z.hi);c.fillStyle=oil?'#182b35c9':danger?(gap?'#081928':z.type==='electric'?'#1766b0d9':z.type==='steam'?'#ac4e27bc':'#73513bd0'):warning?'#efb84677':'#182c3d28';c.fill();c.clip();
 if(oil){for(let k=0;k<11;k++){let p=trackXY25(z.s-z.half+12+k*15,mix(z.lo+12,z.hi-12,(k*.618)%1));ellipse(c,p.x,p.y,12,6,k%2?'#5693a15a':'#b079ac64');}}
 else if(gap&&danger){const a=gapSurface195(z);c.drawImage(a.canvas,a.x,a.y,a.w,a.h);}
 else if(danger&&z.type==='electric'){for(let k=0;k<7;k++){let p=trackXY25(z.s-z.half+8+k*z.half/3,z.lo+10),r=trackXY25(z.s-z.half+8+k*z.half/3,z.hi-10);let x=mix(p.x,r.x,.45)+Math.sin(t*.02+k)*13,y=mix(p.y,r.y,.45);line(c,[[p.x,p.y],[x,y],[r.x,r.y]],'#7feeff',3);line(c,[[p.x,p.y],[x,y],[r.x,r.y]],'#ffffff',1);}}
 else if(danger&&z.type==='falling'){for(let k=0;k<5;k++){let p=trackXY25(z.s-z.half+15+k*z.half/2,mix(z.lo+15,z.hi-15,(k*.37)%1)),f=(elapsed*1.4+k*.19)%1;ellipse(c,p.x,p.y,13,9,'#121e2b80');poly(c,[[p.x-13,p.y-10-f*24],[p.x-3,p.y-22-f*24],[p.x+14,p.y-11-f*24],[p.x+9,p.y+1-f*24]],'#b3cbd5','#3a5264');}}
 else if(danger&&z.type==='steam'){for(let k=0;k<6;k++){let p=trackXY25(z.s-z.half+10+k*z.half/3,mix(z.lo+12,z.hi-12,(k*.37)%1)),f=(elapsed*.9+k*.21)%1;c.globalAlpha=.45*(1-f);ellipse(c,p.x+f*7,p.y-f*33,7+f*16,9+f*14,'#fff1cb');}c.globalAlpha=1;}
 else if(warning){for(let d=-z.half;d<z.half;d+=20){let p=trackXY25(z.s+d,z.lo),r=trackXY25(z.s+d+22,z.hi);line(c,[[p.x,p.y],[r.x,r.y]],'#ffdc6ea0',5);}}
 c.restore();c.save();strip25(c,z.s,z.half,z.lo,z.hi);c.strokeStyle=danger?'#ff7453':warning?'#ffe281':'#bad4dc90';c.lineWidth=3;c.setLineDash([9,6]);c.stroke();c.setLineDash([]);c.restore();
 let label=z.type==='drawbridge'?(danger?tr28('s27'):warning?tr28('s28'):tr28('s29')):z.type==='collapse'?tr28('s30'):z.type==='electric'?tr28('s31'):z.type==='falling'?tr28('s32'):z.type==='steam'?tr28('s33'):tr28('s34');let p=trackXY25(z.s-z.half-22,(z.lo+z.hi)/2);c.save();c.translate(p.x,p.y);c.rotate(Math.cos(q.a)<0?q.a+Math.PI:q.a);rr(c,-51,-12,102,24,5,'#122536e8',danger?'#ff7858':warning?'#ffd16b':'#7595a4');c.font='bold 12px Arial';c.textAlign='center';c.fillStyle=warning?'#ffe18f':'#f2f6f5';c.fillText(label,0,4);c.restore();}
 for(let o of obstacles)if(o.breakable26){c.save();c.translate(o.x,o.y);c.rotate(o.a);c.drawImage(crateSprite194(),-32,-28,64,56);rr(c,-22,-23,44,5,2,'#162b36');rr(c,-21,-22,42*o.hp26/20,3,1,'#e0bd6b');c.restore();}}
// High-resolution cached terrain: banks, layered rock faces, evergreen groves, city towers and road detailing.
function scenic26(c,id){let old=seed;seed=26129;const cold=id==='snow',water=id==='coast'||id==='emerald',city=id==='neon',lava=id==='volcano';
 const ground=city?['#26394f','#405c72','#203048']:cold?['#e6f5fa','#a3c7d8','#6c8da5']:lava?['#684244','#49313a','#26232e']:['#d6b68a','#a77950','#76543c'];
 for(let i=0;i<145;i++){let s=(i+.18)*len/145,p=point(s),side=i%2?1:-1,off=side*(road/2+42+rng()*18),q=trackXY25(s,off);if(nearest(q.x,q.y).d<road/2+33)continue;let r=10+rng()*12;if(water){ellipse(c,q.x,q.y,r+12,r*.78,'#b4efdc36');ellipse(c,q.x+3,q.y+3,r+5,r*.62,'#30595085');ellipse(c,q.x,q.y,r+3,r*.59,'#b1ad7c');ellipse(c,q.x,q.y-2,r,r*.53,'#7eaa70');if(i%3===0)tree(c,q.x,q.y,.6+rng()*.25);}else if(city){rr(c,q.x-12,q.y-15,24,30,3,'#141f34','#568a9a');rr(c,q.x-9,q.y-12,18,23,2,'#293e57');for(let k=0;k<3;k++)rr(c,q.x-6,q.y-9+k*7,12,2,1,i%3?'#73cde3':'#c390e6');}else{ellipse(c,q.x,q.y+4,r+8,r*.65,ground[2]+'55');poly(c,[[q.x-r,q.y+3],[q.x-r*.5,q.y-r*.7],[q.x+r*.2,q.y-r],[q.x+r,q.y-2],[q.x+r*.65,q.y+r*.5]],ground[1],ground[2]);poly(c,[[q.x-r,q.y+3],[q.x-r*.5,q.y-r*.7],[q.x+r*.2,q.y-r],[q.x+r*.1,q.y]],ground[0]);if(lava)line(c,[[q.x-r*.6,q.y],[q.x,q.y+3],[q.x+r*.3,q.y-4]],'#d97143',1.8);}}
 // Larger scenic landmarks placed with conservative clearance to avoid covering the track.
 for(let i=0;i<40;i++){let x=85+rng()*(W-170),y=85+rng()*(H-170);if(nearest(x,y).d<road/2+120||Math.hypot(x-landmark25.x,y-landmark25.y)<200)continue;let r=35+rng()*27;if(city){let w=30+rng()*24,h=45+rng()*30;cityBlock(c,x-w/2,y-h/2,w,h,'#304c69');poly(c,[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2+9,y-h/2-9],[x-w/2+9,y-h/2-9]],'#7892aa');for(let k=0;k<4;k++)line(c,[[x-w*.34,y-h*.25+k*9],[x+w*.34,y-h*.25+k*9]],'#8ae4f190',2);}else if(water){ellipse(c,x,y+10,r+20,r*.65,'#116d7d66');ellipse(c,x,y,r+10,r*.58,'#8bdbc8');ellipse(c,x,y-2,r,r*.47,'#dfd2a1');ellipse(c,x,y-4,r*.8,r*.4,'#72a35e');for(let k=0;k<4;k++)tree(c,x+(k-1.5)*r*.34,y-4+(k%2)*9,.9+rng()*.35);}else{ellipse(c,x+8,y+12,r+12,r*.55,'#1b263a55');for(let k=0;k<3;k++){let xx=x+(k-1)*r*.46,yy=y+(k%2)*10;poly(c,[[xx-r*.53,yy+r*.22],[xx-r*.29,yy-r*.48],[xx,yy-r*.9],[xx+r*.44,yy-r*.42],[xx+r*.55,yy+r*.22]],ground[1],ground[2]);poly(c,[[xx-r*.53,yy+r*.22],[xx-r*.29,yy-r*.48],[xx,yy-r*.9],[xx+r*.06,yy-r*.15]],ground[0]);for(let j=0;j<3;j++)line(c,[[xx-r*.4+j*3,yy-r*.15+j*7],[xx+r*.34,yy-r*.06+j*7]],ground[2]+'88',1.6);}if(cold)pine(c,x+r*.7,y+15,1.2,true);}}
 // Continuous verge seams, fine reflective studs, and paired lane guide dashes.
 for(let side of [-1,1]){offsetTrack(c,side*(road/2-26));c.lineWidth=5;c.strokeStyle='#0b1d2e33';c.stroke();offsetTrack(c,side*(road/2-29));c.lineWidth=1.7;c.strokeStyle=city?'#83e7f5b0':'#f3eee1a0';c.stroke();}
 for(let s=42;s<len;s+=88){if(bridgeAt25(s,32))continue;for(let side of [-1,1]){let p=trackXY25(s,side*182);c.save();c.translate(p.x,p.y);c.rotate(p.a);rr(c,-5,-2,10,4,1,'#172832');rr(c,-3,-1,6,2,1,city?'#75f5ff':'#fff2c8');c.restore();}}
 // Terrain macro-details and coherent shorelines, baked into the background.
 for(let side of [-1,1]){offsetTrack(c,side*(road/2+32));c.lineWidth=4;c.strokeStyle=water?'#c7efcf8a':city?'#66cfe988':cold?'#eafaffaa':'#b99a7466';c.stroke();}
 if(water){for(let i=0;i<28;i++){let x=40+rng()*(W-80),y=60+rng()*(H-120);if(nearest(x,y).d<road/2+100||Math.hypot(x-landmark25.x,y-landmark25.y)<220)continue;let a=rng()*TAU;c.save();c.translate(x,y);c.rotate(a);let size=18+rng()*10;poly(c,[[-size*1.6,-3],[-size*3.6,-15],[-size*3,0],[-size*3.6,15],[-size*1.6,3]],'#b9f8f34a');poly(c,[[-size,-8],[size*.62,-8],[size+8,0],[size*.62,8],[-size,8]],'#d6e3dd','#2f6372');poly(c,[[-size+4,-5],[size*.5,-5],[size+3,0],[size*.5,5],[-size+4,5]],'#f6eed2');rr(c,-size*.32,-5,size*.7,10,2,'#64949b','#f7f4d6');c.restore();}}
 if(lava){let q=landmark25,r=67*q.scale;c.save();c.translate(q.x,q.y);if(nearest(q.x,q.y).d>road/2+r+12){ellipse(c,6,15,r*1.25,r*.85,'#211b2d88');for(let k=0;k<4;k++){let n=1-k*.15;ellipse(c,0,-k*5,r*n,r*n*.65,grad(c,-r,-r/2,r,r/2,[[0,'#99655b'],[.48,'#57404a'],[1,'#292735']]));}ellipse(c,0,-22,r*.47,r*.30,'#211b29');ellipse(c,0,-22,r*.39,r*.23,grad(c,-r*.3,-30,r*.3,-15,[[0,'#ffb23e'],[.5,'#ffe29a'],[1,'#e64d2d']]));for(let i=0;i<10;i++){let a=i*TAU/10;line(c,[[Math.cos(a)*r*.38,-22+Math.sin(a)*r*.22],[Math.cos(a+.09)*r*.7,Math.sin(a+.09)*r*.43],[Math.cos(a-.06)*r*.94,Math.sin(a-.06)*r*.60]],'#e2794eaa',2.2);}}c.restore();}
 seed=old;}
// V230: small shoulder relief and drainage details, baked only into the background.
function verge230(c,id){const palette=id==='snow'?['#d8eef0','#758d9e']:id==='neon'?['#728d9f','#253b4b']:id==='volcano'?['#946951','#372a32']:['#b6a48a','#665a4b'];for(let j=0;j<Math.ceil(len/106);j++){const s=(j+.4)*106;if(s>=len||bridgeAt25(s,48))continue;for(const side of [-1,1]){const q=trackXY25(s,side*(road/2+16));if(nearest(q.x,q.y).d<road/2+10||shortcut27&&branchNearest27(q.x,q.y).d<shortcut27.width/2+18)continue;c.save();c.translate(q.x,q.y);c.rotate(q.a);line(c,[[-13,-3],[10,-3]],palette[1]+'88',2);line(c,[[-12,-4],[9,-4]],palette[0]+'aa',.8);for(let k=0;k<3;k++)line(c,[[-8+k*7,0],[-6+k*7,3]],palette[1]+'77',1);c.restore();}}}
function bridgeArt26(c){for(let b of bridges25){for(let side of [-1,1]){let x=side*(b.width/2-4);for(let d of [-b.half+8,b.half-8]){let q=trackXY25(b.s+d,x);c.save();c.translate(q.x,q.y);c.rotate(q.a);ellipse(c,3,4,10,7,'#10263166');rr(c,-7,-6,14,12,2,'#3d4c50','#dfcba2');rr(c,-5,-4,10,8,1,'#7b9094','#b4c2b9');line(c,[[-5,3],[5,3]],'#293e48',1.1);ellipse(c,0,-1,2.5,2.5,'#e7f2e9');c.restore();}}}}

// V108: baked steel guard rails, expansion joints and reflectors on the existing bridge deck.
function bridgeDeck108(c){for(const b of bridges25){const w=b.width/2;for(const side of [-1,1]){
 const rail=side*(w-4);for(let d=-b.half;d<b.half;d+=10){const a=trackXY25(b.s+d,rail),z=trackXY25(b.s+Math.min(d+10,b.half),rail);line(c,[[a.x,a.y],[z.x,z.y]],'#26343e',8);line(c,[[a.x,a.y-1.5],[z.x,z.y-1.5]],'#c9d3d0',3);}
 for(let d=-b.half+14;d<b.half-6;d+=29){const p=trackXY25(b.s+d,rail);c.save();c.translate(p.x,p.y);c.rotate(p.a);rr(c,-5,-4,10,8,2,'#344b53','#9ea9a4');rr(c,-3,-2,6,4,1,'#ffe9a4');c.restore();}
 }for(const d of [-b.half+5,b.half-5]){const a=trackXY25(b.s+d,-w+9),z=trackXY25(b.s+d,w-9);line(c,[[a.x,a.y],[z.x,z.y]],'#23313a',5);line(c,[[a.x+1,a.y+1],[z.x+1,z.y+1]],'#c1c6bc',1.5);}
 // V228: inset rail shadows and expansion plate highlights, baked into the map.
 for(const side of [-1,1]){const pts=[];for(let d=-b.half+8;d<=b.half-8;d+=8){const p=trackXY25(b.s+d,side*(w-12));pts.push([p.x,p.y]);}if(pts.length>1){line(c,pts,'#16283755',5);line(c,pts,'#d7e1d833',1);}}
 for(let d=-b.half+32;d<b.half-24;d+=58){const a=trackXY25(b.s+d,-w+16),z=trackXY25(b.s+d,w-16);line(c,[[a.x,a.y],[z.x,z.y]],'#27384755',2);line(c,[[a.x+1,a.y+1],[z.x+1,z.y+1]],'#f0deba66',.8);}
 }bridgeArt26(c);}
function strip25(c,s,half,lo,hi){c.beginPath();let n=Math.max(2,Math.ceil(half*2/10));for(let j=0;j<=n;j++){let p=trackXY25(s-half+2*half*j/n,lo);j?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y)}for(let j=n;j>=0;j--){let p=trackXY25(s-half+2*half*j/n,hi);c.lineTo(p.x,p.y)}c.closePath()}
function drawTerrain25(c){
 for(let o of obstacles)if(o.amp){let a=trackXY25(o.s,o.base-o.amp),b=trackXY25(o.s,o.base+o.amp);line(c,[[a.x,a.y],[b.x,b.y]],'#202d3d88',12);line(c,[[a.x,a.y],[b.x,b.y]],'#ffc95e99',3);for(let q of [a,b]){c.save();c.translate(q.x,q.y);c.rotate(q.a);rr(c,-9,-9,18,18,3,'#273645','#ffda7c');c.restore();}}
 for(let z of zones25){strip25(c,z.s,z.half,z.lo,z.hi);let p=trackXY25(z.s);c.fillStyle=z.type==='ice'?'#b6e9f4d9':grad(c,p.x-110,p.y-70,p.x+110,p.y+70,[[0,'#562b26'],[.33,'#e24922'],[.65,'#ffac39'],[1,'#641f22']]);c.fill();c.save();c.clip();for(let i=0;i<65;i++){let ss=z.s-z.half+rng()*2*z.half,l=mix(z.lo,z.hi,rng()),p=trackXY25(ss,l);line(c,[[p.x-8,p.y-5],[p.x,p.y],[p.x+11,p.y-3]],z.type==='ice'?'#f1ffff99':'#ffda6299',z.type==='ice'?1.5:2.5);}c.restore();for(let d of [-1,1]){let q=trackXY25(z.s+d*z.half);c.save();c.translate(q.x,q.y);c.rotate(q.a);line(c,[[0,z.lo],[0,z.hi]],z.type==='ice'?'#ecfbff':'#ffc94e',5);c.restore()}}
 for(let b of bridges25){const half=b.half,w=b.width/2;strip25(c,b.s,half,-254,254);let p=trackXY25(b.s);c.fillStyle=grad(c,p.x-160,p.y-160,p.x+160,p.y+160,[[0,'#487c8e'],[.35,'#14394f'],[.65,'#071a2e'],[1,'#346c82']]);c.fill();for(let d of [-half,half]){let q=trackXY25(b.s+d);c.save();c.translate(q.x,q.y);c.rotate(q.a);for(let side of [-1,1]){for(let k=0;k<3;k++)line(c,[[Math.sign(d)*(-k*4),side*(w+5)],[Math.sign(d)*(-k*4),side*250]],['#a7c7b4','#628b85','#344e5a'][k],3); }c.restore();}for(let side of [-1,1]){for(let d=-half+10;d<half;d+=25){let u=trackXY25(b.s+d,side*(w+26)),v=trackXY25(b.s+d+12,side*245);line(c,[[u.x,u.y],[v.x,v.y]],'#77d9d955',2)}}strip25(c,b.s,half+8,-w,w);c.fillStyle='#514439';c.fill();strip25(c,b.s,half+5,-w+5,w-5);c.fillStyle=grad(c,p.x-120,p.y-120,p.x+120,p.y+120,[[0,'#d5bc90'],[.5,'#a98a62'],[1,'#80684d']]);c.fill();for(let d=-half;d<=half;d+=15){let u=trackXY25(b.s+d,-w+6),v=trackXY25(b.s+d,w-6);line(c,[[u.x,u.y],[v.x,v.y]],'#67513d',2);line(c,[[u.x+1,u.y+2],[v.x+1,v.y+2]],'#e7cba1',1.5)}for(let side of [-1,1]){for(let d=-half;d<half;d+=13){let u=trackXY25(b.s+d,side*w),v=trackXY25(b.s+d+13,side*w);line(c,[[u.x,u.y],[v.x,v.y]],'#ffdc84',6)}for(let d of [-half-15,half+15]){let u=trackXY25(b.s+d,side*(w+17));c.save();c.translate(u.x,u.y);c.rotate(u.a);rr(c,-11,-12,22,24,3,'#232d39','#f8c75c');for(let j=-8;j<9;j+=8)line(c,[[j-5,-10],[j+6,10]],'#ffd059',3);c.restore()}}
 if(!narrowBridge220(b)){for(let lane=1;lane<6;lane++){const offset=-w+lane*b.width/6;for(let d=-half+12;d<half-12;d+=34){const a=trackXY25(b.s+d,offset),z=trackXY25(b.s+Math.min(d+15,half-12),offset);line(c,[[a.x,a.y],[z.x,z.y]],'#f5e5c18c',2);}}}
 let q=trackXY25(b.s-half-65);c.save();c.translate(q.x,q.y);c.rotate(q.a);c.font='bold 20px Arial';c.textAlign='center';c.fillStyle='#fff1b5';c.fillText(tr28('s35'),0,5);c.restore();}
}
function hazardLane25(o,t){return o.base+o.amp*Math.sin(t*1.1+o.phase)}
// V261: a shortcut car's progress is virtual; aim using its physical deck coordinates.
function turretAim25(g,c,delay){
 if(c.route27&&shortcut27){
  const b=shortcut27,p=branchNearest27(c.x,c.y),lat=lateral25(c,p),v=Math.max(0,c.v*Math.cos(wrap(c.a+(c.slip45||0)-p.a)));
  let t=delay+Math.max(0,Math.hypot(c.x-g.x,c.y-g.y)-40)/440,q=p;
  for(let i=0;i<5;i++){
   const u=p.u+v*t/b.length;
   const n=u<=1?branchPoint27(b,u):point(b.start+b.span+(u-1)*b.length);
   q={x:n.x-Math.sin(n.a)*lat,y:n.y+Math.cos(n.a)*lat};
   t=delay+Math.max(0,Math.hypot(q.x-g.x,q.y-g.y)-40)/440;
  }
  g.aim=Math.atan2(q.y-g.y,q.x-g.x);return;
 }
 let lat=clamp(lateral25(c,point(c.s)),-road/2+CAR_EDGE412,road/2-CAR_EDGE412),tt=delay+Math.hypot(c.x-g.x,c.y-g.y)/440;for(let i=0;i<3;i++){let q=trackXY25(c.s+c.v*tt,lat);tt=delay+Math.hypot(q.x-g.x,q.y-g.y)/440;}let q=trackXY25(c.s+c.v*tt,lat),v=velocity59(c),alignment=clamp((Math.cos(wrap(c.a-point(c.s).a))-.35)/.55,0,1);const travel=clamp(tt,0,1.6);g.aim=Math.atan2(mix(c.y+v.y*travel,q.y,alignment)-g.y,mix(c.x+v.x*travel,q.x,alignment)-g.x);}
function updateHazards25(dt){
 for(let o of obstacles)if(o.amp){o.lane=hazardLane25(o,elapsed);Object.assign(o,trackXY25(o.s,o.lane));}
 for(let g of turrets25){if(g.lock>0){g.lock-=dt;let c=cars.find(c=>c.id===g.target&&!c.finished&&c.dead<=0);if(!c||c.inv>0||Math.hypot(c.x-g.x,c.y-g.y)>420){g.lock=0;g.target=null;g.cd=.35;continue;}if(g.lock>.18)turretAim25(g,c,g.lock);if(g.lock<=0){const x=g.x+Math.cos(g.aim)*40,y=g.y+Math.sin(g.aim)*40;shots.push({x,y,px:x,py:y,originX78:x,originY78:y,vx:Math.cos(g.aim)*440,vy:Math.sin(g.aim)*440,owner:g,life:1,...shotLaunch104(g,x,y,440,g.aim)});particles(x,y,'#ffcc7c',9,100);cue311('turretShot',x,y,false);g.cd=2.1;g.shots25=(g.shots25||0)+1;}continue;}g.cd-=dt;if(g.cd>0)continue;let targets=cars.filter(c=>!c.finished&&c.dead<=0&&c.inv<=0&&Math.hypot(c.x-g.x,c.y-g.y)<360&&Math.hypot(c.x-g.x,c.y-g.y)>65).sort((a,b)=>Math.hypot(a.x-g.x,a.y-g.y)-Math.hypot(b.x-g.x,b.y-g.y));if(!targets.length)continue;let c=targets[0];g.target=c.id;g.lock=.62;if(localCar131(c))feedback132('turretLock');turretAim25(g,c,g.lock);}
}
// V84: interpolate moving hazards using the same fixed-step snapshots as vehicles.
function snapshotHazards84(){for(const o of obstacles)if(o.amp)o.prev84={x:o.x,y:o.y,a:o.a};for(const g of turrets25)g.prev84={aim:g.aim,lock:g.lock};}
function hazardPose84(o,alpha=1){const p=o.prev84,t=clamp(alpha,0,1);return p&&Math.hypot(o.x-p.x,o.y-p.y)<30?{x:mix(p.x,o.x,t),y:mix(p.y,o.y,t),a:p.a+wrap(o.a-p.a)*t}:{x:o.x,y:o.y,a:o.a};}
function turretPose84(g,alpha=1){const p=g.prev84,t=clamp(alpha,0,1);return {aim:p&&Number.isFinite(p.aim)?p.aim+wrap(g.aim-p.aim)*t:g.aim,lock:g.lock>0?(p&&p.lock>0?mix(p.lock,g.lock,t):g.lock):0};}
function drawHazards25(c,t,alpha=1,low=false){
 for(let o of obstacles){if(o.type==='turret'||o.breakable26||o.type==='traffic27')continue;const pose=o.amp?hazardPose84(o,alpha):o;c.save();c.translate(pose.x,pose.y);c.rotate(pose.a);let r=o.r;ellipse(c,5,7,r+6,r*.73,'#071b2b80');if(o.type==='gate'){rr(c,-r,-r*.75,r*2,r*1.5,8,'#283344','#ffd78b');rr(c,-r+5,-r*.75+5,r*2-10,r*1.5-10,5,'#43546b');for(let j=-r+7;j<r-5;j+=12)line(c,[[j,-r*.48],[j+7,r*.48]],'#efb84f',6);ellipse(c,0,0,6,6,Math.sin(t*.009)>0?'#fff3a0':'#d26b37');if(!low){c.globalAlpha=.35+.20*Math.sin(t*.009);c.drawImage(glowSprite,-r*1.35,-r*1.35,r*2.7,r*2.7);c.globalAlpha=1;for(const side of [-1,1]){rr(c,side*(r-5)-3,-r*.67,6,6,2,'#ffdf8c');}}}else{let colors=o.type==='snowrock'?['#b8e9f5','#6c92ae','#354f6c']:o.type==='hotrock'?['#ea9560','#874b3b','#442c32']:['#dfb78b','#9a765a','#53473f'];poly(c,[[-r,2],[-r*.65,-r*.7],[0,-r],[r*.76,-r*.55],[r,.2*r],[.35*r,.75*r],[-.52*r,.63*r]],colors[1],colors[2]);poly(c,[[-r,2],[-r*.65,-r*.7],[0,-r],[r*.18,0]],colors[0]);poly(c,[[0,-r],[r*.76,-r*.55],[r,.2*r],[r*.18,0]],colors[2]);line(c,[[-r*.62,-r*.46],[0,-r*.18],[r*.58,r*.1]],'#fff4dc66',2);if(o.type==='hotrock')line(c,[[-r*.7,0],[0,r*.1],[r*.35,-r*.4]],'#ffad45',3);}c.restore();}
 for(let g of turrets25){const pose=turretPose84(g,alpha);c.save();c.translate(g.x,g.y);ellipse(c,5,6,29,23,'#0a172d88');ellipse(c,0,0,25,25,'#a69d8e');ellipse(c,0,1,23,23,'#303e48');ellipse(c,-1,-2,20,20,'#586b72');c.beginPath();c.arc(0,0,22,0,TAU);c.strokeStyle='#c6c9b4';c.lineWidth=1.2;c.stroke();for(let k=0;k<8;k++){const a=k*TAU/8;ellipse(c,Math.cos(a)*21,Math.sin(a)*21,1.5,1.5,'#d8d6ba');}if(pose.lock>0){c.beginPath();c.arc(0,0,29,-Math.PI/2,-Math.PI/2+TAU*clamp(1-pose.lock/.62,0,1));c.strokeStyle='#ffbd79';c.lineWidth=3;c.stroke();}c.rotate(pose.aim);rr(c,-12,-12,28,24,6,'#708593','#d3cfb4');rr(c,7,-6,30,12,3,'#263e50','#b1c5ca');rr(c,30,-7,8,14,2,'#51636d');rr(c,35,-4,4,8,1,'#101d24');line(c,[[9,-4],[29,-4]],'#9faeb1',1);line(c,[[-8,-9],[9,-9]],'#e2dfc7',1.2);for(const x of [-8,-4,0])line(c,[[x,6],[x,10]],'#243742',1.2);ellipse(c,-5,-5,5,5,'#22343b');ellipse(c,-5,-5,3,3,g.lock>0?'#ff694b':'#9dd5ab');if(pose.lock>0){c.globalAlpha=.5+.25*Math.sin(t*.03);line(c,[[40,0],[210,0]],'#ff624d',1.7);c.globalAlpha=1;}c.restore();}
 for(let z of zones25)if(z.type==='lava'){for(let i=0;i<6;i++){let f=(t*.0007+i*.19)%1,p=trackXY25(z.s-z.half*.8+f*z.half*1.6,mix(z.lo+12,z.hi-12,(i*.37)%1));c.globalAlpha=(1-f)*.6;ellipse(c,p.x,p.y,3+f*8,3+f*5,'#ffe19a');}c.globalAlpha=1;}
}
function hazardCost25(s,lane,c){let cost=0;for(let b of bridges25){let d=(b.s-s+len)%len;if(b.width<road-5&&(d<b.half+330||Math.abs(ds25(s,b.s))<b.half+70))cost+=Math.abs(lane)*8;}for(let z of zones25){let d=(z.s-s+len)%len;if(z.type==='lava'&&(d<z.half+220||Math.abs(ds25(s,z.s))<z.half)&&lane>=z.lo-22&&lane<=z.hi+22)cost+=350;}for(let o of obstacles)if(o.amp){let d=(o.s-s+len)%len;if(d<310){let at=hazardLane25(o,elapsed+d/Math.max(c.v,100));cost+=Math.max(0,o.r+50-Math.abs(lane-at))*7;}}return cost;}
function narrowBridge220(b){return !!b&&b.width<road-5;}
function bridgeApproach25(s){return bridges25.some(b=>{let d=(b.s-s+len)%len;return b.width<road-5&&(d<b.half+330||Math.abs(ds25(s,b.s))<b.half+65)})}
function terrainDamage25(c,p,dt){let lat=lateral25(c,p),b=bridgeAt25(p.s);if(narrowBridge220(b)&&Math.abs(lat)>b.width/2-BRIDGE_EDGE412){c.fall117={side:lat<0?-1:1,kind:'water'};waterImpact116(c.x,c.y,p.a);cue311('water',c.x,c.y,localCar131(c));c.inv=0;c.hazardDeaths25=(c.hazardDeaths25||0)+1;damage(c,1000);if(c===player&&!demo)notify(tr28('s36'));return true;}if(zoneAt25(p.s,lat,'lava')){c.v*=Math.exp(-dt*.8);if(elapsed>(c.heat25||0)){c.heat25=elapsed+.55;cue311('lavaHit',c.x,c.y,localCar131(c));damage(c,14,undefined,'hazard');if(c===player&&!demo)notify(tr28('s37'));}return c.dead>0;}return false;}
// V41.3: validate every candidate after relocation, including the larger vehicle's bridge clearance.
function itemSafe25(item){
 const originalS=item.s,originalLane=item.lane;
 const lanes=[originalLane,0,-55,55,-100,100,-155,155];
 for(const offset of [0,36,-36,72,-72,108,-108,144,-144,216,-216,288,-288,360,-360]){
  const ss=((originalS+offset)%len+len)%len,b=bridgeAt25(ss,55);
  for(const lane of lanes){
   if(Math.abs(lane)>road/2-CAR_EDGE412||narrowBridge220(b)&&Math.abs(lane)>Math.min(75,b.width/2-BRIDGE_EDGE412))continue;
   if(!extraSafe26(ss,lane)||zoneAt25(ss,lane,'lava'))continue;
   const p=trackXY25(ss,lane),q=nearest(p.x,p.y);
   if(Math.abs(ds25(q.s,ss))>40||q.d>road/2-CAR_EDGE412||obstacles.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<o.r+40))continue;
   const bridge=bridgeAt25(q.s,55);if(narrowBridge220(bridge)&&Math.abs(lateral25(p,q))>bridge.width/2-BRIDGE_EDGE412)continue;
   Object.assign(item,{s:ss,lane,x:p.x,y:p.y});return true;
  }
 }
 // Keep the pickup inactive if no safe candidate is found; retry on later setup.
 item.cd=Infinity;return false;
}
// V125: pre-baked low-cost road-edge reflectors, visible only in the night overlay.
// V127: pre-baked reflective bridge approach chevrons.
function bridgeGuide127(c){c.save();for(const b of bridges25){for(const d of [-b.half-48,-b.half-22,b.half+22]){const q=trackXY25(b.s+d);c.save();c.translate(q.x,q.y);c.rotate(q.a);for(const side of [-1,1]){const y=side*(b.width/2-17);c.strokeStyle='#ffdc9088';c.lineWidth=3;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(-9,y+side*5);c.lineTo(0,y);c.lineTo(-9,y-side*5);c.stroke();ellipse(c,0,y,4,3,'#ffe7aecc');}c.restore();}}c.restore();}
function nightReflectorSites137(){const count=Math.max(1,Math.floor(len/105)),step=len/count,sites=[];for(let i=0;i<count;i++){const s=(i+.5)*step;sites.push(s);const mid=s+step/2;if(!bridgeAt25(mid,75)&&Math.abs(wrap(point(mid-40).a-point(mid+40).a))>.15)sites.push(mid%len);}return sites;}
function nightReflectors125(c){c.save();for(const s of nightReflectorSites137()){const p=point(s),bridge=bridgeAt25(s,22);for(const side of [-1,1]){const n=side*((bridge?Math.min(road,bridge.width):road)/2-10),x=p.x-Math.sin(p.a)*n,y=p.y+Math.cos(p.a)*n;c.save();c.translate(x,y);c.rotate(p.a);const color=side<0?'#ffcf83':'#b8ebff';ellipse(c,0,0,10,5,color+'24');ellipse(c,0,0,6,3,color+'60');rr(c,-3.5,-1.5,7,3,1,color+'e0');c.restore();}}c.restore();}
function prepareAmbientV12(){
 nightMap??=document.createElement('canvas');nightMap.width=W/2;nightMap.height=H/2;let c=nightMap.getContext('2d');c.scale(.5,.5);c.fillStyle='#09295377';c.fillRect(0,0,W,H);
 // Cached anisotropic illumination: each source is placed at an actual perimeter lamp.
 const color=currentTheme==='neon'?'#8fdfff':'#ffe1a8';
 c.globalCompositeOperation='screen';
 for(let k=0;k<32;k++){const p=point((k+.4)*len/32),n=-road/2-25,x=p.x-Math.sin(p.a)*n,y=p.y+Math.cos(p.a)*n-15;
  c.save();c.translate(x,y);c.rotate(p.a+Math.PI/2);c.scale(1.5,.74);const g=c.createRadialGradient(23,0,0,23,0,68);g.addColorStop(0,color+'70');g.addColorStop(.35,color+'35');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(-45,-68,136,136);c.restore();
  const core=c.createRadialGradient(x,y,0,x,y,13);core.addColorStop(0,'#ffffffb0');core.addColorStop(.30,color+'90');core.addColorStop(1,color+'00');c.fillStyle=core;c.fillRect(x-13,y-13,26,26);
 }c.globalCompositeOperation='source-over';
 nightReflectors125(c);bridgeGuide127(c);
 waterPatches=currentTheme==='emerald'?[[650,600,42,54],[1150,600,42,54]]:currentTheme==='coast'?[[900,610,155,40]]:currentTheme==='forest'?[[815,618,35,19],[990,618,35,19]]:currentTheme==='desert'?[[902,617,52,17]]:[];
 foliageAnchors=[];if(['emerald','coast','forest','snow'].includes(currentTheme)){for(let [x,y] of [[95,100],[1705,100],[95,1100],[1705,1100]])if(nearest(x,y).d>=road/2+66)foliageAnchors.push({x:x-12,y:y-21})}
}
function ambientMotionV12(t,low,mood){
 // Animated water glints clipped to actual lake surfaces; never cross the asphalt.
 for(let [x,y,rx,ry] of waterPatches){ctx.save();ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.clip();for(let j=0;j<(low?4:12);j++){let a=j*2.399+t*.00023,xx=x+Math.cos(a)*rx*.75,yy=y+Math.sin(a*1.37)*ry*.8,w=7+5*Math.sin(t*.001+j);ctx.globalAlpha=(mood==='night'?.12:.28)*(.65+.35*Math.sin(t*.002+j));line(ctx,[[xx-w,yy],[xx,yy-.8],[xx+w,yy]],'#e4fff4',1.5)}ctx.restore()}
 if(!low)for(let {x,y} of foliageAnchors){let k=Math.sin(t*.0017+x)*2.4;ctx.save();ctx.globalAlpha=.32;ellipse(ctx,x+k,y,11,6,currentTheme==='snow'?'#f9ffff':currentTheme==='coast'?'#99eeb0':'#d8f099');ctx.restore()}
}

function landmarkV13(c,id){
 c.save();c.translate(900,600);let base=mapBase[id];
 // Central diorama with layered materials and cast shadows, bounded to the safe infield.
 ellipse(c,7,9,230,77,'#12283d55');
 if(id==='harbor'){
 rr(c,-218,-69,436,138,16,grad(c,-210,-65,210,70,[[0,'#a6ecdf'],[.4,'#399dac'],[1,'#215e89']]),'#d2f3ed');
 for(let x of [-190,150]){rr(c,x,-63,42,126,4,'#b6b39a','#dcd9bd');for(let y=-56;y<60;y+=14)line(c,[[x,y],[x+42,y]],'#746b55',1);for(let y of [-48,20]){rr(c,x+5,y,32,15,2,'#bb774f','#f5c490');for(let j=0;j<5;j++)line(c,[[x+8+j*5,y+2],[x+8+j*5,y+13]],'#673b37',.7)}}
 for(let [x,y,a] of [[-85,-22,.12],[42,31,-.22]]){c.save();c.translate(x,y);c.rotate(a);ellipse(c,5,6,61,18,'#133d5f60');poly(c,[[-59,-13],[42,-13],[63,0],[42,13],[-59,13],[-64,0]],'#edf0e5','#435a65');rr(c,-44,-9,31,18,3,'#244e67');for(let k=0;k<4;k++)rr(c,-6+k*11,-8,9,16,1,['#d5754f','#f0c668','#428ea2','#b3d8ca'][k]);c.restore()}
 for(let x of [-135,135]){line(c,[[x,-60],[x,-35],[x+22,-35]],'#f8cd67',5);line(c,[[x+22,-35],[x+22,-20]],'#383e4a',1.5)}
 }else if(id==='alpine'){
 ellipse(c,0,0,225,72,'#d9eff5');ellipse(c,-20,10,145,49,grad(c,-160,-35,120,50,[[0,'#d6f8ff'],[.65,'#78bfdd'],[1,'#397ca3']]));
 for(let [x,y,z] of [[-173,-5,.9],[-128,-19,.7],[145,7,1],[185,21,.65]]){crystal(c,x,y,z);pine(c,x+20,y+21,z,true)}
 for(let x of [-48,38]){c.save();c.translate(x,-6);rr(c,-27,-10,54,35,3,'#a27a56','#eee1cc');roof(c,0,-7,66,24);rr(c,-26,-9,52,4,2,'#effcff');windowArch(c,-14,4,9,13);windowArch(c,6,4,9,13);c.restore()}
 }else if(id==='canyon'||id==='volcano'){
 let lava=id==='volcano';ellipse(c,0,0,228,73,lava?'#463d43':'#d8a879');
 for(let [x,y,z] of [[-170,16,.85],[-116,-7,.72],[130,13,.95],[181,25,.66]])mesa(c,x,y,z);
 if(lava){ellipse(c,0,-3,100,53,'#6b3d35');ellipse(c,0,-8,76,36,'#1b2630');let g=c.createRadialGradient(0,-8,0,0,-8,61);g.addColorStop(0,'#fff08a');g.addColorStop(.3,'#ffae42');g.addColorStop(.7,'#d74c2c');g.addColorStop(1,'#7c3436');ellipse(c,0,-8,61,27,g);for(let k=0;k<8;k++){let a=k*TAU/8;line(c,[[Math.cos(a)*42,-8+Math.sin(a)*18],[Math.cos(a)*83,Math.sin(a)*45]],'#e57d39',2)}}else{for(let i=0;i<6;i++){let y=-38+i*15;line(c,[[-100,y],[-40,y-5],[30,y+5],[100,y]],i%2?'#955b43':'#f0cf9a',4)}ellipse(c,0,12,81,24,'#529ba1');for(let x of [-78,78])cactus(c,x,22,.8)}
 }else if(id==='sakura'){
 // Japanese garden: stone shoreline, shaded arched bridge, flowering trees and a tiered pavilion.
 ellipse(c,0,0,220,72,grad(c,-190,-55,180,65,[[0,'#c2ce8c'],[.55,'#769d72'],[1,'#405f50']]));ellipse(c,2,15,114,44,'#d5cba4');ellipse(c,0,12,105,38,grad(c,-90,-15,95,43,[[0,'#a5dcd3'],[.45,'#4e9da2'],[1,'#235469']]));for(let k=0;k<30;k++){let a=k*TAU/30;ellipse(c,Math.cos(a)*110,15+Math.sin(a)*41,4+(k%3),2.5,k%2?'#a4a99a':'#ded9bf')}for(let k=0;k<40;k++){let x=-93+rng()*186,y=-20+rng()*63;if((x/103)**2+((y-12)/35)**2<.8)line(c,[[x,y],[x+3+rng()*12,y-.5]],'#e6fff455',.8)}
 for(let x of [-175,-126,125,176]){let y=12;ellipse(c,x+8,y+10,31,12,'#263e375e');rr(c,x-3,y-18,6,24,2,'#795349');for(let j=0;j<18;j++){let a=j*2.4,rad=7+(j%4)*6,xx=x+Math.cos(a)*rad,yy=y-23+Math.sin(a)*rad*.62;let g=c.createRadialGradient(xx-3,yy-3,1,xx,yy,11);g.addColorStop(0,'#fff6ec');g.addColorStop(.48,j%3?'#f1b5cc':'#fbd3d8');g.addColorStop(1,'#b96187');ellipse(c,xx,yy,11,8,g)}for(let j=0;j<24;j++){let a=j*2.4;ellipse(c,x+Math.cos(a)*(21+j%7),y-18+Math.sin(a)*(12+j%4),1.5,1,j%2?'#fff1e7':'#d882ad')}}
 ellipse(c,7,12,23,51,'#173c4755');rr(c,-19,-48,38,97,4,'#673d3c');rr(c,-15,-46,30,92,3,grad(c,-16,-46,15,46,[[0,'#e4c098'],[.5,'#b47b53'],[1,'#dfbd91']]));for(let y=-44;y<46;y+=6)line(c,[[-15,y],[15,y]],'#6d4944',.9);for(let x of [-19,19]){line(c,[[x,-50],[x,49]],'#bc5651',4);for(let y=-47;y<=48;y+=15){rr(c,x-2.6,y-3,5.2,6,1,'#6d3437');ellipse(c,x,y-3,3,1.6,'#efbb8b')}}
 // Miniature pagoda and two stone lanterns are kept well inside the infield.
 c.save();c.translate(70,-36);ellipse(c,5,13,28,11,'#263c375e');rr(c,-14,-7,28,24,2,'#c9a47a','#79564e');for(let x of [-9,3])rr(c,x,2,6,11,2,'#533d40');for(let j=0;j<3;j++){let yy=-7-j*10,w=26-j*7;poly(c,[[-w/2-6,yy+5],[-w/2,yy+1],[0,yy-12],[w/2,yy+1],[w/2+6,yy+5],[0,yy+2]],grad(c,0,yy-12,0,yy+6,[[0,'#819b93'],[.6,'#405d5d'],[1,'#213f44']]),'#324b4e');line(c,[[-w/2-6,yy+5],[0,yy+2],[w/2+6,yy+5]],'#d9c092',1.4)}c.restore();for(let x of [-64,64]){rr(c,x-3,26,6,19,2,'#bab5a5');rr(c,x-7,20,14,10,2,'#888d80');rr(c,x-3,22,6,5,1,'#ffdf8f');poly(c,[[x-10,20],[x,12],[x+10,20]],'#d4d1bf')}

 }else{
 rr(c,-222,-69,444,138,25,'#263952','#8094b1');for(let x of [-165,165]){rr(c,x-49,-38,98,76,4,'#101f3a','#88e3ff');for(let j=0;j<7;j++)for(let k=0;k<4;k++)rr(c,x-44+j*13,-33+k*17,11,15,1,'#375a9b','#779acf')}
 ellipse(c,0,0,83,64,'#16233d');for(let r of [72,55,38]){c.beginPath();c.ellipse(0,0,r,r*.67,0,0,TAU);c.strokeStyle=r===55?'#d58bff':'#81edff';c.lineWidth=3;c.stroke()}ellipse(c,0,0,24,18,'#c4ffff');for(let x of [-99,99])rr(c,x-9,-6,18,12,2,'#dcebf5');
 }c.restore();
}
function scenicV13(c,id){
 // extra depth from discrete cast shadows / flowerbeds; never alter the driving surface
 for(let k=0;k<22;k++){let q=point((k+.22)*len/22),n=road/2+45,x=q.x-Math.sin(q.a)*n,y=q.y+Math.cos(q.a)*n;if(nearest(x,y).d<road/2+38)continue;
 c.save();c.translate(x,y);c.rotate(q.a);ellipse(c,4,6,19,8,'#122d3c55');rr(c,-16,-6,32,12,3,'#344a4f','#c4cfb6');for(let j=0;j<5;j++)ellipse(c,-12+j*6,-1,2.5,2.3,id==='orbit'||id==='neon'?'#9af6ff':id==='volcano'?'#ffb46b':'#f3d9ac');c.restore();}
}
// V14: additional high-resolution scenery baked once into the static layer.
function scenicV14(c,id){
 let base=mapBase[id]||id;let rngOld=seed;seed=94321;
 for(let side of [-1,1])for(let j=0;j<5;j++){
  let x=900+side*(270+j*34),y=600+Math.sin(j*1.8)*38;
  if(nearest(x,y,true).d<road/2+63)continue;
  if(base==='snow'){ellipse(c,x,y,31,18,'#95bed3');crystal(c,x,y,.72);pine(c,x+11,y+8,.66,true)}
  else if(base==='desert'){mesa(c,x,y,.52);if(id!=='volcano')cactus(c,x+16,y+9,.6);else{for(let k=0;k<3;k++)line(c,[[x-13+k*9,y+1],[x-10+k*9,y+13],[x-16+k*9,y+19]],'#ff9958',1.8)}}
  else if(base==='neon'){cityBlock(c,x-17,y-24,32,40,'#344960');rr(c,x-13,y-20,24,3,1,id==='orbit'?'#cda9ff':'#7dfaff')}
  else if(base==='coast'){ellipse(c,x,y,31,17,'#e8d3a0');palm(c,x-6,y,.85);rock(c,x+18,y+8,.65)}
  else{ellipse(c,x,y,27,15,'#b7bb8e');ellipse(c,x,y-1,24,12,'#4e7f56');tree(c,x,y,.72);for(let k=0;k<9;k++){let a=k*TAU/9;ellipse(c,x+Math.cos(a)*22,y+Math.sin(a)*11,2.5,1.6,id==='sakura'?'#f9b3cf':'#f4d890')}}
 }
 // Colored raised kerbstone highlights and inset drains, sampled along outer verge.
 for(let k=0;k<48;k++){let q=point((k+.23)*len/48),n=-road/2-34,x=q.x-Math.sin(q.a)*n,y=q.y+Math.cos(q.a)*n;if(x<14||x>W-14||y<14||y>H-14||nearest(x,y,true).d<road/2+24)continue;c.save();c.translate(x,y);c.rotate(q.a);rr(c,-10,-4,20,8,2,'#25384780');rr(c,-9,-3,18,6,1,base==='neon'?'#70ccdd':'#adbeb6');for(let j=-7;j<8;j+=4)line(c,[[j,-2],[j,2]],'#334b56',1);c.restore()}
 seed=rngOld;
}
// Animated landmark accents: bounded to scenery, drawn before cars and weapons.
function livingV14(t,low,mood){let id=activeLayout;ctx.save();
 if(id==='sakura'){ctx.beginPath();ctx.ellipse(900,600,205,63,0,0,TAU);ctx.clip();for(let i=0;i<(low?10:28);i++){let f=(t*.00013+i*.137)%1,x=705+390*f,y=565+(i*31)%65+Math.sin(f*TAU+i)*9;ctx.save();ctx.translate(x,y);ctx.rotate(f*7+i);ctx.globalAlpha=.55*Math.sin(Math.PI*f);ellipse(ctx,0,0,3.3,1.7,'#ffd3e5');ctx.restore()}}
 else if(id==='volcano'){ctx.beginPath();ctx.ellipse(900,592,60,25,0,0,TAU);ctx.clip();for(let i=0;i<(low?5:13);i++){let f=(t*.00045+i*.23)%1,a=i*2.4;ctx.globalAlpha=(1-f)*.7;ctx.beginPath();ctx.arc(900+Math.cos(a)*42,592+Math.sin(a)*14,2+f*10,0,TAU);ctx.strokeStyle='#ffef9e';ctx.lineWidth=1.5;ctx.stroke()}}
 else if(id==='orbit'||id==='neon'){for(let i=0;i<3;i++){let a=t*.001*(i%2?-1:1)+i*2;ctx.globalAlpha=.7;ellipse(ctx,900+Math.cos(a)*(38+i*13),600+Math.sin(a)*(26+i*9),4,2.5,i%2?'#ecb5ff':'#caffff')}}
 else if(['emerald','coast','harbor','alpine','snow','forest','desert','canyon'].includes(id)){for(let [x,y,rx,ry] of waterPatches){ctx.save();ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.clip();for(let i=0;i<(low?2:5);i++){let f=(t*.00021+i*.2)%1;ctx.globalAlpha=(1-f)*(mood==='night'?.22:.45);ctx.beginPath();ctx.ellipse(x+rx*.28,y,rx*f*.68+1,ry*f*.62+1,0,0,TAU);ctx.strokeStyle='#eaffef';ctx.lineWidth=1.1;ctx.stroke()}ctx.restore()}}
 ctx.restore();}
function scenicV21(c,id){const base=mapBase[id]||id,old=seed;seed=7291;c.save();c.beginPath();c.rect(0,0,W,H);for(let side of [-1,1]){for(let i=0;i<N;i++){let p=point(path[i].s),n=side*(road/2+25),x=p.x-Math.sin(p.a)*n,y=p.y+Math.cos(p.a)*n;i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath()}// even-odd leaves the non-driving regions available
c.clip('evenodd');for(let k=0;k<36;k++){let p=point((k+.31)*len/36),n=(k%2?1:-1)*(road/2+49),x=p.x-Math.sin(p.a)*n,y=p.y+Math.cos(p.a)*n;if(x<30||x>W-30||y<30||y>H-30||nearest(x,y).d<road/2+42)continue;
 if(id==='orbit'||base==='neon'){rr(c,x-18,y-11,36,22,4,'#142b49','#5c9abb');rr(c,x-15,y-8,30,16,3,'#263c56');for(let j=0;j<4;j++)rr(c,x-11+j*7,y-4,4,8,1,j%2?'#de8efa':'#6bf0f7');}
 else if(id==='volcano'){mesa(c,x,y,.48);line(c,[[x-12,y+8],[x+1,y+3],[x+12,y+13]],'#ffb563',2);}
 else if(base==='snow'){ellipse(c,x,y+8,24,11,'#dff7ff');pine(c,x-10,y,.62,true);crystal(c,x+16,y+8,.45);}
 else if(base==='desert'){ellipse(c,x,y,26,12,'#deb580');mesa(c,x-4,y,.45);cactus(c,x+19,y+7,.55);}
 else if(base==='coast'){ellipse(c,x,y+4,25,15,'#bdeadd');ellipse(c,x,y+1,21,11,'#f3dfb4');palm(c,x-5,y,.7);rock(c,x+14,y+6,.5);}
 else{ellipse(c,x,y+5,25,13,'#193c3750');tree(c,x-7,y,.62);for(let j=0;j<8;j++){let a=j*2.4;ellipse(c,x+Math.cos(a)*19,y+Math.sin(a)*11,2.7,1.7,id==='sakura'?'#f3b0cf':j%2?'#ffd998':'#eab6c2');}}
}c.restore();seed=old;}
function scenic23(c,id){const old=seed;seed=6329;const base=mapBase[id]||id;const cold=base==='snow',urban=base==='neon',arid=base==='desert',water=base==='coast';
 // Layered safety rail outside the driving surface, with directional highlights and anchors.
 for(const side of [-1,1]){offsetTrack(c,side*(road/2+19));c.lineWidth=6;c.strokeStyle='#10253677';c.stroke();offsetTrack(c,side*(road/2+17));c.lineWidth=2.8;c.strokeStyle=urban?'#81d8f0':cold?'#eaf8fa':'#d4cbb0';c.stroke();}
 for(let j=0;j<Math.floor(len/55);j++){let p=point(j*55+18);for(let side of [-1,1]){let n=side*(road/2+19),x=p.x-Math.sin(p.a)*n,y=p.y+Math.cos(p.a)*n;c.save();c.translate(x,y);c.rotate(p.a);rr(c,-3,-3,6,6,1,'#152c3d');rr(c,-2,-2,4,4,1,urban?'#b9f5ff':'#e6dfca');c.restore()}}
 // Micro landscapes in open spaces, outside the track and central landmark.
 for(let j=0;j<240;j++){let x=28+rng()*(W-56),y=25+rng()*(H-50);if(nearest(x,y).d<road/2+67||Math.abs(x-900)<300&&Math.abs(y-600)<155)continue;let r=8+rng()*16;
 if(urban){ellipse(c,x,y+6,r+5,8,'#09142c66');rr(c,x-r,y-7,r*2,14,3,'#21364c','#6e94ad');for(let k=0;k<3;k++)rr(c,x-r+3+k*(r*2-5)/3,y-4,3,8,1,id==='orbit'?'#a9baff':'#69d6e5');}
 else if(cold){ellipse(c,x,y+5,r+7,9,'#4c739244');ellipse(c,x,y,r,7,'#e9f7f7');if(j%4===0)pine(c,x,y,.6+rng()*.35,true);else crystal(c,x,y,.3+rng()*.2);}
 else if(arid){ellipse(c,x,y+6,r+5,8,'#734c3940');poly(c,[[x-r,y+4],[x-r*.6,y-7],[x+r*.2,y-13],[x+r,y+3],[x+r*.4,y+8]],id==='volcano'?'#634c4f':'#b78256');line(c,[[x-r*.6,y-7],[x+r*.2,y-13],[x+r,y+3]],id==='volcano'?'#eb9c6d':'#f8d4a1',1.6);}
 else if(water){ellipse(c,x,y,r+4,7,'#9de4df55');ellipse(c,x,y-1,r,5,'#f4e7bd80');if(j%3===0)palm(c,x,y,.55);else line(c,[[x-r,y+6],[x+r,y+5]],'#e6ffff75',1.3);}
 else{ellipse(c,x+5,y+5,r+5,10,'#183b3548');ellipse(c,x,y,r,8,'#7aa55b');for(let k=0;k<7;k++){let a=k*2.399,rrr=r*.77;ellipse(c,x+Math.cos(a)*rrr,y+Math.sin(a)*rrr*.48,2.5,1.6,id==='sakura'?'#ffd0e4':k%2?'#fff1ac':'#eaa5b6')}if(j%5===0)tree(c,x,y,.65);}
 }seed=old;}
function scenic24(c,id){const prev=seed;seed=9841;let base=mapBase[id]||id;const palette=base==='snow'?['#f8ffff','#b9d6e3','#577e99']:base==='desert'?['#f2d1a2','#bf8559','#805a46']:base==='neon'?['#a1dae9','#4d728e','#223b59']:base==='coast'?['#d9f6e5','#83c9b8','#307f86']:['#d7e9ae','#79ab68','#365f45'];
 // Directional ground shadows and miniature layered terrain, safely outside the circuit and landmark.
 for(let k=0;k<220;k++){let x=35+rng()*(W-70),y=35+rng()*(H-70),r=12+rng()*20;if(nearest(x,y).d<road/2+r+45||Math.abs(x-900)<310&&Math.abs(y-600)<165)continue;
 c.save();c.translate(x,y);ellipse(c,r*.44,r*.35,r*1.14,r*.58,'#102b393d');if(base==='neon'){let h=12+rng()*22;rr(c,-r*.65,-h,r*1.3,h,2,grad(c,-r,-h,r,0,[[0,palette[0]],[.18,palette[1]],[1,palette[2]]]),'#a9d9e533');for(let j=0;j<3;j++)rr(c,-r*.5+j*r*.38,-h+4,r*.18,h-8,1,id==='orbit'?'#bdabff99':'#8cf9ff99');}
 else if(base==='desert'||base==='snow'){poly(c,[[-r,4],[-r*.62,-r*.55],[0,-r],[r*.72,-r*.43],[r,5],[r*.2,r*.4]],palette[1]);poly(c,[[-r,4],[0,-r],[r*.12,3]],palette[0]);poly(c,[[0,-r],[r*.72,-r*.43],[r,5],[r*.12,3]],palette[2]);line(c,[[-r*.54,-r*.1],[r*.08,-r*.36],[r*.75,0]],palette[0]+'88',1);}
 else if(base==='coast'){ellipse(c,0,0,r,r*.46,'#e6fff530');for(let j=0;j<3;j++){c.beginPath();c.ellipse(0,j*4,r*(.5+j*.15),r*.16,0,.13,Math.PI-.13);c.strokeStyle='#d9ffff66';c.lineWidth=1.3;c.stroke();}}
 else{for(let j=0;j<5;j++){let a=j*2.399,xx=Math.cos(a)*r*.45,yy=Math.sin(a)*r*.32;ellipse(c,xx+3,yy+4,r*.49,r*.36,palette[2]);ellipse(c,xx,yy,r*.48,r*.36,palette[1]);ellipse(c,xx-3,yy-3,r*.29,r*.19,palette[0]+'a0');if(id==='sakura')ellipse(c,xx,yy-4,r*.25,r*.17,'#ffd6e8');}}
 c.restore();}
 // Infield paving accents: long shadows and luminous studs, respecting clearance.
 for(let i=0;i<len;i+=95){let p=point(i);for(let side of [-1,1]){let n=side*(road/2+29),x=p.x-Math.sin(p.a)*n,y=p.y+Math.cos(p.a)*n;if(nearest(x,y).d<road/2+20)continue;c.save();c.translate(x,y);c.rotate(p.a);rr(c,-10,3,24,4,2,'#0a203333');rr(c,-7,-2,14,4,2,palette[2]);rr(c,-5,-2,10,1.5,.5,palette[0]);c.restore()}}
 seed=prev;}
// V47: cached scenery locations, deterministic animation, no physics RNG.
// V82: continuous, weather-dependent vegetation movement, with no gameplay RNG.
const windAmplitude82={clear:.48,rain:.72,heavyRain:.87,snow:.58,fog:.25,storm:1,wind:1,dust:.94};
function windFactor82(info){return mix(windAmplitude82[info.old]??.48,windAmplitude82[info.mode]??.48,clamp(info.blend??1,0,1));}
function sceneWind82(){return state==='menu'?.48:windFactor82(Weather28.info(elapsed));}
function windBend92(w,t,phase){const amp=windFactor82(w),bias=clamp(w.windX||0,-1,1)*.72;return clamp(bias+Math.sin(t*.0015+phase)*amp*(1-Math.abs(bias)*.68),-1,1);}
function sceneBend92(t,phase,x,y){return Math.sin(t*.0015+phase)*.48;}
const Living47={sites:[],prepare(){this.sites=[];for(let j=0;j<72;j++){const p=point((j+.43)*len/72),side=j%2?1:-1,n=side*(road/2+78+(j%3)*18),x=p.x-Math.sin(p.a)*n,y=p.y+Math.cos(p.a)*n;if(x<40||x>W-40||y<40||y>H-40||nearest(x,y).d<road/2+53||shortcut27&&branchNearest27(x,y).d<shortcut27.width/2+50)continue;this.sites.push({x,y,a:p.a,j});}},draw(c,t,low){const theme=activeLayout;for(let k=0;k<this.sites.length;k+=low?3:1){const o=this.sites[k],wind=sceneBend92(t,o.j*1.31,o.x,o.y);const art=vergeSprite70(theme,wind);c.drawImage(art,o.x-32,o.y-30,64,48);}}};
// V70: small deterministic wind atlas. No calls to simulation RNG or state.
const vergeAtlas70=new Map();
function vergeFrame70(w){return Math.round((clamp(w,-1,1)+1)*8);}
function vergeSprite70(theme,wind){const i=vergeFrame70(wind),key=theme+':'+i;if(vergeAtlas70.has(key))return vergeAtlas70.get(key);const v=document.createElement('canvas');v.width=128;v.height=96;const c=v.getContext('2d');c.scale(2,2);c.translate(32,30);const bend=i/8-1;
 // V146: authored verge base, shared by every wind frame. No extra runtime draw calls.
 if(['emerald','snow','coast'].includes(theme)){
  const winter=theme==='snow',shore=theme==='coast',ground=winter?'#b1c8d0':shore?'#9f9e70':'#59744a',light=winter?'#edfaff':shore?'#d9c794':'#96b46b';
  ellipse(c,1,5,25,9,'#172f3840');ellipse(c,-1,3,23,7,ground);ellipse(c,-5,0,17,4,light+'55');
  for(let k=0;k<5;k++){const x=-19+k*9,y=5+(k%2)*2;ellipse(c,x+1,y+1,3.1,1.7,'#24394055');ellipse(c,x,y,2.6,1.35,winter?'#d8ebef':shore?'#d8c39d':'#829080');line(c,[[x-1.6,y-.5],[x+.5,y-1]],'#f5f1db88',.6);}
 }else if(theme==='neon'){
  rr(c,-24,-8,48,18,4,'#182a3e88');rr(c,-22,-7,44,15,3,'#4b6475','#8fa9b255');rr(c,-19,-5,38,11,2,'#26394c');
  for(const x of [-18,18]){rr(c,x-2,3,4,2,1,'#7ee9f2');}
 }else{
  const lava=theme==='volcano';ellipse(c,0,5,25,9,lava?'#402d3188':'#80604b66');
  for(let k=0;k<5;k++){const x=-18+k*9,y=(k%3)*3;poly(c,[[x-4,y+3],[x-2,y-3],[x+3,y-2],[x+5,y+3],[x,y+4]],lava?'#57434a':'#b88b66');line(c,[[x-2,y-3],[x+3,y-2]],lava?'#b87965':'#e7bc8b',.8);}
 }
 if(['emerald','snow','coast'].includes(theme)){const snow=theme==='snow',coast=theme==='coast';ellipse(c,4,5,coast?15:20,6,'#142b3440');for(let j=0;j<7;j++){const x=(j-3)*3.7,h=(coast?8:13)+(j%3)*4,tip=x+bend*5+(j-3)*1.6;c.beginPath();c.moveTo(x,5);c.quadraticCurveTo(x+bend*2,-h*.4,tip,-h);c.quadraticCurveTo(x+bend*2+2,-h*.35,x+1.8,5);c.closePath();c.fillStyle=snow?['#89afc0','#d4e6e8','#f2fcff'][j%3]:coast?['#638d65','#a5b677','#d4cf91'][j%3]:['#527b45','#83aa54','#bad37d'][j%3];c.fill();if(snow)ellipse(c,tip,-h,2.0,1.3,'#f5fcff');else if(j%3===0)ellipse(c,tip,-h,1.3,2.1,coast?'#e7d9a4':'#d1dc8f');}}
 else if(theme==='neon'){ellipse(c,0,2,17,7,'#12374e88');rr(c,-13,-5,26,8,2,'#263e54','#527f98');rr(c,-10,-3,20,2,1,'#6ad9e6');c.globalAlpha=.22+.16*bend;rr(c,-14,-6,28,10,3,'#75e7ff');}
 else {const lava=theme==='volcano';for(let j=0;j<3;j++){const y=j*5-5,x=bend*5;c.globalAlpha=.22+.08*bend;line(c,[[x-12,y],[x-4,y-2],[x+9,y-1],[x+17,y]],lava?'#ffad77':'#ead1a1',1.5);}}
 vergeAtlas70.set(key,v);return v;}
// Cache only the static backdrop at the actual display resolution; bounded to 4M pixels.
function backdrop70(c,v,still=false,mood='day'){const w=canvas.width,h=canvas.height,key=[activeLayout,w,h,v.scale,v.dx,v.dy,backdrop70.revision||0,still?mood:'dynamic'].join('|');if(w*h>4000000){backdrop70.surface=null;backdrop70.key=null;c.drawImage(bg,0,0,W,H);return false;}if(backdrop70.key!==key||!backdrop70.surface){const cache=backdrop70.surface||document.createElement('canvas');if(cache.width!==w)cache.width=w;if(cache.height!==h)cache.height=h;const g=cache.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.setTransform(v.scale,0,0,v.scale,v.dx,v.dy);g.drawImage(bg,0,0,W,H);if(still){for(const o of Living47.sites)g.drawImage(vergeSprite70(activeLayout,0),o.x-32,o.y-30,64,48);if(mood==='gold'){g.fillStyle='#b3642e22';g.fillRect(0,0,W,H);}if(mood==='night'&&nightMap)g.drawImage(nightMap,0,0,W,H);}backdrop70.surface=cache;backdrop70.key=key;backdrop70.builds=(backdrop70.builds||0)+1;}c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(backdrop70.surface,0,0);c.restore();return true;}
// V253: thumbnail rendered from the exact static race map, not a generic outline.
function drawTrackPreview226(){const cv=$('trackPreview226');if(!cv||!path.length)return;const c=cv.getContext('2d'),w=cv.width,h=cv.height;const xs=path.map(p=>p.x),ys=path.map(p=>p.y),pad=road/2+45,x0=Math.max(0,Math.min(...xs)-pad),y0=Math.max(0,Math.min(...ys)-pad),x1=Math.min(W,Math.max(...xs)+pad),y1=Math.min(H,Math.max(...ys)+pad),k=Math.min((w-12)/(x1-x0),(h-12)/(y1-y0));c.setTransform(1,0,0,1,0,0);c.fillStyle='#0a1525';c.fillRect(0,0,w,h);c.save();c.translate((w-(x1-x0)*k)/2-x0*k,(h-(y1-y0)*k)/2-y0*k);c.scale(k,k);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(bg,0,0,W,H);const p=point(0),nx=-Math.sin(p.a),ny=Math.cos(p.a);c.beginPath();c.moveTo(p.x+nx*road*.44,p.y+ny*road*.44);c.lineTo(p.x-nx*road*.44,p.y-ny*road*.44);c.strokeStyle='#f5fbff';c.lineWidth=3/k;c.stroke();c.restore();cv.dataset.track=activeLayout;cv.setAttribute('aria-label',mapNames[activeLayout]);}
function rebuildScene(){let theme=$('theme')?.value||'emerald';if(theme===activeLayout&&rebuildScene.ready)return;currentTheme=mapBase[theme]||theme;buildPath(theme);camera30();seed=118;b.setTransform(1.5,0,0,1.5,0,0);createBarriers();createRoute27();prepareRiver117();prepareRough107();prepareTunnel109();staticScene();backdrop70.revision=(backdrop70.revision||0)+1;Living47.prepare();for(let i=0;i<=16;i++)vergeSprite70(theme,i/8-1);prepareAmbientV12();if(mapBase[theme])waterPatches=theme==='harbor'?[[0+900,600,100,44]]:theme==='alpine'?[[880,610,110,30]]:theme==='sakura'?[[900,612,75,25]]:[];waterPatches=[];rebuildScene.ready=true;document.querySelector('.trackcard h2').textContent=mapNames[theme];document.querySelector('.trackcard small').textContent=tr28('s38')+theme.toUpperCase();document.querySelector('.trackcard p').textContent=challenge25[theme];document.querySelector('.trackicon').textContent=theme==='emerald'?'♜':theme==='coast'?'≈':theme==='snow'?'❄':theme==='desert'?'☀':theme==='forest'?'♣':theme==='harbor'?'⚓':theme==='alpine'?'❄':theme==='canyon'?'▲':theme==='sakura'?'✿':theme==='volcano'?'▲':'✦';drawTrackPreview226();}
rebuildScene();
const keys={},physicalKeys72=new Map();
// V126: one validated, persistent keyboard profile. Escape is always a safe pause fallback.
const Keyboard126=(()=>{
 const storage='vw-keyboard-v126',defaults={left:['ArrowLeft','a'],right:['ArrowRight','d'],fire:[' '],mine:['x'],boost:['Shift'],accel:['ArrowUp','w'],pause:['Escape']},limits={left:2,right:2,fire:2,mine:2,boost:3,accel:2,pause:1};
 const clone=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,[...v]]));
 const norm=k=>typeof k==='string'&&(/^[a-z0-9]$/i.test(k))?k.toLowerCase():['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Shift','Escape'].includes(k)?k:null;
 function valid(o){if(!o||typeof o!=='object')return false;const seen=new Set();return Object.keys(defaults).every(a=>Array.isArray(o[a])&&o[a].length>=1&&o[a].length<=limits[a]&&o[a].every(k=>{if(norm(k)!==k||seen.has(k)||(k==='Escape'&&a!=='pause'))return false;seen.add(k);return true;}));}
 let profile=clone(defaults);try{const saved=JSON.parse(localStorage.getItem(storage));if(saved&&!saved.accel&&Array.isArray(saved.boost)){const migrated={...saved,boost:[...saved.boost]};const aliases=migrated.boost.filter(k=>k==='ArrowUp'||k==='w');if(migrated.boost.some(k=>!aliases.includes(k)))migrated.boost=migrated.boost.filter(k=>!aliases.includes(k));const used=new Set(Object.values(migrated).filter(Array.isArray).flat());migrated.accel=['ArrowUp','w','e','z',...'abcdefghijklmnopqrstuvwxyz0123456789'].filter((k,i,a)=>a.indexOf(k)===i&&!used.has(k)).slice(0,2);if(valid(migrated))profile=clone(Object.fromEntries(Object.keys(defaults).map(a=>[a,migrated[a]])));}else if(valid(saved))profile=clone(Object.fromEntries(Object.keys(defaults).map(a=>[a,saved[a]])));}catch{}
 function commit(next){profile=next;clearKeys();try{localStorage.setItem(storage,JSON.stringify(profile));return true;}catch{return false;}}
 function action(k){k=norm(k);if(k==='Escape')return 'pause';return Object.keys(defaults).find(a=>profile[a].includes(k))||null;}
 function assign(a,i,k){k=norm(k);if(!Object.hasOwn(defaults,a)||!Number.isInteger(i)||i<0||i>profile[a].length||i>=limits[a]||!k||(k==='Escape'&&a!=='pause'))return {ok:false,reason:'invalid'};if(profile[a][i]===k)return {ok:true,saved:true};const owner=action(k);if(owner&&!(k==='Escape'&&a==='pause'))return {ok:false,reason:'duplicate',owner};const next=clone(profile);next[a][i]=k;return {ok:true,saved:commit(next)};}
 function remove(a,i){if(!Object.hasOwn(defaults,a)||profile[a].length<=1||i<0||i>=profile[a].length)return false;const next=clone(profile);next[a].splice(i,1);return {ok:true,saved:commit(next)};}
 const label=k=>({' ':'Space',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Escape:'Esc',Shift:'Shift'}[k]||k.toUpperCase());
 const names=()=>({left:L28('Rẽ trái','Steer left'),right:L28('Rẽ phải','Steer right'),fire:L28('Bắn','Fire'),mine:L28('Thả mìn','Drop mine'),boost:'Nitro',accel:L28('Tiến / giữ ga','Accelerate (hold)'),pause:L28('Tạm dừng / tiếp tục','Pause / resume')});
 function help(){const n=names();return Object.keys(defaults).map(a=>n[a]+': '+profile[a].map(label).join(' / ')).join(' · ')+ (profile.pause[0]!=='Escape'?' · '+L28('Esc luôn dùng được','Esc always works'):'');}
 return {get:()=>clone(profile),limits:Object.freeze(limits),norm,action,assign,remove,reset:()=>commit(clone(defaults)),label,names,help};
})();window.Keyboard126=Keyboard126;let state='menu',cars=[],player,shots=[],mines=[],fx=[],items=[],elapsed=0,count=0,toastTime=0,demo=false,sound=true,audio=null,diff='normal',finishCount=0,last=performance.now(),acc=0;let soundBus=null,motors=[];function effectiveMaster335(){return sound&&!document.hidden?+$('volume').value/100:0}function syncMaster335(){const v=effectiveMaster335();if(soundBus){soundBus.gain.cancelScheduledValues(audio.currentTime);soundBus.gain.value=v}Audio28.masterChanged(v)}function ensureSound(){if(!sound||document.hidden)return false;try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(!soundBus){soundBus=audio.createGain();soundBus.gain.value=effectiveMaster335();soundBus.connect(audio.destination);Audio28.connect(audio,soundBus)}if(audio.state==='suspended'||audio.state==='interrupted')audio.resume()?.catch?.(()=>{});return audio.state==='running'}catch{return false}}
// V31.1: distinct local combat cues. Audio only; does not alter simulation RNG or physics.
let cueLast311={},cueContext131=null,cueBuffers131=new Map();
// V131: independent, cached, speaker-friendly procedural effects. No simulation RNG.
const cueProfiles131={shot:[.135,.42],hit:[.19,.46],crash:[.32,.48],scrape:[.22,.34],obstacle:[.27,.43],mine:[.62,.57],blast:[.80,.60],impact:[.16,.32],water:[.43,.40],deploy:[.16,.36],shield:[.18,.40],ricochet:[.13,.30],nitroOn:[.24,.34],nitroOff:[.15,.25],brake:[.18,.27],hazard:[.24,.38],pickupBullet:[.18,.35],pickupMine:[.21,.35],pickupRepair:[.29,.38],pickupBoost:[.23,.36],respawn:[.32,.38],lap:[.32,.36],finalLap:[.36,.39],finishWin:[.48,.40],finishRace:[.35,.36],empty:[.13,.28],ui:[.075,.22],select:[.11,.24],emptyMine:[0.19,0.31],hitIncoming:[0.22,0.49],bulletObstacle:[0.15,0.42],bulletTraffic:[0.21,0.44],trafficCrash:[0.39,0.49],woodCrash:[0.28,0.43],gateCrash:[0.31,0.46],crateBreak:[0.43,0.46],trafficBlast:[0.68,0.54],splashHit:[0.23,0.38],mineHit:[0.26,0.4],oilSlip:[0.33,0.35],iceSlip:[0.26,0.29],electricHit:[0.29,0.43],steamHit:[0.38,0.36],fallingHit:[0.31,0.44],bridgeFall:[0.44,0.43],collapseFall:[0.45,0.43],lavaHit:[0.36,0.43],turretShot:[0.21,0.45],turretLock:[0.23,0.35],shortcutIn:[0.25,0.3],shortcutOut:[0.23,0.3],countTick:[0.13,0.29],raceGo:[0.31,0.39],pauseCue:[0.16,0.26],resumeCue:[0.19,0.28],raceStart:[0.23,0.31],finishPending:[0.26,0.31],shieldEnd:[0.19,0.3],brakeOff:[0.13,0.25]};
function cueWave131(kind,sr=44100){
 const [dur,peak]=cueProfiles131[kind]||cueProfiles131.impact, a=new Float32Array(Math.ceil(sr*dur));let seed=12345+[...kind].reduce((n,c)=>(Math.imul(n,31)+c.charCodeAt(0))>>>0,0),slow=0,mid=0,ph=0,highest=0;
 for(let i=0;i<a.length;i++){const t=i/sr;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const n=seed/2147483648-1;slow+=(n-slow)*Math.min(1,950/sr);mid+=(n-mid)*Math.min(1,6500/sr);const grit=mid-slow,body=slow*3,attack=Math.min(1,t/.0015),tail=Math.min(1,(dur-t)/.022);let v=0;
 const ring=(f,d)=>Math.sin(2*Math.PI*f*t)*Math.exp(-t/d);
 if(kind==='shot'){v=.86*grit*Math.exp(-t/.023)+.45*body*Math.exp(-t/.052)+.25*ring(420,.029)+.20*ring(960,.018);}
 else if(kind==='hit'){v=.54*grit*Math.exp(-t/.032)+.42*ring(730,.055)+.29*ring(1430,.039)+.25*ring(310,.082);}
 else if(kind==='crash'||kind==='obstacle'){const f=kind==='crash'?310:470;v=.63*body*Math.exp(-t/.09)+.65*grit*Math.exp(-t/.065)+.33*ring(f,.105)+.19*ring(f*2.71,.065)+.14*ring(f*4.07,.039);}
 else if(kind==='scrape'){v=.68*grit*Math.exp(-t/.09)*(.6+.4*Math.sin(2*Math.PI*83*t))+.22*ring(620,.09)+.18*body*Math.exp(-t/.10);}
 else if(kind==='mine'||kind==='blast'){const m=kind==='mine';ph+=2*Math.PI*((m?170:128)*Math.exp(-t*5)+65)/sr;v=.54*body*Math.exp(-t/(m?.16:.24))+.64*grit*Math.exp(-t/(m?.065:.09))+.46*Math.sin(ph)*Math.exp(-t/(m?.13:.22))+.22*ring(m?520:350,.13)+.14*ring(870,.045);if(!m&&t>.12)v+=.22*grit*Math.exp(-(t-.12)/.17);}
 else if(kind==='hitIncoming'){v=.65*grit*Math.exp(-t/.042)+.46*ring(230,.095)+.28*ring(1180,.042);}
 else if(kind==='bulletObstacle'||kind==='bulletTraffic'){const metal=kind==='bulletTraffic';v=.62*grit*Math.exp(-t/.025)+.4*ring(metal?1030:510,.065)+.26*ring(metal?2070:790,.033);}
 else if(kind==='trafficCrash'||kind==='woodCrash'||kind==='gateCrash'||kind==='fallingHit'){const f={trafficCrash:190,woodCrash:260,gateCrash:530,fallingHit:145}[kind];v=.75*body*Math.exp(-t/.12)+.56*grit*Math.exp(-t/(kind==='woodCrash'?.035:.075))+.33*ring(f,.12)+.22*ring(f*(kind==='woodCrash'?1.41:3.12),.08);if(kind==='woodCrash'&&t>.045)v+=.5*grit*Math.exp(-(t-.045)/.025);}
 else if(kind==='crateBreak'){v=.75*grit*Math.exp(-t/.08)*(Math.cos(t*180)**2)+.34*ring(220,.10)+.24*body*Math.exp(-t/.15);}
 else if(kind==='trafficBlast'||kind==='mineHit'||kind==='splashHit'||kind==='collapseFall'||kind==='bridgeFall'){const f={trafficBlast:100,mineHit:190,splashHit:280,collapseFall:83,bridgeFall:135}[kind];ph+=2*Math.PI*(f*Math.exp(-t*4)+35)/sr;v=.54*body*Math.exp(-t/.14)+.48*grit*Math.exp(-t/.065)+.43*Math.sin(ph)*Math.exp(-t/.15);if(kind==='bridgeFall')v+=.25*ring(460,.19);if(kind==='collapseFall')v+=.26*grit*Math.exp(-t/.22)*Math.abs(Math.sin(t*48));}
 else if(kind==='oilSlip'||kind==='iceSlip'||kind==='steamHit'||kind==='lavaHit'){const f={oilSlip:320,iceSlip:1100,steamHit:1450,lavaHit:180}[kind];ph+=2*Math.PI*(f*(1+.35*Math.sin(t*17)))/sr;v=.65*grit*Math.exp(-t/.15)+.32*Math.sin(ph)*Math.exp(-t/.14);if(kind==='lavaHit')v+=.42*body*Math.exp(-t/.18);if(kind==='steamHit')v*=Math.min(1,t/.035);}
 else if(kind==='electricHit'){v=.55*grit*Math.exp(-t/.12)*Math.abs(Math.sin(t*310))+.45*ring(1250,.075)+.26*ring(2500,.05);}
 else if(kind==='turretShot'){v=.76*grit*Math.exp(-t/.045)+.65*body*Math.exp(-t/.08)+.36*ring(250,.065);}
 else if(kind==='emptyMine'){v=.4*ring(150,.07)+.3*grit*Math.exp(-t/.025);if(t>.075)v+=.35*Math.sin(2*Math.PI*420*(t-.075))*Math.exp(-(t-.075)/.035);}
 else if(kind==='brakeOff'||kind==='shieldEnd'){ph+=2*Math.PI*(kind==='brakeOff'?420+900*t:1250-3000*t)/sr;v=.38*Math.sin(ph)*Math.exp(-t/.075)+.27*grit*Math.exp(-t/.07);}
 else if(['shortcutIn','shortcutOut','turretLock','countTick','raceGo','pauseCue','resumeCue','raceStart','finishPending'].includes(kind)){const seq={shortcutIn:[392,587],shortcutOut:[587,392],turretLock:[950,950,1250],countTick:[330],raceGo:[660,880,1320],pauseCue:[580,320],resumeCue:[320,580],raceStart:[440,880],finishPending:[740,554,880]}[kind],slot=dur/seq.length,idx=Math.min(seq.length-1,Math.floor(t/slot)),u=t-idx*slot,f=seq[idx];v=(.68*Math.sin(2*Math.PI*f*u)+.2*Math.sin(4*Math.PI*f*u))*Math.min(1,u/.003)*Math.exp(-u/(slot*.45))*Math.min(1,(slot-u)/.01);}
 else if(kind==='water'){v=.72*grit*Math.exp(-t/.13)+.42*body*Math.exp(-t/.18);}
 else if(kind==='deploy'||kind==='empty'||kind==='ricochet'||kind==='shield'||kind==='brake'||kind==='hazard'){const f={deploy:480,empty:220,ricochet:1550,shield:970,brake:340,hazard:570}[kind];v=.43*grit*Math.exp(-t/.048)+.42*ring(f,.09)+.21*ring(f*1.83,.065);if(kind==='shield')v+=.29*ring(1800,.10);if(kind==='hazard')v+=.35*body*Math.exp(-t/.12);}
 else if(kind==='nitroOn'||kind==='nitroOff'){ph+=2*Math.PI*(kind==='nitroOn'?260+2200*t:650-2200*t)/sr;v=(.47*Math.sin(ph)+.36*grit)*Math.exp(-t/.11);}
 else if(kind.startsWith('pickup')||['respawn','lap','finalLap','finishWin','finishRace','ui','select'].includes(kind)){const seq={pickupBullet:[440,660],pickupMine:[330,495],pickupRepair:[440,554,660],pickupBoost:[550,825,1100],respawn:[392,523,784],lap:[523,659,784],finalLap:[659,784,1047],finishWin:[523,659,784,1047],finishRace:[523,659,523],ui:[720],select:[560,840]}[kind];const slot=dur/seq.length,idx=Math.min(seq.length-1,Math.floor(t/slot)),u=t-idx*slot,f=seq[idx];v=(.65*Math.sin(2*Math.PI*f*u)+.22*Math.sin(4*Math.PI*f*u))*Math.min(1,u/.003)*Math.exp(-u/(slot*.48))*Math.min(1,(slot-u)/.009);}

 else{v=.56*grit*Math.exp(-t/.045)+.25*ring(540,.055);}
 a[i]=v*attack*tail;highest=Math.max(highest,Math.abs(a[i]));}
 if(highest)for(let i=0;i<a.length;i++)a[i]*=peak/highest;return a;
}
// V135: prewarm common short sounds one at a time before the green light.
const warmOrder135=['shot','hitIncoming','hit','crash','mine','blast','obstacle','trafficCrash','shield','deploy','nitroOn','pickupBullet','pickupMine','pickupRepair','pickupBoost','raceGo',...Object.keys(cueProfiles131)];
function buffer135(kind){if(!audio)return null;if(cueContext131!==audio){cueContext131=audio;cueBuffers131=new Map();}if(!cueBuffers131.has(kind)){const wave=cueWave131(kind,audio.sampleRate),buf=audio.createBuffer(1,wave.length,audio.sampleRate);buf.getChannelData(0).set(wave);cueBuffers131.set(kind,buf);}return cueBuffers131.get(kind);}
function prewarm135(){if(!audio||audio.state!=='running'||!effectiveMaster335()||!(state==='menu'||state==='race'&&count>0))return false;if(cueContext131!==audio){cueContext131=audio;cueBuffers131=new Map();}const kind=warmOrder135.find(k=>!cueBuffers131.has(k));if(!kind)return false;try{buffer135(kind);return true;}catch{return false;}}
function combatPan63(x,y){if(!player)return 0;let listener=player;if(duo24&&player2&&Math.hypot(x-player2.x,y-player2.y)<Math.hypot(x-player.x,y-player.y))listener=player2;return clamp((x-listener.x)/360,-.85,.85);}
function localCar131(c){return !!c&&(c===player||duo24&&c===player2);}
let lastPreview133=null,feedbackSequence134=0,clickSequence134=0,previewEpoch142=0;
const criticalCombat134=new Set(['blast','mine','hitIncoming','mineHit','splashHit','crash','trafficCrash','woodCrash','gateCrash','obstacle','water','bridgeFall','collapseFall','lavaHit','electricHit','fallingHit']);
const contactCues134=new Set(['scrape','crash','obstacle','trafficCrash','woodCrash','gateCrash']);
window.stopPreview134=()=>{previewEpoch142++;lastPreview133?.stop();lastPreview133=null;};
function cue311(kind,x,y,own=false,power=1,preview=false){
 if(!sound||!effectiveMaster335()||!Audio28.values.combat||(!preview&&state!=='race')||!player||!ensureSound())return false;
 const d=Math.min(Math.hypot(x-player.x,y-player.y),duo24&&player2?Math.hypot(x-player2.x,y-player2.y):Infinity);if(!own&&d>900)return false;
 const near=d<260,priority=preview?5:own?(criticalCombat134.has(kind)?4:3):near?2:1,now=audio.currentTime,key=kind+':'+(own?'local':'remote');
 const gap=preview?0:own?(contactCues134.has(kind)?.085:0):kind==='shot'?.12:.10;
 if(now-(cueLast311[key]??-10)<gap)return false;
 const voice=Audio28.reserve128(kind,priority);if(!voice)return false;if(preview)lastPreview133=voice;cueLast311[key]=now;
 const level=(own?1:.82/(1+d/430))*clamp(power,.25,1),dur=(cueProfiles131[kind]||cueProfiles131.impact)[0];if(!preview&&(own||near))Audio28.duck('combat',dur);
 try{buffer135(kind);
 const src=audio.createBufferSource(),g=audio.createGain(),pan=audio.createStereoPanner?.();src.buffer=cueBuffers131.get(kind);g.gain.value=level;src.connect(g);if(pan){pan.pan.value=combatPan63(x,y)*(own?.55:.85);g.connect(pan);pan.connect(Audio28.destination('combat'));}else g.connect(Audio28.destination('combat'));
 const clean=()=>{src.disconnect();g.disconnect();pan?.disconnect();};voice.add(()=>{try{src.stop()}catch{}clean()});src.onended=()=>{clean();voice.release();};src.start();return true;
 }catch{voice.stop();return false;}
}
// V132: bounded status and UI cues; use warning bus, not combat, and never duck music for clicks.
function feedback132(kind,preview=false){
 if(!cueProfiles131[kind]||!effectiveMaster335()||!Audio28.values.warning||!ensureSound())return false;
 const now=audio.currentTime,ui=kind==='ui'||kind==='select',key='feedback:'+kind;
 if(!preview&&now-(cueLast311[key]??-10)<(ui?.10:['empty','emptyMine'].includes(kind)?.65:.055))return false;
 const voice=Audio28.reserve128(ui?'ui132':'status133:'+kind,preview?5:ui?1:4);if(!voice)return false;if(preview)lastPreview133=voice;cueLast311[key]=now;
 try{buffer135(kind);
 const src=audio.createBufferSource(),g=audio.createGain();src.buffer=cueBuffers131.get(kind);g.gain.value=ui?.36:.72;src.connect(g);g.connect(Audio28.destination('warning'));const clean=()=>{src.disconnect();g.disconnect();};voice.add(()=>{try{src.stop()}catch{}clean()});src.onended=()=>{clean();voice.release()};src.start();feedbackSequence134++;return true;
 }catch{voice.stop();return false;}}
 // Clicks are delegated once; driving buttons have their own physical sound, and mute never clicks.
 document.addEventListener('click',()=>{clickSequence134=feedbackSequence134;},true);
 document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(clickSequence134!==feedbackSequence134||!b||b.disabled||b.id==='sound'||b.id==='start'||b.dataset.preview132||b.closest('.controls')||b.closest('#duoControls'))return;feedback132('ui');});
 document.addEventListener('change',e=>{if(e.target.matches?.('select,input[type=checkbox],input[type=radio],input[type=range]')&&!e.target.matches('#volume,[data-audio],[data-audio54]'))feedback132('select');});
const statusCues133=new Set(["pickupBullet", "pickupMine", "pickupRepair", "pickupBoost", "respawn", "lap", "finalLap", "finishWin", "finishRace", "empty", "emptyMine", "ui", "select", "turretLock", "shortcutIn", "shortcutOut", "countTick", "raceGo", "pauseCue", "resumeCue", "raceStart", "finishPending", "shieldEnd"]);window.previewAudio132=kind=>{if(!cueProfiles131[kind])return false;window.stopPreview134();delete cueLast311['feedback:'+kind];delete cueLast311[kind+':local'];if(statusCues133.has(kind))return feedback132(kind,true);return player?cue311(kind,player.x,player.y,true,1,true):false;};
// V61: load-sensitive motor synthesis, two bounded harmonic layers per car.
const motorProfiles61=[{base:46,range:102,harm:2.01,bright:1.0},{base:60,range:150,harm:2.5,bright:1.25},{base:43,range:115,harm:2,bright:1.05},{base:37,range:94,harm:1.5,bright:.78},{base:51,range:139,harm:2.25,bright:1.18},{base:40,range:100,harm:2,bright:.88}];
function motorTone61(c){const p=motorProfiles61[c?.model]||motorProfiles61[0],v=clamp((c?.v||0)/NITRO_SPEED,0,1),load=clamp(c?.load46||0,-1,1),pitch=c?engineCondition36(c).pitch:1;const hz=(p.base+p.range*Math.pow(v,.82)+Math.max(0,load)*8+(c?.boosting?5:0))*pitch;return {hz,upper:hz*p.harm,filter:(150+v*590+Math.max(0,load)*170)*p.bright,texture:.16+Math.max(0,load)*.12+v*.09};}
// V82: local engines have stable stereo positions; rivals are audible near either listener.
function motorSpatial82(c,p1,p2=null){
 if(!c||!p1)return {level:0,pan:0};
 if(c===p1)return {level:.055,pan:p2?-.28:0};
 if(c===p2)return {level:.055,pan:.28};
 const weight=p=>1/(1+Math.hypot(c.x-p.x,c.y-p.y)/220);
 const pan=p=>clamp((c.x-p.x)/420,-1,1);
 const a=weight(p1);if(!p2)return {level:.0045*a,pan:pan(p1)};
 const b=weight(p2),left=clamp(-.28+pan(p1)*.72,-1,1),right=clamp(.28+pan(p2)*.72,-1,1);
 return {level:.0045*Math.max(a,b),pan:(left*a+right*b)/(a+b)};
}
// V87: perceptual pace and bounded radial Doppler, independent of driving physics.
function motorDoppler87(c,p1,p2=null,pace=1){
 if(!c||!p1||c===p1||c===p2)return 1;
 const v=velocity59(c),factor=clamp(Number.isFinite(pace)?pace:1,.65,2);
 function sample(p){const dx=c.x-p.x,dy=c.y-p.y,d=Math.hypot(dx,dy),w=1/(1+d/220),u=velocity59(p);const radial=d>1?((v.x-u.x)*dx+(v.y-u.y)*dy)/d:0;return {w,radial};}
 const a=sample(p1),b=p2?sample(p2):{w:0,radial:0};
 const closing=-(a.radial*a.w+b.radial*b.w)/(a.w+b.w);
 return clamp(1+closing*factor/2800,.88,1.12);
}
function motorPresentation87(c,p1,p2=null,pace=1){
 const base=motorTone61(c),factor=clamp(Number.isFinite(pace)?pace:1,.65,2),motion=clamp((c?.v||0)/NITRO_SPEED,0,1);
 const pitch=(1+(Math.sqrt(factor)-1)*.42*motion)*motorDoppler87(c,p1,p2,factor);
 return {...base,hz:base.hz*pitch,upper:base.upper*pitch,filter:base.filter*(1+(factor-1)*.17*motion)};
}
function tirePresentation87(c,weather,theme,pace=1){const t=tireTone62(c,weather,theme),f=clamp(Number.isFinite(pace)?pace:1,.65,2);return {level:Math.min(.12,t.level*(1+(f-1)*.13)),hz:clamp(t.hz*(1+(f-1)*.16),200,2600)};}
function weatherAudio87(info){const profiles={clear:[0,480],fog:[.12,480],wind:[.48,600],rain:[.45,1450],heavyRain:[.65,1750],storm:[.72,1750],snow:[.28,520],dust:[.55,680]};const a=profiles[info.old]||profiles.clear,b=profiles[info.mode]||profiles.clear,f=clamp(info.blend??1,0,1);return {level:mix(a[0],b[0],f),hz:mix(a[1],b[1],f)};}
// V110: acoustic exposure follows both local listeners; no shared simulation RNG.
function acousticRoom110(p1,p2=null){const a=p1?shelter109(p1.x,p1.y):0;return p2?(a+shelter109(p2.x,p2.y))*.5:a;}
function weatherRoom110(info,room){const w=weatherAudio87(info),s=clamp(room||0,0,1);return {level:w.level*(1-.84*s),hz:mix(w.hz,Math.min(w.hz,650),s)};}
function tireRoom110(c,w,theme,pace){if(!c||c.dead>0||c.finished||airHeight106(c)>.08)return {level:0,hz:400};const t=tireSurface91(c,localWeather109(w,c.x,c.y),theme,pace),r=roughAt107(c.x,c.y),v=clamp((c.v||0)/NITRO_SPEED,0,1);return {level:clamp(t.level+r*v*.035,0,.12),hz:clamp(t.hz+r*v*220,200,2600)};}
function motorAudio(){if(!audio||!soundBus)return;let now=audio.currentTime,playing=sound&&!document.hidden&&state==='race'&&count<=0;while(motors.length<6){let o=audio.createOscillator(),upper=audio.createOscillator(),mixGain=audio.createGain(),g=audio.createGain(),f=audio.createBiquadFilter(),pan=audio.createStereoPanner?audio.createStereoPanner():null;o.type='sawtooth';upper.type='triangle';f.type='lowpass';f.frequency.value=180;g.gain.value=0;mixGain.gain.value=.16;o.connect(f);upper.connect(mixGain);mixGain.connect(f);f.connect(g);if(pan){g.connect(pan);pan.connect(Audio28.destination('engine'))}else g.connect(Audio28.destination('engine'));o.start();upper.start();motors.push({o,upper,mixGain,g,f,pan})}for(let i=0;i<6;i++){let m=motors[i],c=cars[i],spatial=motorSpatial82(c,player,duo24?player2:null),level=!playing||!c||c.dead>0||c.finished?0:spatial.level,tone=motorPresentation87(c,player,duo24?player2:null,paceFactor79());m.g.gain.setTargetAtTime(level,now,.10);m.o.frequency.setTargetAtTime(tone.hz,now,.09);m.upper.frequency.setTargetAtTime(tone.upper,now,.09);m.mixGain.gain.setTargetAtTime(tone.texture,now,.10);m.f.frequency.setTargetAtTime(tone.filter,now,.09);if(m.pan)m.pan.pan.setTargetAtTime(spatial.pan,now,.1)}}
// V62: bounded tire/road sound, reuses at most two looping sources and respects Environment mixer.
let tireNodes62=[],tireContext62=null;
function tireTone62(c,weather,theme){if(!c||c.dead>0||c.finished)return {level:0,hz:400};const v=clamp((c.v||0)/NITRO_SPEED,0,1),slip=clamp(Math.abs(c.slip45||0)*7,0,1),brake=clamp(-(c.load46||0),0,1),wet=['rain','heavyRain','storm'].includes(weather),snow=theme==='snow'||weather==='snow',dust=theme==='canyon'||theme==='volcano'||weather==='dust';const motion=clamp((v-.12)/.88,0,1);return {level:motion*clamp(.012+slip*.075+brake*.037+(wet?.028:snow||dust?.020:0),0,.12),hz:clamp((wet?750:snow?440:dust?550:1050)+v*800+slip*650,200,2600)};}
function tireSurface91(c,w,theme,pace){
 const dry=tirePresentation87(c,'clear',theme,pace);if(!w.wet&&!w.snow&&!w.dust)return dry;const wet=tirePresentation87(c,'rain',theme,pace),snow=tirePresentation87(c,'snow',theme,pace),dust=tirePresentation87(c,'dust',theme,pace);
 const f=clamp(w.wet||0,0,1),n=clamp(w.snow||0,0,1),d=clamp(w.dust||0,0,1);
 let level=mix(dry.level,dust.level,d),hz=mix(dry.hz,dust.hz,d);level=mix(level,snow.level,n);hz=mix(hz,snow.hz,n);
 return {level:mix(level,wet.level,f),hz:mix(hz,wet.hz,f)};
}
function tireAudio62(){if(!audio||!soundBus||typeof audio.createBufferSource!=='function')return;const now=audio.currentTime,playing=sound&&!document.hidden&&state==='race'&&count<=0;if(tireContext62!==audio){tireContext62=audio;tireNodes62=[];}const listeners=duo24?2:1;try{if(playing&&tireNodes62.length<listeners){const buf=audio.createBuffer(1,Math.floor(audio.sampleRate*.8),audio.sampleRate),data=buf.getChannelData(0);let seed=74821,prev=0;for(let i=0;i<data.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;prev=.25*prev+.75*(seed/2147483648-1);data[i]=prev;}while(tireNodes62.length<listeners){const src=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain(),pan=audio.createStereoPanner?audio.createStereoPanner():null;src.buffer=buf;src.loop=true;f.type='bandpass';f.Q.value=.85;g.gain.value=0;src.connect(f);f.connect(g);if(pan){g.connect(pan);pan.connect(Audio28.destination('environment'));}else g.connect(Audio28.destination('environment'));src.start();tireNodes62.push({src,f,g,pan});}}
 for(let i=0;i<tireNodes62.length;i++){const n=tireNodes62[i],c=i===0?player:player2,t=tireRoom110(c,Weather28.info(elapsed),activeLayout,paceFactor79());n.g.gain.setTargetAtTime(playing&&i<listeners?t.level*.85:0,now,.055);n.f.frequency.setTargetAtTime(t.hz,now,.075);if(n.pan)n.pan.pan.setTargetAtTime(duo24?(i===0?-.28:.28):0,now,.1);}}catch{}}
function beep(freq=200,dur=.12,type='triangle',gain=.05,group='warning'){if(!effectiveMaster335()||Audio28.values[group]===0||!ensureSound())return;const voice=Audio28.reserve128(group,2);if(!voice)return;if(state==='race')Audio28.duck(group,dur);try{let o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(freq,audio.currentTime);o.frequency.exponentialRampToValueAtTime(Math.max(40,freq*.55),audio.currentTime+dur);g.gain.setValueAtTime(gain,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+dur);o.connect(g);g.connect(Audio28.destination(group));o.start();o.stop(audio.currentTime+dur);voice.add(()=>{try{o.stop()}catch{}o.disconnect();g.disconnect()});o.onended=()=>{o.disconnect();g.disconnect();voice.release()}}catch{voice.stop()}}
// V130: retire race audio before scene/state changes, including hidden tabs.
function quietenScene130(){window.stopGamepadRumble161?.();window.stopPreview134?.();Audio28.resetScene130();cueLast311={};if(!audio)return;const now=audio.currentTime;for(const n of [...motors,...tireNodes62]){n.g.gain.cancelScheduledValues?.(now);n.g.gain.setTargetAtTime(0,now,.012);}}
let hudClock=0,visualTime=0, trails=[],smoke=[],rings=[],impactBursts21=[];
function impact21(x,y,a,power){if(impactBursts21.length>=26)return;impactBursts21.push({x,y,a,power,life:.32,max:.32,blast:false});}
function blast21(x,y,power,kind='blast',own=false){cue311(kind,x,y,own);if(impactBursts21.length>=26)impactBursts21.shift();impactBursts21.push({x,y,a:0,power,life:1.25,max:1.25,blast:true});for(let j=0;j<9&&smoke.length<150;j++){let a=j*2.399;smoke.push({x:x+Math.cos(a)*8,y:y+Math.sin(a)*8,vx:Math.cos(a)*28,vy:Math.sin(a)*22-11,life:1.5+(j%3)*.25,max:1.5+(j%3)*.25,r:7+j%3*3,damage36:j%3===0?3:2,seed113:j+Math.floor(x+y)})}}
// Layered deterministic smoke/fire sprites: no runtime gradients or random draws.
const plume113=(()=>{const out=[];for(let dark=0;dark<2;dark++){const row=[];for(let n=0;n<4;n++){const v=document.createElement('canvas');v.width=v.height=96;const c=v.getContext('2d');for(let j=0;j<13;j++){const a=j*2.399+n*1.73,dist=j===0?0:8+13*(.5+.5*Math.sin(j*4.7+n)),x=48+Math.cos(a)*dist,y=48+Math.sin(a)*dist,r=17+6*(.5+.5*Math.cos(j*2.1+n));const g=c.createRadialGradient(x-3,y-4,1,x,y,r);g.addColorStop(0,dark?'#82756aaa':'#c6ccd0a0');g.addColorStop(.27,dark?'#60595198':'#9ca7ad90');g.addColorStop(.58,dark?'#393a3b68':'#6a788068');g.addColorStop(1,'#353f4600');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}row.push(v);}out.push(row);}return out;})();
function drawSmoke113(c,f,alpha,low){const p=smokePose69(f,alpha),age=p.age,r=p.radius*(1+age*(f.damage36===3?1.15:.7)),dark=f.damage36===3?1:0,seed=Math.abs(Math.floor((f.seed113??0)))%4;const inherited=c.globalAlpha;c.save();c.globalAlpha=inherited*(dark?.76:.62)*Math.pow(1-age,1.35)*Math.min(1,.45+age*5);c.translate(p.x,p.y);if(!low)c.rotate((seed-1.5)*.72+age*.6);c.drawImage(plume113[dark][seed],-r*1.65,-r*1.65,r*3.3,r*3.3);c.restore();}
function blastLayers113(c,k,power,low){const a=clamp(k,0,1),p=clamp(power,.1,3),flash=Math.max(0,1-a*4),inherited=c.globalAlpha;if(flash<=0)return;const n=low?3:6;c.save();for(let j=0;j<n;j++){const angle=j*2.399,dist=p*(4+a*95)*(j===0?0:1),r=p*(11+a*55)*(j===0?1.25:1+.18*Math.cos(j*2));c.globalAlpha=inherited*flash*(j===0?.95:.66);c.drawImage(fireballV12,Math.cos(angle)*dist-r,Math.sin(angle)*dist-r,r*2,r*2);}c.restore();}
const blastGlow118=(()=>{const v=document.createElement('canvas');v.width=v.height=192;const g=v.getContext('2d'),r=g.createRadialGradient(96,96,0,96,96,96);r.addColorStop(0,'#fff3b9e0');r.addColorStop(.18,'#ffd48bb0');r.addColorStop(.42,'#ff9a485e');r.addColorStop(.72,'#e65c241c');r.addColorStop(1,'#e65c2400');g.fillStyle=r;g.fillRect(0,0,192,192);return v;})();
function blastLightPose118(e,alpha,mood){const k=clamp(1-effectLife71(e,alpha)/e.max,0,1),flash=Math.max(0,1-k*3.6);return {radius:clamp(e.power,.1,3)*(85+95*k),opacity:flash*flash*(mood==='night'?.72:mood==='gold'?.45:.25)};}
function blastBodyPose120(x,y,a,bursts,alpha,mood,steps=8){let best=null;for(const e of bursts){if(!e.blast)continue;const p=blastLightPose118(e,alpha,mood);if(p.opacity<.008)continue;const dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy);if(d>=p.radius)continue;const strength=p.opacity*(1-d/p.radius)**2*.95;if(strength<=.008||best&&strength<=best.strength)continue;const phase=((Math.atan2(dy,dx)-a)%TAU+TAU)%TAU*steps/TAU;best={strength,i:Math.floor(phase)%steps,t:phase-Math.floor(phase)};}return best;}
function drawBlastBody120(g,car,style,traffic=false,low=false,alpha=1){if(low||!impactBursts21.length)return;const p=blastBodyPose120(car.x,car.y,car.renderA??car.a,impactBursts21,alpha,$('lighting').value,traffic?4:8);if(!p)return;const masks=traffic?trafficGlintArt98(style):material62.masks.gold[style];if(!masks)return;const w=traffic?108:64,h=traffic?72:40;g.save();const a=g.globalAlpha;g.globalAlpha=a*p.strength*(1-p.t);g.drawImage(masks[p.i],-w/2,-h/2,w,h);if(p.t>.001){g.globalAlpha=a*p.strength*p.t;g.drawImage(masks[(p.i+1)%masks.length],-w/2,-h/2,w,h);}g.restore();}
function drawBlastGround118(g,bursts,alpha,low,mood){g.save();const inherited=g.globalAlpha;g.globalCompositeOperation='screen';for(const e of bursts){if(!e.blast)continue;const p=blastLightPose118(e,alpha,mood);if(p.opacity<.008)continue;g.globalAlpha=inherited*p.opacity*(low?.72:1);g.drawImage(blastGlow118,e.x-p.radius,e.y-p.radius,p.radius*2,p.radius*2);}g.restore();}
function drawImpact21(low,alpha=1){for(const e of impactBursts21){const k=clamp(1-effectLife71(e,alpha)/e.max,0,1),power=e.power;ctx.save();ctx.translate(e.x,e.y);if(e.blast){const flash=Math.max(0,1-k*4),r=power*(17+66*Math.min(1,k*2));if(flash>0)blastLayers113(ctx,k,power,low);const shock=Math.max(0,1-k*2.1);if(shock>0){ctx.globalAlpha=shock*.72;ctx.strokeStyle='#ffe1ad';ctx.lineWidth=1+shock*2;ctx.beginPath();ctx.arc(0,0,power*(17+105*k),0,TAU);ctx.stroke();}}else{const r=power*(10+26*k);ctx.globalAlpha=(1-k)*.8;ctx.drawImage(fireballV12,-r,-r,r*2,r*2);ctx.rotate(e.a);for(let j=0;j<(low?4:8);j++){const a=Math.PI+(j-3.5)*.30,d=r*(.6+k*1.5);line(ctx,[[Math.cos(a)*d*.45,Math.sin(a)*d*.45],[Math.cos(a)*d,Math.sin(a)*d]],j%2?'#ffb95d':'#fff4ca',1.2);}}ctx.restore();}}
// V71: interpolate transient effects without mutating simulation coordinates.
function effectLife71(f,alpha){return mix(f.pl71??f.life,f.life,clamp(alpha,0,1));}
function snapshotEffects71(){for(const f of fx){f.px71=f.x;f.py71=f.y;f.pz71=f.z||0;f.pa71=f.angle||0;f.pl71=f.life;}for(const f of rings)f.pl71=f.life;for(const f of impactBursts21)f.pl71=f.life;}
// V123: cosmetic fragments with one contact impulse per landing, then ground friction.
function stepFragment123(f,dt,w){
 f.life-=dt;
 const wet=clamp(w?.wet||0,0,1),groundDrag=f.chip?mix(6.5,3.4,wet):8;
 const advance=(t,ground)=>{if(t<=0)return;const k=ground?groundDrag:f.chip?1.8:2.45,decay=Math.exp(-k*t),travel=(1-decay)/k;f.x+=f.vx*travel;f.y+=f.vy*travel;f.vx*=decay;f.vy*=decay;if(Number.isFinite(f.angle)){f.angle+=f.spin*(ground?(1-Math.exp(-7*t))/7:t);if(ground)f.spin*=Math.exp(-7*t);}};
 if(!Number.isFinite(f.z)){advance(dt,false);return;}
 if(f.rest123){advance(dt,true);return;}
 const z=Math.max(0,f.z),v=f.vz||0,hit=(v+Math.sqrt(v*v+300*z))/150;
 if(hit>dt){advance(dt,false);f.z=Math.max(0,z+v*dt-75*dt*dt);f.vz=v-150*dt;return;}
 advance(hit,false);const impact=Math.max(0,150*hit-v);f.z=0;f.vx*=f.chip?mix(.67,.82,wet):.48;f.vy*=f.chip?mix(.67,.82,wet):.48;f.bounces123=(f.bounces123||0)+1;
 f.vz=f.chip&&impact>22&&f.bounces123<3?impact*mix(.30,.20,wet):0;
 const left=dt-hit;
 if(f.vz>0&&left<2*f.vz/150){advance(left,false);f.z=Math.max(0,f.vz*left-75*left*left);f.vz-=150*left;}
 else {f.vz=0;f.rest123=true;advance(left,true);}
}
// V185: three beveled metal fragment shapes, cached once (two detail tiers).
const fragmentAtlas185=Array.from({length:2},(_,low)=>Array.from({length:3},(_,shape)=>{const v=document.createElement('canvas');v.width=64;v.height=48;const g=v.getContext('2d');g.translate(32,24);g.scale(24,24);const pts=shape===0?[[-1,-.45],[1,-.7],[.65,.6],[-.7,.4]]:shape===1?[[-1,-.2],[.48,-.83],[.85,.35],[-.32,.66]]:[[-1,-.52],[.92,-.33],[.35,.72]];poly(g,pts,grad(g,-.8,-.7,.8,.6,[[0,'#aab8bc'],[.35,'#5e6b72'],[1,'#25323a']]));g.strokeStyle='#b7bebc';g.lineWidth=.045;g.stroke();if(!low){poly(g,[pts[0],pts[1],[0,0]],'#a7b3b6');line(g,[pts[0],pts[1]],'#e9e0ca',.06);line(g,[[0,0],pts[2]],'#202a31',.055);line(g,[[pts[0][0]*.6,pts[0][1]*.6],[pts[2][0]*.35,pts[2][1]*.35]],'#d2d5c5',.025);}return v;}));
function drawParticle59(c,f,low,alpha=1){const t=clamp(alpha,0,1),a=clamp(effectLife71(f,t)/f.max,0,1),px=mix(f.px71??f.x,f.x,t),py=mix(f.py71??f.y,f.y,t),z=mix(f.pz71??(f.z||0),f.z||0,t),y=py-z*.65; c.save();const inherited=c.globalAlpha;if(f.col==='#a5e4ee'){c.globalAlpha=inherited*a*.85;line(c,[[px-f.vx*.025,y-f.vy*.025],[px,y]],'#bcebf1',Math.max(.8,f.r*.6));ellipse(c,px,y,f.r*.55,f.r*.42,'#e1faff');c.restore();return;}if(f.chip){if(!low&&z>2){c.globalAlpha=inherited*a*.3;ellipse(c,px,py,f.r*1.3,f.r*.55,'#101a20');}c.globalAlpha=inherited*a;c.translate(px,y);c.rotate(mix(f.pa71??(f.angle||0),f.angle||0,t));const r=f.r,shape=Math.floor(r*17)%3;
c.drawImage(fragmentAtlas185[low?1:0][shape],-r*4/3,-r,r*8/3,r*2);}else{if(!low&&a>.35){const r=f.r*(2+a*2);c.globalAlpha=inherited*a*.35;c.drawImage(glowSprite,px-r,y-r,r*2,r*2);}c.globalAlpha=inherited*a*.8;line(c,[[px-f.vx*.028,y-f.vy*.028],[px,y]],a>.55?'#ffd697':f.col,Math.max(1,f.r*.65));c.globalAlpha=inherited*a;ellipse(c,px,y,f.r*.45,f.r*.45,a>.65?'#fff6d4':f.col);}c.restore();}
function notify(t){$('toast').textContent=t;$('toast').classList.add('show');toastTime=2}function particles(x,y,col,n=12,power=100){for(let i=0;i<n&&fx.length<500;i++){let a=rand(0,TAU),v=rand(10,power);const life=rand(.18,.6),r=rand(1.5,4),chip=i%4===0&&power>=100;fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life,max:life,col,r,chip,z:1,vz:chip?38+v*.20:12+v*.12,angle:a,spin:(i%2?1:-1)*(5+i%4)})}}
const ROLE18={
 balanced:{name:tr28('s39'),pursuit:1,range:1,delay:1,mine:1,boost:1,supply:1},
 attack:{name:tr28('s40'),pursuit:1.16,range:1.12,delay:.80,mine:1,boost:1.05,supply:1.12},
 defend:{name:tr28('s41'),pursuit:.80,range:.90,delay:1.10,mine:2.4,boost:.9,supply:1.12},
 pass:{name:tr28('s42'),pursuit:.60,range:.95,delay:1.06,mine:.65,boost:1.8,supply:.88},
 collect:{name:tr28('s43'),pursuit:.86,range:1,delay:.98,mine:1.05,boost:1,supply:1.45},
 revenge:{name:tr28('s44'),pursuit:1,range:1.02,delay:.95,mine:1.15,boost:1.15,supply:1.1}
};
function roleFor18(model,chosen){if(model===chosen)return 'balanced';return ['attack','defend','pass','collect','revenge'][model-(model>chosen?1:0)]}
function profile18(c){return ROLE18[c.role]||ROLE18.balanced}
// V39: distinct preferences, never alter the shared powertrain, HP or ammunition.
const ROLE39={balanced:{repair:50,pass:1,boost:1,fire:1},attack:{repair:50,pass:.8,boost:1,fire:1},defend:{repair:50,pass:.95,boost:.9,fire:.85},pass:{repair:50,pass:1.55,boost:1.25,fire:.72},collect:{repair:72,pass:.95,boost:.85,fire:.65},revenge:{repair:50,pass:1,boost:1,fire:1}};
function policy39(c){return ROLE39[c.role]||ROLE39.balanced;}
function assignRoles39(list,humans,random=Math.random){let deck=Object.keys(ROLE39);for(let i=deck.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}for(let c of list)c.role=humans.includes(c)?'balanced':deck.pop();}
function strategy39(c,base){const p=policy39(c);if((c.hp<=p.repair&&c.role==='collect')||c.hp<35)return 'recover';if(c.role==='pass')return 'race';if(c.role==='attack'&&c.bullets>=3&&base.rank>1&&base.lead<450)return 'combat';if(c.role==='defend'&&base.rank<=3)return 'defend';if(c.role==='revenge'&&c.bullets>=3&&c.revengeUntil>elapsed&&cars.some(o=>o!==c&&o.id===c.revengeId&&!o.finished&&o.dead<=0&&!(o.inv>0)&&Math.hypot(c.x-o.x,c.y-o.y)<360))return 'combat';return base.mode;}
// V40: race-phase adaptation, without performance or resource bonuses.
function racePhase40(c){const f=clamp(c.progress/Math.max(1,len*laps),0,1);return f>=1-1/laps?'final':f<.25?'opening':'middle';}
function strategy40(c,base){const usual=strategy39(c,base),phase=racePhase40(c);if(usual==='recover')return usual;
 if(phase==='final'){if(base.rank===1)return 'defend';if(base.lead>220||c.role==='pass')return 'race';if(base.rank===2&&c.bullets>=3&&base.lead<150&&c.role==='attack')return 'combat';return 'race';}
 if(phase==='opening'&&c.role!=='attack'&&c.role!=='revenge'&&usual==='combat')return 'race';
 if(base.rank>=4&&base.lead>350&&c.hp>=35)return 'race';return usual;}
function conserveLead40(c){if(racePhase40(c)!=='final')return false;const rivals=cars.filter(o=>o!==c&&!o.finished);return rivals.length>0&&rivals.every(o=>c.progress-o.progress>170);}
function firePreference39(c,enemy){if(!enemy)return false;const p=policy39(c);if(p.fire===1)return true;const close=enemy.d<125;const retaliate=c.revengeUntil>elapsed&&enemy.o.id===c.revengeId;if(c.role==='collect'&&c.hp<=p.repair)return close||retaliate&&enemy.d<210;return close||retaliate||enemy.d<260*p.fire;}
function boostThreshold39(c,mode,passing,escaping){const base=passing||escaping?22:mode==='race'||c.role==='pass'?28:mode==='defend'?48:40;return Math.max(16,base/policy39(c).boost);}

let duo24=false,duoFirst24=null,player2=null;
const PACE79=Object.freeze([1,1.125,1.25,1.5,1.75,2,2.125,2.25]);
function paceLevel79(v){const n=Number(v);return Number.isInteger(n)?Math.max(1,Math.min(8,n)):1;}
let racePace79=1;
// V240: single-player always uses hold-to-drive. Random is the default for each new session.
function menuCar240(){const v=$('car').value;return /^[0-5]$/.test(v)?Number(v):null;}
function pickCar240(){return menuCar240()??Math.floor(Math.random()*colors.length);}
function previewCar240(){return menuCar240()??0;}
// The selected drivetrain is fixed for a race; preview follows the menu.
function manualDrive198(){return !duo24;}
function syncDrive198(){const manual=manualDrive198();$('arena').classList.toggle('manual-drive198',manual);$('driveAccel198').hidden=true;$('touchStick231').hidden=!manual;window.syncPadDrive198?.();window.layoutTouch198?.();}


const thunderClock97=createThunder97();
function raceThunder97(){
 if(state!=='race'||count>0){Audio28.stopThunder97();return;}
 const enabled=!!audio&&audio.state==='running'&&effectiveMaster335()>0&&Audio28.values.environment>0;
 if(!enabled){thunderClock97.advance(elapsed,null,[],false);Audio28.stopThunder97();return;}
 const listeners=[player,...(duo24?[player2]:[])].filter(Boolean).map(c=>({x:clamp(c.x/W,0,1),y:clamp(c.y/H,0,1)}));
 for(const cue of thunderClock97.advance(elapsed,t=>Weather28.info(t),listeners,enabled))Audio28.thunder97({...cue,level:cue.level*(1-.72*acousticRoom110(player,duo24?player2:null))});
}
function paceFactor79(phase=state,remaining=count){return phase==='race'&&remaining<=0?PACE79[racePace79-1]:1;}
function setup(isDemo=false,preview=false,two=false){if(!preview)Audio28.stopPlayback138();resetCadence142();perfFramesV12=perfSumV12=slowWindowsV12=fastWindowsV12=0;quietenScene130();thunderClock97.reset();racePace79=paceLevel79($('racePace').value);duo24=!!two&&!isDemo&&!preview;duoFirst24=null;player2=null;window.resetDuoPads24?.();demo=isDemo;laps=[2,4,6,8].includes(+$('lapChoice').value)?+$('lapChoice').value:6;diff=$('difficulty').value;rebuildScene();createBarriers();createTraffic27();cars=[];shots=[];mines=[];fx=[];SurfaceFX45.reset();Spray53.reset();trails=[];smoke=[];rings=[];impactBursts21=[];items=[];elapsed=0;hudClock=0;finishCount=0;champFinishAt=null;let chosen=preview?previewCar240():(champ?.car??pickCar240()),order=[chosen,...colors.map((_,i)=>i).filter(i=>i!==chosen).sort(()=>Math.random()-.5)];let slots=[0,1,2,3,4,5];if(!preview){for(let i=slots.length-1;i>0;i--){let j=Math.floor(rand(0,i+1));[slots[i],slots[j]]=[slots[j],slots[i]]}}for(let i=0;i<6;i++){let slot=slots[i],s=preview?-36-slot*110:-36-Math.floor(slot/3)*96,p=point(s),lane=preview?0:(slot%3-1)*125;cars.push({id:i,model:order[i],turn:0,color:colors[order[i]],name:names[order[i]],x:p.x-Math.sin(p.a)*lane,y:p.y+Math.cos(p.a)*lane,a:p.a,s:((s%len)+len)%len,progress:s,v:0,hp:MAX_HP,nitro:100,ammo:START_MINES,bullets:START_BULLETS,dead:0,deathX:0,deathY:0,emptyWarn:0,deaths:0,fire:rand(.2,1.7),mineCD:0,hit:0,inv:0,stun:0,boosting:false,finished:0,stats21:{shots:0,hits:0,kills:0,mineKills:0,damage:0,nitro:0,dodges:0},role:roleFor18(order[i],chosen),revengeId:-1,revengeUntil:0,tactic18:'race',lane:lane,laneGoal:rand(-155,155),change:rand(.5,2)})}player=cars[0];if(duo24){player2=cars[1];player2.role="balanced";}assignRoles39(cars,isDemo?[]:duo24?[player,player2]:[player]);const specialists101=cars.filter(c=>c!==player&&c!==player2).slice(0,2);for(const c of cars)c.elite101=specialists101.includes(c);$("duoHud").hidden=!duo24;$("arena").classList.toggle("duo24",duo24);for(let i=0;i<24;i++){let s=(i+.65)*len/24,p=point(s),off=[-155,-78,0,78,155,0][i%6];items.push({x:p.x-Math.sin(p.a)*off,y:p.y+Math.cos(p.a)*off,s,lane:off,type:'bullet',cd:0});if(i%2===0){let ss=s+65,q=point(ss),lane=-off||95;items.push({x:q.x-Math.sin(q.a)*lane,y:q.y+Math.cos(q.a)*lane,s:ss,lane,type:['repair','boost','mine'][i/2%3],cd:0})}}for(let item of items)itemSafe25(item);count=3;state=preview?'menu':'race';$('menu').hidden=!preview;$('dialog').hidden=true;$('hud').hidden=preview;$('controls').hidden=preview||demo||duo24;$('countdown').textContent='';$('respawn').hidden=true;$('toast').classList.remove('show');clearKeys();syncDrive198();hud();acc=0;last=performance.now()}
// V72: retain independent physical key identities, including aliases for the same action.
// V127: preserve number-row bindings while holding Shift for Nitro.
function eventKey127(e){return Keyboard126.norm(e.key)||((e.shiftKey&&/^Digit[0-9]$/.test(e.code||''))?e.code.slice(-1):null);}
function keyAction72(e){if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return null;return Keyboard126.action(eventKey127(e));}
function keyIdentity72(e){return e.code&&e.code!=='Unidentified'?e.code:String(e.key||'').toLowerCase();}
function keyboardPress72(e){const k=keyAction72(e);if(!k||k==='pause'||state!=='race'||duo24||window.settings54?.isOpen())return false;if(!player||player.dead>0||player.finished){e.preventDefault();return false;}e.preventDefault();const id=keyIdentity72(e);if(e.repeat||physicalKeys72.has(id))return true;const was=!!keys[k];physicalKeys72.set(id,k);keys[k]=true;if(!was&&count<=0&&!demo){if(k==='mine')drop(player);if(k==='fire')fire(player);}return true;}
function keyboardRelease72(e){const id=keyIdentity72(e),k=physicalKeys72.get(id);if(!k)return;physicalKeys72.delete(id);keys[k]=[...physicalKeys72.values()].includes(k);}
function held(k){if(k==='brake')return false;return !!keys[k]||!!window.mobileHeld?.(k)||!!window.gamepadHeld?.(k)}function clearKeys(){physicalKeys72.clear();for(let k in keys)keys[k]=false;window.clearMobileInput?.();window.clearGamepadInput?.();window.clearDuoInput24?.();document.querySelectorAll('.controls button').forEach(b=>b.classList.remove('active'))}function weaponLocked178(c){return c.stun>0||c.stop35>0||c.weaponStagger35>.23;}function fire(c){if(c.fire>0||c.finished||c.dead>0||weaponLocked178(c))return;if(c.bullets<=0){if(c===player&&!demo&&c.emptyWarn<=0){notify(tr28('s45'));c.emptyWarn=2;feedback132('empty')}return}c.bullets--;c.stats21.shots++;if(c===player&&!demo)c.shots19=(c.shots19||0)+1;c.fire=(c===player||duo24&&c===player2)&&!demo?.30:Math.max(.30,rand(...AI17[diff].cooldown)*profile18(c).delay*(c.role==='revenge'&&c.revengeUntil>elapsed?.84:1));let x=c.x+Math.cos(c.a)*CAR_MUZZLE41,y=c.y+Math.sin(c.a)*CAR_MUZZLE41;shots.push({x,y,px:x,py:y,originX78:x,originY78:y,vx:Math.cos(c.a)*bulletSpeed43(c),vy:Math.sin(c.a)*bulletSpeed43(c),owner:c,life:BULLET_LIFE43,...shotLaunch104(c,x,y,bulletSpeed43(c))});particles(x,y,'#ffd27b',4,70);cue311('shot',x,y,c===player||duo24&&c===player2);if(c===player||duo24&&c===player2){if(c===player&&!demo)window.gamepadRumble?.(55,.13,.30)}}// V194: moving bridge sections and collapsed road no longer support ground items.
function gapOpen194(s,lane,t=elapsed){return !!(activeZone26(s,lane,'drawbridge',t)||activeZone26(s,lane,'collapse',t));}
function mineGap194(m){if(!dynamic26.some(z=>z.type==='drawbridge'||z.type==='collapse'))return false;let p=m.ground194;if(!p||p.track!==segments||p.x!==m.x||p.y!==m.y){const q=nearest(m.x,m.y);p=m.ground194={track:segments,x:m.x,y:m.y,s:q.s,lane:lateral25(m,q),main:q.d<=road/2};}return p.main&&gapOpen194(p.s,p.lane);}
function mineSurface176(x,y){const p=nearest(x,y),b=bridgeAt25(p.s);if(p.d<=road/2&&(!b||Math.abs(lateral25({x,y},p))<=b.width/2)&&!zoneAt25(p.s,lateral25({x,y},p),'lava')&&!gapOpen194(p.s,lateral25({x,y},p)))return true;if(p.d<=road/2&&gapOpen194(p.s,lateral25({x,y},p)))return false;if(!shortcut27)return false;const q=branchNearest27(x,y);return q.d<=shortcut27.width/2-3*branchPinch101(q.u);}
function drop(c){if(c.mineCD>0||c.finished||c.dead>0||weaponLocked178(c))return;if(c.ammo<=0){if(localCar131(c)&&!demo)feedback132('emptyMine');return;}const x=c.x-Math.cos(c.a)*CAR_MINE41,y=c.y-Math.sin(c.a)*CAR_MINE41;if(!mineSurface176(x,y)||obstacles.some(o=>Math.hypot(o.x-x,o.y-y)<o.r+13)||mines.some(m=>m.life>0&&Math.hypot(m.x-x,m.y-y)<26))return;c.mineCD=.9;c.ammo--;mines.push({x,y,owner:c,age:0,life:12});cue311('deploy',c.x,c.y,localCar131(c));if(c===player||duo24&&c===player2){if(c===player&&!demo)window.gamepadRumble?.(80,.20,.35)}}function damage(c,amount,source,weapon,angle){if(c.finished||c.dead>0)return 0;if(c.inv>0){if(weapon==='bullet'||weapon==='mine')cue311('shield',c.x,c.y,localCar131(c)||localCar131(source));return 0;}const oldHP=c.hp,impact112=impactPoint112(c,angle);if(source&&source!==c){c.revengeId=source.id;c.revengeUntil=elapsed+12}c.hp=Math.max(0,c.hp-amount);const actual=oldHP-c.hp;recordDamage63(c,actual,angle);if(source&&source!==c&&source.stats21){source.stats21.damage+=actual;if(weapon==='bullet'&&actual>0)source.stats21.hits++;if(c.hp===0&&oldHP>0){source.stats21.kills++;if(weapon==='mine')source.stats21.mineKills++;}}if(actual>0&&c.hp>0&&(weapon==='bullet'||weapon==='mine'))weaponImpact35(c,weapon,source,angle,actual);c.hit=.23;if(!c.fall117)particles(impact112.x,impact112.y,'#ffc06f',9,100);if(actual>0&&weapon==='bullet')cue311(localCar131(c)?'hitIncoming':'hit',impact112.x,impact112.y,localCar131(c)||localCar131(source));if(actual>0&&weapon==='splash')cue311('splashHit',c.x,c.y,localCar131(c));if(actual>0&&weapon==='mine')cue311('mineHit',c.x,c.y,localCar131(c));if(c===player||duo24&&c===player2){if(actual>0&&!weapon&&c.hp>0)cue311('impact',c.x,c.y,true);if(c===player&&!demo&&actual>0){const h=c.hp<=0?[450,1,1]:weapon==='mine'?[260,.86,.70]:weapon==='splash'?[190,.64,.46]:weapon==='bullet'?[125,.28,.78]:[140,.55,.45];window.gamepadRumble?.(...h)}};if(c.hp<=0){rememberShortcutDeath121(c);c.dead=RESPAWN_SECONDS;if(!c.fall117){blast21(c.x,c.y,1,'blast',localCar131(c)||localCar131(source));rings.push({x:c.x,y:c.y,life:.85,max:.85});}c.deaths++;c.deathX=c.x;c.deathY=c.y;c.deathA35=c.a;c.crashTime37=0;c.crashYaw37=0;c.slip45=0;c.gripMemory91=undefined;c.contact105=1;c.snowCoat94=c.prevSnowCoat94=0;resetSurfaceCoat95(c);c.heading45=c.a;c.load46=0;c.grade104=0;resetAir106(c);resetRough107(c);c.contact105=1;c.brake65=false;c.pitch56=c.roll56=c.pitch56Vel=c.roll56Vel=0;c.blastTime37=0;c.blastVX37=0;c.blastVY37=0;c.v=0;c.boosting=false;c.weaponStagger35=0;c.stop35=0;c.yaw35=0;c.stun=0;if(!c.fall117){particles(c.x,c.y,'#fff3a5',28,180);particles(c.x,c.y,'#ff763b',48,230);particles(c.x,c.y,'#454a4e',24,95);}else if(c.fall117.kind==='collapse'){particles(c.x,c.y,'#b6a18a',18,65);}if(c===player){notify(tr28('s46'));if(!duo24)clearKeys()}if(!c.fall117)vehicleSplash115(c)}return actual}// V121: remember the entrance before death/splash changes route state. No credit for a failed shortcut.
function rememberShortcutDeath121(c){
 const b=shortcut27;c.shortcutRespawn121=null;if(!b||!c.route27)return;
 const entry=Number.isFinite(c.routeEntryProgress121)?c.routeEntryProgress121:c.progress+ds25(b.start,c.s);
 c.shortcutRespawn121={s:b.start,progress:Math.min(c.progress,entry)};
 // V122: remove failed-shortcut credit immediately, including while waiting to respawn.
 c.progress=c.shortcutRespawn121.progress;c.respawnWaiting122=false;
}
function respawn(c){c.jam218=null;c.branchLeadWait261=null;c.branchMineWait260=null;const checkpoint=c.shortcutRespawn121;c.route27=false;c.planRoute27=false;
// Find an unoccupied, safe point; only search backwards, never award progress.
let origin=checkpoint?checkpoint.s:c.s, base=point(origin),preferred=clamp((c.deathX-base.x)*-Math.sin(base.a)+(c.deathY-base.y)*Math.cos(base.a),-185,185),spawn=null;
for(let back=0;back<=(checkpoint?144:Math.min(720,len/4))&&!spawn;back+=36){let s=((origin-back)%len+len)%len,p=point(s),b=bridgeAt25(s,55),options=narrowBridge220(b)?[0,-55,55]:checkpoint?[0,-80,80,-155,155]:[preferred,0,-95,95,-155,155,-185,185];for(let lane of options){let x=p.x-Math.sin(p.a)*lane,y=p.y+Math.cos(p.a)*lane;if((narrowBridge220(b)&&Math.abs(lane)>b.width/2-BRIDGE_EDGE412)||!extraSafe26(s,lane)||zoneAt25(s,lane,'lava')||obstacles.some(o=>Math.hypot(o.x-x,o.y-y)<o.r+39)||cars.some(o=>o!==c&&o.dead<=0&&!o.finished&&Math.hypot(o.x-x,o.y-y)<72)||mines.some(m=>m.life>0&&Math.hypot(m.x-x,m.y-y)<MINE_DAMAGE412))continue;let q=nearest(x,y);if(Math.abs(ds25(q.s,s))>40||q.d>road/2-CAR_EDGE412)continue;spawn={s,p,lane,x,y,back};break;}}
// If every local slot is unsafe, retry next simulation tick rather than spawn inside a hazard.
if(!spawn){c.dead=1/60;c.respawnWaiting122=true;return;}c.respawnWaiting122=false;c.analogAssist187=false;c.steerSource190=null;c.pinEscape187=null;c.onIceAudio133=false;let {s,p,lane,x,y,back}=spawn;c.progress=(checkpoint?checkpoint.progress:c.progress)-back;c.shortcutRespawn121=null;c.routeEntryProgress121=null;c.fall117=null;c.s=s;c.x=x;c.y=y;c.lane=lane;c.a=p.a;c.v=0;c.hp=MAX_HP;c.wear111=0;resetRough107(c);c.damagePanels63=[0,0,0,0];c.hitSector112=-1;c.route27=false;c.planRoute27=false;c.routeDecide27=null;c.branchCD27=0;c.smokeClock36=0;c.sparkClock36=0;c.crashTime37=0;c.crashYaw37=0;c.slip45=0;c.gripMemory91=undefined;c.snowCoat94=c.prevSnowCoat94=0;resetSurfaceCoat95(c);c.heading45=c.a;c.load46=0;c.grade104=0;resetAir106(c);c.contact105=1;c.brake65=false;c.pitch56=c.roll56=c.pitch56Vel=c.roll56Vel=0;c.blastTime37=0;c.blastVX37=0;c.blastVY37=0;c.inv=1.8;c.stun=0;c.weaponStagger35=0;c.stop35=0;c.yaw35=0;c.hitSeq35=0;c.hit=0;c.dead=0;c.heat25=0;c.hazardCD26=0;c.turn=0;c.steerInput=0;c.prev=null;c.boostTimer=0;c.goal20=lane;c.plan20=0;c.dodge20=0;c.evade21=null;c.aimPlan38=0;c.boostTimer=0;c.feintStart19=-100;c.evadeUntil19=0;c.think17=0;c.pick17=null;c.boosting=false;c.fire=.3;particles(c.x,c.y,'#a0fff4',16,65);if(localCar131(c)&&!demo)feedback132('respawn');if(c===player){window.armPadRespawn237?.();$('respawn').hidden=true;notify(checkpoint?L28('Hồi sinh tại đầu đường tắt','Respawned at shortcut entrance'):tr28('s47'))}}

function strategy23(c){const rank=1+cars.filter(o=>o!==c&&(o.finished||o.progress>c.progress+12)).length;const lead=cars.reduce((a,o)=>Math.max(a,o.progress),c.progress)-c.progress;const closing=cars.some(o=>o!==c&&!o.finished&&o.dead<=0&&o.progress<c.progress&&c.progress-o.progress<190&&(o.boosting||o.v>c.v+10));let mode=c.hp<35?'recover':rank===1?'defend':rank>=4||lead>350||c.progress>len*(laps-.75)?'race':c.bullets>=3?'combat':'race';if(rank<=2&&closing&&c.hp>=35)mode='defend';return {rank,lead,mode}}
function nitroPickup23(c,p,lat,mode){let best=null,score=0;for(const item of items){if(item.type!=='boost'||item.cd>0||c.nitro>=91)continue;const d=(item.s-p.s+len)%len,off=Math.abs(item.lane-lat);if(d<12||d>480||off>d*.9+28)continue;if(!pickupSafe371(item))continue;const eta=Math.hypot(d,off)/Math.max(100,c.v),rivals=cars.filter(o=>o!==c&&!o.finished&&o.dead<=0&&!o.route27&&o.nitro<100).map(o=>{let op=point(o.s),ol=(o.x-op.x)*-Math.sin(op.a)+(o.y-op.y)*Math.cos(op.a),ds=(item.s-o.s+len)%len;return Math.hypot(ds,item.lane-ol)/Math.max(100,o.v)});let rival=Math.min(Infinity,...rivals);if(rival<eta-.45)continue;let v=2.1+(100-c.nitro)*.04-d/300-off/175+(mode==='race'?1.1:mode==='defend'?.6:0)+(Math.abs(rival-eta)<.55?.65:0);if(v>score){score=v;best={i:item,d,score:v,contested:Math.abs(rival-eta)<.55}}}return best}
// V47: predict supply arrival and ignore rivals who cannot use a pickup.
function pickupNeed47(c,type){return type==='bullet'?c.bullets<MAX_BULLETS:type==='mine'?c.ammo<MAX_MINES:type==='repair'?(c.hp<MAX_HP||wear111(c)>=.015):c.nitro<100;}
function pickupEta47(c,i){const d=(i.s-c.s+len)%len,lat=lateral25(c,point(c.s)),off=Math.abs(i.lane-lat);if(d>620||off>d*.95+32)return Infinity;return Math.max(d/Math.max(70,c.v),off/Math.max(45,c.v*.65));}
function pickupContest47(c,i){const eta=pickupEta47(c,i);let rival=Infinity;for(const o of cars){if(o===c||o.dead>0||o.finished||o.route27||!pickupNeed47(o,i.type))continue;rival=Math.min(rival,pickupEta47(o,i));}return {eta,rival,penalty:rival+.35<eta?Math.min(4,1.25+(eta-rival)*1.4):0};}
// Safe following target based on stopping distance and surface grip.
function followingSpeed47(c,leadSpeed,gap,grip,clearance=66){const room=Math.max(0,gap-clearance-Math.max(0,c.v-leadSpeed)*.28);return Math.min(NORMAL_SPEED,Math.sqrt(Math.max(0,leadSpeed*leadSpeed+2*155*grip*room)));}
function safeGoal47(c,p,planned,lat){if(bridgeApproach25(p.s))return 0;const cost=l=>hazardCost25(p.s,l,c)+extraCost26(p.s,l,c);if(cost(planned)<400)return planned;let best=planned,score=cost(planned);for(const l of [-205,-155,-105,-55,0,55,105,155,205,clamp(lat,-215,215)]){let v=cost(l)+Math.abs(l-lat)*.35;if(v<score){score=v;best=l;}}return best;}
function choosePickupV12(c,p){let best=null,score=-Infinity;let lateral=(c.x-p.x)*-Math.sin(p.a)+(c.y-p.y)*Math.cos(p.a);for(let i of items){if(i.cd>0)continue;let supply=profile18(c).supply,threshold=c.role==='collect'?18:12;let need=i.type==='bullet'?(c.bullets<=threshold?3.0+(threshold-c.bullets)*.23:0):i.type==='repair'?(c.hp<=(c.role==='collect'?85:72)||wear111(c)>=.28?2.5+(100-c.hp)*.045+wear111(c)*2:0):i.type==='boost'?(c.nitro<(c.role==='pass'?55:25)?2.5:0):(c.ammo<=(c.role==='defend'?2:0)?2.6:0);need*=supply;if(!need)continue;let d=(i.s-p.s+len)%len,lat=Math.abs(i.lane-lateral);if(d<10||d>560||lat>d*.95+32)continue;if(!pickupSafe371(i))continue;let competition=pickupContest47(c,i).penalty;let v=need-d/280-lat/160-competition+(c.role==='collect'?.35:0);if(v>score&&v>.05){score=v;best={i,d}}}return best}

// Tactical combat AI: actual steering, no homing or unlimited ammunition.
const AI17={easy:{cooldown:[.85,1.35],range:245,aim:.11,pursuit:.56,mine:1.3},normal:{cooldown:[.43,.78],range:340,aim:.095,pursuit:.85,mine:2.1},hard:{cooldown:[.30,.52],range:415,aim:.075,pursuit:1,mine:3.2}};
function combatTarget17(c,p,cfg){
 let best=null,score=-Infinity;
 for(const o of cars){if(o===c||o.finished||o.dead>0)continue;
  const dx=o.x-c.x,dy=o.y-c.y,d=Math.hypot(dx,dy),angle=wrap(Math.atan2(dy,dx)-c.a);
  if(d<38||d>cfg.range||Math.abs(angle)>1.05)continue;
  // Predict target motion along its actual current steering arc (not a homing projectile).
  const sp=bulletSpeed43(c),omega=clamp((o.turn||0)*(2.35+Math.min(o.v,200)*.003),-1.1,1.1);
  const heading63=o.a+(o.slip45||0);
  let time=clamp((d-CAR_MUZZLE41)/Math.max(130,sp-o.v*Math.cos(angle)),.015,BULLET_LIFE43),x=o.x,y=o.y;
  for(let n=0;n<5;n++){
   if(Math.abs(omega)<.035){x=o.x+Math.cos(heading63)*o.v*time;y=o.y+Math.sin(heading63)*o.v*time;}
   else{x=o.x+o.v/omega*(Math.sin(heading63+omega*time)-Math.sin(heading63));y=o.y+o.v/omega*(Math.cos(heading63)-Math.cos(heading63+omega*time));}
   time=(Math.hypot(x-c.x,y-c.y)-CAR_MUZZLE41)/sp;
  }
  if(!Number.isFinite(time)||time<=0||time>BULLET_LIFE43-.01)continue;
  // V173: conservative shield expiry at the front of the target, not its center.
  if(!shieldExpired173(o,Math.max(0,time-CAR_HIT41/Math.max(130,sp-o.v))))continue;
  const err=wrap(Math.atan2(y-c.y,x-c.x)-c.a);
  if(Math.abs(err)>1.0||aimBlocked174(c,x,y,time,o))continue;
  const ds=(o.s-p.s+len)%len;if(ds>1800)continue;
  let merit=3.4-d/cfg.range-Math.abs(err)*1.3+(100-o.hp)*.006+(c.role==='attack'?(100-o.hp)*.009:0)+(c.revengeUntil>elapsed&&o.id===c.revengeId?(c.role==='revenge'?3.1:1.35):0)+(c.role==='pass'?Math.max(0,1-d/150)*.45:0);
  if(merit>score){score=merit;best={o,x,y,err,d,time,ds}}
 }return best;
}
// V174: target selection uses the same relative-motion geometry as the firing gate.
// Start at the muzzle, and stop at the predicted front of the target.
function aimBlocked174(c,x,y,time,target=null){
 const dx=x-c.x,dy=y-c.y,d=Math.hypot(dx,dy);if(d<=CAR_MUZZLE41||!Number.isFinite(time)||time<=0)return false;
 const ux=dx/d,uy=dy/d,sp=bulletSpeed43(c),ax=c.x+ux*CAR_MUZZLE41,ay=c.y+uy*CAR_MUZZLE41,T=Math.max(0,time-CAR_HIT41/sp);
 const q=shotLaunch104(c,ax,ay,sp,Math.atan2(uy,ux));
 for(const o of obstacles){const w=o.type==='traffic27'?velocity59(o):{x:0,y:0};
  if(Number.isFinite(shotContact105(q,ax,ay,ax+(ux*sp-w.x)*T,ay+(uy*sp-w.y)*T,T,o,o.r+5,true)))return true;
 }
 // V175: intervening vehicles intercept a shot even when shielded. Ignore the intended target.
 if(target)for(const o of cars){if(o===c||o===target||o.finished||o.dead>0)continue;
  const w=velocity59(o);if(Number.isFinite(shotContact105(q,ax,ay,ax+(ux*sp-w.x)*T,ay+(uy*sp-w.y)*T,T,o,CAR_HIT41)))return true;
 }return false;
}
// V38: arcade AI evaluates its actual projectile path; no homing, no extra ammo.
function shieldExpired173(o,time){return Math.max(0,o.inv||0)===0||Math.max(0,o.inv||0)+1/60<time;}
function shotWindow38(c,radius=15){
 const ux=Math.cos(c.a),uy=Math.sin(c.a),x=c.x+ux*CAR_MUZZLE41,y=c.y+uy*CAR_MUZZLE41,speed=bulletSpeed43(c),T=BULLET_LIFE43;
 let first=Infinity,target=null;const shot104=shotLaunch104(c,x,y,speed);
 for(const o of obstacles){const w=o.type==='traffic27'?velocity59(o):{x:0,y:0};const t=shotContact105(shot104,x,y,x+(ux*speed-w.x)*T,y+(uy*speed-w.y)*T,T,o,o.r,true);if(t<first){first=t;target=null;}}
 for(const o of cars){if(o===c||o.finished||o.dead>0)continue;
 const {x:vx,y:vy}=velocity59(o);
 // All cars (including shielded cars) can intercept a shot.
 const t=shotContact105(shot104,x,y,x+(ux*speed-vx)*T,y+(uy*speed-vy)*T,T,o,CAR_HIT41);
 if(t<first){first=t;target=o;}}
 if(!target||!shieldExpired173(target,first*T))return null;
 const {x:vx,y:vy}=velocity59(target);
 const inner=shotEntry371(x,y,x+(ux*speed-vx)*T,y+(uy*speed-vy)*T,target.x,target.y,radius*CAR_SCALE41);
 if(!Number.isFinite(inner))return null;
 const time=first*T; // Don't fire across grass or outside the shortcut.
 if(Number.isFinite(shotExit44(x,y,x+ux*speed*time,y+uy*speed*time)))return null;
 const future104={x:target.x+vx*time,y:target.y+vy*time,air106:Math.max(0,airHeight106(target)*(1-time/AIR_TIME106))};if(!shotHitsHeight104(shot104,1,time,future104)||Number.isFinite(shotGround104(shot104,x,y,x+ux*speed*time,y+uy*speed*time,time)))return null;
 return {o:target,time};
}
function fireAI38(c,enemy,cfg){
 if(!enemy||c.fire>0||c.bullets<=0||c.dead>0||c.finished||weaponLocked178(c)||state!=='race')return false;
 if(Math.abs(enemy.err)>Math.min(.20,cfg.aim*.82+13/Math.max(45,enemy.d)))return false;
 if(!firePreference39(c,enemy)||conserveLead40(c)&&enemy.d>125)return false;
 const scarce=c.bullets<=3,careful=c.bullets<=6||c.role==='collect'||c.role==='pass';
 const hit=shotWindow38(c,careful?11:15);if(!hit||hit.o!==enemy.o||hit.time>(scarce?.55:careful?.85:1.65))return false;
 if(!blastShotSafe118(c,hit.o,hit.time))return false;const old=c.bullets;fire(c);return c.bullets<old;
}
// Anticipate visible rival heading, using only the same cars/ammunition/cooldowns already in the game.
function aimedThreat38(c,p,lat){
 if(c.inv>=.70||c.stop35>0||bridgeApproach25(p.s))return null;
 let best=null;for(const o of cars){if(o===c||o.finished||o.dead>0||o.bullets<=0||weaponLocked178(o)||o.fire>.18)continue;
 const d=Math.hypot(c.x-o.x,c.y-o.y),back=(p.s-o.s+len)%len;if(d<65||d>480||back<25||back>550)continue;
 const ux=Math.cos(o.a),uy=Math.sin(o.a),sp=bulletSpeed43(o);
 const x=o.x+ux*CAR_MUZZLE41,y=o.y+uy*CAR_MUZZLE41;
 // V172: hypothetical fire uses the same launch height as an actual shot.
 const q={x,y,vx:ux*sp,vy:uy*sp,life:BULLET_LIFE43,owner:o,...shotLaunch104(o,x,y,sp)};
 const t=projectileThreat59(c,q,.70);if(t===null)continue;
 if(!best||t<best.t)best={o,t,aim:lat};}
 return best;
}
function mineWindow38(c,follower){
 if(!follower||c.ammo<=0||c.mineCD>0||weaponLocked178(c)||c.v<65)return false;
 const o=follower.o,mx=c.x-Math.cos(c.a)*CAR_MINE41,my=c.y-Math.sin(c.a)*CAR_MINE41;
 if(mines.some(m=>m.life>0&&Math.hypot(m.x-mx,m.y-my)<65))return false;
 const mp=nearest(mx,my),ml=lateral25({x:mx,y:my},mp);if(bridgeApproach25(mp.s)||zoneAt25(mp.s,ml,'lava')||!extraSafe26(mp.s,ml))return false;
 const op=point(o.s),ol=lateral25(o,op),d=(mp.s-o.s+len)%len,t=d/Math.max(1,o.v);
 if(o.v<65||t<.78||t>2.0||Math.max(0,o.inv||0)>=Math.max(.7,t-MINE_TRIGGER412/o.v))return false; // V172: consider remaining shield at first contact.
 // A following car should actually reach the mine after its arm delay.
 const q=point(o.s+o.v*t),lane=ol+clamp((o.turn||0)*o.v*t*.25,-26,26),x=q.x-Math.sin(q.a)*lane,y=q.y+Math.cos(q.a)*lane;
 return Math.hypot(x-mx,y-my)<(c.role==='defend'?25:19)+(CAR_HIT41-18);
}
function laneCost18(lane,lat,p,c){let cost=Math.abs(lane-lat)*.6;for(const o of cars){if(o===c||o.finished||o.dead>0)continue;const d=(o.s-p.s+len)%len;if(d>180)continue;const op=point(o.s),ol=(o.x-op.x)*-Math.sin(op.a)+(o.y-op.y)*Math.cos(op.a);cost+=Math.max(0,78-Math.abs(lane-ol))*(1-d/200)*1.5}for(const o of obstacles){const d=(o.s-p.s+len)%len;if(d<230)cost+=Math.max(0,o.r+55-Math.abs(lane-o.lane))*3}return cost}
// V20: race-first control. All roles share the V19 powertrain.
function observe24(c,dt){
 c.observe24=(c.observe24||0)-dt;if(c.observe24>0)return c.adapt24||{};c.observe24=.30;
 let h=[player,duo24?player2:null].filter(o=>o&&o!==c&&!demo&&!o.finished&&o.dead<=0&&Math.hypot(o.x-c.x,o.y-c.y)<480).sort((a,b)=>Math.hypot(a.x-c.x,a.y-c.y)-Math.hypot(b.x-c.x,b.y-c.y))[0];
 let m=c.adapt24||{id:-1,shots:0,pressure:0,boost:0,lateral:0,until:0};m.pressure*=.88;m.boost*=.9;
 if(h){let p=point(h.s),lat=(h.x-p.x)*-Math.sin(p.a)+(h.y-p.y)*Math.cos(p.a);if(m.id===h.id){m.pressure=clamp(m.pressure+Math.max(0,h.stats21.shots-m.shots)*.38,0,2);m.boost=clamp(m.boost+(h.boosting?.18:0),0,1);m.lateral=mix(m.lateral,lat,.3);}else {m.pressure=0;m.boost=0;m.lateral=lat;}m.id=h.id;m.shots=h.stats21.shots;m.until=elapsed+4;}
 c.adapt24=m;return m;
}
// V49: time-aware lane occupancy. Same speed envelope for every racer.
function trafficGap49(a){return a.ds<=a.back?a.ds:-a.back;}
function trafficForecast49(c,a,lat,lane,horizon=1.1){
 const gap=trafficGap49(a),rv=(a.forward49??a.o.v)-c.v,side=a.side49||0;let risk=0;
 for(const fraction of [0,.35,.7,1]){const t=horizon*fraction,d=gap+rv*t,other=a.ol+side*t,own=mix(lat,lane,Math.min(1,t/.65));
  const long=Math.max(0,1-Math.abs(d)/(74+Math.max(0,-rv)*.22)),cross=Math.max(0,1-Math.abs(other-own)/53);
  risk=Math.max(risk,long*cross);
 }return risk;
}
// V53: anticipate an adjacent vehicle drifting into the chosen lane before it becomes a lead.
function crossingBrake53(c,a,lat,goal,grip,want){
 const gap=trafficGap49(a),v=a.forward49??a.o.v,side=a.side49||0;
 if(gap<=0||gap>310||v>=c.v||Math.abs(side)<10)return want;
 const laneDelta=a.ol-goal;if(Math.abs(laneDelta)<57||laneDelta*side>=0)return want;
 const t=(Math.abs(laneDelta)-50)/Math.abs(side);if(t<0||t>1.1)return want;
 const predictedGap=gap+(v-c.v)*t;
 if(predictedGap< -20||predictedGap>130||forecast50(c,a,lat,goal,1.1)<.14)return want;
 return Math.min(want,followingSpeed47(c,Math.max(0,v),gap,grip));
}
function brakeTraffic49(c,traffic,lat,goal,grip,want){
 for(const a of traffic){want=crossingBrake53(c,a,lat,goal,grip,want);const gap=trafficGap49(a),v=Math.max(0,a.forward49??a.o.v);if(gap<=0||gap>225||v>=c.v)continue;
  const near=Math.abs(a.ol-lat)<58, predicted=a.ol+(a.side49||0)*.45,merge=Math.abs(predicted-goal)<57;
  if((near&&(merge||gap<100))||(merge&&gap<95))want=Math.min(want,followingSpeed47(c,v,gap,grip));
 }return want;
}
// V50: select the relevant lead and anticipate individual bends (including S curves).
// V55: braking for obstacles in the predicted lane.
// V58: the lane planner, boost check and braking use one bounded obstacle forecast.
function obstacleLane58(o,t){
 t=clamp(t,0,1.5);
 if(o.amp)return hazardLane25(o,elapsed+t);
 if(o.type==='traffic27'){
  // V260: use the actual traffic footprint and legal edge, not a fixed +/-165 lane.
  const edge=road/2-o.r-8,target=clamp(Number.isFinite(o.target58)?o.target58:o.lane,-edge,edge);
  const kick=Number.isFinite(o.kickSide183)?o.kickSide183:0;
  return t===0?o.lane:clamp(mix(o.lane,target,1-Math.exp(-2*t*(o.laneResponse89??1)))+kick*(1-Math.exp(-5*t))/5,-edge,edge);
 }
 return o.lane;
}
function obstacleRisk58(c,o,d,lat,goal,horizon=1.1,speed=c.v){
 const v=o.type==='traffic27'?Math.max(0,o.v||0):0,closing=Math.max(0,speed-v),margin=o.r+CAR_OBSTACLE41+8;
 const eta=clamp(d/Math.max(60,closing),0,horizon);
 let risk=0;
 for(const t of [0,eta*.5,eta,Math.min(horizon,eta+.22)]){
  const gap=d-closing*t,own=mix(lat,goal,Math.min(1,t/.65));
  const side=Math.abs(obstacleLane58(o,t)-own);
  if(gap< -margin||gap>margin+65)continue;
  risk=Math.max(risk,Math.max(0,1-side/(margin+18))*Math.max(0,1-Math.abs(gap)/(margin+65)));
 }
 return risk;
}
function obstacleBrake55(c,p,lat,goal,grip,want,list=obstacles){
 for(const o of list){const d=(o.s-p.s+len)%len;if(d<=0||d>270)continue;
  const moving=o.type==='traffic27',v=moving?Math.max(0,o.v||0):0;if(v>=c.v)continue;
  const eta=clamp(d/Math.max(60,c.v-v),0,.85),lane=obstacleLane58(o,eta);
  const own=mix(lat,goal,Math.min(1,eta/.65)),margin=o.r+CAR_OBSTACLE41+8;
  if(Math.abs(lane-own)>margin&&!(d<95&&Math.abs(o.lane-lat)<margin)&&obstacleRisk58(c,o,d,lat,goal,.85)<.18)continue;
  const target=followingSpeed47(c,v,d,grip,margin+12);
  want=Math.min(want,moving?target:Math.max(48,target));
 }return want;
}
function relevantLead50(traffic,lat){let best=null,score=Infinity;for(const a of traffic){const gap=trafficGap49(a);if(gap<=2||gap>=250)continue;const lateral=Math.min(Math.abs(a.ol-lat),Math.abs(a.ol+(a.side49||0)*.45-lat));if(lateral>85)continue;const rank=gap+lateral*1.6;if(rank<score){best={o:a.o,ds:gap,ol:a.ol};score=rank;}}return best;}
function bendForecast50(s,heading=point){let peak=0,total=0,first=heading(s+25).a;for(const offset of [90,155,220,285]){const next=heading(s+offset).a,turn=wrap(next-first);peak=Math.max(peak,Math.abs(turn));total+=Math.abs(turn);first=next;}return {peak,total};}
function bendSpeed50(bend,grip){const severity=clamp((Math.max(bend.peak,bend.total*.65)-.24)/.72,0,1);return NORMAL_SPEED*(1-severity*(.10+.24*(1-grip)));}
// V52: cumulative bend demand prevents opposite turns hiding a risky Nitro approach.
function boostBendSafe52(bend,grip){return bend.peak<.48*grip&&bend.total<.86*grip;}
// An overlapping rear rival must not be treated as a clear lane when starting a pass.
function mergeRisk52(c,traffic,lat,goal){if(Math.abs(goal-lat)<12)return false;return traffic.some(a=>{const gap=trafficGap49(a);return gap<30&&gap>-160&&forecast50(c,a,lat,goal,.95)>.22;});}
// V65: exact continuous maximum of the piecewise quadratic lane-risk envelope.
// Optional speed is the proposed longitudinal speed, not an artificial boost of the car.
function forecast50(c,a,lat,lane,horizon=1.1,speed=c.v){
 const gap=trafficGap49(a),rv=(a.forward49??a.o.v)-speed,side=a.side49||0,shift=(lane-lat)/.65;
 const L=74+Math.max(0,-rv)*.22,C=53;let risk=0;
 const split=Math.min(.65,horizon);
 for(let i=0;i<2;i++){
  const lo=i?split:0,hi=i?horizon:split;if(hi<=lo)continue;
  const base=a.ol-(i?lane:lat),rate=side-(i?0:shift);
  // Outside either risk envelope for the entire interval: no intersection possible.
  const d0=gap+rv*lo,d1=gap+rv*hi,y0=base+rate*lo,y1=base+rate*hi;
  if((d0>=L&&d1>=L)||(d0<=-L&&d1<=-L)||(y0>=C&&y1>=C)||(y0<=-C&&y1<=-C))continue;
  const cuts=[lo,hi];
  if(Math.abs(rv)>1e-8)for(const target of [-L,0,L]){const t=(target-gap)/rv;if(t>lo&&t<hi)cuts.push(t);}
  if(Math.abs(rate)>1e-8)for(const target of [-C,0,C]){const t=(target-base)/rate;if(t>lo&&t<hi)cuts.push(t);}
  cuts.sort((a,b)=>a-b);
  for(let j=1;j<cuts.length;j++){
   const t0=cuts[j-1],t1=cuts[j],span=t1-t0;if(span<1e-9)continue;
   const u0=Math.max(0,1-Math.abs(gap+rv*t0)/L),u1=Math.max(0,1-Math.abs(gap+rv*t1)/L);
   const v0=Math.max(0,1-Math.abs(base+rate*t0)/C),v1=Math.max(0,1-Math.abs(base+rate*t1)/C);
   risk=Math.max(risk,u0*v0,u1*v1);
   const du=u1-u0,dv=v1-v0,A=du*dv,B=u0*dv+v0*du;
   if(A< -1e-12){const t=-B/(2*A);if(t>0&&t<1)risk=Math.max(risk,(u0+du*t)*(v0+dv*t));}
   if(risk>=1-1e-9)return 1;
  }
 }
 if(horizon<=0)return Math.max(0,1-Math.abs(gap)/L)*Math.max(0,1-Math.abs(a.ol-lat)/C);
 return clamp(risk,0,1);
}
// V56: recover using ordinary steering controls, not an artificial rotation.
function recovery56(c,error,grip,steer,want){
 const slip=c.slip45||0,yaw=(c.crashTime37>0?(c.crashYaw37||0):0)+(c.weaponStagger35>0?(c.yaw35||0):0);
 const active=Math.abs(slip)>.075||Math.abs(yaw)>.35;
 if(!active)return {steer,want,recovering:false};
 const correction=clamp(slip*2.2+yaw*.20,-.65,.65);
 const maxSpeed=Math.abs(error)>.85?110:Math.max(105,NORMAL_SPEED*(.84-.22*(1-grip)-Math.min(.18,Math.abs(slip)*.55)));
 return {steer:clamp(steer-correction,-1,1),want:Math.min(want,maxSpeed),recovering:true};
}
function escapeLane56(c,traffic,lat,lane){
 const blocked=traffic.some(a=>{const g=trafficGap49(a);return g>0&&g<150&&Math.abs(a.ol-lat)<65&&(a.forward49??a.o.v)<c.v+10;});
 if(!blocked||traffic.filter(a=>Math.abs(trafficGap49(a))<165).length<2)return 0;
 let risk=0;for(const a of traffic)risk=Math.max(risk,forecast50(c,a,lat,lane,1.5));
 return risk*115+(Math.abs(lane-lat)>115?18:0);
}
// V59: first-intercept forecast for live projectiles, including moving traffic and rival shielding.
// V181: the same world velocity is used for traffic collision and AI forecasting.
function velocity59(o){const a=(o.a||0)+(o.slip45||0),v=o.v||0,side=o.type==='traffic27'&&Number.isFinite(o.side58)?o.side58:0;return {x:Math.cos(a)*v-Math.sin(o.a||0)*side,y:Math.sin(a)*v+Math.cos(o.a||0)*side};}
function projectileThreat59(c,q,horizon=1.05){
 if(q.owner===c||q.life<=0||c.dead>0||c.finished)return null;
 const T=Math.min(horizon,q.life),v=velocity59(c),shield=Math.max(0,c.inv||0);if(T<=0||shield>=T)return null;
 const ex=q.x+(q.vx-v.x)*T,ey=q.y+(q.vy-v.y)*T;
 let hit=shotContact105(q,q.x,q.y,ex,ey,T,c,CAR_HIT41+7);
 if(!Number.isFinite(hit))return null;
 // V170: the warning margin is earlier than contact, but interception is judged at physical contact.
 const physical=shotContact105(q,q.x,q.y,ex,ey,T,c,CAR_HIT41);
 if(shield>0&&hit*T<=shield){if(!Number.isFinite(physical)||physical*T<=shield)return null;hit=physical;}
 const limit=Number.isFinite(physical)?physical:hit;
 // Obstacles win ties in the real swept collision solver. A near miss still earns an early warning.
 // V260: the real projectile solver excludes its owner, including a truck's second round.
 for(const o of obstacles){if(o===q.owner)continue;const w=o.type==='traffic27'?velocity59(o):{x:0,y:0};const t=shotContact105(q,q.x,q.y,q.x+(q.vx-w.x)*T,q.y+(q.vy-w.y)*T,T,o,o.r,true);if(t<=limit)return null;}
 for(const o of cars){if(o===c||o===q.owner||o.dead>0||o.finished)continue;const w=velocity59(o);const t=shotContact105(q,q.x,q.y,q.x+(q.vx-w.x)*T,q.y+(q.vy-w.y)*T,T,o,CAR_HIT41);if(t<limit)return null;}
 if(Number.isFinite(shotExit44(q.x,q.y,q.x+q.vx*T,q.y+q.vy*T,limit))||Number.isFinite(shotGround104(q,q.x,q.y,q.x+q.vx*T,q.y+q.vy*T,T,limit)))return null;
 return hit*T;
}
// V118: predict proximity to visibly damaged vehicles, not their future destruction.
function criticalBlast118(o){if(!o||o.dead>0||o.finished)return 0;const traffic=o.type==='traffic27',hp=traffic?o.hp27:o.hp,threshold=traffic?8:20;return hp>0&&hp<=threshold?mix(.45,1,1-hp/threshold):0;}
function blastSources118(c){const list=[];for(const o of cars){if(o===c)continue;const risk=criticalBlast118(o);if(!risk||Math.hypot(o.x-c.x,o.y-c.y)>420)continue;const v=velocity59(o);list.push({x:o.x,y:o.y,vx:v.x,vy:v.y,risk});}for(const o of traffic27){if(!obstacles.includes(o)||o.down>elapsed)continue;const risk=criticalBlast118(o);if(!risk||Math.hypot(o.x-c.x,o.y-c.y)>420)continue;const v=velocity59(o);list.push({x:o.x,y:o.y,vx:v.x,vy:v.y,risk});}return list;}
function blastSegment118(a,b){const dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy,t=d>1e-9?clamp(-(a.x*dx+a.y*dy)/d,0,1):0;return Math.hypot(a.x+t*dx,a.y+t*dy);}
function blastLane118(c,p,lat,lane,sources,speed=c.v){if(!sources.length)return 0;const times=[0,.18,.50,.85],own=times.map(t=>t===0?{x:c.x,y:c.y}:trackXY25(p.s+Math.max(0,speed)*t,mix(lat,lane,Math.min(1,t/.65))));let risk=0;for(const o of sources){const rel=own.map((q,i)=>({x:q.x-o.x-o.vx*times[i],y:q.y-o.y-o.vy*times[i]}));const d=Math.min(blastSegment118(rel[0],rel[1]),blastSegment118(rel[1],rel[2]),blastSegment118(rel[2],rel[3])),end=Math.hypot(rel[3].x,rel[3].y);risk=Math.max(risk,o.risk*(.7*clamp(1-d/105,0,1)+.3*clamp(1-end/105,0,1)));}return risk;}
function blastShotSafe118(c,o,t){if(!criticalBlast118(o))return true;const a=velocity59(c),b=velocity59(o),time=clamp(t,0,1.65);return Math.hypot(o.x-c.x+(b.x-a.x)*time,o.y-c.y+(b.y-a.y)*time)>=90;}
// V157: time-aware mine forecast. Cache stationary mine projections, not dynamic risk.
const mineProjection157=new WeakMap();
function mineAhead157(c,p){const out=[];for(const m of mines){if(m.life<=0||Math.abs(m.x-c.x)>NITRO_SPEED*1.5+MINE_DAMAGE412+12||Math.abs(m.y-c.y)>NITRO_SPEED*1.5+MINE_DAMAGE412+12)continue;let q=mineProjection157.get(m);if(!q||q.track!==segments||q.x!==m.x||q.y!==m.y){const a=nearest(m.x,m.y);q={track:segments,x:m.x,y:m.y,s:a.s,lane:(m.x-a.x)*-Math.sin(a.a)+(m.y-a.y)*Math.cos(a.a)};mineProjection157.set(m,q);}const gap=ds25(q.s,p.s);if(gap>=-MINE_DAMAGE412&&gap<=NITRO_SPEED*1.5+MINE_DAMAGE412+12)out.push({gap,lane:q.lane,arm:Math.max(0,.7-m.age),life:m.life,weight:m.owner===c?.30:1});}return out;}
// V158: exact closest approach over the two linear portions of a lane change.
// Coordinates are in the local track frame, not a full physical trajectory simulation.
function mineDistance158(gap,cross,v,side,lo,hi){const den=v*v+side*side,t=den>0?clamp((gap*v+cross*side)/den,lo,hi):lo;return Math.hypot(gap-v*t,cross-side*t);}
function mineRisk157(list,lat,goal,speed,horizon=1.25,protectedUntil165=0){let risk=0;const v=Math.max(0,speed),margin=MINE_DAMAGE412+12,T=.65,side=(goal-lat)/T;for(const m of list){const lo=Math.max(0,m.arm,protectedUntil165),hi=Math.min(horizon,m.life);if(lo>=hi)continue;let d=Infinity;if(lo<T)d=mineDistance158(m.gap,m.lane-lat,v,side,lo,Math.min(hi,T));if(hi>=T)d=Math.min(d,mineDistance158(m.gap,m.lane-goal,v,0,Math.max(lo,T),hi));risk=Math.max(risk,m.weight*clamp(1-d/margin,0,1));}return risk;}
// V162: when even the selected path remains mined, reduce requested speed using
// the ordinary powertrain; no artificial position/speed changes. Own mines do not self-trigger.
function mineBrake162(c,list,lat,goal,grip,want,protectedUntil165=0){
 // V164: freeze the forecast speed for the whole hazard set; reductions commute.
 const currentSpeed=Math.max(0,c.v),forecastSpeed=Math.max(currentSpeed,want),midSpeed=(currentSpeed+forecastSpeed)*.5;
 for(const m of list){if(m.weight<.99||m.gap<=0||m.life<=0)continue;
  // V163: include the physical trigger radius plus a small prediction margin.
  // The previous .35 risk threshold only covered 44.85 units, leaving too little
  // tolerance for curvature and steering lag near the 42-unit trigger boundary.
  const triggerMargin163=1-(MINE_TRIGGER412+6)/(MINE_DAMAGE412+12);
  // V166: a slower approach can meet a mine that is not armed yet at full speed.
  // Freeze all three candidate speeds before processing any mine (order independent).
  if(mineRisk157([m],lat,goal,forecastSpeed,1.5,protectedUntil165)<triggerMargin163&&
     (forecastSpeed-currentSpeed<1||mineRisk157([m],lat,goal,currentSpeed,1.5,protectedUntil165)<triggerMargin163&&mineRisk157([m],lat,goal,midSpeed,1.5,protectedUntil165)<triggerMargin163))continue;
  want=Math.min(want,followingSpeed47(c,0,m.gap,grip,MINE_DAMAGE412+12));
 }return want;
}
// V159: when rear traffic blocks a merge, do not automatically return to a mined lane.
// Prefer staying when safe. Otherwise search a legal alternative without a rear-merge conflict.
function mergeGoal159(c,p,traffic,lat,goal,mines){
 if(!mergeRisk52(c,traffic,lat,goal)||hazardCost25(p.s,lat,c)+extraCost26(p.s,lat,c)>=200)return goal;
 const stay=clamp(lat,-165,165),risk=mineRisk157(mines,lat,stay,c.v,1.5);
 if(risk<.20)return stay;
 let best=stay,bestRisk=risk,bestCost=Infinity;
 for(const l of [-155,-105,-50,0,55,105,155]){
  if(Math.abs(l-stay)<12||mergeRisk52(c,traffic,lat,l))continue;
  const hazard=hazardCost25(p.s,l,c)+extraCost26(p.s,l,c);if(hazard>=200)continue;
  const r=mineRisk157(mines,lat,l,c.v,1.5);if(r>=risk-.10)continue;
  // Consider front traffic and physical obstacles as well as the mine.
  if(traffic.some(a=>forecast50(c,a,lat,l,1.1)>.32))continue;
  if(obstacles.some(o=>{const d=(o.s-p.s+len)%len;return d<340&&obstacleRisk58(c,o,d,lat,l,1.5)>.25}))continue;
  const cost=hazard+Math.abs(l-goal)*.25+Math.abs(l-lat)*.45;
  if(r<bestRisk-.02||Math.abs(r-bestRisk)<=.02&&cost<bestCost){best=l;bestRisk=r;bestCost=cost;}
 }
 return best;
}
// V160: all boost modes must have a clear corridor through both the current and intended lane.
// Include static/dynamic hazards in the intended lane, not only under the vehicle.
function boostCorridor160(c,p,lat,goal,clearLane){
 if(Math.abs(goal-lat)>=65)return false;
 if(extraCost26(p.s,lat,c)>=200||extraCost26(p.s,goal,c)>=200||hazardCost25(p.s,lat,c)>=200||hazardCost25(p.s,goal,c)>=200)return false;
 return clearLane(lat,.85)&&clearLane(goal,1.1);
}
function ai(c,dt){
 // Deliberate waiting on a narrow bridge is not a stuck racer and must not trigger relocation.
 if(c.route27&&(c.branchMineWait260?.life>0&&mines.includes(c.branchMineWait260)||c.branchLeadWait261?.route27&&c.branchLeadWait261.dead<=0&&!c.branchLeadWait261.finished&&c.branchLeadWait261.v<35))c.jam218=null;
 const jam=racerJam218(c,dt);if(jam)return jam;const route=branchAI27(c,dt);if(route)return route;
 const p=nearest(c.x,c.y),lat=(c.x-p.x)*-Math.sin(p.a)+(c.y-p.y)*Math.cos(p.a),pr=profile18(c),base=AI17[diff]||AI17.normal;
 const memory24=observe24(c,dt),strat=strategy23(c),mode=strategy40(c,strat),pol=policy39(c);c.rank23=strat.rank;c.mode23=mode;
 const cfg={...base,range:base.range*pr.range*2,pursuit:Math.min(1,base.pursuit*pr.pursuit)*(mode==='combat'?1:mode==='defend'?.65:mode==='recover'?.30:.38),mine:base.mine*pr.mine*(mode==='defend'?1.55:1)};
 const bridgeNear=bridgeApproach25(p.s),ice=!!zoneAt25(p.s,lat,'ice');const look=clamp(c.v*.42,65,130),future=point(p.s+look),curve=wrap(point(p.s+180).a-point(p.s+25).a);
 // Positive offset is the inside of a clockwise bend. Hold a fast, stable line rather than wandering.
 const raceLane=clamp(75+curve*65,20,135);
 let ahead=null,follower=null;const traffic=[];
 for(const o of cars){if(o===c||o.finished||o.dead>0)continue;const ds=(o.s-p.s+len)%len,back=(p.s-o.s+len)%len;if(ds<420||back<205){const op=point(o.s),ol=(o.x-op.x)*-Math.sin(op.a)+(o.y-op.y)*Math.cos(op.a);// Heading and lateral inertia are observed, not read from the opponent's future controls.
 const rel=wrap(o.a+(o.slip45||0)-op.a);traffic.push({o,ds,back,ol,forward49:Math.cos(rel)*o.v,side49:clamp(Math.sin(rel)*o.v,-100,100)});}if(back>8&&back<300&&(!follower||back<follower.back))follower={o,back};}
 ahead=relevantLead50(traffic,lat);
 const enemy=c.bullets>0?combatTarget17(c,p,cfg):null;const blastSources=blastSources118(c);
 c.plan20=(c.plan20||0)-dt;
 const minePlans157=mineAhead157(c,p);const mineCurrent157=mineRisk157(minePlans157,lat,c.goal20??lat,c.v);
 if(mineCurrent157>.42&&!bridgeNear&&elapsed>=(c.mineReplan157||0)){c.plan20=0;c.mineReplan157=elapsed+.18;}
 let threat=null,threatTime=1.05;for(const q of shots){const tt=projectileThreat59(c,q,threatTime);if(tt!==null&&tt<threatTime){threat=q;threatTime=tt;}}
 const danger=threat;
 // Keep a short steering commitment, but never forecast an expired or intercepted projectile.
 if(c.evade21&&(c.evade21.until<=elapsed||!c.evade21.q||c.evade21.q.life<=0||!shots.includes(c.evade21.q)))c.evade21=null;
 const aim38=!danger&&!bridgeNear&&Math.abs(curve)<.55?aimedThreat38(c,p,lat):null;
 const vulnerable37=ahead&&ahead.ds<175&&ahead.ds>22&&(ahead.o.stun>0||ahead.o.stop35>0||(ahead.o.hp>0&&ahead.o.hp<=20))&&ahead.o.v<c.v+15;const passReady=ahead&&ahead.ds<220&&ahead.ds>24&&(c.nitro>20||vulnerable37)&&Math.abs(curve)<.66;
 const clearLane=(l,horizon=1.1)=>!traffic.some(a=>{let gap=trafficGap49(a),closing=Math.max(0,NITRO_SPEED-a.o.v);return Math.max(forecast50(c,a,lat,l,horizon),forecast50(c,a,lat,l,horizon,NITRO_SPEED))>.30||(Math.abs(l-a.ol)<85&&gap>-85&&gap<80+closing*horizon)})&&!obstacles.some(o=>{let d=(o.s-p.s+len)%len;return d<420&&(Math.abs(obstacleLane58(o,clamp(d/Math.max(60,NITRO_SPEED-(o.type==='traffic27'?o.v||0:0)),0,horizon))-l)<o.r+65||obstacleRisk58(c,o,d,lat,l,horizon,NITRO_SPEED)>.18)});
 if(c.plan20<=0||threat&&elapsed>(c.dodge20||0)||aim38&&elapsed>(c.aimPlan38||0)){
  if(aim38)c.aimPlan38=elapsed+.65;
  c.plan20=.32+c.id*.012;
  const supply=choosePickupV12(c,p),nitro=nitroPickup23(c,p,lat,mode),repair=repairTarget37(c,p,lat);let pickup=repair||(supply&&supply.d<330?supply.i:null);
  const critical=pickup&&(pickup.type==='repair'&&c.hp<=pol.repair||pickup.type==='bullet'&&c.bullets<3);if(nitro&&!critical&&(nitro.d<360||mode==='race')&&(c.nitro<72||nitro.contested))pickup=nitro.i;
  c.pick23=pickup?.type||null;
  const urgent=pickup&&((pickup.type==='bullet'&&c.bullets<=8)||(pickup.type==='repair'&&c.hp<=pol.repair)||(pickup.type==='boost'&&c.nitro<65)||(pickup.type==='mine'&&c.ammo===0));
  const lanes=[-205,-155,-105,-50,0,55,105,155,205,raceLane,clamp(lat,-215,215)];if(pickup)lanes.push(pickup.lane);
  let enemyLane147=0;if(enemy){const ep=point(enemy.o.s);enemyLane147=(enemy.o.x-ep.x)*-Math.sin(ep.a)+(enemy.o.y-ep.y)*Math.cos(ep.a);lanes.push(clamp(enemyLane147,-160,160));}
  // Match the overtaking lane ahead of a closing rival, never move sideways into an overlapping car.
  let pursuer;for(const a of traffic)if(a.back>55&&a.back<205&&a.o.progress<c.progress&&a.o.v>c.v+5&&(!pursuer||a.back<pursuer.back))pursuer=a;
  const block=pursuer&&mode==='defend'&&!danger&&!urgent&&Math.abs(curve)<.55&&(!ahead||ahead.ds>120)&&pursuer.back/Math.max(12,pursuer.o.v-c.v)>.65;
  const blockLane=block?clamp(pursuer.ol+(pursuer.o.turn||0)*30+(pursuer.o.id===memory24.id&&memory24.until>elapsed?clamp(memory24.lateral-pursuer.ol,-25,25)*memory24.boost:0),-150,150):null;
  if(block)lanes.push(blockLane);
  let best=Infinity,goal=raceLane;
  // V157: forecast risk along the actual lane-change trajectory, not just the destination lane.
  // V140: forecast obstacle position and target lane once per planning pass.
  const obstaclePlans140=[];for(const o of obstacles){const d=(o.s-p.s+len)%len;if(d<(o.type==='traffic27'?420:300)){const ol=obstacleLane58(o,clamp(d/Math.max(60,c.v-(o.type==='traffic27'?o.v||0:0)),0,1.5));obstaclePlans140.push({o,d,ol});}}
  const shooter148=memory24.pressure>.55&&memory24.until>elapsed&&!urgent&&!block?traffic.find(a=>a.o.id===memory24.id&&a.back>50&&a.back<270):null;
  const uniqueLanes148=[...new Set(lanes)]; // identical candidates have identical costs; first occurrence wins ties
  for(const l of uniqueLanes148){
   const fixedHazard148=hazardCost25(p.s,l,c)+extraCost26(p.s,l,c);
   let cost=fixedHazard148+Math.abs(l-raceLane)*.32+Math.abs(l-lat)*.42+Math.abs(l-(c.goal20??lat))*.18;
   cost+=roughForecast108(p.s,lat,l,c.v)*roughSensitivity107(c)*(1+.30*wear111(c))*88*clamp(c.v/160,.45,1.5);if(!bridgeNear)cost+=blastLane118(c,p,lat,l,blastSources)*230;
   for(const a of traffic){cost+=forecast50(c,a,lat,l)*260;if(a.ds<245){const near=Math.max(0,85-Math.abs(l-a.ol));cost+=near*(1-a.ds/265)*(a.ds<80?4:(enemy&&a.o===enemy.o&&c.role!=='pass'?.65:1.6));}else if(a.back<70)cost+=Math.max(0,65-Math.abs(l-a.ol))*(1-a.back/80)*1.5;}
   for(const {o,d,ol} of obstaclePlans140)cost+=Math.max(0,o.r+57-Math.abs(l-ol))*(d<125?9:4)+obstacleRisk58(c,o,d,lat,l,1.5)*230;
   cost+=mineRisk157(minePlans157,lat,l,Math.max(65,c.v),1.5)*390;
   if(pickup){let value=pickup.type==='repair'&&c.hp<=pol.repair?(c.hp<=25?220:c.role==='collect'?195:165):pickup.type==='boost'? (c.nitro<65?138:75):urgent?(pickup.type==='bullet'&&c.bullets===0?135:100):25;cost-=value*Math.max(0,1-Math.abs(l-pickup.lane)/90);}
   if(enemy&&!urgent&&mode!=='recover'&&c.role!=='pass'&&Math.abs(curve)<.65&&enemy.d>80){cost-=Math.max(0,75-Math.abs(l-enemyLane147))*cfg.pursuit*(c.role==='attack'||c.role==='revenge'?1.65:1.15);}
   if(block){cost-=Math.max(0,82-Math.abs(l-blockLane))*1.45; if(!clearLane(l,.35))cost+=55;}
   if(passReady&&!urgent&&!danger&&!block){if(clearLane(l))cost-=(vulnerable37?85:48)*pol.pass;else cost+=95;if(vulnerable37&&Math.abs(l-ahead.ol)<65)cost+=120;}
   if(shooter148){let aim=shooter148.ol+(shooter148.o.turn||0)*20;cost+=Math.max(0,62-Math.abs(l-aim))*memory24.pressure*.72;}
   if(aim38&&!urgent&&!block&&clearLane(l,.45)&&fixedHazard148<200){cost-=Math.min(95,Math.abs(l-aim38.aim)*1.15)*(c.role==='defend'?1.25:1);}
   if(danger){let q=danger,tt=clamp(threatTime,.15,.65),d=Math.min(Math.abs(l-lat),c.v*tt*.8),sign=Math.sign(l-lat),ang=p.a;let px=c.x+Math.cos(c.a)*c.v*tt-Math.sin(ang)*d*sign,py=c.y+Math.sin(c.a)*c.v*tt+Math.cos(ang)*d*sign;let sep=Math.hypot(px-q.x-q.vx*tt,py-q.y-q.vy*tt);cost+=Math.max(0,58-sep)*4;cost+=Math.abs(l-lat)<45?85:0;if(c.evade21?.until>elapsed)cost+=Math.abs(l-c.evade21.lane)*1.8;}

   if(!bridgeNear&&!danger)cost+=escapeLane56(c,traffic,lat,l);
   if(cost<best){best=cost;goal=l;}
  }
  c.goal20=clamp(goal,-215,215);c.tactic18=threat?'evade':urgent?'supply':block&&Math.abs(goal-blockLane)<45?'block':vulnerable37&&Math.abs(goal-ahead.ol)>=65?'pass':enemy&&mode==='combat'?'attack':ahead?'pass':mode;if(c.tactic18==='block')c.blocks23=(c.blocks23||0)+1;if(threat&&elapsed>(c.dodge20||0)){c.dodge20=elapsed+.48;c.evade21={until:elapsed+.52,lane:c.goal20,q:threat};c.stats21.dodges++;}
 }
 const planned=c.evade21?.until>elapsed?c.evade21.lane:(c.goal20??lat);let goal=safeGoal47(c,p,planned,lat);
 // Keep the current safe lane if a closing rear car makes a planned merge unsafe.
 // Actual threats and hazardous current lanes retain priority over this courtesy rule.
 if(!danger&&!bridgeNear)goal=mergeGoal159(c,p,traffic,lat,goal,minePlans157);
 // Limit lateral rate and maintain lookahead. No automatic braking simply because the road curves.
 c.lane=mix(c.lane??lat,goal,1-Math.exp(-dt*(danger?4.2:2.5)));
 const tx=future.x-Math.sin(future.a)*c.lane,ty=future.y+Math.cos(future.a)*c.lane;
 const error=wrap(Math.atan2(ty-c.y,tx-c.x)-c.a);let steer=clamp(error*2.9,-1,1);
 if(enemy&&!bridgeNear&&!danger&&mineRisk157(minePlans157,lat,goal,c.v)<.20&&mineRisk157(minePlans157,lat,lat,c.v)<.20&&mode!=='recover'&&Math.abs(error)<.34&&Math.abs(enemy.err)<.42&&Math.abs(curve)<.7&&Math.abs(lat)<145&&c.role!=='pass'&&Math.abs(wrap(enemy.err-error))<.44){const revenge=c.revengeUntil>elapsed&&enemy.o.id===c.revengeId;steer=mix(steer,clamp(enemy.err*3.6,-1,1),Math.min(.8,(revenge?.95:.72)*cfg.pursuit));}
 let want=NORMAL_SPEED;
 // Only brake for a real imminent impact or recovery from facing backwards.
 const traction=aiGrip92(c,grip45(c,p)),bend50=bendForecast50(p.s);want=Math.min(want,bendSpeed50(bend50,traction));if(traction<.94&&Math.abs(curve)>.35)want=Math.min(want,Math.max(145,NORMAL_SPEED*(.72+.28*traction)));if(Math.abs(error)>1.15)want=110;else if(Math.abs(error)>.78)want=166;
 want=brakeTraffic49(c,traffic,lat,goal,traction,want);
 want=obstacleBrake55(c,p,lat,goal,traction,want);
 // V165: shield may expire before the predicted contact; only ignore its covered time.
 want=mineBrake162(c,minePlans157,lat,goal,traction,want,Math.max(0,c.inv||0));
 // V139: permanently dry weather; retain the original normal-speed ceiling.
 want=Math.min(want,NORMAL_SPEED);const slopeAhead104=point(p.s+Math.max(65,c.v*.65));want=Math.min(want,descentLimit104(grade104(slopeAhead104.x,slopeAhead104.y,slopeAhead104.a),traction));const crest105=contactLoad105(slopeAhead104.x,slopeAhead104.y,slopeAhead104.a,c.v);want=Math.min(want,NORMAL_SPEED*(1-Math.max(0,1-crest105)*(.14+.22*(1-traction))));const roughAhead108=roughForecast108(p.s,lat,goal,c.v);want=Math.min(want,roughSpeed108(c,roughAhead108,Weather28.info(elapsed)));const recovery=recovery56(c,error,traction,steer,want);steer=recovery.steer;want=recovery.want;
 if(!danger&&!recovery.recovering)fireAI38(c,enemy,cfg);
 if(!conserveLead40(c)&&mineWindow38(c,follower)&&Math.random()<dt*cfg.mine*(c.ammo===1&&c.role!=='defend'?.65:1.6))drop(c);
 const longCurve=Math.abs(wrap(point(p.s+290).a-point(p.s+35).a));
 const safe=!recovery.recovering&&boostBendSafe52(bend50,traction)&&!bridgeNear&&!ice&&traction>=.86&&roughAhead108<.12&&blastLane118(c,p,lat,goal,blastSources,NITRO_SPEED)<.14&&mineRisk157(minePlans157,lat,goal,NITRO_SPEED,1.5)<.16&&!danger&&Math.abs(error)<.22&&Math.abs(lat)<170&&Math.abs(curve)<.65&&want===NORMAL_SPEED&&boostCorridor160(c,p,lat,goal,clearLane);
 const passing=safe&&passReady;
 const escaping=follower&&follower.back<230&&(aim38||c.hp<45||mode==='defend'&&(follower.o.boosting||follower.o.id===memory24.id&&memory24.boost>.45&&memory24.until>elapsed));
 c.boostTimer=Math.max(0,(c.boostTimer||0)-dt);
 if(!safe)c.boostTimer=0;
 if(safe&&c.boostTimer<=0&&c.nitro>=boostThreshold39(c,mode,passing,escaping)&&(passing||escaping||longCurve<.66))c.boostTimer=Math.min(passing?2.1:1.55,(c.nitro-3)/NITRO_DRAIN);
 return {steer,want,boost:safe&&c.boostTimer>0};
}
// V124: never move a wreck after a fatal obstacle contact.
// V176: obstacle impacts depend on closing normal velocity, not speedometer reading.
// Traffic is a heavier kinematic vehicle; retain its prescribed motion and resolve the racer.
function obstacleImpact176(c,o,nx,ny){
 const h=c.a+(c.slip45||0),vx=Math.cos(h)*c.v,vy=Math.sin(h)*c.v;
 const moving=o.type==='traffic27',ov=moving?velocity59(o):{x:0,y:0};
 const closing=-((vx-ov.x)*nx+(vy-ov.y)*ny);if(closing<=2)return null;
 const tx=-ny,ty=nx,tangent=(vx*tx+vy*ty)*.96;
 // Use the same mass-weighted impulse on both vehicles; static obstacles retain their rebound.
 const normal=moving?vx*nx+vy*ny+trafficImpulse180(c,o,nx,ny,closing).impulse/contactMass178(c):ov.x*nx+ov.y*ny+closing*.35;
 const rx=nx*normal+tx*tangent,ry=ny*normal+ty*tangent;
 // No instant 180-degree body flip on rebound: this arcade drivetrain has no reverse gear.
 const direction=Math.atan2(ry,rx),before=c.a;c.a=softAnalogContact187(c,closing)?before:wrap(before+clamp(wrap(direction-before),-.48,.48));
 c.v=Math.max(0,rx*Math.cos(c.a)+ry*Math.sin(c.a));capSpeed19(c);
 c.slip45=clamp(wrap(direction-c.a),-.15,.15);if(c.v<1e-6)c.slip45=0;c.gripMemory91=undefined;c.heading45=c.a;
 return {closing,heading:Math.atan2(-ny,-nx)};
}
// V183: shared normal impulse with bounded lateral mobility for lane-following traffic.
function trafficImpulse180(c,o,nx,ny,closing){
 const mass=o.vehicle==='armor'?5.5:o.vehicle==='truck'?4.0:1.45,carMass=contactMass178(c);
 const along=-(nx*Math.cos(o.a||0)+ny*Math.sin(o.a||0)),cross=nx*Math.sin(o.a||0)-ny*Math.cos(o.a||0);
 const mobility=armedTruck255(o)?.28:.55;return {along,cross,mobility,mass,impulse:Math.max(0,closing)/(1/carMass+(along*along+mobility*cross*cross)/mass)};
}
function trafficImpact179(c,o,nx,ny,closing,damageNow=true){
 if(o.type!=='traffic27'||!Number.isFinite(o.v)||!Number.isFinite(o.hp27)||o.hp27<=0||closing<=2)return;
 const {along,cross,mobility,mass,impulse}=trafficImpulse180(c,o,nx,ny,closing);
 o.v=clamp(o.v+along*impulse/mass,0,armedTruck255(o)?trafficCruise255(o):155);
 // V259: bounded cumulative lateral impulse, including simultaneous contacts.
 const cap=o.vehicle==='armor'?24:o.vehicle==='truck'?32:85,old=Number.isFinite(o.kickSide183)?o.kickSide183:0,next=clamp(old+cross*mobility*impulse/mass,-cap,cap);o.kickSide183=next;o.side58=clamp((Number.isFinite(o.side58)?o.side58:0)+next-old,-220,220);
 if(damageNow&&closing>65)trafficHit27(o,Math.min(7,(closing-65)*.04));
}
// V219: a truck fires one two-round burst per distinct racer contact. No repeat while touching.
function truckShot219(o,c,offset=0){if(!obstacles.includes(o)||o.hp27<=0||c.dead>0||c.finished)return false;const a=Math.atan2(c.y-o.y,c.x-o.x),x=o.x+Math.cos(a)*(o.r+2-offset),y=o.y+Math.sin(a)*(o.r+2-offset);o.gunAim219=a;shots.push({x,y,px:x,py:y,originX78:x,originY78:y,vx:Math.cos(a)*440,vy:Math.sin(a)*440,owner:o,life:1,...shotLaunch104(o,x,y,440,a),truck219:true});o.shots219=(o.shots219||0)+1;particles(x,y,'#ffcc7c',9,100);cue311('turretShot',x,y,false);return true;}
function truckContact219(o,c){
 if(!armedTruck255(o)||!obstacles.includes(o)||o.hp27<=0||c.dead>0||c.finished)return false;
 const contacts=o.contactCars219??=new Map();
 if(contacts.has(c)){contacts.set(c,0);return false;}
 contacts.set(c,0);
 // One two-round burst per contact episode, before any damage can destroy either vehicle.
 truckShot219(o,c);truckShot219(o,c,12);return true;
}
// V259: collision damage is independent of the gun burst and the cosmetic hit timer.
function truckCollisionDamage259(closing){return Math.round(clamp(4+Math.max(0,closing)*.025,4,12));}
function truckDefenseTick219(o){if(!armedTruck255(o)||!obstacles.includes(o)||o.hp27<=0)return;for(const [c,t] of o.contactCars219||[]){if(c.dead>0||c.finished){o.contactCars219.delete(c);continue;}if(Math.hypot(c.x-o.x,c.y-o.y)>o.r+CAR_OBSTACLE41+18){if(t===0)o.contactCars219.set(c,elapsed);else if(elapsed-t>.45)o.contactCars219.delete(c);}else o.contactCars219.set(c,0);}
 if(o.retaliation219){const due=o.retaliation219.filter(q=>q.at<=elapsed);o.retaliation219=o.retaliation219.filter(q=>q.at>elapsed);for(const q of due)truckShot219(o,q.c);}}
function obstacleContacts124(c){
 const contacts=obstacles;
 for(let o of contacts){
  if(c.dead>0||c.finished)break;if(contacts!==obstacles&&!obstacles.includes(o))continue;
  let dx=c.x-o.x,dy=c.y-o.y,d=Math.hypot(dx,dy),r=o.r+CAR_OBSTACLE41;
  if(d>=r)continue;
  const heavy=armedTruck255(o);
  const nx=d>.001?dx/d:-Math.cos(c.a),ny=d>.001?dy/d:-Math.sin(c.a);
  const contactX187=c.x,contactY187=c.y;c.x=o.x+nx*r;c.y=o.y+ny*r;
  if(c.pinEscape187?.o===o&&c.analogAssist187&&c===player&&!demo&&!c.route27){
   const q=nearest(c.x,c.y),edge=road/2-CAR_EDGE412;
   if(q.d>edge&&!narrowBridge220(bridgeAt25(q.s,85))){
    // Reconcile the two overlapping constraints gradually rather than ejecting the car.
    const x=q.x+(c.x-q.x)*edge/q.d,y=q.y+(c.y-q.y)*edge/q.d,dx=x-contactX187,dy=y-contactY187,k=Math.min(1,2.2/Math.max(.001,Math.hypot(dx,dy)));
    c.x=contactX187+dx*k;c.y=contactY187+dy*k;
    const z=nearest(c.x,c.y);if(z.d>edge){c.x=z.x+(c.x-z.x)*edge/z.d;c.y=z.y+(c.y-z.y)*edge/z.d;}
   }
  }
  // Aim from the resolved contact position, then keep the two-round burst independent of damage.
  const newHeavyContact=heavy&&truckContact219(o,c);
  const contact=obstacleImpact176(c,o,nx,ny);
  if(!contact&&!newHeavyContact)continue;
  const speed=contact?.closing||0,heading=contact?.heading??Math.atan2(-ny,-nx),traffic=o.type==='traffic27';
  // Apply both mechanical responses before any damage or chain explosion can destroy a car.
  if(traffic&&contact)trafficImpact179(c,o,nx,ny,speed,false);
  cue311(traffic?'trafficCrash':o.breakable26?'woodCrash':['gate','turret'].includes(o.type)?'gateCrash':'obstacle',c.x,c.y,localCar131(c),clamp(speed/130,.15,1));
  if(contact)suspensionKick57(c,heading,speed);
  // Every distinct heavy-truck contact hurts the racer, even a slow impact. A held overlap
  // does not keep draining HP or firing rounds. Preserve respawn invulnerability in damage().
  const amount=newHeavyContact?truckCollisionDamage259(speed):!heavy&&c.hit<=0&&speed>65?Math.min(7,speed*.028):0;
  if(amount>0){const dealt=damage(c,amount,null,'collision',heading+Math.PI);if(dealt>0&&c.dead<=0){particles(c.x,c.y,'#ffcf87',9,95);impact21(c.x,c.y,c.a,.8);}}
  // The heavy vehicle can still be damaged, but not repeatedly by the same held overlap.
  if(traffic&&speed>65&&(!heavy||newHeavyContact)&&obstacles.includes(o))trafficHit27(o,Math.min(7,(speed-65)*.04));
 }
}

// V167: convert continuous absolute heading into the existing rate-limited steering physics.
function steerToHeading187(c,target){let error=wrap(target.angle-c.a);const turn=c.turn||0;const committed=Math.abs(turn)>.05?turn:(c.steerInput||0);if(Math.abs(error)>Math.PI-.12&&Math.abs(committed)>.01)error=Math.sign(committed)*Math.abs(error);const strength=clamp(target.strength,0,1),gain=strength*(1.5-.5*strength);return clamp(error*2.8-.30*turn,-1,1)*gain;}
function playerSteering167(c){const left=held('left'),right=held('right');if(left||right)return (right?1:0)-(left?1:0);const target=window.touchHeading231?.()||window.gamepadHeading167?.();if(target&&Number.isFinite(target.angle)&&Number.isFinite(target.strength))return steerToHeading187(c,target);return clamp(window.gamepadSteer?.()||0,-1,1);}
// V187: absolute-heading manoeuvre assistance. No change to AI, keyboard, D-pad or classic steering.
// The automatic-forward drivetrain has no reverse gear; allow gentle low-speed turning
// while the driver actively requests a different heading, never while stunned or airborne.
function headingControl187(c){
 const target=window.touchHeading231?.()||window.gamepadHeading167?.();
 if(c!==player||demo||duo24||held('left')||held('right')||!target||!Number.isFinite(target.angle)||!Number.isFinite(target.strength)||target.strength<=0)return null;
 return target;
}
// When a solid obstacle overlaps the outer driving boundary, radial separation alone
// can trap the car between the two constraints. Choose a temporary tangent on the
// requested side, keep it until clear, then return to the exact requested heading.
function pinHeading187(c,target){
 if(!target||c.route27||c.stun>0||c.stop35>0||c.weaponStagger35>.23||c.v>85||target.strength<.18){c.pinEscape187=null;return null;}
 const p=nearest(c.x,c.y),edge=road/2-CAR_EDGE412;
 if(p.d<edge-14||narrowBridge220(bridgeAt25(p.s,85))||zoneAt25(p.s,lateral25(c,p),'lava')||!extraSafe26(p.s,lateral25(c,p))){c.pinEscape187=null;return null;}
 const nx=(c.x-p.x)/Math.max(.001,p.d),ny=(c.y-p.y)/Math.max(.001,p.d),tx=Math.cos(p.a),ty=Math.sin(p.a),dx=Math.cos(target.angle),dy=Math.sin(target.angle),along=dx*tx+dy*ty;
 // Do not autonomously steer against a deliberate outward command or reversal along the road.
 if(dx*nx+dy*ny>.42){c.pinEscape187=null;return null;}
 let pin=c.pinEscape187;
 if(pin&&(!obstacles.includes(pin.o)||Math.hypot(c.x-pin.o.x,c.y-pin.o.y)>pin.o.r+CAR_OBSTACLE41+22||Math.abs(along)>.5&&Math.sign(along)!==pin.dir))pin=c.pinEscape187=null;
 if(!pin){
  for(const o of obstacles){if(o.type==='traffic27'||o.amp>0)continue;const ox=c.x-o.x,oy=c.y-o.y,d=Math.hypot(ox,oy),r=o.r+CAR_OBSTACLE41;if(d>r+3||ox*nx+oy*ny<2)continue;
   // Only intervene if the ordinary separation point lies outside the legal road.
   const q=nearest(o.x+ox/Math.max(.001,d)*r,o.y+oy/Math.max(.001,d)*r);
   if(q.d<edge-1||dx*ox+dy*oy>r*.35)continue;
   const lateral=ox*tx+oy*ty;const dir=Math.abs(along)>.15?Math.sign(along):Math.abs(lateral)>2?Math.sign(lateral):1;
   pin=c.pinEscape187={o,dir};break;
  }
 }
 return pin?{angle:wrap(p.a+(pin.dir<0?Math.PI:0)),strength:target.strength}:null;
}
function playerControl187(c){
 const manual=manualDrive198(),brake=false,boostRequest=held('boost')||(!manual&&(!!keys.accel||!!window.mobileHeld?.('accel'))),target=headingControl187(c),was=c.analogAssist187;
 const throttle=manual?(brake?0:held('accel')?1:clamp(Math.max(window.touchHeading231?.()?.strength||0,window.gamepadThrottle198?.()||0),0,1)):1;
 const requested=throttle*(NORMAL_SPEED+24*(1-throttle));
 // V202: only bypass the turning speed limiter when Nitro can actually engage.
 // V203: once the tank is exhausted, require a fresh button press. Otherwise
 // regeneration across the 1-unit threshold pulses boost and the turn speed cap.
 if(manual){if(!boostRequest)c.nitroRelease203=false;else if(c.nitro<=1)c.nitroRelease203=true;}
 const boost=boostRequest&&(!manual||(!c.nitroRelease203&&!brake&&requested>76&&c.nitro>1&&c.stun<=0&&!(c.stop35>0)&&!(c.weaponStagger35>.23)));
 const digital=!target&&(held('left')||held('right')||Math.abs(window.gamepadSteer?.()||0)>.001);
 const absolute=window.gamepadAbsoluteMode190?.()===true;
 // V190: clear steering memory when handing absolute heading control to/from digital input.
 // This prevents a previous turn from biasing the antipodal lock or persisting after release.
 const source=target?'analog':digital?(held('left')||held('right')?'keyboard':'digital'):'neutral';
 if((was&&!target&&!digital)||(absolute&&c.steerSource190&&c.steerSource190!==source&&(source==='analog'||c.steerSource190==='analog'||source==='neutral'&&(c.steerSource190==='digital'||c.steerSource190==='keyboard')))){c.steerInput=0;c.turn=0;}
 c.steerSource190=source;c.analogAssist187=!!target;
 const pin=pinHeading187(c,target),active=pin||target,steer=active?steerToHeading187(c,active):playerSteering167(c);
 let want=brake?76:NORMAL_SPEED;
 if(active&&!boost&&!brake){
  const error=Math.abs(wrap(active.angle-c.a));
  const slow=clamp((error-.38)/1.32,0,1)*clamp(active.strength*2,0,1);
  want=mix(NORMAL_SPEED,54,slow);
 }
 if(pin)want=Math.min(want,54);
 if(manual){
  // Keep the manoeuvre speed cap; throttle remains independent of the boost request.
  want=brake?0:Math.min(want,requested);
  return {steer,want,brake,boost:boost&&!pin&&throttle>0,heading197:active?.angle,manual198:true,throttle198:throttle};
 }
 return {steer,want,brake,boost:boost&&!pin,heading197:active?.angle};
}
// V197: arrest only commanded yaw near the requested heading; retain impacts and slip.
function steeringStep197(c,ctrl,delta){
 if(!c.analogAssist187||!Number.isFinite(ctrl.heading197)||c.stun>0||c.stop35>0||c.weaponStagger35>.23||airHeight106(c)>.08)return delta;
 const error=wrap(ctrl.heading197-c.a);
 if(Math.abs(error)>.18)return delta;
 if(Math.abs(error)<1e-6||delta*error<0||Math.abs(delta)>=Math.abs(error)){
  c.turn=0;c.steerInput=0;
  return delta*error>0?error:0;
 }
 return delta;
}
function steeringRate187(c,ctrl){
 const rate=steeringRate178(c.v);
 if(!c.analogAssist187||Math.abs(ctrl.steer)<.001||c.stun>0||c.stop35>0||c.weaponStagger35>.23||airHeight106(c)>.08)return rate;
 return Math.max(rate,2.65*clamp(1-c.v/75,0,1));
}
// A low-energy contact must not repeatedly undo the driver's attempted turn.
function softAnalogContact187(c,closing){return !!c.analogAssist187&&c===player&&!demo&&!duo24&&c.v<58&&closing<45&&c.stun<=0&&c.stop35<=0;}
// V184: collect all armed triggers before damage can remove a triggering vehicle.
// V185: test the portion of the motion segment after arming; ignore teleport paths.
// V186: sample all blast recipients at the first valid contact fraction, not the end of the step.
const mineTime186=new WeakMap();
function sampleMotion186(o,motion,t){const p=motion?.get(o);return p&&Math.hypot(o.x-p.x,o.y-p.y)<=35?{x:mix(p.x,o.x,t),y:mix(p.y,o.y,t)}:o;}
function mineTimeOfContact186(m,o,r,motion,from=0){
 const p=sampleMotion186(o,motion,from);if(p===o)return Math.hypot(o.x-m.x,o.y-m.y)<r?1:Infinity;
 if(segmentDist(p.x,p.y,o.x,o.y,m.x,m.y)>=r)return Infinity;
 const t=shotEntry371(p.x,p.y,o.x,o.y,m.x,m.y,r);return Number.isFinite(t)?mix(from,1,t):Infinity;
}
function mineContact185(m,o,r,motion,from=0){return Number.isFinite(mineTimeOfContact186(m,o,r,motion,from));}
function collectMineTriggers184(dt,motion=null){const triggered=[];for(const m of mines){if(mineGap194(m)){m.life=0;continue;}const before=m.age;m.age+=dt;m.life-=dt;if(m.life<=0||m.age<=.7)continue;const from=dt>0?clamp((.7-before)/dt,0,1):0;let first=Infinity;for(const c of cars)if(c!==m.owner&&!c.finished&&c.dead<=0)first=Math.min(first,mineTimeOfContact186(m,c,MINE_TRIGGER412,motion,from));for(const o of obstacles)if(o.breakable26||o.type==='traffic27')first=Math.min(first,mineTimeOfContact186(m,o,45+(o.type==='traffic27'?o.r*(1-1/CAR_SCALE41):0),motion,from));if(Number.isFinite(first)){mineTime186.set(m,first);triggered.push(m);}}return triggered.sort((a,b)=>mineTime186.get(a)-mineTime186.get(b)||a.x-b.x||a.y-b.y||(a.owner?.id??0)-(b.owner?.id??0)||b.age-a.age);}
function stepMines184(dt,motion=null){if(!mines.length)return;const triggered=collectMineTriggers184(dt,motion),blastBatch183=new Map();for(const m of triggered){const t=mineTime186.get(m);for(const c of cars)if(!c.finished&&c.dead<=0){mineImpact37(c,m,blastBatch183,sampleMotion186(c,motion,t));}for(const o of [...obstacles]){if(!obstacles.includes(o))continue;const p=sampleMotion186(o,motion,t),amount=mineObjectDamage177(o,Math.hypot(p.x-m.x,p.y-m.y));if(amount>0){if(!trafficHit27(o,amount)&&o.breakable26)hitObstacle26(o,amount);}}blast21(m.x,m.y,.72,'mine',localCar131(m.owner)||Math.hypot(m.x-player.x,m.y-player.y)<MINE_DAMAGE412);particles(m.x,m.y,'#ffb059',30,170);m.life=0;}flushBlast183(blastBatch183);mines=mines.filter(m=>m.life>0);}
function pickupReach195(c,i){return airHeight106(c)<=2.5&&Math.hypot(i.x-c.x,i.y-c.y)<34;}
function pickupBlocked191(i){if(Number.isFinite(i.s)&&Number.isFinite(i.lane)){const b=bridgeAt25(i.s);if(gapOpen194(i.s,i.lane)||zoneAt25(i.s,i.lane,'lava')||(b&&Math.abs(i.lane)>b.width/2))return true;}return obstacles.some(o=>Math.hypot(o.x-i.x,o.y-i.y)<o.r+17);}
function pickupClock191(i,dt){if(i.cd<=0||!Number.isFinite(i.cd))return;i.cd=Math.max(0,i.cd-dt);if(i.cd===0&&(pickupBlocked191(i)||cars.some(c=>!c.finished&&c.dead<=0&&Math.hypot(c.x-i.x,c.y-i.y)<47)))i.cd=.25;}
// V217: select closest eligible vehicle after all movement, independent of array order.
function collectPickups217(eligible){
 for(const item of items){if(item.cd>0)continue;
  let c=null,best=Infinity;for(const candidate of eligible){if(candidate.dead>0||candidate.finished||!pickupReach195(candidate,item)||!pickupNeed47(candidate,item.type))continue;const d=Math.hypot(candidate.x-item.x,candidate.y-item.y);if(d<best-1e-7||(Math.abs(d-best)<=1e-7&&(!c||candidate.id<c.id))){c=candidate;best=d;}}
  if(!c||pickupBlocked191(item))continue;
  const beforeBullets46=c.bullets;item.cd=item.type==='bullet'?4:7;if(item.type==='bullet')c.bullets=Math.min(MAX_BULLETS,c.bullets+AMMO_PICKUP);if(item.type==='repair'){const beforeHP182=c.hp;c.hp=Math.min(100,c.hp+18);repairPanels63(c,beforeHP182);repairWear111(c);}if(item.type==='boost'){c.nitro=Math.min(100,c.nitro+45);c.pickups23=(c.pickups23||0)+1;}if(item.type==='mine')c.ammo=Math.min(MAX_MINES,c.ammo+MINE_PICKUP);if(localCar131(c)&&!demo)feedback132(({bullet:'pickupBullet',mine:'pickupMine',repair:'pickupRepair',boost:'pickupBoost'})[item.type]);if(c===player&&!demo){window.gamepadRumble?.(65,.12,.42);notify(item.type==='bullet'?tr28('s49')+'+'+(c.bullets-beforeBullets46)+' · '+c.bullets+'/'+MAX_BULLETS:item.type==='repair'?tr28('s50'):item.type==='mine'?tr28('s51'):'+45 nitro')}
 }
}
function update(dt){if(state==='menu'){for(let c of cars){let s=c.s+dt*125;c.s=s%len;let p=point(c.s);c.x=p.x-Math.sin(p.a)*c.lane;c.y=p.y+Math.cos(p.a)*c.lane;c.a=p.a;c.v=125;c.wheelPhase=((c.wheelPhase||0)+c.v*dt*.22)%3}return}if(state!=='race')return;if(count>0){let old=Math.ceil(count);count=Math.max(0,count-dt);if(count<1e-9)count=0;if(Math.ceil(count)!==old)feedback132(count<=0?'raceGo':'countTick');hudText74($('countdown'),count>1e-9?Math.ceil(count):'GO!');return}if(elapsed>.7&&$('countdown').textContent)$('countdown').textContent='';elapsed+=dt;const motionStart181=captureMotion181(),pickupEligible217=[];const snowWeather94=Weather28.info(elapsed);for(const c of cars){snowCoatStep94(c,snowWeather94,dt);surfaceCoatStep95(c,snowWeather94,dt);}updateHazards25(dt);updateExtra26(dt);trafficTick27(dt);if(toastTime>0&&(toastTime-=dt)<=0)$('toast').classList.remove('show');for(let c of cars){c.fire-=dt;c.emptyWarn-=dt;c.mineCD-=dt;c.hit-=dt;const shieldWas133=c.inv>0;c.inv-=dt;if(shieldWas133&&c.inv<=0&&localCar131(c)&&!demo&&c.dead<=0&&!c.finished)feedback132('shieldEnd');c.stun-=dt;c.weaponStagger35=Math.max(0,(c.weaponStagger35||0)-dt);c.stop35=Math.max(0,(c.stop35||0)-dt);if(c.dead>0){c.dead=Math.max(0,c.dead-dt);if(c.dead<=1e-8){respawn(c);continue}else continue}if(c.finished){resetAir106(c);resetRough107(c);c.v=Math.max(0,c.v-dt*100);c.contact105=mix(c.contact105??1,1,1-Math.exp(-dt*9));suspension56(c,dt);c.wheelPhase=((c.wheelPhase||0)+c.v*dt*.22)%3;continue}const rough107=roughAt107(c.x,c.y);wearStep111(c,dt,rough107,localWeather109(snowWeather94,c.x,c.y));roughStep107(c,dt,rough107);let isSecond=duo24&&c===player2;let isPlayer=c===player&&!demo;let ctrl=(isSecond||duo24&&isPlayer)?(window.duoControl24?.(isSecond?1:0)||{steer:0,want:76,boost:false}):isPlayer?playerControl187(c):ai(c,dt);if(isPlayer){if(duo24?window.duoHeld24?.(0,'fire'):held('fire'))fire(c);if(duo24?window.duoHeld24?.(0,'mine'):held('mine'))drop(c)}if(isSecond){if(window.duoHeld24?.(1,'fire'))fire(c);if(window.duoHeld24?.(1,'mine'))drop(c)}if(isPlayer&&audio&&!tireNodes62.length&&c.v>120&&(held('brake')||Math.abs(c.turn)>.8)&&elapsed-(c.lastSkidSound||-10)>.4){c.lastSkidSound=elapsed;beep(held('brake')?180:310,.13,'triangle',.018,'engine')}const surface25=nearest(c.x,c.y),traction57=airGrip106(c,contactGrip105(grip45(c,surface25),contactStep105(c,dt)));const oldX106=c.x,oldY106=c.y;c.grade104=grade104(c.x,c.y,c.a);const wasBoost132=c.boosting,wasBrake132=c.brake65,preBrake179=c.v;powertrain19(c,ctrl,dt,traction57,c.grade104);if(c.boosting!==wasBoost132){cue311(c.boosting?'nitroOn':'nitroOff',c.x,c.y,localCar131(c));if(isPlayer&&c.boosting)window.gamepadRumble?.(95,.35,.48);}if(c.brake65!==wasBrake132&&c.v>80)cue311(c.brake65?'brake':'brakeOff',c.x,c.y,localCar131(c));roughDrag107(c,dt,rough107);if(c.boosting)c.stats21.nitro+=dt;c.steerInput=mix(c.steerInput||0,ctrl.steer,1-Math.exp(-dt*(c.analogAssist187?(c.v<80?32:24):18)));c.turn=mix(c.turn||0,c.steerInput,1-Math.exp(-dt*(c.analogAssist187?(c.v<80?24:15):11)));c.wheelPhase=((c.wheelPhase||0)+c.v*dt*.22)%3;let onIce25=!c.route27&&zoneAt25(surface25.s,lateral25(c,surface25),'ice'),onOil26=!c.route27&&activeZone26(surface25.s,lateral25(c,surface25),'oil');if(localCar131(c)&&!demo&&onIce25&&!c.onIceAudio133)cue311('iceSlip',c.x,c.y,true,.85);c.onIceAudio133=!!onIce25;c.a+=steeringStep197(c,ctrl,c.turn*dt*steeringRate187(c,ctrl)*(c.stun>0?.65:1)*traction57*cornerBrake179(c,preBrake179,dt,traction57));if(c.weaponStagger35>0){c.a=wrap(c.a+(c.yaw35||0)*dt);c.yaw35*=Math.exp(-dt*6);if(c.stop35>0)c.v=0;}else c.yaw35=0;let motion37=drift37(c,dt,traction57);c.x+=motion37.x;c.y+=motion37.y;let p=routeProjection27(c);if(p.branch?branchSurface27(c,p):terrainDamage25(c,p,dt)||surfaceExtra26(c,p,dt))continue;let boundary=p.branch?branchBoundary101(shortcut27,p.u):road/2-CAR_EDGE412;if(p.d>boundary){let nx=(c.x-p.x)/p.d,ny=(c.y-p.y)/p.d;c.x=p.x+nx*boundary;c.y=p.y+ny*boundary;if(roadEdgeImpact177(c,nx,ny)&&c.dead>0)continue;}obstacleContacts124(c);if(c.dead>0)continue;airStep106(c,oldX106,oldY106,dt);p=routeProjection27(c,false);let delta=p.s-c.s;if(delta>len/2)delta-=len;if(delta<-len/2)delta+=len;if(Math.abs(delta)<90)c.progress+=delta;c.s=p.s;if(c===player&&!demo&&!duo24)trackRecordsV14(c);if(c.progress>=len*laps){c.finished=++finishCount;c.finishVisual191=elapsed;if(duo24){if(c===player||c===player2){duoFirst24??=elapsed;if(player.finished&&player2.finished){endDuo24();return}}}else if(c===player){if(!champ){endRace();return}champFinishAt=elapsed;feedback132('finishPending');notify(tr28('s48'));$('controls').hidden=true}continue;}suspension56(c,dt);damageEffects36(c,dt);if(airHeight106(c)<=.08&&c.v>100&&Math.abs(c.turn)>.57&&Math.random()<dt*23&&trails.length<420){for(let k of [-12,12]){let x=c.x-Math.cos(c.a)*22.5-Math.sin(c.a)*k,y=c.y-Math.sin(c.a)*22.5+Math.cos(c.a)*k;if(Math.random()<.45)particles(x,y,currentTheme==='neon'?'#7efbff':'#ffd59a',1,22)}}if(airHeight106(c)<=.08&&c.v>140&&Math.abs(c.turn)>.68&&Math.random()<dt*10&&smoke.length<145){smoke.push({x:c.x-Math.cos(c.a)*30,y:c.y-Math.sin(c.a)*30,vx:-Math.cos(c.a)*19,vy:-Math.sin(c.a)*19,life:.55,max:.55,r:3})}if(c.boosting&&Math.random()<dt*35)particles(c.x-Math.cos(c.a)*34.5,c.y-Math.sin(c.a)*34.5,'#89ecff',2,30);pickupEligible217.push(c);}
for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++)collision37(cars[i],cars[j]);collectPickups217(pickupEligible217);for(let q of shots)stepShot371(q,dt,motionStart181);shots=shots.filter(q=>q.life>0);stepMines184(dt,motionStart181);Spray53.step(dt);for(let item of items)pickupClock191(item,dt);for(const f of fx)stepFragment123(f,dt,snowWeather94);fx=fx.filter(f=>f.life>0);if(fx.length>400)fx.splice(0,fx.length-400);for(let t of trails)t.life-=dt;trails=trails.filter(t=>t.life>0);for(const f of smoke)stepSmoke113(f,snowWeather94,dt,elapsed);smoke=smoke.filter(f=>f.life>0);for(let e of impactBursts21)e.life-=dt;impactBursts21=impactBursts21.filter(e=>e.life>0);for(let f of rings)f.life-=dt;rings=rings.filter(f=>f.life>0);if(duo24&&duoFirst24!==null&&elapsed-duoFirst24>=45){endDuo24();return}if(champ&&champFinishAt!==null&&(finishCount===6||elapsed-champFinishAt>=30)){endRace();return}hudClock+=dt;if(hudClock>=.1){hudClock=0;hud()}}
// V37.1: resolve the first swept contact along the projectile, independent of array ordering.
function shotEntry371(ax,ay,bx,by,x,y,r){const dx=bx-ax,dy=by-ay,ox=ax-x,oy=ay-y,A=dx*dx+dy*dy,C=ox*ox+oy*oy-r*r;if(C<=0)return 0;if(A<=1e-12)return Infinity;const B=ox*dx+oy*dy,D=B*B-A*C;if(D<0)return Infinity;const t=(-B-Math.sqrt(D))/A;return t>=0&&t<=1?t:Infinity;}
// V44: find first exit from the drivable surface before resolving a later hit.
function shotOnRoad44(x,y){return nearest(x,y).d<=road/2+8||!!(shortcut27&&branchNearest27(x,y).d<=shortcut27.width/2+8);}
function shotExit44(ax,ay,bx,by,limit=1){if(!shotOnRoad44(ax,ay))return 0;const dx=bx-ax,dy=by-ay,n=Math.max(1,Math.ceil(Math.hypot(dx,dy)*limit/8));let last=0;for(let i=1;i<=n;i++){let t=limit*i/n;if(!shotOnRoad44(ax+dx*t,ay+dy*t)){let lo=last,hi=t;for(let j=0;j<7;j++){let m=(lo+hi)/2;if(shotOnRoad44(ax+dx*m,ay+dy*m))lo=m;else hi=m;}return hi;}last=t;}return Infinity;}
const SHOT_GRAVITY104=0;
function shotLaunch104(c,x,y,speed,a=c.a){return {z104:168,vz104:0};}
function shotHeight104(q,t){return q.z104+q.vz104*t-.5*SHOT_GRAVITY104*t*t;}
function shotGround104(q,ax,ay,bx,by,dt,limit=1){if(!Number.isFinite(q.z104))return Infinity;if(q.vz104===0&&SHOT_GRAVITY104===0)return q.z104<=151?0:Infinity;const dx=bx-ax,dy=by-ay,n=Math.max(1,Math.ceil(Math.hypot(dx,dy)*limit/10));const below=t=>shotHeight104(q,t*dt)<=terrain104(ax+dx*t,ay+dy*t).z+1; if(below(0))return 0;let last=0;for(let i=1;i<=n;i++){const t=limit*i/n;if(below(t)){let lo=last,hi=t;for(let j=0;j<8;j++){let m=(lo+hi)/2;if(below(m))hi=m;else lo=m;}return hi;}last=t;}return Infinity;}
function shotHitsHeight104(q,t,dt,o,obstacle=false){if(!Number.isFinite(q.z104))return true;const h=shotHeight104(q,t*dt)-terrain104(o.x,o.y).z-airHeight106(o);return h>=0&&h<=(obstacle?o.type==='traffic27'?48:42:32);}
// V105: first overlap of the horizontal circle and the vertical collision interval.
// Entry alone can miss a descending shot that enters the height band inside the target.
function shotContact105(q,ax,ay,bx,by,dt,o,r,obstacle=false){
 const entry=shotEntry371(ax,ay,bx,by,o.x,o.y,r);if(!Number.isFinite(entry)||!Number.isFinite(q.z104))return entry;
 const dx=bx-ax,dy=by-ay,ox=ax-o.x,oy=ay-o.y,A=dx*dx+dy*dy,B=ox*dx+oy*dy,C=ox*ox+oy*oy-r*r;
 const exit=A<1e-12?1:clamp((-B+Math.sqrt(Math.max(0,B*B-A*C)))/A,entry,1);
 const ground=terrain104(o.x,o.y).z+airHeight106(o),top=ground+(obstacle?o.type==='traffic27'?48:42:32),v=q.vz104*dt,g=.5*SHOT_GRAVITY104*dt*dt;
 const inside=t=>{const z=shotHeight104(q,t*dt);return z>=ground-1e-7&&z<=top+1e-7;};
 if(inside(entry))return entry;let best=Infinity;
 for(const h of [ground,top]){const D=v*v+4*g*(q.z104-h);if(D<0)continue;const roots=g>1e-12?[(v-Math.sqrt(D))/(2*g),(v+Math.sqrt(D))/(2*g)]:Math.abs(v)>1e-12?[(h-q.z104)/v]:[];for(const t of roots)if(t>=entry-1e-9&&t<=exit+1e-9&&inside(clamp(t,entry,exit)))best=Math.min(best,clamp(t,entry,exit));}
 return best;
}
// V181: swept relative contact, including movement within the current fixed step.
// Ignore respawns/teleports rather than inventing a path through the world.
function captureMotion181(){const m=new Map();for(const o of cars)if(!o.finished&&o.dead<=0)m.set(o,{x:o.x,y:o.y});for(const o of traffic27)if(obstacles.includes(o))m.set(o,{x:o.x,y:o.y});return m;}
function movingShotContact181(q,dt,travel,o,r,obstacle,motion){const p=motion?.get(o);if(!p||Math.hypot(o.x-p.x,o.y-p.y)>35)return shotContact105(q,q.px,q.py,q.x,q.y,travel,o,r,obstacle);const k=dt>0?travel/dt:0;return shotContact105(q,q.px,q.py,q.x-(o.x-p.x)*k,q.y-(o.y-p.y)*k,travel,{x:p.x,y:p.y,type:o.type,air106:o.air106},r,obstacle);}
function stepShot371(q,dt,motion=null){if(q.life<=0)return;const travel=Math.min(dt,q.life);q.life-=dt;q.px=q.x;q.py=q.y;q.x+=q.vx*travel;q.y+=q.vy*travel;let best=Infinity,target=null,obstacle=false;
 for(const o of obstacles){if(o===q.owner)continue;let t=movingShotContact181(q,dt,travel,o,o.r,true,motion);if(t<best){best=t;target=o;obstacle=true;}}
 for(const c of cars){if(c===q.owner||c.finished||c.dead>0)continue;let t=movingShotContact181(q,dt,travel,c,CAR_HIT41,false,motion);if(t<best){best=t;target=c;obstacle=false;}}
 const ground=shotGround104(q,q.px,q.py,q.x,q.y,travel,Math.min(1,best));const exit=Math.min(ground,shotExit44(q.px,q.py,q.x,q.y,Math.min(1,best)));if(Number.isFinite(exit)){q.x=mix(q.px,q.x,exit);q.y=mix(q.py,q.y,exit);q.life=0;cue311('ricochet',q.x,q.y,localCar131(q.owner),.55);return;}
 if(target){q.x=mix(q.px,q.x,best);q.y=mix(q.py,q.y,best);if(obstacle){cue311(target.type==='traffic27'?'bulletTraffic':'bulletObstacle',q.x,q.y,localCar131(q.owner));SurfaceFX45.impact(q.x,q.y,Math.atan2(q.vy,q.vx));if(!trafficHit27(target,trafficBulletDamage48(target)))hitObstacle26(target,10);}else if(damage(target,BULLET_HP48,q.owner,'bullet',Math.atan2(q.vy,q.vx))>0){if(q.owner.id<0)q.owner.hits25=(q.owner.hits25||0)+1;impact21(q.x,q.y,Math.atan2(q.vy,q.vx),.65);}q.life=0;return;}
 if(Number.isFinite(q.z104)){q.z104=shotHeight104(q,travel);q.vz104-=SHOT_GRAVITY104*travel;}
}
function segmentDist(ax,ay,bx,by,x,y){let dx=bx-ax,dy=by-ay,t=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(x-ax-dx*t,y-ay-dy*t)}
function standings(){return [...cars].sort((a,b)=>a.finished&&b.finished?a.finished-b.finished:a.finished?-1:b.finished?1:b.progress-a.progress)}// V74: update only changed HUD text, preserving live translations and exact gameplay values.
function hudText74(node,value){const text=String(value);if(node.textContent!==text)node.textContent=text;}
function hudMeter74(node,value){const pct=clamp(value,0,100);if(parseFloat(node.style.width)!==pct)node.style.width=pct+'%';}
function weatherLabel89(w){const labels={clear:['Quang','Clear'],rain:['Mưa','Rain'],heavyRain:['Mưa lớn','Heavy rain'],storm:['Giông','Storm'],snow:['Tuyết','Snow'],fog:['Sương','Fog'],wind:['Gió mạnh','Wind'],dust:['Bụi','Dust']};const pair=w.mode==='clear'&&w.wet>.16?['Đường ướt','Wet road']:w.mode==='clear'&&w.snow>.32?['Tuyết đọng','Snow cover']:w.mode==='clear'&&w.dust>.20?['Bụi đường','Dusty road']:labels[w.mode]||labels.clear;return L28(...pair);}
function hud(){if(!player)return;{const n=$('grade104');if(n)hudText74(n,player.route27?L28('Cầu đường tắt','Shortcut bridge'):player.roughLevel107>.2?L28('Đường gồ ghề','Rough road'):'');const sn=$('suspension111');if(sn){const w=wear111(player);sn.hidden=w<.06;hudText74(sn,L28('Treo ','Susp. ')+Math.round((1-w)*100)+'%');sn.style.color=w>.5?'#ffad79':'#e7d6a3';}}const order=standings();if(duo24&&player2){let q=player2; hudText74($('duoHud'),tr28('s52',(q.name),(order.indexOf(q)+1),(Math.min(laps,Math.max(1,Math.floor(q.progress/len)+1))),(laps),(Math.ceil(q.hp)),(q.bullets),(Math.round(q.nitro)),(q.dead>0?(q.respawnWaiting122?L28('Chờ chỗ an toàn','Waiting for space'):tr28('s53')+Math.ceil(q.dead)+'s'):q.finished?tr28('s54'):''))+' · '+L28('Mìn ','Mines ')+q.ammo+(q.hp>0&&q.hp<=20?' · '+L28('ĐC yếu','Engine low'):'')+(wear111(q)>.06?' · '+L28('Treo ','Susp. ')+Math.round((1-wear111(q))*100)+'%':''));}hudText74($('speed'),Math.round(player.v*1.15));hudText74($('rank'),`${order.indexOf(player)+1} / 6`); hudText74($('stageTag'),champ?tr28('s55',(champ.stage+1),(champ.tracks.length)):'');hudText74($('lap'),`${clamp(Math.floor(player.progress/len)+1,1,laps)} / ${laps}`);hudText74($('hpval'),Math.ceil(player.hp)+'%');const engineLabel51=$('engineLabel51');if(engineLabel51){const weak=player.hp>0&&player.hp<=20;hudText74(engineLabel51,weak?L28('NITRO · ĐC YẾU','NITRO · ENGINE LOW'):'NITRO');engineLabel51.style.color=weak?'#ffc76e':'';}hudMeter74($('hp'),player.hp);hudMeter74($('nitro'),player.nitro);hudText74($('mines'),player.ammo);hudText74($('mineHud46'),player.ammo);const mineLabel54=$('mineLabel54');if(mineLabel54)hudText74(mineLabel54,L28('MÌN','MINES'));$('bulletChip').classList.toggle('mine-empty54',player.ammo===0);hudText74($('bullets'),player.bullets);hudText74($('bulletHud'),player.bullets);$('bulletChip').classList.toggle('empty',player.bullets===0);$('fireButton').classList.toggle('empty',player.bullets===0);$('respawn').hidden=player.dead<=0;if(player.dead>0){hudText74($('respawnTime'),player.respawnWaiting122?'…':Math.ceil(player.dead));hudText74($('respawn').querySelector('small'),player.respawnWaiting122?L28('CHỜ VỊ TRÍ AN TOÀN','WAITING FOR CLEAR SPACE'):player.shortcutRespawn121?L28('VỀ ĐẦU ĐƯỜNG TẮT','RETURN TO SHORTCUT ENTRANCE'):L28('HỒI SINH SAU','RESPAWN IN'));}$('hp').style.background=player.hp<=25?'#f35b53':player.hp<=55?'#f7be50':'';let t=Math.floor(elapsed);hudText74($('clock'),String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0'))}
// V46: deterministic, bounded wreck fragments. Cosmetic only; independent of physics RNG.
function wreckFragments46(x,c,t,low){
 if(t>=1.55)return;const n=low?8:18;
 x.save();for(let j=0;j<n;j++){const k=j*(low?2:1),a=(k*2.399963+c.id*.81)+(c.deathA35||0)*.15,v=48+((k*37+c.id*11)%100),d=v*(1-Math.exp(-2.3*t))/2.3,z=Math.max(0,(40+k%5*15)*t-78*t*t),px=c.deathX+Math.cos(a)*d,py=c.deathY+Math.sin(a)*d;
 x.globalAlpha=(1-t/1.55)*.32;ellipse(x,px,py+2,4,2,'#07131b');x.globalAlpha=clamp((1-t/1.55)*1.4,0,1);x.save();x.translate(px,py-z);x.rotate(a+t*(k%2?5:-5));const w=3+k%4*1.1;poly(x,[[-w,-2],[w,-1],[w*.4,2.6],[-w*.7,1.7]],k%4===0?c.color:k%3===0?'#aeb9bd':'#343b40','#12191c');line(x,[[-w,-2],[w,-1]],'#d8d3c0',.7);x.restore();}x.restore();
}
// V53: persistent world-space tire spray, fixed-step simulation, deterministic cosmetic particles.
const Spray53=(()=>{
 let particles=[],clock=0,serial=0;const limit=168,period=.09;
 const soft67=Object.fromEntries(Object.entries({water:'#b5e5fa',snow:'#effaff',dust:'#d5a77e',rubber:'#b4bfc0'}).map(([kind,color])=>{const v=document.createElement('canvas');v.width=v.height=48;const x=v.getContext('2d'),g=x.createRadialGradient(24,24,1,24,24,24);g.addColorStop(0,color+'e8');g.addColorStop(.42,color+'a0');g.addColorStop(1,color+'00');x.fillStyle=g;x.fillRect(0,0,48,48);return [kind,v];}));
 function reset(){particles=[];clock=0;serial=0;}
 function step(dt){
  for(const p of particles){p.px=p.x;p.py=p.y;p.prevLife=p.life;p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.exp(-dt*3.2);p.vy*=Math.exp(-dt*3.2);}
  particles=particles.filter(p=>p.life>0);clock+=dt;if(clock<period)return;clock%=period;
  const surface89=Weather28.info(elapsed),wet=surface89.wet>.18||['rain','heavyRain','storm'].includes(weather27),snow=activeLayout==='snow'||weather27==='snow'||surface89.snow>.25,dust=activeLayout==='canyon'||activeLayout==='volcano'||weather27==='dust'||surface89.dust>.25;
  for(const c of cars){if(c.dead>0||c.finished||c.v<70||airHeight106(c)>.08)continue;
   const local=localWeather109(surface89,c.x,c.y),wetLocal=local.wet>.18||(wet&&(local.exposure109??1)>.55),snowLocal=snow&&(local.exposure109??1)>.35,dustLocal=dust&&(local.exposure109??1)>.35;const localWater=wetLocal&&!c.route27?Puddles90.depth(c.s,c.x,c.y,surface89):0;const slip=Math.abs(c.slip45||0),load=Math.abs(c.load46||0),amount=clamp((wetLocal||snowLocal?.26:dustLocal?.13:0)+localWater*.48+slip*3+load*.12,0,.85);if(amount<.15)continue;
   const a=c.a,ca=Math.cos(a),sa=Math.sin(a),life=snowLocal?.72:wetLocal?.48:.63;
   for(const side of [-1,1]){if(particles.length>=limit)break;const phase=++serial*2.399963,spread=13+18*amount+5*Math.sin(phase),rear=18*CAR_SCALE41,offset=side*10.4*CAR_SCALE41;
    particles.push({x:c.x-ca*rear-sa*offset,y:c.y-sa*rear+ca*offset,vx:-ca*(12+c.v*.08)-sa*side*spread,vy:-sa*(12+c.v*.08)+ca*side*spread,life,max:life,amount,kind:snowLocal?'snow':wetLocal?'water':dustLocal?'dust':'rubber'});}
  }
  // V91: traffic raises spray from its own rear wheels while residual water remains.
  if(surface89.wet>.18)for(const o of traffic27){
   if(!obstacles.includes(o)||o.down>elapsed||o.v<42||particles.length>limit-2)continue;
   const depth=Puddles90.depth(o.s,o.x,o.y,surface89),amount=clamp(localWeather109(surface89,o.x,o.y).wet*.23+depth*.48,0,.78)*clamp(o.v/100,.35,1);
   if(amount<.075)continue;
   const ca=Math.cos(o.a),sa=Math.sin(o.a),rear=(o.vehicle==='truck'?25:20)*CAR_SCALE41,half=10*CAR_SCALE41;
   for(const side of [-1,1]){const spread=12+amount*22,life=.50;
    particles.push({x:o.x-ca*rear-sa*side*half,y:o.y-sa*rear+ca*side*half,vx:-ca*(12+o.v*.12)-sa*side*spread,vy:-sa*(12+o.v*.12)+ca*side*spread,life,max:life,amount,kind:'water',traffic91:true});}
  }
 }
 function pose(p,alpha){alpha=clamp(alpha,0,1);return {x:mix(p.px??p.x,p.x,alpha),y:mix(p.py??p.y,p.y,alpha),age:clamp(1-mix(p.prevLife??p.life,p.life,alpha)/p.max,0,1)};}
 function draw(c,low,alpha=1){c.save();const inherited=c.globalAlpha;for(let i=0;i<particles.length;i+=low?3:1){const p=particles[i],q=pose(p,alpha),age=q.age,r=2+age*(p.kind==='dust'?14:9),fade=p.amount*(1-age)**1.5;c.globalAlpha=inherited*fade*.75;
  if(p.kind==='water'){line(c,[[q.x,q.y],[q.x-p.vx*.07,q.y-p.vy*.07]],'#d9f4ff',1.3+age*1.4);}
  if(low){ellipse(c,q.x,q.y,r*.7,r*.45,p.kind==='snow'?'#e8f8ff':p.kind==='dust'?'#d5a77e':p.kind==='water'?'#a4d9f1':'#b4bfc0');}
  else{c.save();c.translate(q.x,q.y);c.rotate(Math.atan2(p.vy,p.vx));const length=r*(p.kind==='water'?2.4:1.7),width=r*(p.kind==='water'?.9:1.3);c.drawImage(soft67[p.kind],-length,-width,length*2,width*2);c.restore();}
 }c.restore();}
 function resetInterpolation(){for(const p of particles){p.px=p.x;p.py=p.y;p.prevLife=p.life;}}
 return {reset,step,draw,pose,resetInterpolation,info:()=>particles.map(p=>({...p}))};
})();
// V52: retained helper for reference; V53 draws persistent particles in world coordinates.
function tireSpray52(c,car,t,low,wet){if(car.v<70||car.dead>0||state!=='race')return;const slip=Math.abs(car.slip45||0),speed=clamp(car.v/NORMAL_SPEED,0,1.5),load=Math.abs(car.load46||0),amount=clamp((wet?.28:.08)+slip*3+load*.16,0,.85);if(amount<.15)return;
 const snow=activeLayout==='snow',dust=activeLayout==='canyon'||activeLayout==='volcano',color=snow?'#d9efff':wet?'#a9d9f2':dust?'#d9ab7b':'#b4c1ba';
 c.save();for(let side of [-1,1])for(let j=0;j<(low?3:7);j++){const phase=((t*.0025+j*.173+car.id*.131+side*.07)%1+1)%1;const x=-14-phase*(14+26*speed),y=side*(10.4+phase*(3+slip*24));c.globalAlpha=amount*(1-phase)*.68;ellipse(c,x,y,1.5+phase*3.4,.8+phase*1.3,color);}c.restore();}
// V57: contact normal uses the actual slip heading, not only the drawn body axis.
// V177: road-edge impact uses the normal component of actual velocity.
// Soft scrapes retain tangential momentum; a direct impact cannot instantly reverse the body.
function roadEdgeImpact177(c,nx,ny){
 const h=c.a+(c.slip45||0),vx=Math.cos(h)*c.v,vy=Math.sin(h)*c.v,closing=vx*nx+vy*ny;
 if(closing<=2)return false;
 const tx=-ny,ty=nx,tangent=(vx*tx+vy*ty)*.97,rx=tx*tangent-nx*closing*.25,ry=ty*tangent-ny*closing*.25;
 const before=c.a,dir=Math.hypot(rx,ry)>1e-6?Math.atan2(ry,rx):before;
 c.a=softAnalogContact187(c,closing)?before:wrap(before+clamp(wrap(dir-before),-.48,.48));c.v=Math.max(0,rx*Math.cos(c.a)+ry*Math.sin(c.a));capSpeed19(c);
 c.turn*=mix(.92,.35,clamp(closing/140,0,1));c.slip45=c.v>1e-6?clamp(wrap(dir-c.a),-.15,.15):0;c.gripMemory91=undefined;c.heading45=c.a;
 const heading=Math.atan2(ny,nx);cue311('scrape',c.x,c.y,localCar131(c),clamp(closing/130,.15,1));suspensionKick57(c,heading,closing);
 if(closing>65&&c.hit<=0){damage(c,Math.min(5,(closing-65)*.035),null,'collision',heading+Math.PI);if(c.dead<=0)particles(c.x,c.y,'#e3d7ad',5,60);}
 return true;
}
// Retain the legacy helper for diagnostics; the road uses roadEdgeImpact177.
function contact57(c,nx,ny,restitution,outward){
 const heading=c.a+(c.slip45||0),vx=Math.cos(heading),vy=Math.sin(heading),dot=vx*nx+vy*ny;
 if(outward?dot<=0:dot>=0)return null;
 const rx=vx-restitution*dot*nx,ry=vy-restitution*dot*ny;
 c.a=Math.atan2(ry,rx);c.heading45=c.a;c.slip45=0;
 return {dot,heading:Math.atan2(outward?ny:-ny,outward?nx:-nx)};
}
// Cosmetic impact impulse only: local longitudinal/lateral spring velocities.
function suspensionKick57(c,heading,strength){
 const amount=clamp(strength/140,0,1)*17,local=wrap(heading-c.a);
 c.pitch56Vel=clamp((c.pitch56Vel||0)+Math.cos(local)*amount,-22,22);
 c.roll56Vel=clamp((c.roll56Vel||0)+Math.sin(local)*amount,-22,22);
}
// V56: critically damped cosmetic suspension; wheel positions and collision geometry unchanged.
function suspension56(c,dt){
 const v=clamp(c.v/NORMAL_SPEED,0,1.5),pitch=clamp(-(c.load46||0)-(c.grade104||0)*1.5+(c.roughPitch107||0)*13,-1,1),roll=clamp((c.turn||0)*v*v-(c.slip45||0)*2+windRoll93(c,Weather28.info(elapsed)),-1,1);
 const targets=c.finished?[0,0]:[pitch*1.15,roll*1.25];
 for(let i=0;i<2;i++){const key=i?'roll56':'pitch56',vel=key+'Vel',x=c[key]||0,u=c[vel]||0,omega=15,e=Math.exp(-omega*dt),d=x-targets[i],j=u+omega*d;c[key]=clamp(targets[i]+(d+j*dt)*e,-1.5,1.5);c[vel]=(u-omega*j*dt)*e;}
}
// V60: cached rolling tire artwork, 12 tread phases and 3 speed-dependent detail bands.
const wheelFrames60=Array.from({length:3},(_,band)=>Array.from({length:12},(_,frame)=>{
 const v=document.createElement('canvas');v.width=96;v.height=56;const c=v.getContext('2d');c.translate(48,28);c.scale(5.5,5.5);
 rr(c,-7.3,-3.8,14.6,7.6,2,grad(c,0,-4,0,4,[[0,'#68727a'],[.17,'#29363f'],[.44,'#141d25'],[.73,'#0a1117'],[1,'#37464e']]),'#0b1720');
 c.save();c.beginPath();c.roundRect(-6.9,-3.25,13.8,6.5,1.5);c.clip();let shift=frame/4;
 for(let j=-9+shift;j<9;j+=3){c.globalAlpha=[.58,.33,.14][band];line(c,[[j,-3.4],[j+.65,-1.5],[j-.65,1.5],[j,3.4]],'#788b95',band===2?1.35:.58);}
 // V75: molded shoulder blocks and twin grooves; baked once, no per-frame paths.
 c.globalAlpha=[.68,.42,.20][band];for(let j=-9+shift;j<9;j+=3){for(const side of [-1,1])line(c,[[j,side*3.2],[j+.85,side*2.3]],'#a4b3b9',.45);}
 c.globalAlpha=.75;for(let y of [-1.6,1.6])line(c,[[-7,y],[7,y]],'#101c26',.75);c.restore();
 rr(c,-3.25,-2.25,6.5,4.5,1.3,grad(c,-3,-2,3,2,[[0,'#d4e0df'],[.36,'#718993'],[.68,'#384c59'],[1,'#b3c5cb']]),'#263c49');rr(c,-1.25,-1.25,2.5,2.5,.7,'#263943');line(c,[[-2.7,-1.65],[-1.7,-1.65]],'#f0f7fa',.5);for(const side of [-1,1]){line(c,[[-2.65,side*1.4],[-1.3,side*.65]],'#c6d4dc',.4);line(c,[[2.65,side*1.4],[1.3,side*.65]],'#223542',.42);}ellipse(c,0,0,.54,.54,'#b5c2ca');
 // V140: molded shoulder edge and brushed-metal hub, baked into the existing wheel atlas.
 for(const side of [-1,1]){line(c,[[-5.7,side*3.28],[-3.8,side*3.48],[3.8,side*3.48],[5.7,side*3.28]],side<0?'#a4b4bd70':'#080e17c0',.32);line(c,[[-2.65,side*1.92],[1.9,side*1.92]],side<0?'#f1f7fcad':'#1b2e3d88',.25);}
 // V174: recessed lug sockets and fine tread sipes in the existing 36-frame atlas.
 c.save();c.beginPath();c.roundRect(-6.9,-3.25,13.8,6.5,1.5);c.clip();c.globalAlpha=[.55,.30,.10][band];
 for(let j=-9+shift;j<9;j+=3)for(const side of [-1,1])line(c,[[j+1.15,side*3.1],[j+1.55,side*2.45]],'#0b151d',.32);c.restore();
 for(const x of [-2.05,2.05])for(const y of [-.85,.85]){ellipse(c,x,y,.38,.38,'#142632');ellipse(c,x-.09,y-.10,.17,.17,'#c0d0d7');}
 // V230: baked sidewall bevel and recessed hub rim; no additional runtime draw calls.
 for(const side of [-1,1]){line(c,[[-5.3,side*2.95],[-3.6,side*3.12],[3.6,side*3.12],[5.3,side*2.95]],side<0?'#b5c2c878':'#050b11a0',.28);line(c,[[-2.8,side*1.75],[-1.7,side*1.9],[1.7,side*1.9],[2.8,side*1.75]],side<0?'#d9e6ed80':'#182d3b99',.24);}
 return v;
}));
function wheelIndex60(phase){return Math.floor(((phase%3+3)%3)*4)%12;}
function wheelPose60(prev,current,alpha){return ((prev+((current-prev+3)%3)*alpha)%3+3)%3;}
// V86: continuous cosmetic axle load, driven by the same spring pose as the body.
function chassisPose86(c,alpha=1,interpolate=false){
 const t=interpolate?clamp(alpha,0,1):1,p=c.prev||{};
 const smooth=(key,value)=>mix(p[key]??value,value,t);
 return {pitch:smooth('pitch',c.pitch56||0),roll:smooth('roll',c.roll56||0),speed:smooth('speed86',c.v||0),load105:smooth('contact105',c.contact105??1),air106:airPose106(c,alpha,interpolate)};
}
function wheelCompression86(pose,front,side){
 return clamp((front?1:-1)*pose.pitch*.36+side*pose.roll*.34+((pose.load105??1)-1)*1.2,-1,1);
}
function drawWheel60(c,phase,v,compression=0){let band=v<75?0:v<165?1:2;c.drawImage(wheelFrames60[band][wheelIndex60(phase)],-48/5.5,-28/5.5,96/5.5,56/5.5);if(Math.abs(compression)>.015){c.save();const opacity67=c.globalAlpha;c.globalAlpha=opacity67*Math.abs(compression)*(compression>0?.48:.24);rr(c,-6.2,compression>0?1.4:-2.9,12.4,1.5,.7,compression>0?'#020c13':'#bfdae5');c.restore();}}
// V65: cached light textures, no gradient creation in the render loop.
const light65=(()=>{const plume=document.createElement('canvas');plume.width=160;plume.height=48;const p=plume.getContext('2d');p.translate(160,24);p.scale(4,4);const g=p.createLinearGradient(-40,0,0,0);for(const [t,col] of [[0,'#19a5ff00'],[.24,'#278dff35'],[.57,'#28bbef9a'],[.83,'#9cefffdd'],[1,'#f6ffff']])g.addColorStop(t,col);p.beginPath();p.moveTo(0,-3.1);p.bezierCurveTo(-12,-4,-30,-1,-40,0);p.bezierCurveTo(-30,1,-12,4,0,3.1);p.closePath();p.fillStyle=g;p.fill();const halo=document.createElement('canvas');halo.width=halo.height=48;const h=halo.getContext('2d'),r=h.createRadialGradient(24,24,0,24,24,24);for(const [t,col] of [[0,'#ffded8ff'],[.25,'#ff4035b0'],[.65,'#ff251b35'],[1,'#ff110000']])r.addColorStop(t,col);h.fillStyle=r;h.fillRect(0,0,48,48);const lamp=document.createElement('canvas');lamp.width=lamp.height=48;const l=lamp.getContext('2d'),lg=l.createRadialGradient(24,24,0,24,24,24);for(const [t,col] of [[0,'#f5ffff'],[.22,'#c6eeffc0'],[.58,'#6ac8ff38'],[1,'#6ac8ff00']])lg.addColorStop(t,col);l.fillStyle=lg;l.fillRect(0,0,48,48);return {plume,halo,lamp};})();
function brakeGlow65(c){if(c.dead>0||c.finished||(state!=='race'&&state!=='paused'))return 0;return clamp(Math.max(c.brake65?.58:0,-(c.load46||0)),0,1);}
// V78: bounded, frame-rate independent cosmetic boost envelope; never changes engine state.
function boostStep78(c,dt){const before=clamp(c.boostGlow78??(c.boosting?1:0),0,1);c.prevBoost78=before;if(c.finished||c.dead>0){c.prevBoost78=c.boostGlow78=0;return;}const target=c.boosting?1:0;c.boostGlow78=mix(before,target,1-Math.exp(-Math.max(0,dt)*(target?18:11)));if(c.boostGlow78<.005)c.boostGlow78=0;}
function boostPose78(c,alpha=1){if(c.dead>0||c.finished)return 0;const g=clamp(c.boostGlow78??(c.boosting?1:0),0,1);return mix(c.prevBoost78??g,g,clamp(alpha,0,1));}
function exhaust65(x,c,low){const glow=c.renderBoost78??boostPose78(c);if(glow<.005)return;x.save();const opacity67=x.globalAlpha;for(const side of [-1,1]){const phase=visualTime*.025+c.id*1.7+side*2.1,len=(28+4*Math.sin(phase)+2*Math.sin(phase*2.1))*(.35+.65*glow);x.globalAlpha=opacity67*.9*glow;x.drawImage(light65.plume,-21-len,side*6-5,len,10);if(!low){x.globalAlpha=opacity67*.24*glow;x.drawImage(light65.plume,-21-len*1.18,side*6-7,len*1.18,14);}}x.restore();}
// V75: lamp lenses follow the actual six body silhouettes, including the narrow Formula nose.
const lampGeometry75=[[21,5.5,-24,6],[17,1.7,-23,7.8],[22,5.5,-23,7],[22,6,-22,7.5],[23,4.5,-23,6],[21,6,-23,7.5]];
function rearLights65(x,c,low,night,brake=brakeGlow65(c)){x.save();const opacity67=x.globalAlpha,[front,frontY,rear,rearY]=lampGeometry75[c.model??0]||lampGeometry75[0];for(const side of [-1,1]){const fy=side*frontY,y=side*rearY;if(night&&!low){x.globalAlpha=opacity67*.38;x.drawImage(light65.lamp,front-5.5,fy-5.5,11,11);x.globalAlpha=opacity67;}rr(x,front-1.8,fy-1.1,3.6,2.2,.8,night?'#f0ffff':'#bddeea');if(!low)rr(x,front-.7,fy-.45,1.5,.9,.3,'#faffff');rr(x,rear-1.5,y-1.1,3.6,2.2,.8,brake>.2?'#ffb09c':'#ca3932');if(brake>.04||night){x.globalAlpha=opacity67*((night?.18:.04)+brake*.46);x.drawImage(light65.halo,rear-7.5,y-7,15,14);x.globalAlpha=opacity67;if(!low&&brake>.2){x.globalAlpha=opacity67*(brake*.85);rr(x,rear-1.4,y-.58,2.9,1.16,.5,'#fff1d8');x.globalAlpha=opacity67;}}}x.restore();}

// V94: snow adhesion evolves independently of traction and gameplay RNG.
function snowCoatStep94(c,w,dt){
 const prev=clamp(c.snowCoat94||0,0,1);c.prevSnowCoat94=prev;
 if(c.dead>0){c.prevSnowCoat94=c.snowCoat94=0;return;}
 const blend=clamp(w.blend??1,0,1),fall=mix(w.old==='snow'?1:0,w.mode==='snow'?1:0,blend),speed=clamp((c.v||0)/NITRO_SPEED,0,1);
 const target=fall*(1-shelter109(c.x,c.y))*(1-.64*speed)*(c.boosting?.55:1),tau=target>prev?5:Math.max(1.1,14/(1+speed*3+(w.wet||0)*2+(c.boosting?3:0)));
 c.snowCoat94=clamp(mix(prev,target,1-Math.exp(-Math.max(0,dt)/tau)),0,1);
 if(target===0&&c.snowCoat94<.001)c.snowCoat94=0;
}
function snowCoatPose94(c,alpha=1){const v=c.snowCoat94||0;return clamp(mix(c.prevSnowCoat94??v,v,clamp(alpha,0,1)),0,1);}
// V95: bounded cosmetic water film and road grime, independent of physics and RNG.
function syncSurfaceCoat95(c){c.prevWetCoat95=c.wetCoat95||0;c.prevDirtCoat95=c.dirtCoat95||0;}
function resetSurfaceCoat95(c){c.wetCoat95=c.dirtCoat95=0;syncSurfaceCoat95(c);}
function surfaceCoatStep95(c,w,dt){
 syncSurfaceCoat95(c);if(c.dead>0){resetSurfaceCoat95(c);return;}
 w=localWeather109(w,c.x,c.y);const speed=clamp((c.v||0)/NITRO_SPEED,0,1),wet=clamp(w.wet||0,0,1),dust=clamp(w.dust||0,0,1),f=clamp(w.blend??1,0,1);
 const rain=k=>k==='rain'?.58:k==='heavyRain'||k==='storm'?1:0,fall=mix(rain(w.old),rain(w.mode),f)*(w.exposure109??1);
 const water=clamp(fall*(1-.48*speed)+wet*speed*.45,0,1)*(c.boosting?.76:1);
 const grime=clamp(dust*(.28+.72*speed)*(1-.85*fall)+wet*dust*.20,0,1);
 const step=(prev,target,tau)=>{const v=mix(prev,target,1-Math.exp(-Math.max(0,dt)/tau));return v<.001&&target===0?0:clamp(v,0,1);};
 c.wetCoat95=step(c.prevWetCoat95,water,water>c.prevWetCoat95?2.8:8/(1+speed*2+(c.boosting?2:0)));
 c.dirtCoat95=step(c.prevDirtCoat95,grime,grime>c.prevDirtCoat95?6:36/(1+fall*12+wet*2));
}
function surfaceCoatPose95(c,alpha=1){const a=clamp(alpha,0,1),w=c.wetCoat95||0,d=c.dirtCoat95||0;return [clamp(mix(c.prevWetCoat95??w,w,a),0,1),clamp(mix(c.prevDirtCoat95??d,d,a),0,1)];}
function drawSurfaceCoat95(g,c,style,alpha=1,traffic=false){const [wet,dirt]=surfaceCoatPose95(c,alpha);if(wet<.008&&dirt<.008)return;
 const art=surfaceArt95(style,traffic),w=traffic?108:64,h=traffic?72:40,opacity=g.globalAlpha;g.save();
 if(dirt>=.008){g.globalAlpha=opacity*dirt*.9;g.drawImage(art.dirt,-w/2,-h/2,w,h);}
 if(wet>=.008){g.globalAlpha=opacity*wet*.78;g.drawImage(art.wet,-w/2,-h/2,w,h);}
 g.restore();}
function drawSnowCoat94(ctx,c,style){const amount=c.renderSnow94??snowCoatPose94(c);if(amount<.008)return;ctx.save();ctx.globalAlpha*=amount*.9;ctx.drawImage(snowBody94[style],-32,-20,64,40);ctx.restore();}
function shieldPose124(inv){return clamp(inv/1.8,0,1);}
function drawShield124(g,inv,low){const k=shieldPose124(inv);if(k<=0)return;g.save();const a=g.globalAlpha;g.lineCap='round';if(!low){g.globalAlpha=a*(.08+.12*k);g.fillStyle='#74e9d4';g.beginPath();g.ellipse(0,0,30,19,0,0,TAU);g.fill();g.globalAlpha=a;}g.strokeStyle='#6de0d780';g.lineWidth=1;g.beginPath();g.ellipse(0,0,29,18,0,0,TAU);g.stroke();g.strokeStyle=k<.25?'#ffd07a':'#b7fff2';g.lineWidth=2.2;g.beginPath();g.ellipse(0,0,29,18,0,-Math.PI/2,-Math.PI/2+TAU*k);g.stroke();g.restore();}
// V142: keep health indicators readable on compact screens without scaling vehicle hitboxes.
function healthBar142(cssScale){const k=Math.max(.01,cssScale);return {w:Math.max(51,Math.min(85,15/k)),h:Math.max(5,Math.min(10,2/k))};}
let healthMetrics142={w:51,h:5};
function carDraw(c){let x=ctx;if(c.dead>0){let t=clamp(RESPAWN_SECONDS-c.dead,0,RESPAWN_SECONDS);x.save();if(c.fall117){drawSunk117(x,c,t);}else{x.save();x.translate(c.deathX,c.deathY);x.rotate(c.deathA35??c.a);x.scale(CAR_SCALE41,CAR_SCALE41);ellipse(x,0,0,24,13,'#14252e80');x.restore();}if(t<1.05&&!c.fall117){x.save();x.translate(c.deathX,c.deathY);x.rotate(c.deathA35??c.a);x.scale(CAR_SCALE41,CAR_SCALE41);if(c.model===3||c.model===5)x.scale(1,1.08);x.globalAlpha=Math.max(0,1-t/1.05);x.filter='grayscale(1) brightness(0.32)';x.drawImage(trim67[c.model??0],-32,-20,64,40);x.filter='none';x.restore();}if(!c.fall117)wreckFragments46(x,c,t,$('quality').value==='low'||$('quality').value==='auto'&&autoLightV12);if(t<.65&&!c.fall117){let radius=12+t*110;x.globalAlpha=1-t/.65;x.strokeStyle='#ffbc55';x.lineWidth=5;x.beginPath();x.arc(c.deathX,c.deathY,radius,0,TAU);x.stroke();x.globalAlpha=1}x.font='bold 15px system-ui';x.textAlign='center';x.fillStyle='#ffdd8d';x.fillText(c.respawnWaiting122?'↻ …':'↻ '+Math.ceil(c.dead),c.deathX,c.deathY-30);x.restore();return} const opacity67=x.globalAlpha; x.save();x.translate(c.x,c.y);x.rotate(c.renderA??c.a);x.scale(CAR_SCALE41,CAR_SCALE41);
carShadow62(x,c);
const lift105=clamp(1-(c.renderChassis86?.load105??c.contact105??1),0,.36),air=c.renderChassis86?.air106??airHeight106(c),angle=c.renderA??c.a;
// Body and wheels lift together, the shadow stays at ground position.
if(c.landing106>.10&&air<.08){x.save();x.globalAlpha*=.24*clamp(c.landing106,0,1);for(const side of [-1,1])x.drawImage(softSmokeV12,-23,side*10-6,20,12);x.restore();}
x.translate(-Math.sin(angle)*air*.8,-Math.cos(angle)*air*.8-lift105*5);x.scale(1+lift105*.045+air*.004,1+lift105*.045+air*.004);
const low65=vehicleLow141();exhaust65(x,c,low65);
let style=c.model??0,wide=style===3||style===5?1.08:1; x.scale(1,wide);const turn72=c.renderTurn72??c.turn??0,pose86=c.renderChassis86??chassisPose86(c);
for(let yy of [-10.4,10.4])for(let xx of [-13,13]){x.save();x.translate(xx,yy);if(xx>0)x.rotate(turn72*.33);drawWheel60(x,c.renderWheel60??c.wheelPhase??0,pose86.speed,wheelCompression86(pose86,xx>0,Math.sign(yy)));x.restore()}
x.save();x.translate(pose86.pitch,pose86.roll);
x.drawImage(trim67[style],-32,-20,64,40);bodySheen50(x,c,style);drawSurfaceCoat95(x,c,style,c.renderCoatAlpha95??1);drawSnowCoat94(x,c,style);stormBody97(x,c,style,stormFrame97,low65);tunnelGlint110(x,c,style,false,low65);drawBlastBody120(x,c,style,false,low65,c.renderCoatAlpha95??1);rearLights65(x,c,low65,$('lighting').value==='night',c.renderBrake72??brakeGlow65(c));
// Body load shading suggests pitch/weight transfer without distorting the hitbox.
const pitch86=clamp(pose86.pitch/1.5,-1,1),roll86=clamp(pose86.roll/1.5,-1,1);if(Math.abs(pitch86)>.015){x.globalAlpha=opacity67*Math.abs(pitch86)*.28;line(x,[[pitch86>0?15:-18,-7],[pitch86>0?22:-23,0],[pitch86>0?15:-18,7]],'#fff5df',1.3);}if(Math.abs(roll86)>.015){x.globalAlpha=opacity67*Math.abs(roll86)*.27;line(x,[[-16,Math.sign(roll86)*8],[1,Math.sign(roll86)*9],[17,Math.sign(roll86)*7]],'#101820',2);}x.globalAlpha=opacity67;
const damageStage=condition36(c),localDamage63=drawDamage112(x,c,style,low65);
if(!localDamage63&&damageStage>=1){line(x,[[-13,8],[-7,5],[-3,8],[3,6]],'#16212bcb',1.7);line(x,[[14,-8],[11,-4],[16,-3]],'#e7d9bdad',1.25);}
if(!localDamage63&&damageStage>=2){ellipse(x,12,0,9,6,'#17181cb5');line(x,[[9,-6],[7,-1],[14,1],[11,6]],'#ba926b',1.4);line(x,[[-8,-8],[-3,-5],[-5,-1]],'#192128',1.7);}
if(damageStage===3){if(!low65){x.globalAlpha=opacity67*(.27+.16*Math.sin(visualTime*.011+c.id));x.drawImage(glowSprite,2,-12,30,24);x.globalAlpha=opacity67*(1);}ellipse(x,13,0,11,7,'#100e0ee0');ellipse(x,14,0,6,4,'#d7663270');let glow=.4+.25*Math.sin(visualTime*.015+c.id);x.globalAlpha=opacity67*(glow);ellipse(x,16,0,4,2.7,'#ff9d4f');x.globalAlpha=opacity67*(1);line(x,[[-16,-7],[-10,-3],[-15,2],[-8,6]],'#141c23',2);}

if(c.v>150&&Math.abs(turn72)>.35){x.globalAlpha=opacity67*(.12);poly(x,[[-22,-9],[-36,-6],[-37,0],[-36,6],[-22,9]],'#dff9ff');x.globalAlpha=opacity67}if(c.hit>0)drawHit112(x,c,style);x.restore();if(c.inv>0)drawShield124(x,c.inv,low65);x.restore();if(state!=='menu'&&!c.finished){const {w,h}=healthMetrics142;rr(x,c.x-w/2,c.y+26,w,h,Math.min(3,h/2),'#122b37ee');if(c.hp>0)rr(x,c.x-w/2+1,c.y+27,(w-2)*clamp(c.hp/MAX_HP,0,1),h-2,1,c.hp>55?'#75e67a':c.hp>25?'#ffcc52':'#ff6859')}if(typeof Visual34==='undefined'&&(c===player||duo24&&c===player2)&&state!=='menu'){let yy=c.y-35;poly(x,[[c.x-7,yy-8],[c.x+7,yy-8],[c.x,yy]],'#fff0a6','#263b47');x.font='bold 10px system-ui';x.textAlign='center';x.fillStyle='#fff9d4';x.fillText(duo24?(c===player?'P1':'P2'):demo?'AI':tr28('s56'),c.x,yy-11)}}
// Six original vehicle silhouettes. Cached painted body shells avoid per-frame gradient allocations.
const carShapes=[
[[-26,-7],[-23,-11],[-13,-12],[-4,-9],[8,-11],[20,-10],[26,-6],[28,-2],[28,2],[26,6],[20,10],[8,11],[-4,9],[-13,12],[-23,11],[-26,7]],
[[-25,-10],[-17,-11],[-11,-6],[-4,-6],[5,-4],[17,-3],[28,-1.8],[28,1.8],[17,3],[5,4],[-4,6],[-11,6],[-17,11],[-25,10]],
[[-25,-10],[-20,-12],[-7,-12],[11,-12],[22,-9],[25,-6],[25,6],[22,9],[11,12],[-7,12],[-20,12],[-25,10]],
[[-24,-11],[-17,-12],[8,-12],[22,-9],[25,-7],[25,7],[22,9],[8,12],[-17,12],[-24,11]],
[[-26,-6],[-19,-12],[-10,-11],[-2,-7],[8,-8],[18,-12],[26,-7],[29,-2],[29,2],[26,7],[18,12],[8,8],[-2,7],[-10,11],[-19,12],[-26,6]],
[[-25,-11],[-20,-12],[15,-12],[23,-10],[24,10],[15,12],[-20,12],[-25,11]]];
const carSprites=(typeof Visual34!=='undefined'&&Visual34.bake(carShapes,colors))||colors.map((col,i)=>{let v=document.createElement('canvas');v.width=384;v.height=240;let c=v.getContext('2d');c.scale(6,6);c.translate(32,20);let shape=carShapes[i];rr(c,-22,-8,44,16,4,'#132432');c.beginPath();for(let k=0;k<shape.length;k++){let u=shape[(k+shape.length-1)%shape.length],v=shape[k],w=shape[(k+1)%shape.length],a=[mix(v[0],u[0],.22),mix(v[1],u[1],.22)],b=[mix(v[0],w[0],.22),mix(v[1],w[1],.22)];if(k===0)c.moveTo(...a);else c.lineTo(...a);c.quadraticCurveTo(...v,...b)}c.closePath();c.fillStyle=grad(c,-15,-12,10,13,[[0,'#f7ffff'],[.15,col],[.48,col],[.72,col],[1,'#20313f']]);c.fill();c.strokeStyle='#0e2330';c.lineWidth=1;c.stroke();
// lower rocker panel, sculpted fenders and panel seams
for(let side of [-1,1]){let y=side*8;line(c,[[-18,y],[0,y],[15,y*.8],[22,y*.55]],side<0?'#ffffff8a':'#0e2330b0',1.2);rr(c,-17,y-1,9,2,1,'#162c39');rr(c,10,y-1,6,2,1,'#173344');}
let cockpit=i===1?[-11,1,5]:i===5?[-9,5,7]:i===3?[-12,6,7]:[-11,3,6];let [a,b,h]=cockpit;poly(c,[[a,-h],[b,-h+1],[b+4,-h+3],[b+4,h-3],[b,h-1],[a,h],[a-3,h-2],[a-3,-h+2]],grad(c,a,-h,b,h,[[0,'#e8fcff'],[.18,'#8bb6cb'],[.42,'#386179'],[.72,'#192f44'],[1,'#122332']]),'#163747');line(c,[[a+1,-h+1],[a+6,-h+1]],'#ffffffa0',.9);line(c,[[b,-h+1],[b+1,h-1]],'#c4e8ef8a',.8);
if(i===0){rr(c,8,-1.7,14,3.4,.7,'#fff3d5');rr(c,-23,-10,4,20,1,'#283c49');rr(c,-23,-10,1.2,20,.5,'#eff9f4')}
if(i===1){for(let y of [-6,4]){poly(c,[[9,y],[21,y*.55],[23,y*.4],[10,y+2]],'#163345');rr(c,-24,y*1.4,7,3,1,'#9bb8c9')}rr(c,9,-1,14,2,.5,'#e7f4fd')}
if(i===2){for(let y of [-4,2])rr(c,9,y,13,2,1,'#293b46');rr(c,-24,-11,5,22,1,'#19313e');rr(c,-24,-10,2,20,1,'#ffeaa3')}
if(i===3){for(let y of [-8,5])rr(c,-21,y,11,3,1,'#9ab89b');rr(c,9,-3,11,6,2,'#243c39');for(let y of [-2,0,2])line(c,[[10,y],[19,y]],'#b8e2a0',.6);rr(c,-23,-7,4,14,1,'#2d4146')}
if(i===4){poly(c,[[8,-1],[17,-4],[24,0],[17,4]],'#d4b6ff85');for(let y of [-10,6])rr(c,-24,y,6,4,1,'#34485d');rr(c,-23,-7,2,14,1,'#c9b2e9')}
if(i===5){for(let y of [-7,4])rr(c,8,y,10,3,1,'#2c4a64');rr(c,8,-1.8,13,3.6,1,'#35a8dd');rr(c,-23,-9,4,18,1,'#9baeb6');for(let k=0;k<3;k++)line(c,[[-20,-5+k*5],[-15,-5+k*5]],'#3b4b55',.8)}
// Sculpted wheel arches, bonnet vents, mirrors and metallic paint accents.
for(let side of [-1,1]){let y=side*8.5;line(c,[[-20,y],[ -12,y+side*.65],[2,y*.94],[16,y*.82]],side<0?'#ffffec95':'#102334b0',.9);rr(c,3,side*7-1.4,4,2.8,1,'#233b48');rr(c,4,side*9-1,3,2,1,'#e6f0f0');for(let k=0;k<3;k++)line(c,[[11+k*2,side*3],[11+k*2,side*5]],'#0f243a9c',.7)}
// Clearcoat highlights, vents and model-specific roof decals, baked into the sprite.
for(let side of [-1,1]){let y=side*6.5;line(c,[[8,y],[15,y*.86],[20,y*.6]],side<0?'#fffef2b0':'#061a3166',.85);rr(c,-20,y-1,4,2,1,'#132b39');rr(c,-19,y-.6,2.4,1.2,.5,'#b1cbd3')}
if(i===1||i===4){poly(c,[[-23,-6],[-17,-4],[-17,4],[-23,6]],'#253948');line(c,[[-22,-5],[-22,5]],'#d0e8f1',.8)}else if(i===3){rr(c,-10,-5,9,10,2,'#263d40');for(let j=-8;j<-1;j+=2)line(c,[[j,-4],[j,4]],'#98b9af',.65)}else{line(c,[[-9,-4],[-2,-5],[5,-4]],'#e0f6ff99',1.1)}
// V12: soft clearcoat reflections along the curved front and wheel arches.
c.save();c.beginPath();c.moveTo(...shape[0]);for(let q of shape.slice(1))c.lineTo(...q);c.closePath();c.clip();let shine=grad(c,-4,-11,4,11,[[0,'#ffffff9c'],[.22,'#ffffff12'],[.48,'#ffffff00'],[.83,'#07162718'],[1,'#071627aa']]);c.fillStyle=shine;c.fillRect(-28,-12,56,24);c.restore();for(let side of [-1,1]){c.strokeStyle=side<0?'#ffffff75':'#10273780';c.lineWidth=.8;c.beginPath();c.moveTo(10,side*8);c.quadraticCurveTo(17,side*9,22,side*4);c.stroke()}
// V13 curved windshield reflection and recessed brake lamp housings.
c.save();c.globalAlpha=.36;poly(c,[[a+1,-h+2],[a+4,-h+2],[b+2,h-3],[b-1,h-3]],'#d5f5ff');c.restore();for(let yy of [-5,5]){rr(c,-23.2,yy-1.9,4.4,3.8,1.2,'#2b2431');rr(c,18.8,yy-2.1,5.5,4.2,1.5,'#203849')}
// Baked specular paint contour and model-specific aerodynamic trim.
for(let side of [-1,1]){let y=side*7;c.beginPath();c.moveTo(3,y*.72);c.quadraticCurveTo(14,y*1.18,22,y*.58);c.strokeStyle=side<0?'#f5ffffb0':'#071b2f99';c.lineWidth=1.25;c.stroke();poly(c,[[-19,y*.92],[-10,y],[-13,y*.48],[-21,y*.53]],'#172d3a');rr(c,16,side*4-1.4,5,2.8,1.1,'#142f40');}
if(i===1){rr(c,-26,-12,4,24,1,'#172d40','#88aebc');rr(c,19,-8,3,16,1,'#283f4e');}else if(i===0||i===4){rr(c,-25,-10,4,20,1,'#1c3545');line(c,[[-24,-9],[-24,9]],'#cedee4',1.1);}else if(i===3){rr(c,-17,-9,9,2,1,'#e3ede2');rr(c,-17,7,9,2,1,'#e3ede2');}
// Motorsport liveries: contoured air intakes, wide fender caps, dual accent stripes.
for(let side of [-1,1]){let y=side*7.5;poly(c,[[7,y*.65],[15,y*.88],[20,y*.58],[17,y*.38]],grad(c,8,y,20,y*.3,[[0,'#eaffff88'],[.5,col],[1,'#10283e']]),'#263a45');line(c,[[-20,y*.75],[-15,y*.95],[-8,y*.85]],side<0?'#fff5dfbb':'#0d2436a0',1.2);rr(c,-18,y*.7-1,6,2,1,'#1e3342');line(c,[[10,side*2.5],[19,side*2.5]],i===2?'#362a26':'#f4faffb0',1.2);}
if(i===1){poly(c,[[16,-7],[24,-9],[27,-5],[24,-2],[16,-3]],'#d4e9ef');poly(c,[[16,7],[24,9],[27,5],[24,2],[16,3]],'#778fa3');}else{rr(c,15,-1.8,9,3.6,1.5,'#152c3d');line(c,[[16,-1],[23,-1]],'#a2c1cd',.65);}
// V24 distinctive liveries: endurance stripe, open-wheel aero, touring checkers, rally panels, hypercar carbon, touring roof.
c.save();c.beginPath();c.moveTo(...shape[0]);for(let q of shape.slice(1))c.lineTo(...q);c.closePath();c.clip();
if(i===0){for(let y of [-3.5,2])rr(c,5,y,20,1.7,.7,'#fff0c9');poly(c,[[-25,-10],[-17,-10],[-7,-7],[-24,-7]],'#eac45e');}
if(i===1){rr(c,7,-1,21,2,.6,'#f5f8ff');for(let side of [-1,1])poly(c,[[-17,side*5],[-8,side*6],[-4,side*4],[-15,side*3]],'#c6eeff');}
if(i===2){for(let j=0;j<5;j++)for(let k=0;k<2;k++)if((j+k)%2===0)rr(c,-7+j*3,-10+k*2.5,3,2.5,0,'#2a3034');rr(c,8,-2,16,4,.6,'#f6ead2');}
if(i===3){for(let side of [-1,1]){poly(c,[[-24,side*10],[-10,side*10],[-4,side*7],[-18,side*7]],'#d7e7bd');rr(c,19,side*8-1,5,2,1,'#ffe8b5');}}
if(i===4){poly(c,[[4,-3],[18,-6],[28,0],[18,6],[4,3]],'#20273c');line(c,[[7,-2],[18,-4],[26,0],[18,4],[7,2]],'#d7b5ff',.9);}
if(i===5){for(let y of [-6,4])rr(c,6,y,18,2,1,'#2185bb');rr(c,-19,-9,8,2,1,'#e8f9ff');}
c.restore();if(i===1){rr(c,23,-10,4,20,1,'#283d50','#e4f5ff');rr(c,-27,-13,4,26,1,'#243749','#b1c8df');}
if(i===3){for(let y of [-4,0,4])ellipse(c,24,y,1.8,1.5,'#fff4bd');}if(i===4){poly(c,[[-26,-8],[-20,-6],[-20,6],[-26,8]],'#142338');line(c,[[-25,-7],[-25,7]],'#dbb4ff',1.2)}
// headlights and taillights, outlined number decal
for(let side of [-1,1]){rr(c,20,side*5-1.5,3.5,3,1,'#d8ffff');rr(c,21,side*5-1,2.5,1.5,.5,'#ffffff');rr(c,-22,side*5-1.2,3,2.4,.7,'#f55b42')}
rr(c,-16,-3.8,7,7.6,2,'#f3edd8');c.font='bold 6px Arial';c.fillStyle='#203546';c.textAlign='center';c.fillText(String(i+1),-12.5,2.2);return v});
// V67: model-specific clipped detail atlas. Only body-light and damage layers remain dynamic.
const trim67=carShapes.map((shape,i)=>{const v=document.createElement('canvas');v.width=384;v.height=240;const c=v.getContext('2d');c.drawImage(carSprites[i],0,0,384,240);c.scale(6,6);c.translate(32,20);c.save();c.beginPath();c.moveTo(...shape[0]);for(const p of shape.slice(1))c.lineTo(...p);c.closePath();c.clip();
 const accents=['#ffe5aa','#d5f3ff','#fff2ca','#d9efbb','#dfc9ff','#b9e7fa'];const a=accents[i];
 for(const side of [-1,1]){let y=side*(i===1?4:8.2);line(c,[[-16,y],[0,y*.94],[17,y*.78]],side<0?'#f8ffff86':'#10273485',.65);}
 if(i===0){for(const y of [-2.4,1.4])rr(c,6,y,17,.85,.3,a);for(let k=0;k<3;k++)line(c,[[10+k*3,-6],[11+k*3,-3.8]],'#203744bb',.6);}
 if(i===1){line(c,[[0,0],[24,0]],a,.9);for(const side of [-1,1])line(c,[[-21,side*5],[-14,side*4],[-8,side*3]],'#e8f9ff99',.8);}
 if(i===2){for(const side of [-1,1])for(let k=0;k<3;k++)rr(c,8+k*3,side*5-.5,1.7,1,.3,'#29323fcc');line(c,[[6,0],[23,0]],a,1.1);}
 if(i===3){for(const side of [-1,1]){line(c,[[-20,side*8],[-12,side*8],[3,side*9]],a,1.1);for(let k=0;k<3;k++)rr(c,11+k*2.5,side*3-1,1,2,.2,'#233831aa');}}
 if(i===4){for(const side of [-1,1])line(c,[[4,side*2],[15,side*4],[24,0]],a,.75);for(let k=0;k<4;k++)line(c,[[-21+k*3,-4],[-19+k*3,-2]],'#192b4080',.6);}
 if(i===5){for(const side of [-1,1]){line(c,[[5,side*3],[22,side*3]],'#aeeaffb0',.9);rr(c,-18,side*7-.5,5,1,.3,a);}}
 c.restore();return v;});
// V120: subtle model-specific material detailing baked in place, preserving the original alpha.
function finishBody120(v,i){const g=v.getContext('2d');g.save();g.setTransform(6,0,0,6,192,120);g.globalCompositeOperation='source-atop';
 const metal=['#ffefd4','#d9f3ff','#ffe9bb','#d1e9c2','#e1d3ff','#d0efff'][i];
 for(const sign of [-1,1]){const y=sign*(i===1?3.3:8.2);
  // Panel seams and thin metallic shoulder edges, different on each chassis.
  line(g,[[-20,y*.92],[-13,y],[3,y*.91],[15,y*.77]],'#09172288',.45);
  line(g,[[-19,y*.92-.48],[-13,y-.48],[3,y*.91-.48],[15,y*.77-.48]],metal+'86',.35);
  if(i===0||i===2){for(let k=0;k<4;k++){const x=11+k*2.1;rr(g,x,sign*3.8-.55,1.35,1.1,.15,'#10212dc0');line(g,[[x,sign*3.8-.55],[x+1.2,sign*3.8-.55]],metal+'70',.28);}}
  if(i===1||i===4){for(let k=0;k<6;k++){const x=-23+k*.9,yy=sign*(i===1?6.2:4.8);line(g,[[x,yy-1.4],[x+1.7,yy+1.4]],'#9fb1c944',.28);}}
  if(i===3||i===5){rr(g,-18,sign*8.7-.5,9,1,.3,'#182c36b0');for(let k=0;k<3;k++)rr(g,-17+k*3,sign*8.7-.25,1.3,.5,.15,metal+'c0');}
 }
 // Very soft roof/hood clearcoat; never paint outside the existing mesh silhouette.
 const r=grad(g,-26,-10,24,10,[[0,'#ffffff00'],[.33,'#ffffff00'],[.48,metal+'26'],[.61,'#ffffff00'],[1,'#101a2424']]);g.fillStyle=r;g.fillRect(-30,-16,60,32);g.restore();}
for(let i=0;i<trim67.length;i++)finishBody120(trim67[i],i);
// V139: baked satin shoulder highlights and recessed panel details; no added draws per frame.
function finishBody139(v,i){const g=v.getContext('2d');g.save();g.setTransform(6,0,0,6,192,120);g.globalCompositeOperation='source-atop';
 const narrow=i===1,high=['#fff0bd','#d9f5ff','#ffe7be','#e1f3cc','#e5d9ff','#d4f6ff'][i];
 for(const side of [-1,1]){const y=side*(narrow?3.6:9.1);const shadow=y+side*.7;
 line(g,[[-17,shadow],[-6,shadow],[6,shadow*.92],[17,shadow*.72]],'#12212d88',.55);
 line(g,[[-17,y],[-6,y],[6,y*.92],[17,y*.72]],high+'a0',.43);
 if(!narrow){rr(g,-7,side*6.8-.42,2.6,.84,.32,'#132b3c9c');line(g,[[-6.65,side*6.8-.35],[-4.7,side*6.8-.35]],high+'a0',.26);}
 }
 // Subtle lower-edge shading, preserving each model's existing paint and silhouette.
 const shade=grad(g,0,-15,0,15,[[0,'#ffffff0c'],[.27,'#ffffff00'],[.73,'#00000000'],[1,'#0d1d2c22']]);g.fillStyle=shade;g.fillRect(-30,-16,60,32);g.restore();}
for(let i=0;i<trim67.length;i++)finishBody139(trim67[i],i);
// V169: restrained, model-specific inset trim, baked into the existing body atlas.
function finishBody169(v,i){const g=v.getContext('2d'),accent=['#ffeac1','#d7efff','#fff1cf','#dcecca','#e2d2ff','#c2eeff'][i];g.save();g.setTransform(6,0,0,6,192,120);g.globalCompositeOperation='source-atop';
 for(const s of [-1,1]){const y=s*(i===1?3.3:7.2);line(g,[[7,y],[13,y*.98],[18,y*.83]],'#14232d70',.54);line(g,[[7,y-s*.34],[13,y*.98-s*.34],[18,y*.83-s*.34]],accent+'a8',.24);
 const rearY=s*(i===1?3.8:7.5);for(let j=0;j<2;j++){const x=-20+j*1.8;ellipse(g,x,rearY,.34,.34,'#162632ad');ellipse(g,x-.09,rearY-.09,.13,.13,accent+'cc');}}
 g.restore();}
for(let i=0;i<trim67.length;i++)finishBody169(trim67[i],i);
// V181: readable metallic side surfaces, recessed vents and glass-edge highlights.
function finishBody181(v,i){const g=v.getContext('2d'),metal=['#ffedc5','#d9f2ff','#ffefbf','#e0f2cc','#e9ddff','#d6f4ff'][i];g.save();g.setTransform(6,0,0,6,192,120);g.globalCompositeOperation='source-atop';
 for(const sign of [-1,1]){const y=sign*(i===1?3.2:8.0);const shoulder=grad(g,0,y-sign*2.5,0,y+sign*2,[[0,'#ffffff00'],[.4,metal+'70'],[.6,'#ffffff12'],[1,'#091b3080']]);poly(g,[[-20,y-sign*1.7],[-7,y-sign*.8],[8,y-sign*1.1],[20,y*.66],[16,y*.91],[-8,y+sign*.8],[-20,y+sign*.5]],shoulder);
 line(g,[[-13,y-sign*.5],[-10,y-sign*2.2],[-7,y-sign*2.2]],'#081c2a9c',.65);line(g,[[-12.8,y-sign*.8],[-10,y-sign*2.5],[-7,y-sign*2.5]],metal+'8a',.35);
 if(i!==1){line(g,[[4,y-sign*1.1],[7,y-sign*2.4],[10,y-sign*2.4]],'#11283c95',.65);rr(g,-5,y-sign*1.1-.45,3,.9,.3,'#142738b0');line(g,[[-4.7,y-sign*1.1-.4],[-2.3,y-sign*1.1-.4]],metal+'b0',.35);}
 for(let j=0;j<3;j++){const xx=13+j*2.1,yy=sign*(i===1?1.6:4.7);line(g,[[xx,yy-sign*.6],[xx+.8,yy+sign*.55]],'#081723a0',.7);line(g,[[xx+.5,yy-sign*.65],[xx+1.3,yy+sign*.5]],metal+'80',.3);}}
 g.restore();}
for(let i=0;i<trim67.length;i++)finishBody181(trim67[i],i);
// V193: baked panel bevels, glass reflections and model-specific mechanical accents.
function finishBody193(v,i){const g=v.getContext('2d');g.save();g.setTransform(6,0,0,6,192,120);g.globalCompositeOperation='source-atop';const narrow=i===1,accent=['#ffe3b1','#c5ecff','#fff2b0','#d2f4bc','#e4d5ff','#d8efff'][i];
 for(const side of [-1,1]){const y=side*(narrow?2.6:6.4);line(g,[[10,y],[17,y*.83],[21,y*.61]],'#101e2eaa',.72);line(g,[[10,y-side*.43],[17,y*.83-side*.43],[21,y*.61-side*.43]],accent+'aa',.32);
 const by=side*(narrow?2.2:8.4);for(let j=0;j<3;j++){const x=-17+j*2.3;line(g,[[x,by-side*.7],[x+1,by+side*.3]],'#0e1c2bab',.8);line(g,[[x+.55,by-side*.72],[x+1.45,by+side*.27]],accent+'75',.25);}}
 if(!narrow){const gloss=grad(g,-8,-5,5,4,[[0,'#ccefff45'],[.45,'#ccefff08'],[1,'#122d4300']]);poly(g,[[-7,-4.5],[1,-5.5],[5,-3.4],[-3,-2.4]],gloss);line(g,[[-8,-5],[-2,-5.7],[3,-4.9]],'#dff5ff69',.38);}
 g.restore();}
for(let i=0;i<trim67.length;i++)finishBody193(trim67[i],i);
// V197: baked lens housings, grille depth and panel joints; no per-frame texture work.
function finishBody197(v,i){const g=v.getContext('2d'),narrow=i===1;g.save();g.setTransform(6,0,0,6,192,120);g.globalCompositeOperation='source-atop';
 for(const side of [-1,1]){const y=side*(narrow?2.5:7);rr(g,18,y-1.1,5.4,2.2,.7,'#152735b8');rr(g,18.5,y-.7,4.3,1.4,.5,'#b9d9e7df');line(g,[[19,y-.35],[22,y-.35]],'#fff4d0e0',.45);
 if(!narrow){line(g,[[7,side*8],[11,side*9],[16,side*8]],'#0a1b2b8a',.55);line(g,[[7,side*7.65],[11,side*8.65],[16,side*7.65]],'#f1f6ef75',.3);}}
 const w=narrow?2.2:4.1;rr(g,20,-w,2.4,w*2,.5,'#10212cc0');for(let y=-w+.65;y<w;y+=1.1)line(g,[[20.5,y],[22,y]],'#718b99a8',.35);
 if(!narrow){rr(g,-17,-2.4,5,4.8,.7,'#102230aa');for(let x=-16.2;x<-12.2;x+=1.15)line(g,[[x,-1.8],[x,1.8]],'#8fa5aa85',.5);}
 g.restore();}
for(let i=0;i<trim67.length;i++)finishBody197(trim67[i],i);
// V217: baked panel and metal accents, retaining the silhouette.
function finishBody217(v,i){const g=v.getContext('2d'),narrow=i===1;g.save();g.setTransform(6,0,0,6,192,120);g.globalCompositeOperation='source-atop';
 for(const side of [-1,1]){const y=side*(narrow?2.7:8.2);line(g,[[-22,y],[-19,y-side*.65],[-15,y-side*.65]],'#d8e4ed88',.38);line(g,[[12,y],[15,y-side*.55],[17,y-side*.55]],'#132331aa',.65);}
 if(!narrow){line(g,[[-10,-5],[-9,-2],[-9,2],[-10,5]],'#10253588',.58);line(g,[[-9.5,-5],[-8.5,-2],[-8.5,2],[-9.5,5]],'#e4f1f66a',.31);for(const y of [-7,7]){rr(g,-22,y-.85,3,1.7,.45,'#29343c');line(g,[[-21.7,y-.3],[-19.5,y-.3]],'#c2cdd37a',.34);}}
 g.restore();}
for(let i=0;i<trim67.length;i++)finishBody217(trim67[i],i);


// V227: layered body edge, small panel fasteners and glints, all baked in the existing atlas.
function finishBody227(v,i){const g=v.getContext('2d'),shape=carShapes[i],narrow=i===1;g.save();g.setTransform(6,0,0,6,192,120);g.globalCompositeOperation='source-atop';g.lineJoin='round';g.beginPath();g.moveTo(...shape[0]);for(const p of shape.slice(1))g.lineTo(...p);g.closePath();g.strokeStyle='#091927b0';g.lineWidth=1.05;g.stroke();g.strokeStyle='#d7e8f075';g.lineWidth=.34;g.stroke();for(const side of [-1,1]){const y=side*(narrow?2.5:7.4);line(g,[[-18,y],[-14,y],[-12,y-side*.5]],'#e8f5fcaa',.52);line(g,[[10,y],[16,y]],'#081923aa',.56);if(!narrow){for(const xx of [-16,16]){ellipse(g,xx,y,.48,.48,'#172630');ellipse(g,xx-.1,y-.12,.24,.24,'#d0dce4');}}}g.restore();}
for(let i=0;i<trim67.length;i++)finishBody227(trim67[i],i);
// V229: broad shoulder shading baked into the existing atlas.
function finishBody229(v,i){const g=v.getContext('2d'),narrow=i===1;g.save();g.setTransform(6,0,0,6,192,120);g.globalCompositeOperation='source-atop';for(const side of [-1,1]){const y=side*(narrow?2.8:8.1);const shade=grad(g,0,y-side*2.4,0,y+side*1.2,[[0,'#ffffff00'],[.45,'#e9f5ff46'],[1,'#0716228c']]);poly(g,[[-20,y-side*1.8],[-9,y-side*1.1],[8,y-side*1.4],[20,y*.66],[16,y],[0,y+side*.7],[-17,y+side*.5]],shade);if(!narrow)line(g,[[-5,y-side*1.3],[4,y-side*1.3],[8,y-side*2.1]],'#e7f2f78a',.45);}g.restore();}
for(let i=0;i<trim67.length;i++)finishBody229(trim67[i],i);

// Six pre-baked silhouettes including actual wheel contact footprints; no runtime blur.
const shadow120=trim67.map((body,i)=>{const v=document.createElement('canvas');v.width=224;v.height=144;const g=v.getContext('2d');g.setTransform(3,0,0,3,112,72);const wide=i===3||i===5?1.08:1;g.save();g.scale(1,wide);g.drawImage(body,-32,-20,64,40);for(const x of [-13,13])for(const y of [-10.4,10.4])rr(g,x-8,y-4.7,16,9.4,2.2,'#07131e');g.restore();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#06131e';g.fillRect(0,0,v.width,v.height);g.globalCompositeOperation='source-over';const soft=document.createElement('canvas');soft.width=v.width;soft.height=v.height;const h=soft.getContext('2d');// V164: diffuse penumbra plus a tighter contact core, baked once.
 h.filter='blur(6px)';h.drawImage(v,0,0);h.filter='blur(2px)';h.globalAlpha=.58;h.drawImage(v,0,0);h.globalAlpha=1;h.filter='none';return soft;});
// 24 damage textures and 30 flash masks, built once and clipped to the painted shell.
function panelTexture112(model,sector,flash=false){const v=document.createElement('canvas');v.width=128;v.height=80;const g=v.getContext('2d');g.scale(2,2);g.translate(32,20);const [ax,ay]=damageAnchor112(model,sector);g.save();g.translate(ax,ay);if(sector===0||sector===2)g.rotate(Math.PI/2);const rx=sector===4?32:sector%2===0?11:15,ry=sector===4?17:6;g.save();g.scale(rx,ry);const r=g.createRadialGradient(-.12,-.12,0,0,0,1);r.addColorStop(0,flash?'#fff8e9ee':'#10191edc');r.addColorStop(.44,flash?'#fff4d9a0':'#1a2029b0');r.addColorStop(.78,flash?'#fff2d72a':'#72473565');r.addColorStop(1,'#00000000');g.fillStyle=r;g.fillRect(-1,-1,2,2);g.restore();
 if(!flash){let st=(model+1)*1031+sector*233;const rand=()=>{st=(Math.imul(st,1664525)+1013904223)>>>0;return st/4294967296;};for(let i=0;i<7;i++){const x=(rand()-.5)*rx*1.55,y=(rand()-.5)*ry*1.5,l=2+rand()*5;line(g,[[x,y],[x+l*.42,y-1.1],[x+l,y+.5]],i%3===0?'#ebd4b7c8':'#0d151bc8',.45+rand()*.55);}line(g,[[-rx*.64,1],[-rx*.26,-1.4],[rx*.18,.7],[rx*.58,-1.7]],'#171b22e5',1.25);line(g,[[-rx*.64,1.7],[-rx*.26,-.7],[rx*.18,1.4],[rx*.58,-1]],'#bca58aaf',.55);
 // V181: broken paint and exposed metal along the crease, clipped to the same silhouette.
 for(let j=0;j<5;j++){const x=-rx*.54+j*rx*.24,y=Math.sin(j*2.1+model)*ry*.32;poly(g,[[x-1.1,y-.45],[x+.5,y-.9],[x+1.5,y+.1],[x+.4,y+.65]],j%2?'#cbc7bbbc':'#586b72b8');line(g,[[x-1,y-.5],[x+.5,y-.9]],'#f2e6d8b0',.36);} }
 g.restore();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';g.drawImage(trim67[model],0,0,128,80);g.globalCompositeOperation='source-over';return v;}
const damageAtlas112=carShapes.map((_,m)=>Array.from({length:4},(_,s)=>panelTexture112(m,s)));
const hitAtlas112=carShapes.map((_,m)=>Array.from({length:5},(_,s)=>panelTexture112(m,s,true)));
const glowSprite=document.createElement('canvas');glowSprite.width=64;glowSprite.height=64;{let g=glowSprite.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff4cbff');r.addColorStop(.25,'#ffb34ba0');r.addColorStop(1,'#ff842700');g.fillStyle=r;g.fillRect(0,0,64,64)}
const beamSprite=document.createElement('canvas');beamSprite.width=184;beamSprite.height=112;{let c=beamSprite.getContext('2d');c.scale(2,2);for(let side of [-1,1]){for(let [xx,rx,ry,a] of [[23,22,9,.20],[40,31,16,.14],[59,28,22,.10]]){c.save();c.translate(xx,28+side*5);c.scale(rx,ry);let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(224,249,255,${a})`);g.addColorStop(.5,`rgba(183,226,255,${a*.54})`);g.addColorStop(1,'rgba(153,212,255,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}}}
// V185: cached beveled pickup badges with explicit vector pictograms.
const itemSprites=Object.fromEntries(Object.entries({bullet:'#f4d36b',repair:'#63e5a1',mine:'#c4a0ff',boost:'#62d8fc'}).map(([type,col])=>{const v=document.createElement('canvas');v.width=v.height=72;const c=v.getContext('2d');c.scale(3,3);
 rr(c,1,1,22,22,5,'#13232e','#e5f0e0');rr(c,2,2,20,20,4,grad(c,2,2,22,22,[[0,'#e4f1f3'],[.28,'#8499a4'],[.6,'#3a4c59'],[1,'#182630']]));rr(c,3.4,3.4,17.2,17.2,3.2,grad(c,7,3,17,21,[[0,'#faffff'],[.22,col],[1,col]]),'#ffffff90');
 c.fillStyle='#193846';c.strokeStyle='#193846';c.lineWidth=1.1;c.lineJoin='round';
 if(type==='bullet'){for(const x of [8.2,13.5]){poly(c,[[x,8],[x+2.1,5.5],[x+4.2,8],[x+4.2,17.2],[x,17.2]],'#203b45');rr(c,x+.65,9,2.9,5.9,.4,'#fff0b6');line(c,[[x,16],[x+4.2,16]],'#cf9e41',.7);}}
 else if(type==='repair'){rr(c,10,6.1,4,11.8,.7,'#1b4147');rr(c,6.1,10,11.8,4,.7,'#1b4147');line(c,[[10.7,7],[10.7,10.5],[7,10.5]],'#c8ffe3',.65);}
 else if(type==='mine'){/* V223: violet resource box, high-contrast circular mine symbol. */ellipse(c,12,13.1,6.9,4.6,'#281a43');ellipse(c,12,11.9,6.1,4,'#45256e','#f5eaff');ellipse(c,12,11.2,3.5,2.7,'#e9d9ff','#321d52');ellipse(c,12,10.5,1.3,1.1,'#fff');for(const x of [7.6,16.4])ellipse(c,x,13.8,.8,.65,'#f5eaff');}
 else {poly(c,[[12.8,5.2],[7.1,13],[11.5,13],[9.8,19],[17.5,10],[12.8,10]],'#193846');line(c,[[12.4,6.7],[8.8,11.9]],'#eaffff',.8);}
 return [type,v];}));
// V185: machined mine shell, cached at 3x; live arming indicator remains separate.
const mineShell185=(()=>{const v=document.createElement('canvas');v.width=78;v.height=54;const c=v.getContext('2d');c.scale(3,3);c.translate(13,9);ellipse(c,2,4,11,4.5,'#14242c88');ellipse(c,0,1,10,6,'#162b34');ellipse(c,0,-1,9.5,5.5,grad(c,-6,-5,6,5,[[0,'#b8c7c3'],[.35,'#627a7b'],[1,'#263c46']]),'#172c35');ellipse(c,0,-2,6.2,3.8,'#4d6267','#b6c2b6');for(let i=0;i<6;i++){const a=i*TAU/6;ellipse(c,Math.cos(a)*7.6,-1+Math.sin(a)*4.2,.8,.65,'#c9d3cc');}ellipse(c,0,-3,3.4,2.6,'#182f39');return v;})();
const darkSmoke36=document.createElement('canvas');darkSmoke36.width=darkSmoke36.height=64;{let c=darkSmoke36.getContext('2d'),g=c.createRadialGradient(28,26,2,32,32,31);g.addColorStop(0,'#34312ff0');g.addColorStop(.38,'#474442dc');g.addColorStop(.72,'#292a2b85');g.addColorStop(1,'#292a2b00');c.fillStyle=g;c.fillRect(0,0,64,64)}
const softSmokeV12=document.createElement('canvas');softSmokeV12.width=softSmokeV12.height=64;{let c=softSmokeV12.getContext('2d'),g=c.createRadialGradient(24,24,2,32,32,32);g.addColorStop(0,'#d6d9d8b0');g.addColorStop(.35,'#78858caa');g.addColorStop(.7,'#28374366');g.addColorStop(1,'#28374300');c.fillStyle=g;c.fillRect(0,0,64,64)}
// V184: cache a textured fireball, with a bright core and uneven flame lobes.
const fireballV12=document.createElement('canvas');fireballV12.width=fireballV12.height=96;{
 const c=fireballV12.getContext('2d');
 for(let j=0;j<12;j++){const a=j*2.399963,d=10+9*(.5+.5*Math.sin(j*3.17)),x=48+Math.cos(a)*d,y=48+Math.sin(a)*d,r=18+5*(.5+.5*Math.cos(j*2.71));const g=c.createRadialGradient(x-2,y-3,0,x,y,r);g.addColorStop(0,'#ffb449c8');g.addColorStop(.38,'#ff8d32a8');g.addColorStop(.72,'#d94b1e55');g.addColorStop(1,'#b6381300');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
 const core=c.createRadialGradient(45,44,0,48,48,34);core.addColorStop(0,'#fffef4');core.addColorStop(.23,'#fff6be');core.addColorStop(.49,'#ffcf67e0');core.addColorStop(.76,'#ff852d90');core.addColorStop(1,'#ff4b1300');c.fillStyle=core;c.fillRect(14,14,68,68);
 for(let j=0;j<7;j++){const a=j*2.399963,x=48+Math.cos(a)*13,y=48+Math.sin(a)*13,r=7+j%3;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#fff6bb9c');g.addColorStop(1,'#ffd46600');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
}
const ambientLights=[[650,600],[1150,600],[900,550],[900,670]];
// V49: cached soft light/shadow textures, animated atmosphere without altering the simulation.
const Atmosphere49=(()=>{
 function texture(inner,outer){const v=document.createElement('canvas');v.width=256;v.height=128;const g=v.getContext('2d'),r=g.createRadialGradient(128,64,0,128,64,63);g.save();g.translate(128,64);g.scale(2,1);const z=g.createRadialGradient(0,0,0,0,0,63);z.addColorStop(0,inner);z.addColorStop(.52,inner);z.addColorStop(1,outer);g.fillStyle=z;g.fillRect(-64,-64,128,128);g.restore();return v;}
 const shadow=texture('#193647aa','#19364700'),sun=texture('#ffdf9b66','#ffdf9b00'),cool=texture('#bce9ff55','#bce9ff00');
 function draw(c,t,low,mood){if(mood==='night')return;const theme=activeLayout,weather=state==='menu'?{mode:'clear',old:'clear',blend:1}:Weather28.info(elapsed),cloud=WeatherVisual64.cloudiness(weather);c.save();
 // Broad, moving cloud shadows keep the course readable; a warmer light at sunset.
 for(let i=0;i<(low?2:5);i++){const x=((t*.016+i*947)%(W+1200))-600,y=140+(i*379)%H;c.globalAlpha=.10+.035*cloud;c.drawImage(shadow,x-480,y-240,960,480);}
 if(cloud<.999){c.globalAlpha=(mood==='gold'?.27:.16)*(1-cloud);c.drawImage(theme==='snow'||theme==='coast'?cool:sun, W*.10-160,H*.06-100,W*.85,H*.68);}
 c.restore();}
 function contact(c,car){const low=vehicleLow141();if(low)return; c.save();c.globalAlpha=.46;c.drawImage(shadow,-33,-13,70,38);c.restore();}
 return {draw,contact};
})();
// V85: authored detail sprites at 3x resolution. One draw per accent, no per-frame path creation.
const vergeDetail85=new Map();
function vergeAccent85(theme,variant=0){
 const key=theme+':'+(variant&1);if(vergeDetail85.has(key))return vergeDetail85.get(key);
 const v=document.createElement('canvas');v.width=144;v.height=96;const c=v.getContext('2d');c.scale(3,3);c.translate(24,16);const alt=variant&1;
 if(theme==='emerald'||theme==='snow'||theme==='coast'){
  const snow=theme==='snow',coast=theme==='coast';const palette=snow?['#7296ad','#d2e9ef','#f8ffff']:coast?['#607f56','#a4b774','#e5d6a0']:['#426a3c','#80ac58','#d8e6a0'];
  for(let j=0;j<5;j++){const x=(j-2)*5.2,y=-3-(j%2)*3, h=4+(j+alt)%3*2;line(c,[[x,y+5],[x-1,y],[x+2,y-h]],palette[0],.8);c.save();c.translate(x,y);c.rotate((j-2)*.21);ellipse(c,-2,-1,3.6,1.65,palette[1]);ellipse(c,2,-3,3.2,1.35,palette[1]);line(c,[[-4,-1],[0,-1],[3,-3]],palette[2],.45);c.restore();if(snow)ellipse(c,x+1,y-h,2.3,1.3,palette[2]);else if((j+alt)%2===0){for(let k=0;k<4;k++){let a=k*TAU/4;ellipse(c,x+2+Math.cos(a)*1.5,y-h+Math.sin(a)*1.2,1.1,.85,coast?'#fff1c5':'#f1df9e');}ellipse(c,x+2,y-h,.85,.8,'#be9b57');}}
 }else if(theme==='neon'){
  rr(c,-16,-5,32,10,2,'#172b42','#55748d');rr(c,-14,-3,28,6,1,'#304b63');for(let j=0;j<5;j++){let x=-12+j*5.5;rr(c,x,-2,4,3,1,j%2===alt?'#c6a4ff':'#95f4ff');}line(c,[[-15,4],[15,4]],'#142436',1);rr(c,-17,-6,34,1,.5,'#8feaff80');
 }else if(theme==='volcano'){
  poly(c,[[-18,3],[-12,-7],[-4,-3],[2,-7],[14,-4],[19,4],[5,8],[-9,7]],'#58434b','#775358');line(c,[[-17,3],[-9,0],[-5,-4],[0,1],[6,-2],[16,2]],'#b45137',3.2);line(c,[[-17,3],[-9,0],[-5,-4],[0,1],[6,-2],[16,2]],'#ffad57',1.35);line(c,[[-8,0],[-10,5],[0,7]],'#df733b',1);
 }else{
  for(let j=0;j<4;j++){const x=-13+j*8,y=(j%2)*3,r=3+(j+alt)%3;poly(c,[[x-r,y+2],[x-r*.6,y-3],[x+1,y-5],[x+r,y+1],[x+1,y+3]],'#976c52','#d9ad85');line(c,[[x-r*.6,y-3],[x+1,y-5],[x+r,y+1]],'#f0d3a2',.7);}
 }
 vergeDetail85.set(key,v);return v;
}
function vergePose85(theme,w,night){w=clamp(w,-1,1);const organic=['emerald','coast','snow'].includes(theme);return {dx:organic?w*(theme==='coast'?3:2):0,dy:organic?Math.abs(w)*.6:0,alpha:organic?(night?.42:.78):theme==='neon'?(night?.72:.48)+w*.12:theme==='volcano'?(night?.72:.48)+w*.16:(night?.35:.58)};}
const Living50={draw(c,t,low,mood){const theme=activeLayout,sites=Living47.sites,night=mood==='night';c.save();const inherited=c.globalAlpha;for(let j=0;j<sites.length;j+=low?4:2){const o=sites[j],w=sceneBend92(t,o.j*1.71,o.x,o.y),p=vergePose85(theme,w,night);c.globalAlpha=inherited*p.alpha;c.drawImage(vergeAccent85(theme,(o.j>>1)&1),o.x-24+p.dx,o.y-16+p.dy,48,32);}c.restore();}};
// V62: pre-baked paint reflections, fixed world light and shared soft shadows.
const material62=(()=>{
 const moods={day:{angle:-2.1,offset:5,alpha:.31,color:'#fff6dc'},gold:{angle:-2.75,offset:10,alpha:.38,color:'#ffd3a0'},night:{angle:-1.57,offset:2,alpha:.16,color:'#a9dfff'}};
 // V77: projected windshield zones, narrower glass glints and a broader paint clearcoat.
 const glassZones=[[[2,-8],[10,-5],[10,1],[2,4]], [[-5,-5],[5,-4],[5,0],[-5,1]], [[3,-9],[11,-6],[11,2],[3,5]], [[4,-9],[10,-7],[10,2],[4,5]], [[2,-7],[11,-4],[11,0],[2,3]], [[5,-9],[11,-7],[11,2],[5,5]]];
 const masks={};for(const [m,light] of Object.entries(moods)){masks[m]=carShapes.map((shape,model)=>Array.from({length:8},(_,i)=>{const v=document.createElement('canvas');v.width=128;v.height=80;const g=v.getContext('2d');g.scale(2,2);g.translate(32,20);const a=i*TAU/8,dx=Math.cos(a)*28,dy=Math.sin(a)*15;
 const r=grad(g,-dx,-dy,dx,dy,[[0,'#ffffff00'],[.18,'#ffffff00'],[.34,light.color+'26'],[.44,light.color+'75'],[.50,light.color+'a0'],[.57,light.color+'38'],[.76,'#ffffff00'],[1,'#ffffff00']]);poly(g,shape,r);
 const zone=glassZones[model];g.save();g.beginPath();g.moveTo(...zone[0]);for(const pt of zone.slice(1))g.lineTo(...pt);g.closePath();g.clip();g.clearRect(-32,-20,64,40);
 const glassColor=m==='gold'?'#ffe1bb':m==='night'?'#b3e8ff':'#e2f6ff';const narrow=grad(g,-dx*.45,-dy*.45,dx*.45,dy*.45,[[0,glassColor+'00'],[.28,glassColor+'12'],[.43,glassColor+'38'],[.51,glassColor+'de'],[.57,glassColor+'52'],[.72,glassColor+'16'],[1,glassColor+'00']]);poly(g,zone,narrow);g.restore();
 // Clip to the actual baked body, not merely the nominal outline; no floating paint sheen.
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';g.drawImage(trim67[model],0,0,128,80);g.globalCompositeOperation='source-over';return v;}));}
 const shadow=document.createElement('canvas');shadow.width=128;shadow.height=80;const g=shadow.getContext('2d');g.translate(64,40);g.scale(1.6,1);const r=g.createRadialGradient(0,0,0,0,0,39);r.addColorStop(0,'#05111cdd');r.addColorStop(.42,'#05111ca0');r.addColorStop(.75,'#05111c45');r.addColorStop(1,'#05111c00');g.fillStyle=r;g.fillRect(-40,-40,80,80);
 return {moods,masks,shadow,glassZones};
})();
// V94: small cached irregular snow deposits. Exclude cockpit, wheels and lamp lenses.
function snowPatch94(g,x,y,rx,ry,seed){
 const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 g.save();g.translate(x,y);g.scale(rx,ry);g.beginPath();for(let i=0;i<24;i++){const a=i*TAU/24,k=.78+r()*.22,px=Math.cos(a)*k,py=Math.sin(a)*k;i?g.lineTo(px,py):g.moveTo(px,py);}g.closePath();const fill=g.createRadialGradient(-.14,-.22,.05,0,0,1);fill.addColorStop(0,'#f8ffffed');fill.addColorStop(.68,'#dceef3c0');fill.addColorStop(1,'#b0cedd28');g.fillStyle=fill;g.fill();g.clip();for(let i=0;i<24;i++){g.fillStyle=i%2?'#fff9':'#8fbdcf55';g.beginPath();g.arc(r()*2-1,r()*2-1,.025+r()*.06,0,TAU);g.fill();}g.restore();
}
const snowBody94=carShapes.map((shape,i)=>{const v=document.createElement('canvas');v.width=192;v.height=120;const g=v.getContext('2d');g.scale(3,3);g.translate(32,20);
 for(const side of [-1,1]){snowPatch94(g,-17,side*(i===1?7:8),6.4,2.8,94+i*7+side);if(i!==1)snowPatch94(g,16,side*7.5,5.6,2.5,194+i*7+side);}
 snowPatch94(g,-18,0,5.5,3.1,324+i);if(i!==1)snowPatch94(g,16,0,3.5,2.5,414+i);
 // Keep the complete central cockpit and lights clear, not just the projected glass glint.
 g.clearRect(-14,-8,27,16);g.globalCompositeOperation='destination-out';poly(g,material62.glassZones[i],'#fff');g.globalCompositeOperation='source-over';const [fx,fy,rx,ry]=lampGeometry75[i];for(const side of [-1,1]){g.clearRect(fx-3,side*fy-2.5,6,5);g.clearRect(rx-3,side*ry-2.5,6,5);}
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';g.drawImage(trim67[i],0,0,192,120);g.globalCompositeOperation='source-over';return v;});
const trafficSnowCache94=new Map();
function trafficSnow94(type){if(trafficSnowCache94.has(type))return trafficSnowCache94.get(type);const v=document.createElement('canvas');v.width=216;v.height=144;const g=v.getContext('2d');g.scale(2,2);g.translate(54,36);const truck=type==='truck';for(let i=0;i<3;i++)snowPatch94(g,(truck?-28:-17)+i*9,-5+i%2*10,7,5,600+i);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';g.drawImage(trafficSprite66(type),0,0,216,144);g.globalCompositeOperation='source-over';trafficSnowCache94.set(type,v);return v;}
// Cached irregular dirt speckles and elongated water beads. Preserve painted silhouette and clear cockpit/lenses.
const surfaceCache95=new Map();
function surfaceArt95(style,traffic=false){
 const key=(traffic?'t':'r')+style;if(surfaceCache95.has(key))return surfaceCache95.get(key);
 const w=traffic?108:64,h=traffic?72:40,scale=traffic?2:3,truck=style==='truck',base=traffic?trafficSprite66(style):trim67[style];
 const make=(wet)=>{const v=document.createElement('canvas');v.width=w*scale;v.height=h*scale;const g=v.getContext('2d');g.scale(scale,scale);g.translate(w/2,h/2);
 let seed=9501+(traffic?(truck?17:style==='armor'?31:49):style*101)+(wet?203:0);const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const span=traffic?(truck?36:26):24,side=traffic?15:style===1?7.6:10;
 for(let i=0;i<(traffic?150:100);i++){const sign=i%2?1:-1,x=(rnd()*2-1)*span,y=sign*(side*(.58+rnd()*.47)),r=.18+rnd()*(wet?.45:.85);
  if(wet){g.fillStyle='#122f4e78';g.beginPath();g.ellipse(x+.24,y+.23,r*1.65,r,0,0,TAU);g.fill();g.fillStyle=i%3?'#e6f9ffb0':'#9fdbf8a0';g.beginPath();g.ellipse(x-.18,y-.2,r*1.35,r*.45,0,0,TAU);g.fill();}
  else{g.fillStyle=['#77533dbe','#ba9167b5','#d9b38b8c','#4d3d35a0'][i%4];g.beginPath();g.ellipse(x,y,r*(1+rnd()),r*.65,0,0,TAU);g.fill();}
 }
 if(traffic){g.clearRect(truck?10:2,-12,truck?26:20,24);g.clearRect(-span-4,-18,5,36);g.clearRect(span-3,-18,7,36);}
 else{g.clearRect(-14,-7,27,14);g.globalCompositeOperation='destination-out';poly(g,material62.glassZones[style],'#fff');g.globalCompositeOperation='source-over';const [fx,fy,rx,ry]=lampGeometry75[style];for(const sign of [-1,1]){g.clearRect(fx-3,sign*fy-2.5,6,5);g.clearRect(rx-3,sign*ry-2.5,6,5);}}
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';g.drawImage(base,0,0,v.width,v.height);g.globalCompositeOperation='source-over';return v;};
 const art={wet:make(true),dirt:make(false)};surfaceCache95.set(key,art);return art;
}
const snowVerge94=Array.from({length:3},(_,i)=>{const v=document.createElement('canvas');v.width=144;v.height=80;const g=v.getContext('2d');g.scale(2,2);g.translate(36,20);snowPatch94(g,-9,1,19,8,934+i);snowPatch94(g,12,-3,14,6,184+i);return v;});
function groundSnow94(w,theme){return clamp(((w.snow||0)-(theme==='snow'?.16:0))/(theme==='snow'?.84:1),0,1);}
function drawSnowVerge94(c,low,mood){if(state==='menu')return;const amount=groundSnow94(Weather28.info(elapsed),activeLayout);if(amount<.01)return;c.save();c.globalAlpha*=amount*(mood==='night'?.32:.83);for(let i=0;i<Living47.sites.length;i+=low?4:2){const o=Living47.sites[i];c.drawImage(snowVerge94[o.j%3],o.x-36,o.y-20,72,40);}c.restore();}
function lightPose62(a,mood){const l=material62.moods[mood]||material62.moods.day,phase=((l.angle-a)%TAU+TAU)%TAU*8/TAU;return {i:Math.floor(phase)%8,j:(Math.floor(phase)+1)%8,t:phase-Math.floor(phase),x:-Math.cos(l.angle-a)*l.offset,y:-Math.sin(l.angle-a)*l.offset,alpha:l.alpha};}
function carShadow62(c,car){const mood=$('lighting').value,low=vehicleLow141(),p=lightPose62(car.renderA??car.a,mood);c.save();const inherited=c.globalAlpha,art=shadow120[car.model??0]||shadow120[0];const lift=clamp((car.renderChassis86?.air106??airHeight106(car))/AIR_MAX106,0,1),w=224/3+6*lift,h=48+4*lift;c.globalAlpha=inherited*(.47-.15*lift);c.drawImage(art,-w/2,-h/2,w,h);if(!low){c.globalAlpha=inherited*(mood==='night'?.20:.35);c.drawImage(art,p.x-w*.54,p.y-h*.54,w*1.08,h*1.08);}c.restore();}
// V77: weather affects clearcoat intensity continuously, with no extra texture allocation.
const sheenWeather77={clear:1,rain:.82,heavyRain:.69,storm:.63,fog:.52,snow:.66,dust:.48,wind:.94};
function sheenFactor77(info){const a=sheenWeather77[info.old]??1,b=sheenWeather77[info.mode]??1;return mix(a,b,clamp(info.blend??1,0,1));}
let sheenFrame77=1,stormFrame97=null;
// Reuse clipped directional glass/paint masks for a cold lightning glint.
function stormBody97(c,car,style,f=stormFrame97,low=false){
 if(low||!f||f.flash<.008)return;
 const m=material62.masks.night[style];if(!m)return;
 const strength=Storm96.local(f,car.x/W,car.y/H)*.68*(1-.92*shelter109(car.x,car.y));
 const a=Math.atan2(f.y*H-car.y,f.x*W-car.x)-(car.renderA??car.a),phase=((a%TAU+TAU)%TAU)*8/TAU,i=Math.floor(phase)%8,k=phase-Math.floor(phase);
 c.save();const inherited=c.globalAlpha;c.globalAlpha=inherited*strength*(1-k);c.drawImage(m[i],-32,-20,64,40);if(k>.001){c.globalAlpha=inherited*strength*k;c.drawImage(m[(i+1)%8],-32,-20,64,40);}c.restore();
}
// V110: lamp highlights share portal exposure, fade continuously between lamp pools.
function lampPose110(x,y,a,steps=8){const q=tunnel109,s=shelter109(x,y);if(!q||s<=0)return null;const dx=x-q.x,dy=y-q.y,u=dx*q.ux+dy*q.uy,v=-dx*q.uy+dy*q.ux;
 const lamp=-q.half+26+43*Math.round((u+q.half-26)/43),d=u-lamp,side=Math.tanh(v/45),strength=s*(.12+.32*Math.exp(-d*d/280))*(.8+.2*Math.abs(side));
 // Both walls illuminate the car. Interpolate directional masks without a centerline flip.
 const phase=ang=>((ang-a)%TAU+TAU)%TAU*steps/TAU;
 return {strength,left:phase(q.a-Math.PI/2),right:phase(q.a+Math.PI/2),blend:(side+1)*.5};}
function tunnelGlint110(c,car,style,traffic=false,low=false){if(low)return;const p=lampPose110(car.x,car.y,car.renderA??car.a,traffic?4:8);if(!p||p.strength<.002)return;
 const masks=traffic?trafficGlintArt98(style):material62.masks[activeLayout==='neon'?'night':'gold'][style];if(!masks)return;const w=traffic?108:64,h=traffic?72:40;c.save();const alpha=c.globalAlpha;
 for(const [phase,weight] of [[p.left,1-p.blend],[p.right,p.blend]]){const i=Math.floor(phase),k=phase-i;if(weight<.002)continue;c.globalAlpha=alpha*p.strength*weight*(1-k);c.drawImage(masks[i%masks.length],-w/2,-h/2,w,h);if(k>.002){c.globalAlpha=alpha*p.strength*weight*k;c.drawImage(masks[(i+1)%masks.length],-w/2,-h/2,w,h);}}c.restore();}
function bodySheen50(c,car,style){if(vehicleLow141())return;const mood=$('lighting').value,p=lightPose62(car.renderA??car.a,mood),m=(material62.masks[mood]||material62.masks.day)[style];if(!m)return;c.save();const a=c.globalAlpha;c.globalAlpha=a*p.alpha*sheenFrame77*(1-p.t);c.drawImage(m[p.i],-32,-20,64,40);c.globalAlpha=a*p.alpha*sheenFrame77*p.t;c.drawImage(m[p.j],-32,-20,64,40);c.restore();}
// V55: color-coded in-world resource and mine status.
// V81: restrained, color-coded emissive pickup halos, built once and reused.
const pickupHues81={bullet:'#f4d36b',mine:'#c4a0ff',repair:'#7af0b3',boost:'#79ddff'};
const pickupHalos81=new Map();
function pickupHalo81(kind){
 const key=pickupHues81[kind]?kind:'bullet';if(pickupHalos81.has(key))return pickupHalos81.get(key);
 const tex=document.createElement('canvas');tex.width=tex.height=96;const g=tex.getContext('2d'),h=pickupHues81[key],r=g.createRadialGradient(48,48,3,48,48,48);
 r.addColorStop(0,h+'d0');r.addColorStop(.30,h+'72');r.addColorStop(.66,h+'20');r.addColorStop(1,h+'00');g.fillStyle=r;g.fillRect(0,0,96,96);pickupHalos81.set(key,tex);return tex;
}
// V83: scale only the pickup artwork on compact displays; its ground anchor and collision stay unchanged.
function pickupScale83(scale,dpr){const css=scale/Math.max(.01,dpr);return clamp(12/Math.max(.01,24*css),1,1.65);}
let pickupRenderScale83=1;
function drawPickup55(c,item,t,low){
 const y=item.y+Math.sin(t*.004+item.x)*3,hue=pickupHues81[item.type]||'#e4f5ff',k=pickupRenderScale83;
 c.save();ellipse(c,item.x,item.y+6,13,6,'#102b3988');
 if(!low){c.globalAlpha=.60+.17*Math.sin(t*.004+item.x);c.drawImage(pickupHalo81(item.type),item.x-27*k,y-27*k,54*k,54*k);c.globalAlpha=1;}
 c.beginPath();c.ellipse(item.x,item.y+3,15,10,0,0,TAU);c.strokeStyle='#14242d';c.lineWidth=4;c.globalAlpha=.88;c.stroke();c.strokeStyle=hue;c.lineWidth=1.8;c.stroke();c.globalAlpha=1;
 c.drawImage(itemSprites[item.type],item.x-12*k,y-12*k,24*k,24*k);c.restore();
}
function drawMine55(c,m,t,low){
 const armed=m.age>.7,phase=armed?.65+.35*Math.sin(t*.012):.8,k=pickupRenderScale83;
 c.save();c.drawImage(mineShell185,m.x-13,m.y-9,26,18);
 c.beginPath();c.ellipse(m.x,m.y,13*k,9*k,0,0,TAU);c.strokeStyle='#16242b';c.globalAlpha=.85;c.lineWidth=4;c.stroke();c.strokeStyle=armed?'#ff8861':'#f4d58c';c.globalAlpha=armed?.88:.65;c.lineWidth=1.8;c.stroke();
 c.globalAlpha=phase;ellipse(c,m.x,m.y-3,3,3,armed?'#ff7754':'#ffe4a2');
 if(armed&&!low){c.globalAlpha=.24*phase;c.drawImage(glowSprite,m.x-20*k,m.y-20*k,40*k,40*k);}c.restore();
}
// V69: depth order follows the same interpolated ground position used for drawing.
function racePose69(c,alpha){const p=c.prev;if(c.dead>0)return {x:c.deathX??c.x,y:c.deathY??c.y,interpolate:false};const interpolate=!!p&&Math.hypot(c.x-p.x,c.y-p.y)<30;return {x:interpolate?mix(p.x,c.x,alpha):c.x,y:interpolate?mix(p.y,c.y,alpha):c.y,interpolate};}
function vehicleOrder69(alpha){const entries=[];for(const c of cars){if(c.finished&&Number.isFinite(c.finishVisual191)&&elapsed-c.finishVisual191>=1.1)continue;const pose=racePose69(c,alpha);entries.push({car:c,pose,depth:pose.y});}for(const o of traffic27){if(!obstacles.includes(o))continue;const pose=trafficPose58(o,alpha);entries.push({traffic:o,pose,depth:pose.y});}return entries.sort((a,b)=>a.depth-b.depth);}
// V72: steering and brake lighting share the same visual interpolation as body position.
function steeringPose72(c,alpha,interpolate){const turn=c.turn||0,brake=brakeGlow65(c),t=clamp(alpha,0,1);return {turn:interpolate?mix(c.prev?.turn72??turn,turn,t):turn,brake:interpolate?mix(c.prev?.brake72??brake,brake,t):brake};}
function drawVehicles69(alpha){for(const entry of vehicleOrder69(alpha)){if(entry.traffic){drawTraffic27(ctx,alpha,[entry.traffic],entry.pose);continue;}const c=entry.car,p=entry.pose;const steering=steeringPose72(c,alpha,p.interpolate);c.renderTurn72=steering.turn;c.renderBrake72=steering.brake;c.renderBoost78=boostPose78(c,p.interpolate?alpha:1);c.renderChassis86=chassisPose86(c,alpha,p.interpolate);c.renderSnow94=snowCoatPose94(c,p.interpolate?alpha:1);c.renderCoatAlpha95=p.interpolate?alpha:1;ctx.save();if(c.finished)ctx.globalAlpha=Number.isFinite(c.finishVisual191)?clamp(1-(elapsed-c.finishVisual191)/1.1,0,1):.35;if(p.interpolate){ctx.translate(p.x-c.x,p.y-c.y);c.renderA=c.prev.a+wrap(c.a-c.prev.a)*alpha;c.renderPitch57=mix(c.prev.pitch??(c.pitch56||0),c.pitch56||0,alpha);c.renderRoll57=mix(c.prev.roll??(c.roll56||0),c.roll56||0,alpha);c.renderWheel60=wheelPose60(c.prev.wheel??(c.wheelPhase||0),c.wheelPhase||0,alpha);}else{c.renderA=c.a;c.renderPitch57=c.pitch56||0;c.renderRoll57=c.roll56||0;c.renderWheel60=c.wheelPhase||0;}carDraw(c);c.renderChassis86=null;c.renderSnow94=null;c.renderCoatAlpha95=null;ctx.restore();}}
// V69: smooth smoke between fixed physics steps; newly emitted smoke falls back to its current pose.
function snapshotSmoke69(){for(const f of smoke){f.px69=f.x;f.py69=f.y;f.pl69=f.life;f.pr71=f.r;}}
// V113: smoke follows local wind, not gameplay RNG. Weather affects visual particles only.
function smokeWind113(w,x,y,t){if(dryWeather137(w))return {x:0,y:-12,wet:0};const q=localWeather109(w,x,y),g=gustFactor93(q,x,y,t);return {x:clamp((q.windX||0)*g,-1,1)*64,y:clamp((q.windY||0)*g,-1,1)*64-12,wet:clamp(q.wet||0,0,1)};}
function stepSmoke113(f,w,dt,t){const a=smokeWind113(w,f.x,f.y,t),k=1-Math.exp(-dt*1.25);f.life-=dt;f.vx=mix(f.vx,a.x,k);f.vy=mix(f.vy,a.y,k);f.x+=f.vx*dt;f.y+=f.vy*dt;f.r+=dt*(4+2*a.wet);}
function smokePose69(f,alpha){const a=clamp(alpha,0,1);return {x:mix(f.px69??f.x,f.x,a),y:mix(f.py69??f.y,f.y,a),age:clamp(1-mix(f.pl69??f.life,f.life,a)/Math.max(.001,f.max),0,1),radius:mix(f.pr71??f.r,f.r,a)};}
// Include severe stalls in auto-quality measurements, without letting a single stall dominate.
function frameSample69(raw){return Number.isFinite(raw)&&raw>0?Math.min(raw,250):0;}
// V78: texture authored once; head follows swept shot interpolation, tail never precedes launch.
const tracerTexture78=(()=>{const v=document.createElement('canvas');v.width=168;v.height=36;const c=v.getContext('2d');for(const [height,stops] of [[30,[[0,'#ff7d2200'],[.65,'#ff793c38'],[1,'#ffd17b88']]],[12,[[0,'#f69c4100'],[.38,'#ff9c3b55'],[.78,'#ffdb8bd9'],[1,'#fff8d9']]],[4,[[0,'#ffe7a100'],[.45,'#ffd67a70'],[1,'#fffef4']]]]){const g=c.createLinearGradient(0,0,v.width,0);for(const [t,color] of stops)g.addColorStop(t,color);c.beginPath();c.moveTo(0,18);c.bezierCurveTo(64,18-height*.13,122,18-height*.5,168,18-height*.32);c.lineTo(168,18+height*.32);c.bezierCurveTo(122,18+height*.5,64,18+height*.13,0,18);c.closePath();c.fillStyle=g;c.fill();}return v;})();
function tracerPose78(q,alpha=1){const t=clamp(alpha,0,1),x=mix(q.px??q.x,q.x,t),y=mix(q.py??q.y,q.y,t),speed=Math.hypot(q.vx,q.vy),a=Math.atan2(q.vy,q.vx);const travel=speed>0?Math.max(0,((x-(q.originX78??q.px??x))*q.vx+(y-(q.originY78??q.py??y))*q.vy)/speed):0;return {x,y,a,length:Math.min(42,speed*.038,travel)};}
function drawTracer78(c,q,alpha,low){const p=tracerPose78(q,alpha);c.save();c.translate(p.x,p.y);c.rotate(p.a);if(Number.isFinite(q.z104)){const h=clamp(q.z104-terrain104(p.x,p.y).z,0,70);c.globalAlpha*=1-.22*h/70;}if(p.length>.05){if(low){line(c,[[-p.length,0],[0,0]],'#ffcb77',2.8);}else{c.drawImage(tracerTexture78,-p.length,-6,p.length,12);}}if(!low)c.drawImage(glowSprite,-10,-10,20,20);ellipse(c,0,0,3,2.4,'#fff6cd');c.restore();}
// V122: local checkpoint guide for human drivers; no world-state changes.
function checkpointGuide122(g,t,low){
 if(state==='menu'||!shortcut27)return false;
 const pending=[player,duo24?player2:null].filter(c=>c&&c.dead>0&&c.shortcutRespawn121);
 if(!pending.length)return false;
 const p=point(pending[0].shortcutRespawn121.s),pulse=.5+.5*Math.sin(t*.004),r=40+5*pulse;
 g.save();g.translate(p.x,p.y);g.rotate(p.a);g.lineCap='round';g.lineJoin='round';
 const color=pending.some(c=>c.respawnWaiting122)?'#ffc76b':'#a9f7df';
 if(!low){g.globalAlpha*=.15;g.fillStyle=color;g.beginPath();g.arc(0,0,r+9,0,TAU);g.fill();g.globalAlpha/=.15;}
 g.strokeStyle=color;g.lineWidth=2.2;g.setLineDash([9,6]);g.beginPath();g.arc(0,0,r,0,TAU);g.stroke();g.setLineDash([]);
 for(const side of [-1,1]){g.beginPath();g.moveTo(-12,side*(r+12));g.lineTo(0,side*(r+3));g.lineTo(12,side*(r+12));g.stroke();}
 g.restore();return true;
}
function render(t,alpha=1){alpha=clamp(alpha,0,1);sheenFrame77=1;stormFrame97=null;visualTime=t;ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over";ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);let v=view30;const cssDpr142=displayDpr143();pickupRenderScale83=pickupScale83(v.scale,cssDpr142);healthMetrics142=healthBar142(v.scale/cssDpr142);ctx.setTransform(v.scale,0,0,v.scale,v.dx,v.dy);let mood=$('lighting').value;let low=effectsLow141(),essentialLow=vehicleLow141();
const still=low&&($('quality').value==='auto'||state!=='menu'),cached=backdrop70(ctx,v,still,mood);
if(!still||!cached){if(still){for(const o of Living47.sites)ctx.drawImage(vergeSprite70(activeLayout,0),o.x-32,o.y-30,64,48);}else Living47.draw(ctx,t,low);if(mood==='gold'){ctx.fillStyle='#b3642e22';ctx.fillRect(0,0,W,H)}if(mood==='night')ctx.drawImage(nightMap,0,0,W,H);}
Atmosphere49.draw(ctx,t,low,mood);Living50.draw(ctx,t,low,mood);ambientMotionV12(t,low,mood);livingV14(t,low,mood);
// V60: water highlights are handled by the authored water/waterfall renderers below,
// not by a universal edge pattern that incorrectly appeared on dry and urban maps.
if(mapBase[activeLayout]){if(activeLayout==='volcano'){ctx.globalAlpha=.26+.12*Math.sin(t*.006);ctx.drawImage(glowSprite,830,548,140,90);ctx.globalAlpha=1}else if(activeLayout==='orbit'){ctx.globalAlpha=.3+.12*Math.sin(t*.003);ctx.drawImage(glowSprite,860,560,80,80);ctx.globalAlpha=1}}else if(currentTheme==='emerald'){for(let [x,y] of [[650,600],[1150,600]])for(let i=0;i<6;i++){let a=i*TAU/6+t*.0003;ctx.globalAlpha=.23;ellipse(ctx,x+Math.cos(a)*32,y+Math.sin(a)*42,4,1.5,'#d9fff1')}ctx.globalAlpha=1;}else if(currentTheme==='coast'){for(let i=0;i<10;i++){let x=770+i*27,y=600+Math.sin(t*.002+i)*12;ctx.globalAlpha=.25;line(ctx,[[x,y],[x+15,y-1]],'#d6ffff',2)}ctx.globalAlpha=1}else if(currentTheme==='neon'){ctx.globalAlpha=.23+.15*Math.sin(t*.003);ctx.drawImage(glowSprite,860,560,80,80);ctx.globalAlpha=1;}else{for(let i=0;i<(low?14:36);i++){let x=(i*149+t*.012*(1+i%3))%W,y=(i*73+t*.017)%H;ctx.globalAlpha=.17;ellipse(ctx,x,y,currentTheme==='desert'?5:2.2,1.5,currentTheme==='snow'?'#fff':currentTheme==='forest'?'#d7e9ad':'#f3d29d')}ctx.globalAlpha=1;}
for(let ti=0;ti<trails.length;ti+=low?2:1){let t=trails[ti];ctx.globalAlpha=Math.min(.26,t.life*.065);line(ctx,[[t.x,t.y],[t.x-Math.cos(t.a)*11,t.y-Math.sin(t.a)*11]],'#13252d',2.7)}ctx.globalAlpha=1;
if(typeof Visual34!=='undefined')Visual34.drawMarks(ctx,low);drawWater27(ctx,t,low);drawRiver117(ctx,t,low,mood);drawDynamic26(ctx,t);drawTrafficFalls196(ctx);drawHazards25(ctx,t,alpha,essentialLow);lavaMotion43(ctx,t,low);drawBranchHazard27(ctx,t);Cinematic44.ground(ctx,t,low,mood,alpha);for(const f of rings)if(f.water116)drawWaterImpact116(ctx,f,alpha,low);SurfaceFX45.draw(ctx,t,low);Spray53.draw(ctx,low,alpha);for(let item of items){if(item.cd<=0&&!pickupBlocked191(item))drawPickup55(ctx,item,t,essentialLow)}for(let m of mines){if(m.life>0)drawMine55(ctx,m,t,essentialLow)}for(const q of shots)drawTracer78(ctx,q,alpha,essentialLow);tunnelLight109(ctx,mood);drawBlastGround118(ctx,impactBursts21,alpha,low,mood);checkpointGuide122(ctx,t,essentialLow);Cinematic44.vehicleLight(ctx,t,essentialLow,mood,alpha);drawVehicles69(alpha);ctx.save();for(let si=0;si<smoke.length;si+=low?2:1)drawSmoke113(ctx,smoke[si],alpha,low);for(let f of rings){if(f.water116)continue;let k=clamp(1-effectLife71(f,alpha)/f.max,0,1),r=12+k*65;ctx.globalAlpha=(1-k)*.85;ctx.drawImage(glowSprite,f.x-r,f.y-r,r*2,r*2);ctx.globalAlpha=(1-k)*.85;ctx.drawImage(fireballV12,f.x-r*.72,f.y-r*.72,r*1.44,r*1.44);ctx.globalAlpha=(1-k)*.85;ctx.beginPath();ctx.arc(f.x,f.y,r,0,TAU);ctx.strokeStyle='#ffe2a1';ctx.lineWidth=3*(1-k)+.5;ctx.stroke()}ctx.restore();ctx.globalAlpha=1;drawImpact21(low,alpha);ctx.globalAlpha=1;Cinematic44.bursts(ctx,low,alpha);ctx.globalAlpha=1;for(let fi=0;fi<fx.length;fi+=low?2:1){let f=fx[fi];drawParticle59(ctx,f,low,alpha)}ctx.globalAlpha=1;if(typeof Visual34!=='undefined')Visual34.markers(ctx,alpha);}
let perfFramesV12=0,perfSumV12=0,slowWindowsV12=0,fastWindowsV12=0;
// V142: one draw per display callback, targeted at 60 Hz even on 90/120/144 Hz panels.
const cadence142={next:null,last:null};
function resetCadence142(){cadence142.next=cadence142.last=null;}
function renderDue142(t){if(!Number.isFinite(t))return false;const period=1000/60;
 if(cadence142.next===null||t<cadence142.last||t-cadence142.next>period*2){cadence142.next=t+period;return true;}
 if(t+.8<cadence142.next)return false;
 cadence142.next+=period;if(cadence142.next<t-.8)cadence142.next=t+period;return true;
}
function presentTimed142(t){const live=state==='race'||state==='menu';if(!live){resetCadence142();return presentFrame82();}if(!renderDue142(t))return false;
 const previous=cadence142.last;cadence142.last=t;const drawn=presentFrame82();
 if(drawn&&state==='race'&&count<=0&&previous!==null){const sample=frameSample69(t-previous);if(sample>0){perfFramesV12++;perfSumV12+=sample;if(perfFramesV12>=120){qualityWindow141(perfSumV12/perfFramesV12);perfFramesV12=perfSumV12=0;}}}return drawn;
}
function resetTiming62(){resetCadence142();frozenFrame82=null;last=performance.now();acc=0;perfFramesV12=perfSumV12=slowWindowsV12=fastWindowsV12=0;for(const c of cars){c.prev=null;c.prevBoost78=c.boostGlow78;c.prevSnowCoat94=c.snowCoat94;syncSurfaceCoat95(c);}for(const o of traffic27){o.prev58=null;o.prevSnowCoat94=o.snowCoat94;syncSurfaceCoat95(o);}for(const q of shots){q.px=q.x;q.py=q.y;}Spray53.resetInterpolation();snapshotSmoke69();snapshotEffects71();snapshotHazards84();}
// V71: stop presentation time while paused/finished and avoid a jump on resume.
let sceneClock71=0;
function advanceSceneClock71(dt,phase,pace=1){if(phase==='race'||phase==='menu')sceneClock71+=Math.max(0,Math.min(.075,Number.isFinite(dt)?dt:0))*1000*pace;return sceneClock71;}
// V81: consume wall time in fixed physics steps, recomputing the pace at the countdown boundary.
// The accumulator contains simulation seconds only, never paused time.
function simulateFrame81(dt){
 const step=1/60,eps=1e-10;let remaining=Number.isFinite(dt)?clamp(dt,0,.075):0,advanced=0,steps=0;
 if(state!=='race'&&state!=='menu'){acc=0;return {steps,advanced};}
 acc=Number.isFinite(acc)?clamp(acc,0,step):0;
 while(remaining>eps&&steps<12&&(state==='race'||state==='menu')){
  const pace=paceFactor79(),need=Math.max(0,step-acc),available=remaining*pace;
  if(available+eps<need){acc+=available;advanced+=available;remaining=0;break;}
  remaining=Math.max(0,remaining-need/pace);advanced+=need;acc=0;steps++;
  snapshotSmoke69();snapshotEffects71();snapshotHazards84();for(let c of cars){c.prev??={};c.prev.x=c.x;c.prev.y=c.y;c.prev.a=c.a;c.prev.pitch=c.pitch56||0;c.prev.roll=c.roll56||0;c.prev.speed86=c.v||0;c.prev.contact105=c.contact105??1;c.prev.air106=airHeight106(c);c.prev.wheel=c.wheelPhase||0;c.prev.turn72=c.turn||0;c.prev.brake72=brakeGlow65(c);c.boostGlow78??=c.boosting?1:0;}const activeBoost78=state==='race'&&count<=0;update(1/60);if(activeBoost78)for(const c of cars)boostStep78(c,1/60);if(typeof Visual34!=='undefined')Visual34.step(1/60);
  if(state!=='race'&&state!=='menu'){acc=0;break;}
 }
 sceneClock71+=advanced*1000;
 return {steps,advanced};
}
// V82: the canvas already holds the frozen scene. Do not redraw it unless its visual inputs change.
let frozenFrame82=null;
function presentFrame82(){
 const frozen=state==='paused'||state==='finished';
 if(!frozen){frozenFrame82=null;render(sceneClock71,acc*60);return true;}
 const v=view30,key=[state,sceneClock71,elapsed,canvas.width,canvas.height,v.scale,v.dx,v.dy,activeLayout,backdrop70.revision||0,$('lighting').value,$('quality').value,autoTier141,document.documentElement.lang,display143.w].join('|');
 if(frozenFrame82?.key===key&&frozenFrame82.cars===cars)return false;
 render(sceneClock71,1);frozenFrame82={key,cars};return true;
}
function frameStep262(t){window.pollGamepad?.(t);let raw=t-last,dt=Number.isFinite(raw)?clamp(raw/1000,0,.075):0;if(Number.isFinite(t))last=t;if(document.hidden){acc=0;resetCadence142();return;}simulateFrame81(dt);presentTimed142(t);if(t-(frame.audioTick||0)>85){frame.audioTick=t;prewarm135();motorAudio();tireAudio62();const room=acousticRoom110(player,duo24?player2:null);Audio28.room110(room,state==='race'&&count<=0&&effectiveMaster335()>0);Audio28.tick(t,{playing:sound,phase:state==='race'&&count>0?'ready':state,countdown:count>0,theme:activeLayout,master:effectiveMaster335(),stress:state==='race'&&player?Math.min(1,(player.boosting?.6:0)+(player.hp<35?.6:0)+(player.hit>0?.3:0)+(player.route27?.25:0)):0,weather:"clear",weatherLevel:0,weatherHz:480})}}
function frame(t){try{frameStep262(t)}catch(e){const m=String(e&&e.stack||e);if(m!==frame.lastError262){frame.lastError262=m;console.error('[V262] frame error',e)}}requestAnimationFrame(frame)}
function dialog(title,body,buttons){window.stopPreview134();$('dialog').classList.toggle('raceMenu224',title===tr28('s58')&&state==='paused');$('dialog').classList.toggle('help250',title===tr28('s67'));$('dialogTitle').textContent=title;$('dialogBody').innerHTML=body;$('dialogButtons').replaceChildren();for(let [text,fn] of buttons){let b=document.createElement('button');b.textContent=text;b.onclick=fn;$('dialogButtons').append(b)}$('dialog').hidden=false;$('dialogBody').scrollTop=0}function resume(){if(!duo24&&window.gamepadResumeReady171?.()===false){if($('dialog').hidden)showRaceMenu224();$('dialogBody').textContent=L28('Tín hiệu analog chưa sẵn sàng. Nhả cần và các nút, kiểm tra trục lái hoặc ngắt tay cầm để dùng bàn phím/cảm ứng.','Analog input is not ready. Release the stick and buttons, check the steering axes, or disconnect to use keyboard/touch.');return;}if(duo24&&!window.duoReady24?.()){ $('dialogBody').textContent=tr28('s57');return;}quietenScene130();state='race';$('dialog').hidden=true;resetTiming62();clearKeys();feedback132('resumeCue')}function menu(){champ=null;$('car').value='random';garagePreview();setup(false,true)}function pause(){if(state!=='race')return;quietenScene130();state='paused';clearKeys();feedback132('pauseCue');showRaceMenu224()}function showRaceMenu224(){dialog(tr28('s58'),tr28('s59'),[[L28('Tiếp tục đua','Resume race'),resume],[L28('Cài đặt','Settings'),()=>window.settings54?window.settings54.open():window.openTouchSettings?.()],[tr28('s63'),()=>help(false)],[tr28('s64'),menu]])}function rivalGuide18(){const chosen=state==='menu'?previewCar240():player.model;return (state==='menu'&&menuCar240()===null?'<p>'+L28('Ví dụ vai trò đối thủ khi bạn nhận xe Phoenix.','Example rival roles if you receive Phoenix.')+'</p>':'')+tr28('s65')+names.map((n,i)=>i===chosen?'':`<tr><td style="color:${colors[i]}">${n}</td><td>${ROLE18[roleFor18(i,chosen)].name}</td></tr>`).join('')+tr28('s66')}
// V250: short bilingual visual guide; pickup icons use the actual game sprites.
function guide250(){
 const T=L28, keys=Keyboard126.get(), pad=window.gamepadGuide250?.()||{fire:'RT / R2',mine:'B / ○',boost:'A / ×'}, key=a=>keys[a].map(Keyboard126.label).join(' / '),
 row=(icon,cls,title,detail)=>`<div class="guideRow250"><span class="guideIcon250 ${cls}" aria-hidden="true">${icon}</span><div><b>${title}</b><span>${detail}</span></div></div>`,
 item=(type,title,detail)=>`<div class="guideRow250"><img class="guidePickup250" alt="" src="${itemSprites[type].toDataURL()}"><div><b>${title}</b><span>${detail}</span></div></div>`,
 card=(heading,body)=>`<section class="guideCard250"><h3>${heading}</h3>${body}</section>`;
 const drive=card(T('01 · Điều khiển','01 · Controls'),
 row('◉','cyan250',T('Cảm ứng','Touch'),T('Analog trái: lái và giữ ga. Nhả tay để dừng. Ba nút phải: bắn, mìn, Nitro.','Left stick: steer and accelerate. Release to stop. Right buttons: fire, mine, Nitro.'))+
 row('🎮','cyan250',T('Tay cầm','Gamepad'),T(`Cần trái 360° để chạy. Bắn: ${pad.fire} · Mìn: ${pad.mine} · Nitro: ${pad.boost}. Đổi nút trong Cài đặt.`,`Left 360° stick to drive. Fire: ${pad.fire} · Mine: ${pad.mine} · Nitro: ${pad.boost}. Remap in Settings.`))+
 row('⌨','cyan250',T('Bàn phím','Keyboard'),T(`Ga: ${key('accel')} · Lái: ${key('left')} / ${key('right')} · Bắn: ${key('fire')} · Mìn: ${key('mine')} · Nitro: ${key('boost')} · Tạm dừng: ${key('pause')}${keys.pause.includes('Escape')?'':' / Esc'}`,`Go: ${key('accel')} · Steer: ${key('left')} / ${key('right')} · Fire: ${key('fire')} · Mine: ${key('mine')} · Nitro: ${key('boost')} · Pause: ${key('pause')}${keys.pause.includes('Escape')?'':' / Esc'}`)));
 const combat=card(T('02 · Chiến đấu','02 · Combat'),
 row('➶','gold250',T('Súng','Gun'),T('15 viên lúc xuất phát. Trúng xe đua không có khiên: mất 20% máu.','Start with 15 rounds. An unshielded racer loses 20% max HP per hit.'))+
 row('✹','violet250',T('Mìn','Mine'),T('3 quả lúc xuất phát. Mìn trừ tới 50% máu tối đa.','Start with 3 mines. A mine deals up to 50% max HP.'))+
 row('ϟ','cyan250','Nitro',T('Giữ nút khi đang chạy để tăng tốc. Hết năng lượng, nhả nút và chờ hồi.','Hold while driving to boost. Release and recharge when empty.'))+
 row('▰','gold250',T('Xe tải và xe bọc thép','Heavy traffic'),T('Chạy mức 4 khi đường thông. Mỗi lần va chạm mất 4–12 máu và bị bắn trả 2 viên; có khiên sẽ được bảo vệ.','Cruise at level 4 when clear. Each distinct collision costs 4–12 HP and triggers a two-round burst; shields protect you.')));
 const pickups=card(T('03 · Vật phẩm trên đường','03 · Track pickups'),
 item('bullet',T('Đạn','Ammo'),T('+4 viên (tối đa 24).','+4 rounds (max 24).'))+
 item('mine',T('Mìn','Mines'),T('+1 quả (tối đa 5).','+1 mine (max 5).'))+
 item('repair',T('Hồi máu','Repair'),T('+18 máu (tối đa 100).','+18 HP (max 100).'))+
 item('boost','Nitro',T('+45 năng lượng.','+45 energy.')));
 const race=card(T('04 · Mục tiêu','04 · Race goal'),
 row('🏁','gold250',T('Vào đua','Race now'),T('Hoàn thành số vòng đã chọn, đúng chiều. Về đích đầu tiên để thắng.','Complete the selected laps in the correct direction. Finish first to win.'))+
 row('🏆','gold250',T('Giải vô địch','Championship'),T('4 chặng, cộng điểm. Bằng điểm xét số lần thắng.','4 stages. Highest points win; ties favor more wins.'))+
 row('♥','green250',T('Hồi sinh','Respawn'),T('Hết máu: chờ 3 giây và vị trí an toàn để hồi sinh. Giữ đạn, mìn; có thể lùi một đoạn để an toàn.','At zero HP, wait 3 seconds and for a safe spot. Keep ammo and mines; may respawn slightly behind.')));
 return `<div class="guide250">${drive}${combat}${pickups}${race}</div><p class="guideTip250">${T('Mẹo: nhặt đạn, hồi máu; giảm ga trước đường tắt. Cuộn hướng dẫn bằng ↑/↓ trên bàn phím hoặc tay cầm.','Tip: collect ammo and repairs; ease off before shortcuts. Scroll this guide with ↑/↓ on keyboard or gamepad.')}</p>`;
}
function help(fromMenu){if(!fromMenu){quietenScene130();state='paused';}clearKeys();dialog(tr28('s67'),guide250(),fromMenu?[[tr28('s69'),()=>{$('dialog').hidden=true}]]:[[L28('Quay lại menu','Back to menu'),showRaceMenu224],[L28('Tiếp tục đua','Resume race'),resume]])}function raceStats21(){const a=player.stats21,accuracy=a.shots?(100*a.hits/a.shots).toFixed(1).replace('.',',')+'%':'—';let rows=standings().map((c,i)=>{let d=c.stats21;return `<tr><td>${i+1}</td><td style="color:${c.color}">${c.name}${c===player?' ★':''}</td><td>${d.kills}</td><td>${d.hits}/${d.shots}</td><td>${d.shots?Math.round(d.hits/d.shots*100)+'%':'—'}</td></tr>`}).join('');return tr28('s72',(demo?tr28('s73'):tr28('s74')),(a.kills),(a.hits),(a.shots),(accuracy),(a.mineKills),(Math.round(a.damage)),(player.deaths),(a.nitro.toFixed(1)),(rows))}
function endDuo24(){if(state==='finished')return;quietenScene130();state='finished';clearKeys();$('controls').hidden=true;let order=standings();let rows=order.map((c,i)=>`<tr><td>${i+1}${c.finished?'':'*'}</td><td style="color:${c.color}">${c.name}${c===player?' · P1':c===player2?' · P2':''}</td><td>${c.stats21.kills}</td><td>${c.stats21.hits}/${c.stats21.shots}</td><td>${c.stats21.shots?Math.round(c.stats21.hits/c.stats21.shots*100)+'%':'—'}</td></tr>`).join('');dialog(tr28('s75'),tr28('s76',(mapNames[activeLayout]),(laps),(rows)),[[tr28('s77'),startDuo24],[tr28('s78'),menu]])}
function startDuo24(){if(!window.duoReady24?.()){dialog(tr28('s79'),tr28('s80'),[[tr28('s81'),startDuo24],[tr28('s82'),()=>{$('dialog').hidden=true}]]);return;}champ=null;setup(false,false,true);notify(tr28('s83'));}
function endRace(){if(duo24)return endDuo24();if(state==='finished')return;if(champ)return finishChamp();saveCombat23();quietenScene130();state='finished';hud();clearKeys();$('controls').hidden=true;let rank=standings().indexOf(player)+1;let rows=standings().map((c,i)=>`<tr><td>${i+1}</td><td style="color:${c.color}">${c.name}${c===player&&!demo?tr28('s84'):' · '+profile18(c).name}</td><td>${c.finished?tr28('s85'):tr28('s86')}</td></tr>`).join('');feedback132(rank===1?'finishWin':'finishRace');dialog(rank===1?tr28('s87'):tr28('s88'),tr28('s89',(rank),($('clock').textContent),(laps),(player.deaths),(raceStats21())),[[tr28('s90'),()=>setup(demo)],[tr28('s91'),menu]])}
let champ=null,champFinishAt=null;const champPoints=[10,7,5,3,2,1];
const SAVE14='battle-circuit-v30-champ',RECORD14='battle-circuit-v30-records';
function load14(k,fallback){try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}}
function store14(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
function validChamp14(v){return v&&Array.isArray(v.tracks)&&[4,6].includes(v.tracks.length)&&v.tracks.every(k=>Object.hasOwn(mapNames,k))&&new Set(v.tracks).size===v.tracks.length&&Number.isInteger(v.stage)&&v.stage>=0&&v.stage<v.tracks.length&&[v.points,v.wins].every(a=>Array.isArray(a)&&a.length===6&&a.every(n=>Number.isInteger(n)&&n>=0&&n<=120))&&Number.isInteger(v.car)&&v.car>=0&&v.car<6&&[2,4,6,8,10].includes(v.laps)&&['easy','normal','hard'].includes(v.difficulty)}
function syncSave14(){let v=load14(SAVE14,null);$('continueChamp').hidden=!validChamp14(v);$('continueChamp').parentElement.hidden=$('continueChamp').hidden;if(validChamp14(v))$('continueChamp').textContent=tr28('s92')+(v.stage+1)+'/'+v.tracks.length}
function checkpoint14(next=champ.stage){if(!champ||champ.demo)return;let ok=store14(SAVE14,{...champ,stage:next,car:champ.car,laps:+$('lapChoice').value,difficulty:$('difficulty').value,pace:paceLevel79($('racePace').value),paceSchema:257,driveMode:'manual'});syncSave14();return ok}
function resumeChamp14(){let v=load14(SAVE14,null);if(!validChamp14(v)){syncSave14();return}champ={...v,demo:false};$('car').value='random';$('lapChoice').value=String(v.laps===10?8:v.laps);$('difficulty').value=v.difficulty;$('racePace').value=String(paceLevel79(migratePace80(v.pace,v.paceSchema)));champ.driveMode='manual';garagePreview();setupChampStage()}
function trackRecordsV14(c){let reached=Math.floor(c.progress/len);if(c.progress>=0&&c.lapStart14==null)c.lapStart14=elapsed;if(reached<1||reached<=(c.lapRecorded14||0)||c.lapStart14==null)return;let lapTime=elapsed-c.lapStart14;c.lapRecorded14=reached;c.lapStart14=elapsed;if(reached<laps)feedback132(reached===laps-1?'finalLap':'lap');let key=activeLayout+'|'+diff+(shortcut27?'|narrow72':'')+'|cars150|combat51|layout101',records=load14(RECORD14,{});if(!records||typeof records!=='object'||Array.isArray(records))records={};let r=records[key];if(!r||typeof r!=='object'||Array.isArray(r))r={};if(lapTime>0&&(!Number.isFinite(r.lap)||lapTime<r.lap))r.lap=lapTime;if(reached===laps&&(!Number.isFinite(r['race'+laps])||elapsed<r['race'+laps]))r['race'+laps]=elapsed;records[key]=r;store14(RECORD14,records)}
function fmt14(t){if(!Number.isFinite(t)||t<=0)return '—';let cs=Math.round(t*100),m=Math.floor(cs/6000),sec=((cs%6000)/100).toFixed(2);return m+':'+sec.padStart(5,'0')}
function combatHistory23(){const r=load14('battle-circuit-combat-v23',null);if(!r||typeof r!=='object'||!r.buckets||typeof r.buckets!=='object'||!Array.isArray(r.recent))return{buckets:{},recent:[]};const isObj=x=>x&&typeof x==='object'&&!Array.isArray(x),buckets={};for(const[k,v]of Object.entries(r.buckets))if(isObj(v))buckets[k]=v;return{...r,buckets,recent:r.recent.filter(isObj)}}
function saveCombat23(){if(demo||duo24||!player?.finished||player.savedCombat23)return false;player.savedCombat23=true;const r=combatHistory23(),s=player.stats21,entry={map:activeLayout,layoutVersion:101,diff,laps,rank:standings().indexOf(player)+1,shots:s.shots,hits:s.hits,kills:s.kills,mineKills:s.mineKills,deaths:player.deaths,nitro:Math.round(s.nitro*10)/10};for(const key of ['all',diff]){let a=r.buckets[key]||{races:0,wins:0,kills:0,shots:0,hits:0,mineKills:0,deaths:0,bestKills:0,bestHits:0,bestAccuracy:null};a.races++;a.wins+=entry.rank===1?1:0;for(const k of ['kills','shots','hits','mineKills','deaths'])a[k]+=entry[k];a.bestKills=Math.max(a.bestKills,entry.kills);a.bestHits=Math.max(a.bestHits,entry.hits);if(entry.shots>=10)a.bestAccuracy=Math.max(a.bestAccuracy??0,entry.hits/entry.shots*100);r.buckets[key]=a}r.recent.unshift(entry);r.recent=r.recent.slice(0,20);return store14('battle-circuit-combat-v23',r)}
function showCombat23(filter='all'){const r=combatHistory23(),a=r.buckets[filter]||{},pct=(h,s)=>s?((h/s)*100).toFixed(1)+'%':'—',labels={all:tr28('s93'),easy:tr28('s94'),normal:tr28('s95'),hard:tr28('s96')};let recent=r.recent.filter(x=>filter==='all'||x.diff===filter).map(x=>tr28('s97',([25,30,100,101].includes(x.layoutVersion)?(mapNames[x.map]||'—'):(legacyNames25[x.map]||({emerald:'Emerald',coast:'Azure',neon:'Neon',snow:'Frostpeak',canyon:'Copper',volcano:'Ember'}[x.map])||'—')+tr28('s98')),(x.laps),(x.rank),(x.kills),(x.hits),(x.shots),(pct(x.hits,x.shots)))).join('');dialog(tr28('s99'),tr28('s100',(Object.entries(labels).map(([k,v])=>`<button data-filter23="${k}" class="${k===filter?'selected23':''}">${v}</button>`).join('')),([[tr28('s101'),a.races||0],[tr28('s102'),a.wins||0],[tr28('s103'),a.kills||0],[tr28('s104'),pct(a.hits,a.shots)],[tr28('s105'),a.hits||0],[tr28('s106'),a.shots||0],[tr28('s107'),a.bestKills||0],[tr28('s108'),a.bestHits||0],[tr28('s109'),a.bestAccuracy==null?'—':a.bestAccuracy.toFixed(1)+'%'],[tr28('s110'),a.mineKills||0],[tr28('s111'),a.deaths||0]].map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')),(recent?tr28('s112',(recent)):tr28('s113'))),[[tr28('s114'),showRecords14],[tr28('s115'),()=>{$('dialog').hidden=true}]]);document.querySelectorAll('[data-filter23]').forEach(b=>b.onclick=()=>showCombat23(b.dataset.filter23));}
function showRecords14(){let r=load14(RECORD14,{})||{},d=$('difficulty').value,l=+$('lapChoice').value;let rows=Object.entries(mapNames).map(([k,n])=>{let previous=k+'|'+d+(k==='coast'?'':'|narrow72'),key=k+'|'+d+'|narrow72|cars150|combat51|layout101',a=r[key]||{},old=r[previous+'|cars150|combat51|layout100']||r[previous+'|cars150|combat51']||r[previous+'|cars150|combat48']||r[previous+'|cars150']||r[previous]||r[k+'|'+d];return `<tr><td>${n}${old?'<br><small>'+L28('Kỷ lục cũ: ','Previous best: ')+fmt14(old.lap)+' / '+fmt14(old['race'+l])+'</small>':''}</td><td>${fmt14(a.lap)}</td><td>${fmt14(a['race'+l])}</td></tr>`}).join('');dialog(tr28('s116'),tr28('s117',($('difficulty').selectedOptions[0].text),(l),(rows)),[[tr28('s118'),()=>showCombat23()],[tr28('s119'),()=>{$('dialog').hidden=true}]])}

function startChamp(){champ={car:pickCar240(),tracks:['emerald','coast','neon','snow'],stage:0,points:Array(6).fill(0),wins:Array(6).fill(0),demo:false};setupChampStage()}
function setupChampStage(){$('theme').value=champ.tracks[champ.stage];checkpoint14();setup(champ.demo);notify(tr28('s120')+(champ.stage+1)+'/'+champ.tracks.length)}
function finishChamp(){if(state==='finished')return;saveCombat23();quietenScene130();state='finished';clearKeys();$('controls').hidden=true;let result=standings();feedback132(result[0]===player?'finishWin':'finishRace');result.forEach((c,i)=>{champ.points[c.model]+=champPoints[i];if(i===0)champ.wins[c.model]++});let done=champ.stage+1===champ.tracks.length;if(done){try{localStorage.removeItem(SAVE14)}catch{}syncSave14()}else checkpoint14(champ.stage+1);let table=names.map((n,i)=>({n,i,p:champ.points[i],w:champ.wins[i]})).sort((a,b)=>b.p-a.p||b.w-a.w||a.i-b.i);let rows=table.map((a,i)=>`<tr><td>${i+1}</td><td style="color:${colors[a.i]}">${a.n}${a.i===player.model?tr28('s121'):''}</td><td>${a.p}</td></tr>`).join('');beep(800,.35);dialog(done?tr28('s122'):tr28('s123')+(champ.stage+1),tr28('s124',(mapNames[activeLayout]),(result.indexOf(player)+1),(champ.stage+1),(champ.tracks.length),(rows),(raceStats21())),done?[[tr28('s125'),menu]]:[[tr28('s126'),()=>{champ.stage++;setupChampStage()}],[tr28('s127'),menu]])}
window.addEventListener('keydown',e=>{if(e.isComposing||document.hidden||window.settings54?.isOpen())return;if(!$('dialog').hidden&&$('dialog').classList.contains('help250')){const b=$('dialogBody'),steps={ArrowUp:-48,ArrowDown:48,PageUp:-b.clientHeight,PageDown:b.clientHeight,Home:-b.scrollHeight,End:b.scrollHeight};if(Object.hasOwn(steps,e.key)){e.preventDefault();b.scrollTop+=steps[e.key];return;}if(e.key==='Escape'){e.preventDefault();if(!e.repeat)$('dialogButtons').firstElementChild?.click();return;}}const a=keyAction72(e);if(a==='pause'&&(state==='race'||state==='paused')){e.preventDefault();if(!e.repeat){if(state==='race')pause();else resume();}return;}keyboardPress72(e);});window.addEventListener('keyup',keyboardRelease72);window.addEventListener('blur',()=>{if(state==='race')pause();clearKeys()});window.addEventListener('pagehide',()=>{if(state==='race')pause();quietenScene130();Audio28.suspendMusic138();clearKeys();});window.addEventListener('pageshow',()=>{resetTiming62();syncMaster335();clearKeys();});document.addEventListener('visibilitychange',()=>{if(document.hidden){if(state==='race')pause();else quietenScene130();clearKeys();Audio28.suspendMusic138()}resetTiming62();syncMaster335();tireAudio62()});$('quality').addEventListener('change',()=>{resetCadence142();autoLightV12=false;autoTier141=0;for(const k of Object.keys(profileTiers144))profileTiers144[k]=0;measuredFps141=0;perfFramesV12=perfSumV12=slowWindowsV12=fastWindowsV12=0;resizeCanvas();camera30()});$('audio28').onclick=()=>{Audio28.unlock();ensureSound();Audio28.open()};$('audio28').textContent=L28('♫ Âm lượng','♫ Audio');$('duoStart').onclick=null;$('start').onclick=()=>{champ=null;setup(false);feedback132('raceStart')};$('champStart').onclick=()=>{beep(440);if(validChamp14(load14(SAVE14,null))){dialog(tr28('s128'),tr28('s129'),[[tr28('s130'),startChamp],[tr28('s131'),()=>{$('dialog').hidden=true}]])}else startChamp()};$('continueChamp').onclick=resumeChamp14;$('menuHelp').onclick=()=>help(true);$('help').onclick=()=>help(false);$('pause').onclick=pause;$('pause').textContent=L28('☰ Menu','☰ Menu');$('pause').setAttribute('aria-label',L28('Menu trận đua','Race menu'));$('pause').title=L28('Menu trận đua','Race menu');$('volume').addEventListener('input',syncMaster335);$('sound').onclick=()=>{sound=!sound;$('sound').textContent=tr28('s132')+(sound?tr28('s133'):tr28('s134'));if(sound){syncMaster335();Audio28.unlock();beep(500)}else{quietenScene130();Audio28.stopAll();if(soundBus){soundBus.gain.cancelScheduledValues(audio.currentTime);soundBus.gain.value=0}}};$('theme').addEventListener('change',()=>{if(state==='menu')setup(false,true)});setup(false,true);syncSave14();requestAnimationFrame(frame);if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});

function garagePreview(){let v=$('garagePreview'),c=v.getContext('2d'),i=previewCar240();const d=Math.max(1,Math.min(3,Math.ceil(window.devicePixelRatio||1)));if(v.width!==240*d)v.width=240*d;if(v.height!==84*d)v.height=84*d;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,v.width,v.height);c.setTransform(d,0,0,d,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';if(menuCar240()===null){c.save();c.globalAlpha=.78;for(let j=0;j<3;j++){c.drawImage(trim67[[0,1,4][j]],8+j*29,15+j%2*28,42,26);}c.restore();c.font='bold 14px system-ui';c.fillStyle='#f3f3da';c.fillText(L28('CHỌN XE','SELECT CAR'),108,33);c.font='10px system-ui';c.fillStyle='#adcdca';c.fillText(L28('6 mẫu xe','6 car models'),108,51);return;}c.save();c.translate(57,41);c.scale(1.63,1.63);carShadow62(c,{model:i,a:0});c.scale(1,i===3||i===5?1.08:1);for(let xx of [-13,13])for(let yy of [-10.4,10.4]){c.save();c.translate(xx,yy);drawWheel60(c,0,0);c.restore()}c.drawImage(trim67[i],-32,-20,64,40);rearLights65(c,{model:i},false,false,0);c.restore();c.font='bold 17px system-ui';c.fillStyle=colors[i];c.fillRect(108,18,Math.min(118,Math.max(20,c.measureText(names[i]).width)),2);c.fillStyle='#f3f3da';c.fillText(names[i],108,36);c.font='10px system-ui';c.fillStyle='#adcdca';c.fillText(['GT • SPRINT','FORMULA • AERO','GT • TRACK','RALLY • SPORT','HYPER • PRO','TOURING • RACE'][i],108,53)}$('car').addEventListener('change',()=>{garagePreview();if(state==='menu')setup(false,true)});garagePreview();

// V143: viewport, CSS-only resize and DPR changes share a single guarded layout path.
(function(){let pending=false,query=null;function refresh(){pending=false;const rect=canvas.getBoundingClientRect(),d=window.devicePixelRatio||1;if(rect.width<=0||rect.height<=0)return;if(rect.width!==display143.w||rect.height!==display143.h||d!==display143.dpr){resizeCanvas();camera30();garagePreview();window.scenery74?.refresh();}}function schedule(){if(!pending){pending=true;requestAnimationFrame(refresh);}}function watchDpr(){if(query)query.removeEventListener?.('change',changed);query=window.matchMedia?.(`(resolution: ${window.devicePixelRatio||1}dppx)`);query?.addEventListener?.('change',changed);}function changed(){watchDpr();schedule();}if(typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(schedule);observer.observe(canvas);}window.visualViewport?.addEventListener('resize',schedule);window.addEventListener('resize',()=>{garagePreview();});watchDpr();window.refreshDisplay143=refresh;})();
