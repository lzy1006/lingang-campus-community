// 北区生活组团，局部u朝公寓主立面长边向东，v朝南。用道路交点和两侧屋脊校正，不按地图标注或屋檐阴影直接落栋。
const resPlan=(()=>{
 const a=[];
 function row(id,u,v,w,end){
  a[id-21]={id,u,v,w,d:14,end,x:510+(u-v)*Math.SQRT1_2,z:-53+(u+v)*Math.SQRT1_2}
 }
 for(let k=0;k<3;k++){
  row(21+k,45.1,166.2-38.4*k,60.8,-1);
  row(24+k,-44.9,166.2-38.4*k,60.8,1)
 }
 // 西侧靠弧路的楼群沿边界阶退，不能向西拉成一排。
 row(27,-134.3,154.3,49.6,1);row(28,-150.8,124,50.6,1);row(29,-171.9,92.3,50.6,1);
 for(let k=0;k<2;k++)for(let g=0;g<2;g++){
  let v=42.4-31.2*k-62.4*g;
  row(30+g*4+k,-135.7,v,51,-1);row(32+g*4+k,-207.2,v,51,1)
 }
 for(let k=0;k<6;k++){
  let v=-88.6-34*k,n=38+4*Math.floor(k/2)+k%2;
  row(n,44.5,v,61,-1);row(n+2,-44.3,v,61,1)
 }
 return a
})();
function clearDormTrees(x,z){
 const u=(x+z-457)*Math.SQRT1_2,v=(z-x+563)*Math.SQRT1_2;
 if(v>184||v<-271||u< -245||u>83)return false;
 if(Math.abs(u)<80&&(v>77&&v<180||v<-77&&v>-270))return true;
 if(u>-239&&u< -107&&v>-61&&v<54)return true;
 return u< -102&&v>78&&resPlan.slice(6,9).some(d=>Math.abs(v-d.v)<17&&Math.abs(u-d.u)<d.w/2+6)
}
function residenceGrid(dorms){
 const D=pi/4,B=site(510,-53,D),{p,b,pad}=B;
 actual5.flats=resPlan;actual5.halls=[];actual5.dorms=dorms;
 for(const [i,r] of resPlan.entries())dorms[i]=[r.x,r.z];
 dorms.forEach(([x,z],i)=>block(x,z,resPlan[i]?.w??(i<35?44:39),14,i>40?8:6,D,1));
 // 后侧空地保持开敞，院内铺砖小路在靠街的首层门厅处分流。
 const lane=(u,v,U,V,w,col='#c4c0b2')=>line([p(u,v),p(U,V)],w,col);
 lane(.1,-275,.1,-72.8,6.4,'#878b88');
 lane(-171.35,-72,-171.35,65.3,5.55,'#929491');
 for(const [u,v,V] of [[-79,67,190],[79,67,190],[-79,-275,-72],[79,-275,-72],[-237,-71,65],[-105.7,-72,64]])lane(u,v,u,V,2.6);
 for(const [u,v,U] of [[-88,-139.6,91],[-88,-207.6,91],[-241,-4.4,-96]]){

  lane(u,v,U,v,3.34)
 }
 for(let {u,v,w,id,end} of resPlan){
  let edge=u-end*(w*.5+3.5);
  let side=u+end*(w*.5-15.8);
  let rearV=v+(id<27?11.7:10.5);
  lane(edge,rearV,side,rearV,2.46);
  if(id<27)lane(side,rearV,side,v+7,2.42);
  if(id>=46){
   // 最北两排的红褐色屋面，两端楼梯间退到边檐内侧。
   b(u,20.901,v,w-.52,.106,13.52,id%2?0x995a44:0xa45f47);
   for(let j=-6;j<=6;j++)b(u+j*4.175,21.011,v,.062,.045,13.47,0xba8067)
  }
 }
 for(const [i,j] of [[27,28],[28,29],[30,31],[32,33],[34,35],[36,37],[38,39],[40,41],[42,43],[44,45],[46,47],[48,49]]){
  // 相邻两栋的小连接体，沿路一端单层接合，背向街巷的一端留空。
  const a=resPlan[i-21],c=resPlan[j-21],e=a.end,v=(a.v+c.v)/2,gap=(a.v-c.v)-a.d;
  const u=(e>0?Math.min(a.u+a.w/2,c.u+c.w/2)-5.7:Math.max(a.u-a.w/2,c.u-c.w/2)+5.7);
  const L=site(...p(u,v),D-e*pi/2),g=L.b;
  g(0,.013,0,gap+.38,3.94,9.84,0xd9d5c8,30);
  g(0,3.914,0,gap+.36,.28,10.94,0xe4e0d5);g(0,4.181,0,gap-.51,.09,9.62,0x959793);
  g(0,.072,6.3,8.3,.105,4.53,0xb6b6ac,16);
  for(let s of [-1,1]){
   g(s*1.06,.18,4.963,2.04,2.82,.107,0x455e68,18);
   g(s*.176,1.01,5.065,.079,.89,.071,0xd6d5c6);
   for(let k=0;k<2;k++){
    const X=(3.266+(gap*.5-3.5)*.55*k)*s;
    g(X,.912,4.971,1.67,1.93,.101,0x526773,18);
    g(X,.855,5.05,1.87,.114,.23,0xf0e9db)
   }
  }
  g(0,3.031,5.53,5.31,.158,1.56,0x819496);
  let U=i<30?-99:i<38?-171.35:.1;
  lane(u+e*5.1,v,U,v,4.621);
  actual5.halls.push({ids:[i,j],u,v,end:e,width:gap+.38,d:9.84,top:4.271,front:L.p(0,4.97)})
 }
 // 庭院乔木布于楼间绿地，不占靠巷门厅、后侧小路或转角。独立种子避免其他片区跟着变化。
 const oldSeed=seed;
 seed=6792103;
 const plant=(u,v,h,k)=>tree(...p(u,v),h,.027,k,[1.012,.993,.962],'lane66');
 for(let side of [-1,1]){
  for(let V of [108.6,147]){
   let r=side>0?1:-1;
   for(const [u,v,h,k] of [[43,2.3,6.3,0],[55,-1.52,8.3,1],[70,2.1,6.88,0]]){
    const X=.1+side*(u+.61*S(V)),Z=V+v*r;
    plant(X,Z,h+.33*C(u),k);
    for(let m of [-1,1]){let [x,z]=p(X+m*(1.17+.34*S(u)),Z+1.32);oval(x,.061,z,1.162,.886,.817+.138*S(u),m===1?0x677b3b:0x749349,.62,D,7)}
   }
   let a=side*58.1;
   b(a,.088,V+5.67,19.2,.416,.617,0x6a803d);
   for(let x of [-7.87,-1.42,4.813]){
    b(a+x,.053,V+4.29,2.42,.253,.63,0x9f9e8e);
    b(a+x,.306,V+4.29,2.51,.129,.698,0x947356)
   }
  }
  for(let v of [-105.6,-173.6,-241.6]){
   for(let u of [38.1,52.3,67.3]){
    plant(side*u,v+1.33*S(v+u),5.91+.506*side+1.17*C(u),u<40?2:0)
   }
  }
 }
 for(let u of [-221,-201,-140,-120])for(let v of [26.8,-35.6])plant(u,v+1.672*C(u),7.18+S(v),1);
 // 沿场院的车行支路只在楼组之间穿行。
 for(let side of [-1,1]){
  lane(.1+side*4.72,-269,.1+side*4.72,-78,2.4);
  for(let v of [-88.6,-122.6,-156.6,-190.6,-224.6,-258.6]){
   const u=.1+side*8.56;
   pad(u,v,4.77,11.52,'#9aa181');
   b(u,.018,v,3.22,.288,10.52,0x74834b);
   let x=p(u,v);
   tree(...x,8.07+.74*C(v+side),.293,1,[1.01,1.003,.94],'lane66')
  }
 }
 seed=oldSeed;
}
