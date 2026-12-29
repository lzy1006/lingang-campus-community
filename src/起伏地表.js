// 两片不同的微地形。参数是相对平地的米数，不是海拔。CPU 地网和人物顶点共用系数。
// x,z,水平半轴,纵深半轴,主脊斜率,局部起伏
const landforms=[
 [716,3,63,68,-.03,6.69],[734,-29,48,51,-.19,2.63],[730,28,46,41,.1,1.83],
 [691,26,33,30,.28,1.11],[747,13,31,32,.045,.73],[692,-24,32,42,-.39,1.02],
 [181,-143,67,37,-.17,2.73],[150,-134,33,39,-.13,.93],[211,-147,33,28,.18,.79],
 [181,-110,54,25,-.06,.47],[166,-122,40,20,.12,.513],
 [188,-139,39,22,-.214,1.086],[149,-130,26,18,-.047,.656]
].map((d,i)=>[...d.slice(0,5),d[5]*(i<6?.727:.754)]);
const isTerrain=(x,z)=>(x>=650&&x<=790&&z>=-86&&z<=78)||(x>=108&&x<=253&&z>=-191&&z<=-79);
function relief(x,z){
 if(!isTerrain(x,z))return 0;
 let h=0;
 for(let k of landforms){
  const u=x-k[0],a=u/k[2],b=(z-k[1]-k[4]*u)/k[3],d=1-a*a-b*b;
  if(d>0)h+=k[5]*d*d
 }
 return h
}
const reliefShader='float groundRise(vec2 p){float h=0.;if((p.x>650.&&p.x<790.&&p.y> -86.&&p.y<78.)||(p.x>108.&&p.x<253.&&p.y> -191.&&p.y< -79.)){'+landforms.map(([x,z,rx,rz,s,w])=>'{vec2 q=p-vec2('+x+'.0,'+z+'.0);q.y-='+s+'*q.x;q/=vec2('+rx+'.0,'+rz+'.0);float d=max(0.,1.-dot(q,q));h+='+w+'*d*d;}').join('')+'}return h;}';
const mountainPath='M657 -21 Q684 -21 702 -23 C723 -25 738 -25 749 -13 C762 1 762 20 747 31 Q738 37 730 42 C716 53 707 63 697 74 Q689 82 686 86';
const grassWalk='M148 -165 Q158 -151 169 -140 C179 -129 179 -119 188 -112 Q193 -108 204 -103 L213 -98 Q228 -101 232 -97 C235 -89 242 -82 241.852 -79.931';
const forestLoops=[mountainPath,'M639 2 Q650 13 675 16 C692 17 704 27 720 35 Q728 39 749 39 Q773 46 783 64',
 'M666 11 Q664 -7 675 -20 Q686 -34 708 -42 Q723 -46 746 -34 Q768 -24 771 0 Q773 21 758 36 Q745 48 720 51 Q699 54 681 39 Q670 30 666 11',
 'M657 -21 L647 -18 L632 -7','M706 -42 Q708 -56 716 -69 L726 -93','M748 -13 Q766 -1 785 -3 L813 -4',
 'M678 35 Q683 46 704 53 L714 59','M662 9 Q644 42 681 77 Q690 82 706 81 L751 65 L783 64 L808 78 M757 22 L790 46 L812 108 M679 77 L650 82 L628 89','M685 85 L674 90'];
