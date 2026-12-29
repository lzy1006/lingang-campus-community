// 校门手书。按每个字本身的转折落笔，不套用整行字体。0..100 为单字框。
// 在同一个已有字形纹理区内绘制，正面保留抗锯齿，斜侧以等值线挤出实体字边。
function schoolHand(){
 const ink=[
 [97,158,10,201,[
 'M38 74C39 55 36 26 44 12Q48 3 57 2Q64 -1 63 5C63 19 57 18 57 39Q56 51 48 72L53 82 43 83Z',
 'M56 36Q64 14 72 16Q86 14 85 24Q87 40 69 36L64 33Z',
 'M1 91L13 81Q16 79 26 81Q36 83 52 79L82 73Q99 70 98 80Q98 85 90 87C75 87 46 102 23 99L16 100Z']],
 [300,173,1,215,[
 'M9 33Q6 24 13 21L18 15Q26 12 29 20Q29 31 16 31L13 30Q14 39 6 45Q0 44 4 37Z',
 'M54 1L63 1Q68 5 62 12L60 16L80 12Q87 11 85 20L79 26L70 27Q61 34 57 43L45 41L58 27L49 27Q44 26 47 17C22 36 11 68 14 87Q19 99 7 100Q-1 99 1 92C6 47 32 24 54 1Z',
 'M14 82Q9 76 21 68Q34 65 39 56Q44 43 58 42L78 39Q94 37 92 52L93 58Q102 59 99 66Q98 72 90 72L83 80Q86 92 76 94Q60 100 40 99Q29 98 30 82Q16 86 14 82ZM43 78Q42 86 49 85L61 85Q70 85 74 72L68 72Q64 81 54 78L52 74ZM48 62L54 61Q56 52 66 57L69 60L78 57L79 52Q74 51 68 53L53 55Z']],
 [508,166,7,196,[
 'M14 7Q31 9 28 21Q27 29 18 26L19 36Q19 39 13 40Q8 51 13 71Q20 66 31 59L44 66L15 82Q17 95 10 98Q0 103 0 92Q-1 72 6 51L6 34Q12 31 10 20Q8 16 14 7Z',
 'M38 17Q31 13 38 5Q40 -1 52 2L59 5L76 3Q86 -1 85 7Q84 13 72 15C59 22 46 48 42 71L34 69Q35 50 45 39L61 16Q42 20 38 17Z',
 'M33 62Q39 34 58 33L71 31Q89 26 87 38L90 55Q101 55 99 64Q98 71 89 70L80 78Q88 84 77 90L68 91Q55 99 30 97Q19 94 25 77L20 77L23 64ZM46 54L51 54Q56 41 65 52L75 52L77 43L59 44Q46 44 46 54ZM39 73Q36 84 44 83L59 82Q69 82 65 72L74 75L74 69L64 68Q63 80 49 79L46 71Z']],
 [708,151,1,216,[
 'M17 14Q21 12 21 11L48 10L51 2Q54 -2 62 2L63 10Q95 8 100 14Q101 18 86 17L66 19L56 19Q14 28 14 22Q11 18 17 14Z',
 'M22 37Q23 30 30 29L49 21L63 19Q80 18 89 24Q95 30 77 34L69 43L43 44L36 47Q35 37 46 34L54 30L52 28Q28 37 27 42L23 42ZM66 28L71 27Q76 27 69 31L65 31Z',
 'M10 54Q11 50 36 46L58 41L80 45Q88 47 91 53Q100 53 100 59Q99 64 90 64L82 67Q86 74 73 77L58 79Q25 85 20 80L17 77Q20 69 39 71L69 68L76 63L17 69Q-3 71 1 65L12 62L76 55L73 52Q53 50 33 57L14 59Q8 60 10 54Z',
 'M51 3L61 3Q68 36 65 63Q66 95 48 99L41 100L36 92L43 92Q50 90 51 72Q54 54 51 44L48 28Z']],
 [908,159,7,208,[
 'M49 11Q54 -1 61 1Q68 5 64 17L60 32Q84 29 76 44C51 46 53 54 42 67Q22 95 1 100Q24 80 35 54L39 51Q18 57 20 45Q20 39 37 36C53 34 44 18 49 11Z',
 'M52 62Q54 59 63 62C70 73 87 82 99 88Q103 93 85 97Q70 92 51 70Z']],
 [1104,123,0,211,[
 'M13 34Q11 22 16 8L26 8L31 4L39 5L47 0Q56 -2 57 7L64 4L76 3Q87 1 84 15L80 27Q99 26 99 38Q100 46 84 46L80 37Q49 39 17 48L14 59Q9 65 2 60L1 39Q2 31 13 34ZM25 31L31 17L25 18ZM36 31L41 14L36 11ZM49 29L54 18L49 11ZM59 16L74 17L74 10ZM59 27L69 26L74 20L64 21Z',
 'M21 53L49 46Q74 42 70 51L65 58L80 57Q89 57 86 65L63 67Q66 80 49 97Q46 103 33 98Q35 92 36 92Q48 84 46 73L23 81Q10 83 15 74L44 59L20 62Z']]
 ];
 paint.save();paint.fillStyle='#101b26';
 for(const [x,w,y,h,st] of ink){
  paint.save();paint.translate(x-w*.457,y+4);paint.scale(w*.914/100,h*.963/100);
  for(const s of st)paint.fill(new Path2D(s),'evenodd');
  paint.restore()
 }
 paint.font='700 88px Arial,sans-serif';paint.textAlign='center';paint.textBaseline='alphabetic';
 paint.lineJoin='round';paint.lineWidth=.44;paint.strokeStyle='#101b26';
 for(const [word,l,r] of [['SHANGHAI',112,417],['MARITIME',455,741],['UNIVERSITY',777,1102]]){
  paint.save();paint.translate((l+r)/2,326);paint.scale((r-l)/paint.measureText(word).width,1.112);
  paint.strokeText(word,0,0);paint.fillText(word,0,0);paint.restore()
 }
 paint.restore()
}
function schoolName(P,u,y,v,w,h,depth=.061){
 let {f}=P;
 const quad=(x0,x1,y0,y1,H,z,mat,c=0x15202c)=>{
  face(f(u+x0,y+y0,v+z),f(u+x1,y+y0,v+z),f(u+x1,y+y1,v+z),f(u+x0,y+y1,v+z),
  c,mat,1216/2048,-H/512,null,0,(H==224?224:338)/512)
 };
 const parts=[[0,224,.333,1,depth],[239,338,.014,.293,depth*.49]];
 for(const [top,end,lo,hi,d] of parts){
  quad(-w/2,w/2,h*lo,h*hi,end-top,d,27);
  let a=.27*d,b=-.47*d;
  quad(-w/2+a,w/2+a,h*lo+b,h*hi+b,end-top,.006,28)
 }
 const [X,Z]=P.p(u,v);
 nearJob(X,Z,w/2+2,()=>{
  // 只在近处做字侧壁。沿二值轮廓的相邻像素作亚像素内插。
  const c=canvas(608,169);c.drawImage(paint.canvas,0,0,1216,338,0,0,608,169);
  const data=c.getImageData(0,0,608,169).data,at=(x,y)=>data[(y*608+x)*4+3]/255;
  for(const [top,end,lo,hi,d] of parts){
   for(let j=top>>1;j<(end>>1)-1;j++)for(let i=1;i<607;i++){
    let a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),l=at(i,j+1);
    if(Math.max(a,b,c,l)<.5||Math.min(a,b,c,l)>=.5)continue;
    let seg=[];
    if((a>=.5)!=(b>=.5))seg.push([i+(.5-a)/(b-a),j]);
    if((b>=.5)!=(c>=.5))seg.push([i+1,j+(.5-b)/(c-b)]);
    if((l>=.5)!=(c>=.5))seg.push([i+(.5-l)/(c-l),j+1]);
    if((a>=.5)!=(l>=.5))seg.push([i,j+(.5-a)/(l-a)]);
    const pt=([I,J],dz)=>f(u+w*((I+.5)/608-.5),y+h*(hi-(hi-lo)*(2*J+1-top)/(end-top)),v+dz);
    for(let k=0;k<seg.length;k+=2){
     let A=seg[k],B=seg[k+1];face(pt(A,0),pt(B,0),pt(B,d),pt(A,d),0x334653)
    }
   }
  }
 })
}

