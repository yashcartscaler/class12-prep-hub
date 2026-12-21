/* Real 3D models for the diagrams (Dec 2026): a small canvas 3D engine with solid lit shapes, glass, glowing lines,
   a soft floor shadow, labels and moving parts. Every diagram has its own model in an m3d-*.js pack; a pack loads only
   when one of its models is opened (the one-file edition keeps the packs inside the page). Models are simplified. */
(function(){
"use strict";
const TAU=Math.PI*2,ME=document.currentScript,BASE=ME&&ME.src?ME.src.replace(/[^\/]*$/,""):"";
const PACK={phy:"m3d-phy.js",chem:"m3d-chem.js",bio:"m3d-bio.js",bio11:"m3d-bio.js",math:"m3d-more.js",geo:"m3d-more.js",psy:"m3d-more.js"};
const HAVE={phy:33,chem:20,bio:19,bio11:8,math:14,geo:5,psy:3};
const DEF={},HAS={};for(const s in HAVE)for(let i=0;i<HAVE[s];i++)HAS[s+"|"+i]=true;
window.MODEL3D=HAS;
/* ---------- small maths ---------- */
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
  dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
  len=a=>Math.hypot(a[0],a[1],a[2]),norm=a=>{const l=len(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
function frame(w){w=norm(w);const t=Math.abs(w[1])<0.92?[0,1,0]:[1,0,0],u=norm(cross(t,w));return [u,cross(w,u),w]}
function rotM(yaw,pitch,roll){const a=Math.cos(yaw||0),b=Math.sin(yaw||0),c=Math.cos(pitch||0),d=Math.sin(pitch||0),e=Math.cos(roll||0),f=Math.sin(roll||0);
  /* R = Ry(yaw)·Rx(pitch)·Rz(roll) */
  const Rz=[[e,-f,0],[f,e,0],[0,0,1]],Rx=[[1,0,0],[0,c,-d],[0,d,c]],Ry=[[a,0,b],[0,1,0],[-b,0,a]];
  const m=(A,B)=>A.map((r,i)=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j]));return m(m(Ry,Rx),Rz)}
const app3=(R,p)=>[R[0][0]*p[0]+R[0][1]*p[1]+R[0][2]*p[2],R[1][0]*p[0]+R[1][1]*p[1]+R[1][2]*p[2],R[2][0]*p[0]+R[2][1]*p[1]+R[2][2]*p[2]];
function axisRot(ax,an){const[x,y,z]=norm(ax),c=Math.cos(an),s=Math.sin(an),t=1-c;return [[t*x*x+c,t*x*y-s*z,t*x*z+s*y],[t*x*y+s*z,t*y*y+c,t*y*z-s*x],[t*x*z-s*y,t*y*z+s*x,t*z*z+c]]}
/* ---------- colours and materials ---------- */
function rgb(h){if(Array.isArray(h))return h;h=String(h).replace("#","");if(h.length===3)h=h.split("").map(c=>c+c).join("");const n=parseInt(h,16)||0;return [n>>16&255,n>>8&255,n&255]}
const cl=v=>v<0?0:v>255?255:v|0,css=(c,a)=>`rgba(${cl(c[0])},${cl(c[1])},${cl(c[2])},${a==null?1:+a.toFixed(3)})`,mixc=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const PRE={copper:["#c8733c",.9,30],brass:["#cfa64a",.85,28],gold:["#e5b53f",1,36],steel:["#a9b2bc",.9,44],iron:["#646d78",.5,20],silver:["#dde2e8",1,52],
  zinc:["#a3abb4",.6,24],plat:["#cdd3db",.95,48],chrome:["#e8edf2",1.1,64],alu:["#c4cbd3",.8,36],wood:["#a8703c",.14,8],darkwood:["#6e4527",.12,8],
  plastic:["#e8ebf0",.5,26],rubber:["#2b2f37",.18,10],paper:["#f1ede2",.06,5],graphite:["#33363d",.3,14],carbon:["#26282d",.22,10],
  magN:["#d9363e",.55,28],magS:["#2f6fde",.55,28],soil:["#6b4a2e",.05,4],grass:["#4d9a3c",.08,6],concrete:["#9a9a94",.1,6],brick:["#b0563a",.08,6]};
function mat(m){if(m&&m._)return m;if(typeof m==="string"){const p=PRE[m];if(p)return {_:1,c:rgb(p[0]),s:p[1],sh:p[2],a:1,e:0,glass:0};
    if(m==="glass")return {_:1,c:rgb("#d4f0ff"),s:1.3,sh:80,a:.13,e:0,glass:1};
    if(m==="water")return {_:1,c:rgb("#4aa8ff"),s:.9,sh:60,a:.34,e:0,glass:1};
    return {_:1,c:rgb(m),s:.35,sh:18,a:1,e:0,glass:0}}
  m=m||{};return {_:1,c:rgb(m.c||"#9aa4b0"),s:m.s==null?.35:m.s,sh:m.sh||18,a:m.a==null?1:m.a,e:m.e?1:0,glass:m.glass?1:0,two:!!m.two}}
const glow=(c,a)=>mat({c,e:1,a:a==null?1:a});
/* ---------- scene + model kit ---------- */
function Scene(){return {meshes:[],balls:[],ells:[],wires:[],labels:[],groups:[null],dyn:[],cam:{yaw:-0.55,pitch:0.32,zoom:1},cap:"",anim:false,floor:true}}
function kit(S,gid){let G=gid||0;const K={};
  const mesh=(V,F,m,o)=>{m=mat(m);o=o||{};S.meshes.push({V,F,m,g:G,two:o.two||m.two||m.a<1||m.glass,smooth:o.smooth!==false,flat:!!o.flat,inner:o.inner,bias:o.bias||0});return K};
  K.mat=mat;K.glow=glow;K.rgb=rgb;K.TAU=TAU;K.v={add,sub,mul,dot,cross,len,norm,lerp,frame,rot:rotM,app:app3,axisRot};
  K.view=o=>{Object.assign(S.cam,o||{});if(o&&o.r)S.fitR=o.r;if(o&&o.c)S.fitC=o.c;return K};
  K.caption=t=>{S.cap=t;return K};K.noFloor=()=>{S.floor=false;return K};
  /* shapes */
  K.ball=(p,r,m,o)=>{S.balls.push({p,r,m:mat(m),g:G,bias:(o&&o.bias)||0});return K};
  K.ell=(p,rr,m,o)=>{o=o||{};const R=o.axes?null:rotM(o.yaw,o.pitch,o.roll);const ax=o.axes||[app3(R,[rr[0],0,0]),app3(R,[0,rr[1],0]),app3(R,[0,0,rr[2]])];
    if(o.dir){const[u,v,w]=frame(o.dir);ax[0]=mul(u,rr[0]);ax[1]=mul(w,rr[1]);ax[2]=mul(v,rr[2])}S.ells.push({p,ax,m:mat(m),g:G,bias:o.bias||0});return K};
  K.wire=(pts,r,m,o)=>{o=o||{};m=mat(m);S.wires.push({pts,r,m,g:G,dash:o.dash,closed:o.closed,bias:o.bias||0});
    const hd=o.head||Math.max(r*6,0.05);if(o.arrow&&pts.length>1){const n=pts.length,a=pts[n-2],b=pts[n-1],d=norm(sub(b,a));K.cone(sub(b,mul(d,hd*0.8)),add(b,mul(d,hd*0.2)),Math.max(r*2.6,hd*0.38),m.e?mat({c:m.c,s:.2}):m,{seg:10})}
    if(o.arrow===2&&pts.length>1){const a=pts[1],b=pts[0],d=norm(sub(b,a));K.cone(sub(b,mul(d,hd*0.8)),add(b,mul(d,hd*0.2)),Math.max(r*2.6,hd*0.38),m.e?mat({c:m.c,s:.2}):m,{seg:10})}return K};
  K.arrow=(a,b,r,m,o)=>{o=o||{};const d=norm(sub(b,a)),hd=o.head||Math.max(r*5,len(sub(b,a))*0.16),body=sub(b,mul(d,hd*0.9));
    if(o.wire)K.wire([a,body],r,m);else K.cyl(a,body,r,m,{seg:o.seg||10});K.cone(body,b,o.hr||Math.max(r*2.4,hd*0.42),m,{seg:o.seg||12});return K};
  K.cyl=(a,b,r,m,o)=>{o=o||{};const n=o.seg||24,r2=o.r2==null?r:o.r2,[u,v]=frame(sub(b,a)),V=[],F=[];
    for(let i=0;i<n;i++){const t=i/n*TAU,d=add(mul(u,Math.cos(t)),mul(v,Math.sin(t)));V.push(add(a,mul(d,r)),add(b,mul(d,r2)))}
    for(let i=0;i<n;i++){const j=(i+1)%n;F.push([2*i,2*j,2*j+1,2*i+1])}
    const top=!(o.open||o.openTop||o.caps===false),bot=!(o.open||o.openBottom||o.caps===false);
    if(top)F.push([...Array(n)].map((_,i)=>2*i+1));if(bot)F.push([...Array(n)].map((_,i)=>2*(n-1-i)));
    return mesh(V,F,m,Object.assign({two:!top||!bot},o))};
  K.cone=(a,b,r,m,o)=>{o=o||{};const n=o.seg||16,[u,v]=frame(sub(b,a)),V=[b],F=[];for(let i=0;i<n;i++){const t=i/n*TAU;V.push(add(a,mul(add(mul(u,Math.cos(t)),mul(v,Math.sin(t))),r)))}
    for(let i=0;i<n;i++)F.push([1+i,1+(i+1)%n,0]);F.push([...Array(n)].map((_,i)=>n-i));return mesh(V,F,m,Object.assign({smooth:true},o))};
  K.box=(c,s,m,o)=>{o=o||{};const R=rotM(o.yaw,o.pitch,o.roll),h=[s[0]/2,s[1]/2,s[2]/2],V=[];
    for(const[x,y,z]of[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1],[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]])V.push(add(c,app3(R,[x*h[0],y*h[1],z*h[2]])));
    /* faces: +x,-x,+y,-y,+z,-z */
    return mesh(V,[[0,1,2,3],[4,5,6,7],[7,6,2,1],[4,0,3,5],[5,3,2,6],[4,7,1,0]],m,Object.assign({smooth:false},o))};
  K.lathe=(prof,m,o)=>{o=o||{};const n=o.seg||32,a0=o.a0||0,a1=o.a1==null?TAU:o.a1,full=Math.abs(a1-a0-TAU)<1e-6,R=o.R||(o.axis?(()=>{const[u,v,w]=frame(o.axis);return [[u[0],w[0],-v[0]],[u[1],w[1],-v[1]],[u[2],w[2],-v[2]]]})():null),c=o.c||[0,0,0],V=[],F=[],cols=full?n:n+1;
    for(const[r,y]of prof)for(let i=0;i<cols;i++){const t=a0+(a1-a0)*i/n;let p=[r*Math.cos(t),y,-r*Math.sin(t)];if(R)p=app3(R,p);V.push(add(c,p))}
    for(let j=0;j<prof.length-1;j++)for(let i=0;i<n;i++){const i2=full?(i+1)%n:i+1;F.push([j*cols+i,j*cols+i2,(j+1)*cols+i2,(j+1)*cols+i])}
    return mesh(V,F,m,Object.assign({two:!full||o.two},o))};
  K.surf=(fn,nu,nv,m,o)=>{const V=[],F=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)V.push(fn(i/nu,j/nv));
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++)F.push([j*(nu+1)+i,j*(nu+1)+i+1,(j+1)*(nu+1)+i+1,(j+1)*(nu+1)+i]);return mesh(V,F,m,Object.assign({two:true},o))};
  K.pipe=(pts,r,m,o)=>{o=o||{};const n=o.seg||12,N=pts.length;if(N<2)return K;const V=[],F=[];let u=null;
    for(let k=0;k<N;k++){const T=norm(k===0?sub(pts[1],pts[0]):k===N-1?sub(pts[N-1],pts[N-2]):add(norm(sub(pts[k+1],pts[k])),norm(sub(pts[k],pts[k-1]))));
      if(!u)u=frame(T)[0];else{u=sub(u,mul(T,dot(u,T)));if(len(u)<1e-6)u=frame(T)[0];u=norm(u)}const v=cross(T,u),rk=r*(o.rf?o.rf(k/(N-1)):1);
      for(let i=0;i<n;i++){const t=i/n*TAU;V.push(add(pts[k],mul(add(mul(u,Math.cos(t)),mul(v,Math.sin(t))),rk)))}}
    for(let k=0;k<N-1;k++)for(let i=0;i<n;i++){const j=(i+1)%n;F.push([k*n+i,k*n+j,(k+1)*n+j,(k+1)*n+i])}
    if(o.caps!==false){F.push([...Array(n)].map((_,i)=>(N-1)*n+i));F.push([...Array(n)].map((_,i)=>n-1-i))}return mesh(V,F,m,o)};
  K.torus=(c,R0,r,m,o)=>{o=o||{};const n=o.seg||40,q=o.sides||12,[u,v,w]=frame(o.n||[0,1,0]),a0=o.a0||0,a1=o.a1==null?TAU:o.a1,full=Math.abs(a1-a0-TAU)<1e-6,cols=full?n:n+1,V=[],F=[];
    for(let i=0;i<cols;i++){const al=a0+(a1-a0)*i/n,d=add(mul(u,Math.cos(al)),mul(v,Math.sin(al)));for(let j=0;j<q;j++){const be=j/q*TAU;V.push(add(c,add(mul(d,R0+r*Math.cos(be)),mul(w,r*Math.sin(be)))))}}
    for(let i=0;i<n;i++)for(let j=0;j<q;j++){const i2=full?(i+1)%n:i+1,j2=(j+1)%q;F.push([i*q+j,i2*q+j,i2*q+j2,i*q+j2])}return mesh(V,F,m,o)};
  K.disc=(c,r,m,o)=>{o=o||{};const n=o.seg||32,[u,v]=frame(o.n||[0,1,0]),V=[];for(let i=0;i<n;i++){const t=i/n*TAU;V.push(add(c,mul(add(mul(u,Math.cos(t)),mul(v,Math.sin(t))),r)))}
    return mesh(V,[[...Array(n)].map((_,i)=>i)],m,Object.assign({two:true,smooth:false},o))};
  K.ring=(c,r0,r1,m,o)=>{o=o||{};const n=o.seg||40,[u,v]=frame(o.n||[0,1,0]),V=[],F=[];for(let i=0;i<n;i++){const t=i/n*TAU,d=add(mul(u,Math.cos(t)),mul(v,Math.sin(t)));V.push(add(c,mul(d,r0)),add(c,mul(d,r1)))}
    for(let i=0;i<n;i++){const j=(i+1)%n;F.push([2*i,2*j,2*j+1,2*i+1])}return mesh(V,F,m,Object.assign({two:true,smooth:false},o))};
  K.prism=(poly,y0,y1,m,o)=>{o=o||{};let P=poly.slice();let A=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];A+=a[0]*b[1]-b[0]*a[1]}if(A>0)P.reverse();
    const xf=o.xf||(p=>p),n=P.length,V=[],F=[];for(const[x,z]of P)V.push(xf([x,y0,z]));for(const[x,z]of P)V.push(xf([x,y1,z]));
    F.push([...Array(n)].map((_,i)=>n+i));F.push([...Array(n)].map((_,i)=>n-1-i));for(let i=0;i<n;i++){const j=(i+1)%n;F.push([i,j,n+j,n+i])}
    const o0=xf([0,0,0]),J=[sub(xf([1,0,0]),o0),sub(xf([0,1,0]),o0),sub(xf([0,0,1]),o0)];if(dot(J[0],cross(J[1],J[2]))<0)F.forEach(f=>f.reverse());
    return mesh(V,F,m,Object.assign({smooth:false},o))};
  K.poly=(pts,m,o)=>mesh(pts.slice(),[[...pts.keys()]],m,Object.assign({two:true,smooth:false},o));
  /* lines, labels, motion */
  K.label=(p,t,o)=>{S.labels.push({p,t,g:G,c:o&&o.c,tag:false});return K};
  K.tag=(p,t,o)=>{S.labels.push({p,t,g:G,c:o&&o.c,tag:true,big:o&&o.big});return K};
  K.flow=(pts,o)=>{o=o||{};const m=mat(o.m||glow("#ffe066")),n=o.n||6,sp=o.speed||0.25,r=o.r||0.03;const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+len(sub(pts[i],pts[i-1])));
    const L=cum[cum.length-1]||1;S.anim=true;S.dyn.push((K2,t)=>{for(let k=0;k<n;k++){let s=((k/n+t*sp)%1+1)%1*L,i=1;while(i<cum.length-1&&cum[i]<s)i++;const f=(s-cum[i-1])/((cum[i]-cum[i-1])||1);K2.ball(lerp(pts[i-1],pts[i],f),r,m)}});return K};
  K.spin=(o,fn)=>{S.groups.push({c:o.c||[0,0,0],ax:o.axis||[0,1,0],sp:o.speed==null?1:o.speed,osc:o.osc||0,mv:o.move||null});const id=S.groups.length-1;S.anim=true;fn(kit(S,id));return K};
  K.dyn=fn=>{S.dyn.push(fn);S.anim=true;return K};
  /* curves */
  K.circle=(c,r,n,o)=>{o=o||{};const[u,v]=frame(o.n||[0,1,0]),a0=o.a0||0,a1=o.a1==null?TAU:o.a1,P=[];for(let i=0;i<=n;i++){const t=a0+(a1-a0)*i/n;P.push(add(c,mul(add(mul(u,Math.cos(t)),mul(v,Math.sin(t))),r)))}return P};
  K.arc=(c,u,v,r,a0,a1,n)=>{const P=[];u=norm(u);v=norm(v);for(let i=0;i<=n;i++){const t=a0+(a1-a0)*i/n;P.push(add(c,mul(add(mul(u,Math.cos(t)),mul(v,Math.sin(t))),r)))}return P};
  K.helix=(a,b,r,turns,n,ph)=>{const[u,v]=frame(sub(b,a)),P=[];for(let i=0;i<=n;i++){const f=i/n,t=f*turns*TAU+(ph||0);P.push(add(lerp(a,b,f),mul(add(mul(u,Math.cos(t)),mul(v,Math.sin(t))),r)))}return P};
  K.spline=(pts,n,closed)=>{const P=[],N=pts.length,g=i=>closed?pts[(i+N)%N]:pts[Math.max(0,Math.min(N-1,i))],segs=closed?N:N-1;
    for(let i=0;i<segs;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;P.push([0,1,2].map(j=>0.5*(2*p1[j]+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3)))}}
    P.push(closed?P[0].slice():pts[N-1].slice());return P};
  K.bez=(a,b,c,d,n)=>{const P=[];for(let i=0;i<=n;i++){const t=i/n,s=1-t;P.push([0,1,2].map(j=>s*s*s*a[j]+3*s*s*t*b[j]+3*s*t*t*c[j]+t*t*t*d[j]))}return P};
  K.fn=(f,a,b,n)=>{const P=[];for(let i=0;i<=n;i++)P.push(f(a+(b-a)*i/n));return P};
  /* 3D graph: metal axes, tick tags, thick curves, raised areas (no flat board) */
  K.graph=o=>{const xr=o.x,yr=o.y,W=o.w||2.6,H=o.h||1.7,at=o.at||[-W/2,-H/2,0],sx=W/(xr[1]-xr[0]),sy=H/(yr[1]-yr[0]);
    const P=(x,y,z)=>[at[0]+(x-xr[0])*sx,at[1]+(y-yr[0])*sy,at[2]+(z||0)];const ax=mat(o.axis||"steel"),ox=o.ox==null?Math.max(xr[0],Math.min(xr[1],0)):o.ox,oy=o.oy==null?Math.max(yr[0],Math.min(yr[1],0)):o.oy;
    const ar=o.ar||0.022;K.arrow(P(xr[0],oy),P(xr[1]+(xr[1]-xr[0])*0.08,oy),ar,ax,{head:0.12});K.arrow(P(ox,yr[0]),P(ox,yr[1]+(yr[1]-yr[0])*0.1),ar,ax,{head:0.12});
    if(o.xl)K.tag(P(xr[1]+(xr[1]-xr[0])*0.1,oy,0.0).map((v,i)=>i===1?v-0.13:v),o.xl);if(o.yl)K.tag(P(ox,yr[1]+(yr[1]-yr[0])*0.16),o.yl);
    (o.xt||[]).forEach(([v,t])=>{K.cyl(P(v,oy,-0.02),P(v,oy,0.02),ar*0.7,ax,{seg:8});K.tag(P(v,oy).map((q,i)=>i===1?q-0.11:q),t)});
    (o.yt||[]).forEach(([v,t])=>{K.cyl(P(ox,v,-0.02),P(ox,v,0.02),ar*0.7,ax,{seg:8});K.tag(P(ox,v).map((q,i)=>i===0?q-0.14:q),t)});
    if(o.grid){const gm=mat({c:"#7f8db3",a:.28});const gx=o.grid[0],gy=o.grid[1];for(let x=xr[0];x<=xr[1]+1e-9;x+=gx)K.wire([P(x,yr[0],-0.01),P(x,yr[1],-0.01)],0.004,gm);for(let y=yr[0];y<=yr[1]+1e-9;y+=gy)K.wire([P(xr[0],y,-0.01),P(xr[1],y,-0.01)],0.004,gm)}
    const G={P,sx,sy,
      curve:(f,a,b,m,r,n,z)=>{const pts=[];for(let i=0;i<=(n||60);i++){const x=a+(b-a)*i/(n||60),y=f(x);if(isFinite(y))pts.push(P(x,y,z))}K.pipe(pts,r||0.03,m,{seg:10});return pts},
      path:(xy,m,r,z,o2)=>{const pts=xy.map(([x,y])=>P(x,y,z));K.pipe(pts,r||0.03,m,Object.assign({seg:10},o2||{}));return pts},
      dashed:(xy,m,r,z)=>{const pts=xy.map(([x,y])=>P(x,y,z));K.wire(pts,r||0.012,m,{dash:true});return pts},
      dot:(x,y,m,r,z)=>{K.ball(P(x,y,z),r||0.05,m);return P(x,y,z)},
      area:(f,a,b,m,d,n)=>{const pts=[[a,0]];for(let i=0;i<=(n||40);i++){const x=a+(b-a)*i/(n||40);pts.push([x,f(x)])}pts.push([b,0]);const base=Math.max(yr[0],0);
        K.prism(pts.map(([x,y])=>[x,y===0?base:y]),-(d||0.06),(d||0.06),m,{xf:p=>[at[0]+(p[0]-xr[0])*sx,at[1]+(p[2]-yr[0])*sy,at[2]+p[1]]});},
      region:(xy,m,d)=>{K.prism(xy,-(d||0.05),(d||0.05),m,{xf:p=>[at[0]+(p[0]-xr[0])*sx,at[1]+(p[2]-yr[0])*sy,at[2]+p[1]]})}};
    return G};
  /* lab apparatus used by many models */
  K.cable=(pts,r,c,o)=>{const P=pts.length>2&&!(o&&o.sharp)?K.spline(pts,8):pts;K.pipe(P,r||0.022,mat({c:c||"#d33",s:.55,sh:30}),{seg:8});return P};
  K.battery=(a,b,r,o)=>{o=o||{};const d=norm(sub(b,a)),L=len(sub(b,a));K.cyl(a,lerp(a,b,0.82),r,mat({c:o.c||"#1f2937",s:.6,sh:30}),{seg:24});K.cyl(lerp(a,b,0.82),b,r,mat({c:o.c2||"#e5b53f",s:.8,sh:30}),{seg:24});
    K.cyl(b,add(b,mul(d,L*0.06)),r*0.32,"steel",{seg:14});if(o.label!==false)K.tag(lerp(a,b,0.45),o.t||"Cell");return add(b,mul(d,L*0.06))};
  K.bulb=(c,r,o)=>{o=o||{};K.cyl(add(c,[0,-r*1.75,0]),add(c,[0,-r*0.85,0]),r*0.42,"alu",{seg:20});K.ball(c,r,"glass");const on=o.on!==false;
    K.wire([add(c,[-r*0.3,-r*0.8,0]),add(c,[-r*0.25,0,0]),add(c,[0.0,r*0.12,0]),add(c,[r*0.25,0,0]),add(c,[r*0.3,-r*0.8,0])],r*0.035,on?glow("#ffd36b"):"steel");if(on)K.ball(c,r*0.5,glow("#ffcf5a",0.45));return add(c,[0,-r*1.75,0])};
  K.meter=(c,s,letter,o)=>{o=o||{};const R=rotM(o.yaw||0,0,0),fwd=app3(R,[0,0,1]),up=[0,1,0],rt=app3(R,[1,0,0]);K.box(c,[s,s*0.8,s*0.5],mat({c:o.c||"#2b3445",s:.4}),{yaw:o.yaw||0});
    const fc=add(c,mul(fwd,s*0.251));K.poly(K.circle(add(fc,mul(up,-s*0.02)),s*0.33,24,{n:fwd}),mat({c:"#f3f1e8",s:.1}));
    const arc=K.arc(add(fc,add(mul(up,-s*0.15),mul(fwd,0.004))),rt,up,s*0.3,0.35,Math.PI-0.35,16);K.wire(arc,s*0.008,"#333");
    const nd=o.needle==null?0.15:o.needle,tip=add(add(fc,mul(up,-s*0.15)),add(mul(rt,Math.cos(Math.PI/2-nd)*s*0.28),mul(up,Math.sin(Math.PI/2-nd)*s*0.28)));K.wire([add(fc,add(mul(up,-s*0.15),mul(fwd,0.01))),add(tip,mul(fwd,0.01))],s*0.012,"#d22");
    K.tag(add(fc,add(mul(up,s*0.07),mul(fwd,0.02))),letter||"G",{c:"#ffd166"});const tl=add(c,add(mul(rt,-s*0.3),mul(up,s*0.4))),tr=add(c,add(mul(rt,s*0.3),mul(up,s*0.4)));
    K.cyl(tl,add(tl,[0,s*0.12,0]),s*0.06,"#b91c1c",{seg:12});K.cyl(tr,add(tr,[0,s*0.12,0]),s*0.06,"#111827",{seg:12});return {a:add(tl,[0,s*0.12,0]),b:add(tr,[0,s*0.12,0])}};
  K.resistor=(a,b,r,o)=>{o=o||{};const d=sub(b,a),L=len(d);K.cyl(lerp(a,b,0.22),lerp(a,b,0.78),r,mat({c:o.c||"#d9c08a",s:.3}),{seg:18});K.cyl(a,lerp(a,b,0.22),r*0.18,"steel",{seg:8});K.cyl(lerp(a,b,0.78),b,r*0.18,"steel",{seg:8});
    (o.bands||["#8b4513","#111","#d33","#d4af37"]).forEach((c,i)=>K.cyl(lerp(a,b,0.3+i*0.12),lerp(a,b,0.3+i*0.12+0.05),r*1.04,mat({c,s:.2}),{seg:18}));if(o.t)K.tag(add(lerp(a,b,0.5),[0,r*2.6,0]),o.t)};
  K.coil=(a,b,r,turns,wr,m,o)=>{const P=K.helix(a,b,r,turns,Math.max(24,Math.round(turns*18)),(o&&o.ph)||0);K.pipe(P,wr,m||"copper",{seg:(o&&o.seg)||6});return P};
  K.lens=(c,axis,R0,th,o)=>{o=o||{};const n=14,prof=[],sg=o.concave?-1:1,e=o.edge||th*0.18;for(let i=0;i<=n;i++){const r=R0*i/n;prof.push([r,-(e/2+(th/2-e/2)*sg*(1-(r/R0)**2))])}
    for(let i=n;i>=0;i--){const r=R0*i/n;prof.push([r,e/2+(th/2-e/2)*sg*(1-(r/R0)**2)])}const P=[];for(let i=0;i<prof.length;i++){if(i&&prof[i][0]===prof[i-1][0]&&prof[i][1]===prof[i-1][1])continue;P.push(prof[i])}
    K.lathe(P,o.m||mat({c:"#bfe9ff",s:1.4,sh:90,a:.22,glass:1}),{axis,c,seg:36,two:true});K.torus(c,R0,e*0.6,mat({c:"#d8f3ff",s:1,sh:60,a:.35,glass:1}),{n:axis,seg:36,sides:6})};
  K.beaker=(c,r,h,o)=>{o=o||{};K.cyl(c,add(c,[0,h,0]),r,"glass",{openTop:true,seg:36});K.torus(add(c,[0,h,0]),r,r*0.025,mat({c:"#e9f8ff",s:1,a:.4,glass:1}),{seg:36,sides:6});
    if(o.fill){const lv=o.level==null?0.7:o.level;K.cyl(add(c,[0,0.01,0]),add(c,[0,h*lv,0]),r*0.965,mat({c:o.fill,a:o.a||0.45,s:.8,sh:50,glass:1}),{seg:36})}return add(c,[0,h,0])};
  return K}
