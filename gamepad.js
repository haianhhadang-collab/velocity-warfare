'use strict';
(()=>{
 const panel=$('padSettings'),arena=$('arena'),key='battle-circuit-gamepad-v22';
 const defaults={dead:15,sense:100,curve:0,axis:0,axisY:1,mode:360,invertY:false,invert:false,hide:true,rumble:true,map:{fire:7,mine:1,boost:0,pause:9,left:14,right:15,accel:4}};
 const labels={fire:tr28('s136'),mine:tr28('s137'),boost:'Nitro',pause:tr28('s138'),left:tr28('s139'),right:tr28('s140'),accel:L28('Tiến (giữ ga)','Accelerate (hold to drive)')};
 const names=['A / ×','B / ○','X / □','Y / △','LB / L1','RB / R1','LT / L2','RT / R2','View / Share','Menu / Options','L3','R3','D-pad ↑','D-pad ↓','D-pad ←','D-pad →','Home'];
 function readSettings(){const saved=load14(key,{})||{},out={...defaults,map:{...defaults.map}};for(const [k,lo,hi] of [['dead',5,45],['sense',50,180],['curve',0,2],['axis',0,3]])if(Number.isFinite(saved[k]))out[k]=Math.round(clamp(saved[k],lo,hi));out.axisY=Number.isInteger(saved.axisY)&&saved.axisY>=0&&saved.axisY<=3&&saved.axisY!==out.axis?saved.axisY:out.axis^1;out.mode=saved.mode===1?1:360;for(const k of ['invert','invertY','hide','rumble'])if(typeof saved[k]==='boolean')out[k]=saved[k];if(saved.map){const legacy=Object.keys(defaults.map).filter(k=>k!=='accel'),m={...saved.map};if(legacy.every(k=>Number.isInteger(m[k])&&m[k]>=0&&m[k]<=63)&&new Set(legacy.map(k=>m[k])).size===legacy.length){const used=new Set(legacy.map(k=>m[k]));if(!Number.isInteger(m.accel)||m.accel<0||m.accel>63||used.has(m.accel))m.accel=[4,5,2,3,...Array.from({length:64},(_,i)=>i)].find(i=>!used.has(i));out.map=Object.fromEntries(Object.keys(defaults.map).map(k=>[k,m[k]]));}}return out}
 let settings=readSettings(),selected=null,selectedId153=null,active=false,pressed={},steer=0,heading167=null,prev=[],context='',neutral=true,capture=null,captureArmed150=false,capturePads152=new Map(),focused=null,repeatDir='',nextRepeat=0,lastStatus='',usedRace=false,racePlayer=null;const lastRumble75=new Map(),padMotion75=new Map(),motion154=new Map();
 let filtered189=null, filterTime189=null;
 let resumeArm207=null, muted207=new Set(), entryWait209=false;
 const armEntry210=()=>{if(state==='race'&&!demo&&!player.finished&&!manualDrive198())entryWait209=true;};
 // V238: also guard a controller first used during the respawn wait; an idle controller must not pause the race.
 window.armPadRespawn237=()=>{if(state==='race'&&!demo&&!duo24&&!manualDrive198()){
  const p=pads().find(g=>g.index===selected&&g.id===selectedId153);
  const steeringHeld=!!p&&(motion167(p)>0||value(p,settings.map.left)>.40||value(p,settings.map.right)>.40);
  if(!usedRace&&!steeringHeld)return;
  clear();entryWait209=true;
  if(steeringHeld){
   usedRace=true;entryWait209=false;pause();$('dialogBody').textContent=L28('Xe đã hồi sinh. Nhả cần analog và các nút rẽ trước khi tiếp tục đua.','Car respawned. Release the analog stick and steering buttons before resuming.');
  }
 }};
 const resetFilter189=()=>{filtered189=null;filterTime189=null;};
 const clear=()=>{pressed={};steer=0;heading167=null;neutral=true;muted207.clear();resetFilter189();};window.clearGamepadInput=clear;
 const absolute198=()=>settings.mode===360||manualDrive198();window.gamepadThrottle198=()=>pressed.throttle198||0;window.gamepadHeld=k=>!!pressed[k];window.gamepadSteer=()=>steer;window.gamepadHeading167=()=>heading167;window.gamepadAbsoluteMode190=()=>absolute198();
 function setActive(v){active=v;const hide=v&&settings.hide;const wasHidden=arena.classList.contains('pad-active');arena.classList.toggle('pad-active',hide);if(hide&&!wasHidden)window.clearMobileInput?.();}
 function pads(){try{return Array.from(navigator.getGamepads?.()||[]).filter(p=>p&&p.connected!==false)}catch{return []}}
 function value(p,i){const b=p?.buttons?.[i],v=typeof b==='number'?b:b?.value;return v===undefined?(b?.pressed===true?1:0):Number.isFinite(v)&&v>=-.02&&v<=1.02?clamp(v,0,1):0}
 // V174: reject malformed axis reports rather than turning a sentinel into full lock.
 function validAxis174(v){return Number.isFinite(v)&&Math.abs(v)<=1.02;}
 function rawAxis(p,i){let v=p?.axes?.[i];return validAxis174(v)?clamp(v,-1,1):0}
 function analog(p){let x=rawAxis(p,settings.axis)*(settings.invert?-1:1),d=settings.dead/100;if(Math.abs(x)<=d)return 0;const n=(Math.abs(x)-d)/(1-d),shaped=settings.curve===1?n*(.45+.55*n):settings.curve===2?n*(.2+.8*n):n;return Math.sign(x)*clamp(shaped*settings.sense/100,0,1)}
 // V167: radial dead zone; continuous screen-space heading from both stick axes.
 function axesReady168(p){return validAxis174(p?.axes?.[settings.axis])&&(!absolute198()||(settings.axis!==settings.axisY&&validAxis174(p?.axes?.[settings.axisY])));}
 function vector167(p){if(!absolute198()||!axesReady168(p))return null;const x=rawAxis(p,settings.axis)*(settings.invert?-1:1),y=rawAxis(p,settings.axisY)*(settings.invertY?-1:1),m=Math.hypot(x,y),d=settings.dead/100;if(m<=d)return null;const n=clamp((m-d)/(1-d),0,1),shaped=settings.curve===1?n*(.45+.55*n):settings.curve===2?n*(.2+.8*n):n;return {angle:Math.atan2(y,x),strength:clamp(shaped*settings.sense/100,0,1),travel:n};}
 // V189: filter only small angular tremor at partial stick travel.
 function stableHeading189(raw,t){
  if(!raw){resetFilter189();return null;}
  const last=filtered189,dt=Number.isFinite(t)&&Number.isFinite(filterTime189)?clamp((t-filterTime189)/1000,0,.075):.0167;
  filterTime189=Number.isFinite(t)?t:null;
  let angle=raw.angle;
  if(last&&raw.strength<.70&&last.strength<.70){
   const delta=Math.atan2(Math.sin(raw.angle-last.angle),Math.cos(raw.angle-last.angle));
   const angular=clamp((Math.abs(delta)-.018)/.085,0,1),force=clamp((raw.strength-.32)/.38,0,1);
   const blend=1-(1-angular)*(1-force),alpha=1-(1-blend)*Math.exp(-dt*38);
   angle=Math.atan2(Math.sin(last.angle+delta*alpha),Math.cos(last.angle+delta*alpha));
  }
  // V190: suppress sub-half-degree tremor even at full travel, without delaying intentional changes.
  else if(last){const delta=Math.atan2(Math.sin(raw.angle-last.angle),Math.cos(raw.angle-last.angle));
   const blend=clamp((Math.abs(delta)-.003)/.005,0,1),alpha=1-(1-blend)*Math.exp(-dt*45);
   angle=Math.atan2(Math.sin(last.angle+delta*alpha),Math.cos(last.angle+delta*alpha));
  }
  return filtered189={angle,strength:raw.strength};
 }
 function motion167(p){return absolute198()?(vector167(p)?.strength||0):Math.abs(analog(p));}
 // V75: match neutral detection to the axes actually used by menu navigation.
 function released204(p){return !!p&&axesReady168(p)&&motion167(p)===0&&!Object.values(settings.map).some(i=>value(p,i)>.40);}
 function moving75(p,root){for(let i=0;i<(p.buttons?.length||0);i++)if(value(p,i)>.5)return true;return motion167(p)>0||(!!root&&(Math.abs(rawAxis(p,0))>.6||Math.abs(rawAxis(p,1))>.6));}
 function status(p){const n=p?(p.buttons?.length||0):null,a=p?(p.axes?.length||0):null;const ready=p?axesReady168(p):null;if(n!==buttonCount156||a!==axisCount157||ready!==axisReady169){buttonCount156=n;axisCount157=a;axisReady169=ready;capabilities156();}if(p&&mapping151!==p.mapping){mapping151=p.mapping;for(const sel of Object.values(selects))for(const opt of sel.options)opt.textContent=label(+opt.value);}let text=!navigator.getGamepads?tr28('s141'):!window.isSecureContext?tr28('s142'):p?`${p.id||tr28('s143')} · ${p.mapping==='standard'?tr28('s144'):tr28('s145')}`:tr28('s146');if(text!==lastStatus){$('padStatus').textContent=text;lastStatus=text;for(const id of ['padMenu','padHud']){$(id).classList.toggle('connected',!!p);$(id).title=text;}$('padMenu').textContent=p?tr28('s147'):tr28('s148')} }
 let mapping151='standard',buttonCount156=null,axisCount157=null,axisReady169=null,lastWarning156='';function label(i){return mapping151==='standard'&&names[i]?`${i} · ${names[i]}`:tr28('s149',(i))}
 const captureStatus=$('padCapture'),cancelCapture=document.createElement('button');cancelCapture.id='padCancel150';cancelCapture.type='button';cancelCapture.hidden=true;cancelCapture.textContent=L28('Hủy gán nút','Cancel binding');captureStatus.after(cancelCapture);
 const selects={},bindButtons={},liveRows154={};
 const curveLabel154=document.createElement('label');curveLabel154.textContent=L28('Đường cong lái analog','Analog steering curve');const curve154=document.createElement('select');curve154.id='padCurve154';curve154.setAttribute('aria-label',curveLabel154.textContent);for(const [i,text] of [L28('Tuyến tính (như cũ)','Linear (original)'),L28('Chính xác – nhẹ ở giữa','Precision – softer center'),L28('Êm – nhẹ hơn ở giữa','Smooth – softer center')].entries()){const opt=document.createElement('option');opt.value=i;opt.textContent=text;curve154.append(opt)}curveLabel154.append(curve154);$('padAxis').parentElement.after(curveLabel154);curve154.onchange=()=>{settings.curve=+curve154.value;clear();sync()};
 const config167=$('padAxis').parentElement.parentElement;
 function select167(id,caption,options,onchange){const lab=document.createElement('label'),sel=document.createElement('select');lab.textContent=caption;sel.id=id;sel.setAttribute('aria-label',caption);for(const [v,name] of options){const o=document.createElement('option');o.value=v;o.textContent=name;sel.append(o);}lab.append(sel);config167.append(lab);sel.onchange=()=>{onchange(+sel.value);clear();sync()};return sel;}
 const mode167=select167('padMode167',L28('Kiểu điều khiển','Steering mode'),[[360,L28('Analog 360° – hướng tuyệt đối','360° analog – absolute heading')],[1,L28('Rẽ trái / phải (kiểu cũ)','Left / right (classic)')]],v=>settings.mode=v);
 mode167.parentElement.className='padModeRow167';mode167.parentElement.hidden=true;$('padStatus').after(mode167.parentElement);
 const axisY167=select167('padAxisY167',L28('Trục lái dọc Y','Vertical steering axis Y'),[0,1,2,3].map(i=>[i,L28('Trục ','Axis ')+i]),v=>{if(v===settings.axis)settings.axis=settings.axisY;settings.axisY=v;});
 const invertY167=document.createElement('input');invertY167.type='checkbox';invertY167.id='padInvertY167';const invLabel167=document.createElement('label');invLabel167.className='padCheck';invLabel167.append(invertY167,document.createTextNode(L28(' Đảo hướng dọc Y',' Invert vertical Y')));config167.append(invLabel167);invertY167.onchange=()=>{settings.invertY=invertY167.checked;clear();sync()};
 const guide154=document.createElement('p');guide154.className='padQuick253';guide154.textContent=L28('🕹 Cần trái: nghiêng để lái và chạy; nhả để dừng. Khi kẹt, hướng cần về đường trống.','🕹 Left stick: tilt to steer and drive; release to stop. If stuck, aim toward clear road.');$('padAxisLive').parentElement.after(guide154);const warning156=document.createElement('p');warning156.id='padCapabilities156';warning156.setAttribute('role','status');warning156.style.color='#f2c77e';guide154.after(warning156);function capabilities156(){const missing=buttonCount156===null?[]:Object.keys(labels).filter(k=>settings.map[k]>=buttonCount156);const msg=buttonCount156===null?'':L28('Tay cầm: ','Controller: ')+buttonCount156+L28(' nút.',' buttons.')+(missing.length?' '+L28('Hãy gán lại nút không có trên tay cầm này: ','Rebind unavailable buttons: ')+missing.map(k=>labels[k]).join(', '):'')+(axisCount157!==null&&(settings.axis>=axisCount157||(absolute198()&&settings.axisY>=axisCount157))?' '+L28('Trục lái đã chọn không tồn tại; hãy chọn trục khác hoặc dùng D-pad.','Selected steering axis unavailable; choose another axis or use D-pad.'):'')+(axisReady169===false&&settings.axis<axisCount157&&(!absolute198()||settings.axisY<axisCount157)?' '+L28('Tín hiệu trục lái không hợp lệ; nhả cần khi tín hiệu phục hồi.','Invalid steering signal; release the stick when it returns.'):'');if(msg!==lastWarning156){warning156.textContent=msg;lastWarning156=msg;}warning156.hidden=!msg;}
 function stopCapture150(message=''){capture=null;captureArmed150=false;capturePads152.clear();cancelCapture.hidden=true;for(const b of Object.values(bindButtons)){b.classList.remove('capturing126');b.textContent=L28('Nhấn để gán','Press to bind');}clear();captureStatus.textContent=message;}
 function beginCapture150(k){stopCapture150();capture=k;captureArmed150=false;cancelCapture.hidden=false;bindButtons[k].classList.add('capturing126');bindButtons[k].textContent=L28('Đang chờ…','Waiting…');captureStatus.textContent=L28('Nhả tất cả nút, rồi nhấn nút tay cầm cho: ','Release all buttons, then press a controller button for: ')+labels[k];}
 cancelCapture.onclick=()=>stopCapture150(L28('Đã hủy gán nút.','Binding canceled.'));
 for(const k of Object.keys(labels)){const row=document.createElement('div');row.className='padMapRow';liveRows154[k]=row;const l=document.createElement('label');l.textContent=labels[k];l.htmlFor='padMap-'+k;const s=document.createElement('select');s.id=l.htmlFor;s.setAttribute('aria-label',labels[k]);for(let i=0;i<64;i++){const opt=document.createElement('option');opt.value=i;opt.textContent=label(i);s.append(opt)}s.onchange=()=>assign(k,+s.value);selects[k]=s;const b=document.createElement('button');b.type='button';b.id='padBind150-'+k;b.textContent=L28('Nhấn để gán','Press to bind');b.setAttribute('aria-label',tr28('s151')+labels[k]);b.onclick=()=>beginCapture150(k);bindButtons[k]=b;row.append(l,s,b);$('padMappings').append(row)}
 function sync(){mode167.value=absolute198()?360:1;mode167.disabled=manualDrive198();axisY167.value=settings.axisY;axisY167.disabled=!absolute198();invertY167.checked=settings.invertY;invertY167.disabled=!absolute198();curve154.value=settings.curve;for(const k of ['dead','sense','axis'])$('pad'+k[0].toUpperCase()+k.slice(1)).value=settings[k];$('padDeadOut').textContent=settings.dead+'%';$('padSenseOut').textContent=settings.sense+'%';for(const k of ['invert','hide','rumble'])$('pad'+k[0].toUpperCase()+k.slice(1)).checked=settings[k];for(const k in selects)selects[k].value=settings.map[k];setActive(active);capabilities156();return store14(key,settings)}
 window.syncPadDrive198=sync;window.gamepadGuide250=()=>Object.fromEntries(['fire','mine','boost'].map(k=>[k,mapping151==='standard'&&names[settings.map[k]]?names[settings.map[k]]:L28('Nút ','Button ')+settings.map[k]]));function assign(k,v){if(!Number.isInteger(v)||v<0||v>63)return;let other=Object.keys(settings.map).find(a=>a!==k&&settings.map[a]===v);if(other)settings.map[other]=settings.map[k];settings.map[k]=v;stopCapture150();const saved=sync();captureStatus.textContent=`${labels[k]}: ${label(v)}${other?tr28('s154')+labels[other]:''} · ${saved?L28('Đã lưu','Saved'):L28('Chỉ lưu trong phiên này','Session only')}`}
 for(const k of ['dead','sense','axis'])$('pad'+k[0].toUpperCase()+k.slice(1)).oninput=e=>{const old=settings[k];settings[k]=+e.target.value;if(k==='axis'&&settings.axis===settings.axisY)settings.axisY=old;clear();sync()};for(const k of ['invert','hide','rumble'])$('pad'+k[0].toUpperCase()+k.slice(1)).onchange=e=>{settings[k]=e.target.checked;if(k==='invert')clear();if(k==='rumble'&&!settings.rumble)stopRumble154();sync()};$('padReset').onclick=()=>{stopRumble154();settings={...defaults,map:{...defaults.map}};stopCapture150();const saved=sync();captureStatus.textContent=tr28('s155')+(saved?' · '+L28('Đã lưu','Saved'):' · '+L28('Chỉ trong phiên này','Session only'))};
 window.openGamepadSettings=()=>{if(!panel.hidden)return;if(state==='race')pause();clearKeys();panel.hidden=false;capture=null;$('padCapture').textContent='';};
 window.cancelPadCapture54=()=>stopCapture150();function close(){if(window.settings54?.isOpen()){window.settings54.close();return;}panel.hidden=true;capture=null;clearKeys()};$('padMenu').onclick=window.openGamepadSettings;$('padHud').onclick=window.openGamepadSettings;$('padClose').onclick=close;$('padCloseTop').onclick=close;
 window.addEventListener('keydown',e=>{if(!panel.hidden&&e.key==='Escape'&&(!window.settings54?.isOpen()||capture)){e.preventDefault();e.stopImmediatePropagation();if(capture){stopCapture150(tr28('s156'))}else close()}},true);
 // Touch and keyboard are always usable; meaningful pointer/keyboard input restores touch controls.
 function externalInput156(){setActive(false);focus(null);repeatDir='';}window.addEventListener('pointerdown',externalInput156,true);window.addEventListener('keydown',externalInput156,true);
 // V161: protect a strong impact from subsequent low-priority recoil; no queued stale effects.
 function rumble(ms,strong,weak,force=false,index=selected){
  if(!settings.rumble||(!active&&!force)||index===null||index===undefined||document.hidden||focusLost165)return false;
  const p=pads().find(p=>p.index===index),act=p?.vibrationActuator||p?.hapticActuators?.[0];if(!act)return false;
  if(!force&&!duo24&&state==='race'&&index===selected&&(axisFault171||axisSeenGood173&&!axesReady168(p)))return false;
  const now=performance.now();if(lastRumble75.has(index)&&lastRumble75.get(index).id!==p.id)stopRumbleIndex162(index);const last=lastRumble75.get(index),priority=ms>=300?4:ms>=180?3:ms>=100?2:1;
  const energy=ms*(strong+weak);
  if(!force&&last&&last.act===act&&(now<last.until&&(priority<last.priority||priority===last.priority&&energy<last.energy)||now-last.start<85&&priority<=last.priority))return true;
  try{const result=act.playEffect?act.playEffect('dual-rumble',{duration:ms,startDelay:0,strongMagnitude:strong,weakMagnitude:weak}):act.pulse?.(Math.max(strong,weak),ms);if(result===undefined)return false;
   const entry={start:now,until:now+ms,priority,energy,act,id:p.id};lastRumble75.set(index,entry);Promise.resolve(result).then(v=>{if((v==='preempted'||v===false)&&lastRumble75.get(index)===entry)lastRumble75.delete(index);},()=>{if(lastRumble75.get(index)===entry)lastRumble75.delete(index);});return true;
  }catch{return false}
 }
 window.gamepadRumble=rumble;window.gamepadRumbleSeat75=(seat,ms,strong,weak)=>duo24&&duoIndices?rumble(ms,strong,weak,false,duoIndices[seat]):false;$('padTest').onclick=()=>{$('padCapture').textContent=rumble(350,.6,.85,true)?tr28('s157'):tr28('s158')};
 function visiblePanel(){if(window.settings54?.isOpen())return $('settings54');if(!panel.hidden)return panel;if(!$('touchSettings').hidden)return $('touchSettings');if(!$('dialog').hidden)return $('dialog');if(state==='menu')return $('menu');return null}
 function focus(el){if(el&&focused===el&&document.activeElement===el)return;if(focused)focused.classList.remove('pad-focus');focused=el;if(el){el.classList.add('pad-focus');el.focus({preventScroll:true});el.scrollIntoView({block:'nearest',inline:'nearest'})}}
 function candidate154(root,e){return !!(e&&root.contains(e)&&e.matches('button,summary,select,input[type=range],input[type=checkbox]')&&!e.disabled&&!e.hidden&&!e.closest('[hidden],[inert]')&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden')}
 function candidates(root){return [...root.querySelectorAll('button,summary,select,input[type=range],input[type=checkbox]')].filter(e=>candidate154(root,e))}
 function change(el,dir){if(el.tagName==='SELECT'){el.selectedIndex=(el.selectedIndex+dir+el.options.length)%el.options.length;el.dispatchEvent(new Event('change',{bubbles:true}));return true}if(el.type==='range'){el.value=clamp(+el.value+dir*(+el.step||1),+el.min,+el.max);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));return true}return false}
 function nav(root,dir){if(root===$('dialog')&&root.classList.contains('help250')&&(dir==='up'||dir==='down')){const body=$('dialogBody');if(body.scrollHeight>body.clientHeight+1){body.scrollTop+=dir==='up'?-48:48;return;}}let list=candidates(root);if(!list.length)return;if(!list.includes(focused)){focus(list.includes($('start'))?$('start'):list[0]);return}if((dir==='left'||dir==='right')&&change(focused,dir==='left'?-1:1))return;const r=focused.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;const sign=dir==='up'||dir==='left'?-1:1,vertical=dir==='up'||dir==='down';let best=null,score=Infinity;for(const e of list){if(e===focused)continue;const q=e.getBoundingClientRect(),dx=q.x+q.width/2-x,dy=q.y+q.height/2-y,main=(vertical?dy:dx)*sign,side=Math.abs(vertical?dx:dy);if(main<5)continue;let s=main+side*2.5;if(s<score){score=s;best=e}}focus(best||list[(list.indexOf(focused)+sign+list.length)%list.length])}
 function back(root){if(root===$('settings54')){(window.settings54.back||window.settings54.close)();return}if(root===panel){close();return}if(root===$('touchSettings')){$('touchClose').click();return}if(root===$('dialog')){if(state==='paused'){if($('dialogTitle').textContent===tr28('s159'))resume();else{state='race';pause()}}else if(state==='menu')$('dialog').hidden=true;return}}
 let duoIndices=null,duoInputs=[{},{}],duoNeutral=true,duoPrev=[[],[]];
 function resetDuo(){duoIndices=null;duoInputs=[{},{}];duoNeutral=true;duoPrev=[[],[]];padMotion75.clear();lastRumble75.clear();}
 window.resetDuoPads24=resetDuo;window.clearDuoInput24=()=>{duoInputs=[{},{}];duoNeutral=true;};
 window.duoReady24=()=>{let a=pads();return duoIndices?duoIndices.every(i=>a.some(p=>p.index===i)):a.length>=2};
 window.duoHeld24=(i,k)=>!!duoInputs[i]?.[k];window.duoControl24=i=>({steer:duoInputs[i]?.steer||0,want:NORMAL_SPEED,brake:false,boost:!!duoInputs[i]?.boost});
 function pollDuo24(){let a=pads().sort((p,q)=>p.index-q.index);if(!duoIndices&&a.length>=2)duoIndices=a.slice(0,2).map(p=>p.index);let pair=duoIndices?.map(i=>a.find(p=>p.index===i));if(!pair||pair.some(p=>!p)){window.clearDuoInput24();pressed={};steer=0;heading167=null;if(state==='race'){pause();$('dialogBody').textContent=tr28('s160');}return;}
 selected=pair[0].index;selectedId153=pair[0].id;status(pair[0]);setActive(true);let buttons=pair.map(p=>Array.from(p.buttons||[],(_,i)=>value(p,i)>.5));let analogs=pair.map(analog);if(duoNeutral){if(!buttons.some(b=>b.some(Boolean))&&analogs.every(v=>Math.abs(v)<.01))duoNeutral=false;duoPrev=buttons;return;}
 if(buttons.some((b,i)=>b[settings.map.pause]&&!duoPrev[i][settings.map.pause])){pause();duoPrev=buttons;return;}
 duoInputs=buttons.map((b,i)=>{let o={};for(let k of ['fire','mine','boost'])o[k]=!!b[settings.map[k]];o.steer=clamp(analogs[i]+(b[settings.map.right]?1:0)-(b[settings.map.left]?1:0),-1,1);return o});pressed=duoInputs[0];steer=duoInputs[0].steer;duoPrev=buttons;
 }
 // V165: a visible but unfocused window must not accept gameplay or menu input.
 let focusLost165=false,lastAxesReady168=null,axisFaultSince170=null,axisOwner170=null,axisPhysical205=null,axisFault171=false,axisSeenGood173=false;
 function resetFocus165(){resumeArm207=null;axisFaultSince170=null;clear();prev=[];focus(null);repeatDir='';padMotion75.clear();captureArmed150=false;capturePads152.clear();}
 window.addEventListener('blur',()=>{focusLost165=true;resetFocus165();});
 window.addEventListener('focus',()=>{focusLost165=false;resetFocus165();});
 // V205: do not transfer a claimed controller while its steering recovery is pending.
 function faultOwnerLocked205(p){return !!p&&usedRace&&state==='paused'&&(axisFault171||axisSeenGood173&&!axesReady168(p));}
 function poll(t){if(document.hidden||focusLost165){captureArmed150=false;capturePads152.clear();clear();window.clearDuoInput24();padMotion75.clear();return}if(duo24&&state==='race'&&!demo){pollDuo24();return}if(racePlayer!==player){entryWait209=state==='race'&&!demo&&!manualDrive198();resumeArm207=null;racePlayer=player;usedRace=false;axisFault171=false;axisFaultSince170=null}const all=pads();let p=all.find(g=>g.index===selected);if(selected!==null&&(!p||(selectedId153!==null&&p.id!==selectedId153))){p=null;const shouldPause=usedRace&&state==='race'&&!demo&&!player.finished;stopRumbleIndex162(selected);selected=null;selectedId153=null;prev=[];clear();setActive(false);usedRace=false;axisFault171=false;if(shouldPause){pause();$('dialogBody').textContent=tr28('s161');}}
 const root75=visiblePanel(),motion=motion154;motion.clear();for(const g of all)motion.set(g.index,moving75(g,root75));
 // An idle controller cannot monopolize the menu or an as-yet unclaimed solo race.
 // A hand-off consumes the first gesture; release is required before driving or selecting.
 if(p&&!duo24&&!capture&&!(state==='race'&&!demo&&usedRace)&&!faultOwnerLocked205(p)&&!motion.get(p.index)){const next=all.find(g=>g.index!==p.index&&motion.get(g.index)&&!padMotion75.get(g.index));if(next){stopRumbleIndex162(selected);p=next;selected=p.index;selectedId153=p.id;prev=[];clear();armEntry210();focus(null);repeatDir='';setActive(false);}}
 if(!p&&all.length){p=all.find(g=>motion.get(g.index))||all[0];selected=p.index;selectedId153=p.id;prev=[];neutral=true;armEntry210();}
 padMotion75.clear();for(const [i,m] of motion)padMotion75.set(i,m);for(const [i,e] of lastRumble75){const owner=all.find(g=>g.index===i);if(!owner||owner.id!==e.id)stopRumbleIndex162(i);else if(t>e.until+85)lastRumble75.delete(i);}
 if(p)selectedId153=p.id;const ready168=p?axesReady168(p):null,owner170=p?JSON.stringify([p.index,p.id,absolute198()?360:1,settings.axis,settings.axisY]):null;
 // V170: a previously working steering axis that disappears during a solo race must not leave the car driving unattended.
 const physical205=p?JSON.stringify([p.index,p.id]):null;
 if(owner170!==axisOwner170){const keep=physical205!==null&&physical205===axisPhysical205&&usedRace;axisOwner170=owner170;axisPhysical205=physical205;if(!keep){axisFaultSince170=null;axisSeenGood173=false;axisFault171=false;}}
 if(ready168===true)axisSeenGood173=true;
 if(!p||(ready168===true&&released204(p)))axisFault171=false;
 if(ready168===false&&usedRace&&!demo&&!player.finished&&(axisSeenGood173||axisFault171)){axisFault171=true;if(state==='race'&&axisFaultSince170===null)axisFaultSince170=t;}
 // V211: restoring a previously unavailable axis also re-arms the auto-drive steering entry guard.
 if(lastAxesReady168!==null&&ready168!==null&&lastAxesReady168!==ready168){clear();prev=[];if(!ready168)stopRumbleIndex162(selected);if(!axisFault171)armEntry210();}
 // V204: a recovered but still-held stick is not a re-armed controller. Keep the fault timer running until neutral.
 if(!axisFault171||state!=='race'||demo||!usedRace||player.finished)axisFaultSince170=null;else if(axisFaultSince170===null)axisFaultSince170=t;
 lastAxesReady168=ready168;status(p);
 if(axisFaultSince170!==null&&t-axisFaultSince170>=250){axisFaultSince170=null;clear();prev=[];pause();$('dialogBody').textContent=L28('Tín hiệu analog bị gián đoạn. Kiểm tra tay cầm, nhả cần và các nút trước khi tiếp tục.','Analog signal interrupted. Check the controller and release the stick and buttons before resuming.');return;}if(capture&&!panel.hidden){pressed={};steer=0;heading167=null;let hit=null,n=0,held160=0;const changed=all.length!==capturePads152.size||all.some(g=>capturePads152.get(g.index)!==g.id);if(changed){captureArmed150=false;capturePads152.clear();for(const g of all)capturePads152.set(g.index,g.id);captureStatus.textContent=L28('Kết nối thay đổi. Nhả hết nút rồi thử lại.','Connection changed. Release all buttons and try again.');}for(const g of all)for(let i=0;i<(g.buttons?.length||0);i++){const v=value(g,i);if(v>.4)held160++;if(v>.5){n++;if(n===1)hit={g,index:i};}}
 if(all.length&&!held160){captureArmed150=true;captureStatus.textContent=L28('Nhấn đúng một nút cho: ','Press exactly one button for: ')+labels[capture];}
 if(held160>1||(hit&&hit.index>63)){captureArmed150=false;captureStatus.textContent=held160>1?L28('Nhiều nút đang được giữ. Hãy nhả hết rồi thử lại.','Multiple buttons held. Release all and try again.'):L28('Nút này nằm ngoài phạm vi hỗ trợ (0–63). Hãy thử nút khác.','Button outside supported range (0–63). Try another button.');}
 else if(hit&&captureArmed150){const owner=faultOwnerLocked205(p)?p:hit.g;if(selected!==owner.index)stopRumbleIndex162(selected);selected=owner.index;selectedId153=owner.id;assign(capture,hit.index);prev=Array.from(owner.buttons||[],(_,i)=>value(owner,i)>.5);}return;}if(!p){entryWait209=false;pressed={};steer=0;heading167=null;if(!panel.hidden){$('padAxisLive').textContent=absolute198()?'Analog 360°: 0%':'Analog: 0%';$('padButtonLive').textContent=tr28('s162')+'—';for(const row of Object.values(liveRows154))row.classList.remove('padSignal154')}return}
 const root=visiblePanel(),ctx=root?root.id:state;if(ctx!==context){context=ctx;clear();focus(null);repeatDir='';}// V207: on a normal auto-drive resume, re-arm steering independently of buttons held during resume.
 if(resumeArm207){const arm=resumeArm207;resumeArm207=null;if(!root&&state==='race'&&arm.manual===manualDrive198()&&arm.player===player&&arm.index===p.index&&arm.id===p.id&&arm.ready===ready168&&!axisFault171&&(ready168||!axisSeenGood173)){neutral=false;muted207=new Set(arm.buttons);}}
 for(const i of muted207)if(value(p,i)<=.40)muted207.delete(i);
 const buttons=Array.from(p.buttons||[],(_,i)=>!muted207.has(i)&&value(p,i)>(!root&&state==='race'&&!neutral&&prev[i] ? .40 : .50)),axis=analog(p),vector=vector167(p);const edge=i=>buttons[i]&&!prev[i];const moving=!!motion.get(p.index),raceMotion154=(absolute198()?!!vector:Math.abs(axis)>0)||Object.values(settings.map).some(i=>buttons[i]);if((root?moving:raceMotion154)&&!neutral){if(!active)setActive(true);if(buttons.some((v,i)=>v&&!prev[i]))Audio28.unlock();}if(!panel.hidden){const axisText=absolute198()?(vector?'Analog 360°: '+((Math.round(vector.angle*180/Math.PI)+360)%360)+'° · '+Math.round(vector.strength*100)+'%':'Analog 360°: 0%'):'Analog: '+Math.round(axis*100)+'%',btnText=tr28('s162')+(buttons.map((v,i)=>v?i:null).filter(i=>i!==null).join(', ')||'—');if($('padAxisLive').textContent!==axisText)$('padAxisLive').textContent=axisText;if($('padButtonLive').textContent!==btnText)$('padButtonLive').textContent=btnText;for(const k in liveRows154){const on=!!buttons[settings.map[k]]||(k==='left'&&axis<-.01)||(k==='right'&&axis>.01);liveRows154[k].classList.toggle('padSignal154',on)}}
 // V173: do not accept new race commands during the axis-fault grace period.
 if(!root&&state==='race'&&!demo&&!player.finished&&(axisFault171||ready168===false&&axisSeenGood173)){if(usedRace||raceMotion154){usedRace=true;axisFault171=true;if(axisFaultSince170===null)axisFaultSince170=t;}clear();prev=buttons;return;}
 // V236: ignore solo driving/weapon commands during respawn; keep pause available.
 if(!root&&state==='race'&&!demo&&player?.dead>0){if(edge(settings.map.pause)){usedRace=true;pause();prev=buttons;return;}clear();prev=buttons;return;}
 // V159: re-arm only after mapped race controls have crossed the release threshold.
 // V209: a held steering input at race entry must not let auto-drive run with its steering locked.
 if(entryWait209&&!root&&state==='race'&&!demo&&!player.finished&&!manualDrive198()){
  const heldSteering=motion167(p)>0||value(p,settings.map.left)>.40||value(p,settings.map.right)>.40;
  if(!neutral||!heldSteering)entryWait209=false;
  else if(count<=0&&!axisFault171){entryWait209=false;usedRace=true;clear();prev=buttons;pause();$('dialogBody').textContent=L28('Nhả cần analog và các nút rẽ trước khi tiếp tục chế độ tự chạy.','Release the analog stick and steering buttons before resuming auto drive.');return;}
 }
 // V212: allow D-pad-only fallback when configured axes have never been valid; actual axis faults still block.
 // V208: on entering any solo auto-drive race, re-arm steering once it is centered.
 // Mute only actions already held, including menu-confirm/boost, until individually released.
 // V216: manual entry/re-arm also separates held action buttons from fresh drive inputs.
 if(neutral&&!root&&state==='race'&&!demo&&!player.finished&&!axisFault171&&motion167(p)===0&&value(p,settings.map.left)<=.40&&value(p,settings.map.right)<=.40&&(!manualDrive198()||value(p,settings.map.accel)<=.40)){
  muted207=new Set(Object.values(settings.map).filter(i=>value(p,i)>.40));neutral=false;prev=buttons.map((v,i)=>v&&!muted207.has(i));return;
 }
 if(neutral){const held159=root?moving||[0,1,12,13,14,15,settings.map.pause].some(i=>value(p,i)>.40):Object.values(settings.map).some(i=>value(p,i)>.40)||motion167(p)>0;if(!held159&&(root||!axisFault171||ready168))neutral=false;prev=buttons;return}
 if(root){pressed={};steer=0;heading167=null;resetFilter189();if(moving){const actual=document.activeElement;if(candidate154(root,actual)&&actual!==focused)focus(actual);else if(!candidate154(root,focused)){const list=candidates(root);focus(list.includes($('start'))?$('start'):list[0])}}if(root===$('dialog')&&state==='paused'&&$('dialogTitle').textContent===tr28('s163')&&edge(settings.map.pause)){resume();prev=buttons;return}if(edge(1)){back(root);prev=buttons;return}if(edge(0)&&focused){if(focused.tagName==='SELECT'||focused.type==='range')change(focused,1);else focused.click();prev=buttons;clear();return}const y=rawAxis(p,1),x=rawAxis(p,0),dir=buttons[12]||y<-.6?'up':buttons[13]||y>.6?'down':buttons[14]||x<-.6?'left':buttons[15]||x>.6?'right':'';if(dir&&(dir!==repeatDir||t>=nextRepeat)){nav(root,dir);nextRepeat=t+(dir===repeatDir?125:350)}repeatDir=dir;
 }else if(state==='race'&&!demo&&!player.finished){if(edge(settings.map.pause)){usedRace=true;pause();prev=buttons;return}if(raceMotion154)usedRace=true;pressed={};for(const k of ['fire','mine','boost','accel'])pressed[k]=!!buttons[settings.map[k]];pressed.throttle198=vector?.travel||0;const left=!!buttons[settings.map.left],right=!!buttons[settings.map.right];heading167=stableHeading189(left||right||held('left')||held('right')?null:vector,t);steer=clamp((absolute198()?(vector?axis:0):axis)+(right?1:0)-(left?1:0),-1,1);if(absolute198()&&(left||right||held('left')||held('right')))steer=(right?1:0)-(left?1:0);
 }else{pressed={};steer=0;heading167=null;resetFilter189()}prev=buttons;
 }
 // V162: retain the actuator that actually started the effect, even after its index is reused.
 function stopActuator162(a){try{if(a?.reset)Promise.resolve(a.reset()).catch(()=>{});else if(a?.pulse)Promise.resolve(a.pulse(0,0)).catch(()=>{});else if(a?.playEffect)Promise.resolve(a.playEffect('dual-rumble',{duration:0,startDelay:0,strongMagnitude:0,weakMagnitude:0})).catch(()=>{})}catch{}}
 function stopRumbleIndex162(index){const old=lastRumble75.get(index);lastRumble75.delete(index);if(old)stopActuator162(old.act)}
 function stopRumble154(){const acts=new Set();for(const p of pads()){const a=p.vibrationActuator||p.hapticActuators?.[0];if(a)acts.add(a)}for(const e of lastRumble75.values())if(e.act)acts.add(e.act);lastRumble75.clear();for(const a of acts)stopActuator162(a)}
 window.stopGamepadRumble161=stopRumble154;window.addEventListener('blur',stopRumble154);window.addEventListener('pagehide',stopRumble154);document.addEventListener('visibilitychange',()=>{if(document.hidden){captureArmed150=false;capturePads152.clear();stopRumble154();}});// V155: consume explicit disconnect events even when the browser immediately reuses the same ID/index.
 function onDisconnect155(e){const index=e.gamepad?.index;if(!Number.isInteger(index)){poll(performance.now());return;}captureArmed150=false;capturePads152.clear();padMotion75.delete(index);stopRumbleIndex162(index);if(index!==selected)return;resumeArm207=null;const shouldPause=usedRace&&state==='race'&&!demo&&!player.finished;selected=null;selectedId153=null;prev=[];clear();setActive(false);usedRace=false;axisFault171=false;axisFaultSince170=null;axisOwner170=null;axisPhysical205=null;axisSeenGood173=false;focus(null);repeatDir='';if(shouldPause){pause();$('dialogBody').textContent=tr28('s161');}}
 // V171: prevent resume while a previously working race controller still lacks its configured steering axes.
 window.gamepadResumeReady171=()=>{resumeArm207=null;if(racePlayer!==player)return true;const p=pads().find(g=>g.index===selected&&g.id===selectedId153);if(!p){axisFault171=false;axisFaultSince170=null;return true;}
 const ready=axesReady168(p),auto=!manualDrive198();
 const steeringHeld=motion167(p)>0||value(p,settings.map.left)>.40||value(p,settings.map.right)>.40;
 // V215: accept fresh manual drive inputs when steering and throttle were released at resume. Mute previously held non-driving buttons individually.
 const arm=()=>{const buttons=Object.values(settings.map).filter(i=>value(p,i)>.40);if(auto||(!steeringHeld&&value(p,settings.map.accel)<=.40))resumeArm207={player,index:p.index,id:p.id,ready,manual:!auto,buttons};return true;};
 if(!usedRace){if(auto&&steeringHeld)return false;return arm();}
 if(ready){if(axisFault171&&!released204(p))return false;if(auto&&steeringHeld)return false;axisFault171=false;axisFaultSince170=null;return arm();}
 if(axisFault171||axisSeenGood173){axisFault171=true;return false;}if(auto&&steeringHeld)return false;return arm();};
 window.pollGamepad=poll;window.addEventListener('gamepaddisconnected',onDisconnect155);window.addEventListener('gamepadconnected',()=>{captureArmed150=false;capturePads152.clear();poll(performance.now());});sync();
})();
