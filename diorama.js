'use strict';
// Cached Canvas visual pass: asphalt repairs, material-specific shoulders, and landscaped verge details.
// No simulated 3D claim. This module takes the existing path and never changes collision geometry.
function diorama28(c){
 let rstate=28081;const r=()=>{rstate=(Math.imul(rstate,1664525)+1013904223)>>>0;return rstate/4294967296;};let snow=activeLayout==='snow',desert=activeLayout==='canyon',lava=activeLayout==='volcano',city=activeLayout==='neon';
 // Small asphalt seams, with local curve direction; kept beneath all gameplay markings.
 for(let i=0;i<100;i++){let s=r()*len,n=(r()-.5)*335,p=trackXY25(s,n);if(bridgeAt25(s,40))continue;c.save();c.translate(p.x,p.y);c.rotate(p.a);let w=12+r()*28,h=3+r()*8;rr(c,-w/2,-h/2,w,h,2,snow?'#deeff024':city?'#182a3f23':'#26343e1c');line(c,[[-w/2,h/2],[w/2,h/2]],'#d8e3dd22',.75);c.restore();}
 // At selected safe roadside positions, paint drainage inlets and weathered retaining detail.
 for(let s=85;s<len;s+=89){if(bridgeAt25(s,85))continue;for(let side of [-1,1]){let p=trackXY25(s,side*(road/2+22));if(nearest(p.x,p.y).d<road/2+18||shortcut27&&branchNearest27(p.x,p.y).d<shortcut27.width/2+26)continue;c.save();c.translate(p.x,p.y);c.rotate(p.a);let base=snow?'#c0d7dd':desert?'#ae8a65':lava?'#5d4c45':city?'#536a81':'#9caa99';rr(c,-14,-5,30,10,2,'#1b343b50');rr(c,-14,-7,28,9,2,base,'#30434b90');for(let j=-10;j<=10;j+=4)line(c,[[j,-5],[j,-.5]],'#293b45aa',1.5);line(c,[[-12,-6],[12,-6]],'#f3f6d993',1);c.restore();}}
 // Grounded natural textures clustered away from roadway and shortcut; not solid obstructions.
 for(let i=0;i<140;i++){let x=70+r()*(W-140),y=70+r()*(H-140),sz=12+r()*20;if(nearest(x,y).d<road/2+sz+44||shortcut27&&branchNearest27(x,y).d<shortcut27.width/2+sz+40||Math.hypot(x-landmark25.x,y-landmark25.y)<230)continue;let pal=snow?['#edf8f5','#9fbfd0','#5b819a']:lava?['#a77b61','#65484a','#39333b']:desert?['#e2ba82','#ae8056','#745644']:city?['#8da7b8','#526b81','#203d51']:['#bdd28b','#6a955e','#335e50'];c.save();c.translate(x,y);
 ellipse(c,sz*.25,sz*.21,sz,sz*.40,pal[2]+'50');
 for(let k=0;k<5;k++){let a=r()*TAU,d=r()*sz*.8,px=Math.cos(a)*d,py=Math.sin(a)*d*.5,z=2+r()*5;ellipse(c,px,py,z,z*.65,pal[k%3]);ellipse(c,px-1,py-1,z*.5,z*.28,pal[0]+'85');}c.restore();}
}
// Non-occluding wet-asphalt reflections, rendered in small strips, only during precipitation.
function wetSurface28(c,t,low){if(state!=='race'||low)return;let w=Weather28.info(elapsed),wet=k=>['rain','heavyRain','storm'].includes(k)?1:0,a=wet(w.old)*(1-w.blend)+wet(w.mode)*w.blend;if(a<.02)return;c.save();c.globalAlpha=a*.18;for(let i=0;i<24;i++){let s=(i+.5)*len/24,n=((i%3)-1)*105,p=trackXY25(s,n);if(bridgeAt25(s,45))continue;c.save();c.translate(p.x,p.y);c.rotate(p.a);let g=c.createLinearGradient(-25,0,25,0);g.addColorStop(0,'#c6eafa00');g.addColorStop(.5,$('lighting').value==='night'?'#99d9ff80':'#e1f7f680');g.addColorStop(1,'#d5eafa00');rr(c,-25,-5,50,10,5,g);c.restore();}c.restore();}