/* ---------- renderer ---------- */
const LIGHT=norm([-0.42,0.74,0.53]);
function bounds(S){let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];const put=(p,r)=>{for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],p[i]-(r||0));hi[i]=Math.max(hi[i],p[i]+(r||0))}};
  S.meshes.forEach(M=>M.V.forEach(p=>put(p)));S.balls.forEach(b=>put(b.p,b.r));S.ells.forEach(e=>put(e.p,Math.max(len(e.ax[0]),len(e.ax[1]),len(e.ax[2]))));S.wires.forEach(w=>w.pts.forEach(p=>put(p,w.r)));
  if(lo[0]>hi[0]){lo=[-1,-1,-1];hi=[1,1,1]}S.lo=lo;S.hi=hi;S.center=S.fitC||lerp(lo,hi,0.5);let r=0;const c=S.center;
  S.meshes.forEach(M=>M.V.forEach(p=>{r=Math.max(r,len(sub(p,c)))}));S.balls.forEach(b=>{r=Math.max(r,len(sub(b.p,c))+b.r)});S.ells.forEach(e=>{r=Math.max(r,len(sub(e.p,c))+Math.max(len(e.ax[0]),len(e.ax[1]),len(e.ax[2])))});S.wires.forEach(w=>w.pts.forEach(p=>{r=Math.max(r,len(sub(p,c)))}));
  S.radius=S.fitR||r||1;let rxz=0;const cc=S.center,hx=p=>{rxz=Math.max(rxz,Math.hypot(p[0]-cc[0],p[2]-cc[2]))};S.meshes.forEach(M=>M.V.forEach(hx));S.balls.forEach(b=>{rxz=Math.max(rxz,Math.hypot(b.p[0]-cc[0],b.p[2]-cc[2])+b.r)});S.ells.forEach(e=>hx(e.p));S.wires.forEach(w=>w.pts.forEach(hx));
  S.rxz=Math.min(S.radius,rxz||S.radius);S.hy=Math.min(2*S.radius,hi[1]-lo[1]||S.radius);
  /* flat things at the very bottom (bases, floors) are drawn first, so objects standing on them are never hidden */
  const lim=lo[1]+Math.max(0.06*(r||1),0.02);S.meshes.forEach(M=>{if(M.m.a<1)return;let my=-1e9;for(const p of M.V)if(p[1]>my)my=p[1];if(my<=lim)M.under=true});
  S.meshes.forEach(M=>{if(!M.smooth||M.N)return;const N=M.V.map(()=>[0,0,0]);M.F.forEach(f=>{const a=M.V[f[0]],b=M.V[f[1]],c2=M.V[f[2]],d=f.length>3?M.V[f[3]]:null;const n=d?cross(sub(c2,a),sub(d,b)):cross(sub(b,a),sub(c2,a));f.forEach(i=>{N[i]=add(N[i],n)})});M.N=N.map(norm)})}
