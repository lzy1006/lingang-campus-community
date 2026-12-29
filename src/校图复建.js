// 依据校图及现场方向复建的独立组团。局部 u 沿建筑横向，v 为长立面外法向。
function site(x,z,a=0){
 const f=axes(x,z,a),p=(u,v)=>{let [X,,Z]=f(u,0,v);return [X,Z]};
 return {f,p,b:(u,y,v,w,h,d,c,m=0)=>localBox(f,u,y,v,w,h,d,c,a,m),
 pad:(u,v,w,d,c)=>{let [X,Z]=p(u,v);patch(X,Z,w,d,c,a)},
 post:(u,v,y,h,r,c)=>beam(f(u,y,v),f(u,y+h,v),r,c,6),
 roof:(u,y,v,w,d,h,col,hip=0)=>{
 const Q=(U,H,V)=>f(u+U,y+H,v+V),l=w*.5,s=d*.5,r=l-Math.min(l,hip);
 let A=Q(-l,0,s),B=Q(l,0,s),D=Q(-l,0,-s),E=Q(l,0,-s),P=Q(-r,h,0),R=Q(r,h,0);
 face(A,B,R,P,col);face(E,D,P,R,col);face(B,E,R,R,hip?col:WHITE);face(D,A,P,P,hip?col:WHITE);
 localBox(f,u,y-.28,v,w,.29,d,WHITE,a);
 beam(P,R,.11,col);for(let j of [-1,1])for(let i=-3;i<4;i++){
 let t=(i+3.5)/7;beam(Q(-l+(l-r)*t,h*t+.025,s*(1-t)*j),Q(l-(l-r)*t,h*t+.025,s*(1-t)*j),.028,0x50443b,4)
 }
 }}
}
function terrace(f,a,x,z,w,h=1.05,n=6){
 for(let i=0;i<n;i++)localBox(f,x,.02,z+i*.48,w+i*.19,h*(1-i/n),.57,0xc5c1b7,a)
}
function facadeBand(f,a,u,v,w,y,h){
 localBox(f,u,y,v,w,h,.45,0xb4cdd4,a,1);
 localBox(f,u,y-.12,v+.04,w+.25,.17,.64,0x636f72,a);
 for(let j=-1;j<=1;j+=2)localBox(f,u+j*w*.5,y,v,.11,h,.71,0x697778,a)
}
// 船头位于图左下，顺湖伸出。背湖立面另有学生服务中心标识。
function studentService(){
 let a=-pi/4,{f,p,b,pad}=site(622,65,a);
 const pale=0xf3f1e9,ink=0x384e58;
 // 将纵向首尾从局部 -73 / +59 映到校图上约 -55 / +65，保留横向窗深和层高。
 let startService=ptr,align=u=>u*.91+11.31+Math.min(0,u+30)*.257;
 actual5.student={bow:p(align(-73),0),end:p(align(59),0),door:p(align(-18),-17),label:p(align(-38),-16.8)};
 pad(5,-17,127,34,'#d0cabb');pad(8,10,106,15,'#bcbfbc');
 // 平头后体、向前张开的浅色船舷与连续曲面玻璃
 b(7,.04,0,104,17.6,31.8,pale);
 b(7,17.61,0,104,.16,31.8,0xa7a69f);
 let levels=[[0,14.05,-50.6],[1.68,14.18,-51.3],[9.91,15.31,-54.13],[11.12,15.51,-54.58],[11.69,15.58,-54.71],[16.95,16.01,-56.73],[17.42,16.18,-56.84]];
 for(let k=0;k<levels.length-1;k++){
 let [y,r,x]=levels[k],[h,R,X]=levels[k+1],Q=(t,Y,d,u)=>f(u-d*C(t),Y,d*S(t));
 for(let i=0;i<32;i++){
 let t=-pi/2+pi*i/32,T=t+pi/32;
 let A=Q(t,y,r,x),B=Q(T,y,r,x),D=Q(t,h,R,X),E=Q(T,h,R,X);
 face(A,B,E,D,k===3?ink:k===1?0x455861:pale,k===1?1:0,1.53,h-y);
 if(k===1){beam(A,D,.076,ink,4);beam(plus(mul(A,.25),mul(D,.75)),plus(mul(B,.25),mul(E,.75)),.115,0x1e2b32,4);beam(plus(mul(A,.63),mul(D,.37)),plus(mul(B,.63),mul(E,.37)),.057,ink,4)}
 if(k===5){let center=f(X,h,0);face(D,E,center,center,0xaea99f,0,1,1,[0,1,0])}
 }
 for(let j of [-1,1]){
 face(f(x,y,r*j),f(-44,y,15.9*j),f(-44,h,15.9*j),f(X,h,R*j),k===3?ink:pale,k===1?1:0,10,h-y,[0,0,j]);
 }
 if(k===5)b(-50.3,17.37,0,12.93,.065,31.8,0xb5b2ac)
 }
 b(22,17.45,0,73,3.82,30.7,0x69818e,1);
 b(22,21.29,0,74,.43,31.2,pale);b(22,21.72,0,72.74,.13,29.8,0x545c61);
 for(let i=0;i<11;i++){b(-7+i*4.72,21.85,0,4.46,1.71,6,ink);b(-7+i*4.72,23.56,0,4.49,.12,6.1,0xbac7c8)}
 for(let j of [-1,1]){
 b(12,12.83,15.99*j,67,1.8,.38,0x728c9b,1);
 b(24,.65,16*j,49,5.15,.4,0x738fa9,1);
 for(let i=-5;i<=5;i++)b(23+i*4.2,.27,16.18*j,.37,5.08,.6,pale);
 for(let i of [10,35]){
 b(i,5.58,16.53*j,19.5,6.54,1.36,pale);
 b(i,6.93,17.24*j,16.77,4.89,.33,0x758e96,1);
 for(let k=-6;k<=6;k++)b(i+k*1.33,6.79,17.59*j,.38,5.22,.75,ink)
 }
 for(let k=0;k<6;k++)b(-5.6-k*1.42,1.77,16.02*j,.82,2.77,.17,ink);
 for(let k=0;k<2;k++){
 let L=-27.4+k*6.74,H=L+6.69;
 face(f(L-3.2,2,j*16.09),f(H-3.2,2,j*16.09),f(H+.08,9.99,j*16.09),f(L+.08,9.99,j*16.09),0x617e88,1,7,8,[-.707*j,0,.707*j]);
 }
 b(-15,8.26,16.07*j,22.2,1.82,.3,ink,1)
 }
 for(let j=0;j<21;j++)b(-12+j*3.42,17.49,15.48,.105,3.843,.246,0x334250);
 for(let j of [-1,1]){b(17,14.96,j*16,78,.47,.854,pale);b(17,12.43,j*16,78,.35,.823,pale)}
 // 入口玻璃雨篷位于樱花大道侧
 b(-19,.34,-16.12,19,5.17,.62,0x8eb3c0,1);b(-19,5.51,-17.72,19.7,.44,4.26,ink);
 for(let j=-4;j<=4;j++)b(-19+j*2.18,.2,-16.47,.105,5.34,.15,ink);
 let label=axes(...p(-38,-16.18),a+pi);
 panel(label,0,11.38,.08,11.38,2.56,'学生服务中心','#224461',{glass:true});shine(...p(align(-32),-21),19);
 // 船尾倾斜的玻璃格与台阶
 for(let k=-2;k<=2;k++){
 let l=k*5.72-1.8,r=k*5.72+1.8;
 face(f(59.24,.17,r),f(59.24,.17,l),f(59.24,12,l),f(59.24,12,r),0xacccd7,1,3.5,12);
 face(f(59.24,12,r),f(59.24,12,l),f(58.81,21.15,l),f(58.81,21.15,r),0xacccd7,1,3.6,9)
 }
 // 临水甲板和月亮广场半圆台阶
 b(-19,1,19,18,.56,6,0xafada2);terrace(f,a,-19,22,18,1.49);
 for(let j of [-1,1])b(-19+j*7,.01,19,.46,1,4,STEEL);
 for(let i=startService;i<ptr;i+=12){
 const u=(buf[i]-622)*C(a)+(buf[i+2]-65)*S(a);
 buf[i]+=(align(u)-u)*C(a);buf[i+2]+=(align(u)-u)*S(a)
 }
 // 船头玻璃与靠水平台分开取点。平台比上部玻璃向湖面延伸。
 actual5.student.terrace=p(-94.39,0);
 b(-63,-.27,0,34.04,.6,28.8,0xb6a792,21);
 let [tx,tz]=p(-80,0);oval(tx,-.26,tz,14.39,14.39,.588,0xb6a792,1,0,48,21);
 for(let i=0;i<24;i++){
 let arc=i=>f(-80-14.35*S(i*pi/24),.34,14.35*C(i*pi/24));beam(arc(i),arc(i+1),.068,0xe3d9c0)
 }
 for(let i=0;i<7;i++){
 let r=9.9+i*.82;
 for(let k=0;k<26;k++){
 let t=pi*(k/26+.97),T=t+pi/26,U=(t,d,y)=>[631+C(t)*d,y,106+S(t)*d];
 let y=.17+i*.147;face(U(t,r,y),U(T,r,y),U(T,r+.83,y),U(t,r+.83,y),i%2?0xd6d4c8:0xbebcb1,0,1,1,[0,1,0]);
 face(U(t,r,y-.26),U(T,r,y-.26),U(T,r,y),U(t,r,y),0xb9b8aa)
 }
 }
 oval(631,-.29,106,10.03,9.87,.45,0xc1bfb3,1,0,44);
 for(let j of [-1,1])for(let k=0;k<5;k++)box(631+j*(11.5+k*.88),.02,106,1.51,.15+k*.15,3.41,0xc5bfb0);
 for(let l=0;l<26;l++)for(let j=0;j<3;j++){
  let X=646+.53*l,Z=106.44+j*.494;
  if(wet(X,Z))box(X,-.431,Z,.524,.498,.489,j===0?0xed6729:0xe6803a,0,21)
 }
 for(let i=0;i<7;i++)if(wet(616+3*i,127))oval(616+3*i,-.42,127,.261,.264,.51,i%2?0xffede4:0xd95633,.7,0,9);
 patch(636,80,31,21,'#c8c5bd',-.77);
 for(let i=0;i<8;i++)patch(620+i*4,91,1,24,'#aca99c');
 line('M653 79Q683 58 706 74T745 92',4.2,'#d6cdb7');
 for(let i=0;i<4;i++)lamp(655+18*i,74+(i===3?6:0));
 for(let t of [0,1])for(let i=0;i<5;i++){
 let [X,Z]=p(28+i*9,-26-9*t);patch(X,Z,4.2,4.2,'#84995c',a);decorTree(X,Z,6)
 }
}
function overheadGate(){
 // 供应链大楼围绕内庭，和航科楼隔路相对
 for(let [x,z,w,d] of [[1090,-103,13,90],[1133,-103,16,90],[1110,-141,31,14],[1110,-68,31,24]]){
 block(x,z,w,d,7,0,2)
 }
}

