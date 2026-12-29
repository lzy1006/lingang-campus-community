// 临港校区平面布置。道路与球场在本地画布上绘制，水体独立渲染。
const mapSize=Math.min(5120,gl.getParameter(gl.MAX_TEXTURE_SIZE)),mapRes=mapSize/4096;
const land=canvas(mapSize),shades=canvas(2048);land.scale(mapRes,mapRes);land.translate(1280,1930);shades.fillStyle='white';shades.fillRect(0,0,2048,2048);shades.scale(.5,.5);shades.translate(1280,1930);
let plantMask=null;
const wet=(x,z)=>plantMask?plantMask[4*(Math.floor((z+1930)*mapRes)*mapSize+Math.floor((x+1280)*mapRes))+3]<140:waterPaths.some(p=>land.isPointInPath(p,(x+1280)*mapRes,(z+1930)*mapRes));
const edge='#c8c8b4',walk='#d6cfbb',asphalt='#757c7c',lawn='#8fa563';
// 以32米格子粗排，再用原始 Path2D 的描边精判。曲线每14米取样，半格内另扩描边与采样余量。
let streetBins=null;
function crossingAt(x,z,id,margin){
 if(!streetBins){
  streetBins=new Map();
  for(let [id,[p,width]] of actual5.paths.entries()){
   let full={id,width,path:path(p)},keys=new Set();
   for(let sub of p.split('M').slice(1)){
    const P=document.createElementNS('http://www.w3.org/2000/svg','path');
    P.setAttribute('d','M'+sub);
    let parts=Math.ceil(P.getTotalLength()/14)||1,h=P.getTotalLength()/parts;
    for(let i=0;i<=parts;i++){
     const t=P.getPointAtLength(h*i),r=width*.5+16.8;
     for(let a=Math.floor((t.x-r)/32);a<=Math.floor((t.x+r)/32);a++)
     for(let b=Math.floor((t.y-r)/32);b<=Math.floor((t.y+r)/32);b++)keys.add(a+2048*b)
    }
   }
   for(let key of keys){
    if(!streetBins.has(key))streetBins.set(key,[]);
    streetBins.get(key).push(full)
   }
  }
 }
 let nearby=streetBins.get(Math.floor(x/32)+2048*Math.floor(z/32));
 if(nearby)for(let r of nearby){
  if(r.id===id)continue;
  land.lineWidth=r.width+margin;
  if(land.isPointInStroke(r.path,(x+1280)*mapRes,(z+1930)*mapRes))return true
 }
 return false
}
function path(p){return new Path2D(typeof p==='string'?p:'M'+p.join(' L'))}
function fill(p,col){land.fillStyle=col;land.fill(path(p))}
function line(p,w,col,dash=[]){
 land.strokeStyle=col;land.lineWidth=w;land.setLineDash(dash);land.stroke(path(p));land.setLineDash([])
}
function patch(x,z,w,d,c,a=0){land.save();land.translate(x,z);land.rotate(a);land.fillStyle=c;land.fillRect(-w/2,-d/2,w,d);land.restore()}
function ellipse(x,z,rx,rz,c,a=0){land.beginPath();land.ellipse(x,z,rx,rz,a,0,TAU);land.fillStyle=c;land.fill()}
function shade(x,z,w,d,b=.4,a=0){
 shades.save();shades.translate(x,z);shades.rotate(a);shades.scale(w,d);let g=shades.createRadialGradient(0,0,.03,0,0,1);g.addColorStop(0,'rgba(27,37,42,'+b+')');g.addColorStop(1,'rgba(19,29,32,0)');shades.fillStyle=g;shades.fillRect(-1,-1,2,2);shades.restore()
}
function foundation(x,z,w,d,a=0){
 patch(x,z,w+8,d+8,'#c9c7b8',a);
 shades.save();shades.translate(x,z);shades.rotate(a);shades.fillStyle='rgba(25,30,40,.064)';
 for(let i=0;i<7;i++)shades.fillRect(-w/2-i,-d/2-i,w+2*i,d+2*i);
 shades.restore()
}
function road(p,w=9,lane=false,side=3){
 line(p,w+2*side,edge);line(p,w+.95,'#a6a796');line(p,w,asphalt);
 if(lane){line(p,w-1.25,'#d9d7bb');line(p,w-1.97,asphalt);line(p,.46,'#e4ce91',[5,5])}
}
const waterPaths=[];
function water(p){waterPaths.push(path(p));
 line(p,5,'#c0bda6');line(p,2,'#888d7b');land.save();land.globalCompositeOperation='destination-out';land.fill(path(p));land.restore()
}
const trackZones=[];
function field(x,z,a){trackZones.push([x,z,a]);
 land.save();land.translate(x,z);land.rotate(a);
 let capsule=(r,c)=>{land.beginPath();land.roundRect(-42-r,-r,84+r*2,r*2,r);land.fillStyle=c;land.fill()};
 capsule(47,'#dbd2b9');capsule(45,'#bb5945');
 for(let r=36;r<=45;r+=1.3){land.beginPath();land.roundRect(-42-r,-r,84+2*r,r*2,r);land.strokeStyle='#f7ddc2';land.lineWidth=.32;land.stroke()}
 capsule(35.5,'#609253');
 for(let i=0;i<10;i++)patch(-47.25+10.5*i,0,10.5,65,i%2?'#6f9f59':'#619350');
 line('M-52 -32 H52 V32 H-52 Z M0 -32V32 M-52 -18H-36V18H-52 M52 -18H36V18H52 M52 -8H46V8H52 M-52 -8H-46V8H-52',.6,'#faf5dc');
 land.beginPath();land.arc(0,0,9,0,TAU);land.stroke();land.restore();
 const f=axes(x,z,a);
 for(let s of [-1,1]){
 let k=s*52;beam(f(k,2.6,-3.7),f(k,2.6,3.7),.13,WHITE);
 for(let j of [-1,1]){
 beam(f(k,0,3.7*j),f(k,2.6,3.7*j),.12,WHITE);
 if(x===221)continue;let pt=f(s*50,0,j*49);beam(pt,plus(pt,[0,23,0]),.34,STEEL,6,.17);localBox(f,s*50,22,j*49,4,2,.5,WHITE,a)
 }
 }
}
function courts(x,z,n,k,a=0){
 const f=axes(x,z,a);
 for(let i=0;i<n;i++)for(let j=0;j<k;j++){
 let [X,,Z]=f((i-(n-1)*.5)*33,0,(j-(k-1)*.5)*18);
 land.save();land.translate(X,Z);land.rotate(a);patch(0,0,32,17.5,'#5c9785');patch(0,0,28,14,'#538ba2');
 line('M-14 -7H14V7H-14Z M0 -7V7 M-14 -3H-8V3H-14 M14 -3H8V3H14',.36,'#f4ead9');
 land.beginPath();land.arc(0,0,2.4,0,TAU);land.stroke();land.restore()
 }
}
function grounds(){
 patch(768,118,4096,4096,'#85985d');
 patch(638,169,1170,1410,lawn);
 land.lineJoin='round';land.lineCap='round';
 // 校外城市路网与边界
 regionalBase();
 for(let [x,z,w,d] of [[586,880,1622,34],[1239,178,36,1404],[700,-525,1080,15]]){
 patch(x,z,w+9,d+9,walk);patch(x,z,w,d,asphalt);patch(x,z,w>d?w:3,w>d?3:d,'#899f61');
 for(let k of [-1,1]){let u=w>d?0:k*w/4,v=w>d?k*d/4:0;line([[x-w/2+Math.abs(u)*2+u,z-d/2+Math.abs(v)*2+v],[x+w/2-Math.abs(u)*2+u,z+d/2-Math.abs(v)*2+v]],.55,'#fff9da',[6,8])}
 }
 patch(660,875,46,50,asphalt);
 for(let i=0;i<370;i++){let x=rand(75,1161),z=rand(-474,815);ellipse(x,z,rand(6,47),rand(5,30),pick(['#91a666','#859f5d','#99ad6a','#869f61']),rand(0,pi))}
 let roads=[
 'M313 878 L313 541 M305 514 L200 351 Q182 326 182 218 L270 -25 Q268 -138 288 -186 Q311 -241 378 -287 Q411 -319 441 -322 L603 -353 H1064',
 'M81 588 H143 L299 532 M313 511.5 A15 15 0 1 1 312.99 511.5 M320 513 Q326 517 346 517 H1140 C1158 517 1160 519.4 1180 519.4 H1203 M320 540 Q328 535 346 535 H1140 C1158 535 1162 526.6 1180 526.6 H1203 M1200 523 H1241','M312 713 H1063','M595 715 V475 Q496 429 454 352','M727 715 V476 Q829 432 878 352',
 'M466 713 V805 H573 V752 H608 M889 713 V807 H749 V752 H712','M1064 879 V277 L'+hk.road.slice().reverse().map(p=>p.join(' ')).join(' L')+'',
 'M1063 627 H853 M892 712 V356 M891 432 H1062 M804 356 H1064 M1064 261 H1156 V81 H1063',
 'M660 864 V774 M595 713 A65 62 0 0 0 725 713',
 'M82 352 H505 M83 351 V205 H182 Q227 214 268 172 L330 117 C345 104 358 99.14 375.72 81.42 L463.634 -6.494',
 'M201 353 L83 485 L82 588 Q28 789 165 801 H312','M267 437 L353 352 M434 517 L518 430',
 'M182 278 H451 Q438 138 528 58 L746.6 -159.6 Q761 -174.96 777.8 -175 H798 M451 278 H480 Q465 150 552 71 L798 -175 H1241 M1027 277 H898 L836 248',
 'M304 11 L644 -311 M288 -182 L530 59 L552 71 M378 -287 L626 -39 M268 -25 L458 163',
 'M603 -523 V-351 L777 -175 H798 M602 -425 H918 Q928.95 -425 937 -416.95 L966.35 -387.6 Q974 -379.95 974 -369 V-353 M718 -425 L791 -353 M828 -425 L901 -353 M1064 -415 H1183',
 'M351 -523 V-508 L537 -340 M447 -523 V-507 L426 -438 M125 -560 L201 -522 H320 M186 -306 L260 -377 L324 -451 Q339 -466 353 -451 L407 -397 Q420 -382 426 -326 M122 -371 L288 -186',
 'M819 -76 L814 -4 Q741 46 784 119 Q852 207 825 291','M723 -136 L714 -126 Q711 -122 706 -122 M714 -126 Q779 -114 814 -83 L968 58 H1027 V-39 M864 -39 H1064 M814 -4 L967 145 H1027 V58 M1027 145 V277',
 'M661 777 V457 M1156 81 V-22 H1064 M944 -353 V-175'
 ];
 const roadWidth=i=>i===1?6.35:[0,2,6].includes(i)?12:[9,11,13,16,18].includes(i)?6.6:8;
 actual5.paths=roads.map((p,i)=>[p,roadWidth(i)]);actual5.paths.push([parcelSpine,4.78]);
 maskStreets();
 function drawRoads(){
 for(const [margin,color] of [[5.8,edge],[1.1,'#a09e90'],[0,asphalt]])roads.forEach((p,i)=>line(p,roadWidth(i)+margin,color));

 }
 drawRoads();line(parcelSpine,7.42,edge);line(parcelSpine,4.78,asphalt);
 // 水岸步道、北岸和湖心岛
 let lake='M514 302 C499 263 497 183 541 126 Q560 106 578 107 Q596 108 609 114 C627 122 652 100 669 92 C703 77 734 101 741 126 C749 146 737 159 763 182 C791 196 807 202 810 228 Q817 262 798 305 L788 330 L774 329 L774 270 L541 270 L541 328 L521 329Z';
 let canal='M0 298 H532 V333 H-38Z',east='M785 298 H1360 V332 H785Z';
 let moat='M460 312 C540 516 788 509 857 306 L832 309 C749 471 564 472 488 312Z';
 let moon='M275 37 Q292 32 304 58 C313 95 290 123 269 139 Q237 171 222 157 C221 148 241 132 254 108 Q266 96 262 75 Q260 49 275 37Z';
 line(lake,19,walk);line(moon,10,walk);line('M505 294 Q452 178 556 112',3.6,walk);
 line('M605 109 Q669 77 730 90 Q771 93 760 140 T794 186 M760 133 L793 100',4,'#d1bf9e');
 for(let p of [lake,canal,east,moat,moon,'M-25 -645L40 -570V885L-25 885Z'])water(p);
 land.save();land.globalCompositeOperation='destination-out';for(let p of waterPaths)land.fill(p);land.restore();
 ellipse(710,129,7,16,'#7c995f',-.44);ellipse(711,127,6,14,'#849454',-.44);
 for(let i=0;i<10;i++)tree(710+rand(-3,4),128+rand(-9,8),rand(3,7));
 // 连续岸肩和人行道，南侧临水，内缘接馆前铺地
 fill('M489 334 L518 352 C574 406 738 413 800 346 L830 333 L823 350 C735 450 586 452 493 350Z','#bac1a1');
 line('M504 346 C584 429 743 431 805 348',13,'#c7beae');
 // 圆弧路与广场中轴
 line('M448 278 H478 L478 285 M507 348 C584 429 743 431 804 349 M826 284 L826 282',13,edge);
 line('M448 278 H478 L478 285 M507 348 C584 429 743 431 804 349 M826 284 L826 282',7,'#96948a');
 patch(661,369,113,33,walk);patch(660,428,117,79,walk);patch(660,489,111,55,walk);
 patch(658,731,110,43,walk);ellipse(660,721,54,48,walk);patch(660,809,52,143,walk);
 for(let k=-3;k<=3;k++)patch(660+k*6.1,746,.57,239,'#a79e92');
 for(let z=360;z<=861;z+=7.8)patch(660,z,z<515?98:z>750?51:77,.63,'#b9ae99');
 for(let j of [-1,1]){
 patch(660+40*j,619,37,174,'#869c4f');
 for(let z of [549,595,641,687])patch(660+j*39,z,42,4.4,walk);
 for(let x of [19,31,43,55]){let oldSeed=seed;
 if(x<35){let n=x===19?16:15;for(let k=0;k<=n;k++){
 let u=660+x*j+rand(-.14,.14),v=534+172*k/n+rand(-.14,.14);
 if(x===19&&v>589&&v<598)v=590;
 tree(u,v,11.65+1.01*S(k*1.87),0,k%3===1?0:3,[1.04,1,.89],true)
 }}else row(660+x*j,534,660+x*j,706,10,10.57,.24);
 seed=oldSeed;for(let i=0;i<18;i++){for(let t=0;t<4;t++)rnd();let Z=534+i*172/17;
 if(!inLane(660+x*j,Z)){rnd();rnd();rnd()}}
 }
 for(let x of [22,45])row(660+x*j,467,660+x*j,511,9,10);
 for(let x of [19,34])row(660+x*j,755,660+x*j,819,8,9);
 for(let x of [22,42])for(let z of [369,394,474,497,720,739]){
 patch(660+j*x,z,8,5,'#849854');tree(660+j*x,z,8)
 }
 for(let x of [16,23,38])patch(660+j*x,420,.72,120,'#af9f88');
 }
 for(let r of [37,34,31,25,24,12,9,5]){land.beginPath();land.arc(660,446,r,0,TAU);land.strokeStyle='#a38f78';land.lineWidth=r===37?2.6:.83;land.stroke()}
 for(let i=0;i<16;i++){let a=i*pi/8;line([[660+C(a)*6,446+S(a)*6],[660+C(a)*35,446+S(a)*35]],.6,'#ae9d83')}
 ellipse(660,446,9,9,'#9d9991');
 field(183,500,-pi/4);field(221,-414,-pi/4);actual5.tracks=trackZones.slice(0,2).map(([x,z])=>[x,z]);
 sportsCourtGroup();courts(277,389,1,2,-.75);eastCourts();
 
 for(let [x,z] of [[84,315],[186,315],[1064,315],[1238,315],[1300,315],[660,423]]){
 if(x===660||x===186||x===1064)continue;
 let wide=x===1238?38:15;box(x,.03,z,wide,.17,44,0x858882);
 for(let j of [-1,1])box(x+j*(wide*.5-.35),.2,z,.49,.87,44,TRIM)
 }
 // 环城林带和校外轮廓
 for(let x of [48,1206])row(x,-490,x,850,9,12);
 for(let z of [845,-508]){row(84,z,614,z,9,11);row(703,z,1190,z,9,12)}
 for(let x of [302,323,1052,1078])row(x,539,x,705,9,10);
 for(let z of [513,535,703]){row(342,z,581,z,10,10);row(741,z,1042,z,10,10)}
 for(let x of [1048,1080])row(x,-486,x,274,10,10);
 for(let z of [-342,-364,-440])row(631,z,1038,z,10,10);
 for(let [x,z,X,Z] of [[562,53,760,-134],[541,40,731,-149],[291,-171,455,-9],[389,-278,624,-43],[264,190,455,8],[227,288,448,288],[239,341,471,341],[840,342,1035,342],[297,518,184,361],[211,181,192,157],[523,389,418,512],[309,45,334,127],[899,367,899,508],[583,497,535,470]])row(x,z,X,Z,9,9);
 for(let [x,z,a] of [[575,714,pi/2],[747,714,pi/2],[1065,731,0],[943,-190,0],[601,-335,0],[187,340,0],[1039,359,pi/2],[1079,629,pi/2]])for(let i=-4;i<=4;i++)patch(x+C(a)*1.27*i,z+S(a)*1.27*i,.62,4.41,'#e8e5d8',a);
 for(let k=0;k<2;k++)for(let i=0;i<38;i++){
 let a=pi*(.05+.9*i/37),X=660+C(a)*(151+k*15),Z=298+S(a)*(94+k*13);
 if(Math.abs(X-660)>58&&Z>336)tree(X,Z,rand(8,13))
 }
}
function bridge(x,z,a){
 const f=axes(x,z,a),h=s=>.16+2.65*Math.exp(-s*s/69);
 for(let i=-26;i<26;i++){
 let y=h(i),Y=h(i+1);
 face(f(-5,y,i),f(-5,Y,i+1),f(5,Y,i+1),f(5,y,i),0xceb89a);
 for(let k of [-1,1]){
 let X=5*k;
 face(f(X,y-.55,i),f(X,Y-.55,i+1),f(X,Y,i+1),f(X,y,i),0x93765c);
 if(i%2===0)beam(f(X,y,i),f(X,y+1.24,i),.085,0x53534c);
 for(let b of [.54,1.19])beam(f(X,y+b,i),f(X,Y+b,i+1),.067,0x725238,4)
 }
 }
 for(let v of [-16,-6,6,16])localBox(f,0,-.47,v,8,h(v)+.46,.73,0x82786c,a)
}
function grove(){
 // 从已绘底图筛掉水域、建筑、硬质铺装和道路，再播种小片林地。
 let data=plantMask=land.getImageData(0,0,mapSize,mapSize).data;
 function green(x,z){
 let i=((Math.floor((z+1930)*mapRes)*mapSize)+Math.floor((x+1280)*mapRes))*4;
 return data[i+3]>245&&data[i+1]-data[i]>12&&data[i+2]<120&&data[i]>112
 }
 for(let i=0;i<2150;i++){
 let x=rand(61,1190),z=rand(-507,839);
 if(x>469&&x<599&&z<-350&&z>-430||x>790&&x<976&&z<-13&&z>-172||x<330&&z>400&&z<813||x>607&&x<710&&z>342||x>655&&x<957&&z<-175&&z>-350||x>513&&x<817&&z>258&&z<346)continue;
 for(let j=0;j<6;j++){
 let X=x+rand(-18,18),Z=z+rand(-14,14);
 if(green(X,Z)&&green(X+3,Z)&&green(X-3,Z)&&green(X,Z+3)&&green(X,Z-3))tree(X,Z,rand(6,14))
 }
 }
}
