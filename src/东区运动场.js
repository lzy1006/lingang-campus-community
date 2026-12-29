// 共享区南侧场地。按北向校位局部坐标读点，横向向东、纵向向南。模型米。
const courtScale=.175*Math.SQRT2;
const eastPoint=(u,v)=>[610+(u-v+1210)*.175,-353+(u+v-1410)*.175];
function eastCourts(){
 const a=pi/4,white=0xf9f7e9,net=0x446b61,iron=0x386665,ochre=0xc36b46;
 const floor=.056, Q=(u,v,r=0)=>site(...eastPoint(u,v),a+r);
 const A=actual5.east={futsal:[],basket:[],small:[],shaded:[],lights:[],axis:a};
 const path=(r,w=2.6)=>line(r.map(e=>eastPoint(...e)),w,'#c4bdad');
 const slab=(u,v,w,d,c)=>{let P=Q(u,v);P.pad(0,0,w*courtScale,d*courtScale,'#7b8f6b');P.b(0,.001,0,w*courtScale,floor-.001,d*courtScale,c)};
 function arc(F,r,y,c,lo=0,hi=TAU,u=0,v=0,w=.096,n=32){
 let P=(i,j)=>F.f(u+(r+j)*C(lo+i*(hi-lo)/n),y,v+(r+j)*S(lo+i*(hi-lo)/n));
 for(let i=0;i<n;i++)face(P(i,0),P(i+1,0),P(i+1,w),P(i,w),c,0,1,1,[0,1,0])
 }
 function paint(F,x,z,W,D,c=white,y=.078){
 let p=(u,v)=>F.f(x+u*W/2,y,z+v*D/2);face(p(-1,1),p(1,1),p(1,-1),p(-1,-1),c,0,1,1,[0,1,0])
 }
 function frame(F,w,d){
 for(let j of [-1,1]){paint(F,0,d*j,w*2,.112);paint(F,w*j,0,.112,d*2)}
 }
 function fence(u,v,U,V,height=4.1,gap=0){
 let [x,z]=eastPoint(u,v),[X,Z]=eastPoint(U,V),W=Math.hypot(X-x,Z-z),d=Math.atan2(Z-z,X-x);
 let F=site((x+X)/2,(z+Z)/2,d),n=Math.ceil(W/4);
 for(let i=0;i<=n;i++)if(i!==gap||!gap)F.post(-W/2+i*W/n,0,.01,height,.071,iron);
 let span=(l,r)=>{
 for(let y of [.10,height*.56,height])F.b((l+r)/2,y,0,r-l,.062,.057,iron);
 nearJob((x+X)*.5,(z+Z)*.5,W/2,()=>{
 for(let i=l;i<r;i+=.31)F.b(i,.13,0,.013,height-.15,.013,net);
 for(let y=.18;y<height;y+=.27)F.b((l+r)/2,y,0,r-l,.013,.013,net)
 })
 };
 if(gap){let mid=-W/2+gap*W/n;F.post(mid-1.19,0,0,height,.073,iron);F.post(mid+1.19,0,0,height,.073,iron);
 span(-W/2,mid-1.2);span(mid+1.2,W/2)}else span(-W/2,W/2)
 }
 function light(u,v,h=13){
 let [x,z]=eastPoint(u,v),F=Q(u,v);A.lights.push([x,z,h]);
 F.post(0,0,0,h,.132,0x747d80);F.b(0,h-.53,0,2.33,.13,.21,iron);
 for(let i of [-.74,0,.74]){F.b(i,h-.45,0,.66,.55,.36,0x425660);F.b(i,h-.43,0,.589,.455,.38,0xb9bfb8,20)}
 glow(x,h,z,3.6);shine(x,z,h*1.6,.86)
 }
 // 条带状人造草足球区，球场按图为东西向。每块分别画边界、角球、球门区。
 path([[141,1294],[1102,1294],[1401,994]],4.2);
 path([[800,672],[800,1262]],2.5);path([[926,637],[825,637],[760,693]],2.6);
 path([[971,626],[1048,551],[1121,513],[1250,398]],3.3);
 path([[971,626],[1127,644],[1315,658],[1344,842],[1315,1038]],2.8);
 for(let v of [768,964,1160]){
 let F=Q(959,v);A.futsal.push(F.p(0,0));slab(959,v,282,192,0x427b48);
 for(let i=0;i<17;i++)paint(F,4*(i-8),0,4.005,46.2,i%2?0x62a564:0x498a4d,.062);
 frame(F,32.6,21.82);paint(F,0,0,.14,43.6);arc(F,5.31,.08,white);
 paint(F,0,0,.31,.31);
 for(let j of [-1,1]){
 let u=j*32.6;
 for(let k of [-1,1]){
 paint(F,u-j*4.32,11.76*k,8.64,.115);paint(F,u-j*1.81,k*5.7,3.62,.115);
 let t=Math.atan2(-k,-j);
 arc(F,.72,.087,white,t-pi/4,t+pi/4,u,21.8*k,.082,6);
 F.post(u,k*2.45,.09,2.42,.077,white);beam(F.f(u,2.47,k*2.45),F.f(u+j*1.92,.11,k*2.45),.066,white)
 }
 paint(F,u-j*8.64,0,.128,23.54);paint(F,u-j*3.62,0,.11,11.4);paint(F,u-j*6.4,0,.24,.24);
 arc(F,3.94,.081,white,j===1?2.18:-.96,j===1?4.10:.96,u-j*6.4,0);
 F.b(u,2.41,0,.135,.15,5.04,white);F.b(u+1.92*j,.083,0,.125,.125,5.04,white);
 nearJob(...F.p(u,0),6,()=>{
 for(let k=-12;k<=12;k++)beam(F.f(u,2.45,k*.196),F.f(u+1.92*j,.152,k*.196),.019,0xe3e7dc,3);
 for(let k=0;k<11;k++)F.b(u+j*k*.178,2.42-.214*k,0,.018,.02,4.85,0xebeedf)
 })
 }
 }
 for(let v of [667,866,1062,1261])fence(815,v,1102,v,5.7);
 for(let u of [815,1102])for(let v of [670,866,1062])fence(u,v,u,v+195,5.7,6);
 for(let v of [666,866,1062,1264])for(let u of [810,1106])light(u,v,15);
 // 西区主场为橙红边带、绿色场芯。东区保留旧地坪与较淡的小圆区。
 function basket(u,v,old){
 let F=Q(u,v,pi/2);A.basket.push([...F.p(0,0),old?'east':'west']);
 paint(F,0,0,29.83,16.26,old?0x90ae87:0x70a26b,.063);
 frame(F,13.74,7.49);paint(F,0,0,.10,15);arc(F,1.79,.081,white);
 for(let j of [-1,1]){
 paint(F,j*10.89,0,5.68,4.86,old?0xab936d:ochre,.069);
 for(let k of [-1,1])paint(F,j*10.89,k*2.42,5.67,.096);
 paint(F,j*8.04,0,.105,4.93);arc(F,1.77,.083,white,0,TAU,j*8.04);
 arc(F,6.47,.082,white,j===1?pi/2:-pi/2,j===1?pi*1.5:pi/2,j*12.1);
 let col=old?0x416366:0x215552;
 F.b(j*14.64,.082,0,.31,3.16,.32,col);F.b(j*14.63,.064,0,.59,1.79,.57,0x335355);
 F.b(j*13.65,3.19,0,2.27,.155,.19,col);beam(F.f(j*14.6,2.3,0),F.f(j*12.88,3.25,0),.079,col);
 F.b(j*12.58,2.86,0,.13,1.14,1.89,0xdce6e3);
 F.b(j*12.491,3.02,0,.051,.62,.93,0x9f6553);F.b(j*12.46,3.095,0,.04,.464,.79,white);
 nearJob(...F.p(12.52*j,0),3,()=>{
 let P=(i,h)=>F.f(j*12.14+C(i*pi/6)*(.181+h*.071),2.74+.366*h,S(i*pi/6)*(.181+h*.071));
 for(let i=0;i<12;i++){
 beam(P(i,1),P(i+1,1),.029,0xdc5729,4);beam(P(i,1),P(i+2,0),.012,WHITE,3);beam(P(i+2,1),P(i,0),.01,WHITE,3)}
 })
 }
 }
 for(let j=0;j<3;j++){
 let v=947+125*j,n=j?4:3;
 slab(809-n*36,v,72*n,125,0xb27057);
 for(let i=0;i<n;i++)basket(773-i*72,v,false);
 let m=747+126*j;slab(1212,m,204,126,0x7d9270);
 for(let i=0;i<3;i++)basket(1144+i*68,m,true)
 }
 slab(1144,1125,68,126,0x7e936f);basket(1144,1125,true);
 // 西南四块短场，中央有横网，按排球尺寸表达。
 for(let [u,v] of [[378,1213],[437,1213],[496,1213],[496,1116]]){
 let F=Q(u,v,pi/2);A.small.push(F.p(0,0));slab(u,v,58,96,0xaf7655);
 paint(F,0,0,20.2,11.42,0x769863,.066);frame(F,9,4.5);paint(F,0,0,.108,9);
 for(let j of [-1,1]){paint(F,3*j,0,.1,9);F.post(0,j*5.1,0,2.46,.067,iron)}
 F.b(0,2.35,0,.067,.062,10.2,white);
 nearJob(...F.p(0,0),6,()=>{for(let i=-24;i<=24;i++)F.b(0,1.49,i*.209,.019,.86,.018,net);for(let i=0;i<5;i++)F.b(0,1.5+i*.17,0,.021,.019,10.1,net)})
 }
 for(let [u,v,U,V] of [[340,1264,808,1264],[594,879,808,879],[594,879,594,1006],[594,1006,516,1006],[515,1006,515,1064],[515,1064,460,1064],[460,1064,460,1162],[460,1162,339,1162],[339,1162,339,1264],[1113,674,1316,674],[1316,674,1316,1059],[1316,1059,1180,1059],[1180,1059,1180,1192],[1180,1192,1114,1192]])fence(u,v,U,V,3.68,Math.hypot(u-U,v-V)>165?5:0);
 for(let [u,v] of [[512,1137],[584,889],[685,878],[516,1268],[705,1268],[1324,730],[1324,962],[1192,1072]])light(u,v);
 for(let [u,v,w] of [[414,1098,8],[490,1017,8],[548,959,9]]){
 let P=Q(u,v,a);P.pad(0,0,w+1,4,'#abab9c');P.b(0,2.45,0,w,.18,3.34,0xe9ebe6);
 for(let j of [-1,1])P.post(j*(w/2-.3),-.58,0,2.54,.075,iron)
 }
 // 仅在场地外沿补种，保留行走与出入口。
 let prev=seed;
 for(let [u,v,U,V,n] of [[366,1279,1071,1279,24],[578,870,787,870,7],[818,651,1077,651,10],[1101,656,1284,656,7],[1332,691,1332,1030,12],[557,907,434,1026,6],[680,789,840,623,8],[945,443,1121,285,9]]){
 for(let i=0;i<n;i++){let t=(i+.35)/n;tree(...eastPoint(u+(U-u)*t,v+(V-v)*t),5.92+1.48*S(i*1.95),0,i%2?1:3,[.96,1.08,.97],true)}
 }
 seed=prev;parcelCourt()
}

