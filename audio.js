'use strict';
// V28: separate buses, optional real soundtrack assets, and crossfading player.
const Audio28=(()=>{
 // V129: balanced mix. Preserve explicit custom values, migrate the V128 factory/preset levels.
 const defaults={music:22,engine:64,combat:74,environment:38,warning:82,ducking:35};
 const rockPreset={music:17,engine:64,combat:74,environment:38,warning:82,ducking:35};let values={...defaults};
 const storageKey='bc-audio129';
 const oldDefault={music:15,engine:72,combat:90,environment:42,warning:95,ducking:85},oldPreset={music:10,engine:80,combat:95,environment:35,warning:100,ducking:100};
 const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(values));}catch{}};
 try{const current=localStorage.getItem(storageKey),prev=localStorage.getItem('bc-audio128'),legacy=localStorage.getItem('bc-audio521')||localStorage.getItem('bc-audio341')||localStorage.getItem('bc-audio31')||localStorage.getItem('bc-audio28');const o=JSON.parse(current||prev||legacy||'{}')||{};const preset=prev&&Object.keys(oldPreset).every(k=>o[k]===oldPreset[k]);for(const k in defaults)if(Number.isFinite(o[k])){if(current)values[k]=Math.max(0,Math.min(100,o[k]));else if(prev){if(preset)values[k]=rockPreset[k];else if(o[k]!==oldDefault[k])values[k]=Math.max(0,Math.min(100,o[k]));}else if(o[k]===0)values[k]=0;else if(k==='music')values[k]=Math.min(defaults[k],Math.max(0,o[k]));}if(!current){if(prev||legacy)localStorage.setItem('bc-audio129-backup',prev||legacy);save();}}catch{}
 const effectScale={engine:.80,combat:.88,environment:.60,warning:.92};
 const effectGain=k=>values[k]/100*(effectScale[k]??1);
 let ctx28=null,bus28=null,buses={},rooms110={},effectTargets130={},wind=null,windFilter=null,windGain=null;const gain=(k)=>values[k]/100;
 // V36.0: soft-limit only the combined effects; leave quiet cues and music untouched.
 function connect(ctx,master){if(ctx28===ctx)return;ctx28=ctx;bus28=master;buses={};rooms110={};effectTargets130={};wind=windFilter=windGain=null;let output=master;
  if(typeof ctx.createWaveShaper==='function'){const c=ctx.createWaveShaper(),curve=new Float32Array(4097),knee=.19,cap=.40;for(let i=0;i<curve.length;i++){const x=2*i/(curve.length-1)-1,m=Math.abs(x);curve[i]=Math.sign(x)*(m<=knee?m:knee+(cap-knee)*Math.tanh((m-knee)/(cap-knee)));}c.curve=curve;c.oversample='2x';c.connect(master);output=c;}
  for(let k of ['engine','combat','environment','warning']){let n=ctx.createGain();n.gain.value=effectGain(k);effectTargets130[k]=n.gain.value;n.connect(output);buses[k]=n;}
  // V110: parallel, feed-forward early reflections. Dry path and mixer gain stay intact.
  for(const k of ['engine','combat']){if(typeof ctx.createDelay!=='function')continue;try{
   const inlet=ctx.createGain(),send=ctx.createGain(),gate=ctx.createGain(),filter=ctx.createBiquadFilter(),taps=[];
   send.gain.value=0;gate.gain.value=0;filter.type='lowpass';filter.frequency.value=2400;inlet.connect(buses[k]);inlet.connect(send);send.connect(filter);
   for(const [seconds,level] of [[.042,.44],[.089,.31],[.153,.18],[.237,.08]]){const delay=ctx.createDelay(.35),g=ctx.createGain();delay.delayTime.value=seconds;g.gain.value=level;filter.connect(delay);delay.connect(g);g.connect(gate);taps.push({delay,g});}
   gate.connect(buses[k]);rooms110[k]={inlet,send,gate,filter,taps};
  }catch{/* dry path remains available on older audio implementations */}}for(let i=0;i<channels.length;i++)routeMusic151(i);}
 function room110(amount,active=true){if(!ctx28)return;const s=Math.max(0,Math.min(1,Number(amount)||0)),now=ctx28.currentTime;
  for(const [k,r] of Object.entries(rooms110)){r.send.gain.setTargetAtTime(active?s*(k==='combat'?.07:.05):0,now,.075);r.gate.gain.setTargetAtTime(active?1:0,now,.035);}}

 // V97: bounded one-shot on the environment bus; never ducks music.
 let thunderBuffer97=null,thunderContext97=null,thunderVoice97=null;
 function stopThunder97(){const v=thunderVoice97;if(!v)return;thunderVoice97=null;try{v.source.stop();}catch{}try{v.source.disconnect();v.filter.disconnect();v.gain.disconnect();v.pan?.disconnect();}catch{}}
 function thunder97(cue){if(!ctx28||ctx28.state!=='running'||!buses.environment||!values.environment||!lastInfo?.master)return false;
  try{stopThunder97();if(thunderContext97!==ctx28||!thunderBuffer97){thunderContext97=ctx28;const wave=thunderWave97(ctx28.sampleRate);thunderBuffer97=ctx28.createBuffer(1,wave.length,ctx28.sampleRate);thunderBuffer97.getChannelData(0).set(wave);}
   const source=ctx28.createBufferSource(),filter=ctx28.createBiquadFilter(),gain=ctx28.createGain(),pan=ctx28.createStereoPanner?.();source.buffer=thunderBuffer97;filter.type='lowpass';filter.frequency.value=650-280*Math.min(1,cue.distance);gain.gain.value=.42*Math.max(0,Math.min(1,cue.level));source.connect(filter);filter.connect(gain);if(pan){pan.pan.value=Math.max(-1,Math.min(1,cue.pan));gain.connect(pan);pan.connect(buses.environment);}else gain.connect(buses.environment);
   const voice={source,filter,gain,pan};thunderVoice97=voice;source.onended=()=>{if(thunderVoice97===voice)stopThunder97();};source.start();return true;
  }catch{stopThunder97();return false;}}
 function destination(k){return rooms110[k]?.inlet||buses[k]||bus28;}
 function set(k,v){if(!(k in defaults))return;values[k]=Math.max(0,Math.min(100,Number(v)||0));if(k==='environment'&&values[k]===0)stopThunder97();if(values[k]===0)stopGroup130(k);applyEffectMix130();save();if(k==='music'){if(values.music===0){suspendMusic138(false);clearDucking();}baseVol=mixBase(lastInfo);applyMix();}else if(k==='ducking'){if(values[k]===0){duckWindows={warning:0,combat:0,engine:0};duckLevel=1;}applyMix();}else if(values[k]===0&&Object.hasOwn(duckWindows,k)){duckWindows[k]=0;applyMix();}}
 let resumePoint138=null,channelKeys138=['',''];let channels=[],musicRoutes150=[],musicLevels150=[0,0],trackTrim=[1,1],weights=[0,0],baseVol=0,lastInfo=null,duckWindows={warning:0,combat:0,engine:0},duckLevel=1,lastMix=0,current=-1,selected='',requested='',transition=null,unlocked=false,lastTick=0,intensity=0,errors={},playTicket=0,pendingPlay=false,pendingSince=0,pendingFailure=null,retryAt=0,retryCount=0,watchIndex=-1,watchTime=NaN,watchSince=0,watchRetries=0;
 // V150: music and effects share the same audio device/context, but not the effects limiter.
 // Never change the music gain in response to firing, impacts or warnings.
 function setMusicLevel150(i,v){const a=channels[i];if(!a)return;v=Math.max(0,Math.min(1,v));musicLevels150[i]=v;const r=musicRoutes150[i];if(r){r.gain.gain.value=v;if(a.volume!==1)a.volume=1;}else if(a.volume!==v)a.volume=v;}
 function applyMix(){for(let i=0;i<channels.length;i++)setMusicLevel150(i,weights[i]*baseVol*trackTrim[i]);}
 function mixBase(info){if(!info||info.phase!=='menu')return 0;const scale=.64;return gain('music')*scale*Math.max(0,Math.min(1,info.master));}
 function duck(){/* only effects are dynamically balanced by applyEffectMix130 */}
 function routeMusic151(i){const a=channels[i];if(!a||musicRoutes150[i]||!ctx28||typeof ctx28.createMediaElementSource!=='function')return;try{const g=ctx28.createGain();g.gain.value=musicLevels150[i];const source=ctx28.createMediaElementSource(a);source.connect(g);g.connect(ctx28.destination);musicRoutes150[i]={source,gain:g};a.volume=1;}catch{/* independent media output fallback */}}
 function createChannels(){if(channels.length)return;for(let i=0;i<2;i++){let a=new Audio();a.preload='none';a.loop=true;a.volume=0;channels.push(a);musicRoutes150.push(null);routeMusic151(i);}}
 function musicStatus150(){return channels.map((a,i)=>({playing:!a.paused,level:musicLevels150[i],routed:!!musicRoutes150[i],time:a.currentTime}));}
 // V33.1: keep the audible track until the next one is actually playing.
 // Cancel stale play promises on rapid track changes, stop or mute.
 function choose(key,t){if(selected===key)return;selected=key;const ticket=++playTicket;
  const next=window.MUSIC_CATALOG28?.[key]?.file;
  let old=-1;for(let i=0;i<channels.length;i++)if(!channels[i].paused&&weights[i]>0&&(old<0||weights[i]>weights[old]))old=i;
  for(let i=0;i<channels.length;i++)if(i!==old){channels[i].onerror=null;channels[i].pause();setMusicLevel150(i,0);weights[i]=0;}
  transition=null;current=old;pendingPlay=false;pendingFailure=null;if(old>=0)weights[old]=Math.max(0,Math.min(1,weights[old]));applyMix();
  const fadeOld=()=>{pendingPlay=false;if(old>=0)transition={from:old,to:-1,start:performance.now(),fromWeight:weights[old]};current=-1;};
  if(!next||errors[key]){if(old<0)fadeOld();return;}
  createChannels();let idx=old===0?1:0,a=channels[idx];a.src=next;channelKeys138[idx]=key;
  // V138: restore only the interrupted looping track, never a different race or victory cue.
  const saved=resumePoint138?.key===key&&key!=='victory'?resumePoint138:null;resumePoint138=saved;if(saved&&saved.time>0){
   try{a.currentTime=saved.time;}catch{a.addEventListener('loadedmetadata',()=>{if(ticket===playTicket){try{a.currentTime=Math.min(saved.time,Math.max(0,a.duration-.05));}catch{}}},{once:true});}
  }
  trackTrim[idx]=Math.max(.5,Math.min(1,Number(window.MUSIC_CATALOG28?.[key]?.trim)||1));a.loop=key!=='victory';setMusicLevel150(idx,0);weights[idx]=0;
  const fail=()=>{if(ticket!==playTicket)return;if(!pendingPlay&&current===idx&&a.loop&&weights[idx]>0&&Number.isFinite(a.currentTime)&&a.currentTime>0)resumePoint138={key,time:a.currentTime};++playTicket;pendingFailure=null;pendingPlay=false;errors[key]=true;a.pause();setMusicLevel150(idx,0);weights[idx]=0;transition=null;current=old>=0&&!channels[old].paused?old:-1;if(current>=0)weights[current]=1;retryAt=performance.now()+6000;applyMix();};
  // A network/media error may occur after play() has resolved, too.
  a.onerror=fail;pendingPlay=true;pendingSince=performance.now();pendingFailure=fail;
  try{Promise.resolve(a.play()).then(()=>{if(ticket!==playTicket)return;pendingPlay=false;pendingFailure=null;current=idx;retryCount=0;retryAt=0;transition={from:old,to:idx,start:performance.now(),fromWeight:old<0?0:weights[old]};}).catch(fail);}catch{fail();}
 }
 // Detect interrupted or stalled looping media after a successful start. Never restart the victory cue.
 function resetWatch(){watchIndex=-1;watchTime=NaN;watchSince=0;}
 function watchPlayback(key,master){
  if(current<0||pendingPlay||transition||key==='victory'||!master||!values.music){resetWatch();return;}
  const a=channels[current],now=performance.now(),pos=a.currentTime;
  if(!a.loop||(musicRoutes150[current]&&ctx28?.state!=='running')){resetWatch();return;}
  if(watchIndex!==current||(!a.paused&&Number.isFinite(pos)&&(!Number.isFinite(watchTime)||Math.abs(pos-watchTime)>.025))){watchIndex=current;watchTime=pos;watchSince=now;return;}
  if(!a.paused&&!Number.isFinite(pos))return;
  if(now-watchSince<(a.paused?1800:6500)||watchRetries>=2)return;
  // V140: preserve the interrupted track position, not the fallback track's position.
  if(channelKeys138[current]===key&&Number.isFinite(pos)&&pos>0)resumePoint138={key,time:pos};
  watchRetries++;a.onerror=null;a.pause();setMusicLevel150(current,0);weights[current]=0;current=-1;resetWatch();
  delete errors[key];selected='';choose(key,now);
 }
 function clearDucking(){duckWindows={warning:0,combat:0,engine:0};duckLevel=1;}
 function masterChanged(v){if(!v){suspendMusic138();}if(lastInfo){lastInfo={...lastInfo,master:v};baseVol=mixBase(lastInfo);if(!v)clearDucking();applyMix();}}
 function stopAll(){resetScene130();stopPlayback138();ambience('clear',0);}
 function stopPlayback138(){resumePoint138=null;++playTicket;pendingPlay=false;pendingFailure=null;for(let i=0;i<channels.length;i++){const a=channels[i];a.onerror=null;a.pause();setMusicLevel150(i,0);}current=-1;selected='';requested='';errors={};retryAt=0;retryCount=0;watchRetries=0;resetWatch();transition=null;weights=[0,0];baseVol=0;lastInfo=null;duckWindows={warning:0,combat:0,engine:0};duckLevel=1;lastMix=performance.now();}
 // Retain the actual audible track and time; invalidate pending play promises via stopAll.
 function suspendMusic138(cleanScene=true){let saved=resumePoint138,best=-1;for(let i=0;i<channels.length;i++){const a=channels[i];if(!a.paused&&a.loop&&Number.isFinite(a.currentTime)&&channelKeys138[i]&&weights[i]>0&&(best<0||weights[i]>weights[best]))best=i;}
  if(best>=0)saved={key:channelKeys138[best],time:channels[best].currentTime};else if(current>=0&&!pendingPlay&&channels[current]?.loop&&Number.isFinite(channels[current].currentTime)&&channels[current].currentTime>0&&(!saved||saved.key!==channelKeys138[current]||channels[current].currentTime>=saved.time-.1))saved={key:channelKeys138[current],time:channels[current].currentTime};if(cleanScene)stopAll();else{const scene=lastInfo;stopPlayback138();lastInfo=scene;}resumePoint138=saved;
 }
 function ambience(mode,level,hz){if(!ctx28||!buses.environment)return;if(!wind&&level>.01){try{let b=ctx28.createBuffer(1,ctx28.sampleRate*2,ctx28.sampleRate),arr=b.getChannelData(0);let p=0,seed=194087;for(let i=0;i<arr.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;p=(p+.18*(seed/2147483648-1))/1.12;arr[i]=p*2;}const edge=Math.min(128,Math.floor(arr.length/4));for(let i=0;i<edge;i++){const f=i/edge;arr[i]*=f;arr[arr.length-1-i]*=f;}wind=ctx28.createBufferSource();wind.buffer=b;wind.loop=true;windFilter=ctx28.createBiquadFilter();windFilter.type='lowpass';windGain=ctx28.createGain();windGain.gain.value=0;wind.connect(windFilter);windFilter.connect(windGain);windGain.connect(buses.environment);wind.start();}catch{return;}}if(wind){windFilter.frequency.setTargetAtTime(Number.isFinite(hz)?Math.max(200,Math.min(2600,hz)):(mode==='rain'||mode==='heavyRain'||mode==='storm'?1750:480),ctx28.currentTime,.5);windGain.gain.setTargetAtTime(level*.075,ctx28.currentTime,.5);}}
 let resumeTry150=-Infinity;function recoverContext151(t){if(!ctx28||!['suspended','interrupted'].includes(ctx28.state)||t-resumeTry150<1500)return;resumeTry150=t;try{ctx28.resume()?.catch?.(()=>{});}catch{}}
 function tick(t,info){if(t-lastTick<80)return;lastTick=t;if(!unlocked)return;let {playing,phase,theme,master,stress,weather,weatherLevel}=info;
 if(!playing){if(lastInfo||current>=0||pendingPlay||resumePoint138)stopAll();return;}
 // V152: effects-only playback still needs a live AudioContext.
 if(master)recoverContext151(t);
 if(!master){if(current>=0||pendingPlay||lastInfo)suspendMusic138();return;}
 // V153: effects-only mode still updates scene state and the independent effects mixer.
 if(phase!=='menu'||!values.music){if(current>=0||pendingPlay||transition||requested||resumePoint138||channels.some(a=>!a.paused))stopPlayback138();lastInfo=info;applyEffectMix130();ambience(weather,phase==='race'?weatherLevel:0,info.weatherHz);return;}
 const key='menu';
 if(key!==requested){requested=key;errors={};retryAt=0;retryCount=0;watchRetries=0;resetWatch();}if(errors[key]&&retryCount<2&&performance.now()>=retryAt){retryCount++;delete errors[key];selected='';}choose(key,t);
 if(pendingPlay&&performance.now()-pendingSince>12000)pendingFailure?.();
 intensity+=(stress-intensity)*.12;lastInfo=info;baseVol=mixBase(info);if(!master||!values.music)clearDucking();applyEffectMix130();
 if(transition){const age=Math.max(0,t-transition.start),from=transition.from,to=transition.to,fadeOut=from>=0&&from!==to?240:0;
  if(from>=0&&from!==to){weights[from]=transition.fromWeight*Math.max(0,1-age/240);if(age>=fadeOut){setMusicLevel150(from,0);channels[from].pause();weights[from]=0;}}
  if(to>=0)weights[to]=Math.max(0,Math.min(1,(age-fadeOut)/350));
  if(age>=fadeOut+(to>=0?350:0))transition=null;}

 else if(current>=0&&!pendingPlay)weights[current]=1;
 if(current>=0&&!pendingPlay&&weights[current]>0&&resumePoint138?.key===channelKeys138[current])resumePoint138=null;
 watchPlayback(key,master);
 applyMix();
 ambience(weather,phase==='race'?weatherLevel:0,info.weatherHz);
 }
 function unlock(){if(document.hidden)return;watchRetries=0;const first=!unlocked;unlocked=true;try{if(typeof ensureSound==='function'&&(first||!ctx28||errors[requested]||ctx28?.state==='suspended'||ctx28?.state==='interrupted'))ensureSound()}catch{}if(lastInfo?.playing&&requested&&errors[requested]){delete errors[requested];selected='';choose(requested,performance.now());}}
 document.addEventListener('pointerdown',unlock);document.addEventListener('keydown',unlock);
 function useRockPreset(){for(let k in rockPreset)set(k,rockPreset[k]);}
 const labels={music:['Nhạc Menu','Menu music'],engine:['Động cơ','Engine'],combat:['Chiến đấu','Combat'],environment:['Môi trường','Environment'],warning:['Cảnh báo','Warnings'],ducking:['Giảm động cơ / môi trường khi giao tranh','Engine / ambience reduction during combat']};
 function buildPreview134(){const result=document.createElement('p');result.className='settingsHint54';result.setAttribute('role','status');let audition135=0;const preview=document.createElement('div');preview.className='audioPreview132';for(const [kind,vi,en] of [["shot", "Súng bắn", "Gunshot"], ["hit", "Bắn trúng đối thủ", "Outgoing hit"], ["crash", "Va xe đua", "Race car crash"], ["scrape", "Cọ mép đường", "Road scrape"], ["obstacle", "Va vật cản", "Obstacle crash"], ["mine", "Mìn nổ", "Mine explosion"], ["blast", "Xe nổ", "Car explosion"], ["impact", "Va đập", "Impact"], ["water", "Rơi xuống nước", "Water splash"], ["deploy", "Thả mìn", "Deploy mine"], ["shield", "Trúng khiên", "Shield hit"], ["ricochet", "Đạn chạm mép đường", "Ricochet"], ["nitroOn", "Bật Nitro", "Nitro on"], ["nitroOff", "Hết Nitro", "Nitro off"], ["brake", "Phanh", "Brake"], ["hazard", "Nguy hiểm chung", "Generic hazard"], ["pickupBullet", "Nhặt đạn", "Ammo pickup"], ["pickupMine", "Nhặt mìn", "Mine pickup"], ["pickupRepair", "Hồi máu", "Repair"], ["pickupBoost", "Nhặt Nitro", "Boost pickup"], ["respawn", "Hồi sinh", "Respawn"], ["lap", "Qua vòng", "Lap"], ["finalLap", "Vòng cuối", "Final lap"], ["finishWin", "Chiến thắng", "Win"], ["finishRace", "Hoàn thành", "Finish"], ["empty", "Hết đạn", "No bullets"], ["ui", "Nút menu", "Menu click"], ["select", "Đổi lựa chọn", "Selection"], ["emptyMine", "Hết mìn", "No mines"], ["hitIncoming", "Xe mình trúng đạn", "Incoming hit"], ["bulletObstacle", "Đạn trúng vật cản", "Obstacle hit"], ["bulletTraffic", "Đạn trúng xe giao thông", "Traffic hit"], ["trafficCrash", "Va xe giao thông", "Traffic crash"], ["woodCrash", "Va thùng gỗ", "Wood crash"], ["gateCrash", "Va rào chắn", "Gate crash"], ["crateBreak", "Thùng gỗ vỡ", "Crate break"], ["trafficBlast", "Xe giao thông nổ", "Traffic explosion"], ["splashHit", "Sát thương lan", "Blast damage"], ["mineHit", "Xe trúng mìn", "Mine damage"], ["oilSlip", "Trượt dầu", "Oil skid"], ["iceSlip", "Trượt băng", "Ice skid"], ["electricHit", "Điện giật", "Electric hazard"], ["steamHit", "Hơi nóng", "Steam hazard"], ["fallingHit", "Vật rơi", "Falling debris"], ["bridgeFall", "Cầu mở", "Drawbridge fall"], ["collapseFall", "Đường sập", "Road collapse"], ["lavaHit", "Dung nham", "Lava"], ["turretShot", "Tháp súng bắn", "Turret shot"], ["turretLock", "Tháp súng khóa mục tiêu", "Turret lock"], ["shortcutIn", "Vào đường tắt", "Shortcut entry"], ["shortcutOut", "Ra đường tắt", "Shortcut exit"], ["countTick", "Đếm ngược", "Countdown"], ["raceGo", "Xuất phát", "Go"], ["pauseCue", "Tạm dừng", "Pause"], ["resumeCue", "Tiếp tục", "Resume"], ["raceStart", "Bắt đầu cuộc đua", "Race start"], ["finishPending", "Cán đích chờ kết quả", "Finish pending"], ["shieldEnd", "Hết khiên", "Shield expired"], ["brakeOff", "Nhả phanh", "Brake release"]]){const b=document.createElement('button');b.textContent=L28(vi,en);b.type='button';b.dataset.preview132=kind;b.onclick=async()=>{const ticket=++audition135;window.stopPreview134?.();const epoch=previewEpoch142;if(typeof ensureSound==='function')ensureSound();if(ctx28&&ctx28.state!=='running'&&typeof ctx28.resume==='function'){try{await ctx28.resume()}catch{}}if(ticket!==audition135||epoch!==previewEpoch142||!details.open||!details.isConnected||document.hidden)return;const ok=window.previewAudio132?.(kind);result.textContent=ok?L28('Đang phát: ','Playing: ')+b.textContent:L28('Chưa phát được. Kiểm tra bật âm thanh và âm lượng nhóm.','Unable to play. Check sound and group volume.');if(ok)setTimeout(()=>{if(ticket===audition135&&details.open)result.textContent=L28('Đã phát thử: ','Previewed: ')+b.textContent;},1100);};preview.append(b);}const details=document.createElement('details'),summary=document.createElement('summary');summary.textContent=L28('Nghe thử từng hiệu ứng (59)','Preview individual effects (59)');details.append(summary,result,preview);details.addEventListener('toggle',()=>{if(!details.open){audition135++;window.stopPreview134?.();result.textContent='';}});return details;}
 function open(fromPause=false){const body=document.createElement('div');body.className='audioMix28';for(let k in defaults){let label=document.createElement('label'),out=document.createElement('output'),inp=document.createElement('input');label.append(L28(...labels[k])+' ');out.textContent=values[k]+'%';label.append(out);inp.type='range';inp.min='0';inp.max='100';inp.value=values[k];inp.dataset.audio=k;inp.oninput=()=>{set(k,+inp.value);out.textContent=values[k]+'%';};label.append(inp);body.append(label);}
 let note=document.createElement('p');note.textContent=L28('Chỉ phát nhạc ở Menu trang chủ. Trong trận đua chỉ có hiệu ứng âm thanh.','Music plays only on the home menu. Races use sound effects only.');body.append(note);body.append(buildPreview134());
 dialog(L28('Âm lượng từng nhóm','Audio mixer'),'',[[L28('Mặc định','Reset'),()=>{for(let k in defaults)set(k,defaults[k]);open(fromPause)}],[L28('Nhạc nhẹ hơn','Quieter music'),()=>{useRockPreset();open(fromPause)}],[L28('Xong','Done'),()=>{if(fromPause&&state==='paused'){state='race';pause()}else $('dialog').hidden=true}]]);$('dialogBody').append(body);}
 // V128: bounded transient voices. Replacing a voice stops its whole sound (including blast bass).
 const voices128=new Map(),limits128={shot:2,blast:2,hit:2,crash:2,scrape:1,obstacle:2,mine:2,impact:1,water:1,deploy:2,shield:2,ricochet:2,nitroOn:2,nitroOff:2,brake:2,hazard:2,ui132:1,status132:2,warning:1,combat:2,engine:1,environment:1};
 let voiceSerial135=0;
 const weaker135=(a,b)=>a.priority!==b.priority?(a.priority<b.priority?a:b):a.serial<b.serial?a:b;
 // Preserve the attack of important effects; a higher priority event can still interrupt them.
 function canReplace135(v,priority){return v.priority<priority||v.priority===priority&&(priority<4||priority===5||!ctx28||ctx28.currentTime-v.started>=.075);}
 function reserve128(kind,priority=1){const list=voices128.get(kind)||[];voices128.set(kind,list);const limit=limits128[kind]||1;if(list.length>=limit){const weakest=list.reduce(weaker135);if(!canReplace135(weakest,priority))return null;weakest.stop();}
  const all=[...voices128.values()].flat();if(all.length>=14){const weakest=all.reduce(weaker135);if(!canReplace135(weakest,priority))return null;weakest.stop();}
  const v={priority,serial:++voiceSerial135,started:ctx28?.currentTime??0,stops:[],done:false,add(fn){if(this.done){try{fn()}catch{}}else this.stops.push(fn);},release(){if(this.done)return;this.done=true;const i=list.indexOf(this);if(i>=0)list.splice(i,1);this.stops=[];applyEffectMix130();},stop(){if(this.done)return;const stops=this.stops.slice();this.release();for(const f of stops)try{f()}catch{}}};list.push(v);applyEffectMix130();return v;}
 function stopVoices128(){for(const list of voices128.values())for(const v of [...list])v.stop();}
 // V130: independent group cleanup and gentle reciprocal masking control.
 function stopGroup130(k){const groups=k==='combat'?['shot','blast','hit','crash','scrape','obstacle','mine','impact','water','deploy','shield','ricochet','nitroOn','nitroOff','brake','hazard','combat','hitIncoming','bulletObstacle','bulletTraffic','trafficCrash','woodCrash','gateCrash','crateBreak','trafficBlast','splashHit','mineHit','oilSlip','iceSlip','electricHit','steamHit','fallingHit','bridgeFall','collapseFall','lavaHit','turretShot','brakeOff']:k==='warning'?['warning','ui132','status132',...[...voices128.keys()].filter(id=>id.startsWith('status133:'))]:[k];for(const id of groups)for(const v of [...(voices128.get(id)||[])])v.stop();}
 function applyEffectMix130(){if(!ctx28)return;const near=k=>(voices128.get(k)||[]).some(v=>v.priority>=2);const important=near('warning')||[...voices128.keys()].some(k=>k.startsWith('status133:')&&near(k)),action=['shot','blast','hit','crash','scrape','obstacle','mine','impact','water','deploy','shield','ricochet','hazard','combat','hitIncoming','bulletObstacle','bulletTraffic','trafficCrash','woodCrash','gateCrash','crateBreak','trafficBlast','splashHit','mineHit','oilSlip','iceSlip','electricHit','steamHit','fallingHit','bridgeFall','collapseFall','lavaHit','turretShot','brakeOff'].some(near);for(const k of ['engine','combat','environment','warning']){if(!buses[k])continue;const strength=gain('ducking');const factor=k==='engine'?1-strength*(important?.46:action?.30:0):k==='environment'?1-strength*(important?.65:action?.46:0):k==='combat'&&important?.92:1;const target=effectGain(k)*factor;if(effectTargets130[k]===target)continue;effectTargets130[k]=target;const g=buses[k].gain;g.cancelScheduledValues?.(ctx28.currentTime);g.setTargetAtTime(target,ctx28.currentTime,target===0?.012:.065);}}
 function resetScene130(){stopVoices128();stopThunder97();clearDucking();if(ctx28){const now=ctx28.currentTime;const zero=g=>{g.cancelScheduledValues?.(now);g.setTargetAtTime(0,now,.012);};if(windGain)zero(windGain.gain);for(const r of Object.values(rooms110)){zero(r.send.gain);zero(r.gate.gain);}}applyEffectMix130();applyMix();}
 function voiceCount128(){return [...voices128.values()].reduce((n,l)=>n+l.length,0);}
 return {stopPlayback138,musicStatus150,connect,destination,tick,values,set,open,buildPreview134,unlock,defaults,duck,stopAll,suspendMusic138,masterChanged,useRockPreset,thunder97,stopThunder97,room110,reserve128,stopVoices128,voiceCount128,resetScene130};
})();
