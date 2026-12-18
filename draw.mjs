const U=`#version 300 es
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
`,I=`
layout(location=0)in vec3 pos;
layout(location=1)in vec3 normal;
layout(location=2)in vec4 pigment;
vec3 turn(vec3 p){return vec3(dot(p.xz,vec2(rot.x,-rot.y)),p.y,dot(p.xz,rot.yx));}
vec3 world(){return turn(pos*size3)+at.xyz;}
`,K=U+I+"void main(){gl_Position=vec4(lampSpace(world()),1.);}",Q=U+"void main(){}",Z=U+I+`
out vec3 N,P;
out vec2 uv;
out vec4 color;
void main(){
 P=world();N=turn(normal/size3);
 color=vec4(pow(pigment.rgb,vec3(2.2)),pigment.a);
 vec3 q=P-eye;
 float z=dot(q.yz,vec2(.995037,-.0995037));
 gl_Position=vec4(q.x*2.198,dot(q.yz,vec2(.0995037,.995037))*3.9076,z*1.001-.16,z);
 uv=vec2(pos.x+.5,at.w==3.?(1.-pos.z)*.615:.5-pos.z);
}`,j=U+`
uniform highp sampler2DShadow depthTex;
uniform sampler2D art;
uniform vec3 cell; // atlas origin and boot cutoff, in source pixels
uniform vec2 pixel;
uniform float delta;
in vec3 N,P;in vec2 uv;in vec4 color;
out vec4 frag;
float hash(vec2 x){
 vec3 k=fract(x.xyx*.1031);k+=dot(k,k.yzx+33.33);return fract((k.x+k.y)*k.z);
}
void main(){
 vec2 screen=gl_FragCoord.xy*pixel;screen.y=1.-screen.y;
 vec3 col=color.rgb,dir=normalize(P-eye);
 float dusk=grade.x,forest=grade.y,t=grade.z;
 float opacity=1.;
 if(at.w>3.5){
    vec2 source=uv;
    if(at.w==4.){
       // The atlas has a padded right and bottom edge. Keep the 443 px stride.
       source=(cell.xy+443.*uv)/vec2(textureSize(art,0));
    }
    vec4 ink=texture(art,source);
    if((at.w==4.&&uv.y*443.>cell.z)||ink.a<.12)discard;
    // The colour layer is premultiplied through mip generation to avoid dark
    // outlines. Shade the illustration itself, then blend in display space.
    opacity=smoothstep(.12,.92,ink.a);
    col=pow(clamp(ink.rgb/ink.a,0.,1.),vec3(2.2));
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
}`;function C(t,c,e){let m=Math.hypot(t,c,e);return[t/m,c/m,e/m]}const O=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t)),G=t=>new URL(t,import.meta.url);async function J(){const t=await fetch(G("parts.bin"));if(!t.ok)throw Error("無法載入場景");const c=await t.arrayBuffer();return new Uint8Array(c)[0]!==31?c:new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function H(t){const c=new Image;return c.src=G(t+".webp"),await c.decode(),c}const $=new Set(["Child","Cloak","Tail0","Tail1","Tail2","Tail3",...["Near","Far"].flatMap(t=>["UpperLeg","LowerLeg","Foot","Arm","Forearm"].map(c=>c+t))]),ee=[433,421,433,433,412,434,424,375];async function te(t){const c=matchMedia("(pointer:coarse)").matches,e=t.getContext("webgl2",{alpha:!1,antialias:!c,depth:!0,stencil:!1,preserveDrawingBuffer:!1});if(!e)throw Error("需要 WebGL 2");const m=["sky","windmill","grove"];new URLSearchParams(location.search).get("model")!=="3d"&&m.push("walker","reach");const Y=Promise.all([J(),...m.map((r,l)=>l<3?H(r):H(r).catch(()=>null))]);function b(r,l){const a=e.createProgram();for(const[f,i]of[[e.VERTEX_SHADER,r],[e.FRAGMENT_SHADER,l]]){const o=e.createShader(f);if(e.shaderSource(o,i),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(o));e.attachShader(a,o),e.deleteShader(o)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(e.getProgramInfoLog(a));const n={program:a};for(const f of"eye focus sun lightX lightY spark grade at size3 rot depthTex art cell pixel delta".split(" "))n[f]=e.getUniformLocation(a,f);return n}const k=b(K,Q),T=b(Z,j),y=new Map;function S(r,l,a,n=0,f=null){const i=e.createVertexArray();e.bindVertexArray(i);for(const[o,P]of[[e.ARRAY_BUFFER,l],[e.ELEMENT_ARRAY_BUFFER,a]])e.bindBuffer(o,e.createBuffer()),e.bufferData(o,P,e.STATIC_DRAW);for(let o=0;o<3;++o)e.enableVertexAttribArray(o),e.vertexAttribPointer(o,o===2?4:3,o===2?e.UNSIGNED_BYTE:e.FLOAT,o===2,28,12*o);y.set(r,{vao:i,card:n,texture:f,count:a.length})}const[R,...W]=await Y,M=new DataView(R);let h=8;const q=new TextDecoder;for(let r=0;r<M.getUint32(4,!0);r++){const l=q.decode(new Uint8Array(R,h,24)).split("\0")[0],a=M.getUint32(h+24,!0),n=M.getUint32(h+28,!0);h+=32,S(l,new Uint8Array(R,h,28*a),new Uint32Array(R,h+28*a,n)),h+=28*a+4*n}for(const[r,l]of W.entries()){if(!l)continue;const a=e.createTexture();e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),r>=3&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),m[r]==="walker"&&e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,l),e.generateMipmap(e.TEXTURE_2D),r>=3&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);const n=r===2?0:-.5,f=[[-.5,n],[.5,n],[.5,n+1],[-.5,n+1]].flatMap(([i,o])=>[i,0,o,0,-1,0,0]);S(m[r],new Float32Array(f),new Uint32Array([0,1,2,0,2,3]),r+1,a)}const v=c?1024:2048,D=e.createTexture();e.bindTexture(e.TEXTURE_2D,D),e.texStorage2D(e.TEXTURE_2D,1,e.DEPTH_COMPONENT24,v,v);for(const r of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,r,e.LINEAR);for(const r of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,r,e.CLAMP_TO_EDGE);e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);const N=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,N),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,D,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("無法啟用陰影");e.enable(e.DEPTH_TEST),e.clearColor(.76,.85,.87,1),e.useProgram(T.program),e.uniform1i(T.art,0),e.uniform1i(T.depthTex,1),e.uniform1f(T.delta,.74/v);let x=c?1152:1920,X=0,g=0,w=0;return function(l){const a=performance.now(),n=a-X;X=a,n>38&&n<140?g++:g=Math.max(0,g-1),n<21?w++:w=0,g>24&&(x=Math.max(736,x-192),g=0),w>200&&(x=Math.min(c?1152:1920,x+192),w=0);const f=Math.ceil(Math.min(x,Math.min(innerWidth,innerHeight*16/9)*devicePixelRatio)/16);(t.width!==f*16||t.height!==f*9)&&(t.width=f*16,t.height=f*9);const i=l.state,o=i.cam*.01+6.4,P=1.5+i.up*.01,z=14/i.zoom,E=C(-.68,-.48,.96-.55*i.dusk),_=C(-E[1],E[0],0),V=[-E[2]*_[1],E[2]*_[0],E[0]*_[1]-E[1]*_[0]],B=l.parts[l.parts.length-1],A=B?.slot.startsWith("Ink")?B:null,F=A&&y.has(A.part);for(const s of[k,T]){const d=s===k;e.useProgram(s.program),e.bindFramebuffer(e.FRAMEBUFFER,d?N:null),e.viewport(0,0,d?v:t.width,d?v:t.height),e.clear(d?e.DEPTH_BUFFER_BIT:e.DEPTH_BUFFER_BIT|e.COLOR_BUFFER_BIT),e.uniform3f(s.focus,o,0,P),e.uniform3fv(s.sun,E),e.uniform3fv(s.lightX,_),e.uniform3fv(s.lightY,V),d||(e.uniform3f(s.eye,o,-z,P+.1*z),e.uniform2f(s.pixel,1/t.width,1/t.height),e.uniform3f(s.spark,i.companionX*.01,-.24,5.1-i.companionY*.01),e.uniform4f(s.grade,i.dusk,O((i.cam-2300)/920)*O((5130-i.cam)/700),i.t,i.fade),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,D),e.activeTexture(e.TEXTURE0));for(const u of l.parts){if(u===A&&!F||!d&&F&&$.has(u.slot))continue;const p=y.get(u.part);if(!(d&&p.card)){if(u===A){if(p.card===4){const L=Number(u.slot[3]);e.uniform3f(s.cell,443*(L%4),443*(L>>2),ee[L])}e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.depthMask(!1)}p.texture&&e.bindTexture(e.TEXTURE_2D,p.texture),e.uniform4f(s.at,u.x,u.y,u.z,p.card),e.uniform3f(s.size3,u.scaleX,u.scaleY,u.scaleZ),e.uniform2f(s.rot,Math.cos(u.angle),Math.sin(u.angle)),e.bindVertexArray(p.vao),e.drawElements(e.TRIANGLES,p.count,e.UNSIGNED_INT,0)}}!d&&F&&(e.depthMask(!0),e.disable(e.BLEND))}}}export{te as createRenderer};
