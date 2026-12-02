import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[z,h,RE,NE,i,j,CE]='#VALUE!,#DIV/0!,#REF!,#NAME?,#N/A,#NUM!,#CIRC!'.split(',').map(c=>'\x01'+c);
const _=v=>v?.[0]==='\x01';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<[=>]?|>=|[-+*/^&=<>%(),]))/y;
let H,m;
function p(s){H=[];const A=[];let m;while(m=TOK.exec(s))A.push(m);
let i=0;const q=v=>A[i]?.[5]===v;
const PS=['^','*/','+-','&','<>=<='];
const v=d=>{let a=d?v(d-1):c();while(PS[d].includes(A[i]?.[5]))a=['b',A[i++][5],a,d?v(d-1):c()];return a};
const r=()=>{const t=A[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){const z=t[3].replace(/\$/g,'').split(':').map(x=>[x.charCodeAt(0)-64,+x.slice(1)]);const[a,b]=z,n=b?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]];H.push(n);return n}
if(t[4]){const w=t[4].toUpperCase();if(q('(')){i++;const a=[];if(!q(')'))do a.push(v(4));while(q(',')&&++i);i++;return['f',w,a]}return{TRUE:['l',true],FALSE:['l',false]}[w]||['n',w]}
const e=v(4);return i++,e
};
const u=()=>q('-')|q('+')?['u',A[i++][5],u()]:r();
const c=()=>{let a=u();while(q('%'))i++,a=['p',a];return a};
return v(4)}
const E=Date.UTC(1899,11,30);
function w(text){
const C=new Map();
for(const line of text.split('\n'))if(line){const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};
if(s[0]==='='){x.a=p(s.slice(1));x.rf=H}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x)}
const Y=[...C.values()].filter(x=>x.a),d=new Map();
for(const z of Y){const s=new Set();for(const n of z.rf){if(n[0]==='r'){const g=C.get(n[2]*32+n[1]);if(g&&g.a)s.add(g)}else for(const g of Y)if(g.c>=n[1]&g.c<=n[3]&g.r>=n[2]&g.r<=n[4])s.add(g)}d.set(z,s)}
const y=new Set();
for(const z of Y){const seen=new Set([z]),st=[...d.get(z)];while(st.length){const k=st.pop();if(k===z){y.add(z);break}if(!seen.has(k))seen.add(k),st.push(...d.get(k))}}
const V=(c,r)=>{const x=C.get(r*32+c);return!x?null:!x.a?x.v:y.has(x)?CE:x.v??=e(x.a)??0};
const D=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:_(v)?v:typeof v=='boolean'?+v:(m=D.exec(v))?m[2]?+m[1]/100:+m[1]:z;
const T=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:_(v)?v:v==null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??z;
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const o=(a,b)=>{a??=[0,'',false][K(b)];b??=[0,'',false][K(a)];const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return(l>m)-(l<m)}return(a>b)-(a<b)};
const R=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const F=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const U=a=>{const o=[];for(const n of a){const q=R(n);if(q)for(const v of F(q)){if(_(v))return v;if(K(v)===0)o.push(v)}else{const v=N(e(n));if(_(v))return v;o.push(v)}}return o};
const M=x=>x.reduce((a,b)=>a+b,0);
const X=(x,h)=>x.reduce((a,b)=>(h?Math.max:Math.min)(a,b),x[0]??0);
const L=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x==null|_(x)|K(x)!==K(v))continue;const z=o(x,v);if(!t){if(!z)return k}else if(t===1?z<=0:z>=0)f=k;else break}return f};
const W=v=>_(v)?v:Math.trunc(v);
const S=(a,l)=>{if(!a.length|a.length>2)return z;const t=T(e(a[0]));if(_(t))return t;const n=W(a.length===2?N(e(a[1])):1);if(_(n))return n;return n<0?z:l?t.slice(0,n):n===0?'':t.slice(-n)};
const P=(a,k)=>{if(a.length!==1)return z;let n=N(e(a[0]));if(_(n))return n;if((n-=n%1)<61|n>2958465)return j;const d=new Date(E+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const f=v=>Number.isFinite(v)?v:j;
const G=(a,h)=>{const x=U(a);return _(x)?x:h(x)};
const J={
SUM:a=>G(a,x=>f(M(x))),
AVERAGE:a=>G(a,x=>x.length?f(M(x)/x.length):h),
MIN:a=>G(a,x=>X(x,0)),
MAX:a=>G(a,x=>X(x,1)),
COUNT:a=>{let n=0;for(const t of a){const q=R(t);if(q)for(const v of F(q))n+=K(v)===0;else{const v=e(t);n+=K(v)===0|typeof v=='boolean'|K(v)===1&!_(N(v))}}return n},
IF:a=>{if(a.length<2|a.length>3)return z;const c=B(e(a[0]));return _(c)?c:c?e(a[1]):a.length===3?e(a[2]):false},
VLOOKUP:a=>{if(a.length<3|a.length>4)return z;const v=e(a[0]);if(_(v))return v;if(v==null)return i;const q=R(a[1]);if(!q)return z;const col=W(N(e(a[2])));if(_(col))return col;const ap=a.length===4?B(e(a[3])):true;if(_(ap))return ap;if(col<1|col>q[3]-q[1]+1)return col<1?z:RE;const k=L(v,F([0,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?i:V(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(a.length<2|a.length>3)return z;const q=R(a[0]);if(!q)return z;let row=W(N(e(a[1])));if(_(row))return row;let col=1;if(a.length===3){col=W(N(e(a[2])));if(_(col))return col}else if(q[2]===q[4]&q[3]>q[1]){col=row;row=1}if(row<1|col<1|row>q[4]-q[2]+1|col>q[3]-q[1]+1)return row<1|col<1?z:RE;return V(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{if(a.length<2|a.length>3)return z;const v=e(a[0]);if(_(v))return v;if(v==null)return i;const q=R(a[1]);if(!q)return z;let t=a.length===3?W(N(e(a[2]))):1;if(_(t))return t;t=Math.sign(t);if(q[2]!==q[4]&q[1]!==q[3])return i;const k=L(v,F(q),t);return k<0?i:k+1},
CONCAT:a=>{let s='';for(const t of a){const q=R(t);for(const v of q?F(q):[e(t)]){if(_(v))return v;s+=T(v)}}return s},
LEFT:a=>S(a,1),RIGHT:a=>S(a,0),
LEN:a=>{if(a.length!==1)return z;const t=T(e(a[0]));return _(t)?t:t.length},
DATE:a=>{if(a.length!==3)return z;const p=a.map(t=>W(N(e(t))));for(const x of p)if(_(x))return x;const[y,m,d]=p;if(y<1900|y>9999)return j;const mo=y*12+m-1,yy=Math.floor(mo/12),s=(Date.UTC(yy,mo-yy*12,d)-E)/864e5;return s>=61&s<=2958465?s:j},
YEAR:a=>P(a,0),MONTH:a=>P(a,1),DAY:a=>P(a,2)};
function b(op,a,b){if(op==='&'){const s=T(a),t=T(b);return _(s)?s:_(t)?t:s+t}if(op[0]>'/'&op!=='^'){if(_(a))return a;if(_(b))return b;const z=o(a,b);return op==='='?z===0:op==='<>'?z!==0:op==='<'?z<0:op==='>'?z>0:op==='<='?z<=0:z>=0}const x=N(a);if(_(x))return x;const y=N(b);if(_(y))return y;if(op==='/')return y===0?h:f(x/y);if(op==='^'){if(!x)return y?y<0?h:0:j;const p=x**y;return p!==p?j:f(p)}return f(op==='+'?x+y:op==='-'?x-y:x*y)}
function e(n){const k=n[0];if(k==='l')return n[1];if(k==='r')return V(n[1],n[2]);if(k==='g')return z;if(k==='n')return NE;if(k==='u'){const v=e(n[2]);if(n[1]==='+')return v;const x=N(v);return _(x)?x:-x||0}if(k==='p'){const x=N(e(n[1]));return _(x)?x:x/100}if(k==='f'){const f=J[n[1]];return f?f(n[2]):NE}return b(n[1],e(n[2]),e(n[3]))}
const g=v=>_(v)?v.slice(1):typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
return Y.map(z=>z.ref+'\t'+g(V(z.c,z.r))+'\n').join('')}
for(const id of fs.readdirSync(I))fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',w(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