function groupM(S,gi,t){const g=S.groups[gi];if(!g)return null;let R=[[1,0,0],[0,1,0],[0,0,1]],T=[0,0,0];
  if(g.mv){const s=Math.sin(t*g.sp);T=mul(g.mv,s)}else{const an=g.osc?Math.sin(t*g.sp)*g.osc:t*g.sp;R=axisRot(g.ax,an)}
  const c=g.c,Rc=app3(R,c);return {R,T:add(sub(c,Rc),T)}}
/* scale so the model fills the picture: width that stays right as it turns, height at the starting tilt */
function fitF(V,S,w,h){const names=V.labels&&!(V.num!=null?V.num:w<560),D=S.radius*4.2,p0=(S.cam0||S.cam).pitch||0,fw=(names?0.54:0.78)*w,fh=0.74*h,pw=2*S.rxz/D,ph=(S.hy*Math.cos(p0)+2*S.rxz*Math.abs(Math.sin(p0)))/D;
  const f=Math.min(fw/(pw||1),fh/(ph||1)),lo=1.5*Math.min(w,h),hi=3.4*Math.min(w,h);return Math.max(lo,Math.min(hi,f))}
function shade(m,n,V,back){if(m.e)return m.c;const nl=Math.max(0,dot(n,LIGHT)),k=0.32+0.8*nl;let r=m.c[0]*k,g=m.c[1]*k,b=m.c[2]*k;
  if(m.s>0){const H=norm(add(LIGHT,V)),s=Math.pow(Math.max(0,dot(n,H)),m.sh)*m.s*210;r+=s;g+=s;b+=s}
  const rim=Math.pow(1-Math.abs(dot(n,V)),3)*42;r+=rim*0.8;g+=rim*0.9;b+=rim;if(back){r*=0.62;g*=0.62;b*=0.66}return [r,g,b]}
