import{readdirSync as R,mkdirSync as M,readFileSync as F,writeFileSync as W}from'node:fs';
import{join as J}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),isE=v=>v&&typeof v=='object'&&v.e,fin=x=>Number.isFinite(x)?x:E('#NUM!'),fl=Math.floor;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function tok(s){const o=[];let a=0,m;T.lastIndex=0;while(a<s.length){if(/^\s*$/.test(s.slice(a)))break;T.lastIndex=a;m=T.exec(s);if(!m)throw new Error('bad token');a=T.lastIndex;o.push(m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]])}return o}
function parse(s){const t=tok(s);let i=0;const is=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&t[i][0]=='o'&&o.includes(t[i][1])){const q=t[i++][1];a=['b',q,a,n()]}return a};
const prim=()=>{const x=t[i++];if(!x)throw new Error('short formula');
if(x[0]=='n'||x[0]=='s')return['l',x[1]];
if(x[0]=='r'){const[a,b]=x[1].split(':'),A=at(a);if(!b)return['r',A[0],A[1]];const B=at(b);return['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]}
if(x[0]=='w'){if(is('(')){i++;const a=[];if(!is(')')){a.push(cmp());while(is(',')){i++;a.push(cmp())}}if(!is(')'))throw new Error('unclosed call');i++;return['f',x[1],a]}if(x[1]=='TRUE')return['l',true];if(x[1]=='FALSE')return['l',false];return['n',x[1]]}
if(x[0]=='o'&&x[1]=='('){const e=cmp();if(!is(')'))throw new Error('unclosed paren');i++;return e}
throw new Error('bad primary')};
const un=()=>is('-')||is('+')?['u',t[i++][1],un()]:prim();
const pc=()=>{let a=un();while(is('%')){i++;a=['u','%',a]}return a};
const pw=bin(pc,['^']),mu=bin(pw,['*','/']),ad=bin(mu,['+','-']),cc=bin(ad,['&']),cmp=bin(cc,['=','<>','<','>','<=','>=']);
const tree=cmp();if(t[i])throw new Error('trailing input');return tree}
const D=(y,m,d)=>{y-=m<=2?1:0;const e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const C=z=>{z+=719468;const e=fl(z/146097),q=z-e*146097,o=fl((q-fl(q/1460)+fl(q/36524)-fl(q/146096))/365),p=q-(365*o+fl(o/4)-fl(o/100)),m2=fl((5*p+2)/153),m=m2+(m2<10?3:-9);return[o+e*400+(m<=2?1:0),m,p-fl((153*m2+2)/5)+1]};
const EP=D(1899,12,30);
function wb(text){const cells=new Map(),ord=[];
for(const line of text.split('\n')){if(!line)continue;const tb=line.indexOf('\t'),ref=line.slice(0,tb),s=line.slice(tb+1),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r};
if(s[0]=='='){x.a=parse(s.slice(1));ord.push(ref)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells.set(r*32+c,x)}
const Fs=[...cells.values()].filter(x=>x.a),dep=new Map();
for(const f of Fs){const s=new Set();const w=n=>{if(n[0]=='r'){const g=cells.get(n[2]*32+n[1]);if(g&&g.a)s.add(g)}else if(n[0]=='g'){for(const g of Fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g)}else if(n[0]=='b'){w(n[2]);w(n[3])}else if(n[0]=='u')w(n[2]);else if(n[0]=='f')for(const a of n[2])w(a)};w(f.a);dep.set(f,s)}
const circ=new Set();
for(const f of Fs){const seen=new Set(),st=[...dep.get(f)];while(st.length){const g=st.pop();if(g===f){circ.add(f);break}if(seen.has(g))continue;seen.add(g);for(const h of dep.get(g))st.push(h)}}
const val=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return E('#CIRC!');if(x.v===undefined){const v=ev(x.a);x.v=v===null?0:v}return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?(v?1:0):(m=>m?m[2]=='%'?+m[1]/100:+m[1]:E('#VALUE!'))(NT.exec(v));
const toT=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15)));
const toB=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:E('#VALUE!'))(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord2=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;else b=typeof a=='number'?0:typeof a=='string'?'':false}const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}return a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'?[n[1],n[2],n[3],n[4]]:n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of all(q)){if(isE(v))return v;if(typeof v=='number')o.push(v)}}else{const v=toN(ev(n));if(isE(v))return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord2(x,v);if(t==0){if(o==0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const tr=v=>isE(v)?v:Math.trunc(v);
const side=(a,l)=>{if(a.length<1||a.length>2)return E('#VALUE!');const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length==2?tr(toN(ev(a[1]))):1;if(isE(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{if(a.length!=1)return E('#VALUE!');let n=toN(ev(a[0]));if(isE(n))return n;n=fl(n);if(n<61||n>2958465)return E('#NUM!');return C(n+EP)[k]};
const F={
SUM:a=>{const x=nums(a);if(isE(x))return x;let s=0;for(const n of x)s+=n;return fin(s)},
AVERAGE:a=>{const x=nums(a);if(isE(x))return x;if(!x.length)return E('#DIV/0!');let s=0;for(const n of x)s+=n;return fin(s/x.length)},
MIN:a=>{const x=nums(a);if(isE(x))return x;let m=x.length?x[0]:0;for(const n of x)if(n<m)m=n;return m},
MAX:a=>{const x=nums(a);if(isE(x))return x;let m=x.length?x[0]:0;for(const n of x)if(n>m)m=n;return m},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of all(q))if(typeof v=='number')n++;continue}const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean')n++;else if(typeof v=='string'&&!isE(toN(v)))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E('#VALUE!');const v=ev(a[0]);if(isE(v))return v;if(v===null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');const c=tr(toN(ev(a[2])));if(isE(c))return c;const p=a.length==4?toB(ev(a[3])):true;if(isE(p))return p;if(c<1)return E('#VALUE!');if(c>q[2]-q[0]+1)return E('#REF!');const k=look(v,all([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return E('#N/A');return val(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const q=rc(a[0]);if(!q)return E('#VALUE!');let r=tr(toN(ev(a[1])));if(isE(r))return r;let c=1;if(a.length==3){c=tr(toN(ev(a[2])));if(isE(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return val(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const v=ev(a[0]);if(isE(v))return v;if(v===null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length==3){t=tr(toN(ev(a[2])));if(isE(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E('#N/A');const k=look(v,all(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?all(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length!=1)return E('#VALUE!');const t=toT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(a.length!=3)return E('#VALUE!');const p=[];for(const x of a){const n=tr(toN(ev(x)));if(isE(n))return n;p.push(n)}const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return E('#NUM!');const mo=y*12+m-1,yy=fl(mo/12),s=D(yy,mo-yy*12+1,1)+d-1-EP;return s<61||s>2958465?E('#NUM!'):s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function bn(o,a,b){if(o=='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t}
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){if(isE(a))return a;if(isE(b))return b;const r=ord2(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;
if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);if(o=='/')return y==0?E('#DIV/0!'):fin(x/y);
if(x==0&&y==0)return E('#NUM!');if(x==0&&y<0)return E('#DIV/0!');const p=Math.pow(x,y);return Number.isNaN(p)?E('#NUM!'):fin(p)}
function ev(n){switch(n[0]){case'l':return n[1];case'r':return val(n[1],n[2]);case'g':return E('#VALUE!');case'n':return E('#NAME?');
case'u':{if(n[1]=='+')return ev(n[2]);const x=toN(ev(n[2]));if(isE(x))return x;return n[1]=='%'?x/100:x==0?0:-x}
case'f':{const f=F[n[1]];return f?f(n[2]):E('#NAME?')}
case'b':return bn(n[1],ev(n[2]),ev(n[3]))}return E('#VALUE!')}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v==0?0:v);
return ord.map(rf=>rf+'\t'+fmt(val(rf.charCodeAt(0)-64,+rf.slice(1)))+'\n').join('')}
for(const id of R(I).sort()){M(J(O,id),{recursive:true});W(J(O,id,'values.txt'),wb(F(J(I,id,'workbook.txt'),'utf8')))}
