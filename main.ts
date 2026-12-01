import{mkdirSync as md,readFileSync as rf,writeFileSync as wf,chmodSync as cm}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const EC=['#VALUE!','#DIV/0!','#NUM!','#N/A','#REF!','#NAME?'];
const T=c=>{throw EC[c]};
const R=/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?%?$/;
function N(v){if(typeof v!='string')return +v;const t=v.trim();if(!R.test(t))T(0);const n=parseFloat(t);return/%$/.test(t)?n/100:n}
const X=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
function B(v){if(v==null||typeof v=='number')return !!v;if(typeof v=='boolean')return v;const t=v.toLowerCase();return t=='true'||t=='false'?t=='true':T(0)}
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const BL=(v,o)=>v==null?[0,'',false][K(o)]:v;
function Q(a,b){a=BL(a,b);b=BL(b,a);const x=K(a),y=K(b);if(x!=y)return x-y;if(!x)return a-b;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a==b?0:a?1:-1}
const E=-2209161600000;
const S=(y,m,d)=>(Date.UTC(y,m-1,d)-E)/864e5;
function G(a){if(a[0]=='r')return{c:[a[1]],t:a[1]%1000,b:a[1]%1000,l:a[1]/1000|0,r:a[1]/1000|0};if(a[0]=='g'){const x=a[1],y=a[2],c1=x/1000|0,r1=x%1000,c2=y/1000|0,r2=y%1000,t=r1<r2?r1:r2,b=r1>r2?r1:r2,l=c1<c2?c1:c2,r=c1>c2?c1:c2,c=[];for(let q=t;q<=b;q++)for(let d=l;d<=r;d++)c.push(d*1000+q);return{c,t,b,l,r}}return null}
function L(v,a,t){let b=-1;for(let i=0;i<a.length;i++){const c=a[i];if(c==null||c.e||K(c)!=K(v))continue;const q=Q(c,v);if(!t){if(!q)return i}else if(q*t>0)break;else b=i}return b}
let M={};
const V=k=>M[k]??null;
const v=k=>{const x=V(k);if(x?.e)throw x.e;return x};
const A=a=>Math.trunc(N(e(a)));
const H=(a,f,w)=>{const g=G(a);if(g)g.c.forEach(k=>f(V(k)));else w(e(a))};
const AR=(a,n,m)=>{if(a.length<n||m!==undefined&&a.length>m)T(0)};
function Y(s){const t=[];for(const m of s.matchAll(/"([^"]|"")*"|\d+\.?\d*|\$?[A-Za-z]+\$?\d+|[A-Za-z]+\(?|<>|<=|>=|[()+\-*/^%&=<>:,]/g)){let w=m[0];if(w[0]=='"')t.push([1,w.slice(1,-1).replace(/""/g,'"')]);else if(/^\d/.test(w))t.push([0,+w]);else if(/[A-Za-z]\(/.test(w))t.push([5,w.slice(0,-1).toUpperCase()]);else if(/\d/.test(w)){w=w.replace(/\$/g,'');t.push([2,(w.charCodeAt(0)-65)*1000+ +w.slice(1)])}else if(/[A-Za-z]/.test(w))t.push([3,w.toUpperCase()]);else t.push([4,w])}return t}
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function P(t){let p=0;const AL=()=>{const a=[];for(;t[p][1]!=')';){a.push(J(0));if(t[p][1]==',')p++}p++;return a};function J(m){const k=t[p++];let l,b;if(k[0]==4&&k[1]=='(')l=J(0),p++;else if(k[0]==4)l=J(5),k[1]=='-'&&(l=['u',l]);else if(k[0]==0)l=k[1];else if(k[0]==1)l=['s',k[1]];else if(k[0]==5)l=['c',k[1],AL()];else if(k[0]==3)l=k[1]=='TRUE'?true:k[1]=='FALSE'?false:t[p]&&t[p][1]=='('?(p++,['c',k[1],AL()]):['w',k[1]];else if(k[0]==2)l=t[p]&&t[p][1]==':'?(p++,['g',k[1],t[p++][1]]):['r',k[1]];for(;;){const n=t[p];if(!n||n[0]!=4)break;if(n[1]=='%')p++,l=['p',l];else if((b=BP[n[1]])&&b>m)p++,l=[n[1],l,J(b)];else break}return l}return J(0)}
function e(n){if(typeof n=='number'||typeof n=='boolean')return n;const o=n[0];if(o=='s')return n[1];if(o=='w')T(5);if(o=='r')return v(n[1]);if(o=='g')T(0);if(o=='u')return -N(e(n[1]));if(o=='p')return N(e(n[1]))/100;if(o=='c')return Z(n[1],n[2]);const l=e(n[1]);if(o=='&')return X(l)+X(e(n[2]));if('=<><><=>='.includes(o)){const c=Q(l,e(n[2]));return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}const a=N(l),b=N(e(n[2]));const x=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?b?a/b:T(1):!a&&!b?T(2):!a&&b<0?T(1):Math.pow(a,b);return isFinite(x)?x:T(2)}
function Z(w,a){switch(w){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{AR(a,1);let s=0,t=0,u=1/0,x=-1/0;const U=v=>{s+=v;t++;if(v<u)u=v;if(v>x)x=v};for(const q of a)H(q,v=>{if(v&&v.e)throw v.e;if(typeof v=='number')U(v)},v=>U(N(v)));if(!isFinite(s))T(2);if(w=='SUM')return s;if(w=='AVERAGE')return t?s/t:T(1);return t?w=='MIN'?u:x:0}
case 'COUNT':{AR(a,1);let t=0;for(const q of a)H(q,v=>{if(typeof v=='number')t++},v=>{if(v!=null&&(typeof v!='string'||R.test(v.trim())))t++});return t}
case 'IF':{AR(a,2,3);return B(e(a[0]))?e(a[1]):a.length==3?e(a[2]):false}
case 'VLOOKUP':{AR(a,3,4);const q=e(a[0]);if(q==null)T(3);const g=G(a[1]);if(!g)T(0);const c=A(a[2]);const p=a.length==4?B(e(a[3])):true;if(c<1)T(0);if(c>g.r-g.l+1)T(4);const f=[];for(let y=g.t;y<=g.b;y++)f.push(V(g.l*1000+y));const i=L(q,f,p?1:0);if(i<0)T(3);return v((g.l+c-1)*1000+g.t+i)}
case 'INDEX':{AR(a,2,3);const g=G(a[0]);if(!g)T(0);const h=g.b-g.t+1,y=g.r-g.l+1;let q,c;if(a.length==2){const x=A(a[1]);if(h==1&&y>1){c=x;q=1}else{q=x;c=1}}else{q=A(a[1]);c=A(a[2])}if(q<1||c<1)T(0);if(q>h||c>y)T(4);return v((g.l+c-1)*1000+g.t+q-1)}
case 'MATCH':{AR(a,2,3);const q=e(a[0]);if(q==null)T(3);const g=G(a[1]);if(!g)T(0);const t=a.length==3?Math.sign(A(a[2])):1;if(g.b-g.t+1>1&&g.r-g.l+1>1)T(3);const i=L(q,g.c.map(k=>V(k)),t);return i<0?T(3):i+1}
case 'CONCAT':{AR(a,1);let s='';for(const q of a)H(q,v=>{if(v&&v.e)throw v.e;s+=X(v)},v=>{s+=X(v)});return s}
case 'LEFT':case 'RIGHT':{AR(a,1,2);const s=X(e(a[0]));const m=a.length==2?A(a[1]):1;if(m<0)T(0);return w=='LEFT'?s.slice(0,m):m?s.slice(-m):''}
case 'LEN':{AR(a,1,1);return X(e(a[0])).length}
case 'DATE':{AR(a,3,3);const y=A(a[0]),m=A(a[1]),d=A(a[2]);if(y<1900||y>9999)T(2);const s=S(y,m,d);if(!(s>=61&&s<=2958465))T(2);return s}
case 'YEAR':case 'MONTH':case 'DAY':{AR(a,1,1);const s=Math.floor(N(e(a[0])));if(s<61||s>2958465)T(2);const c=new Date(E+s*864e5);return{YEAR:c.getUTCFullYear(),MONTH:c.getUTCMonth()+1,DAY:c.getUTCDate()}[w]}
default:T(5)}}
function h(n,o){if(!Array.isArray(n))return;if(n[0]=='r')o.add(n[1]);else if(n[0]=='g')G(n).c.forEach(k=>o.add(k));else n.forEach(x=>h(x,o))}
const f=v=>v==null?0:v.e||(typeof v=='number'?v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE');
for(let i=1;i<11;i++){const id='i'+('00'+i).slice(-3);
M={};const F=new Map(),O2=[];
for(const z of rf(I+'/'+id+'/workbook.txt','utf8').slice(0,-1).split('\n')){
const[q,c]=z.split('\t'),k=(q.charCodeAt(0)-65)*1000+ +q.slice(1);
if(c[0]=='='){F.set(k,P(Y(c.slice(1))));O2.push([k,q])}else M[k]={TRUE:true,FALSE:false}[c]??(c[0]=="'"?c.slice(1):/^-?\d+(\.\d+)?$/.test(c)?+c:c)}
const E2={};
for(const[k,a]of F){const s=new Set();h(a,s);E2[k]=[...s].filter(x=>F.has(x))}
const Y2=new Set();
const CY=(k,t=k,s=new Set())=>{for(const x of E2[k])if(x==t||!s.has(x)&&CY(x,t,s.add(x)))return 1;return 0};
for(const k of F.keys())CY(k)&&Y2.add(k);
for(const k of Y2)M[k]={e:'#CIRC!'};
let R2=[...F.keys()].filter(k=>!Y2.has(k));
while(R2.length){const N2=[];let p=false;for(const k of R2){if(E2[k].every(x=>x in M)){try{M[k]=e(F.get(k))}catch(er){if(er[0]!='#')throw er;M[k]={e:er}}p=true}else N2.push(k)}if(!p)break;R2=N2}
const dir=O+'/'+id;
md(dir,{recursive:!0});cm(dir,0o755);
const fp=dir+'/values.txt';
wf(fp,O2.map(([k,r])=>r+'\t'+f(M[k])+'\n').join(''));
cm(fp,0o644)}