// V42: deterministic baked materials; no gameplay RNG or geometry changes.
const Landscape42=(()=>{
 const palettes={emerald:['#65716d','#485651','#303d3a','#a6c48c','#557a50','#f5e3a5'],coast:['#70777b','#505d66','#33444e','#f0d9a0','#70b1a5','#fff1c7'],neon:['#46566d','#344057','#222d42','#7593b1','#37496a','#81e9ff'],snow:['#8b9fa9','#657b8b','#3e5368','#f2fcff','#b5d6e6','#d5f4ff'],canyon:['#80746a','#60564f','#3f3938','#f2c989','#b77c4e','#ffe2ab'],volcano:['#63535a','#473b42','#2e2934','#b77b62','#754a46','#ffae69']};
 let stats={};function rnd(s){return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}function pal(){return palettes[activeLayout]||palettes.emerald;}
 function ground(c){const p=pal(),r=rnd(42001);stats={theme:activeLayout,terrain:0,lamps:0};c.save();for(let i=0;i<180;i++){let x=r()*W,y=r()*H,rx=30+r()*145,ry=rx*(.22+r()*.43);if(nearest(x,y).d<road/2+rx*.52)continue;let g=c.createRadialGradient(x-rx*.18,y-ry*.2,2,x,y,rx);g.addColorStop(0,p[3]+'38');g.addColorStop(.58,p[4]+'28');g.addColorStop(1,p[4]+'00');ellipse(c,x,y,rx,ry,g);stats.terrain++;for(let j=0;j<3;j++){let f=.35+j*.23;c.beginPath();c.ellipse(x,y,rx*f,ry*f,-.12,Math.PI*.08,Math.PI*.88);c.strokeStyle=p[3+j%2]+'32';c.lineWidth=2.2;c.stroke();}}c.restore();}
 function verge(c){c.save();c.translate(10,14);track(c);c.lineWidth=road+106;c.lineJoin='round';c.lineCap='round';c.strokeStyle='#07192555';c.stroke();c.restore();}
 function roadMaterial(c){const p=pal(),r=rnd(42012);c.save();for(let [width,col] of [[road,p[2]],[road-12,p[1]],[road-36,p[0]]]){track(c);c.lineWidth=width;c.strokeStyle=col;c.stroke();}let tile=document.createElement('canvas');tile.width=tile.height=128;let t=tile.getContext('2d');for(let i=0;i<1800;i++){let x=r()*128,y=r()*128,s=.45+r()*1.5;t.fillStyle=i%3?'#eaf4ed20':'#0c172c32';t.fillRect(x,y,s,s*.65);}let pat=c.createPattern(tile,'repeat');if(pat){track(c);c.lineWidth=road-8;c.strokeStyle=pat;c.stroke();}for(let lane of [-126,-42,42,126])for(let d of [-12,12]){offsetTrack(c,lane+d);c.lineWidth=9;c.strokeStyle='#16233022';c.stroke();offsetTrack(c,lane+d+3);c.lineWidth=2;c.strokeStyle='#eaf3ea11';c.stroke();}for(let s=160;s<len-100;s+=140+r()*180){let q=trackXY25(s,(r()-.5)*280);if(bridgeAt25(s,80))continue;c.save();c.translate(q.x,q.y);c.rotate(q.a);let w=28+r()*50,h=8+r()*15;rr(c,-w/2,-h/2,w,h,3,'#16253020');line(c,[[-w/2,h/2],[w/2,h/2]],'#f1e6c326',1.4);c.restore();}c.restore();}
 function lights(c){const p=pal();c.save();for(let s=65;s<len;s+=125){if(bridgeAt25(s,110))continue;for(let side of [-1,1]){let q=trackXY25(s,side*(road/2+34));if(nearest(q.x,q.y).d<road/2+29||shortcut27&&branchNearest27(q.x,q.y).d<shortcut27.width/2+32)continue;c.save();c.translate(q.x,q.y);c.rotate(q.a);ellipse(c,7,7,11,5,'#0b182750');rr(c,-4,-6,8,12,2,'#30434b','#92a2a4');rr(c,-3,-4,6,8,2,p[5]);c.restore();stats.lamps++;}}c.restore();}
 return {ground,verge,roadMaterial,lights,info:()=>({...stats})};
})();

