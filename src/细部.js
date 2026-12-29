// 护栏、驳岸、平台和林缘，避开桥头。尺寸均按公开照片目测。
function edges(){
 function rail(points,r=0x725440){
 let old=null;
 for(let [x,z] of points){
 if(wet(x,z)){old=null;continue}
 if(old){
 let [u,v]=old;
 for(let h of [.38,1.12])beam([u,h,v],[x,h,z],.059,r,4);
 face([u,-.31,v],[x,-.31,z],[x,.18,z],[u,.18,v],0xa6a28e);
 }
 beam([x,-.19,z],[x,1.17,z],.072,0x4d5455,4);old=[x,z]
 }
 }
 function bez(a,b,c,d,steps){
 let q=[];for(let i=0;i<=steps;i++){let t=i/steps,s=1-t;q.push(a.map((x,j)=>x*s*s*s+3*s*s*t*b[j]+3*s*t*t*c[j]+t*t*t*d[j]))}
 return q
 }
 for(let s of [-1,1]){
 rail(bez([660+60*s,397],[660+89*s,391],[660+113*s,373],[660+140*s,338],45));
 rail(bez([660+s*66,467],[660+s*114,453],[660+178*s,402],[660+s*197,334],51));
 for(let i=0;i<29;i++){
 let t=i/28,x=660+s*(76+85*t),z=465-51*t-15*t*t;
 tree(x,z,rand(4,9),0,i%4,i%6===0?[1.34,1.07,.8]:null)
 }
 for(let j=0;j<22;j++){
 let x=660+s*(60+j*3.05),z=384-(j/22)**2*30;
 tree(x,z,rand(3.5,7.8))
 }
 }
 for(let x of [584,743])for(let z of [282,314,346])lamp(x,z);
 for(let [x,z,X,Z] of [[204,296,458,296],[204,334,446,334],[861,295,1052,295],[860,334,1050,334],[1080,296,1216,296],[1080,334,1216,334]]){
 let n=Math.round((X-x)/3.9);
 rail(Array.from({length:n+1},(_,i)=>[x+(X-x)*i/n,z+(Z-z)*i/n]),0x595d54);
 for(let i=0;i<10;i++){
 let u=x+(X-x)*i/10;tree(u,z+(z<320?-4:4),rand(4,9));
 }
 }
 rail(bez([507,293],[482,229],[503,157],[557,115],58));rail(bez([799,185],[837,216],[820,271],[805,294],38));
 rail(bez([655,97],[683,90],[735,91],[746,114],33));
 for(let s of [-1,1]){
 for(let i=0;i<49;i++){
 let x=660+s*(56+rand(0,19)),z=rand(461,513);
 tree(x,z,rand(5,14))
 }
 for(let z of [573,610,646,688,776,797]){
 let x=660+s*13;box(x,.08,z,1.1,.32,4.2,0xb7ae9e);box(x,.42,z,1.28,.13,4.36,WOOD);
 }
 }
 // 环湖小片灌木和临水防护
 for(let i=0;i<165;i++){
 let a=rand(-.21,pi+.21),x=659+S(a)*rand(182,192),z=262-C(a)*rand(147,162);
 if(x<815&&z>300||z>284)continue;
 if(x>810&&z<285||x<542&&z<284)tree(x,z,rand(2,5))
 }
 for(let j=0;j<95;j++){
 let x=rand(221,314),z=rand(34,173);
 if(!wet(x,z)&&x>227+.0025*(z-150)**2)tree(x,z,rand(2,5.5))
 }
}
