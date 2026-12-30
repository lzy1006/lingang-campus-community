const compactDevice=innerWidth<800||(navigator.maxTouchPoints>0&&innerWidth<1100)
async function checkpoint(stage,announce){
 if(announce)document.querySelector('#preparing p').textContent=stage+' · 暂为静态预览'
 if(announce||performance.now()-(checkpoint.last||0)>50){
  await new Promise(done=>setTimeout(done,announce?12:0))
  checkpoint.last=performance.now()
 }
}
const el=id=>document.getElementById(id),kRad=pi/180;
const icons={
 tree:'M11 3 5 12h3l-5 6h16l-5-6h3L11 3ZM11 18v4M19 8l3 6h-2M3 22h18',
 pan:'M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4m12-8 4 4-4 4',
 orbit:'M9 5a8 8 0 1 1-4 5M3 4v6h6M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
 school:'M3 20h18M5 20V5h12v15M17 10h4v10M9 9h1m3 0h.5M9 13h1m3 0h.5M9 20v-3h4v3',
 lake:'M12 3v11H4L12 3zm3 4 5 7h-5zM3 17q2 2 4 0t5 0 5 0 4 0M5 21q2-2 4 0t5 0 5 0',
 gate:'M6 20l-2-16m14 16 2-16M2 14q6 0 9-4m2 0q4 4 9 4M2 20h20M5 6l5 5m9-5-5 5',
 tower:'M8 9h8l2 12H6L8 9zm-1 0h10M9 9V5h6v4M8 5l4-3 4 3M3 7h2m14 0h2M8 13h8M7 17h10',
 book:'M12 6q-4-3-10-1v14q5-2 10 1 5-3 10-1V5q-6-2-10 1v14',
 sport:'M9 5h6a7 7 0 0 1 0 14H9A7 7 0 1 1 9 5zM9 9h6a3 3 0 0 1 0 6H9a3 3 0 1 1 0-6z',
 pin:'M12 22s8-8.2 8-13A8 8 0 1 0 4 9c0 4.8 8 13 8 13zM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
 filter:'m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',
 hide:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zm14 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 reset:'M4 11a8 8 0 1 1 1.73 6M4 5v6h6',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 help:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 11v6m0-10v.5'
};
const svg=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg>';
function button(parent,icon,text,title,fn,cls=''){
 let b=document.createElement('button');b.title=title;b.setAttribute('aria-label',title);b.innerHTML=(icon?svg(icon):'')+text;b.className=cls;b.onclick=fn;parent.appendChild(b);return b
}