// V43: visual overlays; no simulation RNG.
// V58: cached irregular asphalt glints, road-relative placement, continuous wetness.
const wetGlint58=(()=>{const v=document.createElement('canvas');v.width=192;v.height=48;const g=v.getContext('2d');for(let i=0;i<5;i++){const y=5+i*8,x=8+(i*29)%43,w=130+(i*11)%46;const f=g.createLinearGradient(x,0,x+w,0);f.addColorStop(0,'#c1e9ff00');f.addColorStop(.38,'#c1e9ff85');f.addColorStop(.64,'#e2f7ff50');f.addColorStop(1,'#c1e9ff00');g.fillStyle=f;g.fillRect(x,y,w,2+(i%3));}return v;})();
function wetAmount58(w){if(Number.isFinite(w.wet))return w.wet;const wet=k=>['rain','heavyRain','storm'].includes(k)?1:0;return wet(w.old)*(1-w.blend)+wet(w.mode)*w.blend;}
// V73: road-aligned wet material, cache geometry and textures, preserve the paused scene.
const WetRoad73=(()=>{
 const palettes={day:'#deefff',gold:'#ffe0ae',night:'#91d8ff'};
 const textures=Object.fromEntries(Object.entries(palettes).map(([m,color])=>{
  const v=document.createElement('canvas');v.width=192;v.height=48;const g=v.getContext('2d');
  for(let i=0;i<6;i++){const y=5+i*6,x=8+(i*29)%43,w=130+(i*11)%46;const f=g.createLinearGradient(x,0,x+w,0);f.addColorStop(0,color+'00');f.addColorStop(.35,color+'60');f.addColorStop(.58,color+'a0');f.addColorStop(.78,color+'24');f.addColorStop(1,color+'00');g.fillStyle=f;g.fillRect(x,y,w,1.5+i%3);}
  return [m,v];}));
 const rippleFrames=Array.from({length:12},(_,i)=>{const v=document.createElement('canvas');v.width=v.height=48;const g=v.getContext('2d'),f=i/11,r=3+f*18;g.globalAlpha=(1-f)*.65;g.strokeStyle='#cceeff';g.lineWidth=1.4;g.beginPath();g.ellipse(24,24,r,r*.60,0,0,Math.PI*2);g.stroke();return v;});
 let cachedPath=null,cachedWidth=0,cachedBridges='',geometry=null,builds=0;
 function prepare(){const key=bridges25.map(b=>[b.s,b.half,b.width].join(':')).join('|');if(cachedPath===path&&cachedWidth===road&&cachedBridges===key)return geometry;
  const center=new Path2D();let started=false;for(let i=0;i<N;i++){const p=path[i],q=path[(i+1)%N],s=p.s,ss=s+(i===N-1?len-s:q.s-s)/2;if(bridgeAt25(ss,12)){started=false;continue;}if(!started)center.moveTo(p.x,p.y);center.lineTo(q.x,q.y);started=true;}if(!bridges25.length)center.closePath();
  const sites=[];for(let i=0;i<84;i++){const s=(i+.5)*len/84,lat=((i%5)-2)*55+Math.sin(i*2.399)*11,p=trackXY25(s,lat),width=76+12*(i%3),height=16+2*(i%3);if(bridgeAt25(s,80))continue;
   // Verify entire rectangle against the racing surface, not just its center.
   const ca=Math.cos(p.a),sa=Math.sin(p.a);let safe=true;for(const dx of [-width/2,0,width/2])for(const dy of [-height/2,0,height/2]){const n=nearest(p.x+ca*dx-sa*dy,p.y+sa*dx+ca*dy);if(n.d>road/2-12||bridgeAt25(n.s,15))safe=false;}if(safe)sites.push({...p,s,width,height,phase:i*2.399963,index:i});
  }
  cachedPath=path;cachedWidth=road;cachedBridges=key;geometry={center,sites};builds++;return geometry;
 }
 function draw(c,t,low,mood,w=Weather28.info(elapsed)){
  if(state==='menu')return;const a=wetAmount58(w),snow=Math.max(0,(w.snow||0)-(activeLayout==='snow'?.16:0)),dust=w.dust||0;if(Math.max(a,snow,dust)<.02)return;const {center,sites}=prepare();const inherited=c.globalAlpha;c.save();c.lineJoin='round';c.lineCap='butt';c.lineWidth=road-16;
  if(snow>.02){c.globalAlpha=inherited*snow*.32;c.strokeStyle=mood==='night'?'#a6c5dc':'#e3f2fa';c.stroke(center);}
  if(dust>.02){c.globalAlpha=inherited*dust*.24;c.strokeStyle='#b89a73';c.stroke(center);}
  if(a<.02){c.restore();return;}c.globalAlpha=inherited*a*.18;c.strokeStyle='#162638';c.stroke(center);
  const tex=textures[mood]||textures.day;for(let i=0;i<sites.length;i+=low?4:2){const p=sites[i],shimmer=.78+.22*Math.sin(t*.0011+p.phase);c.save();c.translate(p.x,p.y);c.rotate(p.a);c.globalAlpha=inherited*a*shimmer*(1-.80*shelter109(p.x,p.y))*(mood==='night'?.66:mood==='gold'?.51:.47);c.drawImage(tex,-p.width/2,-p.height/2,p.width,p.height);c.restore();}
  if(!low){const intensity=k=>k==='heavyRain'||k==='storm'?1:k==='rain'?.55:0,rain=mix(intensity(w.old),intensity(w.mode),w.blend);if(rain>.03){c.globalAlpha=inherited*rain*.36;for(let i=1;i<sites.length;i+=3){const p=sites[i],phase=((t*.00145+p.phase)%1+1)%1,frame=Math.min(11,Math.floor(phase*12));c.globalAlpha=inherited*rain*.36*(1-shelter109(p.x,p.y));c.drawImage(rippleFrames[frame],p.x-11,p.y-11,22,22);}}}c.restore();
 }
 return {draw,prepare,info:()=>({builds,sites:geometry?.sites.length||0,frames:rippleFrames.length,moods:Object.keys(textures)})};
})();
function wetSurface43(c,t,low,mood){if(state==='menu')return;WetRoad73.draw(c,t,low,mood);}