function draw(V){const S=V.S,ctx=V.ctx,w=V.w,h=V.h,t=V.t,cam=V.cam;ctx.setTransform(V.dpr,0,0,V.dpr,0,0);ctx.clearRect(0,0,w,h);
  const cyw=Math.cos(cam.yaw),syw=Math.sin(cam.yaw),cpt=Math.cos(cam.pitch),spt=Math.sin(cam.pitch),C=S.center,R=S.radius,D=R*4.2,f=fitF(V,S,w,h)*cam.zoom,cx=w/2,cy=h/2+(V.oy||0);
  const rot=p=>{const x1=p[0]*cyw+p[2]*syw,z1=-p[0]*syw+p[2]*cyw;return [x1,p[1]*cpt-z1*spt,p[1]*spt+z1*cpt]};
  const view=(p,M)=>{let q=p;if(M)q=add(app3(M.R,p),M.T);return rot(sub(q,C))};
  const scr=q=>{const d=D-q[2];return [cx+f*q[0]/d,cy-f*q[1]/d,d]};
  const items=[];const Ms=S.groups.map((g,i)=>i?groupM(S,i,t):null);
  /* temporary scene for moving bits */
  let T=null;if(S.dyn.length){T=Scene();T.groups=S.groups;const K2=kit(T,0);S.dyn.forEach(fn=>{try{fn(K2,t)}catch(e){}});}
  const meshes=T?S.meshes.concat(T.meshes):S.meshes,balls=T?S.balls.concat(T.balls):S.balls,ells=T?S.ells.concat(T.ells):S.ells,wires=T?S.wires.concat(T.wires):S.wires,labels=T?S.labels.concat(T.labels):S.labels;
  let nf=0;
  for(const M of meshes){const G=Ms[M.g],Vv=M.V.map(p=>view(p,G)),Sv=Vv.map(scr);let Nv=null;if(M.smooth){if(!M.N){const N=M.V.map(()=>[0,0,0]);M.F.forEach(fc=>{const a=M.V[fc[0]],b=M.V[fc[1]],c2=M.V[fc[2]],d=fc.length>3?M.V[fc[3]]:null;const n=d?cross(sub(c2,a),sub(d,b)):cross(sub(b,a),sub(c2,a));fc.forEach(i=>{N[i]=add(N[i],n)})});M.N=N.map(norm)}Nv=M.N.map(n=>rot(G?app3(G.R,n):n))}
    for(const fc of M.F){const a=Vv[fc[0]],b=Vv[fc[1]],c2=Vv[fc[2]],d=fc.length>3?Vv[fc[3]]:null;let n=fc.length>4?(()=>{let s=[0,0,0];for(let i=1;i<fc.length-1;i++)s=add(s,cross(sub(Vv[fc[i]],a),sub(Vv[fc[i+1]],a)));return s})():d?cross(sub(c2,a),sub(d,b)):cross(sub(b,a),sub(c2,a));
      let ce=[0,0,0];fc.forEach(i=>{ce=add(ce,Vv[i])});ce=mul(ce,1/fc.length);const toC=norm([-ce[0],-ce[1],D-ce[2]]);n=norm(n);let front=dot(n,toC)>0;
      if(!front&&!M.two)continue;let sn=n;if(Nv){sn=[0,0,0];fc.forEach(i=>{sn=add(sn,Nv[i])});sn=norm(sn);if(dot(sn,n)<0)sn=mul(sn,-1)}if(!front)sn=mul(sn,-1);
      const col=shade(M.m,sn,toC,!front&&M.m.a>=1&&!M.m.e);let al=M.m.a;if(M.m.glass)al=Math.min(0.85,al+Math.pow(1-Math.abs(dot(sn,toC)),2.2)*0.5);
      items.push({k:0,z:D-ce[2]+(M.under?1e6:0)-(M.bias||0),p:fc.map(i=>Sv[i]),c:col,a:al,e:M.m.e});nf++}}
  for(const B of balls){const q=view(B.p,Ms[B.g]),s=scr(q);items.push({k:1,z:s[2]-B.r*0.3+(B.bias||0),x:s[0],y:s[1],r:f*B.r/s[2],m:B.m})}
  for(const E of ells){const G=Ms[E.g],q=view(E.p,G),s=scr(q),k=f/s[2];let xx=0,xy=0,yy=0;for(const a0 of E.ax){const a=rot(G?app3(G.R,a0):a0),u=a[0]*k,v=-a[1]*k;xx+=u*u;xy+=u*v;yy+=v*v}
    const tr=(xx+yy)/2,dt=Math.sqrt(Math.max(0,tr*tr-(xx*yy-xy*xy))),l1=tr+dt,l2=Math.max(1e-6,tr-dt);items.push({k:2,z:s[2]-(E.bias||0),x:s[0],y:s[1],r1:Math.sqrt(l1),r2:Math.sqrt(l2),an:0.5*Math.atan2(2*xy,xx-yy),m:E.m})}
  for(const W of wires){const G=Ms[W.g],P=W.pts.map(p=>scr(view(p,G)));let acc=0;const n=W.closed?P.length:P.length-1;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%P.length],sl=Math.hypot(b[0]-a[0],b[1]-a[1]);items.push({k:3,z:(a[2]+b[2])/2-(W.bias||0),a,b,w:Math.max(0.8,2*W.r*f*2/(a[2]+b[2])),m:W.m,dash:W.dash,off:acc});acc+=sl}}
  /* soft floor shadow under the model */
  if(S.floor){const y0=S.lo[1]-R*0.04,ex=Math.max(S.hi[0]-S.lo[0],S.hi[2]-S.lo[2])*0.55+R*0.08,c0=[C[0],y0,C[2]],s=scr(rot(sub(c0,C))),k=f/s[2];
    const a1=rot([ex,0,0]),a2=rot([0,0,ex]);const u1=[a1[0]*k,-a1[1]*k],u2=[a2[0]*k,-a2[1]*k];ctx.save();ctx.translate(s[0],s[1]);ctx.transform(u1[0],u1[1],u2[0],u2[1],0,0);
    const gr=ctx.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,"rgba(0,0,0,0.5)");gr.addColorStop(0.55,"rgba(0,0,0,0.22)");gr.addColorStop(1,"rgba(0,0,0,0)");ctx.fillStyle=gr;ctx.beginPath();ctx.arc(0,0,1,0,TAU);ctx.fill();ctx.restore()}
  let bx0=1e9,bx1=-1e9,by0=1e9,by1=-1e9;for(const it of items){if(it.k===0)for(const p of it.p){if(p[0]<bx0)bx0=p[0];if(p[0]>bx1)bx1=p[0];if(p[1]<by0)by0=p[1];if(p[1]>by1)by1=p[1]}else if(it.k===3){for(const p of[it.a,it.b]){if(p[0]<bx0)bx0=p[0];if(p[0]>bx1)bx1=p[0];if(p[1]<by0)by0=p[1];if(p[1]>by1)by1=p[1]}}else{const r=it.r||it.r1||0;if(it.x-r<bx0)bx0=it.x-r;if(it.x+r>bx1)bx1=it.x+r;if(it.y-r<by0)by0=it.y-r;if(it.y+r>by1)by1=it.y+r}}
  V.box=[bx0,by0,bx1,by1];
  items.sort((p,q)=>q.z-p.z);
  const lx=LIGHT[0],ly=-LIGHT[1];
  for(const it of items){
    if(it.k===0){ctx.beginPath();it.p.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(it.e){ctx.globalCompositeOperation="lighter"}ctx.fillStyle=css(it.c,it.a);ctx.fill();
      if(it.a>=0.99){ctx.strokeStyle=css(it.c,1);ctx.lineWidth=0.7;ctx.stroke()}else if(it.a>0.2){ctx.strokeStyle=css(mixc(it.c,[255,255,255],0.3),it.a*0.35);ctx.lineWidth=0.5;ctx.stroke()}ctx.globalCompositeOperation="source-over"}
    else if(it.k===1){const m=it.m,r=Math.max(0.6,it.r);if(m.e){ctx.globalCompositeOperation="lighter";const g2=ctx.createRadialGradient(it.x,it.y,0,it.x,it.y,r*2.6);g2.addColorStop(0,css(mixc(m.c,[255,255,255],0.5),0.9*m.a));g2.addColorStop(0.35,css(m.c,0.55*m.a));g2.addColorStop(1,css(m.c,0));ctx.fillStyle=g2;ctx.beginPath();ctx.arc(it.x,it.y,r*2.6,0,TAU);ctx.fill();ctx.globalCompositeOperation="source-over";continue}
      const hx=it.x+lx*r*0.42,hy=it.y+ly*r*0.42,g2=ctx.createRadialGradient(hx,hy,r*0.02,it.x,it.y,r),c=m.c,hi=mixc(c,[255,255,255],Math.min(0.85,0.25+m.s*0.45));
      g2.addColorStop(0,css(hi,m.a));g2.addColorStop(0.28,css(mixc(c,hi,0.25),m.a));g2.addColorStop(0.75,css(mul(c,0.72),m.a));g2.addColorStop(1,css(mul(c,0.32),m.a));ctx.fillStyle=g2;ctx.beginPath();ctx.arc(it.x,it.y,r,0,TAU);ctx.fill();
      if(m.glass){ctx.strokeStyle=css([220,240,255],0.35);ctx.lineWidth=1;ctx.stroke()}}
    else if(it.k===2){const m=it.m;ctx.save();ctx.translate(it.x,it.y);ctx.rotate(it.an);ctx.scale(Math.max(0.5,it.r1),Math.max(0.5,it.r2));
      const c0=Math.cos(-it.an),s0=Math.sin(-it.an),ox=(lx*c0-ly*s0)*0.42*Math.min(1,(it.r1+it.r2)/2/it.r1),oy=(lx*s0+ly*c0)*0.42*Math.min(1,(it.r1+it.r2)/2/it.r2);
      if(m.e){ctx.globalCompositeOperation="lighter";const g3=ctx.createRadialGradient(0,0,0,0,0,1.8);g3.addColorStop(0,css(mixc(m.c,[255,255,255],0.4),0.85*m.a));g3.addColorStop(0.5,css(m.c,0.45*m.a));g3.addColorStop(1,css(m.c,0));ctx.fillStyle=g3;ctx.beginPath();ctx.arc(0,0,1.8,0,TAU);ctx.fill();ctx.restore();ctx.globalCompositeOperation="source-over";continue}
      const c=m.c,hi=mixc(c,[255,255,255],Math.min(0.8,0.22+m.s*0.42)),g3=ctx.createRadialGradient(ox,oy,0.02,0,0,1);g3.addColorStop(0,css(hi,m.a));g3.addColorStop(0.3,css(mixc(c,hi,0.2),m.a));g3.addColorStop(0.78,css(mul(c,0.7),m.a));g3.addColorStop(1,css(mul(c,0.33),m.a));
      ctx.fillStyle=g3;ctx.beginPath();ctx.arc(0,0,1,0,TAU);ctx.fill();if(m.glass){ctx.lineWidth=1/Math.max(it.r1,it.r2);ctx.strokeStyle=css([220,240,255],0.4);ctx.stroke()}ctx.restore()}
    else{const m=it.m,a=it.a,b=it.b,wd=it.w;ctx.lineCap=it.dash?"butt":"round";if(it.dash){ctx.setLineDash([wd*3+3,wd*2.4+3]);ctx.lineDashOffset=-it.off}
      if(m.e){ctx.globalCompositeOperation="lighter";ctx.strokeStyle=css(m.c,0.16*m.a);ctx.lineWidth=wd*3.4;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();ctx.strokeStyle=css(m.c,0.5*m.a);ctx.lineWidth=wd*1.7;ctx.stroke();
        ctx.strokeStyle=css(mixc(m.c,[255,255,255],0.55),m.a);ctx.lineWidth=Math.max(0.8,wd*0.7);ctx.stroke();ctx.globalCompositeOperation="source-over"}
      else{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,sg=(nx*lx+ny*ly)>0?1:-1,o=wd*0.2*sg;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
        ctx.strokeStyle=css(mul(m.c,0.42),m.a);ctx.lineWidth=wd;ctx.stroke();ctx.strokeStyle=css(mul(m.c,0.95),m.a);ctx.lineWidth=wd*0.7;ctx.stroke();
        if(wd>1.6){ctx.beginPath();ctx.moveTo(a[0]+nx*o,a[1]+ny*o);ctx.lineTo(b[0]+nx*o,b[1]+ny*o);ctx.strokeStyle=css(mixc(m.c,[255,255,255],0.5+m.s*0.2),m.a*0.9);ctx.lineWidth=wd*0.26;ctx.stroke()}}
      if(it.dash)ctx.setLineDash([])}}
  /* labels */
  V.nf=nf;V.ni=items.length;if(V.labels)drawLabels(V,labels,Ms,view,scr,D,R)}