let trailGuard;
function trailFree(x,z){
 if(!trailGuard)return true;
 return trailGuard[(Math.floor(z)+211)*740+Math.floor(x)-96]<.2
}
function terrainNormal(x,z){
 return unit([relief(x-.5,z)-relief(x+.5,z),1,relief(x,z-.5)-relief(x,z+.5)])
}
function landscapeBench(x,z,a){
 let y=relief(x,z),M=site(x,z,a),{b,f,p}=M;
 for(let j of [-1,1])for(let k of [-1,1]){
  let h=relief(...p(j*.85,k*.276));
  b(j*.85,h-.084,k*.276,.086,Math.max(.12,y-h+.514),.094,0x464849);
  if(k<0)beam(f(j*.84,y+.39,-.282),f(j*.84,y+.96,-.416),.044,0x373f41)
 }
 for(let i=0;i<5;i++)b(0,.429+y,-.277+.136*i,2.13,.055,.122,i%2?0x926443:0x825537);
 for(let i=0;i<3;i++)b(0,.586+y+.128*i,-.281-.029*i,2.13,.112,.065,i%2?0x9f7551:0x885a3e);
 shade(x,z,1.74,.916,.61,a)
}
function hillsideLight(x,z){
 let y=relief(x,z);
 beam([x,y-.07,z],[x,y+.944,z],.084,0x465058);
 beam([x,y+.904,z],[x,y+1.075,z],.091,0xd9dccb);
 box(x,y+.98,z,.18,.067,.18,0xfee8c7,0,20);
 box(x,y+1.074,z,.212,.056,.212,0x465058);
 glow(x,y+1.022,z,1.964,0xffdfab);shine(x,z,7.61,.81)
}
function hill(){
 let cover=canvas(740,341);
 cover.translate(-96,211);cover.lineWidth=7.71;cover.lineCap='round';cover.lineJoin='round';
 for(let d of [...forestLoops,grassWalk])cover.stroke(path(d));
 trailGuard=new Uint8Array(740*341);let m=cover.getImageData(0,0,740,341).data;
 for(let j=0;j<trailGuard.length;j++)trailGuard[j]=m[j*4+3];
 const print={height:[0,0],paths:[],treeBases:[],fixtures:[]};
 actual5.terrain=print;
 // 使用连续渐隐的抛物面簇。相邻网格共享高程和法线，边缘与平地共面处略埋入。
 for(let [X,Z,X1,Z1,kind] of [[650,-86,790,78,0],[108,-192,254,-78,1]]){
  const vert=(x,z)=>[x,relief(x,z)-.012,z],col=RGB(kind?0x788d43:0x79954f),step=1.5;
  for(let x=X;x<X1;x+=step)for(let z=Z;z<Z1;z+=step){
   let pts=[vert(x,z+step),vert(x+step,z+step),vert(x+step,z),vert(x,z)];
   const hi=Math.max(...pts.map(p=>p[1]));
   if(hi<=0)continue;
   print.height[kind]=Math.max(print.height[kind],hi);
   const normal=pts.map(([u,,v])=>terrainNormal(u,v));
   for(let k of [0,1,2,0,2,3])vertex(pts[k],normal[k],col,38,0,0)
  }
 }
 // 小路依据中心曲线、切线和地面法线逐跨铺设，交会处浅埋收边。
 for(let [j,d] of forestLoops.entries()){
  let w=j===0?3.48:j===2?2.38:2.96;
  print.paths.push(d);
  let V=streetCurve(d,.792),prev=null;
  for(let i=0;i<V.length;i++){
   let {x,z,nx,nz}=V[i],at=(dx,h)=>[x+nx*dx,relief(x+nx*dx,z+nz*dx)+h,z+nz*dx];
   let y=.067-j*.0036;
   let row=[at(-w/2,y),at(w/2,y),at(-w/2-.14,y+.018),at(w/2+.14,y+.018)];
   if(prev){
    let N=terrainNormal(x,z);
    face(prev[0],row[0],row[1],prev[1],j===2?0xb6ad9b:0xc2b6a0,16,1,1,N);
    for(let k of [0,1])face(prev[k],row[k],row[k+2],prev[k+2],0x8f897a,16,1,1,N);
   }
   prev=row;
   if(i%23===14){
    let X=x+nx*(w/2+.773),Z=z+nz*(w/2+.773);
    if(!inLane(X,Z)&&relief(X,Z)>.124){
     hillsideLight(X,Z);print.fixtures.push([X,Z,relief(X,Z)])
    }
   }
  }
 }
 // 山脊远望开窗，水杉轮廓较窄，海棠沿坡而不挡住下山路。
 let v=seed;seed=312651;
 let planted=[];
 function plant(x,z,h,t,color=null){
  if(!trailFree(x,z)||inLane(x,z)||wet(x,z)||planted.some(([u,v])=>Math.hypot(x-u,z-v)<4.7))return;
  if(z>25&&x>689&&x<741&&x+.35*z<739)return;
  let y=relief(x,z),count=treeCount;tree(x,z,h,y,t,color,'hills');
  if(treeCount>count){planted.push([x,z]);print.treeBases.push([x,z,y,h])}
 }
 for(let j=0;j<300;j++){
  let x=rand(654,781),z=rand(-77,64);
  if(relief(x,z)<.13)continue;
  let orchid=j%5===1&&z>-41;
  plant(x,z,orchid?rand(5.1,7.41):rand(7.8,13.7),orchid?1:j%3===1?0:2,orchid?[1.86,1.147,1.566]:null)
 }
 for(let j=0;j<9;j++)plant(710+12.48*C(TAU*j/9),1+11.86*S(TAU*j/9),9.8+j%3,2,[1.31,1.18,.74]);
 // 临湖一侧只在步道外留竹丛。矮竹、坐凳、分层地灯分散布置。
 for(let [x,z] of [[670,-8],[741,17],[695,-39],[745,-38],[727,28],[714,18],[671,24],[742,49],[731,59]]){
  nearJob(x,z,5,()=>{
   for(let j=0;j<19;j++){
    let X=x+2.01*S(j*2.4),Z=z+1.604*C(j*1.76),y=relief(X,Z),h=2.69+.871*S(j*7+x);
    if(!trailFree(X,Z)||inLane(X,Z))continue;
    const B=t=>[X+.17*t,y-.052+(h+.052)*t,Z+.189*S(j+x)*t];
    beam(B(0),B(1),.025,0x718348,4,.013);
    for(let i=1;i<8;i++){
     let A=B(.45+i*.077);
     for(let k of [-1,1]){
      let t=i+j*3.33+k*1.58,q=plus(A,[C(t)*.44,-.025,S(t)*.44]),m=plus(A,[C(t)*.25,.124,S(t)*.25]);
      face(A,plus(m,[-.036*S(t),0,.036*C(t)]),q,plus(m,[.036*S(t),0,-.036*C(t)]),k===1?0x637c3b:0x849341,0,1,1,[0,1,0])
     }
    }
   }
  })
 }
 for(let j=0;j<18;j++){
  let x=122.8+j*6.16,z=-140-.17*(x-180)+3*C(j*1.95);
  plant(x,z,4.619+2.31*S(1.8*j)+1.44,j%4===2?2:0);
  if(j>=2&&j<=15)for(let k of [-2,-1,0,1,2]){
   let X=x+.995*k,Z=z-4.31+.41*S(j*2.2+k);
   if(!trailFree(X,Z)||inLane(X,Z))continue;
   let y=relief(X,Z),h=.789+.17*S(.5*k+j),r=.893;
   oval(X,y-.194,Z,r,.773,h,0x537334,.746,0,8);
   foliageCrown(X,y+.036,Z,.739,.649,h-.214,61,1)
  }
 }
 // 塔后坡脊保留高低参差的树列和田径场灯柱的开口，低处留整片草坪。
 for(let j=0;j<21;j++){
  let x=127.24+j*4.82,z=-150.1-.186*(x-180)+1.87*S(2.16*j);
  if(j%8!==3)plant(x,z,4.108+1.937*C(j*2.76)**2,j%3,[.83,.94,.873])
 }
 for(let j=0;j<50;j++){
  let x=133+j*1.96,z=-140.64-.205*(x-180)+S(j*.822);
  if(!trailFree(x,z)||inLane(x,z)||j===28||j===29)continue;
  const y=relief(x,z),r=1.394+.203*C(j*2.77);
  oval(x,y-.243,z,r,.719,.849+.151*S(j),0x50692c,.734,0,8);
  foliageCrown(x,y+.24,z,r*.857,.677,.481+.151*S(j),31+j,1)
 }
 for(let [x,z,a] of [[682,-17,.03],[737,-24,2.94],[755,25,1.19],[736,33,.3],[706,70,.93],[671,6,.11],[145,-124,2.74],[188,-130,-.218],[193,-93,-.07],[217,-113,-.193],[156,-107,-.71],[149,-91,1.23],[206,-121,.87]]){
  if(!inLane(x,z)){
   landscapeBench(x,z,a);print.fixtures.push([x,z,relief(x,z)])
  }
 }
 seed=v
}

