import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],E=c=>({e:EC[c]}),isE=v=>v?.e,fin=x=>isFinite(x)?x:E(5),fl=Math.floor;let SR;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function tok(s){s=s.trimEnd();const o=[];let a=0,m;T.lastIndex=0;while(a<s.length){T.lastIndex=a;m=T.exec(s);if(!m)throw 0;a=T.lastIndex;o.push(m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]])}return o}
function parse(s,c,r){SR=0;const t=tok(s);let i=0;const is=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&t[i][0]=='o'&&o.includes(t[i][1]))a=['b',t[i++][1],a,n()];return a};
const prim=()=>{const x=t[i++];
if(x[0]=='n'||x[0]=='s')return['l',x[1]];
if(x[0]=='r'){const[a,b]=x[1].split(':'),A=at(a);if(!b){if(A[0]==c&&A[1]==r)SR=1;return['r',A[0],A[1]]}const B=at(b),g=[Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];if(c>=g[0]&&c<=g[2]&&r>=g[1]&&r<=g[3])SR=1;return['g',g[0],g[1],g[2],g[3]]}
if(x[0]=='w'){if(is('(')){i++;const a=[];while(!is(')')){a.push(cmp());if(is(','))i++}i++;return['f',x[1],a]}if(x[1]=='TRUE')return['l',true];if(x[1]=='FALSE')return['l',false];return['n',x[1]]}
const e=cmp();i++;return e};
const un=()=>is('-')||is('+')?['u',t[i++][1],un()]:prim();
const pc=()=>{let a=un();while(is('%')){i++;a=['u','%',a]}return a};
const pw=bin(pc,['^']),mu=bin(pw,['*','/']),ad=bin(mu,['+','-']),cc=bin(ad,['&']),cmp=bin(cc,['=','<>','<','>','<=','>=']);
return cmp()}
const D=(y,m,d)=>{y-=m<3;const e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};const B=Date.UTC(1899,11,30);
function wb(text){const cells=new Map(),ord=[];
text.replace(/([A-Z][1-9]\d*)\t([^\n]*)/g,(m,ref,s)=>{const c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r};
if(s[0]=='='){x.a=parse(s.slice(1),c,r);ord.push(ref);if(SR)x.v=E(6)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells.set(r*32+c,x)});
const val=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.v!==undefined)return x.v;if(x.b)return E(6);x.b=1;x.v=ev(x.a)??0;x.b=0;return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:E(1))(NT.exec(v));
const toT=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const toB=v=>typeof v=='boolean'?v:isE(v)?v:v===null?0:typeof v=='number'?v:({TRUE:1,FALSE:0})[v.toUpperCase()]??E(1);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const ord2=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const u=a.toLowerCase(),w=b.toLowerCase();return u==w?0:u<w?-1:1}return a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'?[n[1],n[2],n[3],n[4]]:n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of all(q)){if(isE(v))return v;if(typeof v=='number')o.push(v)}}else{const v=toN(ev(n));if(isE(v))return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)-rk(v))continue;const o=ord2(x,v);if(t==0){if(o==0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const tr=v=>isE(v)?v:Math.trunc(v);const ia=a=>tr(toN(ev(a)));
const side=(a,l)=>{if(a.length<1||a.length>2)return E(1);const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length==2?ia(a[1]):1;if(isE(n))return n;if(n<0)return E(1);return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{if(a.length!=1)return E(1);let n=toN(ev(a[0]));if(isE(n))return n;n=fl(n);if(n<61||n>2958465)return E(5);const d=new Date(B+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const ag=(a,k)=>{const x=nums(a);if(isE(x))return x;let s=0;for(const n of x)s+=n;if(k<2)return k?x.length?fin(s/x.length):E(0):fin(s);let m=x.length?x[0]:0;for(const n of x)if(k==2?n<m:n>m)m=n;return m};
const F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of all(q))if(typeof v=='number')n++;continue}const v=ev(x),t=typeof v;if(t=='number'||t=='boolean')n++;else if(t=='string'&&!isE(toN(v)))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return E(1);const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E(1);const v=ev(a[0]);if(isE(v))return v;if(v===null)return E(4);const q=rc(a[1]);if(!q)return E(1);const c=ia(a[2]);if(isE(c))return c;const p=a.length==4?toB(ev(a[3])):1;if(isE(p))return p;if(c<1)return E(1);if(c>q[2]-q[0]+1)return E(2);const k=look(v,all([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return E(4);return val(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return E(1);const q=rc(a[0]);if(!q)return E(1);let r=ia(a[1]);if(isE(r))return r;let c=1;if(a.length==3){c=ia(a[2]);if(isE(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E(1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(2);return val(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return E(1);const v=ev(a[0]);if(isE(v))return v;if(v===null)return E(4);const q=rc(a[1]);if(!q)return E(1);let t=1;if(a.length==3){t=ia(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E(4);const k=look(v,all(q),t);return k<0?E(4):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?all(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length!=1)return E(1);const t=toT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(a.length!=3)return E(1);const p=[];for(const x of a){const n=ia(x);if(isE(n))return n;p.push(n)}const[y,m,d]=p;if(y<1900||y>9999)return E(5);const mo=y*12+m-1,yy=fl(mo/12),s=D(yy,mo-yy*12+1,1)+d-1+25569;return s<61||s>2958465?E(5):s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function bn(o,a,b){if(o=='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t}
if('<>= '.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const r=ord2(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;
if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);if(o=='/')return y==0?E(0):fin(x/y);
if(x==0&&y==0)return E(5);if(x==0&&y<0)return E(0);const p=Math.pow(x,y);return p!=p?E(5):fin(p)}
function ev(n){switch(n[0]){case'l':return n[1];case'r':return val(n[1],n[2]);case'g':return E(1);case'n':return E(3);
case'u':{if(n[1]=='+')return ev(n[2]);const x=toN(ev(n[2]));if(isE(x))return x;return n[1]=='%'?x/100:x==0?0:-x}
case'f':{const f=F[n[1]];return f?f(n[2]):E(3)}
case'b':return bn(n[1],ev(n[2]),ev(n[3]))}return E(1)}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v==0?0:v);
return ord.map(rf=>rf+'\t'+fmt(val(rf.charCodeAt(0)-64,+rf.slice(1)))+'\n').join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
