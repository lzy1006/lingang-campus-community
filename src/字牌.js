// 实景有据的墙字用竖排或门楣字。示意地点采用独立颜色的模型导览牌。
const atlas=canvas(4096,3584);
let rowH=0,rowV=0;
function panel(f,u,y,v,w,h,text,col='#184681',opts={}){
 const {vertical=false,latin='',font='Microsoft YaHei',stroke=false,glass=false}=opts;
 let i=vertical?rowV++:rowH++,W=vertical?176:968,H=vertical?1014:122;
 let x=vertical?2944+i%8*143:i%4*735,z=vertical?Math.floor(i/8)*1024:Math.floor(i/4)*83;
 if(z+(vertical?H:.639*H)>3584)throw Error('字牌图集已满');
 let g=atlas;g.save();g.translate(x,z);g.scale(vertical?.77:.75,vertical?1:.639);g.beginPath();g.rect(0,0,W,H);g.clip();
 g.fillStyle=col;g.font='bold 96px '+font+',sans-serif';g.textAlign='center';g.textBaseline='middle';
 function draw(t,X,Z,tw,th){
 g.save();g.translate(X,Z);g.scale(tw/g.measureText(t).width,th/96);
 g.shadowColor=stroke||glass?'transparent':'rgba(14,25,37,.32)';g.shadowBlur=2;g.shadowOffsetX=1;g.shadowOffsetY=1;
 if(text==='航运科技创新大楼'&&th>45){g.strokeStyle=col;g.lineJoin='round';g.lineWidth=3;g.strokeText(t,0,0)}
 if(stroke){g.lineJoin='round';g.lineWidth=7;g.strokeStyle='#fffaf2';g.strokeText(t,0,0)}
 g.fillText(t,0,0);g.restore()
 }
 if(opts.tiles){
 for(let j=0;j<text.length;j++)draw(text[j],(j+.5)*W/text.length,H*.535,W/text.length*.56,89)
 }else if(text==='我♥海大'){
 const palette=['#16217b','#bf1026','#1754ae','#1956ac'];
 g.lineJoin='round';g.strokeStyle='#fff';g.lineWidth=18;
 for(let pass=0;pass<2;pass++)for(let j=0;j<4;j++){
 let letter=text[j];g.save();g.fillStyle=palette[j];
 g.font=j===1?'bold 111px Arial':'bold 96px Microsoft YaHei';
 g.translate(147+j*223,64);g.scale(212/g.measureText(letter).width,.99);
 if(pass)g.fillText(letter,0,0);else g.strokeText(letter,0,0);g.restore()
 }
 }else if(vertical){
 const dy=H/text.length;
 for(let j=0;j<text.length;j++)draw(text[j],latin?((text==='泰山科研楼'||text==='第一教学区'||text==='马克思主义学院')?108:64):86,(j+.54)*dy,latin?106:141,dy*.81);
 if(latin){g.translate((text==='泰山科研楼'||text==='第一教学区'||text==='马克思主义学院')?27:147,H*.5);g.rotate(pi/2);g.fillStyle=col;g.font='bold 96px Arial';draw(latin,0,0,H*.91,43)}
 }else{
 draw(text,W*.5,H*(latin?.363:.536),W*.954,latin?73:103);
 if(latin){g.font='bold 96px Arial';draw(latin,W*.5,H*.85,W*.946,32)}
 }
 g.restore();
 face(f(u-w/2,y,v),f(u+w/2,y,v),f(u+w/2,y+h,v),f(u-w/2,y+h,v),text==='我♥海大'?0x808080:glass?0x111111:0xffffff,10,(vertical?.77:.75)*W/4096,-(vertical?H:H*.639)/3584,null,x/4096,(z+(vertical?H:H*.639))/3584)
}
function wayplate(x,y,z,a,text,w=16,h=2.45,sub=''){
 const f=axes(x,z,a);
 box(x,y,z,w,.99*h,.2,0x164253,a);
 localBox(f,0,y+.01,0,w,.1,.28,0x9ee2cf,a);
 localBox(f,-w*.48,y+.095,.11,.15,h-.26,.14,0x95d5bf,a);
 panel(f,0,y+.07,.135,w*.894,h-.14,text,'#f5fcf3',{latin:sub});

}
function tower(){
 const x=198,z=-72,stone=0xf9f6ed,met=0x283540;
 const disc=(y,r,h,col,R=r,m=0)=>oval(x,y,z,r,r,h,col,R/r,0,48,m);
 foundation(x,z,12.8,12.8);
 disc(.017,5.05,.209,0x938f84);disc(.226,4.32,.182,0x444b53);
 disc(.408,4.095,.88,0x60626a);disc(1.288,4.179,.154,0x45474a);disc(1.442,4.08,.099,0xa49d89,3.97);
 disc(1.541,3.97,19.81,stone,3.03);
 for(let i=0;i<32;i++){let A=TAU*i/32,l=site(x,z,A);l.b(0,.404,4.092,.024,.883,.019,0x36393a)}
 for(let y of [6.51,11.8,16.83]){const r=3.97-(y-1.541)*.94/19.81;disc(y,r+.009,.017,0xe0dacd,r+.009)}
 disc(21.345,2.85,4.01,stone);disc(25.35,2.936,.525,met);disc(25.875,2.927,3.55,0x547687,2.927,11);
 for(let [y,r,R] of [[21.86,4.23,3.033],[25.71,3.97,2.85]]){
  for(let [h,F,H,c,k] of [[-.81,R+.042,.15,0xe6d9bd,R+.119],[-.66,R+.149,.117,stone,R+.149],[-.543,R+.132,.227,0xebe1c9,r-.174],[-.316,r-.056,.14,0xd1c4af,r-.026],[-.176,r,.176,stone,r]])disc(y+h,F,H,c,k);
  for(let i=0;i<32;i++){
   let a=i*TAU/32,b=(i+1)*TAU/32,p=(a,h,J=r-.097)=>[x+J*C(a),y+h,z+J*S(a)];
   if(i%2===0)beam(p(a,.006),p(a,1.083),.049,met,5);
   for(let h of [.146,.369,.586,.802,1.075])beam(p(a,h),p(b,h),h>1?.047:.029,met,4);
   if(i%4===0){let X=x+(r-.26)*C(a),Z=z+(r-.26)*S(a);oval(X,y-.36,Z,.092,.092,.04,0x7e7567,1,0,6)}
  }
 }
 for(let i=0;i<18;i++){const A=TAU*i/18,P=site(x,z,A);
  P.b(0,25.802,2.935,.069,3.641,.078,0x36424b);P.b(0,25.86,2.997,.017,3.586,.016,0xacb3ba)
 }
 for(let y of [25.806,27.07,29.306])disc(y,2.979,.079,0x36424b);
 disc(29.385,3.229,.176,0x1c282e);disc(29.561,3.255,.123,0x5b5e59,3.244);disc(29.684,3.241,.743,0x414848,.426);disc(30.427,.43,.07,met,.237);
 for(let i=0;i<48;i++){let A=TAU*i/48;beam([x+.41*C(A),30.435,z+.41*S(A)],[x+3.24*C(A),29.704,z+3.24*S(A)],.029,met,4)}
 beam([x,30.442,z],[x,31.35,z],.045,met,5,.021);
 const rear=site(x,z,pi-.15);rear.b(0,21.86,2.815,1.27,2.517,.24,0x47433c);rear.b(0,21.93,2.942,1.12,2.36,.04,0x69584b);
 rear.b(.42,22.91,2.991,.044,.27,.046,0xbab8ab);
 const a=.41,f=axes(x,z,a);
 for(let j=0;j<4;j++){
  let y=17.37-j*2.844,r=3.97-(y-1.54)*.94/19.81;
  // 四块竖牌不再挤进通用横匾的狭长纹理，行号留空以保证其余门楣的图集地址稳定。
  rowH++;mountedWord(f,5+j,y-.112,r+.132,2.773,2.848)
  for(let v of [-.78,.78])for(let y0 of j===0?[1.014,1.89]:[.61,1.87])localBox(f,v,y+y0,r-.081,.066,.069,.338,0xbab5a4,a)
 }
 for(let j=0;j<11;j++){
  let y=2.43+j*1.677,A=a-.79-j*.891;
  if(Math.cos(A-a)>.858&&y>7)continue;
  let f=axes(x,z,A),r=3.97-(y-1.541)*.94/19.81;
  localBox(f,0,y,r,.583,.857,.112,0x9b9c98,A);localBox(f,0,y+.045,r+.068,.449,.745,.052,0x203448,A)
 }
 for(let k of [-1,1])for(let j=0;j<6;j++){
  let b=a+k*(.5+j*.43);glow(x+2.99*S(-b),27.61,z+2.99*C(b),4.8,0xffdb8d)
 }
 glow(x+2.44,27.78,z+1.78,10.44,0xffe9b6);
 for(let i=-1;i<=1;i++)shine(x+i*4,z+5,9,.76);
}
const facades=[
 // 山墙中心、下缘、方向、墙宽、院名、英文
 [

752,21.25,501.4,pi/2,9.4,'外国语学院','Foreign Languages College'],
 [863,17.16,478.5,0,8.1,'法学院','School of Law'],
 [948.1,21.25,384.64,0,10.8,'交通运输学院','College of Transport & Communications'],
 [959,21.25,511.18,0,9,'经济管理学院',''],
 [779,21.25,694.78,0,9,'物流工程学院','Logistics Engineering College'],
 [1006,17.1,618.4,0,8.3,'信息工程学院','Information Engineering College'],
 [478.23,20.86,772,pi/2,8.2,'泰山科研楼','TAISHAN SCIENTIFIC RESEARCH BUILDING']
];
function signs(){
 // 校方 2024 年 5 月图书馆前合影装置，非永久位置承诺。
 box(659.41,.01,451.9,6.46,.559,.78,0xf5f5f5);
 panel(axes(659.41,452.06),0,.545,0,6.84,1.872,'我♥海大');
 panel(axes(659.41,452.34),0,.094,0,2.15,.52,'上海海事大学','#102650',{glass:true,font:'KaiTi',latin:'SHANGHAI MARITIME UNIVERSITY'});
 shine(659.41,453,10,.37);

 for(let [x,H,z,a,w,text,latin] of facades){
 let f=axes(x,z,a),h=Math.min(H-5.26,13.7,text.length*2.26);
 localBox(f,0,0,-.56,w,H,1.36,0xdeded7,a,13);
 localBox(f,0,H-.19,-.55,w+.18,.37,1.56,WHITE,a);
 panel(f,0,H-h-2.08,.19,latin?3.41:2.49,h,text,text==='泰山科研楼'?'#527c86':'#16447a',{vertical:true,latin,font:text==='外国语学院'||text==='交通运输学院'||text==='泰山科研楼'?'KaiTi':'Microsoft YaHei'});
 let [X,,Z]=f(0,0,3);shine(X,Z,13)
 }
 // 物流工程学院正立面。两侧石材圆弧包住蓝色玻璃大厅。
 let f=axes(768,618,pi/2);
 const b=(u,y,v,w,h,d,c,m=0)=>localBox(f,u,y,v,w,h,d,c,pi/2,m);
 for(let k of [-1,1]){
 b(k*17,0,12,18,10.1,6,0xd5d7d3);
 for(let y of [1.08,5.25])b(k*17,y,15.02,14,3.12,.46,0xcedce0,1);
 oval(753,.1,618+k*8.74,3.1,3.2,14.8,0xe4e3da,1,0,20)
 }
 oval(754,.1,618,7.05,8.2,15.71,0x9ebcca,1,0,38,1);
 oval(754,15.8,618,7.18,8.3,.4,0x828e90);
 b(0,0,19.85,11.8,4.8,2.2,0x9cb9c9,1);b(0,4.78,20.2,13,.24,3.41,0x8fadb2);
 b(0,5,20.74,11.6,2.57,.84,0xbbd5de,14);
 panel(f,0,5.16,21.23,11.23,2.4,'物流工程学院','#084dab',{latin:'Logistics Engineering College',glass:true});
 for(let j=0;j<5;j++)b(0,.005,21+j*.56,12+j*.24,.81-j*.16,1.3,0xb7b6ac);
 shine(745,618,16);glow(746,4.23,618,3.5);
 // 方形门框与玻璃雨篷
 function door(x,z,w,h,name,color,framed=false){
 let f=axes(x,z),b=(u,y,v,W,H,D,c,m=0)=>localBox(f,u,y,v,W,H,D,c,0,m);
 b(0,.1,0,w,h,2.4,0xbad0de,1);
 for(let k of [-1,1])b(k*(w/2+.99),0,.77,2,h+1.15,4.53,0xedece4,13);
 b(0,h,.8,w+4,1.44,4.75,0xe4e3db,13);
 b(0,framed?h-.42:6.42,2.4,w+.32,.23,4.2,0xa3bdc6);
 for(let i=-3;i<=3;i++)b(w*.15*i,framed?h-.5:6.33,2.6,.16,.18,4.1,STEEL);
 for(let i=-4;i<=4;i++)b(i*w/9,.59,1.27,.12,3.6,.24,0xacb5b1);
 for(let j=0;j<5;j++)b(0,0,1.3+j*.54,w+1+j*.55,.83-j*.16,1.01,0xb9b9b6);
 b(0,4.12,1.244,w-.2,1.55,.14,framed?0xe5e7e3:0xc1cfd3,14);
 if(name==='海洋科学与工程学院'||name==='经济管理学院'){
 let eco=name==='经济管理学院';
 b(0,4,1.42,eco?8.9:12.3,eco?2.21:1.73,.34,eco?0x304f7a:0x202d46);
 panel(f,0,4.15,1.65,eco?8.22:11.3,eco?1.89:1.38,Array.from(name).join(' '),'#f7edd9',{latin:eco?'School of Economics and Management':''});
 }else if(name==='法学院'){
 b(0,4.12,1.36,8,1.49,.15,0x20323f);
 panel(f,0,4.17,1.5,7.64,1.34,'法学院   School of Law','#f2ece2');
 }else if(name!=='交通运输学院')panel(f,0,4.12,1.4,Math.min(w-1,name.length*1.43),1.46,name,color,{font:framed?'KaiTi':'Microsoft YaHei',glass:true});
 for(let k of [-1,1])glow(x+3*k,3.83,z+1.65,3.35);
 shine(x,z+3.1,14)
 }
 door(770,508.79,11.9,14.6,'外国语学院','#b8232c',true);
 door(978,618.8,13.4,13.9,'信息工程学院','#084687');
 door(966,386,16.9,5.8,'交通运输学院','#154789');
 door(873,478,8.5,6.1,'法学院','#143870');
 door(972,509.78,13.4,10.5,'经济管理学院','#224488',true);
 door(988,701,14.2,8.71,'海洋科学与工程学院','#224488');
 // 1C 楼。摄影记录的右门柱为马院，左侧旧称已发生变化。
 let porch=axes(981,262);
 box(981,0,263,14,5,4.2,0xadced6,0,1);
 box(981,5,263,17,1.7,5.52,0xc1d9de);
 for(let j of [-1,1])box(981+j*6.3,0,265,2.28,5,.48,0x5b493c);
 for(let j=-2;j<=2;j++)box(981+j*2,.82,265.18,.12,4,.17,0x4b5c6d);
 for(let j=0;j<5;j++)box(981,0,265+j*.6,17+j*.26,.9-j*.17,1.3,0xb8b9ba);
 panel(porch,6.31,1.035,3.3,.798,3.78,'马克思主义学院','#e8e6e2',{vertical:true,latin:'SCHOOL OF MARXISM',font:'KaiTi'});

 // 第一教学区入口的白色大门框，长翼端头，靠近山坡和主步道。
 let A=3*pi/4,P=axes(845.67,151.67,A),q=(u,y,v,w,h,d,col,m=0)=>localBox(P,u,y,v,w,h,d,col,A,m);
 q(0,0,.77,20.65,24.7,2,0x8aa9ba,1);
 for(let j of [-1,1])q(9.39*j,0,2.05,1.92,25.86,5.32,0xf1f0e9);
 q(0,24.4,2,21,1.27,6.31,WHITE);
 q(-5.91,0,3.72,4.76,25,1.95,0xf6f4eb);
 for(let j of [-7.93,-7.2])q(j,0,4.87,.3,24.7,.62,0xe2e3de);
 for(let j=-3;j<=7;j++)q(j*1.13,1,1.87,.13,23.5,.21,0x415867);
 for(let j=0;j<6;j++)q(1,0,3.6+j*.52,13+j*.29,1.01-j*.16,4,0xb4b3a8);
 q(10.45,0,-1,3.8,26.3,3.85,0x4e7183,1);
 for(let j=0;j<26;j++)q(10.45,.86+j,-1,4,.13,4,0x435563);
 panel(P,-5.43,14,4.77,2.47,9.15,'第一教学区','#255480',{vertical:true,font:'KaiTi'});
 // 门前标识与校方照片中不同的楼号辅助图层不共用绘制批次。
}
function guideGeometry(){
 for(let [X,Z,num] of [[515,-381,65],[569,-403,66]]){
 const f=axes(X,Z,pi/4);
 let [x,,z]=f(29.18,0,3.3);
 wayplate(x,46,z,-pi/4,''+num,7.82,6.82);
 [x,,z]=f(0,0,13.39);wayplate(x,3.84,z,pi/4,num+' 号楼',5.6,1.42)
 }
 
 // 公共教学区与独立导览字牌，无校图依据的四教分栋不编号。
 for(let [x,z,label,a,h] of [[863,169,'1A',pi/4,25],[912,218,'1B',pi/4,25],[981,246,'1C',0,25],[862,99,'2A',pi/4,25],[911,148,'2B',pi/4,25],[981,177,'2C',0,25],[869,6,'3A',pi/4,21],[918,55,'3B',pi/4,21],[983,90,'3C',0,21],[978,-4,'3D',pi/4,17]]){
 let d=label.endsWith('C')?15.9:label==='3D'?19:11.44;
 let f=axes(x,z,a),u=label.endsWith('C')?14:label.endsWith('B')?12:-15;
 localBox(f,u,h-6,d,6.1,5.7,.37,0xeeeade,a,13);
 panel(f,u,h-5.55,d+.25,4.85,4.72,label,'#114c77',{font:'Arial'});
 if(label.endsWith('A')&&label!=='1A'){let [X,,Z]=f(0,0,d+.31);wayplate(X,5.3,Z,a,['第一教学区','第二教学区','第三教学区'][+label[0]-1],13.2,2.35)}
 }
 wayplate(847.25,5.21,-78.95,pi/4,'第四教学区',16,2.61);

 // 院系所在楼群。无实拍依据的文字采用不同的青色导览带，不冒充真实门楣。
 for(let [x,y,z,a,text,w,h] of [
 
 [522,8.06,777.24,0,'物流科学与工程研究院',16.6,1.77],[810,4.56,637.34,0,'中荷机电工程学院',11.25,1.62],
 [1001,6.4,510.52,0,'亚洲邮轮学院',11.1],
 [588.6,6.3,311,pi/2,'国际教育学院',15],[263.9,4,644.31,-.84,'体育教学部',8.12,1.35],[522,10.22,777.24,0,'研究生院',8.2,1.81],
 [805,6.47,795.74,0,'行政楼',6,1.26],[1001,9.1,510.55,0,'上海高级国际航运学院',17.8,2.41]
 ])wayplate(x,y,z,a,text,w,h);
 
 wayplate(150.7,9.9,270.57,0,'水上训练中心',11.9,2);
 // 海馨红塔实物题字见北广实景，地名保留为可点击导览。
 streetNames();board1C=ptr/12;
 wayplate(980,11.3,263.47,0,'理学院　·　马克思主义学院　·　徐悲鸿艺术学院',34,2.12);
}