function wrap(t,n){const w=String(t).split(" "),L=[];let cur="";for(const x of w){if((cur+" "+x).trim().length>n&&cur){L.push(cur);cur=x}else cur=(cur+" "+x).trim()}if(cur)L.push(cur);return L.slice(0,3)}
function drawLabels(V,labels,Ms,view,scr,D,R){const ctx=V.ctx,w=V.w,h=V.h,cx=w/2,num=V.num!=null?V.num:w<560,fs=w<430?11:12.5,lh=fs+3,box=[];
  ctx.font=`600 ${fs}px system-ui,-apple-system,"Segoe UI",sans-serif`;ctx.textBaseline="middle";let n=0;const order=V.lorder||(V.lorder=new Map());
  for(const L of labels){const q=view(L.p,Ms[L.g]),s=scr(q),behind=q[2]<-R*0.28;if(L.tag){const tw=ctx.measureText(L.t).width,ww=tw+(L.big?12:8),hh=fs+(L.big?8:5);box.push({tag:1,x:s[0]-ww/2,y:s[1]-hh/2,w:ww,h:hh,ax:s[0],ay:s[1],L,behind});continue}
    if(!order.has(L.t))order.set(L.t,order.size+1);const no=order.get(L.t);if(num){box.push({num:no,ax:s[0],ay:s[1],L,behind});continue}
    const lines=wrap(L.t,w<700?20:26),tw=Math.max(...lines.map(x=>ctx.measureText(x).width)),ww=tw+12,hh=lines.length*lh+6;box.push({ax:s[0],ay:s[1],w:ww,h:hh,lines,L,behind,right:s[0]>=cx})}
  if(!num){const B=V.box||[w*0.3,h*0.2,w*0.7,h*0.8];for(const side of[0,1]){const col=box.filter(b=>!b.tag&&!b.num&&b.right===!!side).sort((a,b)=>a.ay-b.ay);
      for(const b of col){const room=side?w-6-(B[2]+14):(B[0]-14)-6;if(room>=b.w)b.x=side?B[2]+14:B[0]-14-b.w;else b.x=side?Math.max(b.ax+16,w-6-b.w):Math.min(b.ax-16-b.w,6);b.x=Math.max(6,Math.min(w-6-b.w,b.x));b.y=b.ay-b.h/2}
      for(let i=1;i<col.length;i++){const p=col[i-1],c=col[i];if(c.y<p.y+p.h+5)c.y=p.y+p.h+5}const last=col[col.length-1];if(last&&last.y+last.h>h-6){last.y=h-6-last.h;for(let i=col.length-2;i>=0;i--){const c=col[i],nx=col[i+1];if(c.y+c.h+5>nx.y)c.y=nx.y-5-c.h}}
      for(const b of col)b.y=Math.max(6,b.y)}}
  for(const b of box){const al=b.behind?0.5:1,col=b.L.c?rgb(b.L.c):[110,231,255];ctx.globalAlpha=al;
    if(b.tag){ctx.fillStyle="rgba(8,12,28,0.78)";rr(ctx,b.x,b.y,b.w,b.h,b.h/2);ctx.fill();ctx.strokeStyle=css(col,0.8);ctx.lineWidth=1;ctx.stroke();ctx.fillStyle="#f4f7ff";ctx.textAlign="center";ctx.fillText(b.L.t,b.x+b.w/2,b.y+b.h/2+0.5);continue}
    if(b.num){const r=fs*0.82;ctx.fillStyle=css(mixc(col,[10,14,30],0.35),0.95);ctx.beginPath();ctx.arc(b.ax,b.ay,r,0,TAU);ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=1.4;ctx.stroke();ctx.fillStyle="#fff";ctx.textAlign="center";ctx.fillText(String(b.num),b.ax,b.ay+0.5);continue}
    const ex=b.right?b.x:b.x+b.w,ey=Math.max(b.y+5,Math.min(b.y+b.h-5,b.ay));ctx.strokeStyle="rgba(230,240,255,0.6)";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(b.ax,b.ay);ctx.lineTo(ex,ey);ctx.stroke();
    ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(b.ax,b.ay,2.6,0,TAU);ctx.fill();ctx.strokeStyle=css(col,1);ctx.lineWidth=1.4;ctx.stroke();
    ctx.fillStyle="rgba(8,12,28,0.84)";rr(ctx,b.x,b.y,b.w,b.h,7);ctx.fill();ctx.strokeStyle=css(col,0.75);ctx.lineWidth=1;ctx.stroke();ctx.fillStyle="#eef3ff";ctx.textAlign="left";
    b.lines.forEach((x,i)=>ctx.fillText(x,b.x+6,b.y+3+lh/2+i*lh+0.5))}ctx.globalAlpha=1;ctx.textAlign="left";
  if(V.onLegend){const key=num?[...order.entries()].map(e=>e.join(":")).join("|"):"";if(key!==V.legendKey){V.legendKey=key;V.onLegend(num?[...order.entries()].map(([t,i])=>({t,i})):null)}}}
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
/* ---------- loading the packs ---------- */
const LOADING={};
function loadPack(file){if(LOADING[file])return LOADING[file];return LOADING[file]=new Promise((ok,bad)=>{const inl=document.getElementById("lazy-"+file.replace(/\.js$/,"")),s=document.createElement("script");
  if(inl){s.textContent=inl.textContent;document.head.appendChild(s);ok();return}s.src=BASE+file;s.onload=()=>ok();s.onerror=()=>{delete LOADING[file];s.remove();bad(new Error("pack"))};document.head.appendChild(s)})}
