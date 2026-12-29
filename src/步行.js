// 校方健身跑线路取路名顺序，其余为观景路线。按地面弧长均匀前进，路口以提前视距平顺转向。
const rideMap=(u,v)=>[510+(u-v)*Math.SQRT1_2,-53+(u+v)*Math.SQRT1_2];
const rideCoord=(u,v)=>rideMap(u,v).map(m=>m.toFixed(4)).join(' ');
const rp=rideCoord;
// 五号门人行开口、航科楼外廊、礼堂、千帆竞、四教、林荫道、海馨和公寓巷。
const mainRide='M1073.23 -508 V-466 C1073.23 -453 1060.82 -449 1060.82 -428 V-195 Q1060.82 -178.015 1044 -178.015 H780 Q760 -178.015 746.31 -160.68 L'+rp(91.29,-16.2)+' Q'+rp(91.29,-4.92)+' '+rp(80.01,-4.92)+' L'+rp(41.01,-4.92)+' C'+rp(26.11,-4.92)+' '+rp(24.41,2.86)+' '+rp(10.72,2.86)+' L'+rp(-7.12,2.86)+' C'+rp(-22.7,2.86)+' '+rp(-23.87,5.67)+' '+rp(-32.66,5.67)+' L'+rp(-85.57,5.67)+' Q'+rp(-96.45,5.67)+' '+rp(-96.45,16.55)+' L'+rp(-96.45,56.58)+' Q'+rp(-96.45,65.19)+' '+rp(-87.84,65.19)+' L'+rp(.14,65.19);
const trails=[
 ['健身跑环线','M84 485 L166 394 Q194 360 192 336 Q182 306 182 218 L270 -25 Q268 -138 288 -186 Q311 -241 378 -287 Q411 -319 441 -322 L603 -353 H1046 Q1064 -353 1064 -335 V493 Q1064 517 1043 517 H343 Q331 517 330.2 523 L329.8 526',13.7],
 ['五号门到北广场','M1054.69 -516 V-478 C1054.69 -461 1055.51 -453 1064 -445 V-196 Q1064 -175 1042 -175 H796 Q785 -175 777 -167 L557 55 Q549 63 542 54 L493 5 L474 -13',8.4],
 ['学服楼前','M686 -63 L550 73 Q545 78 552 85 L564 82 L582 64 L595 51 L611 35',4.1],
 ['一号门 · 校训广场到图书馆','M660 859 V784 L654 765 V504 C654 489 651.9 488 651.9 478 Q651.9 462 645 450 Q642 437 652 418 L659 387',5.6],
 ['吴淞轮到灯塔','M186 205 L266 -16 Q270 -26 259 -33 L247 -43 Q243 -47 232 -48 L215 -45 L208 -55',4.6],
 ['文治大道 · 金锚与纪念碑','M1218 519.4 H1180 Q1165 519.4 1146 517 H344 Q332 517 330 524 L329.8 526.5',8.8],
 ['育明桥到育锋桥','M482 151 Q467 213 478 285 Q483 319 507 348 C584 429 743 431 804 349 Q825 321 826 284 L831 246',5.7],
 ['北广树阵到西点房','M508.3171 -56.9739 L490.4768 -74.8142 Q486.5523 -78.7387 482.7481 -74.9345 L480.1318 -72.3182',2.6],
 ['东区球场到自助快递柜','M865 -347 V-336 Q865 -330.55 870 -330.55 H927',3.9],
 ['共享区商业街','M1044 -511 H1018 Q1011 -511 1003 -508 L963 -501 H944',3.5],
 ['三号门到体育馆','M1218 519.4 H1182 Q1162 519.4 1146 517 H350 Q336 517 324 514 C312 507 299 512 298 526 Q297 533 286 537 L240 554 Q217 562 213 571 L205 594',4.2],
 ['五号门 · 公交枢纽侧路','M1073.23 -464 V-481 Q1073.34 -485 1074.62 -489.13 Q1075.73 -496.68 1083.23 -496.35 Q1088 -496.33 1092.84 -494.54 L1112.59 -486.61 Q1116.2 -485.49 1116.49 -486.77 L1116.45 -492.41 Q1116.53 -494.22 1118.77 -494.13 L1125.47 -492.36 Q1127.91 -491.87 1128.93 -492.18',4.3],
 ['汇海广场到海事五号门','M944 -501 H963 L1001.24 -506.28 Q1015.2 -511.23 1027.33 -510.96 L1041.7 -510.41 Q1053.44 -509.36 1054.69 -497.16 L1054.69 -479.6 Q1054.78 -475.63 1055.48 -464.2 Q1055.5 -456.31 1060.16 -451.71',4.1],
 ['海洋六号门到海事五号门','M1060.37 -578.56 V-529 C1060.37 -516 1054.69 -507 1054.69 -495 V-478 Q1054.69 -460 1060.37 -452.63',4.6],
 ['一号门 · 池岸看校名','M616.6 855.69 Q621.09 852.6 625.54 852.43 L630.97 852.26 Q632.34 852.25 632.31 851.69',2.4],
 ['海燕山 · 林荫道到智慧湖',mountainPath,3.65],
 ['灯塔北坡 · 草地与纪念品中心',grassWalk,3.21],
 ['五号门到生活区路口',mainRide,5.52],
 ['海事六号门 · 江顺路与新公寓','M598.334 -514.09 V-496 Q598.334 -485.51 600.5 -478.3 V-377.2 Q600.5 -353.52 576 -348 L546.7 -342.22',4.23],
 ['海云宾馆经海联楼到五号门','M765 -435.1 C751.76 -435.1 744.77 -427 728 -427 H620 C605.8 -427 605.8 -421.93 620 -421.93 ' + parcelRide,5.26]
].map(([title,d,speed])=>{
 const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const length=p.getTotalLength();
 return {title,d,speed,length,point:t=>{let {x,y}=p.getPointAtLength(clamp(t,0,length));return [x,y]}}
});
// 入校经过两座校门、礼堂、教学区和北广，再落入生活区公共路口。短暂转头用弧长控制，暂停环顾不改变行进方向。
const rideGlances={
 17:[[18,16,49,.012],[61,24,47,.064],[118,30,12,.07],[161,34,-12,.051],[210,48,52,.188],[251,36,-42,.112],[318,15,-9,.012],[371,26,19,.051],[485,61,44,.137],[635,39,9,.026],[773,38,-12,.03],[944,17,111,.394],[968,16,-54,.126],[985,10,27,.026],[999.7,13,58,.066],[1019,11,9,.048],[1158,17,-10,.019],[1233,16,12,.022]],
 18:[[29,18,-16,.033],[78,34,-31,.135],[132,22,-22,.146]],
 19:[[0,37,-145,.137],[64,27,-19,.073],[101,38,-61,.147],[204,22,24,.107],[277,22,13,.061],[479,15,17,.032],[504,22,51,.103],[523,17,22,.089],[550,17,47,.069],[569,21,19,.045]]
};
function ridePose(id,s){
 const r=trails[id],at=r.point,[x,z]=at(s);
 // 多尺度取切线，曲率变化处提前看向出口，直路上不抖动。
 let dx=0,dz=0,scale=id===19&&s>135&&s<182?.38:1;
 for(const [dist,w] of [[4.4,.25],[7.1,.5],[10.55,.25]]){
  const [x1,z1]=at(s-dist*.79*scale),[x2,z2]=at(s+dist*1.17*scale);
  let d=w/Math.max(.001,Math.hypot(x2-x1,z2-z1));dx+=d*(x1-x2);dz+=d*(z1-z2)
 }
 let a=Math.atan2(dx,dz),t=-.048,y=1.709;
 for(const [centre,radius,yaw,lift] of rideGlances[id]){
  let d=clamp(Math.abs(s-centre)/radius,0,1);
  let k=.5+.5*C(d*pi);
  a+=yaw*pi/180*k;t-=lift*k
 }
 const fade=(u,h)=>{let q=clamp(u/h,0,1);return q*q*(3-2*q)};
 if(id===17){
  y+=.09*fade(s-882,8)*fade(1057-s,8);
 }
 return {x,y,z,a,t}
}
if(location.hash==='#film'||location.hash==='#verify'){
 window.rideLength=id=>trails[id].length;
 window.rideFrame=(s,id=17,f=1.805,light=.148,time=0)=>{
  let {x,y,z,a,t}=ridePose(id,s);
  return [x,y,z,x-19*S(a)*C(t),y-19*S(t),z-19*C(a)*C(t),f,light,time]
 }
}
let stroll=null,pace=0,paceChosen=false;const speeds=[1.4,3.5,0];
const trackUI=document.getElementById('trailbar'),trackSel=document.getElementById('route'),trackSlider=document.getElementById('distance'),trackPlay=document.getElementById('play'),trackBtn=document.getElementById('walk');
trails.forEach(({title},i)=>trackSel.add(new Option(title,i)));
function endWalk(){
 if(!stroll)return;
 stroll=null;trackUI.hidden=true;document.body.classList.remove('strolling');trackBtn.setAttribute('aria-pressed','false');wake();schedule()
}
function pauseWalk(value=true){
 if(!stroll)return;
 stroll.play=!value;stroll.last=0;trackPlay.textContent=value?'继续':'暂停';wake();schedule();
}
function moveFeet(){
 let {id,s,angle,tilt}=stroll,{point,length}=trails[id],p=point(s),v=point(s-5.3),q=point(s+10);
 let t=tilt-(id===7?.126*clamp((s/length-.62)/.38,0,1):0),a=Math.atan2(v[0]-q[0],v[1]-q[1])+angle;
 if(id===14){
  const mix=.57+.43*clamp(s/length,0,1),target=Math.atan2(p[0]-631.2,p[1]-841.5);
  a+=(target+angle-a)*mix*mix*(3-2*mix)
 }
 if(id===11){
  const b=clamp((s-length+14.1)/12.9,0,1),m=b*b*(3-2*b);
  const desired=Math.atan2(p[0]-1129.6,p[1]+498.74)+angle;
  a+=Math.atan2(S(desired-a),C(desired-a))*m;t-=.187*m
 }
 let dh=bridgeLevel(p);
 if(id===15||id===16){
  dh=relief(...p)+(id===15?.067:0);
  const l=point(s-2.2),r=point(s+3.4);
  t-=.699*Math.atan2(relief(...r)-relief(...l),5.6);
  const b=clamp((s/length-(id===15?.731:.461))/(id===15?.237:.474),0,1),m=b*b*(3-2*b);
  let desired=Math.atan2(p[0]-(id===15?662:206),p[1]-(id===15?285:-72))+angle;
  if(id===16){
   let k=clamp((s/length-.625)/.221,0,1);k=k*k*(3-2*k);
   const u=Math.atan2(p[0]-242.28,p[1]+72.6)+angle;
   desired+=Math.atan2(S(u-desired),C(u-desired))*k;
   let q=clamp((s/length-.14)/.196,0,1);q=q*q*(3-2*q);
   a+=Math.atan2(S(desired-a),C(desired-a))*q;t-=(.33-.209*k)*q;
   dh+=clamp((s/length-.682)*15,0,1)*.029
  }else{a+=Math.atan2(S(desired-a),C(desired-a))*m;t-=.032*m}
 }
 if(id===11&&s>11)dh=.112;
 if(id===12&&s>88&&s<137)dh=.094;
 if(dh>0)t-=.72*Math.atan2(bridgeLevel(point(s+3))-bridgeLevel(point(s-3)),6);
 if(id>=17){let k=ridePose(id,s);a=k.a+angle;t=k.t+tilt+.048;dh=k.y-1.73}
 view=[p[0]-19*S(a)*C(t),1.73+dh-19*S(t),p[1]-19*C(a)*C(t),a,t,19];
 trackSlider.value=s/length*1000;el('metres').textContent=Math.round(s)+' 米';
 dirty=true
}
function walkFrame(now){
 let r=stroll;if(!r?.play)return;
 let t=trails[r.id];if(r.last)r.s=clamp(r.s+Math.min(.15,(now-r.last)/1000)*(speeds[pace]||t.speed),0,t.length);
 if(r.last)moment+=Math.min(.15,(now-r.last)/1000);r.last=now;moveFeet();if(r.s>=t.length)pauseWalk()
}
function beginWalk(id){
 if(!paceChosen){pace=id===17||id===19?1:0;el("pace").textContent=["步行","轻骑","快览"][pace]}
 releaseInputs();mark(-1);anim=null;stroll={id,speed:speeds[pace]||trails[id].speed,s:0,last:0,play:false,angle:0,tilt:-.048};
 trackSel.value=id;trackUI.hidden=false;document.body.classList.add('strolling');trackBtn.setAttribute('aria-pressed','true');moveFeet();pauseWalk(false)
}
function walkStep(delta,change=0){
 if(!stroll)return;pauseWalk();stroll.s=clamp(stroll.s+delta,0,trails[stroll.id].length);stroll.angle+=change;moveFeet()
}
el("pace").onclick=()=>{paceChosen=true;pace=(pace+1)%3;el("pace").textContent=["步行","轻骑","快览"][pace];if(stroll){stroll.speed=speeds[pace]||trails[stroll.id].speed;stroll.last=0}};
trackBtn.onclick=()=>{if(stroll)endWalk();else if(ready)beginWalk(+trackSel.value)};
trackSel.onchange=()=>beginWalk(+trackSel.value);
trackSlider.oninput=()=>{if(!stroll)return;pauseWalk();stroll.s=trails[stroll.id].length*trackSlider.value/1000;moveFeet()};
trackPlay.onclick=()=>{if(!stroll)return;if(stroll.s>=trails[stroll.id].length)stroll.s=0;pauseWalk(stroll.play)};
el('exitWalk').onclick=endWalk;
el('straight').onclick=()=>{if(!stroll)return;stroll.angle=0;stroll.tilt=-.048;moveFeet();schedule()};