const places=[
 ['全校鸟瞰','map',630,0,303,-3,48,1810],
 ['中远图书馆','school',661,11,311,12.5,19,295],
 ['智慧湖','lake',658,10,268,160,6.5,181],
 ['1 号门','gate',660,7.7,834,-1,1.2,64],
 ['教学区','book',928,9,82,-34,30,357],
 ['月牙湖','tower',193,8,53,62,27,251],
 ['体育场馆','sport',188,6,640,28,36,432],
 ['65 / 66 号楼','school',542,26,-393,-12,18,170],
 ['第四教学区','book',892,15,-101,-31,29,231],
 ['校园周边','map',580,0,86,-4,52,3220],
 ['海洋大学','school',708,0,-1028,-8,47,1120],
 ['新楼同框','tower',706,24,-248,-36,16,512]
];
let quality=compactDevice?2:0,focus=0,view,anim=null,dirty=true,active=false,lastAct=0,rendered=0,ready=false,labels=false;
const nav=places.map(([text,icon],i)=>button(el('nav'),icon,text,i<10?text+'（'+((i+1)%10)+'）':text,()=>{if(el('drawer').open)el('drawer').close();go(i)}));
function preset(i){
 let [,,x,y,z,a,t,r]=places[i];
 const ar=innerWidth/innerHeight;
 if(!i){
  const portrait=clamp((1.08-ar)/.62,0,1)
  return [630,0,239-44*portrait,-3*kRad,(48+10*portrait)*kRad,Math.min(4460,Math.max(1935,1755/ar))]
 }

r*=Math.max(1,(i===0?1.18:1.32)/ar);if(!i&&innerHeight<720)r*=1.09;if(!i&&innerWidth<=980)r*=1.09;
 if(i===9)r=3220*Math.max(1,1.26/ar);
 return [x,y,z,a*kRad,t*kRad,Math.min(r,4460)]
}
function basis(v){
 let [x,y,z,a,t,r]=v;t=Math.max(t,Math.asin(clamp((1.7-y)/r,-1,1)));let back=[S(a)*C(t),S(t),C(a)*C(t)],right=[C(a),0,-S(a)],up=cross(back,right);
 let f=filmLens|| ([132,133,134,135].includes(chosen)?[2.315,2.438,2.761,1.831][chosen-132]*Math.min(1,innerWidth/(innerHeight*1.56)):[11,21,22].includes(chosen)?(chosen===11?.74:1.24)*Math.min(1,innerWidth/(innerHeight*1.16)):[128,129,130].includes(chosen)?(chosen===129?1.931:1.774)*Math.min(1,innerWidth/(innerHeight*1.16)):chosen===49?1.52*Math.min(1,innerWidth/(innerHeight*1.16)):chosen!==-1?2.355*Math.min(1,innerWidth/(innerHeight*1.16)):2.355);if(!filmLens){
  const newLens=({72:1.891,96:2.248,115:1.941,120:1.876,136:2.115,137:1.958,138:1.983,139:1.897,140:1.882,141:1.876,142:2.12,143:2.15,144:1.867,145:1.678,146:1.925,147:1.692,148:2.151,149:1.684,152:1.806,153:1.628,154:1.783})[chosen];
  const squareLens=({75:[2.006,1.43],84:[2.35,1.12],128:[2.242,1.187],146:[1.943,1.489],155:[1.212,1.482],156:[3.368,1.364],157:[2.804,1.342],158:[2.32,1.296],159:[2.063,1.08],160:[2.391,1.087]})[chosen];
  if(squareLens)f=squareLens[0]*Math.min(1,innerWidth/(innerHeight*squareLens[1]));
  else if(chosen===150||chosen===151){
   const narrow=innerWidth<=650;
   f=narrow?(chosen===150?1.56:1.865)*clamp((innerHeight-335)/429,.705,1):(chosen===150?2.212:2.332)*clamp((innerHeight-49)/583,.738,1);
  }
  else if(newLens)f=newLens*Math.min(1,innerWidth/(innerHeight*1.59));
  else if(stroll&&stroll.id>=17)f=1.845*Math.min(1,innerWidth/(innerHeight*.999))
 }
 if(!filmLens&&anim?.stepEye)f=anim.stepLens*Math.pow(f/anim.stepLens,anim.stepMix);
 let proj=[f*innerHeight/innerWidth,f];
 const eye=plus([x,y,z],mul(back,r));
 if(!filmLens&&isTerrain(eye[0],eye[2]))eye[1]=Math.max(eye[1],1.7+relief(eye[0],eye[2]));
 return {eye,right,up,back,proj}
}
function mark(i){
 endWalk();
 chosen=-1;el('current').hidden=true;focus=i;nav.forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',String(i===j))})
}
function wake(){dirty=true;lastAct=performance.now();el('tip').style.opacity=0}
function to(v,duration=640){
 duration=Math.min(duration,650);
 endWalk();
 let a=view.slice();a[3]+=Math.round((v[3]-a[3])/TAU)*TAU;
 anim={a,b:v,start:performance.now(),duration:matchMedia('(prefers-reduced-motion: reduce)').matches?1:duration};wake()
}
function go(i){releaseInputs();mark(i);to(preset(i))}