function parcelCourt(){
 const A=actual5.east,white=0xf3f4ee,iron=0x46636b,peacock=0x13697a;
 patch(902,-330.55,52,18,'#ccc9b9');line('M865 -353 V-335 Q865 -330.5 870 -330.5 H944 M933 -353 V-330.5',5,'#c4bfae');
 line('M843 -304 L861 -322 Q865 -326 872 -326 L881 -330.5',3,'#cac5b8');
 box(902,.001,-330.55,54,.051,17.95,0xcec6b5,0,21);
 for(let j of [-1,1])box(902,.055,-330.55+2.74*j,53.96,.009,.27,0xab9f86);
 for(let [x,z,w,a] of [[905,-336.45,40.4,0],[903.73,-324.71,36.6,pi]]){
 let F=site(x,z,a);A.shaded.push({mid:[x,z],end:[F.p(-w/2,0),F.p(w/2,0)],inside:F.p(0,2.46)});
 F.b(0,.055,-.96,w-.39,.14,2.35,0x878c89);F.b(0,.19,-.94,w-.56,2.04,1.21,0x384b55);
 F.b(0,2.23,-.94,w-.44,.095,1.36,peacock);
 F.b(0,2.85,0,w,.16,5.2,white);F.b(0,2.68,2.52,w,.194,.14,0xe3e6e4);
 F.b(0,2.688,2.57,w,.048,.053,0x336c73);
 for(let k of [-1,1])F.b(0,2.58,k*2.15,w,.274,.122,iron);
 for(let i=0;i<=8;i++){
 let u=(w-.52)*(i/8-.5)+(i%2?(i<4?1.48:-1.48):0);
 for(let k of [-1,1]){F.b(u,.06,k*2.03,.143,2.65,.151,0x597378);F.b(u,.064,k*2.03,.262,.23,.283,0x9aa5a1);
 beam(F.f(u,2.18,2.03*k),F.f(u,2.72,1.38*k),.049,iron,4)}
 F.b(u,2.645,0,.127,.208,5.01,iron);
 if(i<8){F.b(u+w/16,2.798,.68,2.9,.044,.107,0xf9edc8,20);
 let [X,Z]=F.p(u+w/16,.68);shine(X,Z,5.12,.95);if(i%2===0)glow(X,2.75,Z,1.12,0xfff4d0)}
 }
 for(let i=0;i<4;i++){
 let W=(w-.6)/4,u=(i-1.5)*W;
 F.b(u,.194,-.29,.809,2.032,.147,peacock);F.b(u,1.058,-.192,.69,.687,.076,0x172c37);
 F.b(u,1.127,-.149,.566,.5,.02,0x68bfde,20);
 F.b(u,.81,-.176,.33,.18,.1,0x314247);
 F.b(u,1.467,-.131,.448,.04,.018,white,20);
 for(let k of [-1,0,1]){
 let v=u+k*.159;
 F.b(v,1.271,-.111,.073,.044,.017,peacock);
 F.b(v,1.292,-.095,.041,.008,.012,white);
 }
 for(let j of [-1,0,1])F.b(u+j*.159,1.24,-.127,.124,.105,.026,j===-1?0xffc067:0xd6f4ee,20);
 for(let j=0;j<4;j++)for(let k of [-1,0,1])F.b(u+k*.07,.819+j*.04,-.116,.046,.024,.023,0xe7e7e7);
 if(i===0||i===3){
 F.b(u,2.13,2.49,3.98,.62,.113,0x165767);F.b(u,2.14,2.55,3.82,.025,.031,0xade1e0,20);
 panel(F.f,u,2.178,2.562,3.09,.51,'自助快递柜','#fdfbf2',{glass:true})
 }
 nearJob(...F.p(u,0),6,()=>{
 let pitch=(W-.84)/16;
 for(let j of [-1,1])for(let k=0;k<8;k++){
 let q=u+j*(.42+pitch*(k+.5)),n=[4,7,6,5,6,7,5,4][k],h=2.004/n;
 for(let v=0;v<n;v++){
 let bottom=.205+v*h,c=v===n-1?(i%2?0xe0a558:0x4c929b):k%4===1?0xd4e0df:0xeff0ec;
 F.b(q,bottom,-.299,pitch-.019,h-.022,.103,c,26);F.b(q+j*(pitch/2-.064),bottom+h-.083,-.24,.067,.041,.021,iron);F.b(q+j*(pitch/2-.064),bottom+h-.062,-.228,.039,.009,.008,white)
 }
 }
 })
 }
 nearJob(x,z,21,()=>{for(let t=.36;t<w;t+=.82)F.b(t-w/2,3.01,0,.028,.032,5.15,0xb9c4c4)});
 shade(x,z,w*.72,4.1,.69);
 }
 let P=site(876.2,-335.44);P.pad(0,0,7.12,4.77,'#bcbdac');P.b(0,0,0,5.85,2.81,3.6,0x9da9a8);P.b(0,2.8,0,6.61,.24,4.4,white);
 P.b(0,.1,1.86,4.61,2.39,.14,0x79949a,1);P.b(0,.052,1.99,4.98,.109,.45,0x9c998f);
 for(let i=-2;i<=2;i++)P.b(i*1.12,.11,1.98,.076,2.49,.074,iron);
 let s=seed;for(let x=873;x<931;x+=7.5)tree(x, -342.16,6.6,.016,1,[.96,1.01,1],true);seed=s
}
