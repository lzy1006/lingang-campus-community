// 使用实际顶点连续区间计算保守包围球，不改变原三角形顺序。
// WebGL 支持多区间时一次提交整组，否则只在明显受益的机位逐批绘制。
if(location.hash==='#film')window.drawAll=off=>batches.off=off;
const batches={bounds:null,start:null,len:null,api:null,last:null,off:false};
function partitionModel(){
 const group=288,step=group*36,n=Math.ceil(geoEnd/(group*3));
 const bounds=new Float32Array(n*4);
 for(let i=0;i<n;i++){
  let left=1e6,lo=1e6,back=1e6,right=-1e6,hi=-1e6,front=-1e6;
  for(let k=step*i,stop=Math.min(k+step,geoEnd*12);k<stop;k+=12){
   let x=buf[k],y=buf[k+1],z=buf[k+2],m=buf[k+9],w=0,h=0;
   if(m===5){x=buf[k+3];z=buf[k+4];w=Math.abs(buf[k+5])*1.31;h=w*.65}
   if(m===23){x=buf[k+10];z=buf[k+11];w=buf[k+4]+1.41;h=.66}
   if(m===25)w=.18;
   left=Math.min(left,x-w);right=Math.max(right,x+w);
   lo=Math.min(lo,y-h);hi=Math.max(hi,y+h);back=Math.min(back,z-w);front=Math.max(front,z+w)
  }
  const b=i*4;
  bounds[b]=(left+right)*.5;bounds[b+1]=(lo+hi)*.5;bounds[b+2]=(back+front)*.5;
  bounds[b+3]=Math.hypot(right-left,hi-lo,front-back)*.5+.23
 }
 Object.assign(batches,{bounds,start:new Int32Array(n),len:new Int32Array(n),step:group*3,api:gl.getExtension('WEBGL_multi_draw')});
}
function drawParts(eye,right,up,back,proj,mirrored){
 if(batches.off||eye[1]>724){
  gl.drawArrays(gl.TRIANGLES,0,mirrored?geoEnd:count);
  if(!mirrored)batches.last={ranges:1,portion:1};
  return
 }
 const {bounds:b,start,len,step,api}=batches,ax=proj[0],ay=proj[1],h=Math.sqrt(1+ax*ax),v=Math.sqrt(1+ay*ay);
 let ranges=0,first=-1,m=mirrored?-1:1,total=0;
 const finish=end=>{
  start[ranges]=first;len[ranges++]=end-first;total+=end-first;first=-1
 };
 for(let i=0,k=0;i<b.length;i+=4,k+=step){
  const x=b[i]-eye[0],y=mirrored?-b[i+1]-.48-eye[1]:b[i+1]-eye[1],z=b[i+2]-eye[2],r=b[i+3];
  const w=-(back[0]*x+back[1]*y+back[2]*z);
  if(w+r>0&&Math.abs(right[0]*x+right[2]*z)*ax<=w+r*h&&Math.abs(up[0]*x+up[1]*y+up[2]*z)*ay<=w+r*v){
   if(first===-1)first=k
  }else if(first!==-1)finish(k)
 }
 if(first!==-1)finish(geoEnd);
 if(total>geoEnd*.88||(!api&&ranges>208)){
  gl.drawArrays(gl.TRIANGLES,0,mirrored?geoEnd:count);
  if(!mirrored)batches.last={ranges:1,portion:1};return
 }
 if(api&&ranges)api.multiDrawArraysWEBGL(gl.TRIANGLES,start,0,len,0,ranges);
 else for(let j=0;j<ranges;j++)gl.drawArrays(gl.TRIANGLES,start[j],len[j]);
 if(!mirrored){
  gl.drawArrays(gl.TRIANGLES,geoEnd,count-geoEnd);
  batches.last={ranges,portion:total/geoEnd}
 }
}