function decorTree(x,z,h){tree(x,z,h,0,Math.floor(rnd()*4),undefined,true)}
// 海馨广场。餐厅和商铺围合，中央通过外廊接二层。
function haixin(){
 let a=pi/4,{f,p,b,pad}=site(510,-53,a),brick=0xaa6048,metal=0x475a61;
 actual5.market={center:[510,-53],tower:p(39,9),stair:p(32,21.62),northStair:p(-4,-26),board:p(-38.18,7.08),hallWest:p(-31.5,-28),hallEast:p(30,-28)};
 pad(2,-3,166,124,'#c1bdb4');
 for(let u of [-72,74])for(let v of [-46,-29,-12,6,23,41]){
 pad(u,v,6,13,'#798d50'); let [X,Z]=p(u,v);decorTree(X,Z,7.3);
 b(u,.11,v+5.4,4,.51,1,0xad9985);b(u,.62,v+5.4,4,.11,1,WOOD);
 }
 for(let v of [-56,53])for(let u of [-53,-37,-21,24,41,58]){
 pad(u,v,11,5,'#809953');decorTree(...p(u,v),7.1)
 }
 for(let u of [-68,-7,62])for(let v of [-52,49])lamp(...p(u,v));
 for(let u of [-88,92,119])for(let k=-5;k<=5;k++)pad(u,k*1.25,7.96,.68,'#f4eede');
 pad(106,0,18,11,'#e8dec4');pad(130,0,12,11,'#e8dec4');pad(-99,0,12,9,'#d4cfba');
 for(let v of [-19,-9,9,19]){pad(105,v,12,9,'#758953');decorTree(...p(105,v),7)}
 
 for(let i=-6;i<=6;i++)pad(i*9,-1,.35,94,'#a5a39c');
 for(let j=-5;j<=5;j++)pad(2,j*8,121,.3,'#b2ada6');
 function hall(u,v,w,d,s,top){
 let front=v+s*d/2;
 b(u,.12,v,w,9.81,d,0xdfdcd4);
 b(u,9.83,v,w+1,.6,d+1,top);b(u,10.43,v,w-1,.09,d-1,0x898988);
 b(u,10.49,v-1,w*.65,.74,4,0xbac4c4);
 for(let j=0;j<2;j++){
 b(u,.32+j*4.75,front+s*.04,w-.7,3.71,.26,metal,1);
 b(u,.25+j*4.62,front+s*2.17,w+.61,.43,4.91,WHITE);
 b(u,4.32+j*4.63,front+s*2.17,w+.22,.66,4.91,j?top:WHITE);
 if(!j){
 for(let i=0;i<4;i++)b(u+(i-1.5)*w/4,3.36,front+s*.41,w/4-.26,.89,.26,[0x4978a3,0x6a4139,0x345668,0x384b58][i]);
 for(let y of [5.61,6.1])b(u,y,front+s*4.28,w,.09,.11,metal)
 }
 }
 for(let i=0;i<=8;i++){
 let x=u+(i/8-.5)*(w-.41);if(Math.abs(x-(u<0?-22:15))<2.39)x+=u<0?-2.31:1.75;b(x,.03,front+s*4.1,.55,9.62,.6,WHITE);b(x,.26,front+s*.25,.25,9.16,.31,WHITE)
 }
 for(let j of [-1,1]){b(u+j*(w/2-.86),.12,v,1.63,10.12,d+.19,top);for(let i of [-7,0,7])b(u+j*w/2,4.77,v+i,.32,4,5.44,0x8cabb4,1)}
 let door=u<0?-22:15;
 for(let j=0;j<3;j++)b(door,.06,-9.19+j*.424,5.13,.501-j*.151,.49,0xd2ccbf);
 for(let y of [.68,5.30]){
 for(let k of [-1,1]){
 b(door+1.036*k,y,-13.61,2.01,2.61,.11,0x77908c,18);
 b(door+2.08*k,y,-13.50,.125,2.69,.23,metal);
 b(door+.062*k,y,-13.49,.084,2.69,.12,metal);
 b(door+.22*k,y+.68,-13.39,.052,.926,.07,WHITE);
 for(let h of [.04,2.52])b(door+1.032*k,y+h,-13.49,2.07,.092,.18,metal);
 for(let t of [.70,1.58])b(door+.22*k,y+t,-13.45,.056,.056,.23,WHITE);
 }
 b(door,y+2.7,-13.55,4.44,.17,.28,metal);
 b(door,y+3.23,-12.16,3.68,.083,.21,0xffeec9,20);
 }
 for(let i=0;i<=19;i++)b(u+(i/19-.5)*(w-.18),5.26,-9.72,.06,.92,.07,metal);
 shine(...p(u,front+s*6),20,.72)
 }
 hall(-31,-29,38,30,1,WHITE);hall(30,-29,50,30,1,0x616568);
 for(let [u,name,v] of [[-22,'第三食堂',3.74],[-22,'第四食堂',8.43],[15,'第一食堂',3.74],[15,'第二食堂',8.43]]){
 b(u,v,-9.19,7,.99,.24,0x283d4a);
 panel(f,u,v+.095,-9.035,4.33,.801,name,'#ffebd5',{glass:true});
 }
 // 北侧浅色顶棚覆盖楼梯、扶梯及两侧食堂之间的平台。
 b(-4.02,10.14,-28.35,17.59,.48,31.74,0xedeae0);
 for(let i=0;i<14;i++)b(-4.02,10.61,-43.48+i*2.28,17.6,.077,.071,0xc4c5bb);
 for(let u of [-12.1,4.1])for(let v of [-43,-34,-24,-14])b(u,0,v,.61,10.33,.51,WHITE);
 b(-4,4.61,-33.5,17,.47,21.1,WHITE);
 for(let j of [-1,1])b(-4+6.84*j,4.61,-16.55,4.31,.47,14.66,WHITE);
 for(let i=0;i<24;i++)b(-4,.08,-43+.49*i,6.45,.208+i*.208,.53,0xbcb7aa);
 for(let u of [-6,14,38]){lamp(...p(u,16));shine(...p(u,1),16,.87)}
}
// 灯塔旁红瓦校友之家、门廊与蓝瓦水池实验室。开敞弧墙不加屋顶。
function alumni(){
 const terra=0x944a38,cream=0xf1eada;
 patch(222,-46,66,57,'#b8b6b1');ellipse(225,-44,31,26,'#b4b2a9');
 ellipse(225,-43,26,19,'#dfc285');ellipse(225,-43,24.9,17.9,'#bebcb7');
 line('M225 -43H276',8,'#c5c1b6');line('M209 -74L204 -47L218 -32',5.3,'#bdbeb7');
 const house=(x,z,w,d,h,c,a=0)=>{
 const {b,p,roof}=site(x,z,a);
 b(0,.04,0,w,.74,d,0x616b6e);b(0,.78,0,w,h-.78,d,cream);
 for(let i=1;i<h/.41;i++)b(0,i*.41,0,w+.036,.021,d+.04,0xc0c0b8);
 for(let j of [-1,1])for(let i=0;i<Math.floor(w/4);i++){
 let u=(i-(Math.floor(w/4)-1)/2)*4;
 b(u,.93,(d/2+.08)*j,1.94,h-1.65,.17,0x567f87,1);
 b(u,.89,(d/2+.2)*j,.11,h-1.55,.083,WHITE);
 for(let k of [1.82,3.21])b(u,k,(d/2+.21)*j,1.96,.081,.09,WHITE)
 }
 for(let j of [-1,1])for(let i=-1;i<=1;i++)b(j*(w/2+.05),1,3.82*i,.15,h-1.6,1.96,0x889fa5,1);
 roof(0,h,0,w+1.46,d+1.47,3.96,c,4.6);
 };
 // 小楼北面靠坡，西面短廊接塔筒。门和高窗在长檐之下后退。
 const P=site(232,-64,pi),ink=0x2e353c;
 P.b(0,.018,0,25.98,.694,16.12,0x535962);P.b(0,.712,0,25.82,3.91,16,0xf1eddf);
 for(let j=0;j<12;j++)P.b(0,.928+.314*j,0,25.842,.022,16.027,0xc6bfb0);
 function clay(V,u,h,v,w,d,H,hip){
  V.roof(u,h,v,w,d,H,0xa7503a,hip);
  V.b(u,h-.208,v,w+.045,.086,d+.059,0xbebaac);V.b(u,h-.052,v,w+.097,.066,d+.1,0x646462);
  for(let t of [-1,1])for(let i=-w*.5+hip+.11;i<w*.5-hip;i+=.244)
   beam(V.f(u+i,h+.046,v+d*.499*t),V.f(u+i,h+H+.04,v),.038,0x914333,4)
 }
 clay(P,0,4.765,0,27.91,18,2.64,4.34);
 function wing(V,u,h,v,w,d,H,peak){
  V.b(u,h,v,w,H,d,0xf7f3eb);clay(V,u,h+H,v,w+1.46,d+1.54,peak,0);
  for(let j=0;j<H/.299;j++)V.b(u,h+.299*j,v,w+.027,.021,d+.023,0xc5bfae);
  for(let i of [-1,1]){
   let X=u+w*.501*i;
   for(let k of [-1,1])beam(V.f(X,h+H+peak,v),V.f(X,h+H,v+d*.55*k),.127,0xf7f3ed,4);
   for(let t=0;t<1;t+=.12)V.b(X,h+H+t*peak,v,.023,.018,(1-t)*d,0xc6bfb8);
   for(let j of [-2,-1,1,2]){
    let q=v+Math.sign(j)*(Math.abs(j)*.89+.44);
    V.b(X,h+.339,q,.121,1.602,.647,0x252e38);
    V.b(X+.065*i,h+.469,q,.033,1.403,.526,0x536776,1);
    V.b(X+.079*i,h+1.539,q,.047,.041,.61,ink)
   }
  }
 }
 wing(site(234.79,-66.29,pi/2),0,5.369,0,11.46,12.89,3.03,2.19);
 wing(P,4.792,5.57,-1.55,10.59,9.11,2.01,2.47);
 function panes(u,v,w,sill,h,num){
  let j=Math.sign(v);
  P.b(u,sill,v,w,h,.186,ink);P.b(u,sill+.095,v+.107*j,w-.18,h-.18,.043,0x516570,1);
  for(let k=1;k<num;k++)P.b(u-w/2+k*w/num,sill,v+.142*j,.065,h,.055,ink);
  P.b(u,sill+h*.76,v+.142*j,w,.068,.053,ink);P.b(u,sill-.04,v+.124*j,w+.261,.086,.283,0xe8e3d5)
 }
 panes(-10.26,8.064,5.32,.436,3.638,3);panes(-4.959,8.067,4.55,.698,3.41,2);
 for(let j of [-.071,8.74])for(let k of [-1,1])panes(j+k*.768,8.038,1.119,1.062,2.71,2);
 for(let i=0;i<5;i++)panes(4.67*i-9.47,-8.068,2.62,.921,2.803,2);
 for(let X of [-12.928,12.928])for(let j=-1;j<=1;j++){
  let U=X+Math.sign(X)*.083;P.b(U,.87,j*4.6,.16,2.96,3.151,ink);
  P.b(U+Math.sign(X)*.097,.986,j*4.6,.072,2.706,2.93,0x476978,1);
  for(let z of [-.51,.51])P.b(U+Math.sign(X)*.156,.93,j*4.6+z,.039,2.79,.067,ink)
 }
 for(let u of [-12.968,-7.53,-2.513,12.91])P.b(u,.072,8.31,.316,4.44,.524,0xebe5d9);
 P.b(-10.28,.46,8.255,2.408,2.392,.139,0x172833);P.b(-10.28,.503,8.34,2.29,2.292,.041,0x2e4654,1);
 P.b(-10.28,.512,8.386,.061,2.279,.083,ink);
 for(let i of [-1,1])P.b(-10.28+.155*i,1.34,8.456,.048,.601,.069,0xbdc6c6);
 P.b(-10.28,2.902,8.257,5.1,1.136,.082,0x3a4d58);
 panel(P.f,-10.28,3.188,8.313,4.57,.624,'上海海事大学纪念品中心','#e8e9e2',{glass:true,latin:'SMU Souvenir Center'});
 for(let j=0;j<3;j++)P.b(-10.28,.016,8.927+j*.351,3.32+.273*j,.452-.147*j,1.01,0x72767a);
 line('M242.28 -73.78 C242 -82 235 -89 232 -97 Q227 -101 213 -98',2.81,'#a69f8e');
 let walk=streetCurve('M242.28 -74.32 C242 -82 235 -89 232 -97 Q227 -101 213 -98',.316),prev;
 for(let {x,z,nx,nz} of walk){
  let T=d=>[x+nx*d,.029+relief(x+nx*d,z+nz*d),z+nz*d],a=[T(-1.37),T(1.37)];
  if(prev)face(prev[0],a[0],a[1],prev[1],0xa09986,16,1,1,[0,1,0]);prev=a
 }
 nearJob(232,-64,19,()=>{
  for(let k=0;k<8;k++)for(let l=0;l<2;l++)P.b(-12.336+.792*l,.92+.188*k,8.241,.71,.148,.033,[0x3f637c,0x849eaa,0x456575,0x6e8a9e][(3*k+l)%4]);
  for(let k=-2;k<=2;k++)P.b(3.84*k,4.476,8.498,.471,.027,.264,0xffeebc,20)
 });
 for(let k of [-1,1])glow(...P.f(-10.28+k*2,3.97,8.411),1.48,0xffdfaa);
 shine(242,-73,10);shade(231,-70,15,6.51,.49);
 // 实体短廊逐对方柱，实心基脚，脊线在塔的侧面收头。
 let Q=site(210.2,-70.32);
 clay(Q,0,4.484,0,17.908,4.934,.988,.39);
 for(let i of [-6.78,-2.43,1.92,6.27])for(let j of [-1,1]){
  Q.b(i,.01,1.805*j,.427,4.275,.441,WHITE);Q.b(i,.018,1.805*j,.53,.592,.51,0x535860);
  Q.b(i,4.012,1.805*j,.587,.214,.593,WHITE)
 }
 for(let j of [-1,1])Q.b(0,4.067,j*1.826,17.871,.198,.41,0xddd9cb);
 Q.b(0,.001,0,17.966,.066,4.375,0xb8b3aa,16);shade(210,-70.32,9.83,2.54,.41);
 for(let j=0;j<8;j++){
  let x=219.61+j*2.733,z=-76.19-S(j*2)*.388,h=1.68+.337*C(j*2);
  beam([x,.018,z],[x,h,z],.064,0x67513d,5);
  oval(x,h-.54,z,.568,.556,1.413,0x587439,.631,0,9);foliageCrown(x,h,z,.814,.81,1.22,157+j,1);shade(x,z,1.36,1.29,.37)
 }
 for(let i=0;i<6;i++)beam([196+i*1.35,0,-50],[196+i*1.35,9,-50],.064,STEEL);
 for(let i=0;i<22;i++){
 let t=2.24+i*.038,X=218+32*C(t),Z=-63+32*S(t);
 box(X,.02,Z,1.26,1.3,1.34,0xd7dede,t+pi/2);box(X,1.32,Z,1.23,.71,.44,0x98503c,t+pi/2)
 }
 house(212,-17,24,14,4.22,0x235577,.54);
 let H=site(212,-17,.54);
 H.b(0,4.2,0,21,3.41,11.62,WHITE);H.roof(0,7.6,0,22.56,13,2.8,0x20527a,6);
 for(let i=-2;i<=2;i++)for(let j of [-1,1])H.b(4*i,4.8,j*5.87,1.97,1.86,.22,BLUE,1);
 // 旗台旁草坡上的蓝白帆。下缘与真实地面一致，远离登塔路径。
 const sail=site(208,-91,pi-.26),hs=relief(208,-91);
 sail.b(0,hs,.04,4.381,.214,1.125,0x53636c);sail.b(0,hs+.214,.047,3.972,.585,.414,0x24568c);
 panel(sail.f,0,hs+.271,.276,3.79,.481,'扬 帆 启 航','#f1f5ee',{glass:true});
 for(let j of [-1,1]){
  let Q=t=>sail.f(.1*j+j*(j===1?1.903:1.37)*t,hs+.796+(1-t*t)*(j===1?2.36:1.791),-.211+.298*t);
  for(let i=0;i<8;i++){let a=Q(i/8),b=Q((i+1)/8),m=sail.f(.092*j,hs+.773,-.201);face(a,m,b,b,j>0?0xe9eeeb:0x155fa1);beam(a,b,.048,0x2a638e,4)}
 }
 // 蓝白帆朝塔身的一面也留有蓝色底座和白色题字。
 const display=site(208,-91,-.26);
 panel(display.f,0,hs+.271,.188,3.79,.481,'扬 帆 启 航','#f1f5ee',{glass:true});
 // 船侧与塔侧苇丛沿草坡错开。外缘稀疏，内部以两层叶片承托浅穗。
 for(const [x,z,a,b,phi,n] of [[183.71,-75.849,8.39,2.977,.121,163],[177.3,-69.91,5.916,4.11,-.08,99],[181.9,-63.2,5.702,3.546,.475,98],[175.26,-57.8,5.84,3.33,.51,83],[188.022,-78.458,3.418,1.865,.232,55]]){
  shade(x,z,a+.84,b+.714,.349,phi);
  const T=site(x,z,phi);
  nearJob(x,z,Math.max(a,b)+1.9,()=>{
   for(let j=0;j<n;j++){
    const angle=j*2.3999,rr=Math.sqrt((j+.067)/n)*(.959+.16*S(j*31.467)),u=rr*a*S(angle),v=rr*b*C(angle);
    let [X,Z]=T.p(u,v),y=relief(X,Z)-.071;
    if(inLane(X,Z)||wet(X,Z))continue;
    const A=j+3.871*X,H=(1.445+.272*S(j*1.485)+.151*S(X+Z)-.586*rr*rr);
    const point=(t,e=0,w=0)=>[X+(.193*S(A)+.114)*t*t+C(A)*e+S(A)*w,y+H*t,Z+.219*C(A)*t*t+S(A)*e-C(A)*w];
    const normal=[0,1,0];
    face(point(0,-.032),point(0,.031),point(1.13,.015),point(1.13,-.015),0x9d9d58,0,1,1,normal);
    for(let s of [-1,1]){
     const h=.794+.154*S(A*3.99+s),k=.187*S(j+s);
     const b=point(h*.46,.134*s,k-.066),d=point(h*.41,.124*s,k+.097),ap=point(h,.323*s,.311*C(A+s));
     face(point(0,-.062*s,-.05),b,ap,d,j%3?0x69813e:0x829143,0,1,1,normal);
     face(point(.23,0,-.03),point(.41,-.115*s,.11*s),point(.61,-.431*s,.223*s),point(.39,-.138*s,.198*s),0x76823b,0,1,1,normal)
    }
    if(j%5!==3){
     let head=point(1.277,.029,0),base=point(.867),c=j%4===0?0xe0d6b6:0xc2b48a;
     face(base,point(1,.068,0),head,point(1,-.059,0),c,0,1,1,normal);
     face(base,point(1,0,-.061),head,point(1,0,.068),c,0,1,1,normal)
    }
   }
  })
 }
 for(let t of [202,222,241])shine(t,-57,16,.92);
 for(let [x,z] of [[244,-48],[251,-33],[212,-53],[235,-27],[220,-84],[249,-84],[187,-89]])decorTree(x,z,6.5)
 actual5.tower=[198,-72];actual5.home=[232,-64];actual5.laboratory=[212,-17]
}

