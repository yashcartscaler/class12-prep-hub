/* Real 3D models: Class 12 Physics diagrams (phy|0 … phy|32). Simplified, for learning the labels. */
(function(){const D=window.M3D&&M3D.def;if(!D)return;
const TAU=Math.PI*2;
/* field line of two point charges, traced from a start point along E (sign +1) */
function fieldLine(Q,start,sign,step,max,stopR){const P=[start.slice()];let p=start.slice();for(let i=0;i<max;i++){let E=[0,0,0];for(const q of Q){const d=[p[0]-q.p[0],p[1]-q.p[1],p[2]-q.p[2]],r=Math.hypot(d[0],d[1],d[2])||1e-6,k=q.q/(r*r*r);E[0]+=d[0]*k;E[1]+=d[1]*k;E[2]+=d[2]*k}
  const m=Math.hypot(E[0],E[1],E[2])||1e-9;p=[p[0]+sign*E[0]/m*step,p[1]+sign*E[1]/m*step,p[2]+sign*E[2]/m*step];P.push(p);if(Q.some(q=>q.q*sign<0&&Math.hypot(p[0]-q.p[0],p[1]-q.p[1],p[2]-q.p[2])<stopR))break;if(Math.hypot(p[0],p[1],p[2])>2.1)break}return P}
const rotX=(p,a)=>[p[0],p[1]*Math.cos(a)-p[2]*Math.sin(a),p[1]*Math.sin(a)+p[2]*Math.cos(a)];
function midArrow(K,P,m,s){if(P.length<6)return;const i=Math.floor(P.length*0.5),a=P[i-1],b=P[i+1],d=K.v.norm(K.v.sub(b,a));K.cone(K.v.sub(P[i],K.v.mul(d,s*0.5)),K.v.add(P[i],K.v.mul(d,s*0.7)),s*0.42,m,{seg:10})}

/* 0 · Electric field lines of a dipole */
D("phy|0",K=>{const Q=[{p:[-0.85,0,0],q:1},{p:[0.85,0,0],q:-1}],fl=K.glow("#ffc24b"),ar=K.mat({c:"#ffb020",s:.4});
  K.ball(Q[0].p,0.2,K.mat({c:"#e5484d",s:1,sh:40}));K.ball(Q[1].p,0.2,K.mat({c:"#3b82f6",s:1,sh:40}));K.tag([-0.85,0,0],"+q",{big:1});K.tag([0.85,0,0],"−q",{big:1});
  const angs=[0.35,0.7,1.05,1.4,1.75,2.1,2.5];for(let pl=0;pl<6;pl++){const rot=pl*TAU/6;for(const a of angs){const st=[-0.85+0.23*Math.cos(a),0.23*Math.sin(a),0];const P=fieldLine(Q,st,1,0.03,260,0.22).map(p=>rotX(p,rot));K.wire(P,0.011,fl);midArrow(K,P,ar,0.09)}}
  K.label([-1.05,0.18,0],"Lines start on +q",{c:"#ff8a8a"});K.label([1.05,0.18,0],"…and end on −q",{c:"#8ab8ff"});K.label([0,0.95,0.35],"Lines never cross");K.label([-0.55,0.32,0],"Closer lines = stronger field");K.label([0,-1.25,0],"Dipole pattern (field around + and −)");
  K.view({yaw:-0.35,pitch:0.28})});

/* 4 · Field of a solenoid */
D("phy|4",K=>{const L=1.25,R=0.42;K.cyl([-L-0.05,0,0],[L+0.05,0,0],R-0.03,K.mat({c:"#e9eef5",s:.6,a:.22,glass:1}),{seg:32,open:true});
  const coil=K.coil([-L,0,0],[L,0,0],R,13,0.032,"copper",{seg:6});K.flow(coil,{n:26,speed:0.035,r:0.026,m:K.glow("#ffe27a")});
  const fm=K.glow("#56d8ff"),am=K.mat({c:"#43c6f0",s:.4});[[0,0],[0.16,0],[-0.16,0],[0,0.16],[0,-0.16]].forEach(([y,z])=>{const P=[[-L-0.25,y,z],[L+0.25,y,z]];K.wire(P,0.012,fm);K.cone([0.05,y,z],[0.2,y,z],0.045,am,{seg:10})});
  for(let k=0;k<6;k++){const a=k*TAU/6,ctl=[[L+0.25,0.14],[L+0.85,0.55],[L+0.5,1.15],[0,1.32],[-L-0.5,1.15],[-L-0.85,0.55],[-L-0.25,0.14]];const P=K.spline(ctl.map(([x,r])=>[x,r*Math.cos(a),r*Math.sin(a)]),10);K.wire(P,0.01,fm);midArrow(K,P,am,0.1)}
  K.tag([L+0.42,0,0],"N",{big:1,c:"#ff6b6b"});K.tag([-L-0.42,0,0],"S",{big:1,c:"#6ba8ff"});
  const e1=coil[0],e2=coil[coil.length-1];K.cable([e1,[e1[0]-0.1,-0.7,e1[2]],[-0.35,-0.95,0.2],[-0.32,-0.95,0.2]],0.02,"#c0392b");K.battery([-0.32,-0.95,0.2],[0.3,-0.95,0.2],0.13,{t:"Battery"});K.cable([[0.34,-0.95,0.2],[e2[0]+0.1,-0.7,e2[2]],e2],0.02,"#1f2937");
  K.label([0.3,0.08,0],"Uniform field inside");K.label([-0.75,-0.16,0],"Field lines parallel to the axis");K.label([L+0.42,0.12,0],"N end");K.label([-L-0.42,0.12,0],"S end");K.label(coil[Math.floor(coil.length*0.42)],"Current direction (moving dots)",{c:"#ffd166"});
  K.view({yaw:-0.5,pitch:0.3})});

/* 6 · AC generator */
D("phy|6",K=>{K.box([0,-0.92,0.35],[3.0,0.08,2.2],"wood");
  K.box([-1.05,0,0],[0.42,0.95,0.9],"magN");K.box([1.05,0,0],[0.42,0.95,0.9],"magS");K.tag([-1.05,0.6,0],"N",{big:1});K.tag([1.05,0.6,0],"S",{big:1});
  K.box([-1.05,-0.6,0],[0.5,0.62,0.5],"iron");K.box([1.05,-0.6,0],[0.5,0.62,0.5],"iron");
  const fm=K.glow("#7dd3fc",0.55);for(const y of[-0.25,0,0.25])for(const z of[-0.25,0.25])K.wire([[-0.83,y,z],[0.83,y,z]],0.006,fm);
  K.spin({axis:[0,0,1],c:[0,0,0],speed:1.2},k=>{const h=0.38,l=0.42;k.pipe([[0,-h,-l],[0,h,-l],[0,h,l],[0.02,h,l+0.05]],0.03,"copper",{seg:8});k.pipe([[0,-h,l],[0,-h,-l]],0.03,"copper",{seg:8});
    k.pipe([[0,-h,l],[0,-0.06,l+0.25],[0,-0.06,0.95]],0.018,"copper",{seg:6});k.pipe([[0.02,h,l+0.05],[0,0.06,l+0.3],[0,0.06,1.25]],0.018,"copper",{seg:6});
    k.cyl([0,0,-0.7],[0,0,1.55],0.05,"steel",{seg:16});k.cyl([0,0,0.92],[0,0,1.02],0.17,"brass",{seg:28});k.cyl([0,0,1.22],[0,0,1.32],0.17,"brass",{seg:28})});
  K.box([0,-0.24,0.97],[0.1,0.16,0.08],"graphite");K.box([0,-0.24,1.27],[0.1,0.16,0.08],"graphite");K.box([0,-0.6,0.97],[0.16,0.6,0.1],"iron");K.box([0,-0.6,1.27],[0.16,0.6,0.1],"iron");
  K.cyl([0,-0.88,-0.7],[0,-0.05,-0.7],0.05,"iron");K.cyl([0,-0.88,1.5],[0,-0.05,1.5],0.05,"iron");
  K.cable([[0.06,-0.4,0.97],[0.5,-0.55,1.05],[0.95,-0.7,1.2],[1.05,-0.7,1.2]],0.016,"#c0392b");K.cable([[0.06,-0.4,1.27],[0.4,-0.5,1.45],[1.25,-0.7,1.3],[1.25,-0.7,1.25]],0.016,"#1f2937");
  K.bulb([1.15,-0.4,1.25],0.16);
  K.label([0,0.38,-0.42],"Armature coil (turns)");K.label([-1.05,0.25,0.45],"Field magnets");K.label([0,0.17,1.12],"Slip rings");K.label([0,-0.24,0.97],"Carbon brushes");K.label([0,0,-0.68],"Axle");K.label([1.15,-0.25,1.25],"Bulb glows: AC output",{c:"#ffd166"});
  K.view({yaw:-0.7,pitch:0.35})});

/* 8 · Convex lens ray diagram on an optical bench (f = 0.8, object at 2.0) */
D("phy|8",K=>{const f=0.8,u=2.0,ho=0.5,v=1/(1/f-1/u),hi=-ho*v/u;K.box([0,-0.72,0],[4.4,0.07,0.28],"alu");K.box([0,-0.8,0],[4.4,0.06,0.18],"iron");
  K.lens([0,0,0],[1,0,0],0.58,0.2);K.cyl([0,-0.69,0],[0,-0.58,0],0.04,"steel");K.box([0,-0.66,0],[0.12,0.05,0.22],"iron");
  K.wire([[-2.3,0,0],[2.3,0,0]],0.006,K.mat({c:"#9fb3c8"}),{dash:true});
  [[-2*f,"2F"],[-f,"F"],[f,"F"],[2*f,"2F"]].forEach(([x,t])=>{K.cyl([x,-0.69,0],[x,-0.06,0],0.012,"steel",{seg:8});K.ball([x,0,0],0.03,"#ffd166");K.tag([x,-0.16,0],t)});
  K.cyl([-u,-0.69,0],[-u,0,0],0.02,"steel");K.arrow([-u,0,0],[-u,ho,0],0.03,K.mat({c:"#ef4444",s:.6}),{head:0.13});
  const ray=K.glow("#ffe066"),r2=K.glow("#7ee787"),r3=K.glow("#79c0ff");
  K.wire([[-u,ho,0],[0,ho,0],[v,hi,0],[v+0.6,hi+(hi-ho)/v*0.6,0]],0.012,ray);K.wire([[-u,ho,0],[v+0.6,hi+(hi/v)*0.6,0]],0.012,r2);K.wire([[-u,ho,0],[0,hi,0],[v+0.6,hi,0]],0.012,r3);
  K.box([v,0,-0.02],[0.02,0.9,0.5],K.mat({c:"#f8fafc",s:.1,a:.28}));K.arrow([v,0,0.01],[v,hi,0.01],0.024,K.glow("#ff9f43"),{head:0.1});
  K.label([-u,ho*0.6,0],"Object");K.label([-0.6,ho,0],"Ray parallel to axis → passes through F",{c:"#ffe066"});K.label([-0.9,ho*0.55,0],"Ray through optical centre: goes straight",{c:"#7ee787"});
  K.label([v,hi,0],"Image: real, inverted, smaller (between F and 2F)",{c:"#ff9f43"});K.label([0,0.5,0],"Convex lens");K.label([1.9,0,0],"Principal axis");
  K.view({yaw:-0.3,pitch:0.22})});
/* 1 · Equipotential surfaces: spheres round a point charge, planes in a uniform field */
D("phy|1",K=>{const c=[-1.0,0,0];K.ball(c,0.13,K.mat({c:"#e5484d",s:1,sh:40}));K.tag(c,"+q",{big:1});
  const eq=K.mat({c:"#5eead4",s:1,sh:70,a:.16,glass:1}),sp=r=>{const P=[];for(let i=0;i<=18;i++){const f=i/18*Math.PI;P.push([r*Math.sin(f),-r*Math.cos(f)])}return P};
  [0.36,0.6,0.84].forEach(r=>K.lathe(sp(r),eq,{c,seg:30,a0:0.9,a1:TAU-0.2}));
  const fl=K.glow("#ffb84d"),am=K.mat({c:"#ffa94d",s:.4});for(let i=0;i<14;i++){const y=1-2*(i+0.5)/14,rr=Math.sqrt(1-y*y),t=i*2.4,d=[Math.cos(t)*rr,y,Math.sin(t)*rr];const a=K.v.add(c,K.v.mul(d,0.16)),b=K.v.add(c,K.v.mul(d,1.0));K.wire([a,b],0.009,fl);K.cone(K.v.add(c,K.v.mul(d,0.92)),K.v.add(c,K.v.mul(d,1.04)),0.03,am,{seg:8})}
  K.box([0.45,0,0],[0.06,1.3,1.1],"alu");K.box([1.95,0,0],[0.06,1.3,1.1],"alu");K.tag([0.45,0.75,0],"+");K.tag([1.95,0.75,0],"−");
  for(const y of[-0.4,0,0.4])for(const z of[-0.3,0.3]){K.wire([[0.5,y,z],[1.9,y,z]],0.008,fl);K.cone([1.15,y,z],[1.27,y,z],0.03,am,{seg:8})}
  [0.85,1.2,1.55].forEach(x=>K.box([x,0,0],[0.012,1.2,1.0],K.mat({c:"#5eead4",s:1,a:.2,glass:1})));
  K.label([-1.0,0.6,0],"Spheres round a point charge");K.label([-0.55,-0.35,0.2],"Field lines ⟂ equipotential surfaces",{c:"#ffb84d"});K.label([1.2,0.6,0.5],"Planes in a uniform field");K.label([0.45,-0.55,0.5],"Charged plates");
  K.view({yaw:-0.45,pitch:0.3})});

/* 2 · Capacitor with a dielectric slab */
D("phy|2",K=>{const pl=K.mat({c:"#cfd6de",s:1,sh:50});K.box([-0.75,0,0],[0.06,1.4,1.3],pl);K.box([0.75,0,0],[0.06,1.4,1.3],pl);
  K.cable([[-0.78,0.7,0],[-0.78,1.0,0],[-0.3,1.15,0]],0.02,"#c0392b");K.cable([[0.78,0.7,0],[0.78,1.0,0],[0.3,1.15,0]],0.02,"#1f2937");K.battery([-0.3,1.15,0],[0.26,1.15,0],0.09,{t:"Battery"});
  K.box([0,-0.18,0],[0.9,0.85,1.1],K.mat({c:"#f5b041",s:.8,sh:40,a:.45,glass:1}));
  for(let i=0;i<5;i++)for(let k=0;k<4;k++){const y=-0.5+i*0.26,z=-0.45+k*0.3;K.ball([-0.7,y,z],0.035,K.mat({c:"#ef4444",s:.8}));K.ball([0.7,y,z],0.035,K.mat({c:"#3b82f6",s:.8}))}
  for(let i=0;i<3;i++)for(let k=0;k<4;k++){const y=-0.48+i*0.3,z=-0.45+k*0.3;K.ball([-0.43,y,z],0.026,K.mat({c:"#60a5fa",s:.8}));K.ball([0.43,y,z],0.026,K.mat({c:"#f87171",s:.8}))}
  const E0=K.glow("#7dd3fc"),Ek=K.glow("#7dd3fc",0.5),am=K.mat({c:"#38bdf8",s:.4});for(const z of[-0.35,0,0.35]){K.wire([[-0.7,0.48,z],[0.7,0.48,z]],0.012,E0);K.cone([0.05,0.48,z],[0.2,0.48,z],0.045,am,{seg:8});K.wire([[-0.2,-0.15,z],[0.2,-0.15,z]],0.009,Ek);K.cone([0.15,-0.15,z],[0.25,-0.15,z],0.032,am,{seg:8})}
  K.label([-0.75,0.55,-0.6],"Plates (+Q and −Q)");K.label([0.2,-0.55,0.55],"Dielectric slab");K.label([-0.43,-0.18,0.45],"Induced surface charges",{c:"#93c5fd"});K.label([0,-0.15,0.35],"Reduced field inside: E = E₀/K");K.label([0,0.48,0.35],"Field E₀ in the air gap");
  K.view({yaw:-0.6,pitch:0.28})});

/* 3 · Wheatstone bridge on a board */
D("phy|3",K=>{K.box([0,-0.07,0],[3.0,0.08,2.4],"wood");const N={A:[-1.0,0.12,0],B:[0,0.12,-0.8],C:[1.0,0.12,0],D:[0,0.12,0.8]};
  for(const k in N){K.cyl(K.v.add(N[k],[0,-0.15,0]),N[k],0.06,"brass",{seg:16});K.tag(K.v.add(N[k],[0,0.18,0]),k,{c:"#ffd166"})}
  const arm=(a,b,t)=>{const p=K.v.lerp(N[a],N[b],0.2),q=K.v.lerp(N[a],N[b],0.8);K.cable([N[a],p],0.012,"#b87333",{sharp:1});K.cable([q,N[b]],0.012,"#b87333",{sharp:1});K.resistor(p,q,0.07,{t})};
  arm("A","B","P");arm("B","C","Q");arm("A","D","R");arm("D","C","S");
  const g=K.meter([0,0.3,0],0.42,"G",{needle:0});K.cable([N.B,[0,0.3,-0.4],g.a],0.016,"#334155");K.cable([g.b,[0.1,0.3,0.45],N.D],0.016,"#334155");
  const t=K.battery([-0.35,0.08,1.25],[0.3,0.08,1.25],0.1,{t:"Cell + key"});K.cable([N.A,[-1.0,0.12,1.0],[-0.6,0.1,1.25],[-0.35,0.08,1.25]],0.018,"#c0392b");K.cable([t,[0.6,0.1,1.25],[1.0,0.12,1.0],N.C],0.018,"#1f2937");
  K.flow([N.A,N.B,N.C],{n:5,speed:0.25,r:0.025});K.flow([N.A,N.D,N.C],{n:5,speed:0.25,r:0.025});
  K.label(K.v.lerp(N.A,N.B,0.5),"Arms P, Q, R, S (resistances)");K.label([0,0.62,0],"Galvanometer between B and D: no deflection when balanced",{c:"#ffd166"});K.label([0,0.1,1.25],"Cell (with key) across A and C");K.label(K.v.lerp(N.D,N.C,0.5),"Balanced bridge: P/Q = R/S");
  K.view({yaw:-0.25,pitch:0.6})});

/* 5 · Moving coil galvanometer */
D("phy|5",K=>{const sec=(r0,r1,a0,a1)=>{const P=[];for(let i=0;i<=12;i++){const a=a0+(a1-a0)*i/12;P.push([r1*Math.cos(a),r1*Math.sin(a)])}for(let i=12;i>=0;i--){const a=a0+(a1-a0)*i/12;P.push([r0*Math.cos(a),r0*Math.sin(a)])}return P},xz=p=>[p[0],p[2],p[1]];
  K.prism(sec(0.42,0.72,Math.PI*0.72,Math.PI*1.28),-0.32,0.32,"magN",{xf:xz});K.prism(sec(0.42,0.72,-Math.PI*0.28,Math.PI*0.28),-0.32,0.32,"magS",{xf:xz});
  K.box([-0.95,-0.62,0],[0.32,0.9,0.64],"magN");K.box([0.95,-0.62,0],[0.32,0.9,0.64],"magS");K.box([0,-1.15,0],[2.22,0.22,0.64],"iron");K.tag([-0.72,0.5,0.3],"N",{big:1});K.tag([0.72,0.5,0.3],"S",{big:1});
  K.cyl([0,0,-0.3],[0,0,0.3],0.25,K.mat({c:"#7b848f",s:.5,sh:20}),{seg:28});
  const fm=K.glow("#7dd3fc",0.7);for(let i=-2;i<=2;i++){const a=i*0.22;K.wire([[-0.42*Math.cos(a),0.42*Math.sin(a),0.31],[-0.25*Math.cos(a),0.25*Math.sin(a),0.31]],0.008,fm);K.wire([[0.25*Math.cos(a),0.25*Math.sin(a),0.31],[0.42*Math.cos(a),0.42*Math.sin(a),0.31]],0.008,fm)}
  K.spin({axis:[0,1,0],c:[0,0,0],speed:1.6,osc:0.45},k=>{const w=0.34,h=0.38;k.pipe([[-w,-h,0],[-w,h,0],[w,h,0],[w,-h,0],[-w,-h,0]],0.045,"copper",{seg:8});
    k.wire([[0,h,0],[0,1.05,0]],0.008,K.mat({c:"#e5c07b",s:.8}));k.coil([0,-h-0.02,0],[0,-0.82,0],0.05,6,0.008,"brass",{seg:5});k.wire([[0,h+0.1,0],[0,1.25,0.0],[0.0,1.3,0.55]],0.012,"#ef4444")});
  K.cyl([0,1.05,0],[0,1.18,0],0.07,"brass",{seg:14});const arc=K.arc([0,1.3,0],[1,0,0],[0,0,1],0.6,0.35,Math.PI-0.35,24);K.pipe(arc,0.025,K.mat({c:"#f1ede2",s:.1}),{seg:6});
  for(let i=0;i<=10;i++){const a=0.35+(Math.PI-0.7)*i/10;K.wire([[0.6*Math.cos(a),1.33,0.6*Math.sin(a)],[0.66*Math.cos(a),1.33,0.66*Math.sin(a)]],0.006,"#333")}
  K.label([-0.34,0.38,0],"Coil (rotates when current flows)",{c:"#e8975a"});K.label([-0.58,0.2,0.32],"Concave pole pieces: radial field");K.label([0,-0.15,0.3],"Soft iron core");K.label([0,-0.7,0],"Spring (restoring torque)");K.label([0,1.33,0.6],"Pointer and scale");
  K.view({yaw:-0.4,pitch:0.32})});

/* 7 · Step-up transformer */
D("phy|7",K=>{const L=K.mat({c:"#6b7480",s:.45,sh:20});for(let i=0;i<6;i++){const z=-0.25+i*0.1;K.box([0,0.7,z],[1.7,0.3,0.085],L);K.box([0,-0.7,z],[1.7,0.3,0.085],L);K.box([-0.7,0,z],[0.3,1.1,0.085],L);K.box([0.7,0,z],[0.3,1.1,0.085],L)}
  const p=K.coil([-0.7,-0.45,0],[-0.7,0.45,0],0.3,6,0.045,"copper",{seg:8}),s=K.coil([0.7,-0.5,0],[0.7,0.5,0],0.29,18,0.022,K.mat({c:"#d4a373",s:.9,sh:30}),{seg:6});
  K.cable([p[0],[-1.3,-0.6,0.2],[-1.6,-0.3,0.3]],0.02,"#c0392b");K.cable([p[p.length-1],[-1.3,0.6,0.2],[-1.6,0.3,0.3]],0.02,"#1f2937");K.cyl([-1.7,0,0.3],[-1.55,0,0.3],0.32,K.mat({c:"#334155",s:.4}),{seg:28});K.tag([-1.53,0,0.3],"~ AC in",{big:1});
  K.cable([s[0],[1.3,-0.6,0.2],[1.55,-0.45,0.3]],0.016,"#c0392b");K.cable([s[s.length-1],[1.3,0.6,0.2],[1.55,0.2,0.3]],0.016,"#1f2937");K.bulb([1.6,0.05,0.3],0.18);
  const loop=K.spline([[-0.7,0.7,0.36],[0,0.7,0.36],[0.7,0.7,0.36],[0.7,0,0.36],[0.7,-0.7,0.36],[0,-0.7,0.36],[-0.7,-0.7,0.36],[-0.7,0,0.36]],6,true);K.wire(loop,0.01,K.glow("#a78bfa",0.7));K.flow(loop,{n:10,speed:0.15,r:0.03,m:K.glow("#c4b5fd")});
  K.label([-0.7,0.25,0.3],"Primary coil (fewer turns)",{c:"#e8975a"});K.label([0.7,0.3,0.3],"Secondary coil (more turns)",{c:"#e0b080"});K.label([0,-0.7,0.3],"Laminated soft iron core");K.label([0,0.72,0.37],"Changing magnetic flux",{c:"#c4b5fd"});K.label([1.6,0.25,0.3],"Higher output voltage: Vs/Vp = Ns/Np",{c:"#ffd166"});
  K.view({yaw:-0.35,pitch:0.25})});

/* 9 · Compound microscope (rays inside a see-through tube) */
D("phy|9",K=>{const fo=0.25,u=-0.32,ho=0.08,v=1/(1/fo+1/u),hi=ho*v/u,ye=v+0.26,ve=-0.9,yf=ye+ve,hf=hi*(ve/(-0.26));
  K.box([0,-0.95,0.1],[1.1,0.12,0.8],K.mat({c:"#1f2937",s:.5}));K.prism([[-0.12,-0.9],[0.12,-0.9],[0.12,1.4],[0.55,1.45],[0.55,1.25],[0.28,1.2],[0.28,-0.9]],-0.6,-0.45,K.mat({c:"#2b3445",s:.5}),{xf:p=>[p[0]+0.15,p[2],p[1]]});
  K.box([0,u-0.08,0],[0.9,0.04,0.6],K.mat({c:"#30394a",s:.4}));K.box([0,u-0.05,0],[0.5,0.012,0.18],"glass");K.arrow([0,u,0],[ho,u,0],0.012,K.mat({c:"#ef4444",s:.6}),{head:0.04});
  K.cyl([0,-0.05,0],[0,ye+0.1,0],0.36,K.mat({c:"#9fb3c8",s:1,a:.1,glass:1}),{seg:32,open:true});K.torus([0,-0.05,0],0.36,0.03,"brass",{seg:32});K.torus([0,ye+0.1,0],0.36,0.03,"brass",{seg:32});
  K.lens([0,0,0],[0,1,0],0.18,0.09);K.lens([0,ye,0],[0,1,0],0.3,0.08);
  const r1=K.glow("#ffe066"),r2=K.glow("#7ee787"),xe1=ho-ye*ho/fo,xe2=-ye*ho/(-u);
  K.wire([[ho,u,0],[ho,0,0],[hi,v,0],[xe1,ye,0]],0.008,r1);K.wire([[ho,u,0],[hi,v,0],[xe2,ye,0]],0.008,r2);
  const em=(x)=>{const d=K.v.norm([x-hf,ye-yf,0]);return [x+d[0]*0.6,ye+d[1]*0.6,0]};K.wire([[xe1,ye,0],em(xe1)],0.008,r1);K.wire([[xe2,ye,0],em(xe2)],0.008,r2);
  const gh=K.mat({c:"#fca5a5",a:.5});K.wire([[xe1,ye,0],[hf,yf,0]],0.005,gh,{dash:true});K.wire([[xe2,ye,0],[hf,yf,0]],0.005,gh,{dash:true});K.arrow([0,yf,0],[hf,yf,0],0.02,K.mat({c:"#fca5a5",a:.55}),{head:0.08});
  K.arrow([0,v,0],[hi,v,0],0.014,K.glow("#ff9f43"),{head:0.05});K.ell([0,ye+0.75,0],[0.16,0.08,0.12],K.mat({c:"#f1f5f9",s:.6}));K.ball([0,ye+0.72,0.06],0.05,K.mat({c:"#1e3a8a",s:1}));
  K.label([0.18,0,0],"Objective lens (small focal length)");K.label([0.3,ye,0],"Eyepiece");K.label([hi,v,0],"Intermediate real image (inverted, enlarged)",{c:"#ff9f43"});K.label([hf*0.7,yf,0],"Final virtual image at the near point",{c:"#fca5a5"});K.label([ho,u,0],"Object on the slide");K.label([0,ye+0.75,0],"Eye");
  K.view({yaw:-0.25,pitch:0.15})});

/* 10 · Astronomical telescope on a tripod */
D("phy|10",K=>{const fo=1.6,fe=0.3,xo=-1.2,xe=xo+fo+fe,xi=xo+fo,al=0.07,yi=-fo*Math.tan(al);
  K.cyl([xo-0.1,0,0],[xi-0.05,0,0],0.34,K.mat({c:"#cbd5e1",s:1,a:.12,glass:1}),{seg:32,open:true});K.cyl([xi-0.05,0,0],[xe+0.12,0,0],0.16,K.mat({c:"#cbd5e1",s:1,a:.14,glass:1}),{seg:24,open:true});
  K.torus([xo-0.1,0,0],0.34,0.03,"brass",{n:[1,0,0],seg:32});K.torus([xe+0.12,0,0],0.16,0.02,"brass",{n:[1,0,0],seg:24});K.lens([xo,0,0],[1,0,0],0.32,0.1);K.lens([xe,0,0],[1,0,0],0.15,0.08);
  K.cyl([-0.3,-0.36,0],[-0.3,-0.55,0],0.05,"iron");K.ball([-0.3,-0.58,0],0.08,"iron");[[0.5,0],[-0.3,0.45],[-0.3,-0.45]].forEach(([x,z])=>K.cyl([-0.3,-0.6,0],[-0.3+x*1.1,-1.6,z*1.6],0.035,"alu",{seg:10}));
  const ry=K.glow("#ffe066"),eY=(h)=>{const s=(yi-h)/fo;return yi+s*fe};const be=-yi/fe;
  [-0.24,0,0.24].forEach(h=>{const y0=h+Math.tan(al)*1.0;K.wire([[xo-1.0,y0,0],[xo,h,0],[xi,yi,0],[xe,eY(h),0],[xe+0.7,eY(h)+be*0.7,0]],0.008,ry)});
  K.ball([xi,yi,0],0.025,K.glow("#ff9f43"));
  K.label([xo,0.3,0],"Objective (large focal length fₒ)");K.label([xe,0.15,0],"Eyepiece (small focal length fₑ)");K.label([xo-0.9,0.3,0],"Rays from a distant star",{c:"#ffe066"});K.label([xe+0.6,eY(0)+be*0.6,0],"Final image at infinity (parallel rays)",{c:"#ffe066"});K.label([xi,yi,0],"Image at the common focus",{c:"#ff9f43"});K.label([-0.3,-1.2,0.6],"Magnifying power m = fₒ/fₑ");
  K.view({yaw:-0.45,pitch:0.18})});

/* 11 · Young's double-slit experiment */
D("phy|11",K=>{const xs=-0.35,xsc=1.45,d=0.32,w=0.045,lam=0.036;K.box([-0.4,-0.72,0],[4.2,0.06,1.6],K.mat({c:"#1f2937",s:.3}));
  K.box([-1.75,-0.35,0],[0.4,0.7,0.4],K.mat({c:"#374151",s:.5}));K.ball([-1.53,-0.1,0],0.08,K.glow("#7CFC9A"));
  K.wire([[-1.53,-0.1,0],[xs-0.85,-0.1,0]],0.02,K.glow("#7CFC9A",0.8));K.box([xs-0.85,-0.1,0],[0.05,0.8,0.7],"iron");
  const bar=K.mat({c:"#2d3340",s:.4});K.box([xs,-0.1,-0.5-d/2],[0.05,0.9,1.0-w],bar);K.box([xs,-0.1,0.5+d/2],[0.05,0.9,1.0-w],bar);K.box([xs,-0.1,0],[0.05,0.9,d-w],bar);
  K.box([xsc,-0.1,0],[0.04,0.95,1.9],K.mat({c:"#f8fafc",s:.1}));const beta=lam*(xsc-xs)/d;
  for(let n=-4;n<=4;n++){const z=n*beta,I=Math.pow(Math.cos(0),2)*Math.exp(-n*n/14);K.box([xsc-0.025,-0.1,z],[0.01,0.86,beta*0.45],K.glow("#7CFC9A",0.25+0.75*I))}
  K.dyn((k,t)=>{for(const zs of[-d/2,d/2])for(let j=0;j<10;j++){const r=((t*0.14+j/10)%1)*1.75+0.04;if(r>xsc-xs-0.02)continue;k.wire(k.arc([xs+0.03,-0.1,zs],[1,0,0],[0,0,1],r,-1.25,1.25,26),0.006,K.glow("#7CFC9A",0.65*(1-r/1.9)))}});
  K.tag([xs,0.45,-d/2],"S₁");K.tag([xs,0.45,d/2],"S₂");
  K.label([-1.6,0.05,0],"Source (monochromatic light)");K.label([xs,-0.1,0],"Slits S₁ and S₂ (separation d)");K.label([0.55,-0.68,0.7],"Screen at distance D");K.label([xsc,0.2,beta],"Bright and dark fringes (fringe width β = λD/d)",{c:"#7CFC9A"});
  K.view({yaw:-0.75,pitch:0.42})});

/* 12 · Photoelectric set-up */
D("phy|12",K=>{const prof=[];for(let i=0;i<=8;i++){const a=-Math.PI/2+i/8*Math.PI/2;prof.push([0.42*Math.cos(a),-0.9+0.42*(1+Math.sin(a))-0.42])}prof.push([0.42,0.5]);for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;prof.push([0.42*Math.cos(a),0.5+0.42*Math.sin(a)])}
  K.lathe(prof.map(([r,y])=>[r,y]),K.mat({c:"#dff3ff",s:1.3,sh:80,a:.15,glass:1}),{axis:[1,0,0],c:[0.2,0,0],seg:30});
  K.lathe([[0.3,-0.25],[0.34,-0.12],[0.36,0],[0.34,0.12],[0.3,0.25]],K.mat({c:"#9ca3af",s:.8,sh:30}),{axis:[0,1,0],c:[-0.05,0,0],a0:Math.PI*0.7,a1:Math.PI*1.3,seg:12});
  K.cyl([0.95,-0.22,0],[0.95,0.22,0],0.03,"steel");K.box([0.95,0,0],[0.04,0.4,0.3],"steel");
  K.cyl([-1.3,1.05,0.0],[-1.0,0.75,0],0.18,K.mat({c:"#334155",s:.5}),{seg:20});K.cone([-1.02,0.77,0],[-0.3,0.05,0],0.26,K.glow("#a78bfa",0.18),{seg:20});
  K.flow([[-0.28,0.05,0],[0.94,0.0,0]],{n:6,speed:0.5,r:0.03,m:K.glow("#60a5fa")});K.flow([[-0.27,-0.12,0.05],[0.94,-0.1,0]],{n:6,speed:0.45,r:0.03,m:K.glow("#60a5fa")});
  K.cyl([-0.65,0,0],[-1.0,0,0],0.02,"steel");K.cyl([1.2,0,0],[1.5,0,0],0.02,"steel");K.box([0,-1.05,0.45],[3.4,0.06,1.0],"wood");
  const A=K.meter([0.2,-0.78,0.6],0.4,"µA",{needle:0.3}),Vm=K.meter([-0.65,-0.78,0.6],0.4,"V",{needle:-0.2});K.battery([0.75,-0.95,0.55],[1.25,-0.95,0.55],0.09,{t:"Battery"});
  K.cyl([1.05,-0.96,0.15],[1.55,-0.96,0.15],0.08,K.mat({c:"#e5e7eb",s:.3}),{seg:16});K.coil([1.06,-0.96,0.15],[1.54,-0.96,0.15],0.085,14,0.006,"copper",{seg:4});K.box([1.3,-0.82,0.15],[0.05,0.12,0.2],"brass");K.tag([1.3,-0.65,0.15],"Rheostat");
  K.cable([[-1.0,0,0],[-1.4,-0.4,0.3],[-0.85,-0.55,0.6],Vm.a],0.016,"#c0392b");K.cable([Vm.b,[-0.2,-0.45,0.6],A.a],0.016,"#334155");K.cable([A.b,[0.6,-0.55,0.6],[0.72,-0.95,0.55]],0.016,"#334155");K.cable([[1.3,-0.95,0.55],[1.6,-0.8,0.3],[1.5,0,0]],0.016,"#1f2937");
  K.label([0.2,0.42,0],"Evacuated glass tube");K.label([-0.35,0.2,0],"Emitter (photosensitive plate)");K.label([0.95,0.2,0],"Collector");K.label([-1.15,0.9,0],"Light source",{c:"#c4b5fd"});K.label([0.35,0.02,0],"Photoelectrons",{c:"#60a5fa"});K.label([0.2,-0.6,0.7],"Battery, rheostat and ammeter");
  K.view({yaw:-0.35,pitch:0.3})});

/* 13 · Hydrogen energy levels and spectral series */
D("phy|13",K=>{const YY={1:-1.2,2:0.0,3:0.5,4:0.8,5:1.02,6:1.22},Y=n=>YY[n],slab=K.mat({c:"#93c5fd",s:.8,sh:40,a:.55});
  [1,2,3,4,5,6].forEach(n=>{K.box([0,Y(n),0],[2.4,0.03,0.7],slab);K.tag([-1.55,Y(n),0.0],"n = "+n+"  ("+(-13.6/(n*n)).toFixed(n>2?2:1)+" eV)")});K.box([0,1.45,0],[2.4,0.02,0.7],K.mat({c:"#e2e8f0",s:.4,a:.5}));K.tag([-1.55,1.47,0],"n = ∞  (0 eV)");
  const arr=(x,n1,n2,c)=>{K.arrow([x,Y(n2)-0.02,0.2],[x,Y(n1)+0.03,0.2],0.018,K.glow(c),{head:0.07})};
  [2,3,4,5].forEach((n,i)=>arr(-0.95+i*0.11,1,n,"#a78bfa"));[[3,"#ff3b3b"],[4,"#3bd5ff"],[5,"#5b6bff"],[6,"#9b5bff"]].forEach(([n,c],i)=>arr(-0.05+i*0.12,2,n,c));[4,5,6].forEach((n,i)=>arr(0.75+i*0.11,3,n,"#c2410c"));
  K.ball([-2.35,-0.2,0],0.07,K.mat({c:"#ef4444",s:1}));[0.15,0.32,0.52].forEach(r=>K.torus([-2.35,-0.2,0],r,0.006,K.mat({c:"#94a3b8",a:.7}),{n:[0,0,1],seg:40,sides:4}));K.ball([-2.35+0.52,-0.2,0],0.035,K.glow("#60a5fa"));
  K.label([-0.8,-0.45,0.2],"Lyman series (UV): ends on n = 1",{c:"#c4b5fd"});K.label([0.1,0.35,0.2],"Balmer series (visible): ends on n = 2",{c:"#3bd5ff"});K.label([0.86,0.68,0.2],"Paschen series (IR): ends on n = 3",{c:"#f59e0b"});K.label([0.6,-1.0,0.35],"n = 1: ground state");K.label([-2.35,0.32,0],"Bohr orbits");
  K.caption("Real 3D model · energy levels drawn apart so you can read them (not to scale)");K.view({yaw:-0.3,pitch:0.2})});

D("phy|14",K=>{const blk=(z,wd,fwd)=>{K.box([-0.55,0,z],[1.1,0.5,0.5],K.mat({c:"#f9a8d4",s:.6,a:.5,glass:1}));K.box([0.55,0,z],[1.1,0.5,0.5],K.mat({c:"#93c5fd",s:.6,a:.5,glass:1}));K.box([0,0,z],[wd,0.52,0.52],K.mat({c:"#f8fafc",s:.4,a:.35,glass:1}));
    for(let i=0;i<14;i++){const x=-1.0+((i*0.37)%0.95),y=-0.17+((i*0.53)%0.34),zz=z-0.17+((i*0.29)%0.34);if(x>-wd/2-0.05)continue;K.torus([x,y,zz],0.03,0.009,K.mat({c:"#fff",s:.6}),{n:[0,0,1],seg:12,sides:4})}
    for(let i=0;i<14;i++){const x=1.0-((i*0.37)%0.95),y=-0.17+((i*0.41)%0.34),zz=z-0.17+((i*0.23)%0.34);if(x<wd/2+0.05)continue;K.ball([x,y,zz],0.032,K.mat({c:"#1d4ed8",s:1}))}
    for(let i=0;i<6;i++){K.ball([-wd/4,-0.18+i*0.07,z+0.12],0.022,K.mat({c:"#60a5fa",s:.4}));K.ball([wd/4,-0.18+i*0.07,z+0.12],0.022,K.mat({c:"#f87171",s:.4}))}
    const pa=[-1.12,0,z],na=[1.12,0,z],bz=z+0.75;K.cable([pa,[-1.35,-0.3,z],[-1.0,-0.7,bz],[-0.3,-0.7,bz]],0.018,fwd?"#c0392b":"#1f2937");K.battery(fwd?[-0.3,-0.7,bz]:[0.3,-0.7,bz],fwd?[0.25,-0.7,bz]:[-0.25,-0.7,bz],0.09,{t:fwd?"Forward bias":"Reverse bias"});K.cable([[0.3,-0.7,bz],[1.0,-0.7,bz],[1.35,-0.3,z],na],0.018,fwd?"#1f2937":"#c0392b")};
  blk(0,0.14,true);blk(-1.6,0.42,false);K.flow([[1.0,0.0,0.12],[-1.0,0.0,0.12]],{n:7,speed:0.25,r:0.028,m:K.glow("#60a5fa")});K.arrow([-0.6,0.42,0],[0.6,0.42,0],0.02,K.mat({c:"#facc15",s:.5}),{head:0.1});
  K.label([-0.75,0.25,0],"p-region (holes)",{c:"#f9a8d4"});K.label([0.75,0.25,0],"n-region (free electrons)",{c:"#93c5fd"});K.label([0,0.27,0.2],"Depletion layer");K.label([0,0.44,0],"Current direction (conventional)",{c:"#facc15"});K.label([0,-0.7,0.75],"Forward: p to +, n to −: current flows");K.label([0,0.27,-1.6],"Reverse: wider depletion layer, almost no current");
  K.view({yaw:-0.5,pitch:0.42})});

/* 15 · Full-wave rectifier with a centre-tap transformer */
D("phy|15",K=>{const L=K.mat({c:"#6b7480",s:.45});for(let i=0;i<4;i++){const z=-0.15+i*0.1;K.box([-1.2,0.45,z],[1.0,0.2,0.085],L);K.box([-1.2,-0.45,z],[1.0,0.2,0.085],L);K.box([-1.6,0,z],[0.2,0.7,0.085],L);K.box([-0.8,0,z],[0.2,0.7,0.085],L)}
  K.coil([-1.6,-0.3,0],[-1.6,0.3,0],0.2,8,0.025,"copper",{seg:6});const sc=K.coil([-0.8,-0.32,0],[-0.8,0.32,0],0.2,14,0.018,"copper",{seg:5});
  const T=[-0.45,0.32,0.15],B=[-0.45,-0.32,0.15],M=[-0.45,0,0.3];K.cable([sc[sc.length-1],T],0.014,"#b87333");K.cable([sc[0],B],0.014,"#b87333");K.cable([[-0.6,0,0.2],M],0.014,"#b87333");K.tag([-0.2,0.02,0.3],"centre tap");
  const diode=(a,b,t)=>{K.cyl(K.v.lerp(a,b,0.3),K.v.lerp(a,b,0.7),0.06,K.mat({c:"#111827",s:.7}),{seg:16});K.cyl(K.v.lerp(a,b,0.62),K.v.lerp(a,b,0.68),0.062,"silver",{seg:16});K.cyl(a,K.v.lerp(a,b,0.3),0.012,"steel",{seg:6});K.cyl(K.v.lerp(a,b,0.7),b,0.012,"steel",{seg:6});K.tag(K.v.add(K.v.lerp(a,b,0.5),[0,0.14,0]),t)};
  const O=[0.7,0,0.15];diode(T,[0.3,0.3,0.15],"D₁");diode(B,[0.3,-0.3,0.15],"D₂");K.cable([[0.3,0.3,0.15],[0.6,0.2,0.15],O],0.014,"#b87333");K.cable([[0.3,-0.3,0.15],[0.6,-0.2,0.15],O],0.014,"#b87333");
  K.resistor([O[0],O[1],O[2]],[0.7,-0.75,0.15],0.07,{t:"R_L"});K.cable([[0.7,-0.75,0.15],[0.2,-0.85,0.25],[-0.45,-0.6,0.3],M],0.014,"#1f2937");
  const wv=(f,x0,c)=>{const P=[];for(let i=0;i<=80;i++){const t=i/80;P.push([x0+t*1.2,0.95+0.22*f(t*4*Math.PI),0.15])}K.wire(P,0.012,K.glow(c));K.wire([[x0,0.95,0.15],[x0+1.25,0.95,0.15]],0.004,K.mat({c:"#64748b"}))};
  wv(Math.sin,-1.85,"#7dd3fc");wv(t=>Math.abs(Math.sin(t)),0.2,"#fbbf24");
  K.label([-1.2,0.45,0.2],"Centre-tap transformer");K.label([0.3,0.3,0.15],"Two diodes conduct in turn");K.label([0.7,-0.4,0.15],"Load resistor R_L");K.label([-1.25,1.17,0.15],"Input: AC",{c:"#7dd3fc"});K.label([0.8,1.17,0.15],"Output: full-wave rectified",{c:"#fbbf24"});
  K.view({yaw:-0.25,pitch:0.2})});

/* 16 · Electric dipole in a uniform field */
D("phy|16",K=>{const fl=K.glow("#7dd3fc",0.6),am=K.mat({c:"#38bdf8",s:.4});for(const y of[-0.75,0,0.75])for(const z of[-0.45,0.45]){K.wire([[-1.35,y,z],[1.35,y,z]],0.007,fl);K.cone([1.2,y,z],[1.35,y,z],0.03,am,{seg:8})}
  K.tag([1.5,0.75,0.45],"E");const th=0.7;K.spin({axis:[0,0,1],c:[0,0,0],speed:1.2,osc:0.12},k=>{const h=[0.78*Math.cos(th),0.78*Math.sin(th),0];
    k.cyl(K.v.mul(h,-1),h,0.025,K.mat({c:"#e5e7eb",s:.5}),{seg:12});k.ball(h,0.11,K.mat({c:"#e5484d",s:1}));k.ball(K.v.mul(h,-1),0.11,K.mat({c:"#3b82f6",s:1}));k.tag(h,"+q");k.tag(K.v.mul(h,-1),"−q");
    k.arrow(h,K.v.add(h,[0.55,0,0]),0.02,K.mat({c:"#f87171",s:.6}),{head:0.09});k.arrow(K.v.mul(h,-1),K.v.add(K.v.mul(h,-1),[-0.55,0,0]),0.02,K.mat({c:"#60a5fa",s:.6}),{head:0.09});
    k.arrow(K.v.add(K.v.mul(h,-0.7),[0,0,0.12]),K.v.add(K.v.mul(h,0.7),[0,0,0.12]),0.016,K.mat({c:"#c084fc",s:.6}),{head:0.08});
    k.wire(k.arc([0,0,0],[1,0,0],[0,1,0],0.3,0,th,16),0.007,K.mat({c:"#fde68a"}));k.tag([0.34*Math.cos(th/2),0.34*Math.sin(th/2),0],"θ");
    k.label(K.v.add(h,[0.5,0,0]),"Force qE",{c:"#f87171"});k.label(K.v.add(K.v.mul(h,-1),[-0.5,0,0]),"Force −qE (equal and opposite)",{c:"#60a5fa"});k.label(K.v.add(K.v.mul(h,0.45),[0,0,0.12]),"Dipole moment p (−q → +q)",{c:"#c084fc"})});
  K.wire(K.arc([0,0,0],[0,1,0],[-1,0,0],0.9,-0.3,0.4,20).map(p=>[p[0],p[1],0]),0.012,K.mat({c:"#facc15",s:.4}),{arrow:1,head:0.09});
  K.label([0,0.9,0],"Torque τ = pE sin θ turns p towards E",{c:"#facc15"});K.label([0.25,0.12,0],"Angle θ between p and E",{c:"#fde68a"});K.label([-1.2,-0.7,0.5],"Uniform field E");
  K.view({yaw:-0.2,pitch:0.25})});

/* 17 · Gauss's law: field of a long line charge */
D("phy|17",K=>{K.cyl([0,-1.45,0],[0,1.45,0],0.035,K.glow("#ff6b9a"),{seg:12});for(let i=-5;i<=5;i++)K.tag([0.0,i*0.26,0.0],"+");
  K.cyl([0,-0.6,0],[0,0.6,0],0.72,K.mat({c:"#5eead4",s:1,sh:70,a:.14,glass:1}),{seg:40,open:true});K.disc([0,0.6,0],0.72,K.mat({c:"#fde68a",s:.8,a:.18,glass:1}),{n:[0,1,0],seg:40});K.disc([0,-0.6,0],0.72,K.mat({c:"#fde68a",s:.8,a:.18,glass:1}),{n:[0,-1,0],seg:40});
  const am=K.mat({c:"#38bdf8",s:.4});for(const y of[-0.35,0,0.35])for(let k=0;k<8;k++){const a=k*TAU/8,d=[Math.cos(a),0,Math.sin(a)];K.arrow(K.v.add([0,y,0],K.v.mul(d,0.08)),K.v.add([0,y,0],K.v.mul(d,1.05)),0.012,am,{head:0.08})}
  K.wire([[0,0.6,0],[0.72,0.6,0]],0.006,K.mat({c:"#fde68a"}),{dash:true});K.tag([0.36,0.68,0],"r");K.wire([[0.85,-0.6,0],[0.85,0.6,0]],0.006,K.mat({c:"#fde68a"}),{arrow:2,head:0.05});K.tag([0.98,0,0],"l");
  K.label([0,1.2,0],"Infinite line charge (λ per metre)",{c:"#ff6b9a"});K.label([-0.72,-0.2,0],"Cylindrical Gaussian surface (radius r, length l)");K.label([0.75,0.35,0.6],"Radial field E through the curved surface",{c:"#38bdf8"});K.label([0,0.6,0.5],"No flux through the flat ends",{c:"#fde68a"});K.label([0,-1.05,0.3],"E = λ / (2πε₀r)");
  K.view({yaw:-0.5,pitch:0.32})});

/* 18 · Capacitors in series and in parallel */
D("phy|18",K=>{const cap=(c,ax,t)=>{const d=0.06,pl=K.mat({c:"#cfd6de",s:1,sh:50});const u=ax==="x"?[1,0,0]:[0,1,0];const sz=ax==="x"?[0.03,0.36,0.36]:[0.36,0.03,0.36];K.box(K.v.add(c,K.v.mul(u,-d)),sz,pl);K.box(K.v.add(c,K.v.mul(u,d)),sz,pl);K.tag(K.v.add(c,ax==="x"?[0,0.3,0]:[0.3,0,0]),t)};
  const ox=-1.25;[-0.5,0,0.5].forEach((x,i)=>cap([ox+x,0.35,0],"x","C"+["₁","₂","₃"][i]));K.cable([[ox-0.94,0.35,0],[ox-0.56,0.35,0]],0.014,"#b87333",{sharp:1});K.cable([[ox-0.44,0.35,0],[ox-0.06,0.35,0]],0.014,"#b87333",{sharp:1});K.cable([[ox+0.06,0.35,0],[ox+0.44,0.35,0]],0.014,"#b87333",{sharp:1});K.cable([[ox+0.56,0.35,0],[ox+0.94,0.35,0]],0.014,"#b87333",{sharp:1});
  K.cable([[ox-0.94,0.35,0],[ox-0.94,-0.45,0],[ox-0.3,-0.45,0]],0.014,"#c0392b",{sharp:1});K.battery([ox-0.3,-0.45,0],[ox+0.25,-0.45,0],0.08,{t:"V"});K.cable([[ox+0.3,-0.45,0],[ox+0.94,-0.45,0],[ox+0.94,0.35,0]],0.014,"#1f2937",{sharp:1});
  for(const x of[-0.5,0,0.5]){K.tag([ox+x-0.12,0.62,0],"+Q");}
  const px=1.25;[0.6,0.15,-0.3].forEach((y,i)=>{cap([px,y,0],"y","C"+["₁","₂","₃"][i]);K.cable([[px-0.6,y,0],[px-0.06,y,0]].map(p=>[p[0],p[1]-0.0,p[2]]),0.012,"#b87333",{sharp:1});});
  [0.6,0.15,-0.3].forEach(y=>{K.cable([[px,y+0.06,0],[px,y+0.06,0]],0.001,"#b87333",{sharp:1})});
  const top=[0.6,0.15,-0.3].map(y=>[px,y+0.06,0]),bot=[0.6,0.15,-0.3].map(y=>[px,y-0.06,0]);
  [0.6,0.15,-0.3].forEach(y=>{K.cable([[px,y+0.07,0],[px+0.55,y+0.07,0]],0.012,"#b87333",{sharp:1});K.cable([[px,y-0.07,0],[px-0.55,y-0.07,0]],0.012,"#b87333",{sharp:1})});
  K.cable([[px+0.55,0.67,0],[px+0.55,-0.75,0]],0.014,"#c0392b",{sharp:1});K.cable([[px-0.55,0.53,0],[px-0.55,-0.75,0]],0.014,"#1f2937",{sharp:1});K.battery([px-0.55,-0.75,0],[px+0.48,-0.75,0],0.08,{t:"V"});
  K.label([ox,0.62,0],"Series: same charge Q on each");K.label([ox,0.0,0],"Series: 1/C = 1/C₁ + 1/C₂ + 1/C₃");K.label([px+0.55,0.3,0],"Parallel: same voltage V across each");K.label([px,-0.45,0],"Parallel: C = C₁ + C₂ + C₃");
  K.view({yaw:-0.15,pitch:0.2})});

/* 19 · Cell with internal resistance, and its V–I graph */
D("phy|19",K=>{K.box([-0.9,-0.05,0],[1.0,0.9,0.75],K.mat({c:"#cbd5e1",s:.8,a:.12,glass:1}));K.battery([-1.2,-0.05,0],[-0.75,-0.05,0],0.13,{t:"emf ε"});K.resistor([-0.72,-0.05,0],[-0.45,-0.05,0],0.05,{t:"r"});
  K.cable([[-1.24,-0.05,0],[-1.6,-0.05,0],[-1.6,-0.8,0],[-1.05,-0.8,0]],0.016,"#1f2937",{sharp:1});K.resistor([-1.05,-0.8,0],[-0.45,-0.8,0],0.07,{t:"R"});const A=K.meter([-0.1,-0.75,0],0.32,"A",{needle:0.2});
  K.cable([[-0.45,-0.8,0],[-0.3,-0.65,0],A.a],0.014,"#334155");K.cable([A.b,[0.15,-0.45,0],[-0.2,-0.05,0],[-0.45,-0.05,0]],0.014,"#c0392b");const Vm=K.meter([-0.9,0.65,0],0.32,"V",{needle:-0.1});K.cable([Vm.a,[-1.45,0.6,0],[-1.45,-0.05,0]],0.012,"#1f2937");K.cable([Vm.b,[-0.35,0.6,0],[-0.35,-0.05,0]],0.012,"#c0392b");
  const G=K.graph({x:[0,5],y:[0,6],w:1.6,h:1.4,at:[0.5,-0.7,0],xl:"I",yl:"V",yt:[[5,"ε"]],axis:"steel"});G.path([[0,5],[4.6,0.4]],K.glow("#fbbf24"),0.025);G.dot(0,5,K.mat({c:"#fbbf24",s:1}),0.05);G.dashed([[2,5],[2,3.2],[0,3.2]],K.mat({c:"#94a3b8"}),0.008);
  K.label([-0.95,0.15,0],"emf ε and internal resistance r");K.label([-0.75,-0.8,0],"External resistance R");K.label([-0.9,0.8,0],"Terminal voltage V = ε − Ir");K.label(G.P(3,2.0),"Graph: V-intercept = ε, slope = −r",{c:"#fbbf24"});
  K.view({yaw:-0.25,pitch:0.15})});

/* 20 · Magnetic field of a straight wire and of a circular loop */
D("phy|20",K=>{const wx=-1.0;K.box([wx,0,0],[1.4,0.02,1.4],K.mat({c:"#f8fafc",s:.2,a:.35}));K.cyl([wx,-0.95,0],[wx,0.95,0],0.04,"copper",{seg:14});K.arrow([wx+0.12,0.35,0],[wx+0.12,0.85,0],0.015,K.mat({c:"#facc15",s:.5}),{head:0.08});K.tag([wx+0.25,0.7,0],"I");
  const fm=K.glow("#7dd3fc");[0.18,0.34,0.52].forEach((r,i)=>{const P=K.circle([wx,0.012,0],r,48);K.wire(P,0.008,fm);const k=12+i*6,a=P[k],b=P[k+1],d=K.v.norm(K.v.sub(b,a));K.cone(K.v.sub(a,K.v.mul(d,0.04)),K.v.add(a,K.v.mul(d,0.06)),0.03,K.mat({c:"#38bdf8",s:.4}),{seg:8})});
  for(let k=0;k<6;k++){const a=k*TAU/6,p=[wx+0.62*Math.cos(a),0.03,0.62*Math.sin(a)],dir=[-Math.sin(a),0,Math.cos(a)];K.cyl(p,K.v.add(p,[0,0.02,0]),0.07,K.mat({c:"#e2e8f0",s:.6}),{seg:16});K.cone(K.v.add(p,[0,0.04,0]),K.v.add(K.v.add(p,[0,0.04,0]),K.v.mul(dir,-0.06)),0.025,"#64748b",{seg:6});K.cone(K.v.add(p,[0,0.04,0]),K.v.add(K.v.add(p,[0,0.04,0]),K.v.mul(dir,0.06)),0.025,"#ef4444",{seg:6})}
  const lx=0.9,R=0.5;K.torus([lx,0,0],R,0.03,"copper",{n:[1,0,0],seg:48,sides:10});K.cable([[lx,-R,0],[lx,-0.9,0.05]],0.014,"#c0392b");K.cable([[lx,-R,0.06],[lx,-0.9,0.12]],0.014,"#1f2937");
  K.wire([[lx-0.9,0,0],[lx+0.9,0,0]],0.01,fm);K.cone([lx+0.75,0,0],[lx+0.9,0,0],0.04,K.mat({c:"#38bdf8",s:.4}),{seg:10});for(const s of[1,-1]){const c=[lx,s*R,0];[0.12,0.24].forEach(r=>K.wire(K.circle(c,r,32,{n:[0,0,1]}),0.006,K.glow("#7dd3fc",0.7)))}
  K.label([wx,-0.6,0],"Current I in the wire",{c:"#facc15"});K.label([wx+0.34,0.01,0.1],"Concentric circular field lines",{c:"#7dd3fc"});K.label([wx-0.6,0.05,-0.3],"Right-hand thumb rule: thumb along I, fingers curl with B");K.label([lx+0.5,0,0],"Loop: field along the axis at the centre",{c:"#7dd3fc"});
  K.view({yaw:-0.35,pitch:0.42})});

/* 21 · Diamagnetic, paramagnetic and ferromagnetic samples in a uniform field */
D("phy|21",K=>{const fm=K.glow("#7dd3fc",0.85),am=K.mat({c:"#38bdf8",s:.4}),S=[[-1.25,"Bismuth","#9ca3af",x0=>Math.sign(x0)*0.17],[0,"Aluminium","#d1d5db",x0=>-Math.sign(x0)*0.05],[1.25,"Iron","#4b5563",x0=>-x0*0.78]];
  for(const[cx,nm,col,bend]of S){K.ball([cx,0,0],0.22,K.mat({c:col,s:.8,sh:30}));K.tag([cx,-0.38,0],nm);
    for(let pl=0;pl<3;pl++){const a=pl*Math.PI/3;for(const x0 of[-0.42,-0.27,-0.12,0.12,0.27,0.42]){const P=[];for(let i=0;i<=40;i++){const y=-0.85+1.7*i/40,g=Math.exp(-y*y/0.07),x=x0+bend(x0)*g;P.push([cx+x*Math.cos(a),y,x*Math.sin(a)])}K.wire(P,0.006,fm);const e=P[P.length-1],q=P[P.length-3];K.cone(q,K.v.add(e,[0,0.04,0]),0.022,am,{seg:6})}}}
  K.label([-1.25,0.5,0],"Diamagnetic: lines bend away (χ small, negative)");K.label([0,0.5,0],"Paramagnetic: lines bend in slightly (χ small, positive)");K.label([1.25,0.5,0],"Ferromagnetic: lines crowd in (χ very large)");K.label([1.7,-0.7,0],"Uniform field B",{c:"#7dd3fc"});
  K.view({yaw:-0.3,pitch:0.2})});

/* 22 · Lenz's law: a magnet pushed towards a coil */
D("phy|22",K=>{const coil=K.coil([0.25,0,0],[1.05,0,0],0.33,6,0.035,"copper",{seg:7});K.cyl([0.2,0,0],[1.1,0,0],0.3,K.mat({c:"#e5e7eb",s:.3,a:.25}),{seg:28,open:true});K.flow(coil,{n:14,speed:0.06,r:0.026,m:K.glow("#ffe27a")});
  const g=K.meter([0.65,-0.85,0.75],0.5,"G",{needle:0.55});K.cable([coil[0],[0.25,-0.5,0.3],g.a],0.016,"#c0392b");K.cable([coil[coil.length-1],[1.05,-0.5,0.3],g.b],0.016,"#1f2937");K.box([0,-1.15,0.3],[3.4,0.06,1.6],"wood");
  K.dyn((k,t)=>{const f=(t*0.32)%1,x=-1.75+f*0.95;k.box([x-0.2,0,0],[0.4,0.26,0.26],"magS");k.box([x+0.2,0,0],[0.4,0.26,0.26],"magN");k.tag([x+0.22,0.22,0],"N");k.tag([x-0.22,0.22,0],"S");
    for(let j=0;j<6;j++){const a=j*TAU/6,P=k.spline([[x+0.42,0.06*Math.cos(a),0.06*Math.sin(a)],[x+0.65,0.2*Math.cos(a),0.2*Math.sin(a)],[x+0.95,0.26*Math.cos(a),0.26*Math.sin(a)]],6);k.wire(P,0.006,K.glow("#fca5a5",0.7))}
    k.arrow([x-0.1,0.33,0],[x+0.35,0.33,0],0.018,K.mat({c:"#facc15",s:.5}),{head:0.09})});
  K.tag([0.18,0.45,0],"Induced N",{c:"#ff6b6b"});
  K.label([-1.25,0.33,0],"Bar magnet moving towards the coil",{c:"#facc15"});K.label([0.22,0.3,0],"Induced N pole on the near face (repels the magnet)",{c:"#ff6b6b"});K.label([0.65,-0.6,0.95],"Galvanometer shows a deflection");K.label([0.95,0.33,0],"Induced current opposes the change",{c:"#ffe27a"});
  K.view({yaw:-0.4,pitch:0.28})});

/* 23 · Series LCR circuit and its phasor diagram */
D("phy|23",K=>{const y=-1.0;K.cyl([-1.55,y,0],[-1.35,y,0],0.2,K.mat({c:"#334155",s:.5}),{seg:24});K.tag([-1.33,y,0],"~");K.resistor([-0.95,y,0],[-0.45,y,0],0.07,{t:"R"});K.coil([-0.2,y,0],[0.35,y,0],0.1,7,0.018,"copper",{seg:5});K.tag([0.07,y+0.22,0],"L");
  K.box([0.75,y,0],[0.03,0.3,0.3],"silver");K.box([0.85,y,0],[0.03,0.3,0.3],"silver");K.tag([0.8,y+0.24,0],"C");
  K.cable([[-1.35,y,0],[-0.95,y,0]],0.014,"#b87333",{sharp:1});K.cable([[-0.45,y,0],[-0.2,y,0]],0.014,"#b87333",{sharp:1});K.cable([[0.35,y,0],[0.735,y,0]],0.014,"#b87333",{sharp:1});K.cable([[0.865,y,0],[1.2,y,0],[1.2,y-0.35,0],[-1.45,y-0.35,0],[-1.45,y-0.2,0]],0.014,"#b87333",{sharp:1});
  const O=[-0.6,0.15,0];K.spin({axis:[0,0,1],c:O,speed:0.35},k=>{const A=(d,l,c,z,h)=>k.arrow(K.v.add(O,[0,0,z]),K.v.add(O,[d[0]*l,d[1]*l,z]),h||0.025,K.mat({c,s:.6}),{head:0.11});
    A([1,0],1.45,"#f8fafc",-0.06,0.014);A([1,0],1.0,"#ef4444",0.0);A([0,1],1.05,"#22c55e",0.0);A([0,-1],0.45,"#3b82f6",0.0);A(K.v.norm([1.0,0.6,0]),Math.hypot(1.0,0.6),"#c084fc",0.06);
    k.wire(k.arc(K.v.add(O,[0,0,0.06]),[1,0,0],[0,1,0],0.42,0,Math.atan2(0.6,1.0),16),0.008,K.mat({c:"#fde68a"}));k.tag(K.v.add(O,[0.5,0.13,0.06]),"φ");
    k.wire([K.v.add(O,[1,0,0]),K.v.add(O,[1,0.6,0])],0.006,K.mat({c:"#94a3b8"}),{dash:true});
    k.label(K.v.add(O,[1.45,0,-0.06]),"Current I is the reference");k.label(K.v.add(O,[0.75,0,0]),"V_R in phase with I",{c:"#ef4444"});k.label(K.v.add(O,[0,0.9,0]),"V_L leads I by 90°",{c:"#22c55e"});k.label(K.v.add(O,[0,-0.42,0]),"V_C lags I by 90°",{c:"#3b82f6"});k.label(K.v.add(O,[0.95,0.57,0.06]),"Resultant V at phase angle φ",{c:"#c084fc"})});
  K.label([0.2,y-0.35,0],"Series LCR circuit with an AC source");K.view({yaw:-0.2,pitch:0.18})});

/* 24 · Electromagnetic wave (E and B at right angles, moving along x) */
D("phy|24",K=>{const lam=1.2,A=0.6,X0=-1.6,X1=1.6;K.arrow([X0-0.1,0,0],[X1+0.3,0,0],0.018,K.mat({c:"#e2e8f0",s:.5}),{head:0.12});K.tag([X1+0.45,0,0],"c");
  K.dyn((k,t)=>{const ph=t*2.2,Pe=[],Pb=[];for(let i=0;i<=96;i++){const x=X0+(X1-X0)*i/96,s=Math.sin(TAU*x/lam-ph);Pe.push([x,A*s,0]);Pb.push([x,0,A*s])}k.wire(Pe,0.016,K.glow("#ff5c5c"));k.wire(Pb,0.016,K.glow("#4da3ff"));
    for(let i=0;i<=32;i++){const x=X0+(X1-X0)*i/32,s=Math.sin(TAU*x/lam-ph);if(Math.abs(s)>0.08){k.wire([[x,0,0],[x,A*s,0]],0.006,K.glow("#ff8a8a",0.7));k.wire([[x,0,0],[x,0,A*s]],0.006,K.glow("#8ac4ff",0.7))}}});
  K.wire([[-0.9,0.78,0],[-0.9+lam,0.78,0]],0.008,K.mat({c:"#fde68a"}),{arrow:2,head:0.06});K.wire([[-0.9,0.7,0],[-0.9,0.86,0]],0.005,K.mat({c:"#fde68a"}));K.wire([[-0.9+lam,0.7,0],[-0.9+lam,0.86,0]],0.005,K.mat({c:"#fde68a"}));
  K.label([-1.3,0.6,0],"Electric field E (oscillating)",{c:"#ff8a8a"});K.label([-1.0,0,0.6],"Magnetic field B, perpendicular to E",{c:"#8ac4ff"});K.label([X1+0.2,0,0],"Direction of travel (speed c)");K.label([-0.3,0.78,0],"Wavelength λ",{c:"#fde68a"});
  K.view({yaw:-0.6,pitch:0.32})});

/* 25 · Refraction through a glass prism (n = 1.5) */
D("phy|25",K=>{const A=[0,0.85],B=[-0.85,-0.6],C=[0.85,-0.6],n=1.5,nrm=v=>{const l=Math.hypot(v[0],v[1]);return [v[0]/l,v[1]/l]},rot=(v,a)=>[v[0]*Math.cos(a)-v[1]*Math.sin(a),v[0]*Math.sin(a)+v[1]*Math.cos(a)],P3=(p,z)=>[p[0],p[1],z||0];
  K.prism([B,A,C],-0.45,0.45,K.mat({c:"#bfe9ff",s:1.3,sh:80,a:.2,glass:1}),{xf:p=>[p[0],p[2],p[1]]});
  const t1=nrm([A[0]-B[0],A[1]-B[1]]),n1=[-t1[1],t1[0]],P=[B[0]+(A[0]-B[0])*0.45,B[1]+(A[1]-B[1])*0.45],i=48*Math.PI/180,din=rot([-n1[0],-n1[1]],i),r1=Math.asin(Math.sin(i)/n),d1=rot([-n1[0],-n1[1]],r1);
  const t2=nrm([C[0]-A[0],C[1]-A[1]]),n2=[-t2[1],t2[0]],e2=[C[0]-A[0],C[1]-A[1]],den=d1[0]*(-e2[1])-d1[1]*(-e2[0]),sp=((A[0]-P[0])*(-e2[1])-(A[1]-P[1])*(-e2[0]))/den,Q=[P[0]+d1[0]*sp,P[1]+d1[1]*sp];
  const r2=Math.acos(d1[0]*n2[0]+d1[1]*n2[1]),e=Math.asin(Math.min(1,n*Math.sin(r2))),sg=Math.sign(n2[0]*d1[1]-n2[1]*d1[0]),dout=rot(n2,sg*e);
  const ry=K.glow("#ffe066");K.wire([P3([P[0]-din[0]*1.3,P[1]-din[1]*1.3]),P3(P),P3(Q),P3([Q[0]+dout[0]*1.3,Q[1]+dout[1]*1.3])],0.012,ry);
  K.wire([P3([P[0]+din[0]*0.05,P[1]+din[1]*0.05]),P3([P[0]+din[0]*1.6,P[1]+din[1]*1.6])],0.005,K.mat({c:"#fde68a",a:.6}),{dash:true});
  const nm=K.mat({c:"#cbd5e1"});K.wire([P3([P[0]-n1[0]*0.45,P[1]-n1[1]*0.45]),P3([P[0]+n1[0]*0.45,P[1]+n1[1]*0.45])],0.005,nm,{dash:true});K.wire([P3([Q[0]-n2[0]*0.45,Q[1]-n2[1]*0.45]),P3([Q[0]+n2[0]*0.45,Q[1]+n2[1]*0.45])],0.005,nm,{dash:true});
  const arc=(c,v1,v2,r,t)=>{const a1=Math.atan2(v1[1],v1[0]);let a2=Math.atan2(v2[1],v2[0]);while(a2-a1>Math.PI)a2-=TAU;while(a1-a2>Math.PI)a2+=TAU;K.wire(K.arc(P3(c,0.01),[1,0,0],[0,1,0],r,a1,a2,14),0.006,K.mat({c:"#fde68a"}));const am=(a1+a2)/2;K.tag([c[0]+Math.cos(am)*(r+0.1),c[1]+Math.sin(am)*(r+0.1),0.02],t)};
  arc(P,n1,[-din[0],-din[1]],0.22,"i");arc(P,[-n1[0],-n1[1]],d1,0.2,"r₁");arc(Q,[-n2[0],-n2[1]],[-d1[0],-d1[1]],0.2,"r₂");arc(Q,n2,dout,0.22,"e");arc(A,[B[0]-A[0],B[1]-A[1]],[C[0]-A[0],C[1]-A[1]],0.2,"A");
  const den2=din[0]*(-dout[1])-din[1]*(-dout[0]),s2=((Q[0]-P[0])*(-dout[1])-(Q[1]-P[1])*(-dout[0]))/den2,X=[P[0]+din[0]*s2,P[1]+din[1]*s2];arc(X,din,dout,0.3,"δ");
  K.label([A[0],A[1]+0.05,0],"Angle of prism A");K.label([P[0]-din[0]*0.8,P[1]-din[1]*0.8,0],"Angle of incidence i",{c:"#ffe066"});K.label([Q[0]+dout[0]*0.9,Q[1]+dout[1]*0.9,0],"Angle of emergence e",{c:"#ffe066"});K.label([(P[0]+Q[0])/2,(P[1]+Q[1])/2,0],"Refraction angles r₁ + r₂ = A");K.label([X[0]+0.3,X[1],0],"Angle of deviation δ",{c:"#fde68a"});
  K.view({yaw:-0.22,pitch:0.18})});

/* 26 · Single-slit diffraction */
D("phy|26",K=>{const xs=-0.3,xsc=1.35,a=0.16,I=z=>{const b=Math.PI*z/0.33;return Math.abs(b)<1e-4?1:Math.pow(Math.sin(b)/b,2)};
  const bar=K.mat({c:"#2d3340",s:.4});K.box([xs,0,-0.5-a/2],[0.05,1.0,1.0],bar);K.box([xs,0,0.5+a/2],[0.05,1.0,1.0],bar);K.box([xsc,0,0],[0.04,1.05,2.1],K.mat({c:"#f8fafc",s:.1}));
  for(let i=0;i<60;i++){const z0=-1.02+2.04*i/60,z=z0+1.02/60,v=I(z);if(v>0.01)K.box([xsc-0.025,0,z],[0.01,0.95,2.04/60],K.glow("#ffd166",Math.min(1,v*1.15)))}
  const Pi=[];for(let i=0;i<=120;i++){const z=-1.0+2*i/120;Pi.push([xsc-0.04-0.55*I(z),0.62,z])}K.wire(Pi,0.012,K.glow("#ff9f43"));K.wire([[xsc-0.04,0.62,-1],[xsc-0.04,0.62,1]],0.004,K.mat({c:"#94a3b8"}));
  K.dyn((k,t)=>{for(let j=0;j<5;j++){const x=-1.6+((t*0.25+j/5)%1)*1.25;k.poly([[x,-0.45,-0.8],[x,0.45,-0.8],[x,0.45,0.8],[x,-0.45,0.8]],K.glow("#7dd3fc",0.13))}
    for(let j=0;j<8;j++){const r=((t*0.25+j/8)%1)*1.6+0.05;if(r>xsc-xs-0.03)continue;for(const y of[-0.3,0,0.3])k.wire(k.arc([xs+0.03,y,0],[1,0,0],[0,0,1],r,-1.1,1.1,24),0.005,K.glow("#7dd3fc",0.55*(1-r/1.8)))}});
  K.label([-1.0,0.45,0.8],"Plane wavefront",{c:"#7dd3fc"});K.label([xs,0.5,0],"Slit of width a");K.label([xsc-0.02,0,0],"Central maximum (brightest and widest)",{c:"#ffd166"});K.label([xsc-0.02,-0.3,0.33],"Minima where a sin θ = nλ");K.label([xsc-0.35,0.62,0.0],"Intensity pattern on the screen",{c:"#ff9f43"});
  K.view({yaw:-0.85,pitch:0.32})});

/* 27 · Photoelectric effect graphs */
D("phy|27",K=>{const g1=K.graph({x:[-3,4],y:[0,5],w:2.1,h:1.5,at:[-2.6,-0.8,0],xl:"collector potential",yl:"photocurrent",xt:[[-2,"−V₀"]]});
  const cur=s=>V=>V<-2?NaN:s*(1-Math.exp(-(V+2)*1.25));g1.curve(cur(2.4),-2,4,K.glow("#7dd3fc"),0.022);g1.curve(cur(4.2),-2,4,K.glow("#fbbf24"),0.022);g1.dot(-2,0,K.mat({c:"#f87171",s:1}),0.05);
  const g2=K.graph({x:[0,10],y:[0,5],w:2.0,h:1.5,at:[0.6,-0.8,0],xl:"frequency ν",yl:"V₀",xt:[[4,"ν₀"]]});g2.path([[4,0],[10,4.5]],K.glow("#a3e635"),0.025);g2.dashed([[4,0],[1.5,-1.9]].map(([x,y])=>[x,Math.max(y,0)]),K.mat({c:"#94a3b8"}));
  K.label(g1.P(2.5,2.4),"Lower intensity",{c:"#7dd3fc"});K.label(g1.P(3.2,4.2),"Higher intensity: larger saturation current",{c:"#fbbf24"});K.label(g1.P(-2,0),"Same stopping potential −V₀ for both",{c:"#f87171"});K.label(g2.P(7.5,2.6),"V₀ vs ν: straight line of slope h/e",{c:"#a3e635"});K.label(g2.P(4,0),"Threshold frequency ν₀");
  K.view({yaw:-0.22,pitch:0.15})});

/* 28 · Rutherford's alpha-particle scattering */
D("phy|28",K=>{K.ball([0,0,0],0.08,K.mat({c:"#f5c542",s:1,sh:40}));K.ball([0,0,0],0.06,K.glow("#ffcf4a",0.6));K.box([0,0,0],[0.012,1.7,1.7],K.mat({c:"#e9b949",s:1,a:.16,glass:1}));
  K.box([-2.45,0,0],[0.4,0.4,0.4],K.mat({c:"#4b5563",s:.4}));K.cyl([-2.25,0,0],[-2.1,0,0],0.05,"iron",{seg:12});
  const path=b=>{let x=-2.1,y=b,vx=1,vy=0;const P=[[x,y]],dt=0.006,k=0.125;for(let i=0;i<1600;i++){const r2=x*x+y*y,r=Math.sqrt(r2),f=k/(r2*r);vx+=f*x*dt;vy+=f*y*dt;x+=vx*dt;y+=vy*dt;if(i%6===0)P.push([x,y]);if(x>2.1||r>2.4||(x<-2.15&&vx<0))break}return P};
  const al=K.glow("#ff7b7b"),BS=[[0.004,1],[0.06,1],[0.13,3],[0.25,3],[0.42,3],[0.65,3],[0.95,3]];BS.forEach(([b,np])=>{const P=path(b);for(let j=0;j<np;j++){const a=j*TAU/np;K.wire(P.map(([x,y])=>[x,y*Math.cos(a),y*Math.sin(a)]),0.008,al)}});
  K.flow(path(0.13).map(([x,y])=>[x,y,0]),{n:3,speed:0.18,r:0.03,m:K.glow("#ffb3b3")});K.flow(path(0.42).map(([x,y])=>[x,y,0]),{n:3,speed:0.16,r:0.03,m:K.glow("#ffb3b3")});
  K.wire([[-1.5,0,0],[-1.5,0.42,0]],0.006,K.mat({c:"#fde68a"}),{arrow:2,head:0.05});K.tag([-1.62,0.21,0],"b");K.wire([[0,-0.12,0],[-0.25,-0.12,0]],0.005,K.mat({c:"#fde68a"}),{arrow:2,head:0.04});
  K.label([0,0.08,0],"Gold nucleus (+Ze)",{c:"#f5c542"});K.label([-1.0,0.95,0],"α-particle paths",{c:"#ff7b7b"});K.label([-1.5,0.21,0],"Impact parameter b",{c:"#fde68a"});K.label([-0.9,0.05,0],"Large-angle scattering is rare");K.label([-0.12,-0.12,0],"Head-on: distance of closest approach r₀",{c:"#fde68a"});
  K.view({yaw:-0.45,pitch:0.35})});

/* 29 · Binding energy per nucleon */
D("phy|29",K=>{const G=K.graph({x:[0,240],y:[0,9.5],w:3.0,h:1.8,xl:"mass number A",yl:"BE per nucleon (MeV)",xt:[[56,"56"],[120,"120"],[200,"200"]],yt:[[4,"4"],[8,"8"]],grid:[40,2]});
  const pts=[[2,1.11],[3,2.57],[4,7.07],[6,5.33],[7,5.6],[9,6.46],[11,6.93],[12,7.68],[14,7.48],[16,7.98],[20,8.03],[24,8.26],[28,8.45],[32,8.49],[40,8.55],[48,8.67],[56,8.79],[62,8.79],[80,8.71],[100,8.6],[120,8.5],[140,8.39],[160,8.25],[180,8.1],[200,7.92],[220,7.75],[238,7.57]];
  G.path(pts,K.glow("#fbbf24"),0.025);G.dot(56,8.79,K.mat({c:"#ef4444",s:1}),0.055);G.dot(4,7.07,K.mat({c:"#60a5fa",s:1}),0.045);
  const box=(x0,x1,c)=>{const p0=G.P(x0,0,0),p1=G.P(x1,9.2,0);K.box([(p0[0]+p1[0])/2,(p0[1]+p1[1])/2,0],[p1[0]-p0[0],p1[1]-p0[1],0.3],K.mat({c,s:.5,a:.12,glass:1}))};box(0,56,"#22c55e");box(56,240,"#f97316");
  K.label(G.P(56,8.79),"Peak near A = 56 (iron): most stable",{c:"#ef4444"});K.label(G.P(9,6.46),"Steep rise for light nuclei");K.label(G.P(200,7.92),"Slow fall for heavy nuclei");K.label(G.P(25,3),"Fusion: light nuclei join",{c:"#4ade80"});K.label(G.P(170,3),"Fission: heavy nuclei split",{c:"#fb923c"});K.tag(G.P(4,7.9),"He-4");
  K.view({yaw:-0.25,pitch:0.12})});

/* 30 · Energy bands: conductor, semiconductor, insulator */
D("phy|30",K=>{const col=(x,top,t)=>{const vb=K.mat({c:"#3b82f6",s:.7,a:.75}),cb=K.mat({c:"#f59e0b",s:.7,a:.55});K.box([x,-0.6,0],[0.8,0.5,0.6],vb);K.box([x,top+0.25,0],[0.8,0.5,0.6],cb);
    for(let i=0;i<18;i++)K.ball([x-0.3+((i*0.37)%0.6),-0.78+((i*0.53)%0.36),-0.22+((i*0.29)%0.44)],0.03,K.mat({c:"#e0f2fe",s:1}));K.tag([x,-1.05,0],t)};
  col(-1.3,-0.45,"Conductor");col(0,-0.05,"Semiconductor");col(1.3,0.55,"Insulator");for(let i=0;i<6;i++)K.ball([-1.6+((i*0.37)%0.6),-0.3+((i*0.29)%0.3),-0.2+((i*0.41)%0.4)],0.03,K.mat({c:"#e0f2fe",s:1}));for(let i=0;i<2;i++)K.ball([-0.15+i*0.3,0.05,0.1],0.03,K.mat({c:"#e0f2fe",s:1}));
  const dim=(x,y0,y1)=>{K.wire([[x,y0,0.35],[x,y1,0.35]],0.006,K.mat({c:"#fde68a"}),{arrow:2,head:0.05});K.tag([x+0.15,(y0+y1)/2,0.35],"Eg")};dim(0.45,-0.35,-0.05);dim(1.75,-0.35,0.55);
  K.arrow([-2.0,-0.9,0],[-2.0,1.0,0],0.018,K.mat({c:"#e2e8f0",s:.4}),{head:0.1});K.tag([-2.0,1.12,0],"Energy");
  K.label([-1.3,-0.6,0.3],"Valence band",{c:"#93c5fd"});K.label([1.3,0.8,0.3],"Conduction band",{c:"#fbbf24"});K.label([-1.3,-0.35,0.3],"Conductor: bands overlap");K.label([0.45,-0.2,0.35],"Semiconductor: small gap (about 1 eV)",{c:"#fde68a"});K.label([1.75,0.1,0.35],"Insulator: large gap (more than 3 eV)",{c:"#fde68a"});
  K.view({yaw:-0.35,pitch:0.2})});

/* 31 · p–n junction diode: V–I characteristics */
D("phy|31",K=>{const G=K.graph({x:[-6,1.5],y:[-4,4.5],w:2.6,h:2.0,xl:"V",yl:"I",xt:[[0.7,"0.7 V"],[-5.2,"−V_br"]],yt:[[3,"mA"],[-2,"µA"]]});
  const f=[];for(let i=0;i<=40;i++){const V=i/40*1.05;f.push([V,V<0.55?0.02*V:Math.min(4.2,0.02+(Math.exp((V-0.55)*9)-1)*0.12)])}G.path(f,K.glow("#fbbf24"),0.024);
  G.path([[0,0],[-5.0,-0.18],[-5.15,-0.5],[-5.25,-3.8]],K.glow("#7dd3fc"),0.024);G.dot(0.7,0.31,K.mat({c:"#ef4444",s:1}),0.05);
  K.cyl([-1.6,1.35,0],[-1.0,1.35,0],0.09,K.mat({c:"#111827",s:.7}),{seg:18});K.cyl([-1.1,1.35,0],[-1.04,1.35,0],0.092,"silver",{seg:18});K.cyl([-1.95,1.35,0],[-1.6,1.35,0],0.015,"steel",{seg:6});K.cyl([-1.0,1.35,0],[-0.65,1.35,0],0.015,"steel",{seg:6});K.tag([-1.95,1.52,0],"p (+)");K.tag([-0.65,1.52,0],"n (−)");
  K.label(G.P(0.95,2.5),"Forward bias region (current in mA)",{c:"#fbbf24"});K.label(G.P(0.7,0.31),"Knee (threshold) voltage",{c:"#ef4444"});K.label(G.P(-3,-0.12),"Reverse bias region (tiny current in µA)",{c:"#7dd3fc"});K.label(G.P(-5.2,-2.5),"Breakdown voltage",{c:"#7dd3fc"});
  K.caption("Real 3D model · forward and reverse sides use different scales (mA and µA)");K.view({yaw:-0.22,pitch:0.12})});

/* 32 · Total internal reflection and an optical fibre */
D("phy|32",K=>{const cx=-1.0,R=0.78,poly=[];for(let i=0;i<=24;i++){const a=Math.PI+i/24*Math.PI;poly.push([cx+R*Math.cos(a),R*Math.sin(a)])}
  K.prism(poly,-0.22,0.22,K.mat({c:"#bfe9ff",s:1.3,sh:80,a:.2,glass:1}),{xf:p=>[p[0],p[2],p[1]]});const O=[cx,0],c=Math.asin(1/1.5);
  const ray=(ia,z,col,kind)=>{const s=[cx-R*0.95*Math.sin(ia),-R*0.95*Math.cos(ia),z];K.wire([s,[cx,0,z]],0.011,K.glow(col));
    if(kind==="out"){const r=Math.asin(Math.min(1,1.5*Math.sin(ia)));K.wire([[cx,0,z],[cx+0.8*Math.sin(r),0.8*Math.cos(r),z]],0.011,K.glow(col));K.wire([[cx,0,z],[cx+0.5*Math.sin(ia),-0.5*Math.cos(ia),z]],0.006,K.glow(col,0.35))}
    else if(kind==="graze"){K.wire([[cx,0,z],[cx+0.85,0.01,z]],0.011,K.glow(col))}else K.wire([[cx,0,z],[cx+R*0.95*Math.sin(ia),-R*0.95*Math.cos(ia),z]],0.011,K.glow(col))};
  ray(0.5,0.14,"#7ee787","out");ray(c,0,"#ffe066","graze");ray(1.0,-0.14,"#ff7b7b","tir");K.wire([[cx,-0.85,0],[cx,0.6,0]],0.005,K.mat({c:"#cbd5e1"}),{dash:true});
  const path=K.spline([[0.25,-0.55,0],[0.8,-0.5,0.1],[1.3,-0.1,0.2],[1.7,0.35,0.1],[2.3,0.45,0]],10);K.pipe(path,0.13,K.mat({c:"#e0f2fe",s:1.2,sh:70,a:.14,glass:1}),{seg:16});K.pipe(path,0.075,K.mat({c:"#67e8f9",s:1.2,sh:70,a:.3,glass:1}),{seg:14});
  const zz=[];for(let i=0;i<path.length;i+=3){const p=path[i],q=path[Math.min(path.length-1,i+1)],T=K.v.norm(K.v.sub(q,p)),N=K.v.norm(K.v.cross(T,[0,0,1]));zz.push(K.v.add(p,K.v.mul(N,(zz.length%2?1:-1)*0.055)))}K.wire(zz,0.009,K.glow("#ffe066"));K.flow(zz,{n:4,speed:0.2,r:0.022,m:K.glow("#fff3b0")});
  K.label([cx+0.55,0.55,0.14],"i < c: the ray refracts out",{c:"#7ee787"});K.label([cx+0.75,0.0,0],"i = c (critical angle): grazes the surface",{c:"#ffe066"});K.label([cx+0.5,-0.55,-0.14],"i > c: total internal reflection",{c:"#ff7b7b"});K.label(path[Math.floor(path.length*0.45)],"Core and cladding of an optical fibre");K.label(path[Math.floor(path.length*0.85)],"Light guided by repeated TIR",{c:"#ffe066"});
  K.view({yaw:-0.3,pitch:0.3})});

})();