function lavaMotion43(c,t,low){for(let z of zones25){if(z.type!=='lava')continue;c.save();strip25(c,z.s,z.half,z.lo,z.hi);c.clip();for(let i=0;i<(low?4:9);i++){let f=(t*.00045+i*.17)%1,ss=z.s-z.half+f*z.half*2,lat=mix(z.lo+10,z.hi-10,(i*.381)%1),p=trackXY25(ss,lat);c.globalAlpha=.26+.23*Math.sin(f*Math.PI);c.drawImage(glowSprite,p.x-17,p.y-13,34,26);let q=trackXY25(ss-18,lat+Math.sin(t*.002+i)*7);line(c,[[q.x,q.y],[p.x,p.y]],'#ffc55a',2.2);}c.restore();}}

// V44 cinematic lighting: cached sprites, no simulation RNG or geometry changes.
const Cinematic44=(()=>{
 const sprite=(stops)=>{const c=document.createElement('canvas');c.width=c.height=128;let g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);for(const [f,col] of stops)r.addColorStop(f,col);g.fillStyle=r;g.fillRect(0,0,128,128);return c;};
 const hot=sprite([[0,'#fffdf0ff'],[.18,'#ffe7a7f0'],[.40,'#ffad45b0'],[.7,'#ec592650'],[1,'#dc452200']]),cool=sprite([[0,'#dfffffe6'],[.2,'#51e9ffc0'],[.55,'#19b5fd55'],[1,'#118cfa00']]),red=sprite([[0,'#ff8869c0'],[.28,'#f83d4b90'],[1,'#eb223300']]),dust=sprite([[0,'#a5a0a080'],[.35,'#635e6170'],[.7,'#33394242'],[1,'#33394200']]);
 const glow=(c,img,x,y,r,alpha=1)=>{c.globalAlpha=alpha;c.drawImage(img,x-r,y-r,2*r,2*r);};
 // V57: pre-baked soft light footprint, reused rather than allocating gradients every frame.
 // V76: a single feathered lamp footprint, reused for each physical lens.
 // Soft lateral falloff plus longitudinal attenuation; no runtime gradients.
 const beam76=(()=>{const v=document.createElement('canvas');v.width=192;v.height=96;const g=v.getContext('2d'),im=g.createImageData(192,96);for(let y=0;y<96;y++)for(let x=0;x<192;x++){const u=x/191,spread=2+36*u,r=Math.abs(y-47.5)/spread;const lateral=(.72*Math.exp(-r*r*2.8)+.28*Math.exp(-r*r*.95))*Math.max(0,1-r/1.25),long=(1-u)**1.55*Math.min(1,x/7);const i=(y*192+x)*4;im.data[i]=214;im.data[i+1]=241;im.data[i+2]=255;im.data[i+3]=Math.round(210*lateral*long);}g.putImageData(im,0,0);return v;})();
 // V135: a directional wet brake reflection with subtle asphalt breakup, baked once.
 const brakeReflection135=(()=>{const v=document.createElement('canvas');v.width=128;v.height=40;const g=v.getContext('2d'),im=g.createImageData(128,40);for(let y=0;y<40;y++)for(let x=0;x<128;x++){const u=x/127,r=(y-19.5)/(3+7*(1-u)),edge=Math.min(1,(127-x)/8),grain=.78+.22*Math.sin(x*1.31+y*2.17)**2;const alpha=Math.exp(-r*r*1.4)*u**1.55*edge*grain;let i=(y*128+x)*4;im.data[i]=255;im.data[i+1]=57+Math.round(u*61);im.data[i+2]=54+Math.round(u*24);im.data[i+3]=Math.round(232*alpha);}g.putImageData(im,0,0);return v;})();
 function lensPose76(v,alpha=1,traffic=false){const t=clamp(alpha,0,1),p=traffic?trafficPose58(v,t):racePose69(v,t),a=traffic?p.a:p.interpolate?v.prev.a+wrap(v.a-v.prev.a)*t:v.a;
  const w=v.vehicle==='truck'?78:60,h=v.vehicle==='truck'?35:34,model=v.model??0,geo=traffic?[w/2-2,h/2-5,-w/2+2,h/2-5]:lampGeometry75[model]||lampGeometry75[0],wide=!traffic&&(model===3||model===5)?1.08:1;
  const pitch=traffic?0:p.interpolate?mix(v.prev.pitch??(v.pitch56||0),v.pitch56||0,t):v.pitch56||0,roll=traffic?0:p.interpolate?mix(v.prev.roll??(v.roll56||0),v.roll56||0,t):v.roll56||0;
  return {x:p.x,y:p.y,a,front:(geo[0]+pitch)*CAR_SCALE41,frontY:geo[1]*CAR_SCALE41*wide,rear:(geo[2]+pitch)*CAR_SCALE41,rearY:geo[3]*CAR_SCALE41*wide,offsetY:roll*CAR_SCALE41*wide,brake:traffic?trafficBrake66(v):steeringPose72(v,t,p.interpolate).brake};}
 function beamWeather76(w){const reach={fog:.63,dust:.76,rain:.9,heavyRain:.81,storm:.72,snow:.78},f=clamp(w.blend??1,0,1);return mix(reach[w.old]??1,reach[w.mode]??1,f);}
 function lampFootprints76(c,p,low,reach,wet,traffic=false){c.save();const inherited=c.globalAlpha;c.translate(p.x,p.y);c.rotate(p.a);for(const side of [-1,1]){let y=p.offsetY+side*p.frontY;c.globalAlpha=inherited*(low?.44:.67);c.drawImage(beam76,p.front,y-28,144*reach,56);if(wet>0&&!low){c.globalAlpha=inherited*wet*.20;c.drawImage(wetGlint58,p.front+7,y-8,75*reach,16);}let ry=p.offsetY+side*p.rearY;c.globalAlpha=inherited*(.12+p.brake*.35);c.drawImage(red,p.rear-26,ry-17,33,34);if(wet>.02&&!low){c.globalAlpha=inherited*wet*(.14+p.brake*.45);c.drawImage(brakeReflection135,p.rear-67,ry-10,70,20);}}c.restore();}
 // V74: a baked, directional reflection from the roadside light, not a screen-fixed glow.
 const lampReflection74=Object.fromEntries(['warm','cool'].map(kind=>{const v=document.createElement('canvas');v.width=128;v.height=48;const g=v.getContext('2d'),color=kind==='warm'?'#ffe1a8':'#a8eaff';for(let i=0;i<5;i++){const y=5+i*8,x=5+(i*11)%25,w=118-x;const f=g.createLinearGradient(x,0,x+w,0);f.addColorStop(0,color+'00');f.addColorStop(.22,color+'70');f.addColorStop(.55,color+'32');f.addColorStop(1,color+'00');g.fillStyle=f;g.fillRect(x,y,w,2+i%3);}return [kind,v];}));
 function wetLight74(){return state==='menu'?0:wetAmount58(Weather28.info(elapsed));}
 function lightPose74(p){return trackXY25(p.s,p.side*(road/2-55));}
 let lastPath=null,lights=[];function ground(c,t,low,mood,alpha=1){if(state==='menu')return;c.save();
 if(mood==='night'||activeLayout==='neon'){if(lastPath!==path){lastPath=path;lights=[];for(let s=65;s<len;s+=250){if(bridgeAt25(s,110))continue;for(let side of [-1,1]){let p=trackXY25(s,side*(road/2+34));if(nearest(p.x,p.y).d<road/2+29||shortcut27&&branchNearest27(p.x,p.y).d<shortcut27.width/2+32)continue;lights.push({...p,s,side});}}}c.globalCompositeOperation='screen';const wet=wetLight74();for(let i=0;i<lights.length;i+=low?2:1){let p=lights[i];glow(c,activeLayout==='volcano'?hot:cool,p.x,p.y,48,.20+.035*Math.sin(t*.002+p.s));if(!low&&wet>.02){const q=lightPose74(p);c.save();c.translate(q.x,q.y);c.rotate(q.a+p.side*Math.PI/2);c.globalAlpha=wet*.48;c.drawImage(lampReflection74[activeLayout==='neon'?'cool':'warm'],-38,-14,76,28);c.restore();}}}
 for(const e of impactBursts21){if(!e.blast)continue;let k=clamp(1-effectLife71(e,alpha)/e.max,0,1),r=e.power*(40+100*k);c.globalCompositeOperation='screen';glow(c,hot,e.x,e.y,r,.32*(1-k)**2);}c.restore();}
 function vehicleLight(c,t,low,mood,alpha){c.save();c.globalCompositeOperation='screen';const night=mood==='night',wet=night?wetLight74():0,reach=night?beamWeather76(state==='menu'?{mode:'clear',old:'clear',blend:1}:Weather28.info(elapsed)):1;for(const v of cars){if(v.dead>0||v.finished)continue;const p=lensPose76(v,alpha),{x,y,a}=p,ux=Math.cos(a),uy=Math.sin(a);if(v.boosting){let f=.8+.2*Math.sin(t*.025+v.id);for(const side of [-1,1]){let xx=x-ux*43-uy*side*8,yy=y-uy*43+ux*side*8;glow(c,cool,xx,yy,low?23:33,.65*f);if(!low)glow(c,cool,xx-ux*19,yy-uy*19,16,.28*f);}}if(night){const q=wet>.02&&!low?nearest(x,y):null,reflect=q&&!v.route27&&!bridgeAt25(q.s,110)&&q.d<road/2-70?wet:0;c.globalAlpha=1;lampFootprints76(c,p,low,reach,reflect);}if(v.hit>0)glow(c,hot,x,y,35,Math.min(.38,v.hit*1.4));}if(night){for(const o of traffic27){if(!obstacles.includes(o))continue;const p=lensPose76(o,alpha,true),q=wet>.02&&!low?nearest(p.x,p.y):null,reflect=q&&!bridgeAt25(q.s,110)&&q.d<road/2-70?wet:0;c.globalAlpha=1;lampFootprints76(c,p,low,reach,reflect,true);}}for(const q of shots){if(q.owner.id<0||q.life<BULLET_LIFE43-.07)continue;let a=Math.atan2(q.vy,q.vx),f=clamp((q.life-(BULLET_LIFE43-.07))/.07,0,1),x=q.owner.x+Math.cos(a)*CAR_MUZZLE41,y=q.owner.y+Math.sin(a)*CAR_MUZZLE41;glow(c,hot,x,y,24,.8*f);}c.restore();}
 // V59: dust only; the main impact renderer owns flash and shockwave.
 function bursts(c,low,alpha=1){c.save();for(const e of impactBursts21){if(!e.blast)continue;const k=clamp(1-effectLife71(e,alpha)/e.max,0,1),power=e.power,opacity=Math.sin(k*Math.PI)*.42;for(let j=0;j<(low?3:7);j++){const a=j*2.399+e.x*.017,r=power*(9+60*k)*(.7+(j%3)*.14),x=e.x+Math.cos(a)*r,y=e.y+Math.sin(a)*r*.7-13*k;glow(c,dust,x,y,power*(13+24*k),opacity);}}c.restore();}
 return {ground,vehicleLight,bursts,wetLight74,lightPose74,lensPose76,beamWeather76,lampFootprints76,beam76,brakeReflection135};
})();

