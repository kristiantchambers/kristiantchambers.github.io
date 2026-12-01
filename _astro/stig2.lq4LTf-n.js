import{S as We,b as bo,p as yo,s as to,h as ta,g as da,c as ao,m as aa,d as wo,e as Mo,f as So}from"./palettes.B-owThVk.js";const Aa=["law","mass","quiet","orbital","strata"],To={law:"Native Law",mass:"Focal Mass",quiet:"Quiet Field",orbital:"Orbital Incident",strata:"Directional Flow"},ut=6,mt=5,Re=2,ht=96,dt=110,so={HOLD:.35,TRAVEL:7.4,STEP:.56};function _o(t){const{HOLD:a,TRAVEL:r}=so,i=a+r,m=Math.max(0,t),f=Math.floor(m/i),p=m-f*i;if(p<a)return{step:f,nextStep:f+1,morph:0,phase:"HOLD",elapsed:p,span:a,progress:p/a};const g=Math.max(0,Math.min(1,(p-a)/r)),h=g*g*g*(g*(g*6-15)+10);return{step:f,nextStep:f+1,morph:h,phase:"TRAVEL",elapsed:p-a,span:r,progress:g}}function io(t){let a=t>>>0;return a^=a>>>16,a=Math.imul(a,2146121005),a^=a>>>15,a=Math.imul(a,2221713035),a^=a>>>16,a>>>0}function fe(t,a){return io(t>>>0^Math.imul(a|0,2654435761))/4294967296}function ka(t){let a=t^61^t>>>16;return a=a+(a<<3)>>>0,a^=a>>>4,a=Math.imul(a,668265261),a^=a>>>15,(a>>>0)/4294967296}function pt(t,a,r,i){return io(i>>>0^Math.imul(t|0,2654435761)^Math.imul(a|0,2246822519)^Math.imul(r|0,3266489917))/4294967296}function Ea(t){return t*t*t*(t*(t*6-15)+10)}function Tt(t,a,r){return t+(a-t)*r}function vt(t,a,r,i){const m=Math.floor(t),f=Math.floor(a),p=Math.floor(r),g=Ea(t-m),h=Ea(a-f),_=Ea(r-p),U=pt(m,f,p,i),v=pt(m+1,f,p,i),oe=pt(m,f+1,p,i),P=pt(m+1,f+1,p,i),N=pt(m,f,p+1,i),me=pt(m+1,f,p+1,i),re=pt(m,f+1,p+1,i),ve=pt(m+1,f+1,p+1,i);return Tt(Tt(Tt(U,v,g),Tt(oe,P,g),h),Tt(Tt(N,me,g),Tt(re,ve,g),h),_)}function Le(t,a,r,i){return .667*vt(t,a,r,i)+.333*vt(t*2.03+5.1,a*2.03+9.3,r*2.03+1.7,i+101)}function _t(t,a,r,i){const f=vt(t,a,r,i),p=vt(t*2.03+5.1,a*2.03+9.3,r*2.03+1.7,i+101),g=Math.min(1,Math.max(0,.5+2*(f-.5)));return .5+.5803*(.667*f+.666*g*p-.5)}function Q(t){return t<0?0:t>1?1:t}const oa=new Map,ra=new Map;function Ro(t,a,r){const i=Math.max(.45,Math.min(2.6,r||1.6)),m=Math.max(8,Math.round(Math.max(4,a)*1.96)),f=Math.max(10,Math.round(m/i*1.24)),p=m*Re,g=f*Re,h=Math.round((16-m)*.5)*Re,_=Math.round((22-f)*.5)*Re,U=`${t}|${p}|${g}|${h}|${_}`,v=oa.get(U);if(v)return v;const oe=3,P=5,N=.88,me=.9,re=(Math.imul(3,2654435761)^Math.imul(5,2246822507))>>>0,ve=new Map,Se=new Map,pe=new Map,ne=new Map,S=[],$=(c,n,x)=>ka((t^re^Math.imul(c|0,1640531513)^Math.imul(n|0,2654435761)^Math.imul(x+1|0,2246822519))>>>0),Y=(c,n)=>{const x=`${c},${n}`,E=ve.get(x);if(E!==void 0)return E;const y=Math.floor(c/oe),B=Math.floor(n/P);let l="",R=1/0;for(let b=B-2;b<=B+2;b++)for(let d=y-2;d<=y+2;d++){const W=(d+.5)*oe+($(d,b,0)-.5)*oe*N,T=(b+.5)*P+($(d,b,1)-.5)*P*me,G=$(d,b,3),L=G<.36?.5:G<.62?1.72:G<.84?.82:1.24,H=G<.36?1.76:G<.62?.56:G<.84?1.36:.88,he=($(d,b,4)-.45)*.28,C=Math.abs(c+.5-W)/(oe*L),w=Math.abs(n+.5-T)/(P*H),Z=Math.max(C,w),q=Math.hypot(C,w)*.72,ie=Z*.9+q*.1+he+.03*$(d,b,2);ie<R&&(R=ie,l=`${d}:${b}`)}return ve.set(x,l),l},ge=(c,n)=>{const x=`${c},${n}`,E=Se.get(x);if(E)return E;const y=Y(c,n);let B=c,l=c,R=0;for(;R++<48&&Y(B-1,n)===y;)B--;for(R=0;R++<48&&Y(l+1,n)===y;)l++;const b={owner:y,left:B,right:l};for(let d=B;d<=l;d++)Se.set(`${d},${n}`,b);return b},ye=(c,n)=>c.owner===n.owner&&c.left===n.left&&c.right===n.right,I=(c,n)=>{const x=`${c},${n}`,E=pe.get(x);if(E)return E;const y=ge(c,n);let B=n,l=n,R=0;for(;R++<48&&ye(y,ge(c,B-1));)B--;for(R=0;R++<48&&ye(y,ge(c,l+1));)l++;const b=`n:${y.owner}:${y.left}:${y.right}:${B}:${l}`,d=[y.left*Re,B*Re,(y.right-y.left+1)*Re,(l-B+1)*Re,b];for(let W=B;W<=l;W++)for(let T=y.left;T<=y.right;T++)pe.set(`${T},${W}`,d);return d},ee=c=>{const n=ne.get(c[4]);if(n!==void 0)return n;const x=S.length;return ne.set(c[4],x),S.push(c),x},te=h,z=h+p,Ge=_,xe=_+g,Je=Math.floor(te/Re)-1,le=Math.floor((z-1)/Re)+1,Ue=Math.floor(Ge/Re)-1,Ze=Math.floor((xe-1)/Re)+1;for(let c=Ue;c<=Ze;c++)for(let n=Je;n<=le;){const x=I(n,c);ee(x),n=Math.max(n+1,Math.floor((x[0]+x[2])/Re))}const je=S.length;for(let c=0;c<je;c++){const n=S[c],x=n[0]/Re,E=(n[0]+n[2])/Re,y=n[1]/Re,B=(n[1]+n[3])/Re;for(let l=y;l<B;l++)ee(I(x-1,l)),ee(I(E,l));for(let l=x;l<E;l++)ee(I(l,y-1)),ee(I(l,B));ee(I(x-1,y-1)),ee(I(E,y-1)),ee(I(x-1,B)),ee(I(E,B))}let K=te,j=z,Ne=Ge,De=xe;for(let c=0;c<S.length;c++){const n=S[c];n[0]<K&&(K=n[0]),n[0]+n[2]>j&&(j=n[0]+n[2]),n[1]<Ne&&(Ne=n[1]),n[1]+n[3]>De&&(De=n[1]+n[3])}const O=Math.floor(K),X=Math.floor(Ne),ce=Math.ceil(j)-O,se=Math.ceil(De)-X,we=new Int32Array(ce*se);we.fill(-1);for(let c=0;c<S.length;c++){const n=S[c],x=Math.max(0,Math.floor(n[0])-O),E=Math.min(ce,Math.ceil(n[0]+n[2])-O),y=Math.max(0,Math.floor(n[1])-X),B=Math.min(se,Math.ceil(n[1]+n[3])-X);for(let l=y;l<B;l++)we.fill(c,l*ce+x,l*ce+E)}const k=(c,n)=>{const x=c-O,E=n-X;if(x>=0&&x<ce&&E>=0&&E<se)return we[E*ce+x];const y=I(Math.floor(c/Re),Math.floor(n/Re));return ne.get(y[4])??-1},Xe=new Array(S.length);for(let c=0;c<S.length;c++)Xe[c]={left:[],right:[],down:[],up:[],sides:[],corners:[]};const Te=(c,n,x,E)=>{if(x<0||x===c)return;const y=Xe[c];n!=="corners"&&!y[n].includes(x)&&y[n].push(x),y[E].includes(x)||y[E].push(x)};for(let c=0;c<S.length;c++){const n=S[c],x=n[0],E=n[0]+n[2],y=n[1],B=n[1]+n[3];for(let l=y;l<B;l+=Re)Te(c,"left",k(x-1,l),"sides"),Te(c,"right",k(E,l),"sides");for(let l=x;l<E;l+=Re)Te(c,"down",k(l,y-1),"sides"),Te(c,"up",k(l,B),"sides");Te(c,"corners",k(x-1,y-1),"corners"),Te(c,"corners",k(E,y-1),"corners"),Te(c,"corners",k(x-1,B),"corners"),Te(c,"corners",k(E,B),"corners")}const Oe={cells:S,neighbors:Xe,fcols:p,frows:g,ofx:h,ofy:_,owner:we,ownerX0:O,ownerY0:X,ownerW:ce,ownerH:se};if(oa.size>48){const c=oa.keys().next().value;c!==void 0&&oa.delete(c)}return oa.set(U,Oe),Oe}function Lo(t,a,r){const i=fe(t,11)*Math.PI*2,m=Math.cos(i),f=Math.sin(i),p=.18+.16*fe(t,12),g=fe(t,13)<.5?.12+.18*fe(t,14):.42+.22*fe(t,14),h=.7+.3*fe(t,15),_=fe(t,16)*8,U=fe(t,17)*8,v=dt/mt/(ht/ut),oe=(S,$,Y,ge=1)=>{const ye=S/ut*ge,I=$/mt*ge,ee=(Le(ye*.04+11,I*.04+37,Y*.2,t+12101)-.5)*7,te=(Le(ye*.04+71,I*.04+19,Y*.2,t+12103)-.5)*7,z=ye+ee,Ge=I+te,xe=Le(z*.055+fe(t,12111)*7,Ge*.055-fe(t,12113)*5,Y*.18,t+12117),Je=Le(z*.14+31,Ge*.14+7,Y*.24,t+12119),le=Math.sin(z*.085+Ge*.055+fe(t,12123)*6.283185307179586+Y*.09)*.5+.5;return xe*.72+Je*.18+le*.1},P=(S,$,Y)=>{const ge=S/ut,ye=$/mt,I=Le(ge*.075+43,ye*.075+17,Y*.12,t+12203),ee=Le(ge*.14+7,ye*.14+67,Y*.17,t+12211),te=I*.76+ee*.24,z=Q((te-.25)/.25);return z*z*(3-2*z)},me=(fe(t,12307)<.5?1:-1)*(.44+.52*fe(t,12309)),re=Math.cos(me),ve=Math.sin(me),Se=(fe(t,12127)<.5?1:-1)*(.52+.44*fe(t,12129)),pe=Math.cos(Se),ne=Math.sin(Se);return(S,$)=>{if(a==="mass"){const K=S/ut,j=$/mt,Ne=(Le(K*.048+13,j*.048+31,r*.18,t+12131)-.5)*6.8,De=(Le(K*.048+67,j*.048+11,r*.18,t+12137)-.5)*6.8,O=K+Ne,X=j+De,ce=pe*O+ne*X,se=-ne*O+pe*X,we=Math.pow(Q(1-Math.abs(Le(ce*.072+19,se*.046+43,r*.22,t+12143)*2-1)),1.65),k=Math.pow(Q(1-Math.abs(Le(se*.108+7,ce*.086+53,r*.26,t+12149)*2-1)),1.85),Xe=oe(S,$,r,.78),Te=Math.abs(Math.sin(ce*.175+Le(O*.092+5,X*.092+29,r*.15,t+12157)*2.15+fe(t,47)*6.2831853)),Oe=Math.pow(Q(1-Te*1.48),2.25);return Xe*.42+we*.36+k*.24-Oe*.34}if(a==="quiet"){const K=S/ut,j=$/mt,Ne=pe*K+ne*j,De=-ne*K+pe*j,O=oe(S,$,r,.96),X=Math.pow(Q(1-Math.abs(Le(Ne*.088+11,De*.068+37,r*.22,t+12223)*2-1)),1.75),ce=P(S,$,r),se=Le(K*.085+83,j*.085+23,r*.21,t+12217);return(O*.74+X*.26)*(1-.92*ce)+se*.05*(1-ce)}if(a==="orbital"){const K=S/ut-ht/ut*.5,j=$/mt-dt/mt*.5,Ne=(vt(K*.028+17,j*.028+41,r*.2,t+12001)-.5)*6,De=(vt(K*.028+63,j*.028+11,r*.2,t+12003)-.5)*6,O=K+Ne,X=j+De,ce=_t(O*.095+13,X*.095+37,r*.34,t+12011),se=_t(O*.082+71,X*.082+19,r*.29,t+12013),we=_t(O*.045+31,X*.045+7,r*.22,t+12017),k=Math.pow(Q(1-Math.abs(Le((pe*O+ne*X)*.085+23,(-ne*O+pe*X)*.065+9,r*.24,t+12029)*2-1)),1.9),Xe=Math.hypot(ce-.62,se-.6),Te=Math.hypot(ce-.36,se-.38),Oe=Math.exp(-Xe*Xe*54),c=Math.exp(-Math.abs(Xe-.18)*28),n=Math.exp(-Te*Te*46);return we*.42+ce*.16+se*.11+k*.24+Oe*.32+c*.06-n*.24}if(a==="strata"){const K=S/ut,j=$/mt,Ne=Le(K*.04+3,j*.04+79,r*.18,t+12301)-.5,De=Le(K*.04+53,j*.04+5,r*.18,t+12303)-.5,O=K+De*9.5,X=j-Ne*9.5,ce=O*re+X*ve,se=-O*ve+X*re,we=ce*.44+Le(O*.115+29,X*.115+13,r*.16,t+12311)*2.85+r*.12,k=Math.pow(Q(Math.sin(we)*.5+.5),1.72),Xe=Math.pow(Q(1-Math.abs(Le(se*.095+17,ce*.065+41,r*.2,t+12323)*2-1)),2.1),Te=Le((O+Ne*6.5)*.072+21,(X+De*6.5)*.072+42,r*.22,t+12317),Oe=Math.pow(Q(Math.sin(se*.26+Le(O*.08,X*.08,r*.14,t+12329)*1.9)*.5+.5),3);return Te*.24+k*.52+Xe*.28-Oe*.22}const Y=S/ht-.5,ge=($/dt-.5)*v,ye=(vt(7.3+Y*1.55,3.1+ge*1.55,r*.5,t+303)-.5)*(p*1.18),I=(vt(1.9+Y*1.55,9.7+ge*1.55,r*.5,t+404)-.5)*(p*1.18),ee=Y+ye,te=ge+I,z=m*ee+f*te,Ge=-f*ee+m*te,xe=h*1.38,Je=_t(_+z*xe,U+Ge*xe,r,t),le=Math.pow(Q(1-Math.abs(_t(_+z*xe*1.18+20,U+Ge*xe*1.18+20,r,t+77)*2-1)),1.55),Ue=Math.pow(Q(1-Math.abs(_t(_-Ge*xe*1.52+47,U+z*xe*1.32+13,r*.8,t+191)*2-1)),2.05),Ze=Math.pow(Q(1-Math.abs(_t(_+z*xe*.85+61,U+Ge*xe*1.75+29,r*.6,t+263)*2-1)),2.6);let je=Je*.34+le*(.42+g*.24)+Ue*.24-Ze*.28;return je+=.16*(Le(S/ht*.65+41,$/dt*.65+73,r*.25,t+909)-.5),je}}function Ao(t,a,r,i){const m=`${t}|${a}|${r.toFixed(4)}`,f=ra.get(m);if(f)return f;const p=4096,g=new Float64Array(p);for(let v=0;v<p;v++){const oe=((v&63)+.25+.5*ka(v*2+1))/64,P=((v>>6&63)+.25+.5*ka(v*2+2))/64;g[v]=i((oe*4-1.5)*ht,(P*4-1.5)*dt)}g.sort();const h=g[Math.floor(p*.02)],_=g[Math.floor(p*.98)],U={lo:h,hi:_};if(ra.size>64){const v=ra.keys().next().value;v!==void 0&&ra.delete(v)}return ra.set(m,U),U}function Eo(t,a,r,i,m,f,p,g){const h=t.width/Math.max(1,t.height),_=h>f?t.height*f:t.width,U=h>f?t.height:t.width/f,v=(t.width-_)*.5,oe=(t.height-U)*.5,P=Math.cos(p)*Math.cos(g),N=Math.sin(p)*Math.cos(g),me=Math.sin(g),re=t.pixels;let ve=0,Se=0,pe=0,ne=0;for(let Y=0;Y<4;Y++){const ge=Q(r+(Y+.5)/4*(m-r)),ye=Math.min(t.height-1,Math.max(0,Math.floor(oe+(1-ge)*U)));for(let I=0;I<4;I++){const ee=Q(a+(I+.5)/4*(i-a)),te=Math.min(t.width-1,Math.max(0,Math.floor(v+ee*_))),z=(ye*t.width+te)*4;ve+=re[z]/255*2-1,Se+=re[z+1]/255*2-1,pe+=re[z+2]/255,ne++}}ve/=ne,Se/=ne,pe/=ne;const S=1/Math.hypot(ve,Se,.58),$=Q((ve*P+Se*N+.58*me)*S);return Math.pow(Q($*.68+pe*.32),1.18)}function no(t){const{seed:a,palette:r,family:i,gridCols:m,aspect:f,zStep:p,face:g,source:h}=t,_=We[r]??We.carbon,U=Ro(a,m,f),{cells:v,neighbors:oe,fcols:P,frows:N,ofx:me,ofy:re}=U,Se=fe(a,18)*8+p*so.STEP,pe=fe(a,21),ne=1.72+.68*pe,S=.54+.06*fe(a,22),$=_.sig.gain+_.sig.gainVar*(pe*2-1),Y=_.sig.bias+_.sig.biasVar*(fe(a,22)*2-1),ge=ne+($-ne)*.08,ye=S+(Y-S)*.24,I=g==="chassis"?Math.max(1.74,ge*1.02):Math.max(1.88,ge*1.08),ee=g==="chassis"?Math.max(.5,Math.min(.58,ye-.01)):Math.max(.54,Math.min(.64,ye+.025)),te=new Float32Array(v.length),z=new Float32Array(v.length),Ge=new Uint8Array(v.length),xe=new Uint8Array(v.length),Je=!!(h&&h.kind==="pilgrim"),le=Je?384:m>=34?160:128,Ue=Math.max(64,Math.round(le/Math.max(.5,Math.min(2.4,f||1.2)))),Ze=new Float32Array(le*Ue),je=Je?new Float32Array(le*Ue):null,K=Je?new Float32Array(le*Ue):null;if(h&&h.kind==="pilgrim"){const l=-2.25+p*.34,R=.54+.08*Math.sin(p*.7),b=[];for(let ae=0;ae<v.length;ae++){const Ie=v[ae],Qe=(Ie[0]-me)/P,rt=(Ie[0]+Ie[2]-me)/P,At=(Ie[1]-re)/N,J=(Ie[1]+Ie[3]-re)/N,st=Eo(h,Qe,At,rt,J,f,l,R);z[ae]=st,rt>0&&Qe<1&&J>0&&At<1&&b.push(st)}b.sort((ae,Ie)=>ae-Ie);const d=b.length?b[Math.floor(b.length*.03)]:.1,W=b.length?b[Math.floor(b.length*.98)]:.9,T=Math.max(.05,W-d),G=g==="chassis"?ee:Math.max(.49,Math.min(.6,ee-.03)),L=g==="chassis"?Math.max(1.38,I*.88):Math.max(1.48,I*.78),H=ae=>{const Ie=Q((ae-d)/T),Qe=Ie<G?.5*(Ie/G):.5+.5*(Ie-G)/Math.max(1e-4,1-G),rt=Qe<.5?.5*Math.pow(2*Qe,L):1-.5*Math.pow(2*(1-Qe),L);return Math.max(.01,Math.min(.99,rt))};for(let ae=0;ae<v.length;ae++)te[ae]=H(z[ae]);const he=h.width/Math.max(1,h.height),C=he>f?h.height*f:h.width,w=he>f?h.height:h.width/f,Z=(h.width-C)*.5,q=(h.height-w)*.5,ie=h.pixels,$e=Math.cos(l)*Math.cos(R),Ke=Math.sin(l)*Math.cos(R),_e=Math.sin(R);for(let ae=0;ae<Ue;ae++){const Ie=(ae+.5)/Ue,Qe=Math.min(h.height-1,Math.max(0,Math.floor(q+(1-Ie)*w)));for(let rt=0;rt<le;rt++){const At=(rt+.5)/le,J=Math.min(h.width-1,Math.max(0,Math.floor(Z+At*C))),st=(Qe*h.width+J)*4,gt=ie[st]/255*2-1,Et=ie[st+1]/255*2-1,Ye=ie[st+2]/255,Ae=1/Math.hypot(gt,Et,.58),Ee=Q((gt*$e+Et*Ke+.58*_e)*Ae),Pt=Math.pow(Q(Ee*.68+Ye*.32),1.18),xt=ae*le+rt;Ze[xt]=H(Pt),je&&K&&(je[xt]=gt,K[xt]=Et)}}}else{const l=Lo(a,i,Se),R=Ao(a,i,Se,l),b=R.lo,d=R.hi,W=Math.max(1e-4,d-b),T=ee,G=C=>{const w=Q((C-b)/W),Z=w<T?.5*(w/Math.max(.08,T)):.5+.5*(w-T)/Math.max(.08,1-T);let q=Z<.5?.5*Math.pow(2*Z,I):1-.5*Math.pow(2*(1-Z),I);return g==="screen"&&q>.76&&(q=.76+(q-.76)*.72),Math.max(.01,Math.min(.99,q))},L=ht*Math.max(.78,Math.min(1.38,(f||1.2)/.8)),H=dt*1.02,he=(C,w,Z)=>{if(!t.heroBias)return Z;if(g==="chassis"){const q=(C-.3)/.44,ie=(w-.28)/.34,$e=Math.exp(-(q*q+ie*ie)*1.12),Ke=Q((w-.84)/.16),_e=Math.max($e*.82,Ke*.62);return Q(Z+(.04-Z)*_e)}else{const q=Q((w-.86)/.14);return q>0&&Z>.46?Z-(Z-.44)*q*.72:Z}};for(let C=0;C<v.length;C++){const w=v[C],Z=(w[0]+w[2]*.5-me)/P,q=(w[1]+w[3]*.5-re)/N,ie=(Z-.5)*L+ht*.5,$e=(q-.5)*H+dt*.5,Ke=l(ie,$e);z[C]=Ke,te[C]=he(Z,q,G(Ke))}for(let C=0;C<Ue;C++){const w=(C+.5)/Ue,Z=(w-.5)*H+dt*.5;for(let q=0;q<le;q++){const ie=(q+.5)/le,$e=(ie-.5)*L+ht*.5;Ze[C*le+q]=he(ie,w,G(l($e,Z)))}}}const j=new Uint8Array(v.length),Ne=new Uint8Array(v.length);for(let l=0;l<v.length;l++){const R=v[l],b=fe((a^Math.imul(R[1]|0,7919)+Math.imul(R[0]|0,104729)>>>0)>>>0,31);Ge[l]=Math.round(b*255),xe[l]=Math.round(fe((a^(Math.imul(R[0]|0,2654435761)^Math.imul(R[1]|0,40503))>>>0)>>>0,53)*255);const d=te[l],W=oe[l];let T=0;for(let L=0;L<W.left.length;L++){const H=d-te[W.left[L]];H>T&&(T=H)}let G=0;for(let L=0;L<W.right.length;L++){const H=d-te[W.right[L]];H>G&&(G=H)}j[l]=T>.12&&d>.22?Math.min(127,Math.max(1,Math.round(Q((T-.11)/.26)*127))):0,Ne[l]=G>.12&&d>.22?128+Math.min(127,Math.max(1,Math.round(Q((G-.11)/.26)*127))):0}const De=g==="chassis"?_.chassisStops:_.stops,O=bo(De),X=_.terr,ce=X.length>1,se=new Uint8Array(v.length);for(let l=0;l<v.length;l++)se[l]=yo(X,te[l]);const we=new Float32Array(v.length*3),k=g==="chassis"?.085:.105,Xe=.2,Te=.72,Oe=.54;for(let l=0;l<v.length;l++){const R=te[l];if(R>Oe)continue;const b=to(O,R),d=oe[l];let W=0,T=[0,0,0];const G=d.sides.length+d.corners.length;for(let L=0;L<G;L++){const H=L>=d.sides.length,he=H?d.corners[L-d.sides.length]:d.sides[L];if(H&&d.sides.includes(he))continue;const C=te[he];if(C<Te||C<=R+Xe||ce&&se[he]===se[l])continue;const w=to(O,C),Z=Math.max(0,w[0]-b[0]),q=Math.max(0,w[1]-b[1]),ie=Math.max(0,w[2]-b[2]),$e=(.2126*Z+.7152*q+.0722*ie)*(H?.72:1);$e>W&&(W=$e,T=w)}if(W>.012){const L=l*3;if(g==="chassis")we[L]=Math.min(.16,Math.max(0,T[0]-b[0])*k*.62),we[L+1]=Math.min(.16,Math.max(0,T[1]-b[1])*k*.62),we[L+2]=Math.min(.16,Math.max(0,T[2]-b[2])*k*.62);else{const H=Math.max(8e-4,Math.max(T[0],T[1],T[2])),he=.2126*b[0]+.7152*b[1]+.0722*b[2],C=.2126*T[0]+.7152*T[1]+.0722*T[2],w=Math.max(0,C-he);we[L]=Math.min(.32,T[0]/H*w*k),we[L+1]=Math.min(.32,T[1]/H*w*k),we[L+2]=Math.min(.32,T[2]/H*w*k)}}}const c=new Uint8Array(P*N*4),n=new Uint8Array(P*N*4),x=[];for(let l=0;l<v.length;l++){const R=v[l],b=R[0]-me,d=R[0]+R[2]-me,W=Math.max(0,b),T=Math.min(P,d),G=Math.max(0,R[1]-re),L=Math.min(N,R[1]+R[3]-re);if(T<=W||L<=G)continue;const H=Math.round(te[l]*255),he=Ge[l],C=xe[l],w=j[l],Z=Ne[l],q=Math.min(255,Math.round(we[l*3]*255)),ie=Math.min(255,Math.round(we[l*3+1]*255)),$e=Math.min(255,Math.round(we[l*3+2]*255));x.push({x:W/P,y:1-L/N,w:(T-W)/P,h:(L-G)/N,s:te[l]});for(let Ke=G;Ke<L;Ke++){let _e=(Ke*P+W)*4;for(let ae=W;ae<T;ae++,_e+=4){const Ie=ae===b?w:ae===d-1?Z:0;c[_e]=H,c[_e+1]=he,c[_e+2]=Ie,c[_e+3]=C,n[_e]=q,n[_e+1]=ie,n[_e+2]=$e,n[_e+3]=255}}}const E=new Uint8Array(le*Ue*4);for(let l=0;l<Ue;l++){const R=Math.max(0,l-1),b=Math.min(Ue-1,l+1);for(let d=0;d<le;d++){const W=Math.max(0,d-1),T=Math.min(le-1,d+1),G=l*le+d,L=Ze[G],H=G*4;if(E[H]=Math.round(Q(L)*255),je&&K)E[H+1]=Math.round(Q(je[G]*.5+.5)*255),E[H+2]=Math.round(Q(K[G]*.5+.5)*255);else{const he=(Ze[l*le+T]-Ze[l*le+W])*.5,C=(Ze[b*le+d]-Ze[R*le+d])*.5;E[H+1]=Math.round(Q(.5+he*2.2)*255),E[H+2]=Math.round(Q(.5+C*2.2)*255)}E[H+3]=255}}const y=.36+.28*fe(a,311),B=.48+.16*fe(a,317);return{fcols:P,frows:N,farW:le,farH:Ue,cellCount:x.length,mullionX:y,transomY:B,fieldRGBA:c,bleedRGBA:n,farRGBA:E,svgCells:x}}const Lt=new Map,Rt=new Map,Ca=new Set,$t=new Map;let lt=null,co=!1,Po=1;function la(){if(co=!0,lt){try{lt.terminate()}catch{}lt=null}if(Ca.clear(),$t.size===0)return;const t=Array.from($t.values());$t.clear();for(const a of t)queueMicrotask(()=>{const r=ia(a.params);a.resolve(r)})}function ko(){if(co||typeof window>"u"||typeof Worker>"u")return null;if(lt)return lt;try{return lt=new Worker(new URL("/_astro/field-worker-BZ6HVxQ-.js",import.meta.url),{type:"module"}),lt.onmessage=t=>{const a=t.data,r=$t.get(a.reqId);if(r)if($t.delete(a.reqId),a.type==="built"){const i={fcols:a.fcols,frows:a.frows,farW:a.farW,farH:a.farH,cellCount:a.cellCount,mullionX:a.mullionX,transomY:a.transomY,fieldRGBA:a.fieldRGBA,bleedRGBA:a.bleedRGBA,farRGBA:a.farRGBA};fo(r.key,i),r.resolve(i)}else r.resolve(ia(r.params))},lt.onerror=()=>{la()},lt.onmessageerror=()=>{la()},lt}catch{return la(),null}}function Ba(t){const a=Math.round(Math.max(.5,Math.min(2.4,t.aspect))*20),r=t.source&&t.source.kind==="pilgrim"?`pil:${t.source.id}`:"abs",i=t.heroBias?"h1":"h0";return`${t.seed}|${t.palette}|${t.family}|${t.gridCols}|${a}|${t.zStep}|${t.face}|${r}|${i}`}function oo(t){return Lt.get(Ba(t))??null}function ia(t){const a=Ba(t),r=Lt.get(a);if(r)return r;const i=no(t),m={fcols:i.fcols,frows:i.frows,farW:i.farW,farH:i.farH,cellCount:i.cellCount,mullionX:i.mullionX,transomY:i.transomY,fieldRGBA:i.fieldRGBA,bleedRGBA:i.bleedRGBA,farRGBA:i.farRGBA};return fo(a,m),m}function fo(t,a){if(Lt.size>=48){const r=Lt.keys().next().value;r!==void 0&&Lt.delete(r)}Lt.set(t,a)}function Pa(t){const a=Ba(t),r=Lt.get(a);if(r)return Promise.resolve(r);const i=Rt.get(a);if(i)return i;const m=ko();if(!m){const h=Promise.resolve().then(()=>ia(t));return Rt.set(a,h),h.finally(()=>Rt.delete(a)),h}let f;if(t.source&&t.source.kind==="pilgrim"){const h=t.source;if(f=h.id,!Ca.has(h.id)){Ca.add(h.id);const _=new Uint8Array(h.pixels);try{m.postMessage({type:"register-tile",tile:{...h,pixels:_}},[_.buffer])}catch{la();const U=Promise.resolve().then(()=>ia(t));return Rt.set(a,U),U.finally(()=>Rt.delete(a)),U}}}const p=Po++,g=new Promise(h=>{$t.set(p,{params:t,key:a,resolve:h});try{m.postMessage({type:"build",reqId:p,params:{seed:t.seed,palette:t.palette,family:t.family,gridCols:t.gridCols,aspect:t.aspect,zStep:t.zStep,face:t.face,heroBias:t.heroBias,pilgrimId:f}})}catch{la()}});return Rt.set(a,g),g.finally(()=>Rt.delete(a)),g}const Co=`#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(POS[gl_VertexID], 0.0, 1.0);
}`,uo=`
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float rnd(vec2 q, float s) {
  return fract(sin(dot(q, vec2(12.9898, 78.233)) + s) * 43758.5453);
}

float vn2(vec2 p, float s) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(rnd(i, s), rnd(i + vec2(1.0, 0.0), s), f.x),
    mix(rnd(i + vec2(0.0, 1.0), s), rnd(i + vec2(1.0, 1.0), s), f.x),
    f.y
  );
}

vec3 toLin(vec3 c) { vec3 x = max(c, vec3(0.0)); return x * x; }
vec3 toSRGB(vec3 c) { return sqrt(max(c, vec3(0.0))); }
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

vec3 hueRotate(vec3 col, float angle) {
  const vec3 k = vec3(0.57735027);
  float c = cos(angle);
  return col * c + cross(k, col) * sin(angle) + k * dot(k, col) * (1.0 - c);
}

float fresnelSchlick(float cosTheta, float ior) {
  float f0 = (ior - 1.0) / (ior + 1.0);
  f0 *= f0;
  return f0 + (1.0 - f0) * pow(1.0 - clamp(cosTheta, 0.0, 1.0), 5.0);
}

// Perceptual OKLab conversion for velvety architectural multi-chamber color choreography
vec3 linToOklab(vec3 c) {
  float l = pow(max(1e-6, 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b), 1.0 / 3.0);
  float m = pow(max(1e-6, 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b), 1.0 / 3.0);
  float s = pow(max(1e-6, 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b), 1.0 / 3.0);
  return vec3(
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
  );
}

vec3 oklabToLin(vec3 lab) {
  float l = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
  float m = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
  float s = lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z;
  float l3 = l * l * l;
  float m3 = m * m * m;
  float s3 = s * s * s;
  return max(vec3(0.0), vec3(
     4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3,
    -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3,
    -0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3
  ));
}

vec3 mixOklabRich(vec3 linA, vec3 linB, float t) {
  vec3 lab = mix(linToOklab(linA), linToOklab(linB), clamp(t, 0.0, 1.0));
  return oklabToLin(lab);
}

// Fine 3-channel multiplicative clumped film emulsion grain (stig2-law.html:10333-10347, frozen/zero boil)
// Sampled in fine physical device pixels with velvety silver-halide core + restrained dye-layer nuance so
// dark & midtone cells feel like museum archival prints (print-01..06.webp) without noisy RGB speckle.
vec3 applyEmulsionGrain(vec3 srgb, vec2 fragCoord, float dpr, float seed, float strength) {
  vec2 gxy = fragCoord / max(1.0, dpr * 0.42);
  float silver = 0.62 * vn2(gxy / 1.45, seed + 17.3) + 0.38 * vn2(gxy / 2.35, seed + 31.1);
  vec3 dye = vec3(
    vn2(gxy / 1.75, seed),
    vn2(gxy / 1.50, seed + 53.7),
    vn2(gxy / 2.05, seed + 91.3)
  );
  vec3 gemul = mix(vec3(silver), dye, 0.18);
  gemul = clamp((gemul - 0.5) * 1.45 + 0.5, 0.0, 1.0);
  float lum = luma(srgb);
  float gcurve = 1.12 * smoothstep(0.05, 0.36, lum) * smoothstep(1.0, 0.52, lum) + 0.08;
  return clamp(srgb * (1.0 + (gemul - 0.5) * strength * gcurve), 0.0, 1.0);
}

vec3 palLin(sampler2D palTex, float s, float stairMix) {
  float c = clamp(s, 0.0, 0.9999);
  float bf = c * 35.0;
  float b0 = floor(bf);
  float b1 = min(b0 + 1.0, 35.0);
  float fr = bf - b0;
  float denom = max(0.08, 1.0 - stairMix);
  float frq = clamp(0.5 + (fr - 0.5) / denom, 0.0, 1.0);
  vec3 c0 = toLin(texture(palTex, vec2((b0 + 0.5) / 36.0, 0.5)).rgb);
  vec3 c1 = toLin(texture(palTex, vec2((b1 + 0.5) / 36.0, 0.5)).rgb);
  return mix(c0, c1, frq);
}

/**
 * Architectural kiln-cast channel glass profiles:
 *  0 = Uniform  (broad architectural cast channels)
 *  1 = Cadence  (rhythmic wide sculptural bay alternating with 3 calm architectural reeds)
 *  2 = Mullion  (delicate dark optical mullion parting calm gallery bay & cast channels)
 *  3 = Transom  (whisper-thin dark optical joint — never a thick grey plastic bar)
 */
vec4 evaluateGlassProfile(vec2 uv, float baseFlutes, float glassMode, float mullionX, float transomY, out float seamHi) {
  float fx = uv.x * baseFlutes;
  float fIdx = floor(fx);
  float fFrac = fract(fx);
  float lensStrength = 1.0;
  float archSeam = 0.0;
  seamHi = 0.0;

  if (glassMode < 0.5) {
    // 0: UNIFORM broad kiln-cast channels
  } else if (glassMode < 1.5) {
    // 1: CADENCE — calm 1 wide bay + 3 broad ribs (not cramped 5-reed chatter)
    float cyclePos = uv.x * (baseFlutes / 4.6);
    float cIdx = floor(cyclePos);
    float u = fract(cyclePos);
    if (u < 0.40)      { fIdx = cIdx * 4.0 + 0.0; fFrac = u / 0.40;          lensStrength = 0.78; }
    else if (u < 0.60) { fIdx = cIdx * 4.0 + 1.0; fFrac = (u - 0.40) / 0.20; lensStrength = 1.00; }
    else if (u < 0.80) { fIdx = cIdx * 4.0 + 2.0; fFrac = (u - 0.60) / 0.20; lensStrength = 1.00; }
    else               { fIdx = cIdx * 4.0 + 3.0; fFrac = (u - 0.80) / 0.20; lensStrength = 0.96; }
  } else if (glassMode < 2.5) {
    // 2: MULLION — fine architectural optical joint
    float dx = uv.x - mullionX;
    archSeam = exp(-pow(dx / 0.0022, 2.0)) * 0.36;
    seamHi   = exp(-pow((dx - 0.0026) / 0.0014, 2.0)) * 0.20;
    bool quietSide = (mullionX < 0.5) ? (uv.x < mullionX) : (uv.x > mullionX);
    if (quietSide) {
      fx = uv.x * (baseFlutes * 0.52);
      fIdx = floor(fx);
      fFrac = fract(fx);
      lensStrength = 0.55;
    } else {
      fx = uv.x * (baseFlutes * 1.05);
      fIdx = floor(fx) + 100.0;
      fFrac = fract(fx);
      lensStrength = 1.02;
    }
  } else {
    // 3: TRANSOM — whisper-thin dark optical glass joint (replaces thick grey <hr> bar)
    float dy = uv.y - transomY;
    archSeam = exp(-pow(dy / 0.0018, 2.0)) * 0.34;
    seamHi   = exp(-pow((dy - 0.0022) / 0.0012, 2.0)) * 0.16;
    float reedCalm = 1.0 - exp(-pow(dy / 0.008, 2.0)) * 0.55;
    if (uv.y > transomY) {
      fx = uv.x * (baseFlutes * 0.56);
      fIdx = floor(fx);
      fFrac = fract(fx);
      lensStrength = 0.54 * reedCalm;
    } else {
      fx = uv.x * (baseFlutes * 1.04);
      fIdx = floor(fx) + 200.0;
      fFrac = fract(fx);
      lensStrength = 1.00 * reedCalm;
    }
  }

  float xNorm = (fFrac - 0.5) * 2.0;
  return vec4(xNorm, fIdx, lensStrength, archSeam);
}
`,Bo=`#version 300 es
precision highp float;

uniform sampler2D u_palTex;
uniform sampler2D u_farA;
uniform sampler2D u_farB;
uniform vec2  u_res;
uniform float u_dpr;
uniform float u_morph;
uniform float u_seed;
uniform float u_face;       // 0 = screen, 1 = chassis
uniform float u_flutes;     // broad architectural bays (~20)
uniform float u_refract;
uniform float u_stratum;    // continuous 0..4 per-section & per-route chamber index
uniform float u_calm;
uniform float u_narrow;
uniform float u_glassMode;
uniform float u_mullionX;
uniform float u_transomY;
uniform vec3  u_absorb;
uniform vec3  u_atmoTint;   // active STIG palette smoked tint (sRGB 0..1)

out vec4 outColor;

${uo}

float sampleFarBlur(vec2 uv, float spread) {
  float s = 0.0;
  float wSum = 0.0;
  for (int i = -2; i <= 2; i++) {
    float fi = float(i);
    float w = exp(-0.34 * fi * fi);
    vec2 p = clamp(uv + vec2(fi * spread, fi * spread * 0.25), vec2(0.008), vec2(0.992));
    float a = texture(u_farA, p).r;
    float b = texture(u_farB, p).r;
    s += mix(a, b, u_morph) * w;
    wSum += w;
  }
  return s / max(wSum, 1e-4);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / max(u_res.y, 1.0);
  float cssW = u_res.x / max(u_dpr, 0.5);
  // Sleek vertical smoked architectural glass reeds (~40-44 across 1440px, ~16 on 390px mobile)
  float baseFlutes = clamp((u_flutes / 40.0) * (cssW / 34.0), 16.0, 56.0);

  float seamHi;
  vec4 gp = evaluateGlassProfile(uv, baseFlutes, u_glassMode, u_mullionX, u_transomY, seamHi);
  float xNorm = gp.x;
  float fIdx = gp.y;
  float lensStr = gp.z;
  float archSeam = gp.w;

  float fw = max(fwidth(uv.x * baseFlutes), 1e-4);
  float nyqAA = smoothstep(0.60, 0.16, fw);
  // Subtle +/-3.5% organic kiln-cast bay thickness & tilt micro-variation
  float fRand = hash11(fIdx * 1.73 + u_seed * 7.1) * 2.0 - 1.0;
  float fVar  = 1.0 + 0.035 * fRand;

  // Smooth cusp-tapered cylindrical normal (zero discontinuous jumps across bay seams)
  float cuspTaper = 1.0 - 0.72 * pow(abs(xNorm), 4.0);
  float nxRef = sin(xNorm * 1.5707963) * cuspTaper * clamp(lensStr, 0.0, 1.06) * nyqAA;
  float nxShd = clamp(xNorm * 0.90 * fVar * clamp(lensStr, 0.0, 1.04), -0.93, 0.93) * nyqAA;
  float nz    = sqrt(max(0.13, 1.0 - nxShd * nxShd));
  float nzRef = sqrt(max(0.20, 1.0 - nxRef * nxRef));
  vec3 Nref = normalize(vec3(nxRef, 0.0, nzRef));
  vec3 I    = vec3(0.0, 0.0, -1.0);

  // Calm physically coherent reed-relative architectural refraction
  float faceScale = (u_face < 0.5) ? 1.0 : 0.64;
  float glassDepth = (0.72 / baseFlutes) * faceScale * clamp(u_refract, 0.65, 1.25) * fVar * clamp(lensStr, 0.0, 1.05);
  vec3 Tg = refract(I, Nref, 1.0 / 1.522);
  vec2 bend = vec2((Tg.x / max(abs(Tg.z), 0.36)) * glassDepth, 0.0);

  // Velvety 5-tap far scalar field with variable-aperture shoulder softening
  float blurSpread = mix(0.020, 0.044, abs(xNorm) * abs(xNorm));
  float sField = sampleFarBlur(uv + bend, blurSpread);
  float sSoft  = sampleFarBlur(uv + bend * 0.35 + vec2(0.0, 0.02), 0.060);
  // Broad slow architectural light pools breathing organically behind the glass
  float lightDrift = smoothstep(0.14, 0.86, sField * 0.66 + sSoft * 0.34);

  // Continuous 5-chamber weights (0=Hero STIG harmony, 1=Work spruce, 2=Heretic/Photo plum, 3=STIG wall, 4=Writing umber)
  float sPos = clamp(u_stratum, 0.0, 4.0);
  float w0 = 1.0 - smoothstep(0.0, 1.0, sPos);
  float w1 = smoothstep(0.0, 1.0, sPos) * (1.0 - smoothstep(1.0, 2.0, sPos));
  float w2 = smoothstep(1.0, 2.0, sPos) * (1.0 - smoothstep(2.0, 3.0, sPos));
  float w3 = smoothstep(2.0, 3.0, sPos) * (1.0 - smoothstep(3.0, 4.0, sPos));
  float w4 = smoothstep(3.0, 4.0, sPos);

  // Asymmetric luminous architectural pools (chiaroscuro depth like 0bc9c74: deep dark obsidian
  // void grounding primary text, luminous colored light pools glowing along outer margins & behind plates!)
  float heroGlow  = exp(-pow((uv.x - 0.88) / 0.28, 2.0) - pow((uv.y - 0.56) / 0.46, 2.0)) * 1.00
                  + exp(-pow((uv.x - 0.06) / 0.20, 2.0) - pow((uv.y - 0.22) / 0.36, 2.0)) * 0.54;
  float workGlow  = exp(-pow((uv.x - 0.90) / 0.28, 2.0) - pow((uv.y - 0.54) / 0.48, 2.0)) * 1.00
                  + exp(-pow((uv.x - 0.05) / 0.22, 2.0) - pow((uv.y - 0.72) / 0.42, 2.0)) * 0.62;
  float photoGlow = exp(-pow((uv.x - 0.89) / 0.28, 2.0) - pow((uv.y - 0.64) / 0.46, 2.0)) * 1.00
                  + exp(-pow((uv.x - 0.07) / 0.20, 2.0) - pow((uv.y - 0.28) / 0.42, 2.0)) * 0.56;
  float stigGlow  = exp(-pow((uv.x - 0.86) / 0.30, 2.0) - pow((uv.y - 0.52) / 0.48, 2.0)) * 1.00
                  + exp(-pow((uv.x - 0.06) / 0.22, 2.0) - pow((uv.y - 0.42) / 0.44, 2.0)) * 0.60;
  float writeGlow = exp(-pow((uv.x - 0.90) / 0.26, 2.0) - pow((uv.y - 0.44) / 0.48, 2.0)) * 1.00
                  + exp(-pow((uv.x - 0.05) / 0.20, 2.0) - pow((uv.y - 0.70) / 0.42, 2.0)) * 0.54;

  float chamberPocket = w0 * heroGlow + w1 * workGlow + w2 * photoGlow + w3 * stigGlow + w4 * writeGlow;
  float edgeRim = exp(-pow((uv.x - 0.96) / 0.16, 2.0)) * 0.74 + exp(-pow((uv.x - 0.02) / 0.12, 2.0)) * 0.46;
  float pocket = clamp(max(chamberPocket, edgeRim), 0.0, 1.0);

  // Deep velvety obsidian shadow corridor directly under primary reading columns (invisible edge,
  // ZERO cards, APCA Lc >= 90 while outer margins & surrounds visibly glow as colored fluted glass!)
  float textCorridor = exp(-pow((uv.x - 0.43) / 0.27, 2.0)) * (1.0 - u_narrow * 0.56);
  float allow = clamp(pocket * (1.0 - 0.80 * textCorridor) * (1.0 - u_calm * 0.22), 0.02, 1.0);

  // Subtle organic bay-to-bay kiln-cast glass variation (breaks synthetic uniform curtain periodicity)
  float bayVar = 0.86 + 0.28 * hash11(fIdx * 3.17 + u_seed * 2.9);
  float activeReed = clamp(lensStr, 0.0, 1.0);
  float baySeam = smoothstep(0.82, 0.995, abs(xNorm)) * nyqAA * activeReed;
  float bayEdge = (1.0 - nz) * nyqAA * activeReed;
  float ribCrown = exp(-pow((xNorm + 0.16 + 0.08 * fRand) / 0.42, 2.0)) * nyqAA * activeReed;
  // ONE broad, ultra-soft architectural grazing veil sweeping diagonally across the chamber
  float broadVeil = exp(-pow((uv.x * 0.58 + uv.y * 0.36 - 0.56 - sPos * 0.03) / 0.36, 2.0));

  vec3 finalCol;
  if (u_face < 0.5) {
    // ── SCREEN: DIMENSIONAL CHIAROSCURO SMOKED ARCHITECTURAL GLASS CHAMBERS ──
    // Deep obsidian crystal grounds (~0.008..0.015 sRGB) contrasting richly against luminous
    // backlit jewel pools along the outer bays & plate surrounds (15:1 depth, zero flat drapes!).
    vec3 tintSrgb = clamp(u_atmoTint * 1.92, vec3(0.09), vec3(0.56));
    vec3 g0 = toLin(mix(vec3(0.012, 0.011, 0.014), u_atmoTint * 0.09, 0.55));
    vec3 l0 = toLin(tintSrgb);
    // Chamber 1: Rich Luminous Mineral Emerald-Spruce (Pilgrim & Work)
    vec3 g1 = toLin(vec3(0.009, 0.018, 0.016));
    vec3 l1 = toLin(vec3(0.095, 0.425, 0.345));
    // Chamber 2: Deep Glowing Plum-Aubergine (Heretic & Photography)
    vec3 g2 = toLin(vec3(0.018, 0.009, 0.020));
    vec3 l2 = toLin(vec3(0.495, 0.125, 0.375));
    // Chamber 3: Active STIG Jewel Harmony (STIG Exhibition Wall & /fields/ Studio)
    vec3 g3 = g0;
    vec3 l3 = l0;
    // Chamber 4: Warm Smoked Amber-Bronze (Writing, Archive, About & Colophon)
    vec3 g4 = toLin(vec3(0.020, 0.014, 0.010));
    vec3 l4 = toLin(vec3(0.495, 0.275, 0.115));

    // Blend adjacent chambers smoothly in OKLab so hue shifts stay jewel-rich and never go muddy gray
    vec3 chamberGround;
    vec3 chamberLight;
    if (sPos < 1.0) {
      chamberGround = mixOklabRich(g0, g1, sPos);
      chamberLight  = mixOklabRich(l0, l1, sPos);
    } else if (sPos < 2.0) {
      chamberGround = mixOklabRich(g1, g2, sPos - 1.0);
      chamberLight  = mixOklabRich(l1, l2, sPos - 1.0);
    } else if (sPos < 3.0) {
      chamberGround = mixOklabRich(g2, g3, sPos - 2.0);
      chamberLight  = mixOklabRich(l2, l3, sPos - 2.0);
    } else {
      chamberGround = mixOklabRich(g3, g4, sPos - 3.0);
      chamberLight  = mixOklabRich(l3, l4, sPos - 3.0);
    }

    // Genuine chiaroscuro pool weighting: shadow center drops cleanly into obsidian; lit bays bloom richly
    float poolIntensity = clamp(allow * (0.28 + 0.72 * lightDrift) * bayVar, 0.0, 1.0);
    vec3 backLight = mixOklabRich(chamberGround, chamberLight, pow(poolIntensity, 1.12));

    // Beer-Lambert smoked crystal wall thickness + G8 Void Law + G10 frosted backlit re-emission
    vec3 smokedAbsorb = mix(vec3(0.38, 0.42, 0.46), u_absorb, 0.42);
    float pathLen = 0.12 + 1.45 * bayEdge + 0.52 * baySeam;
    vec3 beer = exp(-smokedAbsorb * pathLen * 0.92);
    vec3 transmitted = backLight * beer;
    float eLum = luma(transmitted);
    // G8 Void Law: dark shadow center stays velvety calm obsidian; lit color pools reveal sculpted curved crystal ribs!
    float litMask = smoothstep(0.0025, 0.036, eLum);
    vec3 reEmit = (vec3(1.0) - beer) * transmitted * 0.54 * litMask;

    // Emitter-sourced curved bay crown & Fresnel shimmer strictly gated by backlit pool illumination
    float fres = fresnelSchlick(nz, 1.522);
    float poolMod = clamp(lightDrift * 0.70 + broadVeil * 0.30, 0.12, 1.0);
    vec3 crownGlow = chamberLight * (0.16 * ribCrown + 0.22 * fres * bayEdge) * poolIntensity * poolMod * (0.20 + 0.80 * litMask);

    vec3 lin = transmitted + reEmit + crownGlow;
    // Physical TIR flute valley recess — visible wherever colored light crosses a bay, quiet in shadow voids
    float ribRecess = (baySeam * 0.28 + bayEdge * 0.12) * (0.22 + 0.78 * litMask);
    lin *= 1.0 - ribRecess;
    lin = mix(lin, lin * 0.50, archSeam * 0.72);
    lin += chamberLight * seamHi * 0.20 * litMask;

    // Shoulder-only luminous envelope (ZERO shadow lift!): dark center stays genuinely velvety obsidian
    // (APCA Lc >= 92), while outer luminous bays bloom richly up to 0.18 linear so subpages feel architectural!
    float lOut = luma(lin);
    float capY = mix(0.018, 0.18, allow);
    float knee = capY * 0.62;
    if (lOut > knee) {
      float mapped = knee + (capY - knee) * (1.0 - exp(-(lOut - knee) / max(capY - knee, 0.01)));
      lin *= mapped / max(lOut, 1e-5);
    }

    finalCol = toSRGB(clamp(lin, 0.0, 1.0));
    finalCol = applyEmulsionGrain(finalCol, gl_FragCoord.xy, u_dpr, u_seed, 0.048);
  } else {
    // ── CHASSIS: WARM ARCHIVAL RAG-BONE VELLUM × SUNLIT ACID-ETCHED ARCHITECTURAL BAYS ──
    vec3 v0 = toLin(vec3(0.952, 0.940, 0.916)); // sunlit limestone bone
    vec3 t0 = toLin(mix(vec3(0.875, 0.840, 0.794), vec3(0.75) + u_atmoTint * 0.60, 0.50));
    vec3 v1 = toLin(vec3(0.944, 0.949, 0.936)); // pale celadon mineral vellum
    vec3 t1 = toLin(vec3(0.836, 0.878, 0.854));
    vec3 v2 = toLin(vec3(0.950, 0.937, 0.930)); // dusty rose-plum archival stock
    vec3 t2 = toLin(vec3(0.878, 0.830, 0.844));
    vec3 v3 = toLin(vec3(0.950, 0.941, 0.922)); // STIG rag stock
    vec3 t3 = t0;
    vec3 v4 = toLin(vec3(0.954, 0.945, 0.924)); // warm rag ivory (writing)
    vec3 t4 = toLin(vec3(0.888, 0.862, 0.822));

    vec3 paperBase;
    vec3 paperTint;
    if (sPos < 1.0) {
      paperBase = mixOklabRich(v0, v1, sPos);
      paperTint = mixOklabRich(t0, t1, sPos);
    } else if (sPos < 2.0) {
      paperBase = mixOklabRich(v1, v2, sPos - 1.0);
      paperTint = mixOklabRich(t1, t2, sPos - 1.0);
    } else if (sPos < 3.0) {
      paperBase = mixOklabRich(v2, v3, sPos - 2.0);
      paperTint = mixOklabRich(t2, t3, sPos - 2.0);
    } else {
      paperBase = mixOklabRich(v3, v4, sPos - 3.0);
      paperTint = mixOklabRich(t3, t4, sPos - 3.0);
    }

    vec3 lin = mixOklabRich(paperBase, paperTint, (0.18 + 0.82 * lightDrift) * allow * 0.78 * bayVar);
    // Tactile matte acid-etched architectural glass ribs visible softly along sunlit margin bays
    float bayEtch = (baySeam * 0.024 + bayEdge * 0.014) * (0.24 + 0.76 * allow);
    lin *= (1.0 - bayEtch);
    lin += vec3(0.015, 0.014, 0.011) * (0.45 * ribCrown + 0.55 * broadVeil) * (1.0 - bayEdge) * (0.35 + 0.65 * allow);
    lin = mix(lin, lin * 0.94, archSeam * 0.55);

    finalCol = toSRGB(clamp(lin, 0.0, 1.0));
    finalCol = applyEmulsionGrain(finalCol, gl_FragCoord.xy, u_dpr, u_seed, 0.034);
  }

  outColor = vec4(finalCol, 1.0);
}`,Go=`#version 300 es
precision highp float;

uniform sampler2D u_palTex;   // 36x1 RGBA8 NEAREST
uniform sampler2D u_fieldA;   // fcols x frows RGBA8 NEAREST (R=scalar, G=jitter, B=cliffRail, A=cellHash)
uniform sampler2D u_fieldB;   // next flow keyframe
uniform sampler2D u_bleedA;   // fcols x frows RGBA8 NEAREST (RGB=v2.32.0 discrete whole-cell linear bleed)
uniform sampler2D u_bleedB;   // next flow keyframe bleed
uniform sampler2D u_farA;     // continuous far plane LINEAR (R=scalar, G=nx/dx, B=ny/dy)
uniform sampler2D u_farB;     // next flow keyframe far plane
uniform sampler2D u_titleTex; // 2x Retina crossing-title alpha mask for live optical refraction
uniform vec2  u_res;
uniform vec2  u_grid;         // (fcols, frows)
uniform float u_dpr;
uniform float u_morph;        // punctuated flow morph 0..1
uniform float u_seed;
uniform float u_face;         // 0 = screen, 1 = chassis
uniform float u_material;     // 0 = Optical Pane, 1 = Cast Channels, 2 = Moru Smoked Glass
uniform float u_flutes;       // channel glass bay count (18..42)
uniform float u_strands;      // optical pane carrier strand count (~102)
uniform float u_refract;      // Calm 0.72 / Std 1.0 / Deep 1.32
uniform float u_glassMode;    // 0 uniform, 1 cadence, 2 mullion, 3 transom
uniform float u_mullionX;
uniform float u_transomY;
uniform vec2  u_pointer;      // 120 Hz smoothly damped pointer (0..1) for subtle grazing light sweep
uniform float u_heroMode;     // 1.0 on full-bleed STIG/4 optical threshold, 0.0 on Studio specimen
uniform float u_pilgrimMode;  // 0.0..1.0 continuous blend for Dual-Plane Pilgrim terrain refraction
uniform vec2  u_pilgrimSlots; // (slotAIsPilgrim, slotBIsPilgrim) for clean Pilgrim <-> Abstract & Pilgrim <-> Pilgrim morphs
uniform float u_transDir;     // 0.0 = serene ambient drift, +1.0 = advancing column curtain, -1.0 = returning column curtain
uniform float u_scrollDrift;  // smoothly damped parallax drift (-0.03..0.03) along the deep glass plane
uniform float u_hasTitle;     // 1.0 when u_titleTex carries monumental optical typography
uniform float u_breath;       // 120 Hz continuous optical light-breath phase (seconds)
uniform float u_audio;        // 0..1 optional music-reactive breathing envelope
uniform float u_scrollVel;    // damped scroll velocity for subtle crystal refraction shear
uniform vec3  u_absorb;
uniform vec3  u_emitPaper;    // warm paper white for u_ceil/u_hotdesat (sRGB 0..1)
uniform vec3  u_railCol;

out vec4 outColor;

${uo}

struct FieldSample {
  float s;
  float jv;
  float rail;
  float hash;
  vec3 bleed;
};

float decodeCliffHairline(float encoded, float texFracX, float texelPx) {
  float raw = floor(encoded * 255.0 + 0.5);
  if (raw < 0.5) return 0.0;
  float edgePx = max(1.6, 2.1 * u_dpr * 0.72);
  if (raw < 127.5) {
    float strength = raw / 127.0;
    float distPx = texFracX * texelPx;
    return strength * (1.0 - smoothstep(edgePx * 0.30, edgePx, distPx));
  }
  float strength = (raw - 128.0) / 127.0;
  float distPx = (1.0 - texFracX) * texelPx;
  return strength * (1.0 - smoothstep(edgePx * 0.30, edgePx, distPx));
}

/**
 * Wave-staggered per-cell cascade factor (0..1).
 * - Ambient flow (u_transDir == 0): serene diagonal drift along the seed's tectonic axis.
 * - Step / scene transitions (u_transDir != 0): graceful 16-column architectural optical curtain
 *   sweeping smoothly across the Casey grille with a soft per-slab phase stagger.
 */
float cellCascadeT(vec2 cUv, float cellHash) {
  if (u_morph <= 0.0005) return 0.0;
  if (u_morph >= 0.9995) return 1.0;
  float delay;
  if (abs(u_transDir) > 0.25) {
    float colIdx = floor(cUv.x * 16.0) / 15.0;
    float sweep = (u_transDir > 0.0)
      ? (colIdx * 0.62 + (1.0 - cUv.y) * 0.38)
      : ((1.0 - colIdx) * 0.62 + cUv.y * 0.38);
    delay = clamp(sweep * 0.56 + cellHash * 0.14, 0.0, 0.70);
  } else {
    float ang = u_seed * 1.6180339;
    vec2 axis = vec2(cos(ang), sin(ang));
    float proj = clamp(dot(cUv - 0.5, axis) * 0.64 + 0.5, 0.0, 1.0);
    delay = clamp(proj * 0.46 + cellHash * 0.24, 0.0, 0.70);
  }
  float localM = clamp((u_morph - delay) / max(0.16, 1.0 - delay), 0.0, 1.0);
  return localM * localM * localM * (localM * (localM * 6.0 - 15.0) + 10.0);
}

/** Delicate luminous leading-edge shimmer strictly on columns actively turning over during a step transition. */
float transWaveGlow(vec2 cUv, float cellHash) {
  if (abs(u_transDir) < 0.25 || u_morph <= 0.002 || u_morph >= 0.998) return 0.0;
  float lm = cellCascadeT(cUv, cellHash);
  return sin(lm * 3.14159265) * 0.58;
}

FieldSample sampleCellField(vec2 uv) {
  vec2 cUv = clamp(uv, vec2(0.001), vec2(0.999));
  vec4 fA = texture(u_fieldA, cUv);
  vec4 fB = texture(u_fieldB, cUv);
  vec3 bA = texture(u_bleedA, cUv).rgb;
  vec3 bB = texture(u_bleedB, cUv).rgb;
  float lm = cellCascadeT(cUv, fA.a);
  float texFracX = fract(cUv.x * u_grid.x);
  float texelPx = u_res.x / max(u_grid.x, 1.0);
  float railA = decodeCliffHairline(fA.b, texFracX, texelPx);
  float railB = decodeCliffHairline(fB.b, texFracX, texelPx);
  FieldSample fs;
  fs.s     = mix(fA.r, fB.r, lm);
  fs.jv    = mix(fA.g, fB.g, lm);
  fs.rail  = mix(railA, railB, lm);
  fs.hash  = fA.a;
  fs.bleed = mix(bA, bB, lm);
  return fs;
}

float sampleFarScalar(vec2 uv) {
  vec2 cUv = clamp(uv, vec2(0.004), vec2(0.996));
  float lm = cellCascadeT(cUv, 0.5);
  return mix(texture(u_farA, cUv).r, texture(u_farB, cUv).r, lm);
}

/**
 * True Raking-Sun Relit Macro Luminance for Dual-Plane Pilgrim Mode:
 * Evaluates the SAME normal-relit relief (evalPilgrimDeepPlane) over a wide 9-tap aperture so
 * sunlit peach canyon walls trigger clean deep-carbon lettering instead of washing out pale white!
 */
vec3 evalPilgrimDeepPlane(vec2 uv, vec2 ptrShift, out float ridgeOut) {
  // Living figure-8 laminar camera drift + damped scroll parallax behind the fluted glass
  vec2 laminarDrift = vec2(
    sin(u_breath * 0.145 + 0.4) * 0.020 + cos(u_breath * 0.088) * 0.006,
    cos(u_breath * 0.112) * 0.015 + u_scrollDrift
  );
  vec2 cUv = clamp(uv + laminarDrift, vec2(0.004), vec2(0.996));
  vec4 pA = texture(u_farA, cUv);
  vec4 pB = texture(u_farB, cUv);
  float deepLm = cellCascadeT(cUv, 0.35);
  vec4 p;
  if (u_pilgrimSlots.x > 0.5 && u_pilgrimSlots.y > 0.5) {
    p = mix(pA, pB, deepLm);
  } else if (u_pilgrimSlots.y > 0.5) {
    p = pB;
  } else {
    p = pA;
  }
  float nx = p.g * 2.0 - 1.0;
  float ny = p.b * 2.0 - 1.0;
  float nz = sqrt(max(0.06, 1.0 - nx * nx - ny * ny));
  vec3 N = normalize(vec3(nx, ny, nz));
  // Autonomous grazing twilight sun orbit (~26s / ~42s incommensurate harmonics) so ridges visibly relight while still
  float bAng = sin(u_breath * 0.24) * (0.62 + u_audio * 0.18) + cos(u_breath * 0.149) * 0.24;
  float bEl  = cos(u_breath * 0.175) * 0.22 + sin(u_breath * 0.108) * 0.09;
  vec3 L = normalize(vec3(-0.56 + ptrShift.x * 0.42 + bAng, 0.48 + ptrShift.y * 0.34 + bEl, 0.48 + bEl * 0.25));
  float ndl = clamp(dot(N, L), 0.0, 1.0);
  float rim = clamp(sqrt(nx * nx + ny * ny), 0.0, 1.0);
  float relPulse = 0.045 * sin(u_breath * 0.19 + uv.x * 1.4 - uv.y * 0.9);
  float relief = clamp(p.r * 0.45 + pow(ndl, 1.18) * 0.55 + rim * 0.16 - 0.09 + relPulse, 0.01, 0.99);
  ridgeOut = relief;
  return palLin(u_palTex, relief, 0.04);
}

float samplePilgrimRelitMacroLum(vec2 uv, vec2 ptrShift) {
  vec2 stepUv = vec2(0.028, 0.036);
  float lAcc = 0.0;
  float wAcc = 0.0;
  for (int iy = -1; iy <= 1; iy++) {
    for (int ix = -1; ix <= 1; ix++) {
      float w = (ix == 0 && iy == 0) ? 2.2 : ((ix == 0 || iy == 0) ? 1.2 : 0.7);
      vec2 p = clamp(uv + vec2(float(ix), float(iy)) * stepUv, vec2(0.006), vec2(0.994));
      float rOut;
      vec3 tCol = evalPilgrimDeepPlane(p, ptrShift, rOut);
      lAcc += luma(tCol) * w;
      wAcc += w;
    }
  }
  return lAcc / max(wAcc, 1e-4);
}

/**
 * Optical Stained-Glass Beer-Lambert Fusion for Dual-Plane Pilgrim mode (ZERO flat 56/44 Photoshop alpha blend!).
 * Dark canyon gorges stay deep abyssal velvet while sunlit canyon ridges blaze filtered through colored STIG crystal slabs.
 */
vec3 fusePilgrimOptical(vec3 slabLin, vec3 deepTerrain, float ridgeLit, float face) {
  if (face < 0.5) {
    float slabY = max(luma(slabLin), 0.015);
    vec3 slabFilter = clamp(slabLin / max(slabY, 0.14), vec3(0.28), vec3(1.65));
    float gorgeMask = smoothstep(0.08, 0.72, ridgeLit);
    vec3 filteredTerrain = deepTerrain * mix(vec3(0.58), slabFilter, 0.62);
    return filteredTerrain * (0.42 + 0.88 * gorgeMask) + slabLin * (0.14 + 0.38 * gorgeMask);
  } else {
    vec3 ragBone = toLin(vec3(0.949, 0.937, 0.910));
    vec3 tSlab = clamp(slabLin / max(ragBone, vec3(0.01)), vec3(0.08), vec3(1.0));
    vec3 tTerr = clamp(deepTerrain / max(ragBone, vec3(0.01)), vec3(0.08), vec3(1.0));
    return ragBone * pow(tTerr, vec3(0.76)) * pow(tSlab, vec3(0.58));
  }
}

/**
 * Linear-light emitter evaluation: evaluates palette LUT separately for A and B keyframes and
 * blends in linear emitted light along the cell cascade wave (NEVER sweeps through rainbow mid-stops!).
 */
vec3 evalEmitter(vec2 uv, float stairMix, out FieldSample fs) {
  vec2 cUv = clamp(uv, vec2(0.001), vec2(0.999));
  vec4 fA = texture(u_fieldA, cUv);
  vec4 fB = texture(u_fieldB, cUv);
  vec3 bA = texture(u_bleedA, cUv).rgb;
  vec3 bB = texture(u_bleedB, cUv).rgb;
  float lm = cellCascadeT(cUv, fA.a);
  float texFracX = fract(cUv.x * u_grid.x);
  float texelPx = u_res.x / max(u_grid.x, 1.0);
  float railA = decodeCliffHairline(fA.b, texFracX, texelPx);
  float railB = decodeCliffHairline(fB.b, texFracX, texelPx);

  fs.s     = mix(fA.r, fB.r, lm);
  fs.jv    = mix(fA.g, fB.g, lm);
  fs.rail  = mix(railA, railB, lm);
  fs.hash  = fA.a;
  fs.bleed = mix(bA, bB, lm);

  vec3 colA = palLin(u_palTex, fA.r, stairMix);
  vec3 col = (lm > 0.001) ? mix(colA, palLin(u_palTex, fB.r, stairMix), lm) : colA;
  col *= 0.960 + 0.080 * fs.jv;
  if (fs.rail > 0.02) {
    vec3 railLin = toLin(u_railCol);
    float rW = fs.rail * ((u_face < 0.5) ? 0.62 : 0.48);
    col = mix(col, railLin, rW);
  }
  // v2.32.0 Discrete whole-cell linear bleed
  if (u_face < 0.5) {
    col = min(col + fs.bleed, vec3(1.12));
  } else {
    col = min(col + fs.bleed * 0.42, vec3(1.02));
  }
  return col;
}

/**
 * G8 Pane Transmission (stig2-law.html:9268-9282) — silk-fine luminous print/phosphor carrier
 */
vec3 paneTransmission(float px, float pitch, float drive, float aa, float e, float weftK, out float sIdxOut) {
  float sIdx = floor(px / pitch);
  sIdxOut = sIdx;
  float sR2 = rnd(vec2(sIdx, 17.0), u_seed) * 2.0 - 1.0;
  float stripPos = fract(px / pitch) - 0.14 * sR2;
  // Silk-fine phosphor strand profile: crisp woven luminous threads inside broad tectonic slabs (portrait.webp DNA)
  float halfW = mix(0.34, 0.42, drive);
  float dist = abs(stripPos - 0.5);
  float mask = 1.0 - smoothstep(halfW - max(0.15, e), halfW + max(0.05, e), dist);
  float jit = 1.0 + 0.068 * (rnd(vec2(sIdx, 1.0), u_seed) * 2.0 - 1.0);
  float sup = 1.0 + 0.042 * (0.5 + 0.5 * cos(6.2831853 * px / (u_res.x / 24.0)));
  mask *= jit * sup;
  if (aa < 0.9995) {
    mask = mix(clamp(2.0 * (halfW - 0.02), 0.0, 1.0), mask, aa);
  }
  mask = clamp(mask, 0.0, 1.0);
  float T = mix(1.0, 0.04, mask) * weftK;
  // Canonical print-grade groove modulation (0.86) matching portrait.webp & print-01..06 fine strand clarity
  return exp(-0.86 * vec3(0.92, 1.00, 1.12) * T);
}

/**
 * stig2-law.html:10356-10599 Cinematic split-tone grade + hue-preserving shoulder +
 * warm paper roll-off (u_hotdesat) + chroma-ceiling roll-off (u_ceil).
 */
vec3 applyScreenPrintFinish(vec3 col) {
  col = max(col, vec3(0.0));
  // 10b. Hue-preserving luminance shoulder (L0 = 0.80)
  float L = luma(col);
  if (L > 0.80) {
    float Lc = 0.80 + 0.20 * (1.0 - exp(-(L - 0.80) / 0.20));
    col *= Lc / max(L, 1e-4);
  }
  // Cinematic split-tone grade (warm shadows, cool highlights, subtle midtone compression)
  float gL = luma(col);
  vec3 warmSh = vec3(1.045, 0.96, 0.90);
  vec3 coolHi = vec3(0.955, 0.99, 1.05);
  col *= mix(vec3(1.0), mix(warmSh, coolHi, smoothstep(0.15, 0.78, gL)), 0.58);
  float mDesat = smoothstep(0.24, 0.50, gL) * smoothstep(0.82, 0.56, gL);
  col = mix(col, vec3(gL), mDesat * 0.075);

  // 11c. Hot light goes warm paper white at equal luminance (u_hotdesat)
  float hL = luma(col);
  float emitY = max(luma(u_emitPaper), 1e-4);
  col = mix(col, u_emitPaper * (hL / emitY), 0.30 * smoothstep(0.70, 0.99, hL));

  // 11b. Chroma ceiling roll-off about pixel's own luminance (u_ceil: never flat hue-clipped plates)
  float cmx = max(max(col.r, col.g), col.b);
  if (cmx > 0.86) {
    float knee = 0.86 + 0.14 * (1.0 - exp(-(cmx - 0.86) / 0.14));
    float cLg = max(luma(col), 1e-4);
    float ct = clamp((knee - cLg) / max(cmx - cLg, 1e-4), 0.0, 1.0);
    col = mix(vec3(cLg), col, ct);
  }
  return clamp(col, 0.0, 1.0);
}

/**
 * 5-Tap 2D Rotated-Grid Supersampled In-Medium Optical Title Compositor:
 * - Razor-smooth curved glyph bowls in BOTH X & Y (eliminates 1px horizontal/vertical stair-steps).
 * - Uses pre-carrier low-pass macroLum + razor-sharp optical polarity crossover + subtle etched-glass
 *   contrast cushion so letters NEVER wash into mid-grey mud (r/K/e), NEVER barcode-shred on
 *   Paper silk strands, and NEVER dissolve into canyon confetti on Dual-Plane Pilgrim!
 */
float sampleTitleAA(vec2 tUv) {
  if (tUv.x <= 0.001 || tUv.x >= 0.999 || tUv.y <= 0.001 || tUv.y >= 0.999) return 0.0;
  vec2 px = vec2(0.42 / max(u_res.x, 1.0), 0.42 / max(u_res.y, 1.0));
  float c0 = texture(u_titleTex, tUv).a;
  float c1 = texture(u_titleTex, clamp(tUv + vec2( px.x,  px.y * 0.75), 0.0, 1.0)).a;
  float c2 = texture(u_titleTex, clamp(tUv + vec2(-px.x,  px.y * 0.75), 0.0, 1.0)).a;
  float c3 = texture(u_titleTex, clamp(tUv + vec2( px.x, -px.y * 0.75), 0.0, 1.0)).a;
  float c4 = texture(u_titleTex, clamp(tUv + vec2(-px.x, -px.y * 0.75), 0.0, 1.0)).a;
  return c0 * 0.44 + (c1 + c2 + c3 + c4) * 0.14;
}

float sampleTitleCushion(vec2 tUv) {
  if (tUv.x <= 0.002 || tUv.x >= 0.998 || tUv.y <= 0.002 || tUv.y >= 0.998) return 0.0;
  // Tight 1.1px optical cushion footprint so zero smoky halo bleeds outside glyph strokes!
  vec2 sp = vec2(1.1 * u_dpr / max(u_res.x, 1.0), 1.1 * u_dpr / max(u_res.y, 1.0));
  float a = 0.0;
  a += texture(u_titleTex, clamp(tUv + vec2( sp.x,  sp.y), 0.0, 1.0)).a;
  a += texture(u_titleTex, clamp(tUv + vec2(-sp.x,  sp.y), 0.0, 1.0)).a;
  a += texture(u_titleTex, clamp(tUv + vec2( sp.x, -sp.y), 0.0, 1.0)).a;
  a += texture(u_titleTex, clamp(tUv + vec2(-sp.x, -sp.y), 0.0, 1.0)).a;
  a += texture(u_titleTex, clamp(tUv + vec2( sp.x * 1.5, 0.0), 0.0, 1.0)).a * 0.65;
  a += texture(u_titleTex, clamp(tUv + vec2(-sp.x * 1.5, 0.0), 0.0, 1.0)).a * 0.65;
  a += texture(u_titleTex, clamp(tUv + vec2(0.0,  sp.y * 1.5), 0.0, 1.0)).a * 0.65;
  a += texture(u_titleTex, clamp(tUv + vec2(0.0, -sp.y * 1.5), 0.0, 1.0)).a * 0.65;
  return clamp(a / 6.6, 0.0, 1.0);
}

vec3 compositeInMediumTitle(
  vec3 sceneLin,
  vec2 uv,
  vec2 disp,
  vec2 abbe,
  float cellScalar,
  float pilgrimRelitLum,
  out float glyphMaskOut
) {
  glyphMaskOut = 0.0;
  if (u_hasTitle < 0.5) return sceneLin;
  vec2 baseT = vec2(uv.x, 1.0 - uv.y);
  vec2 d = vec2(disp.x, -disp.y);
  vec2 ab = vec2(abbe.x, -abbe.y);
  float aR = sampleTitleAA(baseT + d + ab);
  float aG = sampleTitleAA(baseT + d);
  float aB = sampleTitleAA(baseT + d - ab);
  float pMix = clamp(u_pilgrimMode, 0.0, 1.0);
  float cushion = (pMix > 0.01) ? sampleTitleCushion(baseT + d) * pMix : 0.0;
  float aMax = max(aR, max(aG, aB));
  glyphMaskOut = clamp(aG, 0.0, 1.0);
  if (aMax < 0.004 && cushion < 0.008) return sceneLin;

  vec3 glyphA = vec3(aR, aG, aB);
  // STRICT DISCRETE CELL-QUANTIZED BINARY POLARITY (ZERO curved diagonal ramp or mid-grey crossover!):
  // Every pixel inside an architectural STIG cell evaluates the EXACT same discrete slab luminance,
  // snapping cleanly at crisp physical slab edges between two high-contrast poles (>= 5.5:1)!
  float cellLum = luma(palLin(u_palTex, cellScalar, 0.04));
  float blendedLum = mix(cellLum, pilgrimRelitLum, pMix);

  if (u_face < 0.5) {
    vec3 warmBoneLin = toLin(vec3(0.985, 0.974, 0.950));
    vec3 deepInkLin  = toLin(vec3(0.032, 0.020, 0.026));
    float hiPlate = step(mix(0.320, 0.310, pMix), blendedLum);
    vec3 baseScene = sceneLin;
    if (pMix > 0.01 && cushion > 0.008) {
      float veilAmt = clamp(cushion * 0.34, 0.0, 0.34);
      vec3 calmDark = sceneLin * 0.44;
      vec3 calmLit  = mix(sceneLin, warmBoneLin * 0.78, 0.34);
      baseScene = mix(sceneLin, mix(calmDark, calmLit, hiPlate), veilAmt);
    }
    vec3 inkLin = mix(warmBoneLin, deepInkLin, hiPlate);
    float edgeBevel = clamp(aMax - min(aR, min(aG, aB)), 0.0, 1.0);
    vec3 outLin = mix(baseScene, inkLin, glyphA * 0.99);
    outLin += warmBoneLin * edgeBevel * 0.045 * (1.0 - hiPlate);
    return outLin;
  } else {
    // Sunlit Paper polarity: razor-sharp discrete binary letterpress ink (#14110f on sunlit rag,
    // luminous cotton rag #faf7f0 on deep wine/aubergine slabs) — ZERO milky outer halo smudge!
    vec3 darkInkLin = toLin(vec3(0.044, 0.038, 0.033));
    vec3 boneInkLin = toLin(vec3(0.980, 0.970, 0.946));
    float deepInkPlate = 1.0 - step(0.215, blendedLum);
    vec3 inkLin = mix(darkInkLin, boneInkLin, deepInkPlate);
    vec3 baseScene = sceneLin;
    if (pMix > 0.01 && cushion > 0.01) {
      float veilAmt = clamp(cushion * 0.30, 0.0, 0.30);
      vec3 calmRag = mix(sceneLin, boneInkLin * 0.94, 0.40);
      vec3 calmDeep = sceneLin * 0.54;
      baseScene = mix(sceneLin, mix(calmRag, calmDeep, deepInkPlate), veilAmt);
    }
    return mix(baseScene, inkLin, glyphA * 0.99);
  }
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / max(u_res.y, 1.0);
  float cssW = u_res.x / max(u_dpr, 0.5);
  vec2 dc = uv - 0.5;
  float r2 = dot(dc, dc);
  // Exact 1-module UV step matching TEX_SUB = 2 in field-core.ts
  vec2 cellUV = vec2(2.0, 2.0) / max(u_grid, vec2(2.0));
  // 120 Hz smoothly damped pointer + autonomous irrational-period gallery light waves + spatial atmospheric tide
  vec2 ptrShift = (u_pointer - 0.5) * ((u_heroMode > 0.5) ? 1.0 : 0.38);
  float breathWave = sin(u_breath * 0.31) * (0.24 + u_audio * 0.14) + cos(u_breath * 0.192) * 0.13;
  float counterWave = cos(u_breath * 0.235 + 1.1) * 0.22 - sin(u_breath * 0.145) * 0.11;
  float tempTide = sin(uv.x * 2.35 - uv.y * 1.45 - u_breath * 0.24) * 0.55
                 + cos(uv.x * 1.55 + uv.y * 2.05 + u_breath * 0.155) * 0.45;
  vec2 breathShift = vec2(
    sin(u_breath * 0.21) * (0.0072 + u_audio * 0.0042) + cos(u_breath * 0.131) * 0.0034,
    cos(u_breath * 0.165) * (0.0054 + u_audio * 0.0030) + clamp(u_scrollVel * 0.0034, -0.010, 0.010)
  );
  float pMixGlobal = clamp(u_pilgrimMode, 0.0, 1.0);
  // Sample Pilgrim relit macro luminance at quantized STIG cell center so polarity locks to slab seams!
  vec2 quantCellUv = clamp((floor(uv / cellUV) + 0.5) * cellUV, vec2(0.01), vec2(0.99));
  float pilgrimRelitLum = (u_hasTitle > 0.5 && pMixGlobal > 0.01) ? samplePilgrimRelitMacroLum(quantCellUv, ptrShift) : 0.2;
  vec3 finalCol;

  if (u_material < 0.5) {
    // ════════════════════════════════════════════════════════════════════════
    // SURFACE 0 · OPTICAL PANE (Canonical portrait.webp & print-01..06 Law)
    // Crisp monumental tectonic slabs traversed by silk-fine ~3.95 CSS px
    // polychromatic phosphor/optical strands + chromatic dispersion step lips!
    // ════════════════════════════════════════════════════════════════════════
    float prefNorm = clamp(u_strands / 102.0, 0.88, 1.08);
    float targetPitchCss = mix(4.15, 3.70, clamp((prefNorm - 0.88) / 0.20, 0.0, 1.0));
    if (u_heroMode < 0.5) targetPitchCss *= 0.94;
    float strands = clamp(cssW / targetPitchCss, 76.0, 640.0);
    float pitch = u_res.x / strands;
    float px = gl_FragCoord.x + u_seed * 1.7;
    float fwx = max(fwidth(px), 1e-4);
    float aa = smoothstep(2.0, 4.2, pitch / fwx);
    float eEdge = fwx / max(pitch, 1.0);
    float gScale = max(1.0, u_dpr * 0.85);
    float weft = 0.5 + 0.5 * cos(6.2831853 * (gl_FragCoord.y / gScale) / 4.2 + u_seed * 1.3);
    float weftK = 1.0 + 0.060 * (weft - 0.5);

    FieldSample fsBase;
    vec3 emitterBase = evalEmitter(uv, 0.22, fsBase);
    float baseLum = luma(toSRGB(emitterBase));
    float drive = smoothstep(0.38, 0.90, baseLum);

    float sIdx;
    vec3 paneTr = paneTransmission(px, pitch, drive, aa, eEdge, weftK, sIdx);

    // v7 Cell-Relief Normal derived from field height gradient + micro-rib slope
    float sHere = sampleFarScalar(uv);
    float gSL = sampleFarScalar(uv - vec2(cellUV.x * 0.85, 0.0));
    float gSR = sampleFarScalar(uv + vec2(cellUV.x * 0.85, 0.0));
    float gSD = sampleFarScalar(uv - vec2(0.0, cellUV.y * 0.85));
    float gSU = sampleFarScalar(uv + vec2(0.0, cellUV.y * 0.85));
    float planeDx = (gSR - gSL) * 0.5;
    float planeDy = (gSU - gSD) * 0.5;

    float ribStep = max(1.0, 1.8 * fwx);
    float dummyIdx;
    float ribL = 1.0 - paneTransmission(px - ribStep, pitch, drive, aa, eEdge, weftK, dummyIdx).r;
    float ribR = 1.0 - paneTransmission(px + ribStep, pitch, drive, aa, eEdge, weftK, dummyIdx).r;
    float ribDx = (ribR - ribL) * 0.5;

    float gRelief = 0.36 * clamp(u_refract, 0.65, 1.35);
    vec2 microBreathN = vec2(sin(u_breath * 0.22) * (0.032 + u_audio * 0.022), cos(u_breath * 0.16) * 0.024);
    vec3 gN = normalize(vec3(-gRelief * (1.45 * planeDx + 0.18 * ribDx) + ptrShift.x * 0.075 + microBreathN.x, -gRelief * (1.25 * planeDy) + ptrShift.y * 0.055 + microBreathN.y, 1.0));
    vec3 gT = refract(vec3(0.0, 0.0, -1.0), gN, 1.0 / 1.522);
    if (dot(gT, gT) < 0.0001) gT = vec3(0.0, 0.0, -1.0);
    float gCos = clamp(gN.z, 0.0, 1.0);
    float gF = fresnelSchlick(gCos, 1.522);
    float gEdge = 1.0 - gCos;

    float cellStep = smoothstep(0.05, 0.22, max(max(abs(gSR - sHere), abs(gSL - sHere)), max(abs(gSU - sHere), abs(gSD - sHere))));
    float cellDepth = mix(1.18, 0.78, smoothstep(0.02, 0.82, sHere));
    vec2 bend = (gT.xy / max(abs(gT.z), 0.34)) * cellUV * (0.14 * u_refract) * cellDepth;

    // Razor-sharp horizontal terrace edges (portrait.webp fidelity — tight sub-pixel sample, zero smear!)
    float roughR = min(cellUV.x, cellUV.y) * 0.018 * clamp(u_refract, 0.65, 1.35);
    FieldSample fsTap1, fsTap2;
    vec3 tapC = evalEmitter(uv + bend, 0.22, fsTap1);
    vec3 tapL = evalEmitter(uv + bend - vec2(roughR, 0.0), 0.22, fsTap2);
    vec3 tapR = evalEmitter(uv + bend + vec2(roughR, 0.0), 0.22, fsTap2);
    vec3 throughLin = tapC * 0.68 + (tapL + tapR) * 0.16;

    // 3-gun lateral prismatic dispersion lips strictly along vertical cell steps (portrait.webp & print-02.webp DNA)
    float cvx = (1.35 * pitch / u_res.x) * clamp(u_refract, 0.65, 1.35);
    FieldSample fsR = sampleCellField(uv + bend - vec2(cvx, 0.0));
    FieldSample fsB = sampleCellField(uv + bend + vec2(cvx, 0.0));
    float edgeDeltaR = abs(fsR.s - fsBase.s);
    float edgeDeltaB = abs(fsB.s - fsBase.s);
    float stepDispMask = smoothstep(0.06, 0.26, max(edgeDeltaR, edgeDeltaB));
    float dR = clamp(fsR.s - fsBase.s, -0.18, 0.18);
    float dB = clamp(fsB.s - fsBase.s, -0.18, 0.18);
    vec3 cRb = palLin(u_palTex, fsBase.s + dR, 0.20);
    vec3 cBb = palLin(u_palTex, fsBase.s + dB, 0.20);
    float convMix = ((u_face < 0.5) ? 0.58 : 0.42) * (0.45 + 0.55 * stepDispMask);
    throughLin = vec3(mix(throughLin.r, cRb.r, convMix), throughLin.g, mix(throughLin.b, cBb.b, convMix));
    // Subtle prismatic coral/cyan refraction lip strictly at sharp vertical cell boundaries (breathes gently as light passes)
    if (stepDispMask > 0.08) {
      float lipDir = clamp((fsR.s - fsB.s) * 4.0, -1.0, 1.0);
      vec3 prismLip = (lipDir > 0.0) ? toLin(vec3(1.0, 0.42, 0.28)) : toLin(vec3(0.28, 0.88, 0.94));
      float titleCalmZone = (u_hasTitle > 0.5) ? smoothstep(0.54, 0.66, uv.x) + (1.0 - smoothstep(0.72, 0.84, uv.y)) : 1.0;
      float prismBreath = 1.0 + 0.18 * sin(u_breath * 0.36 + uv.x * 5.0 - uv.y * 2.5);
      throughLin += prismLip * stepDispMask * abs(lipDir) * ((u_face < 0.5) ? 0.064 : 0.055) * prismBreath * clamp(titleCalmZone, 0.25, 1.0);
    }

    // Dual-Plane Pilgrim Optical Fusion: continuous blend (0..1) so geology dissolves & crystallizes organically across steps!
    if (pMixGlobal > 0.005) {
      vec2 cellPrismStep = vec2(fsBase.jv - 0.5, fsBase.hash - 0.5) * (0.015 * clamp(u_refract, 0.65, 1.35));
      float ridgeLit;
      vec3 deepTerrain = evalPilgrimDeepPlane(uv + bend * 2.1 + cellPrismStep + ptrShift * vec2(-0.008, -0.005) + breathShift, ptrShift, ridgeLit);
      // Calm extreme high-frequency terrain micro-contrast strictly behind the UPPER-LEFT hero title register (uv.y near 1.0 = top of screen!)
      if (u_hasTitle > 0.5) {
        float tz = (1.0 - smoothstep(0.54, 0.74, uv.x)) * smoothstep(0.70, 0.84, uv.y);
        if (tz > 0.001) {
          if (u_face < 0.5) {
            vec3 parentSlabTone = mix(palLin(u_palTex, 0.14, 0.04), throughLin, 0.34);
            deepTerrain = mix(deepTerrain, parentSlabTone, tz * 0.58);
            throughLin = mix(throughLin, parentSlabTone, tz * 0.30);
            emitterBase = mix(emitterBase, parentSlabTone, tz * 0.24);
            ridgeLit = mix(ridgeLit, 0.18, tz * 0.50);
          } else {
            // Sunlit Paper face: open a quiet warm cotton-rag halo directly behind "Kristian Chambers" so canyon seams never shred the letterforms!
            vec3 quietRag = toLin(vec3(0.946, 0.934, 0.906));
            deepTerrain = mix(deepTerrain, quietRag, tz * 0.68);
            throughLin = mix(throughLin, quietRag, tz * 0.52);
            emitterBase = mix(emitterBase, quietRag, tz * 0.52);
            ridgeLit = mix(ridgeLit, 0.08, tz * 0.58);
          }
        }
      }
      vec3 fusedThrough = fusePilgrimOptical(throughLin, deepTerrain, ridgeLit, u_face);
      vec3 fusedEmitter = fusePilgrimOptical(emitterBase, deepTerrain, ridgeLit, u_face);
      throughLin = mix(throughLin, fusedThrough, pMixGlobal);
      emitterBase = mix(emitterBase, fusedEmitter, pMixGlobal);
    }

    // Smooth cell-relief optical refraction for in-medium monumental typography (ZERO sawtooth waves!)
    vec2 titleDisp = clamp(bend * 0.95 + ptrShift * vec2(-0.0018, -0.0012) + breathShift * 0.45, vec2(-0.0055), vec2(0.0055));
    vec2 paneAbbe = vec2((0.45 * u_dpr) / max(u_res.x, 1.0), 0.0);

    if (u_face < 0.5) {
      vec3 gAcc = vec3(0.0);
      float gNorm = 0.0;
      for (int gi = 0; gi < 8; gi++) {
        float ga = float(gi) * 0.7853982;
        vec2 gDir = vec2(cos(ga), sin(ga));
        float dw = 0.25 + 1.95 * abs(cos(ga));
        gNorm += dw;
        for (int gs = 0; gs < 3; gs++) {
          float gRad = (gs == 0) ? 0.55 : (gs == 1) ? 1.45 : 3.20;
          float sT = sampleFarScalar(uv + gDir * cellUV * gRad);
          float gw = ((gs == 0) ? 0.46 : (gs == 1) ? 0.24 : 0.10) * exp(-abs(sT - sHere) * 2.8);
          gAcc += palLin(u_palTex, sT, 0.06) * gw * dw;
        }
      }
      gAcc /= max(gNorm, 1.0);

      vec3 coreScene = mix(emitterBase, throughLin, 0.70);
      // Composite monumental title PHYSICALLY INSIDE the optical medium BEFORE silk carrier ribs & speculars!
      float titleMask = 0.0;
      coreScene = compositeInMediumTitle(coreScene, uv, titleDisp, paneAbbe, fsTap1.s, pilgrimRelitLum, titleMask);

      float eLum = luma(coreScene);
      float ribVis = smoothstep(0.008, 0.085, eLum);
      float hotDissolve = smoothstep(0.50, 0.94, eLum);
      vec3 silkTr = mix(paneTr, vec3(0.985), hotDissolve * 0.36);
      // Attenuate dark carrier grooves gently across letter interiors so crisp etched glass lettering stays velvety
      vec3 carrier = mix(vec3(0.965), silkTr, ribVis * mix(0.84, 0.30, titleMask));

      float gPath = (0.22 + 0.44 * cellDepth) * (1.0 + 0.78 * gEdge);
      vec3 beer = exp(-u_absorb * gPath * 0.32);
      float ifaceT = (1.0 - gF) * (1.0 - 0.30 * gF);

      vec3 carried = coreScene * beer * ifaceT * carrier;
      float hiGuard = 1.0 - 0.58 * smoothstep(0.42, 0.85, eLum);
      // Gate additive optical scatter/re-emission/sheen outside dark glyph interiors so peak highlights never wash out "n" at 1:1!
      float titleGuard = 1.0 - titleMask * 0.92;
      vec3 transport = gAcc * carrier * mix(0.14, 0.28, smoothstep(0.03, 0.45, eLum)) * hiGuard * titleGuard;
      vec3 reEmit = (vec3(1.0) - carrier) * (carried + transport * 0.58) * 0.36 * ribVis * titleGuard;

      vec2 refOff = -gN.xy * cellUV * 0.95;
      vec3 reflectLin = palLin(u_palTex, sampleFarScalar(uv + refOff + breathShift), 0.05);
      float facetEdge = max(gEdge, 0.44 * cellStep) * smoothstep(0.03, 0.26, sHere);
      float liveSheen = exp(-pow((uv.x * 0.56 + uv.y * 0.40 - (0.50 + ptrShift.x * 0.28 + breathWave * 1.18)) / 0.29, 2.0));
      float secondSheen = exp(-pow((uv.x * 0.44 - uv.y * 0.42 - (0.06 + counterWave * 1.15)) / 0.26, 2.0));
      float waveCaustic = transWaveGlow(uv, fsBase.hash) * 0.082;
      float sheenSum = liveSheen * (0.145 + u_audio * 0.08) + secondSheen * 0.088 + waveCaustic;
      vec3 emitterRef = reflectLin * clamp(facetEdge * 0.22 + sheenSum, 0.0, 0.30) * hiGuard * titleGuard;

      float fPick = rnd(vec2(sIdx, 73.0), u_seed);
      float coatGate = smoothstep(0.02, 0.18, eLum) * (1.0 - 0.52 * smoothstep(0.42, 0.88, eLum));
      vec3 lin = carried + transport * 0.40 + reEmit + emitterRef;
      // Travelling spatial atmospheric temperature tide across the 16-column grille (warm golden <-> cool mineral)
      vec3 warmTide = vec3(1.075, 1.005, 0.925);
      vec3 coolTide = vec3(0.925, 1.005, 1.080);
      vec3 tideTint = mix(coolTide, warmTide, clamp(tempTide * 0.5 + 0.5, 0.0, 1.0));
      lin *= mix(vec3(1.0), tideTint, 0.85 * (1.0 - titleMask * 0.85));
      lin *= clamp(1.0 - r2 * 0.12, 0.88, 1.0);

      vec3 srgb = toSRGB(lin);
      // Polychromatic silk sub-thread harmonic nuance (portrait.webp luminous woven strands!)
      srgb = hueRotate(srgb, (floor(fPick * 3.0) - 1.0) * 0.052 * coatGate * aa * (1.0 - titleMask * 0.75));
      srgb = applyScreenPrintFinish(srgb);
      finalCol = applyEmulsionGrain(srgb, gl_FragCoord.xy, u_dpr, u_seed, 0.054);
    } else {
      // ── CHASSIS: EXACT PRINT-02.WEBP LITHOGRAPHIC OVERPRINT LAW ON SUNLIT COTTON RAG ──
      // Bright rag highlights stay pure luminous un-striped cotton rag; mid & deep inks carry silk vertical bite!
      vec3 ragBone = toLin(vec3(0.949, 0.937, 0.910));
      vec3 inkLin = mix(emitterBase, throughLin, 0.66);
      vec3 inkTransmit = clamp(inkLin / max(ragBone, vec3(0.01)), vec3(0.03), vec3(1.0));
      float inkDensity = smoothstep(0.03, 0.52, 1.0 - luma(inkTransmit));
      float strandAmt = clamp(dot(paneTr, vec3(0.3333)), 0.0, 1.0);
      // Preserve delicate cotton-paper intervals & faint vertical rulings across pale Paper slabs (print-02.webp fidelity!)
      float ribGain = mix(0.42, 1.0, smoothstep(0.01, 0.24, inkDensity));
      float strandBite = mix(1.0, mix(0.60, 1.40, 1.0 - strandAmt), ribGain);
      vec3 paperPreTitle = ragBone * pow(inkTransmit, vec3(strandBite));
      // Subtle 4-6% lithographic comb tooth on near-white rag cells matching print-02.webp
      float quietRagTooth = (1.0 - smoothstep(0.01, 0.14, inkDensity)) * (1.0 - strandAmt) * 0.045;
      paperPreTitle *= (1.0 - quietRagTooth);

      // Composite monumental title cleanly over discrete cell polarity (ZERO 4px barcode shredding or milky halo!)
      float titleMask = 0.0;
      vec3 paperLin = compositeInMediumTitle(paperPreTitle, uv, titleDisp, paneAbbe, fsTap1.s, pilgrimRelitLum, titleMask);
      // Apply only a delicate micro-sheen weave across letterforms (never dark jail-bars!)
      float glyphWeave = mix(1.0, 0.96 + 0.04 * strandAmt, titleMask);
      paperLin *= glyphWeave;

      float edgeDepth = (gEdge * 0.16 + cellStep * 0.08) * inkDensity;
      paperLin *= (1.0 - edgeDepth * 0.10);
      // Living daylight grazing veil + subtle warm/cool sky temperature drift across cotton rag
      float paperSun = exp(-pow((uv.x * 0.54 + uv.y * 0.40 - (0.52 + ptrShift.x * 0.24 + breathWave * 1.15)) / 0.33, 2.0));
      float paperCounter = exp(-pow((uv.x * 0.42 - uv.y * 0.40 - (0.08 + counterWave * 1.10)) / 0.30, 2.0));
      float paperWave = transWaveGlow(uv, fsBase.hash);
      vec3 sunTint = toLin(vec3(0.995, 0.982, 0.952));
      paperLin += sunTint * (paperSun * 0.036 + paperCounter * 0.022 + paperWave * 0.026) * (1.0 - inkDensity * 0.58) * (1.0 - titleMask * 0.85);
      vec3 paperWarm = vec3(1.022, 1.002, 0.978);
      vec3 paperCool = vec3(0.978, 1.002, 1.024);
      paperLin *= mix(vec3(1.0), mix(paperCool, paperWarm, clamp(tempTide * 0.5 + 0.5, 0.0, 1.0)), 0.72 * (1.0 - titleMask * 0.85));
      paperLin *= clamp(1.0 - r2 * 0.032, 0.968, 1.0);

      vec3 srgb = toSRGB(clamp(paperLin, 0.0, 1.0));
      finalCol = applyEmulsionGrain(srgb, gl_FragCoord.xy, u_dpr, u_seed, 0.036);
    }
  } else {
    // ════════════════════════════════════════════════════════════════════════
    // SURFACE 1 · CAST CHANNELS (~28–34 Broad Kiln-Cast Architectural U-Channels)
    // SURFACE 2 · MORU GLASS    (~56–68 Crisp Cylindrical Crystal Micro-Flutes)
    // True Dual-Plane Snell Optical Slab:
    //  - Plane 1 (z = -0.32): 100% RAZOR-SHARP refracted STIG cell slabs (ZERO bilinear mud!)
    //  - Plane 2 (z = -1.00): Deep volumetric backscatter strictly through dark shadow valleys,
    //    OR live 120 Hz normal-relit Pilgrim geological ridges in Dual-Plane Pilgrim mode!
    // ════════════════════════════════════════════════════════════════════════
    bool isSmoked = u_material >= 1.5;
    float baseFlutes;
    if (isSmoked) {
      // Moru crystal flutes: ~4–6 flutes inside every 16-col monumental slab (~15.5 CSS px pitch)
      float studioScale = clamp(u_flutes / 24.0, 0.72, 1.55);
      baseFlutes = (u_heroMode > 0.5)
        ? clamp(cssW / 15.5, 22.0, 84.0)
        : clamp((cssW / 15.0) * studioScale, 20.0, 68.0);
    } else {
      // Broad kiln-cast architectural U-Channels: ~2.2 channels per 16-col slab (~32 CSS px pitch)
      baseFlutes = (u_heroMode > 0.5)
        ? clamp(cssW / 32.0, 14.0, 38.0)
        : clamp(u_flutes, 14.0, 42.0) * clamp(aspect / 0.80, 0.75, 1.35);
    }

    float seamHi;
    vec4 gp = evaluateGlassProfile(uv, baseFlutes, isSmoked ? 0.0 : u_glassMode, u_mullionX, u_transomY, seamHi);
    float xNorm = gp.x;
    float fIdx = gp.y;
    float lensStr = gp.z;
    float archSeam = gp.w;

    float fw = max(fwidth(uv.x * baseFlutes), 1e-4);
    float nyqAA = smoothstep(0.58, 0.14, fw);
    float fRand = hash11(fIdx * 1.73 + u_seed * 7.1) * 2.0 - 1.0;
    float fVar = 1.0 + (isSmoked ? 0.026 : 0.036) * fRand;

    float cuspTaper = 1.0 - (isSmoked ? 0.62 : 0.56) * pow(abs(xNorm), 4.0);
    float nxRef = sin(xNorm * 1.5707963) * cuspTaper * clamp(lensStr, 0.0, 1.06) * nyqAA;
    // Tactile 2D figured-glass vertical pillowing for Moru crystal (02-tangerine-moru optical depth!)
    float moruPillowY = isSmoked ? (sin(uv.y * baseFlutes * 0.62 + fIdx * 1.73 + u_seed * 2.1) * 0.24 * (1.0 - 0.5 * abs(xNorm)) * nyqAA) : 0.0;
    float nxShd = clamp(xNorm * (isSmoked ? 0.90 : 0.93) * fVar * clamp(lensStr, 0.0, 1.04), -0.94, 0.94) * nyqAA;
    float nz    = sqrt(max(0.11, 1.0 - nxShd * nxShd - moruPillowY * moruPillowY * 0.35));
    float nzRef = sqrt(max(0.18, 1.0 - nxRef * nxRef - moruPillowY * moruPillowY * 0.35));
    vec3 Nref = normalize(vec3(nxRef, moruPillowY, nzRef));
    vec3 I    = vec3(0.0, 0.0, -1.0);

    float reedW = 1.0 / max(baseFlutes, 1.0);
    float faceScale = (u_face < 0.5) ? 1.0 : 0.82;
    // Tightened optical depth eliminates vertical double-vision ghosting in Cast Channels
    float depthReeds = isSmoked ? 0.84 : 0.72;
    float glassDepth = reedW * depthReeds * faceScale * clamp(u_refract, 0.65, 1.38) * fVar * clamp(lensStr, 0.0, 1.06);
    vec3 Tr = refract(I, Nref, 1.0 / 1.490);
    vec3 Tg = refract(I, Nref, 1.0 / 1.522);
    vec3 Tb = refract(I, Nref, 1.0 / 1.560);

    // Pure physical Snell dispersion ONLY (dispOff = 0.0 so flat channel centers never tear RGB across discrete cells!)
    vec2 ptrParallax = ptrShift * vec2(-0.0055, -0.0030) + breathShift;
    vec2 bendG = vec2((Tg.x / max(abs(Tg.z), 0.34)) * glassDepth, (Tg.y / max(abs(Tg.z), 0.34)) * glassDepth * 0.65) + ptrParallax;
    vec2 bendR = vec2((Tr.x / max(abs(Tr.z), 0.34)) * glassDepth, (Tr.y / max(abs(Tr.z), 0.34)) * glassDepth * 0.65) + ptrParallax;
    vec2 bendB = vec2((Tb.x / max(abs(Tb.z), 0.34)) * glassDepth, (Tb.y / max(abs(Tb.z), 0.34)) * glassDepth * 0.65) + ptrParallax;

    // Tight 3-tap horizontal caustic cone strictly along the curved cylinder — ZERO horizontal slab edge blur!
    float shoulder = pow(abs(xNorm), isSmoked ? 1.85 : 1.55);
    float coneStep = reedW * mix(0.005, isSmoked ? 0.042 : 0.056, shoulder) * clamp(u_refract, 0.65, 1.35) * clamp(lensStr, 0.0, 1.05);
    vec3 coneG = vec3(0.0);
    vec3 coneR = vec3(0.0);
    vec3 coneB = vec3(0.0);
    float wTot = 0.0;
    FieldSample fsCenter;
    for (int k = -1; k <= 1; k++) {
      float fk = float(k);
      float w = (k == 0) ? 1.0 : 0.36;
      vec2 off = vec2(fk * coneStep, 0.0);
      FieldSample fsG, fsR, fsB;
      vec3 cG = evalEmitter(uv + bendG + off, 0.20, fsG);
      vec3 cR = evalEmitter(uv + bendR + off, 0.20, fsR);
      vec3 cB = evalEmitter(uv + bendB + off, 0.20, fsB);
      if (k == 0) fsCenter = fsG;
      coneG += cG * w;
      coneR += cR * w;
      coneB += cB * w;
      wTot += w;
    }
    coneG /= wTot;
    coneR /= wTot;
    coneB /= wTot;

    // Luminance-coherent chromatic guard: prevents discrete NEAREST cell steps from synthesizing out-of-gamut neon magenta!
    float gLum = max(luma(coneG), 0.010);
    float rGuard = smoothstep(0.65, 0.14, abs(luma(coneR) / gLum - 1.0));
    float bGuard = smoothstep(0.65, 0.14, abs(luma(coneB) / gLum - 1.0));
    float dispW = ((u_face < 0.5) ? (isSmoked ? 0.65 : 0.72) : 0.38) * shoulder;
    vec3 refractedLin = vec3(
      mix(coneG.r, coneR.r, dispW * rGuard),
      coneG.g,
      mix(coneG.b, coneB.b, dispW * bGuard)
    );

    // Preserve razor-sharp chromatic cliff hairline at center flute core
    if (fsCenter.rail > 0.04) {
      vec3 railLin = toLin(u_railCol);
      float coreSharp = (1.0 - shoulder * 0.45) * ((u_face < 0.5) ? 0.42 : 0.32);
      refractedLin = mix(refractedLin, railLin, fsCenter.rail * coreSharp);
    }

    // TRUE DUAL-DEPTH OPTICAL SLAB (continuous pMixGlobal blend between Pilgrim relief and abstract volumetric valleys)
    float farS = sampleFarScalar(uv + bendG * 2.10 + ptrParallax * 2.1);
    vec3 farLin = palLin(u_palTex, farS, 0.05);
    float valleyWindow = (u_face < 0.5)
      ? (1.0 - smoothstep(0.03, 0.26, luma(refractedLin))) * 0.22
      : 0.0;
    vec3 abstractScene = mix(refractedLin, max(refractedLin, farLin * 0.55), valleyWindow);
    vec3 sceneLin = abstractScene;
    if (pMixGlobal > 0.005) {
      vec2 cellPrismStep = vec2(fsCenter.jv - 0.5, fsCenter.hash - 0.5) * (0.012 * clamp(u_refract, 0.65, 1.35));
      float ridgeLit;
      vec3 deepTerrain = evalPilgrimDeepPlane(uv + bendG * 1.95 + cellPrismStep + ptrParallax * 1.8, ptrShift, ridgeLit);
      vec3 pilgrimScene = fusePilgrimOptical(refractedLin, deepTerrain, ridgeLit, u_face);
      sceneLin = mix(abstractScene, pilgrimScene, pMixGlobal);
    }

    // Composite monumental typography PHYSICALLY INSIDE the Moru / Cast Channels optical slab BEFORE Fresnel crown & groove shadows!
    vec2 tBend = isSmoked
      ? clamp(bendG * 0.52, vec2(-0.0062), vec2(0.0062))
      : clamp(bendG * 0.36, vec2(-0.0068), vec2(0.0068));
    vec2 tAbbe = clamp((bendR - bendG) * 0.35, vec2(-0.0009), vec2(0.0009));
    float chTitleMask = 0.0;
    sceneLin = compositeInMediumTitle(sceneLin, uv, tBend, tAbbe, fsCenter.s, pilgrimRelitLum, chTitleMask);

    float activeReed = clamp(lensStr, 0.0, 1.0);
    float grooveSeam = smoothstep(0.86, 0.995, abs(xNorm)) * nyqAA * activeReed;
    float wallEdge   = smoothstep(0.44, 0.95, abs(xNorm)) * nyqAA * activeReed;
    float bayEdge    = (1.0 - nz) * nyqAA * activeReed;
    float ribCrown   = exp(-pow((xNorm + 0.24 - ptrShift.x * 0.24 - breathWave * 0.65) / (isSmoked ? 0.25 : 0.32), 2.0)) * nyqAA * activeReed;
    float fres       = fresnelSchlick(nz, 1.522);
    float veilCenter = 0.52 + ptrShift.x * 0.28 + ptrShift.y * 0.16 + breathWave;
    float envVeil = exp(-pow((uv.x * 0.54 + uv.y * 0.44 - veilCenter) / 0.34, 2.0));

    if (u_face < 0.5) {
      float eLum = luma(sceneLin);
      float ribVis = smoothstep(0.008, 0.095, eLum);
      // Dark architectural glass catch-light so deep Verdigris/Aubergine Cast Channels reveal sculpted crystal ribs even across dark voids!
      float darkGlassFloor = isSmoked ? 0.16 : 0.28;
      float glassVis = max(ribVis, darkGlassFloor * (0.45 + 0.55 * envVeil));
      float coreClear = 1.0 - 0.36 * smoothstep(0.38, 0.92, eLum);

      float pathLen = (isSmoked ? 0.09 : 0.13) + (isSmoked ? 0.98 : 1.12) * bayEdge + (isSmoked ? 0.24 : 0.30) * grooveSeam;
      float absScale = (isSmoked ? 0.66 : 0.72) * coreClear;
      vec3 beer = mix(exp(-u_absorb * 0.14 * coreClear), exp(-u_absorb * pathLen * absScale), 0.38 + 0.62 * ribVis);
      vec3 transmitted = sceneLin * beer;

      vec3 reEmit = (vec3(1.0) - beer) * transmitted * (isSmoked ? 0.46 : 0.40) * ribVis;

      // Emitter-sourced curved glass Fresnel & crown catch-light (plus ambient architectural grazing over dark channels)
      vec3 refSrc = palLin(u_palTex, sampleFarScalar(uv - bendG * 1.30 + breathShift), 0.05);
      vec3 ambientRim = palLin(u_palTex, 0.36, 0.05) * 0.24 + toLin(u_emitPaper) * 0.04;
      vec3 effectiveRef = max(refSrc, ambientRim * (1.0 - ribVis));
      vec3 emitterRef = effectiveRef * (fres * (isSmoked ? 0.58 : 0.74) + wallEdge * (isSmoked ? 0.22 : 0.28) + ribCrown * (isSmoked ? 0.28 : 0.32))
                      * (0.42 + 0.58 * envVeil) * glassVis * activeReed * (1.0 - chTitleMask * 0.45);

      vec3 lin = transmitted + reEmit + emitterRef;
      float valleyDark = isSmoked ? 0.22 : 0.30;
      lin *= 1.0 - grooveSeam * valleyDark * (0.34 + 0.66 * glassVis) * (1.0 - chTitleMask * 0.65);
      lin = mix(lin, lin * 0.46, archSeam * 0.80);
      lin += effectiveRef * seamHi * 0.28;
      lin *= clamp(1.0 - r2 * 0.10, 0.90, 1.0);

      vec3 srgb = applyScreenPrintFinish(toSRGB(lin));
      finalCol = applyEmulsionGrain(srgb, gl_FragCoord.xy, u_dpr, u_seed, 0.046);
    } else {
      // ── CHASSIS: PRINT-02.WEBP LITHOGRAPHIC OVERPRINT BEHIND TACTILE CAST CRYSTAL ──
      vec3 ragBone = toLin(vec3(0.949, 0.937, 0.910));
      vec3 inkTransmit = clamp(sceneLin / max(ragBone, vec3(0.01)), vec3(0.03), vec3(1.0));
      float inkDensity = smoothstep(0.03, 0.54, 1.0 - luma(inkTransmit));
      float asymShade = smoothstep(0.15, 0.92, xNorm) * nyqAA * activeReed;
      float fluteBite = 1.0 + (grooveSeam * (isSmoked ? 0.26 : 0.32) + wallEdge * 0.15 + asymShade * 0.10) * (1.0 - chTitleMask * 0.72) * smoothstep(0.04, 0.32, inkDensity);
      vec3 paperLin = ragBone * pow(inkTransmit, vec3(fluteBite));
      // Subtle crystal crown reflection across fluted glass
      paperLin += toLin(vec3(0.985, 0.978, 0.960)) * (0.35 + 0.65 * envVeil) * ribCrown * 0.042 * (1.0 - inkDensity * 0.55);
      paperLin = mix(paperLin, paperLin * 0.88, archSeam * 0.65);
      paperLin *= clamp(1.0 - r2 * 0.032, 0.968, 1.0);

      vec3 srgb = toSRGB(clamp(paperLin, 0.0, 1.0));
      finalCol = applyEmulsionGrain(srgb, gl_FragCoord.xy, u_dpr, u_seed, 0.036);
    }
  }

  outColor = vec4(finalCol, 1.0);
}`,Do={uniform:"Uniform Bays",cadence:"Cadence Bays",mullion:"Mullion Split",transom:"Optical Joint"};function ro(t){return t==="smoked"?"smoked":t==="channel"||t==="crystal"?"channel":"pane"}function sa(t,a,r="auto"){if(r==="law"||r==="mass"||r==="quiet"||r==="orbital"||r==="strata")return r;const i={ridge:"law",basin:"quiet",peak:"mass",totem:"strata",drift:"strata",incident:"orbital"};if(r!=="auto"&&i[r])return i[r];const m=We[a]??We.tangerine;if(t===709)return m.defaultFamily;const f=Math.floor(fe(t,41+m.archetype*7)*Aa.length)%Aa.length;return Aa[f]}function lo(t,a,r,i="auto"){if(r!=="auto")return r;const m=sa(t,a,i);if(t===709||i!=="auto")return{law:"uniform",mass:"uniform",quiet:"mullion",orbital:"cadence",strata:"uniform"}[m];const f=["uniform","cadence","mullion"],p=Math.floor(fe(t,97+We[a].archetype*13)*f.length)%f.length;return f[p]}function Io(t){return t==="uniform"?0:t==="cadence"?1:t==="mullion"?2:3}function Fo(t){const a=t.seed??709,r=t.palette&&We[t.palette]?t.palette:"carbon",i=t.face??"screen";if((t.mode??"specimen")==="atmosphere")return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <radialGradient id="sg" cx="76%" cy="38%" r="62%">
          <stop offset="0%" stop-color="${i==="chassis"?"#eae3d6":"#261422"}" />
          <stop offset="100%" stop-color="${i==="chassis"?"#f2efe8":"#080706"}" />
        </radialGradient>
      </defs>
      <rect width="160" height="100" fill="url(#sg)" />
    </svg>`;const f=sa(a,r,t.family??t.grammar??"auto"),p=t.aspect??(t.heroBias?1.6:.8),g=t.zoom??(t.heroBias?40:24),h=We[r],_=i==="chassis"?h.chassisStops:h.stops,U=no({seed:a,palette:r,family:f,gridCols:g,aspect:p,zStep:0,face:i,heroBias:t.heroBias}),v=p>=1?240:160,oe=Math.round(v/p),P=U.svgCells.map(me=>{const re=Math.min(_.length-1,Math.max(0,Math.round(me.s*(_.length-1)))),ve=_[re];return`<rect x="${(me.x*v).toFixed(2)}" y="${(me.y*oe).toFixed(2)}" width="${(me.w*v+.4).toFixed(2)}" height="${(me.h*oe+.4).toFixed(2)}" fill="${ve}" />`}).join(""),N=t.heroBias?i==="chassis"?`<defs>
          <linearGradient id="hs-r" x1="0" y1="0" x2="0.56" y2="0">
            <stop offset="0%" stop-color="#f2efe8" stop-opacity="0.55" />
            <stop offset="68%" stop-color="#f2efe8" stop-opacity="0.16" />
            <stop offset="100%" stop-color="#f2efe8" stop-opacity="0" />
          </linearGradient>
        </defs>
        <rect width="${v}" height="${oe}" fill="url(#hs-r)" />`:`<defs>
          <linearGradient id="hs-r" x1="0" y1="0" x2="0.56" y2="0">
            <stop offset="0%" stop-color="#09060c" stop-opacity="0.72" />
            <stop offset="68%" stop-color="#09060c" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#09060c" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="hs-d" x1="0" y1="0.80" x2="0" y2="1">
            <stop offset="0%" stop-color="#09060c" stop-opacity="0" />
            <stop offset="100%" stop-color="#09060c" stop-opacity="0.68" />
          </linearGradient>
        </defs>
        <rect width="${v}" height="${oe}" fill="url(#hs-r)" />
        <rect width="${v}" height="${oe}" fill="url(#hs-d)" />`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${v} ${oe}" preserveAspectRatio="none" aria-hidden="true">
    <rect width="${v}" height="${oe}" fill="${_[0]}" />
    ${P}
    ${N}
  </svg>`}const Uo=52e5,No=2880,Oo=24e5,Ho=2048;function qo(t,a={}){let r=a.seed??709,i=a.palette&&We[a.palette]?a.palette:"aubergine",m=a.face??"screen";const f=a.mode??"atmosphere",p=!!a.heroMode,g=a.enablePointer??p;let h=ro(a.material??(p?"smoked":"pane")),_=a.glass??(f==="atmosphere"||p?"uniform":"auto"),U=a.family??a.grammar??"auto",v=typeof a.zoom=="number",oe=a.zoom??(p?15:16),P=a.source??{kind:"abstract"},N=a.motion==="freeze";const me=a.onTelemetry;let re=a.flutes??(f==="specimen"?p?38:24:40),ve=re,Se=a.refraction??1,pe=Se,ne=Math.max(0,Math.min(4,a.initialStratum??0)),S=ne,$=0,Y=0,ge=0,ye=0,I=.5,ee=.5,te=.5,z=.5,Ge=0,xe=0;const Je=e=>{const s=Math.max(0,Math.min(1,e));return s*s*s*(s*(s*6-15)+10)},le=(e,s,u)=>[e[0]+(s[0]-e[0])*u,e[1]+(s[1]-e[1])*u,e[2]+(s[2]-e[2])*u],Ue=1.55,Ze=1.65,je=new Float32Array(108),K=new Float32Array(108),j=new Float32Array(108),Ne=new Float32Array(108),De=new Uint8Array(144);let O=!1,X=0,ce=-1e3,se=!1;const we=(e,s=!1)=>{if(J||N||O||ue!=="webgl2"||f!=="specimen"||!s&&e-ce<48)return;ce=e;const[u,V]=wo[i]??["tarmac","carbon"],F=da(u,m),de=da(V,m),D=(.5+.5*Math.sin(Zt*.185-.6))*.24,Be=(.5+.5*Math.sin(Zt*.118+1.85))*.14;Mo(j,F,D,de,Be,De,Ne);const qe=We[u],He=We[V],be=We[i],M=ta(m==="chassis"?be.chassisRail:be.rail),Ve=ta(m==="chassis"?qe.chassisRail:qe.rail);d=aa(M,Ve,D*1.15),x=aa(be.emitPaper,qe.emitPaper,D),Oe=[be.screenAbsorb[0]*(1-D-Be)+qe.screenAbsorb[0]*D+He.screenAbsorb[0]*Be,be.screenAbsorb[1]*(1-D-Be)+qe.screenAbsorb[1]*D+He.screenAbsorb[1]*Be,be.screenAbsorb[2]*(1-D-Be)+qe.screenAbsorb[2]*D+He.screenAbsorb[2]*Be],se=!0,tt=!0},k=We[i];let Xe=[...k.screenAbsorb],Te=[...k.screenAbsorb],Oe=[...k.screenAbsorb],c=[...k.emitPaper],n=[...k.emitPaper],x=[...k.emitPaper],E=[...k.atmoTint],y=[...k.atmoTint],B=[...k.atmoTint];const l=ta(m==="chassis"?k.chassisRail:k.rail);let R=[...l],b=[...l],d=[...l],W=k.sig.strandsPref,T=k.sig.strandsPref,G=k.sig.strandsPref;const L=(e,s)=>{const u=We[e],V=da(e,s);je.set(V),K.set(V),j.set(V),ao(j,j,1,De),Xe=[...u.screenAbsorb],Te=[...u.screenAbsorb],Oe=[...u.screenAbsorb],c=[...u.emitPaper],n=[...u.emitPaper],x=[...u.emitPaper],E=[...u.atmoTint],y=[...u.atmoTint],B=[...u.atmoTint];const F=ta(s==="chassis"?u.chassisRail:u.rail);R=[...F],b=[...F],d=[...F],W=u.sig.strandsPref,T=u.sig.strandsPref,G=u.sig.strandsPref,O=!1,X=0},H=(e,s)=>{const u=We[e];if(s){L(e,m),se=!1,tt=!0;return}je.set(se?Ne:j),se=!1,K.set(da(e,m)),Xe=[...Oe],Te=[...u.screenAbsorb],c=[...x],n=[...u.emitPaper],E=[...B],y=[...u.atmoTint],R=[...d],b=ta(m==="chassis"?u.chassisRail:u.rail),W=G,T=u.sig.strandsPref,X=0,O=!0,tt=!0};let he=P.kind==="pilgrim",C=he,w=he?1:0,Z=w,q=w,ie=!1,$e=0,Ke=0,_e=null,ae=0;L(i,m);const Ie=new URLSearchParams(window.location.search),Qe=Ie.get("static")==="1",At=!(Ie.get("motion")==="on")&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,J=Qe||At,st=!Qe,gt=1,Et=t.querySelector("[data-stig-poster]"),Ye=t.querySelector("[data-stig-canvas]")??document.createElement("canvas");let Ae=2,Ee=2,Pt=p?1440:f==="specimen"?560:1440,xt=1,na=p?1.6:f==="specimen"?.8:1.6,Ga=!1,va=0;const Yt=()=>{Et&&(Et.innerHTML=Fo({seed:r,palette:i,face:m,mode:f,family:sa(r,i,U),zoom:oe,aspect:p?Math.max(.65,na):void 0,heroBias:p}))};Ye.parentElement||(Ye.className=f==="atmosphere"?"stig-atmo__canvas":"stig-specimen__canvas",Ye.setAttribute("aria-hidden","true"),t.appendChild(Ye));let ue="svg",o=null,kt=null,Me=null,bt=null,Ct=null,Bt=null,Gt=null,Dt=null,It=null,Ft=null,it=null,zt=null,ga=!1,A={},et=0,Pe=null,yt=null,Ut=-1,tt=!0,ke=!0,xa=-1,Nt=0;const ct=(e,s)=>{const u=e.createTexture();return u?(e.bindTexture(e.TEXTURE_2D,u),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),u):null},wt=(e,s,u,V,F)=>{s&&(e.bindTexture(e.TEXTURE_2D,s),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,0),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,u,V,0,e.RGBA,e.UNSIGNED_BYTE,F))},mo=()=>{!o||!bt||(wt(o,bt,36,1,De),tt=!1)},Ot=e=>{Pe=e,ke=!0,o&&(wt(o,It,e.farW,e.farH,e.farRGBA),f==="specimen"&&(wt(o,Ct,e.fcols,e.frows,e.fieldRGBA),wt(o,Gt,e.fcols,e.frows,e.bleedRGBA)))},Ht=(e,s)=>{yt=e,Ut=s,o&&(wt(o,Ft,e.farW,e.farH,e.farRGBA),f==="specimen"&&(wt(o,Bt,e.fcols,e.frows,e.fieldRGBA),wt(o,Dt,e.fcols,e.frows,e.bleedRGBA)))},Da=()=>f==="atmosphere"?13:p&&!v?Math.round(Math.max(10,Math.min(18,9+Pt/145))):oe,ba=e=>{const s=Da();return va=s,{seed:r,palette:i,family:sa(r,i,U),gridCols:s,aspect:na,zStep:e,face:m,source:P,heroBias:p}},Ia=()=>{const e=Ye.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});if(!e)return!1;const s=e.createShader(e.VERTEX_SHADER),u=e.createShader(e.FRAGMENT_SHADER);if(!s||!u)return!1;if(e.shaderSource(s,Co),e.compileShader(s),!e.getShaderParameter(s,e.COMPILE_STATUS))return console.error("STIG/4 VS error:",e.getShaderInfoLog(s)),!1;const V=f==="atmosphere"?Bo:Go;if(e.shaderSource(u,V),e.compileShader(u),!e.getShaderParameter(u,e.COMPILE_STATUS))return console.error("STIG/4 FS error:",e.getShaderInfoLog(u)),!1;const F=e.createProgram();if(!F)return!1;if(e.attachShader(F,s),e.attachShader(F,u),e.linkProgram(F),e.deleteShader(s),e.deleteShader(u),!e.getProgramParameter(F,e.LINK_STATUS))return console.error("STIG/4 link error:",e.getProgramInfoLog(F)),e.deleteProgram(F),!1;o=e,kt=F,bt=ct(e,e.NEAREST),It=ct(e,e.LINEAR),Ft=ct(e,e.LINEAR),f==="specimen"&&(Ct=ct(e,e.NEAREST),Bt=ct(e,e.NEAREST),Gt=ct(e,e.NEAREST),Dt=ct(e,e.NEAREST),it=ct(e,e.LINEAR),it&&(e.bindTexture(e.TEXTURE_2D,it),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])))),A={};const de=["u_palTex","u_farA","u_farB","u_fieldA","u_fieldB","u_bleedA","u_bleedB","u_titleTex","u_res","u_grid","u_dpr","u_morph","u_seed","u_face","u_material","u_flutes","u_strands","u_refract","u_stratum","u_calm","u_narrow","u_glassMode","u_mullionX","u_transomY","u_pointer","u_heroMode","u_pilgrimMode","u_pilgrimSlots","u_transDir","u_scrollDrift","u_hasTitle","u_breath","u_audio","u_scrollVel","u_absorb","u_emitPaper","u_atmoTint","u_railCol"];for(const D of de)A[D]=e.getUniformLocation(F,D);return!0},Fa=()=>{!o||!it||(o.bindTexture(o.TEXTURE_2D,it),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,0),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,0),zt&&zt.width>1&&zt.height>1?(o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,zt),ga=!0):(o.texImage2D(o.TEXTURE_2D,0,o.RGBA8,1,1,0,o.RGBA,o.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),ga=!1))},po=()=>{o&&(bt&&o.deleteTexture(bt),It&&o.deleteTexture(It),Ft&&o.deleteTexture(Ft),Ct&&o.deleteTexture(Ct),Bt&&o.deleteTexture(Bt),Gt&&o.deleteTexture(Gt),Dt&&o.deleteTexture(Dt),it&&o.deleteTexture(it),kt&&o.deleteProgram(kt),bt=It=Ft=Ct=Bt=Gt=Dt=it=null,kt=null)};let Xt=!1;Ia()?ue="webgl2":(Me=Ye.getContext("2d"),Me&&(ue="canvas2d"));const ya=()=>{const e=t.getBoundingClientRect(),s=Math.max(2,e.width),u=Math.max(2,e.height),V=f==="atmosphere"&&s<760,F=s/u,de=Math.abs(F-na)>.08;Ga=V,Pt=s,na=F;const D=Math.min(window.devicePixelRatio||1,2),Be=Math.max(2,Math.round(s*D)),qe=Math.max(2,Math.round(u*D)),He=f==="specimen"?No:Ho,be=f==="specimen"?Uo:Oo,M=Math.min(1,He/Math.max(Be,qe)),Ve=Math.min(1,Math.sqrt(be/Math.max(1,Be*qe))),at=Math.min(M,Ve);Ae=Math.max(2,Math.round(Be*at)),Ee=Math.max(2,Math.round(qe*at)),xt=D*at,(Ye.width!==Ae||Ye.height!==Ee)&&(Ye.width=Ae,Ye.height=Ee,ke=!0);const ft=va>0&&Da()!==va;(de||ft)&&Pe&&Mt(!1)};let Kt=-1;const jt=e=>{if(Ut===e||Kt===e)return;const s=Nt;Kt=e,Pa(ba(e)).then(u=>{s===Nt&&(Kt=-1,Ht(u,e))})};let wa=!1,Ma=!1;const Ce=(e=!1)=>{ke=!0,e&&(Ma=!0),!(ze||wa||ue==="svg"||Xt)&&(wa=!0,requestAnimationFrame(s=>{wa=!1;const u=Ma;Ma=!1,St(s,0,u)}))},Mt=e=>{const s=++Nt;Kt=-1,ie=!1,Ke=0,_e=null,ae=0,tt=!0,ke=!0;const u=P.kind==="pilgrim",V=ba(et),F=oo(V),de=D=>{he=u,C=u,w=u?1:0,Z=w,q=w,Ot(D),Ht(D,et),!J&&!N&&jt(et+1),Ce(!0)};if(F){de(F);return}if(e||!Pe){de(ia(V));return}Pa(V).then(D=>{s===Nt&&de(D)})},Sa=(e=1)=>{if(J||!Pe||ue!=="webgl2"||f!=="specimen"){Mt(!1);return}const s=++Nt;Kt=-1,ie&&_e&&ae>.52?(Ot(_e),he=C):!ie&&yt&&xa>.55&&Ot(yt),w=q,Z=P.kind==="pilgrim"?1:0;const u=P.kind==="pilgrim",V=ba(0),F=D=>{_e=D,C=u,Ht(D,-2),ie=!0,$e=0,ae=0,Ke=e||1,ke=!0,Fe(),ze||Ce(!0)},de=oo(V);if(de){F(de);return}Pa(V).then(D=>{s===Nt&&F(D)})};let ca=performance.now(),fa=0,Zt=0,Jt=0,qt=0,ua=8.33,Ta=.4,Ua=0;const ho=e=>{if(!o||!kt||!Pe)return 0;const s=performance.now();tt&&mo();const u=f==="atmosphere"?_==="auto"?"uniform":_:lo(r,i,_,U);return o.viewport(0,0,Ae,Ee),o.useProgram(kt),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,bt),o.uniform1i(A.u_palTex,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,It),o.uniform1i(A.u_farA,1),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,Ft),o.uniform1i(A.u_farB,2),f==="specimen"?(o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,Ct),o.uniform1i(A.u_fieldA,3),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,Bt),o.uniform1i(A.u_fieldB,4),o.activeTexture(o.TEXTURE5),o.bindTexture(o.TEXTURE_2D,Gt),o.uniform1i(A.u_bleedA,5),o.activeTexture(o.TEXTURE6),o.bindTexture(o.TEXTURE_2D,Dt),o.uniform1i(A.u_bleedB,6),o.activeTexture(o.TEXTURE7),o.bindTexture(o.TEXTURE_2D,it),o.uniform1i(A.u_titleTex,7),o.uniform2f(A.u_grid,Pe.fcols,Pe.frows),o.uniform1f(A.u_material,h==="smoked"?2:h==="channel"?1:0),o.uniform1f(A.u_strands,G),o.uniform2f(A.u_pointer,te,z),o.uniform1f(A.u_heroMode,p?1:0),o.uniform1f(A.u_pilgrimMode,q),o.uniform2f(A.u_pilgrimSlots,he?1:0,C?1:0),o.uniform1f(A.u_transDir,ie?Ke:0),o.uniform1f(A.u_scrollDrift,xe),o.uniform1f(A.u_hasTitle,ga?1:0),o.uniform1f(A.u_breath,Zt),o.uniform1f(A.u_audio,ye),o.uniform1f(A.u_scrollVel,qt),o.uniform3f(A.u_emitPaper,x[0],x[1],x[2]),o.uniform3f(A.u_railCol,d[0],d[1],d[2])):(o.uniform1f(A.u_stratum,S),o.uniform1f(A.u_calm,Y),o.uniform1f(A.u_narrow,Ga?1:0),o.uniform3f(A.u_atmoTint,B[0],B[1],B[2])),o.uniform2f(A.u_res,Ae,Ee),o.uniform1f(A.u_dpr,xt),o.uniform1f(A.u_morph,e),o.uniform1f(A.u_seed,r%997*.137+1),o.uniform1f(A.u_face,m==="chassis"?1:0),o.uniform1f(A.u_flutes,ve),o.uniform1f(A.u_refract,pe),o.uniform1f(A.u_glassMode,Io(u)),o.uniform1f(A.u_mullionX,Pe.mullionX),o.uniform1f(A.u_transomY,Pe.transomY),o.uniform3f(A.u_absorb,Oe[0],Oe[1],Oe[2]),o.drawArrays(o.TRIANGLES,0,3),ke=!1,xa=e,performance.now()-s},vo=()=>{if(!Me||!Pe)return;if(f==="atmosphere"){const He=Math.max(0,Math.min(4,S)),be=Math.min(3,Math.floor(He)),M=He-be,ft=m==="chassis"?[[242,239,232,229,220,206],[240,241,237,220,227,222],[242,238,236,229,218,220],[242,240,234,226,222,212],[243,240,235,230,225,216]]:[[10,9,8,42,26,14],[8,11,12,16,36,35],[10,8,12,36,17,32],[9,9,10,26,22,28],[10,9,8,32,25,20]],ma=ft[be],_a=ft[be+1],ot=nt=>Math.round(ma[nt]+(_a[nt]-ma[nt])*M),go=`rgb(${ot(0)}, ${ot(1)}, ${ot(2)})`,Ja=`rgba(${ot(3)}, ${ot(4)}, ${ot(5)}, ${m==="chassis"?"0.62":"0.78"})`;Me.fillStyle=go,Me.fillRect(0,0,Ae,Ee);const Ra=Me.createRadialGradient(Ae*.76,Ee*.36,0,Ae*.76,Ee*.36,Math.max(Ae,Ee)*.62);Ra.addColorStop(0,Ja),Ra.addColorStop(1,"rgba(0, 0, 0, 0)"),Me.fillStyle=Ra,Me.fillRect(0,0,Ae,Ee);const La=Me.createRadialGradient(Ae*.16,Ee*.78,0,Ae*.16,Ee*.78,Math.max(Ae,Ee)*.45);La.addColorStop(0,Ja),La.addColorStop(1,"rgba(0, 0, 0, 0)"),Me.globalAlpha=.45,Me.fillStyle=La,Me.fillRect(0,0,Ae,Ee),Me.globalAlpha=1;const Qa=Math.max(16,Math.min(48,Math.round(Pt/34))),pa=Ae/Qa;for(let nt=0;nt<Qa;nt++){const ha=Me.createLinearGradient(nt*pa,0,(nt+1)*pa,0),eo=m==="chassis"?"rgba(24, 23, 19, 0.025)":"rgba(0, 0, 0, 0.16)",xo=m==="chassis"?"rgba(255, 253, 248, 0.04)":"rgba(255, 248, 236, 0.018)";ha.addColorStop(0,eo),ha.addColorStop(.5,xo),ha.addColorStop(1,eo),Me.fillStyle=ha,Me.fillRect(nt*pa,0,pa,Ee)}ke=!1;return}const e=We[i],u=(m==="chassis"?e.chassisStops:e.stops).map(So),{fcols:V,frows:F,fieldRGBA:de}=Pe,D=Me.createImageData(V,F),Be=D.data;for(let He=0;He<F;He++){const be=F-1-He;for(let M=0;M<V;M++){const Ve=de[(be*V+M)*4]/255,at=Math.min(u.length-1,Math.round(Ve*(u.length-1))),[ft,ma,_a]=u[at],ot=(He*V+M)*4;Be[ot]=ft,Be[ot+1]=ma,Be[ot+2]=_a,Be[ot+3]=255}}const qe=document.createElement("canvas");if(qe.width=V,qe.height=F,qe.getContext("2d")?.putImageData(D,0,0),Me.imageSmoothingEnabled=!1,Me.drawImage(qe,0,0,Ae,Ee),p){const He=Math.max(24,Math.min(72,Math.round(Pt/16))),be=Ae/He;for(let M=0;M<He;M++){const Ve=Me.createLinearGradient(M*be,0,(M+1)*be,0),at=m==="chassis"?"rgba(24, 23, 19, 0.05)":"rgba(0, 0, 0, 0.16)",ft=m==="chassis"?"rgba(255, 253, 248, 0.05)":"rgba(255, 244, 236, 0.035)";Ve.addColorStop(0,at),Ve.addColorStop(.42,ft),Ve.addColorStop(1,at),Me.fillStyle=Ve,Me.fillRect(M*be,0,be,Ee)}}ke=!1},Qt=()=>O||ie||Math.abs(re-ve)>.04||Math.abs(Se-pe)>.002||Math.abs(ne-S)>.0015||Math.abs($-Y)>.0015||Math.abs(ge-ye)>.002||Math.abs(I-te)>.0012||Math.abs(ee-z)>.0012||Math.abs(Ge-xe)>4e-4||Math.abs(Jt-qt)>.004||Math.abs(qt)>.004,St=(e,s,u=!1,V=s)=>{if(Xt)return;if(O){X+=s;const M=Je(X/Ue);ao(je,K,M,De,j),Oe=le(Xe,Te,M),x=aa(c,n,M),B=aa(E,y,M),d=aa(R,b,M),G=W+(T-W)*M,tt=!0,ke=!0,X>=Ue&&(O=!1,je.set(K),j.set(K))}else!J&&!N&&f==="specimen"&&ue==="webgl2"?we(e):se&&(L(i,m),se=!1,tt=!0,ke=!0);if(Qt()){const M=s>0?1-Math.exp(-s*12):1,Ve=s>0?1-Math.exp(-s*7.2):1,at=s>0?1-Math.exp(-s*4.5):1;ve+=(re-ve)*M,pe+=(Se-pe)*M,S+=(ne-S)*M,Y+=($-Y)*M,ye+=(ge-ye)*M,te+=(I-te)*Ve,z+=(ee-z)*Ve,xe+=(Ge-xe)*at,qt+=(Jt-qt)*M,Jt*=s>0?Math.exp(-s*8.5):0,Qt()||(ve=re,pe=Se,S=ne,Y=$,ye=ge,te=I,z=ee,xe=Ge,qt=0,Jt=0),ke=!0}let de=0,D="FROZEN",Be=0;if(!J&&ie&&_e){$e+=s,Zt+=s*gt;const M=Math.max(0,Math.min(1,$e/Ze));if(de=Je(M),ae=de,q=w+(Z-w)*de,D="TRAVEL",Be=M,ke=!0,M>=1){const Ve=_e;ie=!1,Ke=0,_e=null,ae=0,he=C,q=Z,w=Z,et=0,fa=0,Ot(Ve),Ht(Ve,0),N||jt(1),de=0}}else if(!J&&!N){fa+=s*gt,Zt+=s*gt;const M=_o(fa);D=M.phase,Be=M.progress,M.step!==et&&(et=M.step,Ut===et&&yt?Ot(yt):Mt(!1)),jt(M.nextStep),de=Ut===M.nextStep?M.morph:0}const qe=!J&&!N&&f==="specimen"&&ue==="webgl2",He=Math.abs(de-xa)>1e-4;let be=0;(ke||tt||He||qe||u)&&(ue==="webgl2"?be=ho(de):ue==="canvas2d"&&vo()),me&&(u||e-Ua>=160)&&(Ua=e,V>.001&&V<.08&&(ua=ua*.85+V*1e3*.15),be>0&&(Ta=Ta*.8+be*.2),me({tier:ue,still:J||ue==="svg",fps:Math.round(1e3/Math.max(1,ua)),frameMs:ua,drawMs:Ta,phase:J||N?"FROZEN":D,phaseProgress:Be,width:Ae,height:Ee,dpr:xt,cellCount:Pe?.cellCount??0}))};let ea=0,ze=!1,Na=!0,Oa=!1;const Ha=e=>{if(!ze)return;const s=(e-ca)*.001;ca=e;const u=Math.min(.05,Math.max(0,s));if(St(e,u,!1,s),(J||N)&&!Qt()){ve=re,pe=Se,S=ne,Y=$,te=I,z=ee,ke=!0,St(e,0,!0,0),Vt();return}ea=requestAnimationFrame(Ha)},Xa=()=>{ue==="svg"||Xt||ze||(ya(),Pe||Mt(!0),ca=performance.now(),ke=!0,St(ca,0,!0,0),t.dataset.live="1",!((J||N)&&!Qt())&&(ze=!0,ea=requestAnimationFrame(Ha)))},Vt=()=>{ze=!1,ea&&cancelAnimationFrame(ea),ea=0},Fe=()=>{Na&&!Oa&&!document.hidden&&!Xt&&(!J&&!N||Qt())?Xa():Vt()},qa=e=>{e.preventDefault(),Xt=!0,Vt()},Va=()=>{Xt=!1,Ia()&&(ue="webgl2",tt=!0,ke=!0,Pe&&Ot(Pe),yt&&Ut>=0?Ht(yt,Ut):Pe&&Ht(Pe,et),Fa(),ya(),St(performance.now(),0,!0,0),Fe())};Ye.addEventListener("webglcontextlost",qa),Ye.addEventListener("webglcontextrestored",Va);const Wa=new ResizeObserver(()=>{ya(),ue!=="svg"&&Ce(!0)});Wa.observe(t);const $a=new IntersectionObserver(e=>{Na=e[0]?.isIntersecting??!0,Fe()},{threshold:.01});$a.observe(t);const Ya=e=>{const s=e.skipped;typeof s=="boolean"&&(Oa=s,Fe())};t.addEventListener("contentvisibilityautostatechange",Ya);const za=()=>Fe();document.addEventListener("visibilitychange",za);const Ka=typeof window<"u"&&window.matchMedia("(hover: hover)").matches,ja=e=>{if(J||!g||!Ka)return;const s=t.getBoundingClientRect();s.width<2||s.height<2||(I=Math.max(0,Math.min(1,(e.clientX-s.left)/s.width)),ee=Math.max(0,Math.min(1,1-(e.clientY-s.top)/s.height)),Fe(),ze||Ce())},Za=()=>{J||!g||!Ka||(I=.5,ee=.5,Fe(),ze||Ce())};g&&(t.addEventListener("pointermove",ja,{passive:!0}),t.addEventListener("pointerleave",Za,{passive:!0})),ue!=="svg"?Xa():Yt();const Wt=()=>{if(ue==="svg"){Yt();return}Mt(!1)};return{setPalette(e){if(!We[e])return;const s=e!==i;if(i=e,H(e,!st||!Pe||ue!=="webgl2"),ue==="svg"){Yt();return}s?J?(Mt(!1),Fe()):Sa(1):(Fe(),ze||Ce(!0))},setScene(e){let s=!1,u=!1;if(e.palette&&We[e.palette]&&e.palette!==i&&(i=e.palette,s=!0,u=!0),e.family!==void 0&&e.family!==U&&(U=e.family,u=!0),e.source!==void 0){const de=P.kind==="pilgrim"?`pil:${P.id}`:"abs",D=e.source.kind==="pilgrim"?`pil:${e.source.id}`:"abs";de!==D&&(P=e.source,u=!0)}const V=!!e.instant||!st||!Pe||ue!=="webgl2",F=!!e.instant||J||!Pe||ue!=="webgl2";if(s&&H(i,V),ue==="svg"){Yt();return}u?F?(Mt(!1),s&&!V&&Fe()):Sa(e.direction??1):s&&(Fe(),ze||Ce(!0))},setFace(e){m=e,L(i,m),tt=!0,Wt()},setSeed(e){r=Math.abs(Math.floor(e))%1e5,et=0,fa=0,Wt()},setFlutes(e){re=Math.max(14,Math.min(96,e)),ke=!0,J?(ve=re,Ce(!0)):(Fe(),ze||Ce(!0))},setRefraction(e){Se=Math.max(.45,Math.min(1.5,e)),ke=!0,J?(pe=Se,Ce(!0)):(Fe(),ze||Ce(!0))},setGlass(e){_=e,Ce(!0)},setGrammar(e){U=e,Wt()},setFamily(e){U=e,Wt()},setZoom(e){e===null?v=!1:(v=!0,oe=e),Wt()},setMaterial(e){h=ro(e),Ce(!0)},setMotion(e){N=e==="freeze",N?(Vt(),ke=!0,St(performance.now(),0,!0,0)):(J||jt(et+1),Fe())},setSource(e){const s=P.kind==="pilgrim"?`pil:${P.id}`:"abs",u=e.kind==="pilgrim"?`pil:${e.id}`:"abs";if(P=e,ue==="svg"){Yt();return}s!==u&&Sa(1)},setFrozen(e){N=e,N?(Vt(),ke=!0,St(performance.now(),0,!0,0)):(J||jt(et+1),Fe())},setScroll(e,s){Ge=(Math.max(0,Math.min(1,e))-.5)*.044,typeof s=="number"&&(ne=Math.max(0,Math.min(4,s))),J?(xe=0,S=ne,Ce()):(Fe(),ze||Ce())},setScrollVel(e){J||(Jt=Math.max(-3,Math.min(3,e)),Fe(),ze||Ce(!1))},setReadingCalm(e){$=Math.max(0,Math.min(1,e)),J?(Y=$,Ce()):(Fe(),ze||Ce())},setAudioEnergy(e){ge=Math.max(0,Math.min(1,e)),J||(Fe(),ze||Ce(!1))},setTitleOverlay(e){zt=e,ue==="webgl2"&&(Fa(),Ce(!1))},refresh(){Wt()},getTier:()=>ue,isStill:()=>J||ue==="svg",getSeed:()=>r,getGrammarLabel:()=>To[sa(r,i,U)],getGlassLabel:()=>{const e=f==="atmosphere"?_==="auto"?"uniform":_:lo(r,i,_,U);return Do[e]},destroy(){Vt(),Wa.disconnect(),$a.disconnect(),Ye.removeEventListener("webglcontextlost",qa),Ye.removeEventListener("webglcontextrestored",Va),t.removeEventListener("contentvisibilityautostatechange",Ya),document.removeEventListener("visibilitychange",za),g&&(t.removeEventListener("pointermove",ja),t.removeEventListener("pointerleave",Za)),po()}}}export{qo as m};
