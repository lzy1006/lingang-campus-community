// 场景单位约为米。X 向图右，Z 向图下，图上方在真北偏西约 46.7°，Y 向上。以图书馆中心附近 (660,316) 为定位基准。
const pi=Math.PI,TAU=pi*2,S=Math.sin,C=Math.cos,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// 由经纬度拟合的局部东向为 (.662,.703)，南向 (-.703,.662)。所有地理向量与视角共用此基准。
const northAngle=Math.atan2(.703,.662), westAxis=northAngle+pi/2;
const direction={north:[S(northAngle),0,-C(northAngle)],west:[-S(westAxis),0,C(westAxis)]};
// 经管图库 2026.06 原图 4000 × 4000。对既有场景道路中心作两轴最小二乘，保留原来的地理北向。
const fromMap=(x,z)=>[x*.39197000655-3.079803,z*.38962620647-627.499026];
const control={hall:[2567,900],hub:[2874,600],gate5:[2728,321],gate4:[3100,1169],supply:[2847,1347],
 light:[512,1426],alumni:[596,1445],ship:[520,1779],pool:[345,2233],quay:[410,2067],
 studentBow:[1489,1867],studentEnd:[1707,1647],market:[1304,1477],taishan:[1345,3540]};
const survey=Object.fromEntries(Object.entries(control).map(([k,p])=>[k,fromMap(...p)]));
const ends=[[2848,793],[2848,1078]].map(p=>fromMap(...p));
const hk={x:(ends[0][0]+ends[1][0])/2,z:(ends[0][1]+ends[1][1])/2,wall:[],
 axis:Math.atan2(ends[1][1]-ends[0][1],ends[1][0]-ends[0][0]),ends,
 road:[[1064,-520],[1064,-353],[1064,-174],[1064,277]],laneWidth:11,walkWidth:3};
