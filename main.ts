import F from"node:fs";
const I=v=>v&&v.e,Q={e:"#VALUE!"},K={e:"#N/A"},U={e:"#NUM!"},X={e:"#DIV/0!"},Z={e:"#REF!"},H={e:"#NAME?"},C={e:"#CIRC!"};
let T,J,B,V,
nu=v=>{if(typeof v=="number")return v;if(typeof v=="boolean")return v?1:0;if(v===null)return 0;if(I(v))return v;let m=/^([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)(%)?$/.exec(v.trim());if(!m)return Q;let x=+m[1];return m[2]?x/100:x},
tx=v=>I(v)?v:typeof v=="string"?v:v===null?"":typeof v=="boolean"?v?"TRUE":"FALSE":+v.toPrecision(15)+"",
bo=v=>{if(I(v))throw v;if(typeof v!="string")return v===null?false:!!v;let s=v.toLowerCase();if(s=="true")return true;if(s=="false")return false;throw Q},
cm=(a,b)=>{if(a===null)a={number:0,string:"",boolean:false}[typeof b];if(b===null)b={number:0,string:"",boolean:false}[typeof a];let x="nsb".indexOf((typeof a)[0]),y="nsb".indexOf((typeof b)[0]);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
lx=s=>{let m,r=/\s+|"(?:[^"]|"")*"|[\d.]+|[\w$]+|<>|<=|>=|./g;T=[];while(m=r.exec(s)){if(m[0][0]>" ")T.push(m[0])}J=0},
ky=t=>{t=t.replace(/\$/g,"").toUpperCase();return/^[A-Z]\d+$/.test(t)?t.slice(1)*26-26+t.charCodeAt(0)-65:-1},
pr=p=>{let t=T[J],x;if(t=="-"||t=="+"){J++;x=[7,t,pr(7)]}else if(t=="("){J++;x=[9,pr(0)];J++}else if(t[0]=='"'){J++;x=[1,t.slice(1,-1).replace(/""/g,'"')]}else if(/\d/.test(t[0])){J++;x=[0,+t]}else if(T[J+1]=="("){let a=[];J+=2;while(T[J]!=")"){a.push(pr(0));if(T[J]==",")J++}J++;x=[5,t.toUpperCase(),a]}else if(/^true$/i.test(t)){J++;x=[2,1]}else if(/^false$/i.test(t)){J++;x=[2,0]}else{let k=ky(t);J++;if(k<0)x=[10];else if(T[J]==":"){J++;x=[4,k,ky(T[J])];J++}else x=[3,k]}for(;;){let t=T[J];if(t=="%"&&p<7){J++;x=[8,x];continue}let q=t?+"111233445"["=<>&+-*/^".indexOf(t[0])]:0;if(!q||q<p)break;J++;x=[6,t,x,pr(q+1)]}return x},
cv=k=>{let b=B[k];if(b===undefined)return null;if(!Array.isArray(b))return b;if(V[k]!==undefined)return V[k];let v=ev(b);if(Array.isArray(v))v=Q;V[k]=v;return v},
rect=n=>{if(n[0]<3||n[0]>4)return null;let a=[(n[1]/26|0)+1,n[1]%26+1],b=n[0]==4?[(n[2]/26|0)+1,n[2]%26+1]:a;return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]},
cls=n=>{let q=rect(n);if(!q)return null;let o=[];for(let r=q[0];r<=q[2];r++)for(let c=q[1];c<=q[3];c++)o.push((r-1)*26+c-1);return o},
lk=(v,ks,t)=>{let r=typeof v,b=-1;for(let i=0;i<ks.length;i++){let c=cv(ks[i]);if(c===null||I(c)||typeof c!==r)continue;let d=cm(c,v);if(t==0){if(d==0)return i}else{if(t*d>0)break;b=i}}return b},
av=n=>{let v=ev(n);return I(v)?v:Array.isArray(v)?Q:v},
av2=n=>{let v=av(n);if(I(v))throw v;return v},
iv2=n=>{let v=nu(av2(n));if(I(v))throw v;return Math.trunc(v)},
ed=(n,o)=>{if(!Array.isArray(n))return;let k=n[0];if(Array.isArray(k)){for(let x of n)ed(x,o);return}if(k==3||k==4){for(let z of cls(n))o.push(z);return}for(let i=1;i<n.length;i++)ed(n[i],o)},
ev=n=>{let k=n[0];if(k<2)return n[1];if(k==2)return!!n[1];if(k==10)return H;if(k==3)return cv(n[1]);if(k==4)return n;if(k==9)return ev(n[1]);
if(k>6){let v=av(k==7?n[2]:n[1]);if(I(v))return v;if(k==7&&n[1]=="+")return v;let x=nu(v);if(I(x))return x;return k==8?x/100:-x||0}
if(k==6){let o=n[1],a=av(n[2]);if(I(a))return a;let b=av(n[3]);if(I(b))return b;if(o=="&")return tx(a)+tx(b);if("<=>".includes(o[0])){let c=cm(a,b);return{"=":c==0,"<>":c!=0,"<":c<0,"<=":c<=0,">":c>0,">=":c>=0}[o]}let x=nu(a);if(I(x))return x;let y=nu(b);if(I(y))return y;let r=o=="+"?x+y:o=="-"?x-y:o=="*"?x*y:o=="/"?y?x/y:X:x==0&&y==0?U:x==0&&y<0?X:Math.pow(x,y);return r&&r.e?r:!isFinite(r)?U:r}
return cf(n[1],n[2])},
cf=(nm,A)=>{try{
if(nm=="SUM"||nm=="AVERAGE"||nm=="MIN"||nm=="MAX"||nm=="COUNT"||nm=="CONCAT"){if(!A.length)return Q;let md={SUM:0,AVERAGE:1,MIN:2,MAX:3,COUNT:4,CONCAT:5}[nm],s=0,c=0,a=1/0,b=-1/0,t="";for(let x of A){let q=cls(x);if(q){for(let k of q){let v=cv(k);if(I(v)){if(md==4)continue;return v}if(md==5)t+=tx(v);else if(typeof v=="number"){s+=v;c++;if(v<a)a=v;if(v>b)b=v}}}else{let v=ev(x);if(Array.isArray(v))return Q;if(I(v)){if(md==4)continue;return v}if(md==5)t+=tx(v);else if(md==4){if(typeof v=="number"||typeof v=="boolean")c++;else if(typeof v=="string"&&!I(nu(v)))c++}else{let n=nu(v);if(I(n))return n;s+=n;c++;if(n<a)a=n;if(n>b)b=n}}}return[isFinite(s)?s:U,c?(isFinite(s)?s/c:U):X,c?a:0,c?b:0,c,t][md]}
if(nm=="IF"){if(A.length<2||A.length>3)return Q;let b=bo(av2(A[0]));return b?ev(A[1]):A.length==3?ev(A[2]):false}
if(nm=="LEFT"||nm=="RIGHT"){if(A.length<1||A.length>2)return Q;let t=tx(av2(A[0])),x=1;if(A.length==2)x=iv2(A[1]);if(x<0)return Q;return nm=="LEFT"?t.slice(0,x):x?t.slice(-x):""}
if(nm=="LEN"){if(A.length!=1)return Q;return tx(av2(A[0])).length}
if(nm=="DATE"){if(A.length!=3)return Q;let y=iv2(A[0]),m=iv2(A[1]),d=iv2(A[2]);if(y<1900||y>9999)return U;let t=y*12+m-1,Y=Math.floor(t/12),s=Math.round(new Date(0).setUTCFullYear(Y,t-Y*12,1)/864e5)+d-1+25569;return s>=61&&s<=2958465?s:U}
if(nm=="YEAR"||nm=="MONTH"||nm=="DAY"){if(A.length!=1)return Q;let s=Math.floor(iv2(A[0]));if(!(s>=61&&s<=2958465))return U;let dt=new Date((s-25569)*864e5);return{YEAR:dt.getUTCFullYear(),MONTH:dt.getUTCMonth()+1,DAY:dt.getUTCDate()}[nm]}
if(nm=="VLOOKUP"||nm=="MATCH"){let Vl=nm=="VLOOKUP";if(A.length<(Vl?3:2)||A.length>(Vl?4:3))return Q;let v=av2(A[0]);if(v===null)return K;let q=rect(A[1]);if(!q)return Q;if(Vl){let col=iv2(A[2]),ap=true;if(A.length==4)ap=bo(av2(A[3]));if(col<1||col>q[3]-q[1]+1)return col<1?Q:Z;let ks=[];for(let r=q[0];r<=q[2];r++)ks.push((r-1)*26+q[1]-1);let p=lk(v,ks,ap?1:0);if(p<0)return K;return cv((q[0]+p-1)*26+q[1]+col-2)}let ty=1;if(A.length==3){let t=iv2(A[2]);ty=t<0?-1:t>0?1:0}if(q[2]>q[0]&&q[3]>q[1])return K;let p=lk(v,cls(A[1]),ty);return p<0?K:p+1}
if(nm=="INDEX"){if(A.length<2||A.length>3)return Q;let q=rect(A[0]);if(!q)return Q;let h=q[2]-q[0]+1,w=q[3]-q[1]+1,rw,cl;if(A.length==2){let x=iv2(A[1]);if(h==1&&w>1){cl=x;rw=1}else{rw=x;cl=1}}else{rw=iv2(A[1]);cl=iv2(A[2])}if(rw<1||cl<1)return Q;if(rw>h||cl>w)return Z;return cv((q[0]+rw-2)*26+q[1]+cl-2)}
return H}catch(e){return e}},
fmt=v=>v===null?"0":I(v)?v.e:typeof v=="string"?JSON.stringify(v):typeof v=="boolean"?v?"TRUE":"FALSE":v+"",
run=id=>{B=[];V=[];let f=[],S={};
for(let ln of F.readFileSync("/input/"+id+"/workbook.txt","utf8").split("\n")){if(!ln)continue;let y=ln.split("\t"),ct=y[1],k=ky(y[0]);
if(ct[0]=="="){lx(ct.slice(1));B[k]=pr(0);f.push([k,y[0]]);let o=[];ed(B[k],o);S[k]=o}else B[k]=ct[0]=="'"?ct.slice(1):ct=="TRUE"?true:ct=="FALSE"?false:/^-?\d*\.?\d+$/.test(ct)?+ct:ct}
let cy=(k,t,s)=>{for(let x of S[k]||[])if(x==t||!s[x]&&(s[x]=1,cy(x,t,s)))return 1;return 0};
for(let x of f)if(cy(x[0],x[0],{}))V[x[0]]=C;
let o=f.map(x=>x[1]+"\t"+fmt(cv(x[0])));
F.mkdirSync("/output/"+id,{recursive:true});F.writeFileSync("/output/"+id+"/values.txt",o.join("\n")+"\n")};
for(let id of F.readdirSync("/input").sort()){try{run(id)}catch(e){}}
