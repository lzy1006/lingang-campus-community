// 外侧街口。顺时针描各处路缘，驶入公交场的支路从上元路单独分出。
// 校园坐标的 +x 指向上元路东北段，+z 指向海事校内。
function streetCurve(d,step=1.4){
 const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);
 let l=p.getTotalLength(),n=Math.ceil(l/step),a=[];
 for(let i=0;i<=n;i++){
  const t=l*i/n,{x,y}=p.getPointAtLength(t),q=p.getPointAtLength(Math.min(l,t+.15)),r=p.getPointAtLength(Math.max(0,t-.15)),s=Math.atan2(q.y-r.y,q.x-r.x);
  a.push({x,z:y,t,nx:S(s),nz:-C(s),s})
 }
 return a
}
function pavementFace(x,z,w,d,c,y=.024,m=15,a=0){
 let f=axes(x,z,a);
 face(f(-w/2,y,d/2),f(w/2,y,d/2),f(w/2,y,-d/2),f(-w/2,y,-d/2),c,m,w,d,[0,1,0])
}
function streetPaint(x,z,w,d,c=0xf2efe2,a=0,y=.044){
 pavementFace(x,z,w,d,c,y,32,a)
}
function flatParcel(points,c,y,m=15){
 // 耳切法使非凸路肩保持镂空。剔除线性重合采样。
 const tri=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 let p=[];
 for(let v of points){
  while(p.length>1&&Math.abs(tri(p[p.length-2],p[p.length-1],v))<.00024)p.pop();
  p.push(v)
 }
 if(p.reduce((a,v,i)=>a+v[0]*p[(i+1)%p.length][1]-v[1]*p[(i+1)%p.length][0],0)<0)p.reverse();
 const make=([x,z])=>[x,y,z];
 for(let i=0,miss=0;p.length>2&&miss<p.length;){
  let n=p.length,j=(i+1)%n,k=(i+2)%n,A=p[i],B=p[j],D=p[k];
  if(tri(A,B,D)>.00001&&!p.some((V,h)=>h!==i&&h!==j&&h!==k&&tri(A,B,V)>-.00001&&tri(B,D,V)>-.00001&&tri(D,A,V)>-.00001)){
   vertex(make(A),[0,1,0],RGB(c),m,0,0);vertex(make(D),[0,1,0],RGB(c),m,0,1);vertex(make(B),[0,1,0],RGB(c),m,1,0);
   p.splice(j,1);miss=0;i=(i-1+p.length)%p.length;
  }else{i=(i+1)%n;miss++}
 }
 if(p.length>2)throw Error('路缘未闭合 '+p.length)
}
function gateIntersection(){
 const asphaltC=0x535b61,stone=0xc0beb4,ivory=0xedeadd,gold=0xe8be64,steel=0x3a474f;
 const arcs=[
  'M891 -532.5L1020 -531.45C1044 -531.25 1056.38 -537.85 1057.05 -555.9L1057.4 -568.3',
  'M1070.6 -568.3L1070.9 -555C1071.4 -541 1078 -535.6 1095 -535.6L1178 -535L1217 -533.2',
  'M1217 -518L1176 -518.1L1104.4 -517.18C1093.8 -517.06 1088.1 -515.2 1088.2 -511.69C1088.3 -508.87 1093.4 -505.88 1100 -503.22L1118 -496.8',
  'M1118 -486.8L1093.16 -496.5C1079 -502.06 1071 -497.51 1070.83 -484L1069.5 -469',
  'M1058.5 -469L1057.05 -488.6C1056.4 -506.71 1046.24 -518.37 1028 -518.44L980 -518.3L891 -517.5'
 ];
 const sw=[3.8,3.6,2.36,3.75,3.88],paved=[];
 const ramps=[[1034,-519,3.91],[1034,-532,4.15],[1055,-549,4.02],[1073,-549,4.02],[1101,-535,4.51],[1101,-517,4.39],[1089,-508,4.31],[1086,-499,4.02],[1072,-495,4.4],[1056,-495,4.44]];
 patch(1053,-525,337,25,'#c0beb4');patch(1064,-519,24,100,'#b8b7ac');
 fill('M1071 -514L1119 -498L1119 -482L1070 -486Z','#b7b6ac');
 fill('M996 -514L1047 -517L1058 -494L1047 -486L1003 -493Z','#c9c5b7');
 let poly=[];
 for(let [a,path] of arcs.entries()){
  let pts=streetCurve(path,.96);poly.push(...pts.map(v=>[v.x,v.z]));
  const H=({x,z})=>.04+.105*clamp(Math.min(...ramps.map(([i,j,k])=>Math.hypot(i-x,j-z)-k))*.59,0,1);
  const P=(p,w,h)=>[p.x+p.nx*w,h,p.z+p.nz*w],side=sw[a];
  for(let j=1;j<pts.length;j++){
   let p=pts[j-1],q=pts[j],h=H(p),k=H(q);
   const strip=(l,r,hl,hr,kl,kr,c,m=0)=>face(P(p,l,hl),P(q,l,kl),P(q,r,kr),P(p,r,hr),c,m,1,1,[0,1,0]);
   strip(.205,side,h-.007,h-.007,k-.007,k-.007,a===3?0xc8c5bb:stone,16);
   strip(0,.206,h,h,k,k,j%4===0?0xc9c8c0:0xd2d0c6,32);
   face(P(p,0,.004),P(q,0,.004),P(q,0,k),P(p,0,h),0x918b80);
   if(j%2===0)face(P(p,0,h+.002),P(p,.21,h+.002),P({...p,x:p.x+.024*C(p.s),z:p.z+.024*S(p.s)},.21,h+.002),P({...p,x:p.x+.024*C(p.s),z:p.z+.024*S(p.s)},0,h+.002),0x969790,32);
   if(a!==3&&h>.13&&k>.13&&p.z< -504)strip(-.26,-.39,.039,.039,.039,.039,ivory,32);
   if((a===3||a===4)&&h>.139&&k>.139)strip(1.31,1.65,h,h,k,k,0xd2b075,32);
  }
 }
 fill(poly,'#717677');flatParcel(poly,asphaltC,.031);paved.push(poly.length);
 const e=actual5.street;e.curb=arcs;e.busLane=[[1076,-509],[1091,-503],[1118,-491]];e.hubWalk=[[1073.4,-482],[1077,-495],[1093,-494],[1117,-484.9],[1122,-493.65],[1130,-494]];
 // 凸出的三角草坪，曲线上的两端留下无障碍坡道。
 const pocket='M1091.82 -511.58Q1093 -514 1106 -514.61L1117.5 -514.9V-499.83L1101 -506.08Q1091.9 -509.49 1091.82 -511.58Z';
 fill(pocket,'#81975b');
 flatParcel([[1091.7,-511.8],[1095,-513.5],[1103,-514.11],[1117.6,-514.7],[1117.5,-500],[1103,-505.33],[1096,-508.1]],0x7e984d,.105,33);
 fill('M1010 -545L1062 -581L1051 -543L1033 -537L1009 -536Z','#7c9855');
 fill('M1075 -562Q1078 -540 1098 -540L1172 -539L1172 -559Z','#799250');
 const crosswalk=(x,z,angle,n,length,width=.51)=>{
  for(let i=0;i<n;i++){
   let u=(i-(n-1)*.5)*1.008;
   streetPaint(x+u*C(angle),z+u*S(angle),width,length,ivory,angle)
  }
 };
 crosswalk(1034,-525,pi/2,12,4.34);
 crosswalk(1064,-549,.034,14,4.8);
 crosswalk(1101,-526.4,pi/2,17,4.45);
 crosswalk(1063.6,-495,-.013,14,3.39);
 crosswalk(1087.84,-503.58,pi/2+.255,7,3.13,.45);
 for(let [x,z,w,d,a] of [[1030.9,-521.95,.24,5.49,.005],[1060,-552.3,6.01,.22,.025],[1104.51,-530.96,.253,8.39,.013],[1067,-492,5.83,.23,.015]])
  streetPaint(x,z,w,d,ivory,a);
 for(let x=895;x<1029;x+=5.8){
  let z=-525+.0037*(x-891);
  streetPaint(x,z,3.69,.135,gold,.0037);
  if(x<1021)for(let j of [-1,1])streetPaint(x,z+4.4*j,3.91,.093,ivory,.0037)
 }
 for(let x=1105;x<1218;x+=5.91){
  let z=-526.5+.006*(x-1105);
  streetPaint(x,z-.14,6.018,.12,gold,.006);
  streetPaint(x,z+.14,6.018,.12,gold,.006);
  for(let j of [-1,1])streetPaint(x,z+4.1*j,3.19,.124,ivory,.006)
 }
 for(let [x,z,a] of [[1018,-521.8,0],[1114,-528.75,pi],[1155,-524.4,0],[1181,-528,pi],[1099,-499.42,.373]]){
  const p=site(x,z,a);streetPaint(x,z,3.15,.236,ivory,a);
  for(let j of [-1,1])streetPaint(...p.p(1.62,.25*j),1.32,.199,ivory,a-.431*j)
 }
 // 仅在两端的过街处布一组灯。路口内留出由商业街向车站的视廊。
 for(let [x,z,a,j] of [[1031,-533.21,pi/2,1],[1106,-515.99,-pi/2,1],[1052.75,-493.1,pi,0]]){
  let P=site(x,z,a),b=P.b;
  P.post(0,0,0,6.19,.129,steel);P.post(0,0,.125,.56,.18,steel);
  beam(P.f(0,5.89,0),P.f(-4.89,5.89,0),.097,steel);
  b(-4.43,5.28,0,.5,1.48,.28,steel);
  for(let u=-1;u<=1;u++)b(-4.43,5.84+u*.435,.146,.289,.303,.037,u===(j?1:-1)?(j?0xda392b:0x4dcc8c):0x152d2e,u===(j?1:-1)?20:0);
  b(0,2.08,.16,.327,.74,.168,steel);b(0,j?2.53:2.162,.258,.172,.194,.039,j?0xe14737:0x4ed694,20)
 }
 for(let i=0;i<5;i++){
  const X=1094.98+i*4.7,Z=-511.87+S(i)*.64;
  if(i%2===0)gatedTree(X,Z,6.65+.47*C(i),2);
  for(let j=-1;j<2;j++){
   let x=X+.534*j,z=Z+1.41+S(j*1.41);
   oval(x,.122,z,1.22,.874,.63+.167*C(i+j),j===1?0x819738:0x517438,.72,0,8);
   foliageCrown(x,.387,z,1.08,.784,.411+.167*C(i+j),106,1-j);
   shade(x,z,1.18,.93,.42)
  }
 }
 for(let [x,z,a] of [[1045.68,-511.93,-.27],[1050.63,-541.11,.78],[1082.2,-538.34,-.4],[1096.7,-489.77,-.58],[1021.1,-516.08,.31],[1122.1,-539.32,.56],[1161,-515.76,-.96]]){
  const p=site(x,z,a);
  p.post(0,0,0,7.56,.1,0x434749);p.post(0,0,.083,1.05,.145,0x384650);
  for(let j of [-1,1]){
   beam(p.f(0,7.28,0),p.f(j*.86,7.88,0),.062,steel);p.b(j*.957,7.86,0,.72,.125,.293,steel);
   p.b(j*.957,7.814,0,.69,.066,.239,0xf1eedc,20);
   glow(...p.f(j*.931,7.76,0),2.11,0xffdfa1);
   p.b(.45*j,4.78,0,.684,1.79,.024,j===1?0x3864a4:0x645298);p.b(.45*j,6.59,0,.81,.052,.045,steel);
   p.b(.45*j,4.75,0,.81,.052,.045,steel);
   for(let k=0;k<3;k++)beam(p.f(.21*j,5+.114*k,.025),p.f(.713*j,5.688+.136*k,.025),.024,0xc7dfed)
  }
  shine(x,z,14,.93)
 }
 // 内部门区从灰砖人行带转入校内，两侧放行。与重绘门口相接。
 for(let Z of [-486,-560]){shade(1064,Z,2.32,6.2,.46);shine(1064,Z,13,.82)}
 // 转角的指路立牌、小型花台和驻车架
 for(let [x,z] of [[1048,-494.31],[1084.2,-488.18],[1087.4,-489.1],[1088.6,-489.59],[1089.2,-484.6],[1036.11,-507.59],[1048.96,-499.4]]){
  gatedTree(x,z,6.67+1.42*S(z+x),x>1077?0:1)
 }
}
function gatedTree(x,z,h,k){
 if(inLane(x,z))return;
 // 与校内自动散点分开，上元路新树有独立树池和三角撑杆。
 let temp=seed;seed=Math.abs(Math.round((x+z*2)*7241));
 const p=site(x,z,.13);
 if(z> -510){p.b(0,.04,0,1.49,.095,1.49,0x9c9985);p.b(0,.137,0,1.27,.057,1.27,0x605841)}
 tree(x,z,h,.1,k,[.924,1.015,.958],'road');
 for(let j=0;j<3;j++){
  let a=TAU*j/3+.61;beam([x+.72*C(a),.155,z+.72*S(a)],[x+.063*C(a),1.21,z+.063*S(a)],.026,0x836446,4)
 }
 seed=temp
}