// 吴淞轮，沿吴淞大道斜置，船头向实训场。60.8 × 10 米据海科院资料。
function wusong(){
 const a=-1.334,{b,p,f,pad,post}=site(207,53,a),red=0xd54129,keel=0xa53129,deck=0x47816e;
 actual5.ship={bow:p(-30.4,0),stern:p(30.4,0),beam:[p(0,-5),p(0,5)],center:[207,53]};
 pad(0,0,69,15,'#dfd9cd');pad(0,0,63.3,12.7,'#5f80a6');
 for(let j of [-1,1])b(0,0,6.41*j,64,.46,.32,WHITE);
 const profiles=[[-30.4,.71,7.22],[-28,3.03,7.055],[-23.1,4.89,6.608],[-20,5,4.48],[9.4,5,4.48],[13.52,5,6.49],[25,5,6.54],[29.86,4.21,6.68],[30.4,3.68,6.75]];
 for(let i=1;i<profiles.length;i++){
 let [x,r,y]=profiles[i-1],[X,R,Y]=profiles[i];
 for(let j of [-1,1]){
 let P=(x,h,d)=>f(x,h,j*d);
 let loft=(u,h,t)=>u+Math.max(0,(-20-u)/10.4)*t;
 let l=(u,r)=>P(loft(u,0,1.717),.25,r*(u< -22?.576:.776)),m=(u,r)=>P(loft(u,0,1.425),3.493,r*(u< -22?.708:.979));
 face(l(x,r),l(X,R),m(X,R),m(x,r),keel);
 face(m(x,r),m(X,R),P(X,Y,R),P(x,y,r),red);
 beam(P(x,y,r),P(X,Y,R),.052,0xc84129);
 face(P(x,y,r),P(X,Y,R),P(X,Y,0),P(x,y,0),deck,0,1,1,[0,1,0]);
 if(i>=3){
 let n=Math.ceil((X-x)/1.86);
 for(let k=0;k<n;k++)post(x+(X-x)*k/n,j*(r+(R-r)*k/n),y+(Y-y)*k/n,1.01,.031,WHITE);
 for(let h of [.46,1.03])beam(P(x,y+h,r),P(X,Y+h,R),.033,WHITE,4)
 }
 }
 }
 for(let [u,r,h] of [profiles[8]])b(u,.24,0,.09,h-.25,r*2,red);
 face(f(-28.683,.25,-.409),f(-28.683,.25,.409),f(-28.975,3.493,.503),f(-28.975,3.493,-.503),keel);
 face(f(-28.975,3.493,-.503),f(-28.975,3.493,.503),f(-30.4,7.22,.71),f(-30.4,7.22,-.71),red);
 for(let j of [-1,1]){
  let port=f(-30.19,6.878,j*.51);
  beam(port,f(-30.321,6.88,j*.5),.123,0x21252a,9);
  beam(f(-30.31,6.88,j*.502),f(-30.34,6.88,j*.502),.069,0xe2e2df,9)
 }
 for(let i=0;i<4;i++){
 let x=20.18+.23*i,y=6.59+i*2.1,w=13.96-i*1.72;
 b(x,y,0,w,2.1,7.64,WHITE);for(let k=0;k<6;k++)b(x-w*.41+k*w*.164,y+.87,0,i===3?1.32:.682,.8,7.76,0x4b626d,1);
 for(let k=-2;k<3;k++)b(x-w*.5-.02,y+.87,k*1.423,.083,.752,i===3?1.302:.611,0x465363,1);
 for(let k of [2.503,2.771,3.082])b(x-w*.5-.152,y+k,-.033,.031,.039,8.562,WHITE);
 for(let k=-3;k<=3;k++)post(x-w*.5-.152,k*1.4,y+2.15,.971,.027,WHITE)
 b(x,y+1.94,0,w+.72,.21,8.89,WHITE);b(x,y+2.15,0,w+.31,.07,8.61,deck);
 for(let j of [-1,1]){
 b(x,y+2.95,j*4.25,w,.067,.057,WHITE);
 for(let k=0;k<7;k++)post(x-w*.5+k*w/6,j*4.25,y+2.15,.81,.037,WHITE)
 }
 }
 for(let j of [-1,1])for(let i=0;i<4;i++){
 let z=j*(1.52+.77*i),y=5.04+.41*i,c=[0xadaeaa,0xad4943,WHITE,0xd4ad58][i];
 beam(f(-21,y,z),f(12,y,z),.119,c,6);
 for(let u of [-20,-11,3.5,10])beam(f(u,4.57,z),f(u,y,z),.13,c);
 }
 for(let i=-4;i<3;i++){
 b(i*4.42,4.47,0,.19,2.27,7.21,0xb7b9b3);
 b(i*4.42,6.72,0,.35,.22,7.21,WHITE);
 for(let j of [-1,1])b(i*4.42,6.92,j*3.4,.11,1.01,.11,WHITE)
 }
 for(let u of [-12,3.5]){
 post(u,-.7,4.56,6,.21,WHITE);beam(f(u,10.46,-.7),f(u+7.21,10.46,-.7),.16,WHITE,5,.084);
 beam(f(u,9.64,-.7),f(u+2,10.46,-.7),.069,WHITE);
 beam(f(u+7.17,10.46,-.7),f(u+7.17,8,-.7),.037,STEEL);
 }
 b(-7,6.77,0,8.3,1.7,4.48,WHITE);b(-7,8.46,0,8.36,.085,4.55,deck);
 for(let [u,y,h] of [[-26.3,6.31,6.92],[21.24,14.99,7.94]]){
 beam(f(u,y,0),f(u,y+h,0),.31,WHITE,7,.15);
 for(let v of [.6,.89]){b(u,y+h*v,0,.86,.15,3.21,WHITE);for(let j of [-1,1])post(u,j*1.21,y+h*v,.92,.047,STEEL)}
 }
 b(26,11.42,-2.3,2.5,4.93,2.64,WHITE);b(26,16.35,-2.3,2.61,.69,2.71,STEEL);
 b(18.3,12.93,0,5.71,.19,10.05,WHITE);
 for(let j of [-1,1]){
 b(17.5,13.12,4.62*j,3.73,.71,.78,WHITE);b(17.5,13.81,4.62*j,3.76,.83,.77,0x88a6ae,1);
 b(17.5,14.64,4.62*j,3.82,.16,.85,WHITE);
 for(let k=0;k<3;k++){
 let y=6.66+k*2.1,u=11.35+k*1.13;
 for(let i=0;i<9;i++)b(u+i*.27,y+.232*i,j*4.13,.29,.107,.74,WHITE);
 beam(f(u,y+.79,j*4.54),f(u+2.42,y+2.89,j*4.54),.052,WHITE)
 }
 }
 panel(f,-4.6,3.34,5.035,18.71,.85,'SHANGHAI  MARITIME  UNIVERSITY','#faf5e5',{glass:true});
 for(let j of [-1,1]){
   // 字随船艏外张面倾斜。将两舷从各自的读字方向铺到金属板上。
   let mark=(x,y,z)=>{let t=(y-3.493)/3.31,u=-25.02+x*j;
   return f(u+.714*(1-t),y,j*((3.03+.37959*(u+28))*(.708+.292*t)+z))};
   panel(mark,0,4.192,.166,3.255,1.549,'吴 淞','#fff9ef',{latin:'WU  SONG',glass:true,font:'KaiTi'});
   let A=f(-28.344,4.715,j*1.442),B=f(-28.773,4.334,j*2.614);
   beam(A,B,.861,0x161f2a,20,.375);beam(B,f(-28.829,4.272,j*2.711),.378,0x272c35,16,.341);
   beam(f(-28.778,4.336,j*2.63),f(-28.723,3.481,j*2.034),.096,0x292a2c,6);
   for(let k of [-1,1])beam(f(-28.723,3.481,j*2.034),f(-28.713+k*.397,3.833,j*2.271),.075,0x20232b,5,.042);
   beam(mark(-.78*j,6.25,.142),mark(.51*j,6.139,.151),.122,0x191d26,9);
   for(let k of [-1,0,1])beam(mark(.1*j+.381*k,6.09,.176),mark(.1*j+.381*k,6.253,.212),.039,0x76787c,5);
   post(-23.22,2.86*j,6.659,.725,.191,STEEL);
   for(let k=0;k<9;k++)post(-27.16+.52*k,j*2.186,6.993,.899,.031,WHITE);
   for(let h of [7.4,7.895])beam(f(-27.16,h,j*2.186),f(-23,h,j*2.186),.034,WHITE);
   for(let k of [16.15,17.86,19.21,20.514]){
    b(21.21,k,j*.785,.291,.083,1.591,WHITE);post(21.21,j*1.486,k+.016,.447,.054,0x3e4552)
   }
   for(let k=0;k<5;k++)b(-26.3,7.027+.657*k,j*.272,.293,.026,.582,WHITE)
 }
 // 钢网外种植的花篱，北侧留检修和上船通道。
 for(let [A,D] of [[-31,-17],[-13,4],[9,23]]){
  for(let h of [.116,1.71])beam(f(A,h,7.221),f(D,h,7.221),.031,0x455441);
  for(let k=A;k<D;k+=2)post(k,7.221,.021,1.812,.037,0x556044);
  nearJob(...p((A+D)/2,7.2),(D-A)/2+2,()=>{
   for(let k=A;k<D;k+=.207)post(k,7.221,.118,1.607,.009,0x496451);
   for(let k=A+.51;k<D;k+=1.619){
    const [X,Z]=p(k,6.919),h=.93+.36*S(k*.873);
    oval(X,.031,Z,.899,.48,h,0x4c672e,.615,a,8);
    foliageCrown(X,h*.598,Z,.637,.637,h*.779,85,0);
    for(let i=1;i<=9;i++){
     let y=h+.44+.207*C(i),L=X+.531*C(i*3.74),T=Z+.641*S(i*4.18);
     oval(L,y,T,.094,.083,.122,i%3?0xd68889:0xf4babe,.63,a,5)
    }
   }
  })
 }
 // 岸侧泵棚、储罐与栈道。设备数量及管路仅作外观示意。
 pad(3,-20,53,20,'#b5b8af');
 for(let i=0;i<3;i++){
 let u=-12+i*7.28;let [x,z]=p(u,-20);
 oval(x,.09,z,3.21,3.21,5.05,0xb3bfc2,1,0,16);
 for(let h of [.26,2.84,5.12])oval(x,h,z,3.31,3.31,.16,WHITE,1,0,16);
 oval(x,5.26,z,3.19,3.19,.64,0x8e999f,.19,0,16);
 beam(f(u,1.37,-17),f(u,1.37,-14),.15,0x385d64)
 }
 beam(f(-12,1.37,-14),f(22,1.37,-14),.15,0x506a70);
 for(let i of [9,15,21])for(let j of [-15,-23])post(i,j,0,4.47,.13,STEEL);
 b(15,4.41,-19,14.1,.42,10.11,0x486687);
 for(let i of [10,14,18])b(i,.3,-17,2.11,1.64,3.71,0x76868a);
 for(let i=0;i<21;i++)b(7,0,5+i*.29,2.2,4.69-i*.22,.31,0x999b97);
 for(let j of [-1,1])beam(f(7+j,5.65,5),f(7+j,1.1,11.08),.073,WHITE);
 line([p(-16,10),p(19,10),[235,34],[247,34]],4.15,'#d5c6a9');
 line([p(-28,11),p(-28,-18),[136,80],[121,110]],4.3,'#bcb6a5');
 for(let i of [-14,8,20])shine(...p(i,7),12);
 line([p(31,-1),[215,9],[227,0],[244,-8]],4,'#bebeb3');
 line([p(-32,-1),p(30,-9),[216,11]],3,'#c2bfac');
}
function training(){
 // 以水训中心与模拟船为前后参照。大岸桥临外河，小门架在实验室一侧。
 actual5.quay={crane:[105,146],portal:[130,137],waterHall:[132,248],fire:[100,171],lab:[156,123]};
 patch(112,153,97,95,'#b4b0a8');patch(97,166,68,51,'#a0a394');
 for(let y of [125,148,162,184])patch(108,y,80,.28,'#e2c050');
 for(let x of [80,107,121,137])patch(x,151,.53,81,'#4d565a');
 const red=0xcf3741,ruby=0x922c29;
 let {f,b}=site(105,146,-pi/2);
 for(let s of [-1,1]){
 for(let k of [-1,1]){
 let x=13.1*k,z=10.86*s;
 b(x,.35,z,7.41,1.17,1.66,ruby);beam(f(x,1,z),f(k*10.6,29,8*s),1.19,red,6,.79);
 b(x,.05,z,5.26,.44,1.45,STEEL)
 }
 beam(f(-13,9,10*s),f(13,9,10*s),.64,red,4);beam(f(-27,30,6*s),f(50,30,6*s),.69,red,4);
 beam(f(-27,27,6*s),f(50,27,6*s),.37,red,4);
 for(let i=0;i<25;i++){let u=-27+3.08*i;beam(f(u,i%2?27:30,6*s),f(u+3.08,i%2?30:27,6*s),.21,red,4)}
 for(let h of [30.84,31.42])beam(f(-27,h,6*s),f(50,h,6*s),.068,WHITE,4);
 for(let i=-26;i<51;i+=3)b(i,30,6*s,.083,1.42,.083,red);
 for(let j of [-1,1])beam(f(j*10,29,7*s),f(9,46,5*s),.59,red,5);
 for(let j of [-26,28,43]){beam(f(j,30,6*s),f(9,46,5*s),.103,0x484145);beam(f(j,30.29,6*s),f(9,46.63,5*s),.042,red)}
 for(let i=-27;i<49;i+=3.08)beam(f(i,27,6*s),f(i+3.08,30,6*s),.092,ruby,4);
 for(let j of [8.02,9.64])beam(f(j,30,5*s),f(9,46,5*s),.093,red,5);
 for(let k=0;k<25;k++){let u=k/25;b(8.87+u*.12,30.43+u*15.47,5.12*s,1.39,.076,.121,red)}
 for(let k of [6.81,11.12])beam(f(k,46.12,5*s),f(k,48.3,5*s),.06,red);
 for(let k=0;k<3;k++)b(9,47.56+k*.31,5*s,4.591,.068,.083,red);
 b(9,45.86,5*s,3.13,1.79,1.89,red);
 beam(f(s*12,12,-10),f(s*12,12,10),.71,red,4);
 beam(f(s*10,28,-8),f(s*10,28,8),.65,red,4);
 }
 b(-8,30.46,0,15.47,4.81,12.76,0xe3e4de);b(-8,35.28,0,15.93,.29,13.11,0xbabebe);
 b(5,27,6.99,3.7,3.02,2.2,WHITE);b(5,27.45,7.08,3.81,1.96,2.28,BLUE,1);
 for(let i of [-25,10,28,49])b(i,29,0,.53,.67,12,red);
 for(let i of [-1,1])for(let j of [-1,1])beam(f(12+i*2,27,j*4),f(12+i*2,9,j*2),.057,STEEL);
 b(12,8.2,0,8.8,1.21,4.65,0xe5ae44);
 b(12,4.62,0,10.16,3.51,3.31,0x267986);
 for(let k=0;k<6;k++){b(-11,4.45*k+3.2,10.91,7,.25,1.86,red);beam(f(-11+(k%2?3:-3),4.45*k+3.2,11.4),f(-11-(k%2?3:-3),4.45*k+7.65,11.4),.38,STEEL,4)}
 const spool=(a,s)=>f(-3.01+2.34*C(a),11.76+2.34*S(a),s);
 for(let k=0;k<28;k++){
  let A=TAU*k/28,B=TAU*(k+1)/28;
  for(let v of [9.73,10.52])beam(spool(A,v),spool(B,v),.077,red,5);
  beam(f(-3.01,11.76,10.521),spool(A,10.52),.038,ruby,4)
 }
 beam(f(-3.01,11.76,9.631),f(-3.01,11.76,10.631),.601,ruby,14);
 for(let j=0;j<6;j++){
  let u=-11+(j%2?3:-3),k=j%2?-1:1,y=4.45*j+3.2;
  beam(f(u,y+1,12.1),f(u+6*k,y+5.45,12.1),.047,red);
  for(let i=0;i<18;i++)b(u+k*i/3,y+i*4.45/18,11.47,.38,.109,1.22,red)
 }
 let G=site(130,137,-pi/2);
 for(let j of [-1,1]){
 for(let k of [-1,1]){G.b(j*9,.08,k*7,1.37,17.61,1.18,ruby);G.b(j*9,.25,k*7,2.16,1.57,4.66,STEEL)}
 G.b(j*9,17.62,0,1.4,1.07,16.38,red);G.b(0,18.68,j*5,28,.99,1.65,ruby);
 for(let i=0;i<4;i++)G.b(j*9.07,i*4.26,0,1,.54,14,ruby);
 }
 G.b(-1,18.68,0,5.93,2.18,11.8,red);G.b(-1,15.34,5.76,2.44,3.21,2.87,0xe4c766);
 for(let j=0;j<3;j++)for(let k=0;k<3;k++){
 box(69+j*4,.12,137+13*k,3.48,3.33,11.9,[0x466075,0x995345,0xc2ba9a][(j+k)%3])
 }
 // 实训场附属低层体量与校图标出的消防模拟区
 box(156,.04,123,21,9.62,23,WHITE,.44);
 box(156,9.65,123,21.42,.39,23.6,0xdbdfe1,.44);
 for(let t=0;t<3;t++){box(82+t*7,0,186,6.57,4.48,9,0xeee7da);box(82+t*7,4.5,186,6.7,.27,9.16,ROOF)}
 let Q=site(154,184,.36);Q.b(0,.01,0,27,6.42,17,WHITE);Q.roof(0,6.43,0,28,18,2.86,0x315777,6);
 for(let i=-3;i<=3;i++)Q.b(i*3.25,.7,8.63,2.06,5.11,.21,BLUE,1);
 // 水上训练中心主体、纵向白肋、深色玻璃窗与屋面池场
 patch(132,251,75,73,'#c4c5bc');
 box(133,0,248,56,15.26,43,0xe3dfd3);box(124,.05,267,40,13.81,16,0xdeddd7);
 for(let j=0;j<3;j++){
 box(124,1.1+4.23*j,275.12,36,3.27,.3,0x819fa9,0,1);
 box(124,4.37+4.23*j,275.19,39,.41,.91,WHITE);
 box(104.81,1.16+4.23*j,247,.51,3.12,35,0x98adad,0,1);
 }
 for(let k=-4;k<=4;k++)box(124+k*4.56,0,275.41,.51,13.91,.72,WHITE);
 box(124,13.88,267,40.75,.35,16.76,WHITE);
 box(150,4.16,271,11.94,.41,3.7,STEEL);terrace(axes(150,271),0,0,1.2,11,.51,4);
 let W=site(156,123,.44);for(let j of [-1,1])for(let i=0;i<2;i++)W.b(0,1.12+i*4.67,j*11.56,18,3.25,.25,BLUE,1);
 for(let j of [-1,1])W.b(10.51*j,1,0,.31,7.6,17,0x92b3bd,1);
 for(let i=0;i<3;i++)W.b(-6+5*i,10.07,6,4,.61,3,0x829396);
 box(133,15.28,248,56.3,.37,43.5,WHITE);box(133,15.68,248,54,.31,41,0x515b5f);
 box(149,.81,270,25,13.66,.61,0xa7c2cb,0,1);box(161,.42,242,.28,14.46,18,0xb4c9d4,0,1);
 for(let i=0;i<9;i++)box(161.18,.02,252+i*2,.71,15,.46,0x48606b);
 box(133,.66,226,49,13.9,.61,0x89aab8,0,1);for(let i=-4;i<=4;i++)box(133+i*5.76,0,225.5,.95,15,1.91,WHITE);
 actual5.quay.pool=[126,243];box(actual5.quay.pool[0],16,actual5.quay.pool[1],32,.47,24,WHITE);box(126,16.47,243,30,.18,22,0x309fc0);
 for(let i=-3;i<=3;i++)box(126,16.66,243+i*2.82,29.8,.032,.11,0xcce6ec);
 for(let j of [-1,1]){box(126+15.55*j,16.53,243,.25,.43,23.88,WHITE);box(126,16.53,243+11.5*j,31.2,.43,.35,WHITE)}
 for(let j=0;j<9;j++)box(151,16.12,231+3.61*j,10.65,1.07,2.92,0x93a5a4);
 box(162,6.12,242,5.61,.39,15.3,0x687677);shine(166,242,18);
 for(let x of [87,106,130,147,164]){decorTree(x,214,7);decorTree(x,279,7)}
 for(let i of [78,110,141])shine(i,154,28);
 // 育青桥灯架跟随桥梁曲线，在 campusBridges 中生成。
}

