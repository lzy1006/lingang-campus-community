// 海馨北广场。以学校链接的 720 全景为主，辅以骑行 11 原速 11:03–11:20。
function northDiningAccess(L,cream,slate){
 const {b,f}=L,base=.14,deck=5.08,top=3.05,steps=26,span=.4,rise=(deck-base)/steps;
 const foot=top+steps*span,edge=3.73,oldEdge=4.685,left=-3.38,split=1.91,outer=3.535;
 const inner=split+.145,right=outer-.145,mid=(inner+right)/2,width=right-inner;
 const belt=0x171c20,steel=0xa7aca9,glass=0x829498,gold=0xe9ae45;
 // 梯口两翼在二层等高相连，前栏杆只在两侧铺开。
 for(const side of [-1,1]){
  b(side*(edge+oldEdge)/2,4.61,9.915,oldEdge-edge,.47,13.73,WHITE);
  northRail(L,side*edge,3.18,side*edge,16.69,deck);
  northRail(L,side*edge,16.69,side*9.13,16.69,deck);
 }
 // 连续斜面，避免梯侧玻璃或扶手呈锯齿状。
 function strip(u,w,y,h,col,mat=0){
  const p=(s,t,v)=>f(u+s*w/2,y+t*h+(v===top?deck:base),v);
  const a=p(-1,0,top),b=p(1,0,top),c=p(1,1,top),d=p(-1,1,top);
  const A=p(-1,0,foot),B=p(1,0,foot),C=p(1,1,foot),D=p(-1,1,foot);
  face(A,a,d,D,col,mat);face(b,B,C,c,col,mat);face(D,C,c,d,col);
  face(A,B,C,D,col,mat);face(b,a,d,c,col,mat);face(a,b,B,A,col)
 }
 // 宽石阶有两道独立的白色实体栏板。右栏板与扶梯间是一条很窄的收口。
 const wall=.37,stairEnd=14.81,stoneEdge=.92,stairMid=(left+stoneEdge)/2,stairWidth=stoneEdge-left;
 const count=32,tread=(stairEnd-top)/count,riser=(deck-base)/count;
 b(0,.063,(stairEnd+top)/2,2*edge,base-.063,stairEnd-top,0xb8b5ae);
 for(let j=0;j<count;j++){
  const h=deck-j*riser,v=top+j*tread,V=v+tread,stone=(x,y,z)=>f(left+x,y,z);
  face(stone(0,h,V),stone(stairWidth,h,V),stone(stairWidth,h,v),stone(0,h,v),[0xb6b3ae,0xb5b3af,0xbcbab5][j%3]);
  face(stone(0,h-riser,V),stone(stairWidth,h-riser,V),stone(stairWidth,h,V),stone(0,h,V),0x8b8986);
  b(stairMid,h-.028,V-.007,stairWidth,.031,.048,0x6c6965);
  for(let k=0;k<4;k++){
   let x=left+.37+(j%2)*.48+1.04*k;
   face(f(x,h-riser,V+.003),f(x+.012,h-riser,V+.003),f(x+.012,h,V+.003),f(x,h,V+.003),0x716c69)
  }
 }
 for(const side of [-1,1]){
  const u=side<0?left-wall/2:stoneEdge+wall/2;
  const footWall=stairEnd-.33,height=v=>base+1.065+(footWall-v)*(deck-base)/(footWall-top);
  const pos=(w,y,v)=>f(u+side*w,y,v);
  // 两面封板用连续斜面表达，避免近看时出现锯齿。
  for(const w of [-wall/2,wall/2]){
   const q=[pos(w,.098,top),pos(w,.098,footWall),pos(w,height(footWall),footWall),pos(w,height(top),top)];
   face(...(side*w>0?q.reverse():q),cream)
  }
  face(f(u-wall/2,height(footWall),footWall),f(u+wall/2,height(footWall),footWall),f(u+wall/2,height(top),top),f(u-wall/2,height(top),top),0xf8f7ef);
  b(u,.098,stairEnd-.116,wall,height(footWall)-.098,.43,cream);
  const x=u-side*(wall/2+.084),rail=v=>f(x,height(v)-.124,v);
  beam(rail(top),rail(footWall),.041,steel,7);
  for(let j=0;j<=10;j++){
   const v=top+.03+(footWall-top-.06)*j/10,y=height(v)-.124;
   beam(rail(v),f(x,y-.16,v),.019,steel,5);
   beam(f(x,y-.16,v),f(x+side*.105,y-.16,v),.021,steel,5)
  }
 }
 const sideWall=u=>[f(u,.104,top),f(u,.104,foot),f(u,base+.15,foot),f(u,deck+.15,top)];
 const P=sideWall(split-.144),Q=sideWall(outer+.144);
 face(P[1],P[0],P[3],P[2],0x434a4c);face(...Q,0x434a4c);
 strip(mid,width,-.23,.20,0x252a2d);
 // 只有一个踏板带。每一阶面和踢面共用同一向上位移，端头在梳齿板下转平。
 // 材质 40 的 st 保存每级水平投影和升高值；单步的纹理坐标保持恒定。
 const shift=span*Math.SQRT1_2;
 for(let j=0;j<=steps+1;j++){
  const z=top+span*j,h=deck-Math.min(steps,j)*rise,dy=j>0&&j<=steps?rise:0;
  const q=(a,b,c,d,col)=>face(a,b,c,d,col,40,0,0,null,shift,dy);
  const run=(u,U,v,V,col)=>q(f(u,h,V),f(U,h,V),f(U,h,v),f(u,h,v),col);
  const front=(y,Y,col)=>q(f(inner,y,z+span),f(right,y,z+span),f(right,Y,z+span),f(inner,Y,z+span),col);
  run(inner,right,z,z+span-.018,0x34393e);
  run(inner,right,z+span-.018,z+span,gold);
  front(h-rise-.015,h-.012,0x1b2025);
  front(h-.012,h,gold)
 }
 // 连续扫掠圆角扶手，转弯处共享截面，避免近看时露出接缝。
 const profile=[[-.074,-.024],[-.058,-.047],[.058,-.047],[.074,-.024],[.074,.021],[.054,.052],[-.054,.052],[-.074,.021]];
 function connect(a,b){
  for(let i=0;i<a.length;i++){
   const j=(i+1)%a.length;
   face(a[i],a[j],b[j],b[i],belt)
  }
 }
 for(const u of [split,outer]){
  strip(u,.29,-.41,.66,0x8e9595);
  strip(u,.204,.24,.065,steel);
  strip(u,.118,.3,.765,glass,18);
  strip(u,.205,.305,.69,0xa5acaa);
  for(let delta of [-.093,.093])strip(u+delta,.024,.99,.042,0xced2cf);
  strip(u,.116,1.035,.045,steel);
  const section=(y,v,t=0,s=1)=>profile.map(([x,r])=>f(u+x,y+r*C(t),v+s*r*S(t)));
  connect(section(deck+1.1,top),section(base+1.1,foot));
  for(const [z,h,s] of [[foot,base,1],[top,deck,-1]]){
   const end=z+s*.68;
   b(u,h-.035,z+s*.52,.29,.34,1.04,0x8e9595);
   b(u,h+.299,z+s*.34,.082,.778,.68,glass,18);
   const connectEnd=(p,q)=>s>0?connect(p,q):connect(q,p);
   const point=t=>f(u,h+.715+.385*C(t),end+s*.385*S(t));
   const curve=t=>section(h+.715+.385*C(t),end+s*.385*S(t),t,s);
   connectEnd(section(h+1.1,z),curve(0));
   for(let j=0;j<16;j++){
    const theta=pi*j/16,next=pi*(j+1)/16,P=point(theta),Q=point(next);
    connectEnd(curve(theta),curve(next));
    for(const k of [-1,1]){
     const center=f(u+k*.041,h+.715,end),offset=sub(f(k*.041,0,0),f(0,0,0));
     face(center,plus(k*s>0?P:Q,offset),plus(k*s>0?Q:P,offset),center,glass,18)
    }
   }
   connectEnd(curve(pi),section(h+.33,z+s*.42,pi,s))
  }
 }
 // 上下端各一块梳齿板。入口仅在外侧端柱上设置向上的绿色指示。
 for(const [z,h,s] of [[foot+.4,base,1],[top,deck,-1]]){
  b(mid,h-.052,z+s*.355,width,.066,.71,steel);
  for(let j=0;j<23;j++)b(inner+(j+.5)*width/23,h+.014,z+s*.131,.035,.011,.262,0x49565a);
  b(mid,h+.024,z+s*.013,width,.008,.032,gold)
 }
 b(mid,.074,foot+.665,2.13,.058,1.37,0xbab6ad);
 b(mid,.126,14.937,2.83,.022,.147,0x4c5558);
 for(let k=-21;k<=21;k++)b(mid+.065*k,.149,14.937,.019,.008,.148,0xb0b4b0);
 const end=foot+1.116;
 b(outer,.132,end-.105,.335,.602,.21,0x44525b);
 b(outer,.294,end,.306,.386,.03,0x0d2325);
 const arrow=(x,y)=>f(outer+x,.485+y,end+.018);
 const glyph=(a,b,c,d)=>face(arrow(...a),arrow(...b),arrow(...c),arrow(...d),0x4dffb3,20);
 glyph([-.026,-.13],[.026,-.13],[.026,.082],[-.026,.082]);
 glyph([-.118,.023],[0,.139],[0,.065],[-.082,-.013]);
 glyph([0,.139],[.118,.023],[.082,-.013],[0,.065])
}
// 定位至扶梯后短暂演示上行，沿用漫游时钟。默认鸟瞰和空闲地图不增加持续绘制。
let northAccessPlay=0;
function showNorthAscent(i){
 const id=++northAccessPlay;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let start=0,last=0;
 function advance(now){
  if(id!==northAccessPlay||chosen!==i||document.hidden||!screen.getClientRects().length||stroll||active)return;
  if(!start){
   if(anim){requestAnimationFrame(advance);return}
   start=last=now
  }
  if(anim||now-start>3250)return;
  if(now-last>=48){
   moment+=Math.min(.145,(now-last)/1000);
   last=now;dirty=true;schedule()
  }
  requestAnimationFrame(advance)
 }
 requestAnimationFrame(advance)
}
// 台阶的三个取景共用一个观察点。只转动视线、调整焦距，不在两个目标点之间走弧线。
function northStepOrigin(from,toIndex){
 if(from<155||from>157||toIndex<155||toIndex>157||stroll||filmLens)return null;
 const camera=basis(view);
 return {eye:camera.eye,lens:camera.proj[1]}
}
function northStepTurn(origin){
 if(!origin||!anim)return;
 const {eye}=basis(anim.b);
 if(Math.hypot(...eye.map((n,j)=>n-origin.eye[j]))>.002)return;
 anim.stepEye=eye;anim.stepLens=origin.lens;anim.stepMix=0;
 if(anim.duration>1)anim.duration=clamp(330+Math.abs(anim.a[3]-anim.b[3])*265,345,690)
}
function northStepControls(current,i,select){
 if(i<155||i>157||window.self!==window.top)return;
 const nav=document.createElement('span');
 nav.setAttribute('role','group');nav.setAttribute('aria-label','在食堂台阶上切换方向');
 nav.style.cssText='display:flex;align-items:center;margin-top:5px;gap:1px';
 current.querySelector('div').appendChild(nav);
 for(const [id,label,hint] of [[156,'左侧','左看联勤商店和奶茶店'],[155,'全景','回望北广场'],[157,'右侧','右看眼镜店和文印店']]){
  const b=button(nav,'',label,hint,ev=>{
   select(id);
   if(ev.detail===0)current.querySelector('[data-step-view="'+id+'"]')?.focus({preventScroll:true})
  });
  b.dataset.stepView=id;
  b.setAttribute('aria-pressed',String(id===i));
  b.style.cssText='display:grid;place-items:center;min-width:44px;height:44px;padding:0 6px;font-size:13px;border:0;border-radius:10px;white-space:nowrap;'+(id===i?'background:#d6f1e6;color:#03594e;font-weight:680':'background:transparent;color:inherit')
 }
}
// 细金属栏杆按实际通行口断开。两端允许不同高度，适用于二层连廊和外楼梯。
function northRail(R,u,v,U,V,y,Y=y,h=1.04){
 const {f}=R,steel=0xa2a9a8,N=Math.ceil(Math.hypot(u-U,v-V)/1.72);
 for(let j=0;j<=N;j++){
  const t=j/N,x=u+(U-u)*t,z=v+(V-v)*t,b=y+(Y-y)*t;
  beam(f(x,b-.04,z),f(x,b+h,z),.03,steel,5)
 }
 for(let k of [.16,.37,.58,.79,1]){
  if(k===1)beam(f(u,y+h,v),f(U,Y+h,V),.036,0xbfc4bf,5);
  else face(f(u,y+k*h-.017,v),f(U,Y+k*h-.017,V),f(U,Y+k*h+.017,V),f(u,y+k*h+.017,v),steel);
 }
}
function northDiningPorch(L,cream){
 const {f,b,p}=L,steel=0x777c74,trim=0x323e46;
 // 淡黄拱形采光顶跨过两翼之间的开口。保留钢桁架与混凝土梁之间的透空。
 const half=8.89,arch=x=>10.47+1.53*(1-x*x/(half*half)),rib=0x4c504c;
 const rear=-18.18,front=17.22,N=22;
 for(let i=0;i<=N;i++){
  const x=half*(2*i/N-1),X=x+2*half/N,y=arch(x),Y=arch(X);
  b(x,y-.096,(rear+front)/2,.068,.11,front-rear,rib);
  if(i===N)break;
  face(f(x,y,front),f(X,Y,front),f(X,Y,rear),f(x,y,rear),[0xbab083,0xc2b98c,0xbdb384,0xc7ba93][i%4]);
  face(f(x,y-.037,rear),f(X,Y-.037,rear),f(X,Y-.037,front),f(x,y-.037,front),i%3===1?0xc4bf93:0xb8b486,43);
  for(let z of [front-.18,5.84,-6,-17.6]){
   const h=t=>10.33+.38*(1-t*t/(half*half));
   beam(f(x,h(x),z),f(X,h(X),z),.048,0xa8aaa0,6);
   beam(f(x,y-.15,z),f(X,Y-.15,z),.047,steel,5);
   beam(f(x,y-.16,z),f(x,h(x),z),.033,steel,5);
   beam(f(x,i%2?h(x):y-.16,z),f(X,i%2?Y-.16:h(X),z),.027,0x989c94,5)
  }
 }
 // 门廊的高白梁、四根方柱与二层的水平栏杆。
 b(0,9.06,16.14,15.57,1.285,.75,cream);
 b(0,10.28,16.18,15.77,.126,.93,0xd9d9cf);
 b(0,10.41,16.17,15.68,.055,.86,0x999e96);
 for(let side of [-1,1]){
  for(let u of [3.926,6.79]){
   b(side*u,.11,16.03,.46,9.12,.57,cream);
   b(side*u,.11,3.36,.4,9.06,.47,cream)
  }
  b(side*6.79,9.03,-.73,.51,.63,34.12,cream);
  b(side*6.422,4.531,16.397,5.038,.49,.45,cream);
  b(side*6.422,5.007,16.622,5.085,.09,.23,0x93948c);
  // 廊下平台比广场高三级，台阶从主梯两侧接入。
  const x=side*6.328;
  b(x,.094,8.054,5.22,.523,14.24,0xbab9b3,21);
  for(let j=0;j<3;j++)b(x,.093,15.36+j*.371,5.22,.524-.164*j,.373,0xb4b1aa);
  // 餐厅两翼的深色玻璃和横向气窗，门洞内退。
  for(let j=0;j<2;j++){
   const base=j?5.09:.62,u=side*10.938;
   b(u,base-.14,16.641,4.42,4.607,.43,cream);
   northGlazing(L,u,base+.284,16.889,3.957,3.388,4,0x415561,true);
   b(side*8.753,base+.03,12.71,.28,4.25,8.16,cream);
   const gate=site(...p(side*8.573,12.64),pi/4+side*pi/2);
   northGlazing(gate,0,base+.02,0,6.768,3.673,6,0x364451);
   b(side*8.38,base+3.84,12.81,.31,.14,5.56,0xe4e2d8);
   b(side*7.852,base,15.363,.735,3.44,.76,0xedece6);
   if(side<0)panel(f,-7.852,base+.889,15.76,.317,1.764,j?'第四餐厅':'第三餐厅','#8a534b',{vertical:true,glass:true,font:'KaiTi'});
   b(side*7.716,base+3.68,11.65,.38,.062,.38,0xffe6a8,20)
  }
  b(side*10.964,9.654,16.67,4.52,.72,.44,cream);
  b(side*10.964,10.348,16.678,4.59,.101,.528,0xc3c6b8);
  b(side*11.63,.134,16.989,2.91,.473,.116,0xb0aea2);
  b(side*8.49,.109,16.735,.085,8.761,.087,0xe2e3db);
  b(side*8.49,8.79,16.735,.094,.089,.224,0xe2e3db)
 }
 // 入口外侧的斜坡，车道和行人不与楼梯端头相交。
 for(let u of [7.82,8.93])northRail(L,u,15.079,u,21.133,.623,.096,.884);
 face(f(7.74,.115,21.184),f(9.012,.115,21.184),f(9.012,.635,15.02),f(7.74,.635,15.02),0xc6c4bd);
 // 三道圆环嵌在梁格里。纵梁在环边收口，向上看能见到拱顶。
 for(let z of [16.02,9.99,3.96,-2.07,-8.1,-14.13]){
  b(0,9.104,z,13.57,.626,.394,cream);
  if(z<-12)continue;
  const mid=z-3.015,rad=1.901;
  for(let i=-6;i<=6;i++){
   const x=i*.973,cut=Math.sqrt(Math.max(0,rad*rad-x*x));
   if(!cut)b(x,9.262,mid,.267,.515,5.81,0xeae9dc);
   else for(const s of [-1,1])b(x,9.262,mid+s*(cut+2.88)/2,.26,.515,2.88-cut,cream)
  }
  b(0,9.205,mid,rad*2,.182,.093,0xa49f91);
  const ring=(j,r,h)=>f(r*C(j*pi/16),h,mid+r*S(j*pi/16));
  for(let j=0;j<32;j++){
   for(let r of [rad,rad-.162])face(ring(j,r,9.21),ring(j+1,r,9.21),ring(j+1,r,9.744),ring(j,r,9.744),r===rad?0xc3beab:0xf1eddd);
   for(let h of [9.21,9.744])face(ring(j,rad,h),ring(j,rad-.162,h),ring(j+1,rad-.162,h),ring(j+1,rad,h),0xc7c3b4)
  }
  for(let u of [-4.86,0,4.86]){
   b(u,9.027,mid+2.39,.203,.274,.282,0x474a45);
   b(u,9.001,mid+2.39,.169,.032,.229,0xffefc9,20);
   glow(...f(u,8.94,mid+2.39),2.03,0xffe8bb)
  }
 }
}
function northGlazing(R,u,y,v,w,h,n,tone,vents=false){
 const {b,f}=R,ink=0x26323b;
 const front=(x,y,z,d,h,c,m=0)=>face(f(x-d/2,y,z),f(x+d/2,y,z),f(x+d/2,y+h,z),f(x-d/2,y+h,z),c,m);
 b(u,y,v,w,h,.065,ink);
 for(let i=0;i<n;i++){
  const x=u-w/2+(i+.5)*w/n,d=w/n-.063;
  front(x,y+.046,v+.064,d,h-.105,tone,41);
  if(vents){
   front(x,y+.281,v+.094,d-.038,.405,0x415157,41);
   for(let h0 of [h-.93,h-.541])front(x,y+h0,v+.093,d-.04,.062,ink);
   for(let side of [-1,1])front(x+side*(d/2-.053),y+h-.916,v+.094,.058,.436,ink)
  }
 }
 for(let t of vents?[.26,.71,h-1.02,h-.432]:[.3,h-.61]){
  front(u,y+t,v+.109,w,.076,ink)
 }
 if(!vents&&h>1.5)for(let side of [-1,1])b(u+side*.122,y+.716,v+.187,.039,.82,.053,0xc4c6be)
}
// 广场对面一层从招贴栏转角向通道展开。二层屏幕和门楣直接共用楼下各自的横向范围。
function northServiceWing(R){
 const {p,b,f}=R,iv=0xf0efe7,navy=0x244476,brick=0xaf705a;
 const edge=[-3.85,3.1,10.05,17,23.95,30.9,37.85,44.8];
 const tea=(edge[6]+edge[7])/2,store=(edge[3]+edge[6])/2,storeW=edge[6]-edge[3]-.56;
 // 两层外廊。把转角留给第七餐厅，二楼沿折角延伸。
 b(20.49,.077,-1.188,49.04,.122,8.6,0xb5b6b0,21);
 b(20.49,4.28,-1.29,49.04,.53,8.4,iv);
 b(20.49,8.89,-1,49.1,.49,8.96,iv);
 b(20.49,9.381,-1,49.15,.115,9.08,0xa69e94);
 northLouvres(R,edge[0],edge[3],9.02,3.493,1.69);
 northLouvres(R,edge[3],edge[7]+.32,9.07,3.735,1.94);
 const cap=site(...p(45.06,3.697),pi/4+pi/2);
 northLouvres(cap,0,4.42,9.07,0,1.94);
 for(let i=0;i<=7;i++){
  const x=edge[i];
  b(x,.11,2.691,.48,9.025,.525,iv);
  b(x,.098,2.691,.521,1.51,.574,brick,17);
  if(i===7)break;
  const w=edge[i+1]-x,u=x+w/2;
  b(u,.14,-4.934,w,8.87,.39,0x73665b);
  b(u,.151,-.611,w-.01,.09,6.25,0x8e877b);
  b(x,.184,-.547,.311,8.807,.554,iv);
  b(u,4.096,.385,4.48,.07,.125,0xffedcc,20);
  b(u,8.737,1.303,.35,.074,.35,0xffedcc,20);
  northGlazing(R,u,.227,-.67,w-.23,3.122,6,0x455c6d);
  northGlazing(R,u,4.842,-.67,w-.23,3.721,6,0x3d5265);
  for(const side of [-1,1]){
   b(u+side*1.644,1.512,-.528,2.847,.063,.026,0x477d9d);
   b(u+side*1.644,5.925,-.528,2.847,.054,.026,0x4a7a9b);
  }
  if(i===3||i===5||i===6){
   for(let k=0;k<3;k++){
    b(u-2.14,.476+k*.433,-.473,1.724,.072,.215,0x989683);
    for(let j=-2;j<=2;j++)b(u-2.14+j*.331,.556+k*.433,-.452,.194,.246+.043*S(j+2*k),.117,[0x858951,0xab6438,0xc4a75b,0x7eb0b3,0xb3a791][(j+2+k)%5])
   }
  }
  if(i===2||i===3){
   b(u-2.127,5.14,-.452,1.11,2.034,.096,navy);
   for(let k=0;k<4;k++)b(u-2.125,5.43+k*.284,-.377,.769,.104,.06,k===3?0x5db7d5:0x3978a7)
  }
  if(i<6){
   const right=i===3?23.36:edge[i+1]-.236;
   if(i!==4)northRail(R,x+.244,2.849,right,2.849,4.81)
  }
  shade(...p(u,1.517),5.62,2.9,.26,pi/4);
  shine(...p(u,2.4),7.21,.68)
 }
 // 一层商店、二层学生社区服务中心。门楣及窗口藏在柱廊内侧。
 const sign=(x,w,y,c,txt,tw,th=.623,ink='#ecf6ff')=>{
  b(x,y,-.372,w,.949,.383,c);
  b(x,y+.951,-.334,w+.028,.055,.545,0x464c53);
  b(x,y-.046,-.266,w,.044,.23,0xbcd2e2);
  if(txt)panel(f,x,y+(.949-th)/2,-.156,tw,th,txt,ink,{glass:true})
 };
 sign(store,storeW,3.21,0x2c69af);
 sign(store-.134,storeW+.27,7.674,navy);
 // 字组避开立柱，从广场正面和台阶方向都能辨认上下两块门牌。
 panel(f,store+.12,3.328,-.156,16.78,.713,'海 大　　　联 勤　　　　　　商 店','#ecf6ff',{glass:true});
 panel(f,store-.506,7.831,-.156,18.66,.643,'一 站 式　　　　学 生 社 区　　　服 务 中 心','#d4dfec',{glass:true});
 sign(tea,6.54,3.21,0x1184ca,'奶  茶  店',3.102,.709);
 for(const x of [store-8.953,store+9.271]){
  for(let i=0;i<4;i++)b(x-.694+i*.459,3.455,-.133,.214,.34+.055*S(i*8),.039,[0x77c4c4,0xb55d41,0xe3e4cb,0x54acc0][i]);
 }
 // 电子屏仅覆盖奶茶店上方这一跨，黑色屏幕留空。
 b(tea,4.866,2.717,6.457,4.018,.349,0x56575c);
 b(tea,4.94,2.931,6.294,3.868,.137,0x23282f);
 b(tea,4.977,3.022,5.589,3.789,.063,0x181b21);
 b(tea,4.837,2.83,6.502,.067,.68,0xc6c8c3);
 // 塔旁的第七餐厅。浅蓝底和绿色下沿与隔壁深蓝门头分开。
 const seven=11.35;
 sign(seven,8.826,3.201,0x96d9ea,'海 馨 第 七 餐 厅',5.64,.664,'#17415c');
 for(let j=0;j<12;j++){
  const u=seven-4.395+.735*j;
  face(f(u,3.201,-.172),f(u+.738,3.201,-.172),f(u+.738,3.34+.074*S(j+1),-.172),f(u,3.34+.074*S(j),-.172),0x559244)
 }
 for(let j of [0,1,2]){
  const x=2.15+j*6.06;
  b(x,7.737,-.36,5.94,.82,.342,navy)
 }
 const side=site(...p(10.531,8.679),3*pi/4);
 for(let j of [0,1]){
  side.b(0,j?8.9:4.28,-1.444,10.914,.532,5.22,iv);
  side.b(0,j?7.705:3.184,-2.551,10.47,.865,.38,j?navy:0x4b7e92);
  northGlazing(side,0,j?4.869:.227,-2.916,10.612,j?3.526:3.124,10,0x3c5566)
 }
 for(let j of [-5.26,0,5.26]){
  side.b(j,.109,.899,.486,9.261,.507,iv);
  side.b(j,.109,.898,.516,1.533,.541,brick,17)
 }
 northRail(side,-5.18,1.051,5.18,1.051,4.814);
 northLouvres(side,-5.44,5.455,9.025,1.21,1.69);
 // 沿立面从右下往左上行的两跑室外梯，中间有水平平台，栏杆在楼层入口处留出通行口。
 const high=4.81,low=.099,halfway=(high+low)/2,top=26.78,mid=31.19,lower=32.737,end=37.147;
 const z=4.395,depth=2.488;
 function platform(u,U,y){
  b((u+U)/2,y-.302,z,U-u,.302,depth,iv);
  b((u+U)/2,y-.054,z,U-u,.054,depth+.018,0x959794)
 }
 function flight(u,y,U,Y){
  const n=14,d=(U-u)/n,h=(y-Y)/n;
  for(let j=0;j<n;j++){
   b(u+d*(j+.5),y-j*h-h-.097,z,d+.001,h+.097,depth,iv);
   b(u+d*(j+.5),y-j*h-.048,z,d+.01,.048,depth,0x939591);
  }
  const side=(x,s,v)=>f(x,s,z+v*depth/2);
  for(const k of [-1,1]){
   const q=[side(u,y-.451,k),side(U,Y-.451,k),side(U,Y+.003,k),side(u,y+.003,k)];
   face(...(k<0?q.reverse():q),0xf1f0e7);
   northRail(R,u,z+k*1.173,U,z+k*1.173,y+.052,Y+.068)
  }
  face(side(u,y-.451,-1),side(U,Y-.451,-1),side(U,Y-.451,1),side(u,y-.451,1),0xcacbc2)
 }
 platform(23.457,top,high);flight(top,high,mid,halfway);
 platform(mid,lower,halfway);flight(lower,halfway,end,low);
 b((mid+lower)/2,.093,z,.336,halfway-.311,.362,iv);
 b((mid+lower)/2,halfway-.462,z,1.468,.173,1.923,iv);
 b(25.094,4.286,3.073,3.274,.524,.549,iv);
 northRail(R,23.487,z+1.173,top,z+1.173,high+.052);
 northRail(R,23.487,2.843,23.487,z+1.173,high+.052);
 northRail(R,top,2.843,top,z-1.173,high+.052);
 northRail(R,top,2.843,30.607,2.843,high);
 for(let s of [-1,1])northRail(R,mid,z+s*1.173,lower,z+s*1.173,halfway+.066);
 // 门前小型红色摊架，用纯色块表示陈列，保留两边的通道。
 nearJob(...p(20,4),48,()=>{
  for(const s of [-1,1])b(20.49+s*1.17,.194,3.491,.057,2.17,.059,0x9e3b32);
  b(20.49,2.328,3.572,2.826,.13,1.724,0xba3b2c);
  b(20.49,2.203,4.347,2.824,.141,.244,0x952720);
  b(20.49,.21,3.784,2.415,.818,.769,0x75342e);
  for(let j=0;j<8;j++)b(19.521+j*.272,1.028,3.998,.175,.134+.163*Math.abs(S(j*32)),.21,j%3?0xf3b557:0xb83e34);
  for(let s of [-1,1]){
   b(20.49+s*1.694,.143,4,.715,1.662,.081,0x623935);
   for(let j=0;j<5;j++)b(20.49+s*1.694,.297+j*.286,4.057,.577,.193,.04,j%2===0?0xae382f:0xefe2c1)
  }
 })
}
// 着色器直接裁出十四条透空横缝。两层有间距，斜看仍能看见边沿厚度。
function northLouvres(R,start,stop,y,v,height){
 const {b,f}=R,w=stop-start,u=(start+stop)/2;
 for(const z of [v-.024,v+.036]){
  face(f(start,y,z),f(stop,y,z),f(stop,y+height,z),f(start,y+height,z),z>v?0xe2b4a6:0xae877c,44)
 }
 const posts=Math.ceil(w/2.44);
 for(let j=0;j<=posts;j++)b(start+j*w/posts,y,v-.037,.056,height,.094,0xc39187);
 b(u,y-.063,v-.075,w,.07,.264,0xaa847a)
}
// 对着食堂时的左手一侧。眼镜店在拐角占两面，长边往西依次为文印店、灰色门面和西点房。
function northShopCorner(R){
 const {b,p}=R,ink=0x263240,iv=0xf0eee2,brick=0xbd806a,blue=0x253e64;
 const corner=[-11.539,11.677],front=site(...p(...corner),1.25*pi),side=site(...p(...corner),-pi/4);
 const bays=(W,list)=>{
  const {b,f,p}=W;
  const start=list[0][0],stop=list.at(-1)[1],mid=(start+stop)*.5,w=stop-start;
  b(mid,.097,-.004,w+.09,.146,2.126,0xb4b4b1,21);
  b(mid,.095,1.191,w+.131,.071,.292,0xaba8a3,21);
  b(mid,4.255,-.491,w+.064,.283,2.897,iv);
  b(mid,4.497,-.421,w+.061,.058,2.76,0xc2b4a7);
  northLouvres(W,start,stop,4.343,.112,1.558);
  northRail(W,start,-.116,stop,-.116,4.829,4.829,1.286);
  // 上层砖墙后退一个檐廊，在同一条竖棱交接。
  const inset=2.344,c=mid+(W===front?1:-1)*inset/2,l=w-inset;
  b(c,4.522,-2.421,l,4.597,.323,brick,17);
  b(c,9.046,-2.411,l,.135,.437,0x9d9687);
  b(c,9.179,-2.397,l,.129,.527,iv);
  b(c,9.386,-2.32,l,.034,.043,0x626961);
  for(let i=0;i<=7;i++)b(c+(i/7-.5)*l,9.291,-2.32,.027,.104,.037,ink);
  for(const [lo,hi,name] of list){
   const x=(hi+lo)/2,d=hi-lo;
   b(lo,.139,-.155,.36,4.179,.41,iv);
   b(x,.214,-.702,d,.263,.458,0x877e73);
   northGlazing(W,x,.266,-.572,d-.19,2.973,6,0x354d5e);
   b(x,3.166,-.358,d-.221,1.079,.378,name?blue:0x8d8b85);
   b(x,3.126,-.401,d-.233,.044,.338,ink);
   if(name)panel(f,x,3.362,-.137,Math.min(3.329,d*.647),.706,name.split('').join('  '),'#d9e2ed',{glass:true});
   // 退进的二层门、横向窄窗和挑檐。
   const left=lo+(W===front&&lo===0?inset:0),right=hi-(W===side&&hi===0?inset:0),len=right-left;
   const door=left+.315*len,slot=left+.746*len;
   if(len>3.8){
    northGlazing(W,door,4.601,-2.178,1.318,2.332,2,0x3d505b);
    if(W===side||lo!==0)b(door,6.982,-1.809,1.775,.119,.899,ink);
   }
   northGlazing(W,slot,6.337,-2.175,Math.min(len*.414,3.074),.593,4,0x566c7b);
   if(W===side||lo>0){
    b(left+.222,4.454,-2.117,.081,3.513,.096,iv);
    b(left+.222,7.883,-2.168,.083,.135,.191,iv)
   }
   b(x,4.159,-.123,d*.618,.042,.083,0xede1c8,20);
   if(name==='眼镜店'){
    // 货架、镜框和镜片灯箱用几何图形绘制。
    const bx=x+d*.322;
    b(bx,.316,-.352,1.284,2.137,.153,0x263c4a);
    b(bx,.353,-.258,1.217,2.053,.058,0x65a6c7,20);
    b(bx,.447,-.217,1.159,.782,.041,0x7cb7c7,20);
    for(let t of [-1,1]){
     for(let i=0;i<12;i++){
      const dot=j=>f(bx+t*.236+.193*C(j*pi/6),1.606+.147*S(j*pi/6),-.196);
      beam(dot(i),dot(i+1),.022,0x264d68,4)
     }
    }
    b(bx,1.606,-.194,.122,.035,.048,0x24516b);
    for(let j=0;j<3;j++)b(bx-.453,.973-j*.135,-.184,.335+.114*(2-j),.035,.042,0x477d92);
    const cx=x-d*.311;
    b(cx,.545,-.447,d*.247,1.448,.124,0x80acb7,20);
    for(let j=0;j<4;j++){
     b(cx,.594+j*.35,-.301,d*.243,.039,.163,0xcfe0d8);
     for(let i=-1;i<=1;i++)b(cx+i*d*.072,.642+j*.35,-.282,d*.042,.045,.081,0x374d56)
    }
    for(const s of [-1,1])b(cx+s*.676,.242,.209,.094,.377,.281,ink);
    b(cx,.606,.194,1.672,.092,.359,0x77503f)
   }else if(name==='文印店'){
    b(x-1.867,.697,-.456,1.329,.893,.124,0x61717b);
    for(let i=0;i<3;i++)b(x-2.208+i*.316,1.598,-.404,.267,.116+.078*S(i*3),.163,0xe4ddc8);
    for(const s of [-1,1])b(x+1.935+s*.162,1.463,-.432,.275,.376,.062,iv)
   }else if(name==='理发店'){
    for(let i=-1;i<=1;i+=2){
     b(x+i*d*.315,1.271,-.453,.745,1.105,.099,0x658ba1,18);
     b(x+i*d*.315,1.206,-.29,.897,.092,.409,0x705545)
    }
   }else if(!name){
    b(hi-.344,1.362,-.177,.426,.751,.123,blue);
    for(let j=0;j<3;j++)b(hi-.344,1.443+j*.117,-.107,.316,.071,.036,0xc1ced4)
   }
   shine(...p(x,.542),d*.769,.636);
   shade(...p(x,.26),d*.622,1.384,.28)
  }
  b(stop,.102,-.147,.298,4.227,.408,iv)
 };
 bays(front,[[0,8.688,'眼镜店'],[8.688,15.102,'文印店'],[15.102,18.931,'']]);
 bays(side,[[-20.572,-15.924,'洗衣店'],[-15.924,-10.938,'理发店'],[-10.938,-5.962,'理发店'],[-5.962,0,'眼镜店']]);
 // 转角为同一根浅色方柱，百叶在柱顶交接。
 b(-11.527,.115,11.658,.434,4.199,.433,iv);
 b(-11.41,.261,11.412,.091,4.036,.081,0xe3e0d0);
 b(-12.294,4.581,12.518,3.468,.044,2.496,0xb5afa4);
 b(-13.916,4.576,14.061,.227,4.57,.249,brick,17);
 // 窄长坐凳及街边的蓝色告示牌。
 const board=site(...p(-25.32,5.889),1.249*pi);
 for(const s of [-1,1]){
  board.b(.532*s,.105,0,.056,1.373,.063,iv);
  beam(board.f(.532*s,1.458,0),board.f(.532*s,.101,-.637),.027,iv,5)
 }
 board.b(0,.422,0,1.063,1.062,.078,0x285b9f);
 panel(board.f,0,1.131,.052,.473,.164,'通  知','#eff6ff',{glass:true});
 for(let k=0;k<6;k++)board.b(0,.577+k*.069,.051,.862-.11*(k%3),.013,.017,0xc3d9f3)
}
// 停车带只作场景示意。避开食堂主入口、无障碍坡道和两翼之间的主通道。
function northSquareParking(R){
 const {p,b}=R;
 for(const [u,v,n,a] of [[9.83,-5.541,6,.84],[17.481,.287,5,3.813],[8.913,2.372,5,1.224],[-18.889,1.623,3,.376],[19.13,19.37,3,3.572],[36.8,21.82,3,2.7]]){
  rideParking(...p(u,v),a,n,.897,.098)
 }
 // 镂空轮圈、前筐和座管分开绘制。细部只在接近北广场时显示。
 const rows=[[8.958,-2.828,10,.962],[17.866,-4.019,5,.383],[12.62,.277,5,1.238],
             [20.062,2.15,6,.623],[-10.679,-1.115,5,.543],[16.734,18.802,4,3.91],
             [-20.616,7.623,3,1.023],[-9.317,15.187,2,-1.853],[13.551,21.163,3,3.72]];
 for(let [g,[u,v,n,a]] of rows.entries()){
  for(let j=0;j<n;j++){
   const k=g*27+j,offset=(j-(n-1)*.5)*.856,x=u+offset,z=v+.241*S(k*21);
   const angle=a+.341*S(k*19.598)+.067*C(k*31.18),T=site(...p(x,z),angle);
   shade(...p(x,z),.697,1.238,.356,angle);
   nearJob(...p(x,z),9,()=>{
    const {b,f}=T,dark=0x303c42,grey=0x73898d,blue=[0x38b5e3,0x2faad6,0x26a4d0,0x438ba6,0x414950,0x33b1da,0x3d9abe][k%7];
    const tube=(y,v,Y,V,t=.024,c=blue)=>beam(f(0,y,v),f(0,Y,V),t,c,4);
    for(let side of [-1,1]){
     const t=.565*side;
     // 轮胎的圆柱面保留前后轮厚度，镂空辐条由两侧面片绘制。
     const wheel=(j,w)=>f(w,.437+.341*S(j*pi/5),t+.341*C(j*pi/5));
     for(let j=0;j<10;j++)face(wheel(j,-.019),wheel(j,.019),wheel(j+1,.019),wheel(j+1,-.019),dark);
     for(let x of [-.021,.021])face(f(x,.096,t-.341),f(x,.096,t+.341),f(x,.778,t+.341),f(x,.778,t-.341),blue,42);
    }
    tube(.439,-.566,.43,-.117,.033);
    tube(.439,-.566,.856,-.213);
    tube(.428,-.123,.983,-.219,.036);
    tube(.428,-.123,.487,.037,.04);
    tube(.487,.037,.841,.397,.041,k%2?blue:0xadd4dc);
    tube(.433,.569,.902,.39,.033);
    tube(.886,.381,1.16,.34,.029,dark);
    b(0,.991,-.243,.201,.074,.273,dark);
    b(0,1.142,.336,.539,.049,.056,dark);
    b(0,.824,.597,.375,.158,.302,blue);
    b(0,.98,.598,.391,.029,.32,0x77b5c4);
    b(0,1.005,.598,.318,.011,.253,0x344e5a);
    b(0,.521,-.67,.11,.067,.089,0xb44432);
    b(0,.414,-.316,.11,.097,.557,blue)
   })
  }
 }
 for(let [u,v,w] of [[10.81,-1.567,14.62],[14.003,-6.877,20.607],[18.67,3.549,10.66],[-14.216,.231,6.913]]){
  b(u,.1031,v,w,.006,.042,0xc2a464);
  for(const side of [-1,1])b(u+side*w*.5,.103,v+.179,.042,.006,.398,0xc2a464)
 }
}
// 外廊前的圆形坐凳、修剪灌木与行道树，尺度依据相邻人物和店柱估算。
function northSquareBeds(R){
 const {p}=R;
 for(const [u,v,r,h] of [[4.28,7.058,1.527,1.17],[24.48,6.246,1.292,1.166],[27.891,13.323,1.533,1.769],[9.655,13.468,1.52,1.111],[15.276,8.816,1.476,2.351],[31.911,7.038,1.302,1.275]]){
  const [x,z]=p(u,v),tall=h>2;
  oval(x,.095,z,r*.961,r*.961,.389,0x9c9b93,1,0,24);
  oval(x,.472,z,r,r,.095,0xb5b6af,.982,0,24);
  oval(x,.565,z,r*.751,r*.751,.067,0x514a36,1,0,24);
  for(let j=0;j<24;j++){
   const t=TAU*j/24,d=.96*r;
   face([x+d*C(t),.104,z+d*S(t)],[x+d*C(t+.021),.104,z+d*S(t+.021)],[x+d*C(t+.021),.472,z+d*S(t+.021)],[x+d*C(t),.472,z+d*S(t)],0x868581)
  }
  if(tall){
   beam([x,.573,z],[x+.071,h*.668,z],.091,0x62513f,6,.074);
   for(let side of [-1,1])beam([x+.036,1.471,z],[x+side*.493,h*.728,z+.152],.06,0x645242,5,.031);
   foliageCrown(x,h*.781,z,.342*h,.309*h,h*.302,483+Math.round(u),1);
   for(let j=0;j<8;j++){
    const a=j*pi/4;
    oval(x+.163*h*C(a),h*(.626+.064*C(3*a)),z+.152*h*S(a),h*.133,h*.141,h*(.211+.047*S(5*a)),[0x526233,0x638042,0x445b2f][j%3],.74,a,6)
   }
  }
  for(let j=0;j<14;j++){
   const d=r*.578*Math.sqrt(j/13),x1=x+d*C(2.39996*j),z1=z+d*S(2.39996*j);
   const size=tall?.17+.068*C(j*3.8):h-.547-.24*d*d+.078*S(j*6.48);
   oval(x1,.625,z1,.351,.354,size,tall?[0x665143,0x703f39,0x724738][j%3]:[0x617538,0x6c783c,0x516631,0x777e44][j%4],.68,j,5)
  }
  if(!tall)foliageCrown(x,.345+h*.566,z,r*.681,r*.685,h*.254,331,1);
  shade(x,z,2.793,2.596,.39)
 }
}
function marketSix(){
 let a=pi/4,{f,p,b,pad,post}=site(510,-53,a),red=0xc17c63,cream=0xf3f1e8,slate=0x34414a,steel=0x525958;
 const beam2=(u,y,v,U,Y,V,r=.062,c=steel)=>beam(f(u,y,v),f(U,Y,V),r,c,5);
 const bar=(u,y,v,w,h,d,c=steel)=>b(u,y,v,w,h,d,c);
 const light=(u,y,v,w,d)=>b(u,y,v,w,.077,d,0xffdfac,20);
 b(0,.009,6,108,.084,37,0xa6a9af,21);
 for(let i=0;i<7;i++)for(let j=0;j<5;j++)if((i+j)%2===0)b(-21+i*.89,.096,15+j*.95,.852,.007,.92,0xdad5ca,21);
 for(let i=0;i<4;i++)b(19,.096,18.7+i*.22,26,.007,.089,0x7d7873);
 {
 // 朝向东侧的三跨连廊，北接食堂，南接暗色 L 形屋面。校方全景补足立面。
 const {b,p,f}=site(...site(510,-53,a).p(43,17),a+pi/2);
 const bar=(u,y,v,w,h,d,c=steel)=>b(u,y,v,w,h,d,c),light=(u,y,v,w,d)=>b(u,y,v,w,.077,d,0xffdfac,20);
 // 红砖塔上交错的采光孔、两侧出挑玻璃间与招贴栏。
 b(-8,.04,4,6.9,19.91,7.2,red,17);
 for(let k of [-1,1]){
 let U=-8+k*1.861,level=k>0?17.361:14.271,T=4.53+k*1.16;
 b(U,level,T,6.128,4.87,7.992,red,17);
 b(U,level-.037,T,6.235,.237,8.165,0x723932);
 b(U,level+4.81,T,6.228,.117,8.143,0x767374);
 let front=k>0,pass=(u,y,v,w,h,d,c,m=0)=>front?b(U+u,level+y,T+v,w,h,d,c,m):b(U-v+.926,level+y,T+.371+u,d,h,w,c,m);
 pass(0,.581,4.021,5.009,3.792,.116,0x52697a,18);
 for(let j=-2;j<3;j++)pass(j*1.185,.544,4.115,.118,3.845,.11,slate);
 for(let y of [.554,2.21,4.312])pass(0,y,4.164,5.091,.089,.173,slate);
 if(!front){b(U,level+.744,T+4.017,4.161,3.422,.116,0x5e7584,18);
 for(let j of [-1,0,1])bar(U+j*1.079,level+.73,T+4.113,.091,3.45,.11);}
 }
 for(let t=0;t<6;t++){
 let u=-8+(t%2?1:-1)*(1.06+.59*S(t*7));
 bar(u,4.28+t*1.86,7.62,.58,.54,.096,0x453e3e);b(u,4.34+t*1.86,7.69,.47,.431,.074,0x969b91,18)
 }
 b(-8,.7,7.73,6.36,1.93,.22,0x493934);b(-8,2.64,7.85,6.64,.11,.65,cream);
 panel(f,-8,2.99,7.69,3.63,.52,'招   贴   栏','#fcf3dc',{glass:true});
 let poster=(u,y,v,w,h,i)=>{
 let c=[0x336776,0x994a3c,0x596783,0x32818d,0xd78342][i%5];
 bar(u,y,v,w,h,.08,0xe8e5d9);bar(u,y+.73*h,v+.05,w*.97,h*.22,.04,c);
 for(let j=0;j<4;j++)bar(u,y+h*(.1+j*.077),v+.05,w*(.65+.16*S(i+j)),h*.025,.03,0x90887f);
 bar(u,y+.43*h,v+.05,w*.69,.23*h,.03,c);
 panel(f,u,y+.712*h,v+.08,w*.84,h*.121,['悦读','龙舟赛','海大讲堂','志愿者','社团周','摄影展','音乐会'][i],'#fff9e7',{glass:true});
 };
 for(let i=0;i<7;i++)poster(-10.59+i*.864,.79,7.87,.824,1.72,i);

 // 三跨白色方柱，二层四分格窗。底层视线贯通。
 b(-22,4.29,3.9,20.99,.58,6.41,cream);b(-22,8.65,3.91,21,.66,6.54,cream);
 for(let j=0;j<4;j++){
 let u=-32.06+j*6.71;
 for(let z of [1,6.67])b(u,.09,z,.68,8.81,.72,cream);
 if(j===3)break;
 let x=u+3.36;
 for(let z of [1,6.71]){
 b(x,4.87,z,6.21,3.83,.22,0x91a3a4,18);
 for(let i=-2;i<=2;i++)bar(x+1.5*i,4.84,z+.14,.12,3.79,.17);
 for(let h of [4.91,5.62,7.57,8.31])bar(x,h,z+.14,6.11,.085,.14);
 for(let h of [5.03,5.22,5.42])bar(x,h,z+.23,6,.045,.09)
 }
 light(x,4.16,4,2.2,.21);
 }
 for(let i=0;i<4;i++){let u=-28+1.39*i;bar(u,.094,8,1.27,.15,.72);poster(u,.228,8,1.2,2.04,3+i)}
 for(let i=0;i<6;i++){
 let u=-5.15+i*.95,v=9.51+.74*S(i);let R=site(...p(u,v),a+.41*S(i*5.3)+.13),{b,post}=R;let bar=(u,y,v,w,h,d,c=steel)=>b(u,y,v,w,h,d,c),beam2=(u,y,v,U,Y,V,r,c=steel)=>beam(R.f(u,y,v),R.f(U,Y,V),r,c,6);shade(...p(u,v),1.22,.89,.48);u=v=0;
 b(u,.23,v,.49,.37,1.41,[0x548c98,0x404a4b,0xcdc8b8][i%3]);
 b(u,.62,v-.29,.48,.131,.76,0x333231);b(u,.52,v+.65,.5,.58,.25,[0xa16045,0x4a5d70,0xcbc2b4][i%3]);
 bar(u,1.15,v+.61,.65,.06,.081);for(let j of [-1,1]){beam2(u-.07,.29,v+j*.55,u+.07,.29,v+j*.55,.211,0x252835);beam2(u,1.07,v+.67,u+j*.3,1.37,v+.64,.021);bar(u+j*.3,1.36,v+.65,.13,.091,.074)}
 }
}
 // 临街餐饮商铺。后场陈列、木架、暖色灯槽、门扇和蓝底招牌。未使用商标。
 // 西南独立方楼北檐，售卖门朝北。
 bakery();
 function bakery(){
 let W=site(...p(-34.78,12.84),a+pi);
 actual5.market.bakery={threshold:W.p(0,.43),face:W.p(0,.94),canopy:W.p(0,2.32),center:W.p(0,0),opening:2.32,unit:8.03};
 W.b(0,.17,.36,8.17,.31,3.53,0xbab0a2,21);
 for(let j=0;j<3;j++)W.b(0,.06,2.06+.37*j,8.46+.42*j,.391-.133*j,.762,0xbab6ad,16);
 for(let k of [-1,1]){
 W.b(k*3.89,.39,-.38,.39,3.71,2.61,0xd5c9a6);
 W.b(k*2.49,.47,-1.43,2.91,2.81,.29,0x74452e);
 W.b(k*2.41,.46,.064,2.34,.524,1.13,0x795544);
 for(let j=0;j<3;j++){
 W.b(k*2.41,1+j*.39,.08,2.31,.065,1.31,0xbe9169);
 W.b(k*2.41,.957+j*.39,.73,2.28,.033,.06,0xffdb7d,20);
 for(let i=-2;i<=2;i++){
 let [X,Z]=W.p(k*2.41+i*.403,.38);
 let L=[0xdea25b,0xbf703c,0xedd497,0xba6044,0xa05c36][(i+5*j+k+13)%5];oval(X,1.065+j*.39,Z,.16,.19,.088,L,j===0?1.06:.85,a,10);
 oval(X,1.153+j*.39,Z,j===0?.17:.13,.153,j===2?.127:.074,j===0?0xf0d9a9:L,j===2?.94:.56,a,10);for(let t=-1;t<=1;t++)oval(X+t*.061,1.221+j*.39+(j===2?.054:0),Z,.023,.042,.023,j===0?0xad4533:0xf1d090,.42,a,5)
 }}
 for(let j of [1.18,2.39,3.64])W.b(k*j,.48,.81,.086,2.69,.101,0x573c2b);
 W.b(k*2.42,2.71,.77,2.36,.56,.077,0x9ab0b0,18);
 W.b(k*2.4,2.382,.13,2.3,.055,.16,0xffecbd,20);
 W.b(k*.59,.51,.046,1.12,2.59,.10,0x6f7371,18);
 W.b(k*.16,1.13,.17,.053,.78,.09,0xe5d5a9);
 W.b(k*1.21,.5,.14,.103,2.71,.14,0x3e3d3b);
 W.b(k*.548,2.21,.12,1.11,.082,.07,0xc2b898);
 }
 W.b(0,3.07,.84,7.81,1.04,.296,0x285183);
 W.b(0,3.068,1,7.83,.055,.096,0x91b4d1);
 W.b(0,4.09,1,7.83,.077,.096,0xd1d3d0);
 panel(W.f,0,3.195,1.011,4.23,.747,'中 心 西 点 房','#f8faf4',{glass:true});
 W.b(0,4.159,.928,8.529,.198,1.755,0xc9c7bb);
 for(let k of [-1,1])W.b(2.23*k,4.19,1.56,3.61,.061,.077,0xffecbd,20);
 shade(...W.p(0,2.24),7.12,3.03,.48,a);shine(...W.p(0,1.64),9,.93)
 }
 northServiceWing(site(...p(50,26.5),a+pi));

 // 卫星图西南独立楼。北面檐下入口与二楼不同开口，西侧长廊不穿过商铺。
 b(-32.371,.085,28.3,36.588,9.1,28.68,0xb77863,17);
 b(-13.211,.085,37.515,1.748,9.102,10.25,red,17);

 b(-32.371,9.181,28.3,37.01,.51,29.44,cream);b(-32.371,9.69,28.3,36.363,.16,28.57,0x847f78);
 b(-40.71,4.34,12.77,19.91,.51,4.54,red,17);
 b(-40.71,9.14,12.9,20.162,.57,4.28,red,17);
 // 西口连续的红色砖墙与西点房横窗。
 for(let j=0;j<5;j++){
  let u=-48.54+j*4.29;
  if(j<3){for(let k of [-1,0,1]){
   b(u+1.088*k,.842,13.87,.812,2.196,.24,0x60747c,18);
   b(u+1.088*k,.813,13.674,.891,.084,.294,slate)
  }}
  b(u,4.823,11.047,4.29,4.317,1.14,0xb46751,17);
  for(let k of [-1,1]){
   bar(u+k*1.01,5.49,10.43,1.024,2.617,.189,0x444f55);
   b(u+k*1.01,5.58,10.328,.882,2.422,.042,0x708391,18);
   bar(u+k*1.01,7.143,10.248,.978,.091,.114)
  }
 }
 addNorthShops(site(510,-53,a));
 for(let k of [-1,1])for(let i=k<0?0:3;i<5;i++)for(let h of [1,5.82])b(-31.5+k*19.27,h,17+5.67*i,.3,2.9,4.6,0x798f94,18);
 for(let i=0;i<4;i++)b(-37,9.96,18+5*i,3.26,.79,4.15,0xb8b6a7,19);
 for(let u of [-49.12,-43.7])for(let v of [-8,-2,10])b(u,.09,v,.54,5.36,.57,cream);
 for(let j=0;j<20;j++)b(-46.41,5.33,-9.1+j*1.02,6.27,.17,.218,0xe6e6da);
 for(let u of [-49.12,-43.7])b(u,5.12,.68,.41,.24,22.33,cream);
 // 招贴栏点位与塔下的招贴栏分开。树阵内留出纵横通道和自行车架。
 for(let i=0;i<3;i++){let u=-41.29+i*1.38;
 bar(u,.12,-1.29,.093,2.24,.14);bar(u,1.02,-1.29,1.36,1.19,.18);
 for(let k=-1;k<=1;k++)b(u+k*.398,1.13,-1.14,.353,.956,.17,k?0xe6e3dc:0x80a1aa);
 bar(u,2.28,-1.29,1.49,.12,.73,0x657173)
 }
 // 东侧浅色咖啡吧长翼，东南联勤商店体量与营业面，避免将点图上商家误作精确门牌。
 b(50,4.36,-.98,11.86,4.57,22.87,0xb5684e,17);
 b(50,8.94,-.98,12.32,.41,23.26,0xcfc8b5);
 // 东食堂二层最东端的咖啡区。二层横向玻璃带和吧椅，不假设地面另有独立门牌。
 b(47,5.22,-13.38,12,3.48,.41,0x678588,18);
 for(let i=0;i<6;i++){
 let u=42.25+i*1.87;
 bar(u,5.18,-13.02,.106,3.65,.17);bar(u,5.28,-12.41,.114,.68,.134);
 b(u,5.97,-12.41,.66,.12,.63,0x996341);
 b(u,7.94,-12.59,.44,.16,.36,0xffd788,20)
 }
 b(47,6.42,-12.86,11.47,.14,.85,0xa6794e);
 for(let j=0;j<5;j++){
 b(56,5.1,-9.75+4.3*j,.35,2.82,3.88,0x73939d,18);
 b(56.27,4.13,-9.75+4.3*j,.52,.37,4.4,WHITE);
 }
 b(30,.012,36.72,49,9.7,12.44,0x83513d,17);b(30,9.78,34,49.41,.74,19.02,0x434c49);
 b(48.67,.1,16.5,11.86,9.59,14.5,red,17);b(47,9.72,16.8,15.66,.8,15.52,0x444b44);
 b(30,10.49,29.79,49.55,.35,8.99,0x404b47);
 for(let i=0;i<8;i++)b(8.63+i*6,.83,42.94,4.98,5.8,.21,0x778983,18);
 for(let u of [-34.56,-24.77,-14.77])for(let v of [-6.18,.17]){b(u,.094,v,3.36,.12,3.41,0x78914a);tree(...p(u,v),8.77,.097,1,undefined,"lane66");shade(...p(u,v),4.3,3.6,.51)}
 // 商铺前方让出转角步道，后段保留纵向树阵和花架。
 for(let [u,v,h] of [[-7.6,31.63,8.4],[-1.52,31.63,8.5],[-2.31,23.39,7.78],[-2.27,16.42,6.73],[-24.84,3.122,5.67],[-30.79,4.19,7.827]]){
  b(u,.096,v,3.05,.029,3.22,0x8d954d);tree(...p(u,v),h,.116,0,undefined,true);
  post(u,v,.126,1.027,.156,0xe8e6dd)
 }
 for(let u of [-10.52,3])for(let v of [25.84,31.22,36.57])b(u,.07,v,.39,4.4,.38,cream);
 for(let u of [-10.52,3])b(u,4.42,31.22,.44,.33,11.34,cream);
 for(let j=0;j<=9;j++)b(-3.77,4.81,25.53+1.24*j,14.11,.17,.16,0x79543e);
 const L=site(...p(-4,-26),a);
 northDiningAccess(L,cream,slate);
 northDiningPorch(L,cream);
 for(let i=0;i<2;i++){let u=10.051+i*2.38;
  b(u,.18,-12.381,2.148,3.012,.11,0x783225);
  b(u,.338,-12.301,1.911,2.718,.068,0xaf442e);
  for(let j=1;j<8;j++)b(u,.451+.234*j,-12.258,1.564+.168*C(5*j),.053,.046,0xdebba1);
  b(u,2.756,-12.261,1.63,.131,.033,0xf3c6a1)
 }
 for(let [u,v] of [[-12.05,-10.71],[3.02,-10.712],[15.52,-10.71],[27.7,-10.71],[-3.13,13.416],[-2.819,24.124],[1.66,22.652],[2.32,32.118]]){
  post(u,v,.08,1.396,.096,0x4c5556);
  b(u,1.422,v,.147,2.483,.147,0xfff4d9,20);b(u,3.911,v,.191,.138,.191,0x474b4b);
  glow(...f(u,2.658,v),3.84,0xffecce);shine(...p(u,v),5.81,.79)
 }
 nearJob(510,-53,79,()=>{
  for(let v of [-4,6.21,16.43])for(let u of [-13.8,-1.41,10.98,23.37]){
   for(let k of [-1,0,1])b(u,.102,v+k*.228,11.88,.007,.099,0x888985);
   for(let k of [-1,1]){b(u+k*6.177,.102,v,.454,.009,.879,0x878279,21);
    let [x,z]=p(u+k*6.181,v);oval(x,.117,z,.137,.137,.012,0x4b4c4d,1,0,4)}
  }
  for(let k=0;k<4;k++)b(6.78+k*6.201,.101,6.229,.09,.008,20.997,0x80796f,21)
 });
 let print=(u,y,v)=>f(14.901+u,.126,11.48-y);
 panel(print,0,0,0,1.965,.972,'临 停','#f1f0e8',{glass:true});
 const square=site(510,-53,a);
 northSquareBeds(square);
 northSquareParking(square);
 for(let i=-6;i<=7;i++){
 let u=i*3.4;if(Math.abs(u-4)<2.6)continue;
 post(u,46,.02,.81,.194,0x8b5037);
 for(let y of [.27,.65])post(u,46,y,.096,.2,0xf4bc53)
 }
}
function lanesSix(){
 // 路口不种树，避让校门、预置镜头、河岸与楼体。按原速骑行里看到的行道树刷白和小路低灯补立面。
 let old=seed;
 let paths=actual5.paths;
 for(let i of [0,1,3,4,6,9,12,13,14,16,17]){
 let [d,w]=paths[i];
 for(let sub of d.split('M').slice(1)){
 let P=document.createElementNS('http://www.w3.org/2000/svg','path');P.setAttribute('d','M'+sub);let len=P.getTotalLength();
 for(let t=10;t<len-9;t+=i===0||i===1?11.9:14.5){
 let q=P.getPointAtLength(t),Q=P.getPointAtLength(t+1),a=Math.atan2(Q.y-q.y,Q.x-q.x);
 for(let j of [-1,1]){
 let r=j*(w/2+2.17),x=q.x-r*S(a),z=q.y+r*C(a);
 if(clearDormTrees(x,z)||inLane(x,z)||wet(x,z)||z< -460||z>810||z>271&&z<363||x<337&&z<227||x>420&&x<680&&z<131&&z>-146||x>960&&z< -162||x>600&&x<714&&z>392)continue;
 if(guides.some(([,,,u,y,v,h,k,m])=>{let l=m*C(k*pi/180);return Math.hypot(x-u-l*S(h*pi/180),z-v-l*C(h*pi/180))<13||Math.hypot(x-u,z-v)<17}))continue;
 if(crossingAt(x,z,i,6.64))continue;
 if(x>738&&x<814&&z>510&&z<544)continue;let W=site(x,z,a);W.pad(0,0,2.17,1.41,'#6a7540');
 let h=10.9+1.1*S(x+z);tree(x,z,h,0,(i%3===0?2:0),undefined,true);
 W.post(0,0,.018,1.33,.153,0xe6e0d5);W.post(0,0,1.32,3,.135,0x645947);
 if(Math.floor(t/12)%3===1){W.post(2,0,0,.78,.14,0x414745);W.post(2,0,.68,.13,.161,0xf4e7c6);shine(...W.p(2,0),4,.51)}
 if(i===16||i===1||i===12)for(let k=-2;k<=2;k++){
 let [X,Z]=W.p(k*1.18,.86*j);
 if(!inLane(X,Z))oval(X,.11,Z,.88,.68,.61,0x53723a,.77,a,6)
 }
 }
 }
 }
 }
 seed=old;
}