const hkPoint=axes(hk.x,hk.z,hk.axis);
const actual5={};
let seed=17903;
function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const rand=(a,b)=>a+(b-a)*rnd(),pick=a=>a[Math.floor(rnd()*a.length)];
const plus=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,t)=>a.map(x=>x*t);
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
const RGB=c=>typeof c==='number'?[((c>>16)&255)/255,((c>>8)&255)/255,(c&255)/255]:c;
function canvas(w,h=w){let el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d',{willReadFrequently:true})}
const STONE=0xe0d2bb,WHITE=0xf3eee1,TRIM=0xeadfc9,STEEL=0x617580,BLUE=0x37607a,ROOF=0x808581,GLASS=1,WOOD=0x995e3c;
let buf=new Float32Array(12*150000),ptr=0;
function vertex(p,n,c,m,u,v){
 if(ptr+12>buf.length){let b=new Float32Array(buf.length*2);b.set(buf);buf=b}
 buf[ptr++]=p[0];buf[ptr++]=p[1];buf[ptr++]=p[2];buf[ptr++]=n[0];buf[ptr++]=n[1];buf[ptr++]=n[2];buf[ptr++]=c[0];buf[ptr++]=c[1];buf[ptr++]=c[2];buf[ptr++]=m;buf[ptr++]=u;buf[ptr++]=v
}
// 四边形按左下、右下、右上、左上的顺序，坐标沿面展开。
function face(a,b,c,d,col,m=0,w=1,h=1,n=null,u=0,v=0){
 const color=RGB(col); n=n||unit(cross(sub(b,a),sub(a===d?c:d,a)));
 vertex(a,n,color,m,u,v);vertex(b,n,color,m,u+w,v);vertex(c,n,color,m,u+w,v+h);
 vertex(a,n,color,m,u,v);vertex(c,n,color,m,u+w,v+h);vertex(d,n,color,m,u,v+h)
}
function axes(x,z,a=0){let co=C(a),si=S(a);return (u,y,v)=>[x+co*u-si*v,y,z+si*u+co*v]}
function box(x,y,z,w,h,d,col,a=0,m=0,base=false){
 const f=axes(x,z,a),u=w/2,v=d/2;
 let p=f(-u,y,v),q=f(u,y,v),r=f(u,y,-v),s=f(-u,y,-v),
     P=f(-u,y+h,v),Q=f(u,y+h,v),R=f(u,y+h,-v),T=f(-u,y+h,-v);
 face(p,q,Q,P,col,m,w,h);face(q,r,R,Q,col,m,d,h);face(r,s,T,R,col,m,w,h);face(s,p,P,T,col,m,d,h);
 face(P,Q,R,T,col,m===21||m===16||m===15?m:0);if(base||y>0.2)face(s,r,q,p,col)
}
function localBox(f,u,y,v,w,h,d,col,a=0,m=0){let [x,,z]=f(u,y,v);box(x,y,z,w,h,d,col,a,m)}
function beam(a,b,r,col,n=5,t=r){
 let D=unit(sub(b,a)),U=unit(cross(D,Math.abs(D[1])>.98?[1,0,0]:[0,1,0])),V=cross(D,U);
 let offset=x=>plus(mul(U,C(x)),mul(V,S(x))),l=offset(0);
 for(let i=1;i<=n;i++){let k=offset(i/n*TAU);face(plus(a,mul(l,r)),plus(a,mul(k,r)),plus(b,mul(k,t)),plus(b,mul(l,t)),col);l=k}
}
function oval(x,y,z,rx,rz,h,col,upper=1,a=0,n=28,m=0,roof=col){
 const f=axes(x,z,a),pt=(i,k)=>f(rx*C(TAU*i/n)*k,y+(k===1?0:h),rz*S(TAU*i/n)*k);
 for(let i=0;i<n;i++){
 let p=pt(i,1),q=pt(i+1,1),r=pt(i+1,upper),s=pt(i,upper);r[1]=s[1]=y+h;
 face(q,p,s,r,col,m,Math.hypot(...sub(p,q)),h);
 if(upper)face(s,r,[x,y+h,z],[x,y+h,z],roof,0,1,1,[0,1,0])
 }
}
const paint=canvas(2048,512);
function lettering(text,x,y,w,h,font,color){
 paint.fillStyle=color;paint.font=font;paint.textAlign='center';paint.textBaseline='middle';
 let l=paint.measureText(text).width;
 paint.save();paint.translate(x+w/2,y+h*.52);paint.scale(w*.95/l,1);paint.fillText(text,0,0);paint.restore()
}
schoolHand();
lettering('中远图书馆',0,340,1200,172,'bold 151px KaiTi,serif','#a4572e');
// 中遠圖書館与中国海事均用独立题字轮廓。
lettering('上海海事大学',1230,190,800,174,'bold 140px KaiTi,serif','#edf4ef');
function sign(a,b,c,d,x,y,w,h){face(a,b,c,d,0xffffff,6,w/2048,-h/512,null,x/2048,(y+h)/512)}
// 侧向树与树顶贴图之间随俯角过渡。静态冠面只参加日光阴影。
function makeTrees(){
 const t=canvas(2048,1024);
 for(let k=0;k<8;k++){
 t.save();t.translate(k%4*512,Math.floor(k/4)*512);
 const top=k>=4,kind=k%4,tall=kind===2;
 let clumps=[];
 t.beginPath();t.rect(.7,.7,510.6,510.6);t.clip();
 function branch(x,y,a,len,thick,depth){
 let X=x+C(a)*len*(tall?.63:.905),Y=y+S(a)*len;
 t.lineWidth=thick;t.strokeStyle=depth===4?'#5e4737':'#514738';t.lineCap='round';t.beginPath();t.moveTo(x,y);t.lineTo(X,Y);t.stroke();
 if(depth){for(let j=-1;j<=1;j++)branch(X,Y,a+j*rand(.36,.82)+rand(-.19,.19),len*rand(.57,.78),thick*.59,depth-1)}
 // 小枝端部的碎叶，使用局部序列，保持树种随机种子和道路布局不变
 if(depth<=1)for(let j=0;j<(depth?44:96);j++){
 const u=2.39996*j+a,r=2.45*Math.sqrt(j),s=2.7+1.38*C(1.65*j+x*.11),l=.78+.16*S(X*.25+Y*.01+u*3.27)-.115*S(u);
 t.fillStyle='rgb('+Math.round(64*l)+','+Math.round(116*l)+','+Math.round(41*l)+')';t.beginPath();t.ellipse(X+r*C(u),Y+r*S(u)*.76,1.36*s,s*.82,u+.52,0,TAU);t.fill()
 }
 }
 if(!top)branch(256,509,-pi/2,146,14,4);
 let arms=Array.from({length:19},(_,i)=>[C(TAU*i/19)*rand(.56,.89),S(TAU*i/19)*rand(.56,.89)]);
 for(let i=0;i<197;i++){
 let a=rand(0,TAU),r=Math.sqrt(rnd()),X=256+C(a)*r*155,Y=(top?254:202)+S(a)*r*(top?161:129);
 if(i<130){let [u,v]=arms[i%19];X=256+u*201+rand(-28,28);Y=(top?254:199)+v*(top?201:161)+rand(-29,29)}
 if(tall&&!top)X=256+(X-256)*(.68+(Y-200)/700);
 let l=rand(-.24,.22)+.46*(1-r)+.15-(Y-220)/380-(X-250)/650;
 clumps.push([X,Y,l,rand(19,43)])
 }
 clumps.sort((a,b)=>a[2]-b[2]);
 for(let [x,y,l,r] of clumps){
 for(let i=0;i<96;i++){
 let a=rand(0,TAU),d=r*Math.sqrt(rnd()),u=C(a)*d,v=S(a)*d,b=clamp(.51+l*.53-v/r*.18+rand(-.18,.14),.2,1.35);
 let rad=rand(1.8,5.25);
 t.fillStyle='rgb('+Math.round(109*b*b+10)+','+Math.round(133*b+14)+','+Math.round(60*b+13)+')';
 t.beginPath();t.ellipse(x+u,y+v,rad*1.27,rad*.78,a,0,TAU);t.fill()
 }
 }
 t.restore()
 }
 return t.canvas
}
let treeCount=0,streetMask=null;
function inLane(x,z){return streetMask&&x>=0&&x<1280&&z>=-540&&z<896&&streetMask[((Math.floor(z+540)*1280+Math.floor(x))*4)+3]>18}
function maskStreets(){
 const q=canvas(1280,1436);q.translate(0,540);q.lineJoin='round';q.lineCap='round';
 for(let [p,w] of actual5.paths){q.lineWidth=w+1.3;q.stroke(new Path2D(p))}
 for(let {d} of trails){q.lineWidth=d===trails[6].d?13.4:4.38;q.stroke(new Path2D(d))}
 streetMask=q.getImageData(0,0,1280,1436).data
}
function tree(x,z,h=10,y=0,kind=Math.floor(rnd()*4),tone,placed=false){
 if(x>451&&x<461&&z>527&&z<544)x-=8.48;
 if(isTerrain(x,z)&&placed!=='hills'&&(relief(x,z)>.018||!trailFree(x,z)))return;
 if(placed!=='hills'&&x>650&&x<734&&z>48&&z<94)return;
 if(x>158&&x<248&&z>-112&&z< -43&&placed!=='hills'&&placed!=='yard')return;
 if(inLane(x,z))return;
 let ca=(x-302-z-319)*.707107,cb=(x-302+z+319)*.707107;
 if(ca>-67&&ca<119&&Math.abs(cb)<54||Math.abs(x+z+37)<93&&Math.abs(z-x+437)<21||Math.abs(x-118+z-394)<46&&Math.abs(z-394-x+118)<54)return;
 // 留出通往宿舍、门厅和导视墙的近景视线。
 if(!placed&&((x<249&&x>58&&z>-147&&z<286)||(x>445&&x<591&&z>720&&z<811)||
 (x>422&&x<690&&z>-134&&z<115&&x+z>325&&x+z<765)||(x>1068&&x<1185&&z>-444&&z<-35)||
 (x>905&&x<1042&&z>350&&z<432)||(x>716&&x<821&&z>450&&z<540)||(x>922&&x<1019&&z>635&&z<716)))return;
 if(!placed&&((x>425&&x<481&&z>569&&z<651)||(x>953&&x<1059&&z>-330&&z<-146)||(x>784&&x<849&&z>102&&z<164)||(x>225&&x<264&&z>-8&&z<34)||(x>1051&&x<1183&&z>-345&&z<-202)||(x>1039&&x<1120&&z>-349&&z<-277)||(x>966&&x<1014&&((z>259&&z<316)||(z>184&&z<226)||(z>97&&z<141)))||(x>954&&x<979&&z>0&&z<39)||(x>818&&x<881&&z>-9&&z<59)||(x>814&&x<883&&z>94&&z<153)||(x>719&&x<757&&Math.abs(z-618)<14)||(x>744&&x<818&&z>505&&z<545)||
 (x>757&&x<805&&z>687&&z<725)||(x>940&&x<1035&&z>502&&z<548)||
 (x>927&&x<998&&z>383&&z<423)||(x>950&&x<1022&&z>610&&z<659)||
 (x>955&&x<1025&&z>692&&z<746)||(x>471&&x<540&&z>749&&z<821)||
 (x>775&&x<836&&z>630&&z<665)||(x>214&&x<252&&z>-19&&z<15)||
 (x>1092&&x<1147&&z>-210&&z<-174)||(x>816&&x<940&&z>175&&z<265)||
 (x>847&&x<883&&z>479&&z<520)||(x<390&&x>145&&z>-407&&z<-153)))return;
 if(trackZones.some(([X,Z,a])=>{let dx=x-X,dz=z-Z,l=Math.abs(dx*C(a)+dz*S(a)),v=dz*C(a)-dx*S(a);return Math.hypot(Math.max(0,l-42),v)<49}))return;
 if((x<704||x>716||z<110||z>145)&&wet(x,z))return;
 treeCount++;h*=1.07;let w=h*rand(.97,1.3),a=rand(0,pi),tint=tone||pick([[.92,1,.98],[.85,.99,.98],[.83,.92,1],[1.15,1.08,.88],[1.18,1.05,.95],[.86,.92,.8],[1.06,1,1.02]]);
 if(placed!=='lane66'&&clearDormTrees(x,z)){treeCount--;return}
 if(placed!=='stand'&&x>883&&x<1056&&z>-667&&z< -530){
  let U=(x-959-z-640)*.707107,V=(x-959+z+640)*.707107;
  if(Math.abs(U)<57&&V>46&&V<71||x>1038&&x<1054&&z> -585){treeCount--;return}
 }
 if((x>614&&x<704&&z>832&&z<861)||(placed!=='road'&&placed!=='lane66'&&x>1070&&x<1108&&z< -477&&z> -502)){treeCount--;return}
 if(placed!=='lane66'&&rideClear(x,z)){treeCount--;return}
 // 少数近景的视线保留区，在取完树形随机数后判断，避免连带改变其他街区。
 if((!placed&&x>193&&x<307&&z>504&&z<575&&(Math.abs(z-535+(x-297)*.39)<10||Math.abs(z-529-(x-285)*.6)<4||Math.abs(x-274)<6))||(!placed&&x>285&&x<1208&&z>509&&z<544)||Math.hypot(Math.max(0,Math.abs((x-959-z-640)*.7071)-42),(x-959+z+640)*.7071)<56.5||(x>1071&&x<1091&&z< -531&&z> -572)||(placed!=='lane66'&&x>1070&&x<1088&&z> -515&&z< -490)||(!placed&&((x>874&&x<1195&&z>-568&&z<-420)||(x>1033&&x<1189&&z>=-420&&z<-350)||(x>1066&&x<1225&&z>483&&z<564)))||(!placed&&x>645&&x<939&&z>-345&&z<-175)||(Math.abs((x-277)*.7317-(z-389)*.6816)<20&&Math.abs((x-277)*.6816+(z-389)*.7317)<21.2)||(x>149&&x<193&&z>-63&&z< -5)||(x>585&&x<608&&z>42&&z<69&&x+z>=635)||(!placed&&x>826&&x<883&&z>498&&z<554)||(x>928&&x<973&&z>-14&&z<40)||(x>417&&x<542&&z>663&&z<732)||(x>431&&x<481&&z>645&&z<=663)||(x>605&&x<665&&z>70&&z<115&&x+z<752)){treeCount--;return}
 {let f=axes(x,z,a);face(f(-w/2,y,0),f(w/2,y,0),f(w/2,y+h,0),f(-w/2,y+h,0),tint,5,.249,-.498,[x,z,h],kind*.25+.0005,.499)}
 let f=axes(x,z,a+.3),q=w*(kind===2?.335:.476),Y=y+h*.63;
 face(f(-q,Y,q),f(q,Y,q),f(q,Y,-q),f(-q,Y,-q),tint,5,.249,.498,[x,z,-h],kind*.25+.0005,.501);
 shade(x,z,w*.58,w*.58,.47);
}
function row(x,z,X,Z,step=9,h=11,jitter=.45){
 let n=Math.max(1,Math.floor(Math.hypot(X-x,Z-z)/step));
 for(let i=0;i<=n;i++)tree(x+(X-x)*i/n+rand(-jitter,jitter),z+(Z-z)*i/n+rand(-jitter,jitter),h*rand(.82,1.18))
}
