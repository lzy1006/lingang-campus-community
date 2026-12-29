// 育明、育锋二桥。按实景的平缓引桥、中央升拱和两对桥墩分别建剖面。
// 水面 -0.24，顶面、扶手和行走眼高都使用同一条曲线。
function crest(t,h){
 const q=Math.abs(2*t-1),e=clamp((1-q)/.39,0,1),k=Math.max(0,1-(q/.568)**2);
 return .054+.95*e*e*(3-2*e)+(h-.95)*k*k;
}
function spanPoint(A,B,D,t){
 const l=1-t,a=Math.atan2(l*(B[0]-A[0])+t*(D[0]-B[0]),l*(B[1]-A[1])+t*(D[1]-B[1]));
 return [l*l*A[0]+2*l*t*B[0]+t*t*D[0],l*l*A[1]+2*l*t*B[1]+t*t*D[1],a]
}
function bridgeLevel(p){
 if(p[1]<282||p[1]>351)return 0;
 for(const [,w,A,B,D,h] of actual5.bridges){
 if(Math.abs(p[0]-B[0])>32)continue;
 let t=clamp((p[1]-A[1])/(D[1]-A[1]),0,1);
 for(let i=0;i<3;i++){
 let [x,z,a]=spanPoint(A,B,D,t);
 t=clamp(t+((p[0]-x)*S(a)+(p[1]-z)*C(a))/69,0,1)
 }
 let [x,z]=spanPoint(A,B,D,t);
 if(Math.hypot(p[0]-x,p[1]-z)<w*.51)return h>1?crest(t,h):.054+h*S(pi*t)**2;
 }
 return 0
}
function raisedBridge(name,w,A,B,D,h){
 const N=80,L=w/2,steel=0x53616a,brown=0x76523c;
 const point=(i,u=0,y=0)=>{
 let t=i/N,[x,z,a]=spanPoint(A,B,D,t);
 return [x+u*C(a),crest(t,h)+y,z-u*S(a)]
 };
 const depth=i=>.422+.82*Math.exp(-(((Math.abs(i/N*2-1)-.343)/.121)**2));
 for(let i=0;i<N;i++){
 let j=i+1;
 face(point(i,-L),point(j,-L),point(j,L),point(i,L),0xc3bdaf,16);
 face(point(i,L,-depth(i)),point(j,L,-depth(j)),point(j,-L,-depth(j)),point(i,-L,-depth(i)),0x958f87,0,1,1,[0,-1,0]);
 for(let k of [-1,1]){
 let v=k*L,u=k*(L-.21);
 face(point(i,v,-depth(i)),point(j,v,-depth(j)),point(j,v,-.26),point(i,v,-.26),0xb1ada0,0,1,1,[k,0,0]);
 face(point(i,v,-.26),point(j,v,-.26),point(j,v,.092),point(i,v,.092),0xddd3be,0,1,1,[k,0,0]);
 face(point(i,v,.092),point(j,v,.092),point(j,v-k*.34,.092),point(i,v-k*.34,.092),0xc0b9aa,0,1,1,[0,1,0]);
 face(point(i,v-k*.34),point(j,v-k*.34),point(j,v-k*.34,.092),point(i,v-k*.34,.092),0x898581);
 beam(point(i,u,1.222),point(j,u,1.222),.066,brown,6);
 if(i%2===0){
 for(let y of [.285,.454,.623,.792,.961,1.13])beam(point(i,u,y),point(i+2,u,y),.023,steel,4);
 beam(point(i,u,.082),point(i,u,1.22),.053,steel,5);
 }
 }
 }
 for(let k of [-1,1]){
 beam(point(N,k*(L-.21),.082),point(N,k*(L-.21),1.22),.055,steel,5);
 for(let i of [30,50]){
 const [X,Y,Z]=point(i,k*(L-.076),.707),a=spanPoint(A,B,D,i/N)[2];
 const ring=t=>[X+.459*S(t)*S(a),Y+.459*C(t),Z+.459*S(t)*C(a)];
 for(let j=0;j<32;j++)beam(ring(j*pi/16),ring((j+1)*pi/16),.093,j%8<2?0xfff0cd:0xe24521,6);
 beam(point(i,k*(L-.21),1.22),[X,Y+.42,Z],.038,0xb08969);
 }
 }
 for(let i of [16,26,54,64]){
 let [x,y,z]=point(i),a=-spanPoint(A,B,D,i/N)[2],outer=i===16||i===64;
 let W=outer?w-2.41:w-.96;
 box(x,-1.3,z,W,y+1.3-depth(i)+.09,outer?1.11:1.74,0xacaaa3,a);
 box(x,-.63,z,W+.17,.69,outer?1.27:1.96,0x837c70,a);
 box(x,y-depth(i)-.16,z,W+.21,.26,outer?1.39:2.07,0xb0a897,a);
 for(let k of [-1,1]){let [X,Y,Z]=point(i,k*(L-.21),.18);glow(X,Y,Z,.66);shine(X,Z,5.5)}
 }
 let [x,,z]=point(N),[X,,Z]=point(0);
 line([[x,z],[x+((x-X)*.16),z+9]],w-2,'#a8a193');
 line([[X,Z],[X-(x-X)*.12,Z-7]],w-2,'#a8a193')
}
// 商船学院朝庭院的架空入口，上部白色外挑，环梁及格梁下方可直视北侧中心。
function merchantPortico(){
 const X=456,Z=664,N=96,post=[],clad=0xe7e7df,glass=0x57728c,metal=0x4b6174;
 actual5.portico={post,center:[X,Z],stone:[X,657.4],clear:6.28};
 const P=(i,y,r=0)=>[X+(16.52+(y-7.35)*.205+r)*S(i*TAU/N),y,Z+(11.96+(y-7.35)*.133+r)*C(i*TAU/N)];
 box(X,.001,654,37,.068,37.6,0xbcb8af,0,16);
 for(let j=-5;j<=5;j++)box(X+j*3,.071,655,.026,.002,35,0xa6a196);
 for(let j=-5;j<=5;j++)box(X,.072,655+3*j,36,.002,.026,0xa39f96);
 box(X,.07,669.53,35.5,.407,18.54,0xcac6bd,0,16);
 for(let j=0;j<4;j++){
 const y=.403-.108*j;
 for(let side of [-1,1])box(X,.012,669.53+side*(9.47+j*.44),35.5,.001+y,.45,0xb9b7b2);
 }
 for(let k of [-1,1]){
 box(X+18.6*k,7.38,Z,6.18,.47,5.4,0x8796a6);
 box(X+18.6*k,7.82,Z,6.18,3.29,5.23,0x688199,0,1);
 box(X+18.6*k,11.11,Z,6.48,.28,5.4,0x69869a);
 for(let i=-3;i<=3;i++)box(X+18.6*k+i,7.82,Z+2.63,.062,3.38,.099,metal)
 }
 for(let j=0;j<8;j++){
 let t=pi/8+pi*j/4,x=X+14.26*S(t),z=Z+9.7*C(t);post.push([x,z]);
 oval(x,.07,z,.653,.653,7.45,0xe4e5e2,1,0,24);
 for(let y of [.52,1.78,3.25,4.72,6.13])oval(x,y,z,.658,.658,.032,0x888e91,1,0,24);
 oval(x,.063,z,.705,.705,.491,0xacaeab,1,0,24);
 }
 for(let i=-N/2;i<N/2;i++){
 const j=i+1,front=Math.abs(i+.5)<15.9;
 for(let [y,Y] of [[7.35,9.63],[9.63,12.61],[12.61,18.35]]){
 const pane=y===9.63&&front;
 face(P(i,y),P(j,y),P(j,Y),P(i,Y),pane?glass:clad,pane?1:0,1.14,Y-y);
 if(pane){
 beam(P(i,y-.17,.095),P(i,Y+.19,.095),.112,metal,4);
 for(let b of [y,10.62,11.62,Y])beam(P(i,b,.038),P(j,b,.038),.066,metal,4)
 }else if(i%2===0)beam(P(i,y,.012),P(i,Y,.012),.011,0xadb2b2,4)
 }
 for(let y of [8.43,13.74,14.88,16.02,17.16,18.32])beam(P(i,y,.018),P(j,y,.018),.013,0xb3b5b1,4);
 face(P(j,7.35),P(i,7.35),[X,7.35,Z],[X,7.35,Z],0xc8c3b5,0,1,1,[0,-1,0]);
 face(P(i,18.35),P(j,18.35),[X,18.35,Z],[X,18.35,Z],0xeeeeea,0,1,1,[0,1,0]);
 for(let y of [6.28,6.91]){
 const q=(u,h,r=0)=>[X+(15.26+r)*S(u*TAU/N),h,Z+(10.76+r)*C(u*TAU/N)];
 face(q(i,y),q(j,y),q(j,y+.27),q(i,y+.27),0xe3e2d8);
 face(q(j,y,-.85),q(i,y,-.85),q(i,y+.27,-.85),q(j,y+.27,-.85),0xc9c6b9);
 for(let h of [y,y+.27])face(q(i,h),q(j,h),q(j,h,-.85),q(i,h,-.85),0xd7d1c5,0,1,1,[0,h===y?-1:1,0])
 }
 }
 for(let j=-4;j<=4;j++){
 box(X+3.49*j,6.94,Z,.255,.44,22.32*Math.sqrt(1-(j/4.59)**2),0xe7e6dc);
 box(X,6.96,Z+2.36*j,31.82*Math.sqrt(1-(j/4.65)**2),.42,.26,0xe7e6dc)
 }
 for(let u of [-9,-3,3,9])for(let v of [-5,0,5]){
 oval(X+u,7.267,Z+v,.15,.15,.097,0xfff0c3,1,0,8);
 glow(X+u,7.233,Z+v,.94);shine(X+u,Z+v,7)
 }
 panel(axes(X,676.195),0,8.15,0,4.72,1.18,'商船学院','#40566c');
 panel(axes(X,676.084),0,7.62,0,6.14,.54,'MERCHANT MARINE COLLEGE','#405465',{font:'Arial'});
 const mid=15.43,p=(j,r)=>[X+r*S(j*pi/24),mid+r*C(j*pi/24),677.39];
 for(let j=0;j<48;j++){
 for(let r of [1.85,1.3,.32])beam(p(j,r),p(j+1,r),.046,0x435f77,5);
 if(j%6===0)beam(p(j,.3),p(j,1.53),.072,0x745f44,6)
 }
 shade(X,Z,20,13,.49);shine(X,677,12)
}