// V45: hand-shaped architectural details, layered terrain and material shading.
const Landscape45=(()=>{
 let total=0;
 function details(c){total=0;let places=[];const theme=activeLayout;
  for(let i=0;i<96;i++){let q=trackXY25((i+.43)*len/96,(i%2?1:-1)*(road/2+83));if(q.x<65||q.x>W-65||q.y<65||q.y>H-65||nearest(q.x,q.y).d<road/2+75||shortcut27&&branchNearest27(q.x,q.y).d<shortcut27.width/2+75||places.some(p=>Math.hypot(q.x-p.x,q.y-p.y)<175))continue;
   if(places.length>=16)break;places.push(q);c.save();c.translate(q.x,q.y);let k=1+(i%3)*.09;c.scale(k,k);
   ellipse(c,13,18,43,19,'#14293645');
   if(theme==='neon'){
    for(let j=0;j<2;j++){let x=j*32-32,y=j*9-21,h=37+j*13,w=25;poly(c,[[x,y],[x+w,y],[x+w+8,y-12],[x+8,y-12]],'#7289a5','#96b8d3');poly(c,[[x+w,y],[x+w+8,y-12],[x+w+8,y+h-12],[x+w,y+h]],'#162a45');rr(c,x,y,w,h,2,grad(c,x,y,x+w,y,[[0,'#405d7b'],[1,'#1b2b46']]),'#7795b2');for(let yy=y+6;yy<y+h-4;yy+=7)for(let xx=x+4;xx<x+w-3;xx+=7)rr(c,xx,yy,3,3,1,(xx+yy+i)%3?'#69cfe3':'#f5cd8c');line(c,[[x+3,y-2],[x+w-2,y-2]],'#7af7ff',2);}
   }else if(theme==='emerald'){
    // miniature stone pavilion with terracotta roof, steps and ornamental trees
    stoneBlock(c,-21,-10,42,28);roof(c,0,-10,53,20);rr(c,-5,3,10,15,1,'#40564d');for(let j of [-1,1]){rr(c,j*14-3,0,6,9,1,'#8bb7bc','#e9d4a2');tree(c,j*34,9,.64);}for(let j=0;j<3;j++)rr(c,-10-j*2,18+j*2,20+j*4,2,1,'#c9d4bb');
   }else if(theme==='coast'){
    // shaded lighthouse and maritime landing, off the driving surface
    ellipse(c,0,10,32,19,'#e6d6a8');tower(c,-8,-1,.62);rr(c,15,0,22,14,2,'#e4d5b0','#786e5a');roof(c,26,0,28,9);palm(c,29,14,.57);for(let j=0;j<4;j++)line(c,[[-32+j*5,17],[-31+j*5,23]],'#fff6d0',1.2);
   }else if(theme==='snow'){
    ellipse(c,0,12,37,17,'#eefcff');hut(c,-7,4,.95);poly(c,[[-28,-4],[-7,-22],[14,-4],[6,-5],[-7,-17],[-18,-5]],'#f6ffff');pine(c,-31,9,.84,true);pine(c,26,6,.92,true);crystal(c,20,20,.52);
   }else{
    mesa(c,-9,-3,.65);mesa(c,22,11,.42);for(let j=0;j<4;j++){let x=-31+j*13;line(c,[[x,10],[x+11,6],[x+16,11]],theme==='volcano'?'#b98567':'#e9bc8b',1.4);}if(theme==='volcano'){line(c,[[-17,0],[-5,12],[13,16],[20,25]],'#873e32',5);line(c,[[-17,0],[-5,12],[13,16],[20,25]],'#e77b42',1.5);}else cactus(c,32,15,.63);
   }c.restore();total++;
  }
 }
 return {details,count:()=>total};
})();
// Cosmetic-only collision debris and tyre spray; private deterministic patterns.
const SurfaceFX45=(()=>{
 let marks=[];function reset(){marks=[];}
 function impact(x,y,a){marks.push({x,y,a,at:elapsed});if(marks.length>32)marks.shift();}
 function draw(c,t,low){if(state==='menu')return;marks=marks.filter(m=>elapsed-m.at<.38);c.save();for(const m of marks){let age=Math.max(0,elapsed-m.at),f=age/.38;for(let j=0;j<(low?4:9);j++){let a=m.a+Math.PI+(j-4)*.22,d=(45+j*8)*age,x=m.x+Math.cos(a)*d,y=m.y+Math.sin(a)*d;c.globalAlpha=1-f;line(c,[[x,y],[x-Math.cos(a)*7*(1-f),y-Math.sin(a)*7*(1-f)]],j%3?'#ffb358':'#fff5ce',1.6);}}c.globalAlpha=1;
 // V73: persistent, interpolated Spray53 owns all tyre spray; do not draw a second layer.
 c.restore();}
 return {reset,impact,draw,count:()=>marks.length};
})();