function build(key){const fn=DEF[key];if(!fn)return null;const S=Scene();fn(kit(S,0),S);bounds(S);S.cam0=Object.assign({},S.cam);return S}
function ensure(key){if(DEF[key])return Promise.resolve();const p=PACK[(key||"").split("|")[0]];if(!p)return Promise.reject(new Error("none"));return loadPack(p)}
/* ---------- viewer ---------- */
let V=null;const RM=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}};
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function open360(key,title,svg,opener){close360(true);const ov=document.createElement("div");ov.id="v360";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");const plain=String(title).replace(/<[^>]+>/g,"");ov.setAttribute("aria-label","3D model: "+plain);
  ov.innerHTML=`<div class="v3box"><div class="v3top"><div><b>${esc(plain)}</b><small id="v3sub">Real 3D model · drag to turn it all the way round</small></div><button class="btn ghost small" data-v3close="1" aria-label="Close 3D model">✕ Close</button></div>
   <div class="v3stage" id="v3stage"><canvas id="v3c" role="img" aria-label="3D model of ${esc(plain)}"></canvas><div class="v3load" id="v3load" role="status">Loading the 3D model…</div></div>
   <div class="v3ctl"><label for="v3ang" class="note" style="margin:0">Turn <input type="range" id="v3ang" min="0" max="360" value="0"></label><span id="v3deg" class="tag">0°</span>
    <button class="btn small" data-v3spin="1" aria-pressed="true">⏸ Stop turning</button><button class="btn ghost small" data-v3anim="1" aria-pressed="true" hidden>⏸ Stop motion</button>
    <button class="btn ghost small" data-v3lab="1" aria-pressed="true">🏷 Labels</button><button class="btn ghost small" data-v3zoom="1" aria-label="Zoom in">＋</button><button class="btn ghost small" data-v3zoom="-1" aria-label="Zoom out">－</button><button class="btn ghost small" data-v3reset="1">Reset</button></div>
   <ol class="v3legend" id="v3legend" hidden></ol><p class="note v3hint">Simplified 3D model for learning, not to scale. Drag to turn · pinch or ＋/－ to zoom · arrow keys also work.</p><ul class="sr" id="v3parts"></ul></div>`;
  document.body.appendChild(ov);document.body.classList.add("v3open");const cv=document.getElementById("v3c");
  V={key,title:plain,svg,opener:opener||document.activeElement,S:null,cv,ctx:cv.getContext("2d"),cam:{yaw:-0.55,pitch:0.32,zoom:1},home:null,t:0,spin:!RM(),anim:!RM(),labels:true,drag:null,pts:{},last:performance.now(),raf:0,dirty:true,w:0,h:0,dpr:1};
  V.onLegend=list=>{const ol=document.getElementById("v3legend");if(!ol)return;if(!list||!list.length){ol.hidden=true;ol.innerHTML="";return}ol.hidden=false;ol.innerHTML=list.map(x=>`<li value="${x.i}">${esc(x.t)}</li>`).join("")};
  const cb=ov.querySelector("[data-v3close]");cb&&cb.focus();wire(ov);syncBtns();
  const fail=()=>{if(!V||V.key!==key)return;flat()};
  if(!HAS[key]){flat();return}
  ensure(key).then(()=>{if(!V||V.key!==key)return;let S=null;try{S=build(key)}catch(e){console.error("3D model "+key,e)}if(!S){fail();return}
    V.S=S;Object.assign(V.cam,S.cam);V.home=Object.assign({},V.cam);const ld=document.getElementById("v3load");if(ld)ld.remove();
    const ab=document.querySelector("[data-v3anim]");if(ab)ab.hidden=!S.anim;if(S.cap){const sub=document.getElementById("v3sub");if(sub)sub.textContent=S.cap}
    const parts=[...new Set(S.labels.filter(l=>!l.tag).map(l=>l.t))];const ul=document.getElementById("v3parts");if(ul)ul.innerHTML=parts.map(p=>`<li>${esc(p)}</li>`).join("");
    cv.setAttribute("aria-label",`3D model of ${plain}${parts.length?". Labelled parts: "+parts.join("; "):""}`);syncBtns();V.dirty=true;loop()},fail)}
