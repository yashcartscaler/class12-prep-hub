/* Real 3D models: Class 12 Maths (math|0 … 13), Geography (geo|0 … 4) and Psychology (psy|0 … 2) diagrams. Simplified, for learning the labels.
   The maps here show a made-up region only. */
(function(){const D=window.M3D&&M3D.def;if(!D)return;
const TAU=Math.PI*2;
const rng=seed=>{let a=seed>>>0;return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const vec=(K,a,b,c,r,o)=>K.arrow(a,b,r||0.03,K.mat({c,s:.6,sh:30}),Object.assign({head:0.14},o||{}));

/* ---------------- Maths ---------------- */
/* 0 · y = sin⁻¹x, its mirror y = sin x and the mirror line y = x */
D("math|0",K=>{const G=K.graph({x:[-1.8,1.8],y:[-1.8,1.8],w:2.4,h:2.4,xl:"x",yl:"y",xt:[[-1,"−1"],[1,"1"]],yt:[[-Math.PI/2,"−π/2"],[Math.PI/2,"π/2"]],grid:[0.5,0.5]});
  G.curve(x=>Math.asin(x),-1,1,K.glow("#fbbf24"),0.03,80);G.curve(x=>Math.abs(x)<=Math.PI/2?Math.sin(x):NaN,-Math.PI/2,Math.PI/2,K.glow("#7dd3fc",0.55),0.016,60);G.dot(-1,-Math.PI/2,K.mat({c:"#fbbf24",s:1}),0.05);G.dot(1,Math.PI/2,K.mat({c:"#fbbf24",s:1}),0.05);
  const p=G.P(-1.7,-1.7,0),q=G.P(1.7,1.7,0);K.wire([p,q],0.008,K.mat({c:"#e2e8f0"}),{dash:true});K.poly([K.v.add(p,[0,0,-0.45]),K.v.add(q,[0,0,-0.45]),K.v.add(q,[0,0,0.45]),K.v.add(p,[0,0,0.45])],K.mat({c:"#a5b4fc",s:1,a:.13,glass:1}));
  G.dashed([[-1,-1.8],[-1,1.8]],K.mat({c:"#94a3b8",a:.5}));G.dashed([[1,-1.8],[1,1.8]],K.mat({c:"#94a3b8",a:.5}));
  K.label(G.P(1,1.1),"Domain [−1, 1]");K.label(G.P(-0.6,Math.PI/2),"Range [−π/2, π/2]");K.label(G.P(1.2,1.2),"Mirror image of y = sin x in the line y = x",{c:"#a5b4fc"});K.label(G.P(0.5,Math.asin(0.5)),"y = sin⁻¹x: increasing throughout",{c:"#fbbf24"});K.label(G.P(-1.2,Math.sin(-1.2)),"y = sin x (principal part)",{c:"#7dd3fc"});
  K.view({yaw:-0.45,pitch:0.2})});

/* 1 · Types of functions as arrow diagrams */
D("math|1",K=>{const grp=(cx,dom,cod,map,title,col)=>{const A=[cx-0.45,0,0],B=[cx+0.45,0,0];K.ell(A,[0.24,0.62,0.05],K.mat({c:"#93c5fd",s:.6,a:.3,glass:1}));K.ell(B,[0.24,0.62,0.05],K.mat({c:"#fcd34d",s:.6,a:.3,glass:1}));
    const y=(i,n)=>0.4-0.8*(i+0.5)/n+0.4/n;const dp=dom.map((t,i)=>{const p=[A[0],(dom.length===1?0:0.4-0.8*i/(dom.length-1)),0.06];K.ball(p,0.05,K.mat({c:"#2563eb",s:.8}));K.tag(K.v.add(p,[-0.12,0,0]),t);return p});
    const cp=cod.map((t,i)=>{const used=map.includes(i),p=[B[0],(cod.length===1?0:0.4-0.8*i/(cod.length-1)),0.06];K.ball(p,0.05,K.mat({c:used?"#d97706":"#ef4444",s:.8}));K.tag(K.v.add(p,[0.12,0,0]),t);return p});
    map.forEach((j,i)=>{const a=dp[i],b=cp[j],m=K.v.add(K.v.lerp(a,b,0.5),[0,0.06,0.12]);K.wire(K.spline([a,m,K.v.lerp(b,m,0.12)],8),0.011,K.mat({c:col,s:.5}),{arrow:1,head:0.07})});K.tag([cx,0.82,0],title,{big:1,c:col})};
  grp(-1.8,["a","b","c"],["1","2","3","4"],[0,1,3],"One-one, not onto","#60a5fa");grp(0,["a","b","c","d"],["1","2","3"],[0,0,1,2],"Onto, not one-one","#f472b6");grp(1.8,["a","b","c"],["1","2","3"],[1,0,2],"Bijective","#4ade80");
  K.label([-1.35,0.4-0.8*2/3,0.06],"Unused element: not onto",{c:"#f87171"});K.label([0.45,0.4,0.06],"Two inputs share one output: not one-one",{c:"#f9a8d4"});K.label([2.25,0,0.06],"One-one and onto: every output used once",{c:"#86efac"});K.label([-2.25,-0.55,0],"Domain");K.label([-1.35,-0.55,0],"Codomain");
  K.view({yaw:-0.18,pitch:0.15})});

/* 2 · y = |x|: continuous but not differentiable at 0 */
D("math|2",K=>{const G=K.graph({x:[-2,2],y:[-0.5,2.2],w:2.6,h:1.8,xl:"x",yl:"y",grid:[0.5,0.5]});G.path([[-2,2],[0,0],[2,2]],K.glow("#fbbf24"),0.03);G.dot(0,0,K.mat({c:"#ef4444",s:1}),0.06);
  vec(K,G.P(-1.4,1.4,0.05),G.P(-0.9,0.9,0.05),"#7dd3fc",0.016,{head:0.08});vec(K,G.P(0.9,0.9,0.05),G.P(1.4,1.4,0.05),"#86efac",0.016,{head:0.08});G.dashed([[-1,1],[1,-1]],K.mat({c:"#7dd3fc",a:.6}));G.dashed([[-1,-1],[1,1]],K.mat({c:"#86efac",a:.6}));
  K.label(G.P(-1.6,1.6),"Left part: y = −x (slope −1)",{c:"#7dd3fc"});K.label(G.P(1.6,1.6),"Right part: y = x (slope +1)",{c:"#86efac"});K.label(G.P(0,0),"Sharp corner at x = 0: no single tangent",{c:"#f87171"});K.label(G.P(0.4,1.9),"Graph is V-shaped (continuous everywhere)");
  K.view({yaw:-0.3,pitch:0.15})});

/* 3 · Increasing, decreasing, local maximum and minimum */
D("math|3",K=>{const f=x=>(x*x*x-3*x)/2,G=K.graph({x:[-2.2,2.2],y:[-1.8,1.8],w:2.8,h:1.9,xl:"x",yl:"y",grid:[0.5,0.5]});G.curve(f,-2.1,-1,K.glow("#4ade80"),0.03,30);G.curve(f,-1,1,K.glow("#f87171"),0.03,30);G.curve(f,1,2.1,K.glow("#4ade80"),0.03,30);
  G.dot(-1,1,K.mat({c:"#fde047",s:1}),0.06);G.dot(1,-1,K.mat({c:"#60a5fa",s:1}),0.06);G.path([[-1.5,1],[-0.5,1]],K.mat({c:"#fde047"}),0.01);G.path([[0.5,-1],[1.5,-1]],K.mat({c:"#60a5fa"}),0.01);
  K.label(G.P(-1.7,f(-1.7)),"Increasing where f′(x) > 0",{c:"#4ade80"});K.label(G.P(0,0),"Decreasing where f′(x) < 0",{c:"#f87171"});K.label(G.P(-1,1),"Local maximum: f′ = 0 and f″ < 0",{c:"#fde047"});K.label(G.P(1,-1),"Local minimum: f′ = 0 and f″ > 0",{c:"#60a5fa"});
  K.view({yaw:-0.3,pitch:0.15})});

/* 4 · Related rates: a sliding ladder (moves) */
D("math|4",K=>{K.box([-0.08,0.9,0],[0.16,2.0,1.4],"concrete");K.box([1.0,-0.13,0],[2.4,0.06,1.4],K.mat({c:"#6b7280",s:.15}));const L=1.85;
  K.dyn((k,t)=>{const th=1.0+0.28*Math.sin(t*0.6),x=L*Math.cos(th),y=L*Math.sin(th),foot=[x,-0.1,0],top=[0.0,y-0.1,0];[-0.14,0.14].forEach(z=>k.cyl(K.v.add(foot,[0,0,z]),K.v.add(top,[0,0,z]),0.025,"wood",{seg:8}));
    for(let i=1;i<8;i++){const p=K.v.lerp(foot,top,i/8);k.cyl(K.v.add(p,[0,0,-0.14]),K.v.add(p,[0,0,0.14]),0.016,"wood",{seg:6})}
    k.wire([[0.0,-0.06,0.55],[x,-0.06,0.55]],0.008,K.mat({c:"#fbbf24"}),{arrow:2,head:0.06});k.tag([x/2,0.04,0.55],"x");k.wire([[0.03,-0.1,0.6],[0.03,y-0.1,0.6]],0.008,K.mat({c:"#7dd3fc"}),{arrow:2,head:0.06});k.tag([0.13,(y-0.1)/2,0.6],"y")});
  K.box([0.05,-0.05,0.55],[0.1,0.1,0.02],K.mat({c:"#e2e8f0",a:.6}));
  K.label([0.0,1.6,0.7],"Wall and ground at right angles");K.label([0.55,0.75,0],"Ladder of fixed length 5 m",{c:"#d6a756"});K.label([0.5,-0.06,0.55],"x = distance of the foot from the wall",{c:"#fbbf24"});K.label([0.03,0.5,0.6],"y = height of the top",{c:"#7dd3fc"});K.label([1.6,1.2,0],"x² + y² = 25, so x dx/dt + y dy/dt = 0");
  K.view({yaw:-0.6,pitch:0.2})});

/* 5 · Area under a curve, with one thin strip */
D("math|5",K=>{const f=x=>0.6+0.55*x-0.06*x*x,G=K.graph({x:[0,6.5],y:[0,2.5],w:2.8,h:1.6,xl:"x",yl:"y",xt:[[1,"a"],[5,"b"]],grid:[1,0.5]});G.curve(f,0,6.3,K.glow("#fbbf24"),0.028);
  G.area(f,1,5,K.mat({c:"#60a5fa",s:.6,a:.4,glass:1}),0.08);G.area(f,2.9,3.1,K.mat({c:"#f472b6",s:.7}),0.12,4);[1,5].forEach(x=>K.cyl(G.P(x,0,-0.1),G.P(x,f(x),-0.1),0.012,"steel",{seg:8}));
  K.label(G.P(5.8,f(5.8)),"Curve y = f(x)",{c:"#fbbf24"});K.label(G.P(1,f(1)/2,-0.1),"Line x = a");K.label(G.P(5,f(5)/2,-0.1),"Line x = b");K.label(G.P(3,f(3)*0.6,0.12),"Thin vertical strip of width dx",{c:"#f472b6"});K.label(G.P(2,0.4,0.08),"Area = ∫ₐᵇ f(x) dx",{c:"#93c5fd"});
  K.view({yaw:-0.35,pitch:0.2})});

/* 6 · Area enclosed by an ellipse */
D("math|6",K=>{const a=2.5,b=1.6,G=K.graph({x:[-3,3],y:[-2,2],w:2.8,h:1.9,xl:"x",yl:"y",xt:[[a,"a"]],yt:[[b,"b"]],grid:[1,1]});const P=[];for(let i=0;i<=80;i++){const t=i/80*TAU;P.push([a*Math.cos(t),b*Math.sin(t)])}G.path(P,K.glow("#fbbf24"),0.025);
  const Q=[[0,0]];for(let i=0;i<=30;i++){const t=i/30*Math.PI/2;Q.push([a*Math.cos(t),b*Math.sin(t)])}G.region(Q,K.mat({c:"#60a5fa",s:.6,a:.45,glass:1}),0.08);const yx=x=>b*Math.sqrt(1-x*x/(a*a));G.region([[1.1,0],[1.3,0],[1.3,yx(1.3)],[1.1,yx(1.1)]],K.mat({c:"#f472b6",s:.7}),0.12);
  K.label(G.P(-1.8,yx(1.8)*-1),"Ellipse x²/a² + y²/b² = 1",{c:"#fbbf24"});K.label(G.P(0.6,0.5,0.08),"Shaded quarter in the first quadrant",{c:"#93c5fd"});K.label(G.P(1.2,yx(1.2)*0.6,0.12),"Vertical strip of area y dx",{c:"#f472b6"});K.label(G.P(-1.2,-1.2),"Area = 4 × quarter = πab");
  K.view({yaw:-0.3,pitch:0.25})});

/* 7 · Addition of vectors: triangle law and parallelogram law */
D("math|7",K=>{const A=[0.9,0.25,0.3],B=[0.35,0.65,-0.35],O1=[-1.7,-0.4,0],O2=[0.4,-0.4,0];
  vec(K,O1,K.v.add(O1,A),"#60a5fa");vec(K,K.v.add(O1,A),K.v.add(O1,K.v.add(A,B)),"#4ade80");vec(K,O1,K.v.add(O1,K.v.add(A,B)),"#c084fc",0.04);
  vec(K,O2,K.v.add(O2,A),"#60a5fa");vec(K,O2,K.v.add(O2,B),"#4ade80");vec(K,O2,K.v.add(O2,K.v.add(A,B)),"#c084fc",0.04);K.wire([K.v.add(O2,A),K.v.add(O2,K.v.add(A,B))],0.008,K.mat({c:"#86efac"}),{dash:true});K.wire([K.v.add(O2,B),K.v.add(O2,K.v.add(A,B))],0.008,K.mat({c:"#93c5fd"}),{dash:true});
  K.poly([O2,K.v.add(O2,A),K.v.add(O2,K.v.add(A,B)),K.v.add(O2,B)],K.mat({c:"#c084fc",s:.4,a:.12,glass:1}));
  K.label(K.v.add(O1,K.v.mul(A,0.5)),"Triangle law: a, then b from its head",{c:"#93c5fd"});K.label(K.v.add(O2,K.v.mul(B,0.5)),"Parallelogram law: a and b from one point",{c:"#86efac"});K.label(K.v.add(O2,K.v.mul(K.v.add(A,B),0.6)),"Resultant a + b (the diagonal)",{c:"#d8b4fe"});K.label(K.v.add(O2,K.v.add(A,K.v.mul(B,0.5))),"a + b = b + a");
  K.tag(K.v.add(O1,K.v.mul(A,0.55)),"a",{c:"#60a5fa"});K.tag(K.v.add(K.v.add(O1,A),K.v.mul(B,0.5)),"b",{c:"#4ade80"});K.view({yaw:-0.3,pitch:0.25})});

/* 8 · Angle between two vectors and the projection */
D("math|8",K=>{const O=[-0.9,-0.4,0],b=[2.0,0,0],th=50*Math.PI/180,a=[1.5*Math.cos(th),1.5*Math.sin(th),0],foot=K.v.add(O,[a[0],0,0]);
  vec(K,O,K.v.add(O,b),"#4ade80",0.035);vec(K,O,K.v.add(O,a),"#60a5fa",0.035);K.wire([K.v.add(O,a),foot],0.008,K.mat({c:"#e2e8f0"}),{dash:true});K.box(K.v.add(foot,[-0.04,0.04,0]),[0.08,0.08,0.01],K.mat({c:"#e2e8f0",a:.5}));
  K.cyl(K.v.add(O,[0,0,0.05]),K.v.add(foot,[0,0,0.05]),0.03,K.glow("#fde047"),{seg:10});K.wire(K.arc(O,[1,0,0],[0,1,0],0.45,0,th,16),0.008,K.mat({c:"#fde68a"}));K.tag(K.v.add(O,[0.55*Math.cos(th/2),0.55*Math.sin(th/2),0]),"θ");
  K.tag(K.v.add(O,K.v.mul(a,1.08)),"a",{c:"#60a5fa"});K.tag(K.v.add(O,[2.15,0,0]),"b",{c:"#4ade80"});
  K.label(K.v.add(O,K.v.mul(a,0.6)),"Vectors a and b with angle θ between them");K.label(K.v.add(O,[a[0]*0.5,0,0.05]),"Projection of a on b = |a| cos θ",{c:"#fde047"});K.label(K.v.add(O,[1.6,0,0]),"a·b = |a||b| cos θ");K.label(K.v.add(O,[0.2,1.3,0]),"a·b = 0 ⇔ a ⟂ b (θ = 90°)");
  K.view({yaw:-0.25,pitch:0.3})});

/* 9 · Direction cosines of a line (math x out, y right, z up) */
D("math|9",K=>{const M=(x,y,z)=>[y,z,x],O=[0,0,0],P=M(1.5,1.8,1.3);vec(K,O,M(2.3,0,0),"#f87171",0.02);vec(K,O,M(0,2.5,0),"#4ade80",0.02);vec(K,O,M(0,0,2.0),"#60a5fa",0.02);K.tag(M(2.45,0,0),"x");K.tag(M(0,2.65,0),"y");K.tag(M(0,0,2.15),"z");
  K.cyl(O,P,0.03,K.glow("#fbbf24"),{seg:10});K.ball(P,0.06,K.mat({c:"#fbbf24",s:1}));K.tag(K.v.add(P,[0.12,0.12,0]),"P");
  const box=[[1.5,0,0],[1.5,1.8,0],[0,1.8,0],[0,1.8,1.3],[0,0,1.3],[1.5,0,1.3],[1.5,1.8,1.3]].map(p=>M(...p)),dm=K.mat({c:"#94a3b8",a:.6});[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[1,6],[3,6],[5,6]].forEach(([i,j])=>K.wire([box[i],box[j]],0.005,dm,{dash:true}));
  const ang=(ax,r,t)=>{const u=K.v.norm(ax),w=K.v.norm(P),n=K.v.norm(K.v.cross(u,w)),v=K.v.cross(n,u),an=Math.acos(K.v.dot(u,w));K.wire(K.arc(O,u,v,r,0,an,16),0.008,K.mat({c:"#fde68a"}));K.tag(K.v.add(K.v.mul(u,(r+0.12)*Math.cos(an/2)),K.v.mul(v,(r+0.12)*Math.sin(an/2))),t)};ang(M(1,0,0),0.5,"α");ang(M(0,1,0),0.62,"β");ang(M(0,0,1),0.45,"γ");
  K.label(K.v.mul(P,0.6),"Line OP from the origin",{c:"#fbbf24"});K.label(M(0.6,0.2,0.1),"Angles α, β, γ with the x, y, z axes",{c:"#fde68a"});K.label(M(0,2.2,0),"l = cos α, m = cos β, n = cos γ");K.label(P,"l² + m² + n² = 1");
  K.view({yaw:-0.75,pitch:0.3})});

/* 10 · Shortest distance between skew lines */
D("math|10",K=>{const a1=[-0.2,-0.45,0.0],b1=K.v.norm([1,0.15,0.35]),a2=[0.1,0.55,0.2],b2=K.v.norm([-0.3,0.1,1]);const w0=K.v.sub(a1,a2),A=K.v.dot(b1,b1),B=K.v.dot(b1,b2),C=K.v.dot(b2,b2),Dd=K.v.dot(b1,w0),E=K.v.dot(b2,w0),den=A*C-B*B,s=(B*E-C*Dd)/den,t=(A*E-B*Dd)/den,P=K.v.add(a1,K.v.mul(b1,s)),Q=K.v.add(a2,K.v.mul(b2,t));
  K.cyl(K.v.add(a1,K.v.mul(b1,-1.6)),K.v.add(a1,K.v.mul(b1,1.8)),0.022,K.mat({c:"#60a5fa",s:.7}),{seg:10});K.cyl(K.v.add(a2,K.v.mul(b2,-1.4)),K.v.add(a2,K.v.mul(b2,1.4)),0.022,K.mat({c:"#4ade80",s:.7}),{seg:10});
  K.cyl(P,Q,0.03,K.glow("#fbbf24"),{seg:10});K.ball(P,0.05,K.mat({c:"#fbbf24",s:1}));K.ball(Q,0.05,K.mat({c:"#fbbf24",s:1}));K.tag(K.v.add(P,[0,-0.14,0]),"P");K.tag(K.v.add(Q,[0,0.14,0]),"Q");
  K.ball(a1,0.045,K.mat({c:"#93c5fd",s:1}));K.ball(a2,0.045,K.mat({c:"#86efac",s:1}));vec(K,K.v.add(a1,K.v.mul(b1,0.9)),K.v.add(a1,K.v.mul(b1,1.5)),"#93c5fd",0.02,{head:0.09});vec(K,K.v.add(a2,K.v.mul(b2,0.7)),K.v.add(a2,K.v.mul(b2,1.25)),"#86efac",0.02,{head:0.09});
  const n=K.v.norm(K.v.sub(Q,P)),[u,v]=K.v.frame(n),pl=(c,m)=>K.poly([[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>K.v.add(c,K.v.add(K.v.mul(u,x*1.3),K.v.mul(v,y*1.3)))),m);pl(P,K.mat({c:"#60a5fa",a:.08,glass:1}));pl(Q,K.mat({c:"#4ade80",a:.08,glass:1}));
  K.label(K.v.add(a1,K.v.mul(b1,-1.2)),"Line 1 through a₁ along b₁",{c:"#93c5fd"});K.label(K.v.add(a2,K.v.mul(b2,-1.0)),"Line 2 through a₂ along b₂",{c:"#86efac"});K.label(K.v.lerp(P,Q,0.5),"Common perpendicular PQ: the shortest distance",{c:"#fbbf24"});K.label(K.v.add(a2,K.v.mul(b2,1.2)),"d = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|");
  K.view({yaw:-0.5,pitch:0.3})});

/* 11 · Linear programming: feasible region, corners, and the Z = 3x + 2y "roof" */
D("math|11",K=>{const S=0.42,P=(x,y,h)=>[(x-2)*S,(h||0),-(y-2)*S],corn=[["O",0,0],["A",4,0],["B",2,2],["C",0,3]],Z=(x,y)=>3*x+2*y,H=z=>z*0.075;
  K.arrow(P(0,0),P(6.2,0),0.015,"steel",{head:0.1});K.arrow(P(0,0),P(0,5.2),0.015,"steel",{head:0.1});K.tag(P(6.4,0),"x");K.tag(P(0,5.4),"y");
  K.prism(corn.map(([,x,y])=>[(x-2)*S,-(y-2)*S]),0,0.03,K.mat({c:"#4ade80",s:.5,a:.75}));
  K.cyl(P(0,4,0.02),P(4,0,0.02),0.014,K.mat({c:"#f87171",s:.5}),{seg:8});K.cyl(P(0,3,0.02),P(6,0,0.02),0.014,K.mat({c:"#60a5fa",s:.5}),{seg:8});
  corn.forEach(([t,x,y])=>{K.ball(P(x,y,0.03),0.04,K.mat({c:"#fde047",s:1}));K.tag(K.v.add(P(x,y,0.03),[-0.1,0.06,0.1]),t);K.cyl(P(x,y,0.03),P(x,y,H(Z(x,y))),0.01,K.mat({c:"#e2e8f0",a:.7}),{seg:6});K.tag(P(x,y,H(Z(x,y))+0.08),"Z = "+Z(x,y))});
  K.poly(corn.map(([,x,y])=>P(x,y,H(Z(x,y)))),K.mat({c:"#c084fc",s:.8,a:.35,glass:1}));K.ball(P(4,0,H(12)),0.06,K.glow("#fbbf24"));
  K.label(P(1.5,2.5,0.02),"Constraint lines x + y = 4 and x + 2y = 6",{c:"#93c5fd"});K.label(P(1,1,0.03),"Feasible region (shaded)",{c:"#4ade80"});K.label(P(2,2,0.03),"Corner points O, A, B, C",{c:"#fde047"});K.label(P(4,0,H(12)),"Maximum of Z at a corner point (A)",{c:"#fbbf24"});K.label(P(1.2,1.5,H(Z(1.2,1.5))),"Height shows Z = 3x + 2y",{c:"#d8b4fe"});
  K.view({yaw:-0.35,pitch:0.5})});

/* 12 · Probability tree for Bayes' theorem */
D("math|12",K=>{const R=[0,0.9,0],E1=[-0.85,0.1,0.25],E2=[0.85,0.1,-0.25],L=[[-1.3,-0.75,0.5],[-0.45,-0.75,0.0],[0.45,-0.75,0.0],[1.3,-0.75,-0.5]],br=(a,b,c)=>K.pipe([a,b],0.03,K.mat({c,s:.5}),{seg:10}),node=(p,c,r)=>K.ball(p,r||0.09,K.mat({c,s:.9}));
  br(R,E1,"#a78bfa");br(R,E2,"#a78bfa");br(E1,L[0],"#94a3b8");br(E1,L[1],"#94a3b8");br(E2,L[2],"#94a3b8");br(E2,L[3],"#94a3b8");node(R,"#e2e8f0",0.1);node(E1,"#60a5fa");node(E2,"#f472b6");
  node(L[0],"#fbbf24");node(L[2],"#fbbf24");node(L[1],"#475569");node(L[3],"#475569");K.ball(L[0],0.13,K.glow("#fbbf24",0.35));K.ball(L[2],0.13,K.glow("#fbbf24",0.35));
  K.tag(K.v.add(E1,[0,0.18,0]),"E₁");K.tag(K.v.add(E2,[0,0.18,0]),"E₂");["A","A′","A","A′"].forEach((t,i)=>K.tag(K.v.add(L[i],[0,-0.18,0]),t));
  K.tag(K.v.lerp(R,E1,0.5),"0.6");K.tag(K.v.lerp(R,E2,0.5),"0.4");K.tag(K.v.lerp(E1,L[0],0.5),"0.3");K.tag(K.v.lerp(E1,L[1],0.5),"0.7");K.tag(K.v.lerp(E2,L[2],0.5),"0.8");K.tag(K.v.lerp(E2,L[3],0.5),"0.2");
  K.label(K.v.lerp(R,E1,0.35),"Two causes E₁, E₂ with their probabilities",{c:"#c4b5fd"});K.label(K.v.lerp(E2,L[2],0.4),"Conditional probabilities of the event A");K.label(L[0],"Multiply along a branch: 0.6 × 0.3 = 0.18",{c:"#fbbf24"});K.label(L[2],"P(A) = 0.18 + 0.32 = 0.50",{c:"#fbbf24"});K.label([0,-1.1,0],"Bayes: P(E₁|A) = P(E₁)P(A|E₁)/P(A) = 0.18/0.50 = 0.36");
  K.view({yaw:-0.2,pitch:0.15})});

/* 13 · Area of a triangle using a determinant */
D("math|13",K=>{const G=K.graph({x:[0,6],y:[0,6],w:2.2,h:2.2,xl:"x",yl:"y",grid:[1,1],xt:[[1,"1"],[3,"3"],[5,"5"]],yt:[[1,"1"],[2,"2"],[5,"5"]]});const T=[[1,1],[5,2],[3,5]];G.region(T,K.mat({c:"#60a5fa",s:.6,a:.5,glass:1}),0.07);
  T.forEach(([x,y],i)=>{G.dot(x,y,K.mat({c:"#fbbf24",s:1}),0.06);K.tag(K.v.add(G.P(x,y),[0.1,0.12,0.1]),["A(1, 1)","B(5, 2)","C(3, 5)"][i])});
  const col=[[0.5,4.5],[2.5,5.5],[4.5,6.5]].map(([x,y])=>[x,y*0.8]);col.forEach(([x,y])=>G.dot(x,y,K.mat({c:"#94a3b8",s:.8}),0.04));G.dashed([[0.2,0.4*0.8*1.0+3.36],[4.8,5.2]],K.mat({c:"#94a3b8",a:.6}));
  K.label(G.P(3,5),"Vertices A(1, 1), B(5, 2), C(3, 5)",{c:"#fbbf24"});K.label(G.P(3,2.7,0.07),"Area = ½ |det| = ½ |1(2−5) + 5(5−1) + 3(1−2)| = 7",{c:"#93c5fd"});K.label(G.P(2.5,4.4),"Zero area ⇔ the points are collinear",{c:"#cbd5e1"});
  K.view({yaw:-0.3,pitch:0.25})});

/* ---------------- Geography (made-up region, no real map) ---------------- */
/* 0 · Demographic transition model */
D("geo|0",K=>{const G=K.graph({x:[0,4],y:[0,50],w:3.0,h:1.7,xl:"time",yl:"rate per 1000",grid:[1,10]});const st=["#64748b","#3b82f6","#22c55e","#a855f7"];
  for(let i=0;i<4;i++){const a=G.P(i,0,0),b=G.P(i+1,50,0);K.box([(a[0]+b[0])/2,(a[1]+b[1])/2,-0.25],[b[0]-a[0]-0.02,b[1]-a[1],0.04],K.mat({c:st[i],s:.3,a:.14,glass:1}));K.tag(G.P(i+0.5,47,-0.2),"Stage "+(i+1),{c:st[i]})}
  const br=x=>x<1.6?40:x<3?40-28*(x-1.6)/1.4:12,dr=x=>x<0.9?38:x<2.2?38-27*(x-0.9)/1.3:x<3?11:10;G.curve(br,0,4,K.glow("#f87171"),0.026,80);G.curve(dr,0,4,K.glow("#60a5fa"),0.026,80);
  const pop=x=>6+34/(1+Math.exp(-(x-2.2)*2.2));G.area(pop,0,4,K.mat({c:"#fbbf24",s:.5,a:.22,glass:1}),0.04);G.curve(pop,0,4,K.mat({c:"#fbbf24",s:.6}),0.014,60,-0.12);
  K.label(G.P(0.5,39),"Stage 1: high birth rate and high death rate");K.label(G.P(1.4,30),"Stage 2: death rate falls, birth rate stays high",{c:"#60a5fa"});K.label(G.P(3.5,11),"Stages 3–4: low birth rate and low death rate");K.label(G.P(2.4,br(2.4)),"Birth rate",{c:"#f87171"});K.label(G.P(1.6,dr(1.6)),"Death rate",{c:"#60a5fa"});K.label(G.P(3.2,pop(3.2),-0.12),"Total population keeps rising, then levels off",{c:"#fbbf24"});
  K.view({yaw:-0.3,pitch:0.18})});

/* 1 · Types of rural settlements (four little terrain models) */
D("geo|1",K=>{const r=rng(31),house=(p,c)=>{K.box(K.v.add(p,[0,0.04,0]),[0.08,0.08,0.08],K.mat({c:c||"#f5f5f4",s:.2}));K.cone(K.v.add(p,[0,0.08,0]),K.v.add(p,[0,0.14,0]),0.075,K.mat({c:"#b45309",s:.2}),{seg:4})},tree=p=>{K.cyl(p,K.v.add(p,[0,0.05,0]),0.01,"darkwood",{seg:5});K.cone(K.v.add(p,[0,0.04,0]),K.v.add(p,[0,0.15,0]),0.045,K.mat({c:"#166534",s:.1}),{seg:7})};
  const tile=(cx,cz,t)=>{K.box([cx,-0.03,cz],[1.3,0.06,1.0],K.mat({c:"#65a30d",s:.08}));for(let i=0;i<4;i++)K.box([cx-0.45+((i*0.37)%0.9),0.002,cz-0.3+((i*0.53)%0.6)],[0.32,0.004,0.22],K.mat({c:i%2?"#facc15":"#a3e635",s:.05}));for(let i=0;i<5;i++)tree([cx-0.6+r()*1.2,0,cz-0.45+r()*0.9]);K.tag([cx,0.0,cz+0.62],t,{big:1});return [cx,cz]};
  let [x,z]=tile(-0.75,-0.6,"Clustered");for(let i=0;i<5;i++)for(let j=0;j<4;j++)house([x-0.24+i*0.12,0,z-0.18+j*0.12]);
  [x,z]=tile(0.75,-0.6,"Semi-clustered");for(let i=0;i<9;i++)house([x-0.15+(i%3)*0.12,0,z-0.12+Math.floor(i/3)*0.12]);[[0.35,0.2],[0.42,-0.25],[-0.42,0.28],[-0.38,-0.3]].forEach(([dx,dz])=>house([x+dx,0,z+dz],"#e7e5e4"));
  [x,z]=tile(-0.75,0.75,"Hamleted");[[-0.35,-0.2],[0.3,-0.25],[-0.25,0.25],[0.35,0.22]].forEach(([dx,dz])=>{for(let k=0;k<3;k++)house([x+dx+(k%2)*0.1,0,z+dz+Math.floor(k/2)*0.1])});
  [x,z]=tile(0.75,0.75,"Dispersed");for(let i=0;i<8;i++)house([x-0.55+r()*1.1,0,z-0.4+r()*0.8]);
  K.label([-0.75,0.15,-0.6],"Clustered: compact (nucleated) village");K.label([0.75,0.15,-0.6],"Semi-clustered (fragmented)");K.label([-0.75,0.15,0.75],"Hamleted: separate units (panna, para, palli, nagla, dhani)");K.label([0.75,0.15,0.75],"Dispersed: isolated huts or farmhouses");
  K.view({yaw:-0.25,pitch:0.6})});

/* 2 · Thematic maps: dot, choropleth and isopleth (made-up region) */
D("geo|2",K=>{const blob=(cx,s)=>{const P=[];for(let i=0;i<24;i++){const a=i/24*TAU,rr=s*(1+0.18*Math.sin(a*3)+0.1*Math.cos(a*5));P.push([cx+rr*Math.cos(a),-rr*0.8*Math.sin(a)])}return P};
  K.prism(blob(-1.6,0.6),-0.04,0.0,K.mat({c:"#e7d8b4",s:.1}));const r=rng(22);for(let i=0;i<70;i++){const c=i<40?[-1.75,0.1]:i<55?[-1.4,-0.25]:[-1.6,0.2],a=r()*TAU,d=r()*0.2;K.ball([c[0]+d*Math.cos(a),0.02,c[1]+d*Math.sin(a)],0.018,K.mat({c:"#b91c1c",s:.4}))}
  const cut=[[0,0.62,0.15],[0.62,0.15,0.62],[0.15,0.62,-0.4]];const shades=["#fde68a","#fbbf24","#f59e0b","#d97706","#92400e"],vals=[0.08,0.3,0.18,0.42,0.12];const C=[0,0];const B=blob(0,0.6);
  for(let k=0;k<5;k++){const a0=k*TAU/5,a1=(k+1)*TAU/5,P=[[0,0]];for(let i=0;i<=6;i++){const a=a0+(a1-a0)*i/6,idx=Math.round(a/TAU*24)%24;P.push(B[idx])}K.prism(P,0.0,vals[k],K.mat({c:shades[[0,2,1,4,3][k]],s:.3}))}
  [0.6,0.45,0.3,0.15].forEach((s,i)=>K.prism(blob(1.6,s).map(([x,z])=>[1.6+(x-1.6),z+(0.6-s)*0.15]),i*0.06,i*0.06+0.06,K.mat({c:["#bbf7d0","#86efac","#4ade80","#16a34a"][i],s:.2})));[0.6,0.45,0.3,0.15].forEach((s,i)=>{const P=blob(1.6,s).map(([x,z])=>[x,i*0.06+0.061,z+(0.6-s)*0.15]);P.push(P[0]);K.wire(P,0.006,K.mat({c:"#14532d"}))});
  K.tag([-1.6,0,0.75],"Dot map",{big:1});K.tag([0,0,0.75],"Choropleth",{big:1});K.tag([1.6,0,0.75],"Isopleth",{big:1});
  K.label([-1.75,0.03,0.1],"Dot map: each dot = a fixed number",{c:"#fca5a5"});K.label([0.25,0.42,0.1],"Choropleth: areas shaded by value (darker = higher)",{c:"#fbbf24"});K.label([1.6,0.25,0.05],"Isopleth: lines join places of equal value",{c:"#86efac"});
  K.caption("Real 3D model · a made-up region (not a real map)");K.view({yaw:-0.2,pitch:0.6})});

/* 3 · Spatial data formats: raster and vector */
D("geo|3",K=>{const cls=["#38bdf8","#16a34a","#facc15","#9ca3af"],r=rng(3);const ox=-1.55;for(let i=0;i<10;i++)for(let j=0;j<10;j++){const x=i/9,z=j/9,v=(Math.sin(x*4)+Math.cos(z*3.5)+r()*0.6),c=x<0.18?0:v>1.2?3:v>0.4?2:1;K.box([ox+i*0.13,0.03+c*0.012,-0.6+j*0.13],[0.12,0.06+c*0.024,0.12],K.mat({c:cls[c],s:.2}))}
  const vx=0.85;K.box([vx,-0.02,0],[1.4,0.04,1.4],K.mat({c:"#e7e5e4",s:.1}));K.prism([[vx-0.6,-0.6],[vx-0.1,-0.55],[vx-0.05,-0.1],[vx-0.55,0.0]],0.0,0.03,K.mat({c:"#facc15",s:.2}));K.prism([[vx+0.15,0.1],[vx+0.6,0.15],[vx+0.55,0.6],[vx+0.1,0.55]],0.0,0.03,K.mat({c:"#16a34a",s:.2}));
  K.pipe(K.spline([[vx-0.7,0.02,0.4],[vx-0.2,0.02,0.2],[vx+0.2,0.02,-0.2],[vx+0.7,0.02,-0.35]],8),0.025,K.mat({c:"#374151",s:.4}),{seg:6});K.pipe(K.spline([[vx-0.7,0.02,-0.2],[vx-0.3,0.02,-0.3],[vx+0.1,0.02,-0.55],[vx+0.7,0.02,-0.65]],8),0.025,K.mat({c:"#38bdf8",s:.6}),{seg:6});
  [[vx-0.3,0.35],[vx+0.4,-0.05],[vx-0.6,-0.35]].forEach(([x,z])=>{K.cyl([x,0,z],[x,0.12,z],0.02,"steel",{seg:8});K.ball([x,0.14,z],0.035,K.mat({c:"#2563eb",s:.8}))});
  K.tag([ox+0.6,0,0.75],"Raster",{big:1});K.tag([vx,0,0.85],"Vector",{big:1});
  K.label([ox+0.3,0.1,-0.3],"Raster: area divided into a grid of cells");K.label([ox+0.95,0.1,0.3],"Each cell (pixel) holds one value");K.label([vx+0.4,0.15,-0.05],"Vector: points (such as wells)",{c:"#93c5fd"});K.label([vx+0.2,0.04,-0.2],"Vector: lines (roads, rivers)");K.label([vx+0.35,0.03,0.35],"Vector: polygons (fields, forests)",{c:"#4ade80"});
  K.view({yaw:-0.2,pitch:0.55})});

/* 4 · GIS: overlay of layers and buffers */
D("geo|4",K=>{const lay=(y,c,t)=>{K.box([0,y,0],[1.6,0.012,1.2],K.mat({c,s:.4,a:.22,glass:1}));K.tag([-0.95,y,0.6],t)};
  lay(0.9,"#94a3b8","Roads");K.pipe(K.spline([[-0.75,0.91,0.35],[-0.2,0.91,0.1],[0.3,0.91,-0.1],[0.75,0.91,-0.4]],8),0.02,K.mat({c:"#374151",s:.4}),{seg:6});K.pipe(K.spline([[-0.75,0.905,0.35],[-0.2,0.905,0.1],[0.3,0.905,-0.1],[0.75,0.905,-0.4]],8),0.13,K.mat({c:"#f472b6",s:.3,a:.22,glass:1}),{seg:10});
  lay(0.45,"#bbf7d0","Land use");K.prism([[-0.75,-0.55],[0.0,-0.5],[0.05,0.0],[-0.7,0.1]],0.456,0.47,K.mat({c:"#16a34a",s:.2,a:.8}));K.prism([[0.1,0.05],[0.75,0.1],[0.7,0.55],[0.15,0.5]],0.456,0.47,K.mat({c:"#facc15",s:.2,a:.8}));
  lay(0.0,"#bae6fd","Wells");[[0.4,0.3],[-0.4,-0.2],[0.2,-0.35]].forEach(([x,z])=>{K.cyl([x,0.006,z],[x,0.08,z],0.02,"steel",{seg:8});K.ball([x,0.1,z],0.035,K.mat({c:"#2563eb",s:.8}))});K.disc([0.4,0.01,0.3],0.22,K.mat({c:"#f472b6",s:.3,a:.25,glass:1}),{n:[0,1,0],seg:28});
  [[-0.8,-0.6],[0.8,-0.6],[0.8,0.6],[-0.8,0.6]].forEach(([x,z])=>K.wire([[x,0.9,z],[x,-0.45,z]],0.004,K.mat({c:"#cbd5e1",a:.6}),{dash:true}));
  K.box([0,-0.45,0],[1.6,0.02,1.2],K.mat({c:"#1e293b",s:.3}));K.prism([[-0.75,-0.55],[0.0,-0.5],[0.05,0.0],[-0.7,0.1]],-0.44,-0.43,K.mat({c:"#16a34a",s:.2}));K.prism([[0.1,0.05],[0.75,0.1],[0.7,0.55],[0.15,0.5]],-0.44,-0.43,K.mat({c:"#facc15",s:.2}));K.pipe(K.spline([[-0.75,-0.42,0.35],[-0.2,-0.42,0.1],[0.3,-0.42,-0.1],[0.75,-0.42,-0.4]],8),0.02,K.mat({c:"#374151"}),{seg:6});[[0.4,0.3],[-0.4,-0.2],[0.2,-0.35]].forEach(([x,z])=>K.ball([x,-0.4,z],0.035,K.mat({c:"#2563eb",s:.8})));K.tag([-0.95,-0.45,0.6],"Overlay result");
  K.label([0.8,0.9,0.3],"Map layers (themes) for the same area");K.label([0,-0.42,0],"Overlay: layers put together to find relationships");K.label([-0.2,0.905,0.1],"Buffer around a line (such as 1 km of a road)",{c:"#f9a8d4"});K.label([0.4,0.01,0.3],"Buffer around a point (such as a well)",{c:"#f9a8d4"});
  K.view({yaw:-0.45,pitch:0.32})});

/* ---------------- Psychology ---------------- */
/* 0 · Normal distribution of IQ scores (a 3D bell) */
D("psy|0",K=>{const G=K.graph({x:[40,160],y:[0,0.032],w:3.0,h:1.6,xl:"IQ",yl:"",xt:[[70,"70"],[90,"90"],[100,"100"],[110,"110"],[130,"130"]]});const f=x=>Math.exp(-0.5*((x-100)/15)**2)/(15*Math.sqrt(TAU));
  [[40,70,"#ef4444"],[70,90,"#f97316"],[90,110,"#22c55e"],[110,130,"#3b82f6"],[130,160,"#a855f7"]].forEach(([a,b,c])=>G.area(f,a,b,K.mat({c,s:.5}),0.18,24));G.curve(f,40,160,K.mat({c:"#f8fafc",s:.6}),0.012,80,0.19);
  K.cyl(G.P(100,0,0.22),G.P(100,0.029,0.22),0.012,K.glow("#fde047"),{seg:8});
  K.label(G.P(118,f(118),0.19),"Bell-shaped (normal) curve");K.label(G.P(100,0.029,0.22),"Mean IQ = 100",{c:"#fde047"});K.label(G.P(100,0.012,0.18),"Average range: IQ 90–109 (about 50%)",{c:"#4ade80"});K.label(G.P(62,0.001,0.18),"Below 70: intellectual disability (about 2%)",{c:"#f87171"});K.label(G.P(138,0.001,0.18),"Above 130: gifted (about 2%)",{c:"#c084fc"});
  K.view({yaw:-0.3,pitch:0.25})});

/* 1 · General Adaptation Syndrome */
D("psy|1",K=>{const G=K.graph({x:[0,10],y:[0,5],w:3.0,h:1.7,xl:"time",yl:"resistance to stress",grid:[1,1]});const st=[[0.8,2.6,"#ef4444"],[2.6,6.6,"#f59e0b"],[6.6,10,"#64748b"]];
  st.forEach(([a,b,c])=>{const p=G.P(a,0,0),q=G.P(b,5,0);K.box([(p[0]+q[0])/2,(p[1]+q[1])/2,-0.22],[q[0]-p[0]-0.02,q[1]-p[1],0.04],K.mat({c,s:.3,a:.14,glass:1}))});
  const nl=G.P(0,2,0),nr=G.P(10,2,0);K.box(K.v.lerp(nl,nr,0.5),[nr[0]-nl[0],0.012,0.5],K.mat({c:"#e2e8f0",s:.4,a:.25,glass:1}));
  const pts=[[0,2],[0.8,2],[1.2,1.2],[1.7,1.0],[2.3,2.4],[3.2,3.6],[5,3.8],[6.6,3.6],[7.6,2.4],[8.6,1.0],[9.8,0.5]];G.path(pts,K.glow("#fbbf24"),0.028,0,{});K.arrow(G.P(0.8,4.6,0),G.P(0.8,2.2,0),0.015,K.mat({c:"#f87171",s:.5}),{head:0.09});
  K.label(G.P(0.8,4.0),"Stressor appears",{c:"#f87171"});K.label(G.P(1.5,1.0),"Alarm reaction: shock, then the body mobilises",{c:"#fca5a5"});K.label(G.P(4.5,3.75),"Stage of resistance: coping",{c:"#fbbf24"});K.label(G.P(8.6,1.0),"Stage of exhaustion: resources used up",{c:"#cbd5e1"});K.label(G.P(9.5,2),"Normal level of resistance");
  K.view({yaw:-0.3,pitch:0.15})});

/* 2 · Maslow's hierarchy of needs (a stepped pyramid) */
D("psy|2",K=>{const T=[["Physiological needs (food, water, sleep)","#ef4444"],["Safety needs (security, protection)","#f97316"],["Belongingness and love needs","#eab308"],["Esteem needs (respect, recognition)","#22c55e"],["Self-actualisation (reaching your potential)","#3b82f6"]];
  T.forEach(([t,c],i)=>{const y0=-0.8+i*0.34,r0=1.1-i*0.21,r1=r0-0.19;K.cyl([0,y0,0],[0,y0+0.32,0],r0,K.mat({c,s:.5,sh:24}),{seg:4,r2:r1});K.label([r0*0.55,y0+0.16,r0*0.55],t,{c})});
  K.view({yaw:-0.4,pitch:0.25})});
})();
