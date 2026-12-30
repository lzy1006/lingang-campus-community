// WebGL 2 静态批次、日照深度图、湖面倒影与大气。仅在视角变化或窗口变化时重绘。
const screen=document.getElementById('world'),gl=screen.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:false});
if(!gl)throw Error('此浏览器未能启用 WebGL 2。请用支持硬件加速的新版 Edge 或 Chrome 打开。');
const common=`#version 300 es
precision highp float;
uniform vec3 eye,rightV,upV,backV;
uniform vec2 proj;
uniform float nearZ,moment,evening;
uniform bool mirror;
uniform bool nightView;
const vec3 sun=vec3(-.554,.738,.386);
vec3 sunView(vec3 p){
 vec3 X=normalize(vec3(sun.z,0.,-sun.x)),Y=cross(sun,X);
 vec3 d=p-vec3(612.,0.,220.);
 return vec3(dot(d,X)/1200.,dot(d,Y)/1160.,-dot(d,sun)/2650.);
}
`;
const geo=reliefShader+`
layout(location=0) in vec3 pos;
layout(location=1) in vec3 norm;
layout(location=2) in vec3 color;
layout(location=3) in float material;
layout(location=4) in vec2 st;
out vec3 wp,N,albedo;
out vec2 uv;
flat out int mat;
void main(){
 wp=pos;N=norm;albedo=color;uv=st;mat=int(material+.5);
#ifdef SHADOW
 gl_Position=mat==23||mat>=34||mat==32||mat==33||mat==15||mat==16||mat==21?vec4(3.,3.,3.,1.):vec4(sunView(pos),1.);
#else
 if(mat==34||mat==35){if(!nightView&&evening<.73){gl_Position=vec4(3.,3.,3.,1.);return;} mat=mat==35?20:0;}
 if(mat==23){
   float offset=fract(norm.z)*100.,part=floor(norm.z),len=norm.y;
   float t=(moment*1.13+offset)/len,phase=mod(t,4.),a=norm.x;
   vec2 travel=vec2(cos(a),sin(a)),root=uv+travel*len*(1.-abs(phase-2.));
   float range=length(eye.xz-root);
   if(range>180.||range<4.5){gl_Position=vec4(3.,3.,3.,1.);return;}
   a+=3.141593*(smoothstep(1.88,2.12,phase)+smoothstep(3.88,4.12,phase)+smoothstep(-.12,.12,phase)-1.);
   float beat=moment*5.71+offset;
   vec3 d=pos;
   if(part==1.||part==2.){
    float cycle=beat+(part==2.?3.14159:0.);
    d.z+=.34*sin(cycle)*max(0.,1.-d.y/1.03);
    d.y+=.12*max(0.,cos(cycle))*max(0.,1.-d.y);
   }else if(part==3.||part==4.)d.z+=(part==3.?-1.:1.)*.19*sin(beat)*(1.44-d.y)*1.71;
   if(part!=5.)d.y+=.029*sin(beat)*sin(beat);
   wp.xz=root+vec2(cos(a),sin(a))*d.z+vec2(sin(a),-cos(a))*d.x;
   wp.y=d.y+groundRise(root);
   N=normalize(vec3(d.x,part==5.?1.:.091,d.z+.07));mat=0;
 }
 if(mat==25){wp.z+=.096*sin(moment*3.1+pos.x*3.74);mat=0;}
 // 北广场上行扶梯。每移动一级就与上一级重合，在两端只作水平移动。
 if(mat==40){wp+=vec3(st.x,st.y,-st.x)*fract(moment*1.25);mat=0;}
 if(mat==5){
  if(norm.z<0.){gl_Position=vec4(3.,3.,3.,1.);return;}
  float h=norm.z,top=st.y<.25?1.:0.;
  vec3 root=vec3(norm.x,pos.y-top*h,norm.y);
  vec3 ray=normalize(eye-root);
  float tilt=smoothstep(.24,.83,abs(ray.y));
  float side=length(pos.xz-root.xz)*(fract(st.x*4.)>.5?1.:-1.);
  vec3 axis=normalize(mix(vec3(0.,1.,0.),vec3(upV.x,abs(upV.y),upV.z),tilt));
  wp=root+rightV*(side+.006*h*top*sin(.23*root.x+.18*root.z+1.5*moment))+vec3(0.,.61*h,0.)+axis*(top-.61)*h;
  N=ray;
 }
 vec3 d=wp-eye;
 float w=-dot(d,backV);
 if(mat==12){
  vec2 p=vec2(dot(d,rightV),dot(d,upV))+st*max(norm.x*.5,.0034*w);
  gl_Position=vec4(p*proj,(1.+nearZ/3250.)*w-2.*nearZ,w);return;
 }
 gl_Position=vec4(dot(d,rightV)*proj.x,dot(d,upV)*proj.y,(1.+nearZ/3250.)*w-2.*nearZ,w);
#endif
}`;
const inputs=`
in vec3 wp,N,albedo;in vec2 uv;flat in int mat;
uniform sampler2D trees,letters,signAtlas;
`;
const fs=`
uniform highp sampler2DShadow light;
uniform sampler2D ground,ao,noiseMap,reflection,lightPools;
uniform highp sampler2D metalMap;
uniform vec2 dims;
uniform int reflectOn;
out vec4 frag;
float noise(vec2 p){return texture(noiseMap,p/256.).r;}
vec3 sky(vec3 v){
 float hor=clamp(v.y,0.,1.);
 float s=max(0.,dot(v,sun));
 vec3 a=mix(vec3(.874,.916,.951),vec3(.228,.565,.837),smoothstep(-.045,.54,pow(hor,.72)));
 a+=vec3(.17,.12,.065)*pow(s,7.)+vec3(.6,.48,.27)*pow(s,370.);
 vec2 p=v.xz/(hor+.065)*vec2(4.3,7.2)+vec2(.018*moment,0.);
 vec3 sunset=normalize(vec3(-.49,.185,-1.));float orb=length(v-sunset);
 a=mix(a,mix(vec3(1.06,.655,.395),vec3(.24,.419,.664),smoothstep(0.,.65,pow(hor,.8)))+vec3(.485,.304,.124)*exp(-orb*3.7)+vec3(.67,.81,.98)*(1.-smoothstep(.017,.0186,orb)),evening);
 float c=noise(p)*.55+noise(p*2.3)*.27+noise(p*4.2)*.13+noise(p*11.)*.05;
 if(nightView){
  vec3 moon=sunset;
  float d=length(v-moon);
  vec3 air=mix(vec3(.169,.249,.378),vec3(.014,.041,.114),smoothstep(.0,.46,pow(hor,.74)));
  air+=vec3(.077,.093,.145)*smoothstep(.49,.74,c)*smoothstep(.01,.18,hor);
  vec2 uv=v.xy/(abs(v.z)+.34)*234.;
  float r=fract(sin(dot(floor(uv),vec2(23.15,57.88)))*734.2);
  air+=.63*step(.986,r)*(1.-smoothstep(.02,.17,length(fract(uv)-.5)))*smoothstep(.055,.21,hor);
  air+=vec3(.18,.233,.29)*exp(-d*14.)+vec3(.47,.42,.26)*exp(-d*88.);
  return mix(air,vec3(.97,.965,.86)-.11*noise(v.xy*940.),1.-smoothstep(.017,.0186,d));
 }
 return mix(a,vec3(1.,.995,.98),smoothstep(.47,.86,c)*.48*smoothstep(.01,.16,hor));
}
float lit(vec3 p,vec3 n){
 vec3 sv=sunView(p+n*.25)*.5+.5;
 if(max(abs(sv.x-.5),abs(sv.y-.5))>.498)return 1.;
 // 按光照入射角及阴影图采样足迹偏移，防止斜面和地坪投影回自身。
 sv.z-=.000055+.000142*sqrt(max(0.,1.-pow(abs(dot(n,sun)),2.)))/max(.22,abs(dot(n,sun)));
 vec2 o=vec2(.32,.55)/vec2(textureSize(light,0));
 return .25*(texture(light,sv+vec3(o,0.))+texture(light,sv-vec3(o,0.))+texture(light,sv+vec3(o.y,-o.x,0.))+texture(light,sv-vec3(o.y,-o.x,0.)));
}
float strip(float x,float b){float t=fwidth(x),f=clamp(t,.0001,.48);return (1.-smoothstep(b-f*.55,b+f*.55,abs(fract(x+.5)-.5)))*(1.-smoothstep(.23,.67,t));}
vec3 windows(vec3 v,vec3 n,vec2 uv,float refl){
 vec3 R=reflect(v,n);
 vec3 base=mix(vec3(.089,.189,.239),vec3(.368,.577,.687),smoothstep(-.38,.15,R.y));
 float r=fract(sin(dot(floor(uv),vec2(41.67,34.172)))*417.23);
 float a=clamp(1.1-max(fwidth(uv.x),fwidth(uv.y)),0.,1.);
 base+=vec3(.17,.134,.086)*r*r*a;
 base+=vec3(.13,.13,.125)*smoothstep(.18,.38,R.y)*refl;
 // 随观察方向变动的低处树线、天光和窗洞投影，随距离回到平均颜色。
 vec2 cell=fract(uv);
 float recess=smoothstep(.0,.104,min(cell.x,1.-cell.x))*smoothstep(.0,.18,1.-cell.y);
 float fresnel=pow(1.-clamp(abs(dot(v,n)),0.,1.),3.);
 vec2 world=wp.xz*.096+R.xz*2.8;
 float leaves=noise(world)*.72+noise(world*2.9)*.28;
 float horizon=1.-smoothstep(-.064,.097,R.y+(leaves-.48)*.48);
 base=mix(base,base*vec3(.68,.79,.74)+vec3(.038,.068,.034),horizon*.71);
 base=mix(base,vec3(.52,.668,.757),fresnel*.47*refl);
 base*=1.-.23*a*(1.-recess);
 float edge=strip(uv.y-.133,.019)*.036+strip(uv.y*3.,.17)*.033;
 return base*(.938+.139*noise(R.xz*19.))+vec3(1.,1.,.94)*edge;
}
vec3 flatGrass(vec3 c){
  float grass=smoothstep(.025,.085,c.g-c.r);float paved=step(c.b+.024,c.r);
  float t=noise(wp.xz*3.)*.43+noise(wp.xz*.47)*.3+noise(wp.xz*.104)*.27;
  c*=1.+(t-.5)*mix(.19,.44,grass);
  c*=mix(1.,.93+.21*(noise(wp.xz*.075)-.5)+.21*(noise(wp.xz*.93)-.5),grass);
  c*=1.-.104*paved*(1.-grass)*max(strip(wp.x/.86,.012),strip(wp.z/.58,.014));
  return c;
}
// 在同一个立面上重建正面、窄边和侧壁，视角改变时侧缘和投影有真实偏移。
float inscribed(vec2 p){return (textureLod(metalMap,p,0.).r-.5)*48.11;}
vec4 metalSurface(vec3 n,vec3 v){
 bool blue=albedo.b>albedo.r;
 float inv=1./1536.;
 vec2 dx=dFdx(uv),dy=dFdy(uv);
 float px=max(.61,1536.*.72*sqrt(dot(dx,dx)+dot(dy,dy)));
 float d=inscribed(uv);
 // 远处用整像素覆盖率保留飞白及小间隙，不将低通后的 alpha 生硬截断。
 float area=textureGrad(metalMap,uv,dx*.816,dy*.816).g;
 float outer=textureGrad(metalMap,uv,dx*1.48,dy*1.48).g;
 float far=smoothstep(9.,32.,px);
 float rim=blue?10.8:1.6;
 float span=.64*min(17.,px)+.028;
 vec3 tangent=vec3(n.z,0.,-n.x);
 float cosV=max(.25,-dot(v,n));
 vec2 side=vec2(dot(v,tangent),-v.y)*(.0108/cosV);
 vec2 offset=vec2(-.0038,-.0058);
 float h=inscribed(uv+side);
 float hs=max(h,max(inscribed(uv+.32*side),inscribed(uv+.65*side)));
 float inset=inscribed(uv+side+offset);
 float m=max(d,hs)+rim;
 float aa=smoothstep(-span,span, m);
 float core=smoothstep(-span,span,d+rim);
 float metal=smoothstep(-span,span,d);
 float shadow=smoothstep(-span-4.,span+3.,inset+rim);
 float density=clamp(area*1.52,0.,1.);
 float farCoverage=smoothstep(.031,.63,density);
 float outline=blue?clamp(3.75*(outer-area),0.,.93):0.;
 float cover=mix(max(aa,shadow*(blue?.57:.71)),max(farCoverage,outline),far);
 if(cover<.045)discard;
 float glossy=.5+.5*sin(16.*uv.x+3.1*wp.y+v.x*3.1);
 float slope=clamp((inscribed(uv+vec2(inv,inv))-d)*.69,-1.,1.);
 float chamfer=1.-smoothstep(1.,5.,abs(d));
 vec3 edge=blue?vec3(.17,.195,.232):vec3(.364,.235,.128);
 vec3 copper=mix(vec3(.731,.518,.22),vec3(1.,.925,.673),.38+.56*glossy);
 copper+=.21*chamfer*slope+.126*pow(max(0.,dot(-v,n)),14.)*glossy;
 vec3 cobalt=mix(vec3(.023,.185,.438),vec3(.071,.336,.613),glossy*.72+.09);
 if(nightView){
  copper=vec3(1.,.779,.36)+.11*glossy;
  cobalt=vec3(.028,.203,.503)+.066*glossy;
  edge*=.47;
 }
 vec3 white=nightView?vec3(.856,.941,1.):vec3(.998,.984,.949);
 vec3 front=blue?mix(white,cobalt,metal):mix(edge,copper,metal);
 vec3 C=mix(nightView?edge*.65:(blue?vec3(.412,.422,.401):vec3(.308,.238,.186)),edge,aa);
 C=mix(C,front,core);
 vec3 distant=blue?mix(vec3(.085,.205,.381),vec3(.016,.134,.336),density):mix(vec3(.364,.212,.066),vec3(.739,.51,.204),density);
 if(nightView)distant=blue?vec3(.026,.147,.364):vec3(1.,.776,.338);
 if(blue)distant=mix(distant,white,smoothstep(.036,.51,outline)*(nightView?.93:.74));
 return vec4(mix(C,distant,far),cover);
}
void main(){
 if(mirror&&wp.y<-.05)discard;
 if(mat==12){
  float r=length(uv);if(r>1.)discard;
  float fall=1.-smoothstep(850.,2100.,distance(wp,eye));
  frag=vec4(albedo*(.73*exp(-r*6.2)+1.61*exp(-r*r*124.)+.062*(1.-r))*fall,1.);return;
 }
 vec3 n=normalize(N),v=normalize(wp-eye),c=albedo;
 float dist=length(wp-eye);
 vec2 mapUV=(wp.xz+vec2(1280.,1930.))/4096.;
 float direct=max(dot(n,sun),0.);
 float L=nightView?.75:lit(wp+(mat==15||mat==16||mat==21?vec3(0.,.43,0.):vec3(0.)),n);
 float ambient=1.,reflectivity=0.,coverage=1.;
 if(mat==39){
  vec4 ink=metalSurface(n,v);c=ink.rgb;coverage=ink.a;
 }else if(mat==10){
  vec4 mark=texture(signAtlas,uv);
  if(mark.a<.23)discard;c=mark.rgb/max(mark.a,.001);coverage=smoothstep(.16,.76,mark.a);
 }else if(mat==5){
  vec4 leaf=texture(trees,uv);
  if(abs(n.y)>.46)leaf=mix(leaf,texture(trees,vec2(uv.x,1.-uv.y)),smoothstep(.46,.84,abs(n.y)));
  if(leaf.a<.39)discard;
  vec2 p=fract(uv*vec2(4.,2.))*2.-1.;
  float layers=noise(wp.xz*1.34+vec2(wp.y*.83,-.47*wp.y));
  float lightness=1.03-.18*length(p)+.246*(layers-.5)+.058*p.y;
  float g=noise((wp.xz+wp.y)*6.)-.5;
  c*=leaf.rgb/leaf.a*lightness*(1.+g*.41)*mix(vec3(.961,.992,.976),vec3(1.112,1.035,.917),layers);
  L=.6+.4*L;direct=.74;
  c*=.86+.2*smoothstep(1.,8.,wp.y);
 }else if(mat==6){
  vec4 ink=texture(letters,uv);
  if(uv.x<.599){c=mix(vec3(.604,.745,.753),vec3(.088,.169,.205),smoothstep(.045,.9,ink.a));}
  else{c=mix(vec3(.929,.875,.8),vec3(.563,.249,.09),smoothstep(.03,.75,ink.a));}
 }else if(mat==7){
  if(max(abs(mapUV.x-.5),abs(mapUV.y-.5))<.5){
   vec4 surf=texture(ground,mapUV);
   if(surf.a<.51)discard;
   c=surf.rgb*texture(ao,mapUV).rrr;
  }
  c=flatGrass(c);
 }else if(mat==8){
  vec2 co=wp.xz+vec2(.15,-.097)*moment;
  float r1=noise(co*vec2(1.3,6.)),r2=noise(co*vec2(.7,2.9)),r3=noise(co*vec2(5.,15.));
  vec2 rip=vec2(r2+r3-1.,(r1+r2-.96)*2.+r3-.5)*min(1.,240./dist);
  vec3 ref=sky(reflect(v,n));
  if(reflectOn>0)ref=texture(reflection,clamp(gl_FragCoord.xy/dims+rip*.0084,.002,.998)).rgb;
  float f=.2+.73*pow(1.-abs(v.y),3.);
  c=mix(vec3(.135,.374,.379)+vec3(.055,.066,.053)*noise(co*.039),ref,f)+.034*rip.y;
  vec3 waveN=normalize(n+vec3(rip.x*.19,0.,rip.y*.077));
  c+=pow(max(0.,dot(reflect(v,waveN),sun)),170.)*vec3(.94,.85,.63);
  c*=.69+.31*L;
  if(dist<370.){
   vec2 e=vec2(.000598,0.);
   float bank=max(max(textureLod(ground,mapUV+e,1.).a,textureLod(ground,mapUV-e,1.).a),max(textureLod(ground,mapUV+e.yx,1.).a,textureLod(ground,mapUV-e.yx,1.).a));
   c=mix(c,c*vec3(.62,.811,.71)+vec3(.037,.041,.019),bank*(1.-smoothstep(147.,370.,dist)));
  }
  // 拱桥下的环境遮蔽跟随平面中心线。
  float bt=clamp((wp.z-284.)/65.,0.,1.);
  float spanX=min(abs(wp.x-(478.+10.*bt+19.*bt*bt)),abs(wp.x-(826.-2.*bt-20.*bt*bt)));
  c*=1.-.25*(1.-smoothstep(4.6,8.6,spanX))*(1.-smoothstep(24.,31.,abs(wp.z-316.)));
  if(nightView){
   vec3 nref=ref;
   if(reflectOn!=0){
    vec2 q=gl_FragCoord.xy/dims;
    nref=texture(reflection,clamp(q+rip*vec2(.006,.025),.002,.998)).rgb;
    nref+=texture(reflection,clamp(q-rip*vec2(.004,.015),.002,.998)).rgb*.39;
   }
   float moon=pow(max(0.,dot(reflect(v,waveN),normalize(vec3(-.49,.185,-1.)))),200.);
   c=vec3(.023,.07,.122)+vec3(.026,.047,.07)*r1+nref*(.40+.25*f)+vec3(.65,.84,1.)*moon;
  }
 }else if(mat==1){
  c=windows(v,n,uv/vec2(1.6,3.8),1.)*albedo;
  c=mix(c,vec3(.69,.758,.76)*albedo,max(strip(uv.x/1.6,.023),strip(uv.y/3.8,.015))*.72);reflectivity=.62;
 }else if(mat>=2&&mat<=4){
  vec2 g=uv;float b=mat==3?.145:mat==4?.033:.09;
  if(mat==2&&wp.z>352.&&wp.x>742.)b=wp.z<432.?.115:wp.z<523.?.083:wp.z<627.?.122:.099;
  float slit=mat==3?.203:mat==4?.12:wp.x<580.?.22:wp.z<530.?.154:.20;
  float bar=max(strip(g.x,b),strip(g.y,slit));
  float line=max(strip(g.x*3.,.018),strip(g.y*3.,.017));
  vec3 glass=windows(v,n,g,.68);
  if(mat==2){
   vec3 tint=wp.x<580.?vec3(.78,.85,.82):wp.z<431.?vec3(.67,.86,.85):wp.z<525.?vec3(.96,.91,.83):wp.z<625.?vec3(.69,.88,1.02):vec3(.78,.98,1.);
   glass*=tint;
   float room=noise(floor(g)*.365+floor(wp.xz*.02));
   float shut=step(.67,room)*smoothstep(.32,.40,fract(g.y)+.55*(room-.76));
   glass=mix(glass,vec3(.76,.739,.64)*(.83+.17*strip(g.y*26.,.13)),shut*.47);
   line=max(strip(g.x*3.,.021),strip(g.y-.622,.021));
  }
  glass=mix(glass,vec3(.57,.605,.622),line*.75);
  c=mix(glass,c,bar);
  c*=1.-.22*strip(g.y-(1.-slit),.031)-.14*strip(g.x-b,.022);
  c*=1.-.125*strip(g.y-slit,.029);
  c*=.99+.045*noise(vec2(wp.x+wp.z,wp.y)*2.31);
  reflectivity=.36*(1.-bar);
 }else if(mat==17){
   vec2 tile=vec2((wp.x+wp.z)/.394,wp.y/.117);
   tile.x+=.5*mod(floor(tile.y),2.);
   float fade=1.-smoothstep(.34,1.,fwidth(tile.y));
   c*=(.958+.112*(noise(floor(tile)*1.24)-.5)*fade)*(1.-.145*max(strip(tile.x,.012),strip(tile.y,.037))*fade);
 }else if(mat==18){
   vec3 R=reflect(v,n);
   c=albedo*(.186+.58*smoothstep(-.46,.23,R.y))+.17*sky(R);
   vec2 q=vec2(wp.x+wp.z,wp.y);
   float rand=noise(floor(q/vec2(3.66,4.04))*.75);
   c+=vec3(.052,.043,.03)*noise(q*vec2(1.6,.37));
   c=mix(c,vec3(.69,.68,.62)*(.89+.11*strip(wp.y*11.,.17)),.59*step(.61,rand)*smoothstep(.13,.85,fract(wp.y/4.04)));
   reflectivity=.76;
 }else if(mat==41){
   // 北广沿街玻璃：用檐下亮带和弱反射，让门窗与普通宿舍的百叶窗区分开。
   vec3 R=reflect(v,n);
   float u=dot(wp.xz,vec2(n.z,-n.x)),t=fract((wp.y-.13)/4.53);
   float row=1.-smoothstep(.004,.019,abs(t-.568));
   float spots=step(.23,fract(u/2.31+.07))*step(.12,noise(vec2(floor(u/2.31),floor(wp.y/4.53))));
   vec3 shade=albedo*(.51+.44*t)+.124*sky(R)+.058*(noise(vec2(u*.169,t*.52))-.52);
   c=shade+vec3(.27,.251,.197)*row*spots+.048*smoothstep(.1,.24,R.y);
   if(nightView)c=mix(vec3(.088,.137,.184),vec3(.91,.71,.47),spots*(.36+.25*t))+.32*row;
   reflectivity=.72;
 }else if(mat==42){
   // 单车轮圈。着色器裁掉空心部分，轮胎侧方仍有实体厚度。
   vec2 q=uv*2.-1.;float r=length(q);
   if(r>1.)discard;
   if(r<.82){
    if(r>.108&&min(min(abs(q.x),abs(q.y)),abs(abs(q.x)-abs(q.y)))>.012)discard;
    c=vec3(.42,.46,.46);
   }else if(r>.894)c=vec3(.108,.131,.158);
 }else if(mat==43){
   float flutes=(wp.z-wp.x)*.7071/.145;
   c*=.987+.068*strip(flutes,.12)-.063*strip(flutes+.27,.061);
   reflectivity=.83;
 }else if(mat==44){
   // 细叶片在远处不足一个像素时混合为平均颜色，消除摩尔纹。
   float y=uv.y*14.,foot=fwidth(y);
   float line=1.-smoothstep(.088,.169,abs(fract(y)-.13));
   if(foot<.175&&line>.76)discard;
   float low=1.-smoothstep(.135,.59,foot);
   c*=mix(.831,1.-.441*line,low);
   reflectivity=.53;
 }else if(mat==19){
   c*=.65+.61*smoothstep(.15,.59,fract(wp.y*6.88))*(1.-smoothstep(.3,.93,fwidth(wp.y*6.88)));
 }else if(mat==20){
   c*=.99+.08*noise(wp.xy);
 }else if(mat==24){
 vec2 s=vec2(wp.x+wp.z,wp.y);float a=noise(s*vec2(23.,.52)+noise(s*6.)*.33);
 c*=.93+.12*noise(s*24.);c=mix(c,vec3(.68,.39,.22),.55*smoothstep(.64,.85,a));
 }else if(mat==22){
   vec2 g=vec2(wp.x+.76*wp.z,wp.y);
   float seam=(g.x-.95*g.y)*.57+1.35*noise(g*.43)+.18*noise(g*4.9)+.101*noise(g*16.);
   c*=.72+.17*noise(g*64.)+.19*noise(g*17.)+.11*noise(g*3.2)+.12*noise(vec2(seam*3.,g.y*.63));
   c*=.73+.42*noise(g*vec2(1.4,2.6))+.16*noise(g*16.);c*=1.-.22*(1.-smoothstep(.0,.133,abs(noise(vec2(seam,g.y*.21))-.45)));
 }else if(mat==21){
   vec2 g=vec2(wp.x+wp.z,wp.x-wp.z)*.7071;
   vec2 tile=g/vec2(.73,.51);
   c*=.94+.095*noise(floor(tile)*.87);
   c*=1.-max(strip(tile.x,.013),strip(tile.y,.017))*.2;
   c*=1.-.24*strip(g.x/7.3,.018)-.21*strip(g.y/5.1,.022);
   c*=texture(ao,mapUV).rrr;
 }else if(mat==15){
  float terrazzo=noise(wp.xz*48.)*.44+noise(wp.xz*10.4)*.32+noise(wp.xz*2.15)*.24;
  c*=.82+.36*terrazzo+.082*(noise(wp.xz*.31)-.5);
  c*=texture(ao,mapUV).rrr;
 }else if(mat==16){
  float joints=max(strip(wp.x/.58,.012),strip(wp.z/.34,.014));
  c*=.964+.083*noise(floor(wp.xz*vec2(1.724,2.94))*.63);
  c*=1.-.208*joints;c*=texture(ao,mapUV).rrr;
 }else if(mat==27||mat==28){
  vec4 mark=texture(letters,uv);
  if(mark.a<.25)discard;
  coverage=smoothstep(.18,.82,mark.a);
  c=mat==27?(wp.z< -450.?vec3(.927,.91,.835):wp.z>465.&&wp.z<488.?vec3(.98,.808,.497):vec3(.069,.107,.159))+.12*pow(max(0.,dot(reflect(v,n),sun)),42.):(wp.z< -450.?vec3(.051,.075,.1):vec3(.33,.434,.408));
 }else if(mat==29){
  vec2 st=vec2(wp.x+wp.z,wp.y);
  float pat=noise(st*vec2(7.1,3.3))*.37+noise(st*vec2(13.2,6.1))*.17+noise(st*2.6)*.46;
  c*=wp.z>800.?.991+.016*pat:.902+.189*pat;
  if(wp.z>800.){
    vec3 reflected=reflect(v,n);vec2 q=wp.xy*vec2(.52,.82)+reflected.xy*4.5;
    float can=noise(q*2.8)*.48+.32*noise(q*7.4)+.2*noise(q*13.6);
    float sky=smoothstep(.69,2.88,wp.y+reflected.y*.39);
    c=mix(c,mix(vec3(.13,.276,.267),vec3(.875,.959,1.),smoothstep(.234,.732,can)),.009+.058*sky);
  }
  c+=.048*pow(1.-abs(dot(v,n)),3.)+(wp.z>800.?.005:.033)*noise(st*43.);
  if(wp.z<=800.)c=mix(c,vec3(.871,.931,.924),.123*smoothstep(.61,.64,pat));
 }else if(mat==32){
  c*=.926+.097*noise(wp.xz*11.);
 }else if(mat==33){
  c*=.83+.16*noise(wp.xz*.39)+.19*noise(wp.xz*8.4);
  c*=texture(ao,mapUV).rrr;
 }else if(mat==31){
  vec3 r=reflect(v,n);
  float b=smoothstep(-.07,.22,r.y);
  float side=.4+.6*smoothstep(-.2,.65,abs(r.z));
  c=mix(vec3(.085,.167,.221),vec3(.354,.527,.615),b*.76+.24*side);
  c+=.06*noise(r.xz*8.)+.035*noise((r.xz+wp.y)*2.);
  c*=1.-.24*strip((wp.x+wp.z)*.794,.056);
  c+=vec3(.19,.179,.161)*smoothstep(2.1,2.84,wp.y);
  reflectivity=.74;
 }else if(mat==37){
  float d=noise(wp.xz*4.7+vec2(moment*2.2,wp.y*.72));
  c=albedo*(.751+.247*d);
  reflectivity=.644;
 }else if(mat==38){
  float t=noise(wp.xz*.098)*.51+noise(wp.xz*.737)*.327+noise(wp.xz*4.61)*.163;
  c*=mix(vec3(.811,.824,.794),vec3(1.18,1.145,1.082),t);
  c*=.754+.246*texture(ao,mapUV).r;
  c*=1.+(noise(wp.xz*19.)-.5)*.137*(1.-smoothstep(5.,47.,dist));
  c*=.91+.16*L;
  if(wp.x<300.){
   // 北坡向阳面、坡脊和微凹处的草色有别，亮度跟随真实法线。
   vec2 q=wp.xz+vec2(2.3*noise(wp.xz*.116),1.25*noise(wp.zx*.158));
   float colour=noise(q*vec2(.144,.44))*.64+.36*noise(q*vec2(.34,1.14));
   float pitch=clamp(dot(n,vec3(-.25,0.,.87)),-.21,.21);
   c*=clamp(.951+pitch*1.667+.318*(colour-.46),.62,1.223);
   c=mix(c,c*vec3(.78,.851,.868),smoothstep(1.79,3.149,wp.y));
   float blades=noise(q*vec2(8.,27.));
   c*=1.+(blades-.5)*.41*(1.-smoothstep(9.,54.,dist));
  }
  // 在山麓使用同一份平地颜色和遮蔽值，衔接到自然起伏的草色。
  if(wp.y<.418){
   vec3 edge=flatGrass(texture(ground,mapUV).rgb*texture(ao,mapUV).rrr);
   c=mix(edge,c,smoothstep(.019,.41,wp.y));
  }
 }else if(mat==36){
  vec2 l=wp.xz+moment*vec2(.036,-.064);
  vec3 wn=normalize(vec3((noise(l*vec2(1.6,4.))-.5)*.114,1.,(noise(l*vec2(2.,8.))-.5)*.098));
  vec3 vr=reflect(v,wn);
  float f=pow(1.-abs(v.y),3.);
  c=mix(vec3(.138,.36,.347),sky(vr),.13+f*.45);
  c*=.68+.32*L;
  c+=vec3(1.,.9,.72)*.73*pow(max(0.,dot(vr,sun)),144.);
  reflectivity=.61;
 }else if(mat==0&&albedo.g>albedo.r*1.06&&albedo.g>albedo.b*1.23&&wp.y<2.9){
  vec2 l=wp.xz+wp.y*vec2(.23,-1.);
  float body=noise(l*1.54)*.49+noise(l*4.36)*.51;
  float bud=(noise(l*14.2)-.5)*(1.-smoothstep(24.,95.,dist));
  c*=vec3(.74+.51*body+.45*bud,.813+.384*body+.36*bud,.82+.27*body+.22*bud);
  c*=.769+.248*smoothstep(.11,.96,wp.y);
 }else if(mat==30){
  c*=.981+.041*noise(vec2(wp.x+wp.z,wp.y)*5.);
 }else if(mat==9){
  c*=.94+.09*noise(wp.xz*1.6);
  c=mix(c,vec3(.68,.706,.714),max(strip(uv.x/1.06,.027),strip(uv.y/2.06,.015))*.7);
 }else{
  vec2 tile=vec2(wp.x+wp.z,wp.y);
  if(abs(n.y)<.5)c*=1.-.057*max(strip(tile.x/2.6,.007),strip(tile.y/1.15,.012));
  c*=.973+.05*noise((wp.xz+wp.y)*3.);
  c*=.975+.043*noise(tile*vec2(.33,.06));
  if(mat==13){
   vec2 grid=vec2(wp.x+wp.z,wp.y);
   c*=1.-.17*max(strip(grid.x/1.18,.014),strip(grid.y/1.18,.014));
   c*=1.-.052*max(strip(grid.x/.075,.038),strip(grid.y/.075,.038));
  }
  if(abs(n.y)<.48)c*=1.-.052*strip(tile.x/3.04,.014);
 }
 if(nightView&&mat!=8){
  vec3 pool=texture(lightPools,mapUV).rgb;
  vec3 dim=c*(vec3(.22,.305,.47)+vec3(.083,.111,.137)*max(0.,dot(n,vec3(.38,.88,.28))));
  dim+=.79*pool*c*exp(-.125*max(0.,wp.y));
  if(mat==41)dim=c;else if(mat==43)dim=c*vec3(.42,.391,.344);else if(mat==20){dim=albedo*vec3(1.15,.98,.78);}else if((mat>=1&&mat<=4)||mat==18){
   vec2 g=(mat==18?vec2((wp.x+wp.z)/3.7,(wp.y-.65)/4.04):mat==1?uv/vec2(1.6,3.8):uv);
   float bar=mat==1?.031:mat==3?.145:mat==4?.043:.093;
   float pane=(1.-max(strip(g.x,bar),strip(g.y,mat==1?.029:mat==3?.21:.16)));
   // 同一开间用同色光源，窗框、帘影和反光在室内光的基础上做细微变化。
   vec2 along=vec2(n.z,-n.x);
   float wall=floor(dot(n.xz,wp.xz)*.79+.42);
   float room=floor((dot(wp.xz,along)+wall*.45)/(mat==1?8.4:6.8));
   float level=mat==1?floor(wp.y/4.7):floor(g.y);
   vec2 key=vec2(room+17.*level,level+wall*.314);
   vec3 rr=fract(sin(vec3(dot(key,vec2(9.73,43.613)),dot(key,vec2(18.42,7.29)),dot(key,vec2(3.14,17.73))))*3259.37);
   float circuit=fract(sin(43.715*level+7.543*wall)*1658.3);
   float on=smoothstep(.33,.57,rr.x*.74+.26*circuit);
   float tint=smoothstep(.11,.8,.37*rr.y+.52*circuit+.13);
   vec3 inner=mix(vec3(.73,.838,.90),vec3(1.,.698,.353),tint);
   float slats=1.-.26*strip(g.x*3.,.038);
   float curtain=1.-.34*smoothstep(.41,.46,abs(fract(g.x)-.5))-.18*step(rr.z,.3);
   float glow=on*(.53+.38*rr.z)*(.78+.22*fract(g.y))*slats*curtain;
   dim=mix(dim,vec3(.036,.094,.157)+inner*glow,mat==18?.92:pane);
  }else if(mat==7||mat==38||mat==32||mat==33||mat==15||mat==16||mat==21){
   dim+=pool*vec3(.26,.18,.11);
  }else if(mat==6){
   if(uv.x>.6&&uv.y<.35){if(texture(letters,uv).a<.26)discard;dim=vec3(1.,.74,.275);}
   else dim=c*vec3(1.12,1.,.9);
  }else if(mat==10){
   dim=albedo.r<.25?mix(vec3(.03,.16,.34),vec3(.93,.96,1.),smoothstep(.36,.82,c.r)):max(c*1.07,vec3(.51,.78,1.));
   if(c.r>c.b+.1)dim=vec3(1.,.51,.35);
   if(albedo.r>.45&&albedo.r<.6)dim=c*.9+.04;
   }else if(mat==22&&abs(wp.x-456.)<6.&&abs(wp.z-657.4)<3.){dim=c*vec3(.76,.698,.66)+.046;
   }else if(mat==13){dim=c*vec3(.234,.296,.4)+.15*pool;
  }else if(mat==14){dim=vec3(.65,.79,.87);
  }else if(mat==11){
   dim=vec3(1.25,1.08,.71);
  }else if(mat==0&&abs(n.y)<.65){
   float spot=pow(.51+.49*cos((wp.x+wp.z)*.52),4.)*exp(-.068*wp.y);
   dim+=c*vec3(.51,.314,.14)*spot;
   if(abs(wp.x-218.)<6.&&abs(wp.z+17.)<6.)dim+=c*vec3(.41,.42,.42);
   if(abs(wp.x-660.)<82.&&abs(wp.z-311.)<43.)dim+=c*vec3(.32,.253,.184)*(.48+.52*cos(wp.x*.324));
  }
  if(mat==37)dim=vec3(.3,.467,.548)*(.79+.426*noise(wp.xz*7.1+moment*.43));
  if(mat==31)dim=vec3(.727,.586,.394)*(.66+.305*noise(wp.xz*.95))*(.73+.23*smoothstep(1.15,2.49,wp.y));
  if(mat==29){
   float beam=.52+.42*exp(-.63*wp.y)*(.5+.5*cos((abs(n.x)>.5?wp.z+488.:wp.x-631.2)*1.412));
   dim=c*vec3(1.04,1.04,1.)*(beam+.13);
  }else if(mat==27)dim=c*.69;
  else if(mat==28)dim=c*.64;
  else if(mat==30)dim=c*vec3(.568,.547,.496)*(.925+.075*cos(wp.x*1.3));
  if(mat!=39)c=dim;
 }else if(mat!=8&&mat!=39){
  ambient*=mix(.74,1.,smoothstep(-.4,4.,wp.y)+float(mat==7||mat==38||mat==32||mat==33||mat==15||mat==16||mat==21)*.89);
  vec3 lighting=vec3(.565,.641,.729)*(.86+.14*n.y)+L*direct*vec3(.749,.627,.427);
  lighting=mix(lighting,vec3(.457,.48,.58)*(.92+.08*n.y)+L*(.24+direct)*vec3(.84,.426,.16),evening);if(mat==20)lighting=vec3(1.);if(mat==10)lighting=max(lighting,vec3(1.02));
  if(mat==0&&wp.x>1041.&&wp.x<1189.&&wp.z< -208.&&wp.z> -349.)lighting=max(lighting,vec3(.75,.779,.82));
  if(mat==0 && abs(wp.x-313.)<3. && abs(wp.z-526.5)<3. && wp.y>1.)lighting=max(lighting,vec3(.83,.837,.826)*(.91+.09*max(n.x,0.)));
  if(mat==22&&abs(wp.x-456.)<6.&&abs(wp.z-657.4)<3.)lighting=max(lighting,vec3(.903,.898,.886));
  if(mat==29)lighting=max(lighting,vec3(.854,.905,.955)*(.81+.19*L));if(mat==30)lighting=max(lighting,vec3(.7,.731,.768));if(mat==26)lighting=vec3(.848,.898,.926)*(.821+.179*smoothstep(.25,1.4,wp.y))*(.95+.05*abs(n.z));
  if(mat==14)lighting=max(lighting,vec3(.91,.935,.975));
  if(mat==6&&uv.x>.6&&uv.y<.36){if(texture(letters,uv).a<.35)discard;c=vec3(.987,.813,.473)+.091*sin(2.68*wp.y+wp.x)+.114*pow(max(0.,dot(reflect(v,n),sun)),12.);}
  c*=mix(lighting*ambient,vec3(1.04),reflectivity);if(mat!=7&&mat!=38&&mat!=32&&mat!=33&&mat!=10&&mat!=5&&mat!=15&&mat!=16&&mat!=21)c*=.74+.26*smoothstep(0.,1.29,wp.y);
 }
 if(mat!=39&&mat!=10&&mat!=11&&mat!=20&&mat!=12&&mat!=8&&mat!=5&&mat!=6){
   float floorMask=1.-smoothstep(.0,2.,wp.y);
   c*=mix(1.,.74+.26*texture(ao,mapUV).r,floorMask);
   if(mat==7||mat==38||mat==21||mat==15||mat==16)c*=mix(.89,1.,L);
 }
 float atmospheric=dist*mix(.00091,.000173,smoothstep(20.,1100.,abs(eye.y)));
 float haze=1.-exp(-pow(atmospheric*mix(1.,.51,smoothstep(1520.,3050.,abs(eye.y))),1.92));
 haze+=.011;
 float outside=max(max(-wp.x,wp.x-1255.),max(-545.-wp.z,wp.z-883.));
 vec2 margin=abs(mapUV-.5);
 float bound=max(margin.x,margin.y)+.043*min(margin.x,margin.y)+.024*(noise(wp.xz*.0035)-.29);
 float peripheral=max(smoothstep(580.,1690.,outside)*smoothstep(100.,890.,eye.y),smoothstep(.404,.49,bound));
 haze=mix(haze,1.,smoothstep(.426,.489,bound));
 haze=mix(haze,.96,peripheral*.96);
 vec3 mist=mix(vec3(.874,.916,.951),vec3(.96,.938,.89),pow(max(0.,dot(v,sun)),3.));
 if(mat==0&&abs(wp.x-1084.)<1.25&&abs(wp.z-526.5)<3.22&&wp.y>.21&&albedo.r>.74&&albedo.b<.66){
   float rim=pow(1.-abs(clamp(dot(v,n),-1.,1.)),3.);
   c+=vec3(1.,.781,.345)*(.105+.146*rim+.25*pow(abs(dot(reflect(v,n),normalize(vec3(.18,.93,.32)))),5.));
 }
 if(nightView && mat==0 && abs(wp.x-313.)<3. && abs(wp.z-526.5)<3.)c=max(c,albedo*vec3(.59,.484,.33)*(.69+.22*max(n.x,0.)));
 if(nightView){mist=vec3(.169,.249,.378);c=max(vec3(.005,.011,.032),c*1.11-.007);}
 else {mist=mix(mist,vec3(1.,.715,.458),evening);c=(c-.43)*1.092+.414;} c=mix(c,mist,min(.998,haze));
 frag=vec4(c,coverage);
}`;
function program(vs,fsrc){
 let prog=gl.createProgram();
 for(let [type,text] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fsrc]]){
 let sh=gl.createShader(type);gl.shaderSource(sh,common+text);gl.compileShader(sh);
 if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
 gl.attachShader(prog,sh);gl.deleteShader(sh)
 }
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
 const loc={};return {use(){gl.useProgram(prog)},set(k,v){
 if(!(k in loc))loc[k]=gl.getUniformLocation(prog,k);
 if(loc[k]!=null){if(k==='nearZ'||k==='moment'||k==='evening')gl.uniform1f(loc[k],v);else if(typeof v==='number')gl.uniform1i(loc[k],v);else if(v.length===2)gl.uniform2fv(loc[k],v);else gl.uniform3fv(loc[k],v)}
 }}
}
let solid=program(geo,inputs+fs);
let shadow=program('#define SHADOW\n'+geo,inputs+'void main(){if(mat==5&&texture(trees,uv).a<.53)discard;if(mat==10||mat==27||mat==28)discard;}');
let skyProg=program(`
out vec2 xy;
void main(){xy=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2))*2.-1.;gl_Position=vec4(xy,1.,1.);}
`,'in vec2 xy;'+fs.slice(0,fs.indexOf('float lit'))+'void main(){frag=vec4(sky(normalize(xy.x*rightV/proj.x+xy.y*upV/proj.y-backV)),1.);}');
const TX=gl.TEXTURE_2D,FB=gl.FRAMEBUFFER,DEPTH=gl.DEPTH_COMPONENT24;
const texKeys=['ground','ao','trees','letters','noiseMap','light','reflection','lightPools','signAtlas','metalMap'];
function texture(i,source,mip=true){
 let t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(TX,t);
 gl.texParameteri(TX,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);
 gl.texParameteri(TX,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 for(let ax of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(TX,ax,i===4?gl.REPEAT:gl.CLAMP_TO_EDGE);
 if(source){gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i===2||i===8);gl.texImage2D(TX,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);if(mip)gl.generateMipmap(TX);const an=gl.getExtension("EXT_texture_filter_anisotropic");if(an&&[0,2,3,8].includes(i))gl.texParameterf(TX,an.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}
 for(let p of [solid,skyProg,shadow]){p.use();p.set(texKeys[i],i)}
 return t
}
// 贴近门柱时，临时收起架空的三院共用导览牌，离开后随总开关恢复。
function showShared(eye){return boards&&Math.hypot(eye[0]-981,eye[2]-263,eye[1]-5)>31}
let moment=0,evening=0;let boards=false,board1C,boardStart,boardEnd,count,haloEnd,geoEnd,waterStart,mirrorFB,mirrorTex,depthRef,refWidth=0,refHeight=0;
function checkFB(){if(gl.checkFramebufferStatus(FB)!==gl.FRAMEBUFFER_COMPLETE)throw Error('显卡未能创建渲染缓冲。')}
function prepare(){
 pedestrians();geoEnd=ptr/12;partitionModel();
 function plane(y,c,m){let a=-4850,b=5770;face([a,y,b],[b,y,b],[b,y,a],[a,y,a],c,m)}
 plane(0,0x92a568,7);waterStart=ptr/12;plane(-.24,0xffffff,8);
 count=ptr/12;glowGeometry();haloEnd=ptr/12;boardStart=haloEnd;guideGeometry();boardEnd=ptr/12;buildNear();
 if(location.hash==='#verify')window.inspectMesh=fn=>fn(window.campusAudit(),meshSamples,wet);
 const meshSamples=location.hash==='#verify'?buf.subarray(0,ptr):null;
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,ptr),gl.STATIC_DRAW);buf=null;
 [3,3,3,1,2].forEach((size,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,size,gl.FLOAT,false,48,[0,12,24,36,40][i])});
 texture(0,land.canvas);texture(1,shades.canvas);texture(2,makeTrees());texture(3,paint.canvas);texture(7,pools.canvas);texture(8,atlas.canvas);pools.canvas.width=atlas.canvas.width=1;
 land.canvas.width=shades.canvas.width=1;reliefPrint();
 const noise=canvas(256),im=noise.createImageData(256,256);for(let i=0;i<im.data.length;i+=4){im.data[i]=255*rnd();im.data[i+3]=255}noise.putImageData(im,0,0);texture(4,noise.canvas);
 let size=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),4096);
 let t=texture(5,null,false);gl.texImage2D(TX,0,DEPTH,size,size,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
 gl.texParameteri(TX,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(TX,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
 let f=gl.createFramebuffer();gl.bindFramebuffer(FB,f);gl.framebufferTexture2D(FB,gl.DEPTH_ATTACHMENT,TX,t,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);checkFB();
 gl.viewport(0,0,size,size);gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);shadow.use();gl.drawArrays(gl.TRIANGLES,0,geoEnd);
 gl.bindFramebuffer(FB,null);gl.deleteFramebuffer(f);
 mirrorFB=gl.createFramebuffer();mirrorTex=texture(6,null,false);depthRef=gl.createRenderbuffer();
}
function resizeReflection(w,h){
 gl.activeTexture(gl.TEXTURE6);gl.bindTexture(TX,mirrorTex);gl.bindFramebuffer(FB,mirrorFB);
 if(refWidth===w&&refHeight===h)return;
 refWidth=w;refHeight=h;
 gl.texImage2D(TX,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.framebufferTexture2D(FB,gl.COLOR_ATTACHMENT0,TX,mirrorTex,0);
 gl.bindRenderbuffer(gl.RENDERBUFFER,depthRef);gl.renderbufferStorage(gl.RENDERBUFFER,DEPTH,w,h);
 gl.framebufferRenderbuffer(FB,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depthRef);checkFB()
}
function draw(view,moving=false){
 let width=screen.width,height=screen.height;
 const {eye,right,up,back,proj}=basis(view);
 function render(isMirror,w,h,accurate){
 gl.viewport(0,0,w,h);gl.clear(gl.DEPTH_BUFFER_BIT);
 gl.disable(gl.DEPTH_TEST);
 const reflect=p=>isMirror?[p[0],-p[1],p[2]]:p;
 for(let pr of [skyProg,solid]){
 pr.use();pr.set('moment',moment);pr.set('evening',evening);pr.set('nightView',+night);pr.set('rightV',reflect(right));pr.set('upV',reflect(up));pr.set('backV',reflect(back));pr.set('proj',proj);
 if(pr===skyProg){gl.drawArrays(gl.TRIANGLES,0,3);continue}
 pr.set('nearZ',Math.max(.36,eye[1]*.024));
 pr.set('eye',isMirror?plus(reflect(eye),[0,-.48,0]):eye);pr.set('mirror',+isMirror);pr.set('reflectOn',+accurate);pr.set('dims',[w,h]);
 gl.enable(gl.DEPTH_TEST);if(!isMirror)gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);drawParts(eye,right,up,back,proj,isMirror);
 if(boards)gl.drawArrays(gl.TRIANGLES,boardStart,(showShared(eye)?boardEnd:board1C)-boardStart);
 if(!isMirror&&eye[1]<380)for(const [x,z,r,start,n] of nearCells)if((x-eye[0])**2+(z-eye[2])**2+eye[1]**2<(r+(quality===2?98:187))**2)gl.drawArrays(gl.TRIANGLES,start,n);
 if(!isMirror)gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
 if(night){gl.depthMask(false);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.drawArrays(gl.TRIANGLES,count,haloEnd-count);gl.disable(gl.BLEND);gl.depthMask(true)}
 }
 }
 const accurate=quality!==2&&(!moving||quality===1)&&eye[1]<650;
 if(accurate||!refWidth){
 let f=quality===1?.72:.52;resizeReflection(Math.max(1,width*f|0),Math.max(1,height*f|0));
 gl.bindTexture(TX,null);if(accurate)render(true,refWidth,refHeight,false);
 gl.bindFramebuffer(FB,null);gl.bindTexture(TX,mirrorTex)
 }
 render(false,width,height,accurate)
}
