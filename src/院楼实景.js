// 分楼取材，窗洞、石板与实体装饰分开生成。基准见第六版路段与实景核对。
const skins=[
 // 开间、石材、基座、玻璃、明框、窗前深度、窗间墙比例、窗台、窗高
 [3.52,0xe6e3d9,0x535f67,0x8196a2,0x404b52,.18,.19,1.17,2.28], // 教学
 [4.18,0xdad6c9,0x5c6366,0x758d95,0x37444d,.29,.13,1.05,2.38], // 商船
 [3.58,0xdcd7cb,0x535965,0x829ca0,0x344250,.27,.18,1.29,2.16], // 物工
 [5.35,0xe2e2db,0x555e65,0x539ca1,0x425563,.31,.08,.91,2.71], // 海科
 [3.06,0xe4e2d8,0x586069,0x89979b,0x333f44,.23,.115,1.04,2.41], // 信工
 [4.58,0xe2dfd5,0x5d6566,0x62819c,0x465255,.32,.24,1.23,2.33], // 外语
 [3.3,0xd4d0c5,0x5b6065,0x78848d,0x333c49,.37,.22,1.09,2.35], // 法学
 [4.16,0xe6d8c5,0x656159,0x9baba0,0x3f4847,.265,.078,1.15,2.24], // 经管
 [4.61,0xd7d9d5,0x525f63,0x83a19f,0x384c4d,.36,.145,.95,2.48], // 交运
 [3.84,0xdacbb7,0x655e5a,0xa3afaf,0x443f39,.34,.21,1.07,2.42] // 行政
];
function schoolType(x,z,t){
 if(t===2)return 0;
 if(t!==0)return -1;
 if(x>345&&x<570&&z>=560&&z<700)return 1;
 if(x<740||x>1050||z<350||z>800)return -1;
 if(z>715)return 9;
 if(z>=530)return x<890?2:z>=645?3:4;
 if(x<895)return x<816?5:6;
 return z>=430?7:8
}
function schoolFront(x,z,w,d,n,a,id){
 const [span,stone,plinth,pane,metal,relief,pier,sill,glassH]=skins[id],ht=n*4.04+.64;
 const brick=0xa65842,light=0xf1efe6;
 const W=site(x,z,a);
 // 顶层退进式设备屏、屋脊和雨水口
 W.b(0,ht-.08,0,w+.71,.52,d+.73,light);
 W.b(0,ht+.44,0,w-.29,.14,d-.29,0x666e6c);
 for(let s of [-1,1]){
 W.b(s*(w*.5-.09),ht+.25,0,.33,.94,d+.51,stone);
 W.b(0,ht+.22,s*(d*.5-.09),w,.9,.33,stone);
 }
 let u=w*.19;
 W.b(u,ht+.43,.01,w*.19,1.77,Math.min(6,d*.55),plinth,19);
 W.b(u,ht+2.2,0,w*.19+.4,.19,Math.min(6,d*.55)+.48,light);
 for(let k=0;k<4;k++){
 let ang=a+k*pi/2,length=k%2?d:w,r=(k%2?w:d)*.5;
 let [X,Z]=site(x,z,ang).p(0,r);
 let {f,b}=site(X,Z,ang),side=k%2,count=Math.max(2,Math.round(length/span)),step=length/count;
 const flat=side&&id!==1&&id!==3;
 const band=id===3||id===7||id===1||id===8;
 b(0,.04,-.41,length+.02,ht-.04,.76,stone,13);
 b(0,.04,.01,length,.73,.17,plinth,17);
 if(flat){
 // 山墙少窗，竖向机房百叶和小气窗
 let offset=length*.22*(k===1?1:-1);
 b(offset,.62,.077,1.58,ht-.62,.41,0x525b5b,19);
 for(let i=0;i<n;i++){
 let y=i*4.04;
 for(let j=-1;j<=1;j++)b(-offset+j*.87,y+1.81,.044,.58,1.45,.13,metal,1);
 if(i<2)b(0,y+.75,-.009,length,3.87,.07,i===0?plinth:brick,17)
 }
 continue
 }
 for(let i=0;i<n;i++){
 let y=4.04*i+.65,c=(i===0||id===0&&i<2||id===1&&i===1)?plinth:((id===4||id===9||id===2)&&i===1)?brick:stone;
 b(0,y,.015,length,4.02,.105,c,c===stone?13:17);
 b(0,y+sill,.092,length-.58,glassH,.055,pane,18);
 let ledge=band?relief+.28:relief;
 b(0,y+sill-.164,.124,length-.11,.17,ledge,band?light:plinth);
 if(id===1||id===8)b(0,y+3.68,.15,length,.37,.64,light);
 if(id===4||id===3)b(0,y+3.62,.17,length,.15,.54,metal);
 if(id===7)b(0,y+3.45,.164,length,.54,.42,0xd7c8af);
 }
 for(let j=0;j<=count;j++){
 let q=(j-count*.5)*step;
 let wide=j===0||j===count?Math.max(.53,pier*step):step*pier;
 if(j===0||j===count)q-=Math.sign(q)*wide*.4;
 let bold=(id===6||id===0||id===5)&&j%3===0||id===8&&j%2===0||id===2&&j%4===0;
 let thick=bold?relief+.62:relief+.16;
 b(q,.54,.093,wide,ht-.54,thick,bold?light:stone,13);
 if((id===0&&j%3===1||id===4&&j%4===2||id===2&&j%4===1)&&j<count&&j>0)b(q+.14,.73,.34,.97,ht-.91,.19,metal,19);
 if(id===5&&j%4===2)b(q,.73,.39,.64,ht-1.05,.29,0x7d7770,19);
 if(id===7&&j%3===2)b(q,.75,.26,.24,ht-.9,.76,0xc8bca3);
 if(id===3&&j%2===0)for(let u of [-.33,.33])b(q+u,.58,.39,.18,ht-.57,.88,light);
 if(id===1&&j%4===0)b(q,.65,.38,.61,ht-.83,.77,stone)
 }
 // 离开街区不绘制细窗与遮阳片
 nearJob(X,Z,length*.51,()=>{
 for(let i=0;i<n;i++){
 let y=i*4.04+.65+sill;
 b(0,y+glassH*.7,.159,length-.69,.079,.08,metal);
 if(id===8||id===4||id===3)for(let r=0;r<3;r++)b(0,y+glassH-.18*r,.268,length-.63,.062,.37,metal);
 for(let j=0;j<count;j++){
 let u=(j+.5-count*.5)*step;
 for(let v of id===6||id===4?[0]:id===3||id===8?[-.21,0,.21]:[-.133,.133])b(u+step*v,y,.147,.072,glassH,.094,metal)
 }
 }
 })
 }
}
// 体育馆、泰山楼等几个独立节点的实景近景。
function portalDetail(){
 let T=site(478.04,768,pi/2);
 for(let [u,w] of [[-2.66,2.1],[7.31,1.72]])T.b(u,1,.085,w,19.52,.23,0x3b4449,19);
 T.b(1.14,.12,.13,15.12,3.09,.27,0x49525e,17);
 T.b(1.14,3.23,.107,14.86,2.43,.21,0x9e5241,17);
 for(let j=-2;j<3;j++)T.b(1.3+j*2.38,.53,.242,1.53,1.97,.17,0x74888e,18);
 T.b(-16,0,-16.72,14,18.38,.526,0x55626a,18);
 T.b(-16,20.1,-16.81,18,.86,1.15,WHITE);
 for(let j=-5;j<=5;j++)T.b(-16+j*1.3,.16,-16.3,.085,18.12,.14,0x2d3941);
 for(let j=1;j<=5;j++)T.b(-16,3.59*j,-16.3,13,.15,.22,0x354045);
 let W=site(768,618,pi/2);
 for(let i=0;i<23;i++){
 let t=(i-11)*.103;W.b(8.28*S(t),7.63,14+7.14*C(t),.104,7.98,.14,0x444f55)
 }
 for(let k of [-1,1])for(let i=0;i<10;i++)W.b(k*7.94,3.48+i*.41,15.9,.96,.095,.42,0x59666c);
 for(let i=0;i<6;i++){
 let W=site(770,508.79,0);
 W.b(0,6.11+i*1.47,1.24,11.75,.11,.22,0x3e4b4a)
 }
 for(let k of [-1,1]){
 let W=site(873,478,0);W.b(k*5.65,0,1.65,.82,7.37,3.41,0x373d47,17);
 for(let j=0;j<4;j++)W.b(k*5.71,.72+j*1.62,3.4,.41,.083,.21,0xb39265);
 }
 for(let [x,z,w] of [[978,618.8,13.4],[988,701,14.2],[972,509.78,13.4],[966,386,16.9]]){
 let W=site(x,z,0);
 for(let k of [-1,1])W.b(k*(w/2+.97),0,3.08,1.98,2.61,.19,0x575e63,17);
 if(x===978)for(let i=0;i<9;i++)W.b(-6.1+i*1.52,7.63,1.34,.12,6.2,.63,0x38434d);
 if(x===988)for(let i=0;i<10;i++)W.b(0,7.46+i*.69,1.46,w,.105,.65,0x6f8181);
 if(x===972)for(let j of [-1,1])for(let k=0;k<4;k++)W.b(j*7.15,k*1.2+.38,3.17,.14,1.18,.18,0x967749)
 }
}

