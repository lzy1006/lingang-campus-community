// 近处叶簇按世界坐标生成，不改变其余分区的随机序列。
function foliageCrown(x,y,z,rx,rz,ry,n=90,kind=0){
 const palette=[[0x4e702d,0x739345,0x547730,0x8da747,0x658a37],[0x476534,0x70814b,0x436630,0x588241,0x88a95b],[0x7c893b,0x8d9c47,0x83924f,0xa3aa56,0x6a8c39]][kind];
 nearJob(x,z,Math.max(rx,rz)+1,()=>{
  for(let i=0;i<n;i++){
   let t=i*2.399963+x,r=Math.sqrt((i+.35)/n),dt=.47*S(3.44*i+z);
   let u=C(t)*rx,v=S(t)*rz;
   let p=[x+u*r,y+ry*(1-.56*r*r+.09*S(t*5)),z+v*r];
   let w=.071+.039*C(3.873*i+x),d=.17+.049*S(4.33*i+z),a=t+dt;
   let X=w*S(a),Z=-w*C(a);
   let q=plus(p,[d*C(a),.117+.093*S(1.853*i+x),d*S(a)]);
   face(plus(p,[-X,0,-Z]),plus(p,[X,.022,Z]),plus(q,[X*.15,.035,Z*.15]),plus(q,[-X*.14,0,-Z*.14]),palette[i%5],0,1,1,[.51*C(a),.78,.51*S(a)])
  }
 })
}
function coastalGarden(){
 // 在实有水域边缘做湿地斑块，保留看台、泊岸、桥孔和主航道。
 let wetAt=(x,z)=>waterPaths.some(p=>land.isPointInPath(p,(x+1280)*mapRes,(z+1930)*mapRes));
 function rush(x,z,j){
  nearJob(x,z,5,()=>{
   for(let i=0;i<62;i++){
    let a=2.39996*i+.46*j,u=x+1.24*C(a)*Math.sqrt(i/62),v=z+.86*S(a)*Math.sqrt(i/62);
    if(!wetAt(u,v))continue;
    let h=.326+.286*S(i*.357+j)+.282*C(i*7.13+j*2.11),d=.233+.117*C(i*.913);
    for(let k=0;k<3;k++){
     let r=a+k*2.09,ex=.035*S(r),ez=-.035*C(r),t=[u+d*C(r),h+.073*C(r),v+d*S(r)];
     face([u-ex,-.29,v-ez],[u+ex,-.29,v+ez],plus(t,[ex*.109,0,ez*.109]),plus(t,[-ex*.109,0,-ez*.109]),[0x687e37,0x869349,0x697b46,0x939950][(i+k)%4],0,1,1,[.455*C(r),.9,.455*S(r)])
    }
    if(i%5===1){let top=[u+.093,h+.22,v-.061];beam([u,-.24,v],top,.013,0x787841,3);beam(top,plus(top,[.03,.164,-.02]),.021,0x9e7643,4,.017)}
   }
  })
 }
 let n=0;
 for(let [z0,z1,side] of [[150,176,1],[221,264,1],[187,202,-1],[228,259,-1]])for(let z=z0;z<=z1;z+=3.38){
  let base=side===1?487:826;
  for(let i=0;i<85;i++){
   let x=base+i*side;
   if(!wetAt(x,z))continue;
   if(i>0&&C(z*.71)>.124)rush(x+side*.384,z,n++);
   break
  }
 }
 // 用实体石板衔接前庭和沿渠的步道，终止在横向车道的缘石前。
 for(let [x,w] of [[653.57,5.91],[667.38,4.15]]){
  for(let [z0,z1] of [[459.84,508.63],[539.92,693.2]]){
   pavementFace(x,(z0+z1)*.5,w,z1-z0,0xc0b7a4,.066,16);
   for(let v of [-1,1])pavementFace(x+v*(w/2-.14),(z0+z1)*.5,.141,z1-z0,0x968d7e,.074,16)
  }
 }
 // 中轴与路边花台。只在近景生成叶片，远处保留体块。
 for(let j of [-1,1])for(let z of [546,588,642,691])foliageCrown(660+25*j,.726,z,2.42,1.72,.411,348,1);

 // 腾飞：旧校航线的弧形铜带，刻度、光点和喷泉水线。
 function globe(a,b,t){
  let u=a+1.82*t,lat=b+.31*S(t*pi)-.42*t;
  return [660+1.91*C(lat)*C(u),2.47+1.688*S(lat),442+1.91*C(lat)*S(u)]
 }
 for(let [a,b] of [[.191,.368],[-.976,.17],[1.433,.516],[2.781,-.206],[4.238,-.019]]){
  for(let i=0;i<25;i++)beam(globe(a,b,i/25),globe(a,b,(i+1)/25),.024,0xc0a46b,4);
  for(let t of [0,1]){
   let [x,y,z]=globe(a,b,t);oval(x,y-.04,z,.075,.075,.098,0xe6ba78,.81,0,7)
  }
 }
 for(let j=0;j<52;j++){
  let a=TAU*j/52,m=(i,h=1.058)=>[660+C(i)*8.1,h,442+S(i)*8.1];
  face(m(a),m(a+TAU/52),[660,1.058,442],[660,1.058,442],0x618b8e,36,1,1,[0,1,0]);
 }
 for(let i=0;i<18;i++){
  let a=i*TAU/18,r=i%2?.025:.036,h=i%2?.78:1.28;
  let pt=(t,w)=>[660+(7.2-2.47*t)*C(a)-w*S(a),1.173-.101*t+h*4.*t*(1.-t),442+(7.2-2.47*t)*S(a)+w*C(a)];
  for(let k=0;k<14;k++)face(pt(k/14,r),pt(k/14,-r),pt((k+1)/14,-r),pt((k+1)/14,r),0xb5d8d4,37,1,1,[C(a)*.31,.89,S(a)*.31]);
  nearJob(660,442,9,()=>{
   for(let k=0;k<17;k++){
    let p=pt(.864+.129*S(4.31*k),.084*S(i+k));
    p[1]=1.094+.278*(.51+.49*C(3.194*k+i));
    let q=plus(p,[.041,.053,.028]);
    face(p,plus(p,[.024,0,-.013]),q,plus(q,[-.023,0,.015]),0xd0e8e7,37,1,1,[0,1,0])
   }
  })
 }
}
// 读者停车位。车身沿腰线收分，车顶退让，深色中柱和轮毂在近处绘制。
function campusSaloon(x,z,color,a){
 const M=site(x,z,a),{b,f}=M;
 shade(x,z,1.61,2.92,.89,a);
 let cuts=[[.19,.86,-2.12,2.1],[.55,.956,-2.24,2.208],[.89,.914,-2.16,2.12],[.98,.884,-1.61,1.21],[1.463,.733,-.926,.483],[1.49,.702,-.806,.367]];
 function rim([y,w,t,r]){return [f(-w,y,r-.211),f(-w+.18,y,r),f(w-.18,y,r),f(w,y,r-.211),f(w,y,t+.126),f(w-.14,y,t),f(.14-w,y,t),f(-w,y,t+.126)]}
 for(let i=1;i<cuts.length;i++){
  let A=rim(cuts[i-1]),B=rim(cuts[i]);
  for(let j=0;j<8;j++)face(A[j],A[(j+1)%8],B[(j+1)%8],B[j],i===4?0x344d5b:color,0)
 }
 b(0,1.469,-.224,1.397,.044,1.217,color);
 b(0,.524,2.2,.97,.235,.053,0x243138);
 for(let k of [-1,1]){
  b(.61*k,.658,2.184,.368,.111,.067,0xdcdfcf);
  b(.61*k,.641,-2.202,.395,.146,.051,0x9d372e);
  for(let z0 of [-1.429,1.387])beam(f(.79*k,.331,z0),f(.998*k,.331,z0),.317,0x222827,10);
 }
 nearJob(x,z,3,()=>{
  for(let k of [-1,1]){
   for(let w of [-1.424,-.293,.972])beam(f(.894*k,.952,w),f(.74*k,1.47,w*.642-.018),.041,w===-.293?0x233137:color,4);
   b(k*.99,1.008,.941,.178,.114,.199,color);
   for(let t of [-1.429,1.387]){
    let p=f(.998*k,.331,t);
    for(let j=0;j<12;j++){
     let at=(m,r)=>f(1.006*k,.331+r*S(m*TAU/12),t+r*C(m*TAU/12));
     face(at(j,.207),at(j+1,.207),p,p,j%2?0x748087:0xaeb8ba)
    }
   }
  }
 })
}
