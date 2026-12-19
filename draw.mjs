var le=[433,421,433,433,412,434,433,375],ze=[0,13,-11,-14,-2,-7,12,0],Fe=[0,9,0,0,26,0,10,0];function we(t,a,c){let e=ze[a]*t.scaleX/443,o=Fe[a]*t.scaleZ/443,T=Math.cos(t.angle),l=Math.sin(t.angle);c.x=t.x+T*e-l*o,c.z=t.z+l*e+T*o}var B=.0026823529411764704,he=[null,["walker",1,443,278.9,89.2,B],["walker",2,443,282.4,98.1,B],["walker",3,443,286.6,95.4,B],["walker",4,443,290.4,97.8,B],["walker",5,443,289.3,99.5,B],["walker",6,443,284.3,90.4,B]],Le=[null,["steps-a",0,512,357,110.1,.00234],["steps-a",1,512,335.3,109.4,.002344],["steps-b",0,627,415,131.3,.001935],["steps-b",2,627,418.5,124.3,.00198],["steps-a",4,512,335.1,109.9,.002365],["steps-b",1,627,389.3,130.9,.00196]],Xe=[null,[-44,28,.08,9,25,-.78],[-22,40,-.13,-3,33,-.83],[7,19,-.92,-41,28,.78],[6,22,-.89,-41,29,.82],[-8,33,0,0,0,0],[-41,35,.76,8,22,-1.3]],Ee=2*Math.PI;function Te(t,a,c,e,o=null){let T=o?.running,l=(T?o.steps:t.steps)/86,i=l-Math.floor(l),s=T?o.index:Math.floor(l*6);T&&(c=1+(1+Math.floor(s/2))%6);let n=(s&1)!==0,P=(n?Le:he)[c],[h,_,y,U,R,d]=P,b=Ee*(i-.7),f=.906+.0105*Math.cos(b),L=T?0:Math.sin(Math.PI*Math.min(1,t.land/.15)),D=.1715-.008*Math.sin(Ee*i),u=t.dir,k=T?o.angle:a.angle,A=Math.cos(k),S=Math.sin(k);e.angle=k,e.frame=c;let z=u*(y*.5-U)*d,C=(R-y*.5)*d;return e.x=t.x*.01+u*(D+.034*L)+A*z-S*C,e.z=5.1-t.y*.01+f-.006*L+S*z+A*C,e.width=u*y*d,e.height=y*d,e.atlas=h,e.pitch=y,e.tile=_,e.cols=h==="walker"?4:h==="steps-a"?3:2,n&&(e.hands=Xe[c],e.eyeX=U,e.eyeY=R,e.guideX=443*(c%4)+he[c][3],e.guideY=443*(c>>2)+he[c][4]),P}var J=[[384.2,124.3,473,.00244],[333.8,103.6,485,.00236],[314.5,99.2,386,.00236],[354.1,106.3,455,.00237],[358.3,111.4,469,.00239],[346.6,145.6,462,.00242],[291.8,81.2,340,.002752941176470588]],Q=t=>(t=Math.min(1,Math.max(0,t)),t*t*(3-2*t));function ye(){let t=-1/0,a=-1/0,c=!1;return function(o,T,l,i=null){if((o.t<a||o.id>=0)&&(t=-1/0,c=!1),o.id<0&&o.vy<0&&(!c||o.t!==a&&T.some(u=>u.type==="Jump"))){let u=T.find(A=>A.type==="Jump"),k=u?Math.max(0,(u.y-o.y)/(o.vy<-350?610:330)):0;t=o.t-Math.min(.1,k)}if(c=o.id<0&&o.vy<0,a=o.t,o.ride>0||o.done)return!1;let s,n,P,h=0,_=Math.min(1,Math.abs(o.vx)/239);if(o.id<0){let u=o.t-t;u<.22&&o.vy<0?s=u<.05?0:u<.124?1:2:t===-1/0||o.vy>=185?s=3:s=o.vy>=65?2:6;let A=Q(u/.12),S=Q((u-.095)/.135),z=Q((o.vy-70)/415);n=.859+.051*A-.02*S-.033*z,P=.166+.023*_+.03*S-.023*z,h=-.045*o.dir*Math.max(-1,Math.min(1,o.vy/645))*A}else if(i?!i.running&&i.elapsed<.15:o.land>1/120+1e-7){let u=i?.elapsed??.15-o.land+.008333333333333333;s=u<.049?4:u<(i?.1-1e-7:.101)?5:0,n=(J[s][2]-J[s][1])*J[s][3];let k=Q((u-.072)/.078);P=.196+.018*Math.sin(Math.PI*u/.15)-(.064-.044*_)*k,i&&(P-=.011*_*k)}else return!1;let[y,U,,R]=J[s],d=s===6?443:512,b=o.dir*(d*.5-y)*R,f=(U-d*.5)*R,L=Math.cos(h),D=Math.sin(h);return l.x=o.x*.01+o.dir*P+L*b-D*f,l.z=5.1-o.y*.01+n+D*b+L*f,l.width=o.dir*d*R,l.height=d*R,l.angle=h,l.atlas=s===6?"walker":"leap",l.tile=s===6?7:s,l.cols=s===6?4:3,l.pitch=d,!0}}var ke=14.333333333333334;function Me(){let t=-1/0,a=null,c=0,e=null,o=0,T=!1,l=!1,i={};return function(n,P){let h=n.t<t||n.ride>0||n.done||P.some(b=>b.type==="Restore");t=n.t;let _=n.id<0,y=!_&&!h&&(T||P.some(b=>b.type==="Land"));if(T=_,(h||_||y)&&(a=null,e=null,l=!1),h||_)return null;if(y&&n.land>0&&(a=n.steps,c=n.t),a!==null){let b=Math.max(0,n.steps-a);if(!b&&Math.abs(n.vx)<=8)return n.land<=1/120+1e-7&&(a=null),null;let f=n.t-c+Math.min(.05,b/478);if(f<.15-1e-7&&n.land>1e-7)return i.elapsed=f,i.step=!1,i.running=!1,i;a=null,l=!0,n.run>0&&Math.abs(n.vx)>8&&(e=n.steps-ke,o=0)}if(n.run<=0&&(e=null),e===null)return!l||n.land<=1/120+1e-7?null:(i.running=!1,i.elapsed=.15,i.step=!1,i);let U=n.steps-e,R=Math.floor(U/ke+1e-9),d=Math.floor(R/6);return i.running=!0,i.step=d>o,o=d,i.steps=U,i.index=R,i.angle=n.dir*.013*Math.sin(Math.PI*2*(U/86)),i}}var $=`#version 300 es
precision highp float;
uniform vec3 eye,focus,sun,lightX,lightY,spark;
uniform vec4 grade;
uniform vec4 at;
uniform vec3 size3;
uniform vec2 rot;
vec3 lampSpace(vec3 p){
 vec3 q=p-focus;
 return vec3(dot(q,lightX)/10.,dot(q,lightY)/10.,-dot(q,sun)/18.);
}
`,Pe=`
layout(location=0)in vec3 pos;
layout(location=1)in vec3 normal;
layout(location=2)in vec4 pigment;
vec3 turn(vec3 p){return vec3(dot(p.xz,vec2(rot.x,-rot.y)),p.y,dot(p.xz,rot.yx));}
vec3 world(){return turn(pos*size3)+at.xyz;}
`,De=$+Pe+"void main(){gl_Position=vec4(lampSpace(world()),1.);}",Se=$+"void main(){}",Ie=$+Pe+`
uniform vec3 inkWindow;
out vec3 N,P;
out vec2 uv;
out vec4 color;
void main(){
 P=world();N=turn(normal/size3);
 color=vec4(pow(pigment.rgb,vec3(2.2)),pigment.a);
 vec3 q=P-eye;
 float z=dot(q.yz,vec2(.995037,-.0995037));
 gl_Position=vec4(q.x*2.198,dot(q.yz,vec2(.0995037,.995037))*3.9076,z*1.001-.16,z);
 // Keep the ink exactly on the hand-painted stage's one-way contact lines.
 if(inkWindow.z>0.)gl_Position=vec4(((P.xz-focus.xz)*inkWindow.z-inkWindow.xy)/vec2(1.6,1.2),0.,1.);
 uv=vec2(pos.x+.5,at.w==3.?(1.-pos.z)*.615:.5-pos.z);
}`,Ne=$+`
uniform highp sampler2DShadow depthTex;
uniform sampler2D art;
uniform sampler2D guide;
uniform vec4 anchor;
uniform vec3 palms[2];
uniform vec4 cell; // atlas origin, boot cutoff and pitch, in source pixels
uniform vec2 pixel;
uniform vec2 cropOrigin;
uniform float delta;
in vec3 N,P;in vec2 uv;in vec4 color;
out vec4 frag;
float hash(vec2 x){
 vec3 k=fract(x.xyx*.1031);k+=dot(k,k.yzx+33.33);return fract((k.x+k.y)*k.z);
}
// Correct only the six extra drawings, before scene lighting. The source
// drawing is a colour and edge reference. No time averaging of moving limbs.
vec4 proofInk(vec4 ink){
 vec2 q=(cell.w*uv-anchor.xy)*(100.*abs(size3.x)/cell.w); // cm from eye
 vec2 src=(anchor.zw+q*(425./114.))/vec2(textureSize(guide,0));
 vec4 original=texture(guide,src);
 vec3 paper=original.rgb/max(original.a,.001);
 vec3 paint=pow(clamp(ink.rgb/max(ink.a,.001),0.,1.),vec3(1.087,1.108,1.107));
 // Match the value of the fabric, the more reflective scarf and the boots
 // separately. Use soft falloffs so the adjustments don't form visible bands.
 float coat=smoothstep(6.,14.,q.y);
 float gold=smoothstep(.50,.63,paint.g/max(paint.r,.001))*(1.-smoothstep(18.,28.,q.y));
 float boot=smoothstep(49.,61.,q.y);
 vec3 tint=mix(vec3(.977,.970,.955),mix(vec3(.973,.950,.924),vec3(.947,.930,.868),gold),coat);
 // The turned-up hem is in shade between the lit coat and the boots.
 tint=mix(tint,vec3(1.055,1.046,1.02),smoothstep(39.,48.,q.y));
 paint*=mix(tint,vec3(.880,.871,.832),boot);
 // Additional dark locks against the bright sky were pulsing each time
 // the atlas changed. Only trim excess coverage on the trailing hair.
 float edge=mix(5.,11.,smoothstep(-39.,-30.,q.x));
 float hair=(1.-smoothstep(-14.,-8.,q.x))*(1.-smoothstep(edge-.6,edge+.6,q.y));
 // In the narrow gap above the scarf, a gold stroke on the reference
 // must not preserve a detached dark fleck from the longer locks.
 float gap=smoothstep(5.5,8.,q.y)*(1.-smoothstep(-27.,-22.,q.x));
 float silk=smoothstep(.53,.76,paint.r)*smoothstep(.27,.45,paint.g);
 float alpha=min(ink.a,mix(1.,original.a,hair*mix(1.,1.-silk,gap)));
 alpha*=1.-gap*hair*(1.-silk)*smoothstep(.54,.78,paper.r);
 // Limit local exposure differences in the hair and collar. Retain the
 // brush texture, leave the moving hands and feet out of the comparison.
 float head=smoothstep(-42.,-35.,q.x)*(1.-smoothstep(9.,16.,q.y));
 float cloth=smoothstep(-38.,-26.,q.x)*(1.-smoothstep(-10.,-3.,q.x))*(1.-smoothstep(43.,54.,q.y));
 float stable=max(head,(.6+.15*(1.-smoothstep(18.,24.,q.y)))*cloth)*smoothstep(.70,.98,original.a);
 // The palm may cross the satchel. Its value must come from the moving
 // skin, not the leather beneath that position in the reference pose.
 if(q.y>9. && q.y<50.){
    vec2 radius=vec2(distance(q,palms[0].xy),distance(q,palms[1].xy));
    float skin=smoothstep(.36,.57,paint.g/max(.001,paint.r))*smoothstep(.40,.62,paint.r);
    vec2 hand=(1.-smoothstep(vec2(3.6),vec2(8.),radius))*skin;
    stable*=1.-max(hand.x,hand.y);
    float shade=dot(hand,vec2(palms[0].z,palms[1].z));
    paint*=1.+vec3(.047,.094,.10)*max(-shade,0.)-vec3(.23,.39,.45)*max(shade,0.);
 }
 vec3 lum=vec3(.2126,.7152,.0722);
 float value=dot(paint,lum);
 float offset=dot(paper,lum)-value;
 paint*=1.+stable*clamp(offset,-.20,.20)/max(value,.24);
 // A one-sided alpha cap can only remove hair. Match coverage both ways
 // on the wispy contour, including the crown, without softening the rest.
 float lower=mix(3.,9.1,smoothstep(-35.,-24.,q.x));
 float crown=smoothstep(-41.,-34.,q.x)*(1.-smoothstep(1.,6.,q.x))*
             (1.-smoothstep(lower-1.,lower,q.y))*(1.-smoothstep(-6.,-1.,q.y)*smoothstep(-16.,-10.,q.x));
 // Keep the free end of the scarf out of the hair reference.
 float amber=smoothstep(2.,5.,q.y)*(1.-smoothstep(-28.,-21.,q.x))*smoothstep(.50,.74,paper.r);
 float fringe=crown*(1.-amber)*(1.-smoothstep(.84,1.,min(original.a,ink.a)));
 alpha=mix(alpha,original.a,fringe);
 paint=mix(paint,paper,fringe*smoothstep(.01,.14,original.a));
 // Limit the largest light/dark outliers in the opaque curls only.
 float locks=crown*smoothstep(.9,1.,min(original.a,ink.a))*(1.-amber);
 paint+=locks*clamp(dot(paper-paint,lum),-.10,.10);
 return vec4(clamp(paint,0.,1.)*alpha,alpha);
}
void main(){
 vec2 screen=(gl_FragCoord.xy+cropOrigin)*pixel;screen.y=1.-screen.y;
 vec3 col=color.rgb,dir=normalize(P-eye);
 float dusk=grade.x,forest=grade.y,t=grade.z;
 float opacity=1.;
 if(at.w>3.5){
    vec2 source=uv;
    if(at.w!=5.){
       // The atlas has a padded right and bottom edge. Keep the 443 px stride.
       source=(cell.xy+cell.w*uv)/vec2(textureSize(art,0));
    }
    vec4 ink=texture(art,source);
    if(at.w==6.||at.w==7.)ink=proofInk(ink);
    if((at.w==4.&&uv.y*443.>cell.z)||ink.a<.12)discard;
    // The colour layer is premultiplied through mip generation to avoid dark
    // outlines. Shade the illustration itself, then blend in display space.
    opacity=smoothstep(.12,.92,ink.a);
    col=pow(clamp(ink.rgb/ink.a,0.,1.),vec3(2.2));
    // Match the supplementary jump paintings to the old airborne key.
    if(at.w==8.)col=pow(col,vec3(1.094,1.135,1.142))*vec3(.99,.954,.925);
    float lamp=1.-smoothstep(.14,1.35,length(spark-P));
    col*=mix(vec3(1.16,1.12,1.08),vec3(1.32,.91,.82),dusk)*(1.-forest*.14);
    col+=lamp*vec3(1.,.6,.19)*(.04+.32*col);
 }else if(at.w>.5){
    vec4 layer=texture(art,uv);
    if(layer.a<.39)discard;
    col=pow(layer.rgb,vec3(2.2));
    if(at.w==1.){
      vec3 late=col*vec3(1,.57,.74)+vec3(.084,.035,.118);
      late=mix(late,vec3(1,.6,.29),.44*smoothstep(.07,.89,screen.y));
      col=mix(col,late,dusk);
      float dist=length((screen-vec2(.57,.405))*vec2(1.7778,1));
      col+=dusk*vec3(1,.59,.21)*(exp(-dist*9.)+1.35*(1.-smoothstep(.048,.049,dist)));
      col*=1.-forest*vec3(.56,.29,.25);
    }else{
      col*=mix(vec3(.99,1,.97),vec3(1,.56,.55),dusk);
      if(at.w==2.)col=mix(col,mix(vec3(.54,.84,.88),vec3(.9,.52,.46),dusk),.47);
      else col*=1.-forest*.21;
    }
 }else{
    vec3 n=normalize(N);if(dot(n,dir)>0.)n=-n;
    vec3 sh=lampSpace(P+n*.009)*.5+.5;sh.z-=.00055;
    vec2 xy=vec2(delta,delta),zw=vec2(-delta,delta);
    float shadow=.25*(texture(depthTex,sh+vec3(xy,0))+texture(depthTex,sh-vec3(xy,0))
                    +texture(depthTex,sh+vec3(zw,0))+texture(depthTex,sh-vec3(zw,0)));
    float diff=clamp(.08+dot(n,sun)*.92,0.,1.);
    vec3 warm=mix(vec3(1,.86,.57),vec3(1,.52,.28),dusk);
    vec3 light=mix(vec3(.33,.27,.31),vec3(.49,.70,.80),n.z*.5+.5)*(.87-forest*.12);
    light+=warm*shadow*diff*1.41;
    float rim=pow(1.-clamp(dot(-dir,n),0.,1.),3.2)*(.25+.75*max(0.,dot(n,vec3(-.5,0,.83))));
    float shine=pow(max(0.,dot(n,normalize(sun-dir))),24.)*shadow;
    vec3 v=spark-P;
    float fall=max(0.,1.-length(v)/1.42);
    float lamp=fall*fall*(.2+.8*max(0.,dot(normalize(v),n)));
    light+=lamp*vec3(2.26,1.52,.35);
    col=col*light*(.98+.04*hash(floor(P.xz*74.)))+warm*(.29*rim+.139*shine)+color.a*col*1.95;
    col+=vec3(1,.54,.11)*lamp*.115;
    col=mix(col,mix(vec3(.56,.8,.94),vec3(.98,.53,.49),dusk),smoothstep(.85,8.,P.y)*.66);
 }
 float d=length(cross(dir,spark-eye));
 col+=vec3(1,.64,.14)*exp(-d*5.3)*.235;
 vec2 tile=screen*vec2(11,7)+vec2(focus.x*.43-t*.078,.28*t);
 float r=hash(floor(tile));
 float w=length(fract(tile)-vec2(.16+.69*r,.5+.38*sin(t*1.3+13.*r)));
 col+=vec3(1,.79,.32)*smoothstep(.51,1.,r)*(.85*(1.-smoothstep(.006,.014,w))+.19*exp(-w*29.));
 vec2 o=screen-.5;col*=1.-.38*dot(o,o);
 col=col*(1.+col*.275)/(1.+col*.60);
 frag=vec4(pow(clamp(mix(col,vec3(.98,.92,.72),grade.w),0.,1.),vec3(1./2.2)),opacity);
}`;function Re(t,a,c){let e=Math.hypot(t,a,c);return[t/e,a/e,c/e]}var _e=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t)),Ue=t=>new URL(window.tideFiles[t],import.meta.url);async function qe(){let t=await fetch(Ue("parts.bin"));if(!t.ok)throw Error("無法載入場景");let a=await t.arrayBuffer();return new Uint8Array(a)[0]!==31?a:new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function be(t){let a=new Image;return a.src=Ue(t+".webp"),await a.decode(),a}var Be=new Set(["Child","Cloak","Tail0","Tail1","Tail2","Tail3",...["Near","Far"].flatMap(t=>["UpperLeg","LowerLeg","Foot","Arm","Forearm"].map(a=>a+t))]);async function je(t){let a=matchMedia("(pointer:coarse)").matches,c=!!window.tideFiles?.["garden.webp"],e=t.getContext("webgl2",{alpha:c,antialias:!a,depth:!0,stencil:!1,preserveDrawingBuffer:!1});if(!e)throw Error("需要 WebGL 2");let o=["sky","windmill","grove"];(c||new URLSearchParams(location.search).get("model")!=="3d")&&o.push("walker","reach"),o.length===5&&window.tideFiles?.["steps-a.webp"]&&window.tideFiles["steps-b.webp"]&&(o.push("steps-a","steps-b"),window.tideFiles["leap.webp"]&&o.push("leap"));let T=Promise.all([qe(),...o.map((p,g)=>g<3?be(p):be(p).catch(()=>null))]);function l(p,g){let m=e.createProgram();for(let[w,I]of[[e.VERTEX_SHADER,p],[e.FRAGMENT_SHADER,g]]){let r=e.createShader(w);if(e.shaderSource(r,I),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));e.attachShader(m,r),e.deleteShader(r)}if(e.linkProgram(m),!e.getProgramParameter(m,e.LINK_STATUS))throw Error(e.getProgramInfoLog(m));let v={program:m};for(let w of"eye focus sun lightX lightY spark grade at size3 rot depthTex art guide anchor palms cell pixel delta".split(" "))v[w]=e.getUniformLocation(m,w);return v}let i=l(De,Se),s=l(Ie,Ne),n=e.getUniformLocation(s.program,"inkWindow"),P=e.getUniformLocation(s.program,"cropOrigin"),h=new Map;function _(p,g,m,v=0,w=null){let I=e.createVertexArray();e.bindVertexArray(I);for(let[r,G]of[[e.ARRAY_BUFFER,g],[e.ELEMENT_ARRAY_BUFFER,m]])e.bindBuffer(r,e.createBuffer()),e.bufferData(r,G,e.STATIC_DRAW);for(let r=0;r<3;++r)e.enableVertexAttribArray(r),e.vertexAttribPointer(r,r===2?4:3,r===2?e.UNSIGNED_BYTE:e.FLOAT,r===2,28,12*r);h.set(p,{vao:I,card:v,texture:w,count:m.length})}let[y,...U]=await T;if(c&&!U[3])throw Error("無法載入手繪角色");let R=new DataView(y),d=8,b=new TextDecoder;for(let p=0;p<R.getUint32(4,!0);p++){let g=b.decode(new Uint8Array(y,d,24)).split("\0")[0],m=R.getUint32(d+24,!0),v=R.getUint32(d+28,!0);d+=32,_(g,new Uint8Array(y,d,28*m),new Uint32Array(y,d+28*m,v)),d+=28*m+4*v}for(let[p,g]of U.entries()){if(!g)continue;let m=e.createTexture();e.bindTexture(e.TEXTURE_2D,m),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),p>=3&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),p>=3&&o[p]!=="reach"&&e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,g),e.generateMipmap(e.TEXTURE_2D),p>=3&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);let v=p===2?0:-.5,w=[[-.5,v],[.5,v],[.5,v+1],[-.5,v+1]].flatMap(([I,r])=>[I,0,r,0,-1,0,0]);_(o[p],new Float32Array(w),new Uint32Array([0,1,2,0,2,3]),p+1,m)}let f={},L=h.has("leap")?ye():null,D=h.has("walker")&&h.has("steps-a")&&h.has("steps-b"),u=L&&D?Me():null,k=a?1024:2048,A=e.createTexture();e.bindTexture(e.TEXTURE_2D,A),e.texStorage2D(e.TEXTURE_2D,1,e.DEPTH_COMPONENT24,k,k);for(let p of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,p,e.LINEAR);for(let p of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,p,e.CLAMP_TO_EDGE);e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);let S=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,S),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,A,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("無法啟用陰影");e.enable(e.DEPTH_TEST),e.clearColor(.76,.85,.87,1),e.useProgram(s.program),e.uniform1i(s.art,0),e.uniform1i(s.depthTex,1),e.uniform1f(s.delta,.74/k),e.bindTexture(e.TEXTURE_2D,h.get("sky").texture),D&&(e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,h.get("walker").texture),e.uniform1i(s.guide,2),e.activeTexture(e.TEXTURE0));let z=a?1152:1920,C=0,O=0,Y=0,ee=0;return function(g){let m=performance.now(),v=m-C;C=m;let w=!!g.composite;!w&&m>ee&&v>0&&v<120&&(O=Math.max(0,O+(v>23?v:-v*1.5)),Y=v<19?Y+v:0,O>540&&(z=Math.max(736,Math.min(z,t.width)-192),ee=m+1800,O=Y=0),Y>6200&&(z=Math.min(a?1152:1920,z+128),ee=m+2400,O=Y=0));let I=Math.min(innerWidth,innerHeight*16/9),r=Math.ceil(Math.min(w?1920:z,I*devicePixelRatio)/16),G=r*16,te=r*9,E=g.view??g.state,fe=E.cam*.01+6.4,pe=1.5+E.up*.01,me=14/E.zoom,oe=g.lake?E.zoom:1,H=0,V=0;if(w){let x=(F,M)=>Math.round(Math.max(0,Math.min(M,Math.round(F/64)*64))*r/80);H=x(480+(E.x-E.cam-640)*oe,960),V=x(294+(360-E.y-E.up)*oe,480)}let ae=w?r*4:G,K=w?r*3:te;(t.width!==ae||t.height!==K)&&(t.width=ae,t.height=K);let q=Re(-.68,-.48,.96-.55*E.dusk),W=Re(-q[1],q[0],0),Ae=[-q[2]*W[1],q[2]*W[0],q[0]*W[1]-q[1]*W[0]],de=g.parts[g.parts.length-1],j=de?.slot.startsWith("Ink")?de:null,ne=j&&h.has(j.part),re=u?.(E,g.events);w?e.clearColor(0,0,0,0):e.clearColor(.76,.85,.87,1);for(let x of w?[s]:[i,s]){let F=x===i;e.useProgram(x.program),e.bindFramebuffer(e.FRAMEBUFFER,F?S:null),e.viewport(0,0,F?k:ae,F?k:K),e.clear(F?e.DEPTH_BUFFER_BIT:e.DEPTH_BUFFER_BIT|e.COLOR_BUFFER_BIT),e.uniform3f(x.focus,fe,0,pe),e.uniform3fv(x.sun,q),e.uniform3fv(x.lightX,W),e.uniform3fv(x.lightY,Ae),F||(e.uniform3f(n,H*.8/r-4.8,V*.8/r-2.4,w?oe:0),e.uniform2f(P,H,V),e.uniform3f(x.eye,fe,-me,pe+.1*me),e.uniform2f(x.pixel,1/G,1/te),e.uniform3f(x.spark,E.companionX*.01,-.24,5.1-E.companionY*.01),e.uniform4f(x.grade,E.dusk,w?0:_e((E.cam-2300)/920)*_e((5130-E.cam)/700),E.t,E.fade),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,A),e.activeTexture(e.TEXTURE0));for(let M of g.parts){if(M===j&&!ne||!F&&ne&&Be.has(M.slot))continue;let X=h.get(M.part);if(F&&X.card)continue;let ie=M,ue=M.scaleX,ge=M.scaleZ,se=M.angle;if(M===j&&(e.enable(e.BLEND),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA),e.depthMask(!1),X.card===4)){let N=Number(M.slot[3]),Z=L&&L(E,g.events,f,re);if(Z||D&&N>=1&&N<=6){Z||Te(E,M,N,f,re),se=f.angle,X=h.get(f.atlas),!Z&&X.card>=6&&(e.uniform4f(x.anchor,f.eyeX,f.eyeY,f.guideX,f.guideY),e.uniform3fv(x.palms,f.hands)),ue=f.width,ge=f.height;let{tile:ve,pitch:ce,cols:xe}=f;e.uniform4f(x.cell,ce*(ve%xe),ce*Math.floor(ve/xe),le[Z?N:f.frame],ce)}else we(M,N,f),e.uniform4f(x.cell,443*(N%4),443*(N>>2),le[N],443);ie=f}X.texture&&e.bindTexture(e.TEXTURE_2D,X.texture),e.uniform4f(x.at,ie.x,M.y,ie.z,X.card),e.uniform3f(x.size3,ue,M.scaleY,ge),e.uniform2f(x.rot,Math.cos(se),Math.sin(se)),e.bindVertexArray(X.vao),e.drawElements(e.TRIANGLES,X.count,e.UNSIGNED_INT,0)}!F&&ne&&(e.depthMask(!0),e.disable(e.BLEND))}return w&&g.composite(H,te-V-K),re?.step}}export{je as createRenderer};
