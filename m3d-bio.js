/* Real 3D models: Biology diagrams (bio|0 … bio|18, Class 11 bio11|0 … bio11|7). Simplified, for learning the labels. */
(function(){const D=window.M3D&&M3D.def;if(!D)return;
const TAU=Math.PI*2;

const rng=seed=>{let a=seed>>>0;return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
/* a petal / sepal / leaf: a curved, cupped blade */
function blade(K,base,ang,o,m){const ca=Math.cos(ang),sa=-Math.sin(ang),rh=[ca,0,sa],sd=[-sa,0,ca];K.surf((u,v)=>{const e=o.e0+(o.e1-o.e0)*u,L=o.L*u,w=o.w*Math.pow(Math.sin(Math.PI*Math.min(1,u*0.92+0.04)),o.p||0.8)*(v*2-1),nh=[-rh[0]*Math.sin(e),Math.cos(e),-rh[2]*Math.sin(e)];
    const c=[base[0]+rh[0]*(o.r0+L*Math.cos(e)),base[1]+L*Math.sin(e)-(o.droop||0)*u*u,base[2]+rh[2]*(o.r0+L*Math.cos(e))];return [c[0]+sd[0]*w+nh[0]*o.cup*Math.pow(v*2-1,2)*o.w,c[1]+nh[1]*o.cup*Math.pow(v*2-1,2)*o.w,c[2]+sd[2]*w+nh[2]*o.cup*Math.pow(v*2-1,2)*o.w]},12,6,m,{two:true})}
const ellP=(rx,ry,n,cut)=>{const P=[];for(let i=0;i<=n;i++){const t=Math.PI-(cut||0)-(Math.PI-(cut||0))*i/n;P.push([rx*Math.sin(t),ry*Math.cos(t)])}return P};
/* cut face of a hollow lathe shape at one angle (wall between an outer and an inner profile) */
function cutFace(K,outer,inner,ang,m,c){c=c||[0,0,0];const pt=([r,y])=>[c[0]+r*Math.cos(ang),c[1]+y,c[2]-r*Math.sin(ang)];for(let i=0;i<outer.length-1;i++){const j=Math.min(i,inner.length-2);K.poly([pt(outer[i]),pt(outer[i+1]),pt(inner[j+1]),pt(inner[j])],m)}}

/* 7 · DNA double helix (right-handed, 10 bp per turn, minor and major grooves) */
D("bio|7",K=>{const n=20,R=0.62,rise=0.17,ph2=2.45,y0=-(n-1)*rise/2,BASE={A:"#4ade80",T:"#f87171",G:"#fbbf24",C:"#60a5fa"},seq="ATGCGTACCGATTGCAGTCA";
  const s1=[],s2=[];for(let i=0;i<n;i++){const a=i*TAU/10,y=y0+i*rise;s1.push([R*Math.cos(a),y,-R*Math.sin(a)]);s2.push([R*Math.cos(a+ph2),y,-R*Math.sin(a+ph2)])}
  const sm1=K.spline(s1,6),sm2=K.spline(s2,6);K.pipe(sm1,0.05,K.mat({c:"#8b5cf6",s:.7,sh:30}),{seg:10});K.pipe(sm2,0.05,K.mat({c:"#ec4899",s:.7,sh:30}),{seg:10});
  const pair={A:"T",T:"A",G:"C",C:"G"};
  for(let i=0;i<n;i++){const a=s1[i],b=s2[i],b1=seq[i],b2=pair[b1],m=K.v.lerp(a,b,0.5),gap=0.035,d=K.v.norm(K.v.sub(b,a));
    K.ball(a,0.085,K.mat({c:"#f59e0b",s:.8}));K.ball(b,0.085,K.mat({c:"#f59e0b",s:.8}));
    K.cyl(a,K.v.sub(m,K.v.mul(d,gap)),0.045,K.mat({c:BASE[b1],s:.5}),{seg:10});K.cyl(K.v.add(m,K.v.mul(d,gap)),b,0.045,K.mat({c:BASE[b2],s:.5}),{seg:10});
    const hb=(b1==="G"||b1==="C")?3:2;for(let k=0;k<hb;k++)K.ball(K.v.add(m,[0,(k-(hb-1)/2)*0.035,0]),0.012,K.glow("#e2e8f0"))}
  K.arrow(K.v.add(s1[2],[0.12,0,0]),K.v.add(s1[6],[0.12,0,0]),0.012,K.mat({c:"#c4b5fd"}),{wire:1,head:0.08});K.arrow(K.v.add(s2[17],[0,0,0.1]),K.v.add(s2[13],[0,0,0.1]),0.012,K.mat({c:"#f9a8d4"}),{wire:1,head:0.08});
  K.tag(K.v.add(s1[0],[0,-0.18,0]),"5′");K.tag(K.v.add(s2[0],[0,-0.18,0]),"3′");K.tag(K.v.add(s1[n-1],[0,0.18,0]),"3′");K.tag(K.v.add(s2[n-1],[0,0.18,0]),"5′");
  K.label(s1[4],"Sugar–phosphate backbone");const iA=seq.indexOf("A"),iG=seq.indexOf("G");K.label(K.v.lerp(s1[iA],s2[iA],0.3),"A = T (2 hydrogen bonds)",{c:"#4ade80"});K.label(K.v.lerp(s1[iG+10],s2[iG+10],0.3),"G ≡ C (3 hydrogen bonds)",{c:"#fbbf24"});
  K.label(K.v.add(s2[15],[0,0,0.1]),"Antiparallel strands (5′→3′ and 3′→5′)");K.wire([[R+0.35,y0,0],[R+0.35,y0+10*rise,0]],0.008,K.mat({c:"#cbd5e1"}));K.label([R+0.35,y0+5*rise,0],"3.4 nm per turn, 10 base pairs per turn");
  K.view({yaw:-0.4,pitch:0.15})});
/* 0 · Flower in longitudinal section (front half cut away) */
D("bio|0",K=>{const G=K.mat({c:"#4d9a3c",s:.3}),Gl=K.mat({c:"#7cc46a",s:.3});K.pipe([[0,-1.35,0],[0.02,-1.0,0],[0,-0.62,0]],0.06,G,{seg:12});
  K.lathe([[0.06,-0.68],[0.15,-0.62],[0.22,-0.55],[0.22,-0.49],[0.12,-0.45],[0.0,-0.44]],K.mat({c:"#9acd5a",s:.3}),{seg:28});
  [12,60,110,165].forEach(a=>blade(K,[0,-0.52,0],a*Math.PI/180,{L:0.44,w:0.15,e0:0.15,e1:-0.35,r0:0.18,cup:0.35},Gl));
  [25,85,145].forEach((a,i)=>blade(K,[0,-0.48,0],a*Math.PI/180,{L:0.95,w:0.32,e0:0.95,e1:0.45,r0:0.18,cup:0.3},K.mat({c:i===1?"#f472b6":"#ec4899",s:.5,sh:20})));
  const an=K.mat({c:"#f59e0b",s:.6});[15,50,90,130,168].forEach(a=>{const r=a*Math.PI/180,c=Math.cos(r),sn=-Math.sin(r),P=K.spline([[0.13*c,-0.46,0.13*sn],[0.2*c,-0.15,0.2*sn],[0.3*c,0.15,0.3*sn]],6);K.pipe(P,0.012,K.mat({c:"#fde68a",s:.3}),{seg:6});K.ell(K.v.add(P[P.length-1],[0,0.05,0]),[0.035,0.075,0.035],an)});
  const ov=[[0.0,-0.46],[0.15,-0.44],[0.21,-0.34],[0.21,-0.22],[0.15,-0.1],[0.06,0.0],[0.035,0.04]],ovi=ov.map(([r,y])=>[Math.max(0,r-0.035),y]);K.lathe(ov,K.mat({c:"#65a30d",s:.4}),{a0:0,a1:Math.PI,seg:16});K.lathe(ovi,K.mat({c:"#bef264",s:.2}),{a0:0,a1:Math.PI,seg:16});
  cutFace(K,ov,ovi,0,K.mat({c:"#84cc16",s:.2}));cutFace(K,ov,ovi,Math.PI,K.mat({c:"#84cc16",s:.2}));
  K.cyl([0,-0.42,-0.02],[0,-0.06,-0.02],0.025,K.mat({c:"#d9f99d",s:.2}),{seg:8});[-0.36,-0.28,-0.2,-0.12].forEach((y,i)=>{K.ball([0.07,y,-0.05],0.034,K.mat({c:"#f0fdf4",s:.6}));K.ball([-0.07,y+0.04,-0.05],0.034,K.mat({c:"#f0fdf4",s:.6}))});
  K.pipe([[0,0.03,0],[0,0.2,0],[0,0.42,0]],0.028,K.mat({c:"#bef264",s:.3}),{seg:10});[[0,0.47,0],[0.05,0.45,0.03],[-0.05,0.45,0.03]].forEach(p=>K.ball(p,0.05,K.mat({c:"#facc15",s:.5})));
  K.label([0,0.48,0],"Stigma");K.label([0,0.25,0],"Style");K.label([0.2,-0.3,0],"Ovary (cut open)");K.label([0.07,-0.28,-0.05],"Ovule",{c:"#bbf7d0"});K.label([0.3*Math.cos(0.87),0.22,-0.3*Math.sin(0.87)],"Anther",{c:"#f59e0b"});K.label([0.2*Math.cos(2.27),-0.15,-0.2*Math.sin(2.27)],"Filament");
  K.label([0.6*Math.cos(1.48),0.25,-0.6*Math.sin(1.48)],"Petal",{c:"#f472b6"});K.label([0.45*Math.cos(0.21),-0.55,-0.45*Math.sin(0.21)],"Sepal",{c:"#86efac"});K.label([0.2,-0.52,0.05],"Thalamus");
  K.view({yaw:0.15,pitch:0.25})});

/* 1 · Anatropous ovule (cut open lengthwise) */
D("bio|1",K=>{const oi=ellP(0.55,0.8,16,0.13),ii=ellP(0.47,0.69,16,0.17),nu=ellP(0.38,0.56,16,0);K.lathe(oi,K.mat({c:"#65a30d",s:.4}),{a0:0,a1:Math.PI,seg:18});K.lathe(oi.map(([r,y])=>[r*0.93,y*0.96]),K.mat({c:"#84cc16",s:.3}),{a0:0,a1:Math.PI,seg:18});
  K.lathe(ii,K.mat({c:"#a3e635",s:.3}),{a0:0,a1:Math.PI,seg:18});K.lathe(nu,K.mat({c:"#e9d8a6",s:.2}),{a0:0,a1:Math.PI,seg:18});
  cutFace(K,oi,ii,0,K.mat({c:"#86c440",s:.2}));cutFace(K,oi,ii,Math.PI,K.mat({c:"#86c440",s:.2}));
  K.lathe([[0.3,0.38],[0.33,0.46],[0.26,0.54],[0.0,0.57]],K.mat({c:"#a16207",s:.2}),{a0:0,a1:Math.PI,seg:14});K.ell([0,-0.2,-0.02],[0.12,0.26,0.1],K.mat({c:"#fefce8",s:.6,a:.85}));[[0,-0.38],[0.04,-0.33],[-0.04,-0.33],[0.0,-0.18],[0.02,-0.14],[0,0.0],[0.04,0.02],[-0.04,0.02]].forEach(([x,y])=>K.ball([x,y,0.04],0.018,K.mat({c:"#7c3aed",s:.5})));
  K.pipe(K.spline([[0.5,-1.45,0],[0.42,-1.1,0],[0.3,-0.86,0]],6),0.07,K.mat({c:"#4d7c0f",s:.3}),{seg:12});K.pipe(K.spline([[0.3,-0.82,0],[0.56,-0.5,0],[0.58,0.1,0],[0.42,0.6,0],[0.2,0.78,0]],8),0.05,K.mat({c:"#4d7c0f",s:.3}),{seg:10});K.torus([0.3,-0.83,0],0.07,0.02,K.mat({c:"#365314"}),{n:[0.4,1,0],seg:16,sides:6});
  K.label([0.45,-1.2,0],"Funicle (stalk)");K.label([0.3,-0.84,0],"Hilum");K.label([-0.5,0.3,-0.2],"Integuments (outer and inner)",{c:"#a3e635"});K.label([0,-0.8,0],"Micropyle (opening)");K.label([-0.2,0.3,-0.2],"Nucellus",{c:"#e9d8a6"});K.label([0,-0.2,0.1],"Embryo sac");K.label([0,0.5,-0.1],"Chalaza",{c:"#d6a756"});
  K.view({yaw:0.1,pitch:0.2})});

/* 2 · Embryo sac (7 cells, 8 nuclei) */
D("bio|2",K=>{K.lathe(ellP(0.45,1.0,20,0),K.mat({c:"#e0f2fe",s:1.2,sh:70,a:.14,glass:1}),{seg:30});const nuc=p=>K.ball(p,0.05,K.mat({c:"#7c3aed",s:.6}));
  K.ell([0,-0.6,0],[0.16,0.22,0.15],K.mat({c:"#fbcfe8",s:.5,a:.8}));nuc([0,-0.5,0.05]);[[0.15,-0.8,0.04],[-0.15,-0.8,-0.04]].forEach(p=>{K.ell(p,[0.09,0.17,0.09],K.mat({c:"#fde68a",s:.5,a:.8}));nuc(K.v.add(p,[0,0.03,0.05]));for(let k=0;k<5;k++)K.wire([K.v.add(p,[(k-2)*0.015,-0.13,0]),K.v.add(p,[(k-2)*0.03,-0.22,0.01*k])],0.004,K.mat({c:"#facc15"}))});
  nuc([-0.05,0.02,0]);nuc([0.07,0.07,0.03]);[[0,0.8,0],[-0.14,0.67,0.05],[0.14,0.67,-0.05]].forEach(p=>{K.ell(p,[0.1,0.1,0.1],K.mat({c:"#bbf7d0",s:.5,a:.8}));nuc(K.v.add(p,[0,0,0.06]))});
  K.label([0,-0.55,0.15],"Egg cell",{c:"#fbcfe8"});K.label([0.15,-0.8,0.04],"Egg apparatus: egg + 2 synergids",{c:"#fde68a"});K.label([0.1,-0.98,0],"Filiform apparatus",{c:"#facc15"});K.label([0.01,0.05,0.02],"Central cell with 2 polar nuclei",{c:"#c4b5fd"});K.label([0.14,0.7,-0.05],"3 antipodal cells",{c:"#86efac"});K.label([-0.45,0.3,0],"Embryo sac wall");
  K.view({yaw:-0.3,pitch:0.15})});

/* 3 · Human male reproductive system (simplified) */
D("bio|3",K=>{K.ell([0,0.55,-0.1],[0.38,0.32,0.3],K.mat({c:"#f3e3a1",s:.5,a:.75}));K.tag([0,0.92,-0.1],"Urinary bladder");K.ell([0,0.12,-0.04],[0.17,0.13,0.15],K.mat({c:"#c98b6b",s:.5}));
  [1,-1].forEach(s=>{K.ell([s*0.25,0.25,-0.36],[0.07,0.18,0.07],K.mat({c:"#d9a36b",s:.4}),{roll:s*0.4});K.ell([s*0.24,-0.76,0.15],[0.1,0.14,0.1],K.mat({c:"#f2a7a7",s:.5}));
    K.pipe(K.spline([[s*0.3,-0.63,0.08],[s*0.35,-0.72,0.05],[s*0.35,-0.86,0.06],[s*0.28,-0.92,0.08]],6),0.04,K.mat({c:"#e07a5f",s:.4}),{seg:10});
    K.pipe(K.spline([[s*0.28,-0.92,0.08],[s*0.38,-0.55,0.0],[s*0.34,0.05,0.05],[s*0.44,0.55,0.0],[s*0.2,0.62,-0.38],[s*0.07,0.2,-0.2],[0,0.1,-0.05]],8),0.022,K.mat({c:"#e9c46a",s:.5}),{seg:8});K.ball([s*0.07,-0.12,0.02],0.04,K.mat({c:"#b5838d",s:.5}))});
  K.ell([0,-0.76,0.15],[0.44,0.24,0.24],K.mat({c:"#f0b8a0",s:.3,a:.18}));const ur=K.spline([[0,0.25,-0.05],[0,0.02,0],[0,-0.2,0.05],[0,-0.32,0.28],[0,-0.72,0.45]],8);K.pipe(ur,0.03,K.mat({c:"#f9a8d4",s:.4}),{seg:8});K.pipe(ur.slice(Math.floor(ur.length*0.55)),0.11,K.mat({c:"#e8b097",s:.3,a:.3}),{seg:16});
  K.label([0.24,-0.76,0.25],"Testis",{c:"#f2a7a7"});K.label([-0.35,-0.8,0.06],"Epididymis",{c:"#e07a5f"});K.label([0.38,-0.3,0.02],"Vas deferens",{c:"#e9c46a"});K.label([-0.25,0.25,-0.36],"Seminal vesicle",{c:"#d9a36b"});K.label([0.12,0.12,0.08],"Prostate gland",{c:"#c98b6b"});K.label([0.07,-0.12,0.02],"Bulbourethral gland",{c:"#b5838d"});K.label(ur[Math.floor(ur.length*0.8)],"Urethra",{c:"#f9a8d4"});
  K.caption("Real 3D model · simplified anatomy, front view");K.view({yaw:-0.5,pitch:0.1})});

/* 4 · Human female reproductive system (uterus cut open in front) */
D("bio|4",K=>{const out=[[0.09,-0.58],[0.1,-0.45],[0.14,-0.3],[0.24,-0.05],[0.32,0.18],[0.34,0.32],[0.28,0.43],[0.15,0.49],[0.0,0.5]],inn=[[0.025,-0.58],[0.03,-0.45],[0.05,-0.3],[0.12,-0.05],[0.19,0.17],[0.2,0.28],[0.15,0.35],[0.07,0.38],[0.0,0.39]];
  const a0=-Math.PI/4,a1=Math.PI*5/4;K.lathe(out.map(([r,y])=>[r*1.04,y*1.01]),K.mat({c:"#fbd5d5",s:.4,a:.45}),{a0,a1,seg:28});K.lathe(out,K.mat({c:"#e8748a",s:.4}),{a0,a1,seg:28});K.lathe(inn,K.mat({c:"#a3233f",s:.5}),{a0,a1,seg:28});
  cutFace(K,out,inn,a0,K.mat({c:"#d65f78",s:.3}));cutFace(K,out,inn,a1,K.mat({c:"#d65f78",s:.3}));K.lathe([[0.11,-1.1],[0.11,-0.6]],K.mat({c:"#f4a3b5",s:.3,a:.55}),{seg:20,a0,a1});
  [1,-1].forEach(s=>{const T=K.spline([[s*0.3,0.36,0],[s*0.55,0.43,0],[s*0.8,0.4,0.04],[s*0.95,0.25,0.06],[s*0.98,0.1,0.06]],8);K.pipe(T,0.03,K.mat({c:"#f4a3b5",s:.4}),{seg:10,rf:t=>0.8+t*1.2});
    K.lathe([[0.03,0.0],[0.09,-0.07],[0.13,-0.12]],K.mat({c:"#f9a8d4",s:.4,a:.9}),{c:[s*0.98,0.1,0.06],seg:16});for(let k=0;k<7;k++){const a=k*TAU/7,b=[s*0.98+0.12*Math.cos(a),-0.02,0.06+0.12*Math.sin(a)];K.wire([b,K.v.add(b,[0.05*Math.cos(a),-0.08,0.05*Math.sin(a)])],0.01,K.mat({c:"#fbcfe8"}))}
    K.ell([s*0.72,-0.05,0.0],[0.15,0.09,0.09],K.mat({c:"#f5c6a5",s:.5}));K.ball([s*0.76,-0.02,0.08],0.035,K.mat({c:"#fde68a",s:.6}));K.pipe([[s*0.6,-0.05,0],[s*0.4,0.05,0],[s*0.31,0.12,0]],0.012,K.mat({c:"#e5b8a0"}),{seg:6})});
  K.label([0.72,-0.05,0.08],"Ovary",{c:"#f5c6a5"});K.label([0.98,0.0,0.06],"Fallopian tube: infundibulum (with fimbriae)");K.label([0.82,0.4,0.04],"…ampulla");K.label([0.5,0.43,0],"…isthmus");K.label([0.24,-0.05,0.17],"Uterus wall: perimetrium, myometrium, endometrium",{c:"#e8748a"});K.label([0.1,-0.5,0.05],"Cervix");K.label([0.11,-0.95,0.0],"Vagina",{c:"#f4a3b5"});
  K.caption("Real 3D model · simplified anatomy, front view");K.view({yaw:0.0,pitch:0.1})});

/* 5 · Human sperm */
D("bio|5",K=>{K.ell([-1.0,0,0],[0.3,0.21,0.11],K.mat({c:"#dbeafe",s:.8,a:.35,glass:1}));K.ell([-0.98,0,0],[0.22,0.16,0.08],K.mat({c:"#6d28d9",s:.6}));K.lathe([[0.0,-0.32],[0.17,-0.25],[0.21,-0.12],[0.2,-0.02]],K.mat({c:"#38bdf8",s:.7,a:.6}),{axis:[1,0,0],c:[-1.0,0,0],seg:24});
  K.cyl([-0.7,0,0],[-0.6,0,0],0.05,K.mat({c:"#cbd5e1",s:.5}),{seg:14});K.cyl([-0.6,0,0],[-0.05,0,0],0.06,K.mat({c:"#e2e8f0",s:.4}),{seg:16});K.coil([-0.58,0,0],[-0.07,0,0],0.067,9,0.016,K.mat({c:"#f97316",s:.6}),{seg:6});
  K.dyn((k,t)=>{const P=[];for(let i=0;i<=60;i++){const x=-0.05+1.95*i/60,env=Math.min(1,i/12);P.push([x,0.13*env*Math.sin(x*5-t*6),0.04*env*Math.cos(x*5-t*6)])}k.pipe(P,0.03,K.mat({c:"#e2e8f0",s:.4}),{seg:6,rf:f=>1-0.7*f})});
  K.label([-1.25,0.1,0],"Acrosome (enzymes)",{c:"#38bdf8"});K.label([-0.95,0,0.06],"Nucleus (in the head)",{c:"#c4b5fd"});K.label([-0.65,0,0],"Neck");K.label([-0.3,0.06,0],"Middle piece with mitochondria",{c:"#fb923c"});K.label([1.2,0,0],"Tail (beats to swim)");
  K.view({yaw:-0.15,pitch:0.25})});

/* 6 · Seminiferous tubule in cross-section */
D("bio|6",K=>{const r=rng(6),ring=(R,n,f)=>{for(let i=0;i<n;i++){const a=i/n*TAU+r()*0.2;f([R*Math.cos(a),R*Math.sin(a),(r()-0.5)*0.12],a)}};
  K.cyl([0,0,-0.16],[0,0,0.16],1.0,K.mat({c:"#fecdd3",s:.3,a:.3}),{seg:48,open:true});K.ring([0,0,0.16],0.36,1.0,K.mat({c:"#fda4af",s:.2,a:.16}),{n:[0,0,1],seg:48});K.ring([0,0,-0.16],0.36,1.0,K.mat({c:"#fda4af",s:.2,a:.16}),{n:[0,0,1],seg:48});
  ring(0.68,6,(p,a)=>K.ell([0.68*Math.cos(a),0.68*Math.sin(a),0],[0.06,0.3,0.06],K.mat({c:"#fef3c7",s:.3,a:.6}),{dir:[Math.cos(a),Math.sin(a),0]}));
  ring(0.9,26,p=>K.ball(p,0.065,K.mat({c:"#7c3aed",s:.5})));ring(0.73,18,p=>K.ball(p,0.072,K.mat({c:"#c084fc",s:.5})));ring(0.56,22,p=>K.ball(p,0.042,K.mat({c:"#f0abfc",s:.5})));
  ring(0.42,14,(p,a)=>{K.ell(p,[0.035,0.022,0.022],K.mat({c:"#1e3a8a",s:.6}),{dir:[-Math.cos(a),-Math.sin(a),0]});const tip=[0.12*Math.cos(a+0.6),0.12*Math.sin(a+0.6),p[2]];K.wire(K.spline([p,[0.27*Math.cos(a+0.25),0.27*Math.sin(a+0.25),p[2]],tip],5),0.006,K.mat({c:"#cbd5e1"}))});
  [[-2.05,0.35],[2.05,0.35],[0,-2.05]].forEach(([x,y])=>K.cyl([x,y,-0.16],[x,y,0.16],1.0,K.mat({c:"#fecdd3",s:.3,a:.15}),{seg:40,open:true}));
  [[-1.05,1.0],[1.05,1.0],[-1.15,-1.05],[1.15,-1.05]].forEach(([x,y])=>{for(let k=0;k<5;k++)K.ball([x+(r()-0.5)*0.25,y+(r()-0.5)*0.25,(r()-0.5)*0.15],0.07,K.mat({c:"#facc15",s:.5}))});
  K.label([0.9,0.15,0],"Spermatogonia (at the wall)",{c:"#a78bfa"});K.label([-0.68*0.5,0.68*0.87,0],"Sertoli cells (support and nourish)",{c:"#fde68a"});K.label([0,0.73,0],"Primary spermatocytes",{c:"#d8b4fe"});K.label([-0.56,0.0,0],"Spermatids",{c:"#f0abfc"});K.label([0.1,0.1,0],"Spermatozoa (tails in the lumen)");K.label([1.05,1.0,0],"Leydig cells between tubules (make testosterone)",{c:"#facc15"});
  K.view({yaw:-0.2,pitch:0.2,r:1.45,c:[0,0,0]})});

/* 8 · Replication fork */
D("bio|8",K=>{const s1=K.helix([-2.0,0,0],[-0.55,0,0],0.2,2.2,90,0),s2=K.helix([-2.0,0,0],[-0.55,0,0],0.2,2.2,90,2.4);K.pipe(s1,0.04,K.mat({c:"#60a5fa",s:.6}),{seg:8});K.pipe(s2,0.04,K.mat({c:"#a78bfa",s:.6}),{seg:8});for(let i=0;i<s1.length;i+=5)K.cyl(s1[i],s2[i],0.016,K.mat({c:"#cbd5e1",s:.3}),{seg:6});
  const T1=K.spline([s1[s1.length-1],[-0.1,0.4,0],[0.7,0.62,0],[1.9,0.7,0]],10),T2=K.spline([s2[s2.length-1],[-0.1,-0.4,0],[0.7,-0.62,0],[1.9,-0.7,0]],10);K.pipe(T1,0.04,K.mat({c:"#60a5fa",s:.6}),{seg:8});K.pipe(T2,0.04,K.mat({c:"#a78bfa",s:.6}),{seg:8});
  const pt=(P,dy,f)=>{const p=P[Math.min(P.length-1,Math.floor(P.length*f))];return [p[0],p[1]+dy,p[2]+0.04]},off=(P,dy,a,b)=>P.slice(Math.floor(P.length*a),Math.floor(P.length*b)).map(p=>[p[0],p[1]+dy,p[2]+0.04]);K.pipe(off(T1,-0.13,0.2,1),0.035,K.mat({c:"#22c55e",s:.6}),{seg:8});
  [[0.25,0.45],[0.5,0.7],[0.75,0.97]].forEach(([a,b],i)=>{const F=off(T2,0.13,a,b);K.pipe(F,0.035,K.mat({c:"#22c55e",s:.6}),{seg:8});K.pipe(F.slice(0,2),0.042,K.mat({c:"#ef4444",s:.5}),{seg:8})});
  K.torus([-0.5,0,0],0.2,0.07,K.mat({c:"#c084fc",s:.6}),{n:[1,0,0],seg:28,sides:10});K.ell(pt(T1,-0.13,0.2),[0.16,0.12,0.12],K.mat({c:"#f97316",s:.6,a:.85}));K.ell(pt(T2,0.13,0.25),[0.16,0.12,0.12],K.mat({c:"#f97316",s:.6,a:.85}));
  const L=pt(T2,0.13,0.69);K.ell([L[0]+0.03,L[1],L[2]],[0.09,0.08,0.08],K.mat({c:"#facc15",s:.6}));
  K.label([-0.5,0.2,0],"Helicase unzips the DNA",{c:"#c084fc"});K.label(pt(T1,-0.13,0.6),"Leading strand (made continuously)",{c:"#22c55e"});K.label(pt(T2,0.13,0.85),"Lagging strand (made in pieces)",{c:"#22c55e"});K.label(pt(T2,0.13,0.55),"Okazaki fragments (red = RNA primer)");
  K.label(pt(T1,-0.13,0.2),"DNA polymerase",{c:"#fb923c"});K.label(L,"DNA ligase joins the fragments",{c:"#facc15"});K.label([-1.4,0.22,0],"Parent DNA");
  K.view({yaw:-0.25,pitch:0.25})});

/* 9 · Lac operon */
D("bio|9",K=>{const a=K.helix([-2.0,0,0],[2.0,0,0],0.1,8,240,0),b=K.helix([-2.0,0,0],[2.0,0,0],0.1,8,240,2.4);K.pipe(a,0.025,K.mat({c:"#94a3b8",s:.5}),{seg:6});K.pipe(b,0.025,K.mat({c:"#cbd5e1",s:.5}),{seg:6});
  const G=[["i",-1.9,-1.35,"#a855f7"],["P",-1.15,-0.8,"#22c55e"],["O",-0.8,-0.5,"#ef4444"],["z",-0.45,0.55,"#3b82f6"],["y",0.6,1.25,"#06b6d4"],["a",1.3,1.9,"#14b8a6"]];
  G.forEach(([t,x0,x1,c])=>{K.cyl([x0,0,0],[x1,0,0],0.17,K.mat({c,s:.6,a:.4,glass:1}),{seg:24});K.tag([(x0+x1)/2,-0.3,0],t,{c})});
  [[-0.7,0.28,0],[-0.55,0.3,0.05],[-0.62,0.4,-0.05],[-0.5,0.42,0.02]].forEach(p=>K.ball(p,0.11,K.mat({c:"#9333ea",s:.6})));K.ell([-0.95,0.26,0.08],[0.22,0.15,0.16],K.mat({c:"#f97316",s:.6,a:.75}));
  const lac=c=>{for(let k=0;k<2;k++){const P=K.circle(K.v.add(c,[k*0.17,0,0]),0.08,6,{n:[0,0,1]});K.pipe(P,0.014,K.mat({c:"#fde047",s:.5}),{seg:6})}};lac([-0.35,0.85,0]);lac([0.1,0.95,0.1]);K.arrow([-0.35,0.75,0],[-0.48,0.55,0],0.012,K.mat({c:"#fde047"}),{head:0.06});
  K.pipe(K.spline([[-1.6,0.2,0],[-1.4,0.5,0],[-1.0,0.65,0],[-0.75,0.55,0]],6),0.012,K.mat({c:"#d8b4fe",s:.4}),{seg:5});
  K.label([-1.62,0.2,0],"Regulator gene (i) makes the repressor",{c:"#d8b4fe"});K.label([-0.6,0.42,0],"Repressor on the operator: genes switched off",{c:"#c084fc"});K.label([-0.95,0.26,0.08],"Promoter: RNA polymerase binds here",{c:"#22c55e"});K.label([-0.65,-0.17,0],"Operator",{c:"#f87171"});K.label([0.7,0.17,0],"Structural genes z, y, a",{c:"#60a5fa"});K.label([-0.2,0.88,0],"Inducer (lactose) pulls the repressor off: genes on",{c:"#fde047"});
  K.view({yaw:-0.2,pitch:0.3})});

/* 10 · Plasmid vector pBR322 */
D("bio|10",K=>{const R=1.0,ring=(ph)=>{const P=[];for(let i=0;i<=360;i++){const t=i/360*TAU,c=[R*Math.cos(t),0,-R*Math.sin(t)],n=[Math.cos(t),0,-Math.sin(t)],k=34*t+ph;P.push(K.v.add(c,K.v.add(K.v.mul(n,0.06*Math.cos(k)),[0,0.06*Math.sin(k),0])))}return P};
  K.pipe(ring(0),0.022,K.mat({c:"#60a5fa",s:.6}),{seg:6,caps:false});K.pipe(ring(Math.PI),0.022,K.mat({c:"#a78bfa",s:.6}),{seg:6,caps:false});
  const seg=(a0,a1,c)=>K.torus([0,0,0],R,0.12,K.mat({c,s:.6,a:.42,glass:1}),{a0:a0*Math.PI/180,a1:a1*Math.PI/180,seg:24,sides:12});seg(200,290,"#ef4444");seg(20,120,"#22c55e");seg(150,178,"#facc15");seg(126,146,"#c084fc");
  const pin=(deg,t)=>{const a=deg*Math.PI/180,n=[Math.cos(a),0,-Math.sin(a)],p=K.v.mul(n,R+0.14),q=K.v.mul(n,R+0.42);K.cyl(p,q,0.012,"steel",{seg:6});K.ball(q,0.035,K.mat({c:"#f8fafc",s:.8}));K.tag(K.v.add(q,K.v.mul(n,0.16)),t)};
  [[2,"EcoRI"],[10,"ClaI"],[17,"HindIII"],[45,"BamHI"],[75,"SalI"],[228,"PvuI"],[250,"PstI"]].forEach(([d,t])=>pin(d,t));
  const at=d=>{const a=d*Math.PI/180;return [R*Math.cos(a),0.12,-R*Math.sin(a)]};K.label(at(164),"ori: origin of replication",{c:"#facc15"});K.label(at(245),"amp^R: ampicillin resistance gene",{c:"#f87171"});K.label(at(70),"tet^R: tetracycline resistance gene",{c:"#4ade80"});K.label(at(136),"rop: controls copy number",{c:"#c084fc"});K.label([R*Math.cos(0.78)*1.42,0,-R*Math.sin(0.78)*1.42],"Restriction sites (EcoRI, BamHI, PstI …)");
  K.view({yaw:-0.3,pitch:0.6})});

/* 11 · Antibody molecule (Y-shaped) */
D("bio|11",K=>{const H=K.mat({c:"#3b82f6",s:.6}),Lc=K.mat({c:"#f59e0b",s:.6}),Sx=K.mat({c:"#fde047",s:.8});
  [-0.1,0.1].forEach(x=>{K.ell([x,-0.9,0],[0.1,0.17,0.1],H);K.ell([x,-0.55,0],[0.1,0.17,0.1],H)});K.cyl([-0.1,-0.3,0],[0.1,-0.3,0],0.018,Sx,{seg:8});K.cyl([-0.1,-0.24,0],[0.1,-0.24,0],0.018,Sx,{seg:8});
  [-1,1].forEach(s=>{const a=40*Math.PI/180,d=[s*Math.sin(a),Math.cos(a),0],pp=[Math.cos(a),-s*Math.sin(a),0].map(v=>v*s),base=[s*0.1,-0.25,0];
    const at=(t,o)=>K.v.add(K.v.add(base,K.v.mul(d,t)),K.v.mul(pp,o));K.ell(at(0.3,0.0),[0.11,0.19,0.11],H,{dir:d});K.ell(at(0.66,0.0),[0.11,0.19,0.11],H,{dir:d});K.ell(at(0.3,0.2),[0.1,0.18,0.1],Lc,{dir:d});K.ell(at(0.66,0.2),[0.1,0.18,0.1],Lc,{dir:d});
    K.cyl(at(0.22,0.07),at(0.22,0.15),0.016,Sx,{seg:8});K.pipe([[s*0.1,-0.42,0],[s*0.1,-0.3,0],at(0.12,0)],0.045,H,{seg:10});K.ball(at(0.92,0.11),0.11,K.mat({c:"#22c55e",s:.6}));
    if(s<0){K.label(at(0.64,0.0),"Heavy chain",{c:"#60a5fa"});K.label(at(0.64,0.21),"Light chain",{c:"#fbbf24"});K.label(at(0.92,0.11),"Antigen-binding site (with antigen)",{c:"#4ade80"});K.label(at(0.22,0.11),"Disulphide bond",{c:"#fde047"})}});
  K.label([0.1,-0.9,0],"Two heavy chains (blue) form the stem",{c:"#60a5fa"});K.label([0.1,-0.27,0],"Disulphide bonds hold the chains together",{c:"#fde047"});K.label([0.62,0.55,0],"Two light chains (orange) on the arms",{c:"#fbbf24"});
  K.view({yaw:-0.25,pitch:0.15})});

/* 12 · Biogas plant (ground shown see-through) */
D("bio|12",K=>{K.box([0,-0.65,0],[3.6,1.3,2.0],K.mat({c:"#7a5230",s:.1,a:.2}));K.box([0,0.01,0],[3.6,0.02,2.0],K.mat({c:"#4d9a3c",s:.1,a:.55}));
  K.cyl([0,-1.15,0],[0,-0.12,0],0.62,K.mat({c:"#b0563a",s:.15}),{seg:32,openTop:true});K.cyl([0,-1.12,0],[0,-0.34,0],0.59,K.mat({c:"#5b3a1e",s:.3,a:.85}),{seg:32});
  const r=rng(12);for(let i=0;i<26;i++){const a=r()*TAU,rr=r()*0.5;K.ball([rr*Math.cos(a),-1.05+r()*0.65,rr*Math.sin(a)],0.02,K.glow("#86efac"))}
  K.cyl([0,-0.32,0],[0,0.35,0],0.56,K.mat({c:"#64748b",s:.8,sh:40}),{seg:32,openBottom:true});K.cyl([0,-0.3,0],[0,0.33,0],0.54,K.mat({c:"#93c5fd",s:.4,a:.25}),{seg:32});
  K.cyl([-1.35,0.0,0],[-1.35,0.35,0],0.3,K.mat({c:"#b0563a",s:.15}),{seg:24,openTop:true});K.cyl([-1.35,0.02,0],[-1.35,0.28,0],0.28,K.mat({c:"#6b4a2e",s:.3}),{seg:24});K.pipe([[-1.35,0.0,0],[-1.0,-0.45,0],[-0.55,-0.95,0]],0.07,K.mat({c:"#9ca3af",s:.6}),{seg:12});
  K.box([1.4,-0.12,0],[0.6,0.3,0.6],K.mat({c:"#b0563a",s:.15}));K.box([1.4,-0.08,0],[0.52,0.18,0.52],K.mat({c:"#4b3621",s:.2}));K.pipe([[0.55,-0.9,0],[0.95,-0.5,0],[1.2,-0.15,0]],0.07,K.mat({c:"#9ca3af",s:.6}),{seg:12});
  K.pipe([[0,0.35,0],[0,0.7,0],[0.5,0.85,0],[1.15,0.85,0],[1.15,0.5,0]],0.035,K.mat({c:"#cbd5e1",s:.8}),{seg:10});K.cyl([0.75,0.8,0],[0.75,0.92,0],0.06,K.mat({c:"#ef4444",s:.5}),{seg:12});K.cyl([1.15,0.35,0],[1.15,0.5,0],0.12,K.mat({c:"#1f2937",s:.6}),{seg:18});K.cone([1.15,0.5,0],[1.15,0.78,0],0.1,K.glow("#60a5fa",0.8),{seg:14});
  K.label([-1.35,0.32,0],"Dung slurry inlet");K.label([0,-0.7,0.4],"Digester with methanogens (no oxygen)",{c:"#86efac"});K.label([0,0.25,0.56],"Gas holder (floating drum)");K.label([0.5,0.85,0],"Gas outlet: biogas to the stove",{c:"#93c5fd"});K.label([1.4,0.05,0.3],"Sludge outlet (used as manure)");
  K.caption("Real 3D model · soil shown see-through so you can look inside");K.view({yaw:-0.35,pitch:0.3})});

/* 13 · Ecological pyramids */
D("bio|13",K=>{const tiers=[[1.7,"#22c55e"],[1.2,"#facc15"],[0.78,"#f97316"],[0.4,"#ef4444"]];tiers.forEach(([w,c],i)=>K.box([-1.0,-0.6+i*0.27,0],[w,0.25,w*0.6],K.mat({c,s:.5})));
  K.arrow([0.05,-0.6,0],[0.05,0.5,0],0.02,K.mat({c:"#fde68a",s:.5}),{head:0.09});
  [[0.5,"#22c55e"],[1.35,"#facc15"]].forEach(([w,c],i)=>K.box([1.4,-0.6+i*0.3,0],[w,0.28,0.5],K.mat({c,s:.5,a:.9})));K.box([1.4,-0.65,0],[1.7,0.04,0.9],K.mat({c:"#0ea5e9",s:.8,a:.35,glass:1}));
  for(let i=0;i<9;i++)K.cone([-1.7+i*0.17,-0.475,0.4],[-1.7+i*0.17,-0.35,0.4],0.04,K.mat({c:"#15803d",s:.2}),{seg:6});
  K.label([-1.0,-0.6,0.5],"Producers at the base (most energy)",{c:"#4ade80"});K.label([-1.0,-0.33,0.36],"Primary consumers (herbivores)",{c:"#fde047"});K.label([-1.0,-0.06,0.24],"Secondary consumers",{c:"#fb923c"});K.label([-1.0,0.21,0.12],"Top carnivores",{c:"#f87171"});
  K.label([0.05,0.0,0],"Only about 10% of energy passes up each level",{c:"#fde68a"});K.label([1.4,-0.3,0.25],"Inverted pyramid of biomass in a pond or sea",{c:"#7dd3fc"});K.tag([1.4,-0.6,0.3],"phytoplankton");K.tag([1.4,-0.3,0.3],"zooplankton");
  K.view({yaw:-0.35,pitch:0.25})});

/* 14 · Mature pollen grain (2-celled), cut open */
D("bio|14",K=>{const c0=-Math.PI/2-0.45,a0=c0+0.8,a1=c0-0.8+TAU,ex=ellP(0.8,0.8,20,0),inn=ellP(0.7,0.7,20,0);K.lathe(ex,K.mat({c:"#f59e0b",s:.5}),{a0,a1,seg:30});K.lathe(inn,K.mat({c:"#fef3c7",s:.3}),{a0,a1,seg:30});
  cutFace(K,ex,inn,a0,K.mat({c:"#fbbf24",s:.2}));cutFace(K,ex,inn,a1,K.mat({c:"#fbbf24",s:.2}));
  for(let i=0;i<90;i++){const y=1-2*(i+0.5)/90,rr=Math.sqrt(1-y*y),t=i*2.4;let ang=Math.atan2(-Math.sin(t),Math.cos(t));const d=[Math.cos(t)*rr,y,Math.sin(t)*rr],th=Math.atan2(-d[2],d[0]);let rel=th-c0;while(rel>Math.PI)rel-=TAU;while(rel<-Math.PI)rel+=TAU;if(Math.abs(rel)<0.9)continue;K.cone(K.v.mul(d,0.79),K.v.mul(d,0.9),0.03,K.mat({c:"#d97706",s:.5}),{seg:6})}
  [[0.6,0.5,-0.3],[-0.75,0.25,-0.2],[0.1,-0.4,-0.7]].forEach(p=>{const n=K.v.norm(p);K.disc(K.v.mul(n,0.805),0.1,K.mat({c:"#7c2d12",s:.2}),{n,seg:16})});
  K.ell([0.1,0.12,0],[0.2,0.17,0.19],K.mat({c:"#7c3aed",s:.6}));K.ell([-0.22,-0.18,0.12],[0.32,0.11,0.11],K.mat({c:"#f9a8d4",s:.5,a:.85}),{yaw:0.3,roll:0.4});K.ell([-0.22,-0.18,0.12],[0.1,0.06,0.06],K.mat({c:"#9d174d",s:.6}),{yaw:0.3,roll:0.4});
  K.label([0.45,0.6,-0.2],"Exine (sporopollenin, spiny)",{c:"#fbbf24"});K.label([0.6*0.805/0.85,0.5*0.805/0.85,-0.3*0.805/0.85],"Germ pore");K.label([-0.6,-0.3,0.2],"Intine (cellulose and pectin)");K.label([0.0,0.5,0.1],"Vegetative cell (large)");K.label([0.1,0.12,0.15],"Vegetative nucleus",{c:"#c4b5fd"});K.label([-0.42,-0.24,0.12],"Generative cell (small)",{c:"#f9a8d4"});K.label([-0.22,-0.18,0.18],"Generative nucleus",{c:"#f472b6"});
  K.view({yaw:-0.45,pitch:0.15})});

/* 15 · Transcription unit */
D("bio|15",K=>{const a=K.helix([-2.0,0,0],[2.0,0,0],0.14,7,220,0),b=K.helix([-2.0,0,0],[2.0,0,0],0.14,7,220,2.4);K.pipe(a,0.028,K.mat({c:"#60a5fa",s:.5}),{seg:6});K.pipe(b,0.028,K.mat({c:"#a78bfa",s:.5}),{seg:6});for(let i=0;i<a.length;i+=4)K.cyl(a[i],b[i],0.012,K.mat({c:"#cbd5e1"}),{seg:5});
  [["Promoter",-1.95,-1.25,"#22c55e"],["Structural gene",-1.15,1.0,"#3b82f6"],["Terminator",1.1,1.85,"#ef4444"]].forEach(([t,x0,x1,c])=>K.cyl([x0,0,0],[x1,0,0],0.21,K.mat({c,s:.6,a:.3,glass:1}),{seg:24}));
  K.arrow([-1.9,0.42,0],[1.9,0.42,0],0.012,K.mat({c:"#93c5fd"}),{wire:1,head:0.08});K.arrow([1.9,-0.42,0],[-1.9,-0.42,0],0.012,K.mat({c:"#c4b5fd"}),{wire:1,head:0.08});K.tag([-2.05,0.42,0],"5′");K.tag([2.05,0.42,0],"3′");K.tag([-2.05,-0.42,0],"3′");K.tag([2.05,-0.42,0],"5′");
  K.ell([-0.35,0.05,0],[0.42,0.32,0.32],K.mat({c:"#f97316",s:.6,a:.45,glass:1}));const m=K.spline([[-0.2,0.05,0.05],[-0.35,0.45,0.15],[-0.75,0.75,0.2],[-1.25,0.8,0.25]],8);K.pipe(m,0.03,K.mat({c:"#fb923c",s:.6}),{seg:6});K.tag([-1.35,0.88,0.25],"5′ of mRNA");
  K.label([-1.6,0.2,0],"Promoter (upstream): RNA polymerase binds",{c:"#4ade80"});K.label([0.5,0.2,0],"Structural gene",{c:"#60a5fa"});K.label([1.5,0.2,0],"Terminator (downstream): transcription ends",{c:"#f87171"});K.label([0.8,0.42,0],"Coding strand (5′ → 3′)",{c:"#93c5fd"});K.label([0.8,-0.42,0],"Template strand (3′ → 5′)",{c:"#c4b5fd"});K.label(m[Math.floor(m.length*0.6)],"mRNA being made",{c:"#fb923c"});K.label([-0.35,-0.2,0.25],"RNA polymerase",{c:"#fb923c"});
  K.view({yaw:-0.2,pitch:0.25})});

/* 16 · Steps of recombinant DNA technology (six stations) */
D("bio|16",K=>{const st=[];for(let i=0;i<6;i++){const a=Math.PI*(1-i/5),p=[1.6*Math.cos(a),0,0.9-1.25*Math.sin(a)];st.push(p);K.cyl(K.v.add(p,[0,-0.12,0]),K.v.add(p,[0,-0.06,0]),0.32,K.mat({c:"#1e293b",s:.4}),{seg:28});K.tag(K.v.add(p,[0,-0.09,0.34]),String(i+1),{big:1})}
  for(let i=0;i<5;i++){const a=st[i],b=st[i+1],m=K.v.add(K.v.lerp(a,b,0.5),[0,-0.08,0.15]);K.wire(K.spline([K.v.add(K.v.lerp(a,b,0.22),[0,-0.08,0]),m,K.v.add(K.v.lerp(a,b,0.78),[0,-0.08,0])],6),0.012,K.mat({c:"#fde68a"}),{arrow:1,head:0.08})}
  let p=st[0];K.cyl(K.v.add(p,[0,0.02,0]),K.v.add(p,[0,0.6,0]),0.09,"glass",{openTop:true,seg:20});K.cyl(K.v.add(p,[0,0.02,0]),K.v.add(p,[0,0.32,0]),0.085,K.mat({c:"#bae6fd",a:.45,glass:1}),{seg:20});K.cyl(K.v.add(p,[0.02,0.25,0]),K.v.add(p,[0.05,0.8,0]),0.012,"glass",{seg:8});for(let k=0;k<6;k++)K.wire([K.v.add(p,[0.02,0.36+k*0.03,0]),K.v.add(p,[0.06*Math.cos(k),0.4+k*0.03,0.05*Math.sin(k)])],0.007,K.mat({c:"#f8fafc"}));
  p=st[1];const h1=K.helix(K.v.add(p,[-0.28,0.25,0]),K.v.add(p,[-0.04,0.25,0]),0.05,1.2,30,0),h2=K.helix(K.v.add(p,[0.06,0.25,0]),K.v.add(p,[0.28,0.25,0]),0.05,1.2,30,1);K.pipe(h1,0.016,K.mat({c:"#60a5fa"}),{seg:5});K.pipe(h2,0.016,K.mat({c:"#60a5fa"}),{seg:5});K.ell(K.v.add(p,[0,0.42,0]),[0.11,0.09,0.09],K.mat({c:"#22c55e",s:.6}));K.ball(K.v.add(p,[0,0.25,0]),0.03,K.glow("#fde047"));
  p=st[2];K.box(K.v.add(p,[0,0.12,0]),[0.42,0.22,0.32],K.mat({c:"#e2e8f0",s:.5}));K.box(K.v.add(p,[0,0.27,-0.12]),[0.42,0.04,0.32],K.mat({c:"#cbd5e1",s:.5}),{pitch:-0.9});for(let k=0;k<4;k++)K.cyl(K.v.add(p,[-0.12+k*0.08,0.23,0.05]),K.v.add(p,[-0.12+k*0.08,0.3,0.05]),0.02,K.mat({c:"#f472b6"}),{seg:8});
  for(let k=0;k<3;k++){const q=K.v.add(p,[-0.15+k*0.15,0.5+0.05*k,0]);K.pipe(K.helix(K.v.add(q,[-0.06,0,0]),K.v.add(q,[0.06,0,0]),0.025,1,16,0),0.01,K.mat({c:"#60a5fa"}),{seg:4})}
  p=st[3];K.torus(K.v.add(p,[0,0.3,0]),0.2,0.035,K.mat({c:"#a78bfa",s:.6}),{n:[0,0,1],seg:30,sides:8});K.torus(K.v.add(p,[0,0.3,0]),0.2,0.042,K.mat({c:"#60a5fa",s:.6}),{n:[0,0,1],seg:10,sides:8,a0:1.2,a1:1.95});
  p=st[4];K.pipe([K.v.add(p,[-0.25,0.28,0]),K.v.add(p,[0.25,0.28,0])],0.13,K.mat({c:"#bbf7d0",s:.6,a:.45,glass:1}),{seg:20});K.ball(K.v.add(p,[-0.25,0.28,0]),0.13,K.mat({c:"#bbf7d0",s:.6,a:.45,glass:1}));K.ball(K.v.add(p,[0.25,0.28,0]),0.13,K.mat({c:"#bbf7d0",s:.6,a:.45,glass:1}));K.torus(K.v.add(p,[0.05,0.28,0]),0.06,0.012,K.mat({c:"#a78bfa"}),{n:[0,0,1],seg:16,sides:5});
  p=st[5];K.lathe([[0.22,0.0],[0.22,0.04],[0.06,0.4],[0.05,0.55]],"glass",{c:p,seg:24});K.lathe([[0.2,0.01],[0.2,0.04],[0.12,0.22],[0.0,0.22]],K.mat({c:"#4ade80",a:.6,glass:1}),{c:p,seg:24});
  const L=["Isolation of DNA","Cutting with restriction enzymes","Amplification of the gene by PCR","Ligation into a vector: recombinant DNA","Insertion into the host cell","Culturing the host: getting the product"];st.forEach((q,i)=>K.label(K.v.add(q,[0,0.5,0]),(i+1)+". "+L[i]));
  K.view({yaw:-0.05,pitch:0.55})});

/* 17 · Population growth curves */
D("bio|17",K=>{const G=K.graph({x:[0,10],y:[0,5.5],w:2.6,h:1.8,xl:"time",yl:"population N",grid:[2,1]});G.curve(t=>{const v=0.2*Math.exp(0.55*t);return v>5.3?NaN:v},0,10,K.glow("#f87171"),0.025);
  const Kc=4,lg=t=>Kc/(1+(Kc/0.2-1)*Math.exp(-0.95*t));G.curve(lg,0,10,K.glow("#4ade80"),0.025,80,0.0);const a=G.P(0,Kc,0),b=G.P(10,Kc,0);K.box(K.v.lerp(a,b,0.5),[b[0]-a[0],0.012,0.5],K.mat({c:"#fde68a",s:.4,a:.3,glass:1}));K.tag(G.P(10.3,Kc),"K");
  K.label(G.P(5.4,0.2*Math.exp(0.55*5.4)),"a: Exponential (J-shaped): dN/dt = rN",{c:"#f87171"});K.label(G.P(4.2,lg(4.2)),"b: Logistic (S-shaped): dN/dt = rN(K − N)/K",{c:"#4ade80"});K.label(G.P(8.5,Kc),"Carrying capacity K",{c:"#fde68a"});K.label(G.P(0.8,lg(0.8)),"Lag phase");K.label(G.P(3.0,lg(3.0)),"Log (exponential) phase");K.label(G.P(9,lg(9)),"Stationary phase");
  K.view({yaw:-0.25,pitch:0.15})});

/* 18 · Age pyramids */
D("bio|18",K=>{const grp=i=>i<2?"#22c55e":i<4?"#3b82f6":"#94a3b8",pyr=(cx,W,t)=>{W.forEach((w,i)=>{const y=-0.55+i*0.16;[-1,1].forEach(s=>K.box([cx+s*(w/4+0.02),y,0],[w/2,0.14,0.3],K.mat({c:grp(i),s:.5})))});K.tag([cx,-0.78,0.2],t,{big:1})};
  pyr(-1.35,[1.0,0.86,0.72,0.56,0.4,0.24],"Expanding");pyr(0,[0.72,0.7,0.67,0.62,0.52,0.32],"Stable");pyr(1.35,[0.42,0.52,0.6,0.62,0.56,0.42],"Declining");
  K.label([-1.35,-0.47,0.15],"Pre-reproductive age group (base)",{c:"#4ade80"});K.label([0,-0.15,0.15],"Reproductive age group (middle)",{c:"#60a5fa"});K.label([1.35,0.25,0.15],"Post-reproductive age group (top)",{c:"#cbd5e1"});
  K.label([-1.35,0.25,0],"Expanding (triangular): growing population");K.label([0,0.3,0],"Stable (bell-shaped)");K.label([1.35,-0.55,0],"Declining (urn-shaped): shrinking population");
  K.view({yaw:-0.2,pitch:0.2})});

/* bio11|0 · Human heart, sectional view (front wall removed) */
D("bio11|0",K=>{const prof=[[0,-1.0],[0.25,-0.86],[0.5,-0.56],[0.68,-0.22],[0.74,0.08],[0.68,0.33],[0.48,0.52],[0.0,0.6]];K.lathe(prof,K.mat({c:"#b3444f",s:.4}),{a0:0,a1:Math.PI,seg:24});cutFace(K,prof,prof.map(([r,y])=>[r*0.86,y*0.95]),0,K.mat({c:"#c9555f",s:.2}));cutFace(K,prof,prof.map(([r,y])=>[r*0.86,y*0.95]),Math.PI,K.mat({c:"#c9555f",s:.2}));
  K.ell([-0.33,0.24,0.02],[0.25,0.21,0.16],K.mat({c:"#3b5bdb",s:.5}));K.ell([-0.22,-0.32,0.05],[0.25,0.38,0.16],K.mat({c:"#4c6ef5",s:.5}));K.ell([0.32,0.3,-0.05],[0.22,0.18,0.15],K.mat({c:"#e03131",s:.5}));K.ell([0.24,-0.34,0.02],[0.22,0.42,0.16],K.mat({c:"#f03e3e",s:.5}));
  K.box([0.01,-0.3,0.04],[0.08,0.78,0.36],K.mat({c:"#a3333e",s:.3}));const flap=(c,n,col)=>{for(let k=0;k<n;k++){const a=k*TAU/n;K.cone(K.v.add(c,[0.06*Math.cos(a),0.02,0.04*Math.sin(a)]),K.v.add(c,[0.02*Math.cos(a),-0.12,0.015*Math.sin(a)+0.02]),0.04,K.mat({c:col,s:.4}),{seg:6})}};flap([-0.28,0.03,0.12],3,"#f1f5f9");flap([0.28,0.06,0.08],2,"#f1f5f9");
  const ao=K.spline([[0.1,0.1,0.06],[0.05,0.6,0.06],[0.2,0.92,-0.05],[0.45,0.8,-0.3],[0.48,0.3,-0.38],[0.48,-0.4,-0.4]],8);K.pipe(ao,0.1,K.mat({c:"#e03131",s:.6}),{seg:14});[0.7,0.82].forEach((f,i)=>K.pipe([ao[Math.floor(ao.length*0.3)],K.v.add(ao[Math.floor(ao.length*0.3)],[i*0.15-0.1,0.35,0])],0.035,K.mat({c:"#e03131",s:.6}),{seg:8}));
  const pt=K.spline([[-0.08,0.05,0.18],[-0.03,0.45,0.22],[0.0,0.6,0.15]],6);K.pipe(pt,0.085,K.mat({c:"#4c6ef5",s:.6}),{seg:12});K.pipe(K.spline([[0,0.6,0.15],[-0.35,0.66,0.0],[-0.75,0.62,-0.1]],6),0.06,K.mat({c:"#4c6ef5",s:.6}),{seg:10});K.pipe(K.spline([[0,0.6,0.15],[0.35,0.68,0.05],[0.72,0.62,-0.05]],6),0.06,K.mat({c:"#4c6ef5",s:.6}),{seg:10});
  [[0.85,0.38,-0.2],[0.85,0.22,-0.22],[-0.55,0.36,-0.3],[-0.55,0.22,-0.3]].forEach(p=>K.pipe(K.spline([p,K.v.lerp(p,[0.32,0.3,-0.1],0.5),[0.32,0.3,-0.12]],5),0.04,K.mat({c:"#e8590c",s:.6}),{seg:8}));
  K.pipe([[-0.38,1.0,0.0],[-0.36,0.6,0.0],[-0.35,0.4,0.02]],0.09,K.mat({c:"#364fc7",s:.6}),{seg:12});K.pipe([[-0.36,-0.95,-0.05],[-0.35,-0.3,-0.02],[-0.34,0.08,0.0]],0.09,K.mat({c:"#364fc7",s:.6}),{seg:12});
  K.ball([-0.45,0.42,0.12],0.04,K.glow("#fde047"));K.ball([-0.07,0.0,0.14],0.035,K.glow("#fde047"));K.wire([[-0.07,0.0,0.14],[0.0,-0.3,0.23],[0.0,-0.75,0.2]],0.008,K.glow("#fde047",0.8));
  K.ell([0.0,0.1,0.15],[0.05,0.05,0.05],K.mat({c:"#f8fafc",s:.4}));K.ell([0.07,0.18,0.12],[0.05,0.05,0.05],K.mat({c:"#f8fafc",s:.4}));
  K.label([-0.33,0.24,0.18],"Right and left atria",{c:"#91a7ff"});K.label([-0.22,-0.32,0.2],"Right and left ventricles",{c:"#91a7ff"});K.label([-0.28,0.0,0.14],"Tricuspid (right) and bicuspid (left) valves");K.label([0.0,0.12,0.16],"Semilunar valves");K.label(ao[Math.floor(ao.length*0.45)],"Aorta",{c:"#ff8787"});K.label(K.v.add(pt[3],[-0.3,0.08,-0.1]),"Pulmonary artery and veins",{c:"#748ffc"});K.label([-0.37,0.85,0],"Vena cavae (superior and inferior)",{c:"#748ffc"});K.label([-0.45,0.42,0.12],"SA node (pacemaker) and AV node",{c:"#fde047"});
  K.caption("Real 3D model · simplified heart, front wall removed");K.view({yaw:0.05,pitch:0.1})});

/* bio11|1 · Nephron */
D("bio11|1",K=>{const C=[-0.75,0.62,0],cap=[];for(let i=0;i<=14;i++){const t=Math.PI-i/14*(Math.PI*0.78);cap.push([0.3*Math.sin(t),0.3*Math.cos(t)])}K.lathe(cap,K.mat({c:"#fde68a",s:.5,a:.55}),{c:C,seg:28});K.lathe(cap.map(([r,y])=>[r*0.8,y*0.8]),K.mat({c:"#fef3c7",s:.3,a:.35}),{c:C,seg:24});
  const r=rng(11),gp=[];for(let i=0;i<22;i++){const u=r()*2-1,a=r()*TAU,rr=Math.sqrt(1-u*u)*0.17;gp.push([C[0]+rr*Math.cos(a),C[1]+u*0.15,C[2]+rr*Math.sin(a)])}K.pipe(K.spline([[C[0]-0.08,C[1]+0.5,0]].concat(gp,[[C[0]+0.08,C[1]+0.5,0]]),4),0.025,K.mat({c:"#e03131",s:.6}),{seg:6});
  K.pipe([[C[0]-0.2,1.3,0],[C[0]-0.08,C[1]+0.5,0]],0.04,K.mat({c:"#e03131",s:.6}),{seg:10});const ef=K.spline([[C[0]+0.08,C[1]+0.5,0],[C[0]+0.25,1.25,0],[0.0,1.05,0.15],[0.25,0.6,0.15]],6);K.pipe(ef,0.03,K.mat({c:"#c92a2a",s:.6}),{seg:8});
  const pct=K.spline([[C[0]+0.12,C[1]-0.28,0],[-0.45,0.25,0.05],[-0.2,0.45,0.0],[-0.35,0.62,0.05],[-0.05,0.7,0.0],[0.05,0.45,0.05],[0.05,0.2,0]],8);K.pipe(pct,0.045,K.mat({c:"#fab005",s:.5}),{seg:10});
  const loop=K.spline([[0.05,0.2,0],[0.05,-0.4,0],[0.06,-1.05,0],[0.17,-1.2,0],[0.28,-1.05,0],[0.3,-0.4,0],[0.3,0.25,0]],8);K.pipe(loop,0.035,K.mat({c:"#ffd43b",s:.5}),{seg:10,rf:t=>t>0.55?1.3:0.85});
  const dct=K.spline([[0.3,0.25,0],[0.5,0.5,0.05],[0.35,0.7,0.0],[0.6,0.85,0.05],[0.75,0.6,0],[0.85,0.55,0]],8);K.pipe(dct,0.045,K.mat({c:"#f59f00",s:.5}),{seg:10});K.pipe([[0.85,1.1,0],[0.85,0.55,0],[0.85,-1.3,0]],0.065,K.mat({c:"#b197fc",s:.5}),{seg:12});
  K.pipe(K.spline([[0.25,0.6,0.15],[-0.05,0.3,0.15],[-0.06,-1.0,0.15],[0.17,-1.32,0.15],[0.4,-1.0,0.15],[0.4,0.2,0.15],[0.6,0.5,0.15]],8),0.016,K.mat({c:"#e03131",s:.6}),{seg:6});
  K.label(C,"Glomerulus (knot of capillaries)",{c:"#ff8787"});K.label([C[0]-0.3,C[1],0],"Bowman's capsule",{c:"#fde68a"});K.label(pct[Math.floor(pct.length*0.5)],"PCT (proximal convoluted tubule)",{c:"#fab005"});K.label(loop[Math.floor(loop.length*0.25)],"Loop of Henle: descending limb…",{c:"#ffd43b"});K.label(loop[Math.floor(loop.length*0.78)],"…and ascending limb",{c:"#ffd43b"});
  K.label(dct[Math.floor(dct.length*0.5)],"DCT (distal convoluted tubule)",{c:"#f59f00"});K.label([0.85,-0.6,0],"Collecting duct",{c:"#b197fc"});K.label([-0.06,-0.6,0.15],"Vasa recta (capillaries along the loop)",{c:"#ff8787"});
  K.view({yaw:-0.25,pitch:0.15})});

/* bio11|2 · Neuron, with a nerve impulse running along the axon */
D("bio11|2",K=>{const S=[-1.25,0,0],r=rng(2);K.ell(S,[0.32,0.27,0.25],K.mat({c:"#a78bfa",s:.6,a:.72}));K.ball([-1.27,0.02,0],0.11,K.mat({c:"#5b21b6",s:.7}));K.ball([-1.25,0.03,0.07],0.035,K.mat({c:"#1e1b4b"}));
  for(let i=0;i<18;i++){const u=r()*2-1,a=r()*TAU,rr=Math.sqrt(1-u*u);K.ball([S[0]+0.3*rr*Math.cos(a),S[1]+0.25*u,S[2]+0.23*rr*Math.sin(a)],0.018,K.mat({c:"#3b0764"}))}
  const den=K.mat({c:"#c4b5fd",s:.5}),br=(p,d,L,rad,dep)=>{const e=K.v.add(p,K.v.mul(d,L)),mid=K.v.add(K.v.lerp(p,e,0.5),[(r()-0.5)*L*0.2,(r()-0.5)*L*0.2,(r()-0.5)*L*0.2]);K.pipe(K.spline([p,mid,e],4),rad,den,{seg:6,rf:t=>1-0.35*t});if(dep>0)[-0.5,0.5].forEach(s=>{const[u,v]=K.v.frame(d),nd=K.v.norm(K.v.add(d,K.v.add(K.v.mul(u,s*0.9),K.v.mul(v,(r()-0.5)*0.6))));br(e,nd,L*0.65,rad*0.62,dep-1)})};
  [[-1,0.4,0.1],[-0.8,-0.6,0.2],[-0.3,0.95,-0.2],[-0.4,-0.85,-0.35],[-0.9,0.1,-0.5],[-0.6,0.3,0.7]].forEach(d=>{const n=K.v.norm(d);br(K.v.add(S,[n[0]*0.28,n[1]*0.24,n[2]*0.22]),n,0.38,0.035,2)});
  K.cone([-0.98,0,0],[-0.8,0,0],0.09,den,{seg:12});const ax=K.spline([[-0.8,0,0],[0.0,0.05,0],[0.8,-0.05,0],[1.45,0.0,0]],10);K.pipe(ax,0.035,K.mat({c:"#ddd6fe",s:.5}),{seg:8});
  for(let x=-0.7;x<1.3;x+=0.34){const p=[x+0.14,0.02*Math.sin(x*3),0];K.ell(p,[0.14,0.085,0.085],K.mat({c:"#f8fafc",s:.7}))}
  [[0.4,0.35],[0.5,0.0],[0.4,-0.35],[0.25,0.2],[0.25,-0.2]].forEach(([dx,dy])=>{const e=[1.45+dx,dy,dy*0.3];K.pipe(K.spline([[1.45,0,0],[1.55+dx*0.4,dy*0.5,0],e],4),0.02,den,{seg:6});K.ball(e,0.055,K.mat({c:"#f472b6",s:.7}))});
  K.flow(ax,{n:2,speed:0.35,r:0.06,m:K.glow("#fde047")});
  K.label([-1.4,0.55,0],"Dendrites (receive signals)",{c:"#c4b5fd"});K.label([-1.25,0.2,0.2],"Cell body (cyton) with Nissl's granules",{c:"#a78bfa"});K.label([0.0,0.05,0],"Axon (impulse travels this way)",{c:"#fde047"});K.label([0.32,0.08,0],"Myelin sheath");K.label([0.48,0.0,0],"Node of Ranvier (gap)");K.label([1.95,0.0,0],"Axon terminals and synaptic knobs",{c:"#f472b6"});
  K.view({yaw:-0.2,pitch:0.2})});

/* bio11|3 · Sarcomere (filaments in a hexagonal bundle) */
D("bio11|3",K=>{[-1.1,1.1].forEach(x=>K.cyl([x-0.02,0,0],[x+0.02,0,0],0.55,K.mat({c:"#f472b6",s:.5}),{seg:6}));K.cyl([-0.012,0,0],[0.012,0,0],0.5,K.mat({c:"#c084fc",s:.5,a:.7}),{seg:6});
  const thick=[[0,0]].concat([0,1,2,3,4,5].map(k=>[0.3*Math.cos(k*Math.PI/3),0.3*Math.sin(k*Math.PI/3)]));thick.forEach(([y,z])=>{K.cyl([-0.65,y,z],[0.65,y,z],0.035,K.mat({c:"#6d28d9",s:.6}),{seg:8});for(let x=-0.6;x<=0.6;x+=0.1){if(Math.abs(x)<0.13)continue;const a=x*21,d=[Math.cos(a),Math.sin(a)];K.ball([x,y+d[0]*0.055,z+d[1]*0.055],0.018,K.mat({c:"#a78bfa",s:.5}))}});
  const thin=[];for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;thin.push([0.17*Math.cos(a),0.17*Math.sin(a)]);thin.push([0.45*Math.cos(a),0.45*Math.sin(a)])}
  thin.forEach(([y,z])=>{K.cyl([-1.1,y,z],[-0.2,y,z],0.016,K.mat({c:"#fb7185",s:.5}),{seg:6});K.cyl([0.2,y,z],[1.1,y,z],0.016,K.mat({c:"#fb7185",s:.5}),{seg:6})});
  K.box([0,0,0],[1.3,1.0,1.0],K.mat({c:"#7c3aed",s:.3,a:.08}));K.box([0,0,0],[0.4,1.02,1.02],K.mat({c:"#fde68a",s:.3,a:.1}));
  const br=(x0,x1,y,t,c)=>{K.wire([[x0,y,0],[x1,y,0]],0.007,K.mat({c}),{arrow:2,head:0.05});K.tag([(x0+x1)/2,y+0.09,0],t,{c})};br(-0.65,0.65,0.78,"A band","#c4b5fd");br(-1.1,-0.65,0.78,"I band","#fda4af");br(0.65,1.1,0.78,"I band","#fda4af");br(-0.2,0.2,-0.75,"H zone","#fde68a");
  K.label([-1.1,0.4,0.3],"Z line (ends of the sarcomere)",{c:"#f472b6"});K.label([0,0.78,0],"A band: whole length of the thick filaments",{c:"#c4b5fd"});K.label([-0.9,0.78,0],"I band: thin filaments only",{c:"#fda4af"});K.label([0,-0.75,0],"H zone: thick filaments only",{c:"#fde68a"});K.label([0,0.48,0.1],"M line (middle)",{c:"#c084fc"});K.label([-0.5,0.17*Math.sin(Math.PI/6),0.17*Math.cos(Math.PI/6)],"Actin (thin) and myosin (thick) filaments",{c:"#fb7185"});
  K.view({yaw:-0.5,pitch:0.3})});

/* bio11|4 · Human brain, sagittal section (medial face towards you) */
D("bio11|4",K=>{const OUT=th=>{const a=1.0+0.08*Math.cos(th*2)-0.06*Math.cos(th),b=0.72+0.06*Math.sin(th*3);return [a*Math.cos(th),-0.05+b*Math.sin(th)]};
  const g=(u,v)=>0.07*Math.sin(u*34+Math.sin(v*5)*2)*Math.sin(v*9+u*3)+0.03*Math.sin(u*61+v*17);
  K.surf((u,v)=>{const th=Math.PI*u,ph=Math.PI/2*v,o=OUT(th),k=1+g(u,v);return [o[0]*(0.92+0.08*Math.cos(ph))*k,(-0.05+(o[1]+0.05)*Math.cos(ph))*k,-0.6*Math.sin(th)*Math.sin(ph)*k]},56,14,K.mat({c:"#f4a7b9",s:.35}),{two:true});
  const IC=[0.05,0.08],IN=th=>{const o=OUT(th);return [IC[0]+(o[0]-IC[0])*0.42,IC[1]+(o[1]-IC[1])*0.42]};
  K.surf((u,v)=>{const th=Math.PI*(0.02+0.96*u),o=OUT(th),n=IN(th),x=n[0]+(o[0]-n[0])*v,y=n[1]+(o[1]-n[1])*v,rid=Math.pow(Math.abs(Math.sin(v*8.5+0.9*Math.sin(u*17))),0.55);return [x,y,0.004+0.045*rid*Math.sin(Math.PI*Math.min(1,v*1.15))]},60,14,K.mat({c:"#f5b3c3",s:.35}),{two:true});
  const core=[];for(let i=0;i<=40;i++)core.push([...IN(Math.PI*(0.02+0.96*i/40)),0.004]);core.push([IC[0]+0.5,-0.06,0.004],[IC[0]-0.5,-0.06,0.004]);K.poly(core,K.mat({c:"#f9d0da",s:.2}));
  K.pipe(K.spline([[-0.45,0.16,0.03],[-0.2,0.3,0.03],[0.2,0.31,0.03],[0.5,0.2,0.03],[0.56,0.06,0.03],[0.42,0.03,0.03]],8),0.05,K.mat({c:"#f8fafc",s:.5}),{seg:8,bias:0.25});
  K.ell([0.05,0.09,0.03],[0.19,0.11,0.06],K.mat({c:"#c084fc",s:.5}),{bias:0.3});K.ell([-0.15,-0.05,0.03],[0.1,0.06,0.05],K.mat({c:"#60a5fa",s:.5}),{bias:0.3});
  K.ell([0.12,-0.3,0.0],[0.13,0.12,0.12],K.mat({c:"#fb923c",s:.4}));K.pipe([[0.15,-0.38,0],[0.2,-0.6,0],[0.22,-0.95,0]],0.075,K.mat({c:"#f59e0b",s:.4}),{seg:12,rf:t=>1-0.35*t});K.pipe([[0.05,-0.08,0],[0.1,-0.22,0]],0.07,K.mat({c:"#fdba74",s:.4}),{seg:10});
  K.surf((u,v)=>{const th=Math.PI*(0.1+1.8*u),ph=Math.PI/2*v,rib=1+0.06*Math.sin(u*70);return [0.66+0.36*Math.cos(th)*rib,-0.34+0.22*Math.sin(th)*rib*Math.cos(ph)*0.9,-0.32*Math.sin(ph)*rib]},44,8,K.mat({c:"#e879a0",s:.35}),{two:true});
  const cf=[];for(let i=0;i<=24;i++){const th=Math.PI*(0.1+1.8*i/24);cf.push([0.66+0.36*Math.cos(th),-0.34+0.22*Math.sin(th),0.004])}K.poly(cf,K.mat({c:"#f3b6c8",s:.2}));
  for(let k=0;k<5;k++){const a=-0.9+k*0.45;K.wire([[0.62,-0.34,0.008],[0.62+0.28*Math.cos(a),-0.34+0.17*Math.sin(a),0.008]],0.012,K.mat({c:"#fff1f5"}),{bias:0.3})}
  K.label([-0.62,0.42,0.03],"Cerebrum (folded surface)",{c:"#f9a8d4"});K.label([-0.2,0.3,0.03],"Corpus callosum (joins the two halves)");K.label([0.05,0.09,0.03],"Thalamus",{c:"#c084fc"});K.label([-0.15,-0.05,0.03],"Hypothalamus",{c:"#60a5fa"});K.label([0.85,-0.34,0],"Cerebellum (balance)",{c:"#f472b6"});K.label([0.12,-0.3,0.1],"Pons",{c:"#fb923c"});K.label([0.2,-0.7,0],"Medulla oblongata",{c:"#f59e0b"});
  K.view({yaw:0.42,pitch:0.15})});

D("bio11|5",K=>{const prof=[];for(let i=0;i<=16;i++){const x=-1.1+2.2*i/16;prof.push([0.52*Math.sqrt(Math.max(0,1-(x/1.1)**2)),x])}const cc=Math.PI-0.5,a0=cc+0.75,a1=cc-0.75+TAU;K.lathe(prof,K.mat({c:"#86efac",s:.6,a:.35,glass:1}),{axis:[1,0,0],a0,a1,seg:26});K.lathe(prof.map(([r,y])=>[r*0.9,y*0.96]),K.mat({c:"#bbf7d0",s:.4,a:.3,glass:1}),{axis:[1,0,0],a0,a1,seg:26});
  const gr=[[-0.65,0.05,-0.1],[-0.3,-0.12,0.1],[0.05,0.1,-0.05],[0.4,-0.08,0.08],[0.72,0.06,-0.06],[-0.05,-0.2,-0.2]];gr.forEach(([x,y,z])=>{for(let k=0;k<6;k++){const yy=y-0.12+k*0.045;K.cyl([x,yy,z],[x,yy+0.032,z],0.1,K.mat({c:"#15803d",s:.5}),{seg:16})}});
  for(let i=0;i<gr.length-1;i++){const a=gr[i],b=gr[i+1];K.pipe([[a[0],a[1]+0.0,a[2]],[(a[0]+b[0])/2,(a[1]+b[1])/2+0.06,(a[2]+b[2])/2],[b[0],b[1],b[2]]],0.012,K.mat({c:"#4ade80",s:.4}),{seg:6})}
  const r=rng(5);for(let i=0;i<20;i++)K.ball([-0.9+r()*1.8,(r()-0.5)*0.5,(r()-0.5)*0.5*0.8],0.012,K.mat({c:"#fef08a"}));
  K.label([-0.6,0.42,0.2],"Outer and inner membrane",{c:"#86efac"});K.label([0.05,0.1,-0.05],"Grana (stacks of thylakoids)",{c:"#4ade80"});K.label([0.22,0.05,0.02],"Stroma lamellae (join the grana)");K.label([0.55,-0.25,0.15],"Stroma (fluid with enzymes)");
  K.view({yaw:-0.35,pitch:0.35})});

/* bio11|6 · Mitochondrion (cut open) */
D("bio11|6",K=>{const prof=[];for(let i=0;i<=20;i++){const x=-1.15+2.3*i/20,e=Math.max(0,Math.abs(x)-0.7);prof.push([e>0?Math.sqrt(Math.max(0,0.45*0.45-e*e)):0.45,x])}const cc=Math.PI-0.5,a0=cc+0.8,a1=cc-0.8+TAU;
  K.lathe(prof,K.mat({c:"#fdba74",s:.5,a:.35,glass:1}),{axis:[1,0,0],a0,a1,seg:26});K.lathe(prof.map(([r,y])=>[Math.max(0,r-0.06),y*0.95]),K.mat({c:"#fb923c",s:.4}),{axis:[1,0,0],a0,a1,seg:26});K.lathe(prof.map(([r,y])=>[Math.max(0,r-0.08),y*0.93]),K.mat({c:"#fecaca",s:.3,a:.3}),{axis:[1,0,0],a0,a1,seg:20});
  const r=rng(6);for(let i=0;i<8;i++){const x=-0.72+i*0.2,top=i%2===0,s=top?1:-1;K.surf((u,v)=>{const z=(u-0.5)*0.62,depth=0.34*v,y=s*(0.36-depth);return [x+0.03*Math.sin(u*6),y,z*Math.sqrt(1-v*0.4)]},8,5,K.mat({c:"#f97316",s:.5}),{two:true});
    for(let k=0;k<4;k++){const z=(r()-0.5)*0.4,y=s*(0.32-r()*0.25);K.cyl([x,y,z],[x+0.05,y,z],0.005,"#fff7ed",{seg:4});K.ball([x+0.07,y,z],0.02,K.mat({c:"#fde047",s:.6}))}}
  for(let i=0;i<14;i++)K.ball([-0.9+r()*1.8,(r()-0.5)*0.4,(r()-0.5)*0.4],0.012,K.mat({c:"#7c2d12"}));
  K.label([-0.7,0.45,0.1],"Outer membrane",{c:"#fdba74"});K.label([0.1,0.36,0.0],"Inner membrane folded into cristae",{c:"#fb923c"});K.label([0.25,0.0,0.0],"Matrix");K.label([-0.05,-0.3,0.1],"F₀–F₁ particles (make ATP)",{c:"#fde047"});
  K.view({yaw:-0.35,pitch:0.4})});

/* bio11|7 · Plant cell (see-through wall) */
D("bio11|7",K=>{K.box([0,0,0],[2.1,1.45,1.25],K.mat({c:"#4ade80",s:.4,a:.18,glass:1}));K.box([0,0,0],[1.94,1.3,1.1],K.mat({c:"#86efac",s:.3,a:.14,glass:1}));K.box([0,0,0],[1.88,1.24,1.04],K.mat({c:"#fef9c3",s:.4,a:.12,glass:1}));
  K.ell([0.2,-0.05,0],[0.62,0.42,0.36],K.mat({c:"#60a5fa",s:.9,sh:60,a:.35,glass:1}));K.ball([-0.62,0.28,0.18],0.22,K.mat({c:"#7c3aed",s:.6}));K.ball([-0.58,0.33,0.33],0.07,K.mat({c:"#2e1065",s:.6}));
  const r=rng(7);for(let i=0;i<10;i++){const side=i%5,p=[(r()-0.5)*1.6,(r()-0.5)*1.0,(r()-0.5)*0.85];if(side===0)p[1]=0.5;if(side===1)p[1]=-0.5;if(side===2)p[0]=0.82;if(side===3)p[2]=0.42;K.ell(p,[0.13,0.065,0.08],K.mat({c:"#16a34a",s:.6}),{yaw:r()*3,roll:r()*1.5})}
  for(let i=0;i<6;i++){const p=[(r()-0.5)*1.5,(r()-0.5)*1.0,(r()-0.5)*0.8];if(Math.abs(p[0]-0.2)<0.6&&Math.abs(p[1])<0.4)p[1]=0.48*(p[1]<0?-1:1);K.ell(p,[0.1,0.045,0.045],K.mat({c:"#f97316",s:.6}),{yaw:r()*3,pitch:r()})}
  K.label([-1.05,0.6,0.62],"Cell wall (cellulose)",{c:"#4ade80"});K.label([0.94,-0.5,0.52],"Plasma membrane",{c:"#fef08a"});K.label([-0.62,0.28,0.4],"Nucleus (with nucleolus)",{c:"#a78bfa"});K.label([0.2,-0.05,0.36],"Large central vacuole",{c:"#60a5fa"});K.label([0.5,0.5,0.1],"Chloroplast",{c:"#4ade80"});K.label([-0.4,-0.48,0.2],"Mitochondria",{c:"#fb923c"});
  K.view({yaw:-0.45,pitch:0.3})});

})();