// V90: cached puddle depth gradient and ripple sprites, aligned with the physical footprint.
const PuddleVisual90=(()=>{
 const textures={};for(const [m,color] of Object.entries({day:'#c3d9e5',gold:'#ebc897',night:'#83b5d6'})){textures[m]=Array.from({length:3},(_,variant)=>{const v=document.createElement('canvas');v.width=192;v.height=96;const g=v.getContext('2d');g.save();g.translate(96,48);g.scale(94,46);
 const outline=(scale=1)=>{g.beginPath();for(let j=0;j<=64;j++){const a=j/64*Math.PI*2,r=scale*(.96+.025*Math.sin(a*3+variant*2)+.018*Math.cos(a*5-variant));const x=Math.cos(a)*r,y=Math.sin(a)*r;j?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();};
 outline();g.clip();const f=g.createRadialGradient(-.12,-.10,0,0,0,1);f.addColorStop(0,'#172b3bbd');f.addColorStop(.55,'#203547a8');f.addColorStop(.83,'#34495882');f.addColorStop(1,'#33475715');g.fillStyle=f;g.fillRect(-1,-1,2,2);
 // Short, broken sky reflections instead of a bright continuous artificial ring.
 for(let j=0;j<9;j++){const y=-.70+j*.17,x=-.68+Math.sin(j*2.7+variant)*.18,end=.58+Math.cos(j*2.1+variant)*.16;const gloss=g.createLinearGradient(x,0,end,0);gloss.addColorStop(0,color+'00');gloss.addColorStop(.37,color+(j%3===0?'65':'23'));gloss.addColorStop(.64,color+(j%3===0?'40':'16'));gloss.addColorStop(1,color+'00');g.strokeStyle=gloss;g.lineWidth=j%3===0?.033:.016;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(-.22,y+.025,.2,y-.04,end,y+.01);g.stroke();}g.restore();return v;});}

 const ripples=Array.from({length:12},(_,i)=>{const v=document.createElement('canvas');v.width=v.height=48;const g=v.getContext('2d'),k=i/11;g.strokeStyle=`rgba(220,246,255,${(1-k)*.65})`;g.lineWidth=1.6;g.beginPath();g.ellipse(24,24,3+k*18,2+k*11,0,0,Math.PI*2);g.stroke();return v;});
 // V96: soft reflected lightning, confined to a smaller ellipse within the puddle.
 const flashTexture96=(()=>{const v=document.createElement('canvas');v.width=192;v.height=96;const g=v.getContext('2d');g.translate(96,48);g.scale(1.75,.82);const r=g.createRadialGradient(0,0,0,0,0,48);r.addColorStop(0,'#ebf8ffdd');r.addColorStop(.46,'#cee7ff88');r.addColorStop(.82,'#a6cfff26');r.addColorStop(1,'#a6cfff00');g.fillStyle=r;g.fillRect(-48,-48,96,96);return v;})();
 function ripple96(q,t,intensity,low){const n=low||intensity<.7?1:2;return Array.from({length:n},(_,j)=>{const phase=((t*.0013+q.index*.382+j*.53)%1+1)%1;return {frame:Math.min(11,Math.floor(phase*12)),x:q.rx*(j===0?-.27:.30),y:q.ry*(j===0?.06:-.12),size:Math.min(q.ry*.85,22)};});}
 function draw(c,t,low,mood,w=Weather28.info(elapsed)){if(state==='menu'||!(w.wet>.19))return;const intensity=Storm96.rain(w),tex=textures[mood]||textures.day,f=Storm96.sample(elapsed,w);c.save();const alpha=c.globalAlpha;for(const q of Puddles90.prepare().sites){const d=Puddles90.fill(w,q);if(d<=.005)continue;c.save();c.translate(q.x,q.y);c.rotate(q.a);c.globalAlpha=alpha*d*.92;c.drawImage(tex[q.index%tex.length],-q.rx,-q.ry,q.rx*2,q.ry*2);if(f.flash>.001){c.globalAlpha=alpha*d*(1-shelter109(q.x,q.y))*Storm96.local(f,q.x/W,q.y/H)*.62;c.drawImage(flashTexture96,-q.rx,-q.ry,q.rx*2,q.ry*2);}const localRain=intensity*(1-shelter109(q.x,q.y));if(localRain>.03&&(!low||q.index%3===0)){c.globalAlpha=alpha*d*localRain*(low?.48:.8);for(const r of ripple96(q,t,localRain,low))c.drawImage(ripples[r.frame],r.x-r.size/2,r.y-r.size/2,r.size,r.size);}c.restore();}c.restore();}
 return {draw,textures,ripples,flashTexture96,ripple96};
})();
