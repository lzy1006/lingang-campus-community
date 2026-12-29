// 2024 年临港管委会拓展工程总平面图。按图上轮廓和尺寸换算后平移到校图坐标。
// 65、66 楼与公示图中 1#、2# 的对应由 2026 版校园图的相对位置判定。
const heights={};
function measured(name,h,fn){
 let start=ptr;fn();let top=0;
 for(let k=start+1;k<ptr;k+=12)top=Math.max(top,buf[k]);
 heights[name]=+top.toFixed(2);if(Math.abs(top-h)>.06)throw Error(name+' 高度与工程控制值不符')
}
function apartments(){
 const a=pi/4;
 function dorm(x,z,num){
 const f=axes(x,z,a),b=(u,y,v,w,h,d,c,m=0)=>localBox(f,u,y,v,w,h,d,c,a,m);
 const wall=0xe4dfd6,iron=0x454f57,bronze=0xa56d55;
 foundation(x,z,58.5,21.6,a);
 b(0,.02,0,57.8,.48,19.8,0x9b9a93);
 b(0,.5,0,55,4.6,14.6,0xb4ced6,1);
 for(let side of [-1,1])for(let u=-27;u<=27;u+=4.5)b(u,.5,side*8.75,.64,5,.67,wall);
 b(0,5,0,57.8,.64,20.2,wall);
 // 高层标准段由十四组阳台、金属护栏与白色竖向框架构成
 b(0,5.61,0,56,51.5,15.1,0xc7d7de,1);
 for(let j=0;j<14;j++){
 let y=5.55+j*3.69;
 b(0,y,8.74,57.9,.29,3.08,wall);b(0,y+.31,10.1,57.5,.459,.12,0x8c5549);
 b(0,y+.827,10.13,57.5,.068,.068,0x777b7e);b(0,y+.913,10.13,57.5,.043,.064,iron);
 b(0,y+1.08,10.1,57.65,.084,.19,iron);
 b(0,y+.388,10.184,57.7,.117,.072,0xb06d53);
 b(0,y+3.14,8.11,56.58,.207,1.27,0x713f35);
 for(let side of [-1,1]){
  b(side*29.02,y+.091,-2.42,.097,2.87,2.42,0x3d4247);
  b(side*29.071,y+2.742,-2.42,.078,.537,2.34,0x8a5447);
  b(side*29.084,y+1.38,-2.42,.077,1.34,2.11,0x667a85,1);
  b(side*29.146,y+1.29,-2.42,.038,1.514,.055,iron);
  b(side*29.007,y+.135,6.75,.105,3.23,1.3,0x454946);
  for(let q of [1.08,1.39])b(side*29.066,y+q,6.75,.074,.049,1.41,0xa8a9a4)
 }
 b(0,y+3.33,7.94,55,.35,.83,0x66564c);
 b(0,y,-7.96,50,.64,.92,wall);
 b(0,y+2.76,-7.84,49,.86,.76,wall);
 for(let u=-26.5;u<=27;u+=4.42){
 b(u,y+.41,10.18,.095,.71,.13,iron);
 b(u,y+.3,8.21,.18,2.95,1.5,0xd4cbbb)
 }
 }
 for(let i=-3;i<=3;i++){
 b(i*8.95,5,9.82,i===0?1.6:.88,53,1,wall);
 b(i*7.87,5,-7.98,1.18,53,1.46,wall)
 }
 for(let k of [-1,1]){
 b(k*28.21,5,3.07,1.46,54.9,14.61,wall);
 b(k*24.5,5,-5.76,3.9,54.8,8.15,wall);
 for(let j=1;j<15;j++)b(k*28.96,5+j*3.69,3,.07,.077,14.8,0xafa99e);
 b(k*25.98,5,-8.14,1.22,52.3,3.12,0xb3bfbe,1);
 b(k*27.52,5,8.97,2.65,54.3,2.2,wall);
 b(k*19.3,56.98,-4.5,7,2.81,6.2,0xb2b6b4)
 }
 b(0,57.13,0,57.9,.47,20.25,0xc3c0b5);
 b(0,57.63,2.24,53,.1,9.5,0x93a653);
 for(let k of [-1,1]){
 b(0,57.56,9.87*k,57.9,2.44,.47,wall);
 b(28.63*k,57.57,0,.57,2.43,20,wall)
 }
 b(0,57.57,-5.9,48,2.16,3.5,0x858e95);
 b(0,59.72,-5.9,48,.25,3.7,wall);
 b(0,3.97,10.65,11,.42,5.21,0xe1d8c2);
 b(0,.18,11,11,.3,5,0xc9bfb1);
 for(let s of [-1,1]){
  for(let j=0;j<10;j++)b(29.01*s,5.012,-3.86+j*1.532,.049,52.71,.023,0xbbb5ac);
  for(let k=-17;k<=17;k++)b(k*1.394,57.59,10.19,.107,2.384,.283,0x978e82);
 }
 let front=site(...site(x,z,a).p(29.162,2.027),a-pi/2),M=front.f;
 for(let [r,d,c] of [[.938,0,0x989fa3],[.829,.017,0x1e3b52]])for(let k=0;k<28;k++){
  let q=M(0,14.56,d),point=j=>M(Math.cos(j*TAU/28)*r,14.56+r*Math.sin(TAU*j/28),d);
  face(q,point(k),point(k+1),q,c)
 }
 panel(M,0,14.001,.041,1.121,1.086,String(num),'#fffdf7',{glass:true,font:'Arial'});
 
 }

 // 总图两楼中心的东西错位约 23 m，南北差约 54 m，旋转到校方示意图的坐标。
 measured('65号楼',60,()=>dorm(515,-381,65));measured('66号楼',60,()=>dorm(569,-403,66));
 measured('公寓连体',7,()=>{
 let f=axes(542,-392,a);
 localBox(f,3,.1,0,16.1,6.31,35,0xbac7c9,a,1);
 localBox(f,-8,.12,1,7.6,6.31,19,0xded8ca,a);
 localBox(f,3,5.587,0,17.4,1.413,37,WHITE,a);
 for(let i of [-1,1]){
  localBox(f,11.34,.076,10.9*i,.338,5.527,12.52,0x824035,a);
  for(let u=0;u<32;u++)localBox(f,11.56,.107,(5.19+u*.389)*i,.681,5.476,.142,0x67322a,a);
 }
 localBox(f,11.57,.082,0,.18,5.431,9.31,0x284752,a,1);
 for(let k=-4;k<5;k++)localBox(f,11.683,.09,k*1.08,.143,5.45,.118,0x4e5353,a);
 
 for(let j=-2;j<=2;j++)localBox(f,11.12,.1,j*6,.45,6.38,.47,0x9f6f49,a);
 for(let i=0;i<3;i++){let [x,,z]=f(i*5-2,0,0);patch(x,z,3,28,'#a2ae65',a);localBox(f,i*5-2,6.99,0,3,.01,28,0x92a452,a)}
 });
 for(let t of [-1,1]){
 const f=axes(542,-392,a);
 for(let k=-3;k<=3;k++){let [x,,z]=f(22*t+k*2,0,k*2);tree(x,z,4.5)}
 }
 // 新宿舍旁的蓝底中英路牌，三块各指向相应的支路。
 const pole=site(596.27,-364.16);pole.post(0,0,.012,4.696,.085,0xe4e5e1);
 for(let [angle,h,title,label,left] of [[pi/4,3.293,'泽慧路','Zehui Rd.',1],[pi*1.25,3.24,'江顺路','Jiangshun Rd.',0],[-pi/4,4.011,'航务大道','Hangwu Ave.',0]]){
  let P=site(596.27,-364.16,angle);
  P.b(1.166,h,0,2.166,.638,.146,0xe0e4e5);P.b(1.166,h+.058,0,2.024,.519,.161,0x22374c);
  for(let j of [0,pi]){
    let Q=site(...P.p(1.166,0),angle+j),c=j?-1:1;
    panel(Q.f,0,h+.085,.087,1.134,.459,title,'#ffffff',{latin:label,glass:true});
    Q.b(c*.725,h+.304,.088,.302,.047,.022,0xeaecee);for(let l of [-1,1])beam(Q.f(c*.878,h+.328,.091),Q.f(c*.763,h+.326+l*.087,.091),.027,0xe5e7e9);
    Q.b(-c*.793,h+.269,.088,.094,.096,.022,0xeaeceb)
  }
 }
 // 相邻 63、64 楼官网确认 16 层，总高未找到竣工测量数据。
 block(436,-402,43,15,16,a,1);block(468,-376,38,15,16,a,1);
}
function fourth(){
 // 规划图上取点。相互垂直的两条校园主路在公示图中与图边约成 45 度。
 const tr=([u,v])=>[890+((u-860)-(v-490))*.197,-98+((u-860)+(v-490))*.197];
 const pts=(p)=>p.map(tr);
 function stripWing(path,h,levels,width=21.1){
 let ps=pts(path);
 const direction=j=>Math.atan2(ps[j+1][1]-ps[j][1],ps[j+1][0]-ps[j][0]);
 for(let j=1;j<ps.length;j++){
 let [x,z]=ps[j-1],[X,Z]=ps[j],a=Math.atan2(Z-z,X-x),w=Math.hypot(X-x,Z-z)+3.9;
 let mid=[(x+X)/2,(z+Z)/2],f=axes(...mid,a);
 const b=(u,y,v,W,H,D,c,m=0)=>localBox(f,u,y,v,W,H,D,c,a,m);
 foundation(...mid,w,width,a);
 // 深色架空层，主翼上部为竖窄窗，局部挑空平台
 b(0,.1,0,w-.25,5.73,width-3.2,0xa9b8bf,1);
 b(0,5.78,0,w,h-7.42,width,0xefece3);
 b(0,5.54,0,w+.2,.68,width+.22,0x9b9e9a);
 let count=Math.max(2,Math.round((w-4)/2.83)),floor=(h-7.85)/(levels-1);
 for(let s of [-1,1]){
 for(let k=0;k<count;k++){
 let q=(w-4)/count,u=(k-(count-1)*.5)*q;
 if(k%7===6)continue;
 let v=s*(width*.5+.041);
 // 连续实体侧壁间嵌深窗框，阴影与外墙分色
 b(u,6.16,v,q*.575,h-8.2,.19,0x64717b);
 for(let row=0;row<levels-1;row++){
 let y=6.28+floor*row;
 b(u,y,v+.126*s,q*.542,floor*.82,.088,0x94a7b3,1);
 b(u,y+floor*.82,v+.12*s,q*.596,.21*floor,.32,0xf0eee7)
 }
 if(k%2===0)b(u,.09,(width*.5-.37)*s,.5,5.68,.68,0xe8e6de)
 }
 for(let k=-2;k<=2;k++)if(Math.abs(k)*3.1<width*.44){
 let v=k*3.1;
 b(s*w/2,6.3,v,.18,h-8.1,1.45,0xb3c8d2,1);
 for(let row=1;row<levels-1;row++)b(s*w/2,6.1+row*floor,v,.24,.82,1.54,WHITE)
 }
 }
 // 顺折线的角平分线拼接屋面。内外侧边沿只做连续的一道女儿墙。
 const L=w-3.9,lead=j>1?Math.tan((a-direction(j-2))/2):0,tail=j+1<ps.length?Math.tan((direction(j)-a)/2):0;
 const P=(s,v,y)=>f(s*L/2+(s<0?(j>1?v*lead:-2.1):(j+1<ps.length?-v*tail:2.1)),y,v);
 function flat(lo,hi,y,c){face(P(-1,hi,y),P(1,hi,y),P(1,lo,y),P(-1,lo,y),c,0,1,1,[0,1,0])}
 function ribbon(v,lo,hi,c){face(P(-1,v,lo),P(1,v,lo),P(1,v,hi),P(-1,v,hi),c,0,1,1,[S(a)*-Math.sign(v),0,C(a)*Math.sign(v)])}
 const r=width*.5+.25;
 flat(-r,r,h-1.19,0xb7bab2);flat(-2.95,6.6,h-1.10,0x889c54);
 for(let v of [-3.3,6.8])flat(v,v+.28,h-1.05,0xe4e2d8);
 for(let k of [-1,1]){
 ribbon(k*r,h-2.1,h,0xefeee5);ribbon(k*(r-.56),h-1.24,h,0xc6c6bf);
 flat(k*r,k*(r-.56),h,WHITE);
 if(k<0?j===1:j===ps.length-1)b(k*(L/2+1.92),h-2.1,0,.51,2.1,width+.52,WHITE)
 }
 b(0,h-1.22,-6.29,L-8,.82,4.37,0xb3b5ae);
 b(-L*.28,h-1.21,-.5,5.8,1.15,4,0x9ca5a7);
 if(j<ps.length-1){
 let q=direction(j)-a,sw=width*.5/Math.cos(q/2);
 let A=axes(X,Z,a+q/2);
 localBox(A,0,5.42,-Math.sign(q)*(sw-1.61),4.9,h-6.85,3.2,0xe8e7de,a+q/2)
 }
 }
 }
 let outline=pts([[470,598],[869,204],[1287,551],[1172,696],[569,735]]);
 fill(outline,'#d6d2c5');let [x,z]=tr([858,491]);ellipse(x,z,32,15,'#90a864',pi/4);
 measured('第四教学区八层翼',42.9,()=>stripWing([[786,382],[1005,382],[1162,539]],42.9,8));
 measured('第四教学区七层翼',38.7,()=>stripWing([[619,663],[685,598],[910,598],[980,529]],38.7,7));
 const [A,B]=pts([[975,544],[1051,466]]);
 corridor(...A,...B,5.7,17);corridor(...A,...B,23,17);
 let [p,q]=pts([[589,558],[784,386]]);corridor(...p,...q,5.31,8.4);
 let [u,v]=tr([595,565]);box(u,0,v,26,8.1,27,0xe4e4de);box(u,8.1,v,27,.6,28,WHITE);
 for(let xy of [[837,472],[881,488],[804,528],[773,532],[837,518],[747,502]]){
 let [x,z]=tr(xy);tree(x,z,4.5)
 }
 const [x1,z1]=tr([799,640]),f=axes(x1,z1,pi/4);
 const b=(u,y,v,w,h,d,c,m=0)=>localBox(f,u,y,v,w,h,d,c,pi/4,m);
 b(0,4.86,1.58,34,.49,7.86,0xa98e6a);b(0,5.28,1.57,34.23,.14,8.03,0xe8e4d9);
 b(0,.2,-.8,22,4.72,4.1,0x94acb2,1);
 for(let i=-5;i<=5;i++)b(i*2,.48,1.33,.14,4.18,.23,0xb89c7a);
 for(let i=-2;i<=2;i++)b(i*7.8,.26,4,.37,4.66,.53,0x9a856d);
 for(let j=0;j<5;j++)b(0,.015,j*.59+3,31.3+.45*j,.895-.17*j,6.1,0xd0ccbd);
 for(let k of [-1,1]){
 for(let j=0;j<8;j++)b((17.8+j*.53)*k,0,2.76,.2,4.83,.47,0xad9170);
 for(let i of [0,1]){
 let u=k*(20+i*7),v=i?10:11.4;
 let [x,,z]=f(u,0,v);b(u,.025,v,7.3,.45,5.7,0xe1dace);b(u,.451,v,6.91,.37,5.16,0x7d964c);
 tree(x,z,5.6+i*.74,.63);for(let j of [-2,2]){let [X,,Z]=f(u+j,0,v+1.7);tree(X,Z,2,.4)}
 }
 for(let j=0;j<4;j++)b(k*(32+j*.52),0,1,.21,5.9,.57,0xbfb6a6)
 }
 for(let [x,z] of [[937,-60],[944,-64],[933,-69],[910,-49],[913,-50],[819,-80],[811,-91],[904,-163],[911,-161]]){
 ellipse(x,z,4,3,'#899d59');tree(x,z,6.1)
 }
}
function innovation(){
 // 横向 u 沿校图的五号门入校直路，进深 v 指向隔街的大礼堂。中央凹庭，层叠圆角挑檐。
 const a=hk.axis,f=hkPoint,b=(u,y,v,w,h,d,col,m=0)=>localBox(f,u,y,v,w,h,d,col,a,m);
 const stone=0xedece7,metal=0xbfc7c7,blue=0xc3d7dd,ink=0x697880;
 const pad=(u,v,w,d,c)=>{let [x,,z]=f(u,0,v);patch(x,z,w,d,c,a)};
 const light=(u,v,r)=>{let [x,,z]=f(u,0,v);shine(x,z,r,.95)};
 function ribbon(u,v,w,d,r,y,h,c,m=0,lid=false){
 let p=[],W=w*.5,D=d*.5;
 for(let j=0;j<4;j++){
 let X=u+(j===1||j===2?1:-1)*(W-r),Z=v+(j<2?1:-1)*(D-r);
 for(let i=0;i<=5;i++){
 let t=pi-(j+i/5)*pi*.5;p.push([X+C(t)*r,Z+S(t)*r]);
 }
 }
 let s=0;for(let i=0;i<p.length;i++){
 let [x,z]=p[i],[X,Z]=p[(i+1)%p.length],l=Math.hypot(X-x,Z-z);
 let A=f(x,y,z),B=f(X,y,Z),D=f(x,y+h,z),E=f(X,y+h,Z);
 face(A,B,E,D,c,m,l,h,null,s,0);s+=l;
 if(lid){let t=f(u,y+h,v);face(D,E,t,t,c,0,1,1,[0,1,0]);t=f(u,y,v);face(B,A,t,t,c,0,1,1,[0,-1,0])}
 }
 }
 measured('航运科技创新大楼',49.1,()=>{
 const initialVertex=ptr;
 foundation(hk.x,hk.z,126,54,a);
 pad(0,24,39,32,'#d4cfc2');for(let i=-5;i<=5;i++)pad(i*3.57,24,.37,32,'#a5a59d');
 pad(0,40,15,7,'#c8c5bb');
 for(let j=-4;j<=4;j++)patch(1064,hk.z+j*1.22,11,.49,'#e3dfcd');
 for(let j of [-1,1]){
 pad(j*41,33,39,8,'#86a466');pad(j*23,39,4,19,'#90ac75');
 for(let i=0;i<5;i++)b(j*(25+i*8),.08,31,7,.54,2.05,0x788e4d);
 }
 // 三层裙房和内缩中厅
 b(0,.03,-10,69,16.62,31,blue,1);
 for(let j=0;j<3;j++){
 let y=j*5.54;
 b(0,y+4.5,-9.9,70,1.08,35,stone);
 b(0,y+4.35,-9.9,70,.16,35.4,ink)
 }
 for(let j of [-1,1]){
 for(let k=0;k<3;k++){
 let u=j*43.7,y=k*5.54;
 ribbon(u,0,44.7,48.5,5.5,y,5.54,blue,1);
 ribbon(u,0,47.1,50.6,6,y+3.8,1.53,stone,0,true);
 for(let t of [3.94,4.39,4.84])ribbon(u,0,47.28,50.78,6.06,y+t,.102,metal);
 ribbon(u,0,47.86,51.32,6.3,y+5.3,.25,WHITE,0,true);
 for(let i=-2;i<=2;i++)b(u+i*7.6,y,24.46,.36,3.8,.43,stone);
 }
 ribbon(j*43.7,0,44.9,48.4,5.6,16.65,.2,0x799462,0,true);
 for(let i=-2;i<=2;i++)b(j*43.7+i*6.3,16.82,22.1,5.92,.51,1.37,0x718a49)
 }
 // 屋顶天井、百叶、栏板与白色连续阳台带
 for(let k of [-1,0,1]){
 let u=k*46,v=k?1:-10;
 let w=k?35.7:37.7,d=k?38.6:27;
 ribbon(u,v,w-3,d-3,3.4,16.74,30.4,blue,1);
 for(let j=0;j<5;j++){
 let y=17.4+j*6.04;
 ribbon(u,v,w,d,4,y,.62,stone,0,true);
 ribbon(u,v,w-.14,d-.14,4,y+.62,.82,0xadbec2);
 ribbon(u,v,w+.1,d+.1,4,y+1.45,.092,ink);
 for(let side of [-1,1])for(let i=-4;i<=4;i++){
 b(u+i*3.45,y+.6,v+side*(d*.5-1.21),i%3?.17:.53,5.44,.58,stone);
 b(u+side*(w*.5-1.21),y+.6,v+i*(d-12)/8,.51,5.44,i%3?.17:.49,stone)
 }
 }
 ribbon(u,v,w+.38,d+.38,4.2,47.22,.76,stone,0,true);
 ribbon(u,v,w-1,d-1,4,47.98,.12,0x677f91,0,true);
 for(let j=-2;j<=2;j++)for(let side of [-1,1])b(u+j*5.9,48.1,v+side*(d*.25+1.4),5.63,.089,d*.43-4,j%2?0x60869f:0x547b96);
 b(u,48.1,v,18,1,10,0xf4f4ed);
 for(let s of [-1,1]){
 b(u,48.88,v+s*(d/2-1.21),w-5,.14,.12,metal);b(u+s*(w/2-1.21),48.88,v,.12,.14,d-5,metal);
 for(let i=-4;i<=4;i++){
 b(u+i*(w-5)/8,48.02,v+s*(d/2-1.21),.076,.96,.08,metal);
 b(u+s*(w/2-1.21),48.02,v+i*(d-5)/8,.08,.96,.076,metal)
 }
 }
 }
 // 2024-12-04 校方照片 3。阶梯形玻璃洞口，灰白间隔横带，两组 V 形拉杆托起 12 跨雨篷。
 b(0,.02,6.43,42,16.78,5.21,0xbcc3c4);
 for(let i=0;i<6;i++)b(0,1.53+i*2.73,9.04,42,1.15,.13,0xedeae3);
 for(const [y,h,w] of [[.62,6.94,36],[7.56,4.06,26],[11.62,2.11,18.5]]){
 b(0,y,9.16,w,h,.24,0xacc6cf,1);
 for(let i=-Math.floor(w/2.5);i<=Math.floor(w/2.5);i++)b(i*1.25,y,9.33,.075,h,.13,0x415264)
 }
 // 低位深色风除门斗、双扇门、拉手和窗间梁
 for(let [y,w] of [[3.83,36],[5.77,36],[7.56,36],[9.37,26],[11.59,26]]){
 b(0,y,9.39,w,.098,.154,0x3a4b57)
 }
 b(0,.9,9.64,15.1,3.04,.71,0x8da9ba,1);
 b(0,3.76,9.9,15.7,.45,1.48,0x303b44);
 b(0,.93,9.9,15.67,.14,1.56,0x879b9e);
 for(let j=-2;j<=2;j++){
 let u=j*2.92;
 b(u,.97,10.19,2.82,2.83,.27,0x263c48);
 for(let k of [-1,1]){
 b(u+.69*k,1.07,10.37,1.24,2.56,.09,0x61848c);
 b(u+.69*k,2.17,10.44,1.26,.12,.05,0x83c3d3);
 b(u+.14*k,1.58,10.55,.052,1.04,.082,0xdde5df)
 }
 b(u,3.81,10.64,2.48,.031,.036,0xabc2c7);
 glow(...f(u,3.73,10.54),1.25,0xffedbf)
 }
 for(let j=0;j<5;j++)b(0,.034,19+j*4,31,.028,.09,0xadaea3);
 for(let j of [-1,1])for(let k of [6.36,10.05,.66]){
 let p=f(k*j,k===6.36?9.43:12.97,k===6.36?14.78:9.43);
 b(k*j,p[1]-.11,k===6.36?14.78:9.43,.36,.29,.28,0x657581)
 }
 for(let i=-5;i<=5;i++)b(i*1.46,.91,10.05,.11,3.05,.12,ink);
 for(let j=0;j<6;j++)b(0,.02,11.3+j*.57,33+.46*j,.96-.153*j,4.4,0xd1cdc3);
 b(0,9.25,12.1,25.65,.17,5.72,0xb6d6da);
 for(let j=0;j<=4;j++)b(0,9.1,9.49+1.35*j,25.83,.16,.12,stone);
 for(let i=-6;i<=6;i++)b(i*2.09,9.14,12.21,.126,.16,5.91,stone);
 for(let j of [-1,1])for(let i of [.66,10.05])beam(f(i*j,12.97,9.42),f(6.34*j,9.43,14.81),.07,WHITE,7);
 b(0,13.79,9.13,19.19,2.54,.31,0xd9d5cf,14);
 b(0,13.78,9.32,19.19,.86,.14,0xebe7df,14);
 const start=ptr;
 hk.cn='航运科技创新大楼';hk.en='Shipping Science and Technology Innovation Building';
 panel(f,0,13.88,9.48,13.96,2.21,hk.cn,'#254780',{latin:hk.en,glass:true,font:'SimSun'});
 hk.wall=Array.from(buf.slice(start,start+72));hk.entrance=f(0,2.8,10.06);hk.towers=[-46,0,46].map(u=>f(u,47.98,u?1:-10));
 light(0,15,19);light(0,32,16);
 for(let j of [-1,1]){
 b(j*18,.1,12.3,4.1,.48,2.2,0x6e914c);

 for(let u of [20,28,36,44,52]){let [x,,z]=f(j*u,0,38.6);box(x,0,z,.31,.88,.31,ink,a);glow(x,.95,z,1.7)}
 }
 // 缩合纵向三塔间距，保持门厅进深、层高及相对于街道的退界。
 for(let i=initialVertex+2;i<ptr;i+=12)buf[i]=hk.z+(buf[i]-hk.z)*.90;
 for(let i=2;i<hk.wall.length;i+=12)hk.wall[i]=hk.z+(hk.wall[i]-hk.z)*.90;
 hk.towers.forEach(p=>p[2]=hk.z+(p[2]-hk.z)*.90);
 for(let j of [-1,1])for(let i of [5,10]){let [x,,z]=f(i*j*.9,0,14.7);glow(x,9.08,z,3.5)}
 })
}