function flat(){if(!V)return;const st=document.getElementById("v3stage");if(!st)return;st.classList.add("flat");st.innerHTML=`<div class="v3flat" id="v3flat">${V.svg||"<p>No picture.</p>"}</div>`;
  const sub=document.getElementById("v3sub");if(sub)sub.textContent="The 3D model could not load (it needs the internet the first time). Here is the diagram; use ＋/－ to zoom.";
  ["[data-v3spin]","[data-v3anim]","[data-v3lab]","#v3ang","#v3deg"].forEach(s=>{const e=document.querySelector(s);if(e){const l=e.closest("label");(l||e).hidden=true}});V.flat=true;V.cam.zoom=1;applyFlat()}
function applyFlat(){const f=document.getElementById("v3flat");if(f&&V)f.style.transform=`scale(${V.cam.zoom})`}
function syncBtns(){if(!V)return;const s=document.querySelector("[data-v3spin]"),a=document.querySelector("[data-v3anim]"),l=document.querySelector("[data-v3lab]");
  if(s){s.textContent=V.spin?"⏸ Stop turning":"⟳ Turn";s.setAttribute("aria-pressed",String(V.spin))}if(a){a.textContent=V.anim?"⏸ Stop motion":"▶ Motion";a.setAttribute("aria-pressed",String(V.anim))}if(l)l.setAttribute("aria-pressed",String(V.labels))}
