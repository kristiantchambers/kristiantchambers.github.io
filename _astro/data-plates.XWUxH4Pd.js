function _e(r){return new Promise((L,F)=>{const d=new Image;d.decoding="async",d.onload=()=>{const b=document.createElement("canvas");b.width=d.naturalWidth,b.height=d.naturalHeight;const P=b.getContext("2d",{willReadFrequently:!0});if(!P)return F(new Error("2D context unavailable"));P.drawImage(d,0,0);const H=P.getImageData(0,0,b.width,b.height);L({w:b.width,h:b.height,data:H.data,img:d})},d.onerror=()=>F(new Error(`Failed to load ${r}`)),d.src=r})}const Ee=`#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() { gl_Position = vec4(POS[gl_VertexID], 0.0, 1.0); }`,Ae=`#version 300 es
precision highp float;

uniform sampler2D u_lots;
uniform vec2  u_res;
uniform vec2  u_texSize;
uniform float u_dpr;
uniform float u_face;     // 0 = dark oxblood/brass, 1 = sunlit sepia ink on cotton rag
uniform float u_mode;     // 0 = split, 1 = real NYC, 2 = Deco rule
uniform float u_split;    // 0..1
uniform vec2  u_sun;      // pointer-driven raking golden-hour sun vector (-1..1)

out vec4 outColor;

vec4 cropRect() {
  // Active Midtown diamond core (x: 0.08..0.92, y: 0.14..0.78)
  return vec4(0.08, 0.14, 0.84, 0.64);
}

float heightAt(vec2 lotUv, bool useDeco) {
  vec4 s = texture(u_lots, clamp(lotUv, vec2(0.001), vec2(0.999)));
  if (s.b < 0.5) return 0.0;
  return useDeco ? s.g : s.r;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 topUv = vec2(uv.x, 1.0 - uv.y);
  vec4 cr = cropRect();
  vec2 lotUv = vec2(cr.x + topUv.x * cr.z, cr.y + topUv.y * cr.w);

  bool useDeco = (u_mode > 1.5) || (u_mode < 0.5 && topUv.x >= u_split);
  vec4 s = texture(u_lots, clamp(lotUv, vec2(0.001), vec2(0.999)));
  bool inLot = s.b > 0.5;
  float hRaw = inLot ? (useDeco ? s.g : s.r) : 0.0;

  // 10-step directional 2.5D architectural cast shadow raymarch along raking golden-hour sun
  vec2 sunDir = normalize(vec2(-0.72 + u_sun.x * 0.48, -0.58 + u_sun.y * 0.36));
  float occ = 0.0;
  float stepUv = 0.0022;
  for (int i = 1; i <= 10; i++) {
    float fi = float(i);
    vec2 sampleUv = lotUv + sunDir * (fi * stepUv);
    bool sDeco = (u_mode > 1.5) || (u_mode < 0.5 && ((sampleUv.x - cr.x) / cr.z) >= u_split);
    float hNeighbor = heightAt(sampleUv, sDeco);
    float rayH = hRaw + fi * 0.052;
    if (hNeighbor > rayH) {
      occ += (1.0 - fi / 11.0) * 0.28;
    }
  }
  float shadow = clamp(1.0 - occ, 0.26, 1.0);

  // Crisp 1-device-pixel lot-boundary engraving (ZERO chunky upscaled blocks!)
  vec2 devStep = vec2(cr.z / max(u_res.x, 1.0), cr.w / max(u_res.y, 1.0)) * max(1.0, u_dpr * 0.75);
  vec4 sR = texture(u_lots, clamp(lotUv + vec2(devStep.x, 0.0), vec2(0.001), vec2(0.999)));
  vec4 sD = texture(u_lots, clamp(lotUv + vec2(0.0, devStep.y), vec2(0.001), vec2(0.999)));
  vec4 sL = texture(u_lots, clamp(lotUv - vec2(devStep.x, 0.0), vec2(0.001), vec2(0.999)));
  vec4 sU = texture(u_lots, clamp(lotUv - vec2(0.0, devStep.y), vec2(0.001), vec2(0.999)));
  bool isEdge = abs(s.a - sR.a) > 0.002 || abs(s.a - sD.a) > 0.002;
  bool isSunRim = inLot && (
    (sL.b < 0.5 || (useDeco ? sL.g : sL.r) < hRaw - 0.04) ||
    (sU.b < 0.5 || (useDeco ? sU.g : sU.r) < hRaw - 0.04)
  );

  vec3 col;
  if (!inLot) {
    // Street canyons catching cast shadows from towering Midtown blocks
    if (u_face < 0.5) {
      vec3 streetBase = vec3(0.072, 0.046, 0.042); // deep oxblood-umber asphalt
      col = streetBase * mix(0.46, 1.08, shadow);
    } else {
      vec3 streetRag = vec3(0.941, 0.925, 0.894);
      col = streetRag * mix(0.84, 1.0, shadow);
    }
  } else {
    float h = pow(min(1.0, hRaw * 1.18), 0.78);
    float hashVar = (fract(s.a * 37.0) - 0.5) * 0.045;
    // 2.5D architectural parapet wall shading computed for BOTH Night and Paper polarities!
    float hSunSide = heightAt(lotUv + sunDir * devStep * 2.2, useDeco);
    float hOppSide = heightAt(lotUv - sunDir * devStep * 2.2, useDeco);
    float sunFacet = clamp((hRaw - hSunSide) * 2.6, 0.0, 1.0);
    float leeWall  = clamp((hRaw - hOppSide) * 2.6, 0.0, 1.0);
    if (u_face < 0.5) {
      // Sculpted oxblood-umber -> burnished Art Deco brass -> sunlit ivory tower spires
      vec3 cLow  = vec3(0.145, 0.095, 0.088);
      vec3 cMid  = vec3(0.560, 0.355, 0.195);
      vec3 cGold = vec3(0.885, 0.635, 0.305);
      vec3 cPeak = vec3(0.975, 0.915, 0.785);
      if (h < 0.35)      col = mix(cLow, cMid, h / 0.35);
      else if (h < 0.72) col = mix(cMid, cGold, (h - 0.35) / 0.37);
      else               col = mix(cGold, cPeak, (h - 0.72) / 0.28);

      // Subtle warm-amber shift on Deco rule half so split reads intuitively even on equal lots
      if (useDeco && h > 0.18) {
        col = mix(col, col * vec3(1.05, 0.97, 0.88), 0.35);
      }
      col = clamp(col + hashVar, 0.0, 1.0);
      col *= mix(0.46, 1.08, shadow);
      if (isSunRim && h > 0.12) col = min(vec3(1.0), col + vec3(0.18, 0.13, 0.07) * shadow * (0.55 + 0.45 * sunFacet));
      if (leeWall > 0.10) col *= (1.0 - leeWall * 0.28);
      if (isEdge) col *= 0.60;
    } else {
      vec3 cRag  = vec3(0.862, 0.828, 0.774);
      vec3 cSep  = vec3(0.490, 0.355, 0.248);
      vec3 cInk  = vec3(0.148, 0.098, 0.078);
      col = (h < 0.5) ? mix(cRag, cSep, h * 2.0) : mix(cSep, cInk, (h - 0.5) * 2.0);
      if (useDeco && h > 0.18) {
        col = mix(col, col * vec3(1.04, 0.96, 0.88), 0.28);
      }
      col = clamp(col + hashVar * 0.5, 0.0, 1.0) * mix(0.68, 1.04, shadow);
      if (isSunRim && h > 0.12) col = min(vec3(1.0), col + vec3(0.14, 0.11, 0.08) * shadow * (0.55 + 0.45 * sunFacet));
      if (leeWall > 0.10) col *= (1.0 - leeWall * 0.24);
      if (isEdge) col *= 0.78;
    }
  }

  // Surgical sodium split measurement beam + machined center vernier handle tab
  if (u_mode < 0.5) {
    float pxDist = abs(topUv.x - u_split) * u_res.x;
    float beam = 1.0 - smoothstep(0.0, 1.4 * u_dpr, pxDist);
    float handleY = abs(topUv.y - 0.5) * u_res.y;
    float handleBox = (1.0 - smoothstep(4.5 * u_dpr, 5.5 * u_dpr, pxDist))
                    * (1.0 - smoothstep(14.0 * u_dpr, 15.0 * u_dpr, handleY));
    float handleInner = (1.0 - smoothstep(2.8 * u_dpr, 3.6 * u_dpr, pxDist))
                      * (1.0 - smoothstep(11.5 * u_dpr, 12.5 * u_dpr, handleY));
    float handleRing = clamp(handleBox - handleInner, 0.0, 1.0);
    vec3 sodium = (u_face < 0.5) ? vec3(1.0, 0.69, 0.0) : vec3(0.64, 0.36, 0.0);
    vec3 darkTab = (u_face < 0.5) ? vec3(0.06, 0.04, 0.04) : vec3(0.95, 0.93, 0.89);
    col = mix(col, darkTab, handleInner * 0.92);
    col = mix(col, sodium, clamp(beam * 0.94 + handleRing * 0.96, 0.0, 1.0));
  }

  outColor = vec4(col, 1.0);
}`;async function Re(r,L){let F=L.face,d=L.mode??"split",b=.52,P=!1,H=0,K=0,Y=0,oe=0,ce=!1,ne=!0,ge=0,C=0,$=0;const _=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,ue=typeof window<"u"&&new URLSearchParams(window.location.search).get("static")==="1",z=_||ue,me=_?.55:1,x=await _e("/data/ground-truth/heretic-midtown-lots.png"),j=Math.floor(x.w*.08),ie=Math.floor(x.h*.14),le=Math.floor(x.w*.84),g=Math.floor(x.h*.64),n=r.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!0});let U=null,J=null,N={};if(n){const o=n.createShader(n.VERTEX_SHADER),p=n.createShader(n.FRAGMENT_SHADER);if(o&&p){if(n.shaderSource(o,Ee),n.compileShader(o),n.shaderSource(p,Ae),n.compileShader(p),U=n.createProgram(),U&&n.getShaderParameter(o,n.COMPILE_STATUS)&&n.getShaderParameter(p,n.COMPILE_STATUS)){n.attachShader(U,o),n.attachShader(U,p),n.linkProgram(U),J=n.createTexture(),n.bindTexture(n.TEXTURE_2D,J),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,x.w,x.h,0,n.RGBA,n.UNSIGNED_BYTE,x.data);for(const m of["u_lots","u_res","u_texSize","u_dpr","u_face","u_mode","u_split","u_sun"])N[m]=n.getUniformLocation(U,m)}else U=null;n.deleteShader(o),n.deleteShader(p)}}const V=()=>{const o=r.getBoundingClientRect(),p=Math.min(window.devicePixelRatio||1,2),m=Math.max(2,Math.round(o.width*p)),f=Math.max(2,Math.round(o.height*p));if((r.width!==m||r.height!==f)&&(r.width=m,r.height=f),n&&U&&J){n.viewport(0,0,m,f),n.useProgram(U),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,J),n.uniform1i(N.u_lots,0),n.uniform2f(N.u_res,m,f),n.uniform2f(N.u_texSize,x.w,x.h),n.uniform1f(N.u_dpr,p),n.uniform1f(N.u_face,F==="chassis"?1:0),n.uniform1f(N.u_mode,d==="real"?1:d==="deco"?2:0),n.uniform1f(N.u_split,b),n.uniform2f(N.u_sun,H,K),n.drawArrays(n.TRIANGLES,0,3);return}const y=r.getContext("2d");y&&(y.fillStyle=F==="chassis"?"#f0ece4":"#130a09",y.fillRect(0,0,m,f),y.drawImage(fe(),j,ie,le,g,0,0,m,f))};let Z="",ae=null;const fe=()=>{const o=`${F}:${d}:${d==="split"?Math.round(b*400):0}`;if(ae&&o===Z)return ae;const p=ae??document.createElement("canvas");p.width=x.w,p.height=x.h;const m=p.getContext("2d");if(!m)return p;const f=F==="chassis"?[[220,211,197],[125,91,63],[38,25,20]]:[[37,24,22],[143,91,50],[226,162,78],[249,233,200]],y=m.createImageData(x.w,x.h),W=j+le*b;for(let c=0;c<x.h;c++)for(let M=0;M<x.w;M++){const u=(c*x.w+M)*4;if(x.data[u+2]<128)continue;const E=d==="deco"||d==="split"&&M>=W,A=x.data[u+(E?1:0)]/255*(f.length-1),w=Math.min(f.length-2,Math.floor(A)),T=A-w;y.data[u]=f[w][0]+(f[w+1][0]-f[w][0])*T,y.data[u+1]=f[w][1]+(f[w+1][1]-f[w][1])*T,y.data[u+2]=f[w][2]+(f[w+1][2]-f[w][2])*T,y.data[u+3]=255}return m.putImageData(y,0,0),ae=p,Z=o,p},de=o=>{$=0;const p=C?Math.min(.05,Math.max(.001,(o-C)*.001)):.016;C=o,z||(ge+=p*me,ce||(Y=Math.sin(ge*.44)*.56,oe=Math.cos(ge*.3)*.32));const m=1-Math.exp(-p*8);H+=(Y-H)*m,K+=(oe-K)*m,V(),(!z&&ne&&!document.hidden||Math.abs(Y-H)>.002||Math.abs(oe-K)>.002)&&($=requestAnimationFrame(de))},re=()=>{!$&&ne&&!document.hidden&&(C=0,$=requestAnimationFrame(de))},a=()=>{const o=Math.round(b*100);d==="split"?(r.setAttribute("role","slider"),r.tabIndex=0,r.removeAttribute("aria-disabled"),r.setAttribute("aria-valuemin","12"),r.setAttribute("aria-valuemax","88"),r.setAttribute("aria-valuenow",String(o)),r.setAttribute("aria-valuetext",`NYC surveyed left ${o}% · Deco rule right ${100-o}%`)):(r.setAttribute("role","img"),r.tabIndex=-1,r.removeAttribute("aria-disabled"),r.removeAttribute("aria-valuemin"),r.removeAttribute("aria-valuemax"),r.removeAttribute("aria-valuenow"),r.removeAttribute("aria-valuetext"))},i=o=>{b=Math.max(.12,Math.min(.88,o)),a(),V()},t=(o,p)=>{const m=r.getBoundingClientRect(),f=Math.max(0,Math.min(1,(o-m.left)/Math.max(1,m.width))),y=Math.max(0,Math.min(1,(p-m.top)/Math.max(1,m.height)));if(ce=!0,Y=(f-.5)*1.4,oe=(y-.5)*1.2,P&&d==="split"?i(f):re(),!L.readoutEl)return;const W=Math.min(x.w-1,Math.max(0,Math.floor(j+f*le))),M=(Math.min(x.h-1,Math.max(0,Math.floor(ie+y*g)))*x.w+W)*4;if(x.data[M+2]>128){const u=Math.round(x.data[M]/255*430),E=Math.round(x.data[M+1]/255*430);L.readoutEl.textContent=`Lot footprint · NYC surveyed ${u} m · Deco rule ${E} m`}else{const u=Math.round((Math.atan2(.54+oe*.45,-.78+Y*.55)*180/Math.PI+360)%360),E=d==="split"?` · Split ${Math.round(b*100)}%`:d==="real"?" · NYC Surveyed":" · Deco Rule";L.readoutEl.textContent=`Midtown street canyon · 29° NYC grid · Sun az ${u}°${E}`}},s=o=>{if(!(d!=="split"||o.button!==0)){P=!0;try{r.setPointerCapture(o.pointerId)}catch{}t(o.clientX,o.clientY)}},l=o=>t(o.clientX,o.clientY),e=()=>{P=!1},v=()=>{P=!1,ce=!1,re(),L.readoutEl&&(L.readoutEl.textContent="1,343 Midtown core lots (6,441 dome) · 0.5 m voxels · 29° NYC street grid")},S=o=>{d==="split"&&(o.key==="ArrowLeft"||o.key==="ArrowDown"?(o.preventDefault(),i(b-.04)):o.key==="ArrowRight"||o.key==="ArrowUp"?(o.preventDefault(),i(b+.04)):o.key==="Home"?(o.preventDefault(),i(.12)):o.key==="End"&&(o.preventDefault(),i(.88)))};r.addEventListener("pointerdown",s),r.addEventListener("pointermove",l,{passive:!0}),r.addEventListener("pointerup",e),r.addEventListener("pointercancel",e),r.addEventListener("pointerleave",v),r.addEventListener("keydown",S);const I=new ResizeObserver(()=>V());I.observe(r);const O=new IntersectionObserver(o=>{ne=o[0]?.isIntersecting??!0,ne&&!z?re():!ne&&$&&(cancelAnimationFrame($),$=0)},{threshold:.01});return O.observe(r),a(),V(),z||re(),{setFace(o){F=o,V()},setMode(o){d=o,a(),V()},destroy(){$&&cancelAnimationFrame($),I.disconnect(),O.disconnect(),r.removeEventListener("pointerdown",s),r.removeEventListener("pointermove",l),r.removeEventListener("pointerup",e),r.removeEventListener("pointercancel",e),r.removeEventListener("pointerleave",v),r.removeEventListener("keydown",S),n&&(J&&n.deleteTexture(J),U&&n.deleteProgram(U))}}}async function De(r,L){let F=L.face,d=L.initialProgress??1,b=!1,P=0,H=0,K=0,Y=!0;const oe=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,ce=typeof window<"u"?new URLSearchParams(window.location.search):null,ne=ce?.get("static")==="1",C=!(ce?.get("motion")==="on")&&oe||ne,$=C?.6:1,[_,ue]=await Promise.all([_e("/data/ground-truth/orkin-admiralty-floor.png"),fetch("/data/ground-truth/orkin-admiralty-floor.json").then(a=>a.json())]),z=document.createElement("canvas");z.width=_.w,z.height=_.h;const me=z.getContext("2d"),x=new Float32Array(_.w*_.h),j=new Float32Array(_.w*_.h),ie=new Float32Array(_.w*_.h);{const a=_.data,i=_.w,t=_.h;for(let s=0;s<t;s++){const l=Math.max(0,s-1),e=Math.min(t-1,s+1);for(let v=0;v<i;v++){const S=Math.max(0,v-1),I=Math.min(i-1,v+1);let O=0,o=0,p=0,m=0;for(let y=l;y<=e;y++)for(let W=S;W<=I;W++){const c=W===v&&y===s?4:W===v||y===s?2:1,M=(y*i+W)*4;O+=a[M]/255*250*c,o+=a[M+1]/255*300*c,p+=(a[M+2]>128?1:0)*c,m+=c}const f=s*i+v;x[f]=O/m,j[f]=o/m,ie[f]=p/m}}}const le=()=>{if(!me)return;const a=me.createImageData(_.w,_.h),i=a.data,t=F==="chassis",s=_.w,l=_.h;for(let e=0;e<l;e++){const v=e*s,S=Math.min(l-1,e+1)*s;for(let I=0;I<s;I++){const O=v+I,o=O*4,p=Math.min(s-1,I+1),m=ie[O],f=m>=.5,y=ie[v+p]>=.5,W=ie[S+I]>=.5,c=Math.max(0,1-Math.abs(m-.5)*6);if(f!==y||f!==W){t?(i[o]=32,i[o+1]=48,i[o+2]=56):(i[o]=124,i[o+1]=182,i[o+2]=198),i[o+3]=255;continue}if(f){const u=x[O],E=x[v+p],A=x[S+I],w=Math.floor(u/25),T=w!==Math.floor(E/25)||w!==Math.floor(A/25),R=Math.min(1,u/215);if(t){let D=214-R*140,k=224-R*116,q=226-R*98;T&&(D-=20,k-=16,q-=12),i[o]=D,i[o+1]=k,i[o+2]=q}else{let D=14-R*11,k=54-R*40,q=70-R*48;T&&(D+=15,k+=40,q+=50),c>.05&&(D+=c*14,k+=c*28,q+=c*32),i[o]=D,i[o+1]=k,i[o+2]=q}}else{const u=j[O],E=j[v+p],A=j[S+I],w=Math.floor(u/45)!==Math.floor(E/45)||Math.floor(u/45)!==Math.floor(A/45),T=Math.min(1,u/240);if(t){let R=238-T*22,D=234-T*24,k=224-T*28;w&&(R-=12,D-=12,k-=12),i[o]=R,i[o+1]=D,i[o+2]=k}else{let R=9+T*16,D=13+T*17,k=15+T*16;w&&(R+=8,D+=9,k+=9),i[o]=R,i[o+1]=D,i[o+2]=k}}i[o+3]=255}}me.putImageData(a,0,0)};le();const g=(ue.nov2||[]).filter(a=>a.inExtent),n=Math.max(0,g.findIndex(a=>a.timeUtc==="2026-11-02T22:40Z")),U=Math.max(0,g.findIndex(a=>a.timeUtc==="2026-11-02T21:56Z")),J=new Set(["bush-point","fort-casey","point-no-point","point-wilson","marrowstone"]),N=(a,i,t,s,l,e,v,S)=>{a.save(),a.lineJoin="round",a.miterLimit=2,a.lineWidth=3.8*v,a.strokeStyle=e,S!==void 0?(a.strokeText(i,t,s,S),a.fillStyle=l,a.fillText(i,t,s,S)):(a.strokeText(i,t,s),a.fillStyle=l,a.fillText(i,t,s)),a.restore()},V=a=>{const i=Number(a.slice(11,13)),t=a.slice(14,16),s=(i+24-8)%24,l=s>=12?"PM":"AM";return`${s%12===0?12:s%12}:${t} ${l}`},Z=()=>{const a=r.getBoundingClientRect(),i=a.width<520,t=Math.min(window.devicePixelRatio||1,2),s=Math.max(2,Math.round(a.width*t)),l=Math.max(2,Math.round(a.height*t));(r.width!==s||r.height!==l)&&(r.width=s,r.height=l);const e=r.getContext("2d");if(!e)return;e.imageSmoothingEnabled=!0,e.drawImage(z,0,0,s,l);const v=F==="chassis",S=v?"#a85f00":"#ffb000",I=v?"#0c5c82":"#6be0ff",O=v?"rgba(12,92,130,0.22)":"rgba(107,224,255,0.24)",o=v?"rgba(242,239,232,0.92)":"rgba(2,8,12,0.94)",p=v?"#171612":"#eceae4",m=v?"rgba(23,22,18,0.72)":"rgba(236,234,228,0.74)";e.save(),e.strokeStyle=v?"rgba(23,22,18,0.08)":"rgba(236,234,228,0.06)",e.lineWidth=Math.max(1,Math.round(t*.75));for(let c=1;c<6;c++){const M=Math.round(s*c/6)+.5;e.beginPath(),e.moveTo(M,0),e.lineTo(M,l),e.stroke()}for(let c=1;c<4;c++){const M=Math.round(l*c/4)+.5;e.beginPath(),e.moveTo(0,M),e.lineTo(s,M),e.stroke()}if(g.length>1){const c=g.length-1,M=Math.max(.02,Math.min(1,d))*c,u=Math.floor(M),E=M-u,A=u<c?{x:g[u].x+(g[u+1].x-g[u].x)*E,y:g[u].y+(g[u+1].y-g[u].y)*E}:{x:g[c].x,y:g[c].y};if(d<.995&&(e.strokeStyle=v?"rgba(12,92,130,0.16)":"rgba(107,224,255,0.16)",e.lineWidth=1.2*t,e.setLineDash([3*t,4*t]),e.beginPath(),g.forEach((h,B)=>{B===0?e.moveTo(h.x*s,h.y*l):e.lineTo(h.x*s,h.y*l)}),e.stroke(),e.setLineDash([])),M>=U&&n>U){const h=g[U],B=g[n],X=h.x*s,G=h.y*l,ee=B.x*s,te=B.y*l,he=ee-X,we=te-G,se=Math.hypot(he,we)||1,ye=-we/se,Pe=he/se,be=e.createLinearGradient(X,G,ee,te);be.addColorStop(0,"rgba(255, 176, 0, 0.04)"),be.addColorStop(1,"rgba(255, 176, 0, 0.16)"),e.fillStyle=be,e.beginPath(),e.moveTo(X,G),e.lineTo(ee+ye*24*t,te+Pe*24*t),e.lineTo(ee-ye*24*t,te-Pe*24*t),e.closePath(),e.fill()}e.strokeStyle=O,e.lineWidth=5.5*t,e.lineCap="round",e.lineJoin="round",e.beginPath();for(let h=0;h<=u;h++)h===0?e.moveTo(g[h].x*s,g[h].y*l):e.lineTo(g[h].x*s,g[h].y*l);e.lineTo(A.x*s,A.y*l),e.stroke(),e.strokeStyle=I,e.lineWidth=2*t,e.setLineDash([5*t,3.5*t]),e.beginPath();for(let h=0;h<=u;h++)h===0?e.moveTo(g[h].x*s,g[h].y*l):e.lineTo(g[h].x*s,g[h].y*l);e.lineTo(A.x*s,A.y*l),e.stroke(),e.setLineDash([]);const w=A.x*s,T=A.y*l;for(let h=0;h<=u;h++){const B=g[h],X=B.x*s,G=B.y*l,ee=B.timeUtc==="2026-11-02T22:40Z",te=B.timeUtc==="2026-11-02T21:56Z",he=B.timeUtc==="2026-11-02T23:54Z";if(ee){const se=C?0:K*14%18;e.strokeStyle=S,e.lineWidth=1.35*t,e.beginPath(),e.arc(X,G,(10+se*.65)*t,0,Math.PI*2),e.stroke(),e.strokeStyle=v?"rgba(168,95,0,0.36)":"rgba(255,176,0,0.34)",e.beginPath(),e.arc(X,G,(20+se*.95)*t,0,Math.PI*2),e.stroke()}e.fillStyle=ee?S:I,e.beginPath(),e.arc(X,G,(ee?4.4:te||he?3.2:2.1)*t,0,Math.PI*2),e.fill();const we=d<.995&&Math.hypot(X-w,G-T)<48*t;if((te||he)&&!we){e.font=`${Math.round(12*t)}px "IBM Plex Mono", ui-monospace, monospace`,e.textBaseline="middle",e.textAlign="right";const se=te?i?"1:56 PM · MUTINY":"1:56 PM · MUTINY BAY":i?"3:54 PM · NORTH":"3:54 PM · NORTHBOUND",ye=he?i?Math.max(44*t,G+18*t):Math.max(24*t,G+4*t):i?Math.min(l-54*t,G-4*t):Math.min(l-46*t,G);N(e,se,X-(i?11:10)*t,ye,I,o,t)}}const R=g[Math.max(0,u-1)],D=A.x*s-R.x*s,k=A.y*l-R.y*l,q=Math.hypot(D,k)||1,pe=D/q,xe=k/q,Te=C?0:(K*8.5+d*26)%13;for(let h=1;h<=3;h++){const B=(8+h*13+Te)*t,X=Math.max(.04,(.44-h*.11)*(1-Te/24));e.strokeStyle=v?`rgba(12,92,130,${X.toFixed(2)})`:`rgba(107,224,255,${X.toFixed(2)})`,e.lineWidth=1.15*t,e.beginPath(),e.arc(w,T,B,0,Math.PI*2),e.stroke()}const Se=17*t,ve=w+pe*Se,Me=T+xe*Se;e.strokeStyle=S,e.lineWidth=1.7*t,e.beginPath(),e.moveTo(w,T),e.lineTo(ve,Me),e.lineTo(ve-(pe*5.5-xe*4.2)*t,Me-(xe*5.5+pe*4.2)*t),e.moveTo(ve,Me),e.lineTo(ve-(pe*5.5+xe*4.2)*t,Me-(xe*5.5-pe*4.2)*t),e.stroke(),e.fillStyle="#ffffff",e.beginPath(),e.arc(w,T,3.6*t,0,Math.PI*2),e.fill(),e.strokeStyle=S,e.lineWidth=1.6*t,e.beginPath(),e.arc(w,T,7.2*t,0,Math.PI*2),e.stroke();const Q=g[Math.min(c,Math.round(M))];if(d<.995&&Q){const h=V(Q.timeUtc);e.font=`600 ${Math.round(12*t)}px "IBM Plex Mono", ui-monospace, monospace`,e.textBaseline="middle",e.textAlign="right",N(e,i?`${h} · LIVE FIX`:`${h} PST · T37As/T99s`,w-14*t,Math.max(26*t,Math.min(l-48*t,T)),"#ffffff",o,t)}if(Q&&L.onProgress){const h=V(Q.timeUtc),B=Q.timeUtc==="2026-11-02T22:40Z"?"2:40 PM PST · Bush Point verified sighting":Q.timeUtc==="2026-11-02T21:56Z"?"1:56 PM PST · Mutiny Bay northbound":Q.timeUtc==="2026-11-02T23:54Z"?"3:54 PM PST · Admiralty Head northbound":`${h} PST · T37As & T99s (${Q.direction||"transit"})`;L.onProgress(d,B)}}const f=[...ue.shorePoints||[],...(ue.landmarks||[]).filter(c=>c.id==="marrowstone")],y=new Set;e.font=`${Math.round(12*t)}px "IBM Plex Mono", ui-monospace, monospace`,e.textBaseline="middle",f.forEach(c=>{if(y.has(c.id))return;y.add(c.id);const M=c.x*s,u=c.y*l,E=c.id==="bush-point";if(e.fillStyle=E?S:p,e.fillRect(M-2*t,u-2*t,4*t,4*t),J.has(c.id)){if(i&&c.id==="marrowstone")return;const A=E?i?"BUSH PT · 2:40 PM":"BUSH POINT · 2:40 PM HIT":c.name.toUpperCase(),w=c.id==="point-wilson"?!1:c.id==="fort-casey"||E?!0:c.x<.62;e.textAlign=w?"left":"right";const T=c.id==="fort-casey"||c.id==="point-wilson"?18*t:24*t,R=i?l-34*t:l-38*t,D=Math.max(T,Math.min(R,u));N(e,A,M+(w?11*t:-10*t),D,E?S:m,o,t)}}),e.font=`${Math.round(12*t)}px "IBM Plex Mono", ui-monospace, monospace`,e.textAlign="left",e.textBaseline="bottom",N(e,i?"ADMIRALTY INLET · 25 M ISOBATHS · 2 NOV TRANSIT":"ADMIRALTY INLET · 44.7 × 29.6 KM · 25 M ISOBATHS · 2 NOV T37As/T99s",(i?12:16)*t,l-11*t,m,o,t,s-(i?24:32)*t),e.restore()},ae=a=>{if(P=0,!Y||document.hidden||C)return;H||(H=a);const i=Math.min(.05,(a-H)*.001);H=a,K+=i*$,b&&(d+=i*.12,d>=1&&(d=1,b=!1)),Z(),Y&&!document.hidden&&!C&&(P=requestAnimationFrame(ae))},fe=()=>{!P&&Y&&!document.hidden&&!C&&(H=0,P=requestAnimationFrame(ae))},de=new ResizeObserver(()=>Z());de.observe(r);const re=new IntersectionObserver(a=>{Y=a[0]?.isIntersecting??!0,Y&&!C?fe():!Y&&P&&(cancelAnimationFrame(P),P=0)},{threshold:.01});return re.observe(r),Z(),C||fe(),{setFace(a){F=a,le(),Z()},setProgress(a){b=!1,d=Math.max(0,Math.min(1,a)),Z()},setPlaying(a){if(a&&C){b=!1;const i=[0,.625,.6875,1];d=i.find(s=>s>d+.03)??i[0],Z();return}b=a,b&&(d>=.99&&(d=.04),fe())},destroy(){P&&cancelAnimationFrame(P),de.disconnect(),re.disconnect()}}}export{De as a,Re as m};
