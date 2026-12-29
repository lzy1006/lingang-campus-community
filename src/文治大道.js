// 文治大道。三号门在局部 x 轴正向，两侧树荫车道各自生成路面与路缘。
function wenZhi(){
 const old=seed,m=526.5,br=0x5d5743,bronze=0x858469,brown=0x625346,slate=0x696b65;
 let islands=[[334,456],[468,585],[605,647],[673,717],[737,882],[902,1052],[1076,1143]];
 const way=actual5.avenue={memorial:[313,m],seat:[355,m],lanes:[517,535],islands,entries:[],trees:[],title:'吴淞商船精神永恒'};
 const pad=(x,z,r,y=.16,c=0x9da587)=>oval(x,.018,z,r,r,y,c,.97,0,36);
 function tuft(x,z,r,h,flower=false){
 let k=pick([0x718c48,0x699245,0x557842,0x759e44,0x4b733a]);
 oval(x,.107,z,r,r*.77,h,k,.79,rand(0,3),7,0,pick([0x8da743,0x689043,0x799d40]));
 if(x<371||x>1076||flower)nearJob(x,z,5,()=>{
 for(let n=0;n<21;n++){
 let a=n*2.399,dx=C(a)*r,dz=S(a)*r*.78,t=.64+.3*S(n*3.31),X=x+dx*t,Z=z+dz*t,Y=.117+h*(.82+.25*S(a*7));
 let B=[X+.29*C(a),Y+.16,Z+.28*S(a)],R=[X+.091*S(a),Y+.12,Z-.091*C(a)];
 face([X,Y,Z],R,B,[X-.091*S(a),Y+.097,Z+.091*C(a)],n%3===1?0x94ac38:0x739342,0,1,1,[.1,.88,.2])
 }
 });
 if(flower)for(let i=-1;i<2;i++)oval(x+i*r*.42,.1+h,z+rand(-.24,.24),.147,.111,.085,pick([0xe87a54,0xfa9292,0xffdf99,0xcd5342]),.6,0,4);
 }
 function plant(x,z,n=0,h=10.6){
 if(x>950&&x<980&&z<515)x=x<960?949.1:983.4;
 way.trees.push([x,z]);tree(x,z,h,0,n,[.94,1.046,.87],true);
 // 沿街树干的白色养护层
 if(!inLane(x,z))beam([x,.1,z],[x,1.28,z],.155,0xd3d0bc,6,.133)
 }
 function arcway(a,b,z,k){
 for(let i=a;i<b;i+=4){
 let y=x=>z+1.88*S((x-a)/(b-a)*TAU*k),v=(x,d)=>[x,.148,y(x)+d],j=Math.min(b,i+4);
 face(v(i,1.15),v(j,1.15),v(j,-1.15),v(i,-1.15),0xc5b596,16,1,1,[0,1,0])
 }
 }
 for(let [a,b] of islands){
 let w=b-a,mid=(a+b)/2,t=5.1;
 box(mid,.025,m,w-9.6,.1,2*t,0x81954a);
 for(let x of [a+t,b-t])pad(x,m,t,.109,0x8da050);
 if(a<1050&&b>468)arcway(a+2,Math.min(b-2,1038),m,w>100?2:1);
 for(let k of [-1,1]){
 let Z=m+4.55*k-(k>0?.5:0),start=a===1076?1102:a===334?362:a+5;
 for(let x=start;x<b-3;x+=rand(7,9.8)){
 if(Math.abs(x-770)<14||Math.abs(x-1042)<9||Math.abs(x-456)<7)continue;
 plant(x,Z+rand(-.29,.29),pick([0,0,1,3]),rand(9.4,12.9));
 if(x<1010&&x>373&&x%18<7.5&&Math.abs(x-870)>24&&Math.abs(x-456)>16&&Math.abs(x-765)>19)
 plant(x+.93,m+14.9*k,pick([1,3]),rand(7.4,10.7))
 }
 for(let x=start-2;x<b-4;x+=rand(1.05,1.85))if(Math.abs(x-1042)>2){
 tuft(x,Z+.21*S(x),rand(.78,1.32),rand(.42,.91),x%17<4);
 if(x%33<8)tuft(x,Z+k*.68,.52,.46,true)
 }
 for(let x=start+5;x<b-5;x+=29.55){
 if(Math.abs(x-1042)<9)continue;let z=m+k*5.38-(k>0?.63:0);
 beam([x,.11,z],[x,6.4,z],.101,0x688485,6,.067);
 beam([x,6.34,z],[x,6.84,z+1.43*k],.061,0x698b93);
 box(x,6.6,z+1.48*k,.36,.215,.91,0x80979b);box(x,6.56,z+1.48*k,.31,.063,.86,0xffe3b3,0,20);
 shine(x,z+3.05*k,10,.63);glow(x,6.55,z+1.61*k,1.64)
 }
 }
 }
 for(let x of [467,582,609,644,676,715,740,878,905,1051,1077])for(let z of [517,535]){
 for(let i=-3;i<=3;i++)box(x,.028,z+i*.816,3.49,.015,.404,0xdedfd8)
 }
 // 文治大道与吴淞大道、西侧斜路交汇，三条小径接看台、普及馆与公共大厅
 for(let p of ['M307 528 Q275 532 250 551 Q230 566 207 574 L203 598','M283 538 Q275 551 274 579','M298 531 Q274 529 248 507 L227 528 Q215 540 197 555','M297 542 Q299 561 313 580','M264 546 L225 566 Q211 572 205 594']){
 line(p,4.65,'#9a9785');line(p,3.97,'#d6c9b2');way.entries.push(p)
 }
 // 中央草坡与分层石碑，正面向三号门
 pad(313,m,10.98,.31,0xada892);oval(313,.28,m,10.63,10.63,.64,0x728f3b,.56,0,44,0x779140);
 for(let i=0;i<54;i++){let a=TAU*i/54;tuft(313+9.23*C(a),m+9.23*S(a),.86,.61,true)}
 let M=site(313,m,-pi/2);
 for(let [y,w,h,c] of [[.76,5.49,.45,0x969184],[1.21,4.95,.59,0xbcb39f],[1.8,4.32,1.62,0xc9c1ae],[3.42,3.99,7.28,0xd2c9b7],[10.7,4,.172,0xe3daca]])M.b(0,y,0,w,h,w,c);
 for(let i=0;i<4;i++){
 let Q=site(313,m,-pi/2+i*pi/2);
 for(let k of [-1,1]){Q.b(k*1.78,3.41,1.977,.368,7.38,.33,0xc5bcad);Q.b(k*1.518,3.4,2.045,.086,7.39,.125,0x978f81)}
 Q.b(0,3.52,2,2.99,7.37,.23,0xe1d9c9);
 for(let j=-6;j<=6;j++){Q.b(j*.303,1.81,2.177,.249,.73+.26*C(j*.85),.137,0xb6ac9b);
 if(j%2===0)Q.b(j*.303,1.84,2.257,.093,.465,.044,0x918779)}
 for(let j=0;j<3;j++)for(let n=-12;n<12;n++){
 let W=k=>Q.f(k*.187,2.96+j*.22+.17*S(k*.6+j*.56),2.274);
 beam(W(n),W(n+1),.113,[0x73848c,0x8a999c,0xa1a9aa][j],5)
 }
 for(let k of [-1,1])beam(Q.f(k*1.64,2.56,2.31),Q.f(0,2.85,2.31),.074,0xb1a28e,4);
 if(i===0){
 panel(Q.f,0,4.115,2.126,1.017,6.145,way.title,'#ba2719',{vertical:true,glass:true,font:'KaiTi'});
 // 未辨清侧款，保留平整石面和主碑名。
 }else{
 for(let j=-3;j<=3;j++){
 let y=4.32+(j+3)*.89;
 Q.b(0,y-.125,2.122,2.57,.056,.064,0xd1c7b7);
 for(let n=-5;n<=5;n++)Q.b(n*.215,y,2.137,.139,.24+.084*C(n*.75),.121,0xc7bbab)
 }
 }
 shine(...Q.p(0,3.75),7.26,1.48)
 }
 // 唐文治先生纪念坐像，仅以青铜剪影表现。正面朝向路口
 let T=site(355,m,pi/2);
 T.pad(0,9,10,20,'#d3c3ac');T.b(0,.04,8,8.39,.119,18,0xc8bda6,16);
 for(let i of [-1,1]){for(let z of [5,11]){T.b(3.17*i,.15,z,.61,.46,3.77,0xc6c1af);T.b(3.17*i,.56,z,.72,.099,3.89,0xebe6d6)}
 for(let v=-4;v<=11;v+=2.05)tuft(...T.p(4.89*i,v),1.14,1.25)
 for(let v of [-3,4,8])plant(...T.p(4.64*i,v),1,10)
 }
 for(let i=-2;i<=2;i++)tuft(...T.p(2*i,-4),1.69,2.53);
 T.b(0,.13,0,4.12,.55,2.62,0xa59b83);T.b(0,.68,0,3.24,.17,2.31,0xa7a18d);
 T.b(0,.83,-.31,1.65,.83,1.1,bronze);T.b(0,1.42,-.71,1.51,.98,.18,bronze);
 beam(T.f(0,1.47,-.193),T.f(0,2.63,-.32),.599,bronze,10,.42);beam(T.f(0,2.6,-.3),T.f(0,3.1,-.21),.204,br,8,.25);
 oval(355.22,2.814,m,.258,.235,.353,bronze,.84,0,10);oval(355.2,3.167,m,.223,.21,.117,br,.55,0,10);
 for(let k of [-1,1]){
 let B=(x,y,z,X,Y,Z,r,R)=>beam(T.f(k*x,y,z),T.f(k*X,Y,Z),r,bronze,7,R);
 B(.294,1.59,-.23,.421,1.46,.65,.289,.245);B(.411,1.47,.663,.465,.89,.868,.245,.163);
 B(.391,2.44,-.27,.654,1.96,.02,.205,.164);B(.654,1.96,.02,.432,1.746,.56,.159,.125)
 }
 shine(352,m,7);shade(355,m,4.7,2.68,.62);
 seed=old;
}

