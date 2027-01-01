/* Corps et marches : Microsoft Rocketbox, licence MIT (voir LICENCE-Microsoft-Rocketbox.md). Chutes et coups : Quaternius, Universal Animation Library, CC0 */
/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.6.9
*/
!function(f){typeof module!='undefined'&&typeof exports=='object'?module.exports=f():typeof define!='undefined'&&define.amd?define(['fflate',f]):(typeof self!='undefined'?self:this).fflate=f()}(function(){var _e={};"use strict";var t=(typeof module!='undefined'&&typeof exports=='object'?function(_f){"use strict";var e,t=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{e=require("worker_threads").Worker}catch(e){}exports.default=e?function(r,n,o,a,s){var u=!1,i=new e(r+t,{eval:!0}).on("error",(function(e){return s(e,null)})).on("message",(function(e){return s(null,e)})).on("exit",(function(e){e&&!u&&s(Error("exited with code "+e),null)}));return i.postMessage(o,a),i.terminate=function(){return u=!0,e.prototype.terminate.call(i)},i}:function(e,t,r,n,o){setImmediate((function(){return o(Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)}));var a=function(){};return{terminate:a,postMessage:a}};return _f}:function(_f){"use strict";var e={},r=function(e){return URL.createObjectURL(new Blob([e],{type:"text/javascript"}))},t=function(e){return new Worker(e)};try{URL.revokeObjectURL(r(""))}catch(e){r=function(e){return"data:application/javascript;charset=UTF-8,"+encodeURI(e)},t=function(e){return new Worker(e,{type:"module"})}}_f.default=function(n,o,u,a,c){var i=t(e[o]||(e[o]=r(n)));return i.onerror=function(e){return c(e.error,null)},i.onmessage=function(e){return c(null,e.data)},i.postMessage(u,a),i};return _f})({}),n=Uint8Array,r=Uint16Array,e=Uint32Array,i=new n([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),o=new n([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),a=new n([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),s=function(t,n){for(var i=new r(31),o=0;o<31;++o)i[o]=n+=1<<t[o-1];var a=new e(i[30]);for(o=1;o<30;++o)for(var s=i[o];s<i[o+1];++s)a[s]=s-i[o]<<5|o;return[i,a]},f=s(i,2),u=f[0],h=f[1];u[28]=258,h[258]=28;for(var c=s(o,0),l=c[0],p=c[1],v=new r(32768),d=0;d<32768;++d){var g=(43690&d)>>>1|(21845&d)<<1;v[d]=((65280&(g=(61680&(g=(52428&g)>>>2|(13107&g)<<2))>>>4|(3855&g)<<4))>>>8|(255&g)<<8)>>>1}var w=function(t,n,e){for(var i=t.length,o=0,a=new r(n);o<i;++o)++a[t[o]-1];var s,f=new r(n);for(o=0;o<n;++o)f[o]=f[o-1]+a[o-1]<<1;if(e){s=new r(1<<n);var u=15-n;for(o=0;o<i;++o)if(t[o])for(var h=o<<4|t[o],c=n-t[o],l=f[t[o]-1]++<<c,p=l|(1<<c)-1;l<=p;++l)s[v[l]>>>u]=h}else for(s=new r(i),o=0;o<i;++o)t[o]&&(s[o]=v[f[t[o]-1]++]>>>15-t[o]);return s},y=new n(288);for(d=0;d<144;++d)y[d]=8;for(d=144;d<256;++d)y[d]=9;for(d=256;d<280;++d)y[d]=7;for(d=280;d<288;++d)y[d]=8;var m=new n(32);for(d=0;d<32;++d)m[d]=5;var b=w(y,9,0),x=w(y,9,1),z=w(m,5,0),k=w(m,5,1),M=function(t){for(var n=t[0],r=1;r<t.length;++r)t[r]>n&&(n=t[r]);return n},A=function(t,n,r){var e=n/8|0;return(t[e]|t[e+1]<<8)>>(7&n)&r},S=function(t,n){var r=n/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(7&n)},D=function(t){return(t/8|0)+(7&t&&1)},C=function(t,i,o){(null==i||i<0)&&(i=0),(null==o||o>t.length)&&(o=t.length);var a=new(t instanceof r?r:t instanceof e?e:n)(o-i);return a.set(t.subarray(i,o)),a},U=function(t,r,e){var s=t.length;if(!s||e&&!e.l&&s<5)return r||new n(0);var f=!r||e,h=!e||e.i;e||(e={}),r||(r=new n(3*s));var c=function(t){var e=r.length;if(t>e){var i=new n(Math.max(2*e,t));i.set(r),r=i}},p=e.f||0,v=e.p||0,d=e.b||0,g=e.l,y=e.d,m=e.m,b=e.n,z=8*s;do{if(!g){e.f=p=A(t,v,1);var U=A(t,v+1,3);if(v+=3,!U){var O=t[(Y=D(v)+4)-4]|t[Y-3]<<8,T=Y+O;if(T>s){if(h)throw"unexpected EOF";break}f&&c(d+O),r.set(t.subarray(Y,T),d),e.b=d+=O,e.p=v=8*T;continue}if(1==U)g=x,y=k,m=9,b=5;else{if(2!=U)throw"invalid block type";var Z=A(t,v,31)+257,I=A(t,v+10,15)+4,F=Z+A(t,v+5,31)+1;v+=14;for(var E=new n(F),G=new n(19),P=0;P<I;++P)G[a[P]]=A(t,v+3*P,7);v+=3*I;var j=M(G),q=(1<<j)-1,H=w(G,j,1);for(P=0;P<F;){var Y,B=H[A(t,v,q)];if(v+=15&B,(Y=B>>>4)<16)E[P++]=Y;else{var J=0,K=0;for(16==Y?(K=3+A(t,v,3),v+=2,J=E[P-1]):17==Y?(K=3+A(t,v,7),v+=3):18==Y&&(K=11+A(t,v,127),v+=7);K--;)E[P++]=J}}var L=E.subarray(0,Z),N=E.subarray(Z);m=M(L),b=M(N),g=w(L,m,1),y=w(N,b,1)}if(v>z){if(h)throw"unexpected EOF";break}}f&&c(d+131072);for(var Q=(1<<m)-1,R=(1<<b)-1,V=v;;V=v){var W=(J=g[S(t,v)&Q])>>>4;if((v+=15&J)>z){if(h)throw"unexpected EOF";break}if(!J)throw"invalid length/literal";if(W<256)r[d++]=W;else{if(256==W){V=v,g=null;break}var X=W-254;W>264&&(X=A(t,v,(1<<(tt=i[P=W-257]))-1)+u[P],v+=tt);var $=y[S(t,v)&R],_=$>>>4;if(!$)throw"invalid distance";if(v+=15&$,N=l[_],_>3){var tt=o[_];N+=S(t,v)&(1<<tt)-1,v+=tt}if(v>z){if(h)throw"unexpected EOF";break}f&&c(d+131072);for(var nt=d+X;d<nt;d+=4)r[d]=r[d-N],r[d+1]=r[d+1-N],r[d+2]=r[d+2-N],r[d+3]=r[d+3-N];d=nt}}e.l=g,e.p=V,e.b=d,g&&(p=1,e.m=m,e.d=y,e.n=b)}while(!p);return d==r.length?r:C(r,0,d)},O=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>>8},T=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>>8,t[e+2]|=r>>>16},Z=function(t,e){for(var i=[],o=0;o<t.length;++o)t[o]&&i.push({s:o,f:t[o]});var a=i.length,s=i.slice();if(!a)return[q,0];if(1==a){var f=new n(i[0].s+1);return f[i[0].s]=1,[f,1]}i.sort((function(t,n){return t.f-n.f})),i.push({s:-1,f:25001});var u=i[0],h=i[1],c=0,l=1,p=2;for(i[0]={s:-1,f:u.f+h.f,l:u,r:h};l!=a-1;)u=i[i[c].f<i[p].f?c++:p++],h=i[c!=l&&i[c].f<i[p].f?c++:p++],i[l++]={s:-1,f:u.f+h.f,l:u,r:h};var v=s[0].s;for(o=1;o<a;++o)s[o].s>v&&(v=s[o].s);var d=new r(v+1),g=I(i[l-1],d,0);if(g>e){o=0;var w=0,y=g-e,m=1<<y;for(s.sort((function(t,n){return d[n.s]-d[t.s]||t.f-n.f}));o<a;++o){var b=s[o].s;if(!(d[b]>e))break;w+=m-(1<<g-d[b]),d[b]=e}for(w>>>=y;w>0;){var x=s[o].s;d[x]<e?w-=1<<e-d[x]++-1:++o}for(;o>=0&&w;--o){var z=s[o].s;d[z]==e&&(--d[z],++w)}g=e}return[new n(d),g]},I=function(t,n,r){return-1==t.s?Math.max(I(t.l,n,r+1),I(t.r,n,r+1)):n[t.s]=r},F=function(t){for(var n=t.length;n&&!t[--n];);for(var e=new r(++n),i=0,o=t[0],a=1,s=function(t){e[i++]=t},f=1;f<=n;++f)if(t[f]==o&&f!=n)++a;else{if(!o&&a>2){for(;a>138;a-=138)s(32754);a>2&&(s(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(s(o),--a;a>6;a-=6)s(8304);a>2&&(s(a-3<<5|8208),a=0)}for(;a--;)s(o);a=1,o=t[f]}return[e.subarray(0,i),n]},E=function(t,n){for(var r=0,e=0;e<n.length;++e)r+=t[e]*n[e];return r},G=function(t,n,r){var e=r.length,i=D(n+2);t[i]=255&e,t[i+1]=e>>>8,t[i+2]=255^t[i],t[i+3]=255^t[i+1];for(var o=0;o<e;++o)t[i+o+4]=r[o];return 8*(i+4+e)},P=function(t,n,e,s,f,u,h,c,l,p,v){O(n,v++,e),++f[256];for(var d=Z(f,15),g=d[0],x=d[1],k=Z(u,15),M=k[0],A=k[1],S=F(g),D=S[0],C=S[1],U=F(M),I=U[0],P=U[1],j=new r(19),q=0;q<D.length;++q)j[31&D[q]]++;for(q=0;q<I.length;++q)j[31&I[q]]++;for(var H=Z(j,7),Y=H[0],B=H[1],J=19;J>4&&!Y[a[J-1]];--J);var K,L,N,Q,R=p+5<<3,V=E(f,y)+E(u,m)+h,W=E(f,g)+E(u,M)+h+14+3*J+E(j,Y)+(2*j[16]+3*j[17]+7*j[18]);if(R<=V&&R<=W)return G(n,v,t.subarray(l,l+p));if(O(n,v,1+(W<V)),v+=2,W<V){K=w(g,x,0),L=g,N=w(M,A,0),Q=M;var X=w(Y,B,0);for(O(n,v,C-257),O(n,v+5,P-1),O(n,v+10,J-4),v+=14,q=0;q<J;++q)O(n,v+3*q,Y[a[q]]);v+=3*J;for(var $=[D,I],_=0;_<2;++_){var tt=$[_];for(q=0;q<tt.length;++q)O(n,v,X[nt=31&tt[q]]),v+=Y[nt],nt>15&&(O(n,v,tt[q]>>>5&127),v+=tt[q]>>>12)}}else K=b,L=y,N=z,Q=m;for(q=0;q<c;++q)if(s[q]>255){var nt;T(n,v,K[257+(nt=s[q]>>>18&31)]),v+=L[nt+257],nt>7&&(O(n,v,s[q]>>>23&31),v+=i[nt]);var rt=31&s[q];T(n,v,N[rt]),v+=Q[rt],rt>3&&(T(n,v,s[q]>>>5&8191),v+=o[rt])}else T(n,v,K[s[q]]),v+=L[s[q]];return T(n,v,K[256]),v+L[256]},j=new e([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),q=new n(0),H=function(t,a,s,f,u,c){var l=t.length,v=new n(f+l+5*(1+Math.ceil(l/7e3))+u),d=v.subarray(f,v.length-u),g=0;if(!a||l<8)for(var w=0;w<=l;w+=65535){var y=w+65535;y<l?g=G(d,g,t.subarray(w,y)):(d[w]=c,g=G(d,g,t.subarray(w,l)))}else{for(var m=j[a-1],b=m>>>13,x=8191&m,z=(1<<s)-1,k=new r(32768),M=new r(z+1),A=Math.ceil(s/3),S=2*A,U=function(n){return(t[n]^t[n+1]<<A^t[n+2]<<S)&z},O=new e(25e3),T=new r(288),Z=new r(32),I=0,F=0,E=(w=0,0),H=0,Y=0;w<l;++w){var B=U(w),J=32767&w,K=M[B];if(k[J]=K,M[B]=J,H<=w){var L=l-w;if((I>7e3||E>24576)&&L>423){g=P(t,d,0,O,T,Z,F,E,Y,w-Y,g),E=I=F=0,Y=w;for(var N=0;N<286;++N)T[N]=0;for(N=0;N<30;++N)Z[N]=0}var Q=2,R=0,V=x,W=J-K&32767;if(L>2&&B==U(w-W))for(var X=Math.min(b,L)-1,$=Math.min(32767,w),_=Math.min(258,L);W<=$&&--V&&J!=K;){if(t[w+Q]==t[w+Q-W]){for(var tt=0;tt<_&&t[w+tt]==t[w+tt-W];++tt);if(tt>Q){if(Q=tt,R=W,tt>X)break;var nt=Math.min(W,tt-2),rt=0;for(N=0;N<nt;++N){var et=w-W+N+32768&32767,it=et-k[et]+32768&32767;it>rt&&(rt=it,K=et)}}}W+=(J=K)-(K=k[J])+32768&32767}if(R){O[E++]=268435456|h[Q]<<18|p[R];var ot=31&h[Q],at=31&p[R];F+=i[ot]+o[at],++T[257+ot],++Z[at],H=w+Q,++I}else O[E++]=t[w],++T[t[w]]}}g=P(t,d,c,O,T,Z,F,E,Y,w-Y,g),!c&&7&g&&(g=G(d,g+1,q))}return C(v,0,f+D(g)+u)},Y=function(){for(var t=new e(256),n=0;n<256;++n){for(var r=n,i=9;--i;)r=(1&r&&3988292384)^r>>>1;t[n]=r}return t}(),B=function(){var t=-1;return{p:function(n){for(var r=t,e=0;e<n.length;++e)r=Y[255&r^n[e]]^r>>>8;t=r},d:function(){return~t}}},J=function(){var t=1,n=0;return{p:function(r){for(var e=t,i=n,o=r.length,a=0;a!=o;){for(var s=Math.min(a+2655,o);a<s;++a)i+=e+=r[a];e=(65535&e)+15*(e>>16),i=(65535&i)+15*(i>>16)}t=e,n=i},d:function(){return(255&(t%=65521))<<24|t>>>8<<16|(255&(n%=65521))<<8|n>>>8}}},K=function(t,n,r,e,i){return H(t,null==n.level?6:n.level,null==n.mem?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(t.length)))):12+n.mem,r,e,!i)},L=function(t,n){var r={};for(var e in t)r[e]=t[e];for(var e in n)r[e]=n[e];return r},N=function(t,n,r){for(var e=t(),i=""+t,o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/ /g,"").split(","),a=0;a<e.length;++a){var s=e[a],f=o[a];if("function"==typeof s){n+=";"+f+"=";var u=""+s;if(s.prototype)if(-1!=u.indexOf("[native code]")){var h=u.indexOf(" ",8)+1;n+=u.slice(h,u.indexOf("(",h))}else for(var c in n+=u,s.prototype)n+=";"+f+".prototype."+c+"="+s.prototype[c];else n+=u}else r[f]=s}return[n,r]},Q=[],R=function(t){var i=[];for(var o in t)(t[o]instanceof n||t[o]instanceof r||t[o]instanceof e)&&i.push((t[o]=new t[o].constructor(t[o])).buffer);return i},V=function(n,r,e,i){var o;if(!Q[e]){for(var a="",s={},f=n.length-1,u=0;u<f;++u)a=(o=N(n[u],a,s))[0],s=o[1];Q[e]=N(n[f],a,s)}var h=L({},Q[e][1]);return t.default(Q[e][0]+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+r+"}",e,h,R(h),i)},W=function(){return[n,r,e,i,o,a,u,l,x,k,v,w,M,A,S,D,C,U,At,rt,et]},X=function(){return[n,r,e,i,o,a,h,p,b,y,z,m,v,j,q,w,O,T,Z,I,F,E,G,P,D,C,H,K,xt,rt]},$=function(){return[ct,vt,ht,B,Y]},_=function(){return[lt,pt]},tt=function(){return[dt,ht,J]},nt=function(){return[gt]},rt=function(t){return postMessage(t,[t.buffer])},et=function(t){return t&&t.size&&new n(t.size)},it=function(t,n,r,e,i,o){var a=V(r,e,i,(function(t,n){a.terminate(),o(t,n)}));return a.postMessage([t,n],n.consume?[t.buffer]:[]),function(){a.terminate()}},ot=function(t){return t.ondata=function(t,n){return postMessage([t,n],[t.buffer])},function(n){return t.push(n.data[0],n.data[1])}},at=function(t,n,r,e,i){var o,a=V(t,e,i,(function(t,r){t?(a.terminate(),n.ondata.call(n,t)):(r[1]&&a.terminate(),n.ondata.call(n,t,r[0],r[1]))}));a.postMessage(r),n.push=function(t,r){if(o)throw"stream finished";if(!n.ondata)throw"no stream handler";a.postMessage([t,o=r],[t.buffer])},n.terminate=function(){a.terminate()}},st=function(t,n){return t[n]|t[n+1]<<8},ft=function(t,n){return(t[n]|t[n+1]<<8|t[n+2]<<16|t[n+3]<<24)>>>0},ut=function(t,n){return ft(t,n)+4294967296*ft(t,n+4)},ht=function(t,n,r){for(;r;++n)t[n]=r,r>>>=8},ct=function(t,n){var r=n.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=n.level<2?4:9==n.level?2:0,t[9]=3,0!=n.mtime&&ht(t,4,Math.floor(new Date(n.mtime||Date.now())/1e3)),r){t[3]=8;for(var e=0;e<=r.length;++e)t[e+10]=r.charCodeAt(e)}},lt=function(t){if(31!=t[0]||139!=t[1]||8!=t[2])throw"invalid gzip data";var n=t[3],r=10;4&n&&(r+=t[10]|2+(t[11]<<8));for(var e=(n>>3&1)+(n>>4&1);e>0;e-=!t[r++]);return r+(2&n)},pt=function(t){var n=t.length;return(t[n-4]|t[n-3]<<8|t[n-2]<<16|t[n-1]<<24)>>>0},vt=function(t){return 10+(t.filename&&t.filename.length+1||0)},dt=function(t,n){var r=n.level,e=0==r?0:r<6?1:9==r?3:2;t[0]=120,t[1]=e<<6|(e?32-2*e:1)},gt=function(t){if(8!=(15&t[0])||t[0]>>>4>7||(t[0]<<8|t[1])%31)throw"invalid zlib data";if(32&t[1])throw"invalid zlib data: preset dictionaries not supported"};function wt(t,n){return n||"function"!=typeof t||(n=t,t={}),this.ondata=n,t}var yt=function(){function t(t,n){n||"function"!=typeof t||(n=t,t={}),this.ondata=n,this.o=t||{}}return t.prototype.p=function(t,n){this.ondata(K(t,this.o,0,0,!n),n)},t.prototype.push=function(t,n){if(this.d)throw"stream finished";if(!this.ondata)throw"no stream handler";this.d=n,this.p(t,n||!1)},t}();_e.Deflate=yt;var mt=function(){return function(t,n){at([X,function(){return[ot,yt]}],this,wt.call(this,t,n),(function(t){var n=new yt(t.data);onmessage=ot(n)}),6)}}();function bt(t,n,r){if(r||(r=n,n={}),"function"!=typeof r)throw"no callback";return it(t,n,[X],(function(t){return rt(xt(t.data[0],t.data[1]))}),0,r)}function xt(t,n){return K(t,n||{},0,0)}_e.AsyncDeflate=mt,_e.deflate=bt,_e.deflateSync=xt;var zt=function(){function t(t){this.s={},this.p=new n(0),this.ondata=t}return t.prototype.e=function(t){if(this.d)throw"stream finished";if(!this.ondata)throw"no stream handler";var r=this.p.length,e=new n(r+t.length);e.set(this.p),e.set(t,r),this.p=e},t.prototype.c=function(t){this.d=this.s.i=t||!1;var n=this.s.b,r=U(this.p,this.o,this.s);this.ondata(C(r,n,this.s.b),this.d),this.o=C(r,this.s.b-32768),this.s.b=this.o.length,this.p=C(this.p,this.s.p/8|0),this.s.p&=7},t.prototype.push=function(t,n){this.e(t),this.c(n)},t}();_e.Inflate=zt;var kt=function(){return function(t){this.ondata=t,at([W,function(){return[ot,zt]}],this,0,(function(){var t=new zt;onmessage=ot(t)}),7)}}();function Mt(t,n,r){if(r||(r=n,n={}),"function"!=typeof r)throw"no callback";return it(t,n,[W],(function(t){return rt(At(t.data[0],et(t.data[1])))}),1,r)}function At(t,n){return U(t,n)}_e.AsyncInflate=kt,_e.inflate=Mt,_e.inflateSync=At;var St=function(){function t(t,n){this.c=B(),this.l=0,this.v=1,yt.call(this,t,n)}return t.prototype.push=function(t,n){yt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){this.c.p(t),this.l+=t.length;var r=K(t,this.o,this.v&&vt(this.o),n&&8,!n);this.v&&(ct(r,this.o),this.v=0),n&&(ht(r,r.length-8,this.c.d()),ht(r,r.length-4,this.l)),this.ondata(r,n)},t}();_e.Gzip=St,_e.Compress=St;var Dt=function(){return function(t,n){at([X,$,function(){return[ot,yt,St]}],this,wt.call(this,t,n),(function(t){var n=new St(t.data);onmessage=ot(n)}),8)}}();function Ct(t,n,r){if(r||(r=n,n={}),"function"!=typeof r)throw"no callback";return it(t,n,[X,$,function(){return[Ut]}],(function(t){return rt(Ut(t.data[0],t.data[1]))}),2,r)}function Ut(t,n){n||(n={});var r=B(),e=t.length;r.p(t);var i=K(t,n,vt(n),8),o=i.length;return ct(i,n),ht(i,o-8,r.d()),ht(i,o-4,e),i}_e.AsyncGzip=Dt,_e.AsyncCompress=Dt,_e.gzip=Ct,_e.compress=Ct,_e.gzipSync=Ut,_e.compressSync=Ut;var Ot=function(){function t(t){this.v=1,zt.call(this,t)}return t.prototype.push=function(t,n){if(zt.prototype.e.call(this,t),this.v){var r=this.p.length>3?lt(this.p):4;if(r>=this.p.length&&!n)return;this.p=this.p.subarray(r),this.v=0}if(n){if(this.p.length<8)throw"invalid gzip stream";this.p=this.p.subarray(0,-8)}zt.prototype.c.call(this,n)},t}();_e.Gunzip=Ot;var Tt=function(){return function(t){this.ondata=t,at([W,_,function(){return[ot,zt,Ot]}],this,0,(function(){var t=new Ot;onmessage=ot(t)}),9)}}();function Zt(t,n,r){if(r||(r=n,n={}),"function"!=typeof r)throw"no callback";return it(t,n,[W,_,function(){return[It]}],(function(t){return rt(It(t.data[0]))}),3,r)}function It(t,r){return U(t.subarray(lt(t),-8),r||new n(pt(t)))}_e.AsyncGunzip=Tt,_e.gunzip=Zt,_e.gunzipSync=It;var Ft=function(){function t(t,n){this.c=J(),this.v=1,yt.call(this,t,n)}return t.prototype.push=function(t,n){yt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){this.c.p(t);var r=K(t,this.o,this.v&&2,n&&4,!n);this.v&&(dt(r,this.o),this.v=0),n&&ht(r,r.length-4,this.c.d()),this.ondata(r,n)},t}();_e.Zlib=Ft;var Et=function(){return function(t,n){at([X,tt,function(){return[ot,yt,Ft]}],this,wt.call(this,t,n),(function(t){var n=new Ft(t.data);onmessage=ot(n)}),10)}}();function Gt(t,n,r){if(r||(r=n,n={}),"function"!=typeof r)throw"no callback";return it(t,n,[X,tt,function(){return[Pt]}],(function(t){return rt(Pt(t.data[0],t.data[1]))}),4,r)}function Pt(t,n){n||(n={});var r=J();r.p(t);var e=K(t,n,2,4);return dt(e,n),ht(e,e.length-4,r.d()),e}_e.AsyncZlib=Et,_e.zlib=Gt,_e.zlibSync=Pt;var jt=function(){function t(t){this.v=1,zt.call(this,t)}return t.prototype.push=function(t,n){if(zt.prototype.e.call(this,t),this.v){if(this.p.length<2&&!n)return;this.p=this.p.subarray(2),this.v=0}if(n){if(this.p.length<4)throw"invalid zlib stream";this.p=this.p.subarray(0,-4)}zt.prototype.c.call(this,n)},t}();_e.Unzlib=jt;var qt=function(){return function(t){this.ondata=t,at([W,nt,function(){return[ot,zt,jt]}],this,0,(function(){var t=new jt;onmessage=ot(t)}),11)}}();function Ht(t,n,r){if(r||(r=n,n={}),"function"!=typeof r)throw"no callback";return it(t,n,[W,nt,function(){return[Yt]}],(function(t){return rt(Yt(t.data[0],et(t.data[1])))}),5,r)}function Yt(t,n){return U((gt(t),t.subarray(2,-4)),n)}_e.AsyncUnzlib=qt,_e.unzlib=Ht,_e.unzlibSync=Yt;var Bt=function(){function t(t){this.G=Ot,this.I=zt,this.Z=jt,this.ondata=t}return t.prototype.push=function(t,r){if(!this.ondata)throw"no stream handler";if(this.s)this.s.push(t,r);else{if(this.p&&this.p.length){var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length)}else this.p=t;if(this.p.length>2){var i=this,o=function(){i.ondata.apply(i,arguments)};this.s=31==this.p[0]&&139==this.p[1]&&8==this.p[2]?new this.G(o):8!=(15&this.p[0])||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(o):new this.Z(o),this.s.push(this.p,r),this.p=null}}},t}();_e.Decompress=Bt;var Jt=function(){function t(t){this.G=Tt,this.I=kt,this.Z=qt,this.ondata=t}return t.prototype.push=function(t,n){Bt.prototype.push.call(this,t,n)},t}();function Kt(t,n,r){if(r||(r=n,n={}),"function"!=typeof r)throw"no callback";return 31==t[0]&&139==t[1]&&8==t[2]?Zt(t,n,r):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?Mt(t,n,r):Ht(t,n,r)}function Lt(t,n){return 31==t[0]&&139==t[1]&&8==t[2]?It(t,n):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?At(t,n):Yt(t,n)}_e.AsyncDecompress=Jt,_e.decompress=Kt,_e.decompressSync=Lt;var Nt=function(t,r,e,i){for(var o in t){var a=t[o],s=r+o;a instanceof n?e[s]=[a,i]:Array.isArray(a)?e[s]=[a[0],L(i,a[1])]:Nt(a,s+"/",e,i)}},Qt="undefined"!=typeof TextEncoder&&new TextEncoder,Rt="undefined"!=typeof TextDecoder&&new TextDecoder,Vt=0;try{Rt.decode(q,{stream:!0}),Vt=1}catch(t){}var Wt=function(t){for(var n="",r=0;;){var e=t[r++],i=(e>127)+(e>223)+(e>239);if(r+i>t.length)return[n,C(t,r-1)];i?3==i?(e=((15&e)<<18|(63&t[r++])<<12|(63&t[r++])<<6|63&t[r++])-65536,n+=String.fromCharCode(55296|e>>10,56320|1023&e)):n+=String.fromCharCode(1&i?(31&e)<<6|63&t[r++]:(15&e)<<12|(63&t[r++])<<6|63&t[r++]):n+=String.fromCharCode(e)}},Xt=function(){function t(t){this.ondata=t,Vt?this.t=new TextDecoder:this.p=q}return t.prototype.push=function(t,r){if(!this.ondata)throw"no callback";if(r=!!r,this.t){if(this.ondata(this.t.decode(t,{stream:!0}),r),r){if(this.t.decode().length)throw"invalid utf-8 data";this.t=null}}else{if(!this.p)throw"stream finished";var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length);var i=Wt(e),o=i[0],a=i[1];if(r){if(a.length)throw"invalid utf-8 data";this.p=null}else this.p=a;this.ondata(o,r)}},t}();_e.DecodeUTF8=Xt;var $t=function(){function t(t){this.ondata=t}return t.prototype.push=function(t,n){if(!this.ondata)throw"no callback";if(this.d)throw"stream finished";this.ondata(_t(t),this.d=n||!1)},t}();function _t(t,r){if(r){for(var e=new n(t.length),i=0;i<t.length;++i)e[i]=t.charCodeAt(i);return e}if(Qt)return Qt.encode(t);var o=t.length,a=new n(t.length+(t.length>>1)),s=0,f=function(t){a[s++]=t};for(i=0;i<o;++i){if(s+5>a.length){var u=new n(s+8+(o-i<<1));u.set(a),a=u}var h=t.charCodeAt(i);h<128||r?f(h):h<2048?(f(192|h>>6),f(128|63&h)):h>55295&&h<57344?(f(240|(h=65536+(1047552&h)|1023&t.charCodeAt(++i))>>18),f(128|h>>12&63),f(128|h>>6&63),f(128|63&h)):(f(224|h>>12),f(128|h>>6&63),f(128|63&h))}return C(a,0,s)}function tn(t,n){if(n){for(var r="",e=0;e<t.length;e+=16384)r+=String.fromCharCode.apply(null,t.subarray(e,e+16384));return r}if(Rt)return Rt.decode(t);var i=Wt(t);if(i[1].length)throw"invalid utf-8 data";return i[0]}_e.EncodeUTF8=$t,_e.strToU8=_t,_e.strFromU8=tn;var nn=function(t){return 1==t?3:t<6?2:9==t?1:0},rn=function(t,n){return n+30+st(t,n+26)+st(t,n+28)},en=function(t,n,r){var e=st(t,n+28),i=tn(t.subarray(n+46,n+46+e),!(2048&st(t,n+8))),o=n+46+e,a=ft(t,n+20),s=r&&4294967295==a?on(t,o):[a,ft(t,n+24),ft(t,n+42)],f=s[0],u=s[1],h=s[2];return[st(t,n+10),f,u,i,o+st(t,n+30)+st(t,n+32),h]},on=function(t,n){for(;1!=st(t,n);n+=4+st(t,n+2));return[ut(t,n+12),ut(t,n+4),ut(t,n+20)]},an=function(t){var n=0;if(t)for(var r in t){var e=t[r].length;if(e>65535)throw"extra field too long";n+=e+4}return n},sn=function(t,n,r,e,i,o,a,s){var f=e.length,u=r.extra,h=s&&s.length,c=an(u);ht(t,n,null!=a?33639248:67324752),n+=4,null!=a&&(t[n++]=20,t[n++]=r.os),t[n]=20,n+=2,t[n++]=r.flag<<1|(null==o&&8),t[n++]=i&&8,t[n++]=255&r.compression,t[n++]=r.compression>>8;var l=new Date(null==r.mtime?Date.now():r.mtime),p=l.getFullYear()-1980;if(p<0||p>119)throw"date not in range 1980-2099";if(ht(t,n,p<<25|l.getMonth()+1<<21|l.getDate()<<16|l.getHours()<<11|l.getMinutes()<<5|l.getSeconds()>>>1),n+=4,null!=o&&(ht(t,n,r.crc),ht(t,n+4,o),ht(t,n+8,r.size)),ht(t,n+12,f),ht(t,n+14,c),n+=16,null!=a&&(ht(t,n,h),ht(t,n+6,r.attrs),ht(t,n+10,a),n+=14),t.set(e,n),n+=f,c)for(var v in u){var d=u[v],g=d.length;ht(t,n,+v),ht(t,n+2,g),t.set(d,n+4),n+=4+g}return h&&(t.set(s,n),n+=h),n},fn=function(t,n,r,e,i){ht(t,n,101010256),ht(t,n+8,r),ht(t,n+10,r),ht(t,n+12,e),ht(t,n+16,i)},un=function(){function t(t){this.filename=t,this.c=B(),this.size=0,this.compression=0}return t.prototype.process=function(t,n){this.ondata(null,t,n)},t.prototype.push=function(t,n){if(!this.ondata)throw"no callback - add to ZIP archive before pushing";this.c.p(t),this.size+=t.length,n&&(this.crc=this.c.d()),this.process(t,n||!1)},t}();_e.ZipPassThrough=un;var hn=function(){function t(t,n){var r=this;n||(n={}),un.call(this,t),this.d=new yt(n,(function(t,n){r.ondata(null,t,n)})),this.compression=8,this.flag=nn(n.level)}return t.prototype.process=function(t,n){try{this.d.push(t,n)}catch(t){this.ondata(t,null,n)}},t.prototype.push=function(t,n){un.prototype.push.call(this,t,n)},t}();_e.ZipDeflate=hn;var cn=function(){function t(t,n){var r=this;n||(n={}),un.call(this,t),this.d=new mt(n,(function(t,n,e){r.ondata(t,n,e)})),this.compression=8,this.flag=nn(n.level),this.terminate=this.d.terminate}return t.prototype.process=function(t,n){this.d.push(t,n)},t.prototype.push=function(t,n){un.prototype.push.call(this,t,n)},t}();_e.AsyncZipDeflate=cn;var ln=function(){function t(t){this.ondata=t,this.u=[],this.d=1}return t.prototype.add=function(t){var r=this;if(2&this.d)throw"stream finished";var e=_t(t.filename),i=e.length,o=t.comment,a=o&&_t(o),s=i!=t.filename.length||a&&o.length!=a.length,f=i+an(t.extra)+30;if(i>65535)throw"filename too long";var u=new n(f);sn(u,0,t,e,s);var h=[u],c=function(){for(var t=0,n=h;t<n.length;t++)r.ondata(null,n[t],!1);h=[]},l=this.d;this.d=0;var p=this.u.length,v=L(t,{f:e,u:s,o:a,t:function(){t.terminate&&t.terminate()},r:function(){if(c(),l){var t=r.u[p+1];t?t.r():r.d=1}l=1}}),d=0;t.ondata=function(e,i,o){if(e)r.ondata(e,i,o),r.terminate();else if(d+=i.length,h.push(i),o){var a=new n(16);ht(a,0,134695760),ht(a,4,t.crc),ht(a,8,d),ht(a,12,t.size),h.push(a),v.c=d,v.b=f+d+16,v.crc=t.crc,v.size=t.size,l&&v.r(),l=1}else l&&c()},this.u.push(v)},t.prototype.end=function(){var t=this;if(2&this.d){if(1&this.d)throw"stream finishing";throw"stream finished"}this.d?this.e():this.u.push({r:function(){1&t.d&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3},t.prototype.e=function(){for(var t=0,r=0,e=0,i=0,o=this.u;i<o.length;i++)e+=46+(u=o[i]).f.length+an(u.extra)+(u.o?u.o.length:0);for(var a=new n(e+22),s=0,f=this.u;s<f.length;s++){var u;sn(a,t,u=f[s],u.f,u.u,u.c,r,u.o),t+=46+u.f.length+an(u.extra)+(u.o?u.o.length:0),r+=u.b}fn(a,t,this.u.length,e,r),this.ondata(null,a,!0),this.d=2},t.prototype.terminate=function(){for(var t=0,n=this.u;t<n.length;t++)n[t].t();this.d=2},t}();function pn(t,r,e){if(e||(e=r,r={}),"function"!=typeof e)throw"no callback";var i={};Nt(t,"",i,r);var o=Object.keys(i),a=o.length,s=0,f=0,u=a,h=Array(a),c=[],l=function(){for(var t=0;t<c.length;++t)c[t]()},p=function(){var t=new n(f+22),r=s,i=f-s;f=0;for(var o=0;o<u;++o){var a=h[o];try{var c=a.c.length;sn(t,f,a,a.f,a.u,c);var l=30+a.f.length+an(a.extra),p=f+l;t.set(a.c,p),sn(t,s,a,a.f,a.u,c,f,a.m),s+=16+l+(a.m?a.m.length:0),f=p+c}catch(t){return e(t,null)}}fn(t,s,h.length,i,r),e(null,t)};a||p();for(var v=function(t){var n=o[t],r=i[n],u=r[0],v=r[1],d=B(),g=u.length;d.p(u);var w=_t(n),y=w.length,m=v.comment,b=m&&_t(m),x=b&&b.length,z=an(v.extra),k=0==v.level?0:8,M=function(r,i){if(r)l(),e(r,null);else{var o=i.length;h[t]=L(v,{size:g,crc:d.d(),c:i,f:w,m:b,u:y!=n.length||b&&m.length!=x,compression:k}),s+=30+y+z+o,f+=76+2*(y+z)+(x||0)+o,--a||p()}};if(y>65535&&M("filename too long",null),k)if(g<16e4)try{M(null,xt(u,v))}catch(t){M(t,null)}else c.push(bt(u,v,M));else M(null,u)},d=0;d<u;++d)v(d);return l}function vn(t,r){r||(r={});var e={},i=[];Nt(t,"",e,r);var o=0,a=0;for(var s in e){var f=e[s],u=f[0],h=f[1],c=0==h.level?0:8,l=(M=_t(s)).length,p=h.comment,v=p&&_t(p),d=v&&v.length,g=an(h.extra);if(l>65535)throw"filename too long";var w=c?xt(u,h):u,y=w.length,m=B();m.p(u),i.push(L(h,{size:u.length,crc:m.d(),c:w,f:M,m:v,u:l!=s.length||v&&p.length!=d,o:o,compression:c})),o+=30+l+g+y,a+=76+2*(l+g)+(d||0)+y}for(var b=new n(a+22),x=o,z=a-o,k=0;k<i.length;++k){var M;sn(b,(M=i[k]).o,M,M.f,M.u,M.c.length);var A=30+M.f.length+an(M.extra);b.set(M.c,M.o+A),sn(b,o,M,M.f,M.u,M.c.length,M.o,M.m),o+=16+A+(M.m?M.m.length:0)}return fn(b,o,i.length,z,x),b}_e.Zip=ln,_e.zip=pn,_e.zipSync=vn;var dn=function(){function t(){}return t.prototype.push=function(t,n){this.ondata(null,t,n)},t.compression=0,t}();_e.UnzipPassThrough=dn;var gn=function(){function t(){var t=this;this.i=new zt((function(n,r){t.ondata(null,n,r)}))}return t.prototype.push=function(t,n){try{this.i.push(t,n)}catch(r){this.ondata(r,t,n)}},t.compression=8,t}();_e.UnzipInflate=gn;var wn=function(){function t(t,n){var r=this;n<32e4?this.i=new zt((function(t,n){r.ondata(null,t,n)})):(this.i=new kt((function(t,n,e){r.ondata(t,n,e)})),this.terminate=this.i.terminate)}return t.prototype.push=function(t,n){this.i.terminate&&(t=C(t,0)),this.i.push(t,n)},t.compression=8,t}();_e.AsyncUnzipInflate=wn;var yn=function(){function t(t){this.onfile=t,this.k=[],this.o={0:dn},this.p=q}return t.prototype.push=function(t,r){var e=this;if(!this.onfile)throw"no callback";if(!this.p)throw"stream finished";if(this.c>0){var i=Math.min(this.c,t.length),o=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(o,!this.c):this.k[0].push(o),(t=t.subarray(i)).length)return this.push(t,r)}else{var a=0,s=0,f=void 0,u=void 0;this.p.length?t.length?((u=new n(this.p.length+t.length)).set(this.p),u.set(t,this.p.length)):u=this.p:u=t;for(var h=u.length,c=this.c,l=c&&this.d,p=function(){var t,n=ft(u,s);if(67324752==n){a=1,f=s,v.d=null,v.c=0;var r=st(u,s+6),i=st(u,s+8),o=2048&r,l=8&r,p=st(u,s+26),d=st(u,s+28);if(h>s+30+p+d){var g=[];v.k.unshift(g),a=2;var w,y=ft(u,s+18),m=ft(u,s+22),b=tn(u.subarray(s+30,s+=30+p),!o);4294967295==y?(t=l?[-2]:on(u,s),y=t[0],m=t[1]):l&&(y=-1),s+=d,v.c=y;var x={name:b,compression:i,start:function(){if(!x.ondata)throw"no callback";if(y){var t=e.o[i];if(!t)throw"unknown compression type "+i;(w=y<0?new t(b):new t(b,y,m)).ondata=function(t,n,r){x.ondata(t,n,r)};for(var n=0,r=g;n<r.length;n++)w.push(r[n],!1);e.k[0]==g&&e.c?e.d=w:w.push(q,!0)}else x.ondata(null,q,!0)},terminate:function(){w&&w.terminate&&w.terminate()}};y>=0&&(x.size=y,x.originalSize=m),v.onfile(x)}return"break"}if(c){if(134695760==n)return f=s+=12+(-2==c&&8),a=3,v.c=0,"break";if(33639248==n)return f=s-=4,a=3,v.c=0,"break"}},v=this;s<h-4&&"break"!==p();++s);if(this.p=q,c<0){var d=u.subarray(0,a?f-12-(-2==c&&8)-(134695760==ft(u,f-16)&&4):s);l?l.push(d,!!a):this.k[+(2==a)].push(d)}if(2&a)return this.push(u.subarray(s),r);this.p=u.subarray(s)}if(r){if(this.c)throw"invalid zip file";this.p=null}},t.prototype.register=function(t){this.o[t.compression]=t},t}();function mn(t,r){if("function"!=typeof r)throw"no callback";for(var e=[],i=function(){for(var t=0;t<e.length;++t)e[t]()},o={},a=t.length-22;101010256!=ft(t,a);--a)if(!a||t.length-a>65558)return void r("invalid zip file",null);var s=st(t,a+8);s||r(null,{});var f=s,u=ft(t,a+16),h=4294967295==u;if(h){if(a=ft(t,a-12),101075792!=ft(t,a))return void r("invalid zip file",null);f=s=ft(t,a+32),u=ft(t,a+48)}for(var c=function(a){var f=en(t,u,h),c=f[0],l=f[1],p=f[2],v=f[3],d=f[4],g=rn(t,f[5]);u=d;var w=function(t,n){t?(i(),r(t,null)):(o[v]=n,--s||r(null,o))};if(c)if(8==c){var y=t.subarray(g,g+l);if(l<32e4)try{w(null,At(y,new n(p)))}catch(t){w(t,null)}else e.push(Mt(y,{size:p},w))}else w("unknown compression type "+c,null);else w(null,C(t,g,g+l))},l=0;l<f;++l)c();return i}function bn(t){for(var r={},e=t.length-22;101010256!=ft(t,e);--e)if(!e||t.length-e>65558)throw"invalid zip file";var i=st(t,e+8);if(!i)return{};var o=ft(t,e+16),a=4294967295==o;if(a){if(e=ft(t,e-12),101075792!=ft(t,e))throw"invalid zip file";i=ft(t,e+32),o=ft(t,e+48)}for(var s=0;s<i;++s){var f=en(t,o,a),u=f[0],h=f[1],c=f[2],l=f[3],p=f[4],v=rn(t,f[5]);if(o=p,u){if(8!=u)throw"unknown compression type "+u;r[l]=At(t.subarray(v,v+h),new n(c))}else r[l]=C(t,v,v+h)}return r}_e.Unzip=yn,_e.unzip=mn,_e.unzipSync=bn;return _e})

;
( function () {

	/**
 * NURBS utils
 *
 * See NURBSCurve and NURBSSurface.
 **/

	/**************************************************************
 *	NURBS Utils
 **************************************************************/

	class NURBSUtils {

		/*
  Finds knot vector span.
  	p : degree
  u : parametric value
  U : knot vector
  	returns the span
  */
		static findSpan( p, u, U ) {

			const n = U.length - p - 1;

			if ( u >= U[ n ] ) {

				return n - 1;

			}

			if ( u <= U[ p ] ) {

				return p;

			}

			let low = p;
			let high = n;
			let mid = Math.floor( ( low + high ) / 2 );

			while ( u < U[ mid ] || u >= U[ mid + 1 ] ) {

				if ( u < U[ mid ] ) {

					high = mid;

				} else {

					low = mid;

				}

				mid = Math.floor( ( low + high ) / 2 );

			}

			return mid;

		}
		/*
  Calculate basis functions. See The NURBS Book, page 70, algorithm A2.2
  	span : span in which u lies
  u    : parametric point
  p    : degree
  U    : knot vector
  	returns array[p+1] with basis functions values.
  */


		static calcBasisFunctions( span, u, p, U ) {

			const N = [];
			const left = [];
			const right = [];
			N[ 0 ] = 1.0;

			for ( let j = 1; j <= p; ++ j ) {

				left[ j ] = u - U[ span + 1 - j ];
				right[ j ] = U[ span + j ] - u;
				let saved = 0.0;

				for ( let r = 0; r < j; ++ r ) {

					const rv = right[ r + 1 ];
					const lv = left[ j - r ];
					const temp = N[ r ] / ( rv + lv );
					N[ r ] = saved + rv * temp;
					saved = lv * temp;

				}

				N[ j ] = saved;

			}

			return N;

		}
		/*
  Calculate B-Spline curve points. See The NURBS Book, page 82, algorithm A3.1.
  	p : degree of B-Spline
  U : knot vector
  P : control points (x, y, z, w)
  u : parametric point
  	returns point for given u
  */


		static calcBSplinePoint( p, U, P, u ) {

			const span = this.findSpan( p, u, U );
			const N = this.calcBasisFunctions( span, u, p, U );
			const C = new THREE.Vector4( 0, 0, 0, 0 );

			for ( let j = 0; j <= p; ++ j ) {

				const point = P[ span - p + j ];
				const Nj = N[ j ];
				const wNj = point.w * Nj;
				C.x += point.x * wNj;
				C.y += point.y * wNj;
				C.z += point.z * wNj;
				C.w += point.w * Nj;

			}

			return C;

		}
		/*
  Calculate basis functions derivatives. See The NURBS Book, page 72, algorithm A2.3.
  	span : span in which u lies
  u    : parametric point
  p    : degree
  n    : number of derivatives to calculate
  U    : knot vector
  	returns array[n+1][p+1] with basis functions derivatives
  */


		static calcBasisFunctionDerivatives( span, u, p, n, U ) {

			const zeroArr = [];

			for ( let i = 0; i <= p; ++ i ) zeroArr[ i ] = 0.0;

			const ders = [];

			for ( let i = 0; i <= n; ++ i ) ders[ i ] = zeroArr.slice( 0 );

			const ndu = [];

			for ( let i = 0; i <= p; ++ i ) ndu[ i ] = zeroArr.slice( 0 );

			ndu[ 0 ][ 0 ] = 1.0;
			const left = zeroArr.slice( 0 );
			const right = zeroArr.slice( 0 );

			for ( let j = 1; j <= p; ++ j ) {

				left[ j ] = u - U[ span + 1 - j ];
				right[ j ] = U[ span + j ] - u;
				let saved = 0.0;

				for ( let r = 0; r < j; ++ r ) {

					const rv = right[ r + 1 ];
					const lv = left[ j - r ];
					ndu[ j ][ r ] = rv + lv;
					const temp = ndu[ r ][ j - 1 ] / ndu[ j ][ r ];
					ndu[ r ][ j ] = saved + rv * temp;
					saved = lv * temp;

				}

				ndu[ j ][ j ] = saved;

			}

			for ( let j = 0; j <= p; ++ j ) {

				ders[ 0 ][ j ] = ndu[ j ][ p ];

			}

			for ( let r = 0; r <= p; ++ r ) {

				let s1 = 0;
				let s2 = 1;
				const a = [];

				for ( let i = 0; i <= p; ++ i ) {

					a[ i ] = zeroArr.slice( 0 );

				}

				a[ 0 ][ 0 ] = 1.0;

				for ( let k = 1; k <= n; ++ k ) {

					let d = 0.0;
					const rk = r - k;
					const pk = p - k;

					if ( r >= k ) {

						a[ s2 ][ 0 ] = a[ s1 ][ 0 ] / ndu[ pk + 1 ][ rk ];
						d = a[ s2 ][ 0 ] * ndu[ rk ][ pk ];

					}

					const j1 = rk >= - 1 ? 1 : - rk;
					const j2 = r - 1 <= pk ? k - 1 : p - r;

					for ( let j = j1; j <= j2; ++ j ) {

						a[ s2 ][ j ] = ( a[ s1 ][ j ] - a[ s1 ][ j - 1 ] ) / ndu[ pk + 1 ][ rk + j ];
						d += a[ s2 ][ j ] * ndu[ rk + j ][ pk ];

					}

					if ( r <= pk ) {

						a[ s2 ][ k ] = - a[ s1 ][ k - 1 ] / ndu[ pk + 1 ][ r ];
						d += a[ s2 ][ k ] * ndu[ r ][ pk ];

					}

					ders[ k ][ r ] = d;
					const j = s1;
					s1 = s2;
					s2 = j;

				}

			}

			let r = p;

			for ( let k = 1; k <= n; ++ k ) {

				for ( let j = 0; j <= p; ++ j ) {

					ders[ k ][ j ] *= r;

				}

				r *= p - k;

			}

			return ders;

		}
		/*
  	Calculate derivatives of a B-Spline. See The NURBS Book, page 93, algorithm A3.2.
  		p  : degree
  	U  : knot vector
  	P  : control points
  	u  : Parametric points
  	nd : number of derivatives
  		returns array[d+1] with derivatives
  	*/


		static calcBSplineDerivatives( p, U, P, u, nd ) {

			const du = nd < p ? nd : p;
			const CK = [];
			const span = this.findSpan( p, u, U );
			const nders = this.calcBasisFunctionDerivatives( span, u, p, du, U );
			const Pw = [];

			for ( let i = 0; i < P.length; ++ i ) {

				const point = P[ i ].clone();
				const w = point.w;
				point.x *= w;
				point.y *= w;
				point.z *= w;
				Pw[ i ] = point;

			}

			for ( let k = 0; k <= du; ++ k ) {

				const point = Pw[ span - p ].clone().multiplyScalar( nders[ k ][ 0 ] );

				for ( let j = 1; j <= p; ++ j ) {

					point.add( Pw[ span - p + j ].clone().multiplyScalar( nders[ k ][ j ] ) );

				}

				CK[ k ] = point;

			}

			for ( let k = du + 1; k <= nd + 1; ++ k ) {

				CK[ k ] = new THREE.Vector4( 0, 0, 0 );

			}

			return CK;

		}
		/*
  Calculate "K over I"
  	returns k!/(i!(k-i)!)
  */


		static calcKoverI( k, i ) {

			let nom = 1;

			for ( let j = 2; j <= k; ++ j ) {

				nom *= j;

			}

			let denom = 1;

			for ( let j = 2; j <= i; ++ j ) {

				denom *= j;

			}

			for ( let j = 2; j <= k - i; ++ j ) {

				denom *= j;

			}

			return nom / denom;

		}
		/*
  Calculate derivatives (0-nd) of rational curve. See The NURBS Book, page 127, algorithm A4.2.
  	Pders : result of function calcBSplineDerivatives
  	returns array with derivatives for rational curve.
  */


		static calcRationalCurveDerivatives( Pders ) {

			const nd = Pders.length;
			const Aders = [];
			const wders = [];

			for ( let i = 0; i < nd; ++ i ) {

				const point = Pders[ i ];
				Aders[ i ] = new THREE.Vector3( point.x, point.y, point.z );
				wders[ i ] = point.w;

			}

			const CK = [];

			for ( let k = 0; k < nd; ++ k ) {

				const v = Aders[ k ].clone();

				for ( let i = 1; i <= k; ++ i ) {

					v.sub( CK[ k - i ].clone().multiplyScalar( this.calcKoverI( k, i ) * wders[ i ] ) );

				}

				CK[ k ] = v.divideScalar( wders[ 0 ] );

			}

			return CK;

		}
		/*
  Calculate NURBS curve derivatives. See The NURBS Book, page 127, algorithm A4.2.
  	p  : degree
  U  : knot vector
  P  : control points in homogeneous space
  u  : parametric points
  nd : number of derivatives
  	returns array with derivatives.
  */


		static calcNURBSDerivatives( p, U, P, u, nd ) {

			const Pders = this.calcBSplineDerivatives( p, U, P, u, nd );
			return this.calcRationalCurveDerivatives( Pders );

		}
		/*
  Calculate rational B-Spline surface point. See The NURBS Book, page 134, algorithm A4.3.
  	p1, p2 : degrees of B-Spline surface
  U1, U2 : knot vectors
  P      : control points (x, y, z, w)
  u, v   : parametric values
  	returns point for given (u, v)
  */


		static calcSurfacePoint( p, q, U, V, P, u, v, target ) {

			const uspan = this.findSpan( p, u, U );
			const vspan = this.findSpan( q, v, V );
			const Nu = this.calcBasisFunctions( uspan, u, p, U );
			const Nv = this.calcBasisFunctions( vspan, v, q, V );
			const temp = [];

			for ( let l = 0; l <= q; ++ l ) {

				temp[ l ] = new THREE.Vector4( 0, 0, 0, 0 );

				for ( let k = 0; k <= p; ++ k ) {

					const point = P[ uspan - p + k ][ vspan - q + l ].clone();
					const w = point.w;
					point.x *= w;
					point.y *= w;
					point.z *= w;
					temp[ l ].add( point.multiplyScalar( Nu[ k ] ) );

				}

			}

			const Sw = new THREE.Vector4( 0, 0, 0, 0 );

			for ( let l = 0; l <= q; ++ l ) {

				Sw.add( temp[ l ].multiplyScalar( Nv[ l ] ) );

			}

			Sw.divideScalar( Sw.w );
			target.set( Sw.x, Sw.y, Sw.z );

		}

	}

	THREE.NURBSUtils = NURBSUtils;

} )();

;
( function () {

	/**
 * NURBS curve object
 *
 * Derives from THREE.Curve, overriding getPoint and getTangent.
 *
 * Implementation is based on (x, y [, z=0 [, w=1]]) control points with w=weight.
 *
 **/

	class NURBSCurve extends THREE.Curve {

		constructor( degree, knots
			/* array of reals */
			, controlPoints
			/* array of Vector(2|3|4) */
			, startKnot
			/* index in knots */
			, endKnot
			/* index in knots */
		) {

			super();
			this.degree = degree;
			this.knots = knots;
			this.controlPoints = []; // Used by periodic NURBS to remove hidden spans

			this.startKnot = startKnot || 0;
			this.endKnot = endKnot || this.knots.length - 1;

			for ( let i = 0; i < controlPoints.length; ++ i ) {

				// ensure THREE.Vector4 for control points
				const point = controlPoints[ i ];
				this.controlPoints[ i ] = new THREE.Vector4( point.x, point.y, point.z, point.w );

			}

		}

		getPoint( t, optionalTarget = new THREE.Vector3() ) {

			const point = optionalTarget;
			const u = this.knots[ this.startKnot ] + t * ( this.knots[ this.endKnot ] - this.knots[ this.startKnot ] ); // linear mapping t->u
			// following results in (wx, wy, wz, w) homogeneous point

			const hpoint = THREE.NURBSUtils.calcBSplinePoint( this.degree, this.knots, this.controlPoints, u );

			if ( hpoint.w !== 1.0 ) {

				// project to 3D space: (wx, wy, wz, w) -> (x, y, z, 1)
				hpoint.divideScalar( hpoint.w );

			}

			return point.set( hpoint.x, hpoint.y, hpoint.z );

		}

		getTangent( t, optionalTarget = new THREE.Vector3() ) {

			const tangent = optionalTarget;
			const u = this.knots[ 0 ] + t * ( this.knots[ this.knots.length - 1 ] - this.knots[ 0 ] );
			const ders = THREE.NURBSUtils.calcNURBSDerivatives( this.degree, this.knots, this.controlPoints, u, 1 );
			tangent.copy( ders[ 1 ] ).normalize();
			return tangent;

		}

	}

	THREE.NURBSCurve = NURBSCurve;

} )();

;
( function () {

	/**
 * THREE.Loader loads FBX file and generates THREE.Group representing FBX scene.
 * Requires FBX file to be >= 7.0 and in ASCII or >= 6400 in Binary format
 * Versions lower than this may load but will probably have errors
 *
 * Needs Support:
 *  Morph normals / blend shape normals
 *
 * FBX format references:
 * 	https://wiki.blender.org/index.php/User:Mont29/Foundation/FBX_File_Structure
 * 	http://help.autodesk.com/view/FBX/2017/ENU/?guid=__cpp_ref_index_html (C++ SDK reference)
 *
 * 	Binary format specification:
 *		https://code.blender.org/2013/08/fbx-binary-file-format-specification/
 */

	let fbxTree;
	let connections;
	let sceneGraph;

	class FBXLoader extends THREE.Loader {

		constructor( manager ) {

			super( manager );

		}

		load( url, onLoad, onProgress, onError ) {

			const scope = this;
			const path = scope.path === '' ? THREE.LoaderUtils.extractUrlBase( url ) : scope.path;
			const loader = new THREE.FileLoader( this.manager );
			loader.setPath( scope.path );
			loader.setResponseType( 'arraybuffer' );
			loader.setRequestHeader( scope.requestHeader );
			loader.setWithCredentials( scope.withCredentials );
			loader.load( url, function ( buffer ) {

				try {

					onLoad( scope.parse( buffer, path ) );

				} catch ( e ) {

					if ( onError ) {

						onError( e );

					} else {

						console.error( e );

					}

					scope.manager.itemError( url );

				}

			}, onProgress, onError );

		}

		parse( FBXBuffer, path ) {

			if ( isFbxFormatBinary( FBXBuffer ) ) {

				fbxTree = new BinaryParser().parse( FBXBuffer );

			} else {

				const FBXText = convertArrayBufferToString( FBXBuffer );

				if ( ! isFbxFormatASCII( FBXText ) ) {

					throw new Error( 'THREE.FBXLoader: Unknown format.' );

				}

				if ( getFbxVersion( FBXText ) < 7000 ) {

					throw new Error( 'THREE.FBXLoader: FBX version not supported, FileVersion: ' + getFbxVersion( FBXText ) );

				}

				fbxTree = new TextParser().parse( FBXText );

			} // console.log( fbxTree );


			const textureLoader = new THREE.TextureLoader( this.manager ).setPath( this.resourcePath || path ).setCrossOrigin( this.crossOrigin );
			return new FBXTreeParser( textureLoader, this.manager ).parse( fbxTree );

		}

	} // Parse the FBXTree object returned by the BinaryParser or TextParser and return a THREE.Group


	class FBXTreeParser {

		constructor( textureLoader, manager ) {

			this.textureLoader = textureLoader;
			this.manager = manager;

		}

		parse() {

			connections = this.parseConnections();
			const images = this.parseImages();
			const textures = this.parseTextures( images );
			const materials = this.parseMaterials( textures );
			const deformers = this.parseDeformers();
			const geometryMap = new GeometryParser().parse( deformers );
			this.parseScene( deformers, geometryMap, materials );
			return sceneGraph;

		} // Parses FBXTree.Connections which holds parent-child connections between objects (e.g. material -> texture, model->geometry )
		// and details the connection type


		parseConnections() {

			const connectionMap = new Map();

			if ( 'Connections' in fbxTree ) {

				const rawConnections = fbxTree.Connections.connections;
				rawConnections.forEach( function ( rawConnection ) {

					const fromID = rawConnection[ 0 ];
					const toID = rawConnection[ 1 ];
					const relationship = rawConnection[ 2 ];

					if ( ! connectionMap.has( fromID ) ) {

						connectionMap.set( fromID, {
							parents: [],
							children: []
						} );

					}

					const parentRelationship = {
						ID: toID,
						relationship: relationship
					};
					connectionMap.get( fromID ).parents.push( parentRelationship );

					if ( ! connectionMap.has( toID ) ) {

						connectionMap.set( toID, {
							parents: [],
							children: []
						} );

					}

					const childRelationship = {
						ID: fromID,
						relationship: relationship
					};
					connectionMap.get( toID ).children.push( childRelationship );

				} );

			}

			return connectionMap;

		} // Parse FBXTree.Objects.Video for embedded image data
		// These images are connected to textures in FBXTree.Objects.Textures
		// via FBXTree.Connections.


		parseImages() {

			const images = {};
			const blobs = {};

			if ( 'Video' in fbxTree.Objects ) {

				const videoNodes = fbxTree.Objects.Video;

				for ( const nodeID in videoNodes ) {

					const videoNode = videoNodes[ nodeID ];
					const id = parseInt( nodeID );
					images[ id ] = videoNode.RelativeFilename || videoNode.Filename; // raw image data is in videoNode.Content

					if ( 'Content' in videoNode ) {

						const arrayBufferContent = videoNode.Content instanceof ArrayBuffer && videoNode.Content.byteLength > 0;
						const base64Content = typeof videoNode.Content === 'string' && videoNode.Content !== '';

						if ( arrayBufferContent || base64Content ) {

							const image = this.parseImage( videoNodes[ nodeID ] );
							blobs[ videoNode.RelativeFilename || videoNode.Filename ] = image;

						}

					}

				}

			}

			for ( const id in images ) {

				const filename = images[ id ];
				if ( blobs[ filename ] !== undefined ) images[ id ] = blobs[ filename ]; else images[ id ] = images[ id ].split( '\\' ).pop();

			}

			return images;

		} // Parse embedded image data in FBXTree.Video.Content


		parseImage( videoNode ) {

			const content = videoNode.Content;
			const fileName = videoNode.RelativeFilename || videoNode.Filename;
			const extension = fileName.slice( fileName.lastIndexOf( '.' ) + 1 ).toLowerCase();
			let type;

			switch ( extension ) {

				case 'bmp':
					type = 'image/bmp';
					break;

				case 'jpg':
				case 'jpeg':
					type = 'image/jpeg';
					break;

				case 'png':
					type = 'image/png';
					break;

				case 'tif':
					type = 'image/tiff';
					break;

				case 'tga':
					if ( this.manager.getHandler( '.tga' ) === null ) {

						console.warn( 'FBXLoader: TGA loader not found, skipping ', fileName );

					}

					type = 'image/tga';
					break;

				default:
					console.warn( 'FBXLoader: Image type "' + extension + '" is not supported.' );
					return;

			}

			if ( typeof content === 'string' ) {

				// ASCII format
				return 'data:' + type + ';base64,' + content;

			} else {

				// Binary Format
				const array = new Uint8Array( content );
				return window.URL.createObjectURL( new Blob( [ array ], {
					type: type
				} ) );

			}

		} // Parse nodes in FBXTree.Objects.Texture
		// These contain details such as UV scaling, cropping, rotation etc and are connected
		// to images in FBXTree.Objects.Video


		parseTextures( images ) {

			const textureMap = new Map();

			if ( 'Texture' in fbxTree.Objects ) {

				const textureNodes = fbxTree.Objects.Texture;

				for ( const nodeID in textureNodes ) {

					const texture = this.parseTexture( textureNodes[ nodeID ], images );
					textureMap.set( parseInt( nodeID ), texture );

				}

			}

			return textureMap;

		} // Parse individual node in FBXTree.Objects.Texture


		parseTexture( textureNode, images ) {

			const texture = this.loadTexture( textureNode, images );
			texture.ID = textureNode.id;
			texture.name = textureNode.attrName;
			const wrapModeU = textureNode.WrapModeU;
			const wrapModeV = textureNode.WrapModeV;
			const valueU = wrapModeU !== undefined ? wrapModeU.value : 0;
			const valueV = wrapModeV !== undefined ? wrapModeV.value : 0; // http://download.autodesk.com/us/fbx/SDKdocs/FBX_SDK_Help/files/fbxsdkref/class_k_fbx_texture.html#889640e63e2e681259ea81061b85143a
			// 0: repeat(default), 1: clamp

			texture.wrapS = valueU === 0 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
			texture.wrapT = valueV === 0 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;

			if ( 'Scaling' in textureNode ) {

				const values = textureNode.Scaling.value;
				texture.repeat.x = values[ 0 ];
				texture.repeat.y = values[ 1 ];

			}

			return texture;

		} // load a texture specified as a blob or data URI, or via an external URL using THREE.TextureLoader


		loadTexture( textureNode, images ) {

			let fileName;
			const currentPath = this.textureLoader.path;
			const children = connections.get( textureNode.id ).children;

			if ( children !== undefined && children.length > 0 && images[ children[ 0 ].ID ] !== undefined ) {

				fileName = images[ children[ 0 ].ID ];

				if ( fileName.indexOf( 'blob:' ) === 0 || fileName.indexOf( 'data:' ) === 0 ) {

					this.textureLoader.setPath( undefined );

				}

			}

			let texture;
			const extension = textureNode.FileName.slice( - 3 ).toLowerCase();

			if ( extension === 'tga' ) {

				const loader = this.manager.getHandler( '.tga' );

				if ( loader === null ) {

					console.warn( 'FBXLoader: TGA loader not found, creating placeholder texture for', textureNode.RelativeFilename );
					texture = new THREE.Texture();

				} else {

					texture = loader.load( fileName );

				}

			} else if ( extension === 'psd' ) {

				console.warn( 'FBXLoader: PSD textures are not supported, creating placeholder texture for', textureNode.RelativeFilename );
				texture = new THREE.Texture();

			} else {

				texture = this.textureLoader.load( fileName );

			}

			this.textureLoader.setPath( currentPath );
			return texture;

		} // Parse nodes in FBXTree.Objects.Material


		parseMaterials( textureMap ) {

			const materialMap = new Map();

			if ( 'Material' in fbxTree.Objects ) {

				const materialNodes = fbxTree.Objects.Material;

				for ( const nodeID in materialNodes ) {

					const material = this.parseMaterial( materialNodes[ nodeID ], textureMap );
					if ( material !== null ) materialMap.set( parseInt( nodeID ), material );

				}

			}

			return materialMap;

		} // Parse single node in FBXTree.Objects.Material
		// Materials are connected to texture maps in FBXTree.Objects.Textures
		// FBX format currently only supports Lambert and Phong shading models


		parseMaterial( materialNode, textureMap ) {

			const ID = materialNode.id;
			const name = materialNode.attrName;
			let type = materialNode.ShadingModel; // Case where FBX wraps shading model in property object.

			if ( typeof type === 'object' ) {

				type = type.value;

			} // Ignore unused materials which don't have any connections.


			if ( ! connections.has( ID ) ) return null;
			const parameters = this.parseParameters( materialNode, textureMap, ID );
			let material;

			switch ( type.toLowerCase() ) {

				case 'phong':
					material = new THREE.MeshPhongMaterial();
					break;

				case 'lambert':
					material = new THREE.MeshLambertMaterial();
					break;

				default:
					console.warn( 'THREE.FBXLoader: unknown material type "%s". Defaulting to THREE.MeshPhongMaterial.', type );
					material = new THREE.MeshPhongMaterial();
					break;

			}

			material.setValues( parameters );
			material.name = name;
			return material;

		} // Parse FBX material and return parameters suitable for a three.js material
		// Also parse the texture map and return any textures associated with the material


		parseParameters( materialNode, textureMap, ID ) {

			const parameters = {};

			if ( materialNode.BumpFactor ) {

				parameters.bumpScale = materialNode.BumpFactor.value;

			}

			if ( materialNode.Diffuse ) {

				parameters.color = new THREE.Color().fromArray( materialNode.Diffuse.value );

			} else if ( materialNode.DiffuseColor && ( materialNode.DiffuseColor.type === 'Color' || materialNode.DiffuseColor.type === 'ColorRGB' ) ) {

				// The blender exporter exports diffuse here instead of in materialNode.Diffuse
				parameters.color = new THREE.Color().fromArray( materialNode.DiffuseColor.value );

			}

			if ( materialNode.DisplacementFactor ) {

				parameters.displacementScale = materialNode.DisplacementFactor.value;

			}

			if ( materialNode.Emissive ) {

				parameters.emissive = new THREE.Color().fromArray( materialNode.Emissive.value );

			} else if ( materialNode.EmissiveColor && ( materialNode.EmissiveColor.type === 'Color' || materialNode.EmissiveColor.type === 'ColorRGB' ) ) {

				// The blender exporter exports emissive color here instead of in materialNode.Emissive
				parameters.emissive = new THREE.Color().fromArray( materialNode.EmissiveColor.value );

			}

			if ( materialNode.EmissiveFactor ) {

				parameters.emissiveIntensity = parseFloat( materialNode.EmissiveFactor.value );

			}

			if ( materialNode.Opacity ) {

				parameters.opacity = parseFloat( materialNode.Opacity.value );

			}

			if ( parameters.opacity < 1.0 ) {

				parameters.transparent = true;

			}

			if ( materialNode.ReflectionFactor ) {

				parameters.reflectivity = materialNode.ReflectionFactor.value;

			}

			if ( materialNode.Shininess ) {

				parameters.shininess = materialNode.Shininess.value;

			}

			if ( materialNode.Specular ) {

				parameters.specular = new THREE.Color().fromArray( materialNode.Specular.value );

			} else if ( materialNode.SpecularColor && materialNode.SpecularColor.type === 'Color' ) {

				// The blender exporter exports specular color here instead of in materialNode.Specular
				parameters.specular = new THREE.Color().fromArray( materialNode.SpecularColor.value );

			}

			const scope = this;
			connections.get( ID ).children.forEach( function ( child ) {

				const type = child.relationship;

				switch ( type ) {

					case 'Bump':
						parameters.bumpMap = scope.getTexture( textureMap, child.ID );
						break;

					case 'Maya|TEX_ao_map':
						parameters.aoMap = scope.getTexture( textureMap, child.ID );
						break;

					case 'DiffuseColor':
					case 'Maya|TEX_color_map':
						parameters.map = scope.getTexture( textureMap, child.ID );
						parameters.map.encoding = THREE.sRGBEncoding;
						break;

					case 'DisplacementColor':
						parameters.displacementMap = scope.getTexture( textureMap, child.ID );
						break;

					case 'EmissiveColor':
						parameters.emissiveMap = scope.getTexture( textureMap, child.ID );
						parameters.emissiveMap.encoding = THREE.sRGBEncoding;
						break;

					case 'NormalMap':
					case 'Maya|TEX_normal_map':
						parameters.normalMap = scope.getTexture( textureMap, child.ID );
						break;

					case 'ReflectionColor':
						parameters.envMap = scope.getTexture( textureMap, child.ID );
						parameters.envMap.mapping = THREE.EquirectangularReflectionMapping;
						parameters.envMap.encoding = THREE.sRGBEncoding;
						break;

					case 'SpecularColor':
						parameters.specularMap = scope.getTexture( textureMap, child.ID );
						parameters.specularMap.encoding = THREE.sRGBEncoding;
						break;

					case 'TransparentColor':
					case 'TransparencyFactor':
						parameters.alphaMap = scope.getTexture( textureMap, child.ID );
						parameters.transparent = true;
						break;

					case 'AmbientColor':
					case 'ShininessExponent': // AKA glossiness map

					case 'SpecularFactor': // AKA specularLevel

					case 'VectorDisplacementColor': // NOTE: Seems to be a copy of DisplacementColor

					default:
						console.warn( 'THREE.FBXLoader: %s map is not supported in three.js, skipping texture.', type );
						break;

				}

			} );
			return parameters;

		} // get a texture from the textureMap for use by a material.


		getTexture( textureMap, id ) {

			// if the texture is a layered texture, just use the first layer and issue a warning
			if ( 'LayeredTexture' in fbxTree.Objects && id in fbxTree.Objects.LayeredTexture ) {

				console.warn( 'THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer.' );
				id = connections.get( id ).children[ 0 ].ID;

			}

			return textureMap.get( id );

		} // Parse nodes in FBXTree.Objects.Deformer
		// Deformer node can contain skinning or Vertex Cache animation data, however only skinning is supported here
		// Generates map of THREE.Skeleton-like objects for use later when generating and binding skeletons.


		parseDeformers() {

			const skeletons = {};
			const morphTargets = {};

			if ( 'Deformer' in fbxTree.Objects ) {

				const DeformerNodes = fbxTree.Objects.Deformer;

				for ( const nodeID in DeformerNodes ) {

					const deformerNode = DeformerNodes[ nodeID ];
					const relationships = connections.get( parseInt( nodeID ) );

					if ( deformerNode.attrType === 'Skin' ) {

						const skeleton = this.parseSkeleton( relationships, DeformerNodes );
						skeleton.ID = nodeID;
						if ( relationships.parents.length > 1 ) console.warn( 'THREE.FBXLoader: skeleton attached to more than one geometry is not supported.' );
						skeleton.geometryID = relationships.parents[ 0 ].ID;
						skeletons[ nodeID ] = skeleton;

					} else if ( deformerNode.attrType === 'BlendShape' ) {

						const morphTarget = {
							id: nodeID
						};
						morphTarget.rawTargets = this.parseMorphTargets( relationships, DeformerNodes );
						morphTarget.id = nodeID;
						if ( relationships.parents.length > 1 ) console.warn( 'THREE.FBXLoader: morph target attached to more than one geometry is not supported.' );
						morphTargets[ nodeID ] = morphTarget;

					}

				}

			}

			return {
				skeletons: skeletons,
				morphTargets: morphTargets
			};

		} // Parse single nodes in FBXTree.Objects.Deformer
		// The top level skeleton node has type 'Skin' and sub nodes have type 'Cluster'
		// Each skin node represents a skeleton and each cluster node represents a bone


		parseSkeleton( relationships, deformerNodes ) {

			const rawBones = [];
			relationships.children.forEach( function ( child ) {

				const boneNode = deformerNodes[ child.ID ];
				if ( boneNode.attrType !== 'Cluster' ) return;
				const rawBone = {
					ID: child.ID,
					indices: [],
					weights: [],
					transformLink: new THREE.Matrix4().fromArray( boneNode.TransformLink.a ) // transform: new THREE.Matrix4().fromArray( boneNode.Transform.a ),
					// linkMode: boneNode.Mode,

				};

				if ( 'Indexes' in boneNode ) {

					rawBone.indices = boneNode.Indexes.a;
					rawBone.weights = boneNode.Weights.a;

				}

				rawBones.push( rawBone );

			} );
			return {
				rawBones: rawBones,
				bones: []
			};

		} // The top level morph deformer node has type "BlendShape" and sub nodes have type "BlendShapeChannel"


		parseMorphTargets( relationships, deformerNodes ) {

			const rawMorphTargets = [];

			for ( let i = 0; i < relationships.children.length; i ++ ) {

				const child = relationships.children[ i ];
				const morphTargetNode = deformerNodes[ child.ID ];
				const rawMorphTarget = {
					name: morphTargetNode.attrName,
					initialWeight: morphTargetNode.DeformPercent,
					id: morphTargetNode.id,
					fullWeights: morphTargetNode.FullWeights.a
				};
				if ( morphTargetNode.attrType !== 'BlendShapeChannel' ) return;
				rawMorphTarget.geoID = connections.get( parseInt( child.ID ) ).children.filter( function ( child ) {

					return child.relationship === undefined;

				} )[ 0 ].ID;
				rawMorphTargets.push( rawMorphTarget );

			}

			return rawMorphTargets;

		} // create the main THREE.Group() to be returned by the loader


		parseScene( deformers, geometryMap, materialMap ) {

			sceneGraph = new THREE.Group();
			const modelMap = this.parseModels( deformers.skeletons, geometryMap, materialMap );
			const modelNodes = fbxTree.Objects.Model;
			const scope = this;
			modelMap.forEach( function ( model ) {

				const modelNode = modelNodes[ model.ID ];
				scope.setLookAtProperties( model, modelNode );
				const parentConnections = connections.get( model.ID ).parents;
				parentConnections.forEach( function ( connection ) {

					const parent = modelMap.get( connection.ID );
					if ( parent !== undefined ) parent.add( model );

				} );

				if ( model.parent === null ) {

					sceneGraph.add( model );

				}

			} );
			this.bindSkeleton( deformers.skeletons, geometryMap, modelMap );
			this.createAmbientLight();
			this.setupMorphMaterials();
			sceneGraph.traverse( function ( node ) {

				if ( node.userData.transformData ) {

					if ( node.parent ) {

						node.userData.transformData.parentMatrix = node.parent.matrix;
						node.userData.transformData.parentMatrixWorld = node.parent.matrixWorld;

					}

					const transform = generateTransform( node.userData.transformData );
					node.applyMatrix4( transform );
					node.updateWorldMatrix();

				}

			} );
			const animations = new AnimationParser().parse(); // if all the models where already combined in a single group, just return that

			if ( sceneGraph.children.length === 1 && sceneGraph.children[ 0 ].isGroup ) {

				sceneGraph.children[ 0 ].animations = animations;
				sceneGraph = sceneGraph.children[ 0 ];

			}

			sceneGraph.animations = animations;

		} // parse nodes in FBXTree.Objects.Model


		parseModels( skeletons, geometryMap, materialMap ) {

			const modelMap = new Map();
			const modelNodes = fbxTree.Objects.Model;

			for ( const nodeID in modelNodes ) {

				const id = parseInt( nodeID );
				const node = modelNodes[ nodeID ];
				const relationships = connections.get( id );
				let model = this.buildSkeleton( relationships, skeletons, id, node.attrName );

				if ( ! model ) {

					switch ( node.attrType ) {

						case 'Camera':
							model = this.createCamera( relationships );
							break;

						case 'Light':
							model = this.createLight( relationships );
							break;

						case 'Mesh':
							model = this.createMesh( relationships, geometryMap, materialMap );
							break;

						case 'NurbsCurve':
							model = this.createCurve( relationships, geometryMap );
							break;

						case 'LimbNode':
						case 'Root':
							model = new THREE.Bone();
							break;

						case 'Null':
						default:
							model = new THREE.Group();
							break;

					}

					model.name = node.attrName ? THREE.PropertyBinding.sanitizeNodeName( node.attrName ) : '';
					model.ID = id;

				}

				this.getTransformData( model, node );
				modelMap.set( id, model );

			}

			return modelMap;

		}

		buildSkeleton( relationships, skeletons, id, name ) {

			let bone = null;
			relationships.parents.forEach( function ( parent ) {

				for ( const ID in skeletons ) {

					const skeleton = skeletons[ ID ];
					skeleton.rawBones.forEach( function ( rawBone, i ) {

						if ( rawBone.ID === parent.ID ) {

							const subBone = bone;
							bone = new THREE.Bone();
							bone.matrixWorld.copy( rawBone.transformLink ); // set name and id here - otherwise in cases where "subBone" is created it will not have a name / id

							bone.name = name ? THREE.PropertyBinding.sanitizeNodeName( name ) : '';
							bone.ID = id;
							skeleton.bones[ i ] = bone; // In cases where a bone is shared between multiple meshes
							// duplicate the bone here and and it as a child of the first bone

							if ( subBone !== null ) {

								bone.add( subBone );

							}

						}

					} );

				}

			} );
			return bone;

		} // create a THREE.PerspectiveCamera or THREE.OrthographicCamera


		createCamera( relationships ) {

			let model;
			let cameraAttribute;
			relationships.children.forEach( function ( child ) {

				const attr = fbxTree.Objects.NodeAttribute[ child.ID ];

				if ( attr !== undefined ) {

					cameraAttribute = attr;

				}

			} );

			if ( cameraAttribute === undefined ) {

				model = new THREE.Object3D();

			} else {

				let type = 0;

				if ( cameraAttribute.CameraProjectionType !== undefined && cameraAttribute.CameraProjectionType.value === 1 ) {

					type = 1;

				}

				let nearClippingPlane = 1;

				if ( cameraAttribute.NearPlane !== undefined ) {

					nearClippingPlane = cameraAttribute.NearPlane.value / 1000;

				}

				let farClippingPlane = 1000;

				if ( cameraAttribute.FarPlane !== undefined ) {

					farClippingPlane = cameraAttribute.FarPlane.value / 1000;

				}

				let width = window.innerWidth;
				let height = window.innerHeight;

				if ( cameraAttribute.AspectWidth !== undefined && cameraAttribute.AspectHeight !== undefined ) {

					width = cameraAttribute.AspectWidth.value;
					height = cameraAttribute.AspectHeight.value;

				}

				const aspect = width / height;
				let fov = 45;

				if ( cameraAttribute.FieldOfView !== undefined ) {

					fov = cameraAttribute.FieldOfView.value;

				}

				const focalLength = cameraAttribute.FocalLength ? cameraAttribute.FocalLength.value : null;

				switch ( type ) {

					case 0:
						// Perspective
						model = new THREE.PerspectiveCamera( fov, aspect, nearClippingPlane, farClippingPlane );
						if ( focalLength !== null ) model.setFocalLength( focalLength );
						break;

					case 1:
						// Orthographic
						model = new THREE.OrthographicCamera( - width / 2, width / 2, height / 2, - height / 2, nearClippingPlane, farClippingPlane );
						break;

					default:
						console.warn( 'THREE.FBXLoader: Unknown camera type ' + type + '.' );
						model = new THREE.Object3D();
						break;

				}

			}

			return model;

		} // Create a THREE.DirectionalLight, THREE.PointLight or THREE.SpotLight


		createLight( relationships ) {

			let model;
			let lightAttribute;
			relationships.children.forEach( function ( child ) {

				const attr = fbxTree.Objects.NodeAttribute[ child.ID ];

				if ( attr !== undefined ) {

					lightAttribute = attr;

				}

			} );

			if ( lightAttribute === undefined ) {

				model = new THREE.Object3D();

			} else {

				let type; // LightType can be undefined for Point lights

				if ( lightAttribute.LightType === undefined ) {

					type = 0;

				} else {

					type = lightAttribute.LightType.value;

				}

				let color = 0xffffff;

				if ( lightAttribute.Color !== undefined ) {

					color = new THREE.Color().fromArray( lightAttribute.Color.value );

				}

				let intensity = lightAttribute.Intensity === undefined ? 1 : lightAttribute.Intensity.value / 100; // light disabled

				if ( lightAttribute.CastLightOnObject !== undefined && lightAttribute.CastLightOnObject.value === 0 ) {

					intensity = 0;

				}

				let distance = 0;

				if ( lightAttribute.FarAttenuationEnd !== undefined ) {

					if ( lightAttribute.EnableFarAttenuation !== undefined && lightAttribute.EnableFarAttenuation.value === 0 ) {

						distance = 0;

					} else {

						distance = lightAttribute.FarAttenuationEnd.value;

					}

				} // TODO: could this be calculated linearly from FarAttenuationStart to FarAttenuationEnd?


				const decay = 1;

				switch ( type ) {

					case 0:
						// Point
						model = new THREE.PointLight( color, intensity, distance, decay );
						break;

					case 1:
						// Directional
						model = new THREE.DirectionalLight( color, intensity );
						break;

					case 2:
						// Spot
						let angle = Math.PI / 3;

						if ( lightAttribute.InnerAngle !== undefined ) {

							angle = THREE.MathUtils.degToRad( lightAttribute.InnerAngle.value );

						}

						let penumbra = 0;

						if ( lightAttribute.OuterAngle !== undefined ) {

							// TODO: this is not correct - FBX calculates outer and inner angle in degrees
							// with OuterAngle > InnerAngle && OuterAngle <= Math.PI
							// while three.js uses a penumbra between (0, 1) to attenuate the inner angle
							penumbra = THREE.MathUtils.degToRad( lightAttribute.OuterAngle.value );
							penumbra = Math.max( penumbra, 1 );

						}

						model = new THREE.SpotLight( color, intensity, distance, angle, penumbra, decay );
						break;

					default:
						console.warn( 'THREE.FBXLoader: Unknown light type ' + lightAttribute.LightType.value + ', defaulting to a THREE.PointLight.' );
						model = new THREE.PointLight( color, intensity );
						break;

				}

				if ( lightAttribute.CastShadows !== undefined && lightAttribute.CastShadows.value === 1 ) {

					model.castShadow = true;

				}

			}

			return model;

		}

		createMesh( relationships, geometryMap, materialMap ) {

			let model;
			let geometry = null;
			let material = null;
			const materials = []; // get geometry and materials(s) from connections

			relationships.children.forEach( function ( child ) {

				if ( geometryMap.has( child.ID ) ) {

					geometry = geometryMap.get( child.ID );

				}

				if ( materialMap.has( child.ID ) ) {

					materials.push( materialMap.get( child.ID ) );

				}

			} );

			if ( materials.length > 1 ) {

				material = materials;

			} else if ( materials.length > 0 ) {

				material = materials[ 0 ];

			} else {

				material = new THREE.MeshPhongMaterial( {
					color: 0xcccccc
				} );
				materials.push( material );

			}

			if ( 'color' in geometry.attributes ) {

				materials.forEach( function ( material ) {

					material.vertexColors = true;

				} );

			}

			if ( geometry.FBX_Deformer ) {

				materials.forEach( function ( material ) {

					material.skinning = true;

				} );
				model = new THREE.SkinnedMesh( geometry, material );
				model.normalizeSkinWeights();

			} else {

				model = new THREE.Mesh( geometry, material );

			}

			return model;

		}

		createCurve( relationships, geometryMap ) {

			const geometry = relationships.children.reduce( function ( geo, child ) {

				if ( geometryMap.has( child.ID ) ) geo = geometryMap.get( child.ID );
				return geo;

			}, null ); // FBX does not list materials for Nurbs lines, so we'll just put our own in here.

			const material = new THREE.LineBasicMaterial( {
				color: 0x3300ff,
				linewidth: 1
			} );
			return new THREE.Line( geometry, material );

		} // parse the model node for transform data


		getTransformData( model, modelNode ) {

			const transformData = {};
			if ( 'InheritType' in modelNode ) transformData.inheritType = parseInt( modelNode.InheritType.value );
			if ( 'RotationOrder' in modelNode ) transformData.eulerOrder = getEulerOrder( modelNode.RotationOrder.value ); else transformData.eulerOrder = 'ZYX';
			if ( 'Lcl_Translation' in modelNode ) transformData.translation = modelNode.Lcl_Translation.value;
			if ( 'PreRotation' in modelNode ) transformData.preRotation = modelNode.PreRotation.value;
			if ( 'Lcl_Rotation' in modelNode ) transformData.rotation = modelNode.Lcl_Rotation.value;
			if ( 'PostRotation' in modelNode ) transformData.postRotation = modelNode.PostRotation.value;
			if ( 'Lcl_Scaling' in modelNode ) transformData.scale = modelNode.Lcl_Scaling.value;
			if ( 'ScalingOffset' in modelNode ) transformData.scalingOffset = modelNode.ScalingOffset.value;
			if ( 'ScalingPivot' in modelNode ) transformData.scalingPivot = modelNode.ScalingPivot.value;
			if ( 'RotationOffset' in modelNode ) transformData.rotationOffset = modelNode.RotationOffset.value;
			if ( 'RotationPivot' in modelNode ) transformData.rotationPivot = modelNode.RotationPivot.value;
			model.userData.transformData = transformData;

		}

		setLookAtProperties( model, modelNode ) {

			if ( 'LookAtProperty' in modelNode ) {

				const children = connections.get( model.ID ).children;
				children.forEach( function ( child ) {

					if ( child.relationship === 'LookAtProperty' ) {

						const lookAtTarget = fbxTree.Objects.Model[ child.ID ];

						if ( 'Lcl_Translation' in lookAtTarget ) {

							const pos = lookAtTarget.Lcl_Translation.value; // THREE.DirectionalLight, THREE.SpotLight

							if ( model.target !== undefined ) {

								model.target.position.fromArray( pos );
								sceneGraph.add( model.target );

							} else {

								// Cameras and other Object3Ds
								model.lookAt( new THREE.Vector3().fromArray( pos ) );

							}

						}

					}

				} );

			}

		}

		bindSkeleton( skeletons, geometryMap, modelMap ) {

			const bindMatrices = this.parsePoseNodes();

			for ( const ID in skeletons ) {

				const skeleton = skeletons[ ID ];
				const parents = connections.get( parseInt( skeleton.ID ) ).parents;
				parents.forEach( function ( parent ) {

					if ( geometryMap.has( parent.ID ) ) {

						const geoID = parent.ID;
						const geoRelationships = connections.get( geoID );
						geoRelationships.parents.forEach( function ( geoConnParent ) {

							if ( modelMap.has( geoConnParent.ID ) ) {

								const model = modelMap.get( geoConnParent.ID );
								model.bind( new THREE.Skeleton( skeleton.bones ), bindMatrices[ geoConnParent.ID ] );

							}

						} );

					}

				} );

			}

		}

		parsePoseNodes() {

			const bindMatrices = {};

			if ( 'Pose' in fbxTree.Objects ) {

				const BindPoseNode = fbxTree.Objects.Pose;

				for ( const nodeID in BindPoseNode ) {

					if ( BindPoseNode[ nodeID ].attrType === 'BindPose' ) {

						const poseNodes = BindPoseNode[ nodeID ].PoseNode;

						if ( Array.isArray( poseNodes ) ) {

							poseNodes.forEach( function ( poseNode ) {

								bindMatrices[ poseNode.Node ] = new THREE.Matrix4().fromArray( poseNode.Matrix.a );

							} );

						} else {

							bindMatrices[ poseNodes.Node ] = new THREE.Matrix4().fromArray( poseNodes.Matrix.a );

						}

					}

				}

			}

			return bindMatrices;

		} // Parse ambient color in FBXTree.GlobalSettings - if it's not set to black (default), create an ambient light


		createAmbientLight() {

			if ( 'GlobalSettings' in fbxTree && 'AmbientColor' in fbxTree.GlobalSettings ) {

				const ambientColor = fbxTree.GlobalSettings.AmbientColor.value;
				const r = ambientColor[ 0 ];
				const g = ambientColor[ 1 ];
				const b = ambientColor[ 2 ];

				if ( r !== 0 || g !== 0 || b !== 0 ) {

					const color = new THREE.Color( r, g, b );
					sceneGraph.add( new THREE.AmbientLight( color, 1 ) );

				}

			}

		}

		setupMorphMaterials() {

			const scope = this;
			sceneGraph.traverse( function ( child ) {

				if ( child.isMesh ) {

					if ( child.geometry.morphAttributes.position && child.geometry.morphAttributes.position.length ) {

						if ( Array.isArray( child.material ) ) {

							child.material.forEach( function ( material, i ) {

								scope.setupMorphMaterial( child, material, i );

							} );

						} else {

							scope.setupMorphMaterial( child, child.material );

						}

					}

				}

			} );

		}

		setupMorphMaterial( child, material, index ) {

			const uuid = child.uuid;
			const matUuid = material.uuid; // if a geometry has morph targets, it cannot share the material with other geometries

			let sharedMat = false;
			sceneGraph.traverse( function ( node ) {

				if ( node.isMesh ) {

					if ( Array.isArray( node.material ) ) {

						node.material.forEach( function ( mat ) {

							if ( mat.uuid === matUuid && node.uuid !== uuid ) sharedMat = true;

						} );

					} else if ( node.material.uuid === matUuid && node.uuid !== uuid ) sharedMat = true;

				}

			} );

			if ( sharedMat === true ) {

				const clonedMat = material.clone();
				clonedMat.morphTargets = true;
				if ( index === undefined ) child.material = clonedMat; else child.material[ index ] = clonedMat;

			} else material.morphTargets = true;

		}

	} // parse Geometry data from FBXTree and return map of BufferGeometries


	class GeometryParser {

		// Parse nodes in FBXTree.Objects.Geometry
		parse( deformers ) {

			const geometryMap = new Map();

			if ( 'Geometry' in fbxTree.Objects ) {

				const geoNodes = fbxTree.Objects.Geometry;

				for ( const nodeID in geoNodes ) {

					const relationships = connections.get( parseInt( nodeID ) );
					const geo = this.parseGeometry( relationships, geoNodes[ nodeID ], deformers );
					geometryMap.set( parseInt( nodeID ), geo );

				}

			}

			return geometryMap;

		} // Parse single node in FBXTree.Objects.Geometry


		parseGeometry( relationships, geoNode, deformers ) {

			switch ( geoNode.attrType ) {

				case 'Mesh':
					return this.parseMeshGeometry( relationships, geoNode, deformers );
					break;

				case 'NurbsCurve':
					return this.parseNurbsGeometry( geoNode );
					break;

			}

		} // Parse single node mesh geometry in FBXTree.Objects.Geometry


		parseMeshGeometry( relationships, geoNode, deformers ) {

			const skeletons = deformers.skeletons;
			const morphTargets = [];
			const modelNodes = relationships.parents.map( function ( parent ) {

				return fbxTree.Objects.Model[ parent.ID ];

			} ); // don't create geometry if it is not associated with any models

			if ( modelNodes.length === 0 ) return;
			const skeleton = relationships.children.reduce( function ( skeleton, child ) {

				if ( skeletons[ child.ID ] !== undefined ) skeleton = skeletons[ child.ID ];
				return skeleton;

			}, null );
			relationships.children.forEach( function ( child ) {

				if ( deformers.morphTargets[ child.ID ] !== undefined ) {

					morphTargets.push( deformers.morphTargets[ child.ID ] );

				}

			} ); // Assume one model and get the preRotation from that
			// if there is more than one model associated with the geometry this may cause problems

			const modelNode = modelNodes[ 0 ];
			const transformData = {};
			if ( 'RotationOrder' in modelNode ) transformData.eulerOrder = getEulerOrder( modelNode.RotationOrder.value );
			if ( 'InheritType' in modelNode ) transformData.inheritType = parseInt( modelNode.InheritType.value );
			if ( 'GeometricTranslation' in modelNode ) transformData.translation = modelNode.GeometricTranslation.value;
			if ( 'GeometricRotation' in modelNode ) transformData.rotation = modelNode.GeometricRotation.value;
			if ( 'GeometricScaling' in modelNode ) transformData.scale = modelNode.GeometricScaling.value;
			const transform = generateTransform( transformData );
			return this.genGeometry( geoNode, skeleton, morphTargets, transform );

		} // Generate a THREE.BufferGeometry from a node in FBXTree.Objects.Geometry


		genGeometry( geoNode, skeleton, morphTargets, preTransform ) {

			const geo = new THREE.BufferGeometry();
			if ( geoNode.attrName ) geo.name = geoNode.attrName;
			const geoInfo = this.parseGeoNode( geoNode, skeleton );
			const buffers = this.genBuffers( geoInfo );
			const positionAttribute = new THREE.Float32BufferAttribute( buffers.vertex, 3 );
			positionAttribute.applyMatrix4( preTransform );
			geo.setAttribute( 'position', positionAttribute );

			if ( buffers.colors.length > 0 ) {

				geo.setAttribute( 'color', new THREE.Float32BufferAttribute( buffers.colors, 3 ) );

			}

			if ( skeleton ) {

				geo.setAttribute( 'skinIndex', new THREE.Uint16BufferAttribute( buffers.weightsIndices, 4 ) );
				geo.setAttribute( 'skinWeight', new THREE.Float32BufferAttribute( buffers.vertexWeights, 4 ) ); // used later to bind the skeleton to the model

				geo.FBX_Deformer = skeleton;

			}

			if ( buffers.normal.length > 0 ) {

				const normalMatrix = new THREE.Matrix3().getNormalMatrix( preTransform );
				const normalAttribute = new THREE.Float32BufferAttribute( buffers.normal, 3 );
				normalAttribute.applyNormalMatrix( normalMatrix );
				geo.setAttribute( 'normal', normalAttribute );

			}

			buffers.uvs.forEach( function ( uvBuffer, i ) {

				// subsequent uv buffers are called 'uv1', 'uv2', ...
				let name = 'uv' + ( i + 1 ).toString(); // the first uv buffer is just called 'uv'

				if ( i === 0 ) {

					name = 'uv';

				}

				geo.setAttribute( name, new THREE.Float32BufferAttribute( buffers.uvs[ i ], 2 ) );

			} );

			if ( geoInfo.material && geoInfo.material.mappingType !== 'AllSame' ) {

				// Convert the material indices of each vertex into rendering groups on the geometry.
				let prevMaterialIndex = buffers.materialIndex[ 0 ];
				let startIndex = 0;
				buffers.materialIndex.forEach( function ( currentIndex, i ) {

					if ( currentIndex !== prevMaterialIndex ) {

						geo.addGroup( startIndex, i - startIndex, prevMaterialIndex );
						prevMaterialIndex = currentIndex;
						startIndex = i;

					}

				} ); // the loop above doesn't add the last group, do that here.

				if ( geo.groups.length > 0 ) {

					const lastGroup = geo.groups[ geo.groups.length - 1 ];
					const lastIndex = lastGroup.start + lastGroup.count;

					if ( lastIndex !== buffers.materialIndex.length ) {

						geo.addGroup( lastIndex, buffers.materialIndex.length - lastIndex, prevMaterialIndex );

					}

				} // case where there are multiple materials but the whole geometry is only
				// using one of them


				if ( geo.groups.length === 0 ) {

					geo.addGroup( 0, buffers.materialIndex.length, buffers.materialIndex[ 0 ] );

				}

			}

			this.addMorphTargets( geo, geoNode, morphTargets, preTransform );
			return geo;

		}

		parseGeoNode( geoNode, skeleton ) {

			const geoInfo = {};
			geoInfo.vertexPositions = geoNode.Vertices !== undefined ? geoNode.Vertices.a : [];
			geoInfo.vertexIndices = geoNode.PolygonVertexIndex !== undefined ? geoNode.PolygonVertexIndex.a : [];

			if ( geoNode.LayerElementColor ) {

				geoInfo.color = this.parseVertexColors( geoNode.LayerElementColor[ 0 ] );

			}

			if ( geoNode.LayerElementMaterial ) {

				geoInfo.material = this.parseMaterialIndices( geoNode.LayerElementMaterial[ 0 ] );

			}

			if ( geoNode.LayerElementNormal ) {

				geoInfo.normal = this.parseNormals( geoNode.LayerElementNormal[ 0 ] );

			}

			if ( geoNode.LayerElementUV ) {

				geoInfo.uv = [];
				let i = 0;

				while ( geoNode.LayerElementUV[ i ] ) {

					if ( geoNode.LayerElementUV[ i ].UV ) {

						geoInfo.uv.push( this.parseUVs( geoNode.LayerElementUV[ i ] ) );

					}

					i ++;

				}

			}

			geoInfo.weightTable = {};

			if ( skeleton !== null ) {

				geoInfo.skeleton = skeleton;
				skeleton.rawBones.forEach( function ( rawBone, i ) {

					// loop over the bone's vertex indices and weights
					rawBone.indices.forEach( function ( index, j ) {

						if ( geoInfo.weightTable[ index ] === undefined ) geoInfo.weightTable[ index ] = [];
						geoInfo.weightTable[ index ].push( {
							id: i,
							weight: rawBone.weights[ j ]
						} );

					} );

				} );

			}

			return geoInfo;

		}

		genBuffers( geoInfo ) {

			const buffers = {
				vertex: [],
				normal: [],
				colors: [],
				uvs: [],
				materialIndex: [],
				vertexWeights: [],
				weightsIndices: []
			};
			let polygonIndex = 0;
			let faceLength = 0;
			let displayedWeightsWarning = false; // these will hold data for a single face

			let facePositionIndexes = [];
			let faceNormals = [];
			let faceColors = [];
			let faceUVs = [];
			let faceWeights = [];
			let faceWeightIndices = [];
			const scope = this;
			geoInfo.vertexIndices.forEach( function ( vertexIndex, polygonVertexIndex ) {

				let materialIndex;
				let endOfFace = false; // Face index and vertex index arrays are combined in a single array
				// A cube with quad faces looks like this:
				// PolygonVertexIndex: *24 {
				//  a: 0, 1, 3, -3, 2, 3, 5, -5, 4, 5, 7, -7, 6, 7, 1, -1, 1, 7, 5, -4, 6, 0, 2, -5
				//  }
				// Negative numbers mark the end of a face - first face here is 0, 1, 3, -3
				// to find index of last vertex bit shift the index: ^ - 1

				if ( vertexIndex < 0 ) {

					vertexIndex = vertexIndex ^ - 1; // equivalent to ( x * -1 ) - 1

					endOfFace = true;

				}

				let weightIndices = [];
				let weights = [];
				facePositionIndexes.push( vertexIndex * 3, vertexIndex * 3 + 1, vertexIndex * 3 + 2 );

				if ( geoInfo.color ) {

					const data = getData( polygonVertexIndex, polygonIndex, vertexIndex, geoInfo.color );
					faceColors.push( data[ 0 ], data[ 1 ], data[ 2 ] );

				}

				if ( geoInfo.skeleton ) {

					if ( geoInfo.weightTable[ vertexIndex ] !== undefined ) {

						geoInfo.weightTable[ vertexIndex ].forEach( function ( wt ) {

							weights.push( wt.weight );
							weightIndices.push( wt.id );

						} );

					}

					if ( weights.length > 4 ) {

						if ( ! displayedWeightsWarning ) {

							console.warn( 'THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights.' );
							displayedWeightsWarning = true;

						}

						const wIndex = [ 0, 0, 0, 0 ];
						const Weight = [ 0, 0, 0, 0 ];
						weights.forEach( function ( weight, weightIndex ) {

							let currentWeight = weight;
							let currentIndex = weightIndices[ weightIndex ];
							Weight.forEach( function ( comparedWeight, comparedWeightIndex, comparedWeightArray ) {

								if ( currentWeight > comparedWeight ) {

									comparedWeightArray[ comparedWeightIndex ] = currentWeight;
									currentWeight = comparedWeight;
									const tmp = wIndex[ comparedWeightIndex ];
									wIndex[ comparedWeightIndex ] = currentIndex;
									currentIndex = tmp;

								}

							} );

						} );
						weightIndices = wIndex;
						weights = Weight;

					} // if the weight array is shorter than 4 pad with 0s


					while ( weights.length < 4 ) {

						weights.push( 0 );
						weightIndices.push( 0 );

					}

					for ( let i = 0; i < 4; ++ i ) {

						faceWeights.push( weights[ i ] );
						faceWeightIndices.push( weightIndices[ i ] );

					}

				}

				if ( geoInfo.normal ) {

					const data = getData( polygonVertexIndex, polygonIndex, vertexIndex, geoInfo.normal );
					faceNormals.push( data[ 0 ], data[ 1 ], data[ 2 ] );

				}

				if ( geoInfo.material && geoInfo.material.mappingType !== 'AllSame' ) {

					materialIndex = getData( polygonVertexIndex, polygonIndex, vertexIndex, geoInfo.material )[ 0 ];

				}

				if ( geoInfo.uv ) {

					geoInfo.uv.forEach( function ( uv, i ) {

						const data = getData( polygonVertexIndex, polygonIndex, vertexIndex, uv );

						if ( faceUVs[ i ] === undefined ) {

							faceUVs[ i ] = [];

						}

						faceUVs[ i ].push( data[ 0 ] );
						faceUVs[ i ].push( data[ 1 ] );

					} );

				}

				faceLength ++;

				if ( endOfFace ) {

					scope.genFace( buffers, geoInfo, facePositionIndexes, materialIndex, faceNormals, faceColors, faceUVs, faceWeights, faceWeightIndices, faceLength );
					polygonIndex ++;
					faceLength = 0; // reset arrays for the next face

					facePositionIndexes = [];
					faceNormals = [];
					faceColors = [];
					faceUVs = [];
					faceWeights = [];
					faceWeightIndices = [];

				}

			} );
			return buffers;

		} // Generate data for a single face in a geometry. If the face is a quad then split it into 2 tris


		genFace( buffers, geoInfo, facePositionIndexes, materialIndex, faceNormals, faceColors, faceUVs, faceWeights, faceWeightIndices, faceLength ) {

			for ( let i = 2; i < faceLength; i ++ ) {

				buffers.vertex.push( geoInfo.vertexPositions[ facePositionIndexes[ 0 ] ] );
				buffers.vertex.push( geoInfo.vertexPositions[ facePositionIndexes[ 1 ] ] );
				buffers.vertex.push( geoInfo.vertexPositions[ facePositionIndexes[ 2 ] ] );
				buffers.vertex.push( geoInfo.vertexPositions[ facePositionIndexes[ ( i - 1 ) * 3 ] ] );
				buffers.vertex.push( geoInfo.vertexPositions[ facePositionIndexes[ ( i - 1 ) * 3 + 1 ] ] );
				buffers.vertex.push( geoInfo.vertexPositions[ facePositionIndexes[ ( i - 1 ) * 3 + 2 ] ] );
				buffers.vertex.push( geoInfo.vertexPositions[ facePositionIndexes[ i * 3 ] ] );
				buffers.vertex.push( geoInfo.vertexPositions[ facePositionIndexes[ i * 3 + 1 ] ] );
				buffers.vertex.push( geoInfo.vertexPositions[ facePositionIndexes[ i * 3 + 2 ] ] );

				if ( geoInfo.skeleton ) {

					buffers.vertexWeights.push( faceWeights[ 0 ] );
					buffers.vertexWeights.push( faceWeights[ 1 ] );
					buffers.vertexWeights.push( faceWeights[ 2 ] );
					buffers.vertexWeights.push( faceWeights[ 3 ] );
					buffers.vertexWeights.push( faceWeights[ ( i - 1 ) * 4 ] );
					buffers.vertexWeights.push( faceWeights[ ( i - 1 ) * 4 + 1 ] );
					buffers.vertexWeights.push( faceWeights[ ( i - 1 ) * 4 + 2 ] );
					buffers.vertexWeights.push( faceWeights[ ( i - 1 ) * 4 + 3 ] );
					buffers.vertexWeights.push( faceWeights[ i * 4 ] );
					buffers.vertexWeights.push( faceWeights[ i * 4 + 1 ] );
					buffers.vertexWeights.push( faceWeights[ i * 4 + 2 ] );
					buffers.vertexWeights.push( faceWeights[ i * 4 + 3 ] );
					buffers.weightsIndices.push( faceWeightIndices[ 0 ] );
					buffers.weightsIndices.push( faceWeightIndices[ 1 ] );
					buffers.weightsIndices.push( faceWeightIndices[ 2 ] );
					buffers.weightsIndices.push( faceWeightIndices[ 3 ] );
					buffers.weightsIndices.push( faceWeightIndices[ ( i - 1 ) * 4 ] );
					buffers.weightsIndices.push( faceWeightIndices[ ( i - 1 ) * 4 + 1 ] );
					buffers.weightsIndices.push( faceWeightIndices[ ( i - 1 ) * 4 + 2 ] );
					buffers.weightsIndices.push( faceWeightIndices[ ( i - 1 ) * 4 + 3 ] );
					buffers.weightsIndices.push( faceWeightIndices[ i * 4 ] );
					buffers.weightsIndices.push( faceWeightIndices[ i * 4 + 1 ] );
					buffers.weightsIndices.push( faceWeightIndices[ i * 4 + 2 ] );
					buffers.weightsIndices.push( faceWeightIndices[ i * 4 + 3 ] );

				}

				if ( geoInfo.color ) {

					buffers.colors.push( faceColors[ 0 ] );
					buffers.colors.push( faceColors[ 1 ] );
					buffers.colors.push( faceColors[ 2 ] );
					buffers.colors.push( faceColors[ ( i - 1 ) * 3 ] );
					buffers.colors.push( faceColors[ ( i - 1 ) * 3 + 1 ] );
					buffers.colors.push( faceColors[ ( i - 1 ) * 3 + 2 ] );
					buffers.colors.push( faceColors[ i * 3 ] );
					buffers.colors.push( faceColors[ i * 3 + 1 ] );
					buffers.colors.push( faceColors[ i * 3 + 2 ] );

				}

				if ( geoInfo.material && geoInfo.material.mappingType !== 'AllSame' ) {

					buffers.materialIndex.push( materialIndex );
					buffers.materialIndex.push( materialIndex );
					buffers.materialIndex.push( materialIndex );

				}

				if ( geoInfo.normal ) {

					buffers.normal.push( faceNormals[ 0 ] );
					buffers.normal.push( faceNormals[ 1 ] );
					buffers.normal.push( faceNormals[ 2 ] );
					buffers.normal.push( faceNormals[ ( i - 1 ) * 3 ] );
					buffers.normal.push( faceNormals[ ( i - 1 ) * 3 + 1 ] );
					buffers.normal.push( faceNormals[ ( i - 1 ) * 3 + 2 ] );
					buffers.normal.push( faceNormals[ i * 3 ] );
					buffers.normal.push( faceNormals[ i * 3 + 1 ] );
					buffers.normal.push( faceNormals[ i * 3 + 2 ] );

				}

				if ( geoInfo.uv ) {

					geoInfo.uv.forEach( function ( uv, j ) {

						if ( buffers.uvs[ j ] === undefined ) buffers.uvs[ j ] = [];
						buffers.uvs[ j ].push( faceUVs[ j ][ 0 ] );
						buffers.uvs[ j ].push( faceUVs[ j ][ 1 ] );
						buffers.uvs[ j ].push( faceUVs[ j ][ ( i - 1 ) * 2 ] );
						buffers.uvs[ j ].push( faceUVs[ j ][ ( i - 1 ) * 2 + 1 ] );
						buffers.uvs[ j ].push( faceUVs[ j ][ i * 2 ] );
						buffers.uvs[ j ].push( faceUVs[ j ][ i * 2 + 1 ] );

					} );

				}

			}

		}

		addMorphTargets( parentGeo, parentGeoNode, morphTargets, preTransform ) {

			if ( morphTargets.length === 0 ) return;
			parentGeo.morphTargetsRelative = true;
			parentGeo.morphAttributes.position = []; // parentGeo.morphAttributes.normal = []; // not implemented

			const scope = this;
			morphTargets.forEach( function ( morphTarget ) {

				morphTarget.rawTargets.forEach( function ( rawTarget ) {

					const morphGeoNode = fbxTree.Objects.Geometry[ rawTarget.geoID ];

					if ( morphGeoNode !== undefined ) {

						scope.genMorphGeometry( parentGeo, parentGeoNode, morphGeoNode, preTransform, rawTarget.name );

					}

				} );

			} );

		} // a morph geometry node is similar to a standard  node, and the node is also contained
		// in FBXTree.Objects.Geometry, however it can only have attributes for position, normal
		// and a special attribute Index defining which vertices of the original geometry are affected
		// Normal and position attributes only have data for the vertices that are affected by the morph


		genMorphGeometry( parentGeo, parentGeoNode, morphGeoNode, preTransform, name ) {

			const vertexIndices = parentGeoNode.PolygonVertexIndex !== undefined ? parentGeoNode.PolygonVertexIndex.a : [];
			const morphPositionsSparse = morphGeoNode.Vertices !== undefined ? morphGeoNode.Vertices.a : [];
			const indices = morphGeoNode.Indexes !== undefined ? morphGeoNode.Indexes.a : [];
			const length = parentGeo.attributes.position.count * 3;
			const morphPositions = new Float32Array( length );

			for ( let i = 0; i < indices.length; i ++ ) {

				const morphIndex = indices[ i ] * 3;
				morphPositions[ morphIndex ] = morphPositionsSparse[ i * 3 ];
				morphPositions[ morphIndex + 1 ] = morphPositionsSparse[ i * 3 + 1 ];
				morphPositions[ morphIndex + 2 ] = morphPositionsSparse[ i * 3 + 2 ];

			} // TODO: add morph normal support


			const morphGeoInfo = {
				vertexIndices: vertexIndices,
				vertexPositions: morphPositions
			};
			const morphBuffers = this.genBuffers( morphGeoInfo );
			const positionAttribute = new THREE.Float32BufferAttribute( morphBuffers.vertex, 3 );
			positionAttribute.name = name || morphGeoNode.attrName;
			positionAttribute.applyMatrix4( preTransform );
			parentGeo.morphAttributes.position.push( positionAttribute );

		} // Parse normal from FBXTree.Objects.Geometry.LayerElementNormal if it exists


		parseNormals( NormalNode ) {

			const mappingType = NormalNode.MappingInformationType;
			const referenceType = NormalNode.ReferenceInformationType;
			const buffer = NormalNode.Normals.a;
			let indexBuffer = [];

			if ( referenceType === 'IndexToDirect' ) {

				if ( 'NormalIndex' in NormalNode ) {

					indexBuffer = NormalNode.NormalIndex.a;

				} else if ( 'NormalsIndex' in NormalNode ) {

					indexBuffer = NormalNode.NormalsIndex.a;

				}

			}

			return {
				dataSize: 3,
				buffer: buffer,
				indices: indexBuffer,
				mappingType: mappingType,
				referenceType: referenceType
			};

		} // Parse UVs from FBXTree.Objects.Geometry.LayerElementUV if it exists


		parseUVs( UVNode ) {

			const mappingType = UVNode.MappingInformationType;
			const referenceType = UVNode.ReferenceInformationType;
			const buffer = UVNode.UV.a;
			let indexBuffer = [];

			if ( referenceType === 'IndexToDirect' ) {

				indexBuffer = UVNode.UVIndex.a;

			}

			return {
				dataSize: 2,
				buffer: buffer,
				indices: indexBuffer,
				mappingType: mappingType,
				referenceType: referenceType
			};

		} // Parse Vertex Colors from FBXTree.Objects.Geometry.LayerElementColor if it exists


		parseVertexColors( ColorNode ) {

			const mappingType = ColorNode.MappingInformationType;
			const referenceType = ColorNode.ReferenceInformationType;
			const buffer = ColorNode.Colors.a;
			let indexBuffer = [];

			if ( referenceType === 'IndexToDirect' ) {

				indexBuffer = ColorNode.ColorIndex.a;

			}

			return {
				dataSize: 4,
				buffer: buffer,
				indices: indexBuffer,
				mappingType: mappingType,
				referenceType: referenceType
			};

		} // Parse mapping and material data in FBXTree.Objects.Geometry.LayerElementMaterial if it exists


		parseMaterialIndices( MaterialNode ) {

			const mappingType = MaterialNode.MappingInformationType;
			const referenceType = MaterialNode.ReferenceInformationType;

			if ( mappingType === 'NoMappingInformation' ) {

				return {
					dataSize: 1,
					buffer: [ 0 ],
					indices: [ 0 ],
					mappingType: 'AllSame',
					referenceType: referenceType
				};

			}

			const materialIndexBuffer = MaterialNode.Materials.a; // Since materials are stored as indices, there's a bit of a mismatch between FBX and what
			// we expect.So we create an intermediate buffer that points to the index in the buffer,
			// for conforming with the other functions we've written for other data.

			const materialIndices = [];

			for ( let i = 0; i < materialIndexBuffer.length; ++ i ) {

				materialIndices.push( i );

			}

			return {
				dataSize: 1,
				buffer: materialIndexBuffer,
				indices: materialIndices,
				mappingType: mappingType,
				referenceType: referenceType
			};

		} // Generate a NurbGeometry from a node in FBXTree.Objects.Geometry


		parseNurbsGeometry( geoNode ) {

			if ( THREE.NURBSCurve === undefined ) {

				console.error( 'THREE.FBXLoader: The loader relies on THREE.NURBSCurve for any nurbs present in the model. Nurbs will show up as empty geometry.' );
				return new THREE.BufferGeometry();

			}

			const order = parseInt( geoNode.Order );

			if ( isNaN( order ) ) {

				console.error( 'THREE.FBXLoader: Invalid Order %s given for geometry ID: %s', geoNode.Order, geoNode.id );
				return new THREE.BufferGeometry();

			}

			const degree = order - 1;
			const knots = geoNode.KnotVector.a;
			const controlPoints = [];
			const pointsValues = geoNode.Points.a;

			for ( let i = 0, l = pointsValues.length; i < l; i += 4 ) {

				controlPoints.push( new THREE.Vector4().fromArray( pointsValues, i ) );

			}

			let startKnot, endKnot;

			if ( geoNode.Form === 'Closed' ) {

				controlPoints.push( controlPoints[ 0 ] );

			} else if ( geoNode.Form === 'Periodic' ) {

				startKnot = degree;
				endKnot = knots.length - 1 - startKnot;

				for ( let i = 0; i < degree; ++ i ) {

					controlPoints.push( controlPoints[ i ] );

				}

			}

			const curve = new THREE.NURBSCurve( degree, knots, controlPoints, startKnot, endKnot );
			const vertices = curve.getPoints( controlPoints.length * 7 );
			const positions = new Float32Array( vertices.length * 3 );
			vertices.forEach( function ( vertex, i ) {

				vertex.toArray( positions, i * 3 );

			} );
			const geometry = new THREE.BufferGeometry();
			geometry.setAttribute( 'position', new THREE.BufferAttribute( positions, 3 ) );
			return geometry;

		}

	} // parse animation data from FBXTree


	class AnimationParser {

		// take raw animation clips and turn them into three.js animation clips
		parse() {

			const animationClips = [];
			const rawClips = this.parseClips();

			if ( rawClips !== undefined ) {

				for ( const key in rawClips ) {

					const rawClip = rawClips[ key ];
					const clip = this.addClip( rawClip );
					animationClips.push( clip );

				}

			}

			return animationClips;

		}

		parseClips() {

			// since the actual transformation data is stored in FBXTree.Objects.AnimationCurve,
			// if this is undefined we can safely assume there are no animations
			if ( fbxTree.Objects.AnimationCurve === undefined ) return undefined;
			const curveNodesMap = this.parseAnimationCurveNodes();
			this.parseAnimationCurves( curveNodesMap );
			const layersMap = this.parseAnimationLayers( curveNodesMap );
			const rawClips = this.parseAnimStacks( layersMap );
			return rawClips;

		} // parse nodes in FBXTree.Objects.AnimationCurveNode
		// each AnimationCurveNode holds data for an animation transform for a model (e.g. left arm rotation )
		// and is referenced by an AnimationLayer


		parseAnimationCurveNodes() {

			const rawCurveNodes = fbxTree.Objects.AnimationCurveNode;
			const curveNodesMap = new Map();

			for ( const nodeID in rawCurveNodes ) {

				const rawCurveNode = rawCurveNodes[ nodeID ];

				if ( rawCurveNode.attrName.match( /S|R|T|DeformPercent/ ) !== null ) {

					const curveNode = {
						id: rawCurveNode.id,
						attr: rawCurveNode.attrName,
						curves: {}
					};
					curveNodesMap.set( curveNode.id, curveNode );

				}

			}

			return curveNodesMap;

		} // parse nodes in FBXTree.Objects.AnimationCurve and connect them up to
		// previously parsed AnimationCurveNodes. Each AnimationCurve holds data for a single animated
		// axis ( e.g. times and values of x rotation)


		parseAnimationCurves( curveNodesMap ) {

			const rawCurves = fbxTree.Objects.AnimationCurve; // TODO: Many values are identical up to roundoff error, but won't be optimised
			// e.g. position times: [0, 0.4, 0. 8]
			// position values: [7.23538335023477e-7, 93.67518615722656, -0.9982695579528809, 7.23538335023477e-7, 93.67518615722656, -0.9982695579528809, 7.235384487103147e-7, 93.67520904541016, -0.9982695579528809]
			// clearly, this should be optimised to
			// times: [0], positions [7.23538335023477e-7, 93.67518615722656, -0.9982695579528809]
			// this shows up in nearly every FBX file, and generally time array is length > 100

			for ( const nodeID in rawCurves ) {

				const animationCurve = {
					id: rawCurves[ nodeID ].id,
					times: rawCurves[ nodeID ].KeyTime.a.map( convertFBXTimeToSeconds ),
					values: rawCurves[ nodeID ].KeyValueFloat.a
				};
				const relationships = connections.get( animationCurve.id );

				if ( relationships !== undefined ) {

					const animationCurveID = relationships.parents[ 0 ].ID;
					const animationCurveRelationship = relationships.parents[ 0 ].relationship;

					if ( animationCurveRelationship.match( /X/ ) ) {

						curveNodesMap.get( animationCurveID ).curves[ 'x' ] = animationCurve;

					} else if ( animationCurveRelationship.match( /Y/ ) ) {

						curveNodesMap.get( animationCurveID ).curves[ 'y' ] = animationCurve;

					} else if ( animationCurveRelationship.match( /Z/ ) ) {

						curveNodesMap.get( animationCurveID ).curves[ 'z' ] = animationCurve;

					} else if ( animationCurveRelationship.match( /d|DeformPercent/ ) && curveNodesMap.has( animationCurveID ) ) {

						curveNodesMap.get( animationCurveID ).curves[ 'morph' ] = animationCurve;

					}

				}

			}

		} // parse nodes in FBXTree.Objects.AnimationLayer. Each layers holds references
		// to various AnimationCurveNodes and is referenced by an AnimationStack node
		// note: theoretically a stack can have multiple layers, however in practice there always seems to be one per stack


		parseAnimationLayers( curveNodesMap ) {

			const rawLayers = fbxTree.Objects.AnimationLayer;
			const layersMap = new Map();

			for ( const nodeID in rawLayers ) {

				const layerCurveNodes = [];
				const connection = connections.get( parseInt( nodeID ) );

				if ( connection !== undefined ) {

					// all the animationCurveNodes used in the layer
					const children = connection.children;
					children.forEach( function ( child, i ) {

						if ( curveNodesMap.has( child.ID ) ) {

							const curveNode = curveNodesMap.get( child.ID ); // check that the curves are defined for at least one axis, otherwise ignore the curveNode

							if ( curveNode.curves.x !== undefined || curveNode.curves.y !== undefined || curveNode.curves.z !== undefined ) {

								if ( layerCurveNodes[ i ] === undefined ) {

									const modelID = connections.get( child.ID ).parents.filter( function ( parent ) {

										return parent.relationship !== undefined;

									} )[ 0 ].ID;

									if ( modelID !== undefined ) {

										const rawModel = fbxTree.Objects.Model[ modelID.toString() ];

										if ( rawModel === undefined ) {

											console.warn( 'THREE.FBXLoader: Encountered a unused curve.', child );
											return;

										}

										const node = {
											modelName: rawModel.attrName ? THREE.PropertyBinding.sanitizeNodeName( rawModel.attrName ) : '',
											ID: rawModel.id,
											initialPosition: [ 0, 0, 0 ],
											initialRotation: [ 0, 0, 0 ],
											initialScale: [ 1, 1, 1 ]
										};
										sceneGraph.traverse( function ( child ) {

											if ( child.ID === rawModel.id ) {

												node.transform = child.matrix;
												if ( child.userData.transformData ) node.eulerOrder = child.userData.transformData.eulerOrder;

											}

										} );
										if ( ! node.transform ) node.transform = new THREE.Matrix4(); // if the animated model is pre rotated, we'll have to apply the pre rotations to every
										// animation value as well

										if ( 'PreRotation' in rawModel ) node.preRotation = rawModel.PreRotation.value;
										if ( 'PostRotation' in rawModel ) node.postRotation = rawModel.PostRotation.value;
										layerCurveNodes[ i ] = node;

									}

								}

								if ( layerCurveNodes[ i ] ) layerCurveNodes[ i ][ curveNode.attr ] = curveNode;

							} else if ( curveNode.curves.morph !== undefined ) {

								if ( layerCurveNodes[ i ] === undefined ) {

									const deformerID = connections.get( child.ID ).parents.filter( function ( parent ) {

										return parent.relationship !== undefined;

									} )[ 0 ].ID;
									const morpherID = connections.get( deformerID ).parents[ 0 ].ID;
									const geoID = connections.get( morpherID ).parents[ 0 ].ID; // assuming geometry is not used in more than one model

									const modelID = connections.get( geoID ).parents[ 0 ].ID;
									const rawModel = fbxTree.Objects.Model[ modelID ];
									const node = {
										modelName: rawModel.attrName ? THREE.PropertyBinding.sanitizeNodeName( rawModel.attrName ) : '',
										morphName: fbxTree.Objects.Deformer[ deformerID ].attrName
									};
									layerCurveNodes[ i ] = node;

								}

								layerCurveNodes[ i ][ curveNode.attr ] = curveNode;

							}

						}

					} );
					layersMap.set( parseInt( nodeID ), layerCurveNodes );

				}

			}

			return layersMap;

		} // parse nodes in FBXTree.Objects.AnimationStack. These are the top level node in the animation
		// hierarchy. Each Stack node will be used to create a THREE.AnimationClip


		parseAnimStacks( layersMap ) {

			const rawStacks = fbxTree.Objects.AnimationStack; // connect the stacks (clips) up to the layers

			const rawClips = {};

			for ( const nodeID in rawStacks ) {

				const children = connections.get( parseInt( nodeID ) ).children;

				if ( children.length > 1 ) {

					// it seems like stacks will always be associated with a single layer. But just in case there are files
					// where there are multiple layers per stack, we'll display a warning
					console.warn( 'THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.' );

				}

				const layer = layersMap.get( children[ 0 ].ID );
				rawClips[ nodeID ] = {
					name: rawStacks[ nodeID ].attrName,
					layer: layer
				};

			}

			return rawClips;

		}

		addClip( rawClip ) {

			let tracks = [];
			const scope = this;
			rawClip.layer.forEach( function ( rawTracks ) {

				tracks = tracks.concat( scope.generateTracks( rawTracks ) );

			} );
			return new THREE.AnimationClip( rawClip.name, - 1, tracks );

		}

		generateTracks( rawTracks ) {

			const tracks = [];
			let initialPosition = new THREE.Vector3();
			let initialRotation = new THREE.Quaternion();
			let initialScale = new THREE.Vector3();
			if ( rawTracks.transform ) rawTracks.transform.decompose( initialPosition, initialRotation, initialScale );
			initialPosition = initialPosition.toArray();
			initialRotation = new THREE.Euler().setFromQuaternion( initialRotation, rawTracks.eulerOrder ).toArray();
			initialScale = initialScale.toArray();

			if ( rawTracks.T !== undefined && Object.keys( rawTracks.T.curves ).length > 0 ) {

				const positionTrack = this.generateVectorTrack( rawTracks.modelName, rawTracks.T.curves, initialPosition, 'position' );
				if ( positionTrack !== undefined ) tracks.push( positionTrack );

			}

			if ( rawTracks.R !== undefined && Object.keys( rawTracks.R.curves ).length > 0 ) {

				const rotationTrack = this.generateRotationTrack( rawTracks.modelName, rawTracks.R.curves, initialRotation, rawTracks.preRotation, rawTracks.postRotation, rawTracks.eulerOrder );
				if ( rotationTrack !== undefined ) tracks.push( rotationTrack );

			}

			if ( rawTracks.S !== undefined && Object.keys( rawTracks.S.curves ).length > 0 ) {

				const scaleTrack = this.generateVectorTrack( rawTracks.modelName, rawTracks.S.curves, initialScale, 'scale' );
				if ( scaleTrack !== undefined ) tracks.push( scaleTrack );

			}

			if ( rawTracks.DeformPercent !== undefined ) {

				const morphTrack = this.generateMorphTrack( rawTracks );
				if ( morphTrack !== undefined ) tracks.push( morphTrack );

			}

			return tracks;

		}

		generateVectorTrack( modelName, curves, initialValue, type ) {

			const times = this.getTimesForAllAxes( curves );
			const values = this.getKeyframeTrackValues( times, curves, initialValue );
			return new THREE.VectorKeyframeTrack( modelName + '.' + type, times, values );

		}

		generateRotationTrack( modelName, curves, initialValue, preRotation, postRotation, eulerOrder ) {

			if ( curves.x !== undefined ) {

				this.interpolateRotations( curves.x );
				curves.x.values = curves.x.values.map( THREE.MathUtils.degToRad );

			}

			if ( curves.y !== undefined ) {

				this.interpolateRotations( curves.y );
				curves.y.values = curves.y.values.map( THREE.MathUtils.degToRad );

			}

			if ( curves.z !== undefined ) {

				this.interpolateRotations( curves.z );
				curves.z.values = curves.z.values.map( THREE.MathUtils.degToRad );

			}

			const times = this.getTimesForAllAxes( curves );
			const values = this.getKeyframeTrackValues( times, curves, initialValue );

			if ( preRotation !== undefined ) {

				preRotation = preRotation.map( THREE.MathUtils.degToRad );
				preRotation.push( eulerOrder );
				preRotation = new THREE.Euler().fromArray( preRotation );
				preRotation = new THREE.Quaternion().setFromEuler( preRotation );

			}

			if ( postRotation !== undefined ) {

				postRotation = postRotation.map( THREE.MathUtils.degToRad );
				postRotation.push( eulerOrder );
				postRotation = new THREE.Euler().fromArray( postRotation );
				postRotation = new THREE.Quaternion().setFromEuler( postRotation ).invert();

			}

			const quaternion = new THREE.Quaternion();
			const euler = new THREE.Euler();
			const quaternionValues = [];

			for ( let i = 0; i < values.length; i += 3 ) {

				euler.set( values[ i ], values[ i + 1 ], values[ i + 2 ], eulerOrder );
				quaternion.setFromEuler( euler );
				if ( preRotation !== undefined ) quaternion.premultiply( preRotation );
				if ( postRotation !== undefined ) quaternion.multiply( postRotation );
				quaternion.toArray( quaternionValues, i / 3 * 4 );

			}

			return new THREE.QuaternionKeyframeTrack( modelName + '.quaternion', times, quaternionValues );

		}

		generateMorphTrack( rawTracks ) {

			const curves = rawTracks.DeformPercent.curves.morph;
			const values = curves.values.map( function ( val ) {

				return val / 100;

			} );
			const morphNum = sceneGraph.getObjectByName( rawTracks.modelName ).morphTargetDictionary[ rawTracks.morphName ];
			return new THREE.NumberKeyframeTrack( rawTracks.modelName + '.morphTargetInfluences[' + morphNum + ']', curves.times, values );

		} // For all animated objects, times are defined separately for each axis
		// Here we'll combine the times into one sorted array without duplicates


		getTimesForAllAxes( curves ) {

			let times = []; // first join together the times for each axis, if defined

			if ( curves.x !== undefined ) times = times.concat( curves.x.times );
			if ( curves.y !== undefined ) times = times.concat( curves.y.times );
			if ( curves.z !== undefined ) times = times.concat( curves.z.times ); // then sort them

			times = times.sort( function ( a, b ) {

				return a - b;

			} ); // and remove duplicates

			if ( times.length > 1 ) {

				let targetIndex = 1;
				let lastValue = times[ 0 ];

				for ( let i = 1; i < times.length; i ++ ) {

					const currentValue = times[ i ];

					if ( currentValue !== lastValue ) {

						times[ targetIndex ] = currentValue;
						lastValue = currentValue;
						targetIndex ++;

					}

				}

				times = times.slice( 0, targetIndex );

			}

			return times;

		}

		getKeyframeTrackValues( times, curves, initialValue ) {

			const prevValue = initialValue;
			const values = [];
			let xIndex = - 1;
			let yIndex = - 1;
			let zIndex = - 1;
			times.forEach( function ( time ) {

				if ( curves.x ) xIndex = curves.x.times.indexOf( time );
				if ( curves.y ) yIndex = curves.y.times.indexOf( time );
				if ( curves.z ) zIndex = curves.z.times.indexOf( time ); // if there is an x value defined for this frame, use that

				if ( xIndex !== - 1 ) {

					const xValue = curves.x.values[ xIndex ];
					values.push( xValue );
					prevValue[ 0 ] = xValue;

				} else {

					// otherwise use the x value from the previous frame
					values.push( prevValue[ 0 ] );

				}

				if ( yIndex !== - 1 ) {

					const yValue = curves.y.values[ yIndex ];
					values.push( yValue );
					prevValue[ 1 ] = yValue;

				} else {

					values.push( prevValue[ 1 ] );

				}

				if ( zIndex !== - 1 ) {

					const zValue = curves.z.values[ zIndex ];
					values.push( zValue );
					prevValue[ 2 ] = zValue;

				} else {

					values.push( prevValue[ 2 ] );

				}

			} );
			return values;

		} // Rotations are defined as THREE.Euler angles which can have values  of any size
		// These will be converted to quaternions which don't support values greater than
		// PI, so we'll interpolate large rotations


		interpolateRotations( curve ) {

			for ( let i = 1; i < curve.values.length; i ++ ) {

				const initialValue = curve.values[ i - 1 ];
				const valuesSpan = curve.values[ i ] - initialValue;
				const absoluteSpan = Math.abs( valuesSpan );

				if ( absoluteSpan >= 180 ) {

					const numSubIntervals = absoluteSpan / 180;
					const step = valuesSpan / numSubIntervals;
					let nextValue = initialValue + step;
					const initialTime = curve.times[ i - 1 ];
					const timeSpan = curve.times[ i ] - initialTime;
					const interval = timeSpan / numSubIntervals;
					let nextTime = initialTime + interval;
					const interpolatedTimes = [];
					const interpolatedValues = [];

					while ( nextTime < curve.times[ i ] ) {

						interpolatedTimes.push( nextTime );
						nextTime += interval;
						interpolatedValues.push( nextValue );
						nextValue += step;

					}

					curve.times = inject( curve.times, i, interpolatedTimes );
					curve.values = inject( curve.values, i, interpolatedValues );

				}

			}

		}

	} // parse an FBX file in ASCII format


	class TextParser {

		getPrevNode() {

			return this.nodeStack[ this.currentIndent - 2 ];

		}

		getCurrentNode() {

			return this.nodeStack[ this.currentIndent - 1 ];

		}

		getCurrentProp() {

			return this.currentProp;

		}

		pushStack( node ) {

			this.nodeStack.push( node );
			this.currentIndent += 1;

		}

		popStack() {

			this.nodeStack.pop();
			this.currentIndent -= 1;

		}

		setCurrentProp( val, name ) {

			this.currentProp = val;
			this.currentPropName = name;

		}

		parse( text ) {

			this.currentIndent = 0;
			this.allNodes = new FBXTree();
			this.nodeStack = [];
			this.currentProp = [];
			this.currentPropName = '';
			const scope = this;
			const split = text.split( /[\r\n]+/ );
			split.forEach( function ( line, i ) {

				const matchComment = line.match( /^[\s\t]*;/ );
				const matchEmpty = line.match( /^[\s\t]*$/ );
				if ( matchComment || matchEmpty ) return;
				const matchBeginning = line.match( '^\\t{' + scope.currentIndent + '}(\\w+):(.*){', '' );
				const matchProperty = line.match( '^\\t{' + scope.currentIndent + '}(\\w+):[\\s\\t\\r\\n](.*)' );
				const matchEnd = line.match( '^\\t{' + ( scope.currentIndent - 1 ) + '}}' );

				if ( matchBeginning ) {

					scope.parseNodeBegin( line, matchBeginning );

				} else if ( matchProperty ) {

					scope.parseNodeProperty( line, matchProperty, split[ ++ i ] );

				} else if ( matchEnd ) {

					scope.popStack();

				} else if ( line.match( /^[^\s\t}]/ ) ) {

					// large arrays are split over multiple lines terminated with a ',' character
					// if this is encountered the line needs to be joined to the previous line
					scope.parseNodePropertyContinued( line );

				}

			} );
			return this.allNodes;

		}

		parseNodeBegin( line, property ) {

			const nodeName = property[ 1 ].trim().replace( /^"/, '' ).replace( /"$/, '' );
			const nodeAttrs = property[ 2 ].split( ',' ).map( function ( attr ) {

				return attr.trim().replace( /^"/, '' ).replace( /"$/, '' );

			} );
			const node = {
				name: nodeName
			};
			const attrs = this.parseNodeAttr( nodeAttrs );
			const currentNode = this.getCurrentNode(); // a top node

			if ( this.currentIndent === 0 ) {

				this.allNodes.add( nodeName, node );

			} else {

				// a subnode
				// if the subnode already exists, append it
				if ( nodeName in currentNode ) {

					// special case Pose needs PoseNodes as an array
					if ( nodeName === 'PoseNode' ) {

						currentNode.PoseNode.push( node );

					} else if ( currentNode[ nodeName ].id !== undefined ) {

						currentNode[ nodeName ] = {};
						currentNode[ nodeName ][ currentNode[ nodeName ].id ] = currentNode[ nodeName ];

					}

					if ( attrs.id !== '' ) currentNode[ nodeName ][ attrs.id ] = node;

				} else if ( typeof attrs.id === 'number' ) {

					currentNode[ nodeName ] = {};
					currentNode[ nodeName ][ attrs.id ] = node;

				} else if ( nodeName !== 'Properties70' ) {

					if ( nodeName === 'PoseNode' ) currentNode[ nodeName ] = [ node ]; else currentNode[ nodeName ] = node;

				}

			}

			if ( typeof attrs.id === 'number' ) node.id = attrs.id;
			if ( attrs.name !== '' ) node.attrName = attrs.name;
			if ( attrs.type !== '' ) node.attrType = attrs.type;
			this.pushStack( node );

		}

		parseNodeAttr( attrs ) {

			let id = attrs[ 0 ];

			if ( attrs[ 0 ] !== '' ) {

				id = parseInt( attrs[ 0 ] );

				if ( isNaN( id ) ) {

					id = attrs[ 0 ];

				}

			}

			let name = '',
				type = '';

			if ( attrs.length > 1 ) {

				name = attrs[ 1 ].replace( /^(\w+)::/, '' );
				type = attrs[ 2 ];

			}

			return {
				id: id,
				name: name,
				type: type
			};

		}

		parseNodeProperty( line, property, contentLine ) {

			let propName = property[ 1 ].replace( /^"/, '' ).replace( /"$/, '' ).trim();
			let propValue = property[ 2 ].replace( /^"/, '' ).replace( /"$/, '' ).trim(); // for special case: base64 image data follows "Content: ," line
			//	Content: ,
			//	 "/9j/4RDaRXhpZgAATU0A..."

			if ( propName === 'Content' && propValue === ',' ) {

				propValue = contentLine.replace( /"/g, '' ).replace( /,$/, '' ).trim();

			}

			const currentNode = this.getCurrentNode();
			const parentName = currentNode.name;

			if ( parentName === 'Properties70' ) {

				this.parseNodeSpecialProperty( line, propName, propValue );
				return;

			} // Connections


			if ( propName === 'C' ) {

				const connProps = propValue.split( ',' ).slice( 1 );
				const from = parseInt( connProps[ 0 ] );
				const to = parseInt( connProps[ 1 ] );
				let rest = propValue.split( ',' ).slice( 3 );
				rest = rest.map( function ( elem ) {

					return elem.trim().replace( /^"/, '' );

				} );
				propName = 'connections';
				propValue = [ from, to ];
				append( propValue, rest );

				if ( currentNode[ propName ] === undefined ) {

					currentNode[ propName ] = [];

				}

			} // Node


			if ( propName === 'Node' ) currentNode.id = propValue; // connections

			if ( propName in currentNode && Array.isArray( currentNode[ propName ] ) ) {

				currentNode[ propName ].push( propValue );

			} else {

				if ( propName !== 'a' ) currentNode[ propName ] = propValue; else currentNode.a = propValue;

			}

			this.setCurrentProp( currentNode, propName ); // convert string to array, unless it ends in ',' in which case more will be added to it

			if ( propName === 'a' && propValue.slice( - 1 ) !== ',' ) {

				currentNode.a = parseNumberArray( propValue );

			}

		}

		parseNodePropertyContinued( line ) {

			const currentNode = this.getCurrentNode();
			currentNode.a += line; // if the line doesn't end in ',' we have reached the end of the property value
			// so convert the string to an array

			if ( line.slice( - 1 ) !== ',' ) {

				currentNode.a = parseNumberArray( currentNode.a );

			}

		} // parse "Property70"


		parseNodeSpecialProperty( line, propName, propValue ) {

			// split this
			// P: "Lcl Scaling", "Lcl Scaling", "", "A",1,1,1
			// into array like below
			// ["Lcl Scaling", "Lcl Scaling", "", "A", "1,1,1" ]
			const props = propValue.split( '",' ).map( function ( prop ) {

				return prop.trim().replace( /^\"/, '' ).replace( /\s/, '_' );

			} );
			const innerPropName = props[ 0 ];
			const innerPropType1 = props[ 1 ];
			const innerPropType2 = props[ 2 ];
			const innerPropFlag = props[ 3 ];
			let innerPropValue = props[ 4 ]; // cast values where needed, otherwise leave as strings

			switch ( innerPropType1 ) {

				case 'int':
				case 'enum':
				case 'bool':
				case 'ULongLong':
				case 'double':
				case 'Number':
				case 'FieldOfView':
					innerPropValue = parseFloat( innerPropValue );
					break;

				case 'Color':
				case 'ColorRGB':
				case 'Vector3D':
				case 'Lcl_Translation':
				case 'Lcl_Rotation':
				case 'Lcl_Scaling':
					innerPropValue = parseNumberArray( innerPropValue );
					break;

			} // CAUTION: these props must append to parent's parent


			this.getPrevNode()[ innerPropName ] = {
				'type': innerPropType1,
				'type2': innerPropType2,
				'flag': innerPropFlag,
				'value': innerPropValue
			};
			this.setCurrentProp( this.getPrevNode(), innerPropName );

		}

	} // Parse an FBX file in Binary format


	class BinaryParser {

		parse( buffer ) {

			const reader = new BinaryReader( buffer );
			reader.skip( 23 ); // skip magic 23 bytes

			const version = reader.getUint32();

			if ( version < 6400 ) {

				throw new Error( 'THREE.FBXLoader: FBX version not supported, FileVersion: ' + version );

			}

			const allNodes = new FBXTree();

			while ( ! this.endOfContent( reader ) ) {

				const node = this.parseNode( reader, version );
				if ( node !== null ) allNodes.add( node.name, node );

			}

			return allNodes;

		} // Check if reader has reached the end of content.


		endOfContent( reader ) {

			// footer size: 160bytes + 16-byte alignment padding
			// - 16bytes: magic
			// - padding til 16-byte alignment (at least 1byte?)
			//	(seems like some exporters embed fixed 15 or 16bytes?)
			// - 4bytes: magic
			// - 4bytes: version
			// - 120bytes: zero
			// - 16bytes: magic
			if ( reader.size() % 16 === 0 ) {

				return ( reader.getOffset() + 160 + 16 & ~ 0xf ) >= reader.size();

			} else {

				return reader.getOffset() + 160 + 16 >= reader.size();

			}

		} // recursively parse nodes until the end of the file is reached


		parseNode( reader, version ) {

			const node = {}; // The first three data sizes depends on version.

			const endOffset = version >= 7500 ? reader.getUint64() : reader.getUint32();
			const numProperties = version >= 7500 ? reader.getUint64() : reader.getUint32();
			version >= 7500 ? reader.getUint64() : reader.getUint32(); // the returned propertyListLen is not used

			const nameLen = reader.getUint8();
			const name = reader.getString( nameLen ); // Regards this node as NULL-record if endOffset is zero

			if ( endOffset === 0 ) return null;
			const propertyList = [];

			for ( let i = 0; i < numProperties; i ++ ) {

				propertyList.push( this.parseProperty( reader ) );

			} // Regards the first three elements in propertyList as id, attrName, and attrType


			const id = propertyList.length > 0 ? propertyList[ 0 ] : '';
			const attrName = propertyList.length > 1 ? propertyList[ 1 ] : '';
			const attrType = propertyList.length > 2 ? propertyList[ 2 ] : ''; // check if this node represents just a single property
			// like (name, 0) set or (name2, [0, 1, 2]) set of {name: 0, name2: [0, 1, 2]}

			node.singleProperty = numProperties === 1 && reader.getOffset() === endOffset ? true : false;

			while ( endOffset > reader.getOffset() ) {

				const subNode = this.parseNode( reader, version );
				if ( subNode !== null ) this.parseSubNode( name, node, subNode );

			}

			node.propertyList = propertyList; // raw property list used by parent

			if ( typeof id === 'number' ) node.id = id;
			if ( attrName !== '' ) node.attrName = attrName;
			if ( attrType !== '' ) node.attrType = attrType;
			if ( name !== '' ) node.name = name;
			return node;

		}

		parseSubNode( name, node, subNode ) {

			// special case: child node is single property
			if ( subNode.singleProperty === true ) {

				const value = subNode.propertyList[ 0 ];

				if ( Array.isArray( value ) ) {

					node[ subNode.name ] = subNode;
					subNode.a = value;

				} else {

					node[ subNode.name ] = value;

				}

			} else if ( name === 'Connections' && subNode.name === 'C' ) {

				const array = [];
				subNode.propertyList.forEach( function ( property, i ) {

					// first Connection is FBX type (OO, OP, etc.). We'll discard these
					if ( i !== 0 ) array.push( property );

				} );

				if ( node.connections === undefined ) {

					node.connections = [];

				}

				node.connections.push( array );

			} else if ( subNode.name === 'Properties70' ) {

				const keys = Object.keys( subNode );
				keys.forEach( function ( key ) {

					node[ key ] = subNode[ key ];

				} );

			} else if ( name === 'Properties70' && subNode.name === 'P' ) {

				let innerPropName = subNode.propertyList[ 0 ];
				let innerPropType1 = subNode.propertyList[ 1 ];
				const innerPropType2 = subNode.propertyList[ 2 ];
				const innerPropFlag = subNode.propertyList[ 3 ];
				let innerPropValue;
				if ( innerPropName.indexOf( 'Lcl ' ) === 0 ) innerPropName = innerPropName.replace( 'Lcl ', 'Lcl_' );
				if ( innerPropType1.indexOf( 'Lcl ' ) === 0 ) innerPropType1 = innerPropType1.replace( 'Lcl ', 'Lcl_' );

				if ( innerPropType1 === 'Color' || innerPropType1 === 'ColorRGB' || innerPropType1 === 'Vector' || innerPropType1 === 'Vector3D' || innerPropType1.indexOf( 'Lcl_' ) === 0 ) {

					innerPropValue = [ subNode.propertyList[ 4 ], subNode.propertyList[ 5 ], subNode.propertyList[ 6 ] ];

				} else {

					innerPropValue = subNode.propertyList[ 4 ];

				} // this will be copied to parent, see above


				node[ innerPropName ] = {
					'type': innerPropType1,
					'type2': innerPropType2,
					'flag': innerPropFlag,
					'value': innerPropValue
				};

			} else if ( node[ subNode.name ] === undefined ) {

				if ( typeof subNode.id === 'number' ) {

					node[ subNode.name ] = {};
					node[ subNode.name ][ subNode.id ] = subNode;

				} else {

					node[ subNode.name ] = subNode;

				}

			} else {

				if ( subNode.name === 'PoseNode' ) {

					if ( ! Array.isArray( node[ subNode.name ] ) ) {

						node[ subNode.name ] = [ node[ subNode.name ] ];

					}

					node[ subNode.name ].push( subNode );

				} else if ( node[ subNode.name ][ subNode.id ] === undefined ) {

					node[ subNode.name ][ subNode.id ] = subNode;

				}

			}

		}

		parseProperty( reader ) {

			const type = reader.getString( 1 );
			let length;

			switch ( type ) {

				case 'C':
					return reader.getBoolean();

				case 'D':
					return reader.getFloat64();

				case 'F':
					return reader.getFloat32();

				case 'I':
					return reader.getInt32();

				case 'L':
					return reader.getInt64();

				case 'R':
					length = reader.getUint32();
					return reader.getArrayBuffer( length );

				case 'S':
					length = reader.getUint32();
					return reader.getString( length );

				case 'Y':
					return reader.getInt16();

				case 'b':
				case 'c':
				case 'd':
				case 'f':
				case 'i':
				case 'l':
					const arrayLength = reader.getUint32();
					const encoding = reader.getUint32(); // 0: non-compressed, 1: compressed

					const compressedLength = reader.getUint32();

					if ( encoding === 0 ) {

						switch ( type ) {

							case 'b':
							case 'c':
								return reader.getBooleanArray( arrayLength );

							case 'd':
								return reader.getFloat64Array( arrayLength );

							case 'f':
								return reader.getFloat32Array( arrayLength );

							case 'i':
								return reader.getInt32Array( arrayLength );

							case 'l':
								return reader.getInt64Array( arrayLength );

						}

					}

					if ( typeof fflate === 'undefined' ) {

						console.error( 'THREE.FBXLoader: External library fflate.min.js required.' );

					}

					const data = fflate.unzlibSync( new Uint8Array( reader.getArrayBuffer( compressedLength ) ) ); // eslint-disable-line no-undef

					const reader2 = new BinaryReader( data.buffer );

					switch ( type ) {

						case 'b':
						case 'c':
							return reader2.getBooleanArray( arrayLength );

						case 'd':
							return reader2.getFloat64Array( arrayLength );

						case 'f':
							return reader2.getFloat32Array( arrayLength );

						case 'i':
							return reader2.getInt32Array( arrayLength );

						case 'l':
							return reader2.getInt64Array( arrayLength );

					}

				default:
					throw new Error( 'THREE.FBXLoader: Unknown property type ' + type );

			}

		}

	}

	class BinaryReader {

		constructor( buffer, littleEndian ) {

			this.dv = new DataView( buffer );
			this.offset = 0;
			this.littleEndian = littleEndian !== undefined ? littleEndian : true;

		}

		getOffset() {

			return this.offset;

		}

		size() {

			return this.dv.buffer.byteLength;

		}

		skip( length ) {

			this.offset += length;

		} // seems like true/false representation depends on exporter.
		// true: 1 or 'Y'(=0x59), false: 0 or 'T'(=0x54)
		// then sees LSB.


		getBoolean() {

			return ( this.getUint8() & 1 ) === 1;

		}

		getBooleanArray( size ) {

			const a = [];

			for ( let i = 0; i < size; i ++ ) {

				a.push( this.getBoolean() );

			}

			return a;

		}

		getUint8() {

			const value = this.dv.getUint8( this.offset );
			this.offset += 1;
			return value;

		}

		getInt16() {

			const value = this.dv.getInt16( this.offset, this.littleEndian );
			this.offset += 2;
			return value;

		}

		getInt32() {

			const value = this.dv.getInt32( this.offset, this.littleEndian );
			this.offset += 4;
			return value;

		}

		getInt32Array( size ) {

			const a = [];

			for ( let i = 0; i < size; i ++ ) {

				a.push( this.getInt32() );

			}

			return a;

		}

		getUint32() {

			const value = this.dv.getUint32( this.offset, this.littleEndian );
			this.offset += 4;
			return value;

		} // JavaScript doesn't support 64-bit integer so calculate this here
		// 1 << 32 will return 1 so using multiply operation instead here.
		// There's a possibility that this method returns wrong value if the value
		// is out of the range between Number.MAX_SAFE_INTEGER and Number.MIN_SAFE_INTEGER.
		// TODO: safely handle 64-bit integer


		getInt64() {

			let low, high;

			if ( this.littleEndian ) {

				low = this.getUint32();
				high = this.getUint32();

			} else {

				high = this.getUint32();
				low = this.getUint32();

			} // calculate negative value


			if ( high & 0x80000000 ) {

				high = ~ high & 0xFFFFFFFF;
				low = ~ low & 0xFFFFFFFF;
				if ( low === 0xFFFFFFFF ) high = high + 1 & 0xFFFFFFFF;
				low = low + 1 & 0xFFFFFFFF;
				return - ( high * 0x100000000 + low );

			}

			return high * 0x100000000 + low;

		}

		getInt64Array( size ) {

			const a = [];

			for ( let i = 0; i < size; i ++ ) {

				a.push( this.getInt64() );

			}

			return a;

		} // Note: see getInt64() comment


		getUint64() {

			let low, high;

			if ( this.littleEndian ) {

				low = this.getUint32();
				high = this.getUint32();

			} else {

				high = this.getUint32();
				low = this.getUint32();

			}

			return high * 0x100000000 + low;

		}

		getFloat32() {

			const value = this.dv.getFloat32( this.offset, this.littleEndian );
			this.offset += 4;
			return value;

		}

		getFloat32Array( size ) {

			const a = [];

			for ( let i = 0; i < size; i ++ ) {

				a.push( this.getFloat32() );

			}

			return a;

		}

		getFloat64() {

			const value = this.dv.getFloat64( this.offset, this.littleEndian );
			this.offset += 8;
			return value;

		}

		getFloat64Array( size ) {

			const a = [];

			for ( let i = 0; i < size; i ++ ) {

				a.push( this.getFloat64() );

			}

			return a;

		}

		getArrayBuffer( size ) {

			const value = this.dv.buffer.slice( this.offset, this.offset + size );
			this.offset += size;
			return value;

		}

		getString( size ) {

			// note: safari 9 doesn't support Uint8Array.indexOf; create intermediate array instead
			let a = [];

			for ( let i = 0; i < size; i ++ ) {

				a[ i ] = this.getUint8();

			}

			const nullByte = a.indexOf( 0 );
			if ( nullByte >= 0 ) a = a.slice( 0, nullByte );
			return THREE.LoaderUtils.decodeText( new Uint8Array( a ) );

		}

	} // FBXTree holds a representation of the FBX data, returned by the TextParser ( FBX ASCII format)
	// and BinaryParser( FBX Binary format)


	class FBXTree {

		add( key, val ) {

			this[ key ] = val;

		}

	} // ************** UTILITY FUNCTIONS **************


	function isFbxFormatBinary( buffer ) {

		const CORRECT = 'Kaydara\u0020FBX\u0020Binary\u0020\u0020\0';
		return buffer.byteLength >= CORRECT.length && CORRECT === convertArrayBufferToString( buffer, 0, CORRECT.length );

	}

	function isFbxFormatASCII( text ) {

		const CORRECT = [ 'K', 'a', 'y', 'd', 'a', 'r', 'a', '\\', 'F', 'B', 'X', '\\', 'B', 'i', 'n', 'a', 'r', 'y', '\\', '\\' ];
		let cursor = 0;

		function read( offset ) {

			const result = text[ offset - 1 ];
			text = text.slice( cursor + offset );
			cursor ++;
			return result;

		}

		for ( let i = 0; i < CORRECT.length; ++ i ) {

			const num = read( 1 );

			if ( num === CORRECT[ i ] ) {

				return false;

			}

		}

		return true;

	}

	function getFbxVersion( text ) {

		const versionRegExp = /FBXVersion: (\d+)/;
		const match = text.match( versionRegExp );

		if ( match ) {

			const version = parseInt( match[ 1 ] );
			return version;

		}

		throw new Error( 'THREE.FBXLoader: Cannot find the version number for the file given.' );

	} // Converts FBX ticks into real time seconds.


	function convertFBXTimeToSeconds( time ) {

		return time / 46186158000;

	}

	const dataArray = []; // extracts the data from the correct position in the FBX array based on indexing type

	function getData( polygonVertexIndex, polygonIndex, vertexIndex, infoObject ) {

		let index;

		switch ( infoObject.mappingType ) {

			case 'ByPolygonVertex':
				index = polygonVertexIndex;
				break;

			case 'ByPolygon':
				index = polygonIndex;
				break;

			case 'ByVertice':
				index = vertexIndex;
				break;

			case 'AllSame':
				index = infoObject.indices[ 0 ];
				break;

			default:
				console.warn( 'THREE.FBXLoader: unknown attribute mapping type ' + infoObject.mappingType );

		}

		if ( infoObject.referenceType === 'IndexToDirect' ) index = infoObject.indices[ index ];
		const from = index * infoObject.dataSize;
		const to = from + infoObject.dataSize;
		return slice( dataArray, infoObject.buffer, from, to );

	}

	const tempEuler = new THREE.Euler();
	const tempVec = new THREE.Vector3(); // generate transformation from FBX transform data
	// ref: https://help.autodesk.com/view/FBX/2017/ENU/?guid=__files_GUID_10CDD63C_79C1_4F2D_BB28_AD2BE65A02ED_htm
	// ref: http://docs.autodesk.com/FBX/2014/ENU/FBX-SDK-Documentation/index.html?url=cpp_ref/_transformations_2main_8cxx-example.html,topicNumber=cpp_ref__transformations_2main_8cxx_example_htmlfc10a1e1-b18d-4e72-9dc0-70d0f1959f5e

	function generateTransform( transformData ) {

		const lTranslationM = new THREE.Matrix4();
		const lPreRotationM = new THREE.Matrix4();
		const lRotationM = new THREE.Matrix4();
		const lPostRotationM = new THREE.Matrix4();
		const lScalingM = new THREE.Matrix4();
		const lScalingPivotM = new THREE.Matrix4();
		const lScalingOffsetM = new THREE.Matrix4();
		const lRotationOffsetM = new THREE.Matrix4();
		const lRotationPivotM = new THREE.Matrix4();
		const lParentGX = new THREE.Matrix4();
		const lParentLX = new THREE.Matrix4();
		const lGlobalT = new THREE.Matrix4();
		const inheritType = transformData.inheritType ? transformData.inheritType : 0;
		if ( transformData.translation ) lTranslationM.setPosition( tempVec.fromArray( transformData.translation ) );

		if ( transformData.preRotation ) {

			const array = transformData.preRotation.map( THREE.MathUtils.degToRad );
			array.push( transformData.eulerOrder );
			lPreRotationM.makeRotationFromEuler( tempEuler.fromArray( array ) );

		}

		if ( transformData.rotation ) {

			const array = transformData.rotation.map( THREE.MathUtils.degToRad );
			array.push( transformData.eulerOrder );
			lRotationM.makeRotationFromEuler( tempEuler.fromArray( array ) );

		}

		if ( transformData.postRotation ) {

			const array = transformData.postRotation.map( THREE.MathUtils.degToRad );
			array.push( transformData.eulerOrder );
			lPostRotationM.makeRotationFromEuler( tempEuler.fromArray( array ) );
			lPostRotationM.invert();

		}

		if ( transformData.scale ) lScalingM.scale( tempVec.fromArray( transformData.scale ) ); // Pivots and offsets

		if ( transformData.scalingOffset ) lScalingOffsetM.setPosition( tempVec.fromArray( transformData.scalingOffset ) );
		if ( transformData.scalingPivot ) lScalingPivotM.setPosition( tempVec.fromArray( transformData.scalingPivot ) );
		if ( transformData.rotationOffset ) lRotationOffsetM.setPosition( tempVec.fromArray( transformData.rotationOffset ) );
		if ( transformData.rotationPivot ) lRotationPivotM.setPosition( tempVec.fromArray( transformData.rotationPivot ) ); // parent transform

		if ( transformData.parentMatrixWorld ) {

			lParentLX.copy( transformData.parentMatrix );
			lParentGX.copy( transformData.parentMatrixWorld );

		}

		const lLRM = new THREE.Matrix4().copy( lPreRotationM ).multiply( lRotationM ).multiply( lPostRotationM ); // Global Rotation

		const lParentGRM = new THREE.Matrix4();
		lParentGRM.extractRotation( lParentGX ); // Global Shear*Scaling

		const lParentTM = new THREE.Matrix4();
		lParentTM.copyPosition( lParentGX );
		const lParentGSM = new THREE.Matrix4();
		const lParentGRSM = new THREE.Matrix4().copy( lParentTM ).invert().multiply( lParentGX );
		lParentGSM.copy( lParentGRM ).invert().multiply( lParentGRSM );
		const lLSM = lScalingM;
		const lGlobalRS = new THREE.Matrix4();

		if ( inheritType === 0 ) {

			lGlobalRS.copy( lParentGRM ).multiply( lLRM ).multiply( lParentGSM ).multiply( lLSM );

		} else if ( inheritType === 1 ) {

			lGlobalRS.copy( lParentGRM ).multiply( lParentGSM ).multiply( lLRM ).multiply( lLSM );

		} else {

			const lParentLSM = new THREE.Matrix4().scale( new THREE.Vector3().setFromMatrixScale( lParentLX ) );
			const lParentLSM_inv = new THREE.Matrix4().copy( lParentLSM ).invert();
			const lParentGSM_noLocal = new THREE.Matrix4().copy( lParentGSM ).multiply( lParentLSM_inv );
			lGlobalRS.copy( lParentGRM ).multiply( lLRM ).multiply( lParentGSM_noLocal ).multiply( lLSM );

		}

		const lRotationPivotM_inv = new THREE.Matrix4();
		lRotationPivotM_inv.copy( lRotationPivotM ).invert();
		const lScalingPivotM_inv = new THREE.Matrix4();
		lScalingPivotM_inv.copy( lScalingPivotM ).invert(); // Calculate the local transform matrix

		let lTransform = new THREE.Matrix4();
		lTransform.copy( lTranslationM ).multiply( lRotationOffsetM ).multiply( lRotationPivotM ).multiply( lPreRotationM ).multiply( lRotationM ).multiply( lPostRotationM ).multiply( lRotationPivotM_inv ).multiply( lScalingOffsetM ).multiply( lScalingPivotM ).multiply( lScalingM ).multiply( lScalingPivotM_inv );
		const lLocalTWithAllPivotAndOffsetInfo = new THREE.Matrix4().copyPosition( lTransform );
		const lGlobalTranslation = new THREE.Matrix4().copy( lParentGX ).multiply( lLocalTWithAllPivotAndOffsetInfo );
		lGlobalT.copyPosition( lGlobalTranslation );
		lTransform = new THREE.Matrix4().copy( lGlobalT ).multiply( lGlobalRS ); // from global to local

		lTransform.premultiply( lParentGX.invert() );
		return lTransform;

	} // Returns the three.js intrinsic THREE.Euler order corresponding to FBX extrinsic THREE.Euler order
	// ref: http://help.autodesk.com/view/FBX/2017/ENU/?guid=__cpp_ref_class_fbx_euler_html


	function getEulerOrder( order ) {

		order = order || 0;
		const enums = [ 'ZYX', // -> XYZ extrinsic
			'YZX', // -> XZY extrinsic
			'XZY', // -> YZX extrinsic
			'ZXY', // -> YXZ extrinsic
			'YXZ', // -> ZXY extrinsic
			'XYZ' // -> ZYX extrinsic
			//'SphericXYZ', // not possible to support
		];

		if ( order === 6 ) {

			console.warn( 'THREE.FBXLoader: unsupported THREE.Euler Order: Spherical XYZ. Animations and rotations may be incorrect.' );
			return enums[ 0 ];

		}

		return enums[ order ];

	} // Parses comma separated list of numbers and returns them an array.
	// Used internally by the TextParser


	function parseNumberArray( value ) {

		const array = value.split( ',' ).map( function ( val ) {

			return parseFloat( val );

		} );
		return array;

	}

	function convertArrayBufferToString( buffer, from, to ) {

		if ( from === undefined ) from = 0;
		if ( to === undefined ) to = buffer.byteLength;
		return THREE.LoaderUtils.decodeText( new Uint8Array( buffer, from, to ) );

	}

	function append( a, b ) {

		for ( let i = 0, j = a.length, l = b.length; i < l; i ++, j ++ ) {

			a[ j ] = b[ i ];

		}

	}

	function slice( a, b, from, to ) {

		for ( let i = from, j = 0; i < to; i ++, j ++ ) {

			a[ j ] = b[ i ];

		}

		return a;

	} // inject array a2 into array a1 at index


	function inject( a1, index, a2 ) {

		return a1.slice( 0, index ).concat( a2 ).concat( a1.slice( index ) );

	}

	THREE.FBXLoader = FBXLoader;

} )();

;
/* Monstres de Fallout Pocket : chargement, matière, squelette et animations. Fait en code, aucun asset repris. */
const MO=(()=>{
const S=Math.sin,C=Math.cos,PI=Math.PI,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
/* données tassées par humains/tasser.py : "~mode" + base64(zlib) */
const oct=s=>{if(typeof s!=='string')return s.slice?s.slice(0):s;const T=s[0]==='~',b=atob(T?s.slice(2):s),u0=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u0[i]=b.charCodeAt(i);if(!T)return u0;
  const a=fflate.unzlibSync(u0),m=s.charCodeAt(1)-96;if(m<0)return a.byteOffset||a.length!==a.buffer.byteLength?a.slice():a;if(m<5){for(let i=m;i<a.length;i++)a[i]=a[i]+a[i-m]&255;return a.slice()}
  const k=m-4,n=a.length>>1,o=new Uint16Array(n);for(let i=0;i<n;i++){const z=a[i]|a[n+i]<<8,d=z>>1^-(z&1);o[i]=(i<k?0:o[i-k])+d}return new Uint8Array(o.buffer)};
/* corps humain : on remet sommets, triangles, normales et images à leur place dans le fichier */
const fbx=R=>{if(typeof R==='string')return oct(R).buffer;const f=oct(R.f),D=new DataView(f.buffer,f.byteOffset),i16=s=>new Int16Array(oct(s).buffer),V=i16(R.V),P=i16(R.P),N=i16(R.N),U=i16(R.U),X=new Uint16Array(oct(R.X).buffer),cn=oct(R.cn),cu=oct(R.cu),O=R.o;
  for(let i=0;i<P.length;i++)D.setFloat32(O[0]+i*4,P[i]/R.kp,true);for(let i=0;i<U.length;i++)D.setFloat32(O[3]+i*4,U[i]/R.ku,true);const vn=[],vu=[];let a=0,b=0;
  for(let i=0;i<V.length;i++){const v=V[i];D.setInt32(O[1]+i*4,i%3===2?~v:v,true);const ln=vn[v]||(vn[v]=[]),lu=vu[v]||(vu[v]=[]);let q=cn[i]?ln[cn[i]-1]:(ln.push(a),a++),x=cu[i]?lu[cu[i]-1]:(lu.push(X[b]),X[b++]);for(let k=0;k<3;k++)D.setFloat32(O[2]+(i*3+k)*4,N[q*3+k]/1024,true);D.setInt32(O[4]+i*4,x,true)}
  return f.byteOffset||f.length!==f.buffer.byteLength?f.slice().buffer:f.buffer};
const bytes=s=>oct(s).buffer;
/* ---------- matières : relief fin répétable, une couche par type ---------- */
let texA;
function textures(){if(texA)return texA;const N=256,L=12,H=[];let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const lat=(n)=>{const g=new Float32Array(n*n);for(let i=0;i<n*n;i++)g[i]=R();return(x,y)=>{x=((x%1)+1)%1*n;y=((y%1)+1)%1*n;let i=x|0,j=y|0,u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const a=(i+1)%n,b=(j+1)%n;return(g[j*n+i]*(1-u)+g[j*n+a]*u)*(1-v)+(g[b*n+i]*(1-u)+g[b*n+a]*u)*v}};
  const n8=lat(8),n16=lat(16),n32=lat(32),n64=lat(64),n4=lat(4),n128=lat(128),fb=(x,y)=>n8(x,y)*.4+n16(x,y)*.27+n32(x,y)*.18+n64(x,y)*.15;
  const vor=(n)=>{const p=[];for(let i=0;i<n*n;i++)p.push([R(),R()]);return(x,y)=>{x=((x%1)+1)%1*n;y=((y%1)+1)%1*n;const i=x|0,j=y|0;let a=9,b=9;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const q=p[((j+v+n)%n)*n+(i+u+n)%n],d=Math.hypot(i+u+q[0]-x,j+v+q[1]-y);if(d<a){b=a;a=d}else if(d<b)b=d}return[a,b-a]}};
  const v22=vor(22),v9=vor(9),v44=vor(44),v14=vor(14),v64=vor(64),rg=(f,x,y)=>1-Math.abs(f(x,y)*2-1);
  const F=[/*peau*/(x,y)=>{const w=n16(x,y)*.05;return .3*ss(0,.3,v22(x+w,y+w)[1])+.34*(1-Math.pow(rg(n16,x,y+w),5))+.14*n128(x,y)+.22*fb(x,y)},
    /*écailles*/(x,y)=>{const w=n8(x,y)*.03,a=v14(x+w,y),b=v44(x,y+w);return .62*ss(0,.22,a[1])*(1-a[0]*.35)+.2*ss(0,.3,b[1])+.18*fb(x,y)},
    /*chitine : piqûres, rayures, plis tannés*/(x,y)=>{const p=v44(x,y)[0],p2=v22(x+.3,y)[0],w=(n8(x,y)-.5)*.1,s=Math.pow(rg(n32,x+w,y),12),s2=Math.pow(rg(n16,x*1,y+w),8);return .62-.3*ss(.3,.08,p)-.22*ss(.22,.05,p2)-.22*s-.3*s2*n8(x,y)+.42*fb(x,y)+.12*n128(x,y)},
    /*pelage*/(x,y)=>{const w=(n8(x,y)-.5)*.12;return .25+.5*n128(x+w,y*1)*.6+.45*n64(x*2+w,y)+.1*n16(x,y)},
    /*os*/(x,y)=>.45+.3*n64(x*2,y)*n8(x,y)+.3*n4(x,y)-.25*Math.pow(rg(n16,x,y),12),
    /*tissu*/(x,y)=>{const a=S(x*PI*2*64),b=S(y*PI*2*64);return .5+.2*(((x*64|0)+(y*64|0))%2?a:b)*.8+.35*(fb(x,y)-.5)},
    /*métal*/(x,y)=>{const r=ss(.42,.6,fb(x,y));return .7-.3*r*(1-n64(x,y))-.12*Math.pow(rg(n32,x,y),14)},
    /*œil*/(x,y)=>.5,/*bois*/(x,y)=>.4+.4*n64(x*2,y)+.25*rg(n8,x,y)-.4*Math.pow(rg(n16,x*1,y),14),
    /*membrane*/(x,y)=>.6-.4*Math.pow(1-ss(0,.12,v9(x,y)[1]),2)+.15*fb(x,y),
    /*facettes d'œil composé*/(x,y)=>{const n=44,Y=y*n,r=Math.floor(Y),X=x*n+(r%2)*.5,u=X-Math.floor(X)-.5,v=Y-r-.5;return Math.sqrt(Math.max(0,1-(u*u+v*v)*3.2))},
    /*peau humaine : pores, grain, ridules*/(x,y)=>{const p=v64(x,y),w=n16(x,y)*.03;return .62-.34*ss(.34,.08,p[0])+.1*ss(0,.25,v44(x+w,y+w)[1])+.14*(n128(x,y)-.5)+.3*(fb(x,y)-.5)}];
  const K=[2.4,3.2,1.8,2.6,1.4,1.3,1.6,0,1.8,1.2,2.6,1.5],D=new Uint8Array(N*N*4*L),h=new Float32Array(N*N);
  for(let l=0;l<L;l++){for(let y=0;y<N;y++)for(let x=0;x<N;x++)h[y*N+x]=F[l](x/N,y/N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(l*N*N+y*N+x)*4,q=h[y*N+x],dx=(h[y*N+(x+1)%N]-h[y*N+(x+N-1)%N])*K[l],dy=(h[((y+1)%N)*N+x]-h[((y+N-1)%N)*N+x])*K[l];D[i]=cl(128-dx*127,0,255);D[i+1]=cl(128-dy*127,0,255);D[i+2]=cl(q*255,0,255);D[i+3]=255}}
  const t=new THREE.DataTexture2DArray(D,N,N,L);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return texA=t}
/* ---------- maillage ---------- */
function geo(d,coat){const n=d.n,p=new Int16Array(bytes(d.p)),r=new Int8Array(bytes(d.r)),c=new Uint8Array(bytes(d.c)),m=new Uint8Array(bytes(d.m)),b=new Uint8Array(bytes(d.b)),w=new Uint8Array(bytes(d.w)),f=new Uint8Array(bytes(d.f)),I=new Uint16Array(bytes(d.i)),L=coat?coat.n:1;
  let keep=I;if(coat){keep=[];for(let t=0;t<I.length;t+=3)if(f[I[t]]+f[I[t+1]]+f[I[t+2]]>24)keep.push(I[t],I[t+1],I[t+2])}
  const map=new Int32Array(n).fill(-1),V=[];for(const i of keep)if(map[i]<0){map[i]=V.length;V.push(i)}const N=V.length,T=N*L,P=new Float32Array(T*3),R=new Float32Array(T*3),K=new Uint8Array(T*4),M=new Float32Array(T),B=new Float32Array(T*3),H=new Float32Array(T*2),J=new Uint32Array(keep.length*L);
  for(let l=0;l<L;l++){for(let q=0;q<N;q++){const i=V[q],o=l*N+q;for(let k=0;k<3;k++){P[o*3+k]=p[i*3+k]/d.q;R[o*3+k]=r[i*3+k]/127}for(let k=0;k<4;k++)K[o*4+k]=c[i*4+k];M[o]=m[i];B[o*3]=b[i*2];B[o*3+1]=b[i*2+1];B[o*3+2]=w[i]/255;H[o*2]=coat?(l+1)/L:0;H[o*2+1]=f[i]/255}for(let t=0;t<keep.length;t++)J[l*keep.length+t]=l*N+map[keep[t]]}
  const g=new THREE.BufferGeometry(),A=(k,a,z,nn)=>g.setAttribute(k,new THREE.BufferAttribute(a,z,nn));A('position',P,3);A('normal',R,3);A('teinte',K,4,true);A('mt',M,1);A('os',B,3);A('sh',H,2);g.setIndex(new THREE.BufferAttribute(J,1));if(!coat)g.map=map;return g}
function meches(D,nb){const d=D.h,o=D.opt,n=d.n,p=new Int16Array(bytes(d.p)),r=new Int8Array(bytes(d.r)),c=new Uint8Array(bytes(d.c)),b=new Uint8Array(bytes(d.b)),w=new Uint8Array(bytes(d.w)),f=new Uint8Array(bytes(d.f)),I=new Uint16Array(bytes(d.i)),V=THREE.Vector3;let sd=77;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,cum=[],tri=[];let tot=0;const A=new V,B=new V,Cc=new V,at=(q,i)=>q.set(p[i*3],p[i*3+1],p[i*3+2]).divideScalar(d.q);
  for(let t=0;t<I.length;t+=3){const g=(f[I[t]]+f[I[t+1]]+f[I[t+2]])/765;if(g<.04)continue;at(A,I[t]);at(B,I[t+1]);at(Cc,I[t+2]);tot+=B.sub(A).cross(Cc.sub(A)).length()*Math.pow(g,o.dens||.8);cum.push(tot);tri.push(t)}
  const T=nb*5,P=new Float32Array(T*3),N=new Float32Array(T*3),K=new Uint8Array(T*4),M=new Float32Array(T).fill(3),O=new Float32Array(T*3),H=new Float32Array(T*2),J=new Uint32Array(nb*9),nn=new V,dir=new V,s=new V,q=new V,pc=new THREE.Color(o.pc||'#2a1d14');
  for(let k=0;k<nb;k++){const x=R()*tot;let lo=0,hi=cum.length-1;while(lo<hi){const m=lo+hi>>1;if(cum[m]<x)lo=m+1;else hi=m}const t=tri[lo],i=[I[t],I[t+1],I[t+2]];let u=R(),v=R();if(u+v>1){u=1-u;v=1-v}const W=[1-u-v,u,v];q.set(0,0,0);nn.set(0,0,0);let g=0;const cc=[0,0,0];i.forEach((e,z)=>{at(A,e);q.addScaledVector(A,W[z]);nn.x+=r[e*3]*W[z];nn.y+=r[e*3+1]*W[z];nn.z+=r[e*3+2]*W[z];g+=f[e]/255*W[z];for(let y=0;y<3;y++)cc[y]+=c[e*4+y]*W[z]});nn.normalize();
    const L=(o.poil||.05)*(.35+.65*g)*(.6+.7*R()),bas=q.y<(o.pbas||.35)*o.h?1:0;dir.set((R()-.5)*.7,-.45-bas*.8,bas?-.25:-.85+(R()-.5)*.6);if(o.visage&&q.z>.05*1&&q.y>1.64&&q.y<1.7)dir.set(Math.sign(q.x)*.95,.3-Math.abs(q.x)*9+(R()-.5)*.3,-.3);dir.addScaledVector(nn,-dir.dot(nn)).normalize();const lv=(o.leve||.35)*(.6+.8*R());s.crossVectors(nn,dir).normalize();const la=(o.larg||.004)*(.6+.8*R()),mx=o.pm===undefined?.75:o.pm,vr=.65+.7*R(),e0=W[0]>W[1]?(W[0]>W[2]?0:2):W[1]>W[2]?1:2,vi=i[e0];
    const Y=[[0,1],[.5,.8],[1,0]];let h=k*5;for(let z=0;z<3;z++){const a=Y[z][0],l=Y[z][1]*la*.5;for(const e of z<2?[-1,1]:[0]){A.copy(q).addScaledVector(nn,L*lv*(a-.45*a*a)-.002*(z?0:1)*L*10).addScaledVector(dir,L*a).addScaledVector(s,e*l+Math.sin(k)*L*.12*a*a);A.y-=L*.18*a*a;P.set([A.x,A.y,A.z],h*3);B.copy(nn).addScaledVector(dir,.25*a).addScaledVector(s,e*.35).normalize();N.set([B.x,B.y,B.z],h*3);const sh=o.ton?o.ton+(.25*a+.3*(vr-1)):(.42+.75*a)*vr;K.set([cl((cc[0]*(1-mx)+pc.r*255*mx)*sh,0,255),cl((cc[1]*(1-mx)+pc.g*255*mx)*sh,0,255),cl((cc[2]*(1-mx)+pc.b*255*mx)*sh,0,255),0],h*4);O.set([b[vi*2],b[vi*2+1],w[vi]/255],h*3);h++}}
    h=k*5;J.set([h,h+1,h+2,h+1,h+3,h+2,h+2,h+3,h+4],k*9)}
  const G=new THREE.BufferGeometry(),X=(k,a,z,m)=>G.setAttribute(k,new THREE.BufferAttribute(a,z,m));X('position',P,3);X('normal',N,3);X('teinte',K,4,true);X('mt',M,1);X('os',O,3);X('sh',H,2);G.setIndex(new THREE.BufferAttribute(J,1));return G}
const HEAD='attribute vec3 os;attribute vec4 teinte;attribute float mt;attribute vec2 sh;uniform sampler2D bT;uniform float bN;varying vec3 vB;varying vec3 vN0;varying vec4 vT;varying float vM;varying vec2 vS;mat4 bm(float b){float y=.5;vec4 a=texture2D(bT,vec2((b*3.+.5)/bN,y)),c=texture2D(bT,vec2((b*3.+1.5)/bN,y)),d=texture2D(bT,vec2((b*3.+2.5)/bN,y));return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}\n';
const VB='mat4 sk=bm(os.x)*(1.-os.z)+bm(os.y)*os.z;vec3 objectNormal=normalize(mat3(sk)*normal);vB=position;vN0=normal;vT=vec4(pow(teinte.rgb,vec3(2.2)),teinte.a);vM=mt;vS=sh;';
function skinIt(m,uni,opt){m.onBeforeCompile=s=>{Object.assign(s.uniforms,uni);
    s.vertexShader=HEAD+s.vertexShader.replace('#include <beginnormal_vertex>',VB).replace('#include <begin_vertex>',opt.poil?'float ff=sh.x*sh.y*lon;vec3 pf=position+(normal*(1.-.3*sh.x)+vec3(0.,-.55,-.5)*sh.x)*ff;vec3 transformed=(sk*vec4(pf,1.)).xyz;':(opt.prof?VB:'')+'vec3 transformed=(sk*vec4(position,1.)).xyz;');
    if(opt.poil)s.vertexShader='uniform float lon;\n'+s.vertexShader;
    if(opt.prof)return;
    if(opt.brin)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;');
    s.fragmentShader='precision highp sampler2DArray;uniform sampler2DArray dT;uniform float fin,dF,tps,uF,lum;varying vec3 vB;varying vec3 vN0;varying vec4 vT;varying float vM;varying vec2 vS;vec4 gD;float gH;\n'+s.fragmentShader
     .replace('#include <color_fragment>',opt.poil?
      'vec3 q=vB*uF,cc=floor(q);float hh=fract(sin(dot(cc,vec3(12.99,78.23,37.72)))*43758.55),cl=.5+.5*sin(q.x*.55+sin(q.y*.41)*2.)*sin(q.y*.47+sin(q.z*.37)*2.)*sin(q.z*.5+q.x*.2);if(hh*.7+cl*.3<vS.x*.92||length(fract(q)-.5)>.8-.45*vS.x)discard;diffuseColor.rgb*=mix(vec3(dot(vT.rgb,vec3(.3,.59,.11))),vT.rgb,.65)*(.4+.95*vS.x+.42*(hh-.5));':
      `float L=floor(vM+.5);vec3 bw=pow(abs(normalize(vN0)),vec3(4.));bw/=bw.x+bw.y+bw.z;vec3 q=vB*dF;if(L<.5)q*=1.25;else if(L==3.)q*=.8;
      vec3 q2=q*3.37+.31;vec4 ux=texture(dT,vec3(q2.zy,L)),uy=texture(dT,vec3(q2.xz,L)),uz=texture(dT,vec3(q2.xy,L));if(L>=7.){ux=uy=uz=vec4(.502,.502,.5,1.);}vec4 tx=texture(dT,vec3(q.zy,L)),ty=texture(dT,vec3(q.xz,L)),tz=texture(dT,vec3(q.xy,L));gD=vec4(0.);vec3 bu=vec3(0.,ty.r-.5,tz.r-.5)*vec3(1.)*0.;
      vec2 a=(tx.rg-.502)*bw.x,b=(ty.rg-.502)*bw.y,c=(tz.rg-.502)*bw.z;gD.xyz=vec3(b.x+c.x,a.y+c.y,a.x+b.y)*2.;vec2 a2=(ux.rg-.502)*bw.x,b2=(uy.rg-.502)*bw.y,c2=(uz.rg-.502)*bw.z;gD.xyz+=vec3(b2.x+c2.x,a2.y+c2.y,a2.x+b2.y)*fin;gH=tx.b*bw.x+ty.b*bw.y+tz.b*bw.z;gH+=(ux.b*bw.x+uy.b*bw.y+uz.b*bw.z-.5)*.45*fin;
      vec3 tc=mix(vec3(dot(vT.rgb,vec3(.3,.59,.11))),vT.rgb,vT.a>.02?1.:.7);diffuseColor.rgb*=tc*(L==7.?1.:L==11.?mix(.8,1.22,gH):mix(.42,1.45,gH));if(L==11.)diffuseColor.rgb=mix(diffuseColor.rgb,vT.rgb,.35);if(L==9.)diffuseColor.a*=.72;`)
     .replace('#include <roughnessmap_fragment>',opt.poil?'float roughnessFactor=.95;':'float roughnessFactor=L<.5?.62-.18*gH:L==1.?.66-.22*gH:L==2.?'+(opt.lisse||.68).toFixed(2)+'-.26*gH:L==3.?.9:L==4.?.42:L==5.?.95:L==6.?.62:L==7.?.08:L==9.?.3:L==10.?.24:L==11.?.72-.2*gH:.85;')
     
     .replace('#include <lights_physical_fragment>','roughnessFactor=mix(1.,roughnessFactor,smoothstep(.004,.05,dot(diffuseColor.rgb,vec3(.33))));\n#include <lights_physical_fragment>').replace('#include <metalnessmap_fragment>','float metalnessFactor='+(opt.poil?'0.;':'L==6.?.45*gH:0.;'))
     .replace('#include <normal_fragment_maps>',opt.poil?'':'normal=normalize(normal+(viewMatrix*vec4(gD.xyz,0.)).xyz*rel*(L==7.?0.:1.));')
     .replace('#include <emissivemap_fragment>',opt.poil?'':'totalEmissiveRadiance+=vT.rgb*vT.a*lum*(.75+.5*gH)*(.85+.15*sin(tps*2.1+vB.y*3.));').replace('uniform vec3 emissive;','uniform vec3 emissive;uniform float rel;')};
  m.customProgramCacheKey=()=>'mo'+JSON.stringify(opt);return m}
/* ---------- animations ---------- */
function poser(D,mode,t,I){const a=D.bones.map(()=>[0,0,0]),r={y:0,z:0,rx:0,rz:0},T=t*2*PI,ty=D.opt.type,o=D.opt;const add=(n,x=0,y=0,z=0)=>{const i=I[n];if(i===undefined)return;a[i][0]+=x;a[i][1]+=y;a[i][2]+=z},both=(n,x,y=0,z=0)=>{add(n+'L',x,y,z);add(n+'R',x,-y,-z)};
  const w=ss(0,.35,t)*(1-ss(.38,.52,t)),h=ss(.38,.52,t)*(1-ss(.68,1,t)),f=ss(.05,.62,t);
  const tail=(k,v,s=1)=>{for(let i=0;i<4;i++)add('q'+i,v*(1-i*.2),S(T*s-i*.8)*k*(1+i*.25))};
  if(D.pat){const q4=ty==='quad',hd=(x,y=0,z=0)=>{for(const k of['','G','D']){add('cou'+k,x*.6,y*.5,z*.5);add('tete'+k,x*.5,y*.6,z*.5)}},jj=x=>{for(const k of['','G','D'])add('mach'+k,x)};if(D.pat.corps(add,r,mode,t,hd,jj)){if(q4&&mode==='mort'&&o.h>=1){const g=ss(.1,.5,t),z=1-.5*ss(.5,.9,t);for(const[n,F,s]of[['aL',1,1],['aR',1,-1],['bL',0,1],['bR',0,-1]]){add(n+'1',(F?-.5:-.55)*g*z*(s>0?1:.72),0,s>0?-.42*ss(.45,.85,t):.05);add(n+'2',(F?.15:.85)*g*z*(s>0?1:.8));add(n+'3',(F?.55:-.5)*g*z)}}else if(o.vol){for(let i=0;i<3;i++)for(const[s,g]of[['L',1],['R',-1]]){const c=mode==='course'||mode==='marche'?1:0;add('p'+i+s,.16+.22*c+.05*S(T*2+i*1.3+g),0,g*.03*S(T+i));add('p'+i+s+'2',.1+.25*c+.06*S(T*2-.7+i))}}return{a,r}}}
  if(ty==='ver'){ // planté dans le sol : il ondule, se cabre puis plonge ; en marche il avance sous le sable, seul le dos dépasse
    const m=mode==='marche'||mode==='course',kk=mode==='cri'?ss(0,.2,t)*(1-ss(.8,1,t)):0;for(let i=1;i<6;i++){const v='v'+i;if(mode==='repos')add(v,.03*S(T-i*.7),0,.045*S(T-i*.5));else if(m)add(v,.05*S(T-i),0,.09*S(T-i*.9));else if(mode==='attaque')add(v,-.15*w+(i<3?.26:.04)*h);else if(mode==='cri')add(v,-.13*kk,0,.03*kk*S(t*40-i));else add(v,(i===1?1.25:-.36)*f,0,(i===1?.35:.05)*f)}
    add('tete',mode==='attaque'?-.4*w-.3*h:mode==='cri'?-.35*kk:mode==='repos'?.05*S(T-3):0);add('mach',mode==='attaque'?.28*w-.3*ss(.5,.62,t)*(1-ss(.8,1,t)):mode==='cri'?.3*kk+.05*kk*S(t*70):mode==='mort'?.12*f:.06+.08*S(T*2));r.z=mode==='attaque'?.1*h:0;return{a,r}}
  if(ty==='chauve'){const n=mode==='repos'?9:mode==='marche'?3:mode==='course'?2:mode==='attaque'?2:4,p=T*n,q=mode==='mort'?0:1,am=mode==='marche'?.5:.6,kk=mode==='cri'?ss(0,.2,t)*(1-ss(.8,1,t)):0,g=q*(1-.6*h);
    both('a1',0,.12*C(p)*g,(am*S(p)+.12)*g-.75*(1-q)*f);both('a2',0,-.1*C(p)*g+.5*(1-q)*f,.3*S(p-.7)*g+.55*(1-q)*f);both('a3',0,.12*S(p-1.2)*g,.34*S(p-1.3)*g-1.1*(1-q)*f);both('pb',.25*S(p-.5)*q-.7*h,0,.12*w);both('or',.06*S(T*5)-.3*w,.1*S(T*3));add('tete',.06*S(T)-.3*w+.12*h+.05*kk,.16*S(T*2)*q);add('mach',mode==='attaque'?.42*w+.1*h:mode==='cri'?.4*kk+.06*kk*S(t*80):mode==='mort'?.2*f:.08+.06*S(T*3));
    r.rx=mode==='marche'||mode==='course'?.38:mode==='attaque'?-.3*w+.45*h:0;r.z=-.15*w+.4*h;r.rz=.05*S(T*2)*q;if(q){r.air=1;r.y=-.07*S(p)+.06*S(T)-.12*h}else{r.die=1;r.rx=1.25*f}return{a,r}}
  if(ty==='serpent'){ // corps sans pattes : une onde de lacet le parcourt, le cou se dresse, la morsure le détend
    const N=o.seg,kk=mode==='cri'?ss(0,.2,t)*(1-ss(.8,1,t)):0,am=mode==='repos'?1.62+.03*S(T):mode==='attaque'?1.62+.1*w-1.25*h:mode==='mort'?1.62-.6*f:mode==='cri'?1.62+.08*kk:.95,ph=mode==='marche'||mode==='course'?T:mode==='mort'?.5*f:.06*S(T),cap_=u=>am*S(u*7.6-ph+.5);
    let c0=0;for(let i=0;i<N;i++){const c=cap_(i/N);add(i?'v'+i:'corps',0,c-c0);c0=c}const lv=mode==='mort'?0:mode==='attaque'?.3+.16*w-.17*h:mode==='cri'?.3+.14*kk:mode==='repos'?.27+.02*S(T):.15;
    add('v'+(N-3),-lv*.7);add('v'+(N-2),-lv);add('cou',lv*.5,-c0*.6);add('tete',lv*1.15,-c0*.4+(mode==='repos'?.12*S(T):0));add('mach',mode==='attaque'?.95*(ss(.22,.38,t)-ss(.5,.66,t)):mode==='cri'?.5*kk:mode==='mort'?.25*f:0);if(mode==='attaque')add('tete',-.35*(ss(.22,.38,t)-ss(.5,.66,t)));
    add('q0',mode==='mort'?0:mode==='repos'||mode==='cri'?.5:.25);add('q1',.3*(mode==='mort'?0:1),mode==='cri'?.16*S(t*150):mode==='repos'?.05*S(t*160)*ss(.6,.65,t)*(1-ss(.85,.9,t)):0);r.z=mode==='attaque'?-.1*w+.12*h:0;if(mode==='mort'){r.die=1;r.rz=2.9*f}return{a,r}}
  if(ty==='bipede'){const g=o.gou?1:0,big=o.lourd?1:0,vo=(o.voute||0)*(mode==='mort'?1-f:1);if(vo){add('ventre',.17*vo);add('torse',.2*vo);add('cou',-.24*vo);add('tete',-.1*vo);both('ep',-.42*vo,0,.1*vo);both('co',-.22*vo)}
    /* arme de poing : le canon reste horizontal quel que soit l'angle du bras */
    if(o.pistolet&&mode!=='mort'){const k=mode==='attaque'?ss(0,o.tronc?.24:.18,t)*(1-ss(o.tronc?.74:.85,1,t)):0,rec=mode==='attaque'?[.32,.5,.68].reduce((q,u)=>q+(t>u?Math.exp(-(t-u)*22):0),0):0,e=-.38-1.02*k-.12*rec,c=-.95+.72*k-.1*rec;add('epR',e,0,-.06-.1*k);add('coR',c);add('poR',-1.3-(e+c)+.12*(1-k)-.28*rec);D.arme={k,rec};if(k){add('epL',-.55*k,0,.12*k);add('coL',-1.0*k);add('torse',-.05*rec,.12*k);both('ge',.16*k);both('ha',-.12*k);add('haL',-.22*k);add('haR',.2*k);both('ch',-.03*k)}}
    if(o.lourd&&mode!=='mort'){const k=mode==='attaque'?ss(0,o.tronc?.2:.12,t)*(1-ss(o.tronc?.76:.88,1,t)):0,rec=k*(o.lourd===2?.5+.5*Math.sin(t*170):[.25,.6].reduce((q,u)=>q+(t>u?Math.exp(-(t-u)*14):0),0)),e=.1+.12*rec,c=-1.15-.1*k;add('epR',e,0,-.12);add('coR',c);add('poR',-1.3-(e+c)-.05*rec);add('epL',-.62-.05*k,0,-.1);add('coL',-.72,0,-.95);add('torse',-.04*rec,o.tronc?-.4:-.12);if(o.tronc){add('cou',0,.16);add('tete',0,.22+.02*k)}D.arme={k,rec};if(k){both('ge',.2*k);both('ha',-.14*k);add('haL',-.2*k);add('haR',.2*k)}}
    if((o.pistolet||o.lourd)&&mode==='attaque'){add('tete',.05,-.1);add('mach',.1)}else if(mode==='repos'){add('ventre',S(T)*.02);add('torse',S(T)*.03);both('ep',S(T+.4)*.05,0,.02+S(T)*.02);both('co',-.06+S(T+.8)*.05);add('cou',S(T+.6)*-.03,S(T)*.1);add('tete',S(T*2)*.02,S(T+.6)*.16,g*S(T*2)*.08);add('mach',.06+.05*S(T*2));tail(.12,0);add('bassin',0,0,S(T)*.012)}
    else if(mode==='marche'||mode==='course'){const R=mode==='course'?1.5:1,A=(o.voute?.42:.46)*R*(big?.8:1);for(const[s,p]of[['L',0],['R',.5]]){const u=(t+p)%1,l=u>.5?S((u-.5)*2*PI):0;const dg=I['ch'+s]!==undefined&&o.voute;add('ha'+s,-A*C(u*2*PI)-.28*l);add('ge'+s,.85*l*R+.06);if(dg){add('ch'+s,-.55*l);add('or'+s,(u<.5?.35*A*C(u*2*PI):.2*l))}else add('ch'+s,(u<.5?.7*A*C(u*2*PI):-.1*l));add('ep'+s,A*.75*C(u*2*PI)*(g?.5:1)-(g?.5*R-.3:0),0,0);add('co'+s,-.22*R-.18*S(u*2*PI))}
      add('bassin',.03,S(T)*.07,S(T)*.03);add('ventre',.05*R,-S(T)*.06);add('torse',.05*R,-S(T)*.09,-S(T)*.03);add('cou',-.05*R);add('tete',-.06,S(T)*.08,g*S(T*2)*.12);add('mach',.12);tail(.16,.02);r.y=0}
    else if(mode==='attaque'){if(o.arme){add('epR',-2.35*w-.75*h,0,.35*w-.1*h);add('coR',-1.0*w-.1*h);add('epL',-1.5*w-.9*h,0,-.2*w);add('coL',-1.1*w-.6*h);add('torse',-.22*w+.42*h,-.4*w+.35*h);add('ventre',-.1*w+.25*h)}else{add('epR',-1.9*w-1.2*h,0,-.9*w+.55*h);add('coR',-.7*w-.15*h);add('epL',-.5*w-.7*h,0,.35*w);add('coL',-.6*w-.4*h);add('torse',-.1*w+.3*h,-.5*w+.55*h);add('ventre',.0*w+.2*h)}
      add('tete',-.15*w-.25*h,.25*w-.3*h);add('mach',.35*(w+h));for(const s of['L','R']){add('ha'+s,(s==='L'?-.45:.3)*h);add('ge'+s,(s==='L'?.35:.15)*h);add('ch'+s,(s==='L'?.05:-.3)*h)}r.z=-.1*w+.35*h;tail(.1,.05)}
    else if(mode==='cri'){const k=ss(0,.25,t)*(1-ss(.8,1,t)),v=k*S(t*70)*.03;add('ventre',-.12*k);add('torse',-.25*k,v);add('cou',-.3*k,v);add('tete',-.3*k,v*2);add('mach',.55*k+v);both('ep',-.35*k,0,.55*k+v);both('co',-.7*k);tail(.1,.12*k);both('ha',-.1*k);both('ge',.22*k);both('ch',-.12*k)}
    else{if(o.queue)r.rz=1.45*f;else r.rx=-1.5*f;r.die=1;add('cou',.35*f);add('tete',.15*f,.5*f);both('ep',(o.queue?-.35:-.25)*f,0,(o.queue?-.12:.75)*f);both('co',(o.queue?-.7:-.35)*f);both('ha',-.25*f,0,.12*f);both('ge',.35*f);add('mach',.3*f);for(let i=0;i<4;i++)add('q'+i,(i?.05:.12)*f,(o.queue?-.05:.25)*f)}}
  else if(ty==='quad'){const legs=(ph,A,B)=>['aL','aR','bL','bR'].forEach((n,i)=>{const p=(t+ph[i])%1,F=i<2,l=p>.5?S((p-.5)*2*PI):0;add(n+'1',-A*C(p*2*PI)+(F?-.1:.12)*l);add(n+'2',(F?-1.05:.8)*B*l);add(n+'3',(F?1.4:-.9)*B*l+(p<.5?(F?.35:.3)*A*C(p*2*PI):0))}),heads=(x,y=0,z=0)=>{for(const k of['','G','D']){add('cou'+k,x*.6,y*.5,z);add('tete'+k,x*.5,y*.6)}},j=x=>{for(const k of['','G','D'])add('mach'+k,x)};
    if(mode==='repos'){add('torse',S(T)*.012);heads(S(T)*.07,S(T)*.35);add('teteG',0,S(T*2)*.12);add('teteD',S(T+2)*.08,-S(T*2+1)*.12);j(.05+.05*S(T*3));for(let i=0;i<4;i++)add('q'+i,0,S(T*2-i*.7)*.16)}
    else if(mode==='marche'){legs([0,.5,.55,.05],o.A||.4,o.B||.6);add('torse',S(T*2)*.02,0,S(T)*.03);heads(S(T*2+1)*.06);j(.08);for(let i=0;i<4;i++)add('q'+i,0,S(T-i*.7)*.18)}
    else if(mode==='course'){legs([0,.13,.52,.64],(o.A||.4)*1.6,(o.B||.6)*1.3);add('torse',S(T+.6)*.12);r.rx=-S(T+.3)*.06;heads(-S(T+.6)*.12+.06);j(.2);for(let i=0;i<4;i++)add('q'+i,-.12,S(T)*.1)}
    else if(mode==='attaque'){r.z=-.12*w+.32*h;heads(-.4*w+.42*h);j(.75*w+.35*h);if(o.patte){add('torse',-.4*w+.1*h);add('aL1',-1.2*w-.5*h,0,.3*w-.4*h);add('aL2',-.6*w);add('aR1',-.3*w-.2*h);add('bL1',.35*w);add('bR1',.35*w)}else{for(const k of['L','R']){add('a'+k+'1',.12*w-.3*h);add('a'+k+'2',-.1*w-.15*h);add('b'+k+'1',-.2*w+.3*h)}}}
    else if(mode==='cri'){const k=ss(0,.25,t)*(1-ss(.8,1,t)),v=k*S(t*70)*.03;heads(-.5*k,v*2);j(.75*k+v);add('torse',-.05*k)}
    else{r.rz=1.5*f;r.die=1;heads(.2*f,0,.05*f);j(.3*f);for(const n of['aL','aR','bL','bR']){const F=n[0]==='a';add(n+'1',(F?-.35:.3)*f*(n[1]==='L'?1:.6));add(n+'2',(F?-.4:.35)*f);add(n+'3',(F?.35:-.2)*f)}}}
  else{const n=o.pattes||3,dieK=ss(0,.45,t);for(let i=0;i<n;i++)for(const[s,g]of[['L',1],['R',-1]]){const p=(t+((i+(g>0?0:1))%2)*.5+i*.06)%1,l=p>.5?S((p-.5)*2*PI):0,k='p'+i+s;if(mode==='marche'||mode==='course'){if(!o.vol){add(k,0,g*(o.ouv||.28)*C(p*2*PI),g*.34*l);add(k+'2',0,0,-g*.16*l)}else add(k,.25+S(T*2+i)*.05)}else if(mode==='mort'){add(k,0,0,g*.35*f);add(k+'2',0,0,-g*1.1*f)}else{add(k,0,0,g*.02*S(T+i));if(o.vol)add(k,S(T+i)*.08)}}
    const kk=ss(0,.25,t)*(1-ss(.8,1,t));
    if(mode==='repos'){both('pi',0,S(T)*.08,S(T+1)*.05);both('pn',0,S(T)*.06);both('pm',0,.12+.12*S(T*2));both('an',S(T*2)*.1,S(T*3)*.14);add('tete',S(T)*.04,S(T)*.1);for(let i=0;i<5;i++)add('q'+i,S(T-i*.4)*.03,S(T-i*.5)*.05);add('abdo',S(T)*.05)}
    else if(mode==='marche'||mode==='course'){both('pi',0,S(T)*.05);both('an',S(T*2)*.15,S(T*2)*.1);for(let i=0;i<5;i++)add('q'+i,0,S(T-i*.5)*.05);r.rz=S(T)*.02;add('abdo',S(T)*.05)}
    else if(mode==='attaque'){r.z=-.12*w+.32*h;add('piR',-.5*w-.1*h,.45*w-.5*h);add('pnR',0,.3*w-.4*h);both('pm',0,.55*w-.1*h);add('piL',-.2*w,-.2*w+.4*h);add('tete',-.2*w+.3*h);for(let i=0;i<5;i++)add('q'+i,-.12*w+.24*h);r.rx=(o.vol?-.5:-.12)*w+.1*h;add('abdo',-.3*w+.6*h*(o.vol?1:0))}
    else if(mode==='cri'){both('pi',-.35*kk,.35*kk);both('pn',0,.2*kk);both('pm',0,.5*kk+S(t*60)*.12*kk);r.rx=-.18*kk;for(let i=0;i<5;i++)add('q'+i,-.08*kk);both('an',-.3*kk,S(t*60)*.1*kk)}
    else if(mode==='mort'){r.die=1;if(o.dos){r.rz=3.05*dieK}else if(o.vol){r.rx=-1.25*f}else{r.rz=.14*f;r.y=0}for(let i=0;i<5;i++)add('q'+i,(o.dos?.1:.34)*f,.12*f);both('pi',.3*f,.3*f)}
    if(o.ailes)both('ai',mode==='mort'?0:.12*S(T*60),0,mode==='mort'?-.5*f:.55*S(T*60+.9));if(o.vol&&mode!=='mort'){r.air=1;r.y=.1*S(T*2)}
  }return{a,r}}
/* ---------- marche des bêtes : pieds plantés au sol, pattes calculées depuis l'appui ---------- */
function pattes(D,mats,I,mesh){const o=D.opt,quad=o.type==='quad',ins=o.type==='insecte';if(!quad&&!ins)return null;
  const V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),pb=n=>V3(...D.bones[I[n]][1]),vol=!!o.vol,rampe=quad&&o.h<1,L=[],S=Math.sin,C=Math.cos,pied=n=>{const f=D.feet.filter(f=>f[0]===I[n]);if(!f.length)return null;const v=V3();for(const q of f)v.add(V3(q[1],q[2],q[3]));return v.divideScalar(f.length)};
  const ajoute=(ns,ph,ph2)=>{const os=ns.map(n=>I[n]).filter(i=>i!==undefined),F=pied(ns[ns.length-1]);if(!F||os.length!==ns.length)return;const J=ns.map(pb),par=D.bones[os[0]][2];L.push({os,J,F,par,ph,ph2,A:quad?J[2].clone():F.clone(),l1:J[0].distanceTo(quad?J[1]:J[1]||F),l2:quad?J[1].distanceTo(J[2]):J[1]?J[1].distanceTo(F):0,av:quad&&ns[0][0]==='a',g:F.x>=(mesh?0:0)?1:-1,T:V3(),T0:V3(),der:V3(),n:ns[0]})};
  if(quad){const w=rampe?{aL:0,bR:.06,aR:.5,bL:.56}:{bL:0,aL:.24,bR:.5,aR:.74},c=rampe?w:{bL:0,bR:.11,aL:.46,aR:.58};for(const k of['aL','aR','bL','bR'])ajoute([k+'1',k+'2',k+'3'],w[k],c[k])}
  else{const n=o.pattes||3;for(let i=0;i<n;i++)for(const[s,g]of[['L',0],['R',1]]){const p=n>4?(1-i*.13+g*.5)%1:((i+g)%2)*.5+(2-i)*.04,k='p'+i+s;ajoute(I[k+'2']!==undefined?[k,k+'2']:[k],(p+2)%1,(p+2)%1)}}
  if(!L.length)return null;
  const H=quad?pb('bL1').y:pb('corps').y,mille=(o.pattes||3)>4,R={marche:quad?{a:rampe?.34*H+.05:.30*H,b:.64,h:rampe?.07:.11*H}:{a:mille?.11:.2,b:.58,h:mille?.05:.12},course:quad?{a:rampe?.5*H+.06:.50*H,b:rampe?.5:.36,h:rampe?.09:.24*H}:{a:mille?.14:.27,b:.52,h:mille?.06:.15}};
  /* ventre : point le plus bas du corps, pour s'affaler sans s'enfoncer */
  let ventre=H*.4,flanc=H*.3;{const g=mesh.geometry.attributes,c=new Set(['corps','abdo','torse','bassin'].map(n=>I[n]));let m=1e9;const X=[];for(let i=0;i<g.os.count;i+=3)if(c.has(g.os.getX(i))&&g.os.getZ(i)<.3){m=Math.min(m,g.position.getY(i));X.push(Math.abs(g.position.getX(i)))}X.sort((a,b)=>a-b);if(X.length)flanc=X[Math.floor(X.length*.97)];if(m<1e8)ventre=Math.max(.02,pb(quad?'bassin':'corps').y-m)}
  const H0=pb(quad?'bassin':'corps').y,q=new THREE.Quaternion(),q2=new THREE.Quaternion(),M=new THREE.Matrix4(),N=new THREE.Matrix4(),a=V3(),b=V3(),c=V3(),d=V3(),e=V3(),E=new THREE.Euler();
  const tourne=(i,o0,o1)=>{M.makeRotationFromQuaternion(q);M.setPosition(o1);N.makeTranslation(-o0.x,-o0.y,-o0.z);M.multiply(N);return M};
  const api={L,R,H,ventre,pas:m=>R[m]?2*R[m].a/R[m].b:0,bond:0,
    /* corps : poids, respiration, élan. Renvoie true si le mode est pris en charge */
    corps(add,r,mode,t,heads,j){const T=t*2*PI,w=ss(0,.33,t)*(1-ss(.37,.47,t)),h=ss(.36,.46,t)*(1-ss(.6,1,t)),f=ss(0,.3,t);r.air=1;const q=(k,v)=>{for(let i=0;i<5;i++)add('q'+i,...k(i).map(x=>x*v))};
      if(quad){
        if(mode==='repos'){const u=S(T)*.5+.5;r.y=-.012*H+.012*H*S(T);r.rz=.012*S(T);add('torse',.02*S(T),.02*S(T+1));heads(.05*S(T)+.04*S(T*2+1),.22*S(T)+.1*S(T*2+.7),.03*S(T+2));j(.03+.05*Math.max(0,S(T*2)));q(i=>[.03*S(T-i*.5),.14*S(T*2-i*.7)],1)}
        else if(mode==='marche'){if(rampe){add('bassin',0,.16*S(T+.6),.03*S(T));add('torse',0,-.3*S(T+.6));heads(.02*S(T*2),.16*S(T+.6));q(i=>[0,.26*S(T-.5-i*.8)],1);r.y=-.05*H}else{r.y=-.035*H+.018*H*C(T*2+.6);r.rz=.03*S(T);add('bassin',.012*S(T*2),.05*S(T));add('torse',-.02*S(T*2),-.08*S(T),-.05*S(T));heads(.06*S(T*2+.9)+.05,.04*S(T));j(.06);q(i=>[.02*S(T*2-i*.6),.13*S(T-i*.7)],1)}}
        else if(mode==='course'){if(rampe){add('bassin',0,.24*S(T+.6),.05*S(T));add('torse',0,-.45*S(T+.6));heads(-.05,.24*S(T+.6));q(i=>[-.03,.4*S(T-.5-i*.8)],1);r.y=-.04*H;j(.1)}else{/* galop : le dos se ramasse puis se détend */const u=S(T+.9);r.y=-.07*H+.065*H*S(T-1.2);r.rx=.085*S(T+2.3);r.z=.03*H*S(T);add('torse',.17*u);add('bassin',0,0,.02*S(T));heads(-.2*u+.16,0,0);j(.16+.08*S(T));q(i=>[-.2+.16*S(T-.6-i*.6),.06*S(T)],1)}}
        else if(mode==='touche'){const k=S(Math.min(1,t)*PI);r.y=-.06*H*k;r.z=-.07*H*k;r.rz=.07*k;add('torse',-.05*k,.16*k);heads(-.22*k,.35*k,.12*k);j(.4*k)}
        else if(mode==='attaque'){if(o.patte){/* se dresse, puis abat la patte de tout son poids */r.rx=-.34*w+.1*h;r.y=-.05*H*w-.07*H*h;r.z=-.1*w+.3*h;add('torse',-.24*w+.16*h,.28*w-.42*h,.1*w-.16*h);heads(-.16*w+.2*h,-.2*w+.25*h);j(.75*w+.45*h)}else if(rampe){r.z=-.14*w+.26*h;r.y=-.07*H*w+.05*H*h;add('torse',.05*w-.12*h,.2*w-.1*h);heads(-.1*w-.1*h,.25*w-.2*h);j(.8*w+.1*h);q(i=>[-.06*w,.3*w-.3*h],1)}else{/* coup de cornes : recule, baisse la tête, charge en relevant */r.z=-.3*w+.62*h;r.y=-.11*H*w+.05*H*h;r.rx=.1*w-.15*h;add('torse',.1*w-.1*h);heads(.58*w-.62*h,0,.12*w-.34*h);j(.25*h);q(i=>[-.25*h-.1*w,.1],1)}}
        else if(mode==='cri'){const k=ss(0,.18,t)*(1-ss(.85,1,t));r.y=-.05*H*k;r.rx=.05*k;heads(.3*k+.05*S(t*26)*k,.1*S(t*13)*k);j(.22*k+.1*k*S(t*34));q(i=>[-.25*k,.2*S(t*20-i)*k],1)}
        else if(mode==='mort'&&rampe){/* bête plate : elle s'affale sur le ventre, membres écartés */const A=ss(.02,.38,t),z=t>.38?Math.exp(-(t-.38)*14)*Math.abs(S((t-.38)*24))*.1:0;r.y=-(H0-ventre*.9)*A+H*z;r.rx=.1*S(Math.min(1,t/.4)*PI);r.rz=.1*ss(.25,.6,t);add('torse',0,.16*ss(.2,.7,t));heads(.16*A,.3*ss(.2,.7,t),.2*ss(.3,.7,t));j(.3*ss(.3,.8,t));q(i=>[.05,.24*S(ss(.1,.9,t)*PI*1.5-i*.6)],1);return true}
        else if(mode==='mort'){/* les pattes avant lâchent, le corps s'affaisse, roule sur le flanc, la tête suit en retard */
          const A=ss(.02,.4,t),u=ss(.3,.66,t),g=Math.pow(u,1.35),z=t>.66?Math.exp(-(t-.66)*16)*S((t-.66)*30)*.06:0;r.y=-(H0-ventre)*A+(flanc*.92-ventre)*g+Math.abs(z)*.3*H;r.rx=(.2*S(Math.min(1,t/.42)*PI)+.03)*(1-g);r.rz=1.5*g-z;add('torse',.1*f,.06*g,.06*S(g*PI));heads(.28*f-.12*g+.1*S(ss(.5,.85,t)*PI),.1*g,-.34*S(ss(.3,.82,t)*PI)+.1*ss(.7,.95,t));j(.1*f+.14*g);q(i=>[.06,.2*S(ss(.3,.95,t)*PI-i*.3)*(1-t)],1)}
        else return false;return true}
      const both=(n,x,y=0,z=0)=>{add(n+'L',x,y,z);add(n+'R',x,-y,-z)},nerf=S(T*3)*.5+S(T*7+1)*.3+S(T*11+2)*.2;
      if(mode==='mort'){const g=ss(.05,.4,t),z=t>.4?Math.exp(-(t-.4)*14)*Math.abs(S((t-.4)*22))*.12:0;r.y=-(H0-ventre)*g+H0*z;r.rz=(mille?.5:.42)*ss(.15,.5,t);r.rx=.06*g;add('tete',.3*ss(.2,.7,t),.12*g);add('abdo',mille?0:.16*g);both('an',.35*g,.2*g);both('pm',0,.18*g);both('pi',.3*g,.2*g);if(mille)q(i=>[0,i%2?.5:.28],ss(.1,.8,t));if(o.ailes)both('ai',0,0,-.5*g);return true}
      if(vol){r.y=.05*S(T*2)+.03*S(T*3+1);r.rz=.04*S(T+.4);r.rx=mode==='course'||mode==='marche'?.2:.03*S(T);add('abdo',.07*S(T*2-.8)-(mode==='course'?.12:0))}
      if(mode==='repos'){if(!vol){r.y=.012*H*S(T);r.rz=.01*S(T)}both('an',.14*nerf,.1*S(T*2));add('anL',.1*S(T*5),0);add('anR',.1*S(T*4+2),0);add('tete',.05*S(T),.14*S(T)*ss(.2,.9,Math.abs(S(T*.5))));both('pm',0,.1+.12*Math.max(0,S(T*4)));both('pi',0,.07*S(T),.05*S(T+1));both('pn',0,.06*S(T));add('abdo',.04*S(T*2));q(i=>mille?[0,.05*S(T-i*.7)]:[.03*S(T-i*.4),.05*S(T-i*.5)],1)}
      else if(mode==='marche'||mode==='course'){const k=mode==='course'?1.3:1;if(!vol){r.y=-.04*H+.02*H*k*C(T*2);r.rz=.022*k*S(T);add('corps',0,.03*k*S(T));add('abdo',.03*S(T*2-.6),-.06*k*S(T-.5));add('tete',-.02*S(T*2),-.03*k*S(T))}both('an',.12*S(T+.5),.1*S(T));both('pm',0,.1);if(mille){add('tete',0,.16*S(T));add('abdo',0,-.1*S(T-1));q(i=>[0,-.17*S(T-1.6-i*.75)],1)}else q(i=>[0,.05*S(T-i*.5)],1)}
      else if(mode==='touche'){const k=S(Math.min(1,t)*PI);if(!vol)r.y=-.12*H*k;r.z=-.1*k;r.rz+=.12*k;add('tete',-.2*k,.3*k);both('an',-.5*k,.3*k)}
      else if(mode==='attaque'){r.z=(vol?-.24:-.13)*w+.34*h;if(!vol)r.y=.1*H*w-.12*H*h;r.rx=(vol?-.5:-.2)*w+(vol?-.72:mille?-.05:.16)*h;add('tete',-.22*w+.3*h);both('pm',0,.6*w-.16*h);both('an',-.4*w-.3*h);add('abdo',-.3*w+(vol?-.85:.1)*h);add('piR',-.5*w-.1*h,.45*w-.5*h);add('pnR',0,.3*w-.4*h);add('piL',-.2*w,-.2*w+.4*h);if(mille)q(i=>[0,.14*w*(i%2?1:-1)],1);else q(i=>[-.12*w+.24*h,0],1)}
      else if(mode==='cri'){const k=ss(0,.2,t)*(1-ss(.8,1,t));r.rx=-.2*k;if(!vol)r.y=.1*H*k;both('pi',-.35*k,.35*k);both('pn',0,.2*k);both('pm',0,.5*k+S(t*60)*.1*k);both('an',-.3*k,.1*S(t*60)*k)}
      if(o.ailes)both('ai',.12*S(T*60),0,.55*S(T*60+.9));return true},
    /* appuis : où se trouve chaque pied à cet instant */
    appuis(mode,t,k){const g=R[mode],w=ss(0,.33,t)*(1-ss(.37,.47,t)),h=ss(.36,.46,t)*(1-ss(.6,1,t));L.forEach((l,i)=>{const P=l.T.copy(l.F);l.pi=0;l.w=1;
        if(mode==='mort'){if(rampe){const u=ss(.05,.45,t);P.x+=l.g*.07*u;P.z+=(l.av?.12:-.16)*u;l.pi=(l.av?0:.25)*u}else if(quad){const u=ss(.02,.3,t);P.z+=(l.av?.34:-.2)*H*u;P.x+=l.g*.12*H*u;l.w=1-ss(.2,.46,t)}else l.w=1}
        else if(vol){l.w=0}
        else if(g){const u=((t+(mode==='course'?l.ph2:l.ph))%1+1)%1;if(u<g.b)P.z+=g.a*(1-2*u/g.b);else{const s=(u-g.b)/(1-g.b),z=s*s*(3-2*s);P.z+=g.a*(2*z-1);P.y+=g.h*Math.pow(S(s*PI),.8);l.pi=quad?(rampe?.5:1)*(.95*S(Math.min(1,s*1.25)*PI)*(1-s*.4)-.22*ss(.7,1,s)):0}if(quad&&!rampe&&u<g.b)l.pi=.35*ss(.75,1,u/g.b)}
        else if(mode==='attaque'){if(quad&&!l.av&&!rampe&&!o.patte)P.z+=.3*ss(.5,.6,t)*(1-ss(.8,1,t));if(o.patte&&l.av){if(l.g>0){P.y+=.95*H*w+.28*H*h;P.z+=.12*H*w+.62*H*h;P.x+=.24*H*w-.5*H*h;l.pi=-.7*w+.5*h}else{P.y+=.34*H*w;P.z+=.1*H*w+.22*h;l.pi=.4*w}}else if(quad&&l.av){P.z+=(rampe?.1:.42)*ss(.36,.46,t)*(1-ss(.8,1,t));P.y+=.12*H*S(ss(.34,.47,t)*PI)}else if(ins&&i<2&&!mille){P.y+=.3*H*w*1.4+.1*H*h;P.z+=.08*w+.2*h;P.x*=1-.35*h}}
        else if(mode==='cri'&&quad&&l.av&&l.g>0&&!rampe){const u=(t*3)%1,c=ss(0,.1,t)*(1-ss(.9,1,t));P.z+=(u<.55?.16-.42*u/.55:-.26+.42*(u-.55)/.45)*H*c;P.y+=(u<.55?.01:.13*S((u-.55)/.45*PI))*H*c;l.pi=(u<.55?.3:.6)*c}
        else if(mode==='repos'&&ins&&!mille){/* de temps en temps, une patte tâte le sol */const u=(t*2+i*.37)%1;if(u<.09&&i%3===0)P.y+=.05*S(u/.09*PI)}
        if(ins&&mode==='mort'){const g2=ss(.18,.85,t),y=ventre*(mille?1.2:vol?.35:1.6)+.03*S(t*40+i*2)*(1-t);P.lerp(c.set(l.J[0].x+(l.F.x-l.J[0].x)*.42,y*(1+.3*(i%3)),l.J[0].z+(l.F.z-l.J[0].z)*.3),g2)}
        if(api.bond>.04&&ins&&!mille){const m=Math.min(1,api.bond*3);if(i>3){P.z-=.34*m;P.y+=(H*.35+.02)*m;P.x*=1-.25*m}else{P.y+=H*.55*m;P.z-=.1*m;P.x*=1-.3*m}}
        if(k<1){P.lerpVectors(l.T0,P,k);l.w=l.w0+(l.w-l.w0)*k;l.pi=l.pi0+(l.pi-l.pi0)*k}l.der.copy(P);l.wd=l.w;l.pd=l.pi})},
    fige(){for(const l of L){l.T0.copy(l.der);l.w0=l.wd===undefined?1:l.wd;l.pi0=l.pd||0}},
    /* place chaque patte sur son appui */
    pose(){for(const l of L){if(l.w<.004)continue;const m0=mats[l.os[0]],W=d.copy(l.T);if(quad){/* le pied se déroule autour de sa pointe */q.setFromEuler(E.set(l.pi,0,0));e.copy(l.A).sub(l.F).applyQuaternion(q);W.add(e)}
        const A0=a.copy(l.J[0]).applyMatrix4(m0);
        if(l.os.length===1){b.copy(l.F).applyMatrix4(m0).sub(A0).normalize();c.copy(W).sub(A0).normalize();q.setFromUnitVectors(b,c);if(l.w<1)q.slerp(q2.identity(),1-l.w);mats[l.os[0]].premultiply(tourne(0,A0,A0));continue}
        const fin=quad?l.J[2]:l.F,K0=V3().copy(l.J[1]).applyMatrix4(mats[l.os[1]]),F0=V3().copy(fin).applyMatrix4(mats[l.os[1]]);if(l.w<1)W.lerpVectors(F0,W,l.w);
        const dv=V3().subVectors(W,A0);let Ln=dv.length();const mx=(l.l1+l.l2)*.997,mn=Math.abs(l.l1-l.l2)+.01;Ln=Math.min(mx,Math.max(mn,Ln));dv.normalize();const x=(l.l1*l.l1-l.l2*l.l2+Ln*Ln)/(2*Ln),y=Math.sqrt(Math.max(0,l.l1*l.l1-x*x));
        /* le genou garde le côté qu'il a au repos */const r0=V3().subVectors(l.J[1],l.J[0]),ax=V3().subVectors(fin,l.J[0]).normalize();r0.addScaledVector(ax,-r0.dot(ax));if(r0.length()<.015)r0.set(0,0,l.av?-1:1);r0.normalize().transformDirection(mats[l.par]);r0.addScaledVector(dv,-r0.dot(dv)).normalize();
        const Kn=V3().copy(A0).addScaledVector(dv,x).addScaledVector(r0,y),Fn=V3().copy(A0).addScaledVector(dv,Ln);
        q.setFromUnitVectors(b.subVectors(K0,A0).normalize(),c.subVectors(Kn,A0).normalize());tourne(0,A0,A0);mats[l.os[0]].premultiply(M);mats[l.os[1]].premultiply(M);if(quad)mats[l.os[2]].premultiply(M);
        const F1=V3().copy(fin).applyMatrix4(mats[l.os[1]]);q.setFromUnitVectors(b.subVectors(F1,Kn).normalize(),c.subVectors(Fn,Kn).normalize());tourne(0,Kn,Kn);mats[l.os[1]].premultiply(M);if(quad){mats[l.os[2]].premultiply(M);/* pied à plat, ou déroulé */q.setFromEuler(E.set(l.pi,0,0));if(l.w<1){mats[l.os[2]].decompose(e,q2,c);q.slerp(q2,1-l.w)}N.makeTranslation(-l.J[2].x,-l.J[2].y,-l.J[2].z);mats[l.os[2]].makeRotationFromQuaternion(q).setPosition(Fn).multiply(N)}}}};
  return api}

const DUREE={repos:4.4,marche:1.2,course:.7,attaque:1.0,cri:1.9,mort:2.1,touche:.35};
/* ---------- un monstre prêt à afficher ---------- */
function creer(D,o={}){const J=D.bones.length,I={};D.bones.forEach((b,i)=>I[b[0]]=i);const buf=new Float32Array(J*12),tex=new THREE.DataTexture(buf,J*3,1,THREE.RGBAFormat,THREE.FloatType);tex.minFilter=tex.magFilter=THREE.NearestFilter;
  const uni={bT:{value:tex},bN:{value:J*3},dT:{value:textures()},fin:{value:D.opt.fin||0},dF:{value:D.opt.grain||2.6},tps:{value:0},uF:{value:D.opt.poilF||70},lon:{value:D.opt.poil||.05},lum:{value:D.opt.lum||1.6},rel:{value:D.opt.relief||1.1}};
  const M=skinIt(new THREE.MeshStandardMaterial({color:16777215,transparent:!!D.opt.ailes}),uni,{}),mesh=new THREE.Mesh(geo(D.h),M),G=new THREE.Group();mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;mesh.customDepthMaterial=skinIt(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}),uni,{prof:1});G.add(mesh);
  if(D.opt.poil){const c=new THREE.Mesh(meches(D,Math.round((D.opt.brins||6000)*(o.poils||1))),skinIt(new THREE.MeshStandardMaterial({color:16777215,side:THREE.DoubleSide}),Object.assign({},uni,{rel:{value:.25}}),{brin:1}));c.receiveShadow=true;c.frustumCulled=false;G.add(c)}
  /* --- bras des humains : l'arme se place devant le corps, les mains la rejoignent, les coudes évitent le torse */
  const bras=(()=>{const o=D.opt;if(!o.tronc)return null;const T=o.tronc,nA=T.n,nY=T.r.length/nA,V3=(x,y,z)=>new THREE.Vector3(x,y,z),pb=n=>V3(...D.bones[I[n]][1]),inv={},P=V3();
    const JR={};for(const g of'LR')JR[g]={S:pb('ep'+g),E:pb('co'+g),W:pb('po'+g)};
    /* profondeur d'enfoncement d'une boule (centre, rayon) dans le torse, en mètres */
    const prof=(p,ray)=>{let m=-1;for(const[n,a,b]of T.os){P.copy(p).applyMatrix4(inv[n]);if(P.y<a-.03||P.y>b+.03)continue;const j=Math.min(Math.max((P.y-T.y0)/T.dy,0),nY-1.001),j0=j|0,u=j-j0,zc=T.zc[j0]*(1-u)+T.zc[j0+1]*u,dx=P.x,dz=P.z-zc,k=((Math.atan2(dx,dz)/(2*Math.PI)+1)%1)*nA,k0=k|0,w=k-k0,k1=(k0+1)%nA,R=(T.r[j0*nA+k0]*(1-w)+T.r[j0*nA+k1]*w)*(1-u)+(T.r[(j0+1)*nA+k0]*(1-w)+T.r[(j0+1)*nA+k1]*w)*u;m=Math.max(m,R+ray-Math.hypot(dx,dz))}return m};
    const maj=()=>{for(const[n]of T.os)inv[n]=(inv[n]||new THREE.Matrix4()).copy(mats[I[n]]).invert()};
    const q3=V3(),chaine=(S,E,W)=>{let m=-1;for(const t of[.55,.75,.95])m=Math.max(m,prof(q3.lerpVectors(S,E,t),T.ra[0]));for(const t of[.2,.5,.8,1.05])m=Math.max(m,prof(q3.lerpVectors(E,W,t),T.ra[1]-.006*t));return m};
    const tourne=(n,o0,d0,o1,d1)=>{const q1=new THREE.Quaternion().setFromUnitVectors(d0.clone().normalize(),d1.clone().normalize()),X=new THREE.Matrix4().makeTranslation(o1.x,o1.y,o1.z).multiply(new THREE.Matrix4().makeRotationFromQuaternion(q1)).multiply(new THREE.Matrix4().makeTranslation(-o0.x,-o0.y,-o0.z));mats[I[n]].premultiply(X);return X};
    /* place le poignet en C ; le coude part de la direction po et pivote juste assez pour sortir du torse */
    const deux=(g,C,po)=>{const j=JR[g],S=j.S.clone().applyMatrix4(mats[I['ep'+g]]),l1=j.S.distanceTo(j.E),l2=j.E.distanceTo(j.W),dv=C.clone().sub(S),L=Math.max(Math.abs(l1-l2)+.02,Math.min(dv.length(),(l1+l2)*.992));dv.normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),hh=Math.sqrt(Math.max(0,l1*l1-x*x)),W=S.clone().addScaledVector(dv,L),b=po.clone().addScaledVector(dv,-po.dot(dv)).normalize(),n=V3().crossVectors(dv,b),El=f=>S.clone().addScaledVector(dv,x).addScaledVector(b,hh*Math.cos(f)).addScaledVector(n,hh*Math.sin(f)),d=f=>chaine(S,El(f),W);
      const M0=mem[g],su=M0&&M0.m===mode_&&Math.abs(M0.t-t_)<.06;let f0=su?M0.f:0;if(f0){for(let k=0;k<4;k++)if(d(f0*.93)<=0)f0*=.93;if(Math.abs(f0)<.03)f0=0}let f=f0,best=d(f0);if(best>0){let ok=null,mi=[best,f0];for(let k=1;k<=22&&ok===null;k++)for(const s of[1,-1]){const e=f0+s*k*.13,v=d(e);if(v<mi[0]-.0005)mi=[v,e];if(v<=0){ok=e;break}}if(ok!==null){let a=ok-Math.sign(ok-f0)*.13,c=ok;for(let k=0;k<6;k++){const m=(a+c)/2;if(d(m)<=0)c=m;else a=m}f=c}else f=mi[1];best=d(f)}mem[g]={f,m:mode_,t:t_};
      const E1=El(f),E0=j.E.clone().applyMatrix4(mats[I['ep'+g]]);tourne('ep'+g,S,E0.clone().sub(S),S,E1.clone().sub(S));const e0=j.E.clone().applyMatrix4(mats[I['co'+g]]),w0=j.W.clone().applyMatrix4(mats[I['co'+g]]),X=tourne('co'+g,e0,w0.clone().sub(e0),E1,W.clone().sub(E1));mats[I['po'+g]].premultiply(X);return best};
    const mem={};let mode_='',t_=0;const joint=(g,n,k)=>JR[g][k].clone().applyMatrix4(mats[I[n+g]]),ech=T.k;
    return (mode,t)=>{mode_=mode;t_=t;maj();if(mode==='mort'||mode==='cri'&&!o.lourd&&!o.pistolet){for(const g of'LR')degage(g);return}
      const mid=joint('L','ep','S').add(joint('R','ep','S')).multiplyScalar(.5),A=D.arme||{k:0,rec:0},k=A.k*A.k*(3-2*A.k),mix=(a,b)=>a.map((x,i)=>x+(b[i]-x)*k),arme=o.lourd||o.pistolet;
      if(arme&&o.prise){const[g0,d0,u0]=o.prise.map(a=>V3(...a));let gp,F;
        if(o.lourd){const ep=o.epaule;const po=o.port;gp=mix(po?po.slice(0,3):ep?[-.12,-.33,.33]:[-.16,-.34,.28],ep?[-.115,.03,.335]:[-.16,-.29,.27]);F=mix(po?po.slice(3):ep?[.42,-.3,1]:[.3,-.22,1],[.02,0,1])}
        else{gp=mix([-.2,-.36,.2],[-.045,.035,.47]);F=mix([.05,-.55,1],[0,0,1])}
        const f=V3(F[0],F[1]+.1*A.rec*(o.lourd===2?.25:1),F[2]).normalize(),up=V3(0,1,0).addScaledVector(f,-f.y).normalize(),base=(a,b)=>new THREE.Matrix4().makeBasis(a,b,V3().crossVectors(a,b)),G=mid.clone().add(V3(gp[0]*ech,gp[1]*ech,(gp[2]-.03*A.rec)*ech+(T.av||0))),H=new THREE.Matrix4().makeTranslation(G.x,G.y,G.z).multiply(base(f,up)).multiply(base(d0,u0).transpose()).multiply(new THREE.Matrix4().makeTranslation(-g0.x,-g0.y,-g0.z));
        const Wr=JR.R.W.clone().applyMatrix4(H);deux('R',Wr,V3(-.55,-1,-.25));const Wf=joint('R','co','W');H.premultiply(new THREE.Matrix4().makeTranslation(Wf.x-Wr.x,Wf.y-Wr.y,Wf.z-Wr.z));mats[I.poR].copy(H);
        let C=null;if(o.appui)C=V3(...o.appui).applyMatrix4(H);else if(o.pistolet&&k>.001){const a=G.clone().addScaledVector(up,-.045*ech).add(V3(.035*ech,0,-.075*ech));C=joint('L','co','W').lerp(a,k)}
        if(C){const S=joint('L','ep','S'),E=joint('L','co','E'),W=joint('L','co','W'),p0=E.sub(S.lerp(W,.5)).normalize();deux('L',C,o.appui?V3(.5,-1,-.1):p0.lerp(V3(.5,-1,-.1).normalize(),k))}else degage('L')}else for(const g of'LR')degage(g)};
    /* bras libres : on ne touche à rien tant qu'ils ne rentrent pas dans le corps */
    function degage(g){const S=joint(g,'ep','S'),E=joint(g,'co','E'),W=joint(g,'co','W');if(chaine(S,E,W)<=0)return;const b=T.os[0][0],c=pb('torse').applyMatrix4(mats[I.torse]);let C=W.clone();for(let i=0;i<12;i++){const p=Math.max(prof(C,T.ra[1]-.004),prof(q3.lerpVectors(E,C,.8),T.ra[1]-.003));if(p<=0)break;const d=V3(C.x-c.x,0,C.z-c.z);if(d.length()<.02)d.set(g==='L'?1:-1,0,.4);C.addScaledVector(d.normalize(),p+.002)}const po=E.clone().sub(S.clone().lerp(W,.5));for(let i=0;i<4;i++){const r=deux(g,C,po);if(r<=.003)break;C.add(V3(C.x-c.x,0,C.z-c.z).normalize().multiplyScalar(r+.004))}}
  })();
  /* niveaux de détail : mêmes sommets, listes de triangles plus courtes. 0 = de près, 1 = moyen, 2 = loin */
  const nivs=[mesh.geometry.index],brins=G.children.filter(x=>x!==mesh);for(const s of D.leger||[]){const I0=new Uint16Array(bytes(s.i)),J=new Uint16Array(I0.length);for(let i=0;i<J.length;i++)J[i]=mesh.geometry.map[I0[i]];nivs.push(new THREE.BufferAttribute(J,1))}
  let niv=0;const niveau=n=>{n=Math.min(n,nivs.length-1);if(n===niv)return;niv=n;mesh.geometry.setIndex(nivs[n]);mesh.castShadow=n<2;for(const b of brins){const nb=b.geometry.index.count/9,lo=(D.opt.poil||0)>.1;b.visible=n<2||lo;b.geometry.setDrawRange(0,n?Math.min(nb,n===1?(lo?4500:2500):1000)*9:Infinity)}};
  const api_={bas:0};const mats=D.bones.map(()=>new THREE.Matrix4()),A=new THREE.Matrix4(),B=new THREE.Matrix4(),E=new THREE.Euler(),q=new THREE.Quaternion(),one=new THREE.Vector3(1,1,1),v=new THREE.Vector3(),qf=new THREE.Quaternion(),AY=new THREE.Vector3(0,1,0);
  const QB=D.opt.q?D.bones.map(b=>new THREE.Quaternion(...(D.opt.q[b[0]]||[0,0,0,1]))):0,QI=QB&&QB.map(x=>x.clone().invert());const BR_=['epL','coL','poL','epR','coR','poR'],QL=D.bones.map(()=>new THREE.Quaternion()),QV=QL.map(x=>x.clone()),QF=QL.map(x=>x.clone()),RV=[0,0,0,0],RF=[0,0,0,0],FD={k:null,t0:0,vu:-9};
  /* enchaînement fondu : on part de la pose affichée, jamais d'un saut */
  D.pat=null;const pat=D.pat=pattes(D,mats,I,mesh);if(pat)api_.pat=pat;let ry0=null,ryt=0,tour=0;const calc=(mode,t,loco)=>{D.pat=pat;if(mode==='touche'&&!pat&&!api_.mv)mode='repos';if(D.opt.tronc&&mode==='cri'&&(D.opt.lourd||D.opt.pistolet))mode='repos';const{a,r}=poser(D,mode,t,I);D.bones.forEach(([,p,par],b)=>{E.set(a[b][0]+(b?0:r.rx||0),a[b][1],a[b][2]+(b?0:r.rz||0));q.setFromEuler(E);if(QB){q.multiply(QB[b]);if(b)q.premultiply(QI[par])}QL[b].copy(q)});api_.arme=D.arme;const K=api_.mv&&api_.mv(QL,r,a,mode,t,loco)||mode,now=MO.h?MO.h():-1;
    if(now>=0){if(K!==FD.k){const ok=FD.k!==null&&now-FD.vu<.4&&now>=FD.vu;FD.k=K;FD.t0=ok?now:-9;FD.d=mode==='mort'||mode==='touche'?.12:mode==='attaque'?.14:.24;if(pat){if(ok&&pat.vu)pat.fige();FD.t0=ok&&pat.vu?now:-9}if(ok){QV.forEach((x,b)=>QF[b].copy(x));for(let i=0;i<4;i++)RF[i]=RV[i]}}FD.vu=now;let k=Math.min(1,Math.max(0,(now-FD.t0)/FD.d));if(k<1){k=k*k*(3-2*k);QL.forEach((x,b)=>{qf.copy(QF[b]).slerp(x,k);x.copy(qf)})}const R=[r.x||0,r.y||0,r.z||0,r.v||0];for(let i=0;i<4;i++)R[i]=RF[i]*(1-k)+R[i]*k;r.x=R[0];r.y=R[1];r.z=R[2];r.v=R[3];QL.forEach((x,b)=>QV[b].copy(x));for(let i=0;i<4;i++)RV[i]=R[i];FD.kk=k;
      /* le corps se courbe dans les virages */if(!api_.mv&&D.opt.type!=='ver'){const y=G.rotation.y,dt=now-ryt;if(ry0!==null&&dt>0&&dt<.3){const d=((y-ry0+PI*3)%(PI*2)+PI*2)%(PI*2)-PI;tour+=(Math.max(-3,Math.min(3,d/dt))-tour)*Math.min(1,dt*7)}else if(!(dt<.3))tour=0;if(!(dt===0)){ry0=y;ryt=now}const c=mode==='mort'?0:tour;if(Math.abs(c)>.01)for(const[n,g]of[['torse',.05],['cou',.1],['tete',.1],['abdo',-.07],['q0',-.1],['q1',-.1],['q2',-.08],['q3',-.06]])if(I[n]!==undefined){qf.setFromAxisAngle(AY,c*g);QL[I[n]].premultiply(qf)}}}
    D.bones.forEach(([,p,par],b)=>{A.compose(v.set(...p),QL[b],one);if(!b){A.elements[12]+=r.x||0;A.elements[13]+=r.y||0;A.elements[14]+=r.z||0}B.makeTranslation(-p[0],-p[1],-p[2]);A.multiply(B);if(b)mats[b].multiplyMatrices(mats[par],A);else mats[b].copy(A)});if(pat){pat.appuis(mode,t,now>=0?FD.kk:1);pat.vu=1;pat.pose()}
    if(D.opt.tronc){bras(mode,t);if(now>=0)for(const n of BR_){const i=I[n],p=D.bones[i][2];qf.setFromRotationMatrix(mats[p]).invert();QV[i].setFromRotationMatrix(mats[i]).premultiply(qf)}}else if(D.opt.appui&&mode!=='mort'){/* main gauche sur l'arme : bras à deux os vers le point d'appui */
      const Pb=n=>new THREE.Vector3(...D.bones[I[n]][1]),W=(n,k)=>Pb(k||n).applyMatrix4(mats[I[n]]),S0=W('epL'),C=new THREE.Vector3(...D.opt.appui).applyMatrix4(mats[I.poR]),l1=Pb('epL').distanceTo(Pb('coL')),l2=Pb('coL').distanceTo(Pb('poL')),dv=C.clone().sub(S0),L=Math.min(dv.length(),(l1+l2)*.995);dv.normalize();
      const x=(l1*l1-l2*l2+L*L)/(2*L),hh=Math.sqrt(Math.max(0,l1*l1-x*x)),po=new THREE.Vector3(.55,-1,-.1);po.addScaledVector(dv,-po.dot(dv)).normalize();const El=S0.clone().addScaledVector(dv,x).addScaledVector(po,hh),Fi=S0.clone().addScaledVector(dv,L),tr=(n,o,to,ch)=>{const c=W(n),q1=new THREE.Quaternion().setFromUnitVectors(W(n,ch).sub(c).normalize(),to.clone().sub(o).normalize()),X=new THREE.Matrix4().makeTranslation(o.x,o.y,o.z).multiply(new THREE.Matrix4().makeRotationFromQuaternion(q1)).multiply(new THREE.Matrix4().makeTranslation(-c.x,-c.y,-c.z));mats[I[n]].premultiply(X)};
      tr('epL',S0,El,'coL');tr('coL',El,Fi,'poL');mats[I.poL].copy(mats[I.coL])}
    let lo=0;if(!r.air){lo=1e9;for(const[b,x,y,z]of r.die?D.feet.concat(D.flat):D.feet){v.set(x,y,z).applyMatrix4(mats[b]);lo=Math.min(lo,v.y)}}
    lo-=r.v||0;if(api_.vr)lo=api_.vr(mats,I,lo);
    for(let b=0;b<J;b++){const e=mats[b].elements;for(let i=0;i<3;i++)for(let c=0;c<4;c++)buf[b*12+i*4+c]=e[c*4+i];buf[b*12+7]-=lo}tex.needsUpdate=true;api_.bas=lo;
    if(o.ailes)o.ailes(G,t)};
  const api={pas:m=>(pat?pat.pas(m):D.opt.type==='serpent'||D.opt.seg?D.opt.pas||1.2:1.4)*G.scale.x,G,mesh,mats,niveau,sol:api_,I,ou(n){const b=I[n];return new THREE.Vector3(...D.bones[b][1]).applyMatrix4(mats[b])},mode:'repos',t:0,uni,poser:calc,jouer(m){api.mode=m;api.t=0},maj(dt){api.t+=dt;uni.tps.value+=dt;const d=DUREE[api.mode]*(D.opt.vit||1)*(D.opt.lourd&&api.mode!=='repos'?1.35:1);let u=api.t/d;if(api.mode==='mort')u=Math.min(1,u);else if((api.mode==='attaque'||api.mode==='cri')&&u>1&&!api.boucle){api.jouer('repos');u=0}calc(api.mode,api.mode==='mort'?u:u%1)}};calc('repos',0);return api}
return{oct,fbx,creer,textures,DUREE}})();

;
/* PNJ humains : corps Microsoft Rocketbox (licence MIT), habillage maison */
const HU={};
HU.tex=(u,srgb)=>new Promise((ok,ko)=>new THREE.TextureLoader().load(u,t=>{if(srgb)t.encoding=THREE.sRGBEncoding;t.anisotropy=8;t.wrapS=t.wrapT=THREE.RepeatWrapping;ok(t)},0,ko));
HU.charger=async function(k,D,niveau='hipoly'){
  const b=MO.fbx(D.fbx),o=new THREE.FBXLoader().parse(b,''),T={};
  for(const n in D.tex)T[n]=await HU.tex(D.tex[n],/color/.test(n));
  const info=[],os={};o.traverse(m=>{if(m.isBone)os[m.name]=m});const del=[];
  o.traverse(m=>{if(!m.isMesh)return;info.push([m.name,(m.geometry.index?m.geometry.index.count:m.geometry.attributes.position.count)/3,[].concat(m.material).map(x=>x.name).join('+')]);if(!m.name.toLowerCase().includes('_'+niveau)&&!m.name.toLowerCase().startsWith(niveau)){del.push(m);return}
    const f=x=>{const n=x.name.toLowerCase(),p=/head/.test(n)?'head':/opac/.test(n)?'opacity':'body';if(p==='opacity')return new THREE.MeshStandardMaterial({name:p,map:T.opacity_color,alphaTest:.45,side:THREE.DoubleSide,roughness:.75,emissive:'#ffffff',emissiveMap:T.opacity_color,emissiveIntensity:.45});return new THREE.MeshStandardMaterial({name:p,map:T[p+'_color'],normalMap:T[p+'_normal'],roughness:p==='head'?.62:.8,metalness:0,skinning:true})};
    m.material=Array.isArray(m.material)?m.material.map(f):f(m.material);[].concat(m.material).forEach(x=>x.skinning=true);m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false});
  del.forEach(m=>m.parent.remove(m));o.updateMatrixWorld(true);const B=new THREE.Box3().setFromObject(o),h=B.max.y-B.min.y;if(h>10)o.scale.multiplyScalar(.01);o.updateMatrixWorld(true);
  const G=new THREE.Group();G.add(o);return{G,o,os,info,h}};
const OS_={Pelvis:'bassin',Spine:'bassin',Spine1:'ventre',Spine2:'torse',Neck:'cou',Head:'tete'};for(const g of'LR')Object.assign(OS_,{[g+'_UpperArm']:'ep'+g,[g+'_Forearm']:'co'+g,[g+'_Hand']:'po'+g,[g+'_Thigh']:'ha'+g,[g+'_Calf']:'ge'+g,[g+'_Foot']:'ch'+g});
/* attache l'équipement et fait suivre le corps : même squelette, mêmes animations que les monstres */
/* goules conscientes : nez rongé, joues creusées, oreilles fondues */
HU.ravager=function(m,r){let M;m.o.traverse(x=>{if(x.isMesh)M=x});const A=M.geometry.attributes.position,mw=M.matrixWorld.clone(),iv=mw.clone().invert(),p=new THREE.Vector3(),[nx,ny,nz]=r.nez;for(let i=0;i<A.count;i++){p.fromBufferAttribute(A,i).applyMatrix4(mw);if(p.y<r.zl*0+ny-.12||p.z<-.09)continue;let c=0;
 if(p.z>r.zl-.012){const w=Math.exp(-(Math.pow(p.x/.021,2)+Math.pow((p.y-ny-.004)/.021,4)));if(p.z>r.zl&&w>.02){p.z-=(p.z-r.zl)*r.kn*w;c=1}}
 for(const[x,y]of r.joue){const w=Math.exp(-(Math.pow((p.x-x)/.017,2)+Math.pow((p.y-y)/.02,2)));if(p.z>nz-.09&&w>.03){p.x-=Math.sign(x)*r.kj*w;p.z-=r.kj*.8*w;c=1}}
 const ax=Math.abs(p.x);if(ax>r.xo&&p.y>r.yo[0]&&p.y<r.yo[1]){p.x=Math.sign(p.x)*(r.xo+(ax-r.xo)*r.ko);c=1}
 if(c){p.applyMatrix4(iv);A.setXYZ(i,p.x,p.y,p.z)}}A.needsUpdate=true};
/* gilets épais affinés : décalages calculés par habits.py, en dixièmes de millimètre */
HU.mincir=function(m,b){let M;m.o.traverse(x=>{if(x.isMesh)M=x});const d=new Int16Array(MO.oct(b).buffer),A=M.geometry.attributes.position,mw=M.matrixWorld.clone(),iv=mw.clone().invert(),p=new THREE.Vector3();if(d.length!==A.count*3){console.error('mince : tailles différentes');return}for(let i=0;i<A.count;i++){if(!(d[3*i]||d[3*i+1]||d[3*i+2]))continue;p.fromBufferAttribute(A,i).applyMatrix4(mw);p.x+=d[3*i]/1e4;p.y+=d[3*i+1]/1e4;p.z+=d[3*i+2]/1e4;p.applyMatrix4(iv);A.setXYZ(i,p.x,p.y,p.z)}A.needsUpdate=true};
HU.habiller=function(m,gear){if(gear.opt.mince)HU.mincir(m,gear.opt.mince);if(gear.opt.ravage)HU.ravager(m,gear.opt.ravage);if(gear.opt.cache)m.o.traverse(x=>{if(x.isMesh){const p=x.geometry.attributes.position;for(const t of gear.opt.cache)for(let i=1;i<3;i++)p.setXYZ(t*3+i,p.getX(t*3),p.getY(t*3),p.getZ(t*3));p.needsUpdate=true}});m.o.traverse(x=>{if(x.isMesh&&!m.lin){m.lin=new THREE.Matrix3().setFromMatrix4(x.matrixWorld);m.mw=x.matrixWorld.clone();m.rp={};for(const n in m.os)m.rp[n.slice(6)]=new THREE.Vector3().setFromMatrixPosition(m.os[n].matrixWorld)}});const a=MO.creer(gear);m.G.add(a.G);m.eq=a;const inv=m.o.matrixWorld.clone().invert(),L=[];
  m.o.traverse(b=>{if(!b.isBone)return;let p=b,n;while(p&&!(n=OS_[p.name.slice(6)]))p=p.parent&&p.parent.isBone?p.parent:null;L.push({b,i:a.I[n||'bassin'],B:b.matrixWorld.clone(),n:b.name.slice(6),d:null})});
  // fermeture des doigts : axe perpendiculaire au doigt, vers la paume
  const by={},pos=n=>new THREE.Vector3().setFromMatrixPosition(by[n].B);L.forEach(x=>by[x.n]=x);
  for(const g of'LR'){const W=pos(g+'_Hand'),f=pos(g+'_Finger12').sub(pos(g+'_Finger1')).normalize(),ac=pos(g+'_Finger4').sub(pos(g+'_Finger1')).normalize(),pal=new THREE.Vector3().crossVectors(f,ac).normalize();if(pal.y>0)pal.negate();
    const ferme=g==='R'?(gear.opt.pistolet||gear.opt.lourd?1:.3):(gear.opt.lourd?.8:.3);for(let d=0;d<5;d++)for(const j of['','1','2']){const x=by[`${g}_Finger${d}${j}`];if(!x)continue;const F=pos(`${g}_Finger${d}2`).sub(pos(`${g}_Finger${d}`)).normalize(),ax=new THREE.Vector3().crossVectors(F,pal).normalize();const w0=(d?[1.05,1.35,.95][j||0]:[.35,.5,.6][j||0]);x.r=new THREE.Quaternion().setFromAxisAngle(ax,w0*ferme);(m.doigts=m.doigts||[]).push({g,d,x,ax,w0});x.p=by[j===''?`${g}_Hand`:j==='1'?`${g}_Finger${d}`:`${g}_Finger${d}1`]}}
  const M=new THREE.Matrix4(),T=new THREE.Matrix4(),v=new THREE.Vector3(),q=new THREE.Quaternion();L.forEach(x=>{x.b.matrixAutoUpdate=false;x.D=new THREE.Matrix4()});
  m.suivre=()=>{const bas=a.sol.bas;m.o.updateMatrixWorld(true);const P=m.G.matrixWorld;for(const x of L){
      if(x.r){const o=v.setFromMatrixPosition(x.B);M.makeTranslation(o.x,o.y,o.z);T.makeRotationFromQuaternion(x.r);M.multiply(T);T.makeTranslation(-o.x,-o.y,-o.z);M.multiply(T);x.D.multiplyMatrices(x.p.D,M)}else x.D.copy(a.mats[x.i]);
      x.w=x.w||new THREE.Matrix4();x.w.multiplyMatrices(x.D,x.B);x.w.elements[13]-=bas;x.w.premultiply(P)}
    for(const x of L){const p=x.b.parent;let pw=p.matrixWorld;const k=L.find(y=>y.b===p);if(k)pw=k.w;x.b.matrix.copy(pw).invert().multiply(x.w)}m.G.updateMatrixWorld(true)};
  const tp=new THREE.Vector3(...gear.bones[a.I.tete][1]),Rt=new THREE.Matrix4(),T1=new THREE.Matrix4();
  m.poser=(mode,t)=>{a.poser(mode,t);if(m.hoche&&mode!=='mort'){Rt.makeRotationFromEuler(new THREE.Euler(...m.hoche));T1.makeTranslation(tp.x,tp.y,tp.z);T1.multiply(Rt);Rt.makeTranslation(-tp.x,-tp.y,-tp.z);a.mats[a.I.tete].multiply(T1.multiply(Rt))}m.suivre()};m.poser('repos',0);return m};
/* retire du corps les pièces déjà prises (ids) */
HU.montrer=function(m,gear,pris){const g=m.eq.mesh.geometry;m.idx=m.idx||g.index.array.slice();const out=[];for(const[id,a,n]of gear.opt.objets)if(!pris.includes(id))for(let i=a;i<a+n;i++)out.push(m.idx[i]);g.setIndex(new THREE.BufferAttribute(new m.idx.constructor(out),1))};

;
/* niveaux de détail des humains : corps + équipement */
HU.preparer=function(m,gear,L){let M;m.o.traverse(x=>{if(x.isMesh)M=x});const g=M.geometry,mk=(I,G)=>({i:new THREE.BufferAttribute(I,1),g:G}),u16=s=>new Uint16Array(MO.oct(s).buffer);
  // niveau 0 : même forme, mais un seul appel de dessin par matière
  const par={};for(const x of g.groups.length?g.groups:[{start:0,count:g.attributes.position.count,materialIndex:0}])(par[M.material[x.materialIndex]&&M.material[x.materialIndex].name||'body']=par[M.material[x.materialIndex]&&M.material[x.materialIndex].name||'body']||{mi:x.materialIndex,l:[]}).l.push(x);
  const I0=new Uint16Array(g.attributes.position.count),G0=[];let k=0;for(const n in par){const s=k;for(const x of par[n].l)for(let i=0;i<x.count;i++)I0[k++]=x.start+i;G0.push({start:s,count:k-s,materialIndex:par[n].mi})}
  m.corps=M;m.nc=[mk(I0,G0),...L.corps.map(c=>mk(u16(c.i),c.g.map(([s,n,mi])=>({start:s,count:n,materialIndex:mi}))))];
  const map=m.eq.mesh.geometry.map,e0=m.eq.mesh.geometry.index.array;m.ne=[{i:e0,o:gear.opt.objets},...L.eq.map(e=>{const a=u16(e.i);for(let i=0;i<a.length;i++)a[i]=map[a[i]];return{i:a,o:e.o}})];m.pris=[];m.niv=-1;
  const pose=n=>{const e=m.ne[n];let a=e.i;if(m.pris.length){const out=[];for(const[id,s,c]of e.o)if(!m.pris.includes(id))for(let i=s;i<s+c;i++)out.push(e.i[i]);a=new e.i.constructor(out)}m.eq.mesh.geometry.setIndex(new THREE.BufferAttribute(a,1))};
  m.niveau=n=>{if(n===m.niv)return;m.niv=n;g.setIndex(m.nc[n].i);g.groups=m.nc[n].g;pose(n);M.castShadow=m.eq.mesh.castShadow=n<2};
  m.prendre=ids=>{m.pris=ids;pose(m.niv)};m.niveau(0);return m};
/* choix du niveau selon la distance, avec une marge pour éviter les clignotements */
HU.selon=function(niv,d,q=1){const a=[4.5*q,14*q];return d<a[0]*(niv===0?1.15:1)?0:d<a[1]*(niv<=1?1.12:1)?1:2};

/* le lecteur FBX glisse une lumière ambiante dans chaque personnage : on l'enlève, sinon la scène blanchit */
{const pr=HU.preparer;HU.preparer=function(m,...a){const r=pr.call(HU,m,...a),L=[];m.G.traverse(x=>{if(x.isLight)L.push(x)});for(const l of L)l.parent.remove(l);return r}}

;
/* Mouvements captés : Microsoft Rocketbox (MIT) ; chutes, impacts et coups : Quaternius, Universal Animation Library (CC0) */
MO.mv={"marche_m":{"n":29,"d":1.199669013187803,"pas":1.214,"b":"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","h":[0,898,-29,0,892,-30,0,886,-31,0,880,-32,0,874,-32,0,871,-29,0,868,-23,0,865,-15,0,864,-6,0,865,1,0,867,6,0,873,8,0,881,9,0,889,9,0,894,10,0,895,12,0,891,17,0,884,22,0,876,26,0,871,28,0,867,28,0,865,26,0,865,22,0,865,18,0,867,12,0,871,5,0,877,-2,0,884,-11,0,891,-20],"air":[3,3,3,3,3,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,9,8,7,6,5,4]},"marche_f":{"n":29,"d":1.199669013187803,"pas":1.456,"b":"1j4xPNk/0ET7RL0+YT6fPTRER0PvOQo+DUedOCNHZjfjQ3475kM2PO9Mz7Y8MEXL4FWKwb02D9IsXLyoEA+2BtsvKra5zTBOYa89IwtVdtqgsS0fO1Yw1WrCHEd6uvYz5koWx7tOddsj36X4qqZAVVw8bMFsxKBIybvoNcpECcD+RSi7wcPRNyQ+VDvPQExFgkQdPj4/5z3xQ9JCqjoiPgNHNDhoR4Y38ENfO/1DKzy4TEm1Ai4ay0ZVN78gNB7RBF2vqYgPPgaEK6+0eM9iUDO0qiqzUofTLroELM5PasfQwHVETLifMiVNxsteURTf9Nkm9DunKFNGPgHCvsPuRrC4VjO+RobDvEXrukPEYzh2PWg6vUHNRQJEfj0XQDQ+q0NbQmU7PT78RsY3qkepN/tDQzsQRCU8j0zNs6orAcunVOi8WjFB0OxdvqoREOgFPCc/s77RilJqut8yd04fy73AzDP7S1nBPL+zQQ22BzEpT5/Q31MQ48XUmO/vp45QWkDawrPC4kQRtiExREi6xuRFKLtxxKs4xzxrObFCUkZdQ+8830ClPlZD3UEhPGk++0ZIN+JH3zf/QzI7CkQ3PElMgLJzKbfK8FPcusUuUs+qXpurixAOBTYkHrKb0+BTWsCsOYRJ/cPrx6I7mkVzuhW+Ej8AtMovoFBP1ShWw+ZU0CTro6i8TS5CeMPYweZCcrO5LtRJQsp8RvK7McSgOBM8aTinQ9JGmUJuPJNBNz/1QlpB3TymPgFHuzYQSCY4/UMrO/BDXjzES3qxlycPyhtTTLmyLDXOAl/zq8wQKgOCIkexEtWSVArGeD/RQ7K9ltB0QwE8pLKovdY8YrKAL1tRe9kvWI3pPM305impFku3Q9HDKcEDQdawDCx0Sy7OkUdxvWLDLzhtO6E3bUQ9R+lBAzwnQrs/oULgQIA93z4KRzU2PEhlOPdDIzvpQ3Q84EqNsAkmEclAUje4MysHzYFeP6toENr/ESTHsR7TXFOly2ZEFT6FuJnW90YAOGavMr4/O4ax1TB3UU7dE1pF653LluKgqeRIqEXtxKi/dT7xrhYqokxu0aFIc78pwtQ32jowN/REjEdOQb07jUIyQFtCdkACPhY/FEe4NWNInjjpQx479kN7PNJJoa+jJArIdlFjtwgq+MteXe2peg/V+1sms7JQ0J9RFM8WR8Y69bUA2ZRHnDgrr1O/OzpdsT0zG1Fz4LBb7utAy5ze5Kk1R3xHZ8bevdo7h61RKMFNTNRDSoLCKMDeNmA6NDcqRblHzECsO7hCmEAmQiNAWz5JPx5HSjWGSMw4zUMbOxxEcjz2SN+ukiNTx9tQvbYrKT/LJlyyqFgOCvhnJzSzoM6XULPO2kaxO7m2AtjDRSY9ZrF7wN4537HPNWdQsOF7XNvqT8zC3GyphUYgSB3H0LyTOjaspiVpT4PXTk4cyfm7GTP5OdE3AEW8R19A3jugQu9A/0HrP4Y+gT8hR+00pkj3OJ5DFDtkRF08qUhwrg8jPceMUDe2oSgVy4FbKahsDVL1LSjts+jM0k9azYpF/j1QuHjVC0MhQna0XMFQOiSzJDheT/zf3Vsb5yTPlN7Pp2tHWEe0xrS8ADtAq4AiXFG12qtU9tSzteoqlDkXOXFElUf7P1Y8RUJAQdtByz+FPsg/EkeeNMpIJTlkQ/k6ykRFPB9JhK4yI8/HbFC2tUwoWMsDXM6olgyC8xgoarQ7zORP/sldQktCr7tE0NI/XkXBtyLCmjs/tW86y02O251Z0eCz0xDkdKXESYlFZsVhvaA8wKqmHzFTd90cWnThfLC+Hzg5zjqaQ0hHoj8BPbtBg0G9Qb8/Zj4RQPlGXDTwSE85UkPYOhNFJDwPSgCv1iO/yGlQTbU4KNnLOV00qrkLFvI/KZm1f8pET17Hez+pRXq+rsv9PFhHdbrbwj09krdnPNxLXNZ2VlTajNjT6oCjTUxcQwLEHb5/PkqqHBxcVQLhdF1L6s+tkhTtOMA8lELaRlk/zj0TQbJBqUHHPzM+T0DgRik0F0lrOXJDuzovRf07SUvWrxklCcq8UFO1zSjGzKxe0qt4C8LxsStvt8vHxk32xbI9X0fcvzHKsjstSFa7hsMHP725xz3eSWHREFPy1PDcSfFHonJOyUAOwmy/pEAjqrkZ51bH4z5f5e+7rOYKuzjBPnJBUEYmP6w+WkDGQaRB4D/1PXZA0kYFNDpJcDmoQ586MUXZO6VM/rAdJ6/LoVEotnEqWM70Xy6tdgxL83gulLnixPZLy8QbPLBI58B/yeo6n0iuuz7EJUHiu6w+lUcfzEdPONBt4eb3gqFWUPc95r4ewuZC76nkGeNWg+SQX0ruFa3hB684oUBMQLRFFD+NP5w/uUG5QQlAsT16QN1G7zNUSVY52UODOitFxDshTsmyZCrNzUJTWbi/LdfQvWAMrl4Pg/cwMeW7BsIPSrHDfDrwSeLBB8lEOhZJ/7tRxSlD1r2mP8ZEOMeXS+TLGuYe/v6gv1F7Oo+6g8aKRa6pIRyHVUTju15X5o6u1QrVOC9CPz8WRSg/XUDoPohB7EE+QG49UUAMR+YzXkkYOe1DaDoqRck7oU9XtaouJNA9VdG7RjLy0+1g0a7JE5/9lDPyvcK/VUgpwpE4XktZw8/I2Tl8ST+8F8dkREi/aEGIQdHD30jRx7DqxwKioJ9SWjartjjLkEi5qowgilNB35ZcXtwYscIROzlnQ0c+dERuPyJBNj4rQUtCg0ApPe0/cEfmM1FJqTj8Q2M6EEXaO+VQK7jkMkrSJ1fpv+E2Kdd+YMav2RhOBFY1Wb91viZH+L8VNjRNtcVfyHE5CUrbvLjJ1kRDwBZE4D3mwS5HvcNZ79QFXKA3U5AyP7TPzkpLPq4hKFdQltc6WOvQTrVWHPM5hkQ2PbJD8T8AQmY9kUDmQuJA1Dw6Px1I8DMsSfY3FESOOs9E4TvmUaO6IDYF1OdY38OOOh3axV8msakdrwpzNmrAu72YRoy96TJ4T7DIyscMOalKtb2tzAVFKMH3Rjw6s8DkRfe/rfMyCEGgplMzL56yidGDTZmzxTDNS8rOUVJ+xpu7RyjsOpZFCzzQQqVA9UJ6PL8/s0NZQW08Rj4BSQM07kgKNy9E6DpyRNQ7nVKwvHQ4HNWbWujHhD3A3O1ec7P6IvsQTzd4wSi9UkY/u1ov1FHfyxzHnjhgS7y+QM9ZRS/CUUklN56/h0TpvAX3oApmoPdT4yx6sQ/UMU8xuUY4LkbBxlpISbqnxsU2BDyCRuE65kF0QeZDiTvNPpZE2kH8OzI9/UkfNKFIBDZKRF47DES1OxFTob5+OrTVPVxgzF5AVt9/XaG2RymNF1Y4r8J1vOlFMLnPK+1T885RxhQ4NUzyv1bRskUywyxLtzTDvkpDk7pF+egMt6A3VMYoNa9M2FhRHMAYQAw/Db9SQoe2ac8BQR09PEfSOQtBSUK7RKo61z10RVhChzsfPO5KQzRLSAQ1YkTcO6pDijtXUx/A6Dvz1YldSNCJQoDhtVuxubEuJB37OTXEU7vHRHC34SheVYvR0MXYN/dMHMEk09pFA8TDTLgyR75kQrO41frEDhahcFSYKW+vZtg0UZzHAEePNv23DDvJsqjYZEkePrJH9zhXQBJDXkXxOfU8N0bJQhc7LDu5S3I090cnNHhEVTxVQ1c7g1PDwFQ87tVoXpvSe0O/4mNagbuKMa0gXjwBxr+5okLitesmA1aJ04vF4ze5TVjCgtTuRZ7E8U0gMei9oEE8t+j7exCKobBU5CoMsEHYEFGOylJJfDIntUQ4H7LV3OpM7j7MR2445z/CQ7JFdTlGPMdGIkOyOn46P0ytNK1HjTOKRLc8GEMkO5NTMcBrO5/V0F6K0s1CmeJaWi+7qTBnIbM+psduuHJALrTcJJRWz9VAw6Y1UE+jxEvV0UX7xL9O0i+UvcJA5rWi/HUSOqITVbIswLGs1vVQ8MkZSA8zzbRmOr6zV9rCS3M/bkdeONs/R0SaRVU56jsKR1hDZDo8OltM+zR5R1wzlETjPABDBjtcU7e+mDnt1K1emdADQT7hQFsiuQEtwx+aQNjIrre/PjiyJCJdV9LYWbxYLfFSbMrp1I1F3cSwTqovgL1LQHe1RvzZE/yilFUKMJ20UtP5T7HIOkZsNOC0oz56tpDU4ke+P5BGwzguQK1EGEWOOdU7C0dyQyo6WDoaTF41VkeGM5NE3DwJQwM71FIIvac38dMJXvvNAT9Q3zJcXbZUKOMcf0G4yP23ED5osMof61fW22+0kSGWVr3S09KfRTHE7ky3MYu9zUA6twn6phNoo/RVxzFatorRhE9txrpD7DYTtuhBa7i3zvtC2z9BRYw5ykD+REFEETrwO9hGeEMAOrc6kEvYNUFH8DOKRLU8KkMSOwtSm7saNsDSCV2Iy2E9Qd29XJqz6SOgGc1Ao8bouRY/ia41HYJYct+6rg4X81cg2VfP9UUjw5lJgjWtvfBB6rov9m0SsKMsVn4xsbae0QxQ/sILQBE7y7gVRIG5zMgUPdE/nUOhOpZBOkUqQ9E6Kzx9RnFD6DlFO8xKYzY3R4g0eER1PFxDLjsYUZG6DjVo0dJbiclGPDfb31wcsSwgVhZ/PunCdb22Qa6sXhoEWVXji6qeDQlYKt6Ey0RGysFvRf05NL6eQ9K/qfEkEN6jMFaiMpG3ndCLT1zAUj3TPRS7VUVGulLEJjimP8BB7Dt4QmFF7UHCO288AUZlQ+E56jvdSf42OUc0NWJEJjybQ1A7ClCYuQc06c9nWoPHJDv92N5cq648HJ8SaDsAv4rBwkTZq+wZslhj5GKpoQr9V/rfdshmRhjAQUFWPou/JUaAxVnt5gvSowFW5zX0uGjORE3qveM7/j41vSFFAboqxOY3aj/UP0g9UkN6Ra9A0zyaPHVFZkPtOYE82EitN0pHzjVNRNM740NrO/hOorjiMlvO5lh3xdY5qtbCXGisAhipDn43TLu9xQlIU6xCHMtXauJdqwQQnVch3CfGi0Ytvg49nUKrwUZJH8wA6cYF86O4VQg5XLsby/lKrryWOkFAgL7vRNe5pcRwOBo/7T2jPiREckWAP9891DzYRGVDADojPc1HUzhaR3E2K0SIOyBEmDvpTbu3qDHFzFpXe8NoOFDUhFxpqqITmwpqMxC4Gso7S52tHCBEVn7ey67/Fy5X19c6xMJGMryfONtGV8RiTKHTQeTU/tOkb1V2O76+G8coSai8FznPQcC+cUV4ujXEIzg=","h":[0,917,21,0,911,17,0,905,14,0,897,10,0,888,6,0,880,2,0,874,0,0,872,-2,0,873,-4,0,879,-4,0,887,-5,0,898,-6,0,908,-7,0,916,-7,0,920,-7,0,920,-8,0,915,-8,0,907,-8,0,897,-7,0,886,-7,0,877,-6,0,871,-6,0,870,-5,0,873,-4,0,878,-2,0,886,1,0,896,6,0,906,11,0,915,16],"air":[2,2,3,4,5,8,10,11,10,22,15,10,8,7,7,7,8,8,7,7,7,8,8,13,12,1,0,1,1]},"marche_dur":{"n":30,"d":1.2666666507720947,"pas":1.327,"b":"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","h":[0,893,-28,0,888,-29,0,882,-32,0,875,-34,0,870,-34,0,865,-28,0,861,-8,0,861,15,0,864,37,0,870,45,0,875,35,0,882,23,0,888,17,0,892,12,0,894,6,0,894,2,0,891,-1,0,885,-3,0,878,0,0,872,12,0,868,18,0,865,16,0,864,12,0,863,7,0,864,3,0,867,-2,0,873,-7,0,881,-12,0,889,-17,0,893,-22],"air":[0,0,1,1,1,1,1,1,20,14,2,2,2,2,3,3,3,3,3,3,3,3,3,4,8,0,0,0,0,0]},"marche_lente":{"n":35,"d":1.4663314603533064,"pas":1.204,"b":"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","h":[0,894,13,0,895,6,0,895,0,0,895,-7,0,892,-12,0,887,-16,0,882,-18,0,878,-18,0,874,-16,0,872,-13,0,871,-9,0,871,-5,0,872,-2,0,876,-2,0,880,-2,0,885,-4,0,889,-7,0,893,-9,0,895,-12,0,895,-15,0,894,-17,0,893,-20,0,891,-22,0,889,-23,0,885,-22,0,881,-17,0,878,-7,0,874,8,0,872,23,0,872,35,0,874,44,0,878,51,0,882,50,0,886,41,0,890,27],"air":[2,1,1,0,0,0,0,1,1,2,2,3,3,2,2,2,2,2,2,2,2,1,1,1,2,2,2,3,4,9,9,6,3,2,2]},"marche_z0":{"n":60,"d":2.5,"pas":2.04,"b":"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","h":[0,891,34,0,889,23,0,887,11,0,884,1,0,880,-5,0,874,-3,0,870,3,0,870,10,0,873,14,0,877,15,0,881,15,0,883,13,0,886,10,0,888,4,0,891,-4,0,892,-11,0,893,-17,0,893,-22,0,892,-25,0,889,-28,0,883,-30,0,877,-31,0,872,-29,0,869,-25,0,866,-21,0,867,-15,0,873,-9,0,880,-4,0,887,1,0,892,3,0,895,4,0,896,5,0,894,4,0,889,3,0,882,2,0,873,2,0,865,2,0,858,4,0,857,6,0,860,9,0,867,12,0,874,15,0,881,17,0,887,18,0,892,16,0,894,11,0,895,5,0,894,0,0,892,-3,0,887,0,0,880,6,0,872,11,0,865,12,0,862,2,0,863,-14,0,865,-23,0,868,-19,0,874,-8,0,881,6,0,887,20],"air":[0,0,0,0,1,1,2,3,3,3,3,3,3,3,3,2,2,2,2,2,1,1,3,15,14,1,1,1,1,1,1,1,1,1,1,1,1,1,1,3,4,3,3,3,4,3,3,4,4,4,4,4,4,3,0,0,0,0,0,0]},"marche_z1":{"n":27,"d":1.1333333253860474,"pas":1.299,"b":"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","h":[0,920,27,0,918,20,0,917,12,0,911,8,0,893,10,0,868,16,0,844,22,0,828,29,0,816,35,0,811,39,0,816,36,0,831,21,0,852,5,0,871,-7,0,889,-21,0,899,-33,0,904,-43,0,907,-48,0,908,-48,0,907,-44,0,905,-35,0,902,-25,0,899,-14,0,895,-3,0,896,6,0,902,14,0,911,21],"air":[1,1,1,1,2,2,3,2,0,0,0,0,0,0,0,0,0,0,2,4,7,10,12,8,3,2,1]},"marche_z2":{"n":61,"d":2.5336655419771787,"pas":1.806,"b":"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","h":[0,895,-43,0,895,-38,0,893,-33,0,890,-28,0,883,-23,0,877,-19,0,870,-14,0,863,-10,0,856,-5,0,853,-1,0,853,0,0,857,-2,0,865,-6,0,873,-11,0,879,-17,0,881,-24,0,879,-30,0,875,-36,0,871,-42,0,867,-46,0,863,-49,0,861,-50,0,862,-41,0,865,-24,0,870,-11,0,877,-5,0,883,-4,0,886,-4,0,890,-5,0,893,-9,0,896,-12,0,896,-13,0,896,-11,0,892,-7,0,886,-2,0,879,4,0,870,11,0,862,18,0,856,30,0,856,43,0,860,51,0,867,53,0,874,52,0,881,50,0,885,47,0,884,44,0,880,40,0,875,38,0,870,35,0,866,33,0,864,32,0,864,30,0,864,27,0,866,25,0,871,23,0,878,20,0,884,15,0,888,6,0,890,-5,0,892,-18,0,893,-30],"air":[5,4,3,1,0,0,3,10,1,1,2,4,5,6,6,5,3,2,1,1,1,3,7,11,4,2,2,2,3,3,5,6,7,7,7,7,7,7,9,12,9,8,8,9,10,11,12,13,14,15,16,16,10,2,0,0,1,1,2,3,4]},"course_m":{"n":18,"d":0.7333333492279053,"pas":2.111,"b":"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","h":[0,839,-1,0,859,18,0,882,32,0,903,30,0,919,17,0,924,0,0,909,-17,0,881,-27,0,854,-25,0,840,-7,0,853,12,0,880,17,0,908,12,0,922,1,0,917,-10,0,902,-19,0,881,-20,0,859,-12],"air":[5,14,23,56,133,116,76,25,0,5,3,18,82,121,96,62,23,4]},"course_f":{"n":18,"d":0.7666666507720947,"pas":2.12,"b":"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","h":[0,871,-11,0,894,-11,0,916,-10,0,928,-10,0,920,-12,0,898,-20,0,875,-30,0,859,-37,0,862,-32,0,877,-8,0,894,26,0,913,55,0,932,63,0,939,49,0,926,23,0,906,-3,0,886,-17,0,869,-16],"air":[2,11,53,77,67,45,22,7,3,3,4,55,71,74,56,2,0,1]},"course_vite":{"n":14,"d":0.5996571666853767,"pas":3.503,"b":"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","h":[0,766,-59,0,802,-95,0,831,-83,0,835,-28,0,816,27,0,797,72,0,781,66,0,775,47,0,803,14,0,830,0,0,836,23,0,822,33,0,804,9,0,786,-23],"air":[6,9,76,137,62,16,1,7,0,57,102,46,21,14]},"course_z0":{"n":16,"d":0.667000019878149,"pas":2.301,"b":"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","h":[0,799,-50,0,815,-36,0,828,-21,0,834,-1,0,833,23,0,825,46,0,807,60,0,792,59,0,791,47,0,802,31,0,812,14,0,822,-4,0,826,-22,0,815,-42,0,799,-53,0,794,-52],"air":[5,0,21,48,62,50,35,14,8,8,10,15,21,60,25,5]},"course_z1":{"n":18,"d":0.7666666507720947,"pas":2.04,"b":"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","h":[0,898,-43,0,936,-36,0,957,-27,0,951,-25,0,936,-1,0,903,31,0,862,55,0,831,58,0,828,42,0,841,27,0,864,14,0,892,2,0,904,0,0,887,10,0,861,-13,0,844,-25,0,846,-32,0,866,-37],"air":[7,3,9,17,35,47,23,16,10,2,0,4,10,16,31,17,10,9]},"repos_m":{"n":85,"d":10.625,"pas":0,"b":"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","h":[2,896,3,1,896,2,0,895,2,-1,895,2,-2,895,2,-2,895,3,-3,894,4,-3,894,6,-3,894,7,-3,894,8,-3,894,8,-2,894,9,-2,894,9,-2,894,10,-1,894,10,-1,894,10,-1,894,9,-1,894,9,-1,894,8,-1,895,8,-2,895,7,-2,895,6,-2,895,6,-2,895,6,-2,895,5,-2,895,5,-2,895,5,-2,895,4,-2,895,3,-2,895,3,-2,895,3,-1,895,3,-2,895,3,-2,895,4,-1,895,4,-1,895,4,-1,895,5,-1,895,5,-1,895,4,-1,895,4,-1,895,4,-1,895,3,-1,895,3,-1,895,2,-1,895,1,-1,895,1,-1,895,0,-1,895,0,-1,895,-1,-1,895,-2,-1,896,-3,-1,896,-3,-1,896,-4,-1,896,-5,-1,896,-6,-1,896,-8,-1,896,-10,-1,896,-12,-1,896,-14,-2,896,-17,-2,896,-18,-2,897,-20,-3,897,-21,-2,897,-22,-1,897,-22,0,897,-21,1,897,-19,3,896,-17,4,896,-12,5,896,-8,5,895,-4,6,895,-1,6,895,1,7,895,2,7,895,3,7,895,4,7,895,5,6,895,5,6,895,4,6,895,4,5,895,3,4,895,2,3,896,2,3,896,2,2,896,3],"air":0},"repos_m2":{"n":29,"d":3.625,"pas":0,"b":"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","h":[2,895,12,2,895,11,1,895,11,0,895,10,0,895,9,0,895,9,0,895,9,0,894,7,0,894,4,1,893,1,1,892,-2,1,892,-6,1,892,-9,0,892,-11,-1,892,-13,-3,892,-14,-4,892,-14,-4,892,-15,-4,893,-14,-4,893,-13,-3,894,-10,-1,895,-6,0,895,-2,2,896,2,2,896,5,2,896,8,3,896,10,2,895,11,2,895,11],"air":0},"repos_f":{"n":72,"d":9,"pas":0.013,"b":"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","h":[5,919,7,4,919,6,3,919,4,1,919,3,0,919,1,-2,920,-1,-3,920,-1,-4,920,-2,-5,920,-2,-4,920,-2,-4,920,-2,-3,920,-2,-2,920,-2,-1,920,-3,0,920,-4,1,920,-4,3,920,-5,4,920,-6,6,920,-6,7,919,-6,8,919,-6,9,919,-6,8,920,-6,8,920,-6,8,920,-5,6,920,-4,5,919,-3,3,919,-2,0,919,-2,-3,920,-1,-6,920,-1,-8,920,-1,-11,920,-1,-13,920,-2,-15,920,-2,-16,920,-2,-17,920,-2,-17,920,-2,-17,920,-1,-17,920,0,-17,920,1,-16,920,2,-15,920,3,-14,920,4,-13,920,4,-11,919,5,-9,919,5,-8,919,5,-6,919,4,-3,919,3,0,919,2,2,919,1,5,919,0,6,919,0,6,919,0,7,919,0,8,919,-1,9,919,-1,11,919,-1,13,919,0,14,918,0,14,918,1,14,919,1,14,919,1,13,919,2,12,919,3,11,919,4,9,919,5,8,919,6,7,919,7,6,919,7,5,919,7],"air":0},"repos_f2":{"n":16,"d":2,"pas":0,"b":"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","h":[0,920,0,0,920,0,0,920,0,0,920,0,0,920,0,0,920,0,0,920,0,0,920,0,0,920,0,0,920,0,0,920,0,0,920,0,0,920,0,0,920,0,0,920,0,0,920,0],"air":0},"repos_z":{"n":56,"d":7,"pas":0.033,"b":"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","h":[37,878,5,14,878,-6,1,880,-11,0,881,-9,0,884,-5,1,887,-1,1,889,1,0,891,3,-3,894,3,-5,894,2,-6,894,1,-7,894,-1,-7,894,-4,-6,894,-8,-6,894,-12,-5,894,-15,-5,894,-15,-5,894,-14,-5,894,-16,-4,894,-20,-3,893,-24,-3,893,-27,-4,892,-27,-7,892,-24,-12,891,-19,-18,889,-12,-26,888,-2,-32,887,8,-35,885,17,-36,884,24,-35,882,26,-33,881,20,-33,880,7,-35,878,-8,-36,877,-22,-36,876,-34,-33,874,-29,-28,875,-18,-22,875,-9,-18,876,-4,-14,876,0,-10,875,4,-6,875,7,-2,875,10,3,874,13,8,874,14,14,874,14,24,875,17,35,877,21,48,878,25,60,879,29,70,881,31,76,882,32,71,883,27,63,882,21,52,880,14],"air":0},"mort":{"n":58,"d":2.375,"pas":0,"b":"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","h":[3,857,-84,6,846,-116,12,824,-158,19,798,-169,25,774,-169,30,752,-169,35,732,-168,40,715,-168,43,700,-167,47,689,-166,49,680,-166,51,673,-166,52,669,-168,52,664,-173,51,656,-185,49,643,-203,44,624,-231,36,595,-271,27,555,-324,19,491,-391,12,389,-463,8,259,-522,7,113,-551,7,58,-549,7,71,-542,6,84,-538,5,91,-537,5,91,-537,6,85,-536,7,75,-535,8,65,-534,9,57,-534,10,53,-533,9,55,-533,9,58,-533,8,61,-533,8,61,-533,9,61,-533,9,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533,10,61,-533],"air":0},"touche":{"n":9,"d":0.333,"pas":0,"b":"ii6RQAc+v04wLDJCKTvtUL0t1EIeQbtKLS6QQxJC8UiuK1BDaT2RTj1GF98EPwewIFD68t5Q9caDqIhG/cVI7Cszl7od0SZSYTt40iW560tvOnzE8rs+RRjSDDp7r4FCbEh316FcweH8KcAqvlP5syC4H1RZOO7gpF2OrfXjcvrEqcRXshjR5uEuT0BMPotOiizzQXA7u1A6L5VBXULPSc4vHkKBQ+ZHLCnoRfw6g0+3RFnipUC9rsRRHfUlUUfJE6nsRCnEvOk8M5y6EtEZUkc7UdJAuQFMbzp8xPK7PkXxzjQ7TLAuQE9JCtqvXd7jMSwDLX9SLbUOuABUXzjP4I9db60C5Jr6xKnEV7IY0eaxL64/8j4NTl8tWkEZPENQiDKfPiRFnEdxM6M+uEZfRdwooUdzOUNPNEFx5ftB5qsqUxf3XVFly6epa0ODwnznZzOpuvTQ+FEGO+/Rhbk4TG86fMTyuz5FLsw/Pp+y7z0OSl7cjl7D5SAuAS9SUUq23rezU2w4huBbXSKtJeT7+sSpxFeyGNHm0TDIPtc/Wk2HLn9ABT2YT5Q2lTqTSJhE8zfKObhKzkFPLBtHvDrnTFY8weLZQFqow1H09BtRPskLqQNFTsS/6akzvbrH0MZRqTpi0em5hkxvOnzE8rs+RcXOhUI/tv4/W0nh2ZNd2OMyLNQsh1IatZW3Q1N8OCPgDF2wrFrkhfvEqcRXshjR5hcyuT3dQIhM1y98PxI+0E5tOkE230tYQVQ8aDScTsk9+zHpRC4+mEgRNzTdFz76pDRO+O9LUE/E3KeVSKnIK+/+M9i6j9CHUTk6uNBkuuRMbzp8xPK7PkV41MRGV7oHRHJHMtQSW1nfdCevJyVVh7Iyt7pSiTi136dcIqyf5Cj8xKnEV7IY0eZXM6Q84EGzSyExcj4cPwVOFz3tMipO1T6YP9ovhFFZOiY9/Tw1RxQ+BTPZ18Q6pqJMSczp2U5svtqmrkxtzhX2YjT6uk3QPVHBOQDQ7LpGTW86fMTyuz5FldrRSaG9nkeoRFHNcFfc2UUhCCH3V7WvvbYkUpE4Tt80XIOr7OTR/MSpxFeyGNHmaDSuO75C90o7MoY9AkBRTWE+OzFCT4o9aEEfLRhTQjj3RLI19EwfNfcw49PUN4qhnkR/5CxNjbllpuJPvtM7/MI0HbsO0PdQUzlZz2q7oE1vOnzE8rs+RXzfakt4v/xJ3kF7x8tTO9WtG/oaBVqgrUW2lVGTOPrew1vrqjjlav3EqcRXshjR5ik1/DpcQ29KAjPbPKRAz0z+PmgwxE/nPCBCACy0U2U3yEceM0NO7DH8L0HRmDUCoc5AleCoSwa2U6YOUujX+wAPNTm72s+/UP842c7Ku+JNbzp8xPK7PkX54kNMeMBrS4E/LMO/UNjRThc/FlRbUKzjtSVRkjjB3mhbdKpz5dz9xKnEV7IY0eZ5NbA6nUM2SlQzkzzoQJhMPj8QMPpPozxaQqQr5VMdN49IhzJsTiUxlS8k0JI0yqD6PtXe5UpztGCm+FLX2TADMDVHu8TPplDbOKPO9Lv/TW86fMTyuz5FheSfTOXA/ktYPjzBRU9T0EMVChTcW8urtrXzUJE4qt4/Wz+qjuUN/sSpxFeyGNHm","h":[5,836,-58,5,837,-59,5,839,-62,5,843,-66,5,846,-71,5,850,-76,5,853,-80,5,856,-83,5,857,-84],"air":0},"touche2":{"n":11,"d":0.417,"pas":0,"b":"eTWwOp1DNkpUM5M86ECYTDw6QTbqS3ZBcTcNOpRKKUJHNf86cUVnSPs2dtQzON2kxUTg5EpNr7lnpq5PYdMS/DA1R7vEz6ZQ2zijzvS7/01vOnzE8rs+RZXeYEcEu5NJ7kG4x/9Ta9XgG0Mb/Fm+rba181CROKreP1s/qo7lDf7EqcRXshjR5nk1sDqdQzZKVDOTPOhAmEyKOuo1KEwxQQs4ZTkVS6hB9TZYQEM/QUiSNsfW9jmkpJhFq+WSTYO6daY2T47S/vrPNPm69c/CUEE4/c1FvExObzp7xPK7PkXI23BHFrs9SHJCsMicVCzW1RxGHKRZC65Ot41SFDhB3hBcFauw5e79xKnEV7EY0uZ5NbA6nUM2SlQzkzzoQJhMPzsZNblMjkB2Ocs3RUxuQI04LEdENytHqzXy2rg8HaSiRsTm8U2Tu4umjk5u0aH5WzScuizQ3lBwNx/Nt7y0Tm86fMTyuz5FH9fJR2+7sUUTQ/DJaFUs1w8elh00WXmuIblVVHM3vt3pXPCr6+Xs/cSpxFexGNLmeTWwOp1DNkpUM5M86ECYTDM8+TN8Taw/XzuENeFNrz7cONlIYTWrRms0bN0mPmOjRUZr5tVNNLuFpsZOyNEc+kQ0ibo20ONQQDftzNK8y05vOnzE8rs+RZPUj0g7vB5E2EJ8ySVV2talHR8dYllZroG5sVRQN6HdEl0ZrPrl8P3EqcRXshjR5nk1sDqdQzZKVDOTPOhAmEw7PbQyUk6vPnU92DKmT6M8sDnER/g24UXnMnfcnD2MoiFEEeQFTRW5YaYkUDLU3PxVNJi6L9DfUGU3FM29vLlObzp8xPK7PkWh1aZJbL3IRItB5MZyU9fUIxteGj9af606uW1Uaze33fRc+6vu5ez9xKnEV7IY0eZ5NbA6nUM2SlQzkzzoQJhMKj6BMRZPwD1oPyUwVFGSOus7JUWQOrJDazEW2jM8xaHqQbDhH0wIt1Wmd1Gz1pv/djSyuiDQ2FClN1fNmryZTm86fMTyuz5FPti6Sqm+WEYwQF3EplHV0pQYlxcBW7CsuLjvU5o33t27XMOr2uXn/cSpxFeyGNHmeTWwOp1DNkpUM5M86ECYTN0+lDCqTwk9+kDRLbFSyTgPQFRAWkA/P0EwY9dvOi6hT0D933BLn7VapmBShtiMAZ800roN0M5Q8DeozXC8dE5vOnzE8rs+RVbbm0uzvwhIMz+ewlFQadG9FpwVeVslrBS4UFPUNw3ecFx4q8Tl5v3EqcRXshjR5nk1sDqdQzZKVDOTPOhAmEw0Px4w8k+uPPxBOyyTU5I32EQEOuVGBzmpL9nUljjioGk/D98KS9u0YabbUorZnwLLNPa6+M/DUD44+s1HvE1Obzp8xPK7PkVj3iFMV8CESaQ+rMGQT6HQtxWEFLVb26tft55SEDg/3hpcIauv5er9xKnEV7IY0eZ5NbA6nUM2SlQzkzzoQJhMPD8UMPhPpjxYQqgr41MgN7NHQTVtSyE0li+70uQ21qAdP8ve6UqZtGKm/VLX2fwC9zQZu+LPt1CFOEbOIbwqTm86fMTyuz5FC+FYTJjArEp0Pl7BU09i0GMVKhTKW8arq7bqUUk4bt7AW8WqnuX1/cSpxFeyGNHmeTWwOp1DNkpUM5M86ECYTD4/EDD6T6M8WkKkK+VTHTeDSDQziE3rMZIvJ9GCNc6gAT/G3uJKfbRhpv9S49kjAxo1NbvQz61QuTh/zga8EE5vOnzE8rs+RSPjg0zHwH5LYD5CwUNPUdBHFQ0U1lvFqxm2WFF1OJLedVt2qpPlAv7EqcRXshjR5nk1sDqdQzZKVDOTPOhAmEw+PxAw+k+jPFpCpCvlUx03mUiTMlJONDGUL0/QujTLoPo+0d7kSnW0YKb6UtrZLwMtNUS7xs+nUNU4nc73uwJObzp8xPK7PkVK5JpM4MDpS1k+PMFET1LQQxUKFNtbyqvHtQRRjDim3khbSaqO5Qv+xKnEV7IY0eY=","h":[5,857,-84,7,856,-94,10,855,-106,11,854,-108,10,854,-106,10,855,-103,9,855,-98,7,856,-94,6,856,-90,6,856,-87,5,857,-85],"air":0},"coup":{"n":37,"d":1.5,"pas":0,"b":"tihQODtAMFapJr45GD1xWAMyLRTyZFA5bDUBHe5i2zUUQ6IpmFoULB0cxQOyNNuO1TuzDahXxrm3qgQ9p7Zx/ecl86rO4yxT/0kE2LW5F0JvOnzE8rs+RQb4DElZxyxY9Qr5xW1jIsl/3NssBmrD1GHO12s8K3brXGh9ugXupO3EqcRXshjR5mcozzfXP/RWXyY5Oa08MVkLMVoT7WR2Oqg0ehzvYuA2aUMUKCJb5yuMHHYGFDVEj7E5/gskWEu476qpPr+34/+6Jjqrp+MGU0RK8NdiunRCbzp8xPG7PkVu+TJLGsaiVQAKfcQPYhfIU9vxK8xqwdZyzZpr4Cq664Voibq+7qvtxKnEV7IY0ubGJ6E2LD93WMklBjj0O61aIy6JEQBlND2XMlUbFWMYOfxDpiRTXIYr5x1SDbw1ipBJNTALxliVtbarAEAtuOgEqijaq2HjpFLcSrLX7rs+Q246fcTwuz9Fsv26T6zD408HBXrB02FZyrbbYSvubdjea8sLaxUqROzZaKa6S/C67cSpw1eyGNLmHicWNdM+71kvJXU2jTsiXAMpVg/kZHlBRy/+GVtjATxiRIkgxF0VK8ggVhd+NmaTDDLFD/NYY7QMrWM9wbR3CD4rn6wy4wtSm0tF1/W9KkRuOn3E8bs/RfMFz1RIwUJIc/lhv5xlHNWz4Y4mmXRr7APJT2ofKdfsO2nVuiLyw+3EqcNXshjR5n8mljMKP+taniTvNLs7IF1NIhwNrGNrRysrxhheY38/V0QdHdNeSSvAJTwijjePmJEz+xmEWMu3/K41NkGt3AUALlutL+NIUVtMtNYPwP1Ebzp8xPK7PkWPE8RYZsDYP1rmW8H0aQbo9eb8FYt73PzMxpdpLSha7ZtpFrvW87ztxKnEV7IY0ebvJW0yVj+YWxkkwjMBPNBdlxvDCgphCU4mJ6oXy2JPQ+VDSBvGXj8tHCzaKpA4Cp9uOcok/1Z6v1ixXS3VpUf9ejAYrjTjmFDsTCfW38GtRW86fMTxuz9F5SWmWDzDRzrPy0LOs2l/A6rimhI8eNUa8cTvaGEnvu3saV+7KvWs7cSpxFeyGNHmxyVxMWs/I1z6I8QyETxbXo8WWgjtXZBTOyRxFtthpkbwQq8b/1zgMSYySy/XOFikWkDSK2BUaccBsw4m7aF980ky16424z5QRU3W1TrDS0ZvOnzE8bs+RewzYVNuxn06EbZb6w5gkCP53R0kPWPSP2zDR2jfJt3tM2qruwz2rO3EqcRXshjR5mMmfTATP6BcniTWMbU71V58FIYGjFvVVjwjLBXmYNVIt0DyH6RXGzuiNswuojftpRpGpC3/UNjKwbHfIWuiJO0MM5CvLeN5UF1N99Xzw+JGbzp7xPK7PkXjOFlPOsZGO2Cx3wsKUHM8ZOTnOSpFg1ZEwpFnziaP7XJq9rtf9tLtxKnEV7IY0eZZNPo28z6YUVcy0jj7O85TZCn9Cv1eV0rhNIcWqGAhPUJB5CbCTzNBajOCEXcgvZD4SbwhEEC0tMecCR5YtSP4QTLduHTWF1QyUI/o4rRRPWA4lMY7uv1GcDEfW93M9jY9wYUaulElR68DB1IMKrtYtdosa8waM8tta6XBZ+W5DwGr4EYLNDjahknkQ3s0HjwJR31GSjL3PTdWRSYuTAQp91aAIoRORybbTscu/ES6OAorb9lF7i2PwkskBr0cG50whmwWIuApBbItKtUmyKZggEn0BiimfDV+NVrP17MtSfAR13TZz48JKPclKiZvoi40FhN5/BzEE8nuwFssGm6sp05st4TLoi5Lv4ZBXD6kwFlQuEvVKpMwk02PTg8pFTJIZCpCHCxU/v1kPjLGOfcRL2JiNFk3lx7hJS/I6NDynaZFOPXJCrSVnYJSFMD4+w0LNXLyzL8/YLdJchmSp9IxIzyL4n6l4zyH3T1iANJzxVhGEyIQZNTvrgMuSPgkC50sAIdXHhzxpmhLbLu/vqkpW7+yQWE+x8CPU21QBSRvKJ5QYFOLIrQpSGg7P3oS0N3ObOMz+SplAr9qNS/6MAETPxLdscC/vLOzN8bHV+0nnZ6N/BqOL50ReTNSAazAmWJBSdgi5angMHs+/eg6oXo2JLTaQSP0krFmYh4B0TkQxlbx0uzWJNKHHg2NVXkby6XDSUW86bn7Jeq/TkIBP3jBRVWtUq4fsCM+Uq9VYB7OJA5tMTLUA8XTRHJxLhoiZf1TbY0q/i5LFAP+O6PNumDJMRwtpUDUWLaKrzQd3FzSFIUtxgQfw95m0kcfJtupfDB/PZ7n76EzOE+s6C47E3ytZWCb66QiAbaI7ALF8x0slCgREFIIGtqiXUVjvDm1hyWDwepD7ECTw1pVllLEH54jVFKZVXcevCSIbDMyYwFf0oxypC7PIM/8yG6CJ44txxW//Mai/7lEy04bf6Sx0tC3FbEhGtde2hX7Ld4EvMA0ZWBKiyMSqvIuPTyy5QKjcDoarDcsKxRxrE5h9+q4HxG2N+21wmwdMZWTEF1R9RjYoWhEpLxEtNIlOcKXRMdBi8RoVX9S1R+jI2NSg1WIHsIk1WtuM9YAEdJXclgvhCCz/MBvMCXALJAWuvy4owq55Mo7G8alk9HjtiWxTBV/X1EYYS7xBPm+5mMiTJEhLqrGLV07bOTAo+c7lKunKtYS2asiYlbsLx4jtpjtu8KRHOKUzQ/hUN8YRqF/Q4q8c7OjJcHBI0Q2QeTDbFVkUu8fwiNoUmhVoR7iJAtrZTV0AXvS03FXMOMg7/wtcAMkgSzbFtH9T6UguFjJMRw2qPrQs7SbseMTNWA0GE0uegTsvUNjR02HICGqfSyPO7jk1KP2O/uq8ikHEIOr9mL47rEdZLbm7VzEohutk3UPBVG9GZGhYEMxvGmzIyXYwEBDGUCnwmBVQlIcIAEkXVJGVcseIyVEarI36wKB0xxxbDHFIXr94W/MJNUsaRZUAP6mx7cKxwsffqu60aqxObC3FTlf5hW7LVcDRL0iY/tNSSDUqdMq6jzB5oqjCzuVqjQqQAxoq79jU/JQHgK3QO5Wx+Qa2JFyD7JRUBuZovNDobsVtHEkxL8tQrg+M8E7VRlSaiBxJDpSHFUVH5UlsmnsOTgFOtVFcFwyNiNk/rtuzifPLfQUnwSPqOC4h8NMJMqv+9SnrXSoUxY5WOcUHy3aAYq89mJkTiYgSqkPKZc+d+kxo9Q5vqruK+EHm6tfZOn1jCBAuMvuxsvIGpCPmQ+wUu4c/qPNRN+6JbWaI9C+OEF4PfW/91TqUdogFSX3UepUgB89JndptjteCLHXXW/1MjYlsf8+bRIrBS+WE/AJUqqgu6u+HyrctAPaSalGn6wXAU6KEwIthgBfuzhivE5WH6SooSepP0nr/KICOa+rbi9OA0GsnGRC+aokNbqF76DRoRsfjVUPplN3HlKleEUIujS23yJEvqlAujw+vwlUo1HqIc4mDVGbVH8gAChzaW897gyj2/9tezNdKPsBm2s1LbYwsBMiEras+8BFuMoxk7sw4QylVZYrGaNBnRDsLZH+JLkvYE5PmxzHp6Emwj/e6jKjFjkir5E4zfyOrq9juQA1Lli+9fPB4OYdIoicCy5UGyExpgJHB7ustYwgK76RQJg8IL97Ue5QjCQdK4VOzlP5ImYs6GgIQFgT8eFea4g0Xy0YBo1ohS1BNVMXFCClsKXKMrEvPgfGCexsolONhBpxMTQJ2S9d+cy1b1yQUGoXp6bmJHA/b+jXo4g5j7i8SpXx77XgXy0Rkj+TypkDZwWnIz6FlgK4VNwjC6fmSPC8+bSzHjS+mUCkPCq/M01OT68oyjFMSgdS3iY4M0VnFkOkG7HqK2e4NRE09AsvYj0sGD6BHiswfrdg2Xuq7EsY1NT66qJphkQcQxzo/lkxK+83syNYulJxEdqlSyHbP8bm66N6OAHGlFtH5NfByVpJHfxOrN/VHHYtPC56lWL23lVFJTypOUqpvca1Ch9KvrJA0jxXv85HuExLLVs5AEVATzQr8jpKZIhFBiUQ9bZhaDZdO7sS7FkqKj1HACaAPEjBmeq6pMxVIOMnCzSmP4SAHroFxvWnMJPgq7PeVKxVfQwfpnIczELF6N6iCjTIzhNks9p2zcdXNxySV2XxrTQxQLE4y7CL6WFXhCVSrVZLNb0AuJggZL7LQPs8fb/DQVJJvDHhQBU/o0tfL59C0V+oRgIviQBDW0Q2okLhGTNScCjmTdkrIkNBzZD7qZ+IWmnx6hrbqlyG3SCK8KjvtywUz7+4JVPrWJkH2KdxGTZI8+3xoa0sH87UZ4DWr9qBWXERelkg+GlG1zyKPkHCjd0YWeMkNLOaTMi7jrtNIoK+6UAbPZu/tjuKRY41g0csOaNH9DJkSclZ4kVKOXwMM1QkNXJJzCC6TLUnrlFpLxhF1trYC5CbX1t//gUq17Dmi4cjAd2Y66Umx74WwnpSLluzAI6qtxt3TFbw9qJuKJrJ8mlO1PbuU1pTArBZw/LOSTkxb0QdwhnUFls9I+C5vU4rute/fiKivg5BOj29v402FUKEOHVMJTQARLw1cU4nUkhCFEScGPRMxzLGT/km7UhtJ1FUATF+Qnzp3xpnmJtYtglrOIO3K5TvJqHLuemTIIWzss1SU0laufa1rRAl2kxa6numqSy4ytdpctAACaFSxvM0X33tWT4KK2xQYb+hzz1egiDtvyJTfrlFxI0eSrvXRHs52MNMMiM/2ToGUP8v50DwNxZSYEq9OupNeiRKRrsuSlWNLFJGfSdTVkMxBjyO9poo65Z6U78Q0EW6vieeSyxGvg3pzB2zrRHX8lMgVr7qlLGeMHtJmN4krD41h9JZZsHLVSF7RVLizmRa6Y0svyb3XTnAXc5FYqIeWMYrWTK5c8p6F6608UuUMC7N6y7CPLI8gVK0LGc+sTmhVEFD7S8oVkQup0BsKfFZ+DC0RNsn2leLMAwzp/5tMgSWd00TEsNPOsMxpuoydLeA6nkf+qtx3BJULVCZ3/21izo2Q4DRU7PXPQzffmBiyMg1UDP3zwVnNOMlFdMiEGoQxdjOgmaRHsHNcV9IuZPSeA5yrppSSSUI2Vks7jojPihUNCp8PBM7VlZGPFok/Fy/NMo7FyTtXc8z00NpKP1YPC+IKTQBSjbKkyJHrg/tVNbBe6m1OF224e+YI0KsuN6kU7tKqtfAuRdBqjxkx+G5r0Mm7OdYJceqRfEfLcNBZXLaqfzTIG5wfMzIzw1qeyAZ1otkrLng28wEp6q8VnwbXOOYKqs5Lj8oVX8oKTsUPF9XLTY4HMNhoTcVOJcgx2ACNXtD+CjBWcUtdSIgBLE2mpHAQJsPp1ezvmGrRjsFtan27CUqrGfgLVMkSRHWjbq5QnA6fMTyuz5F7vP9USbHRU+aE4rBP2TA0ojspiMZcHPR8M/zawkkgt5/Z/G5seTF+7aptleLGKrmaCnQON8/zFVXJ0Q6wDwJWDwygxdqZMg4yzWhHm9igDVIQ2gpR1qiLFYe/AZvNmuQUTy1EChZzLzqrP87drNL+5MmqasT4vtSXUnc1iK6iUJwOnzE8rs+RYH3KE1Gx39UZQ2nw0Fk5M3E430n6G3h0zHPSWzMJ7Plemj7uVjrPPS8qbxXohjE5tcoaDgwQBpWyibWOQ49WlgdMKwUx2VJOY00bh1VY741KkOeKYhaFyz8GxMICTavj/w58RCsWYC7eK1qPBOz5/2sJlirBeP0UpJJYdfmuWFCbzp8xPK7PkVh+Q1KbMd+V+4JK8UCZOHKet4MKg5sZdXUzYdr5Sp46iNo3rni7e3uw6nEV68Y0ObAKFc4OkAoVrMmxTkXPWlYTS9CE1NmfDkNNM8cuGPbNSBDoymTWgws5hruB8I1R48rOYQQr1m6umStxzxts/7+XyYqq2bjClPCSazXzrlAQm86fMTyuz5FBfpWSH3HAFl0CB/Gx2MtybHbtSvAag/W182Ca18rUesiaBW6Cu7k7cSpxFeyGNHmuyhUODtALFauJsE5GD1tWHsv9xJHZoU5HDSlHLdj5DUaQ6MplVoQLMYaGgduNQmPaDndD0lZQrrUrOo8JbQV/yQmD6uZ4xtT4UnY18K5K0JvOnzE8rs+RdP5yEd4x21ZaQiFxqRjgMjM2posEGoK1hrOrGtPK2TrP2hJugjuxO3EqcRXshjR5rgoUjg7QC9Wqya/ORg9b1glMDUT8WV6OXI0sxyFY+Q1F0OiKZdaEiwZGwYGHjXnjhs6Jw+8WPq5GqzzPPy0sf4AJv6quOMlU/NJ8te6uR9Cbzp8xPK7PkVD+eFHbMdGWQ8JkMaOY2fI6toDLcppr9VDzsVrRCtv61BoZ7oG7rHtxKnEV7IY0ea4KFI4O0AvVqsmvzkYPW9YBTGnE3xlZznoNNccP2PgNRdDoimXWhIslBvqBOA02o7xOnAOMFjVuWWr+TzQtR7+7iX4qsfjK1P7SQHYtbkZQm86fcTwuz9Fo/hZSGHH0lj1CVrGfWOoyI3bDi3PaTvVWc7Ra0Arc+tYaHe6A+6o7cSpw1ezGNDmtihRODtAMFapJr45GD1xWMUxDRQUZVY5SzX3HAJj3TUUQ6IpmFoULPwbCwS8NNqOnjvhDchXybngqgE9dLab/ecl86rO4yxT/0kD2LW5F0JvOnzE8rs+RSn43Ehbx1dYtwoUxnFjAMk/3O0s9Gnf1GDO12s9K3brXGh9ugXupO3EqcRXshjR5g==","h":[37,725,-107,31,729,-107,18,736,-107,3,745,-108,-13,753,-109,-26,759,-111,-38,764,-111,-48,766,-112,-50,755,-114,-53,672,-101,-59,601,-79,-62,540,-72,-63,521,-72,-63,521,-72,-61,521,-72,-59,523,-71,-55,525,-70,-48,528,-69,-39,535,-69,-27,552,-70,-13,590,-74,1,641,-82,14,694,-90,24,742,-98,28,775,-104,30,781,-107,32,775,-109,33,764,-109,35,752,-109,36,743,-108,37,737,-107,37,733,-107,37,730,-107,37,728,-107,37,726,-107,37,726,-107,37,725,-107],"air":0},"poing":{"n":25,"d":1,"pas":0,"b":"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","h":[18,806,-22,18,806,-22,18,806,-22,18,806,-22,18,806,-22,1,822,-17,-8,832,-15,-7,832,-15,-7,832,-15,-7,832,-15,-8,832,-15,-8,832,-15,-8,832,-15,-8,832,-15,-8,832,-15,-8,831,-15,-6,830,-15,-4,827,-16,-1,823,-17,3,819,-18,6,815,-19,10,812,-20,14,809,-21,16,807,-21,18,806,-22],"air":0},"accroupi":{"n":70,"d":2.917,"pas":0,"b":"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","h":[32,458,-273,32,458,-273,32,458,-273,32,458,-273,32,459,-273,32,459,-273,32,459,-274,32,459,-274,32,459,-274,33,459,-274,33,460,-274,33,460,-274,33,460,-274,33,461,-274,34,461,-274,34,461,-274,34,462,-274,34,462,-274,35,462,-274,35,463,-274,35,463,-274,35,463,-274,35,464,-275,36,464,-275,36,464,-275,36,464,-275,36,465,-275,36,465,-275,37,465,-275,37,465,-275,37,466,-275,37,466,-275,37,466,-275,37,466,-275,37,466,-275,37,466,-275,37,466,-275,37,466,-275,37,466,-275,37,466,-275,37,466,-275,37,466,-275,37,465,-275,37,465,-275,36,465,-275,36,465,-275,36,464,-275,36,464,-275,36,464,-275,35,463,-275,35,463,-274,35,463,-274,35,462,-274,34,462,-274,34,462,-274,34,461,-274,34,461,-274,33,461,-274,33,460,-274,33,460,-274,33,460,-274,33,460,-274,32,459,-274,32,459,-274,32,459,-274,32,459,-273,32,459,-273,32,458,-273,32,458,-273,32,458,-273],"air":0},"accroupi_marche":{"n":48,"d":2,"pas":0.737,"b":"801WKaREWD5qTBwsXELFQCZaNwkhWvsGCFiZAdVctgNSVN8ieVRbHlT6rMthLYSUDTjS0A4/GazypMFZbwJ9+kXrBa7//xZgDStKzDm3/VA/NcPJ0LdzSYbdcG9tALA0f0rvtTlEquW0Jsn+JFvnrsXm4mDTGY20SKifJMNTNBLZmoosXD+f8/pNSynIRC4+ckwRLIFCnUAxWiYJF1rzBgxYfgHRXKEDW1TCIolUNh5A+lPLni3KlBY4Y9AIP1msJ6XwWcsCRvp56/St6f8SYDkrRszvtqBQLzXTycS3gEkc3RVvfQAqNSBLALe0RLjlQSfZ/6Vamq7Z4p9g8B0xt16oyiE3VK0V+5rNLFY/X/PnTVkpAkX+PV1MHyy8Qm5ATVoxCfZZIgcYWHEBxlyvA2NUqyKVVBkeX/oGy/4tGJVBOALQHz/ArGylLVoHA+H5D+zMran/EGDdK5fMeLYPUAQ1/8mlt6BJsNzNblgAeDXESxe4QkUF5gAo8wAwWnauyt4dYP4hGLp1qA0fiVSsGFWbfC1HP7fyuU2AKU1Fyj0uTEQsCUM9QHZaVQnCWYIHKVhyAbRc3QNnVJwinlQGHqv6yMp5LmiVnDi5z0M/Q62wpWZaIgNH+QPtkq08/w9g8iw7zdy1TU/ANEPKc7fSSUfcnG4EAJk1ZEwludhFiObjKAYCyFl6rqnaVV/rJTO9iKiDHMNUGxvnm44uLT+r8XFNvimmRZU95EuALGRDC0CoWpEJfVkLCD9YgwGcXCcEaVSVIqFU/h0f+5/KBS+0lQk5is+BP9qt/aWlWhYDmPhH7kmtrP4NYGsuL84gtV1OZzSfyjO3FErm24Juhv+NNfhMGrpsRjjn3CkDA3NZoq6K1kdeqClwwJKoPBrrVPocr5z4LwM/QfAMTRgqDUZiPXxL1izNQ9w/4VrkCSlZuwhXWKYBf1yPBGdUnCKeVAYevPuVypcv85WXOYXPzD96rkGm2VrdAs/3xO/0rAf+BGBEMHrPRbQ6TfYzEcvitmVKl9uHbuL+SjVyTd+68UYN6NwqzwM5WfGue9L3XC8txsOWqEwYDFVOHrSdvTHDPnPukUyHKnxGMD39SkAtPUSvPxxbRwrOWIAJcVjUAV9cCAVjVKsilVQZHnH8p8okMCSWLDqjzyFAFa98pgNbfwIG91zxmKxf/fJfXjIM0VWz60tzM5XLhbbDSmDbqG4n/to0zU1ju1tH9OjOK1sEH1lcr4jOZluJMDLHmaijFixVQR/unsAzaT5U7ARMBivyRv88a0q6LbVEgT9VW7IKcFhPCotYDAI+XIsFW1TCIolUNh4z/dDKpTBElsY64M95QKavrKYhWwYCQvYD8zmsvvzXX6405NJSsm1K4TIqzCC2KktK2+VuYP1ANP1NmLuiR9zpniyXBCpZ36+fzSVbljCjx3KoWhY5VeUeXqD1NfQ96ulmS5Qrb0fMPMlJQi40RVM/iVsfCxNYHAujWEgCHVwRBlJU3yJ5VFse+f0MyxUxVZZiOzfQy0AosMumLlt6AYf1uvTZqx78tV8pNwPVQLG9SEIyzcy0tZpLVts7b5f8hjMATnm7xEe76kMtgQRcWXKw79FJXd0q/8L1p48YC1U2HAOiUjhaPT7nu0otLPFHljwZSdUuuEUiP7Vbhwu/V9kLt1iGAv9bkAZIVAEjZlSEHrP+WMtpMVOW5Tuh0BxBjLDgpjNb4wD09I72fKt0+41fzzl01xyw0EaWMXvNQLUOTIXbo2/b+7cy1E0Iu8FHf+utLRwEtVkNsY3bV2AjH7G6OacxHzNU8RTio8o6nDxI5AhKzSx3SF48X0hvL0BG7j7XW+MLeVd8DMZYwQLmWwEHPVQkI1JUsB5Y/63LoTFCllc8F9FdQdOw4qYmW04AfvSL+CarsfpkX488MdrvrqlE4jAxzsm0hkzO2xJwNPvnMYBNXLqjRyDs3y1/AydaprGl6MJhlw9MsjqnWCqEUQgI86VQPa47IeFPSXEtAEkgPKFHDDDLRrY+61stDEdX+QzQWPUC1FtcBzJURyM/VN0e2v8GzLcxIJasPJHRjkH0sNKmDlvC/zX0vvrcqsX5Ol9fPzzdva1EQicw8M5RtABNK9x/cLD6JjEKTYG5bEeT7NQttgKtWjKypPW5YJEA0KxYqS033kts9zCo2z+KOtTdk0gVLopJ3jvgRqkwWEd4PvFbXgwuV0UN0lgeA8tbmgcnVGgjLFQGHy8AYcypMeyV2zwK0qxB6rCwpulaSP8j9DX9pqqi+A5fNkKX4IqsnT9pL7PP2rN8TZfc5HBZ+oIwdkyEuB5HzeyJLc0BPlupsm7+B1+U9smqTK2MQV1EDuibqmBCNTls2tpHtC4WSpU7IUZBMeZHNT7kW2wMOVdODcxYOAPPW68HHlSFIxxUKx9EALfMbDGmldo8eNKsQaqwdqa1Wu7+UvQrAKKqSff4XvJETuRAq6k8qi500GSz8k0M3TlxQvoNMMpLbre4Rrvs9CzKANBb+7KkAWBeYvKhqgCxw0e1PZbdL63JRLM34tYmR0wvo0pGO2hF0zF1SOs9yVteDF5XIQ3AWEMD21uiBxdUnCMPVEgfJAAEzQ4xVpWlPNbSn0FBsDWmg1qx/sL0owPjqs31+15yR1/o3alzOe0tNNHxsmZOgd19cWH6xS8US1W2QkZu7Cwsv/9aXCuzLQJWXp3w5qrss41LVzic1t2vEkcCNlvTe0bZLy9L8Dq3RFkyBEmaPaNbNgyaV8QMrlg/A/BbdQcSVKsjBlRbH9T/Qs2ZMAOVUTwe03tBu6/rpUtalv5W9ZMHbKsZ9AdfsknJ7HCo/zUzLfLRhLLWTu/drnGx+qkvYEpItcFF7+tBK7v+0Vw4s3gBj17k70Or/7XgTTs0BdKbsjFJLDTmz9xFWDC6S5Q6E0TSMpNJQz11W/cL5lc9DJlYLQMLXCsHEFSxIwNUYx9b/23NEzCzlOE7S9NFQSOvn6UTWqD+CPbwCz+sHPILX69LivEMp1Yyfiyr0h2yQk9P3spxLvu4L7xJVrQ6RUfrQyrK/S9dIbNUANleke+jq0+3RU83MRXPWbUcSz0yk8xORcIwRUwwOoJDNzMhSuQ8QFujCz9YjguCWAkDKlzEBhJUqyMGVFsfuv55zYYvcJRSO1DTAUGBrlyl5lnW/tT2uhBlrbjv8l5sTaD2xqV7LtgrU9O9saBPl97KcdT7+i85SZmztkR76kQpAv1lXd+yjQDYXjju6asAuBFQNS9nzQG4xExHMHTJ0UQaMctMyTkCQ4szq0qCPAlbQQueWMkKaVjbAkxcSwYXVJwjD1RIHwH+a839Lj2UuTox07JA5a0jpcFZMv+i96IV0a4p7bVe5U7/+7qkkSqQK0LUD7GgT8Ter3GU/GYw30gas0BEnelYKHL8c116sgEBzF7M7C2sQLh1UNYtbMyHujJOVi6ZxmZEYDFKTWQ5lELNMy1LITzRWtcK/Fj5CVFYpAJtXMcFHlSFIxxUKx89/UTNfi4clBs69NJdQFSt9aSlWan/afgYGlywEOtzXiNQtgESpNImoSxx1gmvKE7T3ntxYv33MLZI47LhQ7jojCci/Fld9bGbAbZeX+ttrEC4oFDaLNLL27xkT3ssD8QNRJMxv00COTpC/TOmS8M7nFptClVZKQk6WGkCjVxBBSdUaCMsVAYfePwJzQwuDZSCOZ/SBkDUrNWkk1k1AB/5FR74sXvpPl4vUcQH6aNhIwsvB9qpq+9Ku94ncTD+sDHJSAmzqUPY5/QmLfwQXVKxRgKaXgXqqaw1uLhQACxMy+2+XVDHKuDBzUOyMSROqTj5QRk0DkxuO21aCQqjWWoIJlgtAqhcwQQyVEcjP1TdHsH7vMyyLRKU+jg20rQ/cazEpI1ZzQC3+dEhsLMq6BBeClLmDVmkjCBqMrHekKcURofewXDx/nsyC0l5s5hDDueSJoP8qFyksJECj14j6d2sULjdUAUrk8qawBlRWiknwKNDvzF4Tlw4zkElNGVMJTtIWrAJ4VnFBxZY9QG+XFAEPVQkI1NUsR4i+2bMdC0olIM4wdFwPy2sx6SWWWQBL/ptJYa13+bUXbRSrRNEpWQe9zXe44mjQ0BA3lBwmP9IM29JIbSqQ2XmZSYV/S5c+6/tAPBe9ekJrV+46VAhKtzJ4cGiUTso4L6PQ7sxt04eOLtBITSmTOk6L1poCQxaRwcMWMIBzVz0A0hUASNmVIQepPoJzFctTpQ4OErRMj8OrNKko1nzAW/69Sh2t2Xld109U7sYgKbaHEw5F+kMoAk66d3dbxoACDTtSfe04EPq5W8m2v2qW2KvGf57X97rMa1YuNpQeilPybPC+VF+JxO+lEOnMd9O8jfAQQw00Ey+OiZaNwkhWvsGCFiZAdVctgNSVN8ieVRbHlT6rMthLYSUDTjS0A4/GazypMFZbwJ9+nssg7l749xcwVPTHNenqRslPNftZJ0VNIbdcG9tALA0f0rvtTlEquW0Jsn+JFvnrmz8vV8E7UWtQri5UB0p9cgEwxpSNCfFvbdDfzHoTt835EHmM9pMqzoxWiYJF1rzBgxYfgHRXKEDW1TCIolUNh5A+lPLni3KlBY4Y9AIP1msJ6XwWcsCRvpMLq26juKOXCFUxB7YqJ0bVD598cebXS8c3RVvfQAqNSBLALe0RLjlQSfZ/6Vamq77/Ktfvuw7rcS2ek/mKn7KEsBLULEqjMDvQ0wx107hNx5CtDPITK06TVoxCfZZIgcYWHEBxlyvA2NUqyKVVBkeX/oGy/4tGJVBOALQHz/ArGylLVoHA+H5rjAxvIfgyluHVDYgiqntGsM/uvMQm3sssNzNblgAeDXESxe4QkUF5gAo8wAwWnauCv2jXwDtIq3MtYtOJyx7yxi7v0yaMNbFOkQOMapO+jdrQnozmkzFOnZaVQnCWYIHKVhyAbRc3QNnVJwinlQGHqv6yMp5LmiVnDi5z0M/Q62wpWZaIgNH+bUzLL5G3WNa9lQ6IeipdhlkQC70LZv0K0fcnG4EAJk1ZEwludhFiObjKAYCyFl6rp/8r1/U7QSti7RKTfot/szZtzRKPTTCyZREyzBkTio4yEI5M1JM8jqoWpEJfVkLCD9YgwGcXCcEaVSVIqFU/h0f+5/KBS+0lQ05i89/P9qt+6WjWhYDlfgWN4fAINleWGlVwiEFqpQXXUAS8/Wbby3m24Juhv+NNfhMGrpsRjjn3CkDA3NZoq7x+8ZfEe/krMmyc0uoMGnPM7cUSmc0n8r8RIMwAE5zODND9TLsSzg74VrkCSlZuwhXWKYBf1yPBGdUnCKeVAYevPubypIv7pWVOYzPyz90rj2m1VrXAtT3kjoww2TUv1XgVaEh86m+Fbs/ifBsnaAwl9uHbuL+SjVyTd+68UYN6NwqzwM5WfGu7vrlX7vww6wQsW9JdTMN0uK2ZUr2MxHLbkU4MIZN0DinQ64yb0uQOxxbRwrOWIAJcVjUAV9cCAViVKsilVQZHnD8p8olMCOWLDqjzyFAFa98pgNbfwIG9/Q9DcZ9z6pSW1bgIMmpTRSdPhHteJ/HNGDbqG4n/ts0zE1ju1tH9OjOK1sEH1lcr7/5A2Cn8qasda9WRzU2x9SFtsJKczOVy+dF6S/5TD05I0RkMt5K+DtVW7IKcFhPCotYDAI+XIsFW1TCIolUNh4z/dDKpTBElsY64M95QKavrKYhWwYCQvYgPmDGqc2pUZxWKR9hqS8UDD3r6BOidTlK2+VuYP1BNP1NmLuiR9zpniyXBCpZ3692+B5gwvSQrPatKUXiOJPXILYqS+IyKsxnRpUvXEy3OaZEFTI9Smw8iVsfCxNYHAujWEgCHVwRBlJU3yJ5VFse+f0MyxUxVZZcOzbQz0AnsM+mMlt5AYz1ZDgIwn3R2lRmVvgbmqhMFh87X+QtpUI+Vts7b5f8hjMATnm7xEe76kMtgQRcWXKwHvcyYAL3hKySrOhCdztz2rS1mktCMs3M7kY8L7JLPDowRcExjknrPLVbhwu/V9oLt1iGAv9bkAZIVAEjZlSFHrP+WMtpMVOW5Tuh0BxBjLDgpjNb4wD09IYslrqy2oBaTFX2FGinnxwGOazfnai1QoXbo2/a+7cy000Iu8FHf+utLRwEtVkNsbL1QmBl+YesR6uTQPM9Zt1AtQ5MljF7zXhH3y7+SsY6vUVoMdVIbj3XW+MLeVd8DMZYwQLmWwEHPVQkI1NUsR5Y/63LoTFCllc8F9FdQdOw4qYnW04AfvTxHIWzv+YtX1VSGgmhpiwn5DYx2xmsiUbO2xJwNPvoMYBNXLqjRyDs3y1/AydaprEz9Etg5fubrBGqLD5SQHDgybSGTOIwMs4FSHwuRUpTO01GCzEXSPQ961stDEdX+QzQWPUC1FtcBzJURyM/VN0e2v8HzLgxIJasPJHRj0H0sNKmDlvC/zb05g0frwzyO2HcTGn6h6coM/E0O9dTr4xJK9x/cLD6JjEKTYG5bEeT7NQttgKtWjKynPJPYIL+x6zxqLI7kkKP41K0AU0nMPDOk0gVLopJ3jvgRqkwWEd4PvFbXgwuV0UN0lgeA8tbmgcnVGgjLFQGHy8AYcypMeyV2zwK0qxB6rCwpulaSP8j9E8CO61T+nFhQEZm7RSq/DwzM7XTOrLWS5fc5HBZ+oIwdkyEuB5HzeyJLc0BPlupsufwTGA9AQ6t5qcpOa9Exebas3xNaS+zzyNJqC3SSGQ8c0dBMJpG+D7kW2wMOVdODcxYOAPPW68HHlSFIxxUKx9EALfMbDGmldU8eNKwQamweaa5Wu3+WPSI+82sh/4nYTRAv+MGrahDVzEi0Am1s00M3TlxQvoNMMpLbre4Rrvs9CzKANBb+7IL70JgFwR2rfGmkjaoRhDqZLPzTakuddCzSTYtH0jhPAdI1C/jRW4/yVteDF5XIQ3AWEMD21uiBxdUnCMPVEgfJAAEzQ4xVpWqPNfSm0FBsDOmgFqy/r30bffWrHoA62ASO8Dcxa81SE4vnMzNt1FPgd19cWH6xS8US1W2QkZu7Cwsv/9aXCuzEe0wYAcHAa4SpvEzfEhw7fGyZ07sLTbRQkrALHRHUz2aSGQvNUXaP6NbNgyZV8QMrlg/A/BbdQcSVKsjBlRbH9T/Qs2YMAOVUTwe03tBu6/rpUtalv5W9cn0Aa0qAcpg/DbX1wuyTEstLTrJd7qqUO/drnGy+qkvYEpItcFF7+tBK7v+0Vw4s0zrF2DOCZyuVqVYMSlK5PAXsmxOnS1d0tBKRyzWRrU9LEnwLpNENkB1W/cL5lc9DJlYLQMLXCsHEFSxIwNUYx9b/23NEzCzlN87S9NGQSOvoaUVWp/+CvbW8jGtQwGzYOEze9TGs2BNECsVxvS8uVFP3spxLvu4L7xJVrQ6RUfrQyrK/S9dIbNb6glg9wsUr9Sk8y62S2v0ALAaTY4uvtRcS8srS0YDPr1JeS4FRH9AQFujCz9YjguCWAkDKlzEBhJUqyMGVFsfuv55zYYvcJRSO1DTAUGBrlyl5lnW/tT2IPFbrSwBmGDBMWHS6bSqTiopVsMXv29Sl97KcdX7+i85SZmztkR76kQpAv1lXd+yVuoRYHcNW6+fpOksKE0R+KysI0rHMHTY40tQK9BFPj5ISgMuiEO2QAlbQQueWMkKaljbAkxcSwYXVJwjD1RIHwH+as39Lj2UuTox07JA5a0ipcFZMv+i92Pvfq0nAW1gQDAH0aS1f0+eJxTB0sDXUsTesHGU/GYw4Egas0BEnelYKHH8c116stzqK2CSDoevuaRLK3tOyfvYqP9FlTP73GJM2ipoRWk+zEqRLR5D3UDRWtcK/Fj5CVFYpAJtXMcFHlSFIxxUKx89/UTNfS4dlBs69NJdQFSt9aSlWar/afiO7ZytRgExYDAvKdAStgNQmyZnvwjC8lLQ3nlxYv37MLpI6rLkQ7jokCcp/FVd87Gm609gdw+pryKlLCqsT4f/+6T2QJM2AOLXTGwqE0WDPkRLKC3IQvRAnFptClVZKQk6WGkCjVxBBSdUaCMsVAYfePwJzQwuDZR+OZ/SCUDUrNekllk1ACP5sOu1rYYB5V9hLozPT7ZWUE0mar6cwr5Su94ncTD+sDHJSAmzqkPY5/QmLvwQXVKxXex3YF0Q2q/PpX0puVBDA3WhbTtpOSbnPE0MKtVEjD6sS8ssi0L7QG1aCQqjWWoIJ1gtAqhcwQQyVEcjP1TdHsH7vMyyLRKU+jg20rQ/cazEpI1ZzQC3+R7qza3FAaBfmi3rzn+2klB4J7O++cHwUYfewXDx/nsyDEl5s5hDDueTJoP8qFyksH/soWCcEUewoqYHKaRR+Qainv013Dve645NuymuRIc+Akx+LGNC9EBIWrAJ4VnFBxdY9QG+XFAEPVQkI1NUsR4i+2XMdC0olIk4wtFrPy2sw6SSWWQBKvrG6eitdQGlX5gs9c3QttRQEyzkwZC+YU9A3lBwmP9HM29JIbSqQ2XmZSYV/S5c+6/B68lgehMYsWqnUChxUq0KlZxIMbY9zO/NTX4pnUR1PkJMQixTQuJAL1poCQxaRwcMWMIBzVz0A0hUASNmVIQepPoJzFctTpQ4OErRMj8OrNKko1nzAW/6lOr/rZoA6V+ZK+vMJbcGURMy2MYduqlL6d3dbxoACDTtSfe04EPq5W8m2v2qW2Kv5unoYCwWdrL/p/ImJ1NpDlKb7S3mPoXy","h":[28,459,-274,31,460,-274,33,464,-274,35,470,-274,36,478,-274,37,486,-274,37,494,-273,37,500,-273,37,506,-273,36,509,-272,35,511,-272,33,512,-271,31,512,-271,29,512,-270,27,510,-270,25,506,-269,22,502,-269,20,496,-268,17,489,-268,14,481,-268,11,472,-268,8,465,-268,6,459,-268,3,455,-268,0,453,-268,-2,455,-268,-5,459,-269,-6,465,-269,-8,473,-269,-9,482,-269,-9,490,-270,-9,497,-270,-9,503,-270,-8,507,-270,-7,510,-270,-5,512,-270,-4,512,-271,-2,512,-271,1,511,-271,3,508,-271,6,505,-271,8,499,-272,11,493,-272,14,485,-272,17,477,-273,20,470,-273,23,464,-273,26,460,-273],"air":0},"air":{"n":60,"d":2.5,"pas":-0.001,"b":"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","h":[-29,848,-88,-28,848,-88,-27,848,-88,-26,848,-88,-26,848,-87,-25,848,-87,-24,848,-87,-23,848,-87,-21,848,-87,-20,848,-86,-19,847,-86,-18,847,-86,-17,847,-86,-16,847,-86,-15,847,-85,-14,847,-85,-14,847,-85,-13,847,-85,-12,847,-85,-11,848,-85,-11,848,-85,-10,848,-85,-10,848,-84,-10,848,-84,-10,848,-85,-10,848,-85,-10,848,-85,-10,848,-85,-11,848,-85,-11,847,-85,-12,847,-85,-13,847,-85,-13,847,-85,-14,847,-85,-15,847,-86,-16,847,-86,-17,847,-86,-18,847,-86,-19,847,-86,-21,847,-86,-22,847,-86,-23,847,-86,-24,847,-87,-25,847,-87,-26,848,-87,-27,848,-87,-28,848,-87,-29,848,-87,-29,848,-87,-30,848,-87,-30,848,-88,-31,848,-88,-31,848,-88,-31,848,-88,-31,848,-88,-31,848,-88,-31,848,-88,-31,848,-88,-30,848,-88,-30,848,-88],"air":0},"sprint":{"n":16,"d":0.667,"pas":2.865,"b":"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","h":[18,847,-73,14,795,-73,8,782,-73,1,813,-73,-8,879,-73,-14,911,-73,-16,905,-73,-17,886,-73,-17,847,-73,-10,795,-73,-4,782,-73,-1,813,-73,4,879,-73,9,911,-73,14,905,-73,17,886,-73],"air":[113,12,13,0,95,237,259,230,163,103,10,15,82,158,234,170]},"vise":{"n":40,"d":1.667,"pas":0,"b":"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","h":[3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84,3,857,-84],"air":0}};

;
/* Mouvements captés sur les humains : chaque corps rejoue les rotations absolues des os, puis les bras et l'arme s'ajustent par-dessus */
{const NOMS=['bassin','ventre','torse','cou','tete','epL','coL','poL','haL','geL','chL','epR','coR','poR','haR','geR','chR'],RB=['Pelvis','Spine1','Spine2','Neck','Head','L_UpperArm','L_Forearm','L_Hand','L_Thigh','L_Calf','L_Foot','R_UpperArm','R_Forearm','R_Hand','R_Thigh','R_Calf','R_Foot'],PAR=[-1,0,1,2,3,2,5,6,0,8,9,2,11,12,0,14,15],BAS=new Set([0,8,9,10,14,15,16]),MIR=[0,1,2,3,4,11,12,13,14,15,16,5,6,7,8,9,10];
const clip=k=>{const c=MO.mv[k];if(!c.a){const b=atob(c.b),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);c.a=new Int16Array(u.buffer);c.b=0;c.y0=c.h[1]}return c},BOUCLE=/^(marche|course|repos|accroupi|air|sprint|vise)/;
const qa=new THREE.Quaternion(),qb=new THREE.Quaternion();
/* lit un mouvement à la phase u : D = rotations absolues, h = hanches, v = hauteur des pieds en l'air */
const lire=(k,u,D,mir)=>{const c=clip(k),L=BOUCLE.test(k),n=c.n,x=L?(u-Math.floor(u))*n:Math.min(.9999,Math.max(0,u))*(n-1),i=Math.floor(x)%n,j=L?(i+1)%n:Math.min(i+1,n-1),f=x-Math.floor(x),a=c.a;
  for(let b=0;b<17;b++){const s=(i*17+b)*4,e=(j*17+b)*4;qa.set(a[s],a[s+1],a[s+2],a[s+3]).normalize();qb.set(a[e],a[e+1],a[e+2],a[e+3]).normalize();D[b].copy(qa).slerp(qb,f)}
  const g=q=>(c.h[i*3+q]*(1-f)+c.h[j*3+q]*f)/1000;D.x=g(0);D.z=g(2);D.v=c.air?(c.air[i]*(1-f)+c.air[j]*f)/1000:0;return D};
const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const tas=()=>Array.from({length:17},()=>new THREE.Quaternion());
MO.mvPas=k=>clip(k).pas;
const hab=HU.habiller;HU.habiller=function(m,gear){const o=gear.opt,pre=Object.keys(m.os)[0].slice(0,5)+'_',RI=RB.map(n=>m.os[pre+n].getWorldQuaternion(new THREE.Quaternion()).invert()),R0=RI.map(q=>q.clone().invert());hab.call(HU,m,gear);const a=m.eq,I=a.I,D=tas(),D2=tas(),W=tas(),sx=/^f|^cf/.test(o.corps||'')?'f':'m',zo=!!o.ravage,h=(()=>{let s=0;for(const c of o.corps||'x')s=s*31+c.charCodeAt(0)|0;return Math.abs(s)})(),idx=NOMS.map(n=>I[n]),ech=(o.corps||'')[0]==='c'?.82:1,E=new THREE.Euler();
  const st=m.st={marche:zo?'marche_z'+h%3:'marche_'+sx,course:zo?'course_z'+h%2:'course_'+sx,repos:zo?'repos_z':'repos_'+sx+(h%2?'':'2'),attaque:'coup',touche:h%2?'touche':'touche2',mort:'mort',accroupi:'accroupi',accroupi_marche:'accroupi_marche',air:'air'};
  m.pas=mode=>(MO.mvPas(st[mode]||mode)||1.4)*ech*m.G.scale.y;m.mir=false;m.h0=h%97/10;
  /* mir : même mouvement vu dans un miroir (les chutes ne se ressemblent pas toutes) */
  const miroir=D=>{const o=D.map((q,b)=>qa.copy(q).multiply(RI[b]).clone());for(let b=0;b<17;b++){const s=o[MIR[b]];D[b].set(s.x,-s.y,-s.z,s.w).multiply(R0[b])}D.x=-D.x;return D};
  a.sol.mv=(QL,r,an,mode,t,loco)=>{let k=st[mode];const arme=o.pistolet||o.lourd;if(mode==='cri')k=st.repos;const lance=mode==='attaque'&&o.jet,griffe=zo&&mode==='attaque';if(mode==='attaque'&&(arme||lance||griffe))k=zo?st.repos:'repos_'+sx;if(!k||!MO.mv[k])return null;
    let u=t;if(k.startsWith('repos')||k==='accroupi')u=MO.h?(MO.h()+m.h0)/clip(k).d:t;if(mode==='attaque'&&!arme&&!lance&&!griffe)u=t<.45?t/.45*.36:.36+(t-.45)/.55*.5;
    lire(k,u,D);if(mode==='mort'&&m.mir)miroir(D);let v=D.v,x=D.x,z=D.z,K=k;
    /* tireur : il se campe sur ses jambes en épaulant, et encaisse le recul */
    if(mode==='attaque'&&arme){const A=m.eq.sol.arme||0,p=A?A.k*A.k*(3-2*A.k):0;if(p>.001){lire('vise',MO.h?(MO.h()+m.h0)/clip('vise').d:0,D2);for(let b=0;b<17;b++)if(BAS.has(b)||b===1||b===2)D[b].slerp(D2[b],p*(b===1||b===2?.55:.9));D[3].slerp(R0[3],p*.6);D[4].slerp(R0[4],p*.8);const rc=A.rec*.07;for(const b of[1,2,3])D[b].premultiply(qa.setFromEuler(E.set(-rc*(b===1?.5:1),0,0)))}}
    /* arme de mêlée : appuis fermes, sans fente jusqu'au sol */
    if(mode==='attaque'&&!arme&&!lance&&!griffe){lire('vise',0,D2);for(const b of BAS)D[b].slerp(D2[b],.55);for(const[b,q]of[[1,.45],[2,.35],[3,.3]])D[b].slerp(R0[b],q)}
    /* zombie : se dresse, lève les deux mains, puis s'abat sur sa proie */
    if(griffe){const g=h%2?1:-1,w=ss(0,.3,t)*(1-ss(.36,.47,t)),c=ss(.36,.47,t)*(1-ss(.62,1,t)),y=-.28*g*w+.4*g*c,a0=.5*(1-c-w);lire(st.repos,0,D2);for(const[b,q]of[[1,.45],[2,1],[3,1.1],[4,.9]])D[b].premultiply(qa.setFromEuler(E.set((-.2*w+.52*c)*q,y*q,-.1*g*w*q)));
      for(const[b,d]of[[5,1],[11,-1]]){const f=d===g?1:.86,x1=(1.35*a0+2.3*w+1.02*c)*f,x2=(1.6*a0+2.95*w+1.22*c)*f,ec=d*(.3*w-.22*c);for(const[j,x]of[[b,x1],[b+1,x2],[b+2,x2-.35+.5*c]])D[j].copy(D2[j]).premultiply(qa.setFromEuler(E.set(-x,0,ec*(j===b?1:.5),'ZXY')))}
      lire(st.marche,g>0?.27:.77,D2);if(!loco){const p=.85*c+.25*w;for(const b of BAS)D[b].slerp(D2[b],p)}}
    /* lancer : bras armé derrière l'oreille, le buste tourne, le bras fouette */
    if(lance){const w=ss(0,.3,t)*(1-ss(.36,.5,t)),c=ss(.36,.5,t)*(1-ss(.72,1,t)),v=Math.exp(-Math.pow((t-.45)/.06,2));lire('vise',0,D2);if(!loco)for(const b of BAS)D[b].slerp(D2[b],Math.min(1,w+c));for(const[b,q]of[[1,.5],[2,1]])D[b].premultiply(qa.setFromEuler(E.set((-.16*w+.3*c)*q,(-.75*w+.5*c)*q,(-.12*w+.1*c)*q)));lire(st.repos,0,D2);
      const os=(j,x,z,p)=>{qb.copy(D2[j]).premultiply(qa.setFromEuler(E.set(-x,0,z,'ZXY')));D[j].slerp(qb,p)},p=Math.min(1,w+c+v*.3);os(11,.35*w+2.1*v+.95*c*(1-v),-1.45*w-.3*v+.22*c,p);os(12,2.75*w+2.2*v+.9*c*(1-v),-.35*w+.45*c,p);os(13,2.9*w+2*v+.7*c*(1-v),-.3*w+.45*c,p);os(5,1.35*w+.25*c,.25*w,p);os(6,1.6*w+1.1*c,.1*w,p);os(7,1.6*w+1.1*c,0,p)}
    if(loco&&st[loco[0]]){const k2=st[loco[0]];lire(k2,loco[1],D2);for(const b of BAS)D[b].copy(D2[b]);D[1].slerp(D2[1],.6);v=D2.v;x=D2.x;z=D2.z;K+='+'+k2}
    /* zombie en chasse : les bras se tendent vers la proie, l'un plus haut que l'autre */
    if(zo&&(mode==='course'||mode==='marche')){const f=mode==='course'?1:.55,s=Math.sin(u*2*Math.PI),g=h%2?1:-1;lire(st.repos,0,D2);for(const[b,d,a1,a2]of[[5,1,1.12+.2*g,1.38+.16*g],[11,-1,1.12-.2*g,1.38-.16*g]]){for(const[j,x]of[[b,a1],[b+1,a2],[b+2,a2-.35]])D[j].copy(D2[j]).premultiply(qa.setFromEuler(E.set(-(x+.09*s*d)*f,-.1*d,.03*s)))}}
    for(let b=0;b<17;b++){const i=idx[b];if(i===undefined)continue;W[b].copy(D[b]).multiply(RI[b]);if(b)QL[i].copy(W[PAR[b]]).invert().multiply(W[b]);else QL[i].copy(W[0]);if(arme&&mode!=='mort'&&b>1&&b<5)QL[i].multiply(qa.setFromEuler(E.set(an[i][0],mode==='attaque'&&b>2?0:an[i][1],an[i][2])))}
    if(mode==='mort'){/* en tombant, les bras finissent relâchés près du corps */const w=Math.min(1,Math.max(0,(t-.3)/.3)),q=w*w*(3-2*w);lire(st.repos,0,D2);for(const[b,g]of[[5,1],[11,-1],[6,0],[12,0]]){const p=PAR[b];qb.copy(D2[p]).multiply(RI[p]).invert().multiply(qa.copy(D2[b]).multiply(RI[b]));if(g)qb.premultiply(qa.setFromEuler(E.set(0,0,g*(m.mir?.3:.5))));QL[idx[b]].slerp(qb,q*.9)}}
    const e=ech;r.rx=r.rz=0;r.y=0;r.x=mode==='mort'?x*e:x*e*.8;r.z=mode==='mort'?(z+.08)*e:z*e*.8;r.v=v*e;if(mode==='mort')r.die=1;return K};
  m.poser0=m.poser;const tp=new THREE.Vector3(...gear.bones[I.tete][1]),Rt=new THREE.Matrix4(),T1=new THREE.Matrix4(),Eh=new THREE.Euler();
  m.poser=(mode,t,loco)=>{a.poser(mode,t,loco);if(m.hoche&&mode!=='mort'){Rt.makeRotationFromEuler(Eh.set(...m.hoche));T1.makeTranslation(tp.x,tp.y,tp.z);T1.multiply(Rt);Rt.makeTranslation(-tp.x,-tp.y,-tp.z);a.mats[I.tete].multiply(T1.multiply(Rt))}m.suivre()};m.poser('repos',0);return m}}

;PNJ.moteur={MO,HU};