function sportsCourtGroup(){
 // 维修文件所列的北区球场数量，分区与 36 号运动区及相邻条形区对齐。
 let a=-pi/4;
 actual5.courts=[];
 function fenced(x,z,w,d,angle){
 let {f,b,post,p,pad}=site(x,z,angle);
 pad(0,0,w+2,d+2,'#bbc7b0');
 for(let k of [-1,1]){
 for(let h of [1,2.55,4.2]){b(0,h,k*d/2,w,.04,.06,0x26625b);b(k*w/2,h,0,.06,.04,d,0x26625b)}
 for(let i=0;i<=w;i+=4)b(i-w/2,.01,k*d/2,.084,4.35,.084,0x284c4c);
 for(let i=0;i<=d;i+=4)b(k*w/2,.01,i-d/2,.084,4.35,.084,0x284c4c);
 }
 }
 function sport(x,z,name,a){
 let {f,b,post,p,pad}=site(x,z,a);
 actual5.courts.push([x,z,name]);
 land.save();land.translate(x,z);land.rotate(a);
 function circle(x,z,r){land.beginPath();land.arc(x,z,r,0,TAU);land.strokeStyle='#e7ebd4';land.lineWidth=.23;land.stroke()}
 if(name==='网球'){
 patch(0,0,34,16,'#608b70');patch(0,0,23.77,10.97,'#507e9f');
 line('M-11.88 -5.48H11.88V5.48H-11.88Z M-11.88 -4.11H11.88M-11.88 4.11H11.88M-6.4 -4.11V4.11M6.4 -4.11V4.11M-6.4 0H6.4',.22,'#f2f0df');
 for(let j of [-1,1])post(0,j*6,0,1.1,.07,STEEL);
 for(let k=-15;k<=15;k++)b(0,.08,k*.399,.028,.92,.021,0x37544e);
 for(let k=0;k<6;k++)b(0,.1+k*.154,0,.021,.018,12,0x3b5f54);b(0,.98,0,.081,.09,12,WHITE)
 }else if(name==='篮球'){
 patch(0,0,32,17.6,'#467f78');patch(0,0,28,15,'#799c84');
 for(let j of [-1,1]){
 patch(j*11.17,0,5.6,5,'#bd7457');circle(j*8.42,0,1.81);
 post(14.44*j,0,0,3.28,.11,0x326459);b(j*13.83,3,0,1.45,.19,.14,STEEL);
 b(j*13.16,2.77,0,.09,1.09,1.88,WHITE);b(j*12.91,3.04,0,.55,.08,.47,0xb64c3e)
 }
 line('M-14 -7.5H14V7.5H-14Z M0 -7.5V7.5 M-14 -2.5H-8.4V2.5H-14 M14 -2.5H8.4V2.5H14',.26,'#edf0de');circle(0,0,1.8)
 }else{
 patch(0,0,37,21,'#438459');line('M-17 -9.5H17V9.5H-17Z M0 -9.5V9.5M-17 -5H-12V5H-17 M17 -5H12V5H17',.25,'#f2f1da');circle(0,0,3.2);
 for(let i of [-1,1]){b(i*17,2,0,.14,.14,3.2,WHITE);for(let j of [-1,1]){post(i*17,1.6*j,.04,2.02,.073,WHITE);beam(f(i*17,2,1.6*j),f(i*18,.09,1.6*j),.047,WHITE)}for(let j=-4;j<=4;j++)beam(f(i*17,2,.32*j),f(i*18,.09,.32*j),.012,WHITE)}
 }
 land.restore()
 }
 // 场地沿北区道路分带，网球场蓝底，篮球场红绿分色，长向五人场在灯塔西北侧。
 let F=site(302,-319,a);
 fenced(...F.p(26,0),177,98,a);
 for(let k=-2;k<=2;k++)for(let u of [60,95])sport(...F.p(u,k*17),'网球',a);
 for(let k=0;k<5;k++)for(let j=0;j<3;j++)sport(...F.p(-44+j*34,(k-2)*18),'篮球',a);
 for(let u of [-61,-29,41,114])for(let v of [-46,46]){
 let [x,z]=F.p(u,v),h=u===-29?25:u>41?8:12;
 beam([x,0,z],[x,h,z],.22,STEEL,6,.11);box(x,h,z,1.45,1,.58,WHITE,a);
 glow(x,h,z,2.3);shine(x,z,16,.54)
 }
 let M=site(200,-237,pi/4);
 fenced(...M.p(0,0),126,25,pi/4);M.pad(0,0,125,24,'#6c995e');
 for(let j=-1;j<=1;j++)sport(...M.p(40*j,0),'足球',pi/4);
 for(let j of [-60,-20,20,60])for(let k of [-1,1]){
 M.b(j,0,11.88*k,.2,12,.2,STEEL);M.b(j,11.72,11.88*k,1.78,.86,.27,WHITE);
 glow(...M.f(j,12,11.88*k),1.8);shine(...M.p(j,8*k),13,.73)
 }
 let A=site(221,-414,-.785);
 for(let u of [-48,0,48])for(let v of [-50,50]){
 A.b(u,0,v,.24,15,.24,STEEL);A.b(u,14.61,v,2.14,.84,.31,WHITE);
 glow(...A.f(u,15,v),2.8);shine(...A.p(u,v*.71),25)
 }
 line('M69 -354 L238 -185 L283 -182 M138 -345 L270 -196 M223 -200 L191 -158',5,'#c0c1b1');
 // 南区体育场临河看台
 let B=site(142,456,-.785);
 for(let i=0;i<9;i++){
 B.b(0,0,-i*.84,92,1+i*.55,.94,0xd6d4c6);
 for(let k=-4;k<=4;k++)B.b(k*10,1.04+i*.55,-i*.84,8.26,.34,.51,(k+i)%3?0xb2533b:0xe7c384)
 }
 for(let k=-6;k<=6;k++){
 let u=k*8.28;B.b(u,.09,-12,8.26,5.8,9,0x9f9382);B.b(u,1.33,-16.59,7.96,3.24,.26,0x47707e,18);
 B.b(u,5.43,-14,.42,7.34,.42,WHITE);
 beam(B.f(u,8.83,-14),B.f(u,13.11,3.87),.22,WHITE);
 beam(B.f(u,12.84,-14),B.f(u,13.23,4.26),.26,WHITE)
 }
 for(let i=0;i<18;i++){
 let u=-16.65+i*1.19,y=11.97+.03*i+.008*i*i;
 B.b(0,y,u,108,.29,1.23,i%2?0xdfdfd4:0xd8d9d2);
 }
 for(let k of [-1,1])B.b(52*k,0,-4.66,3.1,7.2,19.35,WHITE);
 let C1=site(118,394,-pi/4);
 for(let k=-1;k<=1;k++)for(let j=0;j<2;j++)sport(...C1.p(32.4*j-15.3,17.52*k),'篮球',-pi/4);
 actual5.courtsSouth=actual5.courts.splice(-6);
}
// 泰山科研楼。连续五层主楼包住中庭，东侧后退，三处有短廊连接的多边形报告厅在道路内侧。
function taishan(){
 actual5.taishan={center:[522,751],wings:[],halls:[]};
 patch(520,758,90,78,'#d2cdbf');
 let east=0xbec1c0;
 function wing(x,z,w,h,d,n){
 actual5.taishan.wings.push([x,z,w,d]);
 box(x,.12,z,w,h,d,0xd9d8d2);
 for(let j of [-1,1]){
 let f=axes(x,z,j>0?0:pi);
 face(f(-w/2+.8,.82,d/2+.04),f(w/2-.8,.82,d/2+.04),f(w/2-.8,h-.61,d/2+.04),f(-w/2+.8,h-.61,d/2+.04),0xe7e1d7,2,Math.round(w/3.46),n);
 for(let k=0;k<=n;k++)localBox(f,0,.43+k*(h-1)/n,d/2+.19,w,.48,.54,WHITE,j>0?0:pi);
 for(let i=0;i<=Math.round(w/7);i++)localBox(f,w*(i/Math.round(w/7)-.5),.3,d/2+.39,.32,h,.46,WHITE,j>0?0:pi);
 }
 box(x,h+.17,z,w+.79,.53,d+.79,WHITE);box(x,h+.74,z,w-.96,.11,d-.88,0x808789)
 }
 wing(511,768,64,20.83,17,5);wing(527,736,65,20.73,17,5);
 wing(508,751,23,20.79,17.76,5);wing(535,751,16,20.85,17.74,5);
 box(524,21.51,751,35,.63,21,WHITE);box(524,22.17,751,31,.53,17,0x88aeb3);
 for(let j=-5;j<=5;j++)box(524+j*2.86,22.71,751,.15,.15,17,0xdfe6dc);
 for(let j=-3;j<=3;j++)box(524,22.71,751+j*2.6,31,.15,.15,0xdfe6dc);
 box(523,0,751,12.4,5.65,17.8,0x918c83);box(523,5.66,751,12.4,14.5,17.8,0xb0d0d4,0,1);
 box(552,10.37,744.9,14.4,8.9,.43,0x648793,0,1);box(552,5.91,746.2,15,.41,4,0x5c727a);
 box(552,.04,744.9,13.1,5.67,.41,0xa0b4b9,0,1);
 for(let x of [492,511,530]){
 actual5.taishan.halls.push([x,783.85]);
 box(x,.02,779,6.12,4.87,9,0xb0c6ce,0,1);box(x,4.91,779,6.69,.49,9,WHITE);
 oval(x,.07,785.28,7.84,7.72,6.54,0xb1bbc2,1,0,4,1);
 for(let h of [.34,2.65,5.91,6.57])oval(x,h,785.28,8.1,7.93,.33,0xdddcd9,1,0,4);
 oval(x,6.92,785.28,7.54,7.37,.11,0xaa9389,1,0,4);
 oval(x,7.04,785.28,4.53,4.45,.19,0x8da3ae,1,0,4);
 for(let i=0;i<4;i++)box(x+C(i*pi/2)*7.79,.21,785.28+S(i*pi/2)*7.69,.41,6.69,.39,east)
 }
 for(let j=0;j<5;j++){box(479,.6+j*4.14,765,.33,3.63,8.3,0x8aa6ab,0,1);box(478.8,.33+j*4.14,765,.63,.22,8.48,WHITE)}
 for(let i=0;i<5;i++)for(let [x,z] of [[543.1,768],[559.6,736],[494.4,736]]){
 box(x,.91+4.02*i,z,.4,2.82,12.81,0x83a4af,0,1);box(x,3.83+4.02*i,z,.86,.47,14,WHITE)
 }
 patch(554,771,14,40,'#b1b1ae');for(let j=0;j<5;j++)patch(554,762+6.41*j,14,.33,'#efefef');
 for(let i=0;i<6;i++){decorTree(482+i*12,797,6.52);decorTree(476+i*12,721,6.17)}
 shine(550,750,17);shine(502,791,17);
}