function nearest(v){
 const [x,y,z,a,t]=v;
 if(x<582||x>730||z<268||z>369||y>41)return 14;
 let u=S(a)*C(t),w=C(a)*C(t);
 let limit=Math.min((u>0?733-x:x-579)/Math.max(.0001,Math.abs(u)),(w>0?372-z:z-265)/Math.max(.0001,Math.abs(w)),(43-y)/S(t));
 return Math.max(14,limit+5)
}
function magnify(f){let v=view.slice();v[5]=clamp(v[5]*f,nearest(v),4650);to(v,230)}
function resize(){
 const cap=[2020000,3700000,865000][quality],d=Math.min(quality===1?2:1.35,Math.sqrt(cap/(innerWidth*innerHeight)),Math.max(1,devicePixelRatio));
 screen.width=Math.round(innerWidth*d);screen.height=Math.round(innerHeight*d);dirty=true
}
let tools=el('tools'),zoom=el('zoom');
let qbtn=button(tools,'filter',compactDevice?'流畅':'自动','切换画质',()=>{quality=(quality+1)%3;qbtn.innerHTML=svg('filter')+['自动','高清','流畅'][quality];resize();wake()},'glass');
let pin=button(tools,'pin','','地标标注',()=>{labels=!labels;pin.setAttribute('aria-pressed',String(labels));wake()},'glass');
function clean(){document.body.classList.toggle('clean');wake();revive()}
button(tools,'hide','','隐藏界面（H）',clean,'glass');
button(tools,'expand','','切换全屏',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{clean()}},'glass');
el('back').innerHTML=svg('hide');el('back').onclick=clean;
const north=button(zoom,null,'<span>N</span><svg viewBox="0 0 30 30"><path fill="#f1a080" d="M15 1L8 15H22Z"/><path fill="#e7f7f1" d="M15 29L8 15H22Z"/></svg>','朝向近似真北',()=>{let v=view.slice();v[3]=-northAngle;to(v,540)},'glass');north.id='compass';
let group=document.createElement('div');group.className='glass';zoom.appendChild(group);
button(group,'plus','','放大',()=>magnify(.73));group.appendChild(document.createElement('hr'));
button(group,'minus','','缩小',()=>magnify(1.37));group.appendChild(document.createElement('hr'));
button(group,'reset','','复位（R）',()=>go(0));
el('info').innerHTML=svg('help')+'<span>操作与精度</span>';el('info').title='操作与精度';el('info').onclick=()=>el('about').showModal();el('ok').onclick=()=>el('about').close();
const pins=places.map(([text],i)=>button(el('tags'),null,text,text,()=>go(i)));
const guidePins=initGuide();
function overlay(){
 let mapdir=el('mapdir');
 let locate=chosen===36||chosen===43;
 mapdir.classList.toggle('show',locate&&Math.abs(view[3]+(chosen===36?northAngle:0))<.001&&view[4]>1.568&&Math.abs(view[0]-1067)<1&&Math.abs(view[2]+303)<1);
 if(mapdir.classList.contains('show')){
 let scale=basis(view).proj[1]*innerHeight/(view[5]*2),a=view[3],used=[];
 [...mapdir.children].forEach((b,i)=>{
 const [x,z]=[[1087,-261],[1000,-269],[1113,-103],[1203,-174],[1144,-486],[1064,-476],[0,0]][i];
 const X=innerWidth*.5+((x-1067)*C(a)-(z+303)*S(a))*scale;
 const Z=innerHeight*.5+((x-1067)*S(a)+(z+303)*C(a))*scale;
 const caption=i===6;
 b.style.display=(caption?innerWidth<590:Z<97||Z>innerHeight-105||X<62||X>innerWidth-62||used.some(([u,v])=>Math.abs(X-u)<92&&Math.abs(Z-v)<30))?'none':'block';
 if(b.style.display==='block')used.push([X,Z]);
 b.style.left=caption?'78%':X+'px';b.style.top=caption?'20%':Z+'px';
 if(caption)b.textContent=chosen===36?'↑ 北':'校图同向　↗ 北';
 })
 }
 north.lastElementChild.style.transform='rotate('+(view[3]+northAngle)+'rad)';
 el('credits').hidden=!(view[5]>1200||view[0]<30||view[0]>1230||view[2]<-525||view[2]>885);el('tags').hidden=!labels;if(!labels)return;
 let {eye,right,back,up,proj}=basis(view),shown=[];
 pins.forEach((b,i)=>{
 b.style.display='none';if(!i||i===9||i===11||i===focus&&view[5]<500)return;
 let p=[[0,0,0],[661,49,308],[663,2,198],[660,27,835],[917,34,134],[218,37,-17],[221,22,622],[542,63,-393],[895,47,-102],null,[740,42,-1138],null][i],d=sub(p,eye),w=-dot(d,back);
 if(w<10||w>view[5]*1.85)return;
 let x=(1+dot(d,right)*proj[0]/w)*innerWidth*.5,y=(1-dot(d,up)*proj[1]/w)*innerHeight*.5-19;
 if(x<61||x>innerWidth-70||y<104||y>innerHeight-(innerWidth<=980?155:107)||shown.some(([u,v])=>Math.abs(x-u)<110&&Math.abs(y-v)<44))return;
 shown.push([x,y]);b.style.left=x+'px';b.style.top=y+'px';b.style.display='flex'
 })
 guidePins({eye,right,back,up,proj},shown)
}
function frame(now){
 if(points.size===2)flushOrbit();
 walkFrame(now);
 if(anim){
 let {a,b,start,duration}=anim,t=clamp((now-start)/duration,0,1),f=t*t*(3-2*t);
 view=a.map((x,j)=>x+(b[j]-x)*f);
 if(anim.stepEye){
  const r=view[5],a=view[3],t=view[4],eye=anim.stepEye;
  view[0]=eye[0]-S(a)*C(t)*r;view[1]=eye[1]-S(t)*r;view[2]=eye[2]-C(a)*C(t)*r;
  anim.stepMix=f
 }else if(duration>600){let lift=S(t*pi)*Math.hypot(a[0]-b[0],a[2]-b[2]);view[5]+=lift*.46;view[4]+=Math.min(.22,lift*.0016)}
 if(t>=1)anim=null;dirty=true
 }
 let moving=!!stroll?.play||!!anim||active||now-lastAct<100;
 if(dirty||moving!==frame.prev){
 draw(view,moving);overlay();rendered++;dirty=false;frame.prev=moving;
 }
 if(anim||moving)requestAnimationFrame(frame);else pending=false
}
let pending=false;
function schedule(){if(ready&&!pending){pending=true;requestAnimationFrame(frame)}}
const points=new Map();let dragPan=true,mode='pan';
const modes=['pan','orbit'].map((key,i)=>button(el('mode'),key,['平移','旋转'][i],i?'旋转模式':'平移模式',()=>setMode(key)));
function releaseInputs(){
 for(let id of points.keys())if(screen.hasPointerCapture(id))screen.releasePointerCapture(id);
 if(points.size===2)touchOrbit=null;points.clear();active=false
}
function setMode(m){
 if(ready)endWalk();
 releaseInputs();mode=m;
 modes.forEach((b,i)=>b.setAttribute('aria-pressed',String((i===0)===(m==='pan'))));
 document.body.classList.toggle('spin',m==='orbit');
 el('tip').textContent=m==='pan'?'按住拖动平移　·　右键旋转　·　滚轮缩放':'按住拖动旋转　·　右键平移　·　滚轮缩放';
 el('tip').style.opacity=1;clearTimeout(setMode.timer);setMode.timer=setTimeout(()=>el('tip').style.opacity=0,4300);
}
setMode('pan');
window.addEventListener('blur',()=>{releaseInputs();schedule()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){releaseInputs();pauseWalk()}else{dirty=true;schedule()}});
function pan(dx,dy){
 const a=view[3],s=2*view[5]/(innerHeight*basis(view).proj[1]),v=dy/Math.max(.34,S(view[4]));
 view[0]=clamp(view[0]-s*(dx*C(a)+v*S(a)),-820,2200);view[2]=clamp(view[2]-s*(-dx*S(a)+v*C(a)),-1590,1620)
}
function zoomBy(f){view[5]=clamp(view[5]*f,nearest(view),4650)}
// 按钮和方向键移动观察范围。向左看时，原先的地物会向右移。
// pan 使用画布被拖动的方向，手势继续直接跟随手指。
const cameraSteps={left:[1,0],right:[-1,0],up:[0,1],down:[0,-1]}
function stepCamera(direction,pixels){
 const step=cameraSteps[direction]
 if(!step||stroll)return
 anim=null
 pan(pixels*step[0],pixels*step[1])
 wake()
}
// 单指拖动、捏合、扭转与滚轮缩放共用地面落点。
function groundAt(x,y){
 const {eye,right,up,back,proj}=basis(view)
 const ray=plus(plus(mul(right,(2*x/innerWidth-1)/proj[0]),mul(up,(1-2*y/innerHeight)/proj[1])),mul(back,-1))
 if(ray[1]>-.072||eye[1]<=view[1])return null
 return plus(eye,mul(ray,(view[1]-eye[1])/ray[1]))
}
function holdGround(before,x,y,dx,dy){
 const after=groundAt(x,y)
 if(!after||!before){pan(dx,dy);return}
 view[0]=clamp(view[0]+before[0]-after[0],-820,2200)
 view[2]=clamp(view[2]+before[2]-after[2],-1590,1620)
}
// 用同一帧的两个触点计算镜头，避免先收到一根手指的事件时误判为缩放或旋转。
let touchOrbit=null
function pairSample(){
 const [[ax,ay],[bx,by]]=points.values()
 return {x:(ax+bx)/2,y:(ay+by)/2,u:bx-ax,v:by-ay,len:Math.hypot(bx-ax,by-ay)}
}
function orbitFloor(v){
 // 与 basis 的相机最低高度一致，触底后反向滑动即可升起。
 return Math.asin(clamp((1.7-v[1])/v[5],-1,1))
}
function beginOrbit(){
 const start=pairSample()
 const anchor=groundAt(start.x,start.y)
 // 视线接近地平线时，几乎平行的射线会落到远处。近景改用画面中心。
 const near=anchor&&Math.hypot(anchor[0]-view[0],anchor[2]-view[2])<view[5]*1.6
 touchOrbit={
  start,last:start,base:view.slice(),anchor:near?anchor:null,twist:0,
  pitch:stroll?stroll.tilt:Math.max(view[4],orbitFloor(view)),travel:0,
  gain:clamp(2/Math.min(innerWidth,innerHeight),.0034,.0072),
  walk:stroll,heading:stroll?.angle,pending:false
 }
}
// 消除小幅手抖，越过缓冲区后恢复完整的拖动、捏合和扭转比例。
function orbitSignal(d,noise){
 return d*clamp((Math.abs(d)-noise)/(2*noise),0,1)
}
function flushOrbit(){
 const o=touchOrbit
 if(!o?.pending||points.size!==2||o.walk!==stroll)return
 o.pending=false
 const cur=pairSample(),{start,last,base}=o
 // 触点交叉时不追踪不可靠的方位角，重新分开后从当前位置衔接。
 if(Math.min(cur.len,start.len)<16){beginOrbit();return}
 o.twist+=Math.atan2(last.u*cur.v-last.v*cur.u,last.u*cur.u+last.v*cur.v)
 o.last=cur
 const dx=cur.x-start.x,dy=cur.y-start.y,du=(cur.u-start.u)/2,dv=(cur.v-start.v)/2
 const both=Math.min(Math.hypot(dx+du,dy+dv),Math.hypot(dx-du,dy-dv))
 const drift=clamp(Math.hypot(du,dv)*.16,4,16)
 // 一指固定进行捏合时不抬高镜头。双指斜向拖动则同时绕两条轴转动。
 const slide=clamp((both-2)/6,0,1)
 const x=slide*orbitSignal(dx,Math.max(drift,Math.min(12,.08*Math.abs(dy))))
 const y=slide*orbitSignal(dy,Math.max(drift,Math.min(12,.08*Math.abs(dx))))
 const rise=(o.travel-y)*o.gain
 o.travel=y
 if(stroll){
  // 路线上的视点固定在行人所在位置，只改变观察方向。
  stroll.angle=o.heading+x*.005
  stroll.tilt=o.pitch=clamp(o.pitch+rise,-.99,.64)
  moveFeet()
  return
 }
 // 长距离同向滑动常伴有少量指距、夹角变化。只在平行滑动时适度放宽容差。
 const slack=clamp(Math.hypot(x,y)*.065,2.5,8)
 const spin=orbitSignal(o.twist,Math.min(.085,slack/start.len))
 const pinch=orbitSignal(cur.len-start.len,slack)
 view=base.slice()
 view[3]+=spin
 // 少数近景预设本身就在普通缩放下限内，竖滑时应保留原有距离。
 const limit=nearest(view)
 view[5]=clamp(base[5]*start.len/(start.len+pinch),limit===14?Math.min(14,base[5]):limit,4650)
 // 只对缩放和扭转使用落点补偿。双指平行移动始终围绕当前目标。
 if(o.anchor&&(spin||pinch))holdGround(o.anchor,start.x,start.y,0,0)
 view[3]-=x*o.gain*1.4
 view[4]=o.pitch=clamp(o.pitch+rise,orbitFloor(view),Math.PI/2)
 const bound=nearest(view)
 if(bound>14)view[5]=Math.max(view[5],bound)
}
screen.oncontextmenu=ev=>ev.preventDefault()
screen.onpointerdown=ev=>{
 if(!ready||points.size>=2||ev.pointerType==='mouse'&&![0,2].includes(ev.button))return
 anim=null
 if(stroll)pauseWalk()
 try{screen.setPointerCapture(ev.pointerId)}catch{return}
 if(!points.size)dragPan=ev.pointerType!=='mouse'||ev.button!==2
 active=true;points.set(ev.pointerId,[ev.clientX,ev.clientY])
 if(points.size===2)beginOrbit()
 screen.focus({preventScroll:true});wake();schedule()
}
screen.onpointermove=ev=>{
 const prev=points.get(ev.pointerId)
 if(!prev)return
 const [x,y]=prev,nx=ev.clientX,ny=ev.clientY,dx=nx-x,dy=ny-y
 points.set(ev.pointerId,[nx,ny])
 if(points.size===2){
  touchOrbit.pending=true
 }else if(stroll){
  stroll.angle+=dx*.005;stroll.tilt=clamp(stroll.tilt-dy*.0042,-.99,.64);moveFeet()
 }else{
  if(dragPan)holdGround(groundAt(x,y),nx,ny,dx,dy)
  else{view[3]-=dx*.005;view[4]=clamp(view[4]+dy*.0045,-.32,1.53)}
  const bound=nearest(view)
  if(bound>14)view[5]=Math.max(view[5],bound)
 }
 wake();schedule()
}
screen.onpointerup=screen.onpointercancel=screen.onlostpointercapture=ev=>{
 if(!points.has(ev.pointerId))return
 if(ev.type==='pointerup')flushOrbit()
 touchOrbit=null
 points.delete(ev.pointerId);active=points.size>0;wake();schedule()
}
screen.addEventListener('wheel',ev=>{
 if(!ready)return
 ev.preventDefault();anim=null
 if(stroll){walkStep(-ev.deltaY*.034,ev.deltaX*.002);return}
 if(!ev.ctrlKey&&(Math.abs(ev.deltaX)>Math.abs(ev.deltaY)*.58||ev.shiftKey)){
  pan(-(ev.deltaX||ev.deltaY)*(ev.deltaMode===1?24:1.32),0)
 }else{
  const ref=groundAt(ev.clientX,ev.clientY)
  zoomBy(Math.exp(clamp(ev.deltaY*(ev.ctrlKey?.009:ev.deltaMode===1?.033:.0014),-.5,.5)))
  holdGround(ref,ev.clientX,ev.clientY,0,0)
 }
 wake();schedule()
},{passive:false})

