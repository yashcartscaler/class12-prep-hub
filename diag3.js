/* Even more labelled schematic diagrams (Round A, Dec 2026): Class 12 Geography and Psychology (new lists) and
   Class 12 Biology (pollen grain, transcription unit, recombinant DNA steps, population growth curves, age pyramids).
   Hand-drawn SVG, simplified for learning the labels. No maps of real places.
   window.DIAGX[subject] gets [name, labels]; pictures go into window.DIAGSVG, key points into window.DIAGINFO and
   "what each label is" into window.DIAGPARTS, all under the matching "subject|index" keys. */
(function(){
const D=window.DIAGSVG=window.DIAGSVG||{},I=window.DIAGINFO=window.DIAGINFO||{},X=window.DIAGX=window.DIAGX||{},PT=window.DIAGPARTS=window.DIAGPARTS||{};
const W=440;
const S=(h,b)=>`<svg viewBox="-110 -6 ${W+220} ${h+12}" class="dgsvg" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const T=(x,y,t,a="start",cl="")=>`<text x="${x}" y="${y}" text-anchor="${a}" class="dl ${cl}">${t}</text>`;
const TV=(x,y,t,cl="sm")=>`<text x="${x}" y="${y}" text-anchor="middle" class="dl ${cl}" transform="rotate(-90 ${x} ${y})">${t}</text>`;
const L=(x1,y1,x2,y2,cl="ds")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cl}"/>`;
const LS=(x1,y1,x2,y2,st)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="${st}"/>`;
const P=(d,cl="ds",st="")=>`<path d="${d}" class="${cl}"${st?` style="${st}"`:""}/>`;
const Ci=(x,y,r,cl="ds",st="")=>`<circle cx="${x}" cy="${y}" r="${r}" class="${cl}"${st?` style="${st}"`:""}/>`;
const E=(x,y,rx,ry,cl="ds",st="")=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" class="${cl}"${st?` style="${st}"`:""}/>`;
const R=(x,y,w,h,cl="ds",rx=0,st="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cl}"${st?` style="${st}"`:""}/>`;
const Lb=(px,py,tx,ty,t,cl="")=>`${L(px,py,tx,ty-3,"lead")}<circle cx="${px}" cy="${py}" r="2" class="dot"/>${T(tx+(tx>=px?3:-3),ty,t,tx>=px?"start":"end",cl)}`;
const AH=(x,y,ang)=>{const h=7;return `<path d="M${x} ${y} L${(x-h*Math.cos(ang-0.4)).toFixed(1)} ${(y-h*Math.sin(ang-0.4)).toFixed(1)} L${(x-h*Math.cos(ang+0.4)).toFixed(1)} ${(y-h*Math.sin(ang+0.4)).toFixed(1)} Z" class="ah"/>`};
const Ar=(x1,y1,x2,y2,cl="ds")=>`${L(x1,y1,x2,y2,cl)}${AH(x2,y2,Math.atan2(y2-y1,x2-x1))}`;
const pts=(f,a,b,st)=>{let d="";for(let t=a;t<=b+1e-9;t+=st){const [x,y]=f(t);d+=(d?" L":"M")+x.toFixed(1)+" "+y.toFixed(1)}return d};
const rng=seed=>{let s=seed>>>0;return ()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}};
const inPoly=(x,y,pg)=>{let c=false;for(let i=0,j=pg.length-1;i<pg.length;j=i++){const [xi,yi]=pg[i],[xj,yj]=pg[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c};
const poly=(pg,dx,dy)=>"M"+pg.map(([x,y])=>(x+dx)+" "+(y+dy)).join(" L")+" Z";
const BLUE="#2563eb",PINK="#db2777",GREEN="#16a34a",AMBER="#d97706",VIO="#7c3aed";
const curve=(col,w=2.8)=>`fill:none;stroke:${col};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round`;
const BASE={bio:14,geo:0,psy:0};
const add=(s,name,labels,svg,info,parts)=>{const L0=(X[s]=X[s]||[]);const k=s+"|"+((BASE[s]||0)+L0.length);L0.push([name,labels]);D[k]=svg;if(info)I[k]=info;if(parts)PT[k]=parts;return k};

/* ================= GEOGRAPHY (Class 12) ================= */
/* geo|0 Demographic transition */
(function(){
  const B=x=>x<170?62+5*Math.sin(Math.PI*(x-30)/35):x<320?(()=>{const t=(x-170)/150,s=t*t*(3-2*t);return 62+128*s})():190+3*Math.sin(Math.PI*(x-320)/30);
  const Dd=x=>x<150?74+12*Math.sin(Math.PI*(x-30)/40):x<240?(()=>{const t=(x-150)/90,s=t*t*(3-2*t);return 74+131*s})():x<320?205:205+3*Math.sin(Math.PI*(x-320)/25);
  const Pp=x=>236-150/(1+Math.exp(-(x-245)/24));
  let shade="M150 "+B(150).toFixed(1);for(let x=152;x<=320;x+=2)shade+=" L"+x+" "+B(x).toFixed(1);for(let x=320;x>=150;x-=2)shade+=" L"+x+" "+Dd(x).toFixed(1);shade+=" Z";
  const svg=S(300,
    P(shade,"fa")+L(30,250,440,250)+L(30,250,30,22)+AH(30,22,-Math.PI/2)+AH(440,250,0)+
    L(150,24,150,250,"dash")+L(320,24,320,250,"dash")+
    T(90,14,"Stage 1","middle")+T(235,14,"Stage 2","middle")+T(380,14,"Stage 3","middle")+
    T(90,34,"high birth and death","middle","sm")+T(235,34,"death rate falls first","middle","sm")+T(380,34,"low birth and death","middle","sm")+
    P(pts(x=>[x,Pp(x)],30,440,4),"",curve(GREEN,2.4)+";stroke-dasharray:7 4")+
    P(pts(x=>[x,B(x)],30,440,2),"",curve(BLUE))+P(pts(x=>[x,Dd(x)],30,440,2),"",curve(PINK))+
    Lb(250,165,334,152,"Widest gap: fast growth")+T(337,166,"(population explosion)","start","sm")+
    T(440,266,"Time →","end","sm")+TV(16,136,"Birth and death rates (per 1,000 a year)")+
    LS(36,282,60,282,curve(BLUE))+T(64,286,"Birth rate","start","sm")+LS(140,282,164,282,curve(PINK))+T(168,286,"Death rate","start","sm")+
    LS(244,282,268,282,curve(GREEN,2.4)+";stroke-dasharray:7 4")+T(272,286,"Total population","start","sm")+R(368,276,18,11,"fa")+T(390,286,"Natural increase","start","sm"));
  add("geo","Demographic transition model",["Stage 1: high birth rate and high death rate","Stage 2: death rate falls, birth rate stays high","Stage 3: low birth rate and low death rate","Birth rate curve","Death rate curve","Total population curve","Gap between the curves = natural increase"],svg,
    {about:"As a society changes from rural and agricultural to urban, industrial and literate, first the death rate falls (better food, sanitation and medicine) and later the birth rate falls. Population grows fastest in Stage 2, when the gap between the two rates is widest.",
     f:["Natural increase = birth rate − death rate","Stage 1: slow growth (high, fluctuating rates)","Stage 2: population explosion","Stage 3: stable or slow growth","Same model in Sociology (theory of demographic transition)"]},
    ["Most people are farmers, many are illiterate, and famines and disease keep the death rate high; population grows slowly.","Better health care and sanitation cut the death rate, but families still have many children, so population grows very fast.","People are urban and educated and plan small families; both rates are low and population is stable or grows slowly.","Births per 1,000 people a year: stays high at first and falls only in late Stage 2.","Deaths per 1,000 people a year: falls early in Stage 2.","Population (on its own scale) rises slowly, then steeply, then levels off.","The shaded gap is the rate of natural increase; it is widest in Stage 2."]);
})();
/* geo|1 Rural settlement types */
(function(){
  const H=(x,y)=>`<rect x="${(x-3).toFixed(1)}" y="${(y-3).toFixed(1)}" width="6" height="6" class="ds fb" style="stroke-width:1"/>`;
  const cluster=(cx,cy,rx,ry,gap,seed)=>{const r=rng(seed);let h="";for(let yy=-ry;yy<=ry;yy+=gap)for(let xx=-rx;xx<=rx;xx+=gap){if((xx*xx)/(rx*rx)+(yy*yy)/(ry*ry)>1)continue;h+=H(cx+xx+(r()-.5)*3,cy+yy+(r()-.5)*3)}return h};
  const panel=(x,y,t,sub)=>R(x,y,290,150,"dash",10)+T(x+145,y+17,t,"middle")+T(x+145,y+142,sub,"middle","sm");
  let disp="";const rd=rng(7);[[268,214],[300,262],[334,224],[372,276],[410,230],[446,268],[480,214],[505,286],[290,300],[395,302],[455,302],[350,286]].forEach(([x,y])=>{disp+=H(x+(rd()-.5)*6,y)});
  const tree=(x,y)=>Ci(x,y,4,"ds","stroke:#16a34a;stroke-width:1.2");
  const svg=S(345,
    panel(-100,0,"Clustered (compact)","houses close together")+P("M-90 120 Q30 92 185 60","lead")+cluster(45,80,42,30,10,3)+
    panel(240,0,"Semi-clustered (fragmented)","a cluster with a separated part")+P("M250 116 Q380 92 520 70","lead")+cluster(350,78,30,24,10,5)+cluster(472,104,17,10,8,9)+L(384,86,452,100,"dash")+
    panel(-100,175,"Hamleted","separate hamlets, one village name")+cluster(-45,226,18,11,8,11)+cluster(40,210,18,10,8,13)+cluster(128,234,16,12,8,17)+cluster(35,274,18,10,8,19)+
    T(-45,251,"panna","middle","sm")+T(40,234,"para","middle","sm")+T(128,261,"palli","middle","sm")+T(35,299,"dhani","middle","sm")+
    panel(240,175,"Dispersed (isolated)","single houses spread over fields and hills")+L(250,250,530,250,"dash")+L(380,202,380,308,"dash")+disp+tree(285,234)+tree(430,250)+tree(360,300)+tree(470,236)+
    R(-100,333,8,8,"ds fb",0,"stroke-width:1")+T(-88,340,"= a house (simplified; not to scale)","start","sm"));
  add("geo","Types of rural settlements",["Clustered (compact or nucleated)","Semi-clustered (fragmented)","Hamleted (panna, para, palli, nagla, dhani)","Dispersed (isolated)"],svg,
    {about:"Rural settlements in India are grouped by how close the houses are. Physical features (relief, water, climate), social factors (caste, community) and security decide the type.",
     f:["Clustered: fertile alluvial plains and the north-east; also for defence or water scarcity (Bundelkhand, Nagaland, Rajasthan)","Semi-clustered: Gujarat plain, parts of Rajasthan","Hamleted: middle and lower Ganga plain, Chhattisgarh, lower Himalayan valleys","Dispersed: Meghalaya, Uttarakhand, Himachal Pradesh, Kerala"]},
    ["Houses built close together in one compact block, with lanes between them.","A cluster with some parts separated, often because some groups live apart (social segregation).","A village broken into several separate units (hamlets) that share one name; local names include panna, para, palli, nagla and dhani.","Single houses or very small groups spread over a large area, as in hills, forests and dry lands."]);
})();
/* geo|2 Thematic maps (an imaginary region) */
(function(){
  const A=[[10,20],[80,8],[88,62],[14,70]],B=[[80,8],[150,18],[160,60],[88,62]],C=[[14,70],[88,62],[84,122],[22,112]],Dq=[[88,62],[160,60],[150,110],[84,122]];
  const OUT=[[10,20],[80,8],[150,18],[160,60],[150,110],[84,122],[22,112],[14,70]];
  const dots=(pg,n,ox,oy,seed)=>{const r=rng(seed);let h="",k=0,g=0;const xs=pg.map(p=>p[0]),ys=pg.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);while(k<n&&g<4000){g++;const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0);if(inPoly(x,y,pg)&&inPoly(x+3,y,pg)&&inPoly(x-3,y,pg)&&inPoly(x,y+3,pg)&&inPoly(x,y-3,pg)){h+=Ci((x+ox).toFixed(1),(y+oy).toFixed(1),2.1,"dot");k++}}return h};
  const oy=30,o1=-100,o2=120,o3=340;
  const outline=(ox,inner=1)=>P(poly(OUT,ox,oy),"ds fat")+(inner?L(80+ox,8+oy,84+ox,122+oy,"lead")+L(14+ox,70+oy,160+ox,60+oy,"lead"):"");
  const ch=(pg,ox,op)=>P(poly(pg,ox,oy),"ds",`fill:${BLUE};fill-opacity:${op};stroke-width:1`);
  const iso=(ox)=>{const cx=ox+84,cy=oy+66;return E(cx,cy,64,46,"ds","stroke:#0891b2")+E(cx+4,cy+2,42,30,"ds","stroke:#0891b2")+E(cx+8,cy+4,20,14,"ds","stroke:#0891b2")+
    T(cx,cy-46+12,"50","middle","sm")+T(cx+4,cy+2-30+12,"100","middle","sm")+T(cx+8,cy+4+4,"150","middle","sm")};
  const svg=S(225,
    T(o1+85,14,"Dot map","middle")+dots(A,24,o1,oy,21)+dots(B,7,o1,oy,22)+dots(C,13,o1,oy,23)+dots(Dq,4,o1,oy,24)+outline(o1)+Ci(o1+12,176,2.1,"dot")+T(o1+20,180,"= 1 lakh people","start","sm")+T(o1+85,206,"same-sized dots for a fixed number","middle","sm")+
    T(o2+85,14,"Choropleth map","middle")+ch(A,o2,.85)+ch(B,o2,.3)+ch(C,o2,.55)+ch(Dq,o2,.12)+outline(o2)+[.12,.3,.55,.85].map((op,i)=>R(o2+30+i*20,170,18,11,"ds",0,`fill:${BLUE};fill-opacity:${op};stroke-width:1`)).join("")+T(o2+26,180,"low","end","sm")+T(o2+114,180,"high","start","sm")+T(o2+85,206,"areas shaded by value (stronger = higher)","middle","sm")+
    T(o3+85,14,"Isopleth map","middle")+iso(o3)+outline(o3,0)+T(o3+85,180,"rainfall in cm (isohyets)","middle","sm")+T(o3+85,206,"lines join places of equal value","middle","sm")+
    T(220,224,"An imaginary region, simplified; not a real map.","middle","note2"));
  add("geo","Thematic maps: dot, choropleth and isopleth",["Dot map: each dot stands for a fixed number","Choropleth map: areas shaded by value (stronger shade = higher)","Isopleth map: lines join places of equal value","Key (legend) and value of each symbol"],svg,
    {about:"Thematic maps show one theme. Dot maps show distribution (such as population), choropleth maps show values for administrative areas (such as density or literacy) and isopleth maps show things that change smoothly over space (such as temperature or rainfall).",
     f:["Dot map: same-sized dots, fixed value per dot; fewer dots in mountains and deserts","Choropleth: sort the data, make about five classes, shade light to dark","Isopleth: isotherms (temperature), isohyets (rainfall), isobars (pressure), contours (height)","Every map needs a title, a key and a scale"]},
    ["Each dot of the same size stands for a fixed number, such as 1 dot = 1 lakh people; crowded areas get more dots.","Each area (district or state) is shaded by its value; a key shows what each shade means.","Lines (isolines) join places with the same value; values in between are placed by interpolation.","The key explains every symbol, shade or line so the map can be read correctly."]);
})();
/* geo|3 Raster vs vector */
(function(){
  const gx=-90,gy=30,c=16,N=10;let grid="";
  const lake=new Set(["2,2","3,2","4,2","2,3","3,3","4,3","5,3","3,4","4,4"]),river=new Set(["5,4","6,5","6,6","7,6","8,8","9,8"]),well=new Set(["1,7","7,2"]),road=new Set(["0,9","1,9","2,8","3,8","4,8","5,7","6,7","7,7","8,6","9,6"]);
  for(let r=0;r<N;r++)for(let q=0;q<N;q++){const k=q+","+r,st=lake.has(k)?`fill:${BLUE};fill-opacity:.6`:river.has(k)?`fill:${BLUE};fill-opacity:.3`:well.has(k)?`fill:${AMBER};fill-opacity:.75`:road.has(k)?"fill:#64748b;fill-opacity:.65":"fill:none";grid+=R(gx+q*c,gy+r*c,c,c,"lead",0,st)}
  const vx=300,vy=30;
  const svg=S(240,
    T(gx+80,16,"Raster (grid of cells)","middle")+grid+R(gx,gy,160,160,"ds")+Lb(gx+3*c+8,gy+3*c+8,gx+70,gy+184,"Cell (pixel) with a value","sm")+
    T(185,100,"same features,","middle","sm")+T(185,114,"stored two ways","middle","sm")+Ar(90,124,288,124,"lead")+
    T(vx+80,16,"Vector (points, lines, polygons)","middle")+R(vx,vy,160,160,"dash")+P(`M${vx+34} ${vy+40} C${vx+60} ${vy+26} ${vx+92} ${vy+40} ${vx+88} ${vy+60} C${vx+86} ${vy+80} ${vx+60} ${vy+84} ${vx+44} ${vy+72} C${vx+28} ${vy+62} ${vx+22} ${vy+48} ${vx+34} ${vy+40} Z`,"ds",`fill:${BLUE};fill-opacity:.5`)+
    P(`M${vx+88} ${vy+70} C${vx+104} ${vy+92} ${vx+112} ${vy+104} ${vx+124} ${vy+118} S${vx+150} ${vy+140} ${vx+160} ${vy+142}`,"",curve(BLUE,3))+L(vx,vy+150,vx+160,vy+96,"ds fat")+
    Ci(vx+26,vy+122,4.5,"ds",`fill:${AMBER}`)+Ci(vx+122,vy+38,4.5,"ds",`fill:${AMBER}`)+
    Lb(vx+122,vy+38,vx+165,vy+22,"Point (well)","sm")+Lb(vx+56,vy+56,vx+165,vy+72,"Polygon (lake)","sm")+Lb(vx+130,vy+124,vx+165,vy+120,"Line (river)","sm")+Lb(vx+40,vy+137,vx+165,vy+158,"Line (road)","sm"));
  add("geo","Spatial data formats: raster and vector",["Raster: area divided into a grid of cells","Each cell (pixel) holds a value","Vector: points (such as wells)","Vector: lines (such as roads and rivers)","Vector: polygons (such as lakes and states)"],svg,
    {about:"A GIS stores the same features in two ways. Raster data split the area into a grid of cells, like a satellite image. Vector data store features as points, lines and polygons with exact coordinates.",
     f:["Raster: simple structure, easy overlay, works with satellite images; needs more storage, rough shapes","Vector: compact, accurate maps, good for network analysis; complex structure, overlay is harder"]},
    ["The area is covered by a grid of equal cells, like the pixels of a satellite image.","Every cell stores one value, such as water, land or a well.","A single location with coordinates, used for small features such as wells, schools or towns.","A series of connected points, used for roads, railways, rivers and boundaries.","A closed shape, used for areas such as lakes, forests, districts and states."]);
})();
/* geo|4 GIS overlay and buffer */
(function(){
  const lay=(x,y)=>`M${x} ${y} L${x+130} ${y} L${x+165} ${y+34} L${x+35} ${y+34} Z`;
  const x0=-95;
  const svg=S(250,
    T(x0+82,14,"Overlay analysis","middle")+
    P(lay(x0,26),"ds","fill:#64748b;fill-opacity:.08")+P(`M${x0+20} ${26+8} L${x0+80} ${26+8} L${x0+96} ${26+28} L${x0+34} ${26+28} Z`,"",`fill:${AMBER};fill-opacity:.55`)+
    P(lay(x0,76),"ds","fill:#64748b;fill-opacity:.08")+P(`M${x0+70} ${76+6} L${x0+122} ${76+6} L${x0+138} ${76+26} L${x0+86} ${76+26} Z`,"",`fill:${GREEN};fill-opacity:.5`)+
    P(lay(x0,126),"ds","fill:#64748b;fill-opacity:.08")+L(x0+34,155,x0+130,133,"ds fat")+
    T(x0+172,48,"Layer 1: soil","start","sm")+T(x0+172,98,"Layer 2: land use","start","sm")+T(x0+172,148,"Layer 3: roads","start","sm")+
    Ar(x0+82,168,x0+82,186)+P(lay(x0,190),"ds fat","fill:#64748b;fill-opacity:.12")+P(`M${x0+20} ${190+8} L${x0+80} ${190+8} L${x0+96} ${190+28} L${x0+34} ${190+28} Z`,"",`fill:${AMBER};fill-opacity:.55`)+P(`M${x0+70} ${190+6} L${x0+122} ${190+6} L${x0+138} ${190+26} L${x0+86} ${190+26} Z`,"",`fill:${GREEN};fill-opacity:.5`)+L(x0+34,219,x0+130,197,"ds fat")+T(x0+172,212,"Result: all layers together","start","sm")+
    T(400,14,"Buffer analysis","middle")+
    P("M280 70 C330 52 375 96 420 86 S490 62 505 72","",`fill:none;stroke:${BLUE};stroke-opacity:.18;stroke-width:44;stroke-linecap:round`)+P("M280 70 C330 52 375 96 420 86 S490 62 505 72","ds fat")+
    Ci(340,190,34,"dash",`fill:${PINK};fill-opacity:.14`)+Ci(340,190,5,"ds",`fill:${PINK}`)+
    Lb(300,62,288,30,"Road (line)","sm")+Lb(470,98,460,134,"Buffer: land within 1 km of the road","sm")+Lb(340,190,392,206,"School (point)","sm")+Lb(312,174,282,152,"2 km buffer","sm"));
  add("geo","GIS: overlay and buffer analysis",["Map layers (themes) for the same area","Overlay: layers put together to find relationships","Buffer around a line (such as 1 km of a road)","Buffer around a point (such as 2 km of a school)"],svg,
    {about:"Overlay puts several map layers of the same area on top of each other, for example soil, land use and roads, to see how they are related. A buffer is a zone of fixed distance drawn around a point, line or area.",
     f:["Sequence: data input → attribute data → checking and editing → linking → spatial analysis","Spatial analysis types: overlay, buffer, network, digital terrain models","Uses: town planning, choosing sites, disaster management"]},
    ["Each layer shows one theme, such as soil type, land use or roads, for exactly the same area.","Stacking layers shows where features occur together, such as fertile soil near a road.","A band of fixed width around a line feature, such as all land within 1 km of a highway.","A circle of fixed radius around a point feature, such as all homes within 2 km of a school."]);
})();

/* ================= PSYCHOLOGY (Class 12) ================= */
/* psy|0 Normal distribution of IQ scores (NCERT Table 1.1) */
(function(){
  const sx=iq=>(iq-55)*440/90,y=x=>200-150*Math.exp(-0.5*Math.pow((x-220)/73.33,2));
  const area=(a,b,st)=>{let d=`M${sx(a).toFixed(1)} 200`;for(let x=sx(a);x<=sx(b)+0.01;x+=2)d+=` L${x.toFixed(1)} ${y(x).toFixed(1)}`;d+=` L${sx(b).toFixed(1)} 200 Z`;return P(d,"",st)};
  const v=iq=>L(sx(iq),200,sx(iq),y(sx(iq)),"dash");
  const pct=[[55,70,"2.2%"],[70,80,"6.7%"],[80,90,"16.1%"],[90,110,"50%"],[110,120,"16.1%"],[120,130,"6.7%"],[130,145,"2.2%"]];
  const svg=S(262,
    area(90,110,`fill:${VIO};fill-opacity:.18`)+area(55,70,`fill:${PINK};fill-opacity:.3`)+area(130,145,`fill:${GREEN};fill-opacity:.3`)+
    P(pts(x=>[x,y(x)],0,440,2),"",curve(VIO,2.6))+L(0,200,440,200)+[70,80,90,110,120,130].map(v).join("")+L(220,200,220,50,"lead")+
    [70,80,90,100,110,120,130].map(q=>T(sx(q),214,String(q),"middle","sm")).join("")+T(440,214,"IQ →","end","sm")+
    pct.map(([a,b,t])=>T(sx((a+b)/2),232,t,"middle","sm")).join("")+T(-6,232,"share of people:","end","sm")+
    T(220,42,"Mean IQ = 100","middle")+Lb(220,150,318,92,"Average: IQ 90–109 (about half of people)","sm")+
    L(30,197,2,178,"lead")+Ci(30,197,2,"dot")+T(-100,150,"Below 70:","start","sm")+T(-100,163,"intellectual disability","start","sm")+T(-100,176,"(about 2%)","start","sm")+
    L(410,197,452,178,"lead")+Ci(410,197,2,"dot")+T(548,150,"Above 130:","end","sm")+T(548,163,"gifted, very","end","sm")+T(548,176,"superior (about 2%)","end","sm")+
    T(220,252,"Most people score near the average; very high and very low scores are rare.","middle","note2"));
  add("psy","Normal distribution of IQ scores",["Bell-shaped (normal) curve","Mean IQ = 100","Average range: IQ 90–109 (about 50%)","Below 70: intellectual disability (about 2%)","Above 130: gifted / very superior (about 2%)"],svg,
    {about:"When intelligence test scores of many people are plotted, they form a bell-shaped normal curve around the mean of 100. Most people score in the middle range and very few at the extremes.",
     f:["IQ = (mental age ÷ chronological age) × 100","Above 130 very superior (2.2%); 120–130 superior (6.7%); 110–119 high average (16.1%)","90–109 average (50%); 80–89 low average (16.1%); 70–79 borderline (6.7%); below 70 intellectually disabled (2.2%)"]},
    ["Scores pile up in the middle and thin out evenly on both sides, giving a symmetrical bell shape.","The average score of the population; the peak of the curve.","About half of all people score from 90 to 109.","An IQ below about 70 together with difficulties in everyday (adaptive) behaviour that appear before age 18.","About 2% of people score above 130; they have exceptional talents (intellectual giftedness)."]);
})();
/* psy|1 General Adaptation Syndrome (Selye) */
(function(){
  const svg=S(250,
    L(30,210,440,210)+L(30,210,30,30)+AH(30,30,-Math.PI/2)+AH(440,210,0)+L(30,130,440,130,"dash")+T(230,148,"normal level of resistance","middle","sm")+
    L(130,40,130,206,"dash")+L(330,40,330,206,"dash")+T(80,22,"Alarm reaction","middle")+T(230,22,"Stage of resistance","middle")+T(385,22,"Stage of exhaustion","middle")+
    P("M30 130 L56 130 C70 130 74 178 92 178 C108 178 115 92 136 84 C180 76 280 76 325 82 C360 88 385 150 440 196","",curve(BLUE,3))+
    Ar(56,66,56,124,"ds")+T(62,62,"Stressor","start","sm")+
    L(92,178,86,186,"lead")+Ci(92,178,2,"dot")+T(84,197,"shock:","middle","sm")+T(84,208,"resistance falls","middle","sm")+
    L(230,78,230,94,"lead")+Ci(230,78,2,"dot")+T(230,106,"coping: resistance above normal","middle","sm")+
    L(421,179,396,188,"lead")+Ci(421,179,2,"dot")+T(392,190,"resources","end","sm")+T(392,202,"used up","end","sm")+
    T(440,226,"Time →","end","sm")+TV(16,120,"Resistance to stress"));
  add("psy","General Adaptation Syndrome (GAS)",["Stressor appears","Alarm reaction (shock, then the body mobilises)","Stage of resistance (coping)","Stage of exhaustion (resources used up)","Normal level of resistance"],svg,
    {about:"Hans Selye found that the body reacts to long stress in three stages. Resistance first drops, then rises above normal while the body copes, and finally falls when its resources run out, making illness more likely.",
     f:["GAS: alarm reaction → resistance → exhaustion","Alarm: adrenal glands release hormones (fight or flight)","Exhaustion: lowered immunity, risk of illness and burnout"]},
    ["Anything that causes stress, such as an exam, illness or loss.","The body notices the threat: resistance falls briefly, then hormones prepare it to fight or flee.","If stress continues, the body uses its energy to cope and resistance stays above normal.","Long-lasting stress uses up the body's resources; resistance drops and illness or burnout can follow.","The usual level of resistance when there is no stress."]);
})();
/* psy|2 Maslow's hierarchy of needs */
(function(){
  const xl=y=>220-(y-10)*0.75,xr=y=>220+(y-10)*0.75,ys=[10,58,106,154,202,250];
  const names=[["Self-actualisation","using your full potential"],["Esteem needs","respect, recognition"],["Belongingness and love","friends, family, acceptance"],["Safety needs","security, protection"],["Physiological needs","food, water, sleep"]];
  let lv="";for(let i=0;i<5;i++){const a=ys[i],b=ys[i+1];lv+=P(`M${i===0?"220 10":xl(a)+" "+a+" L"+xr(a)+" "+a} L${xr(b)} ${b} L${xl(b)} ${b} Z`,"ds",`fill:${VIO};fill-opacity:${(.1+i*.08).toFixed(2)}`);
    const yc=(a+b)/2+4,ex=xr((a+b)/2);lv+=Lb(ex-6,yc-4,Math.max(ex+26,330),yc-6,names[i][0],"sm")+T(Math.max(ex+26,330)+3,yc+7,names[i][1],"start","note2")+T(220,yc,String(5-i),"middle","big")}
  const svg=S(262,lv+Ar(10,246,10,24,"lead")+TV(0,135,"basic needs → higher needs","note2")+T(220,264,"Lower needs must be met before higher needs drive behaviour.","middle","note2"));
  add("psy","Maslow's hierarchy of needs",["Physiological needs (food, water, sleep)","Safety needs (security, protection)","Belongingness and love needs","Esteem needs (respect, recognition)","Self-actualisation (reaching full potential)"],svg,
    {about:"Abraham Maslow arranged human needs in a pyramid. Basic needs at the bottom must be met first; then higher needs drive behaviour. Self-actualisation, at the top, means becoming all that one is capable of becoming.",
     f:["From bottom to top: physiological → safety → belongingness and love → esteem → self-actualisation","Part of the humanistic approach (Maslow, Rogers)"]},
    ["Basic survival needs such as food, water, air and sleep.","The need to feel secure and protected from danger.","The need for love, friendship and acceptance by others.","The need for respect from others and for self-respect.","Using one's full potential and growing as a person; the highest need."]);
})();

/* ================= BIOLOGY (Class 12, new: bio|14 onwards) ================= */
/* bio|14 Pollen grain */
(function(){
  const cx=220,cy=120,r1=91,r2=86;
  const arc=(a1,a2,r)=>{const p=a=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)],[x1,y1]=p(a1),[x2,y2]=p(a2);return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${a2-a1>180?1:0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`};
  const pores=[-90,30,150],gap=9;let ex="";pores.forEach((p,i)=>{const n=pores[(i+1)%3]+(i===2?360:0);ex+=P(arc(p+gap,n-gap,r1),"",`fill:none;stroke:${AMBER};stroke-width:9`)});
  const svg=S(250,
    Ci(cx,cy,r2,"ds fa")+ex+Ci(cx,cy,r2,"ds")+
    E(252,104,26,22,"ds fd")+P("M150 148 Q182 120 214 148 Q182 176 150 148 Z","ds fc")+E(182,148,10,7,"ds fd")+
    Lb(cx+r1*Math.cos(-50*Math.PI/180),cy+r1*Math.sin(-50*Math.PI/180),360,24,"Exine (sporopollenin)")+
    Lb(cx,cy-r1,cx-110,14,"Germ pore")+Lb(cx+r2*Math.cos(80*Math.PI/180),cy+r2*Math.sin(80*Math.PI/180),330,236,"Intine (cellulose, pectin)")+
    Lb(262,150,370,170,"Vegetative cell (food reserve)")+Lb(258,100,370,100,"Vegetative nucleus")+Lb(160,150,58,190,"Generative cell")+Lb(182,148,58,128,"Generative nucleus"));
  add("bio","Pollen grain (mature, 2-celled)",["Exine (sporopollenin)","Germ pore","Intine (cellulose and pectin)","Vegetative cell","Vegetative nucleus","Generative cell","Generative nucleus"],svg,
    {about:"A mature pollen grain has a two-layered wall and, at the 2-celled stage, a large vegetative cell and a small spindle-shaped generative cell. The generative cell divides to form two male gametes.",
     f:["Exine: sporopollenin — the most resistant organic material known","Germ pores: no sporopollenin; the pollen tube comes out here","In over 60% of angiosperms pollen is shed at the 2-celled stage"]},
    ["Tough outer wall made of sporopollenin, which no enzyme can break; it keeps pollen preserved as fossils.","Gap in the exine where sporopollenin is absent; the pollen tube grows out through it.","Thin, continuous inner wall made of cellulose and pectin.","The bigger cell, with plenty of food reserves; it forms the pollen tube.","Large, irregular nucleus of the vegetative cell.","Small, spindle-shaped cell floating in the vegetative cell; it divides to form two male gametes.","Nucleus of the generative cell; the cell divides by mitosis to give two male gametes."]);
})();
/* bio|15 Transcription unit */
(function(){
  const box=(x,w,cl)=>R(x,62,w,52,"ds "+cl,6,"stroke:var(--ink)");
  const svg=S(214,
    L(0,72,440,72,"ds fat")+L(0,104,440,104,"ds fat")+T(-6,76,"5′","end")+T(446,76,"3′")+T(-6,108,"3′","end")+T(446,108,"5′")+
    box(20,82,"fb")+box(116,214,"fa")+box(344,82,"fc")+
    T(61,92,"Promoter","middle")+T(223,92,"Structural gene","middle")+T(385,92,"Terminator","middle")+
    Ar(130,40,320,40)+T(225,32,"direction of transcription","middle","sm")+T(440,54,"Coding strand (5′ → 3′)","end","sm")+
    T(20,132,"Template strand (3′ → 5′)","start","sm")+
    P("M124 160 C160 166 205 150 262 138","",curve(PINK,2.6))+AH(262,138,-0.21)+T(118,164,"5′","end","sm")+E(284,126,22,13,"ds",`fill:${GREEN};fill-opacity:.35`)+
    T(150,182,"mRNA, growing 5′ → 3′","start","sm")+Lb(284,126,372,160,"RNA polymerase","sm")+
    T(220,206,"mRNA has the same sequence as the coding strand, with U in place of T.","middle","note2"));
  add("bio","Transcription unit",["Promoter (upstream, where RNA polymerase binds)","Structural gene","Terminator (downstream, end of transcription)","Coding strand (5′ → 3′)","Template strand (3′ → 5′)","RNA polymerase","mRNA (made 5′ → 3′)"],svg,
    {about:"A transcription unit in DNA has a promoter, a structural gene and a terminator. Only the template strand (3′ → 5′) is copied; the RNA formed has the same sequence as the coding strand except that U replaces T.",
     f:["Promoter lies towards the 5′ end (upstream) of the coding strand","RNA is always made in the 5′ → 3′ direction","Bacteria: σ (sigma) factor helps start, ρ (rho) factor helps stop transcription"]},
    ["The DNA sequence where RNA polymerase binds to start transcription; it lies upstream of the gene.","The part of DNA that is actually copied into RNA.","The sequence that marks where transcription stops; it lies downstream.","The strand whose sequence matches the RNA (with T instead of U); it is not copied.","The strand that is read by RNA polymerase to make RNA.","The enzyme that builds RNA using the template strand.","The RNA copy, made in the 5′ → 3′ direction, complementary to the template strand."]);
})();
/* bio|16 Steps of recombinant DNA technology */
(function(){
  const bx=(x,y,n,lines,cl)=>R(x,y,138,66,"ds "+cl,10,"stroke:var(--ink)")+Ci(x+13,y+13,9,"ds","fill:var(--surface)")+T(x+13,y+17,n,"middle","sm")+lines.map((l,i)=>T(x+74,y+(lines.length<3?36:30)+i*14,l,"middle","sm")).join("");
  const xs=[-100,60,220,380];
  const svg=S(232,
    bx(xs[0],20,"1",["Isolate the DNA","(gene of interest)"],"fa")+bx(xs[1],20,"2",["Cut DNA and vector","with the same","restriction enzyme"],"fa")+bx(xs[2],20,"3",["Amplify the gene","by PCR"],"fa")+bx(xs[3],20,"4",["Join gene + vector","with DNA ligase","→ recombinant DNA"],"fb")+
    Ar(38,53,58,53)+Ar(198,53,218,53)+Ar(358,53,378,53)+Ar(449,86,449,128)+
    bx(xs[3],130,"5",["Insert into the host","(transformation)"],"fb")+bx(xs[2],130,"6",["Select transformed","cells (antibiotic","plates)"],"fb")+bx(xs[1],130,"7",["Grow on a large","scale in a","bioreactor"],"fc")+bx(xs[0],130,"8",["Downstream","processing:","purify the product"],"fc")+
    Ar(378,163,358,163)+Ar(218,163,198,163)+Ar(58,163,38,163)+
    T(220,222,"Steps 1–4 make recombinant DNA; 5–6 put it in a host; 7–8 get the product.","middle","note2"));
  add("bio","Steps of recombinant DNA technology",["Isolation of DNA","Cutting with restriction enzymes","Amplification of the gene by PCR","Ligation into a vector (recombinant DNA)","Insertion into the host cell","Selection of transformed cells","Growing in a bioreactor","Downstream processing"],svg,
    {about:"Recombinant DNA technology joins a gene of interest to a vector and puts it into a host, which then makes the product on a large scale.",
     f:["Same restriction enzyme cuts the gene and the vector, giving matching sticky ends","PCR: denaturation → annealing → extension (Taq polymerase)","Copies after n PCR cycles = 2ⁿ","Bioreactors: 100–1000 litres; stirred-tank type is common"]},
    ["Cells are broken with enzymes (lysozyme, cellulase, chitinase); RNA and proteins are removed; chilled ethanol makes DNA come out as threads.","Restriction enzymes cut the DNA and the vector at specific sequences, leaving matching sticky ends.","The polymerase chain reaction makes millions of copies of the gene.","DNA ligase joins the gene into the vector, forming recombinant DNA.","The recombinant DNA is put into a competent host cell (transformation).","Only cells that took up the vector survive on the selecting medium (for example ampicillin plates).","Transformed cells are grown on a large scale in bioreactors to make the product.","The product is separated, purified, tested and packed (clinical trials for medicines)."]);
})();
/* bio|17 Population growth curves */
(function(){
  const J=x=>220-4*Math.exp((x-40)/38),Sg=x=>220-150/(1+Math.exp(-(x-200)/32));
  const svg=S(250,
    L(40,220,440,220)+L(40,220,40,18)+AH(40,18,-Math.PI/2)+AH(440,220,0)+L(40,70,440,70,"dash")+T(440,64,"Carrying capacity (K)","end","sm")+
    P(pts(x=>[x,J(x)],40,188,2),"",curve(PINK,3))+P(pts(x=>[x,Sg(x)],40,440,2),"",curve(BLUE,3))+
    T(198,30,"a: exponential (J-shaped)","start","sm")+T(198,44,"dN/dt = rN","start","sm")+
    T(282,124,"b: logistic (S-shaped)","start","sm")+T(282,138,"dN/dt = rN (K − N)/K","start","sm")+
    L(100,217,100,229,"lead")+Ci(100,217,2,"dot")+T(100,239,"lag phase","middle","note2")+Lb(200,145,240,160,"log (exponential) phase","note2")+Lb(420,71,410,100,"stationary phase","note2")+
    T(440,236,"Time (t) →","end","sm")+TV(22,120,"Population density (N)"));
  add("bio","Population growth curves",["a: Exponential growth (J-shaped): dN/dt = rN","b: Logistic growth (S-shaped): dN/dt = rN(K − N)/K","Carrying capacity (K)","Lag phase","Log (exponential) phase","Stationary phase (asymptote)"],svg,
    {about:"When food and space are unlimited, a population grows exponentially (J-shaped curve). In nature resources are limited, so growth slows as the population nears the carrying capacity K, giving an S-shaped (sigmoid) logistic curve — the more realistic model.",
     f:["dN/dt = rN; N(t) = N(0)·e^(rt)","dN/dt = rN (K − N)/K","r = intrinsic rate of natural increase","N(t+1) = N(t) + [(B + I) − (D + E)]"]},
    ["With unlimited resources the population keeps multiplying faster and faster.","With limited resources growth slows down and levels off near K.","The largest population the environment can support; the logistic curve levels off here.","At first the population grows slowly while it settles in.","Growth is fastest in the middle part of the S-curve.","Growth stops as the population reaches the carrying capacity; births balance deaths."]);
})();
/* bio|18 Age pyramids */
(function(){
  const pyr=(cx,w,cols)=>{const ys=[40,80,120,160];let h="";for(let i=0;i<3;i++){const a=ys[i],b=ys[i+1],wa=w[i]/2,wb=w[i+1]/2;h+=P(`M${cx-wa} ${a} L${cx+wa} ${a} L${cx+wb} ${b} L${cx-wb} ${b} Z`,"ds",cols[i])}return h+L(cx,36,cx,164,"lead")};
  const cols=[`fill:${PINK};fill-opacity:.35`,`fill:${BLUE};fill-opacity:.3`,`fill:${AMBER};fill-opacity:.45`];
  const svg=S(250,
    pyr(30,[10,50,96,140],cols)+pyr(220,[30,84,102,106],cols)+pyr(410,[30,84,108,62],cols)+
    T(30,184,"Expanding","middle")+T(30,199,"triangle · growing","middle","sm")+T(220,184,"Stable","middle")+T(220,199,"bell-shaped · steady","middle","sm")+T(410,184,"Declining","middle")+T(410,199,"urn-shaped · shrinking","middle","sm")+
    T(30,22,"males | females","middle","note2")+
    R(-60,222,14,11,"ds",0,cols[2])+T(-42,232,"Pre-reproductive","start","sm")+R(110,222,14,11,"ds",0,cols[1])+T(128,232,"Reproductive","start","sm")+R(250,222,14,11,"ds",0,cols[0])+T(268,232,"Post-reproductive","start","sm"));
  add("bio","Age pyramids",["Pre-reproductive age group (base)","Reproductive age group (middle)","Post-reproductive age group (top)","Expanding (triangular): growing population","Stable (bell-shaped)","Declining (urn-shaped)"],svg,
    {about:"An age pyramid shows the share of pre-reproductive, reproductive and post-reproductive individuals in a population. Its shape shows whether the population is growing, stable or declining.",
     f:["Triangle (broad base) → growing","Bell → stable","Urn (narrow base) → declining","Age distribution is a population attribute"]},
    ["Young individuals not yet able to reproduce; a broad base means many young ones.","Individuals that can reproduce.","Older individuals past reproduction.","Many young individuals, so the population will grow.","Pre-reproductive and reproductive groups are about equal, so the size stays steady.","Fewer young than reproductive individuals, so the population will shrink."]);
})();
})();
