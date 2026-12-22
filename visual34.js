'use strict';
// V34: local WebGL2 mesh-to-sprite bake, independent of the simulation.
// Top-down orthographic projection, physically separated body panels, glass, and trim.
// No external libraries/network; original Canvas artwork remains available on failure.
const Visual34=(()=>{
 let backend='Canvas 2D', baked=[], error='', marks=[], previous=new Map(), lastPlayer=null,lastElapsed=-1;
 function bake(shapes,palette,forceCPU=false){
  try{
   const surface=document.createElement('canvas');surface.width=384;surface.height=240;
   const gl=forceCPU?null:surface.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true});let program,buffer;if(gl){
   const shader=(type,src)=>{let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
   program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,`#version 300 es
   precision highp float;in vec3 pos;in vec3 normal;in vec3 color;in float gloss;out vec3 n;out vec3 col;out float g;
   void main(){n=normal;col=color;g=gloss;gl_Position=vec4((pos.x+pos.z*.055)/32.,-(pos.y-pos.z*.20)/20.,-.024*pos.z,1.);}`));
   gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`#version 300 es
   precision highp float;in vec3 n;in vec3 col;in float g;out vec4 outColor;
   void main(){vec3 N=normalize(n), L=normalize(vec3(-.42,-.62,.83));float d=max(dot(N,L),0.);float spec=pow(max(dot(N,normalize(L+vec3(0.,0.,1.))),0.),mix(9.,48.,g))*g;float rim=pow(1.-max(N.z,0.),3.)*g;float fill=max(dot(N,normalize(vec3(.65,.45,.35))),0.);vec3 c=col*(.30+.76*d+.15*fill)+vec3(.77,.88,1.)*(spec*.82+rim*.13);outColor=vec4(clamp(c,0.,1.),1.);}`));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);gl.viewport(0,0,surface.width,surface.height);
   buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);for(let [name,count,off] of [['pos',3,0],['normal',3,12],['color',3,24],['gloss',1,36]]){let a=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,count,gl.FLOAT,false,40,off)}}
   let result=[];
   const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255);
   for(let i=0;i<6;i++){
    let verts=[],base=rgb(palette[i]),dark=rgb('#16212b'),glass=rgb('#27485e'),chrome=rgb('#b0d2dc'),white=rgb('#eaffff');
    function tri(a,b,c,col,g=0.2){let u=b.map((x,j)=>x-a[j]),v=c.map((x,j)=>x-a[j]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;n=n.map(x=>x/l);for(let p of [a,b,c])verts.push(...p,...n,...col,g)}
    function ring(poly,z,sx=1,sy=1,dx=0){return poly.map(([x,y])=>[x*sx+dx,y*sy,z])}
    function sides(a,b,col,g){for(let j=0;j<a.length;j++){let k=(j+1)%a.length;tri(a[j],a[k],b[k],col,g);tri(a[j],b[k],b[j],col,g)}}
    function top(a,col,g){let ctr=[a.reduce((s,p)=>s+p[0],0)/a.length,a.reduce((s,p)=>s+p[1],0)/a.length,a[0][2]];for(let j=0;j<a.length;j++)tri(ctr,a[j],a[(j+1)%a.length],col,g)}
    const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
    function box(x,y,w,h,z,ht,col,g=.1){let a=ring(rect(x,y,w,h),z),b=ring(rect(x,y,w,h),z+ht);sides(a,b,col,g);top(b,col,g)}
    // Outline order is counterclockwise in world coordinates. Roof and windows use tapered rings.
    // Exposed suspension connects the Formula wheels to the central chassis.
    if(i===1){for(let xx of [-13,13]){box(xx-1.1,-10.5,2.2,21,1.1,1.0,dark,.2);for(let side of [-1,1]){box(xx-2.5,side*7-1,5,2,2.1,.55,chrome,.38);}}box(20,-5,3.2,10,3.2,1.2,base,.4);}
    let a=ring(shapes[i],1,.97,.94),b=ring(shapes[i],3.8,1,1),shoulder=ring(shapes[i],5.7,.975,.92),c=ring(shapes[i],7,.91,.80);sides(a,b,dark,.1);sides(b,shoulder,base,.56);sides(shoulder,c,base,.72);top(c,base,.6);
    // V60: individual cabin, hood, aero and equipment geometry for each model.
    const cabins=[
     {poly:[[-15,-6],[1,-6],[10,-3],[10,3],[1,6],[-15,6]],height:11.3,scale:.70,shift:-2},
     {poly:[[-13,-4],[-3,-4],[5,-2.4],[5,2.4],[-3,4],[-13,4]],height:9.7,scale:.72,shift:-1},
     {poly:[[-14,-7],[2,-7],[11,-4],[11,4],[2,7],[-14,7]],height:11.8,scale:.74,shift:-2},
     {poly:[[-15,-7],[4,-7],[10,-5],[10,5],[4,7],[-15,7]],height:13.0,scale:.82,shift:-1},
     {poly:[[-12,-5],[2,-5],[11,-2.7],[11,2.7],[2,5],[-12,5]],height:10.0,scale:.63,shift:-2},
     {poly:[[-16,-7],[5,-7],[11,-5],[11,5],[5,7],[-16,7]],height:12.6,scale:.84,shift:-1}];
    let cab=cabins[i],ca=ring(cab.poly,7.15),cb=ring(cab.poly,cab.height,cab.scale,.78,cab.shift);
    // V149: sloped glass has a dark lower gasket and a narrow metallic upper edge.
    // Split the original window surface rather than adding overlapping geometry.
    const glassRing=t=>ca.map((p,j)=>p.map((v,k)=>v+(cb[j][k]-v)*t));
    const lower=glassRing(.12),upper=glassRing(.88);
    sides(ca,lower,dark,.38);sides(lower,upper,glass,.95);sides(upper,cb,i===1?dark:rgb('#7897a6'),.72);top(cb,i===1?glass:base,.77);
    // Window frames, roof rails and reflective glass are actual mesh panels.
    const z=cab.height+.10;
    if(i!==1){box(-8,-.8,9,1.6,z,.13,i===4?chrome:dark,.45);for(let side of [-1,1])box(-9,side*3.2-.35,9,.7,z,.18,dark,.30);}
    else {box(-9,-.55,5,1.1,z,.5,dark,.25);box(-4,-2.1,1.0,4.2,z,.45,chrome,.45);}
    // All add-on dimensions stay inside the existing collision silhouette.
    const vents=i===1?[-1.9,.7]:i===4?[-2.8,1.3]:[-5.0,3.1];
    for(let yy of vents){let w=i===1?1.1:1.6;for(let j=0;j<3;j++)box(12+j*1.9,yy,1.05,w,7.25,.15,dark,.2);}
    for(let side of [-1,1]){let yy=side*(i===1?1.15:i===4?3.2:4.7);box(20,yy-.65,2.8,1.3,6.9,.45,white,.85);box(-22,side*(i===1?5:6)-.75,2.0,1.5,6.8,.50,rgb('#fa5147'),.55);}
    if(i===0||i===2){ // GT: raised wing, rear diffuser, longitudinal hood accents
     for(let yy of [-6,4])box(-22,yy,2,2,6,3.2,dark,.22);box(-24,-9,3.6,18,9.1,.8,i===2?base:dark,.55);
     box(12,-.65,9,1.3,7.2,.12,white,.45);for(let j=0;j<3;j++)box(-22+j*2,-3.6,.75,7.2,7.3,.22,dark);
    }else if(i===1){ // Formula: slim nose, separated wing elements and exposed cockpit
     box(-24,-9,3.5,18,7.3,.8,dark,.3);box(-23.7,-8.5,1.1,17,8.1,.2,chrome,.45);box(19,-2.1,3.2,4.2,7.0,.4,base,.6);
    }else if(i===3){ // Rally: roof intake and skid-protection strips
     box(-5,-2.5,4.4,5,cab.height+.2,.9,dark,.2);box(-4.5,-2,3.2,4,cab.height+1.1,.22,chrome,.35);for(let side of [-1,1])box(-19,side*8-.65,15,1.3,6.6,.4,chrome,.25);
    }else if(i===4){ // Hypercar: split engine cover and two compact aero elements
     for(let side of [-1,1]){box(-23,side*4.3-1.15,6,2.3,7.1,.6,dark,.3);box(-18,side*5-1.4,5.1,2.8,7.2,.25,chrome,.55);}box(13,-.5,10,1,7.2,.12,chrome,.75);
    }else{ // Touring: wide rear deck, roof panel and small lip spoiler
     box(-23,-8,2.5,16,7.2,.9,base,.58);for(let j=0;j<3;j++)box(-20+j*2.4,-4,1.0,8,7.2,.18,dark,.24);box(11,-1,9,2,7.2,.1,chrome,.35);
    }
    let sprite=document.createElement('canvas');sprite.width=surface.width;sprite.height=surface.height;let ctx=sprite.getContext('2d');if(gl){gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,verts.length/10);gl.finish();if(gl.getError()!==gl.NO_ERROR)throw Error('mesh draw failed');
    ctx.drawImage(surface,0,0);}else{const triangles=[];for(let k=0;k<verts.length;k+=30){let ps=[0,10,20].map(j=>verts.slice(k+j,k+j+3));let n=verts.slice(k+3,k+6),col=verts.slice(k+6,k+9),g=verts[k+9];let d=Math.max(0,(n[0]*-.42+n[1]*-.62+n[2]*.83)/Math.hypot(.42,.62,.83)),spec=Math.pow(Math.max(0,(n[0]*-.42+n[1]*-.62+n[2]*1.83)/Math.hypot(.42,.62,1.83)),9+39*g)*g*.82+Math.pow(1-Math.max(n[2],0),3)*g*.13;let bounce=Math.max(0,(n[0]*.65+n[1]*.45+n[2]*.35)/Math.hypot(.65,.45,.35));let fill='rgb('+col.map((v,j)=>Math.round(255*Math.min(1,v*(.30+.76*d+.15*bounce)+[.77,.88,1][j]*spec))).join(',')+')';triangles.push({ps,fill,z:ps.reduce((sum,p)=>sum+p[2],0)/3})}triangles.sort((a,b)=>a.z-b.z);ctx.translate(192,120);ctx.scale(6,6);for(let {ps,fill} of triangles){ctx.beginPath();for(let j=0;j<3;j++){let [x,y,z]=ps[j],px=x+z*.055,py=y-z*.20;if(j===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)}ctx.closePath();ctx.fillStyle=fill;ctx.strokeStyle=fill;ctx.lineWidth=.07;ctx.stroke();ctx.fill()}ctx.setTransform(1,0,0,1,0,0)}if(!ctx.getImageData(192,120,1,1).data[3])throw Error('empty mesh');result.push(sprite);
   }
   if(gl){gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.getExtension('WEBGL_lose_context')?.loseContext()}baked=result;backend=gl?'WebGL2 mesh sprites':'CPU mesh sprites';if(!gl)error='WebGL2 unavailable; CPU mesh fallback';return result;
  }catch(e){const reason=String(e.message||e);if(!forceCPU){const fallback=bake(shapes,palette,true);if(fallback){error=reason+"; CPU mesh fallback";return fallback;}}error=reason;return null}
 }
 // V57: paired, distance-sampled contact patches. No random disconnected dashes.
 function step(dt){
  if(state!=='race'||count>0||player!==lastPlayer||elapsed<lastElapsed){if(player!==lastPlayer||elapsed<lastElapsed||state==='menu'){marks=[];previous.clear()}lastPlayer=player;lastElapsed=elapsed;return}lastElapsed=elapsed;
  const surface89=Weather28.info(elapsed),snow=activeLayout==='snow'||weather27==='snow'||surface89.snow>.25,wet=surface89.wet>.18||['rain','heavyRain','storm'].includes(weather27),dust=['canyon','volcano'].includes(activeLayout)||weather27==='dust'||surface89.dust>.25;
  for(const c of cars){
   if(c.dead>0||c.finished||c.v<65||(c.air106||0)>.08){previous.delete(c.id);continue;}
   const slip=Math.abs(c.slip45||0),turn=Math.abs(c.turn||0),braking=Math.max(0,-(c.load46||0));
   const intensity=Math.max(slip*6.5,turn*Math.min(1.4,(c.v/205)**2)*.72,braking*.85);
   if(intensity<.25){previous.delete(c.id);continue;}
   const kind=snow?'snow':wet?'wet':dust?'dust':'dry',n=previous.get(c.id),pos={x:c.x,y:c.y,a:c.a,kind,at:elapsed};
   if(!n||n.kind!==kind||elapsed-n.at>.15||Math.hypot(c.x-n.x,c.y-n.y)>25||Math.abs(wrap(c.a-n.a))>.50){previous.set(c.id,pos);continue;}
   if(Math.hypot(c.x-n.x,c.y-n.y)<5)continue;
   previous.set(c.id,pos);
   const wide=c.model===3||c.model===5?1.08:1;
   for(const side of [-1,1]){const p=o=>[o.x-Math.cos(o.a)*13*CAR_SCALE41-Math.sin(o.a)*side*10.4*CAR_SCALE41*wide,o.y-Math.sin(o.a)*13*CAR_SCALE41+Math.cos(o.a)*side*10.4*CAR_SCALE41*wide];marks.push({a:p(n),b:p(c),at:elapsed,kind,alpha:Math.min(.48,.12+intensity*.28)});}
  }
  while(marks.length>360||marks.length&&elapsed-marks[0].at>6)marks.shift();
 }
 // V88: layered contact tracks, grouped by material and quantized opacity.
 // One stroke per group avoids repeated blending at adjoining endpoints; low quality keeps both tracks.
 const trackMaterial88={dry:{base:'#14212b',width:3.8,detail:'#08151e',detailWidth:1.1,detailAlpha:.38},wet:{base:'#152f40',width:4.4,detail:'#adc7d0',detailWidth:1.2,detailAlpha:.32},snow:{base:'#91b3c8',width:5.8,detail:'#eff8ff',detailWidth:1.4,detailAlpha:.65},dust:{base:'#71513d',width:5.2,detail:'#d6b18a',detailWidth:1.4,detailAlpha:.48}};
 function drawMarks(c,low){
  if(!marks.length)return;
  const bins=low?6:12,groups=new Map();
  for(const m of marks){const fade=clamp(1-(elapsed-m.at)/6,0,1),level=Math.round(clamp(m.alpha*fade,0,1)*bins*2);if(!level)continue;
   const key=m.kind+':'+level;let g=groups.get(key);if(!g){g={kind:m.kind,alpha:level/(bins*2),segments:[]};groups.set(key,g);}g.segments.push(m);
  }
  const sorted=[...groups.values()].sort((a,b)=>a.alpha-b.alpha);
  c.save();const inherited=c.globalAlpha;c.lineCap='round';c.lineJoin='round';
  for(const g of sorted){const mat=trackMaterial88[g.kind];c.beginPath();for(const m of g.segments){c.moveTo(m.a[0],m.a[1]);c.lineTo(m.b[0],m.b[1]);}c.globalAlpha=inherited*g.alpha;c.strokeStyle=mat.base;c.lineWidth=mat.width;c.stroke();
   if(!low){c.globalAlpha=inherited*g.alpha*mat.detailAlpha;c.strokeStyle=mat.detail;c.lineWidth=mat.detailWidth;c.stroke();}
  }c.restore();
 }

 // V83: labels remain attached to the interpolated car, and split to opposite sides when close.
 function markerLayout83(list,d,w,h){
  const margin=21*d,top=13*d,bottom=h-13*d;
  const out=list.map(p=>({...p,lx:clamp(p.x,margin,Math.max(margin,w-margin)),ly:clamp(p.y-p.r-13*d,top,Math.max(top,bottom))}));
  if(out.length===2){const [a,b]=out;if(Math.abs(a.lx-b.lx)<47*d&&Math.abs(a.ly-b.ly)<20*d){
   // Fixed player ordering prevents labels swapping sides from frame to frame.
   const mid=(a.x+b.x)/2,lo=margin,hi=Math.max(lo,w-margin),span=Math.min(52*d,hi-lo),left=clamp(mid-span/2,lo,Math.max(lo,hi-span));
   a.lx=left;b.lx=left+span;
   // Tiny viewports cannot fit the labels horizontally; use two vertical rows instead.
   if(span<45*d){a.ly=clamp(a.ly-13*d,top,Math.max(top,bottom));b.ly=clamp(b.ly+13*d,top,Math.max(top,bottom));}
  }}return out;
 }
 function markers(c,alpha){if(state==='menu')return;let v=view30,d=displayDpr143();const players=[];
  for(let a of [player,duo24?player2:null]){if(!a||a.dead>0||a.finished)continue;const pose=racePose69(a,alpha);players.push({x:pose.x*v.scale+v.dx,y:pose.y*v.scale+v.dy,r:Math.max(10*d,35*v.scale),co:a===player?'#fff0a6':'#83eaff',text:duo24?(a===player?'P1':'P2'):demo?'AI':(document.documentElement.lang==='vi'?'BẠN':'YOU')});}
  c.save();c.setTransform(1,0,0,1,0,0);c.lineCap='round';c.textAlign='center';c.textBaseline='middle';c.font=`bold ${11*d}px system-ui`;
  for(const p of markerLayout83(players,d,canvas.width,canvas.height)){
   const {x,y,r,co,lx,ly,text}=p;c.lineWidth=3.2*d;c.strokeStyle='#081925';c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.lineWidth=1.5*d;c.strokeStyle=co;c.stroke();
   const dx=lx-x,dy=ly-y,dist=Math.hypot(dx,dy)||1,ax=x+dx/dist*r,ay=y+dy/dist*r;const endY=ly+Math.sign(y-ly)*8*d;
   if(dist>r+5*d){c.beginPath();c.moveTo(ax,ay);c.lineTo(lx,endY);c.lineWidth=3*d;c.strokeStyle='#081925';c.stroke();c.lineWidth=1.2*d;c.strokeStyle=co;c.stroke();}
   const half=(text.length>2?15:12)*d;c.fillStyle='#081925e8';c.beginPath();c.roundRect(lx-half,ly-8*d,half*2,16*d,5*d);c.fill();c.strokeStyle=co;c.lineWidth=.9*d;c.stroke();c.fillStyle=co;c.fillText(text,lx,ly+.25*d);
  }c.restore();}
 return {bake,step,drawMarks,markers,markerLayout83,info:()=>({backend,error,sprites:baked.length,marks:marks.length})};
})();