screen.ondblclick=e=>{
 let {eye,right,up,back,proj}=basis(view),ray=plus(plus(mul(right,(2*e.clientX/innerWidth-1)/proj[0]),mul(up,(1-2*e.clientY/innerHeight)/proj[1])),mul(back,-1));
 if(ray[1]>=-.006)return;let p=plus(eye,mul(ray,-eye[1]/ray[1]));
 if(p[0]<-820||p[0]>2200||p[2]<-1590||p[2]>1620)return;
 let v=view.slice();v[0]=p[0];v[1]=4;v[2]=p[2];v[5]=Math.max(32,nearest(v),v[5]*.58);to(v,560)
};
let idleTimer;
function revive(){document.body.classList.remove('idle');clearTimeout(idleTimer);idleTimer=setTimeout(()=>document.body.classList.add('idle'),1450)}
window.addEventListener('pointermove',()=>{if(document.body.classList.contains('clean'))revive()});
window.onkeydown=e=>{
 if(document.querySelector('.visitSheet[open]')||document.body.classList.contains('album-open'))return;
 if(!ready||el('drawer').open||el('about').open)return;
 const k=e.key.toLowerCase();
 if(k==='w'&&!e.repeat){trackBtn.click();return}
 if(stroll){
 if(e.target===trackSel&&k.startsWith('arrow'))return;
 if(k==='escape'){endWalk();return}
 if(k===' '){e.preventDefault();if(!e.repeat)trackPlay.click();return}
 if(k.startsWith('arrow')){e.preventDefault();walkStep(({arrowup:3,arrowdown:-3})[k]||0,({arrowleft:.11,arrowright:-.11})[k]||0);return}
 }
 if(/^[0-9]$/.test(k))go(k==='0'?9:+k-1);
 if(k===' '&&e.target===screen)e.preventDefault()
 if(k==='r')go(0);if(k==='h'||k==='escape'&&document.body.classList.contains('clean'))clean();
 if(k==='+'||k==='=')magnify(.8);if(k==='-')magnify(1.25);
 if(k.startsWith('arrow')){e.preventDefault();stepCamera(k.slice(5),30)}
 schedule()
};
document.addEventListener('click',schedule);window.onresize=()=>{resize();if(ready&&window.campusBridge?.atHome())window.campusBridge.overview();schedule()};
screen.addEventListener('webglcontextlost',e=>{e.preventDefault();window.campusFailed(new Error('图形设备暂停'))});

