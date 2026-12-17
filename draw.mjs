const y=`#version 300 es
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
`,k=`
layout(location=0)in vec3 pos;
layout(location=1)in vec3 normal;
layout(location=2)in vec4 pigment;
vec3 turn(vec3 p){return vec3(dot(p.xz,vec2(rot.x,-rot.y)),p.y,dot(p.xz,rot.yx));}
vec3 world(){return turn(pos*size3)+at.xyz;}
`,G=y+k+"void main(){gl_Position=vec4(lampSpace(world()),1.);}",Y=y+"void main(){}",H=y+k+`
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
}`,q=y+`
uniform highp sampler2DShadow depthTex;
uniform sampler2D art;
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
 if(at.w>.5){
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
 frag=vec4(pow(clamp(mix(col,vec3(.98,.92,.72),grade.w),0.,1.),vec3(1./2.2)),1);
}`;function N(t,n,e){let h=Math.hypot(t,n,e);return[t/h,n/h,e/h]}const B=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t)),I=t=>new URL(t,import.meta.url);async function V(){const t=await fetch(I("parts.bin"));if(!t.ok)throw Error("無法載入場景");const n=await t.arrayBuffer();return new Uint8Array(n)[0]!==31?n:new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function W(t){const n=new Image;return n.src=I(t+".webp"),await n.decode(),n}async function K(t){const n=matchMedia("(pointer:coarse)").matches,e=t.getContext("webgl2",{alpha:!1,antialias:!n,depth:!0,stencil:!1,preserveDrawingBuffer:!1});if(!e)throw Error("需要 WebGL 2");const h=Promise.all([V(),...["sky","windmill","grove"].map(W)]);function D(i,f){const o=e.createProgram();for(const[s,a]of[[e.VERTEX_SHADER,i],[e.FRAGMENT_SHADER,f]]){const r=e.createShader(s);if(e.shaderSource(r,a),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));e.attachShader(o,r),e.deleteShader(r)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw Error(e.getProgramInfoLog(o));const c={program:o};for(const s of"eye focus sun lightX lightY spark grade at size3 rot depthTex art pixel delta".split(" "))c[s]=e.getUniformLocation(o,s);return c}const M=D(G,Y),v=D(H,q),F=new Map;function X(i,f,o,c=0,s=null){const a=e.createVertexArray();e.bindVertexArray(a);for(const[r,U]of[[e.ARRAY_BUFFER,f],[e.ELEMENT_ARRAY_BUFFER,o]])e.bindBuffer(r,e.createBuffer()),e.bufferData(r,U,e.STATIC_DRAW);for(let r=0;r<3;++r)e.enableVertexAttribArray(r),e.vertexAttribPointer(r,r===2?4:3,r===2?e.UNSIGNED_BYTE:e.FLOAT,r===2,28,12*r);F.set(i,{vao:a,card:c,texture:s,count:o.length})}const[w,...L]=await h,A=new DataView(w);let u=8;const O=new TextDecoder;for(let i=0;i<A.getUint32(4,!0);i++){const f=O.decode(new Uint8Array(w,u,24)).split("\0")[0],o=A.getUint32(u+24,!0),c=A.getUint32(u+28,!0);u+=32,X(f,new Uint8Array(w,u,28*o),new Uint32Array(w,u+28*o,c)),u+=28*o+4*c}for(const[i,f]of L.entries()){const o=e.createTexture();e.bindTexture(e.TEXTURE_2D,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,f),e.generateMipmap(e.TEXTURE_2D);const c=i===2?0:-.5,s=[[-.5,c],[.5,c],[.5,c+1],[-.5,c+1]].flatMap(([a,r])=>[a,0,r,0,-1,0,0]);X(["sky","windmill","grove"][i],new Float32Array(s),new Uint32Array([0,1,2,0,2,3]),i+1,o)}const p=n?1024:2048,P=e.createTexture();e.bindTexture(e.TEXTURE_2D,P),e.texStorage2D(e.TEXTURE_2D,1,e.DEPTH_COMPONENT24,p,p);for(const i of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,i,e.LINEAR);for(const i of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,i,e.CLAMP_TO_EDGE);e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);const b=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,b),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,P,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("無法啟用陰影");e.enable(e.DEPTH_TEST),e.clearColor(.76,.85,.87,1),e.useProgram(v.program),e.uniform1i(v.art,0),e.uniform1i(v.depthTex,1),e.uniform1f(v.delta,.74/p);let x=n?1152:1920,z=0,g=0,_=0;return function(f){const o=performance.now(),c=o-z;z=o,c>38&&c<140?g++:g=Math.max(0,g-1),c<21?_++:_=0,g>24&&(x=Math.max(736,x-192),g=0),_>200&&(x=Math.min(n?1152:1920,x+192),_=0);const s=Math.ceil(Math.min(x,Math.min(innerWidth,innerHeight*16/9)*devicePixelRatio)/16);(t.width!==s*16||t.height!==s*9)&&(t.width=s*16,t.height=s*9);const a=f.state,r=a.cam*.01+6.4,U=1.5+a.up*.01,S=14/a.zoom,d=N(-.68,-.48,.96-.55*a.dusk),R=N(-d[1],d[0],0),C=[-d[2]*R[1],d[2]*R[0],d[0]*R[1]-d[1]*R[0]];for(const l of[M,v]){const E=l===M;e.useProgram(l.program),e.bindFramebuffer(e.FRAMEBUFFER,E?b:null),e.viewport(0,0,E?p:t.width,E?p:t.height),e.clear(E?e.DEPTH_BUFFER_BIT:e.DEPTH_BUFFER_BIT|e.COLOR_BUFFER_BIT),e.uniform3f(l.focus,r,0,U),e.uniform3fv(l.sun,d),e.uniform3fv(l.lightX,R),e.uniform3fv(l.lightY,C),E||(e.uniform3f(l.eye,r,-S,U+.1*S),e.uniform2f(l.pixel,1/t.width,1/t.height),e.uniform3f(l.spark,a.companionX*.01,-.24,5.1-a.companionY*.01),e.uniform4f(l.grade,a.dusk,B((a.cam-2300)/920)*B((5130-a.cam)/700),a.t,a.fade),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,P),e.activeTexture(e.TEXTURE0));for(const m of f.parts){const T=F.get(m.part);E&&T.card||(T.texture&&e.bindTexture(e.TEXTURE_2D,T.texture),e.uniform4f(l.at,m.x,m.y,m.z,T.card),e.uniform3f(l.size3,m.scaleX,m.scaleY,m.scaleZ),e.uniform2f(l.rot,Math.cos(m.angle),Math.sin(m.angle)),e.bindVertexArray(T.vao),e.drawElements(e.TRIANGLES,T.count,e.UNSIGNED_INT,0))}}}}export{K as createRenderer};
