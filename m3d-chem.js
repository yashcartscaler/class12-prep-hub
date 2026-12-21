/* Real 3D models: Class 12 Chemistry diagrams (chem|0 … chem|19). Simplified, for learning the labels. */
(function(){const D=window.M3D&&M3D.def;if(!D)return;
const TAU=Math.PI*2;

/* ball-and-stick helpers (CPK colours) */
const EL={C:["#3a4148",0.15],H:["#f1f5f9",0.09],O:["#e23b3b",0.14],N:["#3b6fe2",0.145],Cl:["#3fd16b",0.18],Br:["#a2392d",0.2],Pt:["#cfd4dc",0.23],M:["#a78bfa",0.2],L:["#4ade80",0.14]};
const atom=(K,p,e,o)=>{const d=EL[e]||EL.C;K.ball(p,(o&&o.r)||d[1],K.mat({c:(o&&o.c)||d[0],s:.9,sh:40}));return p};
const bond=(K,a,b,o)=>{o=o||{};const r=o.r||0.035,m=o.m||K.mat({c:"#b8c0cc",s:.7,sh:30});if(o.dash){K.wire([a,b],r*0.6,o.dm||K.glow("#ffe066"),{dash:true});return}if(o.order===2){const d=K.v.norm(K.v.sub(b,a)),u=K.v.norm(K.v.cross(d,o.up||[0,0,1])),off=K.v.mul(u,r*1.6);K.cyl(K.v.add(a,off),K.v.add(b,off),r*0.8,m,{seg:10});K.cyl(K.v.sub(a,off),K.v.sub(b,off),r*0.8,m,{seg:10});return}K.cyl(a,b,r,m,{seg:10})};
const tet=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(v=>{const l=Math.sqrt(3);return [v[0]/l,v[1]/l,v[2]/l]});

/* 0 · Daniell cell */
D("chem|0",K=>{K.box([0,-0.06,0],[3.2,0.06,1.4],"wood");
  K.beaker([-0.85,-0.03,0],0.42,1.0,{fill:"#c9d8ea",a:0.32,level:0.72});K.beaker([0.85,-0.03,0],0.42,1.0,{fill:"#1f6fe0",a:0.5,level:0.72});
  K.box([-0.95,0.62,0],[0.12,1.15,0.04],"zinc");K.box([0.95,0.62,0],[0.12,1.15,0.04],"copper");
  const sb=[[-0.62,0.22,0],[-0.62,1.05,0],[-0.45,1.32,0],[0,1.38,0],[0.45,1.32,0],[0.62,1.05,0],[0.62,0.22,0]],sp=K.spline(sb,8);K.pipe(sp,0.075,K.mat({c:"#e8f6ff",s:1.2,sh:70,a:.25,glass:1}),{seg:14});K.pipe(sp,0.06,K.mat({c:"#f3f4f6",s:.2,a:.85}),{seg:12});
  const m=K.meter([0,1.85,0.1],0.5,"V",{needle:-0.35});K.tag([0,1.62,0.38],"1.10 V",{c:"#7ee787"});
  const w1=K.cable([[-0.95,1.2,0],[-0.95,1.6,0.05],[-0.6,2.25,0.1],[-0.15,2.3,0.1],m.a],0.02,"#1f2937"),w2=K.cable([m.b,[0.15,2.3,0.1],[0.6,2.25,0.1],[0.95,1.6,0.05],[0.95,1.2,0]],0.02,"#c0392b");
  K.flow(w1.concat(w2),{n:14,speed:0.12,r:0.03,m:K.glow("#ffe066")});K.tag([-1.12,1.05,0],"−",{big:1});K.tag([1.12,1.05,0],"+",{big:1});K.tag([-0.62,2.1,0.12],"e⁻",{c:"#ffe066"});
  K.label([-0.95,0.4,0.05],"Zn anode in ZnSO₄",{c:"#b8c4d0"});K.label([0.95,0.4,0.05],"Cu cathode in CuSO₄",{c:"#e8975a"});K.label([0,1.38,0.05],"Salt bridge (KCl in agar)");K.label([-0.3,2.3,0.1],"Electron flow: anode → cathode",{c:"#ffe066"});
  K.view({yaw:-0.35,pitch:0.28})});
/* 1 · Standard hydrogen electrode */
D("chem|1",K=>{K.box([0,-0.06,0],[2.0,0.06,1.4],"wood");K.beaker([0,-0.03,0],0.5,1.05,{fill:"#dbeafe",a:0.3,level:0.72});
  K.cyl([0,0.12,0],[0,1.55,0],0.17,K.mat({c:"#e0f2fe",s:1.3,sh:80,a:.18,glass:1}),{seg:28,openBottom:true});K.pipe([[0.15,1.25,0],[0.45,1.25,0],[0.7,1.35,0],[0.95,1.35,0]],0.05,K.mat({c:"#e0f2fe",s:1.3,a:.2,glass:1}),{seg:12});
  K.box([0,0.28,0],[0.2,0.24,0.02],K.mat({c:"#2b2d31",s:.3}));K.cyl([0,0.4,0],[0,1.75,0],0.012,"plat",{seg:8});K.ball([0,1.78,0],0.03,"brass");K.cable([[0,1.78,0],[0,2.0,0],[-0.6,2.05,0]],0.018,"#1f2937");
  K.dyn((k,t)=>{for(let j=0;j<10;j++){const f=(t*0.35+j/10)%1,y=0.18+f*0.5,x=0.1*Math.sin(j*2.1+f*6),z=0.08*Math.cos(j*1.7);k.ball([x,y,z],0.025,K.mat({c:"#ffffff",s:1.2,a:.55,glass:1}))}
    for(let j=0;j<4;j++){const f=(t*0.4+j/4)%1;k.ball([0.95-f*0.75,1.35-(f>0.5?(f-0.5)*0.2:0),0],0.03,K.glow("#bfdbfe",0.8))}});
  K.tag([0.95,1.5,0],"H₂ in");K.label([0.1,0.28,0],"Pt foil coated with platinum black");K.label([0.7,1.35,0],"H₂ gas at 1 bar",{c:"#bfdbfe"});K.label([-0.35,0.45,0.2],"1 M H⁺ solution");K.label([-0.45,2.05,0],"E° = 0 V (reference electrode)",{c:"#7ee787"});
  K.view({yaw:-0.4,pitch:0.25})});

/* 2 · Energy profile: two 3D tracks (with and without a catalyst) */
D("chem|2",K=>{const prof=(peak)=>x=>{const r=0.25,p=-0.15;if(x<-1)return r;if(x>1)return p;const s=(x+1)/2,base=r+(p-r)*(3*s*s-2*s*s*s);return base+(peak-Math.max(r,p))*Math.pow(Math.sin(Math.PI*s),2)*1.0+(Math.max(r,p)-base)*Math.pow(Math.sin(Math.PI*s),2)};
  const tr=(f,z,c)=>{const N=70;K.surf((u,v)=>{const x=-1.8+3.6*u;return [x,f(x),z-0.18+0.36*v]},N,2,K.mat({c,s:.7,sh:30}),{two:true});const P=[];for(let i=0;i<=N;i++){const x=-1.8+3.6*i/N;P.push([x,f(x)+0.03,z])}return P};
  const P1=tr(prof(1.25),-0.3,"#f97316"),P2=tr(prof(0.75),0.3,"#22c55e");K.flow(P1,{n:3,speed:0.12,r:0.07,m:K.mat({c:"#fde68a",s:1})});K.flow(P2,{n:3,speed:0.16,r:0.07,m:K.mat({c:"#bbf7d0",s:1})});
  K.arrow([-2.0,-0.4,-0.6],[-2.0,1.5,-0.6],0.02,"steel",{head:0.1});K.arrow([-2.0,-0.4,-0.6],[2.0,-0.4,-0.6],0.02,"steel",{head:0.1});K.tag([-2.0,1.62,-0.6],"Energy");K.tag([1.55,-0.55,-0.6],"Reaction progress");
  K.wire([[-1.25,0.25,-0.62],[-1.25,1.25,-0.62]],0.008,K.mat({c:"#fdba74"}),{arrow:2,head:0.06});K.tag([-1.42,0.75,-0.62],"Ea");K.wire([[-1.0,0.25,0.62],[-1.0,0.75,0.62]],0.008,K.mat({c:"#86efac"}),{arrow:2,head:0.06});K.tag([-1.25,0.5,0.62],"Ea (cat.)");
  K.ball([-1.6,0.33,0],0.09,K.mat({c:"#60a5fa",s:1}));K.ball([1.6,-0.07,0],0.09,K.mat({c:"#c084fc",s:1}));K.ball([0,1.32,-0.3],0.06,K.glow("#fde68a"));
  K.label([-1.6,0.33,0],"Reactants");K.label([0,1.35,-0.3],"Activated complex (top of the hill)",{c:"#fde68a"});K.label([1.6,-0.07,0],"Products");K.label([-1.25,0.75,-0.62],"Activation energy Ea",{c:"#fdba74"});K.label([0.2,0.82,0.3],"Lower path with a catalyst",{c:"#86efac"});
  K.view({yaw:-0.45,pitch:0.32})});

/* 3 · Crystal field splitting in an octahedral complex */
D("chem|3",K=>{const c=[-0.95,0,0];atom(K,c,"M",{r:0.17});[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach(d=>{const p=K.v.add(c,K.v.mul(d,0.62));bond(K,c,p);atom(K,p,"L",{r:0.12})});
  const lob=(d,col,r)=>K.ell(K.v.add(c,K.v.mul(d,0.24)),[0.09,0.2,0.09],K.mat({c:col,s:.8,a:.5,glass:1}),{dir:d});[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]].forEach(d=>lob(d,"#fb923c"));
  [[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0]].forEach(v=>lob(K.v.norm(v),"#60a5fa"));K.tag(K.v.add(c,[0,-0.85,0]),"ML₆ (octahedral)");
  const X=0.9,lv=(y,n,col)=>{for(let i=0;i<n;i++)K.box([X+(i-(n-1)/2)*0.28,y,0],[0.22,0.035,0.18],K.mat({c:col,s:.6}))};lv(0,5,"#cbd5e1");lv(0.55,2,"#fb923c");lv(-0.37,3,"#60a5fa");K.tag([X-0.85,0,0],"free ion");
  const dm=K.mat({c:"#94a3b8",a:.7});K.wire([[X+0.7,0,0],[X+0.85,0.55,0]],0.004,dm,{dash:true});K.wire([[X+0.7,0,0],[X+0.85,-0.37,0]],0.004,dm,{dash:true});
  K.wire([[X+1.0,-0.37,0],[X+1.0,0.55,0]],0.007,K.mat({c:"#fde68a"}),{arrow:2,head:0.05});K.tag([X+1.15,0.09,0],"Δo");
  const e=(x,y,up)=>K.arrow([x,y+(up?-0.09:0.09),0.12],[x,y+(up?0.09:-0.09),0.12],0.008,K.mat({c:"#f8fafc",s:.5}),{head:0.04});[-0.28,0,0.28].forEach(dx=>e(X+dx-0.03,-0.37,true));e(X-0.28+0.03,-0.37,false);
  K.label(K.v.add(c,[0.62,0,0]),"Ligands approach along the axes");K.label([X,0.6,0],"e_g set (upper): points at the ligands",{c:"#fb923c"});K.label([X,-0.42,0],"t₂g set (lower): between the ligands",{c:"#60a5fa"});K.label([X+1.0,0.3,0],"Splitting energy Δo",{c:"#fde68a"});K.label([X+0.3,-0.25,0.12],"Low-spin filling here; high-spin if Δo is small");
  K.view({yaw:-0.3,pitch:0.25})});

/* 4 · cis and trans isomers of [Pt(NH3)2Cl2] */
D("chem|4",K=>{const mol=(cx,cis)=>{const P=[cx,0,0];atom(K,P,"Pt");const d=0.5,pos=[[1,0,0],[0,0,1],[-1,0,0],[0,0,-1]],lig=cis?["Cl","Cl","N","N"]:["Cl","N","Cl","N"];
    pos.forEach((v,i)=>{const q=K.v.add(P,K.v.mul(v,d));bond(K,P,q,{r:0.04});atom(K,q,lig[i]);if(lig[i]==="N"){const ax=K.v.norm(v),[u,w]=K.v.frame(ax);for(let k=0;k<3;k++){const a=k*TAU/3,hd=K.v.norm(K.v.add(K.v.mul(ax,0.34),K.v.mul(K.v.add(K.v.mul(u,Math.cos(a)),K.v.mul(w,Math.sin(a))),0.94))),h=K.v.add(q,K.v.mul(hd,0.25));bond(K,q,h,{r:0.025});atom(K,h,"H")}}});
    K.disc([cx,-0.003,0],0.62,K.mat({c:"#93c5fd",s:.4,a:.1,glass:1}),{n:[0,1,0],seg:4});K.tag([cx,-0.5,0],cis?"cis":"trans",{big:1})};
  mol(-0.9,true);mol(0.9,false);
  K.label([-0.9,0,0.5],"cis isomer: Cl next to Cl (90°)",{c:"#3fd16b"});K.label([0.9,0,0.5],"trans isomer: Cl opposite Cl (180°)",{c:"#3fd16b"});K.label([0.9,0,0],"Square planar geometry around Pt");K.label([-0.4,0,-0.25],"NH₃ ligand",{c:"#93c5fd"});
  K.view({yaw:-0.2,pitch:0.65})});

/* 5 · Vapour pressure of a solvent and a solution */
D("chem|5",K=>{const G=K.graph({x:[0,10],y:[0,6],w:2.6,h:1.8,xl:"temperature",yl:"vapour pressure",xt:[[5.4,"T°b"],[6.6,"Tb"]],yt:[[4,"1 atm"]],grid:[2,2]});
  const f=(s)=>T=>{const v=0.15*Math.exp((T-s)*0.62);return v>5.7?NaN:v};G.curve(f(0),0,7.6,K.glow("#7dd3fc"),0.024);G.curve(f(1.2),1.2,8.8,K.glow("#f472b6"),0.024);
  G.path([[0,4],[9.5,4]],K.mat({c:"#94a3b8",a:.8}),0.008);const Tb0=Math.log(4/0.15)/0.62,Tb=Tb0+1.2;G.dashed([[Tb0,4],[Tb0,0]],K.mat({c:"#7dd3fc"}));G.dashed([[Tb,4],[Tb,0]],K.mat({c:"#f472b6"}));
  const a=G.P(Tb0,0.6,0.05),b=G.P(Tb,0.6,0.05);K.wire([a,b],0.007,K.mat({c:"#fde68a"}),{arrow:2,head:0.05});K.tag(K.v.lerp(a,b,0.5).map((v,i)=>i===1?v+0.1:v),"ΔTb");
  K.label(G.P(5,f(0)(5)),"Solvent curve",{c:"#7dd3fc"});K.label(G.P(6.4,f(1.2)(6.4)),"Solution curve (lower: solute added)",{c:"#f472b6"});K.label(G.P(Tb0,4),"Boiling point T°b of the solvent");K.label(G.P(Tb,4),"Boiling point Tb of the solution");K.label(K.v.lerp(a,b,0.5),"Elevation ΔTb = Tb − T°b",{c:"#fde68a"});
  K.view({yaw:-0.22,pitch:0.12})});

/* 6 · Osmosis and reverse osmosis in a U-tube */
D("chem|6",K=>{const g=K.mat({c:"#e0f2fe",s:1.3,sh:80,a:.17,glass:1}),U=K.spline([[-0.6,1.2,0],[-0.6,0.2,0],[-0.6,-0.45,0],[-0.3,-0.75,0],[0.3,-0.75,0],[0.6,-0.45,0],[0.6,0.2,0],[0.6,1.2,0]],8);K.pipe(U,0.2,g,{seg:20,caps:false});
  const lw=K.spline([[-0.6,0.35,0],[-0.6,-0.45,0],[-0.3,-0.75,0],[0,-0.75,0]],8),rw=K.spline([[0,-0.75,0],[0.3,-0.75,0],[0.6,-0.45,0],[0.6,0.75,0]],8);K.pipe(lw,0.185,K.mat({c:"#7dd3fc",s:.8,a:.35,glass:1}),{seg:18});K.pipe(rw,0.185,K.mat({c:"#a78bfa",s:.8,a:.42,glass:1}),{seg:18});
  K.disc([0,-0.75,0],0.2,K.mat({c:"#e5e7eb",s:.3,a:.85}),{n:[1,0,0],seg:24});for(let i=0;i<10;i++){const a=i*TAU/10;K.ball([0.01,-0.75+0.12*Math.sin(a),0.12*Math.cos(a)],0.012,K.mat({c:"#64748b"}))}
  for(let i=0;i<9;i++)K.ball([0.6+0.1*Math.cos(i*2.4),0.6-i*0.13,0.1*Math.sin(i*2.4)],0.04,K.mat({c:"#7c3aed",s:.8}));
  K.flow([[-0.45,-0.72,0],[0.0,-0.75,0],[0.45,-0.72,0]],{n:6,speed:0.3,r:0.022,m:K.glow("#bae6fd")});
  K.cyl([0.6,0.95,0],[0.6,1.02,0],0.18,"steel",{seg:24});K.cyl([0.6,1.02,0],[0.6,1.5,0],0.03,"steel");K.arrow([0.95,1.55,0],[0.95,1.1,0],0.02,K.mat({c:"#facc15",s:.5}),{head:0.08});
  K.wire([[-0.95,0.35,0],[-0.95,0.75,0]],0.007,K.mat({c:"#fde68a"}),{arrow:2,head:0.05});K.wire([[-0.95,0.35,0],[-0.7,0.35,0]],0.004,K.mat({c:"#fde68a"}),{dash:true});K.wire([[-0.95,0.75,0],[0.4,0.75,0]],0.004,K.mat({c:"#fde68a"}),{dash:true});K.tag([-1.08,0.55,0],"h");
  K.label([0,-0.75,0.2],"Semipermeable membrane");K.label([-0.6,0.1,0.2],"Pure solvent",{c:"#7dd3fc"});K.label([0.6,0.3,0.2],"Solution (solute cannot pass)",{c:"#c4b5fd"});K.label([0.2,-0.72,0],"Solvent flows into the solution",{c:"#bae6fd"});K.label([-0.95,0.55,0],"Osmotic pressure π = hρg",{c:"#fde68a"});K.label([0.95,1.35,0],"Reverse osmosis: push with more than π",{c:"#facc15"});
  K.view({yaw:-0.35,pitch:0.15})});

/* 7 · Raoult's law: ideal and non-ideal solutions */
D("chem|7",K=>{const G=K.graph({x:[0,1],y:[0,5],w:2.4,h:1.8,xl:"mole fraction of A",yl:"vapour pressure",xt:[[0,"0"],[1,"1"]],grid:[0.25,1]});const pA=4.2,pB=2.0;
  G.path([[0,0],[1,pA]],K.glow("#7dd3fc"),0.016);G.path([[0,pB],[1,0]],K.glow("#fbbf24"),0.016);G.path([[0,pB],[1,pA]],K.glow("#e2e8f0"),0.022);
  G.curve(x=>pB+(pA-pB)*x+1.4*x*(1-x),0,1,K.glow("#f472b6"),0.02,40,-0.25);G.curve(x=>pB+(pA-pB)*x-1.3*x*(1-x),0,1,K.glow("#4ade80"),0.02,40,0.25);
  K.tag(G.P(1.05,pA),"p°A");K.tag(G.P(-0.06,pB),"p°B");
  K.label(G.P(0.55,pB+(pA-pB)*0.55),"Ideal: total pressure is a straight line");K.label(G.P(0.75,pA*0.75),"p_A line",{c:"#7dd3fc"});K.label(G.P(0.2,pB*0.8),"p_B line",{c:"#fbbf24"});K.label(G.P(0.45,pB+(pA-pB)*0.45+1.4*0.2475,-0.25),"Positive deviation (curve above)",{c:"#f472b6"});K.label(G.P(0.45,pB+(pA-pB)*0.45-1.3*0.2475,0.25),"Negative deviation (curve below)",{c:"#4ade80"});
  K.view({yaw:-0.3,pitch:0.15})});

/* 8 · Molar conductivity vs √c */
D("chem|8",K=>{const G=K.graph({x:[0,1],y:[0,5],w:2.4,h:1.8,xl:"√c",yl:"Λm",grid:[0.25,1]});G.path([[0,4.4],[1,3.5]],K.glow("#7dd3fc"),0.022);G.dot(0,4.4,K.mat({c:"#fde68a",s:1}),0.05);G.dashed([[0,4.4],[0.12,4.3]],K.mat({c:"#fde68a"}));
  G.curve(x=>3.9/(1+18*x)+0.25,0.03,1,K.glow("#f472b6"),0.022);G.dashed([[0,4.2],[0.03,3.9/(1+0.54)+0.25]],K.mat({c:"#f9a8d4"}));
  K.label(G.P(0.6,3.94),"Strong electrolyte (KCl): gentle straight-line fall",{c:"#7dd3fc"});K.label(G.P(0.15,3.9/(1+2.7)+0.25),"Weak electrolyte (CH₃COOH): steep fall at low concentration",{c:"#f472b6"});K.label(G.P(0,4.4),"Λ°m: extrapolate to zero concentration",{c:"#fde68a"});K.label(G.P(0.75,1.2),"Weak electrolytes: Λ°m from Kohlrausch's law");
  K.view({yaw:-0.28,pitch:0.15})});

/* 9 · H2–O2 fuel cell */
D("chem|9",K=>{K.box([0,0,0],[1.9,1.2,0.8],K.mat({c:"#e0f2fe",s:1.2,sh:70,a:.13,glass:1}));K.box([0,-0.05,0],[0.9,1.05,0.7],K.mat({c:"#c7d2fe",s:.6,a:.33,glass:1}));
  const elec=x=>{K.box([x,-0.02,0],[0.14,1.12,0.74],K.mat({c:"#2b2e34",s:.3}));for(let i=0;i<24;i++)K.ball([x+(x<0?0.072:-0.072),-0.45+((i*0.37)%0.95),-0.3+((i*0.53)%0.6)],0.014,K.mat({c:"#94a3b8",s:.6}))};elec(-0.52);elec(0.52);
  K.pipe([[-0.8,0.6,0],[-0.8,0.95,0],[-1.25,1.1,0]],0.05,K.mat({c:"#cbd5e1",s:.8}),{seg:12});K.pipe([[0.8,0.6,0],[0.8,0.95,0],[1.25,1.1,0]],0.05,K.mat({c:"#cbd5e1",s:.8}),{seg:12});K.pipe([[0,-0.6,0],[0,-0.85,0],[0.4,-0.95,0]],0.04,K.mat({c:"#cbd5e1",s:.8}),{seg:10});
  K.tag([-1.25,1.25,0],"H₂ in");K.tag([1.25,1.25,0],"O₂ in");K.tag([0.55,-1.02,0],"H₂O out");
  K.dyn((k,t)=>{for(let j=0;j<8;j++){const f=(t*0.3+j/8)%1;k.ball([-0.75+0.05*Math.sin(j),0.5-f*1.0,-0.25+((j*0.37)%0.5)],0.03,K.mat({c:"#bfdbfe",s:1,a:.7}));k.ball([0.75-0.05*Math.sin(j),0.5-f*1.0,-0.25+((j*0.53)%0.5)],0.03,K.mat({c:"#fecaca",s:1,a:.7}))}});
  K.cable([[-0.52,0.56,0],[-0.52,1.1,0],[-0.2,1.45,0]],0.02,"#1f2937");K.cable([[0.52,0.56,0],[0.52,1.1,0],[0.2,1.45,0]],0.02,"#c0392b");K.bulb([0,1.6,0],0.16);K.flow(K.spline([[-0.52,0.56,0],[-0.52,1.1,0],[-0.2,1.42,0],[0.2,1.42,0],[0.52,1.1,0],[0.52,0.56,0]],6),{n:6,speed:0.15,r:0.025});
  K.label([-0.8,0.85,0],"Anode: hydrogen in",{c:"#bfdbfe"});K.label([0.8,0.85,0],"Cathode: oxygen in",{c:"#fecaca"});K.label([-0.52,-0.3,0.38],"Porous carbon electrodes with catalyst");K.label([0,0.1,0.36],"Aqueous KOH electrolyte",{c:"#c7d2fe"});K.label([0.4,-0.95,0],"Water is the only product");
  K.view({yaw:-0.35,pitch:0.25})});

/* 10 · Zero- and first-order reactions: straight-line graphs */
D("chem|10",K=>{const g1=K.graph({x:[0,10],y:[0,5],w:2.0,h:1.5,at:[-2.5,-0.75,0],xl:"time t",yl:"[R]",grid:[2,1]});g1.path([[0,4.5],[9,0]],K.glow("#7dd3fc"),0.024);g1.dashed([[0,2.25],[4.5,2.25],[4.5,0]],K.mat({c:"#fde68a"}));K.tag(g1.P(4.5,-0.6),"t½");
  const g2=K.graph({x:[0,10],y:[0,5],w:2.0,h:1.5,at:[0.6,-0.75,0],xl:"time t",yl:"ln[R]",grid:[2,1]});g2.path([[0,4.4],[10,1.2]],K.glow("#f472b6"),0.024);
  K.tag(g1.P(5,5.6),"Zero order",{big:1});K.tag(g2.P(5,5.6),"First order",{big:1});
  K.label(g1.P(6,1.5),"[R] vs t: straight line, slope = −k",{c:"#7dd3fc"});K.label(g1.P(4.5,2.25),"Half-life t½ = [R]₀/2k (depends on [R]₀)",{c:"#fde68a"});K.label(g2.P(6,2.48),"ln[R] vs t: straight line, slope = −k",{c:"#f472b6"});K.label(g2.P(9,4.3),"Half-life t½ = 0.693/k (constant)");
  K.view({yaw:-0.22,pitch:0.15})});

/* 11 · Arrhenius plot */
D("chem|11",K=>{const G=K.graph({x:[0,10],y:[0,6],w:2.4,h:1.8,xl:"1/T",yl:"ln k",grid:[2,1]});G.path([[1.2,4.9],[9,1.0]],K.glow("#fbbf24"),0.025);G.dashed([[0,5.5],[1.2,4.9]],K.mat({c:"#fde68a"}));G.dot(0,5.5,K.mat({c:"#ef4444",s:1}),0.055);
  G.dashed([[4,3.5],[7,3.5],[7,2.0]],K.mat({c:"#94a3b8"}));K.tag(G.P(5.5,3.85),"Δ(1/T)");K.tag(G.P(7.6,2.75),"Δ ln k");
  K.label(G.P(0,5.5),"Intercept = ln A",{c:"#ef4444"});K.label(G.P(6,2.5),"Straight line with slope −Ea/R",{c:"#fbbf24"});K.label(G.P(9,0.4),"ln k on the y-axis, 1/T on the x-axis");
  K.view({yaw:-0.25,pitch:0.15})});

/* 12 · Atomic radii of the 3d, 4d and 5d series (balls drawn to scale) */
D("chem|12",K=>{const S=[["3d","#60a5fa",["Sc","Ti","V","Cr","Mn","Fe","Co","Ni","Cu","Zn"],[164,147,135,129,137,126,125,125,128,137]],["4d","#34d399",["Y","Zr","Nb","Mo","Tc","Ru","Rh","Pd","Ag","Cd"],[182,160,147,140,135,134,134,137,144,152]],["5d","#f472b6",["La","Hf","Ta","W","Re","Os","Ir","Pt","Au","Hg"],[187,159,147,141,137,135,136,139,144,155]]];
  S.forEach(([nm,col,el,r],j)=>{const z=(j-1)*0.95;el.forEach((e,i)=>{const x=-1.8+i*0.4,R=r[i]/1000*1.05;K.ball([x,R,z],R,K.mat({c:col,s:.9,sh:36}));K.tag([x,2*R+0.09,z],e)});K.tag([-2.3,0.15,z],nm,{big:1})});
  K.box([0,-0.02,0],[4.4,0.04,2.8],K.mat({c:"#1e293b",s:.3}));
  K.label([-1.8,0.17,-0.95],"3d series: smallest atoms",{c:"#60a5fa"});K.label([0.2,0.15,-0.95],"Radii fall, then level off across a series");K.label([-1.4,0.17,0],"4d and 5d nearly equal in size",{c:"#34d399"});K.label([-1.4,0.17,0.95],"Cause: lanthanoid contraction (4f electrons shield poorly)",{c:"#f472b6"});
  K.caption("Real 3D model · ball sizes follow the atomic radii (pm)");K.view({yaw:-0.12,pitch:0.5})});

/* 13 · Crystal field splitting in a tetrahedral complex */
D("chem|13",K=>{const c=[-0.9,0,0];K.box(c,[0.84,0.84,0.84],K.mat({c:"#93c5fd",s:.4,a:.08,glass:1}));atom(K,c,"M",{r:0.15});tet.forEach(d=>{const p=K.v.add(c,K.v.mul(d,0.72));bond(K,c,p);atom(K,p,"L",{r:0.11})});K.tag(K.v.add(c,[0,-0.75,0]),"ML₄ (tetrahedral)");
  const X=0.9,lv=(y,n,col)=>{for(let i=0;i<n;i++)K.box([X+(i-(n-1)/2)*0.28,y,0],[0.22,0.035,0.18],K.mat({c:col,s:.6}))};lv(0,5,"#cbd5e1");lv(0.3,3,"#f472b6");lv(-0.2,2,"#60a5fa");K.tag([X-0.85,0,0],"free ion");
  K.wire([[X+0.75,-0.2,0],[X+0.75,0.3,0]],0.007,K.mat({c:"#fde68a"}),{arrow:2,head:0.05});K.tag([X+0.9,0.05,0],"Δt");K.box([X,-0.62,0],[1.2,0.02,0.18],K.mat({c:"#94a3b8",a:.5}));K.box([X,0.5,0],[1.2,0.02,0.18],K.mat({c:"#94a3b8",a:.25}));K.tag([X+0.9,-0.62,0],"Δo for comparison");
  K.label(K.v.add(c,K.v.mul(tet[0],0.72)),"Four ligands at alternate cube corners");K.label([X-0.3,0,0],"Five d-orbitals of the free ion");K.label([X,-0.25,0],"Lower set e (2 orbitals)",{c:"#60a5fa"});K.label([X,0.35,0],"Upper set t₂ (3 orbitals)",{c:"#f472b6"});K.label([X+0.75,0.05,0],"Δt = (4/9)Δo: smaller splitting",{c:"#fde68a"});
  K.view({yaw:-0.3,pitch:0.25})});

/* 14 · SN2 mechanism: back-side attack and inversion */
D("chem|14",K=>{const H3=(c,ax,ang)=>{const[u,w]=K.v.frame(ax);for(let k=0;k<3;k++){const a=k*TAU/3,d=K.v.norm(K.v.add(K.v.mul(ax,Math.cos(ang)),K.v.mul(K.v.add(K.v.mul(u,Math.cos(a)),K.v.mul(w,Math.sin(a))),Math.sin(ang)))),h=K.v.add(c,K.v.mul(d,0.32));bond(K,c,h,{r:0.028});atom(K,h,"H")}};
  const s1=-1.6;atom(K,[s1,0,0],"C");H3([s1,0,0],[-1,0,0],1.23);bond(K,[s1,0,0],[s1+0.42,0,0]);atom(K,[s1+0.42,0,0],"Br");atom(K,[s1-0.75,0,0],"O");atom(K,[s1-0.98,0.12,0],"H");bond(K,[s1-0.75,0,0],[s1-0.98,0.12,0],{r:0.025});K.tag([s1-0.75,0.25,0],"Nu⁻ (OH⁻)");
  K.arrow([s1-0.62,0.0,0.08],[s1-0.22,0.0,0.08],0.012,K.mat({c:"#facc15",s:.5}),{head:0.06});
  const s2=0;atom(K,[s2,0,0],"C");H3([s2,0,0],[1,0,0],Math.PI/2);atom(K,[s2-0.52,0,0],"O");atom(K,[s2-0.74,0.12,0],"H");bond(K,[s2-0.52,0,0],[s2-0.74,0.12,0],{r:0.025});atom(K,[s2+0.56,0,0],"Br");bond(K,[s2,0,0],[s2-0.52,0,0],{dash:true});bond(K,[s2,0,0],[s2+0.56,0,0],{dash:true});K.tag([s2,0.55,0],"‡");
  const s3=1.65;atom(K,[s3,0,0],"C");H3([s3,0,0],[1,0,0],1.23);atom(K,[s3-0.42,0,0],"O");bond(K,[s3,0,0],[s3-0.42,0,0]);atom(K,[s3-0.64,0.12,0],"H");bond(K,[s3-0.42,0,0],[s3-0.64,0.12,0],{r:0.025});atom(K,[s3+0.75,0,0],"Br");K.tag([s3+0.75,0.27,0],"Br⁻");
  K.arrow([-0.95,-0.45,0],[-0.6,-0.45,0],0.015,"steel",{head:0.07});K.arrow([0.6,-0.45,0],[0.95,-0.45,0],0.015,"steel",{head:0.07});
  K.label([s1-0.75,0,0],"Nucleophile attacks from the back side",{c:"#facc15"});K.label([s2,0.3,0],"Transition state: C partly bonded to both",{c:"#ffe066"});K.label([0,-0.45,0],"One step: rate = k[RX][Nu⁻]");K.label([s3+0.2,0.28,0],"Inversion of configuration (umbrella flips)");
  K.view({yaw:-0.15,pitch:0.3,zoom:1.25})});

/* 15 · Hydrogen bonding between alcohol molecules */
D("chem|15",K=>{const mol=(o,ang)=>{const O=o,C=K.v.add(O,[0.42*Math.cos(ang),0.42*Math.sin(ang),0]),H=K.v.add(O,[0.3*Math.cos(ang+2.0),0.3*Math.sin(ang+2.0),0]);atom(K,O,"O");atom(K,C,"C");bond(K,O,C);bond(K,O,H,{r:0.028});atom(K,H,"H");
    tet.slice(1).forEach(d=>{const h=K.v.add(C,K.v.mul(d,0.3));bond(K,C,h,{r:0.024});atom(K,h,"H",{r:0.07})});return {O,H}};
  const M=[mol([-1.2,0.1,0],2.6),mol([-0.35,-0.35,0.15],3.4),mol([0.5,0.15,-0.1],2.3),mol([1.3,-0.3,0.1],3.1)];
  for(let i=0;i<3;i++)bond(K,M[i].H,M[i+1].O,{dash:true,r:0.03});
  K.label(M[0].O,"O–H bond (polar)",{c:"#f87171"});K.label(K.v.lerp(M[1].H,M[2].O,0.5),"Hydrogen bonds (dotted) between molecules",{c:"#ffe066"});K.label([0,0.8,0],"Why alcohols boil higher than similar hydrocarbons");K.label([0.6,-0.85,0],"Why lower alcohols dissolve in water (they H-bond to water)");
  K.view({yaw:-0.2,pitch:0.3})});

/* 16 · The carbonyl group */
D("chem|16",K=>{const C=[0,0,0],O=[0.62,0,0];atom(K,C,"C");atom(K,O,"O");bond(K,C,O,{order:2,up:[0,1,0]});const R1=[-0.36,0.5,0],R2=[-0.36,-0.5,0];atom(K,R1,"C",{r:0.13,c:"#64748b"});atom(K,R2,"C",{r:0.13,c:"#64748b"});bond(K,C,R1);bond(K,C,R2);
  K.ell([0.31,0,0.16],[0.26,0.06,0.09],K.mat({c:"#a78bfa",s:.8,a:.4,glass:1}));K.ell([0.31,0,-0.16],[0.26,0.06,0.09],K.mat({c:"#a78bfa",s:.8,a:.4,glass:1}));
  K.disc([0.05,0,0],0.75,K.mat({c:"#93c5fd",s:.4,a:.08,glass:1}),{n:[0,0,1],seg:6});K.wire(K.arc(C,[-0.58,0.81,0],[-0.58,-0.81,0],0.22,0,1.1,12),0.006,K.mat({c:"#fde68a"}));K.tag([-0.33,0,0.02],"≈120°");
  K.tag([-0.05,0.24,0.1],"δ+",{c:"#60a5fa"});K.tag([0.66,0.26,0.1],"δ−",{c:"#f87171"});K.ball([-0.15,0.15,0.85],0.09,K.mat({c:"#facc15",s:1}));K.tag([-0.15,0.32,0.85],"Nu⁻");K.arrow([-0.12,0.12,0.72],[-0.03,0.03,0.22],0.012,K.mat({c:"#facc15",s:.5}),{head:0.06});
  K.label([0,0,-0.1],"sp² carbon: flat (planar)");K.label([-0.33,0,0],"Bond angles about 120°",{c:"#fde68a"});K.label([0.31,0,0.22],"π bond above and below the plane",{c:"#c4b5fd"});K.label([0.66,0,0],"Polar C=O: δ+ on C, δ− on O",{c:"#f87171"});K.label([-0.15,0.15,0.85],"Nucleophiles attack the carbon",{c:"#facc15"});
  K.view({yaw:-0.6,pitch:0.35})});

/* 17 · Pyramidal structure of amines */
D("chem|17",K=>{const N=[0,0.1,0];atom(K,N,"N");const hs=[];for(let k=0;k<3;k++){const a=k*TAU/3,d=K.v.norm([Math.cos(a),-0.34,Math.sin(a)]),h=K.v.add(N,K.v.mul(d,0.42));bond(K,N,h);atom(K,h,k===0?"C":"H",k===0?{r:0.13}:{});hs.push(h)}
  K.ell([0,0.42,0],[0.12,0.22,0.12],K.mat({c:"#f472b6",s:.8,a:.42,glass:1}));K.ball([0.04,0.44,0],0.025,K.mat({c:"#fff"}));K.ball([-0.04,0.44,0],0.025,K.mat({c:"#fff"}));
  K.cone([0,-0.06,0],[0,0.1,0],0.001,"steel");const tri=hs.concat([hs[0]]);K.wire(tri,0.005,K.mat({c:"#94a3b8",a:.6}),{dash:true});
  K.wire(K.arc(N,K.v.sub(hs[1],N),K.v.sub(hs[2],N),0.16,0,1.88,12),0.006,K.mat({c:"#fde68a"}));K.tag(K.v.add(N,[-0.12,-0.12,-0.08]),"≈108°");
  K.label(N,"Nitrogen with a lone pair");K.label([0,0.45,0],"Lone pair (makes amines basic)",{c:"#f472b6"});K.label(hs[0],"Three bonds form a pyramid");K.label(K.v.add(N,[-0.12,-0.12,-0.08]),"Bond angle about 108°",{c:"#fde68a"});
  K.view({yaw:-0.4,pitch:0.25})});

/* 18 · α-D-glucose (Haworth projection, as a 3D ring) */
D("chem|18",K=>{const R=0.5,P=a=>[R*Math.cos(a*Math.PI/180),0,-R*Math.sin(a*Math.PI/180)],ring={O:P(60),C1:P(0),C2:P(300),C3:P(240),C4:P(180),C5:P(120)},ord=["O","C1","C2","C3","C4","C5"];
  ord.forEach((k,i)=>{const a=ring[k],b=ring[ord[(i+1)%6]],front=a[2]>0.1&&b[2]>0.1;bond(K,a,b,{r:front?0.06:0.035});atom(K,a,k==="O"?"O":"C")});
  const sub=(at,up,grp)=>{const p=ring[at],q=K.v.add(p,[0,up?0.42:-0.42,0]);bond(K,p,q,{r:0.025});if(grp==="OH"){atom(K,q,"O");const h=K.v.add(q,[0.18,up?0.12:-0.12,0]);bond(K,q,h,{r:0.02});atom(K,h,"H")}else if(grp==="H")atom(K,q,"H");else{atom(K,q,"C",{r:0.13});const o=K.v.add(q,[-0.25,0.25,0]);bond(K,q,o,{r:0.025});atom(K,o,"O");atom(K,K.v.add(o,[-0.15,0.12,0]),"H")}return q};
  sub("C1",false,"OH");sub("C1",true,"H");sub("C2",false,"OH");sub("C2",true,"H");sub("C3",true,"OH");sub("C3",false,"H");sub("C4",false,"OH");sub("C4",true,"H");const c6=sub("C5",true,"CH2OH");sub("C5",false,"H");
  ["C1","C2","C3","C4","C5"].forEach(k=>K.tag(K.v.add(ring[k],K.v.mul(K.v.norm(ring[k]),0.2)),k.replace("C","C")));K.tag(K.v.add(c6,[0.12,0.02,0]),"C6");
  K.label(ring.O,"Six-membered ring with one O (pyranose)",{c:"#f87171"});K.label(K.v.add(ring.C1,[0,-0.42,0]),"OH on C1 down = α (up would be β)",{c:"#fde68a"});K.label(ring.C1,"Anomeric carbon C1");K.label(c6,"CH₂OH on C5 points up (D-sugar)");
  K.view({yaw:-0.25,pitch:0.35})});

/* 19 · Formation of a peptide bond (two glycines → dipeptide + water) */
D("chem|19",K=>{const gly=(o,y,hi)=>{const N=K.v.add(o,[0,y,0]),Ca=K.v.add(N,[0.4,0.22,0]),C=K.v.add(Ca,[0.4,-0.22,0]),O1=K.v.add(C,[0,-0.42,0]),O2=K.v.add(C,[0.38,0.22,0]),H2=K.v.add(O2,[0.3,-0.12,0]),Hn1=K.v.add(N,[-0.3,0.18,0]),Hn2=K.v.add(N,[-0.08,-0.32,0]);
    [N,Ca,C,O1,O2].forEach((p,i)=>atom(K,p,["N","C","C","O","O"][i]));bond(K,N,Ca);bond(K,Ca,C);bond(K,C,O1,{order:2});bond(K,C,O2);bond(K,O2,H2,{r:0.025});atom(K,H2,"H");[Hn1,Hn2].forEach(h=>{bond(K,N,h,{r:0.025});atom(K,h,"H")});
    [[0,0.32,0.22],[0,0.32,-0.22]].forEach(d=>{const h=K.v.add(Ca,d);bond(K,Ca,h,{r:0.022});atom(K,h,"H",{r:0.07})});return {N,C,O2,H2,Hn1}};
  const a=gly([-1.5,0,0],0.75),b=gly([0.15,0,0],0.75);K.ell(K.v.lerp(a.O2,a.H2,0.5),[0.32,0.2,0.2],K.mat({c:"#38bdf8",s:.6,a:.22,glass:1}));K.ell(b.Hn1,[0.2,0.18,0.18],K.mat({c:"#38bdf8",s:.6,a:.22,glass:1}));
  K.arrow([0,0.2,0],[0,-0.25,0],0.02,"steel",{head:0.09});
  const N1=[-1.5,-0.8,0],Ca1=[-1.1,-0.58,0],C1=[-0.7,-0.8,0],O1=[-0.7,-1.22,0],N2=[-0.3,-0.58,0],Hn=[-0.3,-0.25,0],Ca2=[0.1,-0.8,0],C2=[0.5,-0.58,0],O3=[0.5,-0.18,0],O4=[0.88,-0.8,0];
  [[N1,"N"],[Ca1,"C"],[C1,"C"],[O1,"O"],[N2,"N"],[Ca2,"C"],[C2,"C"],[O3,"O"],[O4,"O"]].forEach(([p,e])=>atom(K,p,e));bond(K,N1,Ca1);bond(K,Ca1,C1);bond(K,C1,O1,{order:2});bond(K,C1,N2,{r:0.05,m:K.glow("#ffe066")});bond(K,N2,Hn,{r:0.025});atom(K,Hn,"H");bond(K,N2,Ca2);bond(K,Ca2,C2);bond(K,C2,O3,{order:2});bond(K,C2,O4);atom(K,K.v.add(O4,[0.3,-0.12,0]),"H");bond(K,O4,K.v.add(O4,[0.3,-0.12,0]),{r:0.025});
  const W=[1.45,-0.75,0];atom(K,W,"O");[[0.22,0.15,0],[-0.22,0.15,0]].forEach(d=>{const h=K.v.add(W,d);bond(K,W,h,{r:0.025});atom(K,h,"H")});K.tag([1.45,-1.05,0],"H₂O");
  K.label(a.N,"Two amino acids (glycine)");K.label(K.v.lerp(a.O2,a.H2,0.5),"–COOH of the first…",{c:"#38bdf8"});K.label(b.Hn1,"…and –NH₂ of the next",{c:"#38bdf8"});K.label(W,"A water molecule is lost");K.label(K.v.lerp(C1,N2,0.5),"Peptide (amide) link –CO–NH–",{c:"#ffe066"});
  K.view({yaw:-0.15,pitch:0.15})});

})();