if(navigator.maxTouchPoints>0&&innerWidth<820)el('tip').textContent='单指平移　·　双指俯仰、旋转与缩放';
let filmLens=0;
if(location.hash==='#verify'){window.bridgeProbe=p=>bridgeLevel(p);window.landProbe=relief;}
if(location.hash==='#film')window.take=([x,y,z,X,Y,Z,f,light,time],W,H)=>{
 if(screen.width!==W||screen.height!==H){screen.width=W;screen.height=H}
 boards=false;quality=1;night=light<0;evening=night?0:light;moment=time;filmLens=f;
 let r=Math.hypot(x-X,y-Y,z-Z);let v=[X,Y,Z,Math.atan2(x-X,z-Z),Math.asin((y-Y)/r),r];
 draw(v);return screen
};
const started=performance.now();
requestAnimationFrame(()=>requestAnimationFrame(async()=>{
 try{

 resize();grounds();await checkpoint("正在铺设校园道路",true);seed=1730618948;campus();await checkpoint("正在铺设校园道路",false);hill();await checkpoint("正在铺设校园道路",false);seed=3439525588;library();await checkpoint("正在铺设校园道路",false);seed=2609591682;gate();await checkpoint("正在搭建教学楼",true);seed=1766149435;marine();await checkpoint("正在搭建教学楼",false);
 seed=134969189;signs();await checkpoint("正在搭建教学楼",false);surroundings();await checkpoint("正在搭建教学楼",false);seed=2117581625;lanesAroundBuildings();await checkpoint("正在绘制校园水岸",true);seed=1951238651;roadscape();await checkpoint("正在绘制校园水岸",false);seed=3064373315;grove();await checkpoint("正在绘制校园水岸",false);
 seed=3477014019;edges();await checkpoint("正在绘制校园水岸",false);seed=3584716385;regionalTrees();await checkpoint("正在补充周边街景",true);seed=1721744491;lightRoads();await checkpoint("正在补充周边街景",false);portalDetail();await checkpoint("正在补充周边街景",false);marketSix();await checkpoint("正在补充周边街景",false);seed=4118815983;
 lanesSix();await checkpoint("正在布置树木和路灯",true);memoriesSix();await checkpoint("正在布置树木和路灯",false);gateStreets();await checkpoint("正在布置树木和路灯",false);wenZhi();await checkpoint("正在布置树木和路灯",false);gatePools();await checkpoint("正在核对校门与公寓",true);coastalGarden();await checkpoint("正在核对校门与公寓",false);seed=393687;rideDistrict();await checkpoint("正在核对校门与公寓",false);seed=4118815983;
 prepare();view=preset(0);mark(0);ready=true;lastAct=-1000;frame(performance.now());el('splash').hidden=true;
 const ms=Math.round(performance.now()-started);
 window.campusAudit=()=>({direction,hk,northAngle,actual5,control,survey,trails:trails.map(({title,d,length})=>({title,d,length})),rowH,rowV,boardTriangles:(boardEnd-boardStart)/3});
 window.campusStatus=()=>({version:6,revision:'6.8.0',submission:batches.last,multi:!!batches.api,stroll:stroll&&{...stroll},boards,shared:showShared(basis(view).eye),eye:basis(view).eye,night,chosen,heights,mode,active,view:view.slice(),focus,quality,ready,rendered,treeCount,triangles:count/3,buildMs:ms,moving:!!anim||pending,glError:gl.getError(),gpu:'WebGL2'});
 if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR)throw Error('WebGL initialization failed');let overviewAtStart=view.slice()
window.campusBridge={
 atHome(){return !anim&&!stroll&&!chosenPlus()&&focus===0&&view.every((v,i)=>Math.abs(v-overviewAtStart[i])<.0001)},
 overview(){releaseInputs();anim=null;mark(0);view=preset(0);overviewAtStart=view.slice();wake();schedule()},
 reset(){overviewAtStart=preset(0);go(0);schedule()},
 turn(delta){if(stroll){walkStep(0,delta);return}const v=view.slice();v[3]+=delta;to(v,190);schedule()},
 move(direction){stepCamera(direction,86);schedule()},
 zoom(f){if(stroll){walkStep(f<1?4:-4);return}magnify(f);schedule()},
 pause(){releaseInputs();pauseWalk()},
 go(i){go(i);schedule()},beginWalk,
 setNight(value){if(night!==value)el('launch').lastElementChild.click()},
 state:()=>({labels,boards,night,quality,active,stroll:!!stroll}),
}
function chosenPlus(){return chosen!==-1}

window.campusReady();setTimeout(()=>el('tip').style.opacity=0,5400);
 }catch(e){window.campusFailed(e)}
}));