function wire(ov){const st=document.getElementById("v3stage");
  st.addEventListener("pointerdown",e=>{if(!V||V.flat)return;V.pts[e.pointerId]={x:e.clientX,y:e.clientY};const ids=Object.keys(V.pts);
    if(ids.length===1)V.drag={x:e.clientX,y:e.clientY,yaw:V.cam.yaw,pitch:V.cam.pitch};else if(ids.length===2){const[a,b]=ids.map(i=>V.pts[i]);V.pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:V.cam.zoom};V.drag=null}
    if(V.spin){V.spin=false;syncBtns()}try{st.setPointerCapture(e.pointerId)}catch(_){}});
  st.addEventListener("pointermove",e=>{if(!V||!V.pts[e.pointerId])return;V.pts[e.pointerId]={x:e.clientX,y:e.clientY};const ids=Object.keys(V.pts);
    if(ids.length===2&&V.pinch){const[a,b]=ids.map(i=>V.pts[i]);V.cam.zoom=Math.max(0.45,Math.min(3.2,V.pinch.z*Math.hypot(a.x-b.x,a.y-b.y)/(V.pinch.d||1)))}
    else if(V.drag){V.cam.yaw=V.drag.yaw+(e.clientX-V.drag.x)*0.011;V.cam.pitch=Math.max(-1.35,Math.min(1.35,V.drag.pitch+(e.clientY-V.drag.y)*0.009))}V.dirty=true});
  const up=e=>{if(!V)return;delete V.pts[e.pointerId];V.pinch=null;const ids=Object.keys(V.pts);V.drag=ids.length===1?{x:V.pts[ids[0]].x,y:V.pts[ids[0]].y,yaw:V.cam.yaw,pitch:V.cam.pitch}:null};
  st.addEventListener("pointerup",up);st.addEventListener("pointercancel",up);
  st.addEventListener("dblclick",()=>{if(V&&V.home){Object.assign(V.cam,V.home);V.dirty=true}});
  st.addEventListener("wheel",e=>{if(!V)return;e.preventDefault();V.cam.zoom=Math.max(0.45,Math.min(3.2,V.cam.zoom*(e.deltaY<0?1.1:0.91)));V.dirty=true;if(V.flat)applyFlat()},{passive:false});
  document.getElementById("v3ang").addEventListener("input",e=>{if(!V)return;V.cam.yaw=(+e.target.value)*Math.PI/180;V.spin=false;syncBtns();V.dirty=true})}
function close360(quiet){if(V&&V.raf)cancelAnimationFrame(V.raf);const op=V&&V.opener;V=null;const o=document.getElementById("v360");if(o)o.remove();document.body.classList.remove("v3open");if(!quiet&&op&&op.focus&&document.contains(op))try{op.focus()}catch(e){}}
function size(){const cv=V.cv,st=cv.parentElement,dpr=Math.min(2,window.devicePixelRatio||1),w=st.clientWidth,h=st.clientHeight;if(w!==V.w||h!==V.h||dpr!==V.dpr){V.w=w;V.h=h;V.dpr=dpr;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);cv.style.width=w+"px";cv.style.height=h+"px";V.dirty=true}}
function loop(){if(!V||!document.getElementById("v360")){return}const now=performance.now(),dt=Math.min(0.05,(now-V.last)/1000);V.last=now;
  if(V.S){size();if(V.spin&&!V.drag){V.cam.yaw+=dt*0.42;V.dirty=true}if(V.anim&&V.S.anim){V.t+=dt;V.dirty=true}
    if(V.dirty){V.dirty=false;try{draw(V)}catch(e){console.error("3D draw",e)}const deg=((V.cam.yaw*180/Math.PI)%360+360)%360,dg=document.getElementById("v3deg"),rg=document.getElementById("v3ang");if(dg)dg.textContent=Math.round(deg)+"°";if(rg&&document.activeElement!==rg)rg.value=Math.round(deg)}}
  V.raf=requestAnimationFrame(loop)}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.d360){const card=b.closest(".dgcard"),svg=card&&card.querySelector(".dgfig svg");open360(d.d360,(card&&card.querySelector("h3")||{}).textContent||"Diagram",svg?svg.outerHTML:"",b);return}
  if(!V)return;
  if(d.v3close){close360();return}
  if(d.v3spin){V.spin=!V.spin;syncBtns();V.dirty=true}
  if(d.v3anim){V.anim=!V.anim;syncBtns();V.dirty=true}
  if(d.v3lab){V.labels=!V.labels;syncBtns();V.dirty=true;if(!V.labels&&V.onLegend){V.legendKey=null;V.onLegend(null)}}
  if(d.v3zoom){V.cam.zoom=Math.max(0.45,Math.min(3.2,V.cam.zoom*(d.v3zoom==="1"?1.2:0.83)));V.dirty=true;if(V.flat)applyFlat()}
  if(d.v3reset){if(V.home)Object.assign(V.cam,V.home);else V.cam.zoom=1;V.dirty=true;if(V.flat)applyFlat()}});
document.addEventListener("keydown",e=>{if(!V)return;const ov=document.getElementById("v360");if(!ov)return;
  if(e.key==="Escape"){e.preventDefault();close360();return}
  if(e.key==="Tab"){const f=[...ov.querySelectorAll("button:not([hidden]),input:not([hidden]),[tabindex='0']")].filter(x=>x.offsetParent!==null);if(f.length){const i=f.indexOf(document.activeElement);if(e.shiftKey&&(i<=0)){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}return}
  const tg=e.target;if(tg&&tg.id==="v3ang")return;let hit=true;
  if(e.key==="ArrowLeft")V.cam.yaw-=0.15;else if(e.key==="ArrowRight")V.cam.yaw+=0.15;else if(e.key==="ArrowUp")V.cam.pitch=Math.min(1.35,V.cam.pitch+0.1);else if(e.key==="ArrowDown")V.cam.pitch=Math.max(-1.35,V.cam.pitch-0.1);
  else if(e.key==="+"||e.key==="=")V.cam.zoom=Math.min(3.2,V.cam.zoom*1.15);else if(e.key==="-")V.cam.zoom=Math.max(0.45,V.cam.zoom/1.15);else hit=false;
  if(hit){e.preventDefault();if(V.spin&&e.key.startsWith("Arrow")){V.spin=false;syncBtns()}V.dirty=true;if(V.flat)applyFlat()}});
/* ---------- for the packs and for checks ---------- */
window.M3D={def:(k,fn)=>{DEF[k]=fn},has:k=>!!HAS[k],defined:()=>Object.keys(DEF),ensure,build,open:open360,close:close360,state:()=>V,PACK,HAVE,
  timeDraw:n=>{if(!V||!V.S)return -1;size();const t0=performance.now();for(let i=0;i<n;i++){V.cam.yaw+=0.05;V.t+=0.03;draw(V)}return (performance.now()-t0)/n},
  /* draw one model into any canvas (used by the checks) */
  snap:(key,cv,o)=>ensure(key).then(()=>{o=o||{};const S=build(key);if(!S)throw new Error("no model "+key);const W=o.w||cv.width,H=o.h||cv.height;cv.width=W;cv.height=H;
    const X={S,ctx:cv.getContext("2d"),w:W,h:H,dpr:1,t:o.t||0,labels:o.labels!==false,num:o.num,cam:Object.assign({},S.cam,o.cam||{})};draw(X);return {faces:X.nf,items:X.ni,labels:S.labels.length,anim:S.anim,cap:S.cap}})};
window.close360=close360;
})();
