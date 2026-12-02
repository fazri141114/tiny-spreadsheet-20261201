import*as fs from'node:fs';
const E=c=>({e:c}),e=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',f=x=>Number.isFinite(x)?x:E('#NUM!');
const U=v=>typeof v=='number',V=v=>typeof v=='string',W=v=>typeof v=='boolean';
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let NL=[];
function K(s){const o=[];let a=0;while(a<s.length){T.lastIndex=a;const m=T.exec(s);if(!m)break;a=T.lastIndex;o.push(m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);}return o;}
function P(s){const t=K(s);let i=0;NL=[];const Q={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},Y=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
function X(p){let a;if(Y('-')||Y('+')){const o=t[i++][1];a=['u',o,X(6)];}else{a=A();while(Y('%')){i++;a=['p',a];}}while(t[i]&&t[i][0]=='o'&&Q[t[i][1]]>=p){const o=t[i++][1];a=['b',o,a,X(Q[o]+1)];}return a;}
function A(){const x=t[i++];if(x[0]=='n'||x[0]=='s')return['l',x[1]];if(x[0]=='r'){const q=x[1].split(':'),C=z=>[z.charCodeAt(0)-64,+z.slice(1)];let y;if(q.length==1)y=['r',...C(q[0])];else{const a=C(q[0]),b=C(q[1]);y=['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}NL.push(y);return y;}if(x[0]=='w'){if(Y('(')){i++;const a=[];while(!Y(')')){a.push(X(0));if(Y(','))i++;}i++;return['f',x[1],a];}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['w',x[1]];}if(x[1]=='('){const y=X(0);i++;return y;}throw 0;}
const z=X(0);z.L=NL;return z;}
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function n(v){if(U(v))return v;if(v===null)return 0;if(e(v))return v;if(W(v))return v?1:0;const m=N.exec(v);return m===null?E('#VALUE!'):+m[1]/(m[2]=='%'?100:1);}
function s(v){if(V(v))return v;if(v===null)return'';if(e(v))return v;if(W(v))return v?'TRUE':'FALSE';return String(+v.toPrecision(15));}
function b(v){if(W(v))return v;if(e(v))return v;if(v===null)return false;if(U(v))return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:E('#VALUE!');}
const R=v=>U(v)?0:V(v)?1:2;
function O(a,c){if(a===null)a=U(c)?0:V(c)?'':false;else if(c===null)c=U(a)?0:V(a)?'':false;const x=R(a),y=R(c);if(x!==y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=c.toLowerCase();return(p>q)-(p<q);}return(a>c)-(a<c);}
const Y=(a,c)=>a!==null&&c!==null&&!e(a)&&!e(c)&&R(a)===R(c);
function Z(x){const A=new Map(),F=[];for(const l of x.split('\n')){if(!l)continue;const q=l.split('\t'),y=q[0],c=y.charCodeAt(0)-64,r=+y.slice(1),o=q[1],g=o[0]=='=',u=[c,r,g,g?P(o.slice(1)):null,g?void 0:o[0]=="'"?o.slice(1):o=='TRUE'?true:o=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(o)?+o:o,y];A.set(r*32+c,u);if(g)F.push(u);}
for(const u of F){const o=new Set();for(const s of u[3].L){if(s[0]=='r'){const g=A.get(s[2]*32+s[1]);if(g&&g[2])o.add(g);}else for(const g of F)if(g[0]>=s[1]&&g[0]<=s[3]&&g[1]>=s[2]&&g[1]<=s[4])o.add(g);}u[6]=[...o];}
for(const u of F){const st=[...u[6]];while(st.length){const y=st.pop();if(y===u){u[7]=1;break;}if(y[8]===u)continue;y[8]=u;for(const z of y[6])st.push(z);}}
function cv(c,r){const x=A.get(r*32+c);if(!x)return null;if(!x[2])return x[4];if(x[7])return E('#CIRC!');if(x[4]===void 0){const v=w(x[3]);x[4]=v===null?0:v;}return x[4];}
const Q=t=>t[0]=='g'?[t[1],t[2],t[3],t[4]]:t[0]=='r'?[t[1],t[2],t[1],t[2]]:null;
function L(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;}
function X(a){const o=[];for(const t of a){const q=Q(t);if(q){for(const v of L(q)){if(e(v))return v;if(U(v))o.push(v);}}else{const v=n(w(t));if(e(v))return v;o.push(v);}}return o;}
function $(v,a,t){let z=-1;for(let k=0;k<a.length;k++){const x=a[k];if(!Y(x,v))continue;const o=O(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)z=k;else break;}return z;}
const _=v=>e(v)?v:Math.trunc(v);
function d(a,l){if(!a.length||a.length>2)return E('#VALUE!');const t=s(w(a[0]));if(e(t))return t;const y=a.length==2?_(n(w(a[1]))):1;if(e(y))return y;if(y<0)return E('#VALUE!');return l?t.slice(0,y):y==0?'':t.slice(-y);}
function h(a,k){if(a.length!=1)return E('#VALUE!');let y=n(w(a[0]));if(e(y))return y;y=Math.floor(y);if(y<61||y>2958465)return E('#NUM!');const u=new Date((y-25569)*864e5);return[u.getUTCFullYear(),u.getUTCMonth()+1,u.getUTCDate()][k];}
function U2(a){const v=w(a[0]);if(e(v))return v;if(v===null)return E('#N/A');const q=Q(a[1]);if(!q)return E('#VALUE!');return[v,q];}
const N2={
SUM(a){const x=X(a);return e(x)?x:f(x.reduce((p,v)=>p+v,0));},
AVERAGE(a){const x=X(a);return e(x)?x:x.length?f(x.reduce((p,v)=>p+v,0)/x.length):E('#DIV/0!');},
MIN(a){const x=X(a);return e(x)?x:x.length?Math.min(...x):0;},
MAX(a){const x=X(a);return e(x)?x:x.length?Math.max(...x):0;},
COUNT(a){let t=0;for(const x of a){const q=Q(x);if(q){for(const v of L(q))if(U(v))t++;continue;}const v=w(x);if(U(v))t++;else if(W(v)||V(v)&&!e(n(v)))t++;}return t;},
IF(a){if(a.length<2||a.length>3)return E('#VALUE!');const c=b(w(a[0]));if(e(c))return c;return c?w(a[1]):a.length==3?w(a[2]):false;},
VLOOKUP(a){if(a.length<3||a.length>4)return E('#VALUE!');const z=U2(a);if(e(z))return z;const[v,q]=z,c=_(n(w(a[2])));if(e(c))return c;const p=a.length==4?b(w(a[3])):true;if(e(p))return p;if(c<1)return E('#VALUE!');if(c>q[2]-q[0]+1)return E('#REF!');const k=$(v,L([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return E('#N/A');return cv(q[0]+c-1,q[1]+k);},
INDEX(a){if(a.length<2||a.length>3)return E('#VALUE!');const q=Q(a[0]);if(!q)return E('#VALUE!');let r=_(n(w(a[1])));if(e(r))return r;let c=1;if(a.length==3){c=_(n(w(a[2])));if(e(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return cv(q[0]+c-1,q[1]+r-1);},
MATCH(a){if(a.length<2||a.length>3)return E('#VALUE!');const z=U2(a);if(e(z))return z;const[v,q]=z;let t=1;if(a.length==3){t=_(n(w(a[2])));if(e(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return E('#N/A');const k=$(v,L(q),t);return k<0?E('#N/A'):k+1;},
CONCAT(a){let t='';for(const x of a){const q=Q(x);for(const v of q?L(q):[w(x)]){const y=s(v);if(e(y))return y;t+=y;}}return t;},
LEFT(a){return d(a,true);},
RIGHT(a){return d(a,false);},
LEN(a){if(a.length!=1)return E('#VALUE!');const t=s(w(a[0]));return e(t)?t:t.length;},
DATE(a){if(a.length!=3)return E('#VALUE!');const p=a.map(x=>_(n(w(x))));for(const v of p)if(e(v))return v;const[y,m,u]=p;if(y<1900||y>9999)return E('#NUM!');const z=Math.round((Date.UTC(y,m-1,1)+(u+25568)*864e5)/864e5);return z<61||z>2958465||z!==z?E('#NUM!'):z;},
YEAR(a){return h(a,0);},
MONTH(a){return h(a,1);},
DAY(a){return h(a,2);}};
function i(o,a,c){if(o=='&'){const x=s(a);if(e(x))return x;const y=s(c);return e(y)?y:x+y;}if(o[0]=='='||o[0]=='<'||o[0]=='>'){if(e(a))return a;if(e(c))return c;const z=O(a,c);return o=='='?z==0:o=='<>'?z!=0:o=='<'?z<0:o=='>'?z>0:o=='<='?z<=0:z>=0;}const x=n(a);if(e(x))return x;const y=n(c);if(e(y))return y;if(o=='+')return f(x+y);if(o=='-')return f(x-y);if(o=='*')return f(x*y);if(o=='/')return y==0?E('#DIV/0!'):f(x/y);if(x==0)return y==0?E('#NUM!'):y<0?E('#DIV/0!'):0;const p=Math.pow(x,y);return p!==p?E('#NUM!'):f(p);}
function w(t){switch(t[0]){case'l':return t[1];case'r':return cv(t[1],t[2]);case'g':return E('#VALUE!');case'w':return E('#NAME?');case'u':{const v=w(t[2]);if(t[1]=='+')return v;const x=n(v);return e(x)?x:-x;}case'p':{const x=n(w(t[1]));return e(x)?x:x/100;}case'f':{const y=N2[t[1]];return y===void 0?E('#NAME?'):y(t[2]);}case'b':return i(t[1],w(t[2]),w(t[3]));}}
return F.map(x=>{const v=cv(x[0],x[1]);return x[5]+'\t'+(e(v)?v.e:W(v)?v?'TRUE':'FALSE':V(v)?JSON.stringify(v):v===null?'0':String(v))+'\n';});}
const E2=process.env,A=E2.MAKEFUN_INPUT_DIR||'/input',B=E2.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(A)){const t=fs.readFileSync(A+'/'+id+'/workbook.txt')+'',o=Z(t);fs.mkdirSync(B+'/'+id,{recursive:true});fs.writeFileSync(B+'/'+id+'/values.txt',o.join(''));}
