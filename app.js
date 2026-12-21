/* Class 9–12 Study Hub · app code (made by Yash & Bhavishya) */
window.__APP=function(){window.__trackOn=true;

const store={get(k,d){let v=null;try{v=localStorage.getItem(k)}catch(e){}if(v==null&&k in window.__MEM)v=window.__MEM[k];try{return v!=null?JSON.parse(v):d}catch(e){return d}},set(k,v){const t=JSON.stringify(v);window.__MEM[k]=t;try{localStorage.setItem(k,t)}catch(e){try{window.__storeFull&&window.__storeFull(k,t,e)}catch(_){}}}};
const L=n=>String.fromCharCode(65+n);

const SUBJ={
  phy:{name:"Physics",total:"70 theory + 30 practical",cols:["NCERT","Notes","PYQs"],
    units:[["Electrostatics & Current Electricity",16,["Electric Charges and Fields","Electrostatic Potential and Capacitance","Current Electricity"]],["Magnetism, EMI & AC",17,["Moving Charges and Magnetism","Magnetism and Matter","Electromagnetic Induction","Alternating Current"]],["EM Waves & Optics",18,["Electromagnetic Waves","Ray Optics and Optical Instruments","Wave Optics"]],["Dual Nature, Atoms & Nuclei",12,["Dual Nature of Radiation and Matter","Atoms","Nuclei"]],["Electronic Devices",7,["Semiconductor Electronics"]]],
    formulas:[["Coulomb's law","F = kq₁q₂/r², k = 9×10⁹ N m²/C²"],["Dipole field","Axial: 2kp/r³ · Equatorial: kp/r³"],["Gauss's law","Φ = q_enclosed / ε₀"],["Capacitor","C = ε₀A/d · U = Q²/2C = ½CV²"],["Drift velocity","v_d = eEτ/m · I = neAv_d"],["Resistance","R = ρl/A · Wheatstone: P/Q = R/S"],["Magnetic field","Loop centre: μ₀I/2R · Solenoid: μ₀nI"],["Cyclotron","f = qB/2πm · r = mv/qB"],["Faraday","ε = −dΦ/dt · Motional ε = Blv"],["LCR circuit","Z = √(R² + (X_L − X_C)²) · f₀ = 1/(2π√LC)"],["Lens","1/f = 1/v − 1/u · 1/f = (n−1)(1/R₁ − 1/R₂)"],["YDSE","Fringe width β = λD/d"],["Photoelectric","K_max = hν − φ₀ · λ = h/p"],["Bohr model","rₙ = 0.529 n²/Z Å · Eₙ = −13.6 Z²/n² eV"],["Nuclear","E = Δm c² · 1 u = 931.5 MeV"]],
    tips:["Learn every derivation: dipole field, Gauss's law applications, capacitors, Biot–Savart, cyclotron, AC power, lens maker, YDSE.","Practise every ray diagram: microscope, telescope, prism, refraction at a spherical surface.","Optics (18 marks) and Magnetism + AC (17) are the heaviest units."]},
  chem:{name:"Chemistry",total:"70 theory + 30 practical",cols:["NCERT","Notes","PYQs"],
    units:[["Physical Chemistry",23,["Solutions (7)","Electrochemistry (9)","Chemical Kinetics (7)"]],["Inorganic Chemistry",14,["d- and f-Block Elements (7)","Coordination Compounds (7)"]],["Organic Chemistry",33,["Haloalkanes and Haloarenes (6)","Alcohols, Phenols and Ethers (6)","Aldehydes, Ketones and Carboxylic Acids (8)","Amines (6)","Biomolecules (7)"]]],
    formulas:[["Raoult's law","p = x·p° · Relative lowering = x_solute"],["Colligative","ΔT_b = iK_b m · ΔT_f = iK_f m · π = iCRT"],["Nernst (298 K)","E = E° − (0.059/n) log Q"],["Gibbs energy","ΔG° = −nFE°cell"],["Conductivity","Λm = κ × 1000 / C"],["First order","k = (2.303/t) log([R]₀/[R]) · t½ = 0.693/k"],["Zero order","t½ = [R]₀ / 2k"],["Arrhenius","k = A e^(−Ea/RT)"],["Named reactions: halides","Wurtz, Fittig, Wurtz–Fittig, Sandmeyer, Finkelstein, Swarts"],["Named reactions: O-compounds","Kolbe, Reimer–Tiemann, Williamson, Aldol, Cannizzaro, HVZ, Rosenmund, Stephen, Etard, Clemmensen, Wolff–Kishner"],["Named reactions: amines","Hoffmann bromamide, Gabriel phthalimide, Carbylamine, Diazotisation, Coupling"],["Distinguishing tests","Tollens', Fehling's, Iodoform, FeCl₃, Lucas, Hinsberg"]],
    tips:["Organic is 33 of 70 marks. Make a conversions chart and practise 5 conversions a day.","Physical chemistry numericals are sure marks: solve every NCERT numerical.","Coordination compounds: IUPAC names, isomerism and VBT/CFT come every year."]},
  math:{name:"Maths",total:"80 theory + 20 internal",cols:["NCERT","Examples","PYQs"],
    units:[["Relations & Functions",8,["Relations and Functions","Inverse Trigonometric Functions"]],["Algebra",10,["Matrices","Determinants"]],["Calculus",35,["Continuity and Differentiability","Application of Derivatives","Integrals","Application of Integrals","Differential Equations"]],["Vectors & 3-D Geometry",14,["Vector Algebra","Three Dimensional Geometry"]],["Linear Programming",5,["Linear Programming"]],["Probability",8,["Probability"]]],
    formulas:[["Inverse of a matrix","A⁻¹ = adj(A)/|A|, if |A| ≠ 0"],["Adjoint","|adj A| = |A|ⁿ⁻¹"],["Chain rule","dy/dx = (dy/du)(du/dx)"],["Increasing / decreasing","f′(x) > 0 increasing · f′(x) < 0 decreasing"],["Second derivative test","f′(c) = 0: f″(c) < 0 max · f″(c) > 0 min"],["Standard integral","∫dx/(x² + a²) = (1/a) tan⁻¹(x/a) + C"],["Standard integral","∫dx/(x² − a²) = (1/2a) log|(x−a)/(x+a)| + C"],["By parts","∫uv dx = u∫v dx − ∫(u′∫v dx) dx · order: ILATE"],["Linear DE","dy/dx + Py = Q → IF = e^∫P dx"],["Projection","of a on b = (a·b)/|b|"],["Skew lines","d = |(a₂−a₁)·(b₁×b₂)| / |b₁×b₂|"],["Bayes' theorem","P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ) / Σ P(Eⱼ)P(A|Eⱼ)"]],
    tips:["Calculus is 35 of 80 marks. Practise integrals every day, even during revision.","Do every NCERT example and exercise question.","LPP (5 marks) and Probability (8) are the easiest full marks."]},
  eng:{name:"English",total:"80 theory + 20 internal",cols:["Read","Notes","PYQs"],
    units:[["Reading Skills",22,["Unseen passage practice","Case-based / factual passage practice"]],["Creative Writing",18,["Notice","Invitation & Reply","Letter (Job application with résumé)","Article","Report"]],["Flamingo — Prose",null,["The Last Lesson","Lost Spring","Deep Water","The Rattrap","Indigo","Poets and Pancakes","The Interview","Going Places"]],["Flamingo — Poetry",null,["My Mother at Sixty-six","Keeping Quiet","A Thing of Beauty","A Roadside Stand","Aunt Jennifer's Tigers"]],["Vistas",null,["The Third Level","The Tiger King","Journey to the End of the Earth","The Enemy","On the Face of It","Memories of Childhood"]]],
    formulas:[["Literature","Flamingo and Vistas together: 40 marks"],["Notice","In a box: organisation, NOTICE, date, heading, body, name and designation"],["Invitation","Formal: third person · Informal: first person"],["Letter","Sender's address, date, receiver, subject, salutation, body, closing, résumé"],["Article","Title, by-line, introduction, body, conclusion"],["Report","Heading, by-line, place and date, then what, when, where, who and outcome"]],
    tips:["Write a 5-line summary, the theme and two key characters for every chapter and poem.","Learn each poem's poet and central idea for extract questions.","Check word limits for each writing task in the current sample paper."]},
  paint:{name:"Painting",total:"30 theory + 70 practical",cols:["Read","Learnt","Practised"],
    units:[["Theory",null,["The Rajasthani & Pahari Schools of Miniature Painting","The Mughal & Deccan Schools of Miniature Painting","The Bengal School & Cultural Nationalism","The Modern Trends in Indian Art"]],["Practical",null,["Nature & object study","Painting composition","Portfolio / practical file complete"]]],
    formulas:[["For each prescribed work, learn","Title · artist · school or sub-school · medium · period · collection"],["Appreciation answer","Subject, composition, colours, lines, mood, then why it matters"],["Short answers","Main features of the school: colours, themes, patrons"]],
    tips:["Make flashcards: a quick sketch of the painting on one side, its details on the other.","Practical is 70% of the marks. Practise full timed compositions every week.","Use the exact prescribed list in this year's syllabus on cbseacademic.nic.in."]}
};
SUBJ.mus=MUSDATA.subj;
/* ---------- STREAMS ---------- */
Object.entries(window.XSUB||{}).forEach(([k,o])=>{SUBJ[k]={name:o.name,total:o.total,cols:o.cols,units:o.units,formulas:o.facts,tips:o.tips}});
/* ---------- CLASS (9, 10, 11 or 12): each class has its own subjects, streams and progress ---------- */
const CLASSES=["9","10","11","12"],TRACKS=["jee","nda"];
const CLASS=(()=>{let c=store.get("bph_class",null);c=c==null?null:String(c);if(!CLASSES.includes(c)&&!TRACKS.includes(c))c=null;if(!c&&store.get("bph_stream",null))c="12";return c})();
/* JEE and NDA sections (droppers, exam-only): Class 12 data, the exam mode fixed, Class 11 + 12 subjects together, no board part */
const TRACK=TRACKS.includes(CLASS)?CLASS:null;
const TRACKINFO={jee:{name:"JEE",sec:"JEE section",full:"JEE Main + Advanced",ic:"🎯",stream:"nonmed",keys:["phy11","phy","chem11","chem","math11","math"]},
  nda:{name:"NDA",sec:"NDA section",full:"NDA & NA (UPSC)",ic:"🎖️",stream:"nda",keys:["math11","math","ndaeng","sgk"]}};
const CLS=TRACK?"12":(CLASS||"12");
const SKEY=TRACK?"bph_stream_"+TRACK:CLS==="12"?"bph_stream":"bph_stream"+CLS;
const CLSNAME=c=>c?"Class "+c:TRACK?"Class 11 + 12":"Class "+CLS;
window.CLASS=CLASS;window.TRACK=TRACK;
try{document.documentElement.dataset.klass=CLS;document.documentElement.dataset.track=TRACK||""}catch(e){}
const STREAMS12={
  med:{name:"Medical",sub:"Board (PCB) or NEET UG preparation",icon:"🩺",keys:["phy","chem","bio","eng"],opt:["math"]},
  nonmed:{name:"Non-Medical",sub:"Board (PCM) or JEE Main & Advanced",icon:"⚙️",keys:["phy","chem","math","eng"],opt:[]},
  com:{name:"Commerce",sub:"Board, CA Foundation or CUET",icon:"📊",keys:["acc","bst","eco","eng"],opt:["math"]},
  nda:{name:"NDA (Defence)",sub:"Board (PCM) or NDA exam preparation",icon:"🎖️",keys:["phy","chem","math","eng"],opt:[]},
  arts:{name:"Arts / Humanities",sub:"Board, CUET UG or CLAT",icon:"🎨",keys:["hist","pol","geo","eco","psy","soc","paint","mus","eng"],opt:[]},
  custom:{name:"My own subjects",sub:"Pick any subjects you study",icon:"✏️",keys:[],opt:[]}};
const STREAMS11={
  med:{name:"Medical",sub:"Class 11 PCB: school exams and an early start on NEET",icon:"🩺",keys:["phy11","chem11","bio11","eng11"],opt:["math11"]},
  nonmed:{name:"Non-Medical",sub:"Class 11 PCM: school exams and an early start on JEE",icon:"⚙️",keys:["phy11","chem11","math11","eng11"],opt:[]},
  com:{name:"Commerce",sub:"Class 11: school exams, CA Foundation or CUET basics",icon:"📊",keys:["acc11","bst11","eco11","eng11"],opt:["math11"]},
  nda:{name:"NDA (Defence)",sub:"Class 11 PCM: school exams and early NDA practice",icon:"🎖️",keys:["phy11","chem11","math11","eng11"],opt:[]},
  arts:{name:"Arts / Humanities",sub:"Class 11: school exams, CUET or CLAT basics",icon:"🎨",keys:["hist11","pol11","geo11","eco11","eng11"],opt:[]},
  custom:{name:"My own subjects",sub:"Pick any subjects you study",icon:"✏️",keys:[],opt:[]}};
const STREAMS10={c10:{name:"Class 10",sub:"CBSE board exam 2027",icon:"🎯",keys:["m10","sc10","ss10","en10"],opt:[]},custom:{name:"My own subjects",sub:"Pick any subjects you study",icon:"✏️",keys:[],opt:[]}};
const STREAMS9={c9:{name:"Class 9",sub:"Fun learning with the new NCERT books",icon:"🎮",keys:["m9","sc9","ss9","en9","hi9"],opt:[]}};
const STREAMS=CLS==="9"?STREAMS9:CLS==="10"?STREAMS10:CLS==="11"?STREAMS11:STREAMS12;
const STREAM=TRACK?{id:TRACKINFO[TRACK].stream,mode:TRACK}:CLS==="9"?(store.get(SKEY,null)||{id:"c9",mode:"board"}):store.get(SKEY,null);
/* the subjects that belong to the current class (for "My own subjects") */
function CLASSKEYS(){const X=window.XSUB||{};return Object.keys(SUBJ).filter(k=>{const c=X[k]&&X[k].cls;if(CLS==="12")return !c;if(CLS==="11")return c==="11"||/11$/.test(k);return c===CLS})}
const KEYS=(()=>{if(TRACK){const t=TRACKINFO[TRACK].keys.filter(x=>SUBJ[x]);if(t.length)return t}const d={"9":["m9","sc9","ss9","en9","hi9"],"10":["m10","sc10","ss10","en10","hiA10"],"11":["phy11","chem11","math11","eng11"],"12":["phy","chem","math","eng","paint","mus"]}[CLS].filter(x=>SUBJ[x]);if(!STREAM||!STREAMS[STREAM.id])return d;
  let k=STREAM.id==="custom"?(STREAM.keys||[]):STREAMS[STREAM.id].keys.concat(STREAM.opt?STREAMS[STREAM.id].opt:[]);if(CLS==="10"&&STREAM.id==="c10"&&STREAM.hindi!=="none")k=k.concat(["hi"+(STREAM.hindi==="B"?"B":"A")+"10"]);k=k.filter(x=>SUBJ[x]);return k.length?k:d})();
if(TRACK)["phy","chem","math"].forEach(k=>{if(SUBJ[k]&&!/\(Class/.test(SUBJ[k].name))SUBJ[k].name+=" (Class 12)"});
(function(){const css=Object.entries(window.XSUB||{}).map(([k,o])=>[k,o.color,o.dark]);const st=document.createElement("style");
  st.textContent=`:root{${css.map(c=>`--${c[0]}:${c[1]};`).join("")}}@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){${css.map(c=>`--${c[0]}:${c[2]};`).join("")}}}:root[data-theme="dark"]{${css.map(c=>`--${c[0]}:${c[2]};`).join("")}}`;document.head.appendChild(st);
  const anchor=document.getElementById("mus");KEYS.forEach(k=>{if(!document.getElementById(k)){const s=document.createElement("section");s.className="sec";s.id=k;anchor.parentNode.insertBefore(s,anchor.nextSibling)}});})();


/* ---------- QUIZ BANK: [q, options, answer, explanation] ---------- */
const QUIZ={
 phy:[["The SI unit of electric flux is:",["N/C","N m²/C","C/m²","V/m"],1,"Φ = E·A, so the unit is (N/C)(m²) = N m²/C."],["A dielectric of constant K completely fills a parallel-plate capacitor. Its capacitance becomes:",["C/K","C","KC","K²C"],2,"C = Kε₀A/d, so it becomes K times larger."],["The magnetic force on a charge moving parallel to a magnetic field is:",["Maximum","Zero","qvB","Depends on the sign of the charge"],1,"F = qvB sin θ with θ = 0°, so F = 0."],["At resonance in a series LCR circuit, the power factor is:",["0","0.5","1","Infinite"],2,"At resonance X_L = X_C, so Z = R and cos φ = 1."],["In YDSE, if the slit separation d is doubled, the fringe width:",["Doubles","Halves","Stays the same","Becomes four times"],1,"β = λD/d."],["The stopping potential in the photoelectric effect depends on:",["Intensity of light","Frequency of light","Exposure time","Area of the plate"],1,"eV₀ = hν − φ₀."],["The ionisation energy of hydrogen in its ground state is:",["3.4 eV","10.2 eV","13.6 eV","1.51 eV"],2,"E₁ = −13.6 eV."],["In a p-type semiconductor, the majority carriers are:",["Electrons","Holes","Protons","Ions"],1,"Trivalent impurities such as boron create holes."],["Which waves are used in radar?",["X-rays","Microwaves","Gamma rays","Ultraviolet"],1,"Short wavelength lets microwaves travel as a narrow beam."],["The lens maker's formula involves:",["Only focal length","Refractive index and radii of curvature","Object distance only","Wavelength only"],1,"1/f = (n − 1)(1/R₁ − 1/R₂)."]],
 chem:[["Which is a colligative property?",["Viscosity","Osmotic pressure","Surface tension","Density"],1,"Colligative properties depend only on the number of solute particles."],["The unit of k for a first-order reaction is:",["mol L⁻¹ s⁻¹","s⁻¹","L mol⁻¹ s⁻¹","No unit"],1,"For order n the unit is (mol L⁻¹)^(1−n) s⁻¹."],["On dilution, molar conductivity:",["Decreases","Increases","Stays constant","Becomes zero"],1,"Ions move more freely and weak electrolytes dissociate more."],["The IUPAC name of [Co(NH₃)₆]Cl₃ is:",["Cobalt hexaammine chloride","Hexaamminecobalt(III) chloride","Hexaamminecobalt(II) chloride","Trichlorohexaamminecobalt"],1,"NH₃ is neutral and there are 3 Cl⁻ ions, so Co is +3."],["Zr and Hf have almost the same radius because of:",["Inert pair effect","Lanthanoid contraction","s-electron shielding","Hydrogen bonding"],1,"4f electrons shield poorly."],["Which gives a positive iodoform test?",["Methanol","Ethanol","Propan-1-ol","Benzaldehyde"],1,"Ethanol oxidises to CH₃CHO, which has a CH₃CO– group."],["Which aldehyde undergoes the Cannizzaro reaction?",["Acetaldehyde","Formaldehyde","Propanal","Butanal"],1,"It needs an aldehyde with no α-hydrogen."],["Hinsberg's reagent is:",["Benzenesulphonyl chloride","Benzoyl chloride","Acetyl chloride","Chloroform"],0,"It distinguishes 1°, 2° and 3° amines."],["Glucose heated for a long time with HI gives:",["n-Hexane","Gluconic acid","Sorbitol","Saccharic acid"],0,"This shows the six carbons form a straight chain."],["An SN1 reaction proceeds via:",["A carbanion","A carbocation","A free radical","One concerted step"],1,"SN1 has two steps, through a carbocation."]],
 math:[["The principal value of sin⁻¹(−1/2) is:",["−π/6","5π/6","7π/6","π/6"],0,"The range of sin⁻¹ is [−π/2, π/2]."],["A is 3×3 with |A| = 4. Then |adj A| is:",["4","12","16","64"],2,"|A|ⁿ⁻¹ = 4² = 16."],["d/dx (e^(x²)) =",["e^(x²)","2x e^(x²)","x² e^(x²)","2eˣ"],1,"Chain rule."],["f(x) = |x| at x = 0 is:",["Differentiable but not continuous","Continuous but not differentiable","Both","Neither"],1,"LHD = −1 and RHD = 1."],["∫₀^(π/2) sin x dx =",["0","1","π/2","−1"],1,"[−cos x] from 0 to π/2 = 1."],["The order and degree of (y″)³ + (y′)² + y = 0 are:",["2, 3","3, 2","2, 2","3, 3"],0,"Highest derivative y″, raised to power 3."],["a ⊥ b, |a| = 2, |b| = 3. Then |a × b| =",["0","5","6","1"],2,"|a||b| sin 90° = 6."],["A and B are independent, P(A) = 0.4, P(B) = 0.5. P(A ∩ B) =",["0.9","0.2","0.1","0.45"],1,"0.4 × 0.5."],["In an LPP, the optimal value occurs at:",["The origin","A corner point of the feasible region","The centre","Any interior point"],1,"Corner Point Theorem."],["The IF of dy/dx + y/x = x² is:",["x","1/x","eˣ","log x"],0,"e^∫(1/x)dx = x."]],
 eng:[["Who wrote 'The Last Lesson'?",["Anees Jung","Alphonse Daudet","Selma Lagerlöf","A.R. Barton"],1,"It is about losing one's language, set in Alsace."],["'Lost Spring' mainly deals with:",["War","Child labour and poverty","Nature","Friendship"],1,"Saheb the ragpicker and Mukesh of Firozabad."],["The poet of 'Keeping Quiet' is:",["John Keats","Pablo Neruda","Robert Frost","Kamala Das"],1,"He asks for a moment of silence and introspection."],["'A thing of beauty is a joy for ever' is by:",["Wordsworth","John Keats","Adrienne Rich","Neruda"],1,"From 'Endymion'."],["'Indigo' is about Gandhi's movement in:",["Dandi","Champaran","Kheda","Bardoli"],1,"Louis Fischer on the indigo sharecroppers."],["In 'The Rattrap', the peddler thinks the world is:",["A garden","A big rattrap","A stage","A battlefield"],1,"Its riches are bait."],["In 'Deep Water', Douglas overcomes his fear of:",["Heights","Water","Darkness","Crowds"],1,"After nearly drowning at the YMCA pool."],["'Aunt Jennifer's Tigers' was written by:",["Adrienne Rich","Kamala Das","Pearl S. Buck","Tishani Doshi"],0,"The tigers stand for the freedom she lacks."],["Who wrote 'The Enemy'?",["Susan Hill","Pearl S. Buck","Jack Finney","Kalki"],1,"Dr Sadao: humanity versus patriotism."],["A notice is usually written:",["In a box","As a letter","Without a heading","In the first person"],0,"A box, the organisation, NOTICE, date, heading, body, then name and designation."]],
 paint:[["'Bani Thani' belongs to which school?",["Mewar","Kishangarh","Bundi","Jaipur"],1,"Painted by Nihal Chand."],["Which is a Pahari sub-school?",["Mewar","Bundi","Kangra","Kishangarh"],2,"Basohli, Guler and Kangra are Pahari."],["The founder of the Bengal School is:",["Raja Ravi Varma","Abanindranath Tagore","Nandalal Bose","Jamini Roy"],1,"It was linked to cultural nationalism."],["'Journey's End' was painted by:",["Nandalal Bose","Abanindranath Tagore","Gaganendranath Tagore","Amrita Sher-Gil"],1,"An exhausted camel collapsing."],["Ustad Mansur worked in the court of:",["Akbar","Jahangir","Shah Jahan","Aurangzeb"],1,"Known for studies of birds and animals."],["Which is NOT a Deccan sub-school?",["Golconda","Bijapur","Ahmednagar","Bikaner"],3,"Bikaner is Rajasthani."],["Nandalal Bose was a student of:",["Raja Ravi Varma","Abanindranath Tagore","Jamini Roy","M.F. Husain"],1,"He later headed Kala Bhavana, Santiniketan."],["'Haldi Grinders' was painted by:",["Amrita Sher-Gil","Jamini Roy","M.F. Husain","N.S. Bendre"],0,"Western technique with Indian subjects."]]
};

/* ---------- PYQ-PATTERN: [marks, chapter, question, model answer] ---------- */
const PYQ={
 phy:[
  [2,"Electrostatic Potential","Draw equipotential surfaces for (a) a point charge and (b) a uniform electric field.","(a) Concentric spheres centred on the charge, getting further apart as r increases. (b) Equally spaced parallel planes perpendicular to the field lines."],
  [3,"Capacitance","A slab of thickness t and dielectric constant K is placed between the plates of a parallel-plate capacitor (separation d, area A). Derive its capacitance.","Field in air E₀ = σ/ε₀; in the slab E₀/K. V = E₀(d − t) + (E₀/K)t = (σ/ε₀)(d − t + t/K). Since C = Q/V and Q = σA: C = ε₀A / (d − t + t/K)."],
  [2,"Current Electricity","Define drift velocity. How does it change if the length of a wire is doubled at the same potential difference?","The average velocity with which free electrons drift opposite to the field: v_d = eEτ/m. E = V/l, so doubling l halves E, and the drift velocity is halved."],
  [3,"Moving Charges","State the Biot–Savart law and use it to find the magnetic field at the centre of a circular loop of radius R carrying current I.","dB = (μ₀/4π) I dl sin θ / r². At the centre every element is at distance R with θ = 90°, so B = (μ₀/4π)(I/R²)(2πR) = μ₀I/2R, along the axis."],
  [5,"Alternating Current","For a series LCR circuit, derive the impedance with a phasor diagram. Write the condition for resonance and the resonant frequency.","V_R is in phase with I, V_L leads by 90°, V_C lags by 90°. V² = V_R² + (V_L − V_C)², so Z = √(R² + (X_L − X_C)²) and tan φ = (X_L − X_C)/R. Resonance: X_L = X_C, so ω₀ = 1/√(LC) and f₀ = 1/(2π√LC). Z = R is minimum, current is maximum and the power factor is 1."],
  [3,"Ray Optics","An equiconvex lens (n = 1.5) has radii of curvature of 20 cm. Find its focal length. What happens to it when the lens is placed in water (n = 1.33)?","1/f = (1.5 − 1)(1/20 + 1/20) = 1/20, so f = 20 cm. In water: 1/f′ = (1.5/1.33 − 1)(2/20) ≈ 0.128 × 0.1, so f′ ≈ 78 cm. The focal length increases, about four times."],
  [2,"Dual Nature","Draw the graph of stopping potential against frequency of incident radiation. What do the slope and the intercept tell you?","A straight line that starts at the threshold frequency ν₀ on the frequency axis. From eV₀ = hν − φ₀: slope = h/e, the x-intercept = ν₀, and the extended y-intercept = −φ₀/e."],
  [3,"Atoms","Find the wavelength of the first line of the Balmer series of hydrogen.","Transition n = 3 → n = 2: ΔE = 13.6(1/4 − 1/9) = 1.89 eV. λ = hc/ΔE = 1240 eV nm / 1.89 eV ≈ 656 nm (red, Hα)."],
  [3,"Semiconductors","With a circuit diagram, explain how a full-wave rectifier works. Draw the input and output waveforms.","Two diodes with a centre-tapped transformer. In one half-cycle D₁ is forward biased and conducts; in the other half D₂ conducts. Current through the load flows in the same direction both times, so the output is pulsating DC for the whole cycle: a series of humps with no gaps."]
 ],
 chem:[
  [2,"Solutions","What is an azeotrope? Give an example of a maximum-boiling azeotrope.","A mixture that boils at constant temperature with the same composition in liquid and vapour, so it can't be separated by fractional distillation. Maximum-boiling (negative deviation): nitric acid and water, about 68% HNO₃."],
  [3,"Solutions","18 g of glucose (M = 180 g/mol) is dissolved in 1 kg of water. Find the boiling point of the solution. (K_b = 0.52 K kg mol⁻¹)","Moles = 18/180 = 0.1, so m = 0.1 mol/kg. ΔT_b = 0.52 × 0.1 = 0.052 K. Boiling point = 373.15 + 0.052 = 373.202 K."],
  [3,"Electrochemistry","Calculate the emf of Zn | Zn²⁺(0.1 M) || Cu²⁺(1 M) | Cu at 298 K. (E°cell = 1.10 V)","Zn + Cu²⁺ → Zn²⁺ + Cu, n = 2. E = 1.10 − (0.059/2) log(0.1/1) = 1.10 + 0.0295 ≈ 1.13 V."],
  [2,"Chemical Kinetics","Show that for a first-order reaction the time for 99.9% completion is about 10 times the half-life.","t₉₉.₉ = (2.303/k) log(100/0.1) = (2.303 × 3)/k = 6.909/k. t½ = 0.693/k. Ratio = 6.909/0.693 ≈ 10."],
  [3,"d- and f-Block","Why are transition metal compounds usually coloured? Why is Zn²⁺ colourless?","Partly filled d-orbitals split in the presence of ligands. An electron absorbs visible light to jump between them (d–d transition), and we see the complementary colour. Zn²⁺ is 3d¹⁰ with no vacancy, so no d–d transition is possible."],
  [3,"Coordination Compounds","[Ni(CN)₄]²⁻ is diamagnetic but [NiCl₄]²⁻ is paramagnetic. Explain using VBT.","Ni²⁺ is 3d⁸. CN⁻ is a strong ligand and pairs the electrons, so one 3d orbital is free: dsp² hybridisation, square planar, no unpaired electrons (diamagnetic). Cl⁻ is weak, so there is no pairing: sp³, tetrahedral, 2 unpaired electrons (paramagnetic)."],
  [2,"Alcohols & Phenols","Why is phenol more acidic than ethanol?","The phenoxide ion is stabilised by resonance, because the negative charge spreads over the ring. The ethoxide ion has no resonance and the ethyl group pushes electrons in, destabilising it. So phenol loses H⁺ more easily."],
  [2,"Aldehydes & Ketones","Give a chemical test to distinguish ethanal from propanone.","Tollens' test: ethanal gives a silver mirror; propanone doesn't. (Both give the iodoform test, so that test can't tell them apart.)"],
  [2,"Amines","Arrange in increasing order of basic strength in water: C₆H₅NH₂, NH₃, CH₃NH₂, (CH₃)₂NH.","C₆H₅NH₂ < NH₃ < CH₃NH₂ < (CH₃)₂NH. Aniline is weakest because its lone pair is delocalised into the ring; in water, the 2° amine is strongest because of inductive effect and solvation together."],
  [2,"Amines","Write the Hoffmann bromamide degradation reaction.","RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O. The amine has one carbon fewer than the amide."]
 ],
 math:[
  [2,"Inverse Trig","Find the value of tan⁻¹(√3) − sec⁻¹(−2).","tan⁻¹(√3) = π/3 and sec⁻¹(−2) = 2π/3 (range [0, π] excluding π/2). Answer: π/3 − 2π/3 = −π/3."],
  [2,"Differentiation","If y = log(sin x), find dy/dx.","dy/dx = (1/sin x)(cos x) = cot x."],
  [3,"Application of Derivatives","Find the intervals in which f(x) = x² − 4x + 6 is increasing or decreasing.","f′(x) = 2x − 4 = 0 at x = 2. f′ < 0 for x < 2, so it decreases on (−∞, 2). f′ > 0 for x > 2, so it increases on (2, ∞)."],
  [3,"Integrals","Evaluate ∫ x eˣ dx.","By parts with u = x and v = eˣ: x eˣ − ∫eˣ dx = eˣ(x − 1) + C."],
  [3,"Integrals","Evaluate ∫₀^(π/2) sin x/(sin x + cos x) dx.","Call it I. Using ∫₀^a f(x) dx = ∫₀^a f(a − x) dx, I = ∫₀^(π/2) cos x/(cos x + sin x) dx. Adding: 2I = ∫₀^(π/2) 1 dx = π/2, so I = π/4."],
  [3,"Differential Equations","Solve dy/dx + y = eˣ.","IF = e^∫1 dx = eˣ. y eˣ = ∫e²ˣ dx = e²ˣ/2 + C, so y = eˣ/2 + C e⁻ˣ."],
  [5,"Application of Integrals","Find the area enclosed by the ellipse x²/a² + y²/b² = 1.","Area = 4∫₀^a (b/a)√(a² − x²) dx = (4b/a)[x√(a² − x²)/2 + (a²/2) sin⁻¹(x/a)]₀^a = (4b/a)(πa²/4) = πab square units."],
  [2,"Vectors","Find the angle between a = î + ĵ and b = ĵ + k̂.","a·b = 1 and |a| = |b| = √2, so cos θ = 1/2 and θ = π/3 (60°)."],
  [4,"Probability","Bag I has 3 red and 4 black balls; Bag II has 5 red and 6 black. A bag is chosen at random and a ball drawn from it is red. Find the probability that it came from Bag II.","P(R|I) = 3/7 and P(R|II) = 5/11, each bag with probability 1/2. By Bayes: P(II|R) = (5/11) / (3/7 + 5/11) = (5/11) × (77/68) = 35/68."],
  [5,"Matrices","Use the matrix method to solve: x + y + z = 6, y + 3z = 11, x − 2y + z = 0.","Write AX = B with A = [[1,1,1],[0,1,3],[1,−2,1]]. |A| = 1(1 + 6) − 1(0 − 3) + 1(0 − 1) = 9 ≠ 0. Find adj A, then X = A⁻¹B = (1/9) adj(A) B. This gives x = 1, y = 2, z = 3 (check: 1 + 2 + 3 = 6 ✓)."]
 ],
 eng:[
  [3,"The Last Lesson","Why was M. Hamel dressed in his Sunday best, and why was the classroom so quiet that day?","An order had come from Berlin that only German would be taught in Alsace and Lorraine, so this was the last French lesson. M. Hamel wore his special clothes to honour it. The usual noise was gone, and village elders had come to sit in the back benches to show respect for their language and their country."],
  [3,"Lost Spring","Is Saheb happy working at the tea stall? Give reasons.","No. He earns 800 rupees and food, but he has lost his freedom. When he was a ragpicker the bag was his own and he was his own master. Now the steel canister belongs to the tea-stall owner, and his carefree look has gone."],
  [3,"Deep Water","How did Douglas overcome his fear of water?","He hired an instructor, who trained him bit by bit over months: first with a rope and pulley around his waist, then exhaling underwater, kicking, and finally swimming lengths. Douglas then tested himself alone at Lake Wentworth and Warm Lake until all his fear was gone."],
  [3,"The Rattrap","Why did the peddler sign himself as Captain von Stahle?","Edla Willmansson had treated him kindly and with respect, as if he really were a captain. Her kindness woke the goodness in him. He returned the stolen money and signed as a captain to show that she had raised him out of the rattrap."],
  [3,"Keeping Quiet","What does Neruda mean by 'the sadness of never understanding ourselves'?","Constant hurry and activity leave us no time to look inward. We do things without reflecting, which leads to conflict and harm to nature. A moment of silence would let us understand ourselves and others."],
  [3,"The Tiger King","How does the Tiger King's death show irony?","He killed 99 tigers to escape the prophecy that the hundredth would kill him. He finally died from an infected splinter of a wooden toy tiger, so the one 'tiger' he never feared fulfilled the prophecy."],
  [3,"On the Face of It","What did Mr Lamb teach Derry?","Not to be bitter or shut himself away because of his burnt face, and not to care what others say. To use his mind, enjoy the world and go out to meet people. Derry decides to return to the garden, which shows he has changed."],
  [5,"Writing: Notice","Your school is holding an inter-house science quiz. As head of the Science Club, write a notice for the school notice board. (Up to 50 words)","Put it in a box. School name; NOTICE; date; heading (Inter-House Science Quiz); body: date, time, venue, who can take part, how many per house, who to give names to and by when; signature, name and designation (Head, Science Club)."]
 ],
 paint:[
  [3,"Pahari School","Write about the main features of the Kangra school of painting.","Graceful, delicate lines and soft, cool colours. Themes of Krishna–Radha love, the Gita Govinda, Bhagavata Purana and Baramasa. Lush green landscapes, flowing rivers and a lyrical, romantic mood. Female figures have refined features."],
  [3,"Mughal School","What are the main features of Mughal miniature painting?","Realism and portraiture; court scenes, hunts, historical events and studies of nature. Fine brushwork and rich colours with gold. Persian influence blended with Indian elements. It developed under Akbar and reached its height under Jahangir."],
  [3,"Deccan School","Describe the main features of the Deccan school.","Rich, bright colours and use of gold; Persian, Turkish and local influences. Tall, graceful figures and decorative backgrounds. Main centres: Ahmednagar, Bijapur, Golconda and Hyderabad."],
  [3,"Bengal School","Why is the Bengal School linked with cultural nationalism?","During the Swadeshi movement, artists rejected the Western academic style and looked to Indian traditions such as Ajanta and miniatures for inspiration. Abanindranath Tagore led this search for an Indian identity in art, for example in his Bharat Mata."],
  [5,"Appreciation","Write an appreciation of 'Bani Thani'.","Kishangarh school, by Nihal Chand, made under Raja Sawant Singh in the mid-18th century. A profile of a woman with an elongated face, arched eyebrows, lotus-petal eyes, a sharp nose and pointed chin, which became the Kishangarh ideal. Delicate lines, a transparent odhni and fine jewellery. Calm, graceful and idealised beauty."],
  [3,"Modern Trends","Write a short note on the contribution of Nandalal Bose.","A student of Abanindranath Tagore and a leading Bengal School artist. He headed Kala Bhavana at Santiniketan and trained many artists. He painted the Haripura posters for the Congress session and illustrated the original Constitution of India."]
 ]
};

/* ---------- SHORT TESTS: mcq [q, opts, ans], written [q, model, marks] ---------- */
const TESTS={
 phy:{mins:15,mcq:[["The electric potential at the midpoint of an electric dipole is:",["Maximum","Zero","Infinite","kp/r²"],1],["Two 4 μF capacitors are joined in series. The equivalent capacitance is:",["8 μF","4 μF","2 μF","1 μF"],2],["Kirchhoff's junction rule is based on conservation of:",["Energy","Charge","Momentum","Mass"],1],["Lenz's law is a consequence of conservation of:",["Charge","Energy","Momentum","Mass"],1],["The average power in a purely inductive AC circuit is:",["Maximum","Zero","V_rms I_rms","Infinite"],1],["Total internal reflection can happen when light travels from:",["Rarer to denser","Denser to rarer","Vacuum to glass","Air to water"],1],["The wave nature of electrons was shown by:",["Millikan's experiment","Davisson–Germer experiment","Rutherford's experiment","Hertz's experiment"],1],["Nuclear forces are:",["Long range","Short range and charge independent","Only attractive between protons","Electrostatic"],1]],
  written:[["Define electric dipole moment. Give its SI unit and direction.","p = q × 2a, the product of either charge and the distance between them. SI unit: C m. It points from −q to +q.",2],["Give two differences between interference and diffraction.","(1) Interference comes from two coherent sources; diffraction comes from different parts of one wavefront. (2) Interference fringes have equal width and equal intensity; in diffraction the central maximum is widest and brightest, and intensity falls off for later fringes.",2]]},
 chem:{mins:15,mcq:[["Molality is preferred over molarity because it:",["Is easier to calculate","Does not depend on temperature","Uses volume","Is always larger"],1],["For a zero-order reaction, the rate is:",["Proportional to concentration","Independent of concentration","Proportional to concentration squared","Always zero"],1],["A salt bridge:",["Increases the emf","Keeps the solutions electrically neutral","Stops the reaction","Provides electrons"],1],["The coordination number of Fe in [Fe(C₂O₄)₃]³⁻ is:",["3","4","6","2"],2],["Which reacts fastest by SN2?",["CH₃Cl","(CH₃)₃CCl","(CH₃)₂CHCl","C₆H₅Cl"],0],["Which alcohol gives turbidity fastest in the Lucas test?",["Primary","Secondary","Tertiary","Methanol"],2],["Aniline with bromine water gives:",["2,4,6-tribromoaniline","p-bromoaniline","Benzene","Bromobenzene"],0],["Hydrolysis of sucrose gives:",["Glucose only","Glucose and fructose","Glucose and galactose","Fructose only"],1]],
  written:[["Define molar conductivity and give its unit.","The conductivity of a volume of solution containing one mole of electrolyte: Λm = κ/c (or κ × 1000/M). Unit: S cm² mol⁻¹.",2],["k = 0.0693 min⁻¹ for a first-order reaction. Find its half-life.","t½ = 0.693/k = 0.693/0.0693 = 10 min.",2]]},
 math:{mins:15,mcq:[["If A = [[2, 0], [0, 3]], then |A| =",["5","6","0","1"],1],["The domain of cos⁻¹ x is:",["[0, π]","[−1, 1]","R","(−1, 1)"],1],["d/dx (sin⁻¹ x) =",["1/√(1 − x²)","−1/√(1 − x²)","1/(1 + x²)","cos⁻¹ x"],0],["∫ (1/x) dx =",["x⁻²","log|x| + C","−1/x² + C","eˣ + C"],1],["∫₋₁¹ x³ dx =",["1/2","0","1","2"],1],["The direction cosines of the x-axis are:",["0, 0, 1","1, 0, 0","0, 1, 0","1, 1, 1"],1],["P(A) = 0.6 and P(B|A) = 0.5. P(A ∩ B) =",["0.3","1.1","0.12","0.83"],0],["If a = 2î + ĵ and b = î − 3ĵ, then a·b =",["5","−1","1","−5"],1]],
  written:[["Find dy/dx if x = a cos t and y = a sin t.","dx/dt = −a sin t and dy/dt = a cos t, so dy/dx = −cot t.",2],["Find the maximum value of f(x) = −x² + 4x + 1.","f′(x) = −2x + 4 = 0 gives x = 2, and f″ = −2 < 0, so it is a maximum. f(2) = −4 + 8 + 1 = 5.",2]]},
 eng:{mins:15,mcq:[["The main character of 'Going Places' is:",["Jansie","Sophie","Geoff","Danny Casey"],1],["'My Mother at Sixty-six' was written by:",["Kamala Das","Adrienne Rich","Pablo Neruda","Robert Frost"],0],["'A Roadside Stand' was written by:",["John Keats","Robert Frost","Pablo Neruda","Kamala Das"],1],["In 'The Third Level', Charley finds the third level at:",["Times Square","Grand Central Station","Galesburg","Brooklyn"],1],["'Journey to the End of the Earth' is about a trip to:",["The Arctic","Antarctica","The Himalayas","The Sahara"],1],["'Memories of Childhood' is by:",["Zitkala-Sa and Bama","Anees Jung","Susan Hill","Kalki"],0],["'Poets and Pancakes' is set at:",["Gemini Studios","Prabhat Studios","Bombay Talkies","A bakery"],0],["A report should start with:",["Dear Sir","A heading and a by-line","The date only","A conclusion"],1]],
  written:[["Give the central idea of 'A Thing of Beauty'.","Beautiful things give lasting joy. Their loveliness only grows and never fades away. Nature's beauty – the sun, moon, trees, daffodils, streams – binds us to the earth and helps us bear the sorrow and gloom of life.",2],["Why are Sophie's dreams in 'Going Places' unrealistic?","She comes from a poor working-class family and is expected to work in a biscuit factory, yet she dreams of owning a boutique, becoming an actress or a fashion designer, and even imagines a secret meeting with the footballer Danny Casey. Her dreams have no link with her real situation.",2]]},
 paint:{mins:12,mcq:[["Basohli is a sub-school of:",["Rajasthani","Pahari","Mughal","Deccan"],1],["Kishangarh paintings are known for:",["Short, round faces","Elongated faces and arched eyebrows","Only landscapes","Black-and-white lines"],1],["Mughal painting reached its height under:",["Babur","Jahangir","Aurangzeb","Humayun"],1],["Abanindranath Tagore's painting showing the nation as a woman is:",["Sati","Bharat Mata","Shiva and Sati","Meghdoot"],1],["Golconda is a centre of the:",["Pahari school","Deccan school","Bengal school","Rajasthani school"],1],["Amrita Sher-Gil's style combined:",["Western technique with Indian subjects","Only Persian elements","Mughal and Rajput only","Japanese wash only"],0]],
  written:[["State any four features of Pahari painting.","Any four: delicate, graceful lines; soft, cool colours (Kangra) or bold primary colours (Basohli); themes from Krishna-lila, Gita Govinda and Ramayana; lush natural landscapes; idealised female figures; a lyrical, romantic mood.",2],["Write one contribution of Abanindranath Tagore to Indian art.","He founded and led the Bengal School, which revived Indian traditions in painting against Western academic art. He developed the wash technique and painted works such as Bharat Mata and Journey's End.",2]]}
};

/* ---------- IMPORTANT QUESTIONS ---------- */
const IMPQ={
 phy:[["Electrostatics",["Field of a dipole on the axial and equatorial lines","Torque on a dipole in a uniform field; its potential energy","Gauss's law: infinite line charge, infinite plane sheet, thin spherical shell","Capacitance with a dielectric slab","Energy stored in a capacitor; series and parallel combinations"]],["Current Electricity",["Derive I = neAv_d","Kirchhoff's laws: circuit numericals","Wheatstone bridge; meter bridge","EMF, internal resistance, terminal voltage; cells in series and parallel"]],["Magnetism & EMI",["Field on the axis of a circular loop","Ampere's law: solenoid and toroid","Force between parallel wires; definition of the ampere","Moving coil galvanometer; converting it to an ammeter or voltmeter","Cyclotron","Motional emf; self- and mutual inductance"]],["AC & EM Waves",["Series LCR: impedance, phasors, resonance, power factor","Average power; wattless current","Transformer: principle, working, energy losses","EM spectrum and its uses"]],["Optics",["Refraction at a spherical surface; lens maker's formula","Prism: minimum deviation","Ray diagrams: compound microscope and astronomical telescope","Huygens' principle: reflection and refraction","YDSE fringe width; single-slit diffraction"]],["Modern Physics & Electronics",["Einstein's photoelectric equation and its graphs","de Broglie wavelength of an electron accelerated through V","Bohr's model: radius and energy; spectral series","Binding energy curve; nuclear forces","p-n junction V-I characteristics; full-wave rectifier"]]],
 chem:[["Solutions",["Raoult's law; deviations; azeotropes","Colligative property numericals; molar mass","van't Hoff factor"]],["Electrochemistry",["Nernst equation; E°cell and ΔG°","Kohlrausch's law; Λm against √c","Electrolysis products; Faraday's laws","Fuel cells; corrosion"]],["Chemical Kinetics",["Order vs molecularity; pseudo first order","First-order integrated equation; half-life","Arrhenius numericals"]],["d-, f-Block & Coordination",["Variable oxidation states, colour, catalytic behaviour","Lanthanoid contraction","K₂Cr₂O₇ and KMnO₄","IUPAC names; isomerism","VBT: hybridisation, shape, magnetism","CFT splitting; spectrochemical series"]],["Organic",["SN1 vs SN2","Acidity of phenol","All named reactions","Distinguishing tests","Basicity order of amines","Hoffmann, Gabriel, carbylamine, diazonium reactions","20+ two- and three-step conversions"]],["Biomolecules",["Glucose structure and reactions","Peptide bond; protein structure; denaturation","DNA vs RNA; vitamins"]]],
 math:[["Relations & Inverse Trig",["Equivalence relation proofs","One-one and onto proofs","Principal values; simplification"]],["Matrices & Determinants",["Solve equations by the matrix method (5 marks)","A⁻¹ from a matrix equation","Properties of adjoint"]],["Differentiation",["Continuity of piecewise functions","Implicit, parametric, logarithmic differentiation","Second-order derivative proofs"]],["Application of Derivatives",["Rate of change","Increasing and decreasing intervals","Maxima-minima word problems (5 marks)"]],["Integrals & Areas",["Partial fractions; by parts; special integrals","Definite integrals using properties","Area between a curve and a line"]],["Differential Equations",["Variable separable","Homogeneous","Linear"]],["Vectors & 3-D",["Projection; area using the cross product","Shortest distance between skew lines","Foot of the perpendicular; image of a point"]],["LPP & Probability",["Graphical LPP","Bayes' theorem","Conditional probability; probability distribution and mean"]]],
 eng:[["Prose (Flamingo)",["The Last Lesson","Lost Spring","Deep Water","The Rattrap","Indigo","Poets and Pancakes","The Interview","Going Places"]],["Poetry",["My Mother at Sixty-six","Keeping Quiet","A Thing of Beauty","A Roadside Stand","Aunt Jennifer's Tigers"]],["Vistas",["The Third Level","The Tiger King","Journey to the End of the Earth","The Enemy","On the Face of It","Memories of Childhood"]],["Writing (2 of each)",["Notice","Formal invitation and reply","Informal invitation and reply","Job application with résumé","Article","Report"]]],
 paint:[["Rajasthani & Pahari",["Features of the Rajasthani school and its sub-schools","Features of the Pahari school (Basohli, Guler, Kangra)","Appreciation of each prescribed painting"]],["Mughal & Deccan",["Mughal painting under Akbar, Jahangir and Shah Jahan","Features of the Deccan school","Appreciation of each prescribed painting"]],["Bengal School & Modern",["Bengal School and nationalism","Abanindranath Tagore and Nandalal Bose","Modern Indian art; Progressive Artists' Group","Appreciation of prescribed modern works"]]]
};

/* ---------- STATE ---------- */
QUIZ.mus=MUSDATA.quiz;PYQ.mus=MUSDATA.pyq;TESTS.mus=MUSDATA.tests;IMPQ.mus=MUSDATA.impq;
Object.entries(window.XSUB||{}).forEach(([k,o])=>{
  o.bank=o.bank.map(r=>r.length===5?[r[0],r[1],r[2],r[3],0,null,r[4]]:r);BANKRAW[k]=o.bank;const chs=o.units.flatMap(u=>u[2]);
  const mcq=o.bank.filter(r=>r[1]==="mcq"),wr=o.bank.filter(r=>r[1]!=="mcq"&&r[7]==null);
  QUIZ[k]=mcq.slice(0,15).map(r=>[r[3],r[4],r[5],r[6]]);
  PYQ[k]=o.cls?[]:wr.map(r=>[r[1]==="la"?(o.board[0]===80?6:5):r[1]==="case"?4:r[1]==="sa2"?2:3,chs[r[0]],r[3],r[6]]);
  TESTS[k]={mins:20,mcq:mcq.filter((_,i)=>i%2===1).slice(0,8).map(r=>[r[3],r[4],r[5]]),written:wr.filter(r=>r[1]!=="la").slice(0,3).map(r=>[r[3],r[6],r[1]==="sa2"?2:3])};
  IMPQ[k]=o.units.map(u=>[u[0],u[2].map(c=>{const i=chs.indexOf(c),q=wr.filter(r=>r[0]===i).map(r=>r[3]);return q.length?q:[`${c}: key terms, definitions and examples`]}).flat()]);
  if(window.TOPICS){TOPICS[k]=chs.map((c,i)=>{const n=(o.notes||[])[i];const h=n?n.split("\n").filter(l=>l.startsWith("## ")).map(l=>l.slice(3)):[];return h.length?h:["Read the NCERT chapter","Key terms and definitions","Examples and case points","Back-exercise questions"]})}
  if(window.NC&&!(window.__ncxs&&window.__ncxs[k]))chs.forEach((c,i)=>{const own=wr.filter(r=>r[0]===i);let n=(o.notes||[])[i];
    if(!n){const m=o.bank.filter(r=>r[0]===i);n=`## Key points\n`+m.map(r=>"- "+(r[1]==="mcq"?r[4][r[5]]+": "+r[6]:r[6])).join("\n")+(m.length?"":"\n- Read the NCERT chapter and make your own notes.")}
    NC(k,i,null,n,(o.cls?(()=>{const nz=t=>String(t||"").replace(/<[^>]+>/g,"").toLowerCase().replace(/[^\p{L}\p{N}]/gu,""),seen=new Set((((window.NCEX||{})[k]||{})[i]||[]).map(r=>nz(r[1])));return o.bank.filter(r=>{if(r[0]!==i||!["sa2","sa3","sa","la","case"].includes(r[1]))return false;const z=nz(r[3]);if(seen.has(z))return false;seen.add(z);return true})})():own).map(r=>[r[3],r[6]]))});
});window.__ncxs=Object.assign(window.__ncxs||{},Object.fromEntries(Object.keys(window.XSUB||{}).map(k=>[k,1]))); /* per subject: a class loaded later (class switch) still gets its notes */

const DEF_DATES={m10:"2027-02-17",sc10:"2027-02-22",en10:"2027-02-26",hiA10:"2027-03-03",hiB10:"2027-03-03",ss10:"2027-03-08",phy:"2027-02-16",chem:"2027-02-27",math:"2027-03-09",eng:"2027-03-05",bio:"2027-03-25",acc:"2027-02-23",geo:"2027-02-25",psy:"2027-03-02",eco:"2027-03-16",pol:"2027-03-19",hist:"2027-03-27",soc:"2027-03-30",bst:"2027-04-01",paint:"",mus:""};
const escH=t=>String(t==null?"":t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const isoDate=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v);
const cleanDates=o=>{const r={};if(o&&typeof o==="object")Object.keys(o).forEach(k=>{if(isoDate(o[k])||o[k]==="")r[k]=o[k]});return r};
let dates=Object.assign({},DEF_DATES,cleanDates(store.get("bph_dates",{})));
let done=store.get("bph_done",{});
let iDone=store.get("bph_impq",{});
let pyqDone=store.get("bph_pyq",{});
let paperDone=store.get("bph_papers",{});
let best=store.get("bph_best",{});
let cur={pyq:"phy",test:"phy",quiz:"phy",imp:"phy",bank:"phy",builder:"phy",papers:"phy",stats:"phy",focus:"phy",fs:"phy"};
Object.keys(cur).forEach(k=>{if(!KEYS.includes(cur[k]))cur[k]=KEYS[0]});
let bst=store.get("bph_bank",{}), att=store.get("bph_att",{}), mist=store.get("bph_mist",{}), slog=store.get("bph_log",{});
let quizAns={}; let pyqOpen={};
let T=null; // active test
const C=s=>`var(--${s})`;

/* ---------- NAV ---------- */
const NAV=(()=>{const MODEX=(STREAM&&STREAM.mode&&STREAM.mode!=="board")?STREAM.mode:"board";
  const acct=["account",(window.BPHAuth&&BPHAuth.available()&&BPHAuth.current())?"My account":"Log in / Sign up"];
  if(STREAM&&!STREAM.mode&&STREAM.id!=="custom")return [["Start here",[["modes","Board or entrance exam"],["streams","Change stream"],["classes","Change class"]]],["Account",[acct]]];
  const subs=KEYS.filter(k=>SUBJ[k]).map(k=>[k,SUBJ[k].name]);
  if(MODEX!=="board"){const nm={jee:"JEE",neet:"NEET",nda:"NDA",ca:"CA Foundation",cuet:"CUET",clat:"CLAT"}[MODEX],hasRep=CLS==="12"&&["jee","neet","nda"].includes(MODEX),hasRq=CLS==="12"&&["jee","neet","nda","cuet"].includes(MODEX);
    return [["Home",[["xhome","Overview"],["sess","Study session"],["stime","Study time & goal"],...(TRACK?[["tplan","Drop-year roadmap"]]:[]),["myplan","My study plan"]],"home"],
      ["Padhai",[...(TRACK?[["tsyl","Full syllabus (11 + 12)"]]:[]),["notes","Short notes"],["ncert","NCERT corner"],["formulas","Formula sheets"],...(["jee","neet"].includes(MODEX)&&CLS==="12"?[["diagrams","Diagram practice"]]:[]),...(["nda","clat","cuet"].includes(MODEX)?[["gk","GK & current affairs"]]:[]),...(TRACK==="nda"?[["tssb","SSB & fitness"]]:[]),...subs],"learn"],
      ["Tests",[["xdaily","Daily practice"],...(hasRq?[["repq","Repeated questions (10 yrs)"]]:[]),...(hasRep?[["xtopics","Topics asked again"]]:[]),["xchap","Chapter practice"],["level","Level practice"],["xmock","Mock tests"],...(hasRep?[["xpredict","Predicted paper"]]:[]),["xpast","Papers by year"],["results","My results"]],"practice"],
      ["Revise",[["due","Due today"],["mistakes","Revision list"],["hy","High-yield revision"],["flash","Flashcards"],["saved","Saved & doubts"],["doubt","Doubt Finder"],["weak","Weak chapters"]],"revise"],
      ["Profile",[["report","Report card"],["friends","Study Buddies"],["corner","Study corner"],["focus","Focus timer"],["fun","Fun zone"],["relax","Mind relax"],...(TRACK?[["tguide","Exam dates & eligibility"]]:[]),["examinfo",nm+" exam info"],["about","About this app"],["skills","Education skills"],["links",nm+" official links"],acct],"me"]]}
  return [["Home",[["home","Dashboard"],...(CLS==="9"?[["fun","Masti zone 🎮"]]:[]),["sess","Study session"],["stime","Study time & goal"],["planner","Today's plan"],["myplan","My study plan"],...(CLS==="10"||CLS==="12"?[["btime","Board exam timetable"]]:[])],"home"],
    ["Padhai",[...subs,["notes","Short notes"],["ncert","NCERT corner"],["formulas","Formula sheets"],...(KEYS.some(k=>["bio","phy","chem"].includes(k))?[["diagrams","Diagram practice"]]:[])],"learn"],
    ["Tests",[["bank","Question bank"],["impq","Must-do questions"],...(CLS==="12"?[["repq","Repeated questions (10 yrs)"]]:[]),["quiz","Quick quiz"],["level","Level practice"],...(KEYS.some(k=>k==="acc11"||k==="acc")?[["jlab","Journal Entry Lab"]]:[]),["builder","Chapter & unit tests"],["papers",CLS==="10"||CLS==="12"?"Full board papers":"Full practice papers"],...(CLS==="12"?[["pyq","Board past papers"],["pract","Practicals & projects"]]:[]),["results","My results"]],"practice"],
    ["Revise",[["due","Due today"],["mistakes","Revision list"],["hy","High-yield revision"],["flash","Flashcards"],["saved","Saved & doubts"],["doubt","Doubt Finder"],["weak","Weak chapters"]],"revise"],
    ["Profile",[["report","Report card"],["stats","My stats"],["friends","Study Buddies"],["corner","Study corner"],["focus","Focus timer"],...(CLS==="9"?[]:[["fun","Fun zone"]]),["relax","Mind relax"],["examinfo","Exam info"],["about","About this app"],["tips","Exam-day tips"],["skills","Education skills"],["links","Board official links"],["classes","Change class"],acct],"me"]]})();
/* one-line detail under every menu item */
const NAVDESC={btime:"Countdown + day-wise plan to the last paper",doubt:"Type a doubt, get matching notes and answers",friends:"Compare progress with friends",sess:"Learn, practise, quiz, fix · with breaks",stime:"Daily goal, calendar, weekly report",tguide:"Official 2027 dates, who can apply",tplan:"Phases to exam day",tsyl:"Every chapter, Class 11 + 12",tssb:"Interview guide, fitness log",results:"Scores, trend, weak chapters",learn:"Subjects, chapters, notes",practice:"Practice, tests, papers",revise:"Due today, mistakes, flashcards",me:"Progress, account, settings",classes:"Class 9, 10, 11 or 12",home:"Countdown, progress, focus",planner:"What to study today",myplan:"Week-by-week plan to exam day",due:"Spaced revision",
  notes:"Chapter summaries",ncert:"Textbook exercises, solved",formulas:"Every chapter, one sheet",hy:"Last-minute essentials",flash:"Flip and recall",diagrams:"Labelled, with real 3D models",
  bank:"All questions by chapter",impq:"Most important to practise",repq:"Asked again and again",quiz:"10 quick questions",level:"Easy, medium, hard · 10 each",jlab:"Run a shop, pass every entry",
  builder:"Pick chapters, timed test",papers:"3-hour CBSE pattern",pyq:"Past papers library",pract:"Labs, viva, project dates",
  mistakes:"Wrong and marked questions",saved:"Starred questions and doubts",weak:"Chapters to fix first",report:"Marks by subject",stats:"Accuracy, time, mistakes",
  fun:"Brain games",relax:"Breathing and calm sounds",corner:"Streak and badges",focus:"Pomodoro study timer",tips:"Before and during the exam",skills:"Study methods and careers",
  links:"Official websites",account:"Save your progress",modes:"Board or entrance exam",streams:"Medical, Non-Medical, Commerce, Arts",
  xhome:"Countdown and your stats",xdaily:"A fresh set every day",xtopics:"Topics that keep coming",xchap:"Chapter-wise question sets",xmock:"Full-length timed papers",xpredict:"Sets A, B and C",xpast:"Year-wise papers and library",gk:"GK and current affairs",examinfo:"Pattern, dates, marking",about:"How to use, where things are",learn:"Subjects, chapters, notes",practice:"Questions, tests, papers",revise:"Due today, mistakes, flashcards",me:"Progress, streak, settings"};
function navMeta(id){try{
  if(SUBJ[id]&&SUBJ[id].units){const n=ALLCH(id).length;return `${n} chapters · ${pct(id)}% done`}
  if(id==="due"){const n=dueList().length;return n?`${n} to revise today`:NAVDESC.due}
  if(id==="mistakes"){const n=revIds().length;return n?`${n} question${n>1?"s":""} to revise`:NAVDESC.mistakes}
  if(id==="saved"){const n=Object.keys(bst).filter(k=>bst[k]&&bst[k].bm).length;return n?`${n} starred question${n>1?"s":""}`:NAVDESC.saved}
  if(id==="bank"){const n=BANK.filter(x=>KEYS.includes(x.s)).length;return n?`${n}+ questions by chapter`:NAVDESC.bank}
  if(id==="xmock"){const E=EXAMS[CUREX()];return E&&E.papers?`${E.papers.length} full timed papers`:NAVDESC.xmock}
  if(id==="account"){const c=window.BPHAuth&&BPHAuth.available()&&BPHAuth.current();return c?"@"+c.username:NAVDESC.account}
}catch(e){}return NAVDESC[id]||""}
function updateNavMeta(){document.querySelectorAll(".meta[data-meta]").forEach(el=>{const t=navMeta(el.dataset.meta);if(el.textContent!==t)el.textContent=t})}

const PAGEGROUP={};NAV.forEach(([g,items])=>items.forEach(([id,l])=>PAGEGROUP[id]=[g,l]));
const ICONS={tguide:"M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5 M9 15l2 2 4-4",tplan:"M6 21a2 2 0 1 0 0-4a2 2 0 1 0 0 4 M18 7a2 2 0 1 0 0-4a2 2 0 1 0 0 4 M8 19h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7",tsyl:"M10 6h10 M10 12h10 M10 18h10 M4 6l1.2 1.2L7.5 5 M4 12l1.2 1.2L7.5 11 M4 18l1.2 1.2L7.5 17",tssb:"M8 3h8l-2.5 6h-3z M12 9a6 6 0 1 0 0 12a6 6 0 1 0 0-12 M12 12.5l1.1 2.2 2.4.3-1.8 1.7.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.7 2.4-.3z",results:"M4 19.5h16 M5.5 15.5l4-4.5 3 3 5.5-6.5 M14.5 7.5h3.5v3.5",search:"M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14 M16.2 16.2L21 21",classes:"M12 4L2 9l10 5 10-5z M6 11v5c0 1.6 2.7 3 6 3s6-1.4 6-3v-5 M22 9v6",examinfo:"M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M12 11v5.5 M12 7.6v.2",about:"M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z M5 17a3 3 0 0 1 3-3h9 M9 8h5",due:"M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M12 7v5l3 2",hy:"M13 2L4 14h7l-1 8 9-12h-7z",pract:"M9 3h6 M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3 M7.5 15h9",account:"M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8z M4 21c0-4 4-6 8-6s8 2 8 6",fun:"M8 12h4 M10 10v4 M15 11h.01 M17 13h.01 M7 7h10a4 4 0 0 1 4 4v2a4 4 0 0 1-7 2.6H10A4 4 0 0 1 3 13v-2a4 4 0 0 1 4-4z",relax:"M12 21c-5-3-8-7-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 4-3 8-8 11z",skills:"M12 3L2 8l10 5 10-5z M6 10v5c3 2 9 2 12 0v-5",repq:"M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z",myplan:"M4 5h16v15H4z M4 9h16 M8 3v4 M16 3v4 M8 13h3 M8 16h6",report:"M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5",diagrams:"M4 4h7v7H4z M13 13h7v7h-7z M11 7.5h4.5V13",links:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",flash:"M4 6h12v12H4z M8 3h12v12",saved:"M6 3h12v18l-6-4-6 4z",weak:"M3 3v18h18 M7 14l4-4 3 3 5-6",gk:"M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18",xhome:"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",xdaily:"M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5",xmock:"M9 3h6v3H9z M6 5h12v16H6z M9 11h6 M9 15h4",xpredict:"M3 17l6-6 4 4 8-8 M15 7h6v6",xtopics:"M4 12a8 8 0 1 0 3-6.2 M4 4v5h5",xchap:"M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4z M20 5h-6",xpast:"M12 8v4l3 2 M3 12a9 9 0 1 0 3-6.7 M3 4v4h4",com:"M4 20V10 M10 20V4 M16 20v-7 M22 20H2",arts:"M4 20c4 0 6-2 6-5s2-4 4-4 6 1 6-4-5-4-8-4S4 6 4 12z",mistakes:"M4 4h16v16H4z M8 9l3 3 5-5",jeeadv:"M12 3l8 4.5v9L12 21l-8-4.5v-9z",jee:"M12 3l8 4.5v9L12 21l-8-4.5v-9z M12 12l8-4.5 M12 12v9 M12 12L4 7.5",neet:"M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z",nda:"M12 2l3 6 6 1-4.5 4.5L18 20l-6-3-6 3 1.5-6.5L3 9l6-1z",mock:"M9 3h6v3H9z M6 5h12v16H6z M9 11h6 M9 15h4",streams:"M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",notes:"M5 3h11l3 3v15H5z M8 9h8 M8 13h8 M8 17h5",ncert:"M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4z M20 5h-6a3 3 0 0 0-3 3 M20 5v13h-6",planner:"M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5 M9 15l2 2 4-4",home:"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",help:"M4 5h16v11H9l-5 4z M8 9h8 M8 12h5",formulas:"M6 3h12v18H6z M9 7h6 M9 11h6 M9 15h4",corner:"M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",plan:"M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5",bank:"M4 7l8-4 8 4-8 4z M4 12l8 4 8-4 M4 17l8 4 8-4",builder:"M10 6h10 M10 12h10 M10 18h10 M4 6l1.5 1.5L8 5 M4 12l1.5 1.5L8 11 M4 18l1.5 1.5L8 17",papers:"M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7 M9 17h5",quiz:"M13 2L4 14h7l-1 8 9-12h-7z",pyq:"M12 7v5l3 2 M3.5 12a8.5 8.5 0 1 0 2.5-6 M3 4v4h4",tests:"M12 9v4l2 2 M9 2h6 M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16z",impq:"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",mistakes:"M20 11a8 8 0 1 0-2.3 5.7 M20 4v7h-7",stats:"M5 20V11 M12 20V4 M19 20v-7",focus:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",sess:"M12 3a9 9 0 1 0 9 9 M21 3v6h-6 M10 8.5l5 3.5-5 3.5z",stime:"M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M12 7v5l3 2",tips:"M4 20l4-1 11-11-3-3L5 16z M14 6l3 3"};
ICONS.btime="M6 3h12 M6 21h12 M7 3v2.5c0 2.5 5 4.5 5 6.5s-5 4-5 6.5V21 M17 3v2.5c0 2.5-5 4.5-5 6.5s5 4 5 6.5V21";ICONS.uilang="M3 5h10 M8 3v2 M5.5 5c.4 3.4 2.6 6.4 6 8 M10.5 5c-.6 3.6-3 6.6-6.5 8 M13 21l4-9 4 9 M14.4 18h5.2";ICONS.doubt="M10.5 3a7.5 7.5 0 1 0 0 15a7.5 7.5 0 1 0 0-15 M16 16l5 5 M8.4 8.6a2.1 2.1 0 1 1 3 1.9c-.6.3-.9.8-.9 1.4 M10.5 14.3v.1";ICONS.friends="M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 1 0 0 7 M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5 M16 4.3a3.3 3.3 0 0 1 0 6.4 M17.6 14.6c2.2.6 3.5 2.4 3.9 5.4";ICONS.tsz="M3 18l4.5-12h1L13 18 M4.6 14h6.8 M14.5 18l3-8h1l3 8 M15.6 15.5h4.8";
ICONS.jlab="M5 3h14v18H5z M9 3v18 M12 8h4 M12 12h4 M12 16h2";
ICONS.level="M4 20V14h4v6 M10 20V9h4v11 M16 20V4h4v16 M3 20h18";
const icon=id=>ICONS[id]?`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[id]}"/></svg>`:`<span class="dot"></span>`;
/* ---------- 5 MAIN SECTIONS + lively bits ---------- */
Object.assign(ICONS,{learn:"M3 5.5h6a3 3 0 0 1 3 3V20a2.3 2.3 0 0 0-2.3-2.3H3z M21 5.5h-6a3 3 0 0 0-3 3V20a2.3 2.3 0 0 1 2.3-2.3H21z",practice:"M9 3h6v3H9z M7 5H5.5v16h13V5H17 M8.5 13.5l2.5 2.5 4.5-5",revise:"M4.5 12a7.5 7.5 0 0 1 13.2-4.9L20 9.5 M20 4.5v5h-5 M19.5 12a7.5 7.5 0 0 1-13.2 4.9L4 14.5 M4 19.5v-5h5",me:"M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8z M4 21c0-4 4-6 8-6s8 2 8 6",modes:"M4 7h11 M4 17h7 M18 7a2 2 0 1 0 0 .01 M14 17a2 2 0 1 0 0 .01 M17 4v6 M13 14v6"});
const TABS=[["home","Home"],["learn","Padhai"],["practice","Tests"],["revise","Revise"]];
const HOMEID=(STREAM&&STREAM.mode&&STREAM.mode!=="board")?"xhome":"home";
const TABHUB=k=>k==="home"?HOMEID:k;
const tabIcon=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[k]}"/></svg>`;
const HASTABS=NAV.some(x=>x[2]);
const SECMAP=(()=>{const m={};NAV.forEach(([g,items,k])=>{if(!k)return;items.forEach(([id])=>{if(!(id in m))m[id]=k})});
  const dflt={learn:["notes","ncert","formulas","diagrams","gk","chapter"],practice:["bank","impq","repq","quiz","builder","papers","pyq","pract","pretest","exam","mock","tests","xdaily","xtopics","xchap","xmock","xpredict","xpast"],revise:["due","mistakes","hy","flash","saved","weak"],me:["report","stats","corner","focus","fun","relax","examinfo","about","tips","skills","links","account","streams","modes"],home:["planner","myplan","plan"]};
  Object.entries(dflt).forEach(([k,ids])=>ids.forEach(id=>{if(!(id in m))m[id]=k}));Object.keys(SUBJ).forEach(id=>{if(!(id in m))m[id]="learn"});
  Object.assign(m,{home:"home",xhome:"home",learn:"learn",practice:"practice",revise:"revise",me:"me",chapter:"learn"});return m})();
const SUBICON={phy:'<ellipse cx="12" cy="12" rx="9.5" ry="3.6"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
  chem:'<path d="M9 3h6 M10 3v6l-5.2 9.2A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.8L14 9V3 M7.3 15h9.4"/><circle cx="10.6" cy="17.8" r=".9" fill="currentColor" stroke="none"/><circle cx="13.8" cy="18.6" r=".7" fill="currentColor" stroke="none"/>',
  math:'<path d="M17 6.5V5H7l5.5 7L7 19h10v-1.5"/>',
  bio:'<path d="M8 3c0 4.5 8 5.5 8 9s-8 4.5-8 9 M16 3c0 4.5-8 5.5-8 9s8 4.5 8 9 M9.2 6h5.6 M9.2 18h5.6 M10.4 9.3h3.2 M10.4 14.7h3.2"/>',
  eng:'<path d="M3 5.5h6a3 3 0 0 1 3 3V20a2.3 2.3 0 0 0-2.3-2.3H3z M21 5.5h-6a3 3 0 0 0-3 3V20a2.3 2.3 0 0 1 2.3-2.3H21z"/>',
  paint:'<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.9 0-1.2-1-1.5-1-2.6 0-1 .8-1.5 1.8-1.5H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.6" cy="11.2" r="1.1" fill="currentColor" stroke="none"/><circle cx="10" cy="7.2" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="7.4" r="1.1" fill="currentColor" stroke="none"/>',
  mus:'<path d="M9 18V5.5l11-2.5v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  acc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 6.5h8v3H8z"/><path d="M8.6 13h.01 M12 13h.01 M15.4 13h.01 M8.6 17h.01 M12 17h.01 M15.4 17h.01" stroke-width="2.6"/>',
  bst:'<rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M8.5 7.5V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2.5 M3 13h18 M12 11.5v3"/>',
  eco:'<path d="M3 20.5h18 M4.5 16l5-5 4 3 6.5-7.5 M15 6.5h5v5"/>',
  hist:'<path d="M3.5 9.5L12 4l8.5 5.5z M5 18h14 M3.5 21h17 M6.8 10.5v7 M10.3 10.5v7 M13.7 10.5v7 M17.2 10.5v7"/>',
  pol:'<path d="M12 4v16 M8 20.5h8 M5 7.5h14 M5 7.5l-2.6 6a2.6 2.6 0 0 0 5.2 0z M19 7.5l-2.6 6a2.6 2.6 0 0 0 5.2 0z"/>',
  geo:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18"/>',
  psy:'<path d="M9.5 4.5A2.5 2.5 0 0 0 7 7a3 3 0 0 0-2.5 4.5A3 3 0 0 0 6 16.5a3 3 0 0 0 6 1.5V6.2a2 2 0 0 0-2.5-1.7z M14.5 4.5A2.5 2.5 0 0 1 17 7a3 3 0 0 1 2.5 4.5 3 3 0 0 1-1.5 5 3 3 0 0 1-6 1.5"/>',
  soc:'<circle cx="9" cy="8" r="3"/><path d="M3.5 20c0-3.3 2.5-5.5 5.5-5.5s5.5 2.2 5.5 5.5 M16 5.2a3 3 0 0 1 0 5.6 M17.5 14.7c2 .6 3.2 2.6 3.2 5.3"/>',
  sgk:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18"/>'};
const subIcon=s=>`<svg class="sic" viewBox="0 0 24 24" aria-hidden="true">${SUBICON[s]||SUBICON[String(s).replace(/11$/,"")]||'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z M5 17a3 3 0 0 1 3-3h11"/>'}</svg>`;
function flameHTML(n,big){return `<svg class="flame${n?" lit":""}${big?" big":""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.8 3.6 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.4 1.2-4 2.4-5.2.1 2 .9 3.3 2.1 3.6-.6-3.3.1-6.6 1-9.4z"/><path class="fi" d="M12 12.8c.9 1.3 2.3 2.1 2.3 3.9a2.3 2.3 0 0 1-4.6 0c0-1.4.9-2.4 2.3-3.9z"/></svg>`}
function RMOT(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
/* numbers count up from 0 once per value; reduced motion shows the value at once */
function countUp(root){if(!root)return;root.querySelectorAll("[data-count]").forEach(el=>{const to=Math.round(+el.dataset.count);if(!isFinite(to)||el.dataset.cdone===String(to))return;el.dataset.cdone=String(to);
  if(to<=0||RMOT()){el.textContent=String(to);return}
  const t0=performance.now(),D=Math.min(900,450+to*6),fin=()=>{el.textContent=String(to)};el.textContent="0";
  const step=t=>{const k=Math.min(1,(t-t0)/D);el.textContent=String(Math.round(to*(1-Math.pow(1-k,3))));if(k<1&&el.isConnected)requestAnimationFrame(step);else fin()};requestAnimationFrame(step);setTimeout(fin,D+400)})}
function pring(p,col,size){const sz=size||52,r=(sz-8)/2,c=2*Math.PI*r;return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" aria-hidden="true"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="6"/><circle class="rgarc" cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c*(1-p/100)).toFixed(2)}" style="--len:${c.toFixed(2)}" transform="rotate(-90 ${sz/2} ${sz/2})"/></svg>`}
var NAVST={},LASTSEC=null;
function curPage(){const o=document.querySelector(".sec.on");return o?o.id:"home"}
function secMark(id){const k=SECMAP[id]||null;if(k!==LASTSEC){NAVST={};if(k)NAVST[k]=true;LASTSEC=k}
  document.querySelectorAll("[data-tab]").forEach(b=>{const on=b.dataset.tab===k;b.classList.toggle("on",on);if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});document.querySelectorAll(".mav").forEach(b=>b.classList.toggle("on",k==="me"));
  document.querySelectorAll("#side .navgroup[data-sec]").forEach(g=>{const sk=g.dataset.sec,open=!!NAVST[sk];g.classList.toggle("open",open);const h=g.querySelector(".glink"),t=g.querySelector(".gtog");if(h)h.classList.toggle("cur",sk===k);if(t)t.setAttribute("aria-expanded",String(open))});
  const tb=document.getElementById("tabbar"),show=!!(tb&&HASTABS&&id!=="gate");if(tb)tb.hidden=!show;try{document.body.classList.toggle("hastabs",show);document.documentElement.classList.toggle("hastabs",show)}catch(e){}
  let due=0;try{due=dueList().length}catch(e){}document.querySelectorAll("[data-tbadge]").forEach(x=>{x.textContent=due?String(due>99?"99+":due):"";x.setAttribute("aria-label",due?due+" due today":"")})}
function tabbarHTML(){return HASTABS?TABS.map(([k,l])=>`<button class="tbtn" data-go="${TABHUB(k)}" data-tab="${k}">${tabIcon(k)}<span>${l}</span>${k==="revise"?`<i class="tbadge" data-tbadge="1"></i>`:""}</button>`).join(""):""}
function todoIc(at){at=at||"";const m=/data-chgo="([a-z0-9]+)\|/.exec(at);if(m&&SUBJ[m[1]])return `<span class="tdi" style="--c:${C(m[1])}">${subIcon(m[1])}</span>`;
  if(/data-exdaily/.test(at))return `<span class="tdi">${icon("xdaily")}</span>`;const g=/data-go="(\w+)"/.exec(at);return g&&ICONS[g[1]]?`<span class="tdi">${icon(g[1])}</span>`:`<span class="tdot"></span>`}
function grpItems(k){const g=NAV.find(x=>x[2]===k);return g?g[1]:[]}
function hubTile(id,label,i){const col=SUBJ[id]?C(id):"";return `<button class="htile" data-go="${id}" style="--i:${i||0}${col?";--c:"+col:""}"><span class="hti">${SUBJ[id]?subIcon(id):icon(id)}</span><span class="htx"><b>${label}</b><small class="meta" data-meta="${id}" data-nomath>${navMeta(id)}</small></span><span class="hgo" aria-hidden="true">›</span></button>`}
function hstat(label,n,suf,go,col,i){const tag=go?"button":"div";return `<${tag} class="hstat"${go?` data-go="${go}"`:""} style="--i:${i||0}${col?";--c:"+col:""}"><b><span data-count="${n}">${n}</span>${suf||""}</b><small>${label}</small></${tag}>`}
function hubHead(k,title,p){return `<div class="pagehead"><div class="eyebrow">${title}</div><h1>${title}</h1><p>${p}</p></div>`}
function attTot(){let tot=0,ok=0;Object.values(att).forEach(v=>{ok+=v[0];tot+=v[1]});return [tot,tot?Math.round(ok*100/tot):0]}
function lsubCard(s,i){const S=SUBJ[s],p=pct(s),n=(CHAP[s]||[]).length,g=nextCh(s),ch=CHAP[s]&&CHAP[s][g];
  return `<div class="lsub" style="--c:${C(s)};--i:${i}"><button class="sc-head" data-go="${s}"><span class="hti big">${subIcon(s)}</span><span class="htx"><b>${S.name}</b><small>${n} chapters · ${p}% done</small></span><span class="rgw" aria-hidden="true">${pring(p,C(s),52)}<i>${p}%</i></span></button>${ch?`<button class="sc-next" data-chgo="${s}|${g}|overview"><small>Next</small><span class="scn">${ch}</span><span class="hgo" aria-hidden="true">›</span></button>`:""}</div>`}
function renderLearn(){const box=document.getElementById("learn");if(!box)return;
  const items=grpItems("learn"),subs=items.filter(([id])=>SUBJ[id]&&SUBJ[id].units),tools=items.filter(([id])=>!(SUBJ[id]&&SUBJ[id].units));
  const L=store.get("bph_lastch",null),lv=L&&SUBJ[L.s]&&CHAP[L.s]&&CHAP[L.s][L.g]?L:null;
  box.innerHTML=`<div class="stack hub">${hubHead("learn","Padhai","Pick a subject, then a chapter. Every chapter is a short course: notes, NCERT, formulas, practice and a test.")}
  ${lv?`<button class="hcont" data-chgo="${lv.s}|${lv.g}|${lv.t||"overview"}" style="--c:${C(lv.s)}"><span class="hti big">${subIcon(lv.s)}</span><span class="htx"><small>Continue where you stopped · ${SUBJ[lv.s].name}</small><b>${CHAP[lv.s][lv.g]}</b></span><span class="hgo" aria-hidden="true">›</span></button>`:""}
  ${subs.length?`<div><h2 class="hubh">${MODE==="board"?"Your subjects":TRACK?(TRACK==="jee"?"JEE syllabus · Class 11 + 12":"NDA syllabus · Maths and GAT"):"Board subjects"}</h2><div class="lsubs">${subs.map(([s],i)=>lsubCard(s,i)).join("")}</div></div>`:""}
  <div><h2 class="hubh">Study material</h2><div class="hgrid">${tools.map(([id,l],i)=>hubTile(id,l,i)).join("")}</div></div></div>`}
function renderPracticeHub(){const box=document.getElementById("practice");if(!box)return;
  const items=grpItems("practice").filter(([id])=>id!=="results"),T=new Set(["builder","papers","pyq","pract","xmock","xpredict","xpast"]),qs=items.filter(([id])=>!T.has(id)),ts=items.filter(([id])=>T.has(id)),[tot,acc]=attTot();
  const tests=(typeof hist!=="undefined"?hist.length:0)+(typeof mkHist!=="undefined"?mkHist.length:0),st=MODE==="board"?["quiz","Quick quiz","10 questions, every answer explained"]:["xdaily","Daily practice","A fresh set every day"];
  box.innerHTML=`<div class="stack hub">${hubHead("practice","Practice & Tests","Daily practice, chapter tests, full papers and mock tests. Wrong answers go to your Revision list.")}
  <div class="hstats">${hstat("Questions answered",tot,"","","",0)}${hstat("Accuracy",acc,"%","","var(--good)",1)}${hstat("Tests taken",tests,"","results","var(--neon2,#7c3aed)",2)}</div>${resCardHTML()}
  <button class="hcta" data-go="${st[0]}"><span class="hti big">${icon(st[0])}</span><span class="htx"><small>Start here</small><b>${st[1]}</b><small>${st[2]}</small></span><span class="hgo" aria-hidden="true">›</span></button>
  <div><h2 class="hubh">Practice</h2><div class="hgrid">${qs.map(([id,l],i)=>hubTile(id,l,i)).join("")}</div></div>
  <div><h2 class="hubh">Tests &amp; papers</h2><div class="hgrid">${ts.map(([id,l],i)=>hubTile(id,l,i)).join("")}</div></div></div>`}
function weakCount(){try{const subs=modeSubjects();return Object.entries(att).filter(([k,v])=>{const [s,n]=k.split("|");return subs.includes(s)&&n!=="General"&&v[1]>=3&&v[0]*100/v[1]<70}).length}catch(e){return 0}}
function renderRevise(){const box=document.getElementById("revise");if(!box)return;let due=0;try{due=dueList().length}catch(e){}
  const rev=revIds().length,sv=Object.keys(bst).filter(k=>bst[k]&&bst[k].bm).length,wk=weakCount(),items=grpItems("revise");
  box.innerHTML=`<div class="stack hub">${hubHead("revise","Revise","Questions you got wrong come back here on a schedule, so you still remember them on exam day.")}
  <div class="hstats four">${hstat("Due today",due,"","due","var(--warn)",0)}${hstat("In revision list",rev,"","mistakes","var(--bad)",1)}${hstat("Saved questions",sv,"","saved","var(--hl)",2)}${hstat("Weak chapters",wk,"","weak","var(--neon3,#db2777)",3)}</div>
  ${due?`<button class="hcta" data-go="due"><span class="hti big">${icon("due")}</span><span class="htx"><small>Start here</small><b>Revise ${due} question${due>1?"s":""} due today</b><small>A few minutes a day keeps them in memory</small></span><span class="hgo" aria-hidden="true">›</span></button>`:`<div class="hnote">Nothing is due today. Answer questions in Practice; the ones you get wrong come back here.</div>`}
  <div><h2 class="hubh">Revision tools</h2><div class="hgrid">${items.map(([id,l],i)=>hubTile(id,l,i)).join("")}</div></div></div>`}
function renderMe(){const box=document.getElementById("me");if(!box)return;const items=grpItems("me"),c=ACCT_OK()&&BPHAuth.current(),[tot,acc]=attTot(),st=streak();
  const mins=Object.values(slog).reduce((a,d)=>a+Object.values(d).reduce((x,y)=>x+y,0),0);let bl=[];try{bl=badgeList()}catch(e){}const got=bl.filter(b=>b[2]).length;
  const G={prog:["report","stats","friends","corner"],well:["focus","fun","relax"],set:["account","classes"],help:["examinfo","about","tips","skills","links"]},pick=ids=>items.filter(([id])=>ids.includes(id)),rest=items.filter(([id])=>!Object.values(G).flat().includes(id));
  const sname=STREAM&&STREAMS[STREAM.id]?STREAMS[STREAM.id].name+" · "+({board:"Board",jee:"JEE",neet:"NEET",nda:"NDA",ca:"CA",cuet:"CUET",clat:"CLAT"}[STREAM.mode]||"Board"):CLSNAME()+" · Board";
  const sname2=TRACK?TRACKINFO[TRACK].sec+" · "+TRACKINFO[TRACK].full:CLSNAME()+(STREAM&&STREAMS[STREAM.id]&&CLS!=="9"&&CLS!=="10"?" · "+sname:"");
  const sec=(t,list,extra)=>list.length||extra?`<div><h2 class="hubh">${t}</h2><div class="hgrid">${list.map(([id,l],i)=>hubTile(id,l,i)).join("")}${extra||""}</div></div>`:"";
  box.innerHTML=`<div class="stack hub">${hubHead("me","Profile","Your progress, streak, account and settings, and every page of the app.")}
  <div class="card mecard"><div class="me-top"><span class="me-av" aria-hidden="true">${c?escH(c.name.charAt(0).toUpperCase()):icon("me")}</span><div class="me-id"><b>${c?escH(c.name):"Guest"}</b><small>${c?`<span data-nomath>@${escH(c.username)}</span> · `:""}${sname2}</small></div><button class="me-streak" data-go="corner">${flameHTML(st,1)}<b data-count="${st}">${st}</b><small>day streak</small></button></div>
  <div class="hstats four">${hstat("Questions answered",tot,"","","",0)}${hstat("Accuracy",acc,"%","","var(--good)",1)}${mins<60?hstat("Minutes studied",mins,"","focus","var(--warn)",2):hstat("Hours studied",Math.round(mins/60),"","focus","var(--warn)",2)}${hstat("Badges won",got,` of ${bl.length}`,"corner","var(--hl)",3)}</div></div>
  ${sec("My progress",pick(G.prog).concat(rest))}${sec("Wellbeing",pick(G.well))}
  ${sec("Settings",pick(G.set),instTile()+`${CLS==="9"?"":`<button class="htile" data-go="${TRACK?"classes":STREAM&&CLS!=="10"?"modes":"streams"}" style="--i:1"><span class="hti">${icon("modes")}</span><span class="htx"><b>${TRACK?"Change class or section":CLS==="10"?"Change Hindi course":"Change stream or exam"}</b><small>${TRACK?TRACKINFO[TRACK].sec+" · "+TRACKINFO[TRACK].full:sname}</small></span><span class="hgo" aria-hidden="true">›</span></button>`}<button class="htile" data-theme-toggle="1" style="--i:2"><span class="hti">${icon("hy")}</span><span class="htx"><b>Look and colours</b><small data-skinlbl="1">${SKINLABEL()}</small></span><span class="hgo" aria-hidden="true">›</span></button>`+tszTile(3)+uiTile(4))}
  ${sec("Help",pick(G.help))}
  <div class="allpages"><h2 class="hubh">All pages</h2>${NAV.filter(([g,items,k])=>k&&k!=="me").map(([g,items,k])=>`<h3>${g}</h3><div class="hgrid">${items.map(([id,l],i)=>hubTile(id,l,i)).join("")}</div>`).join("")}</div></div>`}
/* ---------- LOGO: an open book turned to pages Y and B (Yash & Bhavishya) ---------- */
const LOGOMARK="<defs><linearGradient id=\"@@l\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#22E1FF\"/><stop offset=\"1\" stop-color=\"#5AA8FF\"/></linearGradient><linearGradient id=\"@@r\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8F7CFF\"/><stop offset=\"1\" stop-color=\"#B06CFF\"/></linearGradient><linearGradient id=\"@@s\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#22E1FF\"/><stop offset=\"1\" stop-color=\"#B06CFF\"/></linearGradient></defs><g transform=\"translate(0 2)\"><path d=\"M48 31 C38 25.5 24 24.5 10 27.5 V73 C24 70 38 71 48 76.5 Z\" fill=\"url(#@@l)\"/><path d=\"M52 31 C62 25.5 76 24.5 90 27.5 V73 C76 70 62 71 52 76.5 Z\" fill=\"url(#@@r)\"/><path d=\"M10 73 C24 70 38 71 48 76.5 V81 C38 75.5 24 74.5 10 77.5 Z\" fill=\"#1597B3\"/><path d=\"M90 73 C76 70 62 71 52 76.5 V81 C62 75.5 76 74.5 90 77.5 Z\" fill=\"#6C3FC9\"/><path d=\"M22.5 41 L29.5 51 L36.5 41 M29.5 51 V63.5\" fill=\"none\" stroke=\"#04060F\" stroke-width=\"5.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M65.5 39.5 V64.5 M65.5 39.5 H71.6 A6 6 0 0 1 71.6 51.5 H65.5 M65.5 51.5 H72.4 A6.5 6.5 0 0 1 72.4 64.5 H65.5\" fill=\"none\" stroke=\"#04060F\" stroke-width=\"5.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>";
function logoSVG(p,size){return `<svg class="logo" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">${LOGOMARK.split("@@").join(p)}</svg>`}
/* ---------- LOGIN HELP: which accounts this browser has, and the right web address ---------- */
const MAINHOST="class12-prep-hub.vercel.app";
function acctWhereHTML(){let h="";try{const L=(window.BPHAuth&&BPHAuth.list)?BPHAuth.list():[];
  h+=L.length?`<div class="acsaved"><p class="hint" style="margin:0 0 8px">Accounts saved in this browser. Tap yours to fill in the username:</p><div class="acchips">${L.map(a=>`<button type="button" class="pill" data-acctpick="${escH(a.username)}"><span data-nomath>${escH(a.username)}</span></button>`).join("")}</div></div>`
    :`<p class="hint">No account is saved in this browser yet. An account only works in the browser, phone and web address where it was made. If you made it somewhere else, create one here, or move your progress with a backup code.</p>`;
  const hn=location.hostname;if(/\.vercel\.app$/.test(hn)&&hn!==MAINHOST)h+=`<p class="hint warnnote">You are on a temporary Vercel address (<span data-nomath>${escH(hn)}</span>). Accounts made here don't appear on the main site. <a href="https://${MAINHOST}/">Open ${MAINHOST}</a></p>`;
}catch(e){}return h}
function acctPick(u){const f=document.querySelector('.sec.on form[data-acctform="login"]')||document.querySelector('form[data-acctform="login"]');if(!f)return;const a=f.querySelector("#alUser"),p=f.querySelector("#alPw");if(a)a.value=u;if(p)p.focus()}
document.addEventListener("keyup",e=>{const t=e.target;if(!t||t.type!=="password"||!e.getModifierState)return;const f=t.closest("form"),n=f&&f.querySelector(".capsnote");if(n)n.hidden=!e.getModifierState("CapsLock")});
/* ---------- INSTALL APP ---------- */
Object.assign(ICONS,{install:"M12 3v11 M7.5 9.5L12 14l4.5-4.5 M5 17v2.5h14V17"});
const INSTKEY="bph-install-later";var INSTHELP=false;
function instState(){const B=window.BPHInstall;if(!B||!B.available()||B.installed)return "";return B.canPrompt()?"prompt":(B.ios()?"ios":"menu")}
function instLater(){try{return Date.now()<+(localStorage.getItem(INSTKEY)||0)}catch(e){return false}}
function instHelpHTML(){return `<div class="inst-help"><b>How to install</b><ul><li><b>Android:</b> open this site in Chrome, tap ⋮ at the top right, then <b>Install app</b> or <b>Add to Home screen</b>.</li><li><b>iPhone or iPad:</b> in Safari, tap the Share button, then <b>Add to Home Screen</b>.</li><li><b>Computer:</b> in Chrome or Edge, click the install icon at the right end of the address bar.</li></ul></div>`}
function renderInstall(){const box=document.getElementById("instBox");if(!box)return;const st=instState();
  if((st!=="prompt"&&st!=="ios")||instLater()){box.innerHTML="";box.hidden=true;return}
  box.hidden=false;
  box.innerHTML=`<div class="inst"><img class="inst-ic" src="icon-192.png" alt="" width="44" height="44"><div class="inst-t"><b>Install Study Hub as an app</b><small>It opens from your home screen and works without internet.</small></div><div class="inst-b">${st==="prompt"?`<button class="btn small" data-inst="go">Install</button>`:`<button class="btn small" data-inst="how" aria-expanded="${INSTHELP}">How to install</button>`}<button class="btn ghost small" data-inst="later">Not now</button></div></div>${INSTHELP&&st==="ios"?instHelpHTML():""}`}
function instTile(){const st=instState();if(!st)return "";
  return `<button class="htile" data-inst="${st==="prompt"?"go":"how"}"${st==="prompt"?"":` aria-expanded="${INSTHELP}"`} style="--i:0"><span class="hti">${icon("install")}</span><span class="htx"><b>Install app</b><small>${st==="prompt"?"Add it to your home screen":"How to add it to your home screen"}</small></span><span class="hgo" aria-hidden="true">›</span></button>${INSTHELP&&st!=="prompt"?instHelpHTML():""}`}
function instRefresh(){renderInstall();if(curPage()==="me")renderMe()}
function instAct(a){const B=window.BPHInstall;
  if(a==="go"&&B)B.prompt().then(o=>{if(o==="accepted")alertBox("Installing. Open Study Hub from your home screen.");instRefresh()});
  if(a==="how"){INSTHELP=!INSTHELP;instRefresh()}
  if(a==="later"){try{localStorage.setItem(INSTKEY,String(Date.now()+14*864e5))}catch(e){}INSTHELP=false;renderInstall()}}
try{if(window.BPHInstall)BPHInstall.listen(()=>{instRefresh();if(BPHInstall.installed&&!BPHInstall._told){BPHInstall._told=1;alertBox("Study Hub is installed. Open it from your home screen.")}})}catch(e){}
function navItem(id,label){const ds=NAVDESC[id]||"";return `<button class="nav" data-go="${id}" style="--c:${SUBJ[id]?C(id):"var(--hl)"}"${ds?` title="${ds}"`:""}>${SUBJ[id]&&SUBJ[id].units?subIcon(id):icon(id)}<span class="lbl"><span class="lt">${label}</span><small class="meta" data-meta="${id}" data-nomath>${ds}</small></span>${id==="mistakes"?`<span class="badge" data-badge="1"></span>`:""}</button>`}
function SKINLABEL(){const r=document.documentElement,c=r.dataset.skin==="future"?"future":(r.dataset.theme||"auto");return "Style: "+{future:"Future ✦",light:"Classic light",dark:"Classic dark",auto:"Classic"}[c]+" · change"}
function navHTML(){
  let h=`<div class="brand"><span class="brandmark">${logoSVG("sb",42)}</span><span class="brandtx">Study Hub<small>${!CLASS?"Classes 9–12":TRACK?TRACKINFO[TRACK].sec+" · droppers":CLSNAME()+" · "+(CLS==="9"?"Fun mode":CLS==="10"?"Board 2027":"All streams")}</small></span></div><button class="streamchip" data-go="${!CLASS||TRACK||CLS==="9"?"classes":CLS==="10"?"streams":STREAM?"modes":"streams"}" title="Switch class, stream or exam"><span>${!CLASS?"Choose your class":TRACK?TRACKINFO[TRACK].sec+" · "+TRACKINFO[TRACK].full:CLS==="9"?"Class 9 · Masti mode":CLS==="10"?"Class 10 · Board":STREAM&&STREAMS[STREAM.id]?CLSNAME()+" · "+STREAMS[STREAM.id].name+" · "+(STREAM.mode?{board:CLS==="11"?"School":"Board",jee:"JEE",neet:"NEET",nda:"NDA",ca:"CA",cuet:"CUET",clat:"CLAT"}[STREAM.mode]:"choose"):CLSNAME()+" · choose stream"}</span><b>Switch</b></button>${acctChip()}<button class="streakpill" data-go="corner"></button><button class="sidesearch" data-search="1" aria-label="Search (press /)">${icon("search")}<span>Search chapters, formulas, questions…</span><kbd aria-hidden="true">/</kbd></button>`;
  NAV.forEach(([g,items,k])=>{if(!k){h+=`<div class="navgroup"><div class="gl">${g}</div>${items.map(([id,l])=>navItem(id,l)).join("")}</div>`;return}
    h+=`<div class="navgroup" data-sec="${k}"><div class="ghead"><button class="gl glink" data-go="${TABHUB(k)}">${tabIcon(k)}<span>${g}</span></button><button class="gtog" data-navtog="${k}" aria-expanded="false" aria-controls="ng-${k}" aria-label="Show all ${g} pages"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div><div class="ngi" id="ng-${k}">${items.map(([id,l])=>navItem(id,l)).join("")}</div></div>`});
  h+=`<button class="nav ftmini" data-go="focus" hidden></button><button class="nav ftmini exmini" data-go="exam" hidden></button><button class="nav ftmini mkmini" data-go="mock" hidden></button>`;
  return h+`<button class="themebtn" data-theme-toggle="1">${SKINLABEL()}</button><p class="madeby">Made by Yash &amp; Bhavishya</p>`;
}
function avHTML(){const c=ACCT_OK()&&window.BPHAuth&&BPHAuth.current();return c?`<span class="mavi">${escH(c.name.charAt(0).toUpperCase())}</span>`:icon("me")}
function mobileHTML(){
  return `<div class="mbar"><button class="backbtn" data-back="1" aria-label="Go back" hidden>‹</button><b class="mbrand">${logoSVG("mb",30)}<span>Study Hub</span></b><div class="mquick"><button class="mq msearch" data-search="1" aria-label="Search">${icon("search")}</button><button class="mflame" data-go="corner" aria-label="Study streak"></button><button class="mav" data-go="me" aria-label="Profile, settings and all pages">${avHTML()}</button></div></div>`;
}
document.getElementById("side").innerHTML=navHTML();
document.getElementById("topnav").innerHTML=mobileHTML();
{const tb=document.getElementById("tabbar");if(tb)tb.innerHTML=tabbarHTML();}
function closeMenu(){const m=document.getElementById("mmenu");if(m){m.hidden=true;const b=document.querySelector("[data-menu]");if(b)b.setAttribute("aria-expanded","false")}}
let NAVREADY=false;
function go(id){try{id=p2Alias(id)}catch(e){}if(typeof INITQ!=="undefined"&&INITQ&&INITQ.length&&!(INITBOOT&&(id==="home"||id==="xhome"||id==="gate"||id==="streams"||id==="modes"||id==="learn"||id==="practice"||id==="revise"||id==="me"||id[0]==="x")))initFlush();
  {const el=document.getElementById(id);if(!el||!el.classList.contains("sec")) id="home";}
  if(id==="plan"&&CLS!=="12")id="myplan";
  if(id!=="gate"&&GATED())id="gate";
  try{document.body.classList.toggle("gating",id==="gate")}catch(e){}
  closeMenu();try{window.close360&&close360()}catch(e){}try{closePaper()}catch(e){}
  document.querySelectorAll(".sec").forEach(s=>s.classList.toggle("on",s.id===id));
  try{const show=!["home","xhome","streams","gate","learn","practice","revise"].includes(id);document.querySelectorAll(".backbtn").forEach(b=>{b.hidden=!show})}catch(e){}
  document.querySelectorAll("[data-go]").forEach(b=>b.classList.toggle("on",b.dataset.go===id));
  if(id==="learn") renderLearn(); if(id==="practice") renderPracticeHub(); if(id==="revise") renderRevise(); if(id==="me") renderMe();
  if(id==="stats") renderStats(); if(id==="mistakes") renderMistakes(); if(id==="gate") renderGate(); if(id==="streams") streamHello(); if(id==="home") renderHome(); if(id==="account") renderAccount(); if(id==="due") renderDue(); if(id==="hy") renderHY(); if(id==="pract") renderPract(); if(id==="builder") renderBuilder(); if(id==="papers") renderPapers(); if(id==="formulas") renderFormulas(); if(id==="corner") renderCorner(); if(id==="planner") renderPlanner(); if(id==="streams") renderStreams(); if(id==="classes") renderClasses(); if(id[0]==="x"&&id.length>2) renderX(id); if(id==="modes") renderModes(); if(id==="flash") renderFlash(); if(id==="saved") renderSaved(); if(id==="results") renderResults(); if(id==="weak") renderWeak(); if(id==="weak"||id==="stats") renderInsights(id); if(id==="mistakes") renderInsights("rev"); if(id==="gk") renderGK(); if(id==="links") renderLinks(); if(id==="repq") renderRepq(); if(id==="fun") renderFun(); if(id==="jlab") renderJlab(); if(id==="level") renderLevel(); if(id==="relax") renderRelax(); if(id==="skills") renderSkills(); if(id==="myplan") renderMyPlan(); if(id==="report") renderReport(); if(id==="diagrams") renderDiagrams(); if(id==="mock") renderMock(); if(id==="notes") renderNotes(); if(id==="ncert") renderNcert(); if(id==="examinfo") renderExamInfo(); if(id==="about") renderAbout(); if(id==="pretest") renderPretest(); if(id==="chapter") renderChapter(); if(id==="tguide"||id==="tplan"||id==="tsyl"||id==="tssb") renderTrack(id); if(SUBJ[id])try{cprogShow(id)}catch(e){} if(id==="sess") renderSess(); if(id==="stime") renderStime(); if(id==="doubt") renderDoubt(); if(id!=="doubt")try{dfvCancel()}catch(e){} if(id==="btime") renderBtime(); if(id==="friends") renderFriends(); try{frJump(id)}catch(e){}
  if((id==="home"||id==="xhome")&&window.__WELCOME){const w=window.__WELCOME;window.__WELCOME=null;try{sessionStorage.removeItem("bph_welcome")}catch(e){}setTimeout(()=>{try{showWelcome(w)}catch(e){}},400)}
  if(NAVREADY)try{updateNavMeta()}catch(e){}
  try{secMark(id)}catch(e){}try{countUp(document.getElementById(id))}catch(e){}
  try{pageVisit(id)}catch(e){}try{ssHud()}catch(e){}try{ttsGuard()}catch(e){}
  try{if(location.hash!=="#"+id) history[NAVREADY?"pushState":"replaceState"](null,"","#"+id);}catch(e){}
  try{window.scrollTo(0,0);}catch(e){}
}

/* ---------- HELPERS ---------- */
const ck=(s,u,c,k)=>`${s}|${u}|${c}|${k}`;
function pct(s){const S=SUBJ[s];let t=0,d=0;S.units.forEach((u,ui)=>u[2].forEach((x,ci)=>S.cols.forEach((y,k)=>{t++;if(done[ck(s,ui,ci,k)])d++})));return Math.round(d*100/t)}
function ring(p,col,size=58){const r=(size-8)/2,c=2*Math.PI*r;return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="7"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p/100)}" transform="rotate(-90 ${size/2} ${size/2})"/></svg>`}
function daysTo(s){if(!dates[s])return null;const t=new Date();t.setHours(0,0,0,0);return Math.round((new Date(dates[s]+"T00:00:00")-t)/864e5)}
function pills(id,key){const list=(key==="fs"&&MODE!=="board")?modeSubjects():KEYS;if(key==="fs"&&!list.includes(cur.fs))cur.fs=list[0];document.getElementById(id).innerHTML=list.map(s=>`<button class="pill ${cur[key]===s?"on":""}" style="--c:${C(s)}" data-pill="${key}" data-s="${s}">${SUBJ[s].name}</button>`).join("")}

/* ---------- DASHBOARD ---------- */
function renderHome(){{const hl=document.getElementById("helloLine");if(hl)hl.innerHTML="";}try{renderMasti()}catch(e){}try{renderFound()}catch(e){}{const eb=document.getElementById("heroEb");if(eb)eb.textContent="CBSE "+CLSNAME()+" · "+{"9":"Masti mode","10":"Board 2027 · Phase 1 from 16 Feb","11":"School exams","12":"Boards 2027"}[CLS];}try{renderInstall()}catch(e){}try{renderBkNudge()}catch(e){}try{renderHomeX()}catch(e){}try{renderEng()}catch(e){}
  const up=KEYS.filter(s=>daysTo(s)!==null&&daysTo(s)>=0).sort((a,b)=>daysTo(a)-daysTo(b));
  const n=up.length?daysTo(up[0]):null;
  {const hn=document.getElementById("heroN");hn.textContent=n===null?"—":n;if(n!==null){hn.dataset.count=n;countUp(hn.parentNode)}}document.getElementById("heroN").hidden=n===null;
  document.getElementById("heroL").innerHTML=n===null?`Set your exam dates to start the countdown. <button class="linkbtn hs-set" data-go="examinfo">Set dates</button>`:`days to your first paper, <b>${SUBJ[up[0]].name}</b> on ${new Date(dates[up[0]]+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short"})}${BOARDCLS()?` <button class="linkbtn hs-set" data-go="btime">Day-wise timetable</button>`:""}`;
  document.getElementById("chips").innerHTML=KEYS.map(s=>{const d=daysTo(s);return `<span class="hs-chip" style="--c:${C(s)}"><i></i>${SUBJ[s].name} <b>${d===null?"—":d>=0?d+"d":"done"}</b></span>`}).join("")+`<button class="hs-chip hs-edit" data-go="examinfo">Edit dates</button>`;
  document.getElementById("subgrid").innerHTML=KEYS.map(s=>{const p=pct(s);return `<button class="prow2" style="--c:${C(s)}" data-go="${s}"><span class="pn">${subIcon(s)}<span>${SUBJ[s].name}</span></span><span class="pb"><i style="width:${p}%"></i></span><span class="pp">${p}%</span></button>`}).join("");
  try{renderQuick()}catch(e){}
}


/* ---------- DAILY-USE: exam info, about, test intro, page info ---------- */
var PRE=null,SEEN=store.get("bph_seen",{}),PINFO={},VISIT_OPEN={};
function pageVisit(id){VISIT_OPEN={};VISIT_OPEN[id]=!SEEN[id];if(!SEEN[id]){SEEN[id]=1;try{store.set("bph_seen",SEEN)}catch(e){}}pageInfo(id)}
function pageInfo(id){const sec=document.getElementById(id);if(!sec)return;const ph=sec.querySelector(".pagehead");const p=ph&&ph.querySelector(":scope > p");if(!p)return;
  const open=!!(VISIT_OPEN[id]||PINFO[id]);sec.classList.toggle("pseen",!VISIT_OPEN[id]);sec.classList.toggle("pinfo-off",!open);
  let b=ph.querySelector(".pinfo");if(!b){b=document.createElement("button");b.type="button";b.className="pinfo";b.dataset.pinfo=id;ph.appendChild(b)}
  b.setAttribute("aria-expanded",String(open));b.textContent=open?"Hide page info":"ⓘ About this page"}
function renderExamInfo(){const box=document.getElementById("examinfo");if(!box)return;let h;
  if(MODE==="board"){
    h=`<div class="stack"><div class="pagehead"><div class="eyebrow">Exam info</div><h1>CBSE ${CLSNAME()} ${CLS==="10"||CLS==="12"?"board exams":"exams"}</h1><p>Your exam dates, marks and paper pattern in one place. ${CLS==="9"||CLS==="11"?"Class "+CLS+" exams are held by your school, so add the dates your school gives you.":"Take the dates from the official CBSE date sheet on cbse.gov.in."}</p></div>
    <div class="card"><h2>Your exam dates</h2><p class="note">The countdown on Home uses these dates.${BOARDCLS()?" The dates already filled in are from the CBSE date sheet for the 2027 Board Examinations (released 6 Nov 2026).":""}</p>${BOARDCLS()?`<div class="row" style="margin:0 0 12px"><button class="btn small" data-go="btime">📅 Board exam timetable: countdown + day-wise plan</button></div>`:""}<div class="eidates">${KEYS.map(s=>{const d=daysTo(s);return `<label class="eid" style="--c:${C(s)}" for="date-${s}"><span class="en">${SUBJ[s].name}</span><span class="ed">${d===null?"Date not set":d>=0?d+" days left":"Paper done"}</span><input type="date" id="date-${s}" data-date="${s}" value="${escH(dates[s]||"")}"></label>`}).join("")}</div></div>
    <div class="card"><h2>Marks and paper pattern</h2><div class="eipat">${KEYS.map(s=>{const bm=BOARD_META[s],pb=P_BOARD[s];return `<div class="eip" style="--c:${C(s)}"><b>${SUBJ[s].name}</b><span>${SUBJ[s].total||""}${bm?` · theory paper ${bm[0]} marks, ${fmtMin(bm[1])}`:""}</span>${pb?`<small>Sections (questions × marks): ${pb.map((x,i)=>`${x[0]||String.fromCharCode(65+i)} ${x[3]}×${x[4]}`).join(" · ")}</small>`:""}</div>`}).join("")}</div><p class="note" style="margin-bottom:0">${CLS==="12"?"Same sections and marks as the CBSE sample papers.":"Practice papers follow the CBSE pattern for "+CLSNAME()+" as closely as the question bank allows."} Every test here shows its pattern before you start.</p></div>
    <div class="card"><h2>More help</h2><div class="row"><button class="btn ghost small" data-go="tips">Exam-day tips</button><button class="btn ghost small" data-go="pract">Practicals &amp; projects</button><button class="btn ghost small" data-go="links">Board official links</button></div></div></div>`;
  } else {const ex=CUREX(),E=EXAMS[ex];
    h=`<div class="stack">${xhead("examinfo",`${E.name}: exam info`,`${E.full}. Conducted by ${E.by}. Official site: <a href="${E.site}" target="_blank" rel="noopener">${E.site.replace(/https:\/\/(www\.)?/,"")}</a> — always check the latest notice there.`)}
    ${exCountdown(ex)}
    <div class="card"><h2>Exam pattern</h2><div class="tablewrap" tabindex="0" role="region" aria-label="Table: scroll sideways to see all of it"><table><tbody>${E.facts.map(f=>`<tr><th style="width:28%">${f[0]}</th><td>${f[1]}</td></tr>`).join("")}</tbody></table></div></div>
    ${E.stages?`<div class="card"><h2>How to become a Chartered Accountant</h2><div class="plist">${E.stages.map(s=>`<div class="prow"><div><b>${s[0]}</b><small class="note" style="display:block;margin:0">${s[1]}</small></div></div>`).join("")}</div></div>`:""}
    <div class="card"><h2>What this app covers</h2><p style="margin-top:0">${E.cover}</p></div>
    <div class="card"><h2>Tips</h2><ul>${E.tips.map(t=>`<li>${t}</li>`).join("")}</ul></div>
    <div class="card"><h2>More help</h2><div class="row"><button class="btn ghost small" data-go="links">Official links</button><button class="btn ghost small" data-go="xmock">Mock tests</button></div></div></div>`}
  box.innerHTML=h}
function renderAbout(){const box=document.getElementById("about");if(!box)return;
  const groups=NAV.filter(([g])=>g!=="Account"&&g!=="Start here").map(([g,items])=>[g,items.filter(([id])=>id!=="about")]);
  box.innerHTML=`<div class="stack"><div class="pagehead"><div class="eyebrow">Help</div><h1>About this app</h1><p>Class 9–12 Study Hub keeps school, board and entrance-exam preparation for Classes 9, 10, 11 and 12 in one place: notes, practice, tests, revision and progress. You are in <b>${TRACK?TRACKINFO[TRACK].sec+" (Class 11 + 12)":CLSNAME()}</b>.</p></div>
  <div class="card"><h2>Use it every day in 3 steps</h2><ol class="steps"><li><b>Open Home.</b> See the days left, your daily study goal and today's missions.</li><li><b>Start a Study session.</b> Learn, practise, take a quick quiz and fix your mistakes in rounds with breaks. Or finish the Today list: revise what is due, study one chapter, practise questions.</li><li><b>Take a timed test every week.</b> Wrong answers go to your Revision list and come back on a schedule in Due today.</li></ol></div>
  <div class="card"><h2>Where to find things</h2><p class="note">The app has 4 sections: <b>Home</b>, <b>Padhai</b>, <b>Tests</b> and <b>Revise</b>. On a phone they are the buttons at the bottom of the screen; on a computer they are on the left. Tap <b>🔍</b> at the top to search everything, and your <b>profile</b> picture for settings and the list of every page.</p>${groups.map(([g,items])=>`<h3 class="ab-g">${g}</h3><div class="ab-list">${items.map(([id,l])=>`<button class="ab-i" data-go="${id}">${icon(id)}<span><b>${l}</b><small>${NAVDESC[id]||(SUBJ[id]?"Chapters, notes and tests":"")}</small></span></button>`).join("")}</div>`).join("")}</div>
  <div class="card"><h2>Your data</h2><ul><li>Your progress is saved in this browser on this device. Nothing is uploaded. A video you choose to play in a chapter comes from YouTube.</li><li>With an account, each person on a shared device keeps separate progress. <button class="linkbtn" data-go="account">My account</button></li><li>To move progress to another phone or laptop, use the backup code in <button class="linkbtn" data-go="stats">My stats</button>.</li><li>Page descriptions show the first time you open a page. After that, tap <b>ⓘ About this page</b> to see them again.</li>${/^https?:$/.test(location.protocol)?`<li>Read the full <a href="privacy.html">privacy policy</a>.</li>`:""}</ul></div>
  <div class="card ab-made"><div class="ab-logo">${logoSVG("ab",72)}</div><div><h2>Who made this</h2><p>Class 9–12 Study Hub was made by <b>Yash</b> and <b>Bhavishya</b>. The <b>Y</b> and <b>B</b> on the open book in the logo stand for their names.</p></div></div>
  <div class="card"><h2>Change class, stream or exam</h2><div class="row"><button class="btn ghost small" data-go="classes">Change class</button>${CLS==="9"?"":`<button class="btn ghost small" data-go="streams">${CLS==="10"?"Hindi course":"Change stream"}</button>`}${CLS==="9"||CLS==="10"?"":`<button class="btn ghost small" data-go="modes">Board or entrance exam</button>`}</div></div></div>`}
function preTest(o){PRE=o;go("pretest")}
function preExam(P,spec,from){preTest({title:P.title,c:C(P.s),mins:P.mins,marks:P.total,
  rows:P.sections.map(x=>[`Section ${x.name}: ${x.desc}`,x.items.length,`${x.items.length} × ${x.each} = ${x.items.length*x.each}`]),
  notes:["All questions are compulsory. Multiple-choice answers are marked automatically.","Write longer answers on paper (or in the boxes), then mark yourself against the model answers after you submit.","The timer starts when you tap Start test. The paper is submitted automatically when time runs out."],
  back:from||"builder",start:()=>startExam(spec,from,P)})}
function preMock(ex,P,ch,opt,arg){const E=EXAMS[ex],each=ty=>ty==="num"?(P.num||[P.pos])[0]:ty==="multi"?(P.multi||[4])[0]:P.pos;
  const rows=P.parts.map(([k,l,n,ty])=>[l+(ty==="num"&&!/numer/i.test(l)?" · numerical answer":ty==="multi"&&!/correct|multi/i.test(l)?" · more than one correct":""),n,`${n} × ${each(ty)} = ${n*each(ty)}`]);
  preTest({title:`${E.name}: ${P.name}`,c:"var(--hl)",mins:P.mins,marks:P.parts.reduce((a,x)=>a+x[2]*each(x[3]),0),marking:`+${P.pos} / −${P.neg}`,rows,
    notes:[`Correct answer: +${P.pos}. Wrong answer: −${P.neg}. Left blank: 0. The full rules are in the exam pattern below.`,"Use the question palette to jump between questions. Mark a question for review to come back to it.","The timer starts when you tap Start test. The test is submitted automatically when time runs out.","Every attempt has new questions."],
    facts:E.facts,exName:E.name,back:"xmock",start:()=>startMock(ex,arg!==undefined?arg:P,ch,opt)})}
function renderPretest(){const box=document.getElementById("pretest");if(!box)return;
  if(!PRE){box.innerHTML=`<div class="stack"><div class="empty">No test selected. <button class="linkbtn" data-go="${MODE==="board"?"builder":"xmock"}">Choose a test</button></div></div>`;return}
  const o=PRE,nq=o.rows.reduce((a,r)=>a+r[1],0);
  box.innerHTML=`<div class="stack" style="--c:${o.c||"var(--hl)"}"><div class="pagehead"><div class="eyebrow">Before you start</div><h1>${o.title}</h1></div>
  <div class="card pt-key"><div class="pt-stats"><div><b>${nq}</b><span>questions</span></div><div><b>${fmtMin(o.mins)}</b><span>time</span></div><div><b>${o.marks}</b><span>marks</span></div>${o.marking?`<div><b>${o.marking}</b><span>right / wrong</span></div>`:""}</div><button class="btn pt-go" data-ptstart="1">Start test</button></div>
  <div class="card"><h2>Paper pattern</h2><div class="tablewrap" tabindex="0" role="region" aria-label="Table: scroll sideways to see all of it"><table class="pt-tab"><thead><tr><th>Section</th><th class="c">Questions</th><th class="c">Marks</th></tr></thead><tbody>${o.rows.map(r=>`<tr><td>${r[0]}</td><td class="c">${r[1]}</td><td class="c">${r[2]}</td></tr>`).join("")}</tbody></table></div></div>
  <div class="card"><h2>Instructions</h2><ul>${o.notes.map(x=>`<li>${x}</li>`).join("")}</ul></div>
  ${o.facts?`<details class="card pt-facts"><summary><b>Full ${o.exName} exam pattern</b></summary><div class="tablewrap" tabindex="0" role="region" aria-label="Table: scroll sideways to see all of it" style="margin-top:10px"><table><tbody>${o.facts.map(f=>`<tr><th style="width:28%">${f[0]}</th><td>${f[1]}</td></tr>`).join("")}</tbody></table></div></details>`:""}
  <div class="row"><button class="btn pt-go" data-ptstart="1">Start test</button><button class="btn ghost" data-go="${o.back}">Not now</button></div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.ptstart&&PRE){const f=PRE.start;PRE=null;f()}
  if(d.pinfo){PINFO[d.pinfo]=!PINFO[d.pinfo];pageInfo(d.pinfo)}
});


/* ---------- EQUAL FOR EVERY SUBJECT ---------- */
function dayIndex(){const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
function nextCh(s){const S=SUBJ[s];let g=0;for(let ui=0;ui<S.units.length;ui++)for(let ci=0;ci<S.units[ui][2].length;ci++){if(S.cols.some((c,k)=>!done[ck(s,ui,ci,k)]))return g;g++}return 0}
function practCh(s,from){const n=CHAP[s].length;for(let k=0;k<n;k++){const g=(from+k)%n;try{if(hasQ(s,g))return g}catch(e){return from}}return -1}
/* three subjects a day, in turn: over a few days every subject gets each job the same number of times */
function todayRota(){const n=KEYS.length;if(!n)return [];const d=dayIndex(),pick=k=>KEYS[(d+k)%n],out=[],used=new Set();
  const jobs=[["study",0],["practise",1],["revise",2]];
  jobs.forEach(([job,k])=>{const s=pick(k);if(used.has(s))return;used.add(s);const S=SUBJ[s],g=nextCh(s);
    if(job==="study")out.push([`<b>${S.name}</b>: study ${CHAP[s][g]}`,"Open",`data-chgo="${s}|${g}|overview"`]);
    else if(job==="practise"){const pg=practCh(s,g);if(pg>=0)out.push([`<b>${S.name}</b>: practise questions on ${CHAP[s][pg]}`,"Start",`data-chgo="${s}|${pg}|practice"`]);else out.push([`<b>${S.name}</b>: read the notes of ${CHAP[s][g]}`,"Open",`data-chgo="${s}|${g}|notes"`])}
    else {const t=FORMULAS[s]&&FORMULAS[s][g]?"formulas":"facts";out.push([`<b>${S.name}</b>: revise the ${t==="formulas"?fsLabel(s,g).toLowerCase():"key facts"} of ${CHAP[s][g]}`,"Open",`data-chgo="${s}|${g}|${t}"`])}});
  return out}
function rotaNote(){const n=KEYS.length;if(n<2)return "";const d=dayIndex(),tm=[0,1,2].map(k=>KEYS[(d+1+k)%n]).filter((x,i,a)=>a.indexOf(x)===i);
  return `Subjects take turns every day, so each one gets equal time. Tomorrow: ${tm.map(x=>SUBJ[x].name).join(", ")}.`}
var CHTC={};
function chTopics(s,g){const TP=typeof TOPICS!=="undefined"?TOPICS:(window.TOPICS||{}),T=(TP[s]||[])[g];if(T&&T.length)return T;const key=s+"|"+g;if(CHTC[key])return CHTC[key];let out=[];
  try{const e=NCX[s]&&NCX[s].byCh[g];if(!e||!e.notes)return [];const secs=parseNotes(e.notes,"new").filter(x=>!x.old);
    const hs=secs.map(x=>x.h.replace(/<[^>]+>/g,"").trim()).filter(h=>h&&!/^(key points|exam tips?|common mistakes|quick revision|remember|summary|in short)$/i.test(h));
    const terms=[];secs.forEach(x=>x.pts.forEach(pt=>{const m=pt.replace(/<[^>]+>/g,"").match(/^([^:]{2,44}):\s/);if(m)terms.push(m[1].trim())}));
    out=[...new Set(hs.length>=3?hs:hs.concat(terms))].slice(0,14);CHTC[key]=out}catch(err){}
  return out}
var FACTM={};function chFacts(s,g){const fk=s+"|"+g+"|"+NCST.book;if(FACTM[fk])return FACTM[fk];const c=chNC(s,g);if(!c||!c.e||!c.e.notes)return [];const out=[];FACTM[fk]=out;
  parseNotes(c.e.notes,NCST.book).filter(x=>!x.old).forEach(x=>x.pts.forEach(pt=>{const m=pt.match(/^((?:<[^>]+>)*[^:<]{2,48}(?:<\/[^>]+>)*):\s*(.+)$/);
    if(m)out.push([m[1].replace(/<[^>]+>/g,"").trim(),m[2]]);else if(!/^key points$/i.test(x.h)){const l=out[out.length-1];if(l&&l[0]===x.h)l[1]+="<br>"+pt;else out.push([x.h,pt])}}));
  if(out.length>24)out.length=24;return out}
/* ---------- CHAPTER PAGES: one chapter, everything about it ---------- */
var CHS=(function(){try{return JSON.parse(sessionStorage.getItem("bph_chs"))}catch(e){return null}})()||{s:null,g:0,tab:"overview",more:0};
function saveCHS(){try{sessionStorage.setItem("bph_chs",JSON.stringify(CHS))}catch(e){}}
function chUnit(s,g){let n=0;const U=SUBJ[s].units;for(let ui=0;ui<U.length;ui++)for(let ci=0;ci<U[ui][2].length;ci++){if(n===g)return {ui,ci,u:U[ui]};n++}return null}
var NCCM={};function chNC(s,g){try{if(!NCX[s])return null;const k=s+"|"+NCST.book;if(!NCCM[k]){const m={};ncChapters(s,NCST.book).forEach(c=>{m[c.key]=c});NCCM[k]=m}return NCCM[k][`${s}~${g}`]||null}catch(e){return null}}
var CHBK={};function chBank(s,g){try{if(!CHBK[s]){const m={};BANK.forEach(x=>{if(x.s===s)(m[x.ch]=m[x.ch]||[]).push(x)});CHBK[s]=m}return (CHBK[s][g]||[]).concat(seededFor(s,g))}catch(e){return []}}
function chBankCounts(s){return null}
const CHSTOP=new Set(["and","the","of","in","for","to","with","its","their","from","on","a","an","by","as","at","is","are","or","vs","using","its","law","laws","type","types","basic","introduction"]);
function chWords(t){return String(t).toLowerCase().replace(/<[^>]+>/g," ").replace(/[&()]/g," ").split(/[^a-z0-9\-]+/).filter(w=>w.length>2&&!CHSTOP.has(w))}
function pyqCh(s,label){const L=chWords(label);let best=-1,bs=0;(CHAP[s]||[]).forEach((n,g)=>{const nl=n.toLowerCase(),hay=(n+" "+chTopics(s,g).join(" ")).toLowerCase();let sc=0;L.forEach(w=>{if(nl.includes(w))sc+=3;else if(hay.includes(w))sc+=1});if(sc>bs){bs=sc;best=g}});return best}
var PYQM={};function chPyq(s,g){if(!PYQM[s])PYQM[s]=(PYQ[s]||[]).map(q=>pyqCh(s,q[1]));return (PYQ[s]||[]).filter((q,i)=>PYQM[s][i]===g)}
function chRep(s,g){return ((window.REPQ||{})[s]||[]).filter(r=>r[0]===g).sort((a,b)=>(b[3]||0)-(a[3]||0))}
function chAvail(s,g,bc){const c=chNC(s,g),it=c&&s!=="mus"?ncItems(c):{ex:[],iq:[]},F=FORMULAS[s]&&FORMULAS[s][g],nb=bc?bc[g]||0:0;
  return [["topics","Topics",chTopics(s,g).length],["notes","Notes",0],["ncert","NCERT",it.ex.length+it.iq.length],["pyq","PYQ",chRep(s,g).length+chPyq(s,g).length+(bc===undefined?chBoardQ(s,g).length:0)],F&&F[1].length?["formulas","Formulas",F[1].length]:["facts","Key facts",chFacts(s,g).length],["practice","Practice",nb]]}
function chBoardQ(s,g,bank){return (bank||chBank(s,g)).filter(x=>x.t==="sa"||x.t==="la"||x.t==="case").slice(0,8)}
var QTP={};function qTopic(s,g,x){if(x.tp!=null)return x.tp;const k=x.id;if(k in QTP)return QTP[k];const tl=chTopics(s,g);let best=-1,bs=0;const hay=(x.q+" "+(x.sol||"")).toLowerCase();
  tl.forEach((t,i)=>{const kw=chWords(t);if(!kw.length)return;const sc=kw.filter(w=>hay.includes(w)).length;if(sc>=(kw.length>2?2:1)&&sc>bs){bs=sc;best=i}});return QTP[k]=best}
function topicBank(s,g,bank,i){return bank.filter(x=>qTopic(s,g,x)===i)}
function topicDetail(s,g,t,c,F,bank,ti){const kw=chWords(t);const tq=ti!=null?topicBank(s,g,bank,ti).length:0;
  if(!kw.length)return tq?`<p class="note" style="margin:6px 0">${tq} practice question${tq>1?"s":""} on this topic. <button class="linkbtn" data-chtp="${ti}">Practise this topic</button></p>`:`<p class="note">Read the chapter notes for this topic.</p>`;
  const need=kw.length>2?2:1,pts=[];
  if(c&&c.e&&c.e.notes)parseNotes(c.e.notes,NCST.book).forEach(x=>x.pts.forEach(pt=>{const hay=(x.h+" "+pt).toLowerCase(),sc=kw.filter(w=>hay.includes(w)).length;if(sc>=need)pts.push([sc,pt])}));
  pts.sort((a,b)=>b[0]-a[0]);
  const fr=(F||[]).filter(r=>{const hay=(r[0]+" "+r[1]).toLowerCase();return kw.filter(w=>hay.includes(w)).length>=need});
  const nq=ti!=null?tq:bank.filter(x=>{const hay=(x.q+" "+(x.sol||"")).toLowerCase();return kw.filter(w=>hay.includes(w)).length>=need}).length;
  let h="";
  if(pts.length)h+=`<div class="ih">Key points</div><ul>${pts.slice(0,6).map(x=>`<li>${x[1]}</li>`).join("")}</ul>`;
  if(fr.length)h+=`<div class="ih">${FORMULAS[s]&&FORMULAS[s][g]?fsLabel(s,g):"Key facts"}</div>${fr.slice(0,4).map(r=>`<div class="frow"><div class="flab">${r[0]}</div><div class="fval">${r[1]}</div></div>`).join("")}`;
  if(nq)h+=`<p class="note" style="margin:8px 0 0">${nq} practice question${nq>1?"s":""} on this topic. <button class="linkbtn" ${ti!=null?`data-chtp="${ti}"`:`data-chtab="practice"`}>Practise this topic</button></p>`;
  return h||`<p class="note" style="margin:6px 0">This topic is covered in the chapter notes. <button class="linkbtn" data-chtab="notes">Read the notes</button></p>`}
function realPyq(s){return CLS==="12"&&!/11$/.test(s)&&!(window.XSUB&&XSUB[s]&&XSUB[s].cls)}
function fun9(s,g){const X=window.XSUB&&XSUB[s];return X&&X.fun&&X.fun[g]||null}
function chTab(tab,o){const {s,g,name,tl,c,it,nc,rep,pq,F,bank,bq,facts}=o;const FX=F.length?F:facts;
  const none=(msg,btns)=>`<div class="empty">${msg}${btns?`<div class="row" style="justify-content:center;margin-top:10px">${btns}</div>`:""}</div>`;
  if(tab==="topics"&&!tl.length)return none("This chapter has no separate topic list. Read it as one piece in the notes.",`<button class="btn small" data-chtab="notes">Read the notes</button>`);
  if(tab==="notes"&&!(c&&c.e&&c.e.notes))return none("No notes for this chapter yet.",`<button class="btn small" data-chtab="practice">Practise instead</button>`);
  if(tab==="ncert"&&!nc.length)return none(s==="mus"?"NCERT has no Class 12 textbook for Hindustani Music, so there are no NCERT questions here.":"This chapter has no NCERT exercise questions in the current book.",`<button class="btn small" data-chtab="notes">Read the notes</button><button class="btn ghost small" data-chtab="pyq">Board questions</button>`);
  if(tab==="pyq"&&!(rep.length+pq.length+bq.length))return none("No board questions for this chapter yet. Practise from the notes and key facts.",`<button class="btn small" data-chtab="${F.length?"formulas":"facts"}">${F.length?"Formulas":"Key facts"}</button>`);
  if(tab==="story"){const F9=fun9(s,g);if(!F9)return none("No story for this chapter yet.",`<button class="btn small" data-chtab="notes">Read the notes</button>`);try{xpOnce("story|"+s+"|"+g,15)}catch(e){}
    return `<div class="card story9" style="--c:${C(s)}"><div class="st-h"><span aria-hidden="true">🎬</span> Story time</div><div class="st-body">${F9.story}</div></div>
    ${F9.facts&&F9.facts.length?`<div class="card fact9"><h2><span aria-hidden="true">🤯</span> Did you know?</h2><ul>${F9.facts.map(f=>`<li>${f}</li>`).join("")}</ul></div>`:""}
    ${F9.trick?`<div class="card trick9"><h2><span aria-hidden="true">🧠</span> Yaad rakhne ki trick</h2><p>${F9.trick}</p></div>`:""}
    ${F9.joke?`<div class="card joke9"><h2><span aria-hidden="true">😂</span> Hasi break</h2><p>${F9.joke}</p></div>`:""}
    <div class="row"><button class="btn small" data-chtab="practice">Take the chapter quiz</button><button class="btn ghost small" data-battle="${s}|${g}">⚔️ Quiz battle on this chapter</button></div>`}
  if(tab==="facts"){return facts.length?`<div class="card"><h2>Key facts: ${name}</h2><p class="note">The terms, definitions, dates and figures to remember, taken from the chapter notes.</p>${facts.map(r=>`<div class="frow"><div class="flab">${r[0]}</div><div class="fval">${r[1]}</div></div>`).join("")}<div class="row" style="margin-top:10px"><button class="btn ghost small" data-chtab="notes">Full notes</button></div></div>`:none("No key facts for this chapter yet.",`<button class="btn small" data-chtab="notes">Read the notes</button>`)}
  if(tab==="practice"&&!bank.length)return none("No practice questions for this chapter yet.",`<button class="btn small" data-chtab="pyq">Board questions</button><button class="btn ghost small" data-go="builder">Build a test with other chapters</button>`);
  if(tab==="topics"){const dn=tl.filter((_,i)=>topicD[`${s}|${g}|${i}`]).length;
    return `<div class="card"><h2>Topics <small class="note">${dn} of ${tl.length} done</small></h2><p class="note">Tick a topic when you can explain it without looking. Open <b>Details</b> to see its key points and formulas.</p><div class="bar" style="margin-bottom:6px"><i style="width:${tl.length?Math.round(dn*100/tl.length):0}%"></i></div>${tl.map((t,i)=>{const k=`${s}|${g}|${i}`;return `<div class="topic"><label class="iq ${topicD[k]?"done":""}" for="chtp-${i}"><input type="checkbox" id="chtp-${i}" data-tk="${k}" ${topicD[k]?"checked":""}><span>${t}</span></label><details class="tdet"><summary>Details</summary>${topicDetail(s,g,t,c,F,bank,i)}</details></div>`}).join("")}</div>`}
  if(tab==="notes"){if(!c)return `<div class="empty">No notes for this chapter yet.</div>`;const secs=parseNotes(c.e.notes,NCST.book);
    if(NCST.view==="simple"&&!c.old&&snText(s,g))return `<div class="card">${bookToggle("data-nbook",s)}${bookNote(s)}${snToggle(s)}</div>`+snCard(c,s,"cn","c");
    return `<div class="card">${bookToggle("data-nbook",s)}${bookNote(s)}${snToggle(s)}</div><article class="ncard" id="cn-${c.key}" style="--c:${C(s)}"><header><h2>${name}: short notes</h2></header><div class="ncols">${secs.map(x=>`<section class="nsec ${x.old?"isold":""}"><h3>${x.h}${x.old?` <span class="tag oldtag">Old book</span>`:""}</h3><ul>${x.pts.map(p=>`<li>${p}</li>`).join("")}</ul></section>`).join("")}</div><div class="row" style="margin-top:10px">${ttsOK()?`<button type="button" class="btn ghost small" data-tts="1">🔊 Notes suno</button>`:""}<button class="btn ghost small" data-mm="1" aria-expanded="false">Mind map</button>${ttsOK()?`<button type="button" class="btn ghost small" data-ttsset="1">⚙ Voice</button>`:""}${tszQuick()}</div><div class="mmwrap"></div>${hingHTML(c,"c")}</article>`}
  if(tab==="ncert"){const dn=nc.filter(x=>ncDone[x.k]).length;
    return `<div class="card"><div class="row" style="justify-content:space-between"><b>${dn} of ${nc.length} understood</b><span class="note" style="margin:0">${it.ex.length?`${it.ex.length} ${CLS==="9"?"important questions":"textbook exercise questions"}`:""}${it.ex.length&&it.iq.length?" + ":""}${it.iq.length?`${it.iq.length} ${CLS==="9"?"more practice questions":"important NCERT questions"}`:""}</span></div><div class="bar" style="margin-top:8px"><i style="width:${nc.length?Math.round(dn*100/nc.length):0}%"></i></div></div>
    <div class="card nclist">${it.ex.length?`<div class="ih">${ncExName()} (${it.ex.length})</div>${it.ex.map((x,n)=>ncQ(x,n+1)).join("")}`:""}${it.iq.length?`<div class="ih">${it.ex.length?"More important questions":"Important NCERT questions"} (${it.iq.length})</div>${it.iq.map((x,n)=>ncQ(x,n+1)).join("")}`:""}</div>`}
  if(tab==="pyq"){return `<div class="card"><p class="note" style="margin:0">${realPyq(s)?`Board questions on this chapter that CBSE asks again and again, with answer points. For full year-wise papers, open your <button class="linkbtn" data-go="pyq">paper library</button>.`:`Exam-style questions on this chapter with answer points. They follow the CBSE pattern for ${CLSNAME()}; they are practice questions, not past papers.`}</p></div><div class="qlist">
    ${rep.map(r=>`<div class="q repq"><div class="qhead"><span class="tag reptag ${r[3]===2?"hot":""}">${r[3]===2?"Asked very often":"Asked often"}</span></div><div class="qt">${r[1]}</div><details class="ansd"><summary>Show answer points</summary><div class="ans">${r[2]}</div></details></div>`).join("")}
    ${pq.map(q=>`<div class="q"><div class="qhead"><span class="tag m">${q[0]} mark${q[0]>1?"s":""}</span><span class="tag">Board pattern</span></div><div class="qt">${q[2]}</div><details class="ansd"><summary>Show model answer</summary><div class="ans">${q[3]}</div></details></div>`).join("")}
    ${bq.length?`<div class="ih" style="margin-top:6px">More board-pattern questions</div>${bq.map(x=>`<div class="q"><div class="qhead"><span class="tag m">${TYPE_L[x.t]}</span>${x.m?`<span class="tag">${x.m} marks</span>`:""}</div><div class="qt">${x.q}</div><details class="ansd"><summary>Show solution</summary><div class="ans">${x.sol}</div></details></div>`).join("")}`:""}</div>`}
  if(tab==="formulas"){return `<div class="card"><h2>${fsLabel(s,g)}: ${name}</h2>${(FORMULAS[s][g][1]||[]).some(r=>exFor(s,g,r[0]))?`<p class="note">Tap <b>Example</b> to see a worked example.</p>`:""}${formulaRows(s,g)}<div class="row" style="margin-top:10px"><button class="btn ghost small" data-fsgo="${s}|${g}">Open in formula sheets</button></div></div>`}
  if(tab==="practice"){const lim=15*((CHS.more||0)+1),mc=bank.filter(x=>x.t==="mcq"||x.t==="ar").length,wr=bank.length-mc;
    const tcount=tl.map((_,i)=>topicBank(s,g,bank,i).length),tsel=CHS.tp!=null&&tcount[CHS.tp]?CHS.tp:null,list0=tsel==null?bank:topicBank(s,g,bank,tsel),qtc=QT_CHIPS.map(([k,l])=>[k,l,k==="all"?list0.length:list0.filter(x=>tMatch(x,k)).length]).filter(x=>x[2]),qt=qtc.some(x=>x[0]===CHS.qt)?CHS.qt:"all",list=list0.filter(x=>tMatch(x,qt));
    const tchips=tcount.some(n=>n)?`<div class="tpchips" role="group" aria-label="Practise by topic"><button class="tpc ${tsel==null?"on":""}" data-chtp="-1" aria-pressed="${tsel==null}">All topics <b>${bank.length}</b></button>${tl.map((t,i)=>tcount[i]?`<button class="tpc ${tsel===i?"on":""}" data-chtp="${i}" aria-pressed="${tsel===i}">${t} <b>${tcount[i]}</b></button>`:"").join("")}</div>`:"";
    return `<div class="card lvcc" style="--c:${C(s)}"><h2>Level practice</h2><p class="note">10 Easy, Medium or Hard questions on ${tsel==null?"this chapter":`“${tl[tsel]}”`}: MCQs, fill in the blanks, one-word, numerical, short and long answers. Every wrong answer adds one more question.</p><div class="lvbtns">${[1,2,3].map(Lv=>lvBtn(s,g,tsel,Lv,"lvstart")).join("")}</div></div>
    <div class="card"><h2>Chapter test</h2><p class="note">A timed test on this chapter only. You will see the pattern before it starts.</p><div class="row">${mc>=5?`<button class="btn small" data-chtest="mcq" data-chn="${Math.min(10,mc)}">${Math.min(10,mc)} MCQs · 10 min</button>`:""}${mc>=8&&wr>=5?`<button class="btn small" data-chtest="mixed">25-mark test · 45 min</button>`:""}${mc<5&&!(mc>=8&&wr>=5)?`<span class="note" style="margin:0">Not enough questions for a test on this chapter alone. <button class="linkbtn" data-go="builder">Build a test with more chapters</button></span>`:""}</div></div>
    <div class="card"><h2>Practice questions <small class="note">${list.length}${tsel==null?"":` on “${tl[tsel]}”`}${qt!=="all"?` · ${(QT_CHIPS.find(x=>x[0]===qt)||[])[1]||""}`:""}</small></h2>${tchips}${qtChips(qtc,qt)}<div class="qlist">${list.slice(0,lim).map(x=>qCard(x,"bank")).join("")}</div>${list.length>lim?`<div class="row" style="justify-content:center;margin-top:10px"><button class="btn ghost" data-chmore="1">Show 15 more (${list.length-lim} left)</button></div>`:""}</div>`}
  /* overview */
  const tdn=tl.filter((_,i)=>topicD[`${s}|${g}|${i}`]).length,ndn=nc.filter(x=>ncDone[x.k]).length;
  const glance=[[tl.length?`${tdn} of ${tl.length}`:"","Topics done","topics"],[nc.length?`${ndn} of ${nc.length}`:"","NCERT understood","ncert"],[rep.length+pq.length+bq.length||"","Board questions","pyq"],F.length?[F.length,"Formulas","formulas"]:[facts.length||"","Key facts","facts"],[bank.length||"","Practice questions","practice"]].filter(x=>x[0]!=="");
  const secs=c&&c.e&&c.e.notes?parseNotes(c.e.notes,NCST.book).filter(x=>!x.old):[];
  return `<div class="glance">${glance.map(([v,l,t])=>`<button class="glc" data-chtab="${t}"><b>${v}</b><span>${l}</span></button>`).join("")}</div>
  ${tl.length?`<div class="card"><div class="today-h"><h2>What this chapter covers</h2><button class="linkbtn" data-chtab="topics">All topics</button></div><div class="tchips">${tl.slice(0,14).map((t,i)=>`<span class="tchip ${topicD[`${s}|${g}|${i}`]?"done":""}">${t}</span>`).join("")}${tl.length>14?`<span class="tchip">+${tl.length-14} more</span>`:""}</div></div>`:""}
  ${secs.length?`<div class="card"><div class="today-h"><h2>Key points</h2><button class="linkbtn" data-chtab="notes">Full notes</button></div>${secs.slice(0,2).map(x=>`<div class="ih">${x.h}</div><ul>${x.pts.slice(0,4).map(p=>`<li>${p}</li>`).join("")}</ul>`).join("")}</div>`:""}
  ${rep.length?`<div class="card"><div class="today-h"><h2>Most asked in boards</h2><button class="linkbtn" data-chtab="pyq">All board questions</button></div>${rep.slice(0,3).map(r=>`<div class="ovq"><div class="qt">${r[1]}</div><details class="ansd"><summary>Answer points</summary><div class="ans">${r[2]}</div></details></div>`).join("")}</div>`:""}
  ${!F.length&&facts.length?`<div class="card"><div class="today-h"><h2>Key facts</h2><button class="linkbtn" data-chtab="facts">All key facts</button></div>${facts.slice(0,4).map(r=>`<div class="frow"><div class="flab">${r[0]}</div><div class="fval">${r[1]}</div></div>`).join("")}</div>`:""}
  ${F.length?`<div class="card"><div class="today-h"><h2>Key formulas</h2><button class="linkbtn" data-chtab="formulas">All formulas</button></div>${F.slice(0,4).map(r=>`<div class="frow"><div class="flab">${r[0]}</div><div class="fval">${r[1]}</div></div>`).join("")}</div>`:""}
  ${s==="acc11"&&(g===2||g===3)?`<div class="card jlpromo"><div><h2>Try it hands-on: Journal Entry Lab</h2><p class="note" style="margin:0">Run a small shop for three months and pass 24 real entries. Your ledger and trial balance update as you go.</p></div><button class="btn small" data-go="jlab">Open the lab</button></div>`:""}
  ${bank.length?`<div class="card"><h2>Practise this chapter</h2><div class="row"><button class="btn small" data-chtab="practice">Practice questions (${bank.length})</button>${(n=>n>=5?`<button class="btn ghost small" data-chtest="mcq" data-chn="${Math.min(10,n)}">Quick test: ${Math.min(10,n)} MCQs</button>`:"")(bank.filter(x=>x.t==="mcq"||x.t==="ar").length)}</div></div>`:""}`}
function renderChapter(keep){const box=document.getElementById("chapter");if(!box)return;const s=CHS.s,g=+CHS.g;
  if(!s||!SUBJ[s]||!CHAP[s]||!(g>=0&&g<CHAP[s].length)){const k=KEYS[0];box.innerHTML=`<div class="stack"><div class="empty">Choose a chapter from a subject page. <button class="linkbtn" data-go="${k}">Open ${SUBJ[k].name}</button></div></div>`;return}
  try{store.set("bph_lastch",{s,g,t:CHS.tab||"overview"})}catch(e){}
  const S=SUBJ[s],name=CHAP[s][g],u=chUnit(s,g),tl=chTopics(s,g),tdn=tl.filter((_,i)=>topicD[`${s}|${g}|${i}`]).length,nch=CHAP[s].length;
  const bank=chBank(s,g),c=chNC(s,g),it=c&&s!=="mus"?ncItems(c):{ex:[],iq:[]},nc=it.ex.concat(it.iq),rep=chRep(s,g),pq=chPyq(s,g),F=FORMULAS[s]&&FORMULAS[s][g]?FORMULAS[s][g][1]:[];
  const bq=chBoardQ(s,g,bank),facts=F.length?[]:chFacts(s,g);
  const m={tl,bank,c,it,nc,rep,pq,F,bq,facts},P=chProg(s,g,m);
  const tabs=[["overview","Overview",0],...(CLS==="9"&&fun9(s,g)?[["story","Story 🎬",0]]:[]),["topics","Topics",tl.length],["notes","Notes",0],...(P.st.includes("video")?[["video","Video",0]]:[]),F.length?["formulas",fsLabel(s,g),F.length]:["facts","Key facts",facts.length],["ncert","NCERT",nc.length],["practice","Practice",bank.length],["pyq",realPyq(s)?"PYQ":"Exam Qs",rep.length+pq.length+bq.length],...(P.st.includes("test")?[["test","Test",0]]:[])];
  if(!realPyq(s)&&!nc.length){const ni=tabs.findIndex(t=>t[0]==="ncert");if(ni>=0)tabs.splice(ni,1)}
  let tab=CHS.tab;if(tab==="facts"&&F.length)tab="formulas";if(tab==="formulas"&&!F.length)tab="facts";if(!tabs.some(t=>t[0]===tab))tab="overview";
  const h=`<div class="stack" style="--c:${C(s)}"><div class="band chband"><div><div class="eyebrow" style="color:inherit;opacity:.85">${S.name}${u?` · ${u.u[0]}${u.u[1]?` · ${u.u[1]} marks`:""}`:""}</div><h1>${name}</h1><div class="tagline">Chapter ${g+1} of ${nch}${P.n?` · course ${P.d} of ${P.n} steps done`:""}${tl.length?` · ${tdn} of ${tl.length} topics`:""}</div>${P.n?`<div class="cbar" role="img" aria-label="Course ${P.p}% done"><i style="width:${P.p}%"></i></div>`:""}</div>
  ${u?`<div class="chticks"><span>Done:</span>${S.cols.map((cl,k)=>{const id=ck(s,u.ui,u.ci,k);return `<label class="tickc ${done[id]?"on":""}" for="chcb-${k}"><input type="checkbox" id="chcb-${k}" data-k="${id}" ${done[id]?"checked":""}>${cl}</label>`}).join("")}</div>`:""}</div>
  <div class="chtabs csteps" role="tablist" aria-label="Chapter course steps">${tabs.map(([t,l,n])=>{const i=P.st.indexOf(t),dn=i>=0&&P.dn[i];return `<button role="tab" class="pill chtab ${t===tab?"on":""} ${dn?"cdone":""}" data-chtab="${t}" aria-selected="${t===tab}">${i>=0?`<span class="csn" aria-hidden="true">${dn?"✓":i+1}</span>`:""}${l}${n>0?` <small>${n}</small>`:""}${dn?`<span class="vh"> (done)</span>`:""}</button>`}).join("")}</div>
  <div class="chbody">${tab==="video"?chVideoHTML(s,g,name):tab==="test"?chTestHTML(s,g,name,m):(tab==="overview"?chPathHTML(s,g,P):"")+chTab(tab,{s,g,name,tl,c,it,nc,rep,pq,F,bank,bq,facts})}${chStepFoot(s,g,tab,P)}</div>
  <div class="chrep"><button type="button" class="linkbtn rptbtn" data-rpt="1">⚑ Found a mistake in this chapter? Report it</button></div>
  <div class="row chnav">${g>0?`<button class="btn ghost small" data-chgo="${s}|${g-1}|${tab}">‹ ${CHAP[s][g-1]}</button>`:"<span></span>"}<button class="btn ghost small" data-go="${s}">All ${S.name} chapters</button>${g<nch-1?`<button class="btn ghost small" data-chgo="${s}|${g+1}|${tab}">${CHAP[s][g+1]} ›</button>`:"<span></span>"}</div></div>`;
  const y=scrollY;box.innerHTML=h;if(keep)scrollTo(0,y);try{const on=box.querySelector(".csteps .chtab.on"),bar=box.querySelector(".csteps");if(on&&bar)bar.scrollLeft=Math.max(0,on.offsetLeft-bar.offsetLeft-12)}catch(e){}try{engSync(s,g,P)}catch(e){}}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.chgo){const [s,g,t]=d.chgo.split("|");CHS={s,g:+g,tab:t||"overview",more:0};saveCHS();if(document.getElementById("chapter").classList.contains("on")){renderChapter();try{scrollTo(0,0)}catch(_){}}else go("chapter")}
  if(d.chtab){CHS.tab=d.chtab;CHS.more=0;CHS.tp=null;saveCHS();renderChapter();try{scrollTo(0,0)}catch(_){}}
  if(d.chtp!=null&&CHS.s){const v=+d.chtp,was=CHS.tab;CHS.tab="practice";CHS.tp=v>=0?v:null;CHS.more=0;saveCHS();renderChapter(was==="practice");if(was!=="practice")try{scrollTo(0,0)}catch(_){}}
  if(d.chmore){CHS.more=(CHS.more||0)+1;saveCHS();renderChapter(true)}
  if(d.chtest&&CHS.s){const s=CHS.s,g=+CHS.g,fmt=d.chtest;startExam(Object.assign(customSpec(s,[g],"mixed",fmt,fmt==="mcq"?String(Math.min(10,+d.chn||10)):"25"),{title:`${SUBJ[s].name}: ${CHAP[s][g]} test`,key:`chap:${s}:${g}:${fmt}`}),"chapter")}
});
/* after any other handler has updated its data, draw the chapter page again */
["click","change"].forEach(t=>document.addEventListener(t,e=>{const sec=document.getElementById("chapter");if(!sec||!sec.classList.contains("on")||!sec.contains(e.target))return;
  const el=t==="change"?e.target:e.target.closest("button");if(!el||(t==="change"&&!el.dataset.k&&!el.dataset.tk))return;
  if(t==="click"){const d=el.dataset;if(d.chgo||d.chtab||d.chtp!=null||d.chmore||d.chtest||d.go||d.mm||d.hing||d.fsgo||d.nsgo||d.ncgo||d.pinfo||d.tts||d.say||d.ttsset||d.tszb||d.rpt||d.rptq||d.vidpaste||d.vidchg||d.vidcancel||d.viddel||el.closest("[data-vidform]"))return}
  setTimeout(()=>{if(sec.classList.contains("on"))try{renderChapter(true)}catch(err){console.error(err)}},0)}));
/* ---------- SUBJECT PAGES ---------- */
let SOPEN={},FXOPEN={},topicD=store.get("bph_topics",{});
const exFor=(s,ci,label)=>FEX[s]&&FEX[s][ci]&&FEX[s][ci][label];
function topicPct(s){let t=0,d=0;(CHAP[s]||[]).forEach((_,g)=>chTopics(s,g).forEach((_,i)=>{t++;if(topicD[`${s}|${g}|${i}`])d++}));return t?Math.round(d*100/t):0}
function formulaRows(s,g,withChapter){const F=FORMULAS[s]&&FORMULAS[s][g];if(!F)return "";return F[1].map((r,ri)=>{const k=`${s}|${g}|${ri}`,ex=exFor(s,g,r[0]);return `<div class="frow"><div class="flab">${r[0]}</div><div class="fval">${r[1]}</div>${ex?`<button class="btn ghost small exbtn" data-fx="${k}" aria-expanded="${FXOPEN[k]?"true":"false"}">${FXOPEN[k]?"Hide example":"Example"}</button>`:""}${ex&&FXOPEN[k]?`<div class="exbox"><b>Example:</b> ${ex}</div>`:""}</div>`}).join("")}
function renderSubject(s){
  const S=SUBJ[s],p=pct(s),d=daysTo(s),tp=topicPct(s),cols=S.cols.length+4;
  let h=`<div class="stack" style="--c:${C(s)}"><div class="band"><div><div class="eyebrow" style="color:inherit;opacity:.85">${S.total}</div><h1><span class="bandic">${subIcon(s)}</span>${S.name}</h1><div class="tagline">${d===null?"Exam date not set":d>=0?d+" days to the paper":"Paper done"}</div></div><div class="row" style="gap:22px"><div class="bp">${p}%<small>chapters ticked</small></div><div class="bp">${tp}%<small>topics done</small></div></div></div>
  <div class="card"><h2>Chapters</h2><p class="note">Tap a chapter to open everything about it. The buttons under each chapter open its <b>Topics, Notes, NCERT, PYQ, Formulas</b> and <b>Practice</b> pages. Tick the <b>Done</b> boxes as you finish each part.</p><div class="bar" style="margin-bottom:12px"><i style="width:${p}%"></i></div><div class="chlist">`;
  let g=0;const bc=chBankCounts(s);
  S.units.forEach((u,ui)=>{h+=`<div class="unith"><span>${u[0]}</span>${u[1]?`<span class="mk">${u[1]} marks</span>`:""}</div>`;
    u[2].forEach((ch,ci)=>{const tl=chTopics(s,g),tdn=tl.filter((_,i)=>topicD[`${s}|${g}|${i}`]).length,dn=S.cols.filter((c,k)=>done[ck(s,ui,ci,k)]).length;
      h+=`<div class="chrow"><button class="chname" data-chgo="${s}|${g}|overview"><span class="cn">${ch}</span><small>${cprogTxt(s,g)}${tl.length?`${tdn} of ${tl.length} topics · `:""}${dn} of ${S.cols.length} parts done</small><span class="chev" aria-hidden="true">›</span></button>
      <div class="chticks"><span class="note">Done:</span>${S.cols.map((c,k)=>{const id=ck(s,ui,ci,k);return `<label class="tickc ${done[id]?"on":""}" for="cb-${id.replace(/\|/g,"-")}"><input type="checkbox" id="cb-${id.replace(/\|/g,"-")}" data-k="${id}" ${done[id]?"checked":""} aria-label="${ch}: ${c} done">${c}</label>`}).join("")}</div>
      <div class="chopen">${chAvail(s,g,bc).map(([t,l,n])=>`<button class="chb" data-chgo="${s}|${g}|${t}" aria-label="${l}${n>0?" "+n:""}, ${ch}">${l}${n>0?` <small>${n}</small>`:""}</button>`).join("")}</div></div>`;
      g++})});
  h+=`</div><div class="row" style="margin-top:12px"><button class="btn ghost small" data-reset="${s}">Clear all chapter ticks</button></div></div>
  <div class="card"><h2>Quick revision sheet</h2><p class="note">Read this the night before.</p><div class="fgrid">${S.formulas.map(f=>`<div><b>${f[0]}</b>${f[1]}</div>`).join("")}</div></div>
  <div class="card"><h2>How to score in ${S.name}</h2><ul>${S.tips.map(t=>`<li>${t}</li>`).join("")}</ul>
  <div class="row" style="margin-top:10px">${BOARDCLS()?`<button class="btn small" data-jump="pyq" data-s="${s}">${S.name} board past papers</button>`:`<button class="btn small" data-jump="papers" data-s="${s}">${S.name} practice papers</button>`}<button class="btn small" data-jump="builder" data-s="${s}">${S.name} chapter tests</button><button class="btn ghost small" data-nsgo="${s}">${S.name} short notes</button></div></div></div>`;
  const y=scrollY;document.getElementById(s).innerHTML=h;if(document.getElementById(s).classList.contains("on"))scrollTo(0,y);
}

/* ---------- PYQ ---------- */
const YEARS=["2019","2020","2023","2024","2025","2026"];
/* Official CBSE papers. Checked 10 Dec 2026: the sample-paper pages are the ones in CBSE notice 132/2026;
   cbse.gov.in's question-paper page holds 2022 to 2026. Each new session: change sess, page, dir and qpYears. */
const CBSEOFF={qp:"https://www.cbse.gov.in/cbsenew/question-paper.html",qpYears:"2022 to 2026",sess:"2026-27",
  page:{"10":"https://cbseacademic.nic.in/SQP_CLASSX_2026-27.html","12":"https://cbseacademic.nic.in/SQP_CLASSXII_2026-27.html"},
  dir:{"10":"https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/","12":"https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/"},
  f:{phy:"Physics",chem:"Chemistry",math:"Maths",eng:"EnglishCore",paint:"Painting",mus:"HindustaniVocal",bio:"Biology",acc:"Accountancy",bst:"BusinessStudies",eco:"Economics",hist:"History",pol:"PolSci",geo:"Geography",psy:"Psychology",soc:"Sociology",
    m10:[["Maths Standard","MathsStandard"],["Maths Basic","MathsBasic"]],sc10:"Science",ss10:"SocialScience",en10:"EnglishL",hiA10:"HindiCourseA",hiB10:"HindiCourseB"}};
function offLink(u,text,label){return `<a class="btn ghost small" href="${u}" target="_blank" rel="noopener" aria-label="${label} (opens the CBSE website)">${text}</a>`}
function offPapersHTML(){
  if(CLS!=="10"&&CLS!=="12")return `<h2>Official papers</h2><p class="note" style="margin:0">CBSE sets board papers only for Class 10 and Class 12. ${CLSNAME()} exams are set by your school, so practise with the papers in this app.</p>`;
  const dir=CBSEOFF.dir[CLS],rn=CLS==="10"?"X":"XII",rows=[];
  KEYS.forEach(s=>{const f=CBSEOFF.f[s];if(!f)return;(Array.isArray(f)?f:[[SUBJ[s].name,f]]).forEach(([n,file])=>rows.push(`<li><span><b>${n}</b></span><span class="offbtns">${offLink(dir+file+"-SQP.pdf","Sample paper",n+" sample paper "+CBSEOFF.sess)}${offLink(dir+file+"-MS.pdf","Marking scheme",n+" marking scheme "+CBSEOFF.sess)}</span></li>`))});
  return `<h2>Get the official papers</h2><p class="note" style="margin-top:0">Straight from CBSE's own websites, free. Download a paper, then tap <b>＋ Add</b> in the tracker below to keep it here.</p>
  <ul class="reslist"><li><span><b>Previous years' board papers</b><br><small class="note">cbse.gov.in · ${CBSEOFF.qpYears}, Class ${rn} · one .zip file per subject: open it in your phone's Files app to get the PDF. The 2019 and 2020 papers are no longer on the CBSE site.</small></span>${offLink(CBSEOFF.qp,"Open","CBSE previous years' question papers")}</li>
  <li><span><b>Sample papers ${CBSEOFF.sess} with marking schemes</b><br><small class="note">cbseacademic.nic.in · every Class ${rn} subject</small></span>${offLink(CBSEOFF.page[CLS],"Open","CBSE Class "+rn+" sample papers "+CBSEOFF.sess)}</li></ul>
  ${rows.length?`<h3 style="margin:14px 0 4px">Sample paper ${CBSEOFF.sess} for your subjects</h3><ul class="reslist">${rows.join("")}</ul>`:""}`;
}
function renderTracker(){
  const op=document.getElementById("offPapers");if(op)op.innerHTML=offPapersHTML();
  let h=`<thead><tr><th>Subject</th>${YEARS.map(y=>`<th>${y}</th>`).join("")}<th>Sample paper</th></tr></thead><tbody>`;
  KEYS.forEach(s=>{h+=`<tr style="--c:${C(s)}"><td>${SUBJ[s].name}</td>${[...YEARS,"SQP"].map(y=>{const k=s+"|"+y;return `<td class="libcell"><input type="checkbox" id="pp-${s}-${y}" data-paper="${k}" ${paperDone[k]?"checked":""} aria-label="${SUBJ[s].name} ${y} paper solved">${libCtl("brd|"+k,SUBJ[s].name+" "+(y==="SQP"?"sample paper":y+" board paper"))}</td>`}).join("")}</tr>`});
  document.getElementById("tracker").innerHTML=h+"</tbody>";
}
function renderPYQ(){
  pills("pyqPills","pyq"); const s=cur.pyq;
  document.getElementById("pyqList").innerHTML=PYQ[s].map((q,i)=>{const k=s+"|"+i,open=pyqOpen[k];return `<div class="q" style="--c:${C(s)}"><div class="qhead"><span class="tag m">${q[0]} mark${q[0]>1?"s":""}</span><span class="tag">${q[1]}</span>${pyqDone[k]?`<span class="tag" style="color:var(--good)">Practised</span>`:""}</div><div class="qt">${q[2]}</div>${open?`<div class="ans"><b>Model answer:</b> ${q[3]}</div>`:""}<div class="row" style="margin-top:10px"><button class="btn small" style="--c:${C(s)}" data-pyqopen="${k}">${open?"Hide answer":"Show model answer"}</button><button class="btn ghost small" data-pyqdone="${k}">${pyqDone[k]?"Mark as not practised":"Mark as practised"}</button></div></div>`}).join("");
}

/* ---------- TESTS ---------- */
function testTotal(s){return TESTS[s].mcq.length+TESTS[s].written.reduce((a,w)=>a+w[2],0)}
function renderTest(){
  pills("testPills","test"); const s=cur.test,X=TESTS[s],box=document.getElementById("testBox");
  if(!T||T.s!==s){
    box.innerHTML=`<div style="--c:${C(s)}"><h2>${SUBJ[s].name} short test</h2><div class="testinfo"><div><b>${X.mins} min</b><span>time limit</span></div><div><b>${X.mcq.length}</b><span>MCQs, 1 mark each</span></div><div><b>${X.written.length}</b><span>short answers, 2 marks each</span></div><div><b>${testTotal(s)}</b><span>total marks</span></div><div><b>${best[s]!==undefined?best[s]:"—"}</b><span>your best</span></div></div>
    <p class="note">Sit it like a real paper: no notes, no phone. When time runs out the test is submitted automatically.</p><button class="btn" data-start="${s}">Start the test</button></div>`;
    return;
  }
  let h=`<div style="--c:${C(s)}">`;
  if(!T.submitted) h+=`<div class="testbar"><div><b>${SUBJ[s].name} test</b><div class="note" style="margin:0;font-size:12.5px">${Object.keys(T.a).length}/${X.mcq.length} MCQs answered</div></div><div class="timer ${T.left<=60?"low":""}" id="timer">${fmt(T.left)}</div><button class="btn small" data-submit="1">Submit</button></div>`;
  else { const sc=testScore(); h+=`<div class="card" style="box-shadow:none;margin-bottom:12px;background:var(--surface-2)"><div class="eyebrow">Your score</div><div class="score">${sc.got} / ${testTotal(s)}</div><p class="note" style="margin:4px 0 10px">MCQs: ${sc.m}/${X.mcq.length}. Written: ${sc.w}/${X.written.length*2}${sc.unmarked?` (mark ${sc.unmarked} more answer${sc.unmarked>1?"s":""} below to finish)`:""}.</p><div class="row"><button class="btn small" data-retake="1">Take it again</button><button class="btn ghost small" data-jump="pyq" data-s="${s}">Practise PYQs</button></div></div>`; }
  h+=`<div class="qlist"><div class="eyebrow">Section A · Multiple choice</div>`;
  X.mcq.forEach((q,i)=>{h+=`<div class="q" style="--c:${C(s)}"><div class="qhead"><span class="tag m">Q${i+1} · 1 mark</span></div><div class="qt">${q[0]}</div>${q[1].map((o,j)=>{let c="opt";if(T.submitted){if(j===q[2])c+=" right";else if(T.a[i]===j)c+=" wrong"}else if(T.a[i]===j)c+=" sel";return `<button class="${c}" data-tq="${i}" data-to="${j}" ${T.submitted?"disabled":""}>${L(j)}. ${o}</button>`}).join("")}${T.submitted&&T.a[i]===undefined?`<div class="ans"><b class="no">Not answered.</b> Correct answer: ${L(q[2])}.</div>`:""}</div>`});
  h+=`<div class="eyebrow" style="margin-top:6px">Section B · Short answers</div>`;
  X.written.forEach((w,i)=>{h+=`<div class="q" style="--c:${C(s)}"><div class="qhead"><span class="tag m">Q${X.mcq.length+i+1} · ${w[2]} marks</span></div><div class="qt">${w[0]}</div><textarea id="tw-${s}-${i}" data-tw="${i}" placeholder="Write your answer here, or on paper" ${T.submitted?"readonly":""}>${T.txt[i]||""}</textarea>${T.submitted?`<div class="ans"><b>Model answer:</b> ${w[1]}</div><div class="selfmark">Mark yourself honestly: ${[0,1,2].map(m=>`<button class="${T.self[i]===m?"on":""}" data-self="${i}" data-m="${m}">${m}</button>`).join("")}</div>`:""}</div>`});
  h+=`</div>`;
  if(!T.submitted) h+=`<div class="row" style="margin-top:14px"><button class="btn" data-submit="1">Submit test</button></div>`;
  box.innerHTML=h+`</div>`;
}
const fmt=sec=>`${String(Math.floor(sec/60)).padStart(2,"0")}:${String(sec%60).padStart(2,"0")}`;
function testScore(){const X=TESTS[T.s];let m=0,w=0,un=0;X.mcq.forEach((q,i)=>{if(T.a[i]===q[2])m++});X.written.forEach((x,i)=>{if(T.self[i]===undefined)un++;else w+=T.self[i]});return {m,w,got:m+w,unmarked:un}}
/* the clock counts down to a fixed end time, so it stays right when the phone sleeps or the page reloads */
function testTimer(){T.iv=setInterval(()=>{if(!T||T.submitted)return;T.left=Math.max(0,Math.round((T.end-Date.now())/1000));const el=document.getElementById("timer");if(el){el.textContent=fmt(T.left);el.classList.toggle("low",T.left<=60)}if(T.left<=0)submitTest()},1000)}
function startTest(s){clearInterval(T&&T.iv);T={s,a:{},txt:{},self:{},left:TESTS[s].mins*60,end:Date.now()+TESTS[s].mins*60000,submitted:false};testTimer();renderTest();saveRunsSoon()}
function submitTest(){if(!T||T.submitted)return;clearInterval(T.iv);T.submitted=true;TESTS[T.s].mcq.forEach((q,i)=>logAttempt(T.s,"General",T.a[i]===q[2]));saveBest();renderTest();window.scrollTo(0,0);saveRunsSoon()}
function saveBest(){const sc=testScore();if(best[T.s]===undefined||sc.got>best[T.s]){best[T.s]=sc.got;store.set("bph_best",best);renderHome()}}

/* ---------- QUIZ ---------- */
function renderQuiz(){
  pills("quizPills","quiz"); const s=cur.quiz,Q=QUIZ[s],a=quizAns[s]||{};
  const right=Object.keys(a).filter(i=>a[i]===Q[i][2]).length;
  let h=`<div class="row" style="justify-content:space-between;margin-bottom:12px"><div class="score">${right} / ${Q.length}<span class="note" style="font:500 13.5px var(--body);margin-left:8px">${Object.keys(a).length} answered</span></div><button class="btn ghost small" data-quizreset="1">Start again</button></div><div class="qlist">`;
  Q.forEach((q,i)=>{const p=a[i];h+=`<div class="q" style="--c:${C(s)}"><div class="qhead"><span class="tag m">Q${i+1}</span></div><div class="qt">${q[0]}</div>${q[1].map((o,j)=>{let c="opt";if(p!==undefined){if(j===q[2])c+=" right";else if(j===p)c+=" wrong"}return `<button class="${c}" data-qi="${i}" data-qo="${j}" ${p!==undefined?"disabled":""}>${L(j)}. ${o}</button>`}).join("")}${p!==undefined?`<div class="ans">${p===q[2]?`<b class="ok">Correct.</b>`:`<b class="no">The answer is ${L(q[2])}.</b>`} ${q[3]}</div>`:""}</div>`});
  document.getElementById("quizBox").innerHTML=h+"</div>";
}

/* ---------- IMPORTANT ---------- */
function renderImp(){
  pills("impPills","imp"); const s=cur.imp; let h="",t=0,d=0;
  IMPQ[s].forEach((g,gi)=>{h+=`<div class="ih">${g[0]}</div>`;g[1].forEach((q,qi)=>{const k=s+"|"+gi+"|"+qi;t++;if(iDone[k])d++;h+=`<label class="iq ${iDone[k]?"done":""}" for="iq-${s}-${gi}-${qi}"><input type="checkbox" id="iq-${s}-${gi}-${qi}" data-ik="${k}" ${iDone[k]?"checked":""}><span>${q}</span></label>`})});
  document.getElementById("impBox").innerHTML=`<div style="--c:${C(s)}"><div class="row" style="margin-bottom:6px"><div class="bar" style="flex:1"><i style="width:${Math.round(d*100/t)}%"></i></div><b style="font-variant-numeric:tabular-nums">${d}/${t}</b></div>${h}</div>`;
}

/* ================= QUESTION BANK =================
   [chapter index, type, difficulty 1-3, question, options (0 = none / A-R), answer index, solution] */
const AR_OPTS=["Both A and R are true, and R is the correct explanation of A.","Both A and R are true, but R is not the correct explanation of A.","A is true, but R is false.","A is false, but R is true."];
const AR_OPTS_HI=["A और R दोनों सही हैं, और R, A की सही व्याख्या करता है।","A और R दोनों सही हैं, पर R, A की सही व्याख्या नहीं करता।","A सही है, पर R गलत है।","A गलत है, पर R सही है।"];
const HINDI_KEYS=new Set(["hi9","hiA10","hiB10"]),arOpts=s=>HINDI_KEYS.has(s)?AR_OPTS_HI:AR_OPTS;
const TYPE_L={mcq:"MCQ",ar:"Assertion–Reason",case:"Case-based",sa:"Short answer",la:"Long answer"};
const DIFF_L=["","Easy","Medium","Hard"];
const CHAP={}; KEYS.forEach(s=>CHAP[s]=SUBJ[s].units.flatMap(u=>u[2]).map(n=>n.replace(/\s*\(\d+\)$/,"")));
const BANK=[],BYID={};
const OLDQ=new Set(["chem-48","chem-49","math-12"]); /* deleted from the rationalised NCERT syllabus */
/* questions whose text repeats an earlier one in the same subject: kept resolvable by id, left out of lists and tests */
let DUPQ=null;function isDupQ(id){if(!DUPQ){DUPQ=new Set();Object.keys(BANKRAW).forEach(k=>{const seen=new Set();(BANKRAW[k]||[]).forEach((r,i)=>{const t=String(r&&r[3]||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim().toLowerCase();if(!t)return;if(seen.has(t))DUPQ.add(k+"-"+i);else seen.add(t)})})}return DUPQ.has(id)}
KEYS.forEach(s=>BANKRAW[s].forEach((r,i)=>{if(OLDQ.has(s+"-"+i))return;const t=r[1].startsWith("sa")?"sa":r[1],m=t==="mcq"||t==="ar"?1:t==="case"?4:t==="la"?5:r[1]==="sa2"?2:r[1]==="sa3"?3:(r[2]>=2?3:2);const it={id:s+"-"+i,s,ch:r[0],chn:CHAP[s][r[0]],t,m:(r[8]&&+r[8].m)||m,d:r[2],q:r[3],o:t==="ar"?arOpts(s):(r[4]||null),a:r[5],sol:r[6],tp:r[7],fig:r[8]&&r[8].fig||null,qk:r[8]&&r[8].k||null};if(!isDupQ(it.id))BANK.push(it);BYID[it.id]=it;}));

/* ---------- shared helpers ---------- */
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const dateKey=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const fmtMin=m=>m>=60?`${Math.floor(m/60)} h${m%60?" "+m%60+" min":""}`:`${m} min`;
function logAttempt(s,chn,ok){const k=s+"|"+chn,v=att[k]||[0,0];v[1]++;if(ok)v[0]++;att[k]=v;store.set("bph_att",att);try{noteAttempt(s,chn,ok)}catch(e){}markActive();try{xpQ(ok)}catch(e){}try{engAfterAttempt(s,chn)}catch(e){}}
function addMistake(id,item){mist[id]=Date.now();store.set("bph_mist",mist);if(item&&item.gen){GQ[id]=item;saveGQ()}}
/* generated questions kept for the mistakes list: capped so storage cannot fill up; starred ones are kept first */
const GQMAX=400;
function trimGQ(max){const ks=Object.keys(GQ);if(ks.length<=max)return 0;const loose=ks.filter(id=>!(bst[id]&&bst[id].bm)).sort((a,b)=>(mist[a]||0)-(mist[b]||0));let cut=0;while(Object.keys(GQ).length>max&&loose.length){delete GQ[loose.shift()];cut++}return cut}
function saveGQ(){trimGQ(GQMAX);store.set("bph_gq",GQ)}
window.__storeFull=function(k,t,e){const quota=e&&(e.name==="QuotaExceededError"||e.name==="NS_ERROR_DOM_QUOTA_REACHED"||e.code===22||e.code===1014);if(!quota)return;
  try{if(trimGQ(150))localStorage.setItem("bph_gq",JSON.stringify(GQ))}catch(_){}
  try{localStorage.setItem(k,t);return}catch(_){}
  if(!window.__storeWarned){window.__storeWarned=1;alertBox("This browser's storage is full, so new progress is not being saved. Open Report card and download a backup file now.")}};
const bs=id=>bst[id]||{};
function setBs(id,patch){bst[id]=Object.assign({},bst[id],patch);store.set("bph_bank",bst)}
function revIds(){return BANK.filter(x=>mist[x.id]||bs(x.id).st==="rev").map(x=>x.id).concat([...new Set(Object.keys(mist).filter(id=>!BYID[id]).concat(Object.keys(bst).filter(id=>id.startsWith("gs~")&&bst[id].st==="rev")))].filter(id=>getItem(id)))}
function updateRevBadge(){const n=revIds().length;document.querySelectorAll("[data-badge]").forEach(b=>b.textContent=n||"")}
function weakest(){return Object.entries(att).filter(([k,v])=>v[1]>=3).map(([k,v])=>{const [s,n]=k.split("|");return {s,n,acc:Math.round(v[0]*100/v[1]),tot:v[1]}}).filter(x=>x.acc<80).sort((a,b)=>a.acc-b.acc)}

/* ---------- question bank ---------- */
let bankLimit=40,bankAns={},bankOpen={},bf={ch:"all",t:"all",d:"all",q:"",only:"all"};
function renderBank(){
  pills("bankPills","bank"); const s=cur.bank; bankLimit=40; bf={ch:"all",t:"all",d:"all",q:"",only:"all"};
  document.getElementById("bankFilters").innerHTML=`
  <label for="bfCh">Chapter<select id="bfCh" data-bf="ch"><option value="all">All chapters</option>${CHAP[s].map((c,i)=>{const n=BANK.filter(x=>x.s===s&&x.ch===i).length+seededFor(s,i).length;return n?`<option value="${i}">${c} (${n})</option>`:""}).join("")}</select></label>
  <label for="bfT">Type<select id="bfT" data-bf="t"><option value="all">All types</option>${bankTypeOpts(s)}</select></label>
  <label for="bfD">Difficulty<select id="bfD" data-bf="d"><option value="all">Any</option><option value="1">Easy</option><option value="2">Medium</option><option value="3">Hard</option></select></label>
  <label for="bfOnly">Show<select id="bfOnly" data-bf="only"><option value="all">All questions</option><option value="todo">Not done yet</option><option value="bm">Bookmarked</option><option value="rev">Revise again</option><option value="got">Got it</option></select></label>
  <label for="bfQ" class="grow">Search<input type="search" id="bfQ" data-bf="q" placeholder="e.g. Nernst, lens, Bayes, Indigo"></label>`;
  renderBankList();renderGP();
}
function bankFiltered(){const s=cur.bank,q=bf.q.trim().toLowerCase();return bankPool(s).filter(x=>(bf.ch==="all"||x.ch===+bf.ch)&&tMatch(x,bf.t)&&(bf.d==="all"||x.d===+bf.d)&&(!q||(x.q+" "+x.sol+" "+x.chn).toLowerCase().includes(q))&&(bf.only==="all"||(bf.only==="bm"&&bs(x.id).bm)||(bf.only==="rev"&&bs(x.id).st==="rev")||(bf.only==="got"&&bs(x.id).st==="got")||(bf.only==="todo"&&!bs(x.id).st)))}
function renderBankList(){
  const s=cur.bank,list=bankFiltered(),all=bankPool(s),got=all.filter(x=>bs(x.id).st==="got").length;
  document.getElementById("bankSummary").innerHTML=`<div style="--c:${C(s)}" class="row"><div class="bar" style="flex:1;min-width:120px"><i style="width:${Math.round(got*100/all.length)}%"></i></div><b class="num">${got}/${all.length} marked "Got it"</b></div><p class="note" style="margin:8px 0 0">${list.length} question${list.length===1?"":"s"} match.${all.some(x=>x.gen)?" Includes generated questions (marked Generated): same questions every visit, with full solutions.":""}${all.some(x=>x.nc)?" Questions from the NCERT textbook are marked NCERT.":""}</p>`;
  document.getElementById("bankList").innerHTML=list.length?list.slice(0,bankLimit).map(x=>qCard(x,"bank")).join("")+(list.length>bankLimit?`<div class="row" style="justify-content:center"><button class="btn ghost" data-bmore="1">Show 40 more (${list.length-bankLimit} left)</button></div>`:""):`<div class="empty">No questions match these filters. Try "All chapters" or clear the search.</div>`;
}
function qCard(x,ctx){
  const st=bs(x.id),ans=bankAns[x.id],isMC=!!x.o,open=bankOpen[x.id]||ans!==undefined;
  let h=`<div class="q" style="--c:${C(x.s)}"><div class="qhead"><span class="tag m">${TYPE_L[x.t]}</span>${x.fig?`<span class="tag figt">Diagram-based</span>`:""}${x.qk&&QKL[x.qk]?`<span class="tag">${QKL[x.qk]}</span>`:""}${ctx==="rev"?`<span class="tag">${SUBJ[x.s].name}</span>`:""}<span class="tag">${x.chn}</span><span class="tag d${x.d}">${DIFF_L[x.d]}</span>${x.t!=="mcq"&&x.t!=="ar"?`<span class="tag">${x.m} marks</span>`:""}${st.st==="got"?`<span class="tag ok">Got it</span>`:st.st==="rev"?`<span class="tag warn">Revise again</span>`:""}${ctx==="rev"&&mist[x.id]?`<span class="tag warn">Answered wrong</span>`:""}${x.gen?`<span class="tag">Generated</span>`:""}${x.nc?`<span class="tag">NCERT</span>`:""}${x.gen&&!x.seeded?"":`<button class="star ${st.bm?"on":""}" data-bstar="${x.id}" aria-label="${st.bm?"Remove bookmark":"Bookmark this question"}" title="Bookmark">${st.bm?"★":"☆"}</button>`}</div><div class="qt">${x.q}</div>`;
  if(isMC) h+=x.o.map((o,j)=>{let c="opt";if(ans!==undefined){if(j===x.a)c+=" right";else if(j===ans)c+=" wrong"}return `<button class="${c}" data-bq="${x.id}" data-bo="${j}" ${ans!==undefined?"disabled":""}>${L(j)}. ${o}</button>`}).join("");
  if(open) h+=`<div class="ans">${ttsOK()?`<button type="button" class="saybtn" data-say="q" aria-label="Read the question and answer aloud">🔊</button>`:""}${isMC?(ans===undefined?`<b>Answer: ${L(x.a)}.</b> `:ans===x.a?`<b class="ok">Correct.</b> `:`<b class="no">The answer is ${L(x.a)}.</b> `):"<b>Solution:</b> "}${x.sol}${isMC?"":ansFrame(x)}</div>`;
  if(ctx==="rev"||ctx==="saved"||(isMC&&ans!==undefined&&ans!==x.a))h+=mtagHTML(x);
  h+=`<div class="row" style="margin-top:10px">`;
  if(!(isMC&&ans!==undefined)) h+=`<button class="btn small" data-bsol="${x.id}">${open?"Hide solution":(isMC?"Show answer":"Show solution")}</button>`;
  if(ctx==="rev") h+=`<button class="btn ghost small" data-bmaster="${x.id}">Mastered: remove from list</button>`;
  else if(x.gen&&!x.seeded) h+="";
  else h+=`<button class="btn ghost small ${st.st==="got"?"active":""}" data-bgot="${x.id}">Got it</button><button class="btn ghost small ${st.st==="rev"?"active":""}" data-brev="${x.id}">Revise again</button>`;
  if(open)h+=`<button type="button" class="btn ghost small rptqb" data-rptq="${x.id}" aria-label="Report a mistake in this question">⚑ Report</button>`;
  return h+`</div></div>`;
}
function refreshQ(){renderBankList();renderMistakes();updateRevBadge()}

/* ---------- revision list ---------- */
let revS="all";
function renderMistakes(){
  const ids=revIds(),counts={};ids.forEach(id=>{const s=getItem(id).s;counts[s]=(counts[s]||0)+1});
  document.getElementById("revPills").innerHTML=[["all","All"],...KEYS.map(s=>[s,SUBJ[s].name])].map(([k,n])=>`<button class="pill ${revS===k?"on":""}" style="--c:${k==="all"?"var(--ink)":C(k)}" data-revs="${k}">${n} (${k==="all"?ids.length:(counts[k]||0)})</button>`).join("");
  const list=ids.map(getItem).filter(x=>revS==="all"||x.s===revS);
  document.getElementById("revList").innerHTML=list.length?list.map(x=>qCard(x,"rev")).join(""):`<div class="empty">Nothing here yet. Questions you get wrong, and ones you mark "Revise again", collect here automatically.</div>`;
  updateRevBadge();
}

/* ---------- generated questions & lookups ---------- */
let GQ=store.get("bph_gq",{});
const getItem=id=>{if(BYID[id]||GQ[id])return BYID[id]||GQ[id];if(id.startsWith("gs~")){const [,s,ch]=id.split("~");seededFor(s,+ch);return SEEDID[id]}if(id.startsWith("nc~"))return lvNcGet(id);if(id.startsWith("nt~"))return lvNtGet(id)};
function mk(g,d,mode){const it=GENLIB.make(g,d,mode);it.chn=CHAP[it.s][it.ch];return it}
const hasQ=(s,ch)=>BANK.some(x=>x.s===s&&x.ch===ch)||GEN.some(g=>g.s===s&&g.ch===ch);
const dPick=diff=>diff==="mixed"?1+Math.floor(Math.random()*3):+diff;

/* ---------- test engine ---------- */
function candidates(s,ch,slot,diff){
  const match=x=>slot==="mcq"?(x.t==="mcq"||x.t==="ar"):slot==="sa2"?(x.t==="sa"&&x.m===2):slot==="sa3"?(x.t==="sa"&&x.m===3):slot==="saAny"?x.t==="sa":x.t===slot;
  const hand=BANK.filter(x=>x.s===s&&x.ch===ch&&match(x)),handD=diff==="mixed"?hand:hand.filter(x=>x.d===+diff);
  const gk=(slot==="la"||slot==="case")?slot:"num";
  return {hand:handD.length?handD:hand,gens:GEN.filter(g=>g.s===s&&g.ch===ch&&g.kind===gk)};
}
function fillSection(s,chs,slot,n,diff,used){
  const out=[],order=shuffle(chs);let ci=0,guard=0;
  while(out.length<n&&guard<n*15+30){guard++;
    const ch=order[ci++%order.length];let {hand,gens}=candidates(s,ch,slot,diff);hand=hand.filter(x=>!used.has(x.id)&&!used.has(x.q));
    if(!hand.length&&!gens.length)continue;
    let it;
    if(gens.length&&(!hand.length||Math.random()<0.5)){let tries=0;do{it=mk(GENLIB.pick(gens),dPick(diff),slot==="mcq"?"mcq":"sa")}while(used.has(it.q)&&++tries<6);if(slot==="sa2")it.m=2;if(slot==="sa3")it.m=3}
    else it=GENLIB.pick(hand);
    used.add(it.id);used.add(it.q);out.push(it);
  }
  if(out.length<n&&diff!=="mixed")out.push(...fillSection(s,chs,slot,n-out.length,"mixed",used));
  if(out.length<n&&(slot==="sa2"||slot==="sa3"))out.push(...fillSection(s,chs,"saAny",n-out.length,diff,used));
  return out;
}
const SEC_NAMES={mcq:"Multiple choice and Assertion–Reason",sa2:"Very short answer",sa3:"Short answer",saAny:"Short answer",la:"Long answer",case:"Case-based"};
function buildPaper(spec){return spec.seed!=null?withSeed(spec.seed,()=>buildPaper0(spec)):buildPaper0(spec)}
function buildPaper0(spec){
  const used=new Set(spec.excl||[]),own=new Set(),allCh=spec.chs;
  const sections=spec.sections.map((x,i)=>{let items=fillSection(spec.s,x[5]||allCh,x[2],x[3],spec.diff,used);if(items.length<x[3]&&spec.excl){const loc=new Set(own);items=items.concat(fillSection(spec.s,x[5]||allCh,x[2],x[3]-items.length,spec.diff,loc));loc.forEach(v=>used.add(v))}items.forEach(it=>{own.add(it.id);own.add(it.q)});return {name:x[0]||String.fromCharCode(65+i),desc:x[1]||SEC_NAMES[x[2]],each:x[4],items}}).filter(x=>x.items.length);
  let total=sections.reduce((a,x)=>a+x.each*x.items.length,0);
  if(spec.target&&total<spec.target){let deficit=spec.target-total,guard=0;
    while(deficit>0&&guard++<40){const each=deficit>=3?3:deficit;let got=fillSection(spec.s,allCh,each===3?"sa3":each===2?"sa2":"mcq",1,spec.diff,used);if(!got.length&&each>1)got=fillSection(spec.s,allCh,"saAny",1,spec.diff,used);if(!got.length)break;
      let sec=sections.find(x=>x.each===each);if(!sec){sec={name:"",desc:each===1?SEC_NAMES.mcq:each===2?SEC_NAMES.sa2:SEC_NAMES.sa3,each,items:[]};sections.push(sec)}sec.items.push(...got);deficit-=each}
    sections.sort((a,b)=>a.each-b.each);sections.forEach((x,i)=>x.name=String.fromCharCode(65+i));total=sections.reduce((a,x)=>a+x.each*x.items.length,0)}
  return {spec,title:spec.title,s:spec.s,sections,total,mins:spec.mins};
}
const P_BOARD={
  phy:[[null,null,"mcq",16,1],[null,null,"sa2",5,2],[null,null,"sa3",7,3],[null,null,"case",2,4],[null,null,"la",3,5]],
  chem:[[null,null,"mcq",16,1],[null,null,"sa2",5,2],[null,null,"sa3",7,3],[null,null,"case",2,4],[null,null,"la",3,5]],
  math:[[null,null,"mcq",20,1],[null,null,"sa2",5,2],[null,null,"sa3",6,3],[null,null,"la",4,5],[null,null,"case",3,4]],
  eng:[["A","Reading: unseen passages","case",2,11,[0,1]],["B1","Writing: notice","saAny",1,4,[2]],["B2","Writing: invitation or reply","saAny",1,4,[3]],["B3","Writing: letter","la",1,5,[4]],["B4","Writing: article or report","la",1,5,[5,6]],["C1","Literature: short answers","saAny",11,2,[...Array(19)].map((_,i)=>i+7)],["C2","Literature: long answers","la",3,6,[...Array(19)].map((_,i)=>i+7)]],
  paint:[[null,"Multiple choice","mcq",8,1],[null,"Short answer","saAny",5,2],[null,"Long answer and appreciation","la",2,6]],
  mus:[[null,"Objective questions","mcq",8,1],[null,"Short answer","saAny",5,2],[null,"Notation, tanas and raga elaboration","la",2,6]]
};
const P_100={
  phy:[[null,null,"mcq",20,1],[null,null,"sa2",10,2],[null,null,"sa3",8,3],[null,null,"case",4,4],[null,null,"la",4,5]],
  chem:[[null,null,"mcq",20,1],[null,null,"sa2",10,2],[null,null,"sa3",8,3],[null,null,"case",4,4],[null,null,"la",4,5]],
  math:[[null,null,"mcq",20,1],[null,null,"sa2",10,2],[null,null,"sa3",8,3],[null,null,"la",4,5],[null,null,"case",4,4]]
};
const BOARD_META={phy:[70,180],chem:[70,180],math:[80,180],eng:[80,180],paint:[30,120],mus:[30,120]};
Object.entries(window.XSUB||{}).forEach(([k,o])=>{P_BOARD[k]=o.pattern;BOARD_META[k]=o.board});
const MIXED={25:[["mcq",8,1],["sa2",2,2],["sa3",1,3],["la",2,5]],40:[["mcq",10,1],["sa2",5,2],["sa3",5,3],["la",1,5]],50:[["mcq",12,1],["sa2",5,2],["sa3",6,3],["la",2,5]]};
const WRITTEN={25:[["sa2",5,2],["sa3",5,3]],40:[["sa2",5,2],["sa3",5,3],["la",3,5]],50:[["sa2",5,2],["sa3",5,3],["la",5,5]]};
const MIN_FOR={25:45,40:75,50:90};
const availCh=s=>CHAP[s].map((c,i)=>i).filter(i=>hasQ(s,i));
function customSpec(s,chs,diff,fmt,size){
  let sections,mins;
  if(fmt==="mcq"){sections=[[null,"Multiple choice and Assertion–Reason","mcq",+size,1]];mins=Math.max(10,+size)}
  else{sections=(fmt==="mixed"?MIXED:WRITTEN)[size].map(([slot,n,e])=>[null,null,slot,n,e]);mins=MIN_FOR[size]}
  sections=sections.map((x,i)=>[String.fromCharCode(65+i),x[1],x[2],x[3],x[4]]);
  return {key:`custom:${s}`,title:`${SUBJ[s].name} custom test`,s,chs,diff,mins,sections,target:fmt==="mcq"?null:+size};
}
function seriesFor(s){
  const all=availCh(s),list=[];
  if(s==="eng"){list.push({key:"unit:eng:reading",title:"Reading test: unseen passages",chs:[0,1],size:22,sections:[["A","Reading: unseen passages","case",2,11]]},{key:"unit:eng:writing",title:"Writing test",chs:[2,3,4,5,6],size:18,sections:P_BOARD.eng.slice(1,5)})}
  let start=0;SUBJ[s].units.forEach(u=>{const ids=u[2].map((_,j)=>start+j).filter(i=>all.includes(i));start+=u[2].length;if(ids.length&&!(s==="eng"&&start<=7))list.push({key:`unit:${s}:${u[0]}`,title:`Unit test: ${u[0]}`,chs:ids,size:(s==="eng"&&u[0].includes("Poetry"))||s==="mus"?25:40})});
  if(all.length>3&&s!=="paint"&&s!=="mus"){const h=Math.ceil(all.length/2);list.push({key:`half1:${s}`,title:"Half syllabus test 1",chs:all.slice(0,h),size:50},{key:`half2:${s}`,title:"Half syllabus test 2",chs:all.slice(h),size:50})}
  list.push({key:`full:${s}`,title:"Full syllabus test",chs:all,size:50});
  return list;
}
let hist=store.get("bph_hist",[]);
const bestOf=k=>{const r=hist.filter(h=>h.k===k);return r.length?{n:r.length,best:Math.max(...r.map(h=>Math.round(h.got*100/h.max)))}:null};

/* ---------- exam runner ---------- */
let EX=null;
function startExam(spec,from,pre){
  let P;try{P=(pre&&pre.sections)?pre:(spec.paper||buildPaper(spec))}catch(err){console.error(err);alertBox("Sorry, this test couldn't start. Please try again or pick other chapters.");return}
  if(!P.sections.length){alertBox("Not enough questions for this selection. Pick more chapters or another format.");return}
  if(!pre){try{return preExam(P,spec,from)}catch(err){console.error(err)}}
  if(EX&&!EX.submitted&&!EX.confirmLeave){EX.confirmLeave=true}
  clearInterval(EX&&EX.iv);
  EX=Object.assign({},P,{spec,from,left:P.mins*60,end:Date.now()+P.mins*60000,ans:{},txt:{},self:{},logged:{},submitted:false,started:Date.now()});
  exTimer();renderExam();go("exam");updateExMini();saveRunsSoon();
}
function exTimer(){EX.iv=setInterval(()=>{if(!EX||EX.submitted)return;EX.left=Math.max(0,Math.round((EX.end-Date.now())/1000));try{exTrack()}catch(_){}const t=document.getElementById("exTimer");if(t){t.textContent=fmtL(EX.left);t.classList.toggle("low",EX.left<=300)}updateExMini();if(EX.left<=0)submitExam()},1000)}
const fmtL=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+":"+String(m).padStart(2,"0"):String(m).padStart(2,"0"))+":"+String(x).padStart(2,"0")};
function alertBox(t){let el=document.getElementById("toast");if(!el){el=document.createElement("div");el.id="toast";el.className="toast";el.setAttribute("role","status");document.body.appendChild(el)}el.textContent=t;el.hidden=false;clearTimeout(alertBox.t);alertBox.t=setTimeout(()=>{el.hidden=true},5000)}
function updateExMini(){document.querySelectorAll(".exmini").forEach(b=>{b.hidden=!(EX&&!EX.submitted);if(EX)b.textContent=`Test ${fmtL(EX.left)} · ${SUBJ[EX.s].name}`})}
function exScore(){let got=0,pend=0;const by=[];EX.sections.forEach((sec,si)=>{let g=0;sec.items.forEach((it,qi)=>{const k=si+"-"+qi;if(it.o){if(EX.ans[k]===it.a)g+=sec.each}else{if(EX.self[k]===undefined)pend++;else g+=EX.self[k]}});by.push([sec,g]);got+=g});return {got,pend,by}}
function saveHist(){const sc=exScore(),rec={k:EX.spec.key,title:EX.title,s:EX.s,at:EX.started,got:sc.got,max:EX.total,pend:sc.pend};const i=hist.findIndex(h=>h.at===EX.started&&h.k===rec.k);if(i>=0)hist[i]=rec;else hist.push(rec);hist=hist.slice(-200);store.set("bph_hist",hist);try{const m=/^chap:(.+):(\d+):/.exec(rec.k);if(m)engSync(m[1],+m[2])}catch(_){}try{saveBreak(exBreak())}catch(_){}}
function submitExam(){if(!EX||EX.submitted)return;clearInterval(EX.iv);EX.submitted=true;
  EX.sections.forEach((sec,si)=>sec.items.forEach((it,qi)=>{if(!it.o)return;const k=si+"-"+qi,ok=EX.ans[k]===it.a;logAttempt(it.s,it.chn,ok);if(!ok)addMistake(it.id,it)}));
  saveHist();try{const sc=exScore();engTest(EX.total?sc.got/EX.total:0)}catch(_){}updateRevBadge();updateExMini();renderExam();window.scrollTo(0,0);saveRunsSoon()}
function renderExam(){
  const box=document.getElementById("examBox");if(!EX){box.innerHTML=`<div class="card"><p>No test running. Start one from Test series or Full papers.</p><button class="btn" data-go="builder">Open Test series</button></div>`;return}
  const s=EX.s,mcqN=EX.sections.reduce((a,x)=>a+x.items.filter(i=>i.o).length,0),answered=Object.keys(EX.ans).length;
  let h=`<div style="--c:${C(s)}" class="stack">`;
  h+=`<div class="band"><div><div class="eyebrow" style="color:inherit;opacity:.85">${SUBJ[s].name} · ${DIFF_NAME[EX.spec.diff]}</div><h1 style="font-size:clamp(24px,4vw,36px)">${EX.title}</h1><div class="tagline">Maximum marks: ${EX.total} · Time: ${fmtMin(EX.mins)}</div></div></div>`;
  if(!EX.submitted){
    h+=`<details class="card"><summary><b>General instructions</b></summary><ul><li>This paper has ${EX.sections.length} section${EX.sections.length>1?"s":""}: ${EX.sections.map(x=>`Section ${x.name} (${x.items.length} × ${x.each} = ${x.items.length*x.each} marks)`).join(", ")}.</li><li>All questions are compulsory. Multiple-choice answers are marked automatically.</li><li>Write longer answers on paper (or in the boxes), then mark yourself against the model answers after you submit.</li><li>The paper is submitted automatically when time runs out.</li></ul></details>`;
    h+=`<div class="testbar"><div><b>${EX.title}</b><div class="note" style="margin:0;font-size:12.5px">${answered}/${mcqN} MCQs answered</div></div><div class="timer ${EX.left<=300?"low":""}" id="exTimer">${fmtL(EX.left)}</div><button class="btn small" data-xsubmit="1">Submit</button></div>`;
  } else {
    const sc=exScore(),pct=Math.round(sc.got*100/EX.total);
    h+=`<div class="card"><div class="eyebrow">Your score</div><div class="score">${sc.got} / ${EX.total} <span class="note" style="font:600 15px var(--body)">${pct}%${sc.pend?` so far · mark ${sc.pend} written answer${sc.pend>1?"s":""} below to finish`:""}</span></div>
    <div class="tablewrap" tabindex="0" role="region" aria-label="Table: scroll sideways to see all of it" style="margin:10px 0"><table><thead><tr><th>Section</th><th class="c">Marks</th><th class="c">Out of</th></tr></thead><tbody>${sc.by.map(([sec,g])=>`<tr><td>Section ${sec.name}: ${sec.desc}</td><td class="c" style="font-weight:700">${g}</td><td class="c">${sec.each*sec.items.length}</td></tr>`).join("")}</tbody></table></div>
    <p class="note">Wrong MCQs, and written answers you give yourself less than half marks for, go to your Revision list.</p>
    <div class="row"><button class="btn small" data-xagain="1">${EX.spec.paper?"Retake this paper":"New paper, same settings"}</button><button class="btn ghost small" data-go="${EX.from}">Back</button><button class="btn ghost small" data-go="mistakes">Revision list</button><button class="btn ghost small" data-go="results">All my results</button><button class="btn ghost small" data-rcex="1">📤 Share result card</button></div></div>`;h+=tbCard(exBreak());
  }
  let qn=0;
  EX.sections.forEach((sec,si)=>{
    h+=`<div class="sechead" data-si="${si}"><span>Section ${sec.name}</span><b>${sec.desc}</b><small>${sec.items.length} × ${sec.each} = ${sec.items.length*sec.each} marks</small></div><div class="qlist">`;
    sec.items.forEach((it,qi)=>{qn++;const k=si+"-"+qi,p=EX.ans[k];
      h+=`<div class="q" style="--c:${C(s)}"><div class="qhead"><span class="tag m">Q${qn} · ${sec.each} mark${sec.each>1?"s":""}</span><span class="tag">${it.chn}</span>${it.gen?`<span class="tag">Generated</span>`:""}</div><div class="qt">${it.q}</div>`;
      if(it.o){h+=it.o.map((o,j)=>{let c="opt";if(EX.submitted){if(j===it.a)c+=" right";else if(p===j)c+=" wrong"}else if(p===j)c+=" sel";return `<button class="${c}" data-xq="${k}" data-xo="${j}" ${EX.submitted?"disabled":""}>${L(j)}. ${o}</button>`}).join("");
        if(EX.submitted)h+=`<div class="ans">${p===it.a?`<b class="ok">Correct.</b>`:p===undefined?`<b class="no">Not answered. Answer: ${L(it.a)}.</b>`:`<b class="no">The answer is ${L(it.a)}.</b>`} ${it.sol}</div>`;if(EX.submitted&&p!==it.a)h+=mtagHTML(it)}
      else{h+=`<textarea id="xt-${k}" data-xt="${k}" placeholder="Write your answer here, or on paper" ${EX.submitted?"readonly":""}>${EX.txt[k]||""}</textarea>`;
        if(EX.submitted)h+=`<div class="ans"><b>Model answer:</b> ${it.sol}</div><div class="selfmark">Mark yourself out of ${sec.each}: ${[...Array(sec.each+1)].map((_,m)=>`<button class="${EX.self[k]===m?"on":""}" data-xs="${k}" data-xm="${m}">${m}</button>`).join("")}</div>`;if(EX.submitted&&EX.self[k]!==undefined&&EX.self[k]*2<sec.each)h+=mtagHTML(it)}
      h+=`</div>`});
    h+=`</div>`});
  if(!EX.submitted)h+=`<div class="row"><button class="btn" data-xsubmit="1">Submit paper</button></div>`;
  box.innerHTML=h+`</div>`;
}
const DIFF_NAME={mixed:"Mixed difficulty",1:"Easy",2:"Medium",3:"Hard"};

/* ---------- test series page ---------- */
let xb={chs:null,diff:"mixed",fmt:"mixed",size:"40"};
function renderBuilder(){
  pills("builderPills","builder");const s=cur.builder,all=availCh(s),sel=xb.chs||all;
  const sizes=xb.fmt==="mcq"?[10,20,30,50]:[25,40,50];if(!sizes.includes(+xb.size))xb.size=String(sizes[1]);
  const res=hist.filter(h=>h.s===s).slice(-8).reverse();
  document.getElementById("builderBox").innerHTML=`<div style="--c:${C(s)}" class="stack">
  <div><h2>Ready-made test series</h2><p class="note">Mixed tests (MCQ, short and long answers) by unit, by half syllabus and for the full syllabus. New questions every attempt.</p>
  <div class="series">${seriesFor(s).map((x,i)=>{const b=bestOf(x.key);return `<div class="srow"><div><b>${x.title}</b><small>${x.chs.length} chapter${x.chs.length>1?"s":""} · ${x.size} marks · ${fmtMin(MIN_FOR[x.size]||40)}</small></div><span class="sc">${b?`Best <b>${b.best}%</b> · ${b.n} attempt${b.n>1?"s":""}`:"Not attempted"}</span><button class="btn small" data-xseries="${i}">Start</button></div>`}).join("")}</div></div>
  <div><h2>Build your own ${SUBJ[s].name} test</h2><p class="note">Choose chapters, difficulty, format and length. Every test is freshly generated, so you can take as many as you like.</p>
  <div class="ih" style="margin-top:6px">Chapters (${sel.length} of ${all.length} selected)</div><div class="row" style="margin:6px 0 8px"><button class="btn ghost small" data-xall="1">Select all</button><button class="btn ghost small" data-xnone="1">Clear</button></div>
  <div class="chlist">${all.map(i=>`<label for="xch-${s}-${i}"><input type="checkbox" id="xch-${s}-${i}" data-xch="${i}" ${sel.includes(i)?"checked":""}><span>${CHAP[s][i]}</span>${GEN.some(g=>g.s===s&&g.ch===i)?`<small title="Unlimited generated questions">∞</small>`:""}</label>`).join("")}</div>
  <div class="filters" style="margin-top:14px">
   <label for="xfDiff">Difficulty<select id="xfDiff" data-xf="diff">${Object.entries(DIFF_NAME).map(([v,n])=>`<option value="${v}" ${xb.diff===v?"selected":""}>${n}</option>`).join("")}</select></label>
   <label for="xfFmt">Format<select id="xfFmt" data-xf="fmt"><option value="mixed" ${xb.fmt==="mixed"?"selected":""}>Mixed: MCQ, short and long</option><option value="mcq" ${xb.fmt==="mcq"?"selected":""}>MCQ only (marked automatically)</option><option value="written" ${xb.fmt==="written"?"selected":""}>Written only: short and long</option></select></label>
   <label for="xfSize">${xb.fmt==="mcq"?"Questions":"Total marks"}<select id="xfSize" data-xf="size">${sizes.map(n=>`<option value="${n}" ${+xb.size===n?"selected":""}>${n}${xb.fmt==="mcq"?" questions":" marks"}</option>`).join("")}</select></label>
  </div>
  <p class="note">Time: ${fmtMin(xb.fmt==="mcq"?Math.max(10,+xb.size):MIN_FOR[xb.size])}. ∞ marks chapters with unlimited generated numericals.${(()=>{if(xb.fmt!=="mcq")return "";const unl=sel.some(i=>GEN.some(g=>g.s===s&&g.ch===i&&g.kind==="num"));if(unl)return "";const n=BANK.filter(x=>x.s===s&&sel.includes(x.ch)&&x.o).length;return n<+xb.size?` <b>Only ${n} MCQs are available in these chapters, so the test will have ${n}.</b>`:""})()}</p>
  <div class="row"><button class="btn" data-xstart="1" ${sel.length?"":"disabled"}>Start test</button><span class="note" id="builderMsg" style="margin:0"></span></div></div>
  <div><h2>Recent results</h2>${res.length?`<div class="tablewrap" tabindex="0" role="region" aria-label="Table: scroll sideways to see all of it"><table><thead><tr><th>Test</th><th>Date</th><th class="c">Score</th><th class="c">%</th></tr></thead><tbody>${res.map(r=>`<tr><td>${r.title}${r.pend?` <small class="note">(${r.pend} unmarked)</small>`:""}</td><td>${new Date(r.at).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}</td><td class="c num">${r.got}/${r.max}</td><td class="c num">${Math.round(r.got*100/r.max)}%</td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">No tests taken yet for ${SUBJ[s].name}.</div>`}</div>
  </div>`;
}

/* ---------- full papers page ---------- */
let xpDiff="mixed";
const PLABEL=i=>i<=3?["Easy","d1"]:i<=7?["Mixed","d2"]:["Hard","d3"];
function paperRows(kind,s){return Array.from({length:10},(_,k)=>{const i=k+1,b=bestOf(`${kind}:${s}:${i}`),[dl,dc]=PLABEL(i);return `<div class="prow"><b>Paper ${i}</b><span class="tag ${dc}">${dl}</span><span class="sc">${b?`Best <b>${b.best}%</b> · ${b.n}×`:"Not attempted"}</span><button class="btn small" data-xnum="${kind}|${s}|${i}">Start</button></div>`}).join("")}
/* intro built from the student's own subjects: marks grouped in the order the subjects are listed */
function papersIntro(){const g=new Map();KEYS.filter(k=>SUBJ[k]&&BOARD_META[k]).forEach(k=>{const m=BOARD_META[k][0];if(!g.has(m))g.set(m,[]);g.get(m).push(k)});
  const grp=[...g.entries()],marks=grp.length===1?`${grp[0][0]} marks each`:grp.map(([m,ks],i)=>`${m}${i?"":" marks"} for ${andJoin(ks.map(plainName))}${ks.every(k=>k==="paint"||k==="mus")?" theory":""}`).join(", "),p100=KEYS.filter(k=>P_100[k]&&SUBJ[k]);
  return `Ten fixed ${BOARDCLS()?"board-pattern":"exam-pattern"} papers for every subject${grp.length?` (${marks})`:""}${p100.length?` and ten 100-mark papers each for ${andJoin(p100.map(plainName))}`:""}. Papers go from easy to hard, so you can track your best score on each. ${BOARDCLS()?"For the official papers, use the CBSE sample papers too.":"Your school's own exam may follow a slightly different pattern, so check it with your teacher."}`}
function renderPapers(){
  {const pi=document.getElementById("papersIntro");if(pi)pi.textContent=papersIntro()}
  pills("papersPills","papers");const s=cur.papers,bm=BOARD_META[s],box=document.getElementById("papersBox");
  const struct=P_BOARD[s].map((x,i)=>`${x[0]||String.fromCharCode(65+i)}: ${x[3]}×${x[4]}`).join(" · ");
  box.innerHTML=`<div class="card" style="--c:${C(s)};border-top:5px solid var(--c)">
  <h2>${SUBJ[s].name}: 10 ${realPyq(s)||CLS==="10"?"board-pattern":"exam-pattern"} papers</h2><p class="note" style="margin-top:0">${bm[0]} marks · ${fmtMin(bm[1])} · ${struct}. ${s==="eng"?"Reading, writing and literature sections, like the CBSE paper.":s==="paint"?"Theory paper only; the 70-mark practical is done in class.":s==="mus"?"Theory paper; the 70-mark practical is separate.":(realPyq(s)?"Same sections and marks as the CBSE sample paper.":"Sections follow the CBSE pattern for "+CLSNAME()+" as closely as the question bank allows.")} Papers 1–3 are easy, 4–7 mixed like the real exam, 8–10 hard. Each paper is fixed, so you can retake it and beat your score, and the ten papers use different questions wherever the question pool allows.</p>
  <div class="plist">${paperRows("board",s)}</div></div>
  ${P_100[s]?`<div class="card" style="--c:${C(s)};border-top:5px solid var(--c)"><h2>${SUBJ[s].name}: 10 papers of 100 marks</h2><p class="note" style="margin-top:0">${fmtMin(180)} · ${P_100[s].map((x,i)=>`${String.fromCharCode(65+i)}: ${x[3]}×${x[4]}`).join(" · ")}. Longer than the board paper, for extra stamina. Same easy, mixed and hard grouping.</p><div class="plist">${paperRows("p100",s)}</div></div>`:CLS==="12"?`<p class="note">100-mark papers are for Physics, Chemistry and Maths.</p>`:""}
  <div class="card"><h2>Want a brand-new paper?</h2><p class="note" style="margin-top:0">A random paper in the same pattern, different every time.</p><div class="row"><label for="xpDiff" class="note" style="margin:0">Difficulty <select id="xpDiff" data-xpd="1">${Object.entries(DIFF_NAME).map(([v,n])=>`<option value="${v}" ${xpDiff===v?"selected":""}>${n}</option>`).join("")}</select></label><button class="btn ghost small" data-xpaper="board" data-xps="${s}">${BOARDCLS()?"Random board paper":"Random practice paper"}</button>${P_100[s]?`<button class="btn ghost small" data-xpaper="p100" data-xps="${s}">Random 100-mark paper</button>`:""}</div></div>`;
}

/* ---------- unlimited practice (bank page) ---------- */
let GP={ch:"all",d:"mixed",mode:"mcq",item:null,ans:undefined,open:false,right:0,done:0,marked:false};
function renderGP(){
  const s=cur.bank,box=document.getElementById("genBox"),gch=[...new Set(GEN.filter(g=>g.s===s&&g.kind==="num").map(g=>g.ch))];
  const gsubs=KEYS.filter(k=>SUBJ[k]&&GEN.some(g=>g.s===k&&g.kind==="num")),gn=document.getElementById("gpNote");
  if(gn)gn.textContent=CLS==="12"?"A fresh question every time, with the working shown: numericals for Physics, Chemistry and Maths; ragas, talas, layakari and theory for Music. Pick a chapter and difficulty.":gsubs.length?`A fresh question every time, with the working shown, for ${andJoin(gsubs.map(plainName))}. Pick a chapter and difficulty.`:"Use the question list below: generated practice is not available for your subjects yet.";
  if(!gch.length){box.innerHTML=`<p class="note" style="margin:0">${gsubs.length?`Unlimited generated practice is available for ${andJoin(gsubs.map(k=>SUBJ[k].name))}. `:""}Use the question list below for ${SUBJ[s].name}.</p>`;return}
  if(GP.item&&GP.item.s!==s){GP.item=null;GP.ch="all"}
  const it=GP.item;let h=`<div style="--c:${C(s)}"><div class="filters">
   <label for="gpCh">Chapter<select id="gpCh" data-gp="ch"><option value="all">Any chapter</option>${gch.map(i=>`<option value="${i}" ${String(GP.ch)===String(i)?"selected":""}>${CHAP[s][i]}</option>`).join("")}</select></label>
   <label for="gpD">Difficulty<select id="gpD" data-gp="d">${Object.entries(DIFF_NAME).map(([v,n])=>`<option value="${v}" ${GP.d===v?"selected":""}>${n}</option>`).join("")}</select></label>
   <label for="gpM">Answer as<select id="gpM" data-gp="mode"><option value="mcq" ${GP.mode==="mcq"?"selected":""}>Multiple choice</option><option value="sa" ${GP.mode==="sa"?"selected":""}>Written (check yourself)</option></select></label></div>
   <div class="row" style="justify-content:space-between"><button class="btn" data-gpnext="1">${it?"Next question":"Give me a question"}</button><span class="sc">This session: <b>${GP.right}/${GP.done}</b> right</span></div>`;
  if(it){h+=`<div class="q" style="--c:${C(s)};margin-top:12px"><div class="qhead"><span class="tag m">${it.o?"MCQ":"Written"}</span><span class="tag">${it.chn}</span><span class="tag d${it.d}">${DIFF_L[it.d]}</span></div><div class="qt">${it.q}</div>`;
    if(it.o){h+=it.o.map((o,j)=>{let c="opt";if(GP.ans!==undefined){if(j===it.a)c+=" right";else if(j===GP.ans)c+=" wrong"}return `<button class="${c}" data-gpo="${j}" ${GP.ans!==undefined?"disabled":""}>${L(j)}. ${o}</button>`}).join("");if(GP.ans!==undefined)h+=`<div class="ans">${GP.ans===it.a?`<b class="ok">Correct.</b>`:`<b class="no">The answer is ${L(it.a)}.</b>`} ${it.sol}</div>`}
    else{if(GP.open)h+=`<div class="ans"><b>Solution:</b> ${it.sol}</div>`;h+=`<div class="row" style="margin-top:10px">${GP.open?(GP.marked?`<span class="note" style="margin:0">Recorded.</span>`:`<button class="btn small" data-gpok="1">I got it right</button><button class="btn ghost small" data-gpok="0">I got it wrong</button>`):`<button class="btn small" data-gpsol="1">Show solution</button>`}</div>`}
    h+=`</div>`}
  box.innerHTML=h+`</div>`;
}
function newGP(){const s=cur.bank,gs=GEN.filter(g=>g.s===s&&g.kind==="num"&&(GP.ch==="all"||g.ch===+GP.ch));if(!gs.length)return;GP.item=mk(GENLIB.pick(gs),dPick(GP.d),GP.mode);GP.ans=undefined;GP.open=false;GP.marked=false;renderGP()}

/* ---------- focus timer ---------- */
let FT={s:KEYS[0],len:25,left:1500,running:false,el:0,iv:null,done:false};
function logStudy(s,m){const k=dateKey(new Date());slog[k]=slog[k]||{};slog[k][s]=(slog[k][s]||0)+m;store.set("bph_log",slog);markActive()}
const RING_R=104,RING_C=2*Math.PI*RING_R;
function renderFocus(){
  pills("focusPills","focus"); if(!FT.running) FT.s=cur.focus; const s=FT.s,today=slog[dateKey(new Date())]||{},tot=Object.values(today).reduce((a,b)=>a+b,0),p=1-FT.left/(FT.len*60);
  document.getElementById("focusBox").innerHTML=`<div class="focuswrap" style="--c:${C(s)}"><div class="fring"><svg width="240" height="240" viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="${RING_R}" fill="none" stroke="var(--surface-2)" stroke-width="14"/><circle id="ftRing" cx="120" cy="120" r="${RING_R}" fill="none" stroke="var(--c)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${RING_C}" stroke-dashoffset="${RING_C*(1-p)}" transform="rotate(-90 120 120)"/></svg><div class="fcenter"><div class="ftime num" id="ftTime">${fmt(FT.left)}</div><div class="note" style="margin:0">${FT.done?"Session complete and logged":FT.running?"Focusing on "+SUBJ[s].name:FT.el?"Paused":"Ready"}</div></div></div>
  <div class="stack" style="gap:14px"><div><div class="ih" style="margin-top:0">Session length</div><div class="row">${[15,25,50,90].map(m=>`<button class="btn small ${FT.len===m?"":"ghost"}" data-flen="${m}" ${FT.running?"disabled":""}>${m} min</button>`).join("")}</div></div>
  <div class="row"><button class="btn" data-ftoggle="1">${FT.running?"Pause":FT.el&&!FT.done?"Resume":"Start"}</button><button class="btn ghost" data-ffinish="1" ${FT.el>=60&&!FT.done?"":"disabled"}>Stop and log time</button><button class="btn ghost" data-freset="1">Reset</button></div>
  <div class="card flat"><div class="eyebrow">Studied today</div><div class="score">${fmtMin(tot)}</div><div class="scorechips">${KEYS.filter(k=>today[k]).map(k=>`<span class="sc" style="--c:${C(k)}">${SUBJ[k].name}: <b>${fmtMin(today[k])}</b></span>`).join("")||`<span class="note" style="margin:0">No sessions logged yet today.</span>`}</div></div></div></div>`;
}
function updateMini(){document.querySelectorAll(".ftmini:not(.exmini)").forEach(b=>{b.hidden=!FT.running;b.textContent=`Focus ${fmt(FT.left)} · ${SUBJ[FT.s].name}`})}
function finishFocus(){clearInterval(FT.iv);FT.running=false;const m=Math.round(FT.el/60);if(m>0)logStudy(FT.s,m);FT.done=true;FT.el=0;renderFocus();updateMini();renderHome()}
function resetFocus(){clearInterval(FT.iv);FT.running=false;FT.left=FT.len*60;FT.el=0;FT.done=false;renderFocus();updateMini()}
function toggleFocus(){
  if(FT.running){clearInterval(FT.iv);FT.running=false;renderFocus();updateMini();return}
  if(FT.done||FT.left<=0){FT.left=FT.len*60;FT.el=0;FT.done=false}
  FT.s=cur.focus;FT.running=true;
  FT.iv=setInterval(()=>{FT.left--;FT.el++;const t=document.getElementById("ftTime"),r=document.getElementById("ftRing");if(t)t.textContent=fmt(FT.left);if(r)r.setAttribute("stroke-dashoffset",RING_C*(FT.left/(FT.len*60)));updateMini();if(FT.left<=0)finishFocus()},1000);
  renderFocus();updateMini();
}

/* ---------- stats ---------- */
function renderStats(){
  {const bl=document.getElementById("bkLast2");if(bl)bl.textContent="Last backup: "+bkAgo()+".";}
  pills("statsPills","stats"); const s=cur.stats;
  let tot=0,ok=0;Object.values(att).forEach(v=>{ok+=v[0];tot+=v[1]});
  const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return {lbl:d.toLocaleDateString("en-IN",{weekday:"short"}),v:slog[dateKey(d)]||{}}});
  const dayTot=days.map(d=>Object.values(d.v).reduce((a,b)=>a+b,0)),week=dayTot.reduce((a,b)=>a+b,0);
  const gotN=BANK.filter(x=>bs(x.id).st==="got").length;
  document.getElementById("statTiles").innerHTML=[["Questions answered",tot,"var(--phy)"],["Overall accuracy",tot?Math.round(ok*100/tot)+"%":"—","var(--chem)"],["Study time this week",fmtMin(week),"var(--math)"],["In Revision list",revIds().length,"var(--paint)"],["Bank questions mastered",gotN+"/"+BANK.length,"var(--eng)"]].map(([l,v,c])=>`<div class="tile" style="--c:${c}"><b>${v}</b><span>${l}</span></div>`).join("");
  // chart
  const W=640,H=220,pl=40,pb=28,pt=20,cw=(W-pl-10)/7,mx=Math.max(60,Math.ceil(Math.max(...dayTot)/30)*30);
  let g=`<svg class="chart" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Minutes studied each day for the last 7 days">`;
  [0,.5,1].forEach(f=>{const y=pt+(H-pt-pb)*(1-f);g+=`<line x1="${pl}" x2="${W-10}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${pl-6}" y="${y+4}" text-anchor="end">${Math.round(mx*f)}</text>`});
  days.forEach((d,i)=>{let y=H-pb;const x=pl+i*cw+cw*.2,bw=cw*.6;KEYS.forEach(k=>{const m=d.v[k]||0;if(!m)return;const h=(H-pt-pb)*m/mx;y-=h;g+=`<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="3" style="fill:var(--${k})"><title>${SUBJ[k].name}: ${m} min</title></rect>`});
    if(dayTot[i]) g+=`<text class="tot" x="${x+bw/2}" y="${y-6}" text-anchor="middle">${dayTot[i]}</text>`;
    g+=`<text x="${x+bw/2}" y="${H-8}" text-anchor="middle">${i===6?"Today":d.lbl}</text>`});
  g+=`<text x="4" y="12">min</text></svg>`;
  document.getElementById("studyChart").innerHTML=(week?"":`<p class="note">No study time logged this week yet. Start a session on the Focus timer page.</p>`)+g+`<div class="legend">${KEYS.map(k=>`<span style="--c:${C(k)}"><i></i>${SUBJ[k].name}</span>`).join("")}</div>`;
  // chapter accuracy
  const rows=[...CHAP[s],"General"].map(n=>{const v=att[s+"|"+n];if(!v)return `<div class="acc"><span>${n}</span><div class="bar"><i style="width:0"></i></div><span class="r">—</span></div>`;const a=Math.round(v[0]*100/v[1]),k=a>=75?"var(--good)":a>=50?"var(--warn)":"var(--bad)";return `<div class="acc" style="--k:${k}"><span>${n}</span><div class="bar"><i style="width:${a}%"></i></div><span class="r">${a}% · ${v[1]}</span></div>`});
  document.getElementById("accList").innerHTML=rows.join("");
  const w=weakest().slice(0,6);
  document.getElementById("weakList").innerHTML=w.length?w.map(x=>`<div class="acc" style="--k:${x.acc>=50?"var(--warn)":"var(--bad)"}"><span><b>${x.n}</b><br><small class="note">${SUBJ[x.s].name}</small></span><div class="bar"><i style="width:${x.acc}%"></i></div><span class="r">${x.acc}% · ${x.tot}</span></div>`).join(""):`<div class="empty">No weak chapters yet. Answer at least 3 questions from a chapter to see it here.</div>`;
}

/* ---------- backup ---------- */

/* ---------- activity, streaks, badges ---------- */
let days=store.get("bph_days",{});
function markActive(){const k=dateKey(new Date());if(!days[k]){try{frzCheck()}catch(e){}days[k]=1;store.set("bph_days",days);try{frzEarn()}catch(e){}updateStreak()}}
function streak(){let n=0,k;const d=new Date(),F=(typeof FRZ==="object"&&FRZ&&FRZ.used)||{};if(!days[dateKey(d)])d.setDate(d.getDate()-1);while(days[k=dateKey(d)]||F[k]){if(days[k])n++;d.setDate(d.getDate()-1)}return n}
function updateStreak(){const n=streak(),t=n?`${n}-day study streak`:"Start your streak today";document.querySelectorAll(".streakpill").forEach(e=>e.innerHTML=flameHTML(n)+`<span>${t}</span>`);document.querySelectorAll(".mflame").forEach(e=>{e.innerHTML=flameHTML(n)+`<b>${n}</b>`;e.setAttribute("aria-label",t)})}
function badgeList(){
  let tot=0,ok=0;Object.values(att).forEach(v=>{ok+=v[0];tot+=v[1]});
  const mins=Object.values(slog).reduce((a,d)=>a+Object.values(d).reduce((x,y)=>x+y,0),0),subs=new Set(Object.keys(att).map(k=>k.split("|")[0])),got=Object.values(bst).filter(x=>x.st==="got").length,st=streak();
  return [["First step","Do anything: tick a chapter, answer a question or start a timer",Object.keys(days).length>0],["Warm-up","Answer 10 questions",tot>=10],["Century","Answer 100 questions",tot>=100],["Question machine","Answer 500 questions",tot>=500],["Sharp shooter","80% accuracy over at least 50 answers",tot>=50&&ok/tot>=.8],["Test taker","Finish a test from the test series",hist.length>0],["Paper champion","Finish a full board-pattern paper",hist.some(h=>h.k.startsWith("board:"))],["On a roll","3-day study streak",st>=3],["Unstoppable","7-day study streak",st>=7],["Deep focus","5 hours on the focus timer",mins>=300],["Halfway there","Tick 50% of any subject's checklist",KEYS.some(k=>pct(k)>=50)],["Revision hero","Mark 10 bank questions 'Got it'",got>=10],["All-rounder","Answer questions in all 6 subjects",KEYS.every(k=>subs.has(k))]];
}

/* ---------- formula sheets ---------- */
let FSS={q:"",big:false,hide:false,star:false},fstar=store.get("bph_fstar",{});
/* stars and flashcard progress saved on the old one-card sheets move to the same rows of the new chapter sheets (once per account) */
try{if(!store.get("bph_fstar_v2",0)){const NEWFS=["m9","sc9","ss9","m10","sc10","ss10","en9","hi9","en10","hiA10","hiB10"];
  const move=key=>{const o=store.get(key,{});if(!o||typeof o!=="object")return;let moved=0;const nf={};Object.keys(o).forEach(k=>{const [sb,ci,ri]=k.split("|"),d=FORMULAS[sb]||(window.FSHEETS&&FSHEETS[sb]);
    if(d&&SUBJ[sb]&&ci==="0"&&NEWFS.includes(sb)){const old=(SUBJ[sb].formulas||[])[+ri];let to=null;if(old)d.forEach((c,cj)=>(c[1]||[]).forEach((r,rj)=>{if(!to&&r[0]===old[0])to=`${sb}|${cj}|${rj}`}));moved++;if(to)nf[to]=o[k]}else nf[k]=o[k]});
    if(moved)store.set(key,nf)};
  move("bph_fstar");move("bph_flash");fstar=store.get("bph_fstar",{});store.set("bph_fstar_v2",1)}}catch(e){}
cur.fs=KEYS[0];
const fsData=s=>FORMULAS[s]||(window.FSHEETS&&FSHEETS[s])||[["Key facts for revision",SUBJ[s].formulas]];
/* a chapter card marked "facts" (history dates, biology terms, reactions) is called "Key facts" */
function fsLabel(s,g){const c=FORMULAS[s]&&FORMULAS[s][g];return c&&c[2]==="facts"?"Key facts":"Formulas"}
const FSIDX={};
function fsHits(k,q){if(!FSIDX[k]){const a=[];try{fsData(k).forEach(c=>(c[1]||[]).forEach(r=>a.push((c[0]+" "+r[0]+" "+r[1]).toLowerCase())))}catch(_){}FSIDX[k]=a}return FSIDX[k].filter(t=>t.includes(q)).length}
function renderFormulas(){
  pills("fsPills","fs");const s=cur.fs,q=FSS.q.trim().toLowerCase(),data=fsData(s);let n=0;
  srchHint("fsQ",MODE!=="board"?modeSubjects():KEYS,fsHits,"Search formulas");
  {const fi=document.getElementById("fsIntro"),L=(MODE!=="board"?modeSubjects():KEYS).filter(k=>SUBJ[k]),F=L.filter(k=>FORMULAS[k]),K=L.filter(k=>!FORMULAS[k]);
   const Fx=F.filter(k=>FORMULAS[k].every(c=>c[2]==="facts")),Fm=F.filter(k=>!Fx.includes(k));
   if(fi)fi.textContent=(Fx.length&&Fm.length?`Every important formula and key fact, chapter by chapter, for ${andJoin(F.map(plainName))}${K.length?`, plus key facts for ${andJoin(K.map(plainName))}`:""}.`:Fx.length?`Key facts, chapter by chapter, for ${andJoin(Fx.map(plainName))}${K.length?`, plus key facts for ${andJoin(K.map(plainName))}`:""}.`:F.length&&K.length?`Every important formula, chapter by chapter, plus key facts for ${andJoin(K.map(plainName))}.`:F.length?"Every important formula, chapter by chapter.":"The key formulas and facts of every subject, one sheet each.")+" Search, star your tricky ones, or hide the answers to test yourself."}
  document.getElementById("fsChips").innerHTML=data.length>1?data.map((c,i)=>`<button class="chip2" data-fsjump="${i}">${c[0]}</button>`).join(""):"";
  const cards=data.map((c,ci)=>{const rows=c[1].map((r,ri)=>[r,`${s}|${ci}|${ri}`]).filter(([r,k])=>(!q||(c[0]+" "+r[0]+" "+r[1]).toLowerCase().includes(q))&&(!FSS.star||fstar[k]));n+=rows.length;
    return rows.length?`<div class="fcard" id="fsc-${ci}" style="--c:${C(s)}"><h3>${c[0]}<small>${rows.length} item${rows.length>1?"s":""}</small></h3>${rows.map(([r,k])=>{const ex=FORMULAS[s]?exFor(s,ci,r[0]):null;return `<div class="frow"><div class="flab">${r[0]}</div><button class="fval" data-fsreveal="1" title="${FSS.hide?"Tap to reveal":""}">${r[1]}</button><button class="star ${fstar[k]?"on":""}" data-fsstar="${k}" aria-label="${fstar[k]?"Unstar":"Star"} this formula">${fstar[k]?"★":"☆"}</button>${ex?`<button class="btn ghost small exbtn" data-fx="${k}" aria-expanded="${FXOPEN[k]?"true":"false"}">${FXOPEN[k]?"Hide example":"Show example"}</button>`:""}${ex&&FXOPEN[k]?`<div class="exbox"><b>Example:</b> ${ex}</div>`:""}</div>`}).join("")}</div>`:""}).join("");
  const box=document.getElementById("fsBox");box.className="fsgrid"+(FSS.big?" big":"")+(FSS.hide?" hidef":"");
  const list=MODE!=="board"?modeSubjects():KEYS,other=q&&!FSS.star?srchElse(list,s,k=>fsHits(k,q),k=>`data-pill="fs" data-s="${k}"`):"";
  box.innerHTML=cards?(other?`<div class="srchalso" role="status">Also found in other subjects: ${other}</div>`:"")+cards:FSS.star?`<div class="empty">${q?"None of your starred items match this search.":"No starred items yet. Tap ☆ next to a formula to save it here."}</div>`:q?srchMsg("the "+SUBJ[s].name+" sheet",FSS.q.trim(),other):`<div class="empty">Nothing here yet.</div>`;
  document.getElementById("fsCount").textContent=`${n} item${n===1?"":"s"}`;
  document.querySelector("[data-fsstaronly]").classList.toggle("active",FSS.star);
}

/* ---------- study corner ---------- */
const MOTIV=["Small steps every day beat one giant step the night before.","You don't have to study everything today. Just the next chapter.","Every question you get wrong today is one you'll get right in the exam.","Consistency is your superpower. Show up for 25 minutes.","Your future self is cheering for the work you do today.","Progress, not perfection.","One page of notes, one formula sheet, one test: that's a good day.","Feeling confused is what learning something new feels like.","Practice papers are rehearsals. The board exam is just one more performance.","Rest is part of the plan, not a break from it.","Revise what you know, then take on what you don't.","The syllabus has an end. You can finish it.","Mistakes are information. Use them.","Start with an easy task to get moving, then take on the hard one.","Compare yourself only with who you were yesterday.","Write it, say it, teach it: that's how it sticks.","A calm mind remembers more. Breathe, then begin.","Ten focused minutes are worth more than an hour of scrolling.","You've already learned a lot this year. Keep going.","Hard chapters become easy chapters with repetition.","Done is better than perfect when it comes to notes.","Tick one box today. Tick another tomorrow.","Ask for help early. Doubts shrink when you say them out loud.","Sleep fixes memories in place. Protect your sleep.","Your effort counts even on days it doesn't feel like it.","Turn your phone face down. Your goals are waiting.","Practise like it's the exam, so the exam feels like practice.","Understand the 'why' and the 'what' becomes easy.","You are more prepared than you think.","Every formula you learn today is one less worry in February."];
let motivI=null;
const todayMotiv=()=>MOTIV[(motivI??Math.floor(Date.now()/864e5))%MOTIV.length];
const MOODS={motivated:["Motivated","Great. Use the energy on your hardest topic first.",[["builder","Take a test"],["papers","Try a full paper"]]],tired:["Tired","Go light: revise a formula sheet or do a 5-minute quiz, then rest properly.",[["formulas","Formula sheets"],["quiz","Quick quiz"],["breath","2-minute brain break"]]],stressed:["Stressed","Take two minutes to breathe, then pick one small task. If stress feels heavy or won't go away, talk to a parent, teacher or friend; CBSE also runs a free counselling service for students during exams.",[["breath","Breathe with me"],["plan","Look at the plan"]]],bored:["Bored","Switch it up: unlimited practice, or race the clock on a short test.",[["bank","Unlimited practice"],["tests","Short test"]]],confused:["Confused","Look at the worked examples on the formula sheet, then try three easy practice questions on that chapter.",[["formulas","Formula sheets"],["bank","Practice questions"]]]};
let mood=null;
const TRICKS=[["phy","EM spectrum (long to short wavelength)","Radio, Micro, Infrared, Visible, Ultraviolet, X-ray, Gamma: 'Rich Men In Vegas Use X-ray Glasses'."],["phy","Fleming's left-hand rule (motor)","Thumb = Force, First finger = Field, seCond finger = Current."],["phy","Lens vs mirror formula","Lens: 1/v − 1/u (minus). Mirror: 1/v + 1/u (plus). 'Lenses subtract, mirrors add.'"],["chem","Where oxidation happens","'An Ox, Red Cat': Anode = Oxidation, Reduction = Cathode."],["chem","Oxidation and reduction","'OIL RIG': Oxidation Is Loss, Reduction Is Gain (of electrons)."],["chem","Spectrochemical series","I⁻ Br⁻ SCN⁻ Cl⁻ S²⁻ F⁻ OH⁻ C₂O₄²⁻ H₂O NCS⁻ edta NH₃ en CN⁻ CO: 'I Bet Some Clever Students Find Our Chemistry Wonderfully Nice; Even Newcomers Enjoy Chemistry Openly.'"],["chem","SN1 vs SN2","SN1 loves Tertiary (3°), SN2 loves Primary (1°): 'one likes crowds, two likes space'."],["math","Integration by parts order","ILATE: Inverse, Logarithmic, Algebraic, Trigonometric, Exponential: pick u in this order."],["math","Inverse trig ranges","sin⁻¹, tan⁻¹, cosec⁻¹ sit around zero (−π/2 to π/2); cos⁻¹, sec⁻¹, cot⁻¹ run from 0 to π."],["math","Signs of trig functions","'All Silver Tea Cups': All, Sin, Tan, Cos are positive in quadrants I, II, III, IV."],["eng","Flamingo poems","My Mother at Sixty-six, Keeping Quiet, A Thing of Beauty, A Roadside Stand, Aunt Jennifer's Tigers: 'My Kind Teacher Reads Aloud'."],["paint","Deccan sub-schools","A-B-G-H: Ahmednagar, Bijapur, Golconda, Hyderabad."],["paint","Pahari moods","Basohli Bold, Guler Gentle, Kangra Kind (soft and lyrical)."],["mus","Dhamar division","5 + 2 + 3 + 4 = 14. Khali on 8, 'right after the 2-matra gap'."],["mus","Raga times","Bhairav wakes with the sun; Bageshri and Malkauns sing to the moon."]];
/* memory tricks for Classes 9-11: each one is on a topic that is in that class's own notes */
const TRICKS_LOW={
  "9":[["sc9","Newton's first law","Objects are 'lazy': they keep resting, or keep moving steadily, until an unbalanced force makes them change. More mass means more laziness (inertia)."],["sc9","Where sound is fastest","Sound is passed on by particles, so the more tightly packed they are, the faster it goes: solids, then liquids, then gases. With no particles (vacuum) there is no sound."],["m9","Heron's formula","Half first, then subtract: s = (a + b + c)/2, then area = √[s(s − a)(s − b)(s − c)]."],["m9","Signs in the four quadrants","Go anticlockwise from the top right: I (+, +), II (−, +), III (−, −), IV (+, −). A point on an axis is in no quadrant."]],
  "10":[["sc10","Fleming's left-hand rule (motor)","Thumb = Force, First finger = Field, seCond finger = Current."],["sc10","Lens vs mirror formula","Lens: 1/v − 1/u (minus). Mirror: 1/v + 1/u (plus). 'Lenses subtract, mirrors add.'"],["sc10","Reactivity series","K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Hg, Ag, Au: 'Please Stop Calling Me A Zebra, I Like Her Call Me Smart Goat'."],["m10","Trigonometric ratios","SOH CAH TOA: Sin = Opposite/Hypotenuse, Cos = Adjacent/Hypotenuse, Tan = Opposite/Adjacent."],["m10","sin of 0°, 30°, 45°, 60°, 90°","Write √0, √1, √2, √3, √4 and divide each by 2: 0, 1/2, 1/√2, √3/2, 1. cos is the same list reversed."]],
  "11":[["phy11","SI base units","Metre, kilogram, second, ampere, kelvin, mole, candela: 'Many Kids Sit At Kitchen Making Cakes'."],["chem11","Oxidation and reduction","'OIL RIG': Oxidation Is Loss, Reduction Is Gain (of electrons)."],["math11","Signs of trig functions","'All Silver Tea Cups': All, Sin, Tan, Cos are positive in quadrants I, II, III, IV."],["bio11","Stages of prophase I","Leptotene, Zygotene, Pachytene, Diplotene, Diakinesis: 'Lazy Zebras Pick Delicious Dates'."],["acc11","Debit or credit?","'DEAD CLIC': Debit increases Expenses, Assets and Drawings; Credit increases Liabilities, Income and Capital."],["eco11","Mean, median, mode","MOde is the MOst frequent value; the MEDian is the MIDdle one. For a moderately skewed series, Mode = 3 Median − 2 Mean."],["geo11","Layers of the atmosphere","From the ground up: Troposphere, Stratosphere, Mesosphere, Thermosphere, Exosphere: 'The Smart Monkey Throws Eggs'."],["pol11","The six Fundamental Rights","E-F-E-R-C-C: Equality, Freedom, against Exploitation, freedom of Religion, Cultural and educational rights, Constitutional remedies."]]};
const cornerTricks=()=>CLS==="12"?TRICKS:(TRICKS_LOW[CLS]||[]).filter(([k])=>KEYS.includes(k)&&SUBJ[k]);
/* subject names without "(Class 11)" or "(Vocal)", joined as "A, B and C" */
const plainName=k=>SUBJ[k].name.replace(/ \([^)]*\)$/,"");
function andJoin(a){return a.length<2?(a[0]||""):a.slice(0,-1).join(", ")+" and "+a[a.length-1]}
const BOARDCLS=()=>CLS==="10"||CLS==="12";
/* page copy that depends on the class (static text in the page, so it is set again on every start) */
function classCopy(){const iw=document.getElementById("impqWhere");if(iw)iw.textContent=BOARDCLS()?"board papers":"exams";const lpp=document.getElementById("tipsLPP");if(lpp)lpp.hidden=CLS!=="12";const nb=document.getElementById("ncOldNote");if(nb)nb.hidden=CLS!=="12"}
const CHECK=["Admit card (and a spare photocopy at home)","School ID card","2–3 blue or black pens that you've tested","Pencil, eraser, sharpener and ruler","Geometry box (for Maths)","Transparent water bottle","An analogue watch, if your centre allows it (no smartwatches)","Leave early: entry closes at the time printed on the admit card","Light breakfast and a good night's sleep","Read the instructions and check your question paper code"];
let checkD=store.get("bph_check",{});
let BR={on:false,iv:null,t:0};
function renderCorner(){
  const b=badgeList2(),earned=b.filter(x=>x[3]).length,st=streak();
  document.getElementById("cornerBox").innerHTML=`
  <div class="boost"><div class="eyebrow" style="color:#c9cfe6">Today's boost</div><p class="bq">${todayMotiv()}</p><button class="btn small" style="--c:var(--hl);color:var(--hl-ink)" data-motiv="1">Another one</button></div>
  <div class="two">
   <div class="card"><h2>How are you feeling?</h2><p class="note">Pick one and get a study idea that fits.</p><div class="row">${Object.entries(MOODS).map(([k,m])=>`<button class="btn ${mood===k?"":"ghost"} small" data-mood="${k}">${m[0]}</button>`).join("")}</div>${mood?`<div class="ans" style="margin-top:12px">${MOODS[mood][1]}<div class="row" style="margin-top:10px">${MOODS[mood][2].map(([g,l])=>g==="breath"?`<button class="btn small" data-breath="1">${l}</button>`:`<button class="btn small" data-go="${g==="plan"&&CLS!=="12"?"myplan":g}">${l}</button>`).join("")}</div></div>`:""}</div>
   <div class="card"><h2>${st?st+"-day streak":"Your streak"}</h2><p class="note">Study anything on a day (tick a chapter, answer a question, use the focus timer) to keep your streak going.</p><div class="days7">${[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const k=dateKey(d),fz=!days[k]&&!!(FRZ&&FRZ.used&&FRZ.used[k]);return `<div class="dcell ${days[k]?"on":fz?"frz":""}"${fz?' title="Streak freeze used"':""}>${fz?'<i aria-hidden="true">❄️</i>':""}<span>${d.toLocaleDateString("en-IN",{weekday:"short"})}</span>${fz?'<i class="vh"> (streak freeze used)</i>':""}</div>`}).join("")}</div><p class="note frzline">${frzLine()}</p></div>
  </div>
  <div class="card"><h2>Badges <small class="note">${earned} of ${b.length} earned</small></h2><div class="badges">${b.map(([i,n,d,ok])=>`<div class="badge2 ${ok?"got":""}" title="${d}"><span class="bi" aria-hidden="true">${ok?i:"🔒"}</span><b>${n}</b><small>${d}</small></div>`).join("")}</div></div>
  <div class="card" id="breathCard"><h2>2-minute brain break</h2><p class="note">Breathe in as the circle grows, out as it shrinks. Then stand up, roll your shoulders, drink some water.</p><div class="breathwrap"><div class="breath ${BR.on?"go":""}"></div><div class="btext" id="btext">${BR.on?"Breathe in…":"Ready when you are"}</div></div><div class="row" style="justify-content:center"><button class="btn small" data-breath="1">${BR.on?"Stop":"Start"}</button></div></div>
  ${cornerTricks().length?`<div class="card"><h2>Memory tricks</h2><p class="note">Short ways to remember the tricky bits.</p><div class="tricks">${cornerTricks().map(([s,t,x])=>`<div class="trick" style="--c:${C(s)}"><span class="tag">${SUBJ[s].name}</span><b>${t}</b><p>${x}</p></div>`).join("")}</div></div>`:""}
  <div class="card"><h2>Exam-day checklist</h2><p class="note">Tick these the night before each paper.</p>${CHECK.map((c,i)=>`<label class="iq ${checkD[i]?"done":""}" for="ck-${i}"><input type="checkbox" id="ck-${i}" data-check="${i}" ${checkD[i]?"checked":""}><span>${c}</span></label>`).join("")}<div class="row" style="margin-top:10px"><button class="btn ghost small" data-checkreset="1">Clear ticks for the next paper</button></div></div>`;
}
function toggleBreath(){if(BR.on){clearInterval(BR.iv);BR.on=false;renderCorner();return}BR.on=true;BR.t=0;renderCorner();BR.iv=setInterval(()=>{BR.t++;const el=document.getElementById("btext");if(el)el.textContent=Math.floor(BR.t/4)%2?"Breathe out…":"Breathe in…";if(BR.t>=120){clearInterval(BR.iv);BR.on=false;renderCorner();const e2=document.getElementById("btext");if(e2)e2.textContent="Done. Well done!"}},1000)}

/* ---------- smart planner ---------- */
let PL={hours:store.get("bph_plhours",6),all:false},pdone=store.get("bph_pldone",{});
function buildPlan(){
  const today=new Date();today.setHours(0,0,0,0);
  const exams=KEYS.filter(s=>dates[s]).map(s=>({s,d:new Date(dates[s]+"T00:00:00")})).filter(x=>x.d>=today).sort((a,b)=>a.d-b.d);
  if(!exams.length)return null;
  const queue={};exams.forEach(({s})=>{const q=[];let g=0;SUBJ[s].units.forEach((u,ui)=>u[2].forEach((ch,ci)=>{if(u[1]!==null||s==="eng"){if(!SUBJ[s].cols.every((c,k)=>done[ck(s,ui,ci,k)]))q.push({g,ch})}g++}));queue[s]=q});
  const blocks=Math.max(2,Math.min(5,Math.round(PL.hours/2))),days=[],last=exams[exams.length-1].d;
  for(let d=new Date(today);d<=last;d.setDate(d.getDate()+1)){
    const day=new Date(d),key=dateKey(day),items=[],ex=exams.find(x=>dateKey(x.d)===key);
    if(ex){items.push({s:ex.s,text:`${SUBJ[ex.s].name} board exam today. All the best!`,exam:true});days.push({day,key,items});continue}
    const up=exams.filter(x=>x.d>day),next=up[0],dn=Math.round((next.d-day)/864e5);
    if(dn<=2){items.push({s:next.s,text:`Revise ${SUBJ[next.s].name}: formula sheet or key facts, and your Revision list`,go:"formulas"},{s:next.s,text:`Timed ${SUBJ[next.s].name} board-pattern paper`,go:"papers"});if(blocks>2)items.push({s:next.s,text:`Light recap of weak chapters in ${SUBJ[next.s].name}, then sleep early`,go:"stats"});days.push({day,key,items});continue}
    const used=new Set();
    for(let b=0;b<blocks;b++){let best=null,bw=-1;up.forEach(x=>{const dl=Math.max(1,Math.round((x.d-day)/864e5)-2),w=(queue[x.s].length+0.5)/dl*(used.has(x.s)?0.3:1);if(w>bw){bw=w;best=x.s}});
      const q=queue[best];if(q.length){const c=q.shift();items.push({s:best,text:`${SUBJ[best].name}: ${c.ch}`,sub:"Read NCERT, tick its topics, then do 10 practice questions",go:best})}else items.push({s:best,text:`${SUBJ[best].name}: a test from the test series or a full paper`,go:"builder"});used.add(best)}
    days.push({day,key,items});
  }
  return {days,exams,missing:KEYS.filter(s=>!dates[s])};
}
function renderPlanner(){
  const P=buildPlan(),box=document.getElementById("plannerBox");
  const ctrl=`<div class="card"><div class="filters" style="margin:0"><label for="plHours">Hours I can study each day<select id="plHours" data-plhours="1">${[2,3,4,5,6,7,8,9,10].map(h=>`<option value="${h}" ${PL.hours===h?"selected":""}>${h} hours</option>`).join("")}</select></label></div><p class="note" style="margin:10px 0 0">The plan is worked out from your exam dates and the chapters you haven't finished ticking. It updates by itself as you tick chapters on the subject pages. The two days before each exam are kept for revision and a full paper.</p></div>`;
  if(!P){box.innerHTML=ctrl+`<div class="empty">Add your exam dates in Exam info to get a day-by-day plan.<div class="row" style="justify-content:center;margin-top:10px"><button class="btn small" data-go="examinfo">Set exam dates</button></div></div>`;return}
  const shown=PL.all?P.days:P.days.slice(0,14),tk=dateKey(new Date());
  box.innerHTML=ctrl+(P.missing.length?`<p class="note">Not in the plan yet (no exam date): ${P.missing.map(s=>SUBJ[s].name).join(", ")}. <button class="linkbtn" data-go="examinfo">Add dates</button></p>`:"")+`<div class="plgrid">${shown.map(d=>`<div class="pday ${d.key===tk?"today":""}"><div class="pdh"><b>${d.key===tk?"Today":d.day.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})}</b>${d.key===tk?`<span class="note" style="margin:0">${d.day.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})}</span>`:""}</div>${d.items.map(it=>{const k=`${d.key}|${it.text}`,pid="pl-"+btoa(unescape(encodeURIComponent(k))).replace(/[^a-z0-9]/gi,""),body=`<span class="${pdone[k]?"strike":""}">${it.text}</span>${it.sub?`<small>${it.sub}</small>`:""}`;return `<div class="pitem ${it.exam?"exam":""}" style="--c:${C(it.s)}">${it.exam?`<div>${body}</div>`:`<input type="checkbox" id="${pid}" data-pldone="${escAttr(k)}" ${pdone[k]?"checked":""}><label for="${pid}">${body}</label>`}${it.go?`<button class="mini" data-go="${it.go}">Open</button>`:""}</div>`}).join("")}</div>`).join("")}</div>
  ${P.days.length>14?`<div class="row" style="justify-content:center"><button class="btn ghost small" data-plall="1">${PL.all?"Show the next 14 days only":`Show all ${P.days.length} days until your last exam`}</button></div>`:""}`;
}
const escAttr=t=>String(t).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");

/* ---------- seeded questions: 100+ per chapter where generators exist ---------- */
function withSeed(seed,fn){const orig=Math.random;let a=seed>>>0;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return fn()}finally{Math.random=orig}}
function hashStr(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const SEEDCACHE={},SEEDID={};
function seededFor(s,ch){const key=s+"|"+ch;if(SEEDCACHE[key])return SEEDCACHE[key];
  const gens=GEN.filter(g=>g.s===s&&g.ch===ch),out=[];if(!gens.length)return SEEDCACHE[key]=out;
  const handQ=BANK.filter(x=>x.s===s&&x.ch===ch),target=Math.max(70,110-handQ.length),seen=new Set(handQ.map(x=>x.q)),numG=gens.filter(g=>g.kind==="num"),bigG=gens.filter(g=>g.kind!=="num");
  if(!gens.some(g=>g.kind==="num")&&!gens.some(g=>g.kind!=="num"))return SEEDCACHE[key]=out;
  let t=0;while(out.length<target&&t<target*12){t++;
    const it=withSeed(hashStr(key+"|"+t),()=>{let g,mode="sa";const r=Math.random();if((r<0.16||!numG.length)&&bigG.length)g=bigG[Math.floor(Math.random()*bigG.length)];else{g=numG[Math.floor(Math.random()*numG.length)];mode=Math.random()<0.5?"mcq":"sa"}return GENLIB.make(g,1+Math.floor(Math.random()*3),mode)});
    if(seen.has(it.q))continue;seen.add(it.q);it.id=`gs~${s}~${ch}~${t}`;it.chn=CHAP[s][ch];it.seeded=true;SEEDID[it.id]=it;out.push(it)}
  return SEEDCACHE[key]=out}
const bankPool=s=>BANK.filter(x=>x.s===s).concat(...CHAP[s].map((_,i)=>seededFor(s,i)));

/* ---------- numbered full papers ---------- */
const NUMCACHE={};
const PDIFF=i=>i<=3?"1":i<=7?"mixed":"3";
function numberedPaper(kind,s,n){const key=kind+":"+s;const c=NUMCACHE[key]||(NUMCACHE[key]={papers:[],excl:new Set()});
  while(c.papers.length<n){const i=c.papers.length+1,spec={key:`${kind}:${s}:${i}`,title:`${SUBJ[s].name} ${kind==="board"?"Board-pattern Paper":"100-mark Paper"} ${i}`,s,chs:availCh(s),diff:PDIFF(i),mins:kind==="board"?BOARD_META[s][1]:180,sections:kind==="board"?P_BOARD[s]:P_100[s],seed:hashStr(key+"#"+i),excl:c.excl};
    const P=buildPaper(spec);P.sections.forEach(sec=>sec.items.forEach(it=>{c.excl.add(it.id);c.excl.add(it.q)}));c.papers.push(P)}
  return c.papers[n-1]}

/* ---------- new events ---------- */
document.addEventListener("click",e=>{
  const b=e.target.closest("button"); if(!b) return; const d=b.dataset;
  if(d.bq){const x=getItem(d.bq),j=+d.bo;bankAns[x.id]=j;logAttempt(x.s,x.chn,j===x.a);if(j!==x.a)addMistake(x.id,x);refreshQ();}
  if(d.bsol){bankOpen[d.bsol]=!bankOpen[d.bsol];refreshQ();}
  if(d.lvstart){const [s,g,tp,Lv]=d.lvstart.split("|");if(lvStart(s,+g,tp==="c"?null:+tp,+Lv))go("level");return}
  if(d.bstar){setBs(d.bstar,{bm:!bs(d.bstar).bm});refreshQ();}
  if(d.bgot){setBs(d.bgot,{st:bs(d.bgot).st==="got"?undefined:"got"});if(bs(d.bgot).st==="got"){delete mist[d.bgot];store.set("bph_mist",mist)}refreshQ();}
  if(d.brev){setBs(d.brev,{st:bs(d.brev).st==="rev"?undefined:"rev"});refreshQ();}
  if(d.bmaster){delete mist[d.bmaster];store.set("bph_mist",mist);if(GQ[d.bmaster]){delete GQ[d.bmaster];store.set("bph_gq",GQ)}else setBs(d.bmaster,{st:"got"});delete bankAns[d.bmaster];refreshQ();}
  if(d.revs){revS=d.revs;renderMistakes();}
  if(d.xall){xb.chs=null;renderBuilder();}
  if(d.xnone){xb.chs=[];renderBuilder();}
  if(d.xstart){const s=cur.builder,chs=xb.chs||availCh(s);if(chs.length)startExam(customSpec(s,chs,xb.diff,xb.fmt,xb.size),"builder");}
  if(d.xseries!==undefined){const s=cur.builder,x=seriesFor(s)[+d.xseries];startExam({key:x.key,title:`${SUBJ[s].name}: ${x.title}`,s,chs:x.chs,diff:"mixed",mins:MIN_FOR[x.size]||40,sections:x.sections||MIXED[x.size].map(([slot,n,e],i)=>[String.fromCharCode(65+i),null,slot,n,e]),target:x.sections?null:x.size},"builder");}
  if(d.xpaper){const s=d.xps,board=d.xpaper==="board";startExam({key:`${d.xpaper}:${s}`,title:`${SUBJ[s].name} ${board?"board-pattern paper":"100-mark practice paper"}`,s,chs:availCh(s),diff:xpDiff,mins:board?BOARD_META[s][1]:180,sections:board?P_BOARD[s]:P_100[s]},"papers");}
  if(d.xq!==undefined&&EX&&!EX.submitted){EX.ans[d.xq]=+d.xo;renderExam();}
  if(d.xsubmit) submitExam();
  if(d.xagain&&EX){startExam(EX.spec,EX.from,true);}
  if(d.xs!==undefined&&EX&&EX.submitted){const k=d.xs,m=+d.xm;EX.self[k]=m;const [si,qi]=k.split("-").map(Number),sec=EX.sections[si],it=sec.items[qi];if(!EX.logged[k]){logAttempt(it.s,it.chn,m*2>=sec.each);EX.logged[k]=1}if(m*2<sec.each)addMistake(it.id,it);else if(mist[it.id]){delete mist[it.id];store.set("bph_mist",mist)}saveHist();updateRevBadge();const y=scrollY;renderExam();scrollTo(0,y);}
  if(d.gpnext) newGP();
  if(d.gpo!==undefined&&GP.item&&GP.ans===undefined){GP.ans=+d.gpo;GP.done++;const ok=GP.ans===GP.item.a;if(ok)GP.right++;logAttempt(GP.item.s,GP.item.chn,ok);if(!ok){addMistake(GP.item.id,GP.item);updateRevBadge()}renderGP();}
  if(d.gpsol){GP.open=true;renderGP();}
  if(d.gpok!==undefined&&GP.item&&!GP.marked){GP.marked=true;GP.done++;const ok=d.gpok==="1";if(ok)GP.right++;logAttempt(GP.item.s,GP.item.chn,ok);if(!ok){addMistake(GP.item.id,GP.item);updateRevBadge()}renderGP();}
  if(d.flen){FT.len=+d.flen;resetFocus();}
  if(d.ftoggle) toggleFocus();
  if(d.freset) resetFocus();
  if(d.ffinish) finishFocus();
  const msg=t=>{document.getElementById("bkMsg").textContent=t};
  if(d.bkexport){if(!Object.keys(allData()).length){msg("Nothing saved in this browser yet.");return}makeCode().then(c=>{document.getElementById("bkText").value=c;bkMark();msg("Backup code created ("+c.length.toLocaleString("en-IN")+" characters). Copy it and keep it somewhere safe.")})}
  if(d.bkcopy){const t=document.getElementById("bkText");if(!t.value){msg("Create a backup code first.");return}t.select();bkMark();try{navigator.clipboard.writeText(t.value).then(()=>msg("Copied."),()=>msg("Couldn't copy automatically. The code is selected: copy it yourself."))}catch(err){msg("Couldn't copy automatically. The code is selected: copy it yourself.")}}
  if(d.bkimport){readCode(document.getElementById("bkText").value).then(o=>{if(!cleanBackup(o&&o.data?o.data:o))throw 0;msg("");bkAsk(o,"bkConfirm2")}).catch(err=>msg(err&&err.message==="old"?"This browser is too old to read the new short code. Update Chrome, or use a backup file instead.":"That code didn't work. Paste the whole backup code and try again."))}
});
document.addEventListener("change",e=>{
  const d=e.target.dataset;
  if(d.bf&&d.bf!=="q"){bf[d.bf]=e.target.value;bankLimit=40;renderBankList();}
  if(d.xch!==undefined){xb.chs=[...document.querySelectorAll("[data-xch]")].filter(x=>x.checked).map(x=>+x.dataset.xch);renderBuilder();}
  if(d.xf){xb[d.xf]=e.target.value;renderBuilder();}
  if(d.xpd){xpDiff=e.target.value;}
  if(d.gp){GP[d.gp]=e.target.value;if(GP.item)newGP();else renderGP();}
});
document.addEventListener("input",e=>{if(e.target.dataset.bf==="q"){bf.q=e.target.value;bankLimit=40;renderBankList();}});


/* ---------- friendly features: events ---------- */
function renderQuick(){const b=document.getElementById("quickBox");if(!b)return;const st=streak(),rev=revIds().length;
  let due=0;try{due=dueList().length}catch(e){}
  const tm=Object.values(slog[dateKey(new Date())]||{}).reduce((a,b)=>a+b,0);
  const todo=[],R=todayRota();
  if(due)todo.push([`Revise <b>${due}</b> question${due>1?"s":""} due today`,"Review",`data-go="due"`]);
  R.forEach(x=>todo.push(x));
  if(rev&&!due)todo.push([`<b>${rev}</b> question${rev>1?"s":""} in your Revision list`,"Open",`data-go="mistakes"`]);
  const quick=[["notes","Notes"],["ncert","NCERT"],["formulas","Formulas"],["bank","Questions"],["builder","Tests"],["papers","Papers"]];
  b.innerHTML=`<div class="card today"><div class="today-h"><h2>Today</h2><span class="note">${new Date().toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})}</span></div>
  <ul class="todo">${todo.slice(0,4).map(([t,a,at])=>`<li>${todoIc(at)}<span class="tt">${t}</span><button class="btn small" ${at}>${a}</button></li>`).join("")}</ul><p class="note rota">${rotaNote()}</p>
  <div class="today-f"><button class="sc" data-go="planner">Full plan for today</button><button class="sc" data-go="corner">${st?st+"-day streak":"Start a streak"}</button><span class="sc">Focus today <b>${fmtMin(tm)}</b></span></div>
  <p class="boost1">${todayMotiv()}</p></div>`;
  const rr=document.getElementById("recentRes");if(rr){const all=(typeof hist!=="undefined"?hist.map(h=>({t:h.title,sc:`${h.got}/${h.max}`,at:h.at})):[]).concat(typeof mkHist!=="undefined"?mkHist.map(h=>({t:h.title,sc:`${h.score}/${h.max}`,at:h.at})):[]).sort((x,y)=>y.at-x.at).slice(0,3);
    rr.innerHTML=all.length?`<div class="card"><div class="today-h"><h2>Recent tests</h2><button class="linkbtn" data-go="results">All results</button></div><ul class="reslist">${all.map(r=>`<li><span>${r.t}</span><b>${r.sc}</b></li>`).join("")}</ul></div>`:""}
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.menu){const m=document.getElementById("mmenu");m.hidden=!m.hidden;b.setAttribute("aria-expanded",String(!m.hidden));}
  if(d.fsjump!==undefined){const el=document.getElementById("fsc-"+d.fsjump);if(el)el.scrollIntoView({behavior:"smooth",block:"start"});}
  if(d.fsreveal&&FSS.hide)b.classList.toggle("shown");
  if(d.fsstar){if(fstar[d.fsstar])delete fstar[d.fsstar];else fstar[d.fsstar]=1;store.set("bph_fstar",fstar);renderFormulas();}
  if(d.fsstaronly){FSS.star=!FSS.star;renderFormulas();}
  if(d.motiv){motivI=(motivI??Math.floor(Date.now()/864e5))+1;renderCorner();renderQuick();}
  if(d.mood){mood=mood===d.mood?null:d.mood;renderCorner();}
  if(d.breath){if(!document.getElementById("corner").classList.contains("on"))go("corner");toggleBreath();setTimeout(()=>{const c=document.getElementById("breathCard");if(c)c.scrollIntoView({behavior:"smooth",block:"center"})},50);}
  if(d.checkreset){checkD={};store.set("bph_check",checkD);renderCorner();}
  if(d.sopen){const [s,g,t]=d.sopen.split("|"),v=g+"|"+t;SOPEN[s]=SOPEN[s]===v?null:v;renderSubject(s);}
  if(d.fx){FXOPEN[d.fx]=!FXOPEN[d.fx];const s=d.fx.split("|")[0];if(SUBJ[s]&&document.getElementById(s).classList.contains("on"))renderSubject(s);else renderFormulas();}
  if(d.fsgo){const [s,g]=d.fsgo.split("|");cur.fs=s;go("formulas");renderFormulas();setTimeout(()=>{const el=document.getElementById("fsc-"+g);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})},60);}
  if(d.plall){PL.all=!PL.all;renderPlanner();}
  if(d.bmore){bankLimit+=40;renderBankList();}
  if(d.xnum){const [k,s,n]=d.xnum.split("|");let P;try{P=numberedPaper(k,s,+n)}catch(err){console.error(err);alertBox("Sorry, this paper couldn't be prepared. Please try another one.");return}startExam(Object.assign({},P.spec,{paper:P,excl:undefined}),"papers");}
  if(d.pyqdone)markActive();
});
document.addEventListener("change",e=>{
  const d=e.target.dataset;
  if(d.k||d.ik)markActive();
  if(d.fsopt){FSS[d.fsopt]=e.target.checked;renderFormulas();}
  if(d.check!==undefined){if(e.target.checked)checkD[d.check]=1;else delete checkD[d.check];store.set("bph_check",checkD);e.target.closest("label").classList.toggle("done",e.target.checked);}
  if(d.tk){if(e.target.checked)topicD[d.tk]=1;else delete topicD[d.tk];store.set("bph_topics",topicD);markActive();renderSubject(d.tk.split("|")[0]);}
  if(d.plhours){PL.hours=+e.target.value;store.set("bph_plhours",PL.hours);renderPlanner();}
  if(d.pldone){if(e.target.checked)pdone[d.pldone]=1;else delete pdone[d.pldone];store.set("bph_pldone",pdone);markActive();const fid=e.target.id;renderPlanner();const f=document.getElementById(fid);if(f)f.focus();}
});
document.addEventListener("input",e=>{if(e.target.id==="fsQ"){FSS.q=e.target.value;renderFormulas();}});
document.addEventListener("click",e=>{const m=document.getElementById("mmenu");if(m&&!m.hidden&&!e.target.closest("#topnav"))closeMenu();});

/* ---------- EVENTS ---------- */
document.addEventListener("click",e=>{
  const b=e.target.closest("button"); if(!b) return; const d=b.dataset;
  if(d.go) go(d.go);
  if(d.navtog){NAVST[d.navtog]=!NAVST[d.navtog];secMark(curPage())}
  if(d.inst)instAct(d.inst);
  if(d.acctpick)acctPick(d.acctpick);
  if(d.themeToggle){const r=document.documentElement,curSk=r.dataset.skin==="future"?"future":(r.dataset.theme||"auto"),next={future:"light",light:"dark",dark:"future",auto:"future"}[curSk];if(next==="future"){r.dataset.skin="future";r.dataset.theme="dark"}else{delete r.dataset.skin;r.dataset.theme=next}store.set("bph_skin",next);document.querySelectorAll("[data-theme-toggle]").forEach(x=>{const t=x.querySelector("[data-skinlbl]")||x;t.textContent=SKINLABEL()})}
  if(d.pill){
    if(d.pill==="focus"&&FT.running) return;
    if(d.pill==="builder") xb.chs=null;
    cur[d.pill]=d.s;({pyq:renderPYQ,test:renderTest,quiz:renderQuiz,imp:renderImp,bank:renderBank,builder:renderBuilder,stats:renderStats,focus:renderFocus,fs:renderFormulas,papers:renderPapers})[d.pill]();}
  if(d.jump){if(d.jump==="builder"){cur.builder=d.s;xb.chs=null;go("builder");renderBuilder()}else if(d.jump==="papers"){cur.papers=d.s;renderPapers();go("papers")}else{cur[d.jump==="pyq"?"pyq":"test"]=d.s;renderPYQ();renderTest();go(d.jump);}}
  if(d.reset){Object.keys(done).forEach(k=>{if(k.startsWith(d.reset+"|"))delete done[k]});store.set("bph_done",done);renderSubject(d.reset);renderHome();}
  if(d.pyqopen){pyqOpen[d.pyqopen]=!pyqOpen[d.pyqopen];renderPYQ();}
  if(d.pyqdone){if(pyqDone[d.pyqdone])delete pyqDone[d.pyqdone];else pyqDone[d.pyqdone]=true;store.set("bph_pyq",pyqDone);renderPYQ();}
  if(d.start) startTest(d.start);
  if(d.tq!==undefined&&T&&!T.submitted){T.a[d.tq]=+d.to;renderTest();}
  if(d.submit) submitTest();
  if(d.retake) startTest(T.s);
  if(d.self!==undefined){T.self[d.self]=+d.m;saveBest();renderTest();}
  if(d.qi!==undefined){(quizAns[cur.quiz]=quizAns[cur.quiz]||{})[d.qi]=+d.qo;logAttempt(cur.quiz,"General",+d.qo===QUIZ[cur.quiz][d.qi][2]);renderQuiz();}
  if(d.quizreset){quizAns[cur.quiz]={};renderQuiz();}
});
document.addEventListener("change",e=>{
  const d=e.target.dataset;
  if(d.k){if(e.target.checked)done[d.k]=true;else delete done[d.k];store.set("bph_done",done);const s=d.k.split("|")[0];const y=scrollY;renderSubject(s);scrollTo(0,y);renderHome();}
  if(d.date){dates[d.date]=e.target.value;store.set("bph_dates",dates);renderHome();KEYS.forEach(renderSubject);try{renderExamInfo();pageInfo("examinfo")}catch(_){}}
  if(d.ik){if(e.target.checked)iDone[d.ik]=true;else delete iDone[d.ik];store.set("bph_impq",iDone);renderImp();}
  if(d.paper){if(e.target.checked)paperDone[d.paper]=true;else delete paperDone[d.paper];store.set("bph_papers",paperDone);}
});
document.addEventListener("input",e=>{if(e.target.dataset.tw!==undefined&&T)T.txt[e.target.dataset.tw]=e.target.value;if(e.target.dataset.xt!==undefined&&EX)EX.txt[e.target.dataset.xt]=e.target.value;});
window.addEventListener("hashchange",()=>{if(frHashCatch())return;const h=location.hash.slice(1);if(!document.querySelector(".sec.on")||document.querySelector(".sec.on").id!==h)go(h);setTimeout(()=>{try{scrollTo(0,0)}catch(e){}},0)});
window.addEventListener("load",()=>setTimeout(()=>{try{scrollTo(0,0)}catch(e){}},0));

/* ---------- SHORT NOTES + NCERT CORNER ---------- */
const NCX={};KEYS.forEach(s=>{NCX[s]={byCh:{},old:[]};((window.NCD||{})[s]||[]).forEach(e=>{if(e.ch===null)NCX[s].old.push(e);else NCX[s].byCh[e.ch]=e})});
const NCST=Object.assign({book:"new",s:"phy",ns:"phy",nq:"",open:{},ans:{}},store.get("bph_ncst",{}));NCST.open={};NCST.ans={};if(CLS!=="12")NCST.book="new";if(!KEYS.includes(NCST.s))NCST.s=KEYS[0];if(!KEYS.includes(NCST.ns))NCST.ns=KEYS[0];
const ncDone=store.get("bph_ncdone",{});
function saveNC(){store.set("bph_ncst",{book:NCST.book,s:NCST.s,ns:NCST.ns,view:NCST.view})}
function ncEsc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function parseNotes(txt,book){const out=[];let cur=null;txt.split("\n").forEach(l=>{l=l.trim();if(!l)return;if(l.startsWith("## ")){cur={h:l.slice(3),pts:[],old:/^old book only/i.test(l.slice(3))};out.push(cur)}else if(l.startsWith("- ")&&cur)cur.pts.push(l.slice(2))});return book==="new"?out.filter(x=>!x.old):out}
function ncChapters(s,book){const list=CHAP[s].map((n,i)=>({key:`${s}~${i}`,name:n,e:NCX[s].byCh[i],old:false}));if(book==="old")NCX[s].old.forEach((e,j)=>list.push({key:`${s}~o${j}`,name:e.oldName,e,old:true}));return list.filter(c=>c.e)}
function bookKind(s){const X=s&&window.XSUB&&XSUB[s];if(!s)return CLS==="12"?"12":"c";if(/11$/.test(s)||(X&&X.cls==="11"))return CLS==="12"?"11in12":"c";if(s==="sgk"||(X&&X.cls&&!/^\d+$/.test(String(X.cls))))return "exam";return CLS==="12"?"12":"c"}
function bookToggle(attr,s){if(bookKind(s)!=="12")return "";return `<div class="seg" role="group" aria-label="Which NCERT book">${[["new","New book (2023 onwards)"],["old","Old book (before 2023)"]].map(([v,l])=>`<button class="${NCST.book===v?"on":""}" ${attr}="${v}" aria-pressed="${NCST.book===v}">${l}</button>`).join("")}</div>`}
function bookNote(s){const bk=bookKind(s);if(bk==="exam")return `<p class="note" style="margin:0">These notes are written for the exam. This subject has no NCERT textbook.</p>`;if(bk==="11in12")return `<p class="note" style="margin:0">Notes follow the NCERT books for Class 11 prescribed for 2026-27.</p>`;if(CLS!=="12")return `<p class="note" style="margin:0">Notes follow the NCERT books for ${CLSNAME()} prescribed for 2026-27${CLS==="9"?" (the new books: Ganita Manjari, Exploration, Understanding Society, Kaveri, Ganga)":""}.</p>`;return NCST.book==="new"?`<p class="note" style="margin:8px 0 0">Showing the <b>rationalised NCERT books</b> that the 2026–27 board exam follows. Topics removed from the books are hidden.</p>`:`<p class="note" style="margin:8px 0 0">Showing <b>everything from the old books</b>, including chapters and topics that were removed in 2023. Items marked <span class="tag oldtag">Old book</span> are <b>not</b> in your board syllabus now; read them only for extra understanding.</p>`}

/* search across every subject: one lower-cased line per note point, built once per subject and book */
const NTIDX={};
function ntIndex(k){const key=k+"|"+NCST.book;if(!NTIDX[key]){const a=[];try{ncChapters(k,NCST.book).forEach(c=>parseNotes(c.e.notes,NCST.book).forEach(x=>x.pts.forEach(p=>a.push((p+" "+x.h+" "+c.name).toLowerCase()))))}catch(_){}NTIDX[key]=a}return NTIDX[key]}
function ntHits(k,q){return ntIndex(k).filter(t=>t.includes(q)).length}
function srchElse(list,here,count,attr){const o=list.filter(k=>k!==here&&SUBJ[k]).map(k=>[k,count(k)]).filter(x=>x[1]>0);return o.map(([k,n])=>`<button class="linkbtn" ${attr(k)}>${SUBJ[k].name} (${n})</button>`).join('<span aria-hidden="true"> · </span>')}
/* search box examples: words that really are in this class's notes or sheets (checked live, so a dead example never shows) */
const EXW={m9:"Heron,polynomial",sc9:"atom,inertia",ss9:"democracy,climate",en9:"poem",m10:"quadratic,tangent",sc10:"lens,Ohm",ss10:"nationalism,Gandhi,GDP",en10:"letter",phy11:"projectile,friction",chem11:"mole,enthalpy",math11:"binomial,limit",bio11:"photosynthesis,meiosis",eng11:"poem",acc11:"depreciation,trial balance",bst11:"partnership,MSME",eco11:"correlation,median",hist11:"Mongol,Mesopotamia",pol11:"secularism,constitution",geo11:"monsoon,plate",phy:"Gauss,Kirchhoff",chem:"Nernst,Kohlrausch",math:"Bayes,determinant",bio:"Mendel,DNA",eng:"Lost Spring",acc:"goodwill,debenture",bst:"marketing,planning",eco:"multiplier,GDP",hist:"Harappa,indigo",pol:"coalition,Cold War",geo:"migration,population",psy:"intelligence",soc:"caste",paint:"Pahari,Mughal",mus:"Bhairav,Jhaptala"};
function srchHint(id,list,count,lead){const el=document.getElementById(id);if(!el)return;const w=[];for(const k of list){if(w.length>=4)break;const c=(EXW[k]||"").split(",").find(x=>x&&!w.includes(x)&&count(k,x.toLowerCase())>0);if(c)w.push(c)}el.placeholder=w.length?lead+", e.g. "+w.join(", "):lead}
function srchMsg(where,q,other){const w=`“${ncEsc(q)}”`;return other?`<div class="empty srchx">Nothing in ${where} matches ${w}.<div class="srchin">Found in: ${other}</div></div>`:`<div class="empty">Nothing matches ${w} in any subject. Try another word.</div>`}
function renderNotes(){
  const box=document.getElementById("notesBox");if(!box)return;const s=NCST.ns,q=NCST.nq.trim().toLowerCase();
  document.getElementById("notesPills").innerHTML=KEYS.map(k=>`<button class="pill ${k===s?"on":""}" style="--c:${C(k)}" data-nsubj="${k}">${SUBJ[k].name}</button>`).join("");
  document.getElementById("notesBook").innerHTML=bookToggle("data-nbook",s)+bookNote(s)+snToggle(s)+`<div class="row tszrow" style="margin-top:10px;justify-content:flex-end"><small class="note" style="margin:0">Text size</small>${tszQuick()}</div>`;
  srchHint("ntQ",KEYS,ntHits,"Search notes");
  const chs=ncChapters(s,NCST.book);
  let shown=0;const cards=chs.map(c=>{const sni=+c.key.split("~")[1],snt=NCST.view==="simple"&&!c.old?snText(s,sni):"";if(snt){if(q&&!(c.name+" "+snt).toLowerCase().includes(q))return "";shown++;return snCard(c,s,"nt","n")}let secs=parseNotes(c.e.notes,NCST.book);if(q)secs=secs.map(x=>({h:x.h,old:x.old,pts:x.pts.filter(p=>(p+" "+x.h+" "+c.name).toLowerCase().includes(q))})).filter(x=>x.pts.length);if(!secs.length)return "";shown++;
    return `<article class="ncard" id="nt-${c.key}" style="--c:${C(s)}"><header><h2>${c.name}</h2>${c.old?`<span class="tag oldtag">Old book only</span>`:""}</header><div class="ncols">${secs.map(x=>`<section class="nsec ${x.old?"isold":""}"><h3>${x.h}${x.old?` <span class="tag oldtag">Old book</span>`:""}</h3><ul>${x.pts.map(p=>`<li>${p}</li>`).join("")}</ul></section>`).join("")}</div><div class="row" style="margin-top:10px">${ttsOK()?`<button type="button" class="btn ghost small" data-tts="1">🔊 Notes suno</button>`:""}<button class="btn ghost small" data-mm="1" aria-expanded="false">Mind map</button>${c.old?"":`<button class="btn ghost small" data-chgo="${c.key.replace("~","|")}|overview">Open chapter page</button>`}</div><div class="mmwrap"></div>${hingHTML(c)}${c.e.qs.length?`<div class="row" style="margin-top:10px"><button class="btn ghost small" data-ncgo="${c.key}">NCERT questions on this chapter</button></div>`:""}</article>`}).join("");
  document.getElementById("notesJump").innerHTML=`<label for="ntJump" class="note" style="margin:0">Jump to chapter <select id="ntJump" data-ntjump="1"><option value="">Choose…</option>${chs.map(c=>`<option value="${c.key}">${c.name}${c.old?" (old book)":""}</option>`).join("")}</select></label>`;
  const other=q?srchElse(KEYS,s,k=>ntHits(k,q),k=>`data-nsubjq="${k}"`):"";
  box.innerHTML=shown?(other?`<div class="srchalso" role="status">Also found in other subjects: ${other}</div>`:"")+cards:q?srchMsg(SUBJ[s].name+" notes",NCST.nq.trim(),other):`<div class="empty">No notes for ${SUBJ[s].name} yet.</div>`;
}

function ncExName(){return CLS==="9"?"Important questions":"Textbook exercises"}
function ncItems(c){const book=NCST.book,ex=((window.NCEX||{})[c.key.split("~")[0]]||{})[c.old?"x":c.key.split("~")[1]]||[];
  const used={},exl=c.old?[]:ex.map(r=>{const b=`${c.key}~x${r[0]}`,n=used[b]=(used[b]||0)+1;return {k:n>1?`${b}~${n}`:b,lab:(CLS==="9"?"Q":"Ex ")+r[0],q:r[1],a:r[2],old:r[3]==="old",ex:true}});
  const iq=c.e.qs.map((r,i)=>({k:`${c.key}~${i}`,lab:"",q:r[0],a:r[1],old:r[2]==="old",ex:false}));
  const f=x=>book==="old"||!x.old;return {ex:exl.filter(f),iq:iq.filter(f)}}
function ncQ(x,n){const a=!!NCST.ans[x.k];return `<div class="ncq ${ncDone[x.k]?"done":""}"><div class="qhead"><span class="tag m">${x.lab||"Q"+n}</span>${x.old?`<span class="tag oldtag">Old book</span>`:""}</div><div class="qt">${x.q}</div>${a?`<div class="ans"><b>Answer:</b> ${x.a}</div>`:""}<div class="row" style="margin-top:8px"><button class="btn small" data-ncans="${x.k}">${a?"Hide answer":"Show answer"}</button><button class="btn ghost small ${ncDone[x.k]?"active":""}" data-ncdone="${x.k}">${ncDone[x.k]?"Understood ✓":"Mark as understood"}</button></div></div>`}
function renderNcert(){
  const box=document.getElementById("ncertBox");if(!box)return;const s=NCST.s;
  document.getElementById("ncertPills").innerHTML=KEYS.map(k=>`<button class="pill ${k===s?"on":""}" style="--c:${C(k)}" data-ncsubj="${k}">${SUBJ[k].name}</button>`).join("");
  document.getElementById("ncertBook").innerHTML=bookToggle("data-ncbook",s)+bookNote(s);
  if(s==="mus"){box.innerHTML=`<div class="empty">NCERT has no Class 12 textbook for Hindustani Music, so there are no NCERT questions here. Use <button class="linkbtn" data-nsgo="mus">Short notes</button>, the Question bank and the PYQs for Music.</div>`;return}
  const chs=ncChapters(s,NCST.book).map(c=>Object.assign(c,{it:ncItems(c)})).filter(c=>c.it.ex.length+c.it.iq.length);
  if(!chs.length){box.innerHTML=`<div class="empty">${SUBJ[s].name} has no NCERT textbook, so there are no NCERT questions here. Practise it in the <button class="linkbtn" data-go="bank">Question bank</button> and revise from the <button class="linkbtn" data-nsgo="${s}">Short notes</button>.</div>`;return}
  let tot=0,dn=0,nex=0;chs.forEach(c=>c.it.ex.concat(c.it.iq).forEach(x=>{tot++;if(ncDone[x.k])dn++;if(x.ex)nex++}));
  box.innerHTML=(CLS==="9"?`<p class="note" style="margin:0">Your Class 9 NCERT books are new in 2026-27, so these are important questions on each chapter, written from its content. They are not numbered like the exercises in your book.</p>`:"")+`<div class="card" style="--c:${C(s)}"><div class="row" style="justify-content:space-between"><div><b>${dn} of ${tot}</b> questions marked as understood${nex?` <span class="note">(${nex} ${CLS==="9"?"important questions":"textbook exercise questions"} + ${tot-nex} ${CLS==="9"?"more practice questions":"extra important questions"})</span>`:""}</div><div class="row"><button class="btn ghost small" data-ncall="1">Open all chapters</button><button class="btn ghost small" data-ncnone="1">Close all</button></div></div><div class="bar" style="margin-top:8px"><i style="width:${tot?Math.round(dn*100/tot):0}%"></i></div></div>`+
  chs.map(c=>{const all=c.it.ex.concat(c.it.iq),cd=all.filter(x=>ncDone[x.k]).length,op=!!NCST.open[c.key];
    return `<div class="card ncch" id="nc-${c.key}" style="--c:${C(s)};border-left:5px solid var(--c)"><button class="nchead" data-ncopen="${c.key}" aria-expanded="${op}"><span><b>${c.name}</b>${c.old?` <span class="tag oldtag">Old book only</span>`:""}</span><span class="sc">${cd}/${all.length} understood ${op?"▲":"▼"}</span></button>${op?`<div class="nclist">${c.it.ex.length?`<div class="ih">${ncExName()} (${c.it.ex.length})</div>${c.it.ex.map((x,n)=>ncQ(x,n+1)).join("")}`:""}${c.it.iq.length?`<div class="ih">${c.it.ex.length?"More important questions":"Important NCERT questions"} (${c.it.iq.length})</div>${c.it.iq.map((x,n)=>ncQ(x,n+1)).join("")}`:""}<div class="row" style="margin-top:6px"><button class="btn ghost small" data-nsgo="${c.key}">Read the short notes</button></div></div>`:""}</div>`}).join("");
}
function ncFocus(prefix,key){setTimeout(()=>{const el=document.getElementById(prefix+key);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})},80)}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.nsubj){NCST.ns=d.nsubj;NCST.nq="";const q=document.getElementById("ntQ");if(q)q.value="";saveNC();renderNotes();}
  if(d.nsubjq){NCST.ns=d.nsubjq;saveNC();renderNotes();const p=document.getElementById("notesPills");if(p)p.scrollIntoView({behavior:"smooth",block:"nearest"});}
  if(d.ncsubj){NCST.s=d.ncsubj;saveNC();renderNcert();}
  if(d.nbook||d.ncbook){NCST.book=d.nbook||d.ncbook;saveNC();renderNotes();renderNcert();}
  if(d.ncopen){NCST.open[d.ncopen]=!NCST.open[d.ncopen];renderNcert();}
  if(d.ncall){ncChapters(NCST.s,NCST.book).forEach(c=>NCST.open[c.key]=true);renderNcert();}
  if(d.ncnone){NCST.open={};renderNcert();}
  if(d.ncans){NCST.ans[d.ncans]=!NCST.ans[d.ncans];renderNcert();}
  if(d.ncdone){if(ncDone[d.ncdone])delete ncDone[d.ncdone];else{ncDone[d.ncdone]=1;markActive()}store.set("bph_ncdone",ncDone);renderNcert();}
  if(d.ncgo){const [s]=d.ncgo.split("~");NCST.s=s;if(d.ncgo.includes("~o"))NCST.book="old";NCST.open[d.ncgo]=true;saveNC();go("ncert");renderNcert();ncFocus("nc-",d.ncgo);}
  if(d.nsgo){const [s]=d.nsgo.split("~");NCST.ns=s;NCST.nq="";const q=document.getElementById("ntQ");if(q)q.value="";saveNC();go("notes");renderNotes();if(d.nsgo.includes("~"))ncFocus("nt-",d.nsgo);}
});
document.addEventListener("change",e=>{if(e.target.dataset.ntjump&&e.target.value){ncFocus("nt-",e.target.value)}});
document.addEventListener("input",e=>{if(e.target.id==="ntQ"){NCST.nq=e.target.value;renderNotes();}});

/* ---------- stream chooser page ---------- */
const streamName=()=>STREAM&&STREAMS[STREAM.id]?STREAMS[STREAM.id].name:"Physics, Chemistry, Maths, English, Painting, Music";
let customPick=new Set(STREAM&&STREAM.id==="custom"?STREAM.keys:KEYS);
const CLASSINFO={
  "9":{t:"Class 9",tag:"Masti wali padhai",d:"Stories, games, XP and levels with the new 2026-27 NCERT books: Ganita Manjari, Exploration, Understanding Society, Kaveri and Ganga.",ic:"🎮",subs:"Maths · Science · SST · English · Hindi"},
  "10":{t:"Class 10",tag:"Board exam 2027",d:"Phase 1 from 16 Feb 2027, Phase 2 in May. Notes, formulas, board-style questions, tests and a JEE/NEET foundation challenge.",ic:"🎯",subs:"Maths · Science · SST · English · Hindi A or B"},
  "11":{t:"Class 11",tag:"All streams",d:"School exams plus an early start on JEE, NEET, NDA, CA, CUET and CLAT with Class 11 chapters.",ic:"🚀",subs:"Medical · Non-Medical · Commerce · Arts · NDA"},
  "12":{t:"Class 12",tag:"Boards + entrance",d:"Boards 2027 plus JEE, NEET, NDA, CA, CUET and CLAT: notes, NCERT, PYQs, mocks and revision.",ic:"🎓",subs:"Medical · Non-Medical · Commerce · Arts · NDA"}};
function renderClasses(){const box=document.getElementById("classBox");if(!box)return;
  const hl=document.getElementById("classHello");if(hl){const w=window.__WELCOME;hl.innerHTML=w?`<div class="hello">${w.kind==="new"?"Welcome":"Welcome back"}${w.name?`, <b>${escH(w.name)}</b>`:""}! Choose your class to continue.${CLASS?" Your current class is marked <b>Current</b>.":""}</div>`:""}
  box.innerHTML=uiLangRow()+`<div class="clsgrid">${CLASSES.map(c=>{const I=CLASSINFO[c],on=CLASS===c;return `<div class="clscard c${c} ${on?"on":""}"><div class="clstop"><span class="clsic" aria-hidden="true">${I.ic}</span><span class="clsnum">${c}</span></div><h2>${I.t}</h2><div class="clstag">${I.tag}</div><p class="note">${I.d}</p><div class="clssubs">${I.subs}</div><div class="row" style="margin-top:auto"><button class="btn" data-cls="${c}">${on?"Continue in "+I.t:"Choose "+I.t}</button>${on?`<span class="tag">Current</span>`:""}</div></div>`}).join("")}</div>${trackPickHTML()}<p class="note">Your progress is saved for every subject, so you can switch any time. The JEE and NDA sections use the same Class 11 and Class 12 chapters, so work done in one counts in the other.</p>`}
function chooseClass(c){if(!CLASSES.includes(c)&&!TRACKS.includes(c))return;store.set("bph_class",c);let nx="streams";if(TRACKS.includes(c))nx="xhome";else if(c==="9")nx="home";else if(c==="10")nx=store.get("bph_stream10",null)?"home":"streams";window.__softReload(nx)}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(b&&b.dataset.cls)chooseClass(b.dataset.cls)});
function renderStreams(){const box=document.getElementById("streamBox");if(!box)return;if(TRACK){box.innerHTML=trackSwitchHTML();return}const allK=CLASSKEYS();
  try{const ph=document.querySelector("#streams .pagehead");if(ph){ph.querySelector(".eyebrow").textContent="CBSE "+CLSNAME();if(CLS==="10"||CLS==="9"){ph.querySelector("h1").textContent="Your "+CLSNAME()+" subjects";ph.querySelector("p").textContent=CLS==="10"?"Pick your Hindi course, then open Class 10. Maths, Science, Social Science and English are always included.":"Class 9 has one set of subjects. Open it to start."}}}catch(e){}
  if(CLS==="10"||CLS==="9"){box.innerHTML=streams910();return}
  box.innerHTML=`<div class="stgrid">${["med","nonmed","nda","com","arts"].map(id=>{const S=STREAMS[id],on=STREAM&&STREAM.id===id;return `<div class="stcard ${on?"on":""}"><div class="sticon" aria-hidden="true">${icon({med:"neet",nonmed:"jee",nda:"nda",com:"com",arts:"arts"}[id])}</div><h2>${S.name}</h2><p class="note" style="margin:0 0 10px">${S.sub}</p><div class="stsubs">${S.keys.filter(k=>SUBJ[k]).map(k=>`<span class="stchip" style="--c:${C(k)}">${SUBJ[k].name}</span>`).join("")}${S.opt.filter(k=>SUBJ[k]).map(k=>`<label class="stopt" for="opt-${id}"><input type="checkbox" id="opt-${id}" data-stopt="${id}" ${on&&STREAM.opt?"checked":""}> + ${SUBJ[k].name} (optional)</label>`).join("")}</div><button class="btn" data-stream="${id}">${on?"Open "+S.name:"Choose "+S.name}</button>${on?`<span class="tag" style="margin-left:8px">Current</span>`:""}</div>`}).join("")}</div>
  <div class="card" style="margin-top:16px"><h2>My own subjects</h2><p class="note" style="margin-top:0">Studying a different mix? Tick exactly the subjects you take.</p><div class="stsubs">${allK.map(k=>`<label class="stpick" style="--c:${C(k)}" for="pk-${k}"><input type="checkbox" id="pk-${k}" data-stpick="${k}" ${customPick.has(k)?"checked":""}> ${SUBJ[k].name}</label>`).join("")}</div><button class="btn" data-stream="custom" ${customPick.size?"":"disabled"}>Open my ${customPick.size} subjects</button></div>
  <p class="note">Your progress, ticks and scores for each subject are kept when you switch streams.</p>`}
function streams910(){if(CLS==="9"){const S=STREAMS9.c9;return `<div class="stgrid"><div class="stcard on"><div class="sticon" aria-hidden="true">🎮</div><h2>${S.name}</h2><p class="note" style="margin:0 0 10px">${S.sub}</p><div class="stsubs">${S.keys.filter(k=>SUBJ[k]).map(k=>`<span class="stchip" style="--c:${C(k)}">${SUBJ[k].name}</span>`).join("")}</div><button class="btn" data-stream="c9">Open Class 9</button></div></div><div class="row" style="margin-top:14px"><button class="btn ghost small" data-go="classes">Change class</button></div>`}
  const S=STREAMS10.c10,h=STREAM&&STREAM.id==="c10"?(STREAM.hindi||"A"):"A",opt=(v,l,d)=>`<label class="hinopt" for="hin10-${v}"><input type="radio" name="hin10" id="hin10-${v}" value="${v}" ${h===v?"checked":""}><span><b>${l}</b><small>${d}</small></span></label>`;
  return `<div class="stgrid"><div class="stcard ${STREAM&&STREAM.id==="c10"?"on":""}"><div class="sticon" aria-hidden="true">🎯</div><h2>Class 10 · Board 2027</h2><p class="note" style="margin:0 0 10px">Phase 1 from 16 February 2027, Phase 2 in May. Always included:</p><div class="stsubs">${S.keys.filter(k=>SUBJ[k]).map(k=>`<span class="stchip" style="--c:${C(k)}">${SUBJ[k].name}</span>`).join("")}</div>
  <fieldset class="hinset"><legend>Hindi course</legend>${opt("A","Hindi Course A","Kshitij + Kritika (code 002)")}${opt("B","Hindi Course B","Sparsh + Sanchayan (code 085)")}${opt("none","No Hindi","I take another language")}</fieldset>
  <button class="btn" data-stream="c10">${STREAM&&STREAM.id==="c10"?"Save and open Class 10":"Open Class 10"}</button></div></div>
  <div class="row" style="margin-top:14px"><button class="btn ghost small" data-go="classes">Change class</button></div>`}
function chooseStream(id){const o={id,mode:id==="custom"?"board":undefined};if(id==="custom")o.keys=[...customPick];else if(id==="c10"){const r=document.querySelector('input[name="hin10"]:checked');o.hindi=r?r.value:"A";o.mode="board"}else if(id==="c9"){o.mode="board"}else{const c=document.getElementById("opt-"+id);o.opt=!!(c&&c.checked)}store.set(SKEY,o);window.__softReload(id==="custom"||id==="c9"||id==="c10"?"home":"modes")}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.stream)chooseStream(b.dataset.stream)});
document.addEventListener("change",e=>{const d=e.target.dataset;if(d.stpick){if(e.target.checked)customPick.add(d.stpick);else customPick.delete(d.stpick);renderStreams()}});

/* ---------- ENTRANCE EXAMS (separate from board mode) ---------- */
const YRS=[2019,2020,2021,2022,2023,2024,2025,2026];
const EXAMS={
 jee:{name:"JEE Main",c11:true,short:"Main",full:"JEE Main · Paper 1 (B.E./B.Tech)",by:"NTA",site:"https://jeemain.nta.nic.in",pool:"55,000+ (Class 11 + Class 12 Physics, Chemistry, Maths)",
  facts:[["Questions","75 (25 each: Physics, Chemistry, Maths)"],["Per subject","Section A: 20 MCQs · Section B: 5 numerical-value questions (all compulsory)"],["Marks","300 (100 per subject)"],["Marking","+4 correct, −1 wrong (also for numericals), 0 unattempted"],["Duration","3 hours"],["Sessions","Two sessions a year (January and April), many shifts in each; best score counts"]],
  papers:[{id:"full",name:"Full mock (Section A MCQ + Section B numerical)",mins:180,pos:4,neg:1,parts:[["phy","Physics A",20],["phy","Physics B (numerical)",5,"num"],["chem","Chemistry A",20],["chem","Chemistry B (numerical)",5,"num"],["math","Maths A",20],["math","Maths B (numerical)",5,"num"]]},{id:"mini",name:"Mini mock",mins:40,pos:4,neg:1,parts:[["phy","Physics",6],["phy","Physics (numerical)",2,"num"],["chem","Chemistry",6],["chem","Chemistry (numerical)",2,"num"],["math","Maths",6],["math","Maths (numerical)",2,"num"]]},{id:"phy",name:"Physics sectional",mins:60,pos:4,neg:1,parts:[["phy","Physics A",20],["phy","Physics B (numerical)",5,"num"]]},{id:"chem",name:"Chemistry sectional",mins:60,pos:4,neg:1,parts:[["chem","Chemistry A",20],["chem","Chemistry B (numerical)",5,"num"]]},{id:"math",name:"Maths sectional",mins:60,pos:4,neg:1,parts:[["math","Maths A",20],["math","Maths B (numerical)",5,"num"]]}],
  daily:[["phy","Physics",5],["chem","Chemistry",5],["math","Mathematics",5]],subs:["phy","chem","math"],
  hi:{phy:[0,1,2,3,5,6,8,9,10,11,12,13],chem:[1,2,3,4,5,6,7,8],math:[2,3,4,5,6,7,8,9,10,12]},
  past:{label:"JEE Main",url:"https://jeemain.nta.nic.in",old:"2016–2018 papers were set by CBSE; the NTA site has papers from 2019.",sessions:{2016:["April (offline/online)"],2017:["April"],2018:["April"],2019:["January","April"],2020:["January","September"],2021:["February","March","July","August"],2022:["June","July"],2023:["January","April"],2024:["January","April"],2025:["January","April"],2026:["January","April"]},note:"Each session has 8–10 shifts (two a day), each with its own paper. NTA publishes the question papers with answer keys after every session."},
  rep:{phy:[["Photoelectric effect: Einstein's equation, stopping potential",10],["de Broglie wavelength of electrons and particles",10],["Bohr model: energy levels, spectral lines",11],["Lens and mirror formula, lens maker's formula",8],["Young's double slit: fringe width",9],["Capacitors in series/parallel, energy stored",1],["Kirchhoff's laws and Wheatstone bridge",2],["Magnetic field of wire/loop, force between currents",3],["Motional EMF and self-inductance",5],["LCR resonance and power factor",6],["Binding energy and nuclear radius",12],["Semiconductor diode circuits",13]],chem:[["Nernst equation and cell EMF",1],["First-order kinetics: half-life, Arrhenius",2],["Coordination: CFT, magnetic moment, isomers",4],["d-block: KMnO₄ and K₂Cr₂O₇ reactions",3],["Colligative properties and van 't Hoff factor",0],["SN1/SN2 and named reactions of haloalkanes",5],["Aldehydes & ketones: named reactions, tests",7],["Amines: basicity order and diazonium reactions",8]],math:[["Definite integrals with properties",6],["Area under curves",7],["Differential equations: linear and variable separable",8],["Continuity and differentiability",4],["Maxima–minima and monotonicity",5],["Matrices and determinants",3],["Vectors and 3D lines: angle, shortest distance",10],["Probability: Bayes' theorem, conditional",12]]},
  cover:"About half of JEE Main comes from Class 11 (Mechanics, Thermodynamics, Waves; Mole concept, Atomic structure, Bonding, Equilibrium, GOC, Hydrocarbons; Sets, Trigonometry, Sequences, Binomial, Conic sections, P&C, Limits, Straight lines). Class 11 chapters are now included here too: mocks mix Class 11 and Class 12 questions about half and half, and Chapter practice has both.",
  tips:["Do NCERT Chemistry line by line: inorganic and organic questions come straight from it.","Accuracy beats attempts: with −1 per wrong answer, skip a question if you can't eliminate at least two options.","Maths: calculus, vectors & 3D, and matrices give the most questions — practise speed.","Take a full 3-hour mock every week and analyse every wrong answer."]},
 jeeadv:{name:"JEE Advanced",c11:true,short:"Advanced",full:"JEE Advanced (for IITs) · conducted by an IIT each year",by:"Joint Admission Board (an IIT)",site:"https://jeeadv.ac.in",pool:"Hardest level (Class 11 + 12, three question types)",
  facts:[["Who can take it","Top 2.5 lakh qualifiers of JEE Main"],["Papers","Paper 1 and Paper 2, 3 hours each, both compulsory, computer-based"],["Questions","Changes every year (2026: 48 per paper, 16 per subject)"],["Question types","Single-correct MCQ, multiple-correct MCQ (partial marking), numerical value, matching lists"],["Marking","Varies by section: typically +3/+4 for correct, partial marks for multi-correct, −1 or −2 for wrong in some sections"],["Note","The pattern is announced only on exam day — practise all types"]],
  papers:[{id:"p1",name:"Paper 1 style mock",mins:180,pos:3,neg:1,num:[4,0],multi:[4,2],hard:true,parts:[["phy","Physics: single correct",6],["phy","Physics: one or more correct",4,"multi"],["phy","Physics: numerical",6,"num"],["chem","Chemistry: single correct",6],["chem","Chemistry: one or more correct",4,"multi"],["chem","Chemistry: numerical",6,"num"],["math","Maths: single correct",6],["math","Maths: one or more correct",4,"multi"],["math","Maths: numerical",6,"num"]]},{id:"p2",name:"Paper 2 style mock",mins:180,pos:3,neg:1,num:[4,0],multi:[4,2],hard:true,parts:[["phy","Physics: single correct",6],["phy","Physics: one or more correct",4,"multi"],["phy","Physics: numerical",6,"num"],["chem","Chemistry: single correct",6],["chem","Chemistry: one or more correct",4,"multi"],["chem","Chemistry: numerical",6,"num"],["math","Maths: single correct",6],["math","Maths: one or more correct",4,"multi"],["math","Maths: numerical",6,"num"]]},{id:"mini",name:"Advanced mini",mins:45,pos:3,neg:1,num:[4,0],multi:[4,2],hard:true,parts:[["phy","Physics: single correct",2],["phy","Physics: one or more correct",2,"multi"],["phy","Physics: numerical",2,"num"],["chem","Chemistry: single correct",2],["chem","Chemistry: one or more correct",2,"multi"],["chem","Chemistry: numerical",2,"num"],["math","Maths: single correct",2],["math","Maths: one or more correct",2,"multi"],["math","Maths: numerical",2,"num"]]}],
  daily:[["phy","Physics",4],["chem","Chemistry",3],["math","Mathematics",4]],dailyHard:true,subs:["phy","chem","math"],
  hi:{phy:[0,1,2,3,5,6,8,9,10,11,12],chem:[1,2,3,4,5,6,7,8],math:[2,3,4,5,6,7,8,9,10,12]},
  past:{label:"JEE Advanced",url:"https://jeeadv.ac.in/archives/past-question-papers.html",sessions:Object.fromEntries([2016,2017,2018,...YRS].map(y=>[y,["Paper 1","Paper 2"]])),note:"The official JEE Advanced website keeps an archive of past question papers and answer keys."},
  cover:"JEE Advanced also tests Class 11 deeply (mechanics, thermodynamics, physical and organic chemistry basics, algebra and coordinate geometry). Questions are concept-heavy and multi-step. Mocks here have three types like the real paper: single correct (+3/−1), one or more correct (+4 for all correct, +1 for each correct option if no wrong one is chosen, −2 if any wrong option is chosen) and numerical answers (+4/0). The real marking scheme changes every year. Matching-list questions are not included.",
  tips:["Advanced rewards depth: solve fewer problems but understand each fully.","Multi-correct questions have partial marking: mark only options you're sure of.","Practise Paper 1 and Paper 2 back to back (6 hours) to build stamina.","Revise mistakes from JEE Main mocks — the same concepts appear in harder forms."]},
 neet:{name:"NEET UG",c11:true,short:"NEET",full:"NEET UG (MBBS, BDS, AYUSH)",by:"NTA",site:"https://neet.nta.nic.in",pool:"25,000+ (Class 11 + Class 12 Physics, Chemistry, Biology)",
  facts:[["Questions","180, all compulsory (no optional section)"],["Split","Physics 45 · Chemistry 45 · Biology 90 (Botany 45 + Zoology 45)"],["Marks","720"],["Marking","+4 correct, −1 wrong, 0 unattempted"],["Duration","3 hours"],["Mode","Pen and paper (OMR), once a year"]],
  papers:[{id:"full",name:"Full mock",mins:180,pos:4,neg:1,parts:[["phy","Physics",45],["chem","Chemistry",45],["bio","Biology",90]]},{id:"mini",name:"Mini mock",mins:45,pos:4,neg:1,parts:[["phy","Physics",10],["chem","Chemistry",10],["bio","Biology",20]]},{id:"bio",name:"Biology sectional",mins:60,pos:4,neg:1,parts:[["bio","Biology",45]]},{id:"phy",name:"Physics sectional",mins:50,pos:4,neg:1,parts:[["phy","Physics",30]]},{id:"chem",name:"Chemistry sectional",mins:40,pos:4,neg:1,parts:[["chem","Chemistry",30]]}],
  daily:[["phy","Physics",5],["chem","Chemistry",5],["bio","Biology",10]],subs:["phy","chem","bio"],
  hi:{phy:[0,1,2,3,8,9,10,11,12,13],chem:[0,1,2,3,4,5,6,7,8,9],bio:[0,1,2,3,4,5,6,7,8,9,10,11,12]},
  past:{label:"NEET",url:"https://nta.ac.in",old:"On nta.ac.in open Downloads, then Question papers. 2016–2018 papers were set by CBSE.",sessions:{2016:["NEET-I (May)","NEET-II (July)"],2017:["May"],2018:["May"],2019:["May"],2020:["September"],2021:["September"],2022:["July"],2023:["May"],2024:["May"],2025:["May"],2026:["May","Re-exam (June 21)"]},note:"NTA releases the question paper codes and answer keys after the exam on the official website."},
  rep:{phy:[["Photoelectric effect and de Broglie",10],["Semiconductor diodes and rectifiers",13],["Lens/mirror and optical instruments",8],["Electrostatics: Coulomb's law, field, capacitors",0],["Current electricity: Kirchhoff, Wheatstone",2],["Nuclear binding energy",12]],chem:[["Coordination compounds: IUPAC, isomerism, CFT",4],["Biomolecules: carbohydrates, proteins, vitamins",9],["Electrochemistry: Nernst, conductance",1],["Chemical kinetics: order, half-life",2],["Named organic reactions",7],["Amines and diazonium salts",8]],bio:[["Human reproduction and menstrual cycle",1],["Molecular basis: DNA, replication, lac operon",4],["Principles of inheritance: crosses, disorders",3],["Biotechnology tools and PCR",8],["Human health and disease: pathogens, immunity",6],["Ecosystem: pyramids, productivity",11],["Biodiversity and conservation",12],["Sexual reproduction in flowering plants",0],["Microbes in human welfare",7],["Organisms and populations: interactions",10]]},
  cover:"About half of NEET comes from Class 11 (Physics: Mechanics, Thermodynamics, Waves; Chemistry: Mole concept, Structure of atom, Bonding, Equilibrium, Hydrocarbons; Biology: Diversity, Plant & Animal physiology, Cell, Structural organisation). Class 11 chapters are now included: mocks mix Class 11 and Class 12 roughly half and half, and Chapter practice lists both.",
  tips:["Biology is 360 of 720 marks: read every NCERT line, diagram and table — NEET lifts sentences directly.","Physics: practise numericals daily; formula sheets and worked examples help.","With −1 per wrong answer, don't guess blindly; eliminate options first.","Practise OMR-style: finish in 3 hours with 10–15 minutes left to check."]},
 nda:{name:"NDA",c11:true,short:"NDA",full:"UPSC NDA & NA (Army, Navy, Air Force)",by:"UPSC",site:"https://upsc.gov.in",pool:"50,000+ (Maths ~36,900 · Science ~14,000 · English and GK)",
  facts:[["Papers","Mathematics (300) + General Ability Test, GAT (600) = 900; then SSB interview (900)"],["Maths","120 questions · 2.5 marks each · −0.83 per wrong · 2 h 30 min"],["GAT","150 questions · English 200 marks + General Knowledge 400 marks · 4 marks each · −1.33 per wrong · 2 h 30 min"],["Age","16½ to 19½ years on the cut-off date; girls can apply"],["Education","Army: Class 12 in any stream. Air Force, Navy and Naval Academy: Class 12 with Physics, Chemistry and Maths. You can apply while in Class 12."],["Exams","Twice a year: NDA (I) and NDA (II)"]],
  papers:[{id:"maths",name:"Maths paper",mins:150,pos:2.5,neg:0.83,parts:[["math","Mathematics",120]]},{id:"mathsmini",name:"Maths mini",mins:40,pos:2.5,neg:0.83,parts:[["math","Mathematics",30]]},{id:"gat",name:"GAT paper",mins:150,pos:4,neg:1.33,parts:[["ndaeng","English",50],["gk","General Knowledge",100]]},{id:"gatmini",name:"GAT mini",mins:40,pos:4,neg:1.33,parts:[["ndaeng","English",15],["gk","General Knowledge",25]]}],
  daily:[["math","Mathematics",8],["ndaeng","English",4],["gk","General Knowledge",8]],subs:["math"],
  hi:{math:[2,3,4,5,6,9,10,12]},
  past:{label:"NDA",url:"https://upsc.gov.in/examinations/previous-question-papers",sessions:Object.fromEntries([2016,2017,2018,...YRS].map(y=>[y,y===2020?["NDA I & II (held together)"]:["NDA (I)","NDA (II)"]])),note:"UPSC publishes the question papers of every NDA exam under 'Previous Question Papers' on its website."},
  rep:{math:[["Matrices and determinants",2],["Derivatives: rate, maxima–minima",5],["Definite and indefinite integrals",6],["Differential equations: order, degree, solution",8],["Vectors: dot and cross product",9],["Probability and Bayes",12],["Inverse trigonometric functions",1]]},
  cover:"NDA Maths also covers Class 11 topics (Sets, Trigonometry, Complex numbers, Sequences, P&C, Binomial, Straight lines, Conics, Statistics). Class 11 Maths chapters are included here. GAT English practice uses NDA-style questions: spotting errors, sentence improvement, vocabulary, ordering and comprehension. GAT General Knowledge practice uses Physics, Chemistry, Biology, History, Geography, Polity and static GK questions. Current events are not included — see the GK & current affairs page for official sources.",
  tips:["Maths has 120 questions in 150 minutes: about 75 seconds each — practise speed with the Maths mini test.","GAT carries 600 marks: revise NCERT Science and Social Science and follow current events.","Negative marking is one-third of the marks: guess only if you can cut two options.","Start physical fitness and SSB preparation (communication, group tasks) alongside the written exam."]},
 ca:{name:"CA Foundation",short:"CA",full:"Chartered Accountancy — CA Foundation (entry level)",by:"ICAI",site:"https://www.icai.org",pool:"Thousands (Business Maths, Reasoning, Statistics generated · Accounts, Laws, Economics MCQs)",
  facts:[["Papers","4 papers × 100 marks = 400: Paper 1 Accounting, Paper 2 Business Laws, Paper 3 Quantitative Aptitude, Paper 4 Business Economics"],["Type","Papers 1 & 2 subjective (3 hours each, no negative marking) · Papers 3 & 4 objective MCQ (2 hours each, ¼ mark negative per wrong answer)"],["Attempts","Three times a year: January, May/June and September"],["Who","Students who have appeared in or passed Class 12 (register with ICAI)"],["Pass","Check the current passing criteria on icai.org (minimum per paper and aggregate)"]],
  stages:[["1. CA Foundation","4 papers (above). Graduates with good marks can take the direct-entry route to Intermediate."],["2. CA Intermediate","6 papers in 2 groups"],["3. Practical training (articleship)","2 years under a practising CA (reduced from 3 years under the new scheme), plus self-paced online modules"],["4. CA Final","6 papers in 2 groups, then membership of ICAI"]],
  papers:[{id:"qa",name:"Paper 3 style: Quantitative Aptitude",mins:120,pos:1,neg:0.25,parts:[["math11","Business Mathematics",40],["lr","Logical Reasoning",20],["stat","Statistics",40]]},{id:"law",name:"Business Laws concept MCQs",mins:30,pos:1,neg:0,parts:[["law","Business Laws",25]]},{id:"lr",name:"Logical Reasoning practice",mins:25,pos:1,neg:0.25,parts:[["lr","Logical Reasoning",20]]},{id:"eco",name:"Business Economics practice",mins:30,pos:1,neg:0.25,parts:[["eco","Economics",20]]},{id:"acc",name:"Accounting concepts (MCQ)",mins:30,pos:1,neg:0.25,parts:[["acc","Accounting",20]]}],
  daily:[["math11","Business Maths",3],["lr","Reasoning",3],["stat","Statistics",3],["law","Business Laws",3],["eco","Economics",3]],subs:["acc","law","math11","lr","stat","eco"],hi:{},
  past:{label:"CA Foundation",url:"https://boslive.icai.org",sessions:Object.fromEntries([2022,2023,2024,2025,2026].map(y=>[y,["All attempts that year"]])),note:"ICAI publishes past question papers, suggested answers and mock test papers on its BoS Knowledge Portal."},
  cover:"Practice here: Paper 3 (Business Mathematics, Logical Reasoning, Statistics) in MCQ style with −¼ marking; Business Laws concept MCQs (the real Paper 2 is written — practise full answers from ICAI material too); Business Economics and accounting MCQs. Business Maths uses Class 11-level algebra, sequences, P&C, sets and interest questions; time value of money and calculus basics should be revised from ICAI study material.",
  tips:["Accounting and Laws are subjective: practise writing full answers with proper formats and section numbers.","Papers 3 and 4 have negative marking: attempt carefully.","Use ICAI's Revision Test Papers (RTPs) and Mock Test Papers (MTPs) — they are closest to the real exam.","Plan for one attempt cycle (January, May/June or September) and keep 2–3 revisions."]},
 cuet:{name:"CUET UG",short:"CUET",full:"Common University Entrance Test (UG) — for central and many other universities",by:"NTA",site:"https://cuet.nta.nic.in",pool:"Domain + General Test practice (Class 12 subject MCQs · English · GK · reasoning · quant)",
  facts:[["Subjects","Choose up to 5 tests: languages, domain subjects and the General Test"],["Each test","50 compulsory MCQs · 60 minutes"],["Marking","+5 correct, −1 wrong, 0 unattempted (250 marks per test)"],["Syllabus","Domain subjects follow the NCERT Class 12 syllabus"],["Mode","Computer-based test, usually in May"]],
  papers:null,daily:null,subs:null,hi:{},
  past:{label:"CUET UG",url:"https://cuet.nta.nic.in",sessions:Object.fromEntries([2022,2023,2024,2025,2026].map(y=>[y,["All subject papers"]])),note:"NTA publishes answer keys and question papers for each subject on the CUET website."},
  cover:"Domain-subject practice here uses this hub's Class 12 questions in CUET style (50 questions, 60 minutes, +5/−1). A General Test practice paper (static GK, logical reasoning, quantitative aptitude) is included; current affairs are not — see the GK & current affairs page.",
  tips:["Domain papers are NCERT-based: revise every chapter's key terms, dates and facts.","Each test is only 60 minutes for 50 questions: about a minute per question.","Choose subjects that match the courses you want; check each university's requirements.","With −1 per wrong answer, skip questions you can't narrow down."]},
 clat:{name:"CLAT",short:"CLAT",full:"Common Law Admission Test (UG) — 5-year integrated LLB at National Law Universities",by:"Consortium of NLUs",site:"https://consortiumofnlus.ac.in",pool:"All 5 sections (English, GK, Legal and Logical Reasoning, Quant)",
  facts:[["Questions","120 passage-based MCQs, 1 mark each (120 marks)"],["Duration","2 hours"],["Marking","+1 correct, −0.25 wrong, 0 unattempted"],["Sections","English Language · Current Affairs incl. GK · Legal Reasoning · Logical Reasoning · Quantitative Techniques"],["Mode","Pen and paper, held once a year (usually in December for the next year's admission)"]],
  papers:[{id:"full",name:"Full CLAT-style mock",mins:120,pos:1,neg:0.25,parts:[["eng","English Language",22],["sgk","GK (static)",28],["legal","Legal Reasoning",32],["lr","Logical Reasoning",24],["qt","Quantitative Techniques",14]]},{id:"legal",name:"Legal reasoning practice",mins:25,pos:1,neg:0.25,parts:[["legal","Legal Reasoning",15]]},{id:"lr",name:"Logical reasoning practice",mins:25,pos:1,neg:0.25,parts:[["lr","Logical Reasoning",20]]},{id:"eng",name:"English language practice",mins:30,pos:1,neg:0.25,parts:[["eng","English",30]]},{id:"qt",name:"Quantitative techniques practice",mins:20,pos:1,neg:0.25,parts:[["qt","Quantitative Techniques",15]]}],
  daily:[["eng","English",3],["sgk","GK",3],["legal","Legal",3],["lr","Logical",3],["qt","Quant",2]],subs:["legal","lr","qt","sgk"],hi:{},
  past:{label:"CLAT",url:"https://consortiumofnlus.ac.in",sessions:Object.fromEntries(YRS.map(y=>[y,["Paper"]])),note:"The Consortium of NLUs publishes previous CLAT papers and answer keys on its website."},
  cover:"All five sections have practice here: English (vocabulary and grammar), static GK, legal reasoning (principle–facts questions), logical reasoning (including critical reasoning) and quantitative techniques. The real CLAT is passage-based and about a quarter is current affairs — use the official sample papers and daily news (see GK & current affairs). The legal reasoning pool is still small (20 questions), so the full mock repeats fewer of them.",
  tips:["Read a good newspaper editorial every day: it builds reading speed for passage-based questions and covers current affairs.","Legal reasoning needs no prior law knowledge: apply the principle given in the passage strictly.","Practise full 2-hour papers to manage time across five sections.","With −0.25 per wrong answer, smart guessing after eliminating options is fine."]}
};
const MODES={med:["board","neet"],nonmed:["board","jee"],nda:["board","nda"],com:["board","ca","cuet"],arts:["board","cuet","clat"],custom:["board"],c9:["board"],c10:["board"]};
const MODE=STREAM&&STREAM.mode&&STREAM.mode!=="board"?STREAM.mode:"board";
const NEEDMODE=!!(STREAM&&!STREAM.mode&&MODES[STREAM.id]&&MODES[STREAM.id].length>1);
let EXSEL={jee:"jee"};try{EXSEL.jee=sessionStorage.getItem("bph_jeesel")||"jee"}catch(e){}
const CUREX=()=>MODE==="jee"?EXSEL.jee:MODE;
function cuetSubs(){return KEYS.filter(k=>k!=="eng"&&k!=="paint"&&k!=="mus"&&SUBJ[k])}
(function(){const E=EXAMS.cuet,ks=cuetSubs();E.papers=[...ks.map(k=>({id:k,name:`${SUBJ[k].name} (domain test)`,mins:60,pos:5,neg:1,parts:[[k,SUBJ[k].name,50]]})),{id:"eng",name:"English (language test)",mins:60,pos:5,neg:1,parts:[["eng","English",50]]}];E.papers.push({id:"gt",name:"General Test",mins:60,pos:5,neg:1,parts:[["sgk","General Knowledge",15],["lr","Reasoning",15],["qt","Quantitative aptitude",20]]});E.daily=ks.slice(0,4).map(k=>[k,SUBJ[k].name,3]).concat([["eng","English",3],["lr","Reasoning",2]]);E.subs=ks.concat(["lr","qt","sgk"])})();
const ALLCH=k=>SUBJ[k]?SUBJ[k].units.flatMap(u=>u[2]).map(n=>n.replace(/\s*\(\d+\)$/,"")):[];
function mockRows(k){if(k==="gk")return ["phy","chem","bio","hist","geo","pol","eco","sgk"].flatMap(x=>mockRows(x));
  return (BANKRAW[k]||[]).map((r,i)=>[r,i]).filter(([r,i])=>(r[1]==="mcq"||r[1]==="ar")&&!isDupQ(k+"-"+i)).map(([r,i])=>({id:k+"-"+i,s:k,ch:r[0],d:r[2],chn:ALLCH(k)[r[0]],q:r[3],o:r[1]==="ar"?arOpts(k):r[4],a:r[5],sol:r[6],src:"Hand-written"}))}
function mockGens(k,ch){const ks=k==="gk"?["bio","chem","phy","sgk"]:[k];return GEN.filter(g=>ks.includes(g.s)&&g.kind==="num"&&(ch==null||g.ch===ch))}
function mockPick(k,n,ch,opt){opt=opt||{};if(CLS==="11"&&SUBJ[k+"11"]){k=k+"11";opt=Object.assign({},opt,{c11:false,hi:null})}if(opt.c11&&ch==null&&!opt.only&&SUBJ[k+"11"]){const h=Math.ceil(n/2);return shuffle(mockPick(k,h,null,Object.assign({},opt,{only:1})).concat(mockPick(k+"11",n-h,null,Object.assign({},opt,{only:1,hi:null}))))}let rows=mockRows(k).filter(x=>ch==null||x.ch===ch);if(opt.hard)rows=rows.filter(x=>x.d>=2);
  const gens=mockGens(k,ch),out=[],seen=new Set();const W=opt.hi?(c=>opt.hi.includes(c)?3:1):null;
  rows=shuffle(rows);let ri=0,t=0;
  while(out.length<n&&t<n*12){t++;const useGen=gens.length&&(ri>=rows.length||Math.random()<(k==="bio"||k==="eng"||k==="ndaeng"||k==="gk"?0.35:0.7));
    let it;if(useGen){let g=GENLIB.pick(gens);if(W){const hg=gens.filter(x=>W(x.ch)>1);if(hg.length&&Math.random()<0.75)g=GENLIB.pick(hg)}it=GENLIB.make(g,opt.hard?3:1+Math.floor(Math.random()*3),"mcq");it.src="Generated";it.chn=ALLCH(it.s)[it.ch]}
    else if(ri<rows.length){it=rows[ri++];if(W&&W(it.ch)===1&&Math.random()<0.5)continue}else break;
    if(seen.has(it.q))continue;seen.add(it.q);out.push(it)}
  return shuffle(out)}
const SUPN={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"-"};
function parseNum(a){let t=String(a).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g,c=>SUPN[c]).replace(/−/g,"-").replace(/^₹/,"").trim();const m=t.match(/^(-?\d+(?:\.\d+)?)(?:\s*×\s*10(-?\d+))?(.*)$/);if(!m)return null;let v=+m[1];if(m[2])v*=Math.pow(10,+m[2]);let rest=m[3].trim();
  const fr=rest.match(/^\/(\d+)(.*)$/);if(fr){v/=+fr[1];rest=fr[2].trim()}if(/[√π:,()=<>±+]/.test(rest)||/^-/.test(rest)||/\d/.test(rest.replace(/[A-Za-z]\d/g,"")))return null;return {v,unit:rest}}
function mkNumOK(q,a){const x=parseFloat(String(a).replace(/−/g,"-").replace(/,/g,""));if(!isFinite(x))return false;const tol=Math.max(Math.abs(q.val)*0.02,1e-9);return Math.abs(x-q.val)<=tol}
function mkGensFor(k,ch,opt){if(CLS==="11"&&SUBJ[k+"11"]){k=k+"11";opt=Object.assign({},opt,{c11:false})}let g=mockGens(k,ch);if(opt&&opt.c11&&ch==null&&SUBJ[k+"11"]&&Math.random()<.5){const g2=mockGens(k+"11",null);if(g2.length)g=g2}return g}
function mockPickNum(k,n,ch,opt){opt=opt||{};const out=[],seen=new Set();let t=0;while(out.length<n&&t<n*40){t++;const gens=mkGensFor(k,ch,opt);if(!gens.length)break;const g=GENLIB.pick(gens),r=g.f(opt.hard?3:1+Math.floor(Math.random()*3)),pv=parseNum(r.ans);if(!pv||/×/.test(r.ans)||Math.abs(pv.v)>=1e6||(pv.v!==0&&Math.abs(pv.v)<1e-3)||seen.has(r.q))continue;pv.unit=String(r.ans).replace(/^[^A-Za-z%°]*/,"").trim();seen.add(r.q);
  out.push({id:`n~${g.s}~${g.ch}~${Date.now().toString(36)}${out.length}`,s:g.s,ch:g.ch,chn:ALLCH(g.s)[g.ch],t:"num",q:r.q,val:pv.v,unit:pv.unit,ans:r.ans,sol:r.sol,src:"Generated",d:opt.hard?3:2})}return out}
function mockPickMulti(k,n,ch,opt){opt=opt||{};const out=[];let t=0;while(out.length<n&&t<n*20){t++;const gens=mkGensFor(k,ch,opt);if(gens.length<2)break;const items=[],qs=new Set();let u=0;while(items.length<4&&u<30){u++;const g=GENLIB.pick(gens),r=g.f(opt.hard?3:2);if(qs.has(r.q)||!r.w||!r.w.some(w=>String(w)!==String(r.ans)))continue;qs.add(r.q);items.push({g,r})}if(items.length<4)continue;
  let ok=items.map(()=>Math.random()<.5);if(!ok.some(x=>x))ok[Math.floor(Math.random()*4)]=true;
  const o=items.map(({r},i)=>`${r.q} <b>→ ${ok[i]?r.ans:r.w.find(w=>String(w)!==String(r.ans))}</b>`),a=ok.map((x,i)=>x?i:-1).filter(i=>i>=0),g0=items[0].g;
  out.push({id:`m~${g0.s}~${g0.ch}~${Date.now().toString(36)}${out.length}`,s:g0.s,ch:g0.ch,chn:ALLCH(g0.s)[g0.ch],t:"multi",q:"Which of the following statements are correct? (One or more options may be correct.)",o,a,sol:items.map(({r},i)=>`<b>${L(i)}</b> ${ok[i]?"Correct":"Incorrect"} — the answer is ${r.ans}. ${r.sol}`).join("<br>"),src:"Generated",d:3})}return out}
const mkAns=a=>a!==undefined&&a!==""&&!(Array.isArray(a)&&!a.length);
function mkScore(q,a){const P=MK.spec.P,num=P.num||[MK.pos,MK.neg],mu=P.multi||[4,2];if(!mkAns(a))return {s:0,st:"u"};
  if(q.t==="num")return mkNumOK(q,a)?{s:num[0],st:"c"}:{s:-num[1],st:"w"};
  if(q.t==="multi"){if(a.some(i=>!q.a.includes(i)))return {s:-mu[1],st:"w"};if(a.length===q.a.length)return {s:mu[0],st:"c"};return {s:a.length,st:"p"}}
  return a===q.a?{s:MK.pos,st:"c"}:{s:-MK.neg,st:"w"}}
function mkMax(q){const P=MK.spec.P;return q.t==="num"?(P.num||[MK.pos])[0]:q.t==="multi"?(P.multi||[4])[0]:MK.pos}
let MK=null;const mkHist=store.get("bph_mocks",[]),dailyD=store.get("bph_daily",{});
function startMock(ex,pid,ch,opt){opt=opt||{};const E=EXAMS[ex],P=typeof pid==="string"?E.papers.find(p=>p.id===pid):pid;
  const build=()=>P.parts.map(([k,l,n,ty])=>{const o={hard:P.hard,hi:opt.predict?(E.hi[k]||null):null,c11:E.c11};return {k,l,n,ty,qs:ty==="num"?mockPickNum(k,n,ch,o):ty==="multi"?mockPickMulti(k,n,ch,o):mockPick(k,n,ch,o)}});
  const parts=opt.seed!=null?withSeed(opt.seed,build):build();
  const qs=parts.flatMap((p,pi)=>p.qs.map(q=>Object.assign({},q,{part:pi})));if(!qs.length){alertBox("No questions available for this yet.");return}
  MKSAVED={};MK={ex,pid:P.id,title:`${E.name}: ${P.name}`,pos:P.pos,neg:P.neg,mins:P.mins,parts,qs,ans:{},rev:{},seen:{0:1},cur:0,t0:Date.now(),done:false,daily:opt.daily||null,spec:{ch,opt,P},short:parts.filter(p=>p.qs.length<p.n).map(p=>`${p.l} ${p.qs.length}/${p.n}`)};
  clearInterval(startMock.iv);startMock.iv=setInterval(mkTick,1000);go("mock");renderMock();saveRunsSoon()}
function mkLeft(){return Math.max(0,MK.mins*60-Math.floor((Date.now()-MK.t0)/1000))}
function mkTick(){document.querySelectorAll(".mkmini").forEach(b=>{b.hidden=!(MK&&!MK.done);if(MK&&!MK.done){const l=mkLeft();b.textContent=`Test ${Math.floor(l/60)}:${String(l%60).padStart(2,"0")} · resume`}});if(!MK||MK.done){clearInterval(startMock.iv);return}const l=mkLeft(),el=document.getElementById("mkTime");if(el)el.textContent=`${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}`;if(l<=0)submitMock()}
const mkC=k=>C(k==="gk"?"geo":k);
function renderMock(){const box=document.getElementById("mockBox");if(!box)return;if(MK&&!MK.done)mkClock();if(!MK){box.innerHTML=`<div class="empty">No test running. Start one from <button class="linkbtn" data-go="${MODE==="board"?"builder":"xmock"}">${MODE==="board"?"Chapter & unit tests":"Mock tests"}</button>.</div>`;return}
  if(MK.done)return renderMockResult();
  const q=MK.qs[MK.cur],p=MK.parts[q.part],l=mkLeft();
  box.innerHTML=`<div class="mkbar"><b>${MK.title}</b><span class="mktime">⏱ <span id="mkTime">${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}</span></span><button class="btn small" data-mksubmit="1">Submit test</button></div>
  ${MK.short.length?`<p class="note">Question pool is still small for: ${MK.short.join(", ")} — the test has fewer questions than the real paper.</p>`:""}
  <div class="mktabs">${MK.parts.map((pp,pi)=>{const first=MK.qs.findIndex(x=>x.part===pi);return first<0?"":`<button class="pill ${q.part===pi?"on":""}" style="--c:${mkC(pp.k)}" data-mkgo="${first}">${pp.l}</button>`}).join("")}</div>
  <div class="mkwrap"><div class="card mkq" style="--c:${mkC(p.k)}"><div class="qhead"><span class="tag m">Q${MK.cur+1} of ${MK.qs.length}</span><span class="tag">${p.l}</span>${q.chn?`<span class="tag">${q.chn}</span>`:""}<span class="tag">${q.t==="num"?`Numerical · +${(MK.spec.P.num||[MK.pos,MK.neg])[0]}${(MK.spec.P.num||[MK.pos,MK.neg])[1]?" / −"+(MK.spec.P.num||[MK.pos,MK.neg])[1]:" · no negative"}`:q.t==="multi"?`One or more correct · +${(MK.spec.P.multi||[4,2])[0]} / −${(MK.spec.P.multi||[4,2])[1]}`:`+${MK.pos} / −${MK.neg}`}</span></div><div class="qt">${q.q}</div>
  ${q.t==="num"?`<label class="numans" for="mkNum">Your answer${q.unit?` (in ${q.unit})`:""}<input id="mkNum" inputmode="decimal" autocomplete="off" value="${MK.ans[MK.cur]!==undefined?String(MK.ans[MK.cur]).replace(/"/g,""):""}" placeholder="Type a number, e.g. 2.5 or 0.006"></label><p class="note" style="margin:4px 0 0">Answers within 2% are marked correct. Use decimals (e.g. 0.0006), not powers of ten.</p>`:q.t==="multi"?q.o.map((o,j)=>`<button class="opt ${(MK.ans[MK.cur]||[]).includes(j)?"sel":""}" data-mkm="${j}" aria-pressed="${(MK.ans[MK.cur]||[]).includes(j)}">${(MK.ans[MK.cur]||[]).includes(j)?"☑":"☐"} ${L(j)}. ${o}</button>`).join(""):q.o.map((o,j)=>`<button class="opt ${MK.ans[MK.cur]===j?"sel":""}" data-mko="${j}">${L(j)}. ${o}</button>`).join("")}
  <p class="qsrc">Practice question (${q.src||"Generated"}) — written for this hub in exam style, not taken from a past paper.</p>
  <div class="row" style="margin-top:8px"><button class="btn ghost small" data-mkprev="1" ${MK.cur?"":"disabled"}>Previous</button><button class="btn ghost small" data-mkclear="1">Clear</button><button class="btn ghost small" data-mkrev="1">${MK.rev[MK.cur]?"Unmark review":"Mark for review"}</button><button class="btn small" data-mknext="1">${MK.cur<MK.qs.length-1?"Save & next":"Save"}</button></div></div>
  <div class="card mkpal"><b>Question palette</b><div class="mkgrid">${MK.qs.map((x,i)=>`<button class="mkb ${mkAns(MK.ans[i])?"ans":""} ${MK.rev[i]?"rev":""} ${!MK.seen[i]?"nv":""} ${i===MK.cur?"cur":""}" data-mkgo="${i}" aria-label="Question ${i+1}">${i+1}</button>`).join("")}</div>
  <div class="mkleg"><span class="mkb ans">&nbsp;</span> Answered <span class="mkb rev">&nbsp;</span> For review <span class="mkb">&nbsp;</span> Not answered <span class="mkb nv">&nbsp;</span> Not visited</div>
  <p class="note">${MK.qs.filter((_,i)=>mkAns(MK.ans[i])).length} answered · ${MK.qs.length-MK.qs.filter((_,i)=>mkAns(MK.ans[i])).length} left</p></div></div>`}
function submitMock(){if(!MK||MK.done)return;const ne=document.getElementById("mkNum");if(ne&&MK.qs[MK.cur].t==="num"){const v=ne.value.trim();if(v)MK.ans[MK.cur]=v;else delete MK.ans[MK.cur]}mkClock();MK.done=true;MK.t1=Date.now();clearInterval(startMock.iv);document.querySelectorAll(".mkmini").forEach(b=>b.hidden=true);
  let c=0,w=0,pp2=0,tot=0;const per=MK.parts.map(()=>({c:0,w:0,u:0,p:0,m:0}));MK.res=[];MK.max=0;
  MK.qs.forEach((q,i)=>{const a=MK.ans[i],r=mkScore(q,a),pp=per[q.part];MK.res[i]=r;MK.max+=mkMax(q);tot+=r.s;pp.m+=r.s;
    if(r.st==="u")pp.u++;else if(r.st==="c"){c++;pp.c++;logAttempt(q.s,q.chn||"General",true)}else if(r.st==="p"){pp2++;pp.p++;logAttempt(q.s,q.chn||"General",true)}else{w++;pp.w++;logAttempt(q.s,q.chn||"General",false);
      if(q.t==="num"||q.t==="multi")addMistake(q.id,{id:q.id,s:q.s,ch:q.ch,chn:q.chn,t:"sa",m:2,d:q.d||2,q:q.t==="multi"?q.q+"<br>"+q.o.map((o,j)=>L(j)+". "+o).join("<br>"):q.q,o:null,a:null,sol:q.t==="multi"?`Correct options: ${q.a.map(L).join(", ")}.<br>${q.sol}`:`${q.sol} <b>Answer: ${q.ans}.</b>`,gen:true});
      else if(BYID[q.id]||q.gen)addMistake(q.id,q)}});
  MK.score=Math.round(tot*100)/100;MK.per=per;MK.c=c;MK.w=w;MK.p=pp2;
  mkHist.push({ex:MK.ex,pid:MK.pid,title:MK.title,score:MK.score,max:MK.max,c,w,n:MK.qs.length,at:Date.now()});store.set("bph_mocks",mkHist.slice(-80));try{engTest(MK.max?MK.score/MK.max:0)}catch(_){}try{saveBreak(mkBreak())}catch(_){}
  if(MK.daily){(dailyD[MK.ex]=dailyD[MK.ex]||{})[MK.daily]=[MK.score,MK.max];store.set("bph_daily",dailyD)}
  markActive();updateRevBadge();renderMock();try{scrollTo(0,0)}catch(e){}saveRunsSoon()}
function chapterAnalysis(){if(!MK||!MK.res)return "";const m={};MK.qs.forEach((q,i)=>{const k=(q.chn||"General")+"|"+q.s;const r=MK.res[i]||{st:"u"};const v=m[k]||(m[k]={n:q.chn||"General",s:q.s,c:0,w:0,u:0,p:0});v[r.st]++});const rows=Object.values(m);if(rows.length<2)return "";
  rows.forEach(x=>x.acc=x.c+x.w+x.p?Math.round((x.c+x.p*.5)*100/(x.c+x.w+x.p)):null);rows.sort((a,b)=>(a.acc==null?101:a.acc)-(b.acc==null?101:b.acc));
  return `<div class="card"><h2>Chapter-wise analysis</h2><p class="note" style="margin-top:0">Weakest chapters first. Revise the top ones before your next test.</p><div class="tablewrap" tabindex="0" role="region" aria-label="Table: scroll sideways to see all of it"><table><thead><tr><th>Chapter</th><th class="c">Right</th><th class="c">Wrong</th><th class="c">Left</th><th class="c">Accuracy</th></tr></thead><tbody>${rows.map(x=>`<tr><td>${x.n} <small class="note">· ${SUBJ[x.s]?SUBJ[x.s].name:""}</small></td><td class="c num">${x.c+x.p}</td><td class="c num">${x.w}</td><td class="c num">${x.u}</td><td class="c num">${x.acc==null?"—":x.acc+"%"}</td></tr>`).join("")}</tbody></table></div></div>`}
let MKSAVED={};
function renderMockResult(){const box=document.getElementById("mockBox"),pc=Math.round(Math.max(0,MK.score)*100/MK.max);
  box.innerHTML=`<div class="card"><div class="eyebrow">Result</div><h2>${MK.title}</h2><div class="testinfo"><div><b>${MK.score} / ${MK.max}</b><span>score (${pc}%)</span></div><div><b>${MK.c}</b><span>correct</span></div><div><b>${MK.w}</b><span>wrong</span></div>${MK.p?`<div><b>${MK.p}</b><span>partly correct</span></div>`:""}<div><b>${MK.qs.length-MK.c-MK.w-MK.p}</b><span>not attempted</span></div><div><b>${Math.round((MK.t1-MK.t0)/60000)} min</b><span>time taken</span></div></div>
  <div class="tablewrap" tabindex="0" role="region" aria-label="Table: scroll sideways to see all of it"><table><thead><tr><th>Section</th><th class="c">Correct</th><th class="c">Wrong</th><th class="c">Left</th><th class="c">Marks</th><th class="c">Accuracy</th></tr></thead><tbody>${MK.parts.map((p,i)=>{const x=MK.per[i],m=Math.round(x.m*100)/100;return `<tr><td>${p.l}</td><td class="c num">${x.c}</td><td class="c num">${x.w}</td><td class="c num">${x.u}</td><td class="c num">${m}</td><td class="c num">${x.c+x.w+x.p?Math.round(x.c*100/(x.c+x.w+x.p)):0}%</td></tr>`}).join("")}</tbody></table></div>
  <p class="note">${MK.w>MK.c/2?"Too many wrong answers are costing you marks — attempt fewer, more certain questions.":"Good control over negative marking. Now push your number of attempts."}</p>
  <div class="row">${MK.daily?"":`<button class="btn small" data-mkagain="1">New test, same type</button>`}<button class="btn ghost small" data-go="${MODE==="board"?"home":"xhome"}">Back to ${MODE==="board"?"Dashboard":(EXAMS[MK.ex].name||"")+" home"}</button><button class="btn ghost small" data-go="results">All my results</button><button class="btn ghost small" data-print="1">Print / save as PDF</button></div></div>
  ${tbCard(mkBreak())}${chapterAnalysis()}<div class="card"><h2>Answers and solutions</h2><div class="qlist">${MK.qs.map((q,i)=>{const a=MK.ans[i],r=MK.res[i]||{st:"u"},lab={u:"Not attempted",c:"Correct",w:"Wrong",p:"Partly correct"}[r.st];return `<div class="q" style="--c:${C(q.s)}"><div class="qhead"><span class="tag m">Q${i+1}</span><span class="tag">${MK.parts[q.part].l}</span>${q.chn?`<span class="tag">${q.chn}</span>`:""}<span class="tag ${r.st==="c"?"d1":r.st==="w"?"d3":r.st==="p"?"d2":""}">${lab}${r.st!=="u"?` (${r.s>0?"+":""}${Math.round(r.s*100)/100})`:""}</span><button class="star ${MKSAVED[i]?"on":""}" data-mksave="${i}" aria-label="Save this question" title="Save to Saved questions">${MKSAVED[i]?"★":"☆"}</button></div><div class="qt">${q.q}</div>${q.t==="num"?`<div class="opt ${r.st==="c"?"right":r.st==="w"?"wrong":""}">Your answer: ${mkAns(a)?String(a).replace(/</g,"&lt;"):"—"}</div><div class="ans"><b>Answer: ${q.ans}.</b> ${q.sol}</div>`:q.t==="multi"?`${q.o.map((o,j)=>`<div class="opt ${q.a.includes(j)?"right":(a||[]).includes(j)?"wrong":""}">${(a||[]).includes(j)?"☑":"☐"} ${L(j)}. ${o}</div>`).join("")}<div class="ans"><b>Correct options: ${q.a.map(L).join(", ")}.</b><br>${q.sol}</div>`:`${q.o.map((o,j)=>`<div class="opt ${j===q.a?"right":j===a?"wrong":""}">${L(j)}. ${o}</div>`).join("")}<div class="ans"><b>Answer ${L(q.a)}.</b> ${q.sol}</div>`}${r.st==="w"||r.st==="p"?mtagHTML(q):""}</div>`}).join("")}</div></div>`}
const todayKey=()=>dateKey(new Date());
function dailyStreak(ex){const d=dailyD[ex]||{};let n=0;const t=new Date();if(!d[dateKey(t)])t.setDate(t.getDate()-1);while(d[dateKey(t)]){n++;t.setDate(t.getDate()-1)}return n}
function weekNo(){const d=new Date();const j=new Date(d.getFullYear(),0,1);return d.getFullYear()+"-"+Math.ceil(((d-j)/864e5+j.getDay()+1)/7)}
const pastD=store.get("bph_pastpapers",{});
/* ---------- exam pages ---------- */
const XPAGES=[["xhome","Overview"],["xdaily","Daily practice"],["xmock","Mock tests"],["xpredict","Predicted paper"],["xtopics","Topics asked again"],["xchap","Chapter practice"],["xpast","Previous papers by year"]];
function xhead(page,title,desc){const ex=CUREX(),E=EXAMS[ex];return `<div class="pagehead"><div class="eyebrow">${E.name} preparation</div><h1>${title}</h1>${desc?`<p>${desc}</p>`:""}</div>${MODE==="jee"?`<div class="seg" role="group" aria-label="JEE Main or Advanced">${["jee","jeeadv"].map(x=>`<button class="${ex===x?"on":""}" data-exsel="${x}" aria-pressed="${ex===x}">JEE ${EXAMS[x].short}</button>`).join("")}</div>`:""}`}
function xPast(ex){const E=EXAMS[ex],pts=Object.entries(E.past.sessions),solved=pts.reduce((a,[y,ss])=>a+ss.filter(x=>pastD[`${ex}|${y}|${x}`]).length,0),tot=pts.reduce((a,[,ss])=>a+ss.length,0);return `<p class="note" style="margin-top:0">${E.past.note} <b>Paper library:</b> tap ＋ Add next to a paper and choose its PDF (or photo) once. After that tap 📄 Open to solve it inside this site with a timer, tick it solved and save your score. Files stay only on this device.</p><p class="note"><b>${solved} of ${tot}</b> papers solved · <b>${libCount(ex+"|")}</b> in your library · ${Object.keys(E.past.sessions).length} years listed</p>
   <div class="tablewrap" tabindex="0" role="region" aria-label="Table: scroll sideways to see all of it"><table><thead><tr><th>Year</th><th>Papers / sessions (tick when solved)</th></tr></thead><tbody>${pts.slice().reverse().map(([y,ss])=>`<tr><td><b>${y}</b></td><td><div class="chiprow" style="margin:0">${ss.map(s=>{const k=`${ex}|${y}|${s}`,id=`pp-${ex}-${y}-${s.replace(/\W/g,"")}`;return `<span class="ppchip"><label class="stpick" style="--c:var(--hl)" for="${id}"><input type="checkbox" id="${id}" data-pastpaper="${k}" ${pastD[k]?"checked":""}> ${s}</label>${libCtl(k,E.past.label+" "+y+" "+s)}</span>`}).join("")}</div></td></tr>`).join("")}</tbody></table></div>`}
function renderX(page){const box=document.getElementById(page);if(!box||MODE==="board")return;const ex=CUREX(),E=EXAMS[ex];
  const h=mkHist.filter(x=>x.ex===ex).slice(-6).reverse(),best=pid=>{const r=mkHist.filter(x=>x.ex===ex&&x.pid===pid);return r.length?Math.max(...r.map(x=>x.score)):null};
  const pts=Object.entries(E.past.sessions),solved=pts.reduce((a,[y,ss])=>a+ss.filter(s=>pastD[`${ex}|${y}|${s}`]).length,0),tot=pts.reduce((a,[,ss])=>a+ss.length,0);
  const dd=(dailyD[ex]||{})[todayKey()],dn=E.daily?E.daily.reduce((a,x)=>a+x[2],0):0;
  let body="";
  if(page==="xhome"){const last=h[0],offi=TRACK&&!exDates[ex]?trkNext(ex):null,dset=exDates[ex]||(offi&&(trkDays(offi.d)<0?dateKey(trkD0()):offi.d));let dl=null;if(dset){const t0=new Date();t0.setHours(0,0,0,0);dl=Math.round((new Date(dset+"T00:00:00")-t0)/864e5)}
    let due=0;try{due=dueList().length}catch(e){}
    const wk=Date.now()-7*864e5,mockWk=mkHist.some(x=>x.ex===ex&&x.at>wk&&E.papers.some(p=>p.id===x.pid));
    const todo=[[dd?`Daily practice done: <b>${dd[0]}/${dd[1]}</b>`:`Daily practice: <b>${dn} questions</b> ready`,dd?"Retake":"Start",`data-exdaily="${ex}"`]];
    if(due)todo.push([`Revise <b>${due}</b> question${due>1?"s":""} due today`,"Review",`data-go="due"`]);
    {const r=todayRota()[0];if(r)todo.push(r)}
    todo.push(mockWk?["Practise one weak chapter","Open",`data-go="xchap"`]:["Take one full mock test this week","Pick",`data-go="xmock"`]);
    const tiles=XPAGES.slice(1).filter(([id])=>id!=="xtopics"||E.rep).filter(([id])=>!(id==="xpredict"&&!E.hi||Object.keys(E.hi).length===0&&id==="xpredict"));
    const dlTxt=dl===null?`Add your exam date to start the countdown. <button class="linkbtn hs-set" data-go="examinfo">Set date</button>`:dl>=0?`days to <b>${offi?offi.n:E.name}</b> on ${new Date(dset+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}${offi?" (official date)":""}`:`Your exam date has passed. <button class="linkbtn hs-set" data-go="examinfo">Change date</button>`;
    body=homeTopHTML()+xhead(page,`${MODE==="jee"?"JEE Main & Advanced":E.name}`,"")+
    `<div class="hero hero-s"><div class="hs-main"><div class="eyebrow" style="color:#c9cfe6">Countdown</div><div class="hs-row">${dl===null?"":`<div class="big" data-count="${Math.max(0,dl)}">${Math.max(0,dl)}</div>`}<div class="lbl">${dlTxt}</div></div></div>
    <div class="hs-chips"><span class="hs-chip">${flameHTML(dailyStreak(ex))}<b>${dailyStreak(ex)}</b> day streak</span><span class="hs-chip">Last test <b>${last?last.score+"/"+last.max:"—"}</b></span><span class="hs-chip">Papers solved <b>${solved} of ${tot}</b></span></div></div>
    <div id="engBoxX">${engCardHTML()}</div>${TRACK?trackHomeHTML():""}${contHTML()}<div class="card today"><div class="today-h"><h2>Today</h2><span class="note">${new Date().toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})}</span></div><ul class="todo">${todo.map(([t,a,at])=>`<li>${todoIc(at)}<span class="tt">${t}</span><button class="btn small" ${at}>${a}</button></li>`).join("")}</ul></div>
    <div class="qgrid">${tiles.map(([id,l])=>`<button class="qt3" data-go="${id}">${icon(id)}<b>${l}</b></button>`).join("")}</div>
    ${h.length?`<div class="card"><div class="today-h"><h2>Recent tests</h2><button class="linkbtn" data-go="results">All results</button></div><ul class="reslist">${h.slice(0,3).map(r=>`<li><span>${r.title} · ${new Date(r.at).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}</span><b>${r.score}/${r.max}</b></li>`).join("")}</ul></div>`:""}
    <div class="dh-foot"><button class="sc" data-go="examinfo">${E.name}: pattern &amp; exam info</button><button class="sc" data-go="about">About this app</button></div>`}
  if(page==="xdaily")body=xhead(page,"Daily practice",`${dn} fresh questions every day, the same for the whole day. ${E.dailyHard?"Advanced level. ":""}About ${Math.round(dn*1.5)} minutes.`)+`<div class="card"><h2>${new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})}</h2><p class="note" style="margin-top:0">${E.daily.map(x=>x[1]+" "+x[2]).join(" · ")} · streak: ${dailyStreak(ex)} day${dailyStreak(ex)===1?"":"s"}</p>${dd?`<p><b>Done today:</b> ${dd[0]}/${dd[1]}. Come back tomorrow for a new set.</p><button class="btn ghost small" data-exdaily="${ex}">Retake today's set</button>`:`<button class="btn" data-exdaily="${ex}">Start today's ${dn} questions</button>`}</div>`;
  if(page==="xmock")body=xhead(page,"Mock tests","Timed, with a question palette, mark-for-review and the real negative marking. New questions every attempt.")+`<div class="card"><div class="plist">${E.papers.map(p=>{const n=p.parts.reduce((a,x)=>a+x[2],0),b=best(p.id);return `<div class="prow"><div><b>${p.name}</b><small class="note" style="display:block;margin:0">${n} questions · ${fmtMin(p.mins)} · +${p.pos}/−${p.neg} · ${p.parts.map(x=>x[1]+" "+x[2]).join(", ")}</small></div><span class="sc">${b!==null?`Best <b>${b}/${n*p.pos}</b>`:"Not attempted"}</span><button class="btn small" data-mkstart="${ex}|${p.id}">Start</button></div>`}).join("")}</div>${ex==="jee"?`<p class="note">JEE Main papers include numerical-value questions: type the number in the answer box.</p>`:""}</div>`;
  if(page==="xpredict")body=xhead(page,"Predicted papers",`Three full-length papers each week (Set A, B, C), built mostly from the chapters and concepts that have carried the most questions in past ${E.name} papers. They change every week. They are practice papers weighted by past trends — no one can know the real questions in advance.`)+predictHTML(ex);
  if(page==="xtopics")body=xhead(page,"Topics asked again and again","Concepts that appear in almost every year's paper. Practise each one with 10 fresh questions.")+(E.rep?Object.entries(E.rep).map(([k,list])=>`<div class="card"><h2 style="color:${C(k)}">${SUBJ[k]?SUBJ[k].name:k}</h2><div class="replist">${list.map(([t,ci])=>`<div class="reprow"><span>${t}</span><button class="mini" data-mkch="${ex}|${k}|${ci}">Practise 10</button></div>`).join("")}</div></div>`).join(""):`<div class="empty">Not available for this exam.</div>`);
  if(page==="xchap")body=xhead(page,"Chapter practice","10 exam-style questions from one chapter, with negative marking. ★ = chapters that carry many questions in past papers."+(E.c11&&CLS!=="11"?" Class 12 chapters first, then Class 11.":CLS==="11"?" Class 11 chapters only, because you are in Class 11.":""))+((CLS==="11"?(E.subs||[]).map(k=>SUBJ[k+"11"]?k+"11":k):(E.subs||[]).concat(E.c11?(E.subs||[]).map(k=>k+"11"):[])).filter(k=>SUBJ[k]).map(k=>`<div class="card"><h2 style="color:${C(k)}">${SUBJ[k].name}</h2><div class="chiprow">${ALLCH(k).map((c,i)=>`<button class="chip2" data-mkch="${ex}|${k}|${i}">${(E.hi[k]||[]).includes(i)?"★ ":""}${c}</button>`).join("")}</div></div>`).join("")||`<div class="empty">Chapter practice isn't available for this exam. Use Daily practice and Mock tests.</div>`);
  if(page==="xpast")body=xhead(page,"Previous papers by year","")+`<div class="card">${xPast(ex)}</div>`;
  box.innerHTML=`<div class="stack">${body}</div>`}
function renderAllX(){XPAGES.forEach(([id])=>renderX(id))}
/* ---------- choose board or exam ---------- */
const MODEINFO={board:CLS==="11"||CLS==="9"?[`Class ${CLS} school exams`,`CBSE Class ${CLS} preparation: chapter checklists, notes, NCERT, question bank, chapter tests and full practice papers.`]:[`Class ${CLS==="10"?"10":"12"} Board exam`,"CBSE board preparation: chapter checklists, notes, NCERT, question bank, chapter tests and full board papers."],neet:["NEET UG","Medical entrance: daily practice, NEET-pattern mocks, predicted paper, repeated topics and year-wise papers."],jee:["JEE Main & Advanced","Engineering entrance: daily practice, JEE-pattern mocks, predicted paper, repeated topics and year-wise papers."],nda:["NDA","Defence entrance: Maths and GAT practice, NDA-pattern mocks and year-wise papers."],ca:["CA Foundation","Chartered Accountancy: exam pattern, CA stages, practice for Paper 3 (maths) and Paper 4 (economics)."],cuet:["CUET UG","University entrance: 50-question domain tests for your subjects, +5/−1 marking, year-wise papers."],clat:["CLAT","Law entrance: pattern, sections, English and GK practice, year-wise papers."]};
function renderModes(){const box=document.getElementById("modeBox");if(!box)return;if(TRACK){box.innerHTML=trackSwitchHTML();return}const st=STREAM&&STREAMS[STREAM.id];
  if(!st){box.innerHTML=`<div class="empty">Choose a stream first. <button class="linkbtn" data-go="streams">Choose stream</button></div>`;return}
  const ms=MODES[STREAM.id]||["board"];
  box.innerHTML=`<p class="note" style="margin-top:0">${st.name} stream. Pick one — each opens its own separate section, so board and entrance preparation never mix. You can switch any time from the button at the top of the menu.</p><div class="stgrid">${ms.map(m=>{const on=STREAM.mode===m||(!STREAM.mode&&false);return `<div class="stcard ${MODE===m&&STREAM.mode?"on":""}"><div class="sticon" aria-hidden="true">${icon(m==="board"?"home":m==="jee"?"jee":m==="neet"?"neet":m==="nda"?"nda":m==="ca"?"com":m==="cuet"?"ncert":"tips")}</div><h2>${MODEINFO[m][0]}</h2><p class="note" style="margin:0 0 14px">${MODEINFO[m][1]}</p><button class="btn" data-mode="${m}">${MODE===m&&STREAM.mode?"Continue":"Open "+MODEINFO[m][0]}</button></div>`}).join("")}</div><div class="row" style="margin-top:14px"><button class="btn ghost small" data-go="streams">Change stream</button></div>`}
function chooseMode(m){const o=Object.assign({},STREAM,{mode:m});store.set(SKEY,o);window.__softReload(m==="board"?"home":"xhome")}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.mode)chooseMode(d.mode);
  if(d.exsel){EXSEL.jee=d.exsel;try{sessionStorage.setItem("bph_jeesel",d.exsel)}catch(err){}renderAllX();try{renderExamInfo();const a=document.querySelector(".sec.on");if(a)pageInfo(a.id)}catch(_){}}
  if(d.exdaily){const ex=d.exdaily,E=EXAMS[ex];startMock(ex,{id:"daily",name:"Daily practice "+new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short"}),mins:Math.round(E.daily.reduce((a,x)=>a+x[2],0)*1.5),pos:E.papers[0].pos,neg:E.papers[0].neg,hard:!!E.dailyHard,parts:E.daily},null,{seed:hashStr(ex+todayKey()),daily:todayKey()})}
  if(d.expredict){const [ex,set]=d.expredict.split("|"),S=set||"A",P=EXAMS[ex].papers[0];preMock(ex,Object.assign({},P,{id:"predict"+S,name:"Predicted paper Set "+S+" (week "+weekNo().split("-")[1]+")",hard:S==="C"?true:P.hard}),null,{seed:hashStr(ex+"predict"+S+weekNo()),predict:S!=="B"})}
  if(d.mkstart){const [ex,pid]=d.mkstart.split("|"),PP=EXAMS[ex].papers.find(p=>p.id===pid);if(PP)preMock(ex,PP,undefined,undefined,pid);else startMock(ex,pid)}
  if(d.mkch){const [ex,k,i]=d.mkch.split("|"),pp=EXAMS[ex].papers[0];startMock(ex,{id:"ch:"+k+":"+i,name:`${SUBJ[k].name} · ${ALLCH(k)[+i]}`,mins:15,pos:pp.pos,neg:pp.neg,hard:pp.hard,parts:[[k,SUBJ[k].name,10]]},+i)}
  if(!MK)return;
  if(d.mksave!==undefined&&MK.done){const i=+d.mksave,q=MK.qs[i],id="sv~"+q.id;if(!MKSAVED[i]){const it=q.t==="num"||q.t==="multi"?{id,s:q.s,ch:q.ch,chn:q.chn||"General",t:"sa",m:2,d:q.d||2,q:q.t==="multi"?q.q+"<br>"+q.o.map((o,j)=>L(j)+". "+o).join("<br>"):q.q,o:null,a:null,sol:q.t==="multi"?`Correct options: ${q.a.map(L).join(", ")}.<br>${q.sol}`:`${q.sol} <b>Answer: ${q.ans}.</b>`,gen:true,seeded:true}:{id,s:q.s,ch:q.ch,chn:q.chn||"General",t:"mcq",m:1,d:q.d||2,q:q.q,o:q.o,a:q.a,sol:q.sol,gen:true,seeded:true};GQ[id]=it;saveGQ();setBs(id,{bm:true});MKSAVED[i]=1}else{setBs(id,{bm:false});MKSAVED[i]=0}b.classList.toggle("on",!!MKSAVED[i]);b.textContent=MKSAVED[i]?"★":"☆";return}
  if(d.mkm!==undefined&&!MK.done){const j=+d.mkm,cur=(MK.ans[MK.cur]||[]).slice(),k=cur.indexOf(j);if(k>=0)cur.splice(k,1);else cur.push(j);cur.sort();MK.ans[MK.cur]=cur;renderMock()}
  if(!MK.done&&(d.mknext||d.mkprev||d.mkgo!==undefined||d.mkrev)){const ne=document.getElementById("mkNum");if(ne&&MK.qs[MK.cur].t==="num"){const v=ne.value.trim();if(v)MK.ans[MK.cur]=v;else delete MK.ans[MK.cur]}}
  if(d.mko!==undefined&&!MK.done){MK.ans[MK.cur]=+d.mko;renderMock()}
  if(d.mkclear){delete MK.ans[MK.cur];renderMock()}
  if(d.mkrev){MK.rev[MK.cur]=!MK.rev[MK.cur];renderMock()}
  if(d.mknext){if(MK.cur<MK.qs.length-1){MK.cur++;MK.seen[MK.cur]=1}renderMock()}
  if(d.mkprev&&MK.cur){MK.cur--;renderMock()}
  if(d.mkgo!==undefined&&!MK.done){MK.cur=+d.mkgo;MK.seen[MK.cur]=1;renderMock()}
  if(d.mksubmit){const ne=document.getElementById("mkNum");if(ne&&MK.qs[MK.cur].t==="num"){const v=ne.value.trim();if(v)MK.ans[MK.cur]=v;else delete MK.ans[MK.cur]}const left=MK.qs.filter((_,i)=>!mkAns(MK.ans[i])).length;if(left&&!b.dataset.sure){b.dataset.sure=1;b.textContent=`${left} unanswered — tap again to submit`;return}submitMock()}
  if(d.mkagain){startMock(MK.ex,MK.spec.P,MK.spec.ch,{predict:MK.spec.opt.predict})}
  if(d.mknumsave){}
});
document.addEventListener("change",e=>{const d=e.target.dataset;if(d.pastpaper){if(e.target.checked)pastD[d.pastpaper]=1;else delete pastD[d.pastpaper];store.set("bph_pastpapers",pastD);markActive();renderAllX()}});

/* ---------- extra pages: flashcards, saved questions, weak chapters, GK & current affairs ---------- */
EXAMS.brd={name:"Practice",papers:[{id:"x",name:"Practice",mins:15,pos:1,neg:0,parts:[]}],hi:{},daily:[]};
function modeSubjects(){if(MODE==="board"||TRACK)return KEYS.filter(k=>SUBJ[k]);const E=EXAMS[CUREX()],set=[];const add=k=>{if(k==="gk")k="sgk";if(CLS==="11"&&SUBJ[k+"11"])k=k+"11";if(SUBJ[k]&&!set.includes(k))set.push(k)};(E.subs||[]).forEach(add);(E.papers||[]).forEach(p=>p.parts.forEach(x=>add(x[0])));if(E.c11)set.slice().forEach(k=>add(k+"11"));if(MODE==="jee"){["phy","chem","math"].forEach(k=>{add(k);add(k+"11")})}return set}
/* flashcards */
let flashD=store.get("bph_flash",{}),FL={s:null,deck:[],i:0,flip:false,done:0};
function flashDeck(s){return fsData(s).flatMap((c,ci)=>c[1].map((r,ri)=>({k:`${s}|${ci}|${ri}`,t:c[0],f:r[0],b:r[1]})))}
function startFlash(s){const d=flashDeck(s);FL={s,deck:shuffle(d).sort((a,b)=>(flashD[a.k]||0)-(flashD[b.k]||0)),i:0,flip:false,done:0};renderFlash()}
function renderFlash(){const box=document.getElementById("flashBox");if(!box)return;const subs=modeSubjects();if(!FL.s||!subs.includes(FL.s))FL.s=subs[0];if(!FL.deck.length||FL.deck[0].k.split("|")[0]!==FL.s){const d=flashDeck(FL.s);FL.deck=shuffle(d).sort((a,b)=>(flashD[a.k]||0)-(flashD[b.k]||0));FL.i=0;FL.flip=false}
  const all=flashDeck(FL.s),mast=all.filter(x=>(flashD[x.k]||0)>=3).length,c=FL.deck[FL.i];
  box.innerHTML=`<div class="card"><div class="pills">${subs.map(k=>`<button class="pill ${k===FL.s?"on":""}" style="--c:${C(k)}" data-flsub="${k}">${SUBJ[k].name}</button>`).join("")}</div>
  <div class="row" style="margin-top:10px;justify-content:space-between"><span class="note" style="margin:0">${all.length} cards · <b>${mast}</b> mastered (remembered 3 times in a row)</span><button class="btn ghost small" data-flreset="1">Start this deck again</button></div><div class="bar" style="--c:${C(FL.s)};margin-top:6px"><i style="width:${all.length?Math.round(mast*100/all.length):0}%"></i></div></div>
  ${c?`<div class="flash ${FL.flip?"flipped":""}" style="--c:${C(FL.s)}"><button class="flcard" data-flflip="1"><span class="vh">Flip card: </span><span class="tag">${c.t}</span><span class="flfront">${c.f}</span>${FL.flip?`<span class="flback">${c.b}</span>`:`<span class="note">Think of the answer, then tap to flip</span>`}</button>
   <div class="row" style="justify-content:center;margin-top:12px">${FL.flip?`<button class="btn ghost" data-flno="1">Phir dikhao ✗</button><button class="btn" data-flyes="1">Yaad tha ✓</button>`:`<button class="btn" data-flflip="1">Show answer</button>`}</div><p class="note" style="text-align:center">Card ${FL.i+1} of ${FL.deck.length} · cards you forget come back sooner</p></div>`:`<div class="empty">Deck finished for now — ${FL.done} cards reviewed. <button class="linkbtn" data-flreset="1">Go again</button></div>`}`}
/* saved questions + doubts */
let qnotes=store.get("bph_qnotes",{}),doubts=store.get("bph_doubts",[]),SVS="all";
function renderSaved(){const box=document.getElementById("savedBox");if(!box)return;const ids=Object.keys(bst).filter(id=>bst[id]&&bst[id].bm),items=ids.map(id=>{try{return getItem(id)}catch(e){return null}}).filter(Boolean),subs=[...new Set(items.map(x=>x.s))].filter(k=>SUBJ[k]);
  const list=items.filter(x=>SVS==="all"||x.s===SVS);
  box.innerHTML=`<div class="card"><h2>My doubts</h2><p class="note" style="margin-top:0">Write down anything you didn't understand. Tap <b>Find answer</b> to search the app's notes, or ask a teacher or friend. Tick it when it's clear.</p><div class="row"><input id="dbtIn" type="text" placeholder="e.g. Why is the C–X bond in haloarenes stronger?" style="flex:1;min-width:200px" aria-label="New doubt"><button class="btn small" data-dbtadd="1">Add doubt</button></div>
   ${doubts.length?`<ul class="dbtlist">${doubts.map((x,i)=>`<li class="${x.ok?"done":""}"><label for="dbt-${i}"><input type="checkbox" id="dbt-${i}" data-dbtok="${i}" ${x.ok?"checked":""}> <span>${x.t.replace(/</g,"&lt;")}</span></label><small class="note">${new Date(x.at).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}</small><button class="mini" data-dfq="${escH(x.t)}">Find answer</button><button class="mini" data-dbtdel="${i}" aria-label="Delete doubt">Delete</button></li>`).join("")}</ul>`:""}</div>
  <div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Saved questions (${items.length})</h2><button class="btn ghost small" data-print="1">Print / save as PDF</button></div><p class="note">Tap ☆ on any question in the Question bank or in a test result to save it here. Add your own note to each one.</p>
   ${subs.length>1?`<div class="pills">${[["all","All"],...subs.map(k=>[k,SUBJ[k].name])].map(([k,n])=>`<button class="pill ${SVS===k?"on":""}" style="--c:${k==="all"?"var(--ink)":C(k)}" data-svs="${k}">${n}</button>`).join("")}</div>`:""}
   <div class="qlist">${list.length?list.map(x=>qCard(x,"saved")+`<label class="qnote" for="qn-${x.id.replace(/\W/g,"")}">My note<textarea id="qn-${x.id.replace(/\W/g,"")}" data-qnote="${x.id}" rows="2" placeholder="Write a hint, the mistake you made, or a doubt">${(qnotes[x.id]||"").replace(/</g,"&lt;")}</textarea></label>`).join(""):`<div class="empty">No saved questions yet.</div>`}</div></div>`}
/* weak chapter report */
function renderWeak(){const box=document.getElementById("weakBox");if(!box)return;const subs=modeSubjects(),rows=Object.entries(att).map(([k,v])=>{const [s,n]=k.split("|");return {s,n,c:v[0],t:v[1],acc:Math.round(v[0]*100/v[1])}}).filter(x=>subs.includes(x.s)&&x.n!=="General");
  const weak=rows.filter(x=>x.t>=3&&x.acc<70).sort((a,b)=>a.acc-b.acc),strong=rows.filter(x=>x.t>=5&&x.acc>=85).sort((a,b)=>b.acc-a.acc),ex=MODE==="board"?"brd":CUREX();
  const bySub=subs.map(k=>{const r=rows.filter(x=>x.s===k),c=r.reduce((a,x)=>a+x.c,0),t=r.reduce((a,x)=>a+x.t,0),tot=ALLCH(k).length,tried=new Set(r.map(x=>x.n)).size;return {k,c,t,acc:t?Math.round(c*100/t):null,tot,tried}});
  const pbtn=x=>{const i=ALLCH(x.s).indexOf(x.n);return i<0?"":`<button class="mini" data-weakgo="${ex}|${x.s}|${i}">Practise 10</button>`};
  box.innerHTML=`<div class="card"><h2>Subject summary</h2><p class="note" style="margin-top:0">Worked out automatically from every question you answer in tests, practice and the question bank.</p><div class="tablewrap" tabindex="0" role="region" aria-label="Table: scroll sideways to see all of it"><table><thead><tr><th>Subject</th><th class="c">Answered</th><th class="c">Accuracy</th><th class="c">Chapters tried</th></tr></thead><tbody>${bySub.map(b=>`<tr><td><b style="color:${C(b.k)}">${SUBJ[b.k].name}</b></td><td class="c num">${b.t}</td><td class="c num">${b.acc===null?"—":b.acc+"%"}</td><td class="c num">${b.tried}/${b.tot}</td></tr>`).join("")}</tbody></table></div></div>
  <div class="card"><h2>Weak chapters — practise these first</h2>${weak.length?`<div class="replist">${weak.slice(0,15).map(x=>`<div class="acc" style="--k:${x.acc>=50?"var(--warn)":"var(--bad)"}"><span><b>${x.n}</b><br><small class="note">${SUBJ[x.s].name} · ${x.c}/${x.t} correct</small></span><div class="bar"><i style="width:${x.acc}%"></i></div><span class="r">${x.acc}%</span>${pbtn(x)}</div>`).join("")}</div>`:`<div class="empty">No weak chapters yet. A chapter shows here once you've answered at least 3 questions from it with less than 70% correct.</div>`}</div>
  ${strong.length?`<div class="card"><h2>Strong chapters</h2><p class="note" style="margin-top:0">85% or more correct. Revise these only lightly.</p><div class="chiprow">${strong.slice(0,20).map(x=>`<span class="chip2" style="cursor:default">${x.n} · ${x.acc}%</span>`).join("")}</div></div>`:""}
  <div class="card"><h2>Not practised yet</h2><div class="chiprow">${subs.flatMap(k=>ALLCH(k).filter(n=>!rows.some(x=>x.s===k&&x.n===n)).slice(0,8).map(n=>({s:k,n}))).slice(0,30).map(x=>`<button class="chip2" data-weakgo="${ex}|${x.s}|${ALLCH(x.s).indexOf(x.n)}">${SUBJ[x.s].name.replace(/ \(Class 11\)/," 11")}: ${x.n}</button>`).join("")||`<span class="note">You've tried every chapter. Great work!</span>`}</div></div>`}
/* GK & current affairs */
let caD=store.get("bph_ca",{});
function caStreak(){let n=0;const t=new Date();if(!caD[dateKey(t)])t.setDate(t.getDate()-1);while(caD[dateKey(t)]){n++;t.setDate(t.getDate()-1)}return n}
function renderGK(){const box=document.getElementById("gkBox");if(!box)return;const ex=MODE==="board"?"brd":CUREX(),tk=dateKey(new Date());
  const SRC=[["PIB — Press Information Bureau","https://pib.gov.in","Official government announcements, schemes and decisions"],["DD News","https://ddnews.gov.in","Public broadcaster news"],["All India Radio News","https://newsonair.gov.in","Short daily bulletins"],["India Year Book (Publications Division)","https://publicationsdivision.nic.in","Yearly reference on India"],["Your exam's official site","${EX_SITE}","Notices, syllabus and sample papers"]];
  const site=(EXAMS[ex]&&EXAMS[ex].site)||"https://cbse.gov.in";
  box.innerHTML=`<div class="card"><h2>Static GK practice</h2><p class="note" style="margin-top:0">Facts that don't change: Constitution, geography, history and culture, science, national symbols. ${SUBJ.sgk?"Each set has 10 new questions.":""}</p><div class="chiprow">${ALLCH("sgk").map((c,i)=>`<button class="chip2" data-weakgo="${ex}|sgk|${i}">${c}</button>`).join("")}</div><div class="row" style="margin-top:10px"><button class="btn" data-gkmix="${ex}">Mixed GK test (20 questions)</button></div></div>
  <div class="card"><h2>Current affairs</h2><p style="margin-top:0">Current affairs change every day, so this hub does not write them — it would go out of date and could be wrong. Read 15 minutes of news daily from reliable, official sources and make your own short notes.</p>
   <ul class="reslist">${SRC.map(([n,u,d])=>{u=u==="${EX_SITE}"?site:u;return `<li><span><b>${n}</b><br><small class="note">${d}</small></span><a class="btn ghost small" href="${u}" target="_blank" rel="noopener">Open</a></li>`}).join("")}</ul>
   <div class="row" style="margin-top:12px">${caD[tk]?`<span class="tag ok">Read the news today ✓</span>`:`<button class="btn small" data-caread="1">I read the news today</button>`}<span class="note" style="margin:0">News streak: ${caStreak()} day${caStreak()===1?"":"s"}</span></div></div>
  <div class="card"><h2>How to make current-affairs notes</h2><ul><li>Note the <b>who, what, where, when</b> of each big event in one line.</li><li>Keep separate pages: national, international, economy, science and tech, sports, awards, appointments.</li><li>Revise the last 6–12 months before your exam — that's the usual range for questions.</li><li>Use the <button class="linkbtn" data-go="saved">My doubts</button> list for anything you want to check.</li></ul></div>`}
/* exam countdown on overview */
let exDates=cleanDates(store.get("bph_exdates",{}));
function exCountdown(ex){const d=exDates[ex];if(!d)return `<div class="card"><h2>Exam countdown</h2><p class="note" style="margin-top:0">Add your exam date (check the official website for the schedule) to see how many days are left.</p><label for="exd-${ex}">Exam date <input type="date" id="exd-${ex}" data-exdate="${ex}"></label></div>`;
  const t=new Date();t.setHours(0,0,0,0);const n=Math.round((new Date(d+"T00:00:00")-t)/864e5);return `<div class="card exstat"><div><b>${n>=0?n:"Done"}</b><span>${n>=0?"days to "+EXAMS[ex].name:"exam date passed"}</span></div><div><b>${new Date(d+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</b><span>your exam date</span></div><div><label for="exd-${ex}" class="note" style="margin:0">Change <input type="date" id="exd-${ex}" data-exdate="${ex}" value="${d}"></label></div></div>`}
let HOPEN={};
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.flsub){FL.s=d.flsub;FL.deck=[];renderFlash()}
  if(d.flflip){FL.flip=!FL.flip;renderFlash()}
  if(d.flyes||d.flno){const c=FL.deck[FL.i];if(c){flashD[c.k]=d.flyes?Math.min(5,(flashD[c.k]||0)+1):0;store.set("bph_flash",flashD);FL.done++;if(d.flno&&FL.deck.length-FL.i>3)FL.deck.splice(FL.i+4,0,c);FL.i++;FL.flip=false;markActive();renderFlash()}}
  if(d.flreset){startFlash(FL.s)}
  if(d.svs){SVS=d.svs;renderSaved()}
  if(d.dbtadd){const el=document.getElementById("dbtIn"),t=el&&el.value.trim();if(t){doubts.unshift({t,at:Date.now(),ok:false});store.set("bph_doubts",doubts);renderSaved()}}
  if(d.dbtdel!==undefined){doubts.splice(+d.dbtdel,1);store.set("bph_doubts",doubts);renderSaved()}
  if(d.weakgo){const [ex,k,i]=d.weakgo.split("|"),E=EXAMS[ex],pp=E.papers[0];if(+i<0||!SUBJ[k])return;startMock(ex,{id:"ch:"+k+":"+i,name:`${SUBJ[k].name} · ${ALLCH(k)[+i]}`,mins:15,pos:pp.pos,neg:pp.neg,parts:[[k,SUBJ[k].name,10]]},+i)}
  if(d.gkmix){const ex=d.gkmix,pp=EXAMS[ex].papers[0];startMock(ex,{id:"gkmix",name:"Mixed GK test",mins:15,pos:pp.pos,neg:pp.neg,parts:[["sgk","General Knowledge",20]]})}
  if(d.caread){caD[dateKey(new Date())]=1;store.set("bph_ca",caD);markActive();renderGK()}
  if(d.print){doPrint()}
  if(d.hing){const on=HOPEN[d.hing]=!HOPEN[d.hing];document.querySelectorAll(".hing [data-hing]").forEach(x=>{if(x.dataset.hing!==d.hing)return;const p=x.parentElement.querySelector(".hingtxt"),sb=x.parentElement.querySelector("[data-say]");if(p)p.hidden=!on;if(sb)sb.hidden=!on;x.textContent=on?"Hide Hinglish":"Hinglish mein samjho";x.setAttribute("aria-expanded",on)})}
});
document.addEventListener("change",e=>{const d=e.target.dataset;
  if(d.dbtok!==undefined){doubts[+d.dbtok].ok=e.target.checked;store.set("bph_doubts",doubts);renderSaved()}
  if(d.qnote){qnotes[d.qnote]=e.target.value;store.set("bph_qnotes",qnotes)}
  if(d.exdate){if(e.target.value)exDates[d.exdate]=e.target.value;else delete exDates[d.exdate];store.set("bph_exdates",exDates);renderX("xhome");try{renderExamInfo();pageInfo("examinfo")}catch(_){}}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="dbtIn"){const b=document.querySelector("[data-dbtadd]");if(b)b.click()}});
function hingHTML(c,where){const [s,i]=c.key.split("~"),t=!c.old&&window.HING&&HING[s]&&HING[s][+i];if(!t)return "";const id="hg-"+(where||"n")+"-"+c.key.replace(/\W/g,"_");return `<div class="hing"><button class="btn ghost small" data-hing="${c.key}" aria-expanded="${!!HOPEN[c.key]}" aria-controls="${id}">${HOPEN[c.key]?"Hide Hinglish":"Hinglish mein samjho"}</button>${ttsOK()?`<button type="button" class="btn ghost small hingsay" data-say="hing" ${HOPEN[c.key]?"":"hidden"}>🔊 Suno</button>`:""}<p class="hingtxt" id="${id}" ${HOPEN[c.key]?"":"hidden"}>${t}</p></div>`}

/* ---------- official links ---------- */
const OFFL=[
 ["board","CBSE Class 12 Board",[["CBSE official website","https://www.cbse.gov.in","Notices, date sheet, circulars"],["CBSE Academic","https://cbseacademic.nic.in","Syllabus, sample papers, marking schemes"],["CBSE Results","https://results.cbse.nic.in","Board results"],["NCERT textbooks (free PDF)","https://ncert.nic.in/textbook.php","All NCERT books"],["DigiLocker","https://www.digilocker.gov.in","Digital marksheets and certificates"],["DIKSHA","https://diksha.gov.in","Free government e-learning content"]]],
 ["jee","JEE Main & Advanced",[["JEE Main portal (NTA)","https://jeemain.nta.nic.in","Registration, admit card, answer key, result"],["JEE Advanced portal","https://jeeadv.ac.in","IIT entrance: registration, past papers, results"],["JoSAA counselling","https://josaa.nic.in","Seat allotment for IITs, NITs, IIITs, GFTIs"],["CSAB counselling","https://csab.nic.in","Special rounds for NITs and other institutes"],["NTA (all exams)","https://nta.ac.in","National Testing Agency notices"]]],
 ["neet","NEET UG",[["NEET UG portal (NTA)","https://neet.nta.nic.in","Registration, admit card, answer key, result"],["MCC counselling","https://mcc.nic.in","All India Quota medical counselling"],["NTA (all exams)","https://nta.ac.in","National Testing Agency notices"]]],
 ["nda","NDA (Defence)",[["UPSC official website","https://upsc.gov.in","NDA notification, admit card, results, past papers"],["UPSC online application","https://upsconline.nic.in","Apply for NDA & NA exam"],["Join Indian Army","https://joinindianarmy.nic.in","Army entries and SSB information"],["Join Indian Navy","https://www.joinindiannavy.gov.in","Navy entries"],["Indian Air Force careers","https://careerindianairforce.cdac.in","Air Force entries"]]],
 ["ca","CA (ICAI)",[["ICAI official website","https://www.icai.org","Announcements, exam notices, results"],["ICAI BoS Knowledge Portal","https://boslive.icai.org","Free study material, RTPs and mock test papers"],["ICAI e-Services (student registration)","https://eservices.icai.org","Register for CA Foundation and fill exam forms"]]],
 ["cuet","CUET UG",[["CUET UG portal (NTA)","https://cuet.nta.nic.in","Registration, syllabus, admit card, result"],["NTA (all exams)","https://nta.ac.in","National Testing Agency notices"]]],
 ["clat","CLAT",[["Consortium of NLUs (CLAT)","https://consortiumofnlus.ac.in","Registration, sample papers, past papers, counselling"]]],
 ["all","Useful for everyone",[["National Scholarship Portal","https://scholarships.gov.in","Government scholarships"],["PIB (government news)","https://pib.gov.in","Official news for current affairs"]]]];
function renderLinks(){const box=document.getElementById("linksBox");if(!box)return;const cur=MODE==="board"?"board":MODE;const order=OFFL.filter(x=>x[0]===cur).map(([k,t,list])=>[k,t,k==="board"&&(CLS==="10"||CLS==="12")?[...list.slice(0,2),["Previous years' board papers",CBSEOFF.qp,"Class X and XII question papers, "+CBSEOFF.qpYears],["Sample papers "+CBSEOFF.sess+" (Class "+(CLS==="10"?"X":"XII")+")",CBSEOFF.page[CLS],"Every subject, with marking schemes"],...list.slice(2)]:list]);
  box.innerHTML=`<div class="card"><p style="margin:0"><b>Safety tip:</b> official exam sites end in <b>.gov.in</b>, <b>.nic.in</b>, <b>.ac.in</b> or are the organisation's own site (like icai.org). Never pay fees or share passwords on any other site, and ignore "direct link" messages on WhatsApp.</p></div>`+order.map(([k,t,list])=>`<div class="card"><h2>${k==="board"?"CBSE "+CLSNAME()+(CLS==="9"||CLS==="11"?"":" Board"):t}</h2><ul class="reslist">${list.map(([n,u,d])=>`<li><span><b>${n}</b><br><small class="note">${d} · ${u.replace(/^https:\/\/(www\.)?/,"")}</small></span><a class="btn ghost small" href="${u}" target="_blank" rel="noopener">Open</a></li>`).join("")}</ul></div>`).join("")}

/* ---------- print / save as PDF (with fallback for phones and in-app viewers) ---------- */
let DLNS=null;try{if(window.claude&&window.claude.use)window.claude.use("downloads").then(x=>{DLNS=x}).catch(()=>{})}catch(e){}
function downloadPrintable(el){const sec=(el&&el.nodeType===1)?el:document.querySelector(".sec.on");if(!sec)return false;const c=sec.cloneNode(true);c.querySelectorAll("button,input,select,textarea,.pills,[hidden],.mkpal").forEach(e=>e.remove());
  const title=((sec.querySelector("h1")||{}).textContent||"Class 9–12 Study Hub").trim();
  const css="body{font:15px/1.6 system-ui,-apple-system,Arial,sans-serif;color:#111;background:#fff;max-width:820px;margin:20px auto;padding:0 16px}h1{font-size:24px;margin:0 0 6px}h2{font-size:19px;margin:16px 0 6px}h3{font-size:16px;color:#1d4ed8;margin:12px 0 4px}.eyebrow{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#555}.ncard,.card,.q{border:1px solid #bbb;border-radius:10px;padding:12px 16px;margin:12px 0;break-inside:avoid-page}.ncols{column-width:300px;column-gap:24px}.nsec{break-inside:avoid}li{margin:4px 0}.tag{font-size:11px;border:1px solid #999;border-radius:6px;padding:1px 6px;margin-right:4px;display:inline-block}.opt{border:1px solid #ddd;border-radius:6px;padding:4px 8px;margin:4px 0}.opt.right{border-color:#2e8b57;background:#eef8f1}.opt.wrong{border-color:#c0392b;background:#fdecea}.ans{margin-top:6px}.note{color:#555;font-size:13px}.mth{line-height:inherit}.mfr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;text-align:center;margin:2px .18em;font-size:.95em;line-height:1.2;white-space:nowrap}.mnu{padding:0 .25em .12em;border-bottom:1.6px solid currentColor;align-self:stretch}.mde{padding:.12em .25em 0}.mfr .mfr{font-size:.92em}.msl{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.mrt{white-space:nowrap}.mrd{border-top:1.6px solid currentColor;padding:.05em .12em 0;margin-left:1px}sup.mx,sub.mx{font-size:.75em;line-height:0}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:4px 6px;text-align:left}svg{display:none}@media print{body{margin:0}}";
  const html='<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title.replace(/</g,"&lt;")+'</title><style>'+css+'</style></head><body>'+c.innerHTML+'<p class="note">Class 9–12 Study Hub · printed '+new Date().toLocaleDateString("en-IN")+'</p><script>addEventListener("load",function(){setTimeout(function(){try{print()}catch(e){}},600)})<\/script></body></html>';
  const fname=title.replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"")+".html";
  if(DLNS){DLNS.save({filename:fname,data:html}).then(()=>alertBox("Printable copy saved. Open it in Chrome — the print screen opens by itself. Choose 'Save as PDF'.")).catch(()=>alertBox("The download was cancelled."));return "ns"}
  try{const url=URL.createObjectURL(new Blob([html],{type:"text/html"})),a=document.createElement("a");a.href=url;a.download=title.replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"")+".html";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);return true}catch(e){return false}}
function doPrint(){let fired=false;const on=()=>{fired=true};window.addEventListener("beforeprint",on,{once:true});try{window.print()}catch(e){}
  setTimeout(()=>{window.removeEventListener("beforeprint",on);if(fired)return;const ok=downloadPrintable();if(ok==="ns")return;alertBox(ok?"Printing doesn't open here, so a printable copy was downloaded. Open it from Downloads in Chrome — the print screen opens by itself. Choose 'Save as PDF' as the printer.":"Printing is blocked here. Open the site in Chrome (not inside WhatsApp) and try again.")},1200)}
/* ---------- study log, study plan, revision reminders, report card, badges, diagrams, mind maps, backup file ---------- */
let qlog=store.get("bph_qlog",{}),seen=store.get("bph_seen",{});
function noteAttempt(s,chn,ok){const k=dateKey(new Date()),v=qlog[k]||{n:0,c:0};v.n++;if(ok)v.c++;qlog[k]=v;store.set("bph_qlog",qlog);if(chn&&chn!=="General"){seen[s+"|"+chn]=Date.now();store.set("bph_seen",seen)}}
function saveFile(name,data,type){if(typeof DLNS!=="undefined"&&DLNS){return DLNS.save({filename:name,data}).then(()=>true,()=>false)}try{const url=URL.createObjectURL(new Blob([data],{type:type||"text/plain"})),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);return Promise.resolve(true)}catch(e){return Promise.resolve(false)}}
function allData(){const o={};Object.entries(window.__MEM||{}).forEach(([k,v])=>{if(k.startsWith("bph_"))o[k]=v});try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith("bph_"))o[k]=localStorage.getItem(k)}}catch(e){}return o}
/* backups: only well-formed bph_ entries are accepted; the current progress is kept so a restore can be undone */
const BKKEY=/^bph_[a-z0-9_]{1,40}$/;
function cleanBackup(o){if(!o||typeof o!=="object"||Array.isArray(o))return null;const out={};Object.keys(o).forEach(k=>{const v=o[k];if(!BKKEY.test(k)||typeof v!=="string"||v.length>3e6)return;try{JSON.parse(v)}catch(e){return}out[k]=v});return Object.keys(out).length?out:null}
function restoreData(o,noUndo){const c=cleanBackup(o);if(!c)return 0;if(!noUndo){const snap=JSON.stringify({at:Date.now(),data:allData()});window.__MEM.__prerestore=snap;try{localStorage.setItem("bphbak_prerestore",snap)}catch(e){}}Object.keys(c).forEach(k=>{window.__MEM[k]=c[k];try{localStorage.setItem(k,c[k])}catch(e){}});return Object.keys(c).length}
function undoSnap(){let v=null;try{v=localStorage.getItem("bphbak_prerestore")}catch(e){}v=v||window.__MEM.__prerestore;try{const o=JSON.parse(v);return o&&o.data?o:null}catch(e){return null}}
let BKPEND=null;
/* Moving progress between devices, without any server.
   Combine: keeps everything from both devices (ticks, scores, study days, logs); device settings and this phone's paper files stay as they are.
   Codes: "SH2." + compressed data (much shorter to paste in WhatsApp); old plain codes still restore. */
const BK_LOCAL=new Set(["bph_class","bph_stream","bph_stream9","bph_stream10","bph_stream11","bph_plhours","bph_hyset","bph_ncst","bph_lastch","bph_fstar_v2","bph_libidx","bph_bkat","bph_bksnooze","bph_aiok","bph_aiday","bph_ailang","bph_aitab","bph_srecent","bph_sess_cur","bph_snd","bph_ttsrate","bph_ttsvoice","bph_ttspitch","bph_ttsclear","bph_ttscap","bph_ttshing","bph_ttstip"]);
function bkId(x){return x&&typeof x==="object"&&!Array.isArray(x)&&typeof x.at==="number"?"at:"+x.at+"|"+String(x.t||x.k||x.title||x.pid||""):JSON.stringify(x)}
function bkMergeVal(a,b){if(a===undefined||a===null)return b;if(b===undefined||b===null)return a;
  if(Array.isArray(a)&&Array.isArray(b)){
    if(a.length===b.length&&a.concat(b).every(x=>typeof x==="number"))return a.map((x,i)=>Math.max(x,b[i])); /* [right, total] pairs */
    const out=a.slice(),pos=new Map(a.map((x,i)=>[bkId(x),i]));
    b.forEach(x=>{const id=bkId(x);if(pos.has(id)){const i=pos.get(id);out[i]=bkMergeVal(out[i],x)}else{pos.set(id,out.length);out.push(x)}});
    if(out.length>1&&out.every(x=>x&&typeof x==="object"&&typeof x.at==="number")){const desc=a.length>1&&a[0].at>a[a.length-1].at;out.sort((x,y)=>desc?y.at-x.at:x.at-y.at)}
    return out}
  if(typeof a==="object"&&typeof b==="object"&&!Array.isArray(a)&&!Array.isArray(b)){const o=Object.assign({},a);Object.keys(b).forEach(k=>{o[k]=bkMergeVal(a[k],b[k])});return o}
  if(typeof a==="number"&&typeof b==="number")return Math.max(a,b);
  if(typeof a==="boolean"&&typeof b==="boolean")return a||b;
  return a}
function mergeData(o){const c=cleanBackup(o);if(!c)return -1;const cur=allData(),snap=JSON.stringify({at:Date.now(),data:cur});window.__MEM.__prerestore=snap;try{localStorage.setItem("bphbak_prerestore",snap)}catch(e){}
  let n=0;Object.keys(c).forEach(k=>{if(BK_LOCAL.has(k))return;let v=c[k];
    if(k in cur){let A,B;try{A=JSON.parse(cur[k]);B=JSON.parse(c[k])}catch(e){return}
      if(k==="bph_plan2")v=cur[k];
      else if(k==="bph_journal"&&typeof A==="string"&&typeof B==="string")v=JSON.stringify(A===B||A.includes(B)?A:B.includes(A)?B:A+"\n\n"+B);
      else if(k==="bph_srs"&&A&&B&&typeof A==="object"&&typeof B==="object"){const m=Object.assign({},A);Object.keys(B).forEach(id=>{const x=A[id],y=B[id];if(!x||(y&&((y.n||0)>(x.n||0)||((y.n||0)===(x.n||0)&&(y.l||0)>(x.l||0)))))m[id]=y});v=JSON.stringify(m)} /* revision cards: keep the more-reviewed copy */
      else v=JSON.stringify(bkMergeVal(A,B))}
    if(v!==cur[k]){window.__MEM[k]=v;try{localStorage.setItem(k,v)}catch(e){}n++}});
  return n}
const B64U={enc(u8){let s="";for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},
  dec(t){t=t.replace(/-/g,"+").replace(/_/g,"/");while(t.length%4)t+="=";const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}};
async function bkPipe(u8,stream){return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(stream)).arrayBuffer())}
async function makeCode(){const json=JSON.stringify({saved:new Date().toISOString(),data:allData()});
  if(typeof CompressionStream==="function"){try{return "SH2."+B64U.enc(await bkPipe(new TextEncoder().encode(json),new CompressionStream("deflate")))}catch(e){}}
  return btoa(unescape(encodeURIComponent(JSON.stringify(allData()))))}
async function readCode(t){t=String(t||"").replace(/\s+/g,"");if(!t)throw new Error("empty");
  if(t.startsWith("SH2.")){if(typeof DecompressionStream!=="function")throw new Error("old");return JSON.parse(new TextDecoder().decode(await bkPipe(B64U.dec(t.slice(4)),new DecompressionStream("deflate"))))}
  return JSON.parse(decodeURIComponent(escape(atob(t))))}
function bkFileData(){return JSON.stringify({app:"Class 9–12 Study Hub",saved:new Date().toISOString(),data:allData()})}
function canShareFile(){try{return !!(navigator.share&&navigator.canShare&&navigator.canShare({files:[new File(["{}"],"study-hub-backup.txt",{type:"text/plain"})]}))}catch(e){return false}}
function bkMark(){store.set("bph_bkat",Date.now());try{renderBkNudge()}catch(e){}const bl=document.getElementById("bkLast2");if(bl)bl.textContent="Last backup: today."}
function bkAgo(){const t=store.get("bph_bkat",0);if(!t)return "never";const d=Math.floor((Date.now()-t)/864e5);return d<=0?"today":d===1?"yesterday":d+" days ago"}
function progressCount(){let n=0;["bph_done","bph_topics","bph_bank","bph_att","bph_qlog","bph_ncdone","bph_pyq","bph_papers","bph_srs","bph_impq","bph_pldone","bph_plan2done","bph_flash","bph_lvl","bph_days","bph_mocks","bph_hist","bph_course"].forEach(k=>{const v=store.get(k,null);if(v&&typeof v==="object")n+=Array.isArray(v)?v.length:Object.keys(v).filter(x=>!x.startsWith("__")).length});return n}
function renderBkNudge(){const box=document.getElementById("bkNudge");if(!box)return;const t=store.get("bph_bkat",0),sn=store.get("bph_bksnooze",0);
  const show=progressCount()>=15&&(!t||Date.now()-t>14*864e5)&&Date.now()>sn;box.hidden=!show;
  box.innerHTML=show?`<div class="inst"><span class="inst-ic bkic" aria-hidden="true">💾</span><div class="inst-t"><b>Keep your progress safe</b><small>It is saved only on this phone. Last backup: ${bkAgo()}. A backup file also moves it to a new phone.</small></div><div class="inst-b"><button class="btn small" data-${canShareFile()?"bkshare":"bkfile"}="1">Back up now</button><button class="btn ghost small" data-bksnooze="1">Not now</button></div></div>`:""}
function bkAsk(o,boxId){const c=cleanBackup(o&&o.data?o.data:o);const box=document.getElementById(boxId||"bkConfirm");if(!c){alertBox("That isn't a Study Hub backup.");return}BKPEND=c;if(!box){restoreData(c);alertBox("Progress restored.");setTimeout(()=>window.__softReload(),600);return}
  const when=o&&(o.saved||o.when||o.at||o.date),has=progressCount()>0;box.hidden=false;box.innerHTML=`<p style="margin:0 0 8px">This backup has <b>${Object.keys(c).length}</b> saved items${when&&!isNaN(new Date(when))?` from <b>${escH(new Date(when).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}))}</b>`:""}.</p>${has?`<p class="note" style="margin:0 0 8px"><b>Combine both</b> keeps the progress of both devices: every tick, score and study day from either one. <b>Replace</b> makes this device match the backup. Either way you can undo.</p><div class="row"><button class="btn small" data-bkok="merge">Combine both</button><button class="btn ghost small" data-bkok="replace">Replace</button><button class="btn ghost small" data-bkno="1">Cancel</button></div>`:`<p class="note" style="margin:0 0 8px">This browser has no progress yet, so the backup will simply be copied in.</p><div class="row"><button class="btn small" data-bkok="replace">Restore now</button><button class="btn ghost small" data-bkno="1">Cancel</button></div>`}`;
  const f=box.querySelector("button");if(f)f.focus()}
/* ---- study plan ---- */
let plan2=store.get("bph_plan2",null),plan2done=store.get("bph_plan2done",{});
function defaultTarget(){if(MODE!=="board"){const d=(typeof exDates!=="undefined"&&exDates[CUREX()])||(TRACK&&(trkNext(CUREX())||{}).d);if(d)return d}const bd=store.get("bph_dates",{});const ds=Object.values(bd).filter(Boolean).sort();if(ds.length)return ds[0];const t=new Date();t.setDate(t.getDate()+90);return dateKey(t)}
function makePlan(target,hours,subs){const t0=new Date();t0.setHours(0,0,0,0);const end=new Date(target+"T00:00:00");const D=Math.round((end-t0)/864e5);if(!(D>=3))return null;
  const rev=Math.max(2,Math.round(D*0.15)),studyDays=D-rev;const perDay=Math.max(1,Math.round(hours/1.5));
  const acc=k=>{const v=att[k];return v&&v[1]>=3?v[0]/v[1]:null};
  let items=[];subs.forEach(s=>ALLCH(s).forEach((n,i)=>{const a=acc(s+"|"+n);const w=a===null?1:a<0.5?2:a<0.75?1.5:0.6;items.push({s,i,n,w})}));
  const per={};items.forEach(x=>{(per[x.s]=per[x.s]||[]).push(x)});const order=[];let left=true;while(left){left=false;subs.forEach(s=>{const q=per[s];if(q&&q.length){order.push(q.shift());left=true}})}
  const slots=[];order.forEach(x=>{slots.push(x);if(x.w>=1.5)slots.push(Object.assign({},x,{again:1}))});
  const need=Math.ceil(slots.length/studyDays),cap=Math.max(perDay,need);const days=[];let p=0;
  for(let d=0;d<D;d++){const dt=new Date(t0);dt.setDate(dt.getDate()+d);const key=dateKey(dt);
    if(d<studyDays){const it=slots.slice(p,p+cap);p+=cap;days.push({d:key,items:it.map(x=>[x.s,x.i,x.again?1:0]),rev:false})}
    else days.push({d:key,items:[],rev:true})}
  return {target,hours,subs,mode:MODE,made:Date.now(),days,cap,overflow:Math.max(0,slots.length-studyDays*cap)}}
function dueRevision(subs){const now=Date.now();return Object.entries(seen).map(([k,t])=>{const [s,n]=k.split("|");return {s,n,days:Math.floor((now-t)/864e5)}}).filter(x=>subs.includes(x.s)&&x.days>=7).sort((a,b)=>b.days-a.days)}
function renderMyPlan(){const box=document.getElementById("myplanBox");if(!box)return;const subs=modeSubjects(),ex=MODE==="board"?"brd":CUREX(),tk=dateKey(new Date());
  const due=dueRevision(subs).slice(0,8);
  const pbtn=(s,i)=>i<0?"":`<button class="mini" data-weakgo="${ex}|${s}|${i}">Practise 10</button>`;
  let h=`<div class="card"><h2>Revise today</h2><p class="note" style="margin-top:0">Chapters you last practised a week or more ago. A quick 10-question test keeps them fresh (spaced revision).</p>${due.length?`<div class="replist">${due.map(x=>`<div class="reprow"><span><b>${x.n}</b> <small class="note">· ${SUBJ[x.s].name} · ${x.days} days ago</small></span>${pbtn(x.s,ALLCH(x.s).indexOf(x.n))}</div>`).join("")}</div>`:`<div class="empty">Nothing due yet. Chapters you practise will come back here after 7 days.</div>`}</div>`;
  const valid=plan2&&plan2.mode===MODE&&plan2.days&&plan2.days.length;
  h+=`<div class="card"><h2>${valid?"Your plan":"Make my study plan"}</h2><p class="note" style="margin-top:0">The plan spreads every chapter of ${subs.map(k=>SUBJ[k].name).join(", ")} up to your target date, gives weak chapters an extra day, and keeps the last ${"15%"} of days for revision and full mocks.</p>
   <div class="row"><label for="mpDate">Target date <input type="date" id="mpDate" value="${escH(valid?plan2.target:defaultTarget())}"></label><label for="mpHrs">Hours a day <select id="mpHrs">${[1,2,3,4,5,6,8].map(n=>`<option ${n===(valid?plan2.hours:3)?"selected":""}>${n}</option>`).join("")}</select></label><button class="btn small" data-mpmake="1">${valid?"Rebuild plan":"Make plan"}</button>${valid?`<button class="btn ghost small" data-print="1">Print / save as PDF</button>`:""}</div></div>`;
  if(valid){const done=plan2.days.reduce((a,d)=>a+d.items.filter((x,j)=>plan2done[d.d+"|"+j]).length,0),tot=plan2.days.reduce((a,d)=>a+d.items.length,0);
    h+=`<div class="card"><div class="row" style="justify-content:space-between"><b>${done} of ${tot} chapter slots done</b><span class="note" style="margin:0">${plan2.overflow?`${plan2.overflow} slots didn't fit — add hours or move the date.`:""}</span></div><div class="bar" style="margin-top:6px"><i style="width:${tot?Math.round(done*100/tot):0}%"></i></div></div>
    <div class="card"><div class="plan2">${plan2.days.filter(d=>d.d>=tk||d.items.some((x,j)=>!plan2done[d.d+"|"+j])).slice(0,60).map(d=>`<div class="p2day ${d.d===tk?"today":""} ${d.d<tk?"late":""}"><div class="p2d">${d.d===tk?"Today":new Date(d.d+"T00:00:00").toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})}</div>${d.rev?`<div class="note" style="margin:0">Revision day: revise weak chapters and take a full mock test.</div>`:d.items.map((x,j)=>{const id=`p2-${d.d}-${j}`;return `<label class="p2item" for="${id}" style="--c:${C(x[0])}"><input type="checkbox" id="${id}" data-p2="${d.d}|${j}" ${plan2done[d.d+"|"+j]?"checked":""}> <span>${x[2]?"Revise: ":""}${ALLCH(x[0])[x[1]]}</span><small>${SUBJ[x[0]].name}</small></label>`}).join("")}</div>`).join("")}</div>${plan2.days.length>60?`<p class="note">Showing the next 60 days.</p>`:""}</div>`}
  box.innerHTML=h}
/* ---- report card + badges ---- */
function sumRange(from,to){let n=0,c=0,m=0;for(let d=new Date(from);d<=to;d.setDate(d.getDate()+1)){const k=dateKey(d),q=qlog[k];if(q){n+=q.n;c+=q.c}m+=Object.values(slog[k]||{}).reduce((a,b)=>a+b,0)}return {n,c,m}}
function badgeList2(){const tq=Object.values(att).reduce((a,v)=>a+v[1],0),tests=mkHist.length,best=Math.max(0,...mkHist.map(x=>x.max?x.score/x.max:0)),streak=(()=>{let n=0;const t=new Date();if(!days[dateKey(t)])t.setDate(t.getDate()-1);while(days[dateKey(t)]){n++;t.setDate(t.getDate()-1)}return n})();
  const mast=Object.values(flashD||{}).filter(v=>v>=3).length,saved=Object.values(bst).filter(x=>x&&x.bm).length,full=mkHist.some(x=>/Full|Paper|predicted/i.test(x.title)),dstreak=Math.max(0,...Object.keys(dailyD).map(dailyStreak)),news=typeof caStreak==="function"?caStreak():0,fmin=Object.values(slog).reduce((a,d)=>a+Object.values(d).reduce((x,y)=>x+y,0),0);
  return [["🎯","First steps","Answer 10 questions",tq>=10],["📚","Century","Answer 100 questions",tq>=100],["🏋️","Practice machine","Answer 1,000 questions",tq>=1000],["🚀","Unstoppable","Answer 5,000 questions",tq>=5000],
   ["📝","Test taker","Finish your first test",tests>=1],["🧪","Test regular","Finish 10 tests",tests>=10],["🏁","Full paper","Finish a full-length mock or paper",full],["⭐","High scorer","Score 80% or more in a test",best>=0.8],
   ["🔥","3-day streak","Study 3 days in a row",streak>=3],["⚡","7-day streak","Study 7 days in a row",streak>=7],["🏆","30-day streak","Study 30 days in a row",streak>=30],["📅","Daily habit","7-day daily practice streak",dstreak>=7],
   ["🃏","Card shark","Master 25 flashcards",mast>=25],["🔖","Collector","Save 10 questions",saved>=10],["⏱️","Deep focus","Log 10 hours on the Focus timer",fmin>=600],["📰","Newsreader","7-day news streak",news>=7]]}
function lineChart(vals){if(vals.length<2)return `<p class="note">Take at least two tests to see your score trend.</p>`;const W=560,H=160,p=24,max=100;const x=i=>p+i*(W-2*p)/(vals.length-1),y=v=>H-p-(v/max)*(H-2*p);
  return `<svg viewBox="0 0 ${W} ${H}" class="lchart" role="img" aria-label="Test score trend, last ${vals.length} tests"><line x1="${p}" y1="${y(50)}" x2="${W-p}" y2="${y(50)}" class="grid"/><line x1="${p}" y1="${y(80)}" x2="${W-p}" y2="${y(80)}" class="grid"/><text x="2" y="${y(80)+4}" class="ax">80%</text><text x="2" y="${y(50)+4}" class="ax">50%</text><polyline points="${vals.map((v,i)=>x(i)+","+y(v)).join(" ")}" class="ln"/>${vals.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4" class="pt"><title>${v}%</title></circle>`).join("")}</svg>`}
function renderReport(){const box=document.getElementById("reportBox");if(!box)return;const t=new Date();t.setHours(0,0,0,0);const w0=new Date(t);w0.setDate(t.getDate()-6);const p1=new Date(w0);p1.setDate(w0.getDate()-1);const p0=new Date(p1);p0.setDate(p1.getDate()-6);
  const a=sumRange(w0,t),b=sumRange(p0,p1),acc=x=>x.n?Math.round(x.c*100/x.n):null,arrow=(x,y)=>y==null||x==null?"":x>y?` <span class="up">▲</span>`:x<y?` <span class="down">▼</span>`:"";
  const recent=mkHist.slice(-10).map(x=>x.max?Math.max(0,Math.round(x.score*100/x.max)):0),wk=mkHist.filter(x=>x.at>=w0.getTime());
  const bars=[...Array(14)].map((_,i)=>{const d=new Date(t);d.setDate(t.getDate()-13+i);const q=qlog[dateKey(d)]||{n:0};return {l:d.toLocaleDateString("en-IN",{day:"numeric"}),n:q.n}}),bmax=Math.max(5,...bars.map(x=>x.n));
  const subs=modeSubjects(),rows=Object.entries(att).map(([k,v])=>{const [s,n]=k.split("|");return {s,n,acc:Math.round(v[0]*100/v[1]),t:v[1]}}).filter(x=>subs.includes(x.s)&&x.t>=3&&x.n!=="General").sort((x,y)=>x.acc-y.acc).slice(0,5);
  const bl=badgeList2();
  box.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">This week</h2><button class="btn ghost small" data-print="1">Print / save as PDF</button></div><p class="note">${w0.toLocaleDateString("en-IN",{day:"numeric",month:"short"})} – ${t.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})} · arrows compare with the week before</p>
   <div class="testinfo"><div><b>${a.n}${arrow(a.n,b.n)}</b><span>questions answered</span></div><div><b>${acc(a)==null?"—":acc(a)+"%"}${arrow(acc(a),acc(b))}</b><span>accuracy</span></div><div><b>${fmtMin(a.m)}${arrow(a.m,b.m)}</b><span>focus time</span></div><div><b>${wk.length}</b><span>tests taken</span></div></div></div>
  <div class="card"><h2>Questions per day (last 14 days)</h2><div class="qbars" role="img" aria-label="Questions answered per day">${bars.map(x=>`<div class="qb"><i style="height:${Math.round(x.n*100/bmax)}%" title="${x.n} questions"></i><span>${x.l}</span></div>`).join("")}</div></div>
  <div class="card"><h2>Test score trend</h2>${lineChart(recent)}</div>
  <div class="card"><h2>Focus on these chapters</h2>${rows.length?`<ul class="reslist">${rows.map(x=>`<li><span>${x.n} <small class="note">· ${SUBJ[x.s].name}</small></span><b>${x.acc}%</b></li>`).join("")}</ul>`:`<p class="note">No weak chapters yet — keep practising.</p>`}</div>
  <div class="card"><h2>Badges · ${bl.filter(x=>x[3]).length} of ${bl.length}</h2><div class="badges">${bl.map(([i,n,d,ok])=>`<div class="badge2 ${ok?"got":""}" title="${d}"><span class="bi" aria-hidden="true">${ok?i:"🔒"}</span><b>${n}</b><small>${d}</small></div>`).join("")}</div></div>
  <div class="card" id="bkCard"><h2>Back up your progress</h2><p class="note" style="margin-top:0">Your progress is saved only on this phone/browser. Save a backup file and keep it in Drive or WhatsApp. On a new phone, choose "Restore from file", then <b>Combine</b> to keep the progress of both phones. Last backup: <b>${bkAgo()}</b>.</p><p class="note">Papers you added to the paper library stay on this phone; add them again on the new one.</p><div class="row">${canShareFile()?`<button class="btn small" data-bkshare="1">Send backup to my other phone</button>`:""}<button class="btn ${canShareFile()?"ghost ":""}small" data-bkfile="1">Download backup file</button><label class="btn ghost small" for="bkIn" style="cursor:pointer">Restore from file<input type="file" id="bkIn" accept=".json,.txt,application/json" data-bkin="1" style="display:none"></label>${undoSnap()?`<button class="btn ghost small" data-bkundo="1">Undo last restore</button>`:""}</div><div id="bkConfirm" class="bkconfirm" role="region" aria-label="Confirm restore" hidden></div></div>`}
/* ---- diagram practice ---- */
const DIAG={bio:[["Flower (L.S.)",["Stigma","Style","Ovary","Ovule","Anther","Filament","Petal","Sepal","Thalamus"]],["Anatropous ovule",["Funicle","Hilum","Integuments","Micropyle","Nucellus","Embryo sac","Chalaza"]],["Embryo sac (7-celled, 8-nucleate)",["Egg apparatus: egg + 2 synergids","Filiform apparatus","Central cell with 2 polar nuclei","3 antipodals"]],["Human male reproductive system",["Testis","Epididymis","Vas deferens","Seminal vesicle","Prostate gland","Bulbourethral gland","Urethra"]],["Human female reproductive system",["Ovary","Fallopian tube: infundibulum, ampulla, isthmus","Uterus: perimetrium, myometrium, endometrium","Cervix","Vagina"]],["Human sperm",["Acrosome","Nucleus (head)","Neck","Middle piece with mitochondria","Tail"]],["Seminiferous tubule (T.S.)",["Spermatogonia","Sertoli cells","Spermatids","Spermatozoa","Leydig cells between tubules"]],["DNA double helix",["Sugar–phosphate backbone","A=T (2 H-bonds), G≡C (3 H-bonds)","Antiparallel strands 5′→3′","3.4 nm per turn, 10 bp per turn"]],["Replication fork",["Helicase","Leading strand","Lagging strand","Okazaki fragments","DNA polymerase","DNA ligase"]],["Lac operon",["Regulator gene (i)","Repressor","Promoter","Operator","Structural genes z, y, a","Inducer (lactose)"]],["pBR322 vector",["ori","amp^R","tet^R","rop","Restriction sites: EcoRI, BamHI, PstI, etc."]],["Antibody molecule",["Two heavy chains","Two light chains","Antigen-binding sites","Disulphide bonds"]],["Biogas plant",["Dung slurry inlet","Digester with methanogens","Gas holder","Gas outlet","Sludge outlet"]],["Ecological pyramids",["Producers at the base","Primary consumers","Secondary consumers","Inverted pyramid of biomass in a pond/sea"]]],
 bio11:[["Human heart (sectional view)",["Right and left atria","Right and left ventricles","Tricuspid and bicuspid valves","Semilunar valves","Aorta","Pulmonary artery and veins","Vena cavae","SA node, AV node"]],["Nephron",["Glomerulus","Bowman's capsule","PCT","Loop of Henle (descending, ascending)","DCT","Collecting duct","Vasa recta"]],["Neuron",["Dendrites","Cell body (cyton) with Nissl's granules","Axon","Myelin sheath","Nodes of Ranvier","Axon terminals, synaptic knobs"]],["Sarcomere",["Z line","A band","I band","H zone","M line","Actin and myosin filaments"]],["Human brain (sagittal)",["Cerebrum","Corpus callosum","Thalamus","Hypothalamus","Cerebellum","Pons","Medulla oblongata"]],["Chloroplast",["Outer and inner membrane","Grana (thylakoids)","Stroma lamellae","Stroma"]],["Mitochondrion",["Outer membrane","Inner membrane with cristae","Matrix","F₀–F₁ particles"]],["Plant cell",["Cell wall","Plasma membrane","Nucleus","Vacuole","Chloroplast","Mitochondria"]]],
 phy:[["Electric field lines",["Start on +, end on −","Never cross","Closer lines = stronger field","Dipole pattern"]],["Equipotential surfaces",["Perpendicular to field lines","Spheres around a point charge","Planes in a uniform field"]],["Capacitor with dielectric",["Plates","Dielectric slab","Induced surface charges","Reduced field E₀/K"]],["Wheatstone bridge",["Arms P, Q, R, S","Galvanometer between B and D","Cell across A and C","Balance condition P/Q = R/S"]],["Field of a solenoid",["Uniform field inside","Field lines parallel to axis","N and S ends","Current direction"]],["Moving coil galvanometer",["Coil","Concave pole pieces (radial field)","Soft iron core","Spring","Pointer and scale"]],["AC generator",["Armature coil","Field magnets","Slip rings","Carbon brushes","Axle"]],["Step-up transformer",["Primary coil (fewer turns)","Secondary coil (more turns)","Laminated soft iron core"]],["Ray diagram: convex lens",["Principal axis","F and 2F on both sides","Ray parallel → passes through F","Ray through optical centre undeviated","Image position and nature"]],["Compound microscope",["Objective lens","Eyepiece","Intermediate real image","Final virtual image at near point"]],["Astronomical telescope",["Objective (large focal length)","Eyepiece (small focal length)","Final image at infinity"]],["Young's double-slit set-up",["Source","Slits S₁, S₂ (separation d)","Screen at distance D","Bright and dark fringes"]],["Photoelectric set-up",["Evacuated glass tube","Emitter","Collector","Light source","Battery, rheostat, ammeter"]],["Hydrogen energy levels",["n = 1, 2, 3 … ∞","Lyman series (UV)","Balmer series (visible)","Paschen series (IR)"]],["p–n junction bias",["p and n regions","Depletion layer","Forward and reverse battery connection","Current direction"]],["Full-wave rectifier",["Centre-tap transformer","Two diodes","Load resistor","Input and output waveforms"]]],
 chem:[["Daniell cell",["Zn anode in ZnSO₄","Cu cathode in CuSO₄","Salt bridge","Electron flow anode → cathode"]],["Standard hydrogen electrode",["Pt foil coated with platinum black","H₂ gas at 1 bar","1 M H⁺ solution","E° = 0 V"]],["Energy profile diagram",["Reactants","Activated complex","Products","Activation energy Ea","Lower path with catalyst"]],["Crystal field splitting (octahedral)",["t₂g set (lower)","e_g set (upper)","Δ₀","High-spin vs low-spin filling"]],["Isomers of [Pt(NH₃)₂Cl₂]",["cis isomer","trans isomer","Square planar geometry"]],["Vapour pressure vs temperature (solution)",["Solvent curve","Solution curve below it","Boiling points T°b and Tb","ΔTb"]]]};
(function(){const X=window.DIAGX||{};for(const k in X){if(!DIAG[k])DIAG[k]=[];X[k].forEach(e=>DIAG[k].push(e))}})();
let dgD=store.get("bph_diag",{}),DGS=null,DGOPEN={};
let DGMODE="view";
function renderDiagrams(){const box=document.getElementById("diagBox");if(!box)return;const subs=modeSubjects().filter(k=>DIAG[k]);if(!subs.length){box.innerHTML=`<div class="empty">No diagram list for your subjects yet.</div>`;return}if(!subs.includes(DGS))DGS=subs[0];const L2=DIAG[DGS],ok=L2.filter((_,i)=>dgD[DGS+"|"+i]).length,SV=window.DIAGSVG||{},IN=window.DIAGINFO||{};
  box.innerHTML=`<div class="card"><div class="pills">${subs.map(k=>`<button class="pill ${k===DGS?"on":""}" style="--c:${C(k)}" data-dgs="${k}">${SUBJ[k].name}</button>`).join("")}</div>
   <div class="seg" role="group" aria-label="Diagram mode" style="margin-top:10px"><button class="${DGMODE==="view"?"on":""}" data-dgmode="view" aria-pressed="${DGMODE==="view"}">See all diagrams</button><button class="${DGMODE==="prac"?"on":""}" data-dgmode="prac" aria-pressed="${DGMODE==="prac"}">Practise (labels hidden)</button></div>
   <p class="note">${DGMODE==="view"?"Every diagram with all its labels, key points and formulas. Copy each one on paper twice.":"Read the name, draw it from memory, then tap \"Show diagram\" to check. Tick it when you can draw it fully."} <b>${ok} of ${L2.length}</b> ready.</p><div class="bar" style="--c:${C(DGS)}"><i style="width:${Math.round(ok*100/L2.length)}%"></i></div></div>
  <div class="dglist">${L2.map(([n,labs],i)=>{const k=DGS+"|"+i,id="dg-"+DGS+i,show=DGMODE==="view"||DGOPEN[k],inf=IN[k];return `<div class="card dgcard ${dgD[k]?"done":""} ${show?"wide":""}" style="--c:${C(DGS)}"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${n}</h3><label for="${id}" class="note" style="margin:0"><input type="checkbox" id="${id}" data-dgok="${k}" ${dgD[k]?"checked":""}> I can draw it</label></div>
    ${show?`${SV[k]?`<div class="dgfig" role="img" aria-label="Labelled diagram: ${n.replace(/"/g,"")}">${SV[k]}</div><div class="row" style="justify-content:space-between;margin:4px 0 8px"><span class="note" style="margin:0">Simplified (schematic) diagram for learning the labels.</span><button class="btn small v3btn" data-d360="${k}">${window.MODEL3D&&MODEL3D[k]?"⟳ 3D model":"⟳ Zoom"}</button></div>`:""}<div class="dgdetail"><div><b>Labels — what each part is and does</b><ol class="dglabels">${labs.map((l,li)=>{const pd=(window.DIAGPARTS&&DIAGPARTS[k]||[])[li];return `<li><b>${l}</b>${pd?`<span class="dgpart">${pd}</span>`:""}</li>`}).join("")}</ol></div>${inf?`<div><b>Key points</b><p style="margin:4px 0 8px">${inf.about}</p>${inf.f&&inf.f.length?`<b>Formulas and facts</b><ul class="dgf">${inf.f.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}</div>`:""}</div>`:`<p class="note" style="margin:6px 0">${labs.length} labels to include</p>`}
    ${DGMODE==="prac"?`<button class="btn ghost small" data-dgopen="${k}">${DGOPEN[k]?"Hide diagram":"Show diagram"}</button>`:""}</div>`}).join("")}</div>`}
/* ---- mind maps (built from the chapter's notes) ---- */
function mindMapHTML(article){const title=(article.querySelector("h2")||{}).textContent||"";const secs=[...article.querySelectorAll(".nsec")].map(s=>({h:(s.querySelector("h3")||{}).textContent||"",pts:[...s.querySelectorAll("li")].slice(0,3).map(li=>{let t=li.textContent.trim();const c=t.search(/[:.;]/);if(c>12&&c<70)t=t.slice(0,c);return t.length>70?t.slice(0,67)+"…":t})})).filter(x=>x.h);
  return `<div class="mmap" role="img" aria-label="Mind map of ${title.replace(/"/g,"")}"><div class="mmroot">${title}</div><div class="mmbranches">${secs.map((x,i)=>`<div class="mmb" style="--k:${["#2563eb","#0d9488","#d97706","#7c3aed","#db2777","#16a34a","#dc2626","#0891b2"][i%8]}"><b>${x.h}</b><ul>${x.pts.map(p=>`<li>${p}</li>`).join("")}</ul></div>`).join("")}</div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.mpmake){const dt=document.getElementById("mpDate").value,h=+document.getElementById("mpHrs").value;const p=makePlan(dt,h,modeSubjects());if(!p){alertBox("Choose a target date at least 3 days from today.");return}plan2=p;plan2done={};store.set("bph_plan2",plan2);store.set("bph_plan2done",plan2done);renderMyPlan();alertBox("Your study plan is ready.")}
  if(d.dgs){DGS=d.dgs;renderDiagrams()}
  if(d.dgmode){DGMODE=d.dgmode;DGOPEN={};renderDiagrams()}
  if(d.dgopen){DGOPEN[d.dgopen]=!DGOPEN[d.dgopen];renderDiagrams()}
  if(d.mm){const art=b.closest("article");const box=art&&art.querySelector(".mmwrap");if(!box)return;if(box.innerHTML){box.innerHTML="";b.textContent="Mind map";b.setAttribute("aria-expanded","false")}else{box.innerHTML=mindMapHTML(art);b.textContent="Hide mind map";b.setAttribute("aria-expanded","true")}}
  if(d.bkok&&BKPEND){const c=Object.assign({},BKPEND);BKPEND=null;delete c.bph_libidx;delete c.bph_bksnooze;
    if(d.bkok==="merge"){const n=mergeData(c);if(n<0)alertBox("Nothing could be restored from that backup.");else{alertBox(n?"Progress combined: "+n+" kinds of progress updated.":"This device already had everything in that backup.");if(n)setTimeout(()=>window.__softReload(),600)}}
    else{const n=restoreData(c);if(n){alertBox("Progress restored ("+n+" items).");setTimeout(()=>window.__softReload(),600)}else alertBox("Nothing could be restored from that backup.")}}
  if(d.bkno){BKPEND=null;["bkConfirm","bkConfirm2"].forEach(id=>{const bx=document.getElementById(id);if(bx){bx.hidden=true;bx.innerHTML=""}})}
  if(d.bksnooze){store.set("bph_bksnooze",Date.now()+7*864e5);renderBkNudge()}
  if(d.bkshare){let f;try{f=new File([bkFileData()],"study-hub-backup-"+dateKey(new Date())+".txt",{type:"text/plain"})}catch(err){f=null}
    if(!f||!canShareFile()){alertBox("Sharing isn't available here. Use Download backup file instead.");return}
    navigator.share({files:[f],title:"Study Hub backup"}).then(()=>{bkMark();alertBox("Backup sent. On your other phone, open Study Hub, go to Report card and choose Restore from file.")}).catch(err=>{if(err&&err.name==="AbortError")return;alertBox("Couldn't share here. Use Download backup file instead.")})}
  if(d.bkundo){const u=undoSnap();if(!u){alertBox("There is no restore to undo.");return}Object.keys(allData()).forEach(k=>{if(!(k in u.data)){delete window.__MEM[k];try{localStorage.removeItem(k)}catch(e){}}});const n=restoreData(u.data,true);try{localStorage.removeItem("bphbak_prerestore")}catch(e){}delete window.__MEM.__prerestore;alertBox(n?"Restore undone.":"Nothing to undo.");setTimeout(()=>window.__softReload(),600)}
  if(d.bkfile){saveFile("study-hub-backup-"+dateKey(new Date())+".json",bkFileData(),"application/json").then(ok=>{if(ok)bkMark();alertBox(ok?"Backup file saved. Keep it in Drive or send it to yourself on WhatsApp.":"Couldn't save the file here. Use the backup code on the My stats page instead.")})}
});
document.addEventListener("change",e=>{const d=e.target.dataset;
  if(d.p2){if(e.target.checked)plan2done[d.p2]=1;else delete plan2done[d.p2];store.set("bph_plan2done",plan2done);markActive();renderMyPlan()}
  if(d.dgok){if(e.target.checked)dgD[d.dgok]=1;else delete dgD[d.dgok];store.set("bph_diag",dgD);renderDiagrams()}
  if(d.bkin){const f=e.target.files&&e.target.files[0];if(!f)return;if(f.size>8e6){alertBox("That file is too large to be a Study Hub backup.");return}const r=new FileReader();r.onload=()=>{let o=null;try{o=JSON.parse(r.result)}catch(err){}bkAsk(o);e.target.value=""};r.readAsText(f)}});

/* ---------- Important (repeated) questions ---------- */
let repYrs=store.get("bph_repyrs",{}),REPS=null,REPOPEN={},REPVO=false;
const REPYEARS=[2016,2017,2018,2019,2020,2021,2022,2023,2024,2025];
function repSubs(){const base=MODE==="board"?KEYS:modeSubjects();return base.filter(k=>window.REPQ&&REPQ[k])}
function renderRepq(){const box=document.getElementById("repqBox");if(!box)return;const subs=repSubs();if(!subs.length){box.innerHTML=`<div class="empty">No important-question list for your subjects yet.</div>`;return}if(!subs.includes(REPS))REPS=subs[0];
  const ex=MODE==="board"?"brd":CUREX(),list=REPQ[REPS].map((r,i)=>({i,ch:r[0],q:r[1],a:r[2],lv:r[3]})).filter(x=>!REPVO||x.lv===2);const chs=ALLCH(REPS);
  box.innerHTML=`<div class="card"><p style="margin-top:0"><b>How to use:</b> these are the questions and question types that CBSE asks again and again — derivations, numericals, reactions, diagrams and long answers. Master each one with the answer points. <b>Want to see the exact years?</b> Open a past paper from your paper library, find the question, and tap the year below it — your own year-wise record builds up.</p><div class="row"><button class="btn small" data-go="pyq">Open your paper library</button></div></div>
  <div class="card"><div class="pills">${subs.map(k=>`<button class="pill ${k===REPS?"on":""}" style="--c:${C(k)}" data-reps="${k}">${SUBJ[k].name}</button>`).join("")}</div><label class="note" for="repvo" style="display:block;margin-top:8px"><input type="checkbox" id="repvo" data-repvo="1" ${REPVO?"checked":""}> Show only "asked very often"</label></div>
  <div class="qlist">${list.map(x=>{const k=REPS+"|"+x.i,yrs=repYrs[k]||[];return `<div class="q repq" style="--c:${C(REPS)}"><div class="qhead"><span class="tag reptag ${x.lv===2?"hot":""}">${x.lv===2?"🔁 Asked very often":"Asked often"}</span><span class="tag">${chs[x.ch]||""}</span>${yrs.length?`<span class="tag ok">Found in ${yrs.length} paper${yrs.length>1?"s":""}</span>`:""}</div><div class="qt">${x.q}</div>
   ${REPOPEN[k]?`<div class="ans"><b>Answer points:</b> ${x.a}</div>`:""}<div class="row" style="margin-top:8px"><button class="btn ghost small" data-repopen="${k}">${REPOPEN[k]?"Hide answer points":"Show answer points"}</button>${chs[x.ch]?`<button class="mini" data-weakgo="${ex}|${REPS}|${x.ch}">Practise this chapter</button>`:""}</div>
   <div class="yrrow" role="group" aria-label="Years you found this question in"><small class="note">Found it in a past paper? Tap the year:</small><div class="chiprow">${REPYEARS.map(y=>`<button class="ychip ${yrs.includes(y)?"on":""}" data-repyr="${k}|${y}" aria-pressed="${yrs.includes(y)}">${y}</button>`).join("")}</div></div></div>`}).join("")}</div>`}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.reps){REPS=d.reps;renderRepq()}
  if(d.repopen){REPOPEN[d.repopen]=!REPOPEN[d.repopen];renderRepq()}
  if(d.repyr){const i=d.repyr.lastIndexOf("|"),k=d.repyr.slice(0,i),y=+d.repyr.slice(i+1),a=(repYrs[k]||[]).slice(),j=a.indexOf(y);if(j>=0)a.splice(j,1);else{a.push(y);a.sort()}repYrs[k]=a;store.set("bph_repyrs",repYrs);renderRepq()}});
document.addEventListener("change",e=>{if(e.target.dataset.repvo){REPVO=e.target.checked;renderRepq()}});
/* ---------- predicted papers: sets + blueprint ---------- */
function predictBlueprint(ex){const E=EXAMS[ex],P=E.papers[0],out=[];P.parts.forEach(([k,l,n])=>{if(!SUBJ[k])return;const hi=E.hi[k]||[],chs=ALLCH(k),c11=E.c11&&SUBJ[k+"11"];const n12=c11?Math.ceil(n/2):n;const rep=(E.rep&&E.rep[k])||[],w=chs.map((_,i)=>1+(hi.includes(i)?1:0)+2*rep.filter(r=>r[1]===i).length),tw=w.reduce((a,b)=>a+b,0)||1;chs.forEach((c,i)=>out.push({k,c,q:n12*w[i]/tw,hot:rep.some(r=>r[1]===i)}));if(c11){const ch11=ALLCH(k+"11");ch11.forEach(c=>out.push({k:k+"11",c,q:(n-n12)/ch11.length,hot:false}))}});
  const m={};out.forEach(x=>{const key=x.k+"|"+x.c;if(m[key])m[key].q+=x.q;else m[key]=Object.assign({},x)});return Object.values(m).sort((a,b)=>b.q-a.q)}
function predictHTML(ex){const E=EXAMS[ex],P=E.papers[0],n=P.parts.reduce((a,x)=>a+x[2],0),wk=weekNo().split("-")[1],done=s=>mkHist.slice().reverse().find(x=>x.ex===ex&&x.pid==="predict"+s&&x.title.includes("week "+wk+")"));
  const bp=predictBlueprint(ex),subs=[...new Set(P.parts.map(p=>p[0]))].filter(k=>SUBJ[k]);
  return `<div class="card"><h2>This week's sets (week ${wk})</h2><p class="note" style="margin-top:0">${n} questions · ${fmtMin(P.mins)} · +${P.pos}/−${P.neg}. Each set has different questions. Take one set every 2–3 days, then study the chapter-wise analysis in your result.</p>
   <div class="plist">${["A","B","C"].map(s=>{const d=done(s);return `<div class="prow"><div><b>Predicted paper — Set ${s}</b><small class="note" style="display:block;margin:0">${s==="A"?"Most weight on the top chapters":s==="B"?"Balanced across all chapters":"Harder questions, top chapters"}</small></div><span class="sc">${d?`Score <b>${d.score}/${d.max}</b>`:"Not attempted"}</span><button class="btn small" data-expredict="${ex}|${s}">${d?"Retake":"Start"}</button></div>`}).join("")}</div></div>
  <div class="card"><h2>Blueprint: where the marks are expected</h2><p class="note" style="margin-top:0">Expected questions (Q) per chapter and share of the subject in Sets A and C, from past-paper trends. Top 12 chapters per subject shown${E.c11?" (Class 11 + Class 12)":""}. ★ = chapters with topics asked again and again.</p>
   ${subs.map(k=>{const all=bp.filter(x=>x.k===k||x.k===k+"11"),tot=all.reduce((a,x)=>a+x.q,0)||1,rows=all.slice(0,12),mx=Math.max(...rows.map(x=>x.q),0.1);return `<h3 style="color:${C(k)}">${SUBJ[k].name}</h3><div class="replist">${rows.map(x=>`<div class="acc" style="--k:${C(k)}"><span>${x.hot?"★ ":""}${x.c}${x.k.endsWith("11")?` <small class="note">(Class 11)</small>`:""}</span><div class="bar"><i style="width:${Math.round(x.q*100/mx)}%"></i></div><span class="r">${x.q.toFixed(1)} Q · ${Math.round(x.q*100/tot)}%</span></div>`).join("")}</div>`}).join("")}</div>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-back]");if(!b)return;const before=location.hash;let moved=false;const on=()=>{moved=true};window.addEventListener("hashchange",on,{once:true});try{history.back()}catch(err){}setTimeout(()=>{window.removeEventListener("hashchange",on);if(!moved&&location.hash===before)go(MODE==="board"?"home":"xhome")},350)});
/* ---------- FUN ZONE ---------- */
let funBest=store.get("bph_funbest",{}),FZ={g:null,s:null};
function funSubs(){return modeSubjects().filter(k=>SUBJ[k])}
function funTerms(s){const out=[];fsData(s).forEach(c=>c[1].forEach(r=>{const w=String(r[0]).replace(/<[^>]+>/g,"").trim();if(/^[A-Za-z]{5,12}$/.test(w))out.push([w.toUpperCase(),String(r[1]).replace(/<[^>]+>/g,"")])}));ALLCH(s).forEach(c=>c.split(/[\s:,()–-]+/).forEach(w=>{if(/^[A-Za-z]{7,12}$/.test(w)&&!/^(Chapter|Between|Through|Contemporary|Challenges)$/i.test(w))out.push([w.toUpperCase(),"A word from the chapter \""+c+"\""])}));const seen=new Set();return out.filter(x=>!seen.has(x[0])&&seen.add(x[0]))}
const TEASERS=[["A number is doubled and then increased by 7 to give 31. What is the number?","12"],["What comes next: 2, 6, 12, 20, 30, ?","42 (differences 4, 6, 8, 10, 12)"],["How many times do the hands of a clock overlap in 12 hours?","11 times"],["If 5 machines make 5 parts in 5 minutes, how long do 100 machines take to make 100 parts?","5 minutes"],["A bat and a ball cost ₹110. The bat costs ₹100 more than the ball. What does the ball cost?","₹5 (not ₹10)"],["Which is heavier: a kilogram of iron or a kilogram of cotton?","Neither — both are 1 kg"],["I have keys but open no locks, space but no room. What am I?","A keyboard"],["What is half of 2 + 2?","3 (half of 2 is 1, plus 2)"],["A snail climbs 3 m up a 10 m wall each day and slides 2 m each night. On which day does it reach the top?","Day 8"],["Find the odd one out: 3, 5, 7, 9, 11","9 (the others are prime)"],["Which element's symbol is K?","Potassium (Latin: Kalium)"],["How many squares are on a chess board (all sizes)?","204"],["What gas do plants give out in photosynthesis?","Oxygen"],["If yesterday was Monday, what is the day after tomorrow?","Thursday"],["Rearrange the letters of 'LISTEN' to make another word.","SILENT"],["What is the next prime after 89?","97"],["A train 100 m long crosses a pole in 5 s. What is its speed in km/h?","72 km/h"],["How many zeros are at the end of 25! (25 factorial)?","6"]];
function renderFun(){const box=document.getElementById("funBox");if(!box)return;const subs=funSubs();if(!FZ.s||!subs.includes(FZ.s))FZ.s=subs[0];const s=FZ.s;
  const games=[["battle","⚔️ Quiz battle vs Robo","10 questions, 15 seconds each. Beat Robo to win!"],["speed","⚡ Speed round","60 seconds. True or false? Answer as many as you can."],["match","🧩 Match the pairs","Match each term with its formula or meaning, as fast as you can."],["scramble","🔤 Word scramble","Unscramble the key word from this subject."],["teaser","🧠 Brain teasers","Puzzles and riddles to warm up your brain."]];
  let h=`<div class="card"><div class="pills">${subs.map(k=>`<button class="pill ${k===s?"on":""}" style="--c:${C(k)}" data-fzs="${k}">${SUBJ[k].name}</button>`).join("")}</div><p class="note">Short games (2–5 minutes) for a fun break that still helps you revise. Best scores are saved.</p></div>`;
  if(!FZ.g){h+=`<div class="quick">${games.map(([id,n,d])=>`<button class="qt2" data-fzg="${id}"><b>${n}</b><span>${d}${funBest[s+"|"+id]!=null?` · Best: ${funBest[s+"|"+id]}${id==="match"?" s":""}`:""}</span></button>`).join("")}</div>`;box.innerHTML=h;return}
  h+=`<div class="card fz"><div class="row" style="justify-content:space-between"><h2 style="margin:0">${games.find(g=>g[0]===FZ.g)[1]}</h2><button class="btn ghost small" data-fzg="">All games</button></div><div id="fzPlay"></div></div>`;box.innerHTML=h;funPlay()}
function funPlay(){const el=document.getElementById("fzPlay");if(!el)return;const s=FZ.s,G=FZ.g,key=s+"|"+G;if(G==="battle"){battlePlay(el);return}
  if(G==="speed"){if(!FZ.st){el.innerHTML=`<p>Read each statement and tap True or False. Right +1, wrong 0. 60 seconds.</p><button class="btn" data-fzstart="1">Start</button>`;return}
    const st=FZ.st;if(st.done){const best=funBest[key]||0;if(st.score>best){funBest[key]=st.score;store.set("bph_funbest",funBest)}el.innerHTML=`<div class="fzbig">${st.score}</div><p style="text-align:center">correct out of ${st.n} · best ${Math.max(best,st.score)}</p><div class="row" style="justify-content:center"><button class="btn" data-fzstart="1">Play again</button></div>`;return}
    const q=st.q[st.i];el.innerHTML=`<div class="row" style="justify-content:space-between"><b>Score ${st.score}</b><span class="tag">⏱ <span id="fzT">${st.left}</span>s</span></div><div class="qt" style="margin:12px 0">${q.q}</div><div class="fzclaim">Answer: <b>${q.o[q.show]}</b></div><div class="row" style="justify-content:center;margin-top:12px"><button class="btn" data-fztf="1">True ✓</button><button class="btn ghost" data-fztf="0">False ✗</button></div>${st.fb?`<p class="note" style="text-align:center">${st.fb}</p>`:""}`;return}
  if(G==="match"){if(!FZ.m){const d=shuffle(flashDeck(s).filter(c=>String(c.b).length<60)).slice(0,5);if(d.length<3){el.innerHTML=`<p class="note">Not enough short facts in this subject for this game. Try another subject or game.</p>`;return}FZ.m={d,left:shuffle(d.map((c,i)=>i)),right:shuffle(d.map((c,i)=>i)),sel:null,done:[],t0:Date.now(),wrong:0}}
    const m=FZ.m;if(m.done.length===m.d.length){const t=Math.round((Date.now()-m.t0)/1000),best=funBest[key];if(best==null||t<best){funBest[key]=t;store.set("bph_funbest",funBest)}el.innerHTML=`<div class="fzbig">${t}s</div><p style="text-align:center">All matched with ${m.wrong} mistake${m.wrong===1?"":"s"} · best ${Math.min(best==null?t:best,t)} s</p><div class="row" style="justify-content:center"><button class="btn" data-fzagain="1">New set</button></div>`;return}
    el.innerHTML=`<p class="note">Tap a term on the left, then its match on the right.</p><div class="fzgrid"><div>${m.left.map(i=>`<button class="fzcell ${m.done.includes(i)?"ok":""} ${m.sel===i?"sel":""}" data-fzl="${i}" ${m.done.includes(i)?"disabled":""}>${m.d[i].f}</button>`).join("")}</div><div>${m.right.map(i=>`<button class="fzcell ${m.done.includes(i)?"ok":""}" data-fzr="${i}" ${m.done.includes(i)?"disabled":""}>${m.d[i].b}</button>`).join("")}</div></div>`;return}
  if(G==="scramble"){const terms=funTerms(s);if(!terms.length){el.innerHTML=`<p class="note">No words for this subject yet. Try another subject.</p>`;return}if(!FZ.w){const t=terms[Math.floor(Math.random()*terms.length)];let sc;do{sc=shuffle(t[0].split("")).join("")}while(sc===t[0]&&t[0].length>3);FZ.w={t,sc,hint:false,res:null}}
    const w=FZ.w;el.innerHTML=`<div class="fzword">${w.sc.split("").map(c=>`<span>${c}</span>`).join("")}</div><div class="row" style="justify-content:center"><label for="fzIn" class="sr">Your answer</label><input id="fzIn" autocomplete="off" placeholder="Type the word" style="max-width:220px;text-transform:uppercase"><button class="btn small" data-fzcheck="1">Check</button></div>${w.hint?`<p class="note" style="text-align:center">Hint: ${w.t[1]}</p>`:`<div class="row" style="justify-content:center"><button class="btn ghost small" data-fzhint="1">Hint</button><button class="btn ghost small" data-fzskip="1">Show answer</button></div>`}${w.res?`<p style="text-align:center"><b>${w.res}</b></p><div class="row" style="justify-content:center"><button class="btn small" data-fzagain="1">Next word</button></div>`:""}`;return}
  if(G==="teaser"){const t=FZ.tz==null?(FZ.tz=Math.floor(Math.random()*TEASERS.length)):FZ.tz,x=TEASERS[t];el.innerHTML=`<div class="qt" style="margin:8px 0 14px">${x[0]}</div>${FZ.tzshow?`<div class="ans"><b>Answer:</b> ${x[1]}</div>`:`<button class="btn ghost small" data-fztz="1">Show answer</button>`}<div class="row" style="margin-top:12px"><button class="btn small" data-fzagain="1">Next puzzle</button></div>`}}
function speedStart(){const qs=mockPick(FZ.s,40,null,{}).filter(q=>q.o&&q.o.length);if(!qs.length){alertBox("No questions for this subject yet.");return}FZ.st={q:qs.map(q=>Object.assign({},q,{show:Math.random()<.5?q.a:(q.a+1+Math.floor(Math.random()*(q.o.length-1)))%q.o.length})),i:0,score:0,n:0,left:60,done:false,fb:""};clearInterval(FZ.iv);FZ.iv=setInterval(()=>{if(!FZ.st||FZ.st.done){clearInterval(FZ.iv);return}FZ.st.left--;const t=document.getElementById("fzT");if(t)t.textContent=FZ.st.left;if(FZ.st.left<=0){FZ.st.done=true;clearInterval(FZ.iv);markActive();funPlay()}},1000);funPlay()}


/* ---------- CLASS 10: JEE/NEET foundation and Olympiad-level challenge ---------- */
function renderFound(){const box=document.getElementById("foundBox");if(!box)return;const ks=["m10","sc10"].filter(k=>KEYS.includes(k)&&SUBJ[k]);if(CLS!=="10"||!ks.length){box.hidden=true;box.innerHTML="";return}box.hidden=false;
  box.innerHTML=`<div class="card found"><div class="today-h"><h2>🚀 Foundation challenge</h2><span class="note">JEE · NEET · Olympiad level</span></div><p class="note" style="margin-top:0">Hard questions from your Class 10 chapters, mixed with fresh numericals. 15 questions, timed. A good way to build the base for JEE and NEET.</p><div class="row">${ks.map(k=>`<button class="btn ${k==="m10"?"":"ghost"}" data-found="${k}">${SUBJ[k].name} challenge</button>`).join("")}</div>${ks.map(k=>{const r=(typeof hist!=="undefined"?hist:[]).filter(h=>h.k===`found:${k}`&&h.max);if(!r.length)return "";const b=Math.max(...r.map(h=>Math.round(h.got*100/h.max)));return `<p class="note" style="margin:6px 0 0">${SUBJ[k].name} best: <b>${b}%</b> in ${r.length} attempt${r.length>1?"s":""}</p>`}).join("")}</div>`}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!b.dataset.found)return;const k=b.dataset.found;if(!SUBJ[k]||!CHAP[k])return;const chs=CHAP[k].map((_,i)=>i).filter(i=>hasQ(k,i));startExam(Object.assign(customSpec(k,chs,"3","mcq","15"),{title:`${SUBJ[k].name}: foundation challenge`,key:`found:${k}`}),"home")});
/* ---------- CLASS 9: XP, levels, daily missions, quiz battle ---------- */
/* XP, levels and daily missions for every class. Class 9 keeps its playful levels and missions (saved in bph_xp9 as before);
   Classes 10-12 and the JEE / NDA sections have their own (saved in bph_xp). */
const XPK=CLS==="9"?"bph_xp9":"bph_xp";
let XP9=store.get(XPK,null);if(!XP9||typeof XP9!=="object"||typeof XP9.t!=="number")XP9={t:0,d:{},once:{}};XP9.d=XP9.d||{};XP9.once=XP9.once||{};if(!XP9.ever||typeof XP9.ever!=="object")XP9.ever={};
const LV9=[[0,"Curious Cub","🐣"],[100,"Smart Sparrow","🐦"],[250,"Clever Fox","🦊"],[500,"Brainy Owl","🦉"],[900,"Rocket Rider","🚀"],[1400,"Science Ninja","🥷"],[2000,"Maths Magician","🪄"],[2800,"History Hero","🛡️"],[3800,"Galaxy Genius","🌌"],[5000,"Legend","👑"]];
const LVX=[[0,"Starter","🌱"],[250,"Learner","📘"],[700,"Practiser","✏️"],[1500,"Focused","🎯"],[3000,"Achiever","🔥"],[5000,"Scholar","🧠"],[8000,"Expert","🏅"],[12000,"Topper","🚀"],[17000,"Champion","🏆"],[24000,"Legend","👑"]];
function lv9(x){if(CLS!=="9")return lvX(x);let i=0;LV9.forEach((l,k)=>{if(x>=l[0])i=k});const c=LV9[i],n=LV9[i+1];return {i,name:c[1],ic:c[2],to:n?n[0]:null,next:n?n[2]+" "+n[1]:null,pct:n?Math.round((x-c[0])*100/(n[0]-c[0])):100}}
function lvX(x){const T=LVX,top=T[T.length-1];if(x>=top[0]){const S=8000,n=Math.floor((x-top[0])/S),base=top[0]+n*S;return {i:T.length-1+n,name:n?"Legend ★"+n:"Legend",ic:"👑",to:base+S,next:"👑 Legend ★"+(n+1),pct:Math.round((x-base)*100/S)}}
  let i=0;T.forEach((l,k)=>{if(x>=l[0])i=k});const c=T[i],nx=T[i+1];return {i,name:c[1],ic:c[2],to:nx[0],next:nx[2]+" "+nx[1],pct:Math.round((x-c[0])*100/(nx[0]-c[0]))}}
function xpDay(){const k=todayKey();if(!XP9.d[k]||typeof XP9.d[k]!=="object")XP9.d[k]={q:0,ok:0,story:0,game:0,xp:0};const t=XP9.d[k];["q","ok","story","game","xp","min","step","test","rnd"].forEach(f=>{if(typeof t[f]!=="number")t[f]=0});return t}
const MISS9=[["story","Read 1 chapter story 🎬",t=>t.story>=1,20,"Any chapter → Story tab"],["q","Answer 10 questions ✍️",t=>t.q>=10,30,"Quiz, question bank, tests or battle"],["game","Play 1 game 🎮",t=>t.game>=1,20,"Masti zone or Quiz battle"]];
const MISSX=[["q","Answer 20 questions ✍️",t=>t.q>=20,40,"Practice, quiz, tests or a study session"],["goal",()=>"Study "+fmtMin(GOALM())+" today ⏱️",t=>timeToday()>=GOALM()*60,60,"Time counts while you study in the app"],["step","Finish 2 course steps 📘",t=>t.step>=2,30,"Steps of any chapter's course"]];
const MISS=()=>CLS==="9"?MISS9:MISSX;
function xpSave(){const ks=Object.keys(XP9.d).sort();while(ks.length>40)delete XP9.d[ks.shift()];const os=Object.keys(XP9.once);if(os.length>400)os.slice(0,os.length-400).forEach(k=>delete XP9.once[k]);store.set(XPK,XP9)}
function xpAdd(n,kind,quiet){if(!n)return;const before=lv9(XP9.t).i,t=xpDay();XP9.t+=n;t.xp+=n;if(kind&&t[kind]!==undefined)t[kind]++;
  const k=todayKey(),M=MISS();let bonus=0;M.forEach(([id,,f,b])=>{const key=k+"|mission|"+id;if(f(t)&&!XP9.once[key]){XP9.once[key]=1;bonus+=b}});if(bonus){XP9.t+=bonus;t.xp+=bonus}
  xpSave();if(!quiet)xpToast(n+bonus);else if(bonus)xpToast(bonus);const L=lv9(XP9.t);
  if(L.i>before)try{celebrate({ic:L.ic,t:"Level up!",s:(CLS==="9"?"Ab tum ho ":"You are now ")+L.name,big:1})}catch(e){}
  if(bonus){const all=M.every(([id])=>XP9.once[k+"|mission|"+id]);try{if(all)celebrate({ic:"🏆",t:"All of today's missions done!",s:"+"+bonus+" bonus XP"});else setTimeout(()=>{try{alertBox("Mission complete! +"+bonus+" bonus XP 🎉")}catch(e){}},500)}catch(e){}}
  try{renderMasti()}catch(e){}try{engPaint()}catch(e){}}
function xpOnce(key,n){const k=todayKey()+"|"+key;if(XP9.once[k])return;XP9.once[k]=1;xpAdd(n,key.split("|")[0])}
function xpQ(ok){const t=xpDay();t.q++;if(ok)t.ok++;xpAdd(CLS==="9"?(ok?10:2):(ok?5:1),"")}
/* "+n XP" bubbles: answers given quickly one after another (or a whole test) add up in one bubble */
function xpToast(n){if(!n)return;try{const now=Date.now(),last=xpToast.el;if(last&&last.isConnected&&now-xpToast.at<900){xpToast.n+=n;xpToast.at=now;last.textContent="+"+xpToast.n+" XP";return}
  const el=document.createElement("div");el.className="xptoast";el.setAttribute("aria-hidden","true");el.textContent="+"+n+" XP";const mob=document.body.classList.contains("hastabs")&&innerWidth<=900,hud=document.body.classList.contains("hashud");el.style.bottom=((mob?(hud?214:150):(hud?150:90))+document.querySelectorAll(".xptoast").length*44)+"px";document.body.appendChild(el);xpToast.el=el;xpToast.n=n;xpToast.at=now;setTimeout(()=>el.remove(),RMOT()?900:1500)}catch(e){}}
function fun9All(){const out={facts:[],jokes:[]};KEYS.forEach(k=>{const X=window.XSUB&&XSUB[k];(X&&X.fun||[]).forEach(f=>{(f.facts||[]).forEach(x=>out.facts.push(x));if(f.joke)out.jokes.push(f.joke)})});return out}
/* ---------- Journal Entry Lab: run a small shop for three months, pass every entry, watch the ledger and trial balance ---------- */
const JL_AC={cash:["Cash","asset"],bank:["Bank","asset"],capital:["Capital","capital"],purchases:["Purchases","expense"],sales:["Sales","revenue"],furniture:["Furniture","asset"],rent:["Rent","expense"],salary:["Salaries","expense"],commrec:["Commission received","revenue"],ravi:["Ravi (supplier)","liability"],mohan:["Mohan (customer)","asset"],purret:["Purchases returns","purret"],salret:["Sales returns","salret"],drawings:["Drawings","drawings"],loan:["Loan from SBI","liability"],computer:["Computer","asset"],intpaid:["Interest on loan","expense"],elec:["Electricity","expense"],intrec:["Interest received","revenue"]};
const JL_M=[
 {n:"Opening the shop",t:[["Started the shop by bringing in cash",50000,"cash","inc","capital","inc","cash brought in as capital"],["Deposited cash into the bank",20000,"bank","inc","cash","dec","cash deposited into bank"],["Bought goods for cash",10000,"purchases","inc","cash","dec","goods bought for cash"],["Bought furniture and paid by cheque",8000,"furniture","inc","bank","dec","furniture bought by cheque"],["Sold goods for cash",6000,"cash","inc","sales","inc","goods sold for cash"],["Paid the shop rent in cash",2000,"rent","inc","cash","dec","rent paid in cash"],["Paid salary by cheque",3000,"salary","inc","bank","dec","salary paid by cheque"],["Received commission in cash",500,"cash","inc","commrec","inc","commission received in cash"]]},
 {n:"Buying and selling on credit",t:[["Bought goods on credit from Ravi",12000,"purchases","inc","ravi","inc","goods bought on credit from Ravi"],["Sold goods on credit to Mohan",9000,"mohan","inc","sales","inc","goods sold on credit to Mohan"],["Returned damaged goods to Ravi",1000,"ravi","dec","purret","inc","goods returned to Ravi"],["Mohan returned some goods",500,"salret","inc","mohan","dec","goods returned by Mohan"],["Paid Ravi by cheque",5000,"ravi","dec","bank","dec","cheque paid to Ravi"],["Received cash from Mohan",4000,"cash","inc","mohan","dec","cash received from Mohan"],["Withdrew cash for personal use",1500,"drawings","inc","cash","dec","cash withdrawn for personal use"],["Took goods from the shop for personal use",700,"drawings","inc","purchases","dec","goods taken for personal use"]]},
 {n:"Growing bigger",t:[["Took a loan from SBI, received in the bank",30000,"bank","inc","loan","inc","loan taken from SBI"],["Bought a computer and paid by cheque",25000,"computer","inc","bank","dec","computer bought by cheque"],["Paid interest on the loan by cheque",600,"intpaid","inc","bank","dec","interest on loan paid by cheque"],["Sold old furniture for cash at its book value",2000,"cash","inc","furniture","dec","old furniture sold at book value"],["Paid the electricity bill in cash",900,"elec","inc","cash","dec","electricity bill paid in cash"],["Withdrew cash from the bank for office use",2000,"cash","inc","bank","dec","cash withdrawn from bank for office use"],["Bank credited interest to the account",300,"bank","inc","intrec","inc","interest credited by the bank"],["Repaid part of the SBI loan by cheque",5000,"loan","dec","bank","dec","part of SBI loan repaid by cheque"]]}];
const JL_TW={asset:"an asset",liability:"a liability",capital:"the owner's capital",expense:"an expense",revenue:"an income",drawings:"drawings (the owner taking money or goods out)",purret:"goods sent back to a supplier, which reduce purchases",salret:"goods sent back by a customer, which reduce sales"};
function jlSide(k,dir){const t=JL_AC[k][1],up=dir==="inc";return ["asset","expense","drawings","salret"].includes(t)?(up?"dr":"cr"):(up?"cr":"dr")}
function jlHint(k,dir){const t=JL_AC[k][1],up=dir==="inc";return {asset:up?"an asset that comes in or goes up":"an asset that goes out or goes down",liability:up?"someone the shop now owes more to (a liability that goes up)":"a liability that goes down",capital:"the owner's investment",expense:up?"an expense that goes up":"an expense that goes down",revenue:"an income that goes up",drawings:"the owner taking something out for personal use",purret:"goods sent back to a supplier",salret:"goods sent back by a customer"}[t]}
function jlWhy(k,dir){const s=jlSide(k,dir);return `<b>${JL_AC[k][0]}</b> is ${JL_TW[JL_AC[k][1]]}. It ${dir==="inc"?"goes up":"goes down"}, so it is <b>${s==="dr"?"debited":"credited"}</b>.`}
const jlINR=n=>"₹"+Math.abs(n).toLocaleString("en-IN");
let jlData=store.get("bph_jlab",{s:{}});if(!jlData||typeof jlData!=="object"||!jlData.s)jlData={s:{}};
let JL={m:null,i:0,side:"dr",wr:[],miss:0,rev:false,last:[],focus:false};
function jlStars(n){const v=jlData.s[n]||0;return `<span class="jlstars" aria-label="${v} of 3 stars">${"★".repeat(v)}<span class="jloff">${"★".repeat(3-v)}</span></span>`}
function jlOpen(n){return n===0||(jlData.s[n-1]||0)>0}
function jlLedger(m,upto){const bal={},order=[];const post=(k,a)=>{if(!(k in bal)){bal[k]=0;order.push(k)}bal[k]+=a};
  JL_M.forEach((M,mi)=>{if(mi>m)return;M.t.forEach((t,ti)=>{if(mi===m&&ti>=upto)return;post(t[2],t[1]);post(t[4],-t[1])})});return {bal,order}}
function jlStart(n){JL={m:n,i:0,side:"dr",wr:[],miss:0,rev:false,last:[],focus:true}}
function renderJlab(){const box=document.getElementById("jlabBox");if(!box)return;
  const tot=JL_M.reduce((a,_,n)=>a+(jlData.s[n]||0),0),next=JL_M.findIndex((_,n)=>!jlData.s[n]);
  const pills=`<div class="card jlmonths"><div class="today-h"><h2>Your shop</h2><span class="note" style="margin:0">${tot} of ${JL_M.length*3} stars</span></div><div class="jlmrow">${JL_M.map((M,n)=>`<button class="jlm ${JL.m===n?"on":""}" data-jlm="${n}" ${jlOpen(n)?"":"disabled"} aria-pressed="${JL.m===n}"><b>Month ${n+1}</b><small>${M.n}</small>${jlOpen(n)?jlStars(n):`<small class="jllock">Finish month ${n} to unlock</small>`}</button>`).join("")}</div></div>`;
  const rules=`<div class="card"><h2>The rules you need</h2><p class="note">Every transaction changes at least two accounts. Ask two questions: <b>which account goes up or down?</b> and <b>what kind of account is it?</b></p><div class="jlrules" role="table" aria-label="Rules of debit and credit"><div role="row" class="jlrh"><span role="columnheader">Kind of account</span><span role="columnheader">Goes up</span><span role="columnheader">Goes down</span></div>${[["Assets (cash, bank, furniture, debtors)","Debit","Credit"],["Expenses and losses (purchases, rent)","Debit","Credit"],["Drawings","Debit","Credit"],["Liabilities (creditors, loans)","Credit","Debit"],["Capital","Credit","Debit"],["Incomes and gains (sales, commission)","Credit","Debit"]].map(r=>`<div role="row"><span role="cell">${r[0]}</span><span role="cell">${r[1]}</span><span role="cell">${r[2]}</span></div>`).join("")}</div><p class="note" style="margin-top:8px">These are the modern rules based on the accounting equation, as in your NCERT book.</p></div>`;
  if(JL.m==null){const st=next<0?0:next;
    box.innerHTML=`<div class="card jlintro"><h2>Be the accountant of your own shop</h2><p>You have just opened a small general store. Over three months, 24 real-life transactions will come up. For each one, pick the account to <b>debit</b> and the account to <b>credit</b>. Get it right and the entry goes into your books; your ledger and trial balance update as you go.</p><ul><li>No mistakes in a month: 3 stars. Up to 2 mistakes: 2 stars. More: 1 star.</li><li>Finish a month to unlock the next. Your balances carry forward.</li><li>Wrong pick? You get a hint. A second wrong pick shows the answer with the reason.</li></ul><div class="row"><button class="btn" data-jlm="${st}">${next<0?"Play again from month 1":next===0?"Open the shop":`Continue with month ${st+1}`}</button></div></div>${pills}${rules}`;
    jlBind(box);return}
  const M=JL_M[JL.m],T=M.t,done=JL.i>=T.length;
  const used=[...new Set(T.flatMap(t=>[t[2],t[4]]).concat(["cash","bank","capital","purchases","sales"]))].filter(k=>JL_AC[k]);
  const L=jlLedger(JL.m,JL.i);let dr=0,cr=0;L.order.forEach(k=>{const v=L.bal[k];if(v>0)dr+=v;else cr-=v});
  const ledger=`<div class="card"><h2>Your ledger balances</h2><p class="note" style="margin-top:0">${JL.m>0?`Balances from month ${JL.m} carried forward, plus `:""}${JL.i} of ${T.length} entries passed this month.</p>${L.order.length?`<div class="jltb" role="table" aria-label="Trial balance"><div role="row" class="jlrh"><span role="columnheader">Account</span><span role="columnheader">Debit</span><span role="columnheader">Credit</span></div>${L.order.filter(k=>L.bal[k]!==0).map(k=>{const v=L.bal[k];return `<div role="row" class="${JL.last.includes(k)?"jlnew":""}"><span role="cell">${JL_AC[k][0]}</span><span role="cell">${v>0?jlINR(v):""}</span><span role="cell">${v<0?jlINR(v):""}</span></div>`}).join("")}<div role="row" class="jltot"><span role="cell">Total</span><span role="cell">${jlINR(dr)}</span><span role="cell">${jlINR(cr)}</span></div></div><p class="note jlagree" style="margin-top:8px">${dr===cr?"✓ Debit total equals credit total: your trial balance agrees.":"Totals differ."}</p>`:`<p class="note">Your books are empty. Pass the first entry to open your accounts.</p>`}</div>`;
  if(done){const v=jlData.s[JL.m]||0,nx=JL.m+1<JL_M.length?JL.m+1:null,cash=L.bal.cash||0,bank=L.bal.bank||0;
    box.innerHTML=`${pills}<div class="card jlend"><h2>Month ${JL.m+1} done!</h2><p class="jlbig" role="img" aria-label="${JL.stars} of 3 stars">${"★".repeat(JL.stars)}<span class="jloff">${"★".repeat(3-JL.stars)}</span></p><p>${JL.miss===0?"Perfect books, not a single mistake.":`You made ${JL.miss} mistake${JL.miss>1?"s":""} this month.`} Your trial balance agrees at ${jlINR(dr)} on both sides.${v>JL.stars?` Your best for this month is still ${v} stars.`:""}</p><p class="note">Cash in hand: ${jlINR(cash)}${cash<0?" (credit)":""} · Bank balance: ${jlINR(bank)}${bank<0?" (overdraft)":""}</p><div class="row">${nx!=null?`<button class="btn jlfocus" data-jlm="${nx}">Start month ${nx+1}</button>`:`<span class="note" style="margin:0">You finished all three months. Try for 9 stars!</span>`}<button class="btn ghost" data-jlm="${JL.m}">Replay month ${JL.m+1}</button><button class="btn ghost" data-jlhome="1">All months</button></div></div>${ledger}`;
    jlBind(box);return}
  const t=T[JL.i],want=JL.side==="cr"?t[4]:t[2],wdir=JL.side==="cr"?t[5]:t[3];
  let fb="";
  if(JL.side!=="ok"&&JL.wr.length===1)fb=`<div class="jlfb bad">Not quite. Hint: the ${JL.side==="dr"?"debit":"credit"} goes to ${jlHint(want,wdir)}.</div>`;
  if(JL.side!=="ok"&&JL.rev)fb=`<div class="jlfb bad">The answer is <b>${JL_AC[want][0]}</b>. ${jlWhy(want,wdir)}</div>`;
  const chips=JL.side==="ok"?"":`<div class="jlchips" role="group" aria-label="Accounts">${used.map(k=>{const isW=JL.wr.includes(k),isR=JL.rev&&k===want,isDr=JL.side==="cr"&&k===t[2];return `<button class="jla ${isW?"bad":""} ${isR?"rev":""} ${isDr?"was":""}" data-jla="${k}" ${isW?'aria-disabled="true"':""}>${JL_AC[k][0]}${isDr?" (Dr)":""}</button>`}).join("")}</div>`;
  const amt=t[1].toLocaleString("en-IN");
  const entry=`<div class="jlje" aria-label="Journal entry"><div class="jlje-h"><span>Particulars</span><span>Debit ₹</span><span>Credit ₹</span></div><div><span>${JL_AC[t[2]][0]} A/c <i>Dr</i></span><span>${amt}</span><span></span></div><div><span class="jlto">To ${JL_AC[t[4]][0]} A/c</span><span></span><span>${amt}</span></div><div class="jlnar"><span>(Being ${t[6]})</span></div></div>`;
  const step=JL.side==="dr"?`<p class="jlq"><span class="jlstep">Step 1 of 2</span> Which account is <b>debited</b>?</p>`:JL.side==="cr"?`<p class="jlq"><span class="jlstep">Step 2 of 2</span> Debit: <b>${JL_AC[t[2]][0]}</b> ✓. Now, which account is <b>credited</b>?</p>`:`<div class="jlok"><b>Correct entry</b>${entry}<div class="jlwhy"><div>${jlWhy(t[2],t[3])}</div><div>${jlWhy(t[4],t[5])}</div></div><div class="row"><button class="btn jlfocus" data-jlnext="1">${JL.i+1<T.length?"Post to ledger and next":"Post to ledger and finish the month"}</button></div></div>`;
  box.innerHTML=`${pills}<div class="card jlplay"><div class="jlhead"><span>Month ${JL.m+1} · Transaction ${JL.i+1} of ${T.length}</span><span>Mistakes: ${JL.miss}</span></div><div class="bar" style="margin:6px 0 12px"><i style="width:${Math.round(JL.i*100/T.length)}%"></i></div><div class="jltx"><span>${t[0]}</span><b class="jlamt">₹${amt}</b></div>${step}${chips}<div aria-live="polite">${fb}</div></div>${ledger}${rules}`;
  jlBind(box)}
function jlBind(box){if(JL.focus){JL.focus=false;const f=box.querySelector(".jlfocus")||box.querySelector(".jla.rev")||box.querySelector(".jla:not(.bad):not(.was)");if(f)try{f.focus({preventScroll:false})}catch(e){}}
  box.onclick=e=>{const b=e.target.closest("button");if(!b||!box.contains(b)||b.disabled)return;
    if(b.dataset.jlhome){JL.m=null;renderJlab();return}
    if(b.dataset.jlm!=null){const n=+b.dataset.jlm;if(!jlOpen(n))return;jlStart(n);renderJlab();try{box.querySelector(".jlplay").scrollIntoView({block:"nearest"})}catch(e){}return}
    if(b.dataset.jlnext){const T=JL_M[JL.m].t,t=T[JL.i];JL.last=[t[2],t[4]];JL.i++;JL.side="dr";JL.wr=[];JL.rev=false;JL.focus=true;
      if(JL.i>=T.length){JL.stars=JL.miss===0?3:JL.miss<=2?2:1;if((jlData.s[JL.m]||0)<JL.stars){jlData.s[JL.m]=JL.stars;store.set("bph_jlab",jlData)}}
      renderJlab();return}
    if(b.dataset.jla&&JL.m!=null){if(b.getAttribute("aria-disabled")==="true")return;const t=JL_M[JL.m].t[JL.i],want=JL.side==="cr"?t[4]:t[2],k=b.dataset.jla;
      if(JL.side==="ok")return;
      if(k===want){JL.side=JL.side==="dr"?"cr":"ok";JL.wr=[];JL.rev=false;JL.focus=true}
      else if(JL.side==="cr"&&k===t[2]){return}
      else{if(!JL.rev){JL.miss++;JL.wr.push(k);if(JL.wr.length>=2)JL.rev=true}JL.focus=true}
      renderJlab()}}}
/* ================= LEVEL PRACTICE =================
   Easy, Medium or Hard: 10 questions per level, on a whole chapter or one topic.
   Every wrong answer adds one more question (up to 10 extra).
   Question formats: MCQ, assertion–reason, fill in the blank, one-word, numerical, short answer, long answer, case-based. */
let lvData=store.get("bph_lvl",{});if(!lvData||typeof lvData!=="object"||Array.isArray(lvData))lvData={};
let LV={s:null,open:null,run:null,focus:null,quit:false};
const LV_N=10,LV_MAXX=10,LV_NAME=["","Easy","Medium","Hard"];
const LV_FMT={mcq:"MCQ",ar:"Assertion–Reason",fill:"Fill in the blank",one:"One-word answer",num:"Numerical answer",sa:"Short answer",la:"Long answer",case:"Case-based"};
const LV_Q={1:{obj:6,short:3,long:1},2:{obj:5,short:3,long:2},3:{obj:4,short:3,long:3}};
const lvEsc=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const lvTxt=t=>String(t==null?"":t).replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();
const lvNz=t=>lvTxt(t).toLowerCase().replace(/[^\p{L}\p{N}]/gu,"");
const lvKey=(s,g,tp,L)=>`${s}|${g}|${tp==null?"c":tp}|${L}`;
function lvSubjects(){let ks=KEYS.filter(k=>SUBJ[k]&&CHAP[k]&&CHAP[k].length);if(MODE!=="board"){try{const m=modeSubjects().filter(k=>ks.includes(k));if(m.length)ks=m}catch(e){}}return ks}

/* ---------- where the questions come from ---------- */
function lvGens(s,g){return (window.GENL||[]).filter(x=>x.s===s&&x.ch===g).concat(typeof GEN!=="undefined"?GEN.filter(x=>x.s===s&&x.ch===g&&x.kind==="num"):[])}
var LVNC={};
function lvFromNc(s,g,x){const a=String(x.a||""),n=lvTxt(a).length;if(!x.q||!n)return null;const t=n>600?"la":"sa";
  return {id:"nc~"+x.k,s,ch:g,chn:CHAP[s][g],t,m:t==="la"?5:n>250?3:2,d:n<180?1:n<380?2:3,q:x.q,o:null,a:null,sol:a,nc:true}}
function lvNcOf(s,g){const k=s+"|"+g+"|"+NCST.book;if(LVNC[k])return LVNC[k];let out=[];
  try{const c=chNC(s,g);if(c&&s!=="mus"){const it=ncItems(c);out=it.ex.concat(it.iq).map(x=>lvFromNc(s,g,x)).filter(Boolean)}}catch(e){}
  return LVNC[k]=out}
function lvNcGet(id){const p=id.slice(3).split("~"),s=p[0],g=+p[1];if(!CHAP[s]||!CHAP[s][g])return undefined;return lvNcOf(s,g).find(x=>x.id===id)}
/* written questions from the chapter notes: one per notes section, answered by that section's points */
const LV_NOMATH=new Set(["m9","m10","math11","math","qt","stat","lr"]);
var LVNT={};
function lvNoteItems(s,g){const k=s+"|"+g+"|"+NCST.book;if(LVNT[k])return LVNT[k];const out=[];
  try{const c=LV_NOMATH.has(s)?null:chNC(s,g);if(c&&c.e&&c.e.notes){
    parseNotes(c.e.notes,NCST.book).filter(x=>!x.old).forEach((x,i)=>{const h=lvTxt(x.h);if(x.pts.length<3||!h||h.length>70||/^(key points|exam tips?|common mistakes|quick revision|remember|summary|in short|important formulas?|formulas?|key terms|keywords?|glossary|mnemonics?|memory tricks?|important dates|dates|timeline|in one line|one-liners?|practice|questions?)$/i.test(h))return;
      const la=x.pts.length>=4,form=["Explain “%” in detail.","Write a detailed note on “%”.","Describe the main points of “%”."][hashStr(s+"|"+g+"|"+h)%3];
      out.push({id:`nt~${s}~${g}~${i}`,s,ch:g,chn:CHAP[s][g],t:la?"la":"sa",m:la?5:3,d:la?3:2,q:form.replace("%",h)+` (Chapter: ${CHAP[s][g]})`,o:null,a:null,sol:`A full answer covers these points:<ul>${x.pts.map(pt=>`<li>${pt}</li>`).join("")}</ul>`,nt:true})})}}catch(e){}
  return LVNT[k]=out}
function lvNtGet(id){const p=id.slice(3).split("~"),s=p[0],g=+p[1];if(!CHAP[s]||!CHAP[s][g])return undefined;return lvNoteItems(s,g).find(x=>x.id===id)}
var LVP={};
function lvPool(s,g){const k=s+"|"+g+"|"+NCST.book;if(LVP[k])return LVP[k];
  const bank=chBank(s,g).filter(x=>x&&x.q&&(!x.o||(typeof x.a==="number"&&x.o[x.a]!=null)));
  const seen=new Set(bank.map(x=>lvNz(x.q)));
  const nc=lvNcOf(s,g).filter(x=>{const z=lvNz(x.q);if(!z||seen.has(z))return false;seen.add(z);return true});
  return LVP[k]=bank.concat(nc,lvNoteItems(s,g))}
/* difficulty score: the item's own level, raised for long, case-based and 3-mark answers */
function lvScore(x){let v=+x.d||2;
  if(x.t==="la")v+=1;else if(x.t==="case")v+=.8;else if(x.t==="sa"&&x.m>=3)v+=.5;else if(x.t==="ar")v+=.3;else if(x.o&&x.o.some(o=>/\d/.test(lvTxt(o))))v+=.2;
  if(lvTxt(x.q).length>240)v+=.2;return v}
const lvLevel=v=>v<1.6?1:v<2.6?2:3;
const lvFam=x=>x.o?"obj":(x.t==="la"||x.t==="case")?"long":"short";
function lvGenItem(s,g,L,tp,strict){const gens=lvGens(s,g);if(!gens.length)return null;let best=null;
  for(let t=0;t<(tp==null?4:12);t++){const G0=gens[Math.floor(Math.random()*gens.length)];let it=null;
    try{it=GENLIB.make(G0,L,Math.random()<.5?"mcq":"sa")}catch(e){it=null}
    if(!it||!it.q)continue;it.id="gl~"+s+"~"+g+"~"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);it.chn=CHAP[s][g];
    if(tp==null||qTopic(s,g,it)===tp)return it;if(!best)best=it}
  return strict?null:best}

/* ---------- typed answers: fill in the blank, one-word and numerical ---------- */
const LV_SUP={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"-","⁺":"+"};
function lvNums(t){let s=lvTxt(t).replace(/([A-Za-zΩμ°])[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g,"$1").replace(/([A-Za-zΩμ°])\s*\^\s*\(?\s*[+\-−]?\d+\s*\)?/g,"$1").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g,m=>"^("+m.replace(/./g,c=>LV_SUP[c])+")").replace(/[−–—]/g,"-").replace(/₹|rs\.?\s*/gi,"");
  s=s.replace(/(\d),(?=(?:\d{2},)*\d{3}(?!\d))/g,"$1");
  s=s.replace(/(\d*\.?\d+)\s*[x×*]\s*10\s*\^\s*\(?\s*([+-]?\d+)\s*\)?/gi,"$1e$2").replace(/(^|[^\d.])10\s*\^\s*\(?\s*([+-]?\d+)\s*\)?/g,"$11e$2");
  s=s.replace(/(\d*\.?\d+)\s*\^\s*\(?\s*([+-]?\d+(?:\.\d+)?)\s*\)?/g,(m,a,b)=>String(Math.pow(+a,+b)));
  s=s.replace(/(\d*\.?\d*)\s*√\s*\(?\s*(\d+(?:\.\d+)?)\s*\)?/g,(m,a,b)=>String((a?+a:1)*Math.sqrt(+b))).replace(/π/g,"3.14159265");
  const out=[];s.replace(/(-?\d*\.?\d+(?:e[+-]?\d+)?)(?:\s*\/\s*(\d*\.?\d+(?:e[+-]?\d+)?))?/gi,(m,a,b)=>{const v=b?+a/+b:+a;if(isFinite(v))out.push(v);return m});return out}
const LV_UNITS=new Set("m cm mm km nm kg g mg s sec secs second seconds min mins minute minutes h hr hrs hour hours day days year years yr yrs n j kj w kw kwh pa hz v a c k mol mols l ml d ω ohm ohms rad u ev mev units unit crore crores lakh lakhs times kgm kgms °c °f percent per cent degree degrees cc dm".split(" "));
/* only simple number shapes are checked as numbers: 12 cm, −4.5, 1.2 × 10⁵ N/m², ₹1,20,000, 3/4, 2√3, (2, −3), 15 : 7 */
function lvIsNum(a){const t=lvTxt(a).replace(/\s+/g," ").trim();if(!t||t.length>34)return false;
  if(/^₹ ?\d[\d,]*(\.\d+)?( crores?| lakhs?)?$/i.test(t))return true;
  if(/^[+\-−]?\d+ ?\/ ?\d+$/.test(t)||/^[+\-−]?\d*(\.\d+)? ?√ ?\d+( ?\/ ?\d+)?$/.test(t)||/^[+\-−]?\d+ ?\/ ?\d* ?√ ?\d+$/.test(t)||/^\d+ ?: ?\d+$/.test(t))return true;
  if(/^\( ?[+\-−]?\d+(\.\d+)? ?, ?[+\-−]?\d+(\.\d+)?( ?, ?[+\-−]?\d+(\.\d+)?)? ?\)$/.test(t))return true;
  const m=t.match(/^[+\-−]?\d[\d,]*(\.\d+)?( ?[×x] ?10 ?(\^ ?\(?[+\-−]?\d+\)?|[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?(.*)$/);if(!m)return false;
  const u=m[4].trim();if(!u)return true;if(/^(%|°|°c|°f)$/i.test(u))return true;
  const w=u.toLowerCase().split(/[\s\/·]+/).map(x=>x.replace(/[²³⁻¹⁰-⁹^().°]/g,"")).filter(Boolean);return w.length>0&&w.length<=3&&w.every(x=>LV_UNITS.has(x))}
/* a typed number is right when it matches the answer to the precision the answer is given in */
function lvNumMatch(gStr,eStr){const E=lvNums(eStr),G=lvNums(gStr);if(!G.length||G.length!==E.length)return false;const et=lvTxt(eStr);
  if(/^[+\-−]?\d+ ?\/ ?\d+$/.test(et))return Math.abs(G[0]-E[0])<=1e-9*Math.max(1,Math.abs(E[0]));
  if(/^10 ?[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/.test(et))return E.every((e,i)=>Math.abs(G[i]-e)<=1e-6*Math.abs(e));
  if(/√/.test(et)){const dg=((lvTxt(gStr).match(/\.(\d+)/)||["",""])[1]).length;return Math.abs(G[0]-E[0])<=(/√/.test(gStr)?1e-9:dg>=2?.006:0)*Math.max(1,Math.abs(E[0]))}
  const sci=/[×x]\s*10/.test(et),mant=et.match(/\d[\d,]*(?:\.(\d+))?/)||["",""],k=(mant[1]||"").length;
  return E.every((e,i)=>{const a=G[i];if(sci){const p=Math.pow(10,Math.floor(Math.log10(Math.abs(e)||1))),me=e/p,ma=a/p;return Math.abs(ma-me)<=Math.max(.5*Math.pow(10,-k),.006*Math.abs(me))+1e-12}
    if(!k&&Number.isInteger(e))return Number.isInteger(a)?a===e:Math.abs(a-e)<=.05;
    return Math.abs(a-e)<=Math.max(.5*Math.pow(10,-k),.002*Math.abs(e))+1e-12})}
function lvNormT(t){return lvTxt(t).normalize("NFKC").toLowerCase().replace(/[‐-―−]/g,"-").replace(/[‘’´`]/g,"'").replace(/^(the|a|an)\s+/,"").replace(/[^\p{L}\p{N}+\-/%°.' ]/gu," ").replace(/\s+/g," ").trim().replace(/\.$/,"")}
const lvSq=t=>t.replace(/[\s.\-'/]/g,"");
function lvLev(a,b){if(a===b)return 0;if(!a.length)return b.length;if(!b.length)return a.length;let p=Array.from({length:b.length+1},(_,j)=>j);
  for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
function lvVariants(ans){const t=lvTxt(ans),out=new Set([t]);const m=t.match(/^(.*?)\s*\(([^)]*)\)\s*(.*)$/);
  if(m){out.add((m[1]+" "+m[3]).trim());if(m[2].length<=6)out.add(m[2])}
  t.split(/\s+\/\s+|\s+or\s+/i).forEach(p=>{if(p&&p.length>1)out.add(p)});
  [...out].forEach(v=>{const q=v.replace(/^(at least|about|nearly|approximately|around|roughly)\s+/i,"");if(q!==v&&q.length>1)out.add(q)});return [...out].map(lvNormT).filter(Boolean)}
/* small spelling slips are accepted; a different word is not (increases/decreases, fission/fusion, propene/propyne) */
const lvStem=w=>w.replace(/(es|s)$/,"").replace(/(on|um)$/,"a").replace(/us$/,"i");
function lvClose(a0,b0){if(/\d/.test(a0+b0))return 99;const a=lvStem(a0),b=lvStem(b0);if(a===b)return .5;
  const allow=b.length>=12?2:b.length>=6?1:0;if(!allow||a.slice(0,2)!==b.slice(0,2)||a.slice(-1)!==b.slice(-1))return 99;
  if(/(ane|ene|yne|ide|ate|ite|ol|al|one|ase)$/.test(b)&&a.slice(-3)!==b.slice(-3))return 99;
  const d=lvLev(a,b);return d<=allow?d:99}
function lvFuzzy(g,v){const A=g.split(" ").filter(Boolean),B=v.split(" ").filter(Boolean);if(!A.length||A.length!==B.length)return 99;let t=0;
  for(let i=0;i<A.length;i++){const a=lvSq(A[i]),b=lvSq(B[i]);if(a===b)continue;const d=lvClose(a,b);if(d>=99)return 99;t+=d}return t}
/* returns {ok, close}; others = the wrong options, which a typed answer must not match */
function lvCheck(given,ans,others){const g=String(given||"").trim();if(!g)return {ok:false};others=(others||[]).map(lvTxt).filter(Boolean);
  if(lvIsNum(ans)){if(!lvNumMatch(g,ans))return {ok:false};const G=lvNums(g),gap=t=>{const E=lvNums(t);return E.length===G.length?E.reduce((m,e,i)=>m+Math.abs(G[i]-e)/Math.max(Math.abs(e),1e-300),0):Infinity},ga=gap(ans);
    return {ok:!others.some(o=>lvIsNum(o)&&lvNumMatch(g,o)&&gap(o)<ga)}}
  const gn=lvNormT(g),gs=lvSq(gn);if(!gs)return {ok:false};const V=lvVariants(ans),O=others.map(lvNormT).filter(Boolean);
  if(O.some(o=>lvSq(o)===gs))return {ok:false};
  for(const v of V){if(gn===v||gs===lvSq(v))return {ok:true}}
  const parts=t=>t.split(/\s*(?:,|&|\band\b)\s*/).map(lvSq).filter(Boolean).sort().join("|");
  if(/,|&|\band\b/.test(gn))for(const v of V){if(/,|&|\band\b/.test(v)&&parts(gn)===parts(v))return {ok:true}}
  let best=99;for(const v of V)best=Math.min(best,lvFuzzy(gn,v));
  if(best<99&&!O.some(o=>lvFuzzy(gn,o)<=best))return {ok:true,close:true};
  return {ok:false}}
/* can this MCQ be asked without options? */
const LV_BAD=/\b(following|these|those|above|below|statements?|correct|incorrect|true|false|not|except|match|matching|pairs?|order|sequence|options?|which one|all of|none of|both|best|most|least|wrong|always|never|examples?|identify|choose|select|odd one|assertion|reason|given|likely|mainly|generally|usually)\b/i;
function lvTyped(x){if(!x.o||x.t!=="mcq"||typeof x.a!=="number")return null;const raw=x.o[x.a],ans=lvTxt(raw);
  if(x.gen)return lvIsNum(raw)&&!x.o.some((o,j)=>j!==x.a&&lvIsNum(o)&&lvNumMatch(lvTxt(o),raw))?{f:"num",ui:"type",stem:String(x.q),ans:raw}:null;
  if(!ans||ans.length>28||ans.split(" ").length>3||/^(both|all|none|neither|only|either|and|or)\b/i.test(ans)||/\sor\s/i.test(ans))return null;
  if(!lvIsNum(raw)&&(/\d/.test(ans)||/[_^+=²³√∫∑<>]/.test(ans)))return null;
  if(/[^\x20-\x7E°²³µ·×⁰-₉−√πΩμ₹]/.test(ans))return null;
  if(/<(img|svg|table|br)|class="mat|<sup|<sub/i.test(String(x.q)))return null;
  const q=lvTxt(x.q);if(!q||q.length>260||LV_BAD.test(q))return null;
  if(ans.length>2&&q.toLowerCase().includes(ans.toLowerCase()))return null;
  const others=x.o.filter((o,j)=>j!==x.a).map(lvNormT),an=lvNormT(ans);if(others.some(o=>o===an||lvSq(o)===lvSq(an)))return null;
  const num=lvIsNum(ans);if(num&&x.o.some((o,j)=>j!==x.a&&lvIsNum(o)&&lvNumMatch(lvTxt(o),raw)))return null;
  if(/\?$/.test(q)){const wh=/^which\b/i.test(q)&&!/^which (is|are|was|were|one|of|statement|pair|option|type|kind)\b/i.test(q)&&/\b(largest|smallest|highest|lowest|biggest|longest|shortest|first|last|only|main|chief|capital|called|known as|named|liquid at room|founded|founder|wrote|written by|author|discovered|invented|unit of|symbol of|formula of|powerhouse|national)\b/i.test(q);
    if(!wh&&!/^(what|who|whom|where|when|how many|how much|in which year|in what year|name)\b/i.test(q))return null;
    return {f:num?"num":"one",ui:"type",stem:String(x.q),ans:raw}}
  const blank=/_{3,}|\.\.\.|…/;
  if(blank.test(q))return {f:num?"num":"fill",ui:"type",stem:String(x.q).replace(/_{3,}|\.\.\.|…/,"____"),ans:raw};
  if(/(:|\bis|\bare|\bwas|\bwere|\bcalled|\bknown as|\bnamed|\bof|\bby|\bas|\bin|\bto|\bfrom|=)\s*$/i.test(q))return {f:num?"num":"fill",ui:"type",stem:String(x.q).replace(/\s*[:\-–—]\s*$/,"")+" ____.",ans:raw};
  return null}
const lvGenAns=x=>{const m=String(x.sol||"").match(/<b>Answer: (.*)\.<\/b>\s*$/);return m?m[1]:null};
/* the solution without the "Answer: …" line when the answer is already shown above it */
const lvSol=it=>it.ui==="type"&&it.x.gen?String(it.x.sol||"").replace(/\s*<b>Answer: .*\.<\/b>\s*$/,""):(it.x.sol||"");
function lvForm(x,wantTyped){
  if(x.o){if(x.t==="ar")return {f:"ar",ui:"opt"};if(wantTyped){const t=lvTyped(x);if(t)return t}return {f:x.t==="case"?"case":"mcq",ui:"opt"}}
  if(x.gen&&x.t==="sa"){const a=lvGenAns(x);if(a&&lvIsNum(a))return {f:"num",ui:"type",stem:x.q,ans:a}}
  return {f:x.t==="la"?"la":x.t==="case"?"case":"sa",ui:"self"}}

/* ---------- building a set ---------- */
function lvOrder(arr,seenIds){return shuffle(arr.filter(x=>!seenIds.has(x.id))).concat(shuffle(arr.filter(x=>seenIds.has(x.id))))}
function lvTake(list,n,used,cnt,quota){const out=[];
  for(const x of list){if(out.length>=n)break;if(used.has(x.id))continue;const f=lvFam(x);if(cnt[f]<quota[f]){out.push(x);used.add(x.id);cnt[f]++}}
  for(const x of list){if(out.length>=n)break;if(used.has(x.id))continue;out.push(x);used.add(x.id);cnt[lvFam(x)]++}
  return out}
/* order of sources: this topic at this level, this topic at a nearby level, the rest of the chapter at this level, then nearby levels */
function lvTiers(s,g,tp,L,seenIds){const pool=lvPool(s,g),inTp=x=>tp==null||qTopic(s,g,x)===tp,lev=x=>lvLevel(lvScore(x));seenIds=seenIds||new Set();
  const close=x=>{const v=lvScore(x);return L===1?v:L===3?-v:Math.abs(v-2.1)},near=a=>a.filter(x=>lev(x)!==L).sort((a,b)=>close(a)-close(b));
  return {own:lvOrder(pool.filter(x=>inTp(x)&&lev(x)===L),seenIds),tnear:tp==null?[]:near(pool.filter(inTp)),
    ch:tp==null?[]:lvOrder(pool.filter(x=>!inTp(x)&&lev(x)===L),seenIds),near:near(pool.filter(x=>tp==null||!inTp(x)))}}
function lvBuild(s,g,tp,L,only){const pool=lvPool(s,g),rec=lvData[lvKey(s,g,tp,L)]||{},seenIds=new Set(rec.seen||[]);
  const used=new Set(),cnt={obj:0,short:0,long:0},quota=LV_Q[L],src={own:0,ch:0,gen:0,near:0},T=lvTiers(s,g,tp,L,seenIds);
  const nq=L===1?{obj:quota.obj,short:quota.short,long:0}:quota;
  let items=[];
  if(only&&only.length){only.forEach(x=>used.add(x.id));items=only.slice()}
  else{const add=(arr,k)=>{items=items.concat(arr);src[k]+=arr.length},need=()=>LV_N-items.length;
    const gen=strict=>{const out=[];for(let i=0,n=need();i<n;i++){const it=lvGenItem(s,g,L,tp,strict);if(it&&!used.has(it.id)){out.push(it);used.add(it.id)}}return out};
    add(lvTake(T.own,LV_N,used,cnt,quota),"own");
    if(need()>0&&tp!=null)add(lvTake(T.tnear,need(),used,cnt,nq),"near");
    if(need()>0&&tp!=null)add(gen(true),"gen");
    if(need()>0)add(lvTake(T.ch,need(),used,cnt,quota),"ch");
    if(need()>0)add(gen(false),"gen");
    if(need()>0)add(lvTake(T.near,need(),used,cnt,nq),"near")}
  /* written answers are spread out, never first; a share of the MCQs that can be typed are asked as typed answers */
  items=shuffle(items);const fi=items.findIndex(x=>x.o);if(fi>0){const [x]=items.splice(fi,1);items.unshift(x)}
  const canType=items.filter(x=>lvTyped(x)),want=new Set(shuffle(canType).slice(0,Math.max(Math.min(2,canType.length),Math.round(canType.length*[0,.35,.45,.65][L]))).map(x=>x.id));
  const run={s,g,tp,L,key:lvKey(s,g,tp,L),items:items.map(x=>lvRunItem(x,want.has(x.id),false)),i:0,extra:0,src,rest:T,used,retry:!!(only&&only.length),poolN:pool.length,t0:Date.now(),done:false};
  return run}
function lvRunItem(x,typed,extra){return Object.assign({x,extra,st:null,given:"",shown:false,close:false,ovr:false},lvForm(x,typed))}
function lvExtra(run){const {s,g,tp,L}=run,take=k=>{const x=(run.rest[k]||[]).find(y=>!run.used.has(y.id));if(x){run.used.add(x.id);return lvRunItem(x,!!lvTyped(x)&&Math.random()<.5,true)}return null},gen=strict=>{const gi=lvGenItem(s,g,L,tp,strict);if(gi){run.used.add(gi.id);return lvRunItem(gi,Math.random()<.5,true)}return null};
  const e=take("own")||(tp!=null&&(take("tnear")||gen(true)))||take("ch")||gen(false)||take("near");if(e)return e;
  const miss=run.items.filter(it=>it.st==="w"&&!it.again);if(miss.length){const m=miss[0];m.again=true;const it=lvRunItem(m.x,false,true);it.again=true;return it}
  return null}
function lvStart(s,g,tp,L,only){if(!SUBJ[s]||!CHAP[s]||!CHAP[s][g])return false;LV.s=s;LV.open=g;LV.quit=false;const run=lvBuild(s,g,tp,L,only);if(!run.items.length){alertBox("There are no questions at this level for this chapter yet. Try another level or chapter.");return false}LV.run=run;LV.focus="q";saveRunsSoon();return true}

/* ---------- answering ---------- */
function lvCur(){const r=LV.run;return r&&!r.done?r.items[r.i]:null}
function lvFinalize(noExtra){const r=LV.run,it=lvCur();if(!it||!it.st||it.fin)return;it.fin=true;const x=it.x,ok=it.st==="r";
  try{logAttempt(x.s,x.chn||CHAP[x.s][x.ch],ok)}catch(e){}
  if(!ok){try{if(BYID[x.id]||x.gen||x.nc||x.nt||String(x.id).startsWith("gs~"))addMistake(x.id,x)}catch(e){}
    if(!noExtra&&r.extra<LV_MAXX){const e=lvExtra(r);if(e){r.items.push(e);r.extra++;it.added=true}}}}
function lvNext(){const r=LV.run;if(!r)return;lvFinalize();r.i++;LV.focus="q";if(r.i>=r.items.length)lvFinish()}
function lvFinish(){const r=LV.run;r.done=true;const right=r.items.filter(it=>it.st==="r").length,tot=r.items.length,pct=tot?Math.round(right*100/tot):0,stars=pct>=90?3:pct>=70?2:pct>=50?1:0;
  r.right=right;r.pct=pct;r.stars=stars;const rec=lvData[r.key]||{};r.prev={b:rec.b||0,st:rec.st||0};
  rec.b=Math.max(rec.b||0,pct);rec.st=Math.max(rec.st||0,stars);rec.n=(rec.n||0)+1;rec.t=Date.now();
  rec.seen=[...new Set(r.items.map(it=>it.x.id).filter(id=>!String(id).startsWith("gl~")).concat(rec.seen||[]))].slice(0,40);
  lvData[r.key]=rec;store.set("bph_lvl",lvData);try{markActive()}catch(e){}LV.focus="end"}
function lvStars(n,big){return `<span class="${big?"lvstars":"lvsm"}" aria-hidden="true">${"★".repeat(n)}<span class="off">${"★".repeat(3-n)}</span></span>${big?`<span class="sr">${n} of 3 stars</span>`:""}`}
function lvBtn(s,g,tp,L,attr,dis){const rec=lvData[lvKey(s,g,tp,L)]||{},st=rec.st||0;
  return `<button class="lvb d${L}" data-${attr}="${s}|${g}|${tp==null?"c":tp}|${L}" ${dis?"disabled":""} aria-label="${LV_NAME[L]}${rec.n?`, best ${rec.b}%, ${st} of 3 stars`:""}"><span>${LV_NAME[L]}</span>${lvStars(st)}</button>`}

/* ---------- screens ---------- */
function renderLevel(){const box=document.getElementById("levelBox");if(!box)return;const subs=lvSubjects();box.classList.toggle("lvstill",!!LV.run);
  if(!subs.length){box.innerHTML=`<div class="empty">No subjects with questions in this class yet.</div>`;return}
  if(!subs.includes(LV.s))LV.s=subs[0];
  if(LV.run&&!LV.run.done&&!LV.run.quit){box.innerHTML=lvRunHTML();lvBind(box);return}
  if(LV.run&&LV.run.done){box.innerHTML=lvEndHTML();lvBind(box);return}
  const s=LV.s,chs=CHAP[s]||[];
  let h=`<div class="card lvhow"><div class="pills" role="group" aria-label="Subject">${subs.map(k=>`<button class="pill ${k===s?"on":""}" style="--c:${C(k)}" data-lvs="${k}" aria-pressed="${k===s}">${SUBJ[k].name}</button>`).join("")}</div>
  <ul class="note"><li><b>Easy, Medium, Hard:</b> 10 questions in each level, for a whole chapter or for one topic.</li><li><b>Every wrong answer adds one more question</b> (up to 10 extra), so you practise exactly what you missed.</li><li>All types: MCQ, fill in the blank, one-word, numerical, assertion–reason, short answer, long answer and case-based. For written answers, compare with the model answer and mark yourself honestly.</li><li>Stars: 90% or more ★★★, 70% ★★, 50% ★. Wrong answers also go to your <button class="linkbtn" data-go="mistakes">Revision list</button>.</li></ul></div>`;
  h+=`<div class="lvlist" style="--c:${C(s)}">${chs.map((n,g)=>{const has=!!(lvPool(s,g).length||lvGens(s,g).length),open=LV.open===g&&has;
    return `<div class="lvch ${open?"open":""}"><div class="lvchh"><b>${g+1}. ${n}</b><span class="lvbtns">${[1,2,3].map(L=>lvBtn(s,g,null,L,"lvgo",!has)).join("")}</span>${has?`<button class="btn ghost small lvtgl" data-lvopen="${g}" aria-expanded="${open}">${open?"Hide topics":"Topics"}</button>`:`<span class="note" style="margin:0">No questions yet</span>`}</div>${open?lvTopicsHTML(s,g):""}</div>`}).join("")}</div>`;
  box.innerHTML=h;lvBind(box)}
function lvTopicsHTML(s,g){const pool=lvPool(s,g),tl=chTopics(s,g),lv=[0,0,0,0];pool.forEach(x=>lv[lvLevel(lvScore(x))]++);
  const gn=lvGens(s,g).length?" · plus new number questions made fresh every time":"";
  let h=`<div class="lvtp"><p class="note" style="margin:0 0 6px">This chapter has ${pool.length} question${pool.length===1?"":"s"}: ${lv[1]} easy, ${lv[2]} medium, ${lv[3]} hard${gn}. When a level or topic has fewer than 10 of its own, the set is completed from the rest of the chapter.</p>`;
  if(!tl.length)return h+`<p class="note" style="margin:0">This chapter has no separate topics. Use the buttons above to practise the whole chapter.</p></div>`;
  const tc=tl.map((_,i)=>pool.filter(x=>qTopic(s,g,x)===i).length);
  return h+tl.map((t,i)=>`<div class="lvtrow"><span>${t}<small>${tc[i]?`${tc[i]} question${tc[i]>1?"s":""} on this topic`:"Practised from the whole chapter"}</small></span><span class="lvbtns">${[1,2,3].map(L=>lvBtn(s,g,i,L,"lvgo")).join("")}</span></div>`).join("")+`</div>`}
function lvRunHTML(){const r=LV.run,it=lvCur(),x=it.x,tl=r.tp!=null?chTopics(r.s,r.g):[],right=r.items.filter(y=>y.st==="r"&&y.fin).length,wrong=r.items.filter(y=>y.st==="w"&&y.fin).length;
  const where=`${SUBJ[r.s].name} · ${CHAP[r.s][r.g]}${r.tp!=null&&tl[r.tp]?` · ${tl[r.tp]}`:""}`;
  const mk=it.f==="mcq"||it.f==="ar"||it.f==="fill"||it.f==="one"||!x.m?"1 mark":`${x.m} mark${x.m>1?"s":""}`;
  let body="";
  if(it.ui==="opt"){body=x.o.map((o,j)=>{let c="opt";if(it.st){if(j===x.a)c+=" right";else if(j===it.pick)c+=" wrong"}return `<button class="${c}" data-lvo="${j}" ${it.st?"disabled":""}>${L(j)}. ${o}</button>`}).join("")}
  else if(it.ui==="type"){body=`<label class="lvlab" for="lvIn">${it.f==="num"?"Your answer (a number; units optional)":it.f==="one"?"Your answer (one word or a short phrase)":"Fill in the blank"}</label><input type="text" id="lvIn" class="lvin" autocomplete="off" autocapitalize="off" spellcheck="false" value="${lvEsc(it.given)}" ${it.st?"disabled":""}>${it.st?"":`<div class="row" style="margin-top:10px"><button class="btn small" data-lvchk="1">Check</button><button class="btn ghost small" data-lvgive="1">I don't know</button></div>`}`}
  else{body=`<label class="lvlab" for="lvTa">Write your answer (optional; only you see it), then check it against the model answer.</label><textarea id="lvTa" class="lvta" rows="${x.t==="la"||x.t==="case"?6:3}">${lvEsc(it.given)}</textarea>${it.shown?"":`<div class="row" style="margin-top:10px"><button class="btn small" data-lvshow="1">Show model answer</button></div>`}`}
  let fb="";
  if(it.ui==="self"&&it.shown){fb=`<div class="ans"><b>Model answer:</b> ${x.sol||""}</div>${it.st?"":`<p class="lvq2">Did your answer cover the main points?</p><div class="row"><button class="btn small" data-lvself="1">I got it right</button><button class="btn ghost small" data-lvself="0">I missed points</button></div>`}`}
  if(it.st){const ok=it.st==="r",ansT=it.ui==="opt"?`${L(x.a)}. ${x.o[x.a]}`:it.ui==="type"?it.ans:"";
    fb+=`<div class="lvfb ${ok?"ok":"no"}">${it.ui==="self"?`<b>${ok?"Well done.":"Marked to practise again."}</b>`:ok?`<b>${it.ovr?"Counted as right.":it.close?"Right! (check the spelling)":"Correct."}</b>`:`<b>${!it.given?"Here is the answer.":"Not quite."}</b>`}${it.ui!=="self"&&(!ok||it.close)?` The answer is <b>${ansT}</b>.`:""}${!ok&&r.extra<LV_MAXX&&!it.fin?`<span class="lvadd">+1 question added for practice</span>`:""}${it.ui==="self"?"":`<div class="lvsol">${lvSol(it)}</div>`}</div>
    <div class="row" style="margin-top:10px"><button class="btn lvnext" data-lvnext="1">${r.i+1<r.items.length||(!ok&&r.extra<LV_MAXX)?"Next question":"See my result"}</button>${!ok&&it.ui==="type"&&it.given?`<button class="btn ghost small" data-lvovr="1">My answer means the same</button>`:""}</div>`}
  const pr=Math.round(r.i*100/r.items.length);
  return `<div class="card lvrun" style="--c:${C(r.s)}"><div class="lvtop"><span>${where}</span><span class="tag d${r.L}">${LV_NAME[r.L]}${r.retry?" · missed ones":""}</span></div>
  <div class="lvprog"><span>Question ${r.i+1} of ${r.items.length}${r.extra?` <small>(${r.extra} extra)</small>`:""}</span><span><span class="lvok">✓ ${right}</span> · <span class="lvno">✗ ${wrong}</span></span></div>
  <div class="bar" role="progressbar" aria-label="Progress" aria-valuenow="${pr}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pr}%"></i></div>
  <div class="q lvq"><div class="qhead"><span class="tag m">${LV_FMT[it.f]}</span>${mk?`<span class="tag">${mk}</span>`:""}${it.extra?`<span class="tag warn">${it.again?"Try again":"Extra question"}</span>`:""}${x.gen?`<span class="tag">New numbers</span>`:x.nc?`<span class="tag">NCERT</span>`:x.nt?`<span class="tag">From the notes</span>`:""}</div>
  <div class="qt" tabindex="-1">${it.ui==="type"?it.stem:x.q}</div>${body}<div aria-live="polite">${fb}</div></div>
  <div class="row" style="margin-top:12px;justify-content:space-between"><span class="note" style="margin:0">${it.ui==="type"?"Press Enter to check.":""}</span><button class="btn ghost small" data-lvquit="1">${LV.quit?"Tap again to end":"End practice"}</button></div></div>`}
function lvEndHTML(){const r=LV.run,tl=r.tp!=null?chTopics(r.s,r.g):[],tot=r.items.filter(it=>it.fin).length,miss=r.items.filter(it=>it.fin&&it.st==="w");
  const where=`${CHAP[r.s][r.g]}${r.tp!=null&&tl[r.tp]?` · ${tl[r.tp]}`:""}`,first=r.items.slice(0,Math.min(LV_N,r.items.length)).filter(it=>it.st==="r").length;
  const msg=r.stars===3?"Excellent! You have this level under control.":r.stars===2?"Good work. Look at the ones you missed and try once more.":r.stars===1?"A fair start. Read the solutions below, then retry the missed ones.":"Keep going. Read the notes for this chapter, then retry this level.";
  const srcN=[r.src.near?`${r.src.near} from a nearby level`:"",r.src.gen?`${r.src.gen} with fresh numbers`:"",r.src.ch?`${r.src.ch} from the rest of the chapter`:""].filter(Boolean);
  const next=r.L<3?`<button class="btn" data-lvgo="${r.s}|${r.g}|${r.tp==null?"c":r.tp}|${r.L+1}">Next level: ${LV_NAME[r.L+1]}</button>`:"";
  const rev=r.items.filter(it=>it.fin).map((it,n)=>{const x=it.x,ans=it.ui==="opt"?`${L(x.a)}. ${x.o[x.a]}`:it.ui==="type"?it.ans:"";
    return `<details class="lvri ${it.st==="r"?"r":"w"}"><summary><span class="lvmk" aria-hidden="true">${it.st==="r"?"✓":"✗"}</span> <span class="sr">${it.st==="r"?"Right":"Wrong"}:</span> Q${n+1} · ${LV_FMT[it.f]}${it.extra?" · extra":""}</summary><div class="qt">${it.ui==="type"?it.stem:x.q}</div>${it.ui==="opt"&&it.pick!=null&&it.pick!==x.a?`<p class="note">You chose ${L(it.pick)}.</p>`:""}${it.ui==="type"&&it.given?`<p class="note">You wrote: ${lvEsc(it.given)}</p>`:""}<div class="ans">${ans?`<b>Answer: ${ans}.</b> `:""}${lvSol(it)}</div></details>`}).join("");
  return `<div class="card lvend" style="--c:${C(r.s)}"><div class="eyebrow">${SUBJ[r.s].name} · ${LV_NAME[r.L]}${r.retry?" · missed ones":""}</div><h2>${r.quit?"Practice ended":`${LV_NAME[r.L]} level done!`}</h2><p class="note" style="margin-top:0">${where}</p>
  ${r.quit?"":lvStars(r.stars,true)}<p class="lvscore"><b>${r.right} of ${tot}</b> right${tot?` (${Math.round(r.right*100/tot)}%)`:""}.${r.extra?` You answered ${Math.min(LV_N,r.items.length)} questions and ${r.extra} extra for the ones you missed.`:""}${!r.quit&&r.items.length>LV_N?` First 10: ${first} right.`:""}</p>
  <p>${r.quit?"This set was not finished, so it does not count towards your stars.":msg}${!r.quit&&r.prev.n!==0&&r.prev.st>r.stars?` Your best on this level is still ${r.prev.st} star${r.prev.st>1?"s":""} (${r.prev.b}%).`:""}</p>
  ${srcN.length?`<p class="note">This set had ${srcN.join(", ")}, because this ${r.tp!=null?"topic":"level"} has fewer than 10 questions of its own.</p>`:""}
  <div class="row">${miss.length?`<button class="btn" data-lvretry="1">Retry the ${miss.length} I missed</button>`:""}<button class="btn ${miss.length?"ghost":""}" data-lvgo="${r.s}|${r.g}|${r.tp==null?"c":r.tp}|${r.L}">New set: ${LV_NAME[r.L]}</button>${next}<button class="btn ghost" data-lvhome="1">All chapters</button></div></div>
  ${rev?`<div class="card"><h2>Check your answers</h2><div class="lvrev">${rev}</div></div>`:""}`}
function lvBind(box){
  if(LV.focus){const f=LV.focus;LV.focus=null;let el=null;
    if(f==="q")el=box.querySelector("#lvIn:not([disabled])")||box.querySelector(".lvq .qt");else if(f==="next")el=box.querySelector(".lvnext");else if(f==="self")el=box.querySelector("[data-lvself]");else if(f==="end")el=box.querySelector(".lvend h2");
    if(el){if(f==="end")el.setAttribute("tabindex","-1");try{el.focus({preventScroll:true})}catch(e){}if(f==="q"||f==="end")try{box.querySelector(".lvrun,.lvend").scrollIntoView({block:"start",behavior:"auto"})}catch(e){}}}
  box.oninput=e=>{const it=lvCur();if(!it)return;if(e.target.id==="lvIn"||e.target.id==="lvTa")it.given=e.target.value};
  box.onkeydown=e=>{if(e.key==="Enter"&&e.target.id==="lvIn"&&!e.isComposing){e.preventDefault();const b=box.querySelector("[data-lvchk]");if(b)b.click()}};
  box.onclick=e=>{const b=e.target.closest("button");if(!b||!box.contains(b)||b.disabled)return;const d=b.dataset;
    if(d.lvs){LV.s=d.lvs;LV.open=null;renderLevel();return}
    if(d.lvopen!=null){const g=+d.lvopen;LV.open=LV.open===g?null:g;renderLevel();const t=box.querySelector(`[data-lvopen="${g}"]`);if(t)try{t.focus()}catch(_){}return}
    if(d.lvgo){const [s,g,tp,L]=d.lvgo.split("|");if(lvStart(s,+g,tp==="c"?null:+tp,+L))renderLevel();return}
    if(d.lvhome){LV.run=null;renderLevel();return}
    if(d.lvretry){const r=LV.run,miss=r.items.filter(it=>it.fin&&it.st==="w").map(it=>it.x);const uniq=[...new Map(miss.map(x=>[x.id,x])).values()];if(lvStart(r.s,r.g,r.tp,r.L,uniq))renderLevel();return}
    const r=LV.run,it=lvCur();if(!r)return;
    if(d.lvquit){if(!LV.quit){LV.quit=true;renderLevel();const q=box.querySelector("[data-lvquit]");if(q)try{q.focus()}catch(_){}return}LV.quit=false;if(it&&it.st)lvFinalize(true);r.done=true;r.quit=true;r.right=r.items.filter(y=>y.fin&&y.st==="r").length;r.prev={n:0};LV.focus="end";renderLevel();return}
    if(!it)return;LV.quit=false;
    if(d.lvo!=null&&!it.st){const j=+d.lvo;it.pick=j;it.st=j===it.x.a?"r":"w";LV.focus="next";renderLevel();return}
    if(d.lvchk&&!it.st){const inp=box.querySelector("#lvIn");it.given=inp?inp.value:it.given;if(!String(it.given).trim()){if(inp){inp.setAttribute("aria-invalid","true");inp.placeholder="Type your answer first";try{inp.focus()}catch(_){}}return}
      const c=lvCheck(it.given,it.ans,it.x.o?it.x.o.filter((o,j)=>j!==it.x.a):[]);it.st=c.ok?"r":"w";it.close=!!c.close;LV.focus="next";renderLevel();return}
    if(d.lvgive&&!it.st){it.given="";it.st="w";LV.focus="next";renderLevel();return}
    if(d.lvovr&&it.st==="w"&&!it.fin){it.st="r";it.ovr=true;LV.focus="next";renderLevel();return}
    if(d.lvshow){const ta=box.querySelector("#lvTa");if(ta)it.given=ta.value;it.shown=true;LV.focus="self";renderLevel();return}
    if(d.lvself!=null&&it.shown&&!it.st){it.st=d.lvself==="1"?"r":"w";LV.focus="next";renderLevel();return}
    if(d.lvnext&&it.st){lvNext();renderLevel();return}}}

function renderMasti(){const box=document.getElementById("mastiBox");if(!box)return;if(CLS!=="9"){box.innerHTML="";box.hidden=true;return}box.hidden=false;
  const L=lv9(XP9.t),t=xpDay(),F=fun9All(),day=Math.floor(Date.now()/864e5),fact=F.facts.length?F.facts[day%F.facts.length]:"",joke=F.jokes.length?F.jokes[(day*7)%F.jokes.length]:"";
  box.innerHTML=`<div class="card masti"><div class="m9top"><span class="m9av" aria-hidden="true">${L.ic}</span><div class="m9id"><div class="m9lv">Level ${L.i+1} · ${L.name}</div><div class="m9xp"><b>${XP9.t}</b> XP${L.to?` · ${L.to-XP9.t} XP to ${L.next}`:" · Max level! 👑"}</div></div><span class="m9today"><b>+${t.xp}</b><small>XP today</small></span></div>
  <div class="bar m9bar" role="progressbar" aria-label="Progress to next level" aria-valuenow="${L.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${L.pct}%"></i></div>
  <h3 class="m9h">Aaj ke missions</h3><ul class="m9miss">${MISS9.map(([id,l,f,b,h])=>{const ok=f(t);return `<li class="${ok?"done":""}"><span class="m9chk" aria-hidden="true">${ok?"✅":"⬜"}</span><span><b>${l}</b><small>${h} · +${b} XP${ok?" · done":""}</small></span></li>`}).join("")}</ul>
  <div class="m9row">${fact?`<div class="m9fact"><b>🤯 Aaj ka fact</b><p>${fact}</p></div>`:""}${joke?`<div class="m9joke"><b>😂 Aaj ka joke</b><p>${joke}</p></div>`:""}</div>
  <div class="row m9btns"><button class="btn" data-battle="any">⚔️ Quiz battle</button><button class="btn ghost" data-spin9="1">🎡 Spin the wheel</button><button class="btn ghost" data-go="fun">🎮 Masti zone</button></div></div>`}
/* quiz battle: 10 questions, 15 s each, against Robo */
let BT=null;
function battleStart(){let s=FZ.s;let qs=mockPick(s,10,FZ.btch!=null?FZ.btch:null,{}).filter(q=>q.o&&q.o.length>1);if(qs.length<5)qs=mockPick(s,10,null,{}).filter(q=>q.o&&q.o.length>1);if(!qs.length){alertBox("No questions for this subject yet.");return}
  BT={s,qs,i:0,me:0,robo:0,combo:0,best:0,left:15,ans:null,ra:null,rat:3+Math.floor(Math.random()*8),done:false,right:0};clearInterval(FZ.iv);FZ.iv=setInterval(battleTick,1000);funPlay()}
function roboGuess(q){return Math.random()<0.65?q.a:(q.a+1+Math.floor(Math.random()*(q.o.length-1)))%q.o.length}
function battleTick(){if(!BT||BT.done||FZ.g!=="battle"){clearInterval(FZ.iv);return}if(BT.ans!==null)return;BT.left--;const q=BT.qs[BT.i];
  if(BT.ra===null&&15-BT.left>=BT.rat){BT.ra=roboGuess(q);if(BT.ra===q.a)BT.robo+=10}
  if(BT.left<=0){BT.ans=-1;BT.combo=0;if(BT.ra===null){BT.ra=roboGuess(q);if(BT.ra===q.a)BT.robo+=10}try{logAttempt(BT.s,q.chn||"General",false)}catch(e){}funPlay();return}
  const tt=document.getElementById("btT");if(tt)tt.textContent=BT.left;const rs=document.getElementById("btRobo");if(rs&&BT.ra!==null)rs.textContent="🤖 Robo has answered!";const rsc=document.getElementById("btRs");if(rsc)rsc.textContent=BT.robo}
function battleAnswer(k){if(!BT||BT.ans!==null||BT.done)return;const q=BT.qs[BT.i],ok=k===q.a;BT.ans=k;
  if(ok){BT.combo++;BT.right++;BT.best=Math.max(BT.best,BT.combo);BT.me+=10+(BT.left>=10?3:0)+(BT.combo>1?(BT.combo-1)*2:0)}else BT.combo=0;
  if(BT.ra===null){BT.ra=roboGuess(q);if(BT.ra===q.a)BT.robo+=10}
  try{logAttempt(BT.s,q.chn||"General",ok)}catch(e){}funPlay()}
function battleNext(){if(!BT)return;BT.i++;if(BT.i>=BT.qs.length){BT.done=true;clearInterval(FZ.iv);const key=BT.s+"|battle";if(funBest[key]==null||BT.me>funBest[key]){funBest[key]=BT.me;store.set("bph_funbest",funBest)}try{markActive()}catch(e){}xpAdd(20,"game");funPlay();return}
  Object.assign(BT,{left:15,ans:null,ra:null,rat:3+Math.floor(Math.random()*8)});funPlay()}
function battlePlay(el){if(!BT||BT.s!==FZ.s){el.innerHTML=`<div class="btintro"><div class="btvs"><span>🧑‍🎓</span><b>VS</b><span>🤖</span></div><p>10 questions from <b>${SUBJ[FZ.s].name}</b>${FZ.btch!=null&&CHAP[FZ.s]&&CHAP[FZ.s][FZ.btch]?` · ${CHAP[FZ.s][FZ.btch]}`:""}. 15 seconds each. Right answer +10, fast answer +3, streak bonus! Robo is quick, but not always right.</p><div class="row" style="justify-content:center"><button class="btn" data-btstart="1">Start battle ⚔️</button></div>${funBest[FZ.s+"|battle"]!=null?`<p class="note" style="text-align:center">Your best: ${funBest[FZ.s+"|battle"]} points</p>`:""}</div>`;return}
  if(BT.done){const win=BT.me>BT.robo,draw=BT.me===BT.robo;el.innerHTML=`<div class="btend"><div class="fzbig">${win?"🏆":draw?"🤝":"🤖"}</div><h3 style="text-align:center;margin:4px 0">${win?"You win!":draw?"It's a draw!":"Robo wins this time!"}</h3><p style="text-align:center">You <b>${BT.me}</b> · Robo <b>${BT.robo}</b> · ${BT.right}/${BT.qs.length} right · best streak ${BT.best}${CLS==="9"?" · +20 XP":""}</p><div class="row" style="justify-content:center"><button class="btn" data-btstart="1">Play again</button><button class="btn ghost" data-go="mistakes">Revise mistakes</button></div></div>`;return}
  const q=BT.qs[BT.i],shown=BT.ans!==null;
  el.innerHTML=`<div class="btbar"><span class="btsc">🧑‍🎓 You <b>${BT.me}</b></span><span class="tag" data-nomath>Q ${BT.i+1} of ${BT.qs.length} · ⏱ <span id="btT">${BT.left}</span>s</span><span class="btsc">🤖 Robo <b id="btRs">${BT.robo}</b></span></div>${BT.combo>1?`<p class="btcombo">🔥 ${BT.combo} in a row!</p>`:""}
  <div class="qt" style="margin:12px 0">${q.q}</div><div class="btopts">${q.o.map((o,k)=>`<button class="btopt ${shown?(k===q.a?"ok":k===BT.ans?"bad":""):""}" data-btans="${k}" ${shown?"disabled":""}>${String.fromCharCode(65+k)}. ${o}</button>`).join("")}</div>
  <p class="note" id="btRobo">${BT.ra!==null?(shown?(BT.ra===q.a?"🤖 Robo got it right.":"🤖 Robo got it wrong!"):"🤖 Robo has answered!"):"🤖 Robo is thinking…"}</p>
  ${shown?`<div class="ans">${BT.ans===q.a?"<b>Sahi jawab! ✅</b>":BT.ans===-1?"<b>Time up! ⏰</b>":"<b>Oops! ❌</b>"} ${q.sol||""}</div><div class="row" style="justify-content:center;margin-top:10px"><button class="btn" data-btnext="1">${BT.i+1<BT.qs.length?"Next ▶":"See result 🏁"}</button></div>`:""}`}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.battle){const [s0,g0]=d.battle.split("|");const subs=funSubs();FZ.s=s0==="any"||!subs.includes(s0)?subs[Math.floor(Math.random()*subs.length)]:s0;FZ.btch=g0!=null&&g0!==""?+g0:null;FZ.g="battle";BT=null;clearInterval(FZ.iv);go("fun");try{renderFun()}catch(err){}}
  if(d.btstart)battleStart();
  if(d.btans!==undefined)battleAnswer(+d.btans);
  if(d.btnext)battleNext();
  if(d.spin9){const ks=KEYS.filter(k=>CHAP[k]&&CHAP[k].length),s0=ks[Math.floor(Math.random()*ks.length)],g0=Math.floor(Math.random()*CHAP[s0].length);alertBox("🎡 Wheel stopped at: "+SUBJ[s0].name+" → "+CHAP[s0][g0]+". Read its story!");CHS={s:s0,g:g0,tab:"story",more:0};saveCHS();go("chapter")}
});
document.addEventListener("change",e=>{const el=e.target;if(CLS==="9"&&el&&el.dataset&&el.dataset.k&&el.checked)xpOnce("tick|"+el.dataset.k,15)});
/* ---------- MIND RELAX ---------- */
let RX={b:null,t:0,iv:null},AUD=null,journal=store.get("bph_journal","");
const AFFIRM=["I don't have to be perfect. I just have to keep going.","One chapter at a time is enough.","Mistakes in practice mean fewer mistakes in the exam.","I have prepared before and I can do it again.","Rest is part of studying, not a break from it.","My worth is not a mark on a paper.","Small steps every day add up to big results.","I can ask for help when I need it."];
const STRETCH=[["Neck rolls","Slowly roll your head in a circle, 5 times each way.",30],["Shoulder shrugs","Lift shoulders to your ears, hold 2 s, drop. Repeat 10 times.",30],["Wrist and finger stretch","Stretch each arm forward, gently pull fingers back. 15 s each hand.",30],["Seated twist","Sit tall, twist gently to the left, then right. Hold 10 s each.",30],["Stand and reach","Stand up, reach both arms high, then touch your toes slowly.",30],["20-20-20 for eyes","Look at something 20 feet away for 20 seconds.",20],["Drink water","Have a glass of water. Your brain needs it.",20]];
function breathTick(){const pat=RX.b==="box"?[["Breathe in",4],["Hold",4],["Breathe out",4],["Hold",4]]:[["Breathe in",4],["Hold",7],["Breathe out",8]];const tot=pat.reduce((a,x)=>a+x[1],0);let t=RX.t%tot,i=0;while(t>=pat[i][1]){t-=pat[i][1];i++}const el=document.getElementById("rxPhase"),ci=document.getElementById("rxCircle");if(el)el.textContent=`${pat[i][0]} · ${pat[i][1]-t}`;if(ci){const ph=pat[i][0];ci.style.transform=`scale(${ph==="Breathe in"?0.6+0.4*(t+1)/pat[i][1]:ph==="Breathe out"?1-0.4*(t+1)/pat[i][1]:(i===1?1:0.6)})`}RX.t++;if(RX.t>=tot*6){stopBreath();const e2=document.getElementById("rxPhase");if(e2)e2.textContent="Done. Notice how you feel."}}
function stopBreath(){clearInterval(RX.iv);RX.iv=null;RX.b=null}
function sound(kind){try{if(AUD){AUD.ctx.close();const was=AUD.kind;AUD=null;if(was===kind){renderRelax();return}}const AC=window.AudioContext||window.webkitAudioContext;if(!AC){alertBox("Sound is not supported in this browser.");return}const ctx=new AC(),len=2*ctx.sampleRate,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);let last=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;last=kind==="rain"?w:(last+0.02*w)/1.02;d[i]=kind==="rain"?w*0.4:last*3.5}
  const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;const f=ctx.createBiquadFilter();f.type=kind==="rain"?"highpass":"lowpass";f.frequency.value=kind==="rain"?1200:500;const g=ctx.createGain();g.gain.value=kind==="rain"?0.12:0.35;src.connect(f);f.connect(g);g.connect(ctx.destination);
  if(kind==="waves"){const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=0.12;lg.gain.value=0.25;lfo.connect(lg);lg.connect(g.gain);lfo.start()}src.start();AUD={ctx,kind};renderRelax()}catch(e){alertBox("Couldn't start the sound here.")}}
function renderRelax(){const box=document.getElementById("relaxBox");if(!box)return;const af=AFFIRM[new Date().getDate()%AFFIRM.length];
  box.innerHTML=`<div class="boost"><div class="eyebrow">Today's thought</div><p class="bq">${af}</p></div>
  <div class="two"><div class="card"><h2>Breathing exercise</h2><p class="note" style="margin-top:0">Follow the circle. Six rounds take about 1–2 minutes.</p><div class="rxwrap"><div class="rxcircle" id="rxCircle"></div><div class="rxphase" id="rxPhase">${RX.b?"…":"Choose a pattern"}</div></div><div class="row" style="justify-content:center"><button class="btn small ${RX.b==="box"?"":"ghost"}" data-rxb="box">Box breathing 4-4-4-4</button><button class="btn small ${RX.b==="478"?"":"ghost"}" data-rxb="478">Relax 4-7-8</button>${RX.b?`<button class="btn ghost small" data-rxb="stop">Stop</button>`:""}</div></div>
  <div class="card"><h2>Calm sounds</h2><p class="note" style="margin-top:0">Made right here in your browser — no internet needed. Use headphones at low volume.</p><div class="row">${[["rain","🌧 Rain"],["brown","🌫 Soft noise"],["waves","🌊 Waves"]].map(([k,l])=>`<button class="btn small ${AUD&&AUD.kind===k?"":"ghost"}" data-rxs="${k}" aria-pressed="${!!(AUD&&AUD.kind===k)}">${AUD&&AUD.kind===k?"■ Stop ":""}${l}</button>`).join("")}</div></div></div>
  <div class="card"><h2>5-minute desk stretch</h2><div class="plist">${STRETCH.map(([n,d,t],i)=>`<div class="prow"><div><b>${i+1}. ${n}</b><small class="note" style="display:block;margin:0">${d}</small></div><span class="sc">${t} s</span></div>`).join("")}</div></div>
  <div class="two"><div class="card"><h2>Worry dump</h2><p class="note" style="margin-top:0">Write down what's on your mind, then close it and get back to work. It stays only on this device.</p><label for="rxJ" class="sr">Your thoughts</label><textarea id="rxJ" data-rxj="1" rows="5" style="width:100%;font:inherit;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:inherit" placeholder="I'm worried about…">${journal.replace(/</g,"&lt;")}</textarea><div class="row" style="margin-top:8px"><button class="btn ghost small" data-rxjclear="1">Clear</button></div></div>
  <div class="card"><h2>Exam stress: what helps</h2><ul><li>Sleep 7–8 hours, especially the night before a paper.</li><li>Study in blocks of 25–50 minutes with short breaks.</li><li>Move every day — a 15-minute walk helps memory.</li><li>Compare yourself only with your own yesterday.</li><li>Talk to a parent, teacher or friend when it feels heavy.</li></ul><p class="note">If you feel very low or hopeless, please talk to someone you trust today. In India you can call <b>Tele-MANAS 14416</b> (free, 24×7) to speak to a counsellor.</p></div></div>`;
  if(RX.b)breathTick()}
/* ---------- EDUCATION SKILLS ---------- */
let skD=store.get("bph_skills",{});
const SKILLS=[["Active recall","Close the book and write or say everything you remember. Then check. Testing yourself beats re-reading.","After each chapter, write 5 questions and answer them without notes."],["Spaced repetition","Revise after 1 day, 3 days, 7 days and 15 days. Each revision makes memory last longer.","Use My study plan's 'Revise today' list and the Flashcards."],["Feynman technique","Explain a topic in simple words as if teaching a younger student. Gaps in your explanation show what to study.","Teach one concept to a friend or to the mirror today."],["Pomodoro","25 minutes of focused work, 5-minute break; a longer break after 4 rounds.","Use the Focus timer page."],["Interleaving","Mix different types of problems in one session instead of doing 30 of the same kind.","Do a mixed chapter test instead of one chapter only."],["Cornell notes","Split the page: notes on the right, keywords/questions on the left, a 2-line summary at the bottom.","Make Cornell notes for your weakest chapter."],["Mind maps","Put the chapter name in the centre and branch out sub-topics with keywords and small diagrams.","Open Short notes → Mind map and redraw it on paper."],["Mnemonics","Make short phrases from first letters (e.g. VIBGYOR) or rhymes to remember lists.","Make a mnemonic for one list you keep forgetting."],["SQ3R reading","Survey, Question, Read, Recite, Review — for long theory chapters.","Use it for one NCERT chapter this week."],["Sleep and memory","Memory is fixed during sleep. Late-night cramming before an exam reduces recall.","Keep a fixed sleep time this week."]];
const EXAMSK=[["Read the paper first (15 minutes)","Mark easy, medium and hard questions. Start with the ones you are surest about."],["Plan your time","Rough guide for a 3-hour, 70–80 mark paper: about 2 minutes per mark, keeping 15 minutes to revise."],["Write to the marks","1 mark: one line. 3 marks: 3 points. 5 marks: 5–6 points with a diagram or example."],["Show steps and units","Numericals: formula → substitution → answer with unit. Steps get marks even if the final answer is wrong."],["Underline keywords","Highlight key terms and draw neat, labelled diagrams with a pencil."],["Attempt everything","There is no negative marking in board exams — never leave a question blank."]];
const CAREERS={med:["MBBS / BDS (via NEET UG)","BAMS, BHMS, BUMS, BSMS (AYUSH, via NEET)","B.Sc Nursing, BPT (physiotherapy), B.Pharm","B.Sc Biotechnology, Microbiology, Zoology, Botany","Allied health: B.Sc MLT, radiology, optometry","Veterinary science (B.V.Sc & AH)"],nonmed:["B.Tech / BE (via JEE Main, JEE Advanced, state exams)","B.Arch (JEE Main Paper 2 / NATA)","B.Sc Physics, Chemistry, Maths, Statistics, Data Science","BCA and computer courses","NDA (Army, Navy, Air Force) and Indian Navy B.Tech entry","Merchant Navy, commercial pilot training"],nda:["NDA & NA (Army, Navy, Air Force) after Class 12","Army TES (Technical Entry Scheme, PCM)","Indian Navy 10+2 B.Tech cadet entry","Later: CDS, AFCAT after graduation","Paramilitary and police services after graduation"],com:["B.Com / B.Com (Hons)","CA, CS (ICSI), CMA (ICMAI)","BBA, BMS, Economics (Hons)","Integrated law (BBA LLB via CLAT)","Banking, finance, actuarial science","CUET UG for central universities"],arts:["BA in History, Political Science, Psychology, Sociology, Economics, Geography","Integrated law (BA LLB via CLAT)","Journalism and mass communication","Design, fine arts, fashion (NIFT, NID exams)","Hotel management, social work","Civil services (UPSC) after graduation"]};
function renderSkills(){const box=document.getElementById("skillsBox");if(!box)return;const subs=modeSubjects().filter(k=>SUBJ[k]&&(SUBJ[k].tips||[]).length),done=SKILLS.filter((_,i)=>skD["s"+i]).length;
  box.innerHTML=`<div class="card"><h2>Smart study skills <small class="note">${done} of ${SKILLS.length} tried</small></h2><p class="note" style="margin-top:0">Methods backed by learning research. Tick each one after you try its task.</p><div class="skgrid">${SKILLS.map(([n,d,t],i)=>`<div class="skcard ${skD["s"+i]?"done":""}"><b>${n}</b><p>${d}</p><label for="sk${i}" class="note sktry"><input type="checkbox" id="sk${i}" data-sk="s${i}" ${skD["s"+i]?"checked":""}> Try: ${t}</label></div>`).join("")}</div></div>
  <div class="card"><h2>Exam writing skills</h2><div class="plist">${EXAMSK.map(([n,d],i)=>`<div class="prow"><div><b>${i+1}. ${n}</b><small class="note" style="display:block;margin:0">${d}</small></div></div>`).join("")}</div></div>
  <div class="card"><h2>How to study each subject</h2><div class="skgrid">${subs.map(k=>`<div class="skcard" style="border-top:4px solid ${C(k)}"><b style="color:${C(k)}">${SUBJ[k].name}</b><ul>${SUBJ[k].tips.slice(0,4).map(t=>`<li>${t}</li>`).join("")}</ul></div>`).join("")}</div></div>
  <div class="card"><h2>Time management</h2><div class="two"><div><h3>Priority matrix</h3><div class="eis"><div><b>Urgent + important</b><span>Do now: tomorrow's test, pending homework</span></div><div><b>Important, not urgent</b><span>Plan it: weak chapters, revision, health</span></div><div><b>Urgent, not important</b><span>Keep short: most messages and calls</span></div><div><b>Neither</b><span>Cut down: endless scrolling</span></div></div></div><div><h3>A balanced day</h3><ul><li>2–3 deep-study blocks in your best hours</li><li>One practice/test block</li><li>30 minutes of exercise or play</li><li>A short revision before sleep</li><li>Phone away while studying</li></ul></div></div></div>
  ${careersCard()}`}
/* Class 9-10: every stream (the stream is chosen after Class 10); a named stream: its own list; own subjects: the streams those subjects belong to */
function careersCard(){const id=STREAM&&STREAM.id,CN={nonmed:"Science with Maths (PCM)",med:"Science with Biology (PCB)",com:"Commerce",arts:"Humanities (Arts)",nda:"Defence"};let groups;
  if(CLS==="9"||CLS==="10")groups=["nonmed","med","com","arts"];
  else if(CAREERS[id])groups=[id];
  else{const has=r=>KEYS.some(k=>r.test(k));groups=[has(/^(math|phy)/)&&"nonmed",has(/^bio/)&&"med",has(/^(acc|bst)/)&&"com",has(/^(hist|pol|geo|psy|soc)/)&&"arts"].filter(Boolean);if(!groups.length)groups=["nonmed","med","com","arts"]}
  const one=groups.length===1,head=one&&CAREERS[id]?` (${STREAMS[id].name})`:"";
  return `<div class="card"><h2>Career paths after Class 12${head}</h2>${CLS==="9"||CLS==="10"?`<p class="note" style="margin-top:0">You choose your stream after Class 10. Here are the main paths from each one.</p>`:""}${one?`<ul>${CAREERS[groups[0]].map(c=>`<li>${c}</li>`).join("")}</ul>`:`<div class="skgrid">${groups.map(g=>`<div class="skcard"><b>${CN[g]}</b><ul>${CAREERS[g].map(c=>`<li>${c}</li>`).join("")}</ul></div>`).join("")}</div>`}<p class="note">Check entrance rules and dates on each official website (see Official links).</p></div>`}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.fzs){FZ.s=d.fzs;BT=null;FZ.st=null;FZ.m=null;FZ.w=null;clearInterval(FZ.iv);renderFun()}
  if(d.fzg!==undefined){FZ.g=d.fzg||null;BT=null;FZ.btch=null;FZ.st=null;FZ.m=null;FZ.w=null;FZ.tz=null;FZ.tzshow=false;clearInterval(FZ.iv);renderFun()}
  if(d.fzstart)speedStart();
  if(d.fztf&&FZ.st&&!FZ.st.done){const q=FZ.st.q[FZ.st.i],truth=q.show===q.a,ok=(d.fztf==="1")===truth;FZ.st.n++;if(ok)FZ.st.score++;FZ.st.fb=ok?"Right!":`Not quite — the answer is ${q.o[q.a]}.`;FZ.st.i=(FZ.st.i+1)%FZ.st.q.length;funPlay()}
  if(d.fzl!==undefined&&FZ.m){FZ.m.sel=+d.fzl;funPlay()}
  if(d.fzr!==undefined&&FZ.m){if(FZ.m.sel==null)return;if(+d.fzr===FZ.m.sel){FZ.m.done.push(FZ.m.sel)}else{FZ.m.wrong++;b.classList.add("bad");setTimeout(()=>b.classList.remove("bad"),400)}FZ.m.sel=null;if(+d.fzr===+d.fzr)setTimeout(funPlay,0)}
  if(d.fzagain){FZ.m=null;FZ.w=null;FZ.tz=null;FZ.tzshow=false;funPlay()}
  if(d.fzhint&&FZ.w){FZ.w.hint=true;funPlay()}
  if(d.fzskip&&FZ.w){FZ.w.res="The word is "+FZ.w.t[0];funPlay()}
  if(d.fzcheck&&FZ.w){const v=(document.getElementById("fzIn").value||"").trim().toUpperCase();FZ.w.res=v===FZ.w.t[0]?"Correct! 🎉":"Not quite — try again.";if(v===FZ.w.t[0])markActive();funPlay()}
  if(d.fztz){FZ.tzshow=true;funPlay()}
  if(d.rxb){if(d.rxb==="stop"){stopBreath();renderRelax();return}stopBreath();RX.b=d.rxb;RX.t=0;renderRelax();RX.iv=setInterval(breathTick,1000)}
  if(d.rxs)sound(d.rxs);
  if(d.rxjclear){journal="";store.set("bph_journal","");renderRelax()}});
document.addEventListener("input",e=>{if(e.target.dataset&&e.target.dataset.rxj){journal=e.target.value;store.set("bph_journal",journal)}});
document.addEventListener("change",e=>{if(e.target.dataset&&e.target.dataset.sk){if(e.target.checked)skD[e.target.dataset.sk]=1;else delete skD[e.target.dataset.sk];store.set("bph_skills",skD);renderSkills()}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="fzIn"){const b=document.querySelector("[data-fzcheck]");if(b)b.click()}});
/* ---------- PAPER LIBRARY: past papers stored inside the site (IndexedDB), opened in an in-site viewer ---------- */
let libIdx=store.get("bph_libidx",{}),ppScore=store.get("bph_ppscore",{});const LIBMEM=window.__LIBMEM||(window.__LIBMEM={});
function idb(){return new Promise((res,rej)=>{try{const r=indexedDB.open("bph_library",1);r.onupgradeneeded=()=>r.result.createObjectStore("files");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}})}
async function libPut(k,file){const rec={name:file.name,type:file.type||"",size:file.size,added:Date.now()};try{const db=await idb();await new Promise((res,rej)=>{const tx=db.transaction("files","readwrite");tx.objectStore("files").put(file,k);tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});rec.where="db"}catch(e){LIBMEM[k]=file;rec.where="mem"}libIdx[k]=rec;store.set("bph_libidx",libIdx);return rec}
async function libGet(k){if(LIBMEM[k])return LIBMEM[k];try{const db=await idb();return await new Promise((res,rej)=>{const q=db.transaction("files").objectStore("files").get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>rej(q.error)})}catch(e){return null}}
async function libDel(k){delete LIBMEM[k];try{const db=await idb();db.transaction("files","readwrite").objectStore("files").delete(k)}catch(e){}delete libIdx[k];store.set("bph_libidx",libIdx)}
function libCtl(k,label){const r=libIdx[k],id="lf-"+k.replace(/[^A-Za-z0-9]/g,""),K=escH(k),L=escH(label);const sc=ppScore[k];return r?`<span class="libctl"><button class="mini lib-open" data-libopen="${K}" data-libtitle="${L}" title="${escH(r.name)}">📄 Open${sc?` · ${escH(sc)}`:""}</button><button class="mini lib-x" data-libdel="${K}" aria-label="Remove the file for ${L}">✕</button></span>`:`<label class="mini lib-add" for="${id}" title="Add this paper (PDF or photo)">＋ Add<input type="file" id="${id}" accept="application/pdf,image/*" data-libadd="${K}" data-libtitle="${L}" class="sr"></label>`}
function libRefresh(){try{if(document.getElementById("tracker"))renderTracker()}catch(e){}try{renderAllX()}catch(e){}}
function libCount(prefix){return Object.keys(libIdx).filter(k=>k.startsWith(prefix)).length}
function loadPdfJs(){const get=()=>window.pdfjsLib||window["pdfjs-dist/build/pdf"];if(get())return Promise.resolve(get());const add=(src,id)=>new Promise((ok,bad)=>{const inl=document.getElementById(id),s=document.createElement("script");if(inl){s.textContent=inl.textContent;document.head.appendChild(s);ok()}else{s.src=src;s.onload=ok;s.onerror=()=>bad(new Error("Could not load the PDF viewer"));document.head.appendChild(s)}});
  return add("pdfjs-worker.js","lazy-pdfworker").then(()=>add("pdfjs.js","lazy-pdfjs")).then(()=>{const L=get();if(!L)throw new Error("PDF viewer missing");return L})}
let PPV=null;
function ppvTime(){if(!PPV)return "0:00";const s=Math.floor((PPV.acc+(PPV.run?Date.now()-PPV.t0:0))/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+":"+String(m).padStart(2,"0"):m)+":"+String(x).padStart(2,"0")}
function solvedKey(k){return k.startsWith("brd|")?["board",k.slice(4)]:["exam",k]}
function isSolved(k){const [t,kk]=solvedKey(k);return t==="board"?!!paperDone[kk]:!!pastD[kk]}
function setSolved(k,v){const [t,kk]=solvedKey(k);if(t==="board"){if(v)paperDone[kk]=true;else delete paperDone[kk];store.set("bph_papers",paperDone)}else{if(v)pastD[kk]=1;else delete pastD[kk];store.set("bph_pastpapers",pastD)}markActive()}
async function openPaper(k,title){closePaper();const file=await libGet(k);if(!file){alertBox("This file isn't on this device any more. Please add it again.");await libDel(k);libRefresh();return}
  const ov=document.createElement("div");ov.id="ppv";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label",String(title));
  ov.innerHTML=`<div class="ppbar"><button class="btn ghost small" data-ppclose="1" aria-label="Close paper">‹ Back</button><b class="pptitle">${escH(title)}</b><span class="tag pptime" id="ppTime">0:00</span><button class="btn small" data-pptimer="1">▶ Start timer</button><button class="btn ghost small" data-ppzoom="-1" aria-label="Zoom out">－</button><button class="btn ghost small" data-ppzoom="1" aria-label="Zoom in">＋</button><label class="ppsolved" for="ppDone"><input type="checkbox" id="ppDone" data-ppdone="${escH(k)}" ${isSolved(k)?"checked":""}> Solved</label><label for="ppScore" class="ppsc">Score <input id="ppScore" data-ppscore="${escH(k)}" value="${escH(ppScore[k]||"")}" placeholder="e.g. 62/80" size="7"></label></div><div class="ppbody" id="ppBody"><p class="note" style="text-align:center;padding:30px">Opening ${escH(file.name||"paper")}…</p></div>`;
  document.body.appendChild(ov);document.body.classList.add("v3open");PPV={k,run:false,acc:0,t0:0,z:1,iv:setInterval(()=>{const e=document.getElementById("ppTime");if(e)e.textContent=ppvTime()},1000)};
  const body=document.getElementById("ppBody");
  try{if((file.type||"").startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(file.name||"")){const url=URL.createObjectURL(file);PPV.url=url;body.innerHTML=`<img src="${url}" alt="${escH(title)}" class="ppimg">`;return}
    const L=await loadPdfJs(),buf=await file.arrayBuffer(),pdf=await L.getDocument({data:new Uint8Array(buf),isEvalSupported:false}).promise;if(!PPV||PPV.k!==k)return;body.innerHTML=`<p class="note" style="text-align:center;margin:6px 0">${pdf.numPages} page${pdf.numPages>1?"s":""}</p>`;
    const dpr=Math.min(2,window.devicePixelRatio||1);for(let i=1;i<=pdf.numPages;i++){if(!PPV||PPV.k!==k)return;const page=await pdf.getPage(i),vp0=page.getViewport({scale:1}),w=Math.min(body.clientWidth-16,900),sc=w/vp0.width,vp=page.getViewport({scale:sc*dpr*1.5}),cv=document.createElement("canvas");cv.width=vp.width;cv.height=vp.height;cv.className="pppage";cv.setAttribute("aria-label","Page "+i);cv.style.width=Math.round(w*PPV.z)+"px";body.appendChild(cv);await page.render({canvasContext:cv.getContext("2d"),viewport:vp}).promise}}
  catch(e){console.warn(e);body.innerHTML=`<div class="empty">Couldn't open this file here (${(e&&e.message)||"unknown error"}). Make sure it is a PDF or an image.</div>`}}
function closePaper(){if(!PPV){const o=document.getElementById("ppv");if(o)o.remove();return}clearInterval(PPV.iv);if(PPV.url)URL.revokeObjectURL(PPV.url);PPV=null;const o=document.getElementById("ppv");if(o)o.remove();document.body.classList.remove("v3open")}
document.addEventListener("change",async e=>{const d=e.target.dataset;
  if(d.libadd){const f=e.target.files&&e.target.files[0];if(!f)return;if(f.size>60*1024*1024){alertBox("That file is larger than 60 MB. Please use a smaller PDF.");return}const rec=await libPut(d.libadd,f);libRefresh();alertBox(rec.where==="db"?`Added "${f.name}". Tap 📄 Open to solve it inside the site.`:`Added for this visit only — this browser can't keep files. Save the site from Downloads and open it in Chrome to keep papers.`)}
  if(d.ppdone){setSolved(d.ppdone,e.target.checked);libRefresh()}
  if(d.ppscore){ppScore[d.ppscore]=e.target.value.trim();if(!ppScore[d.ppscore])delete ppScore[d.ppscore];store.set("bph_ppscore",ppScore);libRefresh()}});
document.addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.libopen)openPaper(d.libopen,d.libtitle||"Paper");
  if(d.libdel){if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Remove?";setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent="✕"}},2500);return}await libDel(d.libdel);libRefresh()}
  if(d.ppclose)closePaper();
  if(d.pptimer&&PPV){if(PPV.run){PPV.acc+=Date.now()-PPV.t0;PPV.run=false;b.textContent="▶ Resume timer"}else{PPV.t0=Date.now();PPV.run=true;b.textContent="⏸ Pause timer"}}
  if(d.ppzoom&&PPV){PPV.z=Math.max(0.6,Math.min(3,PPV.z*(d.ppzoom==="1"?1.25:0.8)));const body=document.getElementById("ppBody");document.querySelectorAll(".pppage").forEach(c=>{const base=Math.min(body.clientWidth-16,900);c.style.width=Math.round(base*PPV.z)+"px"});const im=document.querySelector(".ppimg");if(im)im.style.width=Math.round(100*PPV.z)+"%"}});
document.addEventListener("keydown",e=>{if(PPV&&e.key==="Escape")closePaper()});
/* =====================================================================
   STUDY UPGRADES
   1. Due Today: spaced revision queue (+1, +3, +7, +14, +30 days)
   2. Mistake root-cause tags + "Why you lose marks" summary
   3. Time & section breakdown for mock tests and board papers
   4. Practicals, viva & project tracker
   5. High-Yield Revision Mode (clean view + print)
   Saved keys (all start with bph_, so backups, restores and accounts include them):
   bph_srs, bph_srslog, bph_mtag, bph_tbreak, bph_prac, bph_pracst, bph_hyset
   ===================================================================== */
var addDays=(k,n)=>{const d=new Date(k+"T00:00:00");d.setDate(d.getDate()+n);return dateKey(d)};
var prettyDay=k=>new Date(k+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short"});
var curSubs=()=>MODE==="board"?KEYS.slice():modeSubjects();
var subName=s=>SUBJ[s]?SUBJ[s].name:s;
var practiseEx=()=>MODE==="board"?"brd":CUREX();

/* ---------- 1. DUE TODAY: spaced revision ---------- */
var SRS_INT=[1,3,7,14,30];
var srs=store.get("bph_srs",{});
var srsSave=()=>store.set("bph_srs",srs);
function chFlat(s){const S=SUBJ[s],out=[];if(!S||!S.units)return out;S.units.forEach((u,ui)=>u[2].forEach((x,ci)=>out.push({ui,ci,n:String(x).replace(/\s*\(\d+\)$/,"")})));return out}
function chDone(s,ui,ci){const S=SUBJ[s];return !!(S&&S.cols&&S.cols.length)&&S.cols.every((y,k)=>done[ck(s,ui,ci,k)])}
function srsSources(){const set=new Set(curSubs()),out=[],have=new Set();
  const addQ=(id,why,ts)=>{const key="q:"+id;let it=null;try{it=getItem(id)}catch(e){}if(!it||!set.has(it.s))return;if(have.has(key)){const x=out.find(o=>o.key===key);if(x&&!x.why.includes(why))x.why.push(why);return}have.add(key);out.push({key,kind:"q",id,s:it.s,it,why:[why],base:ts?dateKey(new Date(ts)):null})};
  Object.keys(mist).forEach(id=>addQ(id,"Answered wrong",mist[id]));
  Object.keys(bst).forEach(id=>{const b=bst[id];if(b&&b.st==="rev")addQ(id,"Revise again",null)});
  Object.keys(bst).forEach(id=>{const b=bst[id];if(b&&b.bm)addQ(id,"Starred",null)});
  if(MODE==="board"){[...set].forEach(s=>chFlat(s).forEach((c,i)=>{if(chDone(s,c.ui,c.ci))out.push({key:"c:"+s+"|"+i,kind:"c",s,i,n:c.n,why:["Chapter completed"],base:null})}))}
  else Object.keys(seen).forEach(k=>{const [s,n]=k.split("|");if(!set.has(s))return;const i=ALLCH(s).indexOf(n);if(i<0||have.has("c:"+s+"|"+i))return;have.add("c:"+s+"|"+i);out.push({key:"c:"+s+"|"+i,kind:"c",s,i,n,why:["Chapter practised"],base:dateKey(new Date(seen[k]))})});
  return out}
function srsSync(){const today=todayKey(),src=srsSources(),first=!srs.__init;let ch=false;
  src.forEach(x=>{let r=srs[x.key];
    if(!r){r=srs[x.key]={l:0,due:first?today:addDays(x.base&&x.base<today?x.base:today,1),n:0,h:[]};if(x.base&&x.base<today&&!first&&addDays(x.base,1)<today)r.due=today;ch=true}
    if(x.kind==="q"&&mist[x.id]&&r.last&&mist[x.id]>r.last&&(r.m||r.l>0)){r.l=0;r.m=0;r.due=addDays(dateKey(new Date(mist[x.id])),1);ch=true}});
  if(first){srs.__init=today;ch=true}
  if(ch)srsSave();return src}
function dueList(){const today=todayKey();return srsSync().map(x=>Object.assign(x,{r:srs[x.key]})).filter(x=>x.r&&!x.r.m&&x.r.due&&x.r.due<=today).sort((a,b)=>a.r.due<b.r.due?-1:a.r.due>b.r.due?1:0)}
function srsMark(key,good){const r=srs[key];if(!r)return null;const today=todayKey();r.n=(r.n||0)+1;r.last=Date.now();(r.h=r.h||[]).push([today,good?1:0]);if(r.h.length>12)r.h=r.h.slice(-12);
  if(good){r.l=(r.l||0)+1;if(r.l>=SRS_INT.length){r.m=1;r.due=null}else r.due=addDays(today,SRS_INT[r.l])}else{r.l=0;r.m=0;r.due=addDays(today,1)}
  srsSave();const lg=store.get("bph_srslog",{});lg[today]=(lg[today]||0)+1;store.set("bph_srslog",lg);markActive();return r}
function dueCardHTML(){let n=0;try{n=dueList().length}catch(e){return ""}if(!n)return "";return `<div class="duecard"><div><b>${n}</b> to revise today</div><span class="note" style="margin:0">Questions and chapters coming back on your revision schedule.</span><button class="btn small" data-go="due">Review now</button></div>`}
var DUEALL=false;const DUEOPEN={};
function dueQCard(x){const it=x.it,open=DUEOPEN[x.key],r=x.r,late=r.due<todayKey()?Math.round((new Date(todayKey())-new Date(r.due))/864e5):0;
  return `<div class="q duecardq" style="--c:${C(it.s)}"><div class="qhead"><span class="tag">${subName(it.s)}</span>${it.chn?`<span class="tag">${escH(it.chn)}</span>`:""}${x.why.map(w=>`<span class="tag ${w==="Answered wrong"?"warn":""}">${w}</span>`).join("")}<span class="tag">${r.n?`Review ${r.n+1}`:"First review"}${late?` · ${late} day${late>1?"s":""} late`:""}</span></div><div class="qt">${it.q}</div>${it.o?`<div class="duopts">${it.o.map((o,j)=>`<div class="opt ${open&&j===it.a?"right":""}">${L(j)}. ${o}</div>`).join("")}</div>`:""}${open?`<div class="ans">${it.o&&it.a!=null?`<b>Answer: ${L(it.a)}.</b> `:"<b>Answer:</b> "}${it.sol||""}</div>`:""}${mtagHTML(it)}<div class="row" style="margin-top:10px"><button class="btn ghost small" data-dueans="${escH(x.key)}">${open?"Hide answer":"Show answer"}</button><button class="btn small" data-srsok="${escH(x.key)}">Reviewed</button><button class="btn ghost small" data-srsno="${escH(x.key)}">Needs more practice</button></div></div>`}
function dueCCard(x){const r=x.r,ex=practiseEx(),ok=EXAMS[ex]&&ALLCH(x.s).length>x.i;
  return `<div class="q duecardq" style="--c:${C(x.s)}"><div class="qhead"><span class="tag">${subName(x.s)}</span><span class="tag">${x.why[0]}</span><span class="tag">${r.n?`Review ${r.n+1}`:"First review"}</span></div><div class="qt"><b>${escH(x.n)}</b></div><p class="note" style="margin:4px 0 0">Recall the main ideas and formulas from memory, then check them. Practise a few questions if it feels shaky.</p><div class="row" style="margin-top:10px">${ok?`<button class="btn ghost small" data-weakgo="${ex}|${x.s}|${x.i}">Practise 10</button>`:""}<button class="btn ghost small" data-hygo="${x.s}|${x.i}">High-yield view</button><button class="btn small" data-srsok="${escH(x.key)}">Reviewed</button><button class="btn ghost small" data-srsno="${escH(x.key)}">Needs more practice</button></div></div>`}
function renderDue(){const box=document.getElementById("dueBox");if(!box)return;const list=dueList(),today=todayKey();
  const qs=list.filter(x=>x.kind==="q"),cs=list.filter(x=>x.kind==="c"),CQ=20,CC=5,sq=DUEALL?qs:qs.slice(0,CQ),sc=DUEALL?cs:cs.slice(0,CC);
  const lg=store.get("bph_srslog",{}),wk=[...Array(7)].reduce((a,_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return a+(lg[dateKey(d)]||0)},0);
  const live=Object.entries(srs).filter(([k,r])=>k!=="__init"&&r&&typeof r==="object");const soon=live.filter(([k,r])=>!r.m&&r.due>today&&r.due<=addDays(today,7)).length,mast=live.filter(([k,r])=>r.m).length;
  const nextDue=live.filter(([k,r])=>!r.m&&r.due>today).map(([k,r])=>r.due).sort()[0];
  box.innerHTML=`<div class="tiles"><div class="tile" style="--c:var(--hl)"><b>${list.length}</b><span>due now</span></div><div class="tile" style="--c:var(--good)"><b>${lg[today]||0}</b><span>reviewed today</span></div><div class="tile" style="--c:var(--phy)"><b>${soon}</b><span>coming in 7 days</span></div><div class="tile" style="--c:var(--chem)"><b>${mast}</b><span>mastered</span></div></div>
  <div class="card"><h2>How it works</h2><p class="note" style="margin:0">Questions you answer wrong, star or mark "Revise again", and chapters you ${MODE==="board"?"finish in the syllabus checklist":"practise"}, come back after <b>1, 3, 7, 14 and 30 days</b>. Tap <b>Reviewed</b> if you remembered it: it comes back later. Tap <b>Needs more practice</b> to see it again tomorrow. After the 30-day review it counts as mastered. ${wk?`You've done <b>${wk}</b> review${wk>1?"s":""} this week.`:""}</p></div>
  ${list.length?"":`<div class="empty">Nothing is due today.${nextDue?` Next review: <b>${prettyDay(nextDue)}</b>.`:" Questions you get wrong, star or mark \"Revise again\" will appear here on their review day."}</div>`}
  ${sc.length?`<h2 class="dueh">Chapters to revise (${cs.length})</h2><div class="qlist">${sc.map(dueCCard).join("")}</div>`:""}
  ${sq.length?`<h2 class="dueh">Questions to revise (${qs.length})</h2><div class="qlist">${sq.map(dueQCard).join("")}</div>`:""}
  ${(qs.length>CQ||cs.length>CC)&&!DUEALL?`<div class="row" style="justify-content:center"><button class="btn ghost" data-dueall="1">Show all ${list.length} due items</button></div><p class="note" style="text-align:center">Today's list shows the oldest ${CQ} questions and ${CC} chapters first, so it stays manageable.</p>`:""}
  ${mtagSummaryHTML("due")}`}

/* ---------- 2. MISTAKE ROOT-CAUSE TAGS ---------- */
var MTAGS=[["calc","Calculation slip"],["concept","Concept / formula gap"],["misread","Misread the question"],["time","Time pressure"]];
var mtag=store.get("bph_mtag",{});
function mtagHTML(it){if(!it||!it.id)return "";const cur=(mtag[it.id]||{}).t;return `<div class="mtags" role="group" aria-label="Why did you get this wrong?"><span class="mtl">Why wrong?</span>${MTAGS.map(([k,l])=>`<button type="button" class="mtag ${cur===k?"on":""}" data-mtag="${escH(it.id)}" data-mt="${k}" data-ms="${escH(it.s||"")}" data-mc="${escH(it.chn||"")}" aria-pressed="${cur===k}">${l}</button>`).join("")}</div>`}
var MTIP={calc:"Write every step, and check signs, units and powers of ten before you move on.",concept:"Re-read the NCERT section and the formula sheet for those chapters, then redo the questions.",misread:"Underline what the question asks (words like 'not', 'incorrect', 'only', and the unit) before answering.",time:"Practise timed sections, and skip a question you're stuck on, then come back to it."};
function mtagSummaryHTML(scope){return `<div class="card" data-mtsum="${scope}">${mtagSummaryInner()}</div>`}
function mtagSummaryInner(){const set=new Set(curSubs()),vals=Object.values(mtag).filter(v=>v&&v.t&&(!v.s||set.has(v.s))),untag=Object.keys(mist).filter(id=>!mtag[id]).length;
  if(!vals.length)return `<h2>Why you lose marks</h2><p class="note" style="margin:0">Tag wrong answers with a reason: Calculation slip, Concept / formula gap, Misread the question or Time pressure. Look for the "Why wrong?" buttons on wrong answers in tests, the Revision list and Due today. Your most common reasons will show here.</p>`;
  const cnt={};vals.forEach(v=>cnt[v.t]=(cnt[v.t]||0)+1);const tot=vals.length,rows=MTAGS.map(([k,l])=>[k,l,cnt[k]||0]).sort((a,b)=>b[2]-a[2]),top=rows[0];
  const bySub={};vals.forEach(v=>{if(v.s)(bySub[v.s]=bySub[v.s]||{})[v.t]=(bySub[v.s][v.t]||0)+1});
  const byCh={};vals.filter(v=>v.t===top[0]&&v.c).forEach(v=>{const k=v.s+"|"+v.c;byCh[k]=(byCh[k]||0)+1});const topCh=Object.entries(byCh).sort((a,b)=>b[1]-a[1]).slice(0,3);
  return `<h2>Why you lose marks</h2><p class="note" style="margin-top:0">From ${tot} tagged question${tot>1?"s":""}. Biggest reason: <b>${top[1]}</b> (${Math.round(top[2]*100/tot)}%). ${MTIP[top[0]]}</p>
  <div class="mtbars">${rows.map(([k,l,n])=>`<div class="mtbar"><span>${l}</span><div class="bar"><i style="width:${Math.round(n*100/tot)}%"></i></div><b>${n}</b></div>`).join("")}</div>
  ${Object.keys(bySub).length?`<p class="note">${Object.entries(bySub).map(([s,o])=>{const t=Object.entries(o).sort((a,b)=>b[1]-a[1])[0];return `<b style="color:${C(s)}">${subName(s)}</b>: mostly ${MTAGS.find(x=>x[0]===t[0])[1].toLowerCase()} (${t[1]})`}).join(" · ")}</p>`:""}
  ${topCh.length?`<p class="note" style="margin:0">"${top[1]}" happens most in: ${topCh.map(([k,n])=>{const [s,c]=k.split("|");return `${escH(c)} (${subName(s)}, ${n})`}).join("; ")}.</p>`:""}
  ${untag?`<p class="note" style="margin:8px 0 0">${untag} wrong answer${untag>1?"s are":" is"} not tagged yet. <button class="linkbtn" data-go="mistakes">Tag them in the Revision list</button></p>`:""}`}
function refreshMtag(id){document.querySelectorAll(".mtag").forEach(x=>{if(x.dataset.mtag!==id)return;const on=!!(mtag[id]&&mtag[id].t===x.dataset.mt);x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on))});document.querySelectorAll("[data-mtsum]").forEach(el=>{el.innerHTML=mtagSummaryInner()})}

/* ---------- 3. TIME & SECTION BREAKDOWN ---------- */
var tbreak=store.get("bph_tbreak",[]);
function saveBreak(b){if(!b)return;const i=tbreak.findIndex(x=>x.id===b.id);if(i>=0)tbreak[i]=b;else tbreak.push(b);tbreak=tbreak.slice(-60);store.set("bph_tbreak",tbreak)}
function mkClock(){if(!MK||MK.done)return;const now=Date.now();MK.qt=MK.qt||[];if(MK.tc!=null&&MK.tl)MK.qt[MK.tc]=(MK.qt[MK.tc]||0)+(now-MK.tl);MK.tc=MK.cur;MK.tl=now}
function mkBreak(){if(!MK||!MK.done)return null;const qt=MK.qt||[],secs=MK.parts.map(p=>({name:p.l,t:0,n:0,att:0,got:0,max:0})),chs={};
  MK.qs.forEach((q,i)=>{const s=secs[q.part],r=MK.res[i]||{st:"u",s:0},t=Math.round((qt[i]||0)/1000);s.t+=t;s.n++;if(r.st!=="u")s.att++;s.got+=r.s;s.max+=mkMax(q);
    const k=q.s+"|"+(q.chn||"General"),c=chs[k]=chs[k]||{s:q.s,n:q.chn||"General",got:0,max:0,q:0};c.got+=Math.max(0,r.s);c.max+=mkMax(q);c.q++});
  secs.forEach(s=>s.got=Math.round(s.got*100)/100);
  const slow=MK.qs.map((q,i)=>({i,t:Math.round((qt[i]||0)/1000),st:(MK.res[i]||{}).st||"u",n:q.chn||"",s:q.s})).filter(x=>x.t>0).sort((a,b)=>b.t-a.t).slice(0,5);
  return {id:"m:"+MK.t0,kind:"mock",title:MK.title,s:MK.ex,at:MK.t0,total:Math.round(((MK.t1||Date.now())-MK.t0)/1000),secs,chs:Object.values(chs),slow}}
function exTrack(){if(!EX||EX.submitted||document.hidden)return;const sec=document.getElementById("exam");if(!sec||!sec.classList.contains("on"))return;const hs=[...document.querySelectorAll("#examBox .sechead[data-si]")];if(!hs.length)return;const mid=window.innerHeight*0.45;let si=+hs[0].dataset.si;hs.forEach(h=>{if(h.getBoundingClientRect().top<=mid)si=+h.dataset.si});EX.st=EX.st||{};EX.st[si]=(EX.st[si]||0)+1}
function exBreak(){if(!EX)return null;const st=EX.st||{},secs=[],chs={};
  EX.sections.forEach((sec,si)=>{const x={name:"Section "+sec.name+(sec.desc?": "+sec.desc:""),t:st[si]||0,n:sec.items.length,att:0,got:0,max:sec.items.length*sec.each,sg:0,sm:0,sp:0};
    sec.items.forEach((it,qi)=>{const k=si+"-"+qi;let g=0,ans=false,marked=true;
      if(it.o){ans=EX.ans[k]!==undefined;g=EX.ans[k]===it.a?sec.each:0}
      else{ans=!!((EX.txt[k]||"").trim())||EX.self[k]!==undefined;if(EX.self[k]!==undefined){g=EX.self[k];x.sg+=g;x.sm+=sec.each}else{x.sp++;marked=false}}
      if(ans)x.att++;x.got+=g;const ck2=it.s+"|"+(it.chn||"General"),c=chs[ck2]=chs[ck2]||{s:it.s,n:it.chn||"General",got:0,max:0,q:0};if(marked){c.got+=g;c.max+=sec.each}c.q++});
    secs.push(x)});
  return {id:"p:"+EX.started,kind:"paper",title:EX.title,s:EX.s,at:EX.started,total:Math.max(0,EX.mins*60-EX.left),secs,chs:Object.values(chs),slow:[]}}
var fmtSec=t=>t<1?"under 1 s":t>=3600?`${Math.floor(t/3600)} h ${Math.round(t%3600/60)} min`:t>=60?`${Math.floor(t/60)} min ${t%60?(t%60)+" s":""}`.trim():`${t} s`;
function tbCard(b){if(!b)return "";const paper=b.kind==="paper",anyT=b.secs.some(s=>s.t>0);
  const low=b.chs.filter(c=>c.max>0).map(c=>Object.assign({p:Math.round(c.got*100/c.max)},c)).sort((a,b2)=>a.p-b2.p).slice(0,5);
  const slowSec=anyT&&b.secs.filter(s=>s.att).length>1?b.secs.filter(s=>s.att).map(s=>Object.assign({avg:Math.round(s.t/Math.max(1,s.att))},s)).sort((a,c)=>c.avg-a.avg)[0]:null;
  const sg=b.secs.reduce((a,s)=>a+(s.sg||0),0),sm=b.secs.reduce((a,s)=>a+(s.sm||0),0),sp=b.secs.reduce((a,s)=>a+(s.sp||0),0);
  return `<div class="card tbcard"><h2>Time and section breakdown</h2><p class="note" style="margin-top:0">Total time: <b>${fmtSec(b.total)}</b>.${slowSec?` Slowest section: <b>${escH(slowSec.name)}</b> at about ${fmtSec(slowSec.avg)} per question.`:""}${paper?" Section time is estimated from which section was on your screen.":""}</p>
  <div class="tablewrap" tabindex="0" role="region" aria-label="Table: scroll sideways to see all of it"><table><thead><tr><th>Section</th><th class="c">Time</th><th class="c">Done</th><th class="c">Per question</th><th class="c">Marks</th>${paper?`<th class="c">Written (self-marked)</th>`:""}</tr></thead><tbody>${b.secs.map(s=>`<tr><td>${escH(s.name)}</td><td class="c num">${s.t?fmtSec(s.t):"—"}</td><td class="c num">${s.att} of ${s.n}</td><td class="c num">${s.t&&s.att?fmtSec(Math.round(s.t/s.att)):"—"}</td><td class="c num">${s.got} of ${s.max}</td>${paper?`<td class="c num">${s.sm?`${s.sg} of ${s.sm}`:"—"}${s.sp?` · ${s.sp} to mark`:""}</td>`:""}</tr>`).join("")}</tbody></table></div>
  ${paper&&(sm||sp)?`<p class="note">Written answers: ${sm?`you gave yourself <b>${sg} of ${sm}</b> marks (${Math.round(sg*100/sm)}%)`:"none marked yet"}${sp?`; ${sp} still to self-mark below`:""}.</p>`:""}
  ${b.slow&&b.slow.length?`<h3>Slowest questions</h3><ul class="reslist">${b.slow.map(x=>`<li><span>Q${x.i+1}${x.n?` · ${escH(x.n)}`:""}</span><b>${fmtSec(x.t)} · ${{c:"correct",w:"wrong",p:"partly correct",u:"skipped"}[x.st]||""}</b></li>`).join("")}</ul>`:""}
  ${low.length?`<h3>Lowest-scoring chapters in this test</h3><ul class="reslist">${low.map(c=>`<li><span>${escH(c.n)} <small class="note">· ${subName(c.s)}</small></span><b>${Math.round(c.got*10)/10} of ${c.max} (${c.p}%)</b></li>`).join("")}</ul>`:""}</div>`}
function tbInsightsHTML(){const set=new Set(curSubs()),exs=MODE==="board"?["brd"]:(MODE==="jee"?["jee","jeeadv"]:[CUREX()]);
  const list=tbreak.filter(b=>b.kind==="paper"?(MODE==="board"&&set.has(b.s)):exs.includes(b.s)).slice(-20);
  if(!list.length)return `<div class="card"><h2>Time and section breakdown</h2><p class="note" style="margin:0">Take a ${MODE==="board"?(BOARDCLS()?"chapter test or a full board paper":"chapter test or a full practice paper"):"mock test"}. Time per section, speed per question and chapter-wise marks will collect here, so you can spot slow sections and low-scoring chapters.</p></div>`;
  const recent=list.slice(-6).reverse(),secAgg={},chAgg={};let sg=0,sm=0,sp=0;
  list.forEach(b=>{b.secs.forEach(s=>{if(!s.t||!s.att)return;const a=secAgg[s.name]=secAgg[s.name]||{t:0,q:0,got:0,max:0};a.t+=s.t;a.q+=s.att;a.got+=Math.max(0,s.got);a.max+=s.max;sg+=s.sg||0;sm+=s.sm||0;sp+=s.sp||0});b.chs.forEach(c=>{if(!c.max)return;const k=c.s+"|"+c.n,a=chAgg[k]=chAgg[k]||{s:c.s,n:c.n,got:0,max:0,t:0};a.got+=c.got;a.max+=c.max;a.t++})});
  const slow=Object.entries(secAgg).map(([n,a])=>({n,avg:Math.round(a.t/a.q),p:a.max?Math.round(a.got*100/a.max):0})).sort((a,b)=>b.avg-a.avg).slice(0,5);
  const lowCh=Object.values(chAgg).filter(a=>a.max>=2).map(a=>Object.assign({p:Math.round(a.got*100/a.max)},a)).sort((a,b)=>a.p-b.p).slice(0,6),ex=practiseEx();
  return `<div class="card"><h2>Time and section breakdown</h2><p class="note" style="margin-top:0">From your last ${list.length} test${list.length>1?"s":""}.${sm?` Written answers you self-marked: <b>${Math.round(sg*100/sm)}%</b> of marks.`:""}${sp?` ${sp} written answer${sp>1?"s are":" is"} still not self-marked.`:""}</p>
  <div class="tablewrap" tabindex="0" role="region" aria-label="Table: scroll sideways to see all of it"><table><thead><tr><th>Test</th><th class="c">Date</th><th class="c">Time</th><th class="c">Score</th></tr></thead><tbody>${recent.map(b=>{const g=b.secs.reduce((a,s)=>a+s.got,0),m=b.secs.reduce((a,s)=>a+s.max,0);return `<tr><td>${escH(b.title)}</td><td class="c">${new Date(b.at).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}</td><td class="c num">${fmtSec(b.total)}</td><td class="c num">${m?Math.round(Math.max(0,g)*100/m):0}%</td></tr>`}).join("")}</tbody></table></div>
  ${slow.length?`<h3>Slowest sections (time per question)</h3><ul class="reslist">${slow.map(x=>`<li><span>${escH(x.n)}</span><b>${fmtSec(x.avg)} · ${x.p}% marks</b></li>`).join("")}</ul>`:""}
  ${lowCh.length?`<h3>Lowest-scoring chapters across tests</h3><ul class="reslist">${lowCh.map(c=>{const i=ALLCH(c.s).indexOf(c.n);return `<li><span>${escH(c.n)} <small class="note">· ${subName(c.s)} · ${c.t} test${c.t>1?"s":""}</small></span><span class="row" style="gap:6px;flex-wrap:nowrap"><b>${c.p}%</b>${i>=0&&EXAMS[ex]?`<button class="mini" data-weakgo="${ex}|${c.s}|${i}">Practise 10</button>`:""}</span></li>`}).join("")}</ul>`:""}</div>`}
function renderInsights(where){const id={stats:"insStats",weak:"insWeak",rev:"insRev"}[where];const el=document.getElementById(id);if(!el)return;el.innerHTML=where==="rev"?mtagSummaryHTML("rev"):mtagSummaryHTML(where)+tbInsightsHTML()}

/* ---------- 4. PRACTICALS, VIVA & PROJECT TRACKER ---------- */
var PR_STEPS={exp:[["p","Performed"],["w","In file"],["sg","Checked"],["v","Viva-ready"]],act:[["p","Done"],["w","In file"],["v","Viva-ready"]],gen:[["d","Done"]],proj:[["d","Done"]]};
var PR_KIND={exp:"Experiments",act:"Activities and spotting",gen:"Practical file and viva",proj:"Project milestones"};
var PR_PROJ=["Choose a topic and get it approved","Collect information, data or observations","Write the first draft","Final file ready (cover, certificate, index, bibliography)","Submit to your teacher","Viva or presentation done"];
var PR_DEF={
  phy:{exp:["Resistivity of a wire from a V–I graph","Resistance of a wire using a metre bridge","Laws of combination of resistances using a metre bridge","Galvanometer resistance (half-deflection) and figure of merit","Convert a galvanometer into a voltmeter","Convert a galvanometer into an ammeter","Frequency of AC mains with a sonometer","Focal length of a concave mirror (u–v method)","Focal length of a convex mirror using a convex lens","Focal length of a convex lens (u–v or 1/u–1/v graph)","Focal length of a concave lens using a convex lens","Angle of minimum deviation of a prism (i–d graph)","Refractive index of a glass slab with a travelling microscope","Refractive index of a liquid with a convex lens and plane mirror","I–V characteristics of a p-n junction diode","Characteristic curve of a Zener diode and breakdown voltage"],act:["Household circuit with bulbs, switches and fuse","Identify components in a mixed collection (multimeter)","Use a multimeter to check continuity and measure resistance","Refraction and lateral shift through a glass slab","Polarisation of light with two Polaroids","Diffraction of light through a thin slit"],gen:["Practical file complete and signed","Learn common viva questions: aim, principle, formula, precautions, sources of error"],proj:true},
  chem:{exp:["Titration: molarity of KMnO₄ using standard oxalic acid","Titration: molarity of KMnO₄ using standard Mohr's salt","Salt analysis: one cation and one anion (practise at least 6 salts)","Rate of reaction: sodium thiosulphate and HCl (concentration, temperature)","Cell potential of Zn/Cu cell with concentration","Paper chromatography of leaf/flower pigments (Rf values)","Preparation of a double salt (Mohr's salt or potash alum)","Preparation of an organic compound (e.g. acetanilide, p-nitroacetanilide)","Tests for functional groups (alcohol, phenol, aldehyde, ketone, acid, amine)","Tests for carbohydrates, fats and proteins"],gen:["Practical file complete and signed","Learn common viva questions: indicators, end points, reagents, precautions"],proj:true},
  bio:{exp:["Pollen germination on a slide","Plant population density by quadrat method","Plant population frequency by quadrat method","Mitosis in onion root tip (temporary mount)","Isolation of DNA from plant material"],act:["Spotting: flowers adapted to different pollinators","Spotting: pollen germination on stigma","Spotting: T.S. of testis and ovary (gamete development)","Spotting: meiosis in onion bud or grasshopper testis","Spotting: T.S. of blastula","Pedigree charts (colour blindness, widow's peak)","Controlled pollination: emasculation, tagging, bagging","Disease-causing organisms (Ascaris, Entamoeba, Plasmodium, ringworm fungus)","Symbiotic association (root nodules)","Plants and animals of xeric and aquatic habitats"],gen:["Practical file complete and signed","Learn common viva questions on each slide and specimen"],proj:true},
  math:{act:["Lab activities written in the activity file"],gen:["Activity file checked by teacher"],proj:true},
  eng:{gen:["Speaking and listening assessment: practise speaking for 2 minutes","Listening practice","Project file"],proj:true},
  geo:{act:["Data: sources and compilation","Data processing (central tendency, dispersion, correlation)","Graphical representation (graphs, diagrams, maps)","Spatial information technology (GIS, GPS basics)"],gen:["Practical record complete","Map work practice","Viva preparation"],proj:true},
  psy:{act:["Psychological tests administered and reported","Case profile prepared"],gen:["Practical file complete","Viva preparation"],proj:true},
  paint:{gen:["Practical portfolio or sketch file","Practise the practical exam drawing in time"],proj:false},
  mus:{gen:["Practical file or notation book","Practise ragas and talas for the practical exam","Viva preparation"],proj:false}
};
var pracCfg=store.get("bph_prac",{}),pracSt=store.get("bph_pracst",{}),PRS=null,PREDIT=false;
function prItems(s){const d=PR_DEF[s]||{gen:["Project or practical file complete","Viva preparation"],proj:true},cfg=pracCfg[s]||{},del=new Set(cfg.del||[]),out=[];
  ["exp","act","gen"].forEach(k=>(d[k]||[]).forEach((t,i)=>out.push({id:s+":"+k+i,t,k})));
  if(d.proj!==false)PR_PROJ.forEach((t,i)=>out.push({id:s+":pj"+i,t,k:"proj"}));
  (cfg.add||[]).forEach(x=>out.push(x));return out.filter(x=>!del.has(x.id))}
function prProgress(s){let t=0,d=0;prItems(s).forEach(x=>{const st=pracSt[x.id]||{};PR_STEPS[x.k].forEach(([k])=>{t++;if(st[k])d++})});return {t,d,p:t?Math.round(d*100/t):0}}
function prDeadlines(){const out=[];curSubs().forEach(s=>prItems(s).forEach(x=>{const st=pracSt[x.id]||{};if(st.due&&!PR_STEPS[x.k].every(([k])=>st[k]))out.push({s,x,due:st.due})}));return out.sort((a,b)=>a.due<b.due?-1:1)}
function renderPract(){const box=document.getElementById("practBox");if(!box)return;const subs=curSubs();if(!PRS||!subs.includes(PRS))PRS=subs[0];const s=PRS,today=todayKey(),dl=prDeadlines().slice(0,6);
  const items=prItems(s),pg=prProgress(s);
  const row=x=>{const st=pracSt[x.id]||{},all=PR_STEPS[x.k].every(([k])=>st[k]),late=st.due&&st.due<today&&!all;return `<div class="prrow ${all?"done":""}"><div class="prt"><span>${escH(x.t)}</span>${st.due?`<small class="note ${late?"late":""}">${late?"Overdue · ":"Due "}${prettyDay(st.due)}</small>`:""}</div><div class="prsteps">${PR_STEPS[x.k].map(([k,l])=>`<label class="prchk" for="pr-${escH(x.id)}-${k}"><input type="checkbox" id="pr-${escH(x.id)}-${k}" data-prid="${escH(x.id)}" data-prk="${k}" ${st[k]?"checked":""}> ${l}</label>`).join("")}${x.k==="proj"||PREDIT?`<label class="prdate" for="prd-${escH(x.id)}"><span class="sr">Due date for ${escH(x.t)}</span><input type="date" id="prd-${escH(x.id)}" data-prdue="${escH(x.id)}" value="${escH(st.due||"")}"></label>`:""}${PREDIT?`<button class="mini" data-prdel="${escH(x.id)}" aria-label="Remove ${escH(x.t)}">✕</button>`:""}</div></div>`};
  box.innerHTML=`<div class="card"><h2>Overview</h2><div class="prov">${subs.map(k=>{const p=prProgress(k);return `<button class="prsub ${k===s?"on":""}" style="--c:${C(k)}" data-prs="${k}"><span>${subName(k)}</span><div class="bar"><i style="width:${p.p}%"></i></div><b>${p.p}%</b></button>`}).join("")}</div>
   ${dl.length?`<h3>Coming up</h3><ul class="reslist">${dl.map(d=>`<li><span>${escH(d.x.t)} <small class="note">· ${subName(d.s)}</small></span><b class="${d.due<today?"late":""}">${d.due<today?"Overdue · ":""}${prettyDay(d.due)}</b></li>`).join("")}</ul>`:`<p class="note" style="margin-bottom:0">Add due dates to project milestones to see your deadlines here.</p>`}</div>
   <div class="card" style="--c:${C(s)};border-top:5px solid var(--c)"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">${subName(s)}: ${pg.d} of ${pg.t} steps done (${pg.p}%)</h2><button class="btn ghost small" data-predit="1" aria-pressed="${PREDIT}">${PREDIT?"Done editing":"Edit list"}</button></div>
   <p class="note">Lists follow the usual CBSE practical syllabus, but your school chooses which experiments you do. Edit the list to match your lab manual.</p>
   ${["exp","act","gen","proj"].map(k=>{const xs=items.filter(x=>x.k===k);return xs.length?`<h3>${PR_KIND[k]}</h3><div class="prlist">${xs.map(row).join("")}</div>`:""}).join("")}
   ${PREDIT?`<form class="prform" data-pradd="${s}"><label for="prNew">Add an item</label><div class="row"><input id="prNew" maxlength="120" placeholder="e.g. Verify Ohm's law" required><select id="prKind" aria-label="Type">${Object.entries(PR_KIND).map(([k,l])=>`<option value="${k}">${l}</option>`).join("")}</select><button class="btn small" type="button" data-fsubmit="1">Add</button></div></form><div class="row" style="margin-top:10px"><button class="btn ghost small" data-prreset="${s}">Reset ${subName(s)} to the default list</button></div>`:""}</div>`}

/* ---------- 5. HIGH-YIELD REVISION MODE ---------- */
var hyset=Object.assign({s:null,ch:"all",f:1,d:1,q:1,size:17},store.get("bph_hyset",{}));
var hySave=()=>store.set("bph_hyset",hyset);
function hyGroups(s){let g=[];try{g=fsData(s)||[]}catch(e){g=[]}return Array.isArray(g)?g:[]}
var normT=t=>String(t||"").toLowerCase().replace(/\s*\(\d+\)$/,"").replace(/[^a-z0-9]+/g," ").trim();
function hyTricky(s,ch){const out=[],seenIds=new Set();
  srsSources().filter(x=>x.kind==="q"&&x.s===s).forEach(x=>{if(ch!=="all"&&x.it.ch!==+ch&&normT(x.it.chn)!==normT(ALLCH(s)[+ch]))return;if(seenIds.has(x.id))return;seenIds.add(x.id);out.push({it:x.it,why:x.why[0]})});
  const per=ch==="all"?2:6,byCh={};BANK.filter(x=>x.s===s&&x.d===3&&(x.t==="mcq"||x.t==="ar")&&!seenIds.has(x.id)&&(ch==="all"||x.ch===+ch)).forEach(x=>{byCh[x.ch]=(byCh[x.ch]||0)+1;if(byCh[x.ch]<=per)out.push({it:x,why:"Hard"})});
  return out.slice(0,ch==="all"?60:30)}
function hyHTML(){const s=hyset.s,ch=hyset.ch,chs=ALLCH(s),title=ch==="all"?"All chapters":chs[+ch];let h=`<h1>${subName(s)} · ${escH(title||"")}</h1><p class="hysub">High-yield revision · ${new Date().toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}</p>`,n=0;
  if(hyset.f){const gs=hyGroups(s),want=ch==="all"?null:normT(chs[+ch]);let shown=gs.filter(g=>!want||normT(g[0])===want);if(want&&!shown.length)shown=gs.filter(g=>/key facts/i.test(g[0]));
    if(shown.length){h+=`<section class="hysec"><h2>${s==="chem"?"Key formulas and reactions":/^(phy|math|chem)/.test(s)?"Key formulas":"Key definitions and facts"}</h2>${shown.map(g=>`<h3>${escH(g[0])}</h3><dl class="hydl">${g[1].map(([a,b])=>{n++;return `<dt>${a}</dt><dd>${b}</dd>`}).join("")}</dl>`).join("")}</section>`}}
  if(hyset.d&&DIAG[s]&&DIAG[s].length&&(ch==="all"||DIAG[s].some(d=>normT(d[0]).split(" ").some(w=>w.length>4&&normT(chs[+ch]).includes(w))))){const ds=DIAG[s].map((d,i)=>[d,i]).filter(([d])=>ch==="all"||normT(d[0]).split(" ").some(w=>w.length>4&&normT(chs[+ch]).includes(w)));
    if(ds.length){h+=`<section class="hysec"><h2>Diagrams and labels</h2>${ds.map(([d,i])=>{const svg=(window.DIAGSVG||{})[s+"|"+i],info=(window.DIAGINFO||{})[s+"|"+i];n++;return `<div class="hydia"><h3>${escH(d[0])}</h3>${svg?`<div class="dgfig hysvg" role="img" aria-label="Labelled diagram: ${escH(d[0])}">${svg}</div>`:""}<p><b>Labels:</b> ${d[1].map(escH).join(" · ")}</p>${info&&info.f&&info.f.length?`<ul>${info.f.map(f=>`<li>${f}</li>`).join("")}</ul>`:""}</div>`}).join("")}</section>`}}
  if(hyset.q){const tq=hyTricky(s,ch);if(tq.length){h+=`<section class="hysec"><h2>Tricky questions</h2><p class="hysub">Your own wrong, starred and "revise again" questions first, then hard questions from the bank.</p><ol class="hyq">${tq.map(({it,why})=>{n++;return `<li><div class="hyqt"><span class="hytag">${escH(why)}${it.chn?` · ${escH(it.chn)}`:""}</span>${it.q}</div>${it.o?`<div class="hyopts">${it.o.map((o,j)=>`<span>${L(j)}. ${o}</span>`).join("")}</div>`:""}<div class="hyans"><b>${it.o&&it.a!=null?"Answer: "+L(it.a)+".":"Answer:"}</b> ${it.sol||""}</div></li>`}).join("")}</ol></section>`}}
  if(!n)h+=`<p>Nothing to show for this selection. Try "All chapters", or switch on more content types.</p>`;
  return h}
function renderHY(){const box=document.getElementById("hyBox");if(!box)return;const subs=curSubs();if(!hyset.s||!subs.includes(hyset.s))hyset.s=subs[0];const s=hyset.s,chs=ALLCH(s);if(hyset.ch!=="all"&&!(+hyset.ch<chs.length))hyset.ch="all";
  const nf=hyGroups(s).reduce((a,g)=>a+g[1].length,0),nd=(DIAG[s]||[]).length,nq=hyTricky(s,hyset.ch).length;
  box.innerHTML=`<div class="card"><div class="pills">${subs.map(k=>`<button class="pill ${k===s?"on":""}" style="--c:${C(k)}" data-hys="${k}">${subName(k)}</button>`).join("")}</div>
   <div class="row" style="margin-top:12px;align-items:flex-end"><label class="af" for="hyCh" style="flex:1;min-width:220px"><span>Chapter</span><select id="hyCh" data-hych="1"><option value="all">All chapters</option>${chs.map((c,i)=>`<option value="${i}" ${String(hyset.ch)===String(i)?"selected":""}>${escH(c)}</option>`).join("")}</select></label></div>
   <fieldset class="hyopt"><legend>Show</legend><label for="hyF"><input type="checkbox" id="hyF" data-hyopt="f" ${hyset.f?"checked":""}> Formulas, reactions and definitions <small class="note">(${nf})</small></label><label for="hyD"><input type="checkbox" id="hyD" data-hyopt="d" ${hyset.d?"checked":""} ${nd?"":"disabled"}> Diagrams with labels <small class="note">(${nd})</small></label><label for="hyQ"><input type="checkbox" id="hyQ" data-hyopt="q" ${hyset.q?"checked":""}> Tricky questions with answers <small class="note">(${nq})</small></label></fieldset>
   <div class="row"><button class="btn" data-hyopen="1">Start revision mode</button><button class="btn ghost" data-hyprint="1">Print / save as PDF</button></div>
   <p class="note" style="margin-bottom:0">Revision mode fills the screen with just the essentials: no menus, no buttons. Use it the night before, or print a clean sheet.</p></div>`}
function openHY(){closeHY();const ov=document.createElement("div");ov.id="hyv";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","High-yield revision");const chs=ALLCH(hyset.s),ci=hyset.ch==="all"?-1:+hyset.ch;
  ov.innerHTML=`<div class="hybar"><button class="btn ghost small" data-hyclose="1">‹ Back</button><b class="hyttl">${subName(hyset.s)}</b>${ci>=0?`<button class="btn ghost small" data-hymove="-1" ${ci<=0?"disabled":""} aria-label="Previous chapter">‹ Prev</button><button class="btn ghost small" data-hymove="1" ${ci>=chs.length-1?"disabled":""} aria-label="Next chapter">Next ›</button>`:""}<button class="btn ghost small" data-hysize="-1" aria-label="Smaller text">A−</button><button class="btn ghost small" data-hysize="1" aria-label="Larger text">A+</button><button class="btn small" data-hyprint="1">Print</button></div><div class="hybody" style="font-size:${hyset.size}px">${hyHTML()}</div>`;
  document.body.appendChild(ov);document.body.classList.add("v3open");const b=ov.querySelector("[data-hyclose]");if(b)b.focus()}
function closeHY(){const o=document.getElementById("hyv");if(o){o.remove();document.body.classList.remove("v3open")}document.body.classList.remove("hyprint")}
function printHY(){const had=!!document.getElementById("hyv");if(!had)openHY();document.body.classList.add("hyprint");let fired=false;const on=()=>{fired=true};window.addEventListener("beforeprint",on,{once:true});try{window.print()}catch(e){}
  setTimeout(()=>{window.removeEventListener("beforeprint",on);document.body.classList.remove("hyprint");if(!fired){const ok=downloadPrintable(document.querySelector("#hyv .hybody"));if(ok!=="ns")alertBox(ok?"Printing doesn't open here, so a printable copy was downloaded. Open it in Chrome and choose 'Save as PDF'.":"Printing is blocked here. Open the site in Chrome and try again.")}if(!had)closeHY()},1200)}

/* ---------- events for the upgrades ---------- */
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.mtag){const id=d.mtag,k=d.mt;if(mtag[id]&&mtag[id].t===k)delete mtag[id];else mtag[id]={t:k,s:d.ms||"",c:d.mc||"",at:Date.now()};store.set("bph_mtag",mtag);refreshMtag(id);return}
  if(d.srsok||d.srsno){const key=d.srsok||d.srsno,good=!!d.srsok,r=srsMark(key,good);if(!good&&key.startsWith("q:")){try{setBs(key.slice(2),{st:"rev"})}catch(_){}}const y=scrollY;renderDue();scrollTo(0,y);alertBox(!r?"Saved.":good?(r.m?"Mastered! It won't come back unless you get it wrong again.":`Nice. Next review on ${prettyDay(r.due)}.`):"It will come back tomorrow.");try{updateRevBadge()}catch(_){}return}
  if(d.dueans){DUEOPEN[d.dueans]=!DUEOPEN[d.dueans];const y=scrollY;renderDue();scrollTo(0,y);return}
  if(d.dueall){DUEALL=true;renderDue();return}
  if(d.prs){PRS=d.prs;renderPract();return}
  if(d.predit){PREDIT=!PREDIT;renderPract();return}
  if(d.prdel){const s=d.prdel.split(":")[0],cfg=pracCfg[s]=pracCfg[s]||{};if(d.prdel.includes(":c")){cfg.add=(cfg.add||[]).filter(x=>x.id!==d.prdel)}else{cfg.del=[...new Set([...(cfg.del||[]),d.prdel])]}delete pracSt[d.prdel];store.set("bph_prac",pracCfg);store.set("bph_pracst",pracSt);renderPract();return}
  if(d.prreset){if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Tap again to reset";setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent=`Reset ${subName(d.prreset)} to the default list`}},3000);return}const cfg=pracCfg[d.prreset]||{};(cfg.add||[]).forEach(x=>delete pracSt[x.id]);delete pracCfg[d.prreset];store.set("bph_prac",pracCfg);store.set("bph_pracst",pracSt);renderPract();alertBox("List reset to the default. Your ticks on items you kept are still there.");return}
  if(d.hys){hyset.s=d.hys;hyset.ch="all";hySave();renderHY();return}
  if(d.hyopen){openHY();return}
  if(d.hyclose){closeHY();return}
  if(d.hyprint){printHY();return}
  if(d.hysize){hyset.size=Math.max(13,Math.min(26,hyset.size+(+d.hysize)*2));hySave();const bd=document.querySelector("#hyv .hybody");if(bd)bd.style.fontSize=hyset.size+"px";return}
  if(d.hymove){const n=ALLCH(hyset.s).length,ci=Math.max(0,Math.min(n-1,(+hyset.ch||0)+(+d.hymove)));hyset.ch=String(ci);hySave();openHY();const bd=document.querySelector("#hyv .hybody");if(bd)bd.scrollTop=0;return}
  if(d.hygo){const [s,i]=d.hygo.split("|");hyset.s=s;hyset.ch=i;hySave();go("hy");openHY();return}});
document.addEventListener("change",e=>{const t=e.target,d=t.dataset;
  if(d.prid){const st=pracSt[d.prid]=pracSt[d.prid]||{};if(t.checked)st[d.prk]=1;else delete st[d.prk];store.set("bph_pracst",pracSt);markActive();const y=scrollY;renderPract();scrollTo(0,y)}
  if(d.prdue){const st=pracSt[d.prdue]=pracSt[d.prdue]||{};if(isoDate(t.value))st.due=t.value;else delete st.due;store.set("bph_pracst",pracSt);const y=scrollY;renderPract();scrollTo(0,y)}
  if(d.hych){hyset.ch=t.value==="all"?"all":String(+t.value);hySave();renderHY()}
  if(d.hyopt){hyset[d.hyopt]=t.checked?1:0;hySave()}});
function pracAdd(f){if(!f)return;const s=f.dataset.pradd,inp=f.querySelector("#prNew"),t=(inp.value||"").trim().slice(0,120);if(!t){inp.focus();return}const k=f.querySelector("#prKind").value,cfg=pracCfg[s]=pracCfg[s]||{};(cfg.add=cfg.add||[]).push({id:s+":c"+Date.now().toString(36),t,k:PR_STEPS[k]?k:"gen"});store.set("bph_prac",pracCfg);renderPract();const n=document.getElementById("prNew");if(n)n.focus()}
document.addEventListener("submit",e=>{const f=e.target.closest&&e.target.closest("form[data-pradd]");if(!f)return;e.preventDefault();pracAdd(f)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.getElementById("hyv"))closeHY()});

/* ---------- ACCOUNTS: log in, log out, create account (stored on this device for now) ---------- */
function ACCT_OK(){return !!(window.BPHAuth&&BPHAuth.available())}
var ACCT_TAB="login";
function acctChip(){if(!ACCT_OK())return "";const c=BPHAuth.current();return c?`<div class="acctrow"><button class="acctchip" data-go="account" title="My account"><span class="av" aria-hidden="true">${escH(c.name.charAt(0).toUpperCase())}</span><span class="an">${escH(c.name)}</span></button><button class="acctout" data-logout="1">Log out</button></div>`:`<div class="acctrow"><button class="acctchip" data-go="account"><span class="av" aria-hidden="true">👤</span><span class="an">Guest</span></button><button class="acctout in" data-go="account">Log in</button></div>`}
function helloHTML(){if(!ACCT_OK())return "";const c=BPHAuth.current();return `<div class="hello hello-s">${c?`Hi, <b>${escH(c.name)}</b> · <b data-nomath>@${escH(c.username)}</b> · <button class="linkbtn" data-go="account">My account</button>`:`You're a guest · <button class="linkbtn" data-go="account">Log in or sign up</button> to keep your own progress`}</div>`}
function acctField(id,label,type,extra){return `<label class="af" for="${id}"><span>${label}</span><input id="${id}" name="${id}" type="${type}" ${extra||""}></label>`}
function pwField(id,label,ac){return `<label class="af" for="${id}"><span>${label}</span><span class="pwwrap"><input id="${id}" name="${id}" type="password" autocomplete="${ac}" maxlength="128" required><button type="button" class="pwshow" data-pwshow="${id}" aria-label="Show password" aria-pressed="false">Show</button></span></label>`}
var amsg=`<p class="amsg bad" role="alert" hidden></p>`;
function renderAccount(where){const gs=document.getElementById("gate"),G=where==="gate"||(!where&&gs&&gs.classList.contains("on"));const box=document.getElementById(G?"gateBox":"accountBox"),t=G?null:document.getElementById("acctTitle"),other=document.getElementById(G?"accountBox":"gateBox");if(other)other.innerHTML="";if(!box)return;
  if(!ACCT_OK()){if(t)t.textContent="Accounts";box.innerHTML=`<div class="card"><h2>Accounts can't be used in this browser</h2><p>This browser isn't letting the site save anything, so an account can't be kept here. This usually happens when the file is opened inside WhatsApp or another app. In WhatsApp, tap the file's ⋮ menu and choose Open with → Chrome, or open the website link in Chrome. You can still use everything here as a guest.</p></div>`;return}
  const R=window.__ACCT_REC;
  if(R){if(t)t.textContent="Save your recovery code";box.innerHTML=`<div class="card"><h2>Write this code down</h2><p>If you forget your password, this code is the only way back into <b data-nomath>@${escH(R.username)}</b>. Write it in a notebook or keep it somewhere safe. It is shown only once.</p><p class="reccode" aria-label="Recovery code">${escH(R.recovery)}</p><div class="row"><button class="btn" data-acctdone="1">I've written it down</button></div></div>`;return}
  const c=BPHAuth.current();
  if(c){if(t)t.textContent="My account";const ok=window.__ACCT_OKMSG;window.__ACCT_OKMSG=null;box.innerHTML=`${ok?`<p class="amsg ok" role="status">${escH(ok)}</p>`:""}<div class="card acctcard"><div class="row" style="align-items:center;gap:12px;flex-wrap:nowrap"><span class="av big" aria-hidden="true">${escH(c.name.charAt(0).toUpperCase())}</span><div style="min-width:0"><h2 style="margin:0;overflow-wrap:anywhere">${escH(c.name)}</h2><p class="note" style="margin:2px 0 0"><span data-nomath>@${escH(c.username)}</span> · account created ${new Date(c.created).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</p></div></div>
    <p class="note">Your progress, test marks, study plan and saved questions are kept under this account on this device. Saving across devices comes with the cloud update.</p>
    <div class="row"><button class="btn" data-logout="1">Log out</button><button class="btn ghost" data-go="${acctHome(STREAM,MODE)}">Go to my dashboard</button></div></div>
    <details class="card"><summary><b>Change display name</b></summary><form class="authform" data-acctform="name" novalidate>${acctField("acName","Display name","text",`maxlength="40" value="${escH(c.name)}" autocomplete="nickname"`)}${amsg}<button class="btn small" type="button" data-fsubmit="1">Save name</button></form></details>
    <details class="card"><summary><b>Change password</b></summary><form class="authform" data-acctform="pw" novalidate>${pwField("acOld","Current password","current-password")}${pwField("acNew","New password (8 or more characters)","new-password")}${pwField("acNew2","Type the new password again","new-password")}${amsg}<button class="btn small" type="button" data-fsubmit="1">Change password</button></form></details>
    <details class="card"><summary><b>Get a new recovery code</b></summary><p class="note">Use this if you lost your code. The old code stops working.</p><form class="authform" data-acctform="code" novalidate>${pwField("acCodePw","Your password","current-password")}${amsg}<button class="btn small" type="button" data-fsubmit="1">Show a new code</button></form></details>
    <details class="card"><summary><b>Delete account</b></summary><p class="note">This removes the account and all its progress from this device, and it can't be undone. To keep your progress, download a backup from Report card first.</p><form class="authform" data-acctform="del" novalidate>${pwField("acDelPw","Your password","current-password")}${amsg}<button class="btn small danger" type="button" data-fsubmit="1">Delete my account</button></form></details>`;return}
  if(t)t.textContent={login:"Log in",signup:"Create account",forgot:"Reset your password"}[ACCT_TAB]||"Log in";const tabs=[["login","Log in"],["signup","Create account"],["forgot","Forgot password"]];const ok=window.__ACCT_OKMSG;window.__ACCT_OKMSG=null;let f="";
  if(ACCT_TAB==="login")f=`<form class="authform" data-acctform="login" novalidate>${acctWhereHTML()}${acctField("alUser","Username","text",'autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="40" required')}${pwField("alPw","Password","current-password")}<p class="hint capsnote" hidden>Caps Lock is on.</p>${amsg}<button class="btn" type="button" data-fsubmit="1">Log in</button><p class="note" style="margin:0">New here? <button type="button" class="linkbtn" data-accttab="signup">Create an account</button></p></form>`;
  if(ACCT_TAB==="signup"){const has=BPHAuth.hasProgress();f=`<form class="authform" data-acctform="signup" novalidate>${acctField("asName","Your name (shown on your dashboard)","text",'maxlength="40" autocomplete="nickname"')}${acctField("asUser","Choose a username","text",'autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="40" required aria-describedby="asUserHint"')}<p class="hint" id="asUserHint">3–40 characters with no spaces: letters, numbers, and . _ - @. Your email address works too.</p>${pwField("asPw","Choose a password (8 or more characters)","new-password")}${pwField("asPw2","Type the password again","new-password")}${has?`<label class="chk" for="asKeep"><input type="checkbox" id="asKeep" checked> <span>Move the progress already on this device into my new account</span></label>`:""}${amsg}<button class="btn" type="button" data-fsubmit="1">Create account</button></form>`}
  if(ACCT_TAB==="forgot")f=`<form class="authform" data-acctform="forgot" novalidate><p class="note" style="margin:0">Use the recovery code you wrote down when you created the account.</p>${acctField("afUser","Username","text",'autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="40" required')}${acctField("afCode","Recovery code (like ABCD-EFGH-JKLM)","text",'autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" required')}${pwField("afPw","New password (8 or more characters)","new-password")}${pwField("afPw2","Type the new password again","new-password")}${amsg}<button class="btn" type="button" data-fsubmit="1">Set new password</button></form>`;
  box.innerHTML=`${ok?`<p class="amsg ok" role="status">${escH(ok)}</p>`:""}<div class="${G?"":"card"}">${G?`<h2 class="gateh">${ACCT_TAB==="signup"?"Create your account":ACCT_TAB==="forgot"?"Reset your password":"Log in to continue"}</h2>`:""}<div class="seg" role="tablist" aria-label="Account options">${tabs.map(([k,l])=>`<button type="button" role="tab" aria-selected="${ACCT_TAB===k}" class="${ACCT_TAB===k?"on":""}" data-accttab="${k}">${l}</button>`).join("")}</div>${f}</div>
  ${G?"":`<div class="card"><h2>About accounts</h2><ul><li>Each student using this phone or computer gets their own progress, test marks and study plan.</li><li>For now, accounts and progress are stored only on this device. Nothing is sent over the internet.</li><li>Saving across devices comes with the cloud update.</li></ul></div>`}`}
function acctHome(st,md){return !window.CLASS?"classes":window.TRACK?"xhome":!st?"streams":(md&&md!=="board"?"xhome":"home")}
function acctReload(page,toast){window.__softReload();try{let pg=page||"home";if(pg==="home")pg=acctHome(window.STREAM,window.MODE);window.go&&window.go(pg)}catch(e){}if(toast)setTimeout(()=>{try{alertBox(toast)}catch(e){}},50)}
function acctErr(form,e){const m=form.querySelector(".amsg");if(m){m.textContent=(e&&e.message)||"Something went wrong. Please try again.";m.hidden=false}const b=form.querySelector("button[data-fsubmit]");if(b){b.disabled=false;b.textContent=b.dataset.label||b.textContent}}
function acctSubmit(form){if(!form||!ACCT_OK())return;try{
  const v=id=>{const el=form.querySelector("#"+id);return el?el.value:""},kind=form.dataset.acctform,b=form.querySelector("button[data-fsubmit]"),m=form.querySelector(".amsg");
  if(m)m.hidden=true;if(b){if(b.disabled)return;b.dataset.label=b.textContent;b.disabled=true;b.textContent="Please wait…"}
  let p;
  if(kind==="login")p=BPHAuth.signIn(v("alUser"),v("alPw")).then(()=>{const c=BPHAuth.current();setGuest(false);setWelcome(c,"back");acctReload("classes")});
  else if(kind==="signup"){const kb=form.querySelector("#asKeep"),keep=kb?kb.checked:true;p=BPHAuth.signUp({name:v("asName"),username:v("asUser"),password:v("asPw"),confirm:v("asPw2"),keepProgress:keep}).then(r=>{window.__ACCT_REC=r;window.__ACCT_NEXT="classes";setGuest(false);acctReload("account")})}
  else if(kind==="forgot")p=BPHAuth.resetWithCode(v("afUser"),v("afCode"),v("afPw"),v("afPw2")).then(r=>{window.__ACCT_REC=r;window.__ACCT_NEXT="login";renderAccount();scrollTo(0,0)});
  else if(kind==="name")p=Promise.resolve().then(()=>{BPHAuth.setName(v("acName"));window.__ACCT_OKMSG="Name saved.";acctReload("account")});
  else if(kind==="pw")p=BPHAuth.changePassword(v("acOld"),v("acNew"),v("acNew2")).then(()=>{window.__ACCT_OKMSG="Password changed.";renderAccount();scrollTo(0,0)});
  else if(kind==="code")p=BPHAuth.newRecoveryCode(v("acCodePw")).then(code=>{const c=BPHAuth.current();window.__ACCT_REC={username:c.username,recovery:code};window.__ACCT_NEXT="account";renderAccount();scrollTo(0,0)});
  else if(kind==="del")p=BPHAuth.deleteAccount(v("acDelPw")).then(keys=>{try{const r=indexedDB.open("bph_library",1);r.onsuccess=()=>{try{const tx=r.result.transaction("files","readwrite");keys.forEach(k=>tx.objectStore("files").delete(k))}catch(_){}}}catch(_){}setGuest(false);acctReload("gate","Your account was deleted from this device.")});
  if(p)Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error("This is taking too long in this browser. Open the site in Chrome and try again.")),25000))]).catch(err=>acctErr(form,err))}catch(err){acctErr(form,err)}}
document.addEventListener("submit",e=>{const form=e.target.closest&&e.target.closest("form[data-acctform]");if(!form)return;e.preventDefault();acctSubmit(form)});
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.accttab){ACCT_TAB=d.accttab;renderAccount();const f=document.querySelector("#gateBox form input,#accountBox form input");if(f)f.focus()}
  if(d.pwshow){const i=document.getElementById(d.pwshow);if(i){const sh=i.type==="password";i.type=sh?"text":"password";b.textContent=sh?"Hide":"Show";b.setAttribute("aria-pressed",String(sh));b.setAttribute("aria-label",sh?"Hide password":"Show password")}}
  if(d.acctdone){const nx=window.__ACCT_NEXT||"account";window.__ACCT_REC=null;window.__ACCT_NEXT=null;if(nx==="login"){ACCT_TAB="login";window.__ACCT_OKMSG="Password changed. Log in with your new password.";renderAccount();scrollTo(0,0)}else if(nx==="streams"||nx==="classes"){const c=BPHAuth.current();setWelcome(c,"new");go(nx)}else if(nx==="home"){const c=BPHAuth.current();go(acctHome(STREAM,MODE));alertBox("Welcome, "+(c?c.name:"")+"! Your account is ready.")}else renderAccount()}
  if(d.logout&&ACCT_OK()&&!b.disabled){b.disabled=true;BPHAuth.signOut().then(()=>{setGuest(false);acctReload("gate","You're logged out. Your progress is saved in your account.")},()=>{b.disabled=false;alertBox("Couldn't log out. Please try again.")})}});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&ACCT_OK())BPHAuth.save()});
window.addEventListener("pagehide",()=>{if(ACCT_OK())BPHAuth.save()});

/* ---------- START SCREEN (log in first), stream choice after login, welcome pop-up ---------- */
function guestOK(){if(window.__GUEST)return true;try{return sessionStorage.getItem("bph_guest")==="1"}catch(e){return false}}
function setGuest(on){window.__GUEST=!!on;try{if(on)sessionStorage.setItem("bph_guest","1");else sessionStorage.removeItem("bph_guest")}catch(e){}}
function GATED(){try{return ACCT_OK()&&!BPHAuth.current()&&!guestOK()}catch(e){return false}}
function setWelcome(c,kind){window.__WELCOME={name:(c&&c.name)||"",kind};try{sessionStorage.setItem("bph_welcome",JSON.stringify(window.__WELCOME))}catch(e){}}
if(!window.__WELCOME){try{const w=sessionStorage.getItem("bph_welcome");if(w)window.__WELCOME=JSON.parse(w)}catch(e){}}
function renderGate(){ACCT_TAB=ACCT_TAB==="forgot"||ACCT_TAB==="signup"?ACCT_TAB:"login";renderAccount("gate");const g=document.getElementById("gateGuest");if(g)g.hidden=!ACCT_OK()}
function streamHello(){const sh=document.getElementById("streamHello");if(!sh)return;const w=window.__WELCOME;sh.innerHTML=w?`<div class="hello">${w.kind==="new"?"Welcome":"Welcome back"}${w.name?`, <b>${escH(w.name)}</b>`:""}! Choose your stream to continue.${STREAM?" Your current stream is marked <b>Current</b>.":""}</div>`:""}
const WLC_MSG={
  board:["Toppers aren't made on result day. They're built one chapter at a time, and yours starts today.","Aim for 95% and above. Notes, NCERT, formula sheets and real board-pattern papers are all here to get you there.","One focused hour a day, every day. By February you'll walk into the exam hall ready."],
  neet:["Every NCERT line you master is one step closer to your white coat.","Biology, Physics, Chemistry: one focused session a day adds up to a big NEET score.","NEET rewards the student who revises the most. Let's make that you."],
  jee:["Ranks are built by solving a little every day, not by cramming. Let's start your streak.","One concept and ten questions a day. That's how JEE scores climb.","Speed comes from practice and accuracy comes from revision. You'll get both here."],
  jeeadv:["Ranks are built by solving a little every day, not by cramming. Let's start your streak."],
  nda:["Discipline is your first test. Show up every day and the paper will feel easy.","Maths and the GAT reward steady practice. Ten questions a day is how you get there."],
  ca:["Every concept you clear today is one less worry on exam day. Let's begin your CA journey.","Accounts, law and maths: small daily practice builds big confidence."],
  cuet:["Your dream university is one well-prepared CUET away. Let's get you there.","Accuracy beats speed in CUET. Practise daily and both will come."],
  clat:["Read daily, reason sharply. Your NLU seat starts with today's practice.","Legal reasoning is a skill, and skills grow with daily practice."]
};
const WLC_TAG=["Thoda thoda roz, bada result board pe.","Mehnat aaj, marks kal.","Roz padho, roz badho.","Consistency beats cramming, every single time."];
function wlcPick(a){return a[Math.floor(Math.random()*a.length)]}
function showWelcome(w){closeWelcome();const name=(w&&w.name)||"",back=w&&w.kind==="back",ex=MODE==="board"?"board":CUREX(),msgs=WLC_MSG[ex]||WLC_MSG.board;
  const sName=STREAM&&STREAMS[STREAM.id]?STREAMS[STREAM.id].name:"My subjects",mName=MODE==="board"?"Board exams":(EXAMS[ex]?EXAMS[ex].name:"");
  let due=0;try{due=dueList().length}catch(e){}
  const steps=[due?`Revise the <b>${due}</b> item${due>1?"s":""} in <b>Due today</b>`:`Tick off one chapter you've already studied`,MODE==="board"?"Take one 10-question chapter test":"Do today's daily practice set","Check your exam countdown on the dashboard"];
  const ov=document.createElement("div");ov.id="wlc";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-labelledby","wlcT");
  ov.innerHTML=`<canvas id="wlcFx" aria-hidden="true"></canvas><div class="wlccard"><div class="wlcbadge" aria-hidden="true">🎯</div>
    <h2 id="wlcT">${back?"Welcome back":"You're all set"}${name?`, ${escH(name)}`:""}!</h2>
    <p class="wlcsub">${escH(sName)} · ${escH(mName)}</p>
    <p class="wlcmsg">${wlcPick(msgs)}</p>
    <p class="wlcq">“${wlcPick(WLC_TAG)}”</p>
    <div class="wlcplan"><b>Your 3-step start for today</b><ol>${steps.map(x=>`<li>${x}</li>`).join("")}</ol></div>
    <button class="btn wlcgo" data-wlcclose="1">Let's start scoring →</button></div>`;
  document.body.appendChild(ov);document.body.classList.add("v3open");const go1=ov.querySelector(".wlcgo");if(go1)setTimeout(()=>go1.focus(),50);
  try{if(!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))wlcConfetti(ov.querySelector("#wlcFx"))}catch(e){}}
function closeWelcome(){const o=document.getElementById("wlc");if(o){if(o.__raf)cancelAnimationFrame(o.__raf);o.remove();document.body.classList.remove("v3open")}}
function wlcConfetti(cv){if(!cv||!cv.getContext)return;const ctx=cv.getContext("2d"),ov=cv.parentElement,dpr=Math.min(2,window.devicePixelRatio||1);const W=cv.width=innerWidth*dpr,H=cv.height=innerHeight*dpr;cv.style.width=innerWidth+"px";cv.style.height=innerHeight+"px";
  const cols=["#ffd23f","#3ddc97","#4cc9f0","#f72585","#ff8c42","#b388ff"],P=[...Array(140)].map(()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.38,vx:(Math.random()-.5)*14*dpr,vy:(-Math.random()*14-5)*dpr,r:(4+Math.random()*5)*dpr,c:cols[Math.floor(Math.random()*cols.length)],a:Math.random()*6,va:(Math.random()-.5)*.3}));
  const t0=performance.now();const step=t=>{if(!document.getElementById("wlc"))return;const el=t-t0;ctx.clearRect(0,0,W,H);P.forEach(p=>{p.vy+=.35*dpr;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.globalAlpha=Math.max(0,1-el/3200);ctx.fillStyle=p.c;ctx.fillRect(-p.r,-p.r/2,p.r*2,p.r);ctx.restore()});if(el<3200)ov.__raf=requestAnimationFrame(step);else ctx.clearRect(0,0,W,H)};ov.__raf=requestAnimationFrame(step)}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(b&&b.dataset.wlcclose){closeWelcome();return}if(e.target&&e.target.id==="wlc"){closeWelcome();return}
  if(b&&b.dataset.guest){setGuest(true);go(!CLASS?"classes":!STREAM?"streams":NEEDMODE?"modes":(MODE==="board"?"home":"xhome"))}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.getElementById("wlc"))closeWelcome()});

/* form buttons work by click and Enter key, so nothing depends on the browser submitting a form
   (some in-app viewers block form submission completely) */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button[data-fsubmit]");if(!b)return;const f=b.closest("form");if(!f)return;e.preventDefault();if(f.dataset.acctform)acctSubmit(f);else if(f.dataset.pradd!==undefined)pracAdd(f)});
document.addEventListener("keydown",e=>{if(e.key!=="Enter"||e.isComposing)return;const t=e.target;if(!t||t.tagName!=="INPUT")return;const f=t.closest("form[data-acctform],form[data-pradd]");if(!f)return;e.preventDefault();if(f.dataset.acctform)acctSubmit(f);else pracAdd(f)});
/* ---------- consistent page labels ---------- */
function syncLabels(){document.querySelectorAll("section.sec").forEach(sec=>{const g=PAGEGROUP[sec.id];if(!g||sec.id[0]==="x")return;const eb=sec.querySelector(".pagehead .eyebrow"),h1=sec.querySelector(".pagehead h1");if(sec.id==="classes")return;if(eb)eb.textContent=g[0];if(h1&&sec.id[0]!=="x"&&sec.id!=="modes"&&!SUBJ[sec.id])h1.textContent=g[1]})}
/* ---------- INIT ---------- */
/* ================= RUNNING TESTS SURVIVE A RELOAD =================
   Phones often reload a page after the student switches apps, and a pull-down refreshes it.
   A running short test, full paper, mock or level-practice set is saved in this browser after every answer
   and comes back on reload. The clock keeps running while the page is closed, like in a real exam. */
const RUNK={t:"bph_runT",ex:"bph_runEX",mk:"bph_runMK",lv:"bph_runLV"},RUN_KEEP=12*36e5,RUN_LATE=24*36e5;
const runLive=()=>!!((T&&!T.submitted)||(EX&&!EX.submitted)||(MK&&!MK.done)||(LV.run&&!LV.run.done&&!LV.run.quit));
/* while a test runs, pulling the page down does not refresh it */
function runGuard(){document.documentElement.classList.toggle("running",runLive())}
function storeDel(k){try{localStorage.removeItem(k)}catch(e){}try{delete window.__MEM[k]}catch(e){}}
function runPut(k,v){if(v)store.set(k,v);else storeDel(k)}
function exPack(){const o=Object.assign({},EX);delete o.iv;delete o.confirmLeave;const sp=Object.assign({},EX.spec);o.fixed=!!sp.paper;delete sp.paper;o.spec=sp;return Object.assign(o,{v:1,cls:CLS,at:Date.now()})}
function mkPack(){const o=Object.assign({},MK);o.parts=MK.parts.map(p=>{const c=Object.assign({},p);delete c.qs;return c});return Object.assign(o,{v:1,cls:CLS,at:Date.now(),saved:MKSAVED||{}})}
function lvPack(){const r=LV.run;if(!r||r.done||r.quit)return null;
  return {v:1,cls:CLS,at:Date.now(),s:r.s,g:r.g,tp:r.tp,L:r.L,i:r.i,extra:r.extra,src:r.src,retry:r.retry,t0:r.t0,
    items:r.items.map(it=>{const o=Object.assign({},it),x=it.x,keep=BYID[x.id]||x.nc||x.nt||String(x.id).startsWith("gs~");o.x=keep?{id:x.id}:x;return o})}}
function saveRuns(){if(!saveRuns.ready)return;try{
  runPut(RUNK.t,T&&TESTS[T.s]?{v:1,cls:CLS,at:Date.now(),s:T.s,a:T.a,txt:T.txt,self:T.self,end:T.end,left:T.left,submitted:!!T.submitted}:null);
  runPut(RUNK.ex,EX?exPack():null);runPut(RUNK.mk,MK?mkPack():null);runPut(RUNK.lv,lvPack())}catch(e){console.error(e)}runGuard()}
let RUNSV=0;function saveRunsSoon(){clearTimeout(RUNSV);RUNSV=setTimeout(saveRuns,200)}
function restoreRuns(){const now=Date.now(),said=[];let answered;
  /* a test whose time ran out while the page was closed is submitted with the answers given, as in a real exam;
     one with no answers, or more than a day old, is dropped */
  const late=(o,n)=>n>0&&now-o.end<RUN_LATE;
  try{const o=store.get(RUNK.t,null);if(o&&o.cls===CLS&&TESTS[o.s]&&o.end){
    answered=Object.keys(o.a||{}).length+Object.values(o.txt||{}).filter(x=>String(x).trim()).length;
    if(!o.submitted&&o.end>now){T={s:o.s,a:o.a||{},txt:o.txt||{},self:o.self||{},end:o.end,left:Math.round((o.end-now)/1000),submitted:false};cur.test=o.s;testTimer();said.push("go")}
    else if(!o.submitted&&late(o,answered)){T={s:o.s,a:o.a||{},txt:o.txt||{},self:o.self||{},end:o.end,left:0,submitted:false};cur.test=o.s;submitTest();said.push("late")}
    else if(o.submitted&&now-o.at<RUN_KEEP){T={s:o.s,a:o.a||{},txt:o.txt||{},self:o.self||{},end:o.end,left:o.left||0,submitted:true};cur.test=o.s}
    else storeDel(RUNK.t)}else if(o&&o.cls===CLS)storeDel(RUNK.t)}catch(e){console.error(e);storeDel(RUNK.t)}
  try{const o=store.get(RUNK.ex,null);if(o&&o.cls===CLS&&SUBJ[o.s]&&o.sections&&o.end){
    answered=Object.keys(o.ans||{}).length+Object.values(o.txt||{}).filter(x=>String(x).trim()).length;
    const live=!o.submitted&&o.end>now,lateOne=!o.submitted&&!live&&late(o,answered),keep=o.submitted&&now-o.at<RUN_KEEP;
    if(live||lateOne||keep){const run=["spec","from","left","end","ans","txt","self","logged","submitted","started","st","fixed","v","cls","at"],P={};Object.keys(o).forEach(k=>{if(!run.includes(k))P[k]=o[k]});
      EX=o;if(o.fixed)EX.spec.paper=P;delete EX.fixed;delete EX.v;delete EX.cls;delete EX.at;EX.ans=EX.ans||{};EX.txt=EX.txt||{};EX.self=EX.self||{};EX.logged=EX.logged||{};
      if(live){EX.left=Math.round((EX.end-now)/1000);exTimer();said.push("go")}else if(lateOne){EX.left=0;submitExam();said.push("late")}
      updateExMini()}else storeDel(RUNK.ex)}else if(o&&o.cls===CLS)storeDel(RUNK.ex)}catch(e){console.error(e);EX=null;storeDel(RUNK.ex)}
  try{const o=store.get(RUNK.mk,null);if(o&&o.cls===CLS&&EXAMS[o.ex]&&o.qs&&o.t0){
    const end=o.t0+o.mins*6e4;answered=Object.keys(o.ans||{}).length;
    const live=!o.done&&end>now,lateOne=!o.done&&!live&&late({end},answered),keep=o.done&&now-o.at<RUN_KEEP;
    if(live||lateOne||keep){MKSAVED=o.saved||{};delete o.saved;delete o.v;delete o.cls;delete o.at;MK=o;MK.parts.forEach((p,pi)=>{p.qs=MK.qs.filter(q=>q.part===pi)});MK.tl=now;
      if(!MK.done){clearInterval(startMock.iv);startMock.iv=setInterval(mkTick,1000);if(lateOne)submitMock();said.push(lateOne?"late":"go")}}
    else storeDel(RUNK.mk)}else if(o&&o.cls===CLS)storeDel(RUNK.mk)}catch(e){console.error(e);MK=null;storeDel(RUNK.mk)}
  try{const o=store.get(RUNK.lv,null);if(o&&o.cls===CLS&&CHAP[o.s]&&CHAP[o.s][o.g]&&now-o.at<RUN_LATE){
    const items=o.items.map(it=>{const x=it.x&&it.x.q?it.x:getItem(it.x&&it.x.id);return x?Object.assign({},it,{x}):null});
    if(items.length&&items.every(Boolean)&&o.i<items.length){LV.s=o.s;LV.open=o.g;LV.run={s:o.s,g:o.g,tp:o.tp,L:o.L,key:lvKey(o.s,o.g,o.tp,o.L),items,i:o.i,extra:o.extra||0,src:o.src||{own:0,ch:0,gen:0,near:0},rest:lvTiers(o.s,o.g,o.tp,o.L),used:new Set(items.map(z=>z.x.id)),retry:!!o.retry,poolN:lvPool(o.s,o.g).length,t0:o.t0,done:false};LV.focus="q";said.push("lv")}
    else storeDel(RUNK.lv)}else if(o&&o.cls===CLS)storeDel(RUNK.lv)}catch(e){console.error(e);LV.run=null;storeDel(RUNK.lv)}
  saveRuns.ready=true;runGuard();
  if(said.includes("late"))setTimeout(()=>alertBox("Time ran out while the app was closed, so your test was submitted with the answers you had given."),600);
  else if(said.includes("go"))setTimeout(()=>alertBox("Your test is back where you left it. The clock kept running while the app was closed."),600);
  else if(said.includes("lv"))setTimeout(()=>alertBox("Your level practice set is back where you left it."),600)}
document.addEventListener("click",()=>saveRunsSoon());
document.addEventListener("input",e=>{if(e.target&&e.target.id==="mkNum"&&MK&&!MK.done){const v=e.target.value.trim();if(v)MK.ans[MK.cur]=v;else delete MK.ans[MK.cur]}saveRunsSoon()});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")saveRuns()},{capture:true});
window.addEventListener("pagehide",()=>saveRuns());

/* NCERT corner questions (new book only) are also question-bank questions: they show in lists, tests, papers and Level practice */
function ncIntoBank(){if(ncIntoBank.done)return;ncIntoBank.done=true;const seen=new Set(BANK.map(x=>lvNz(x.q)));let n=0;
  KEYS.forEach(s=>{if(s==="mus"||typeof NCX==="undefined"||!NCX[s]||!CHAP[s])return;let chs=[];try{chs=ncChapters(s,"new")}catch(e){return}
    chs.forEach(c=>{if(c.old)return;const g=+String(c.key).split("~")[1];if(!(g>=0)||!CHAP[s][g])return;let it;try{it=ncItems(c)}catch(e){return}
      it.ex.concat(it.iq).filter(x=>!x.old).forEach(x=>{const q=lvFromNc(s,g,x);if(!q)return;const z=lvNz(q.q);if(!z||seen.has(z))return;seen.add(z);BANK.push(q);if(!BYID[q.id])BYID[q.id]=q;n++})})});
  if(n){CHBK={};LVP={};for(const k in SEEDCACHE)delete SEEDCACHE[k]}return n}
try{ncIntoBank()}catch(e){console.error(e)}
/* ---------- MY RESULTS: every test in one place, with a trend, subject accuracy, weak chapters and time per question ---------- */
function resAll(){const a=[];
  (hist||[]).forEach(h=>{if(h&&h.max&&h.at)a.push({kind:"paper",id:"p:"+h.at,title:h.title||"Test",at:+h.at,got:+h.got||0,max:+h.max,pend:+h.pend||0})});
  (mkHist||[]).forEach(h=>{if(h&&h.max&&h.at)a.push({kind:"mock",title:h.title||"Test",at:+h.at,got:+h.score||0,max:+h.max,pend:0,n:h.n})});
  return a.sort((x,y)=>y.at-x.at)}
const resPct=r=>Math.max(0,Math.min(100,Math.round(r.got*100/r.max)));
function resBreak(r){const T=tbreak||[];if(r.kind==="paper")return T.find(b=>b.id===r.id)||null;
  return T.filter(b=>b.kind==="mock"&&b.title===r.title&&b.at<=r.at&&r.at-b.at<6*36e5).sort((a,b)=>b.at-a.at)[0]||null}
function resTrendSVG(list){const L=list.slice(0,12).reverse();if(L.length<2)return "";const W=320,H=130,px=24,py=14,xs=i=>px+i*(W-2*px)/(L.length-1),ys=p=>H-py-p*(H-2*py)/100;
  const pts=L.map((r,i)=>[xs(i),ys(resPct(r))]),first=resPct(L[0]),last=resPct(L[L.length-1]);
  return `<figure class="rtrend"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Score trend over your last ${L.length} tests: from ${first}% to ${last}%">
  ${[0,50,100].map(v=>`<line x1="${px}" x2="${W-px}" y1="${ys(v)}" y2="${ys(v)}" class="rgl"/><text x="2" y="${ys(v)+4}" class="rgt">${v}</text>`).join("")}
  <polyline points="${pts.map(p=>p.map(n=>n.toFixed(1)).join(",")).join(" ")}" class="rline"/>${pts.map((p,i)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" class="rdot"><title>${escH(L[i].title)}: ${resPct(L[i])}%</title></circle>`).join("")}</svg>
  <figcaption class="note">Last ${L.length} tests, oldest on the left. Latest: <b>${last}%</b>${L.length>1?` (${last>=first?"+":""}${last-first} points since the first one here)`:""}.</figcaption></figure>`}
function resSubjects(){const subs=gsSubs(),m={};Object.entries(att).forEach(([k,v])=>{const i=k.indexOf("|"),s=k.slice(0,i);if(!subs.includes(s)||!v||!v[1])return;const x=m[s]=m[s]||[0,0];x[0]+=v[0];x[1]+=v[1]});
  return subs.filter(s=>m[s]&&m[s][1]>=3).map(s=>({s,r:m[s][0],t:m[s][1],p:Math.round(m[s][0]*100/m[s][1])})).sort((a,b)=>a.p-b.p)}
function resWeak(){const subs=gsSubs();return Object.entries(att).map(([k,v])=>{const i=k.indexOf("|"),s=k.slice(0,i),n=k.slice(i+1);return {s,n,r:v[0],t:v[1],p:v[1]?Math.round(v[0]*100/v[1]):0,g:(CHAP[s]||[]).indexOf(n)}}).filter(x=>subs.includes(x.s)&&x.n&&x.n!=="General"&&x.t>=3&&x.p<70).sort((a,b)=>a.p-b.p||b.t-a.t).slice(0,6)}
function resTime(){let t=0,q=0;(tbreak||[]).forEach(b=>{(b.secs||[]).forEach(x=>{if(x.t>0&&x.att>0){t+=x.t;q+=x.att}})});return q?{avg:Math.round(t/q),q,t}:null}
function renderResults(){const box=document.getElementById("resBox");if(!box)return;const R=resAll(),B=MODE==="board";
  if(!R.length){box.innerHTML=`<div class="card"><h2>No tests yet</h2><p class="note" style="margin-top:0">Take a test and your score, the right answers, your weak chapters and your time per question will show here.</p><div class="row"><button type="button" class="btn small" data-go="${B?"quiz":"xdaily"}">${B?"Quick quiz (10 questions)":"Today's daily practice"}</button><button type="button" class="btn ghost small" data-go="${B?"builder":"xmock"}">${B?"Chapter test":"Mock test"}</button></div></div>`;return}
  const avg=Math.round(R.reduce((a,r)=>a+resPct(r),0)/R.length),bestR=R.reduce((a,r)=>resPct(r)>resPct(a)?r:a,R[0]),T=resTime(),S=resSubjects(),W=resWeak();
  box.innerHTML=`<div class="hstats four">${hstat("Tests taken",R.length,"","","",0)}${hstat("Average score",avg,"%","","var(--good)",1)}${hstat("Best score",resPct(bestR),"%","","var(--hl)",2)}${T?hstat("Seconds per question",T.avg,"","","var(--warn)",3):hstat("Questions in tests",R.reduce((a,r)=>a+(r.n||0),0),"","","var(--warn)",3)}</div>
  ${R.length>1?`<div class="card"><h2>Score trend</h2>${resTrendSVG(R)}</div>`:""}
  ${S.length?`<div class="card"><h2>Subject-wise accuracy</h2><p class="note" style="margin-top:0">All questions you answered in practice and tests. Weakest first.</p>${S.map(x=>`<div class="rsub" style="--c:${C(x.s)}"><span class="rsn">${subIcon(x.s)}<b>${escH(SUBJ[x.s].name)}</b></span><span class="rbar"><i style="width:${x.p}%"></i></span><b class="rsp" data-nomath>${x.p}% <small>${x.r}/${x.t}</small></b></div>`).join("")}</div>`:""}
  ${W.length?`<div class="card"><h2>Chapters to fix first</h2><p class="note" style="margin-top:0">Lowest accuracy, at least 3 questions answered.</p><ul class="rweak">${W.map(x=>`<li><span><b>${escH(x.n)}</b><small>${escH(SUBJ[x.s].name)} · <span data-nomath>${x.r}/${x.t}</span> right · ${x.p}%</small></span>${x.g>=0?`<button type="button" class="btn small" data-chgo="${x.s}|${x.g}|practice">Practise</button>`:""}</li>`).join("")}</ul></div>`:""}
  ${T?`<div class="card"><h2>Time</h2><p style="margin:0">You spend about <b>${T.avg} seconds</b> on a question in tests (${T.q} questions timed). ${T.avg>90?"Try to move faster: skip a hard question and come back to it.":T.avg<25?"You are quick: read every option fully before you answer.":"That is a good pace for board papers."}</p></div>`:""}
  <div class="card"><h2>All tests</h2><p class="note" style="margin-top:0">Newest first. Open a test to see its section and chapter report.</p><div class="rlist">${R.slice(0,60).map((r,i)=>{const b=resBreak(r),p=resPct(r);return `<details class="rrow"><summary><span class="rt"><b>${escH(r.title)}</b><small>${new Date(r.at).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}${r.pend?` · ${r.pend} marks to self-mark`:""}</small></span><span class="rsc ${p>=75?"hi":p<40?"lo":""}" data-nomath>${Math.round(r.got*100)/100}/${r.max}<small>${p}%</small></span></summary>${b?tbCard(b):`<p class="note">No detailed report was saved for this test.</p>`}<div class="row rcrow"><button type="button" class="btn ghost small" data-rcres="${i}">📤 Share result card</button></div></details>`}).join("")}</div></div>`}
function resCardHTML(){const R=resAll(),B=MODE==="board";
  if(!R.length)return `<div class="card rcard"><div class="today-h"><h2>My results</h2></div><p class="note" style="margin:0 0 10px">No tests yet. Your scores and analysis will show here after your first test.</p><button type="button" class="btn small" data-go="${B?"quiz":"xdaily"}">${B?"Take a quick quiz":"Start daily practice"}</button></div>`;
  const l=R[0],avg=Math.round(R.reduce((a,r)=>a+resPct(r),0)/R.length);
  return `<button type="button" class="hcta rcard" data-go="results"><span class="hti big">${icon("results")}</span><span class="htx"><small>My results · ${R.length} test${R.length>1?"s":""} · average ${avg}%</small><b>Last: ${escH(l.title)}</b><small data-nomath>${Math.round(l.got*100)/100}/${l.max} (${resPct(l)}%) · see trend, weak chapters and time</small></span><span class="hgo" aria-hidden="true">›</span></button>`}

/* ---------- HOME: greeting + search, Continue learning, Quick access ---------- */
function homeTopHTML(){const c=ACCT_OK()&&window.BPHAuth&&BPHAuth.current(),hr=new Date().getHours(),hi=hr<12?"Good morning":hr<17?"Good afternoon":"Good evening",who=c?escH(String(c.name).split(" ")[0]):"";
  const what=MODE==="board"?(CLS==="9"||CLS==="11"?"School exams":"Board exams"):((EXAMS[CUREX()]||{}).name||"");
  const acct=ACCT_OK()?(c?`<button type="button" class="linkbtn" data-go="account" data-nomath>@${escH(c.username)}</button>`:`<span class="hguest">Guest · <button type="button" class="linkbtn" data-go="account">Log in</button> to keep your own progress</span>`):"";
  return `<div class="htop"><div class="hgreet"><b>${hi}${who?", "+who:""} 👋</b><span>${TRACK?escH(TRACKINFO[TRACK].sec)+(what?" · "+escH(what):""):escH(CLSNAME())+(STREAM&&STREAMS[STREAM.id]&&CLS!=="9"&&CLS!=="10"?" · "+escH(STREAMS[STREAM.id].name):"")+(what?" · "+escH(what):"")}</span>${acct}</div>
  <button type="button" class="hsearch" data-search="1">${icon("search")}<span>Search chapters, formulas, questions…</span></button></div>`}
function contHTML(){const subs=gsSubs().filter(k=>CHAP[k]&&CHAP[k].length);if(!subs.length)return "";let L=store.get("bph_lastch",null),fresh=false;
  if(!(L&&subs.includes(L.s)&&CHAP[L.s][+L.g])){const s=subs.find(k=>SUBJ[k].units)||subs[0];let g=0;try{g=nextCh(s)}catch(e){}L={s,g:CHAP[s][g]?g:0};fresh=true}
  const s=L.s,g=+L.g,P=chProg(s,g),nx=P.next,nch=CHAP[s].length;
  const btn=nx||!P.n?`<button type="button" class="btn" data-chgo="${s}|${g}|${nx||"overview"}">${fresh?"Start":"Continue"} ›</button>`:g<nch-1?`<button type="button" class="btn" data-chgo="${s}|${g+1}|overview">Next chapter ›</button>`:`<button type="button" class="btn" data-go="${s}">Open ${escH(SUBJ[s].name)}</button>`;
  return `<div class="card cont" style="--c:${C(s)}"><div class="cont-h"><span class="hti big">${subIcon(s)}</span><div class="cont-t"><small>${fresh?"Start learning":"Continue learning"} · ${escH(SUBJ[s].name)}</small><b>${CHAP[s][g]}</b>${P.n?`<span data-nomath>${nx?`Step ${P.st.indexOf(nx)+1} of ${P.n}: ${CSTEPL(s,nx)}`:"Chapter complete 🎉"} · ${P.p}%</span>`:""}</div></div>
  ${P.n?`<div class="bar"><i style="width:${P.p}%"></i></div>`:""}<div class="row">${btn}<button type="button" class="btn ghost small" data-go="learn">All subjects</button></div></div>`}
function qaHTML(){let due=0;try{due=dueList().length}catch(e){}const B=MODE==="board";
  const T=[[B?"quiz":"xdaily",B?"Quick quiz":"Daily practice",B?"10 questions":"Today's set"],["due","Revise",due?`${due} due today`:"All caught up"],["saved","Doubts","Saved & doubts"],[B?"builder":"xmock",B?"Chapter test":"Mock test",B?"Timed test":"Full paper"],["notes","Notes","Short notes"],["ncert","NCERT","Solved"],["formulas","Formulas","Formula sheets"],[B?"papers":"xpast",B?"Papers":"Past papers",B?"Full papers":"Year-wise"]].filter(([id])=>document.getElementById(id));
  return `<div class="qa"><h2 class="hubh">Quick access</h2><div class="qagrid">${T.map(([id,l,sm])=>`<button type="button" class="qa-b" data-go="${id}"><span class="qa-i">${icon(id)}</span><b>${l}</b><small>${sm}</small></button>`).join("")}</div></div>`}
function renderHomeX(){const t=document.getElementById("homeTop");if(t)t.innerHTML=homeTopHTML();
  const c=document.getElementById("contBox");if(c)c.innerHTML=contHTML();
  const q=document.getElementById("qaBox");if(q)q.innerHTML=qaHTML()}

/* ---------- CHAPTER COURSE: every chapter is a short course with steps, a progress bar and a Next button ----------
   Steps use the chapter's own pages (Topics, Notes, Formulas, NCERT, Practice, Exam questions) plus a free NCERT video
   and a chapter test. Some steps finish by themselves (all topics ticked, 10 questions practised, a test taken);
   the rest have a "Mark as done" button. Finishing every step ticks the chapter's syllabus boxes too. */
let course=store.get("bph_course",{});if(!course||typeof course!=="object"||Array.isArray(course))course={};
const CSC={},CNC={};
const chVid=s=>!!CHAP[s]&&!/^(lr|qt|sgk|stat|law|legal|gk|mus|apt|ndaeng)$/.test(s);
const CSTEPL=(s,k)=>({story:"Story",topics:"Topics",notes:"Notes",video:"Video lesson",formulas:"Formulas",facts:"Key facts",ncert:"NCERT questions",practice:"Practice",pyq:realPyq(s)?"Board PYQs":"Exam questions",test:"Chapter test"}[k]||k);
function chMeta(s,g){const tl=chTopics(s,g)||[],bank=chBank(s,g),c=chNC(s,g),it=c&&s!=="mus"?ncItems(c):{ex:[],iq:[]},nc=it.ex.concat(it.iq),rep=chRep(s,g),pq=chPyq(s,g),F=FORMULAS[s]&&FORMULAS[s][g]?FORMULAS[s][g][1]:[],bq=chBoardQ(s,g,bank),facts=F.length?[]:chFacts(s,g);return {tl,bank,c,it,nc,rep,pq,F,bq,facts}}
function chSteps(s,g,m){const key=s+"|"+g;if(CSC[key])return CSC[key];m=m||chMeta(s,g);const st=[];
  if(CLS==="9"&&fun9(s,g))st.push("story");
  if(m.tl.length)st.push("topics");
  if(m.c&&m.c.e&&m.c.e.notes)st.push("notes");
  if(chVid(s))st.push("video");
  if(m.F.length)st.push("formulas");else if(m.facts.length)st.push("facts");
  if(m.nc.length)st.push("ncert");
  if(m.bank.length)st.push("practice");
  if(m.rep.length+m.pq.length+m.bq.length)st.push("pyq");
  if(m.bank.filter(x=>x.t==="mcq"||x.t==="ar").length>=5)st.push("test");
  CNC[key]=m.nc;return CSC[key]=st}
const chTests=(s,g)=>hist.filter(h=>h&&typeof h.k==="string"&&h.k.indexOf(`chap:${s}:${g}:`)===0);
function chStepDone(s,g,k){const r=course[s+"|"+g];if(r&&r[k])return true;
  if(k==="topics"){const tl=chTopics(s,g)||[];return tl.length>0&&tl.every((_,i)=>topicD[`${s}|${g}|${i}`])}
  if(k==="ncert"){const nc=CNC[s+"|"+g]||[];return nc.length>0&&nc.every(x=>ncDone[x.k])}
  if(k==="practice"){const a=att[s+"|"+(CHAP[s]||[])[g]];return !!(a&&a[1]>=10)}
  if(k==="test")return chTests(s,g).length>0;
  return false}
/* subject rows: course progress filled in small slices after start-up (each chapter builds its bank once) */
var CPQ=[],CPT=0,CPF=false;
function cprogLine(s,g){try{const P=chProg(s,g),md=medalOf(s,g);return P.n?(md?MEDI[md]+" "+MEDN[md]+" · ":"")+`Course ${P.d} of ${P.n} steps · `:""}catch(e){return ""}}
function cprogPaint(el,P){let md=0;try{const k=el.dataset.cprog,i=k.lastIndexOf("|");md=medalOf(k.slice(0,i),+k.slice(i+1))}catch(e){}if(el.dataset.cfmt==="ab"){const st=!P||!P.n?"":P.d>=P.n?"done":P.d>0?"part":"none";el.textContent=(md?MEDI[md]+" ":"")+(P&&P.n?P.d+"/"+P.n:"–");const r=el.closest(".tsrow");if(r)r.dataset.st=st;return}el.textContent=P&&P.n?(md?MEDI[md]+" "+MEDN[md]+" · ":"")+`Course ${P.d} of ${P.n} steps · `:""}
function cprogSet(key){const i=key.lastIndexOf("|"),s=key.slice(0,i),g=+key.slice(i+1);let P=null;try{P=chProg(s,g)}catch(e){}document.querySelectorAll(`[data-cprog="${key}"]`).forEach(el=>cprogPaint(el,P))}
function cprogKick(d,force){if(force)CPF=true;clearTimeout(CPT);CPT=setTimeout(cprogRun,d)}
function cprogRun(){CPT=0;if(window.__RUNID!==RUNID)return;if(!CPF&&typeof INITQ!=="undefined"&&INITQ&&INITQ.length){cprogKick(150);return}
  const t=performance.now();while(CPQ.length&&performance.now()-t<10)cprogSet(CPQ.shift());
  try{trkSum()}catch(e){}if(CPQ.length)cprogKick(CPF?0:40);else CPF=false}
function cprogTxt(s,g){const key=s+"|"+g;if(CSC[key])return `<span data-cprog="${key}">${cprogLine(s,g)}</span>`;
  if(!CPQ.includes(key)){CPQ.push(key);if(!CPT)cprogKick(150)}return `<span data-cprog="${key}"></span>`}
function cprogShowKeys(keys){let q=false;for(let j=keys.length-1;j>=0;j--){const key=keys[j];if(CSC[key])cprogSet(key);else{const i=CPQ.indexOf(key);if(i>=0)CPQ.splice(i,1);CPQ.unshift(key);q=true}}if(q)cprogKick(0,true)}
function cprogShow(s){const n=(CHAP[s]||[]).length;cprogShowKeys(Array.from({length:n},(_,g)=>s+"|"+g))}
function chProg(s,g,m){const st=chSteps(s,g,m),dn=st.map(k=>chStepDone(s,g,k)),d=dn.filter(Boolean).length;return {st,dn,d,n:st.length,p:st.length?Math.round(d*100/st.length):0,next:st.find((k,i)=>!dn[i])||null}}
function chMark(s,g,k,on){const key=s+"|"+g,r=Object.assign({},course[key]||{});if(on)r[k]=Date.now();else delete r[k];course[key]=r;store.set("bph_course",course);
  if(on){const P=chProg(s,g);if(P.n&&P.d===P.n){const u=chUnit(s,g);if(u){SUBJ[s].cols.forEach((_,c2)=>{done[ck(s,u.ui,u.ci,c2)]=true});store.set("bph_done",done)}}}}
function chStepFoot(s,g,tab,P){const i=P.st.indexOf(tab);if(i<0)return "";const k=tab,ok=P.dn[i],prev=P.st[i-1],nx=P.st[i+1],man=!!((course[s+"|"+g]||{})[k]),L=t=>CSTEPL(s,t);
  let act;
  if(ok)act=nx?`<button type="button" class="btn small" data-chtab="${nx}">Next: ${L(nx)} ›</button>`:`<button type="button" class="btn small" data-chtab="overview">See the course ›</button>`;
  else if(k==="test")act=`<span class="note" style="margin:0">This step is done when you finish a chapter test.</span>`;
  else act=`<button type="button" class="btn small" data-cdone="${k}">✓ Mark as done${nx?` · next: ${L(nx)}`:""}</button>`;
  return `<div class="cstepf" role="group" aria-label="Course step ${i+1} of ${P.n}"><div class="cs-info"><b>Step ${i+1} of ${P.n}</b><span>${L(k)}${ok?" · done ✓":""}</span></div><div class="cs-act">${prev?`<button type="button" class="btn ghost small" data-chtab="${prev}">‹ ${L(prev)}</button>`:""}${act}${ok&&man?`<button type="button" class="linkbtn" data-cundo="${k}">Undo</button>`:""}</div></div>`}
function chPathHTML(s,g,P){if(!P.n)return "";const nch=CHAP[s].length,nx=P.next,L=k=>CSTEPL(s,k);
  return `<div class="card cpath"><div class="today-h"><h2>Chapter course</h2>${medalHTML(s,g)}<span class="note" data-nomath>${P.d} of ${P.n} steps · ${P.p}%</span></div><div class="bar"><i style="width:${P.p}%"></i></div>
  <ol class="cplist">${P.st.map((k,i)=>`<li class="${P.dn[i]?"done":k===nx?"next":""}"><button type="button" data-chtab="${k}"><span class="cpn" aria-hidden="true">${P.dn[i]?"✓":i+1}</span><span class="cpl">${L(k)}</span><span class="cps">${P.dn[i]?"Done":k===nx?"Up next":""}</span></button></li>`).join("")}</ol>
  ${nx?`<button type="button" class="btn" data-chtab="${nx}">${P.d?"Continue":"Start"}: ${L(nx)} ›</button>`:`<div class="cpdone"><b>🎉 Chapter complete!</b> You finished every step of this chapter.</div>${g<nch-1?`<button type="button" class="btn" data-chgo="${s}|${g+1}|overview">Next chapter: ${CHAP[s][g+1]} ›</button>`:""}`}<div class="cpsess"><p class="note" data-nomath>${medalNext(s,g,P)}</p><button type="button" class="btn ghost small" data-sessgo="${s}|${g}">📚 Study this chapter in a session</button></div></div>`}
const chVidQ=(s,g)=>`Class ${(window.XSUB&&XSUB[s]&&/^\d+$/.test(String(XSUB[s].cls||"")))?XSUB[s].cls:CLS} ${String(SUBJ[s].name).replace(/\s*\([^)]*\)/g,"").trim()} ${CHAP[s][g]}`;
function chTestHTML(s,g,name,m){const mc=m.bank.filter(x=>x.t==="mcq"||x.t==="ar").length,wr=m.bank.length-mc,T=chTests(s,g).slice().sort((a,b)=>b.at-a.at),best=T.reduce((a,h)=>Math.max(a,h.max?Math.round(h.got*100/h.max):0),0);
  return `<div class="card ctest"><h2>Chapter test</h2><p class="note" style="margin-top:0">The last step: a short timed test on ${name} only. Afterwards you see your score, the right answers and where you lost marks.</p>
  <div class="row">${mc>=5?`<button type="button" class="btn" data-chtest="mcq" data-chn="${Math.min(10,mc)}">${Math.min(10,mc)} MCQs · 10 min</button>`:""}${mc>=8&&wr>=5?`<button type="button" class="btn ghost" data-chtest="mixed">25-mark test · 45 min</button>`:""}</div>
  ${T.length?`<div class="ctres"><h3>Your attempts</h3><ul class="reslist">${T.slice(0,5).map(h=>`<li><span>${new Date(h.at).toLocaleDateString("en-IN",{day:"numeric",month:"short"})} · ${escH(h.title||"Test")}</span><b data-nomath>${h.got}/${h.max}${h.pend?` (+${h.pend} to mark)`:""}</b></li>`).join("")}</ul><p class="note">Best score: <b>${best}%</b>${best<60?". Revise the notes and practise, then try again.":". Good work!"}</p></div>`:""}</div>`}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;if(!(d.cdone||d.cundo)||!CHS.s)return;
  const s=CHS.s,g=+CHS.g;if(!SUBJ[s]||!CHAP[s])return;
  if(d.cundo){chMark(s,g,d.cundo,false);renderChapter(true);return}
  chMark(s,g,d.cdone,true);const P=chProg(s,g),i=P.st.indexOf(d.cdone),nx=P.n&&P.d===P.n?"overview":(P.st[i+1]||P.next||"overview");
  CHS.tab=nx;CHS.more=0;CHS.tp=null;saveCHS();renderChapter();try{scrollTo(0,0)}catch(_){}
  alertBox(P.n&&P.d===P.n?"Chapter complete! 🎉":`Step done ✓ · ${P.d} of ${P.n}`)});

/* ---------- SEARCH: one box (🔍 in the header, or the / key) that finds pages, chapters, topics, formulas, notes and questions ---------- */
const GS={idx:null,q:"",f:"all",items:[],sel:-1,from:null,t:0,open:{}};
const GSKINDS=[["all","All"],["chap","Chapters"],["topic","Topics"],["formula","Formulas"],["note","Notes"],["q","Questions"],["page","Pages"]];
const GSHEAD={page:"Pages",chap:"Chapters",topic:"Topics",formula:"Formulas",note:"Notes",q:"Questions"};
const GSIC=icon("search");
const gsPlain=h=>String(h==null?"":h).replace(/<br\s*\/?>/gi," ").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();
function gsSubs(){let l=[];try{l=modeSubjects()}catch(e){l=KEYS}return l.filter(k=>SUBJ[k])}
/* everything searchable for this student's class and subjects, built the first time search opens */
function gsBuild(){const P=[],subs=gsSubs(),seen=new Set(),add=o=>{o.lc=(o.t+" "+(o.d||"")+" "+(o.x||"")).toLowerCase();P.push(o)};
  NAV.forEach(([g,items])=>items.forEach(([id,l])=>{if(seen.has(id))return;seen.add(id);if(SUBJ[id])return;add({k:"page",t:l,d:NAVDESC[id]||g,go:id})}));
  [["learn","Padhai"],["practice","Practice & Tests"],["revise","Revise"],["me","Profile"]].forEach(([id,l])=>{if(!seen.has(id))add({k:"page",t:l,d:NAVDESC[id]||"",go:id})});
  subs.forEach(s=>{const S=SUBJ[s],chs=CHAP[s]||[];
    add({k:"page",t:S.name,d:`Subject · ${chs.length} chapters`,go:s});
    chs.forEach((c,g)=>{add({k:"chap",t:c,d:S.name,chgo:`${s}|${g}|overview`,s});
      let tl=[];try{tl=chTopics(s,g)||[]}catch(e){}
      tl.forEach(tp=>{const t=gsPlain(tp);if(t)add({k:"topic",t,d:`${c} · ${S.name}`,chgo:`${s}|${g}|topics`,s})})});
    try{fsData(s).forEach(c=>{const g=chs.indexOf(c[0]);(c[1]||[]).forEach(r=>{const t=gsPlain(r[0]);if(t)add({k:"formula",t,x:gsPlain(r[1]),d:`${c[0]} · ${S.name}`,chgo:g>=0?`${s}|${g}|formulas`:"",go:g>=0?"":"formulas",s})})})}catch(e){}
    try{ncChapters(s,"new").forEach(c=>{const g=+String(c.key).split("~")[1];if(!(g>=0))return;parseNotes(c.e.notes,"new").forEach(x=>(x.pts||[]).forEach(p=>{const t=gsPlain(p);if(t)add({k:"note",t,d:`${gsPlain(x.h)} · ${c.name}`,chgo:`${s}|${g}|notes`,s})}))})}catch(e){}});
  BANK.forEach(x=>{if(!subs.includes(x.s)||!x.q)return;add({k:"q",t:gsPlain(x.q),d:`${x.chn||(CHAP[x.s]||[])[x.ch]||""} · ${SUBJ[x.s].name}`,id:x.id,s:x.s})});
  return P}
const gsRe=w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function gsFind(q){const words=q.toLowerCase().split(/\s+/).filter(Boolean),out={page:[],chap:[],topic:[],formula:[],note:[],q:[]};if(!words.length)return out;
  const ql=q.toLowerCase().trim(),first=new RegExp("(^|[^a-z0-9])"+gsRe(words[0]));
  for(const it of GS.idx){if(!words.every(w=>it.lc.includes(w)))continue;const tl=it.t.toLowerCase();
    const sc=tl===ql?100:tl.startsWith(ql)?70:first.test(tl)?50:tl.includes(ql)?35:15;out[it.k].push([sc-Math.min(20,tl.length/40),it])}
  Object.keys(out).forEach(k=>{out[k].sort((a,b)=>b[0]-a[0]);out[k]=out[k].map(x=>x[1])});return out}
function gsMark(t,q){const words=q.toLowerCase().split(/\s+/).filter(w=>w.length>1);let h=escH(t);if(!words.length)return h;
  try{h=h.replace(new RegExp("("+words.map(w=>gsRe(escH(w))).join("|")+")","gi"),"<mark>$1</mark>")}catch(e){}return h}
const gsCut=(t,q,n)=>{if(t.length<=n)return t;const i=t.toLowerCase().indexOf(q.toLowerCase().split(/\s+/)[0]||"");const a=Math.max(0,Math.min(i-30,t.length-n));return (a?"…":"")+t.slice(a,a+n)+(a+n<t.length?"…":"")};
function gsOpen(from){let ov=document.getElementById("gs");GS.from=from||document.activeElement;
  if(!ov){ov=document.createElement("div");ov.id="gs";ov.className="gs";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","Search");
    ov.innerHTML=`<div class="gsbox"><div class="gshead">${GSIC}<input id="gsIn" type="text" inputmode="search" enterkeyhint="search" autocomplete="off" spellcheck="false" placeholder="Search chapters, topics, formulas, questions…" aria-label="Search the app" aria-controls="gsRes"><button type="button" class="gsx" data-gsclose="1" aria-label="Close search">✕</button></div>
    <div class="gschips" role="group" aria-label="What to show">${GSKINDS.map(([k,l])=>`<button type="button" class="gsc" data-gsf="${k}" aria-pressed="${k===GS.f}">${l}</button>`).join("")}</div><div id="gsRes" class="gsres"></div><p class="vh" id="gsSay" aria-live="polite"></p></div>`;
    document.body.appendChild(ov)}
  ov.hidden=false;document.body.classList.add("gsopen");
  if(!GS.idx){document.getElementById("gsRes").innerHTML=`<p class="note gsempty">Loading…</p>`;setTimeout(()=>{try{GS.idx=gsBuild()}catch(e){GS.idx=[]}gsRender()},30)}else gsRender();
  const i=document.getElementById("gsIn");i.value=GS.q;setTimeout(()=>{try{i.focus();i.select()}catch(e){}},20)}
function gsClose(){const ov=document.getElementById("gs");if(!ov||ov.hidden)return;ov.hidden=true;document.body.classList.remove("gsopen");try{GS.from&&GS.from.isConnected&&GS.from.focus()}catch(e){}}
function gsRecent(){const r=store.get("bph_srecent",[]);return Array.isArray(r)?r.filter(x=>typeof x==="string").slice(0,6):[]}
function gsKeep(q){q=q.trim();if(q.length<2)return;store.set("bph_srecent",[q,...gsRecent().filter(x=>x.toLowerCase()!==q.toLowerCase())].slice(0,6))}
function gsRender(){const box=document.getElementById("gsRes");if(!box||!GS.idx)return;const q=GS.q.trim();GS.items=[];GS.sel=-1;
  document.querySelectorAll("#gs [data-gsf]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.gsf===GS.f)));
  if(q.length<2){const rec=gsRecent(),sug=[];gsSubs().forEach(s=>{try{const c=(CHAP[s]||[])[nextCh(s)];if(c&&sug.length<5)sug.push(c)}catch(e){}});
    box.innerHTML=`${rec.length?`<div class="gsg"><h3>Recent</h3><div class="gstags">${rec.map(r=>`<button type="button" class="gstag" data-gsq="${escH(r)}">${escH(r)}</button>`).join("")}<button type="button" class="linkbtn" data-gsclear="1">Clear</button></div></div>`:""}
      ${sug.length?`<div class="gsg"><h3>Up next to study</h3><div class="gstags">${sug.map(r=>`<button type="button" class="gstag" data-gsq="${escH(r)}">${escH(r)}</button>`).join("")}</div></div>`:""}
      <p class="note gsempty">Find chapters, topics, formulas, notes, questions and app pages here.</p>`;
    document.getElementById("gsSay").textContent="";return}
  const R=gsFind(q),order=GS.f==="all"?["chap","topic","formula","note","q","page"]:[GS.f],lim=GS.f==="all"?4:40;let h="",n=0;
  order.forEach(k=>{const list=R[k]||[];if(!list.length)return;n+=list.length;
    h+=`<div class="gsg"><h3>${GSHEAD[k]} <small>${list.length}</small></h3><ul class="gslist">${list.slice(0,lim).map(it=>{const i=GS.items.push(it)-1;return `<li>${gsRow(it,i,q)}</li>`}).join("")}</ul>${list.length>lim?`<button type="button" class="linkbtn gsmore" data-gsf="${k}">See all ${list.length} ${GSHEAD[k].toLowerCase()}</button>`:""}</div>`});
  if(!n){h=`<div class="gsnone"><p>Nothing found for <b>"${escH(q)}"</b>.</p><p class="note">Check the spelling, or try a shorter word (like "ohm" or "mole").</p><button type="button" class="btn small" data-dfq="${escH(q)}">🔎 Ask Doubt Finder</button></div>`}
  box.innerHTML=h;document.getElementById("gsSay").textContent=n?`${n} results`:"No results"}
function gsRow(it,i,q){const k=it.k,ic=k==="chap"||k==="topic"||k==="note"||k==="formula"||k==="q"?(it.s&&SUBJ[it.s]?`<span class="gsi-ic" style="--c:${C(it.s)}">${subIcon(it.s)}</span>`:`<span class="gsi-ic">${icon("notes")}</span>`):`<span class="gsi-ic">${SUBJ[it.go]?subIcon(it.go):icon(it.go)}</span>`;
  if(k==="q"){const o=GS.open[it.id];return `<button type="button" class="gsi" data-gsi="${i}" aria-expanded="${!!o}">${ic}<span class="gsi-t"><b>${gsMark(gsCut(it.t,q,140),q)}</b><small>${escH(it.d)}</small></span></button>${o?gsQHTML(it):""}`}
  return `<button type="button" class="gsi" data-gsi="${i}">${ic}<span class="gsi-t"><b>${gsMark(k==="note"?gsCut(it.t,q,150):it.t,q)}</b>${it.x?`<span class="gsi-x">${escH(it.x)}</span>`:""}<small>${escH(it.d)}</small></span><span class="hgo" aria-hidden="true">›</span></button>`}
function gsQHTML(it){const x=BANK.find(y=>y.id===it.id);if(!x)return "";
  return `<div class="gsq"><div class="qt">${x.q}</div>${x.o?`<ol class="gsopts" type="A">${x.o.map((o,j)=>`<li class="${j===x.a?"ok":""}">${o}</li>`).join("")}</ol>`:""}<div class="ans">${x.o?`<b>Answer: ${String.fromCharCode(65+x.a)}.</b> `:"<b>Solution:</b> "}${x.sol||""}</div>
  <div class="row"><button type="button" class="btn small" data-gschgo="${x.s}|${x.ch}|practice">Practise this chapter</button></div></div>`}
function gsGo(it){if(!it)return;gsKeep(GS.q);
  if(it.k==="q"){GS.open[it.id]=!GS.open[it.id];gsRender();return}
  gsClose();if(it.chgo){gsChgo(it.chgo);return}if(it.go)go(it.go)}
function gsChgo(v){const b=document.createElement("button");b.hidden=true;b.dataset.chgo=v;document.body.appendChild(b);b.click();b.remove()}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.search){gsOpen(b);return}
  if(!b.closest("#gs"))return;
  if(d.gsclose)gsClose();
  if(d.gsf){GS.f=d.gsf;gsRender();const r=document.getElementById("gsRes");if(r)r.scrollTop=0}
  if(d.gsq!=null){GS.q=d.gsq;const i=document.getElementById("gsIn");if(i)i.value=GS.q;gsRender()}
  if(d.gsclear){store.set("bph_srecent",[]);gsRender()}
  if(d.gsi!=null){const it=GS.items[+d.gsi];gsGo(it);if(it&&it.k==="q"){const nb=document.querySelector(`#gs [data-gsi="${GS.items.indexOf(it)}"]`);if(nb)nb.focus()}}
  if(d.gschgo){gsKeep(GS.q);gsClose();gsChgo(d.gschgo)}
  });
document.addEventListener("click",e=>{const ov=document.getElementById("gs");if(ov&&!ov.hidden&&e.target===ov)gsClose()});
document.addEventListener("input",e=>{if(e.target&&e.target.id==="gsIn"){GS.q=e.target.value;clearTimeout(GS.t);GS.t=setTimeout(gsRender,120)}});
document.addEventListener("keydown",e=>{const ov=document.getElementById("gs"),open=ov&&!ov.hidden,t=e.target,typing=t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable);
  if(!open){if((!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key==="/")||((e.ctrlKey||e.metaKey)&&(e.key==="k"||e.key==="K"))){if(document.getElementById("gate")&&document.getElementById("gate").classList.contains("on"))return;e.preventDefault();gsOpen()}return}
  if(e.key==="Escape"){e.preventDefault();gsClose();return}
  const btns=[...ov.querySelectorAll("[data-gsi]")];
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(!btns.length)return;e.preventDefault();let i=btns.indexOf(document.activeElement);i=e.key==="ArrowDown"?Math.min(btns.length-1,i+1):i-1;if(i<0){document.getElementById("gsIn").focus();return}btns[i].focus();return}
  if(e.key==="Enter"&&t&&t.id==="gsIn"){e.preventDefault();clearTimeout(GS.t);gsRender();const f=ov.querySelector("[data-gsi]");if(f)f.click();return}
  if(e.key==="Tab"){const f=[...ov.querySelectorAll("button,input,[href],[tabindex]:not([tabindex='-1'])")].filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});

/* ---------- JEE and NDA SECTIONS: for droppers and students who prepare only for the exam ----------
   Picked on the class page next to Class 9–12. They use the Class 12 data with the exam mode fixed, have the
   Class 11 and Class 12 subjects as full subjects, no board pages, and four extra pages:
   tguide (official dates + eligibility), tplan (drop-year roadmap), tsyl (full syllabus) and tssb (NDA: SSB + fitness).
   Official dates checked on 11 Dec 2026: NTA JEE (Main) 2027 notice and information bulletin (jeemain.nta.nic.in),
   jeeadv.ac.in (IIT Delhi), UPSC NDA & NA (I) 2027 page and the UPSC calendar 2027 (NDA & NA (II)). */
const TRKCAL={
  jee:[{ex:"jee",d:"2027-01-20",e:"2027-01-28",n:"JEE Main 2027 · Session 1",t:"20, 21, 22, 23, 24 and 28 January 2027"},
    {ex:"jee",d:"2027-04-02",e:"2027-04-07",n:"JEE Main 2027 · Session 2",t:"2 to 7 April 2027"},
    {ex:"jeeadv",d:"2027-05-23",e:"2027-05-23",n:"JEE Advanced 2027",t:"Sunday 23 May 2027 · organised by IIT Delhi"}],
  nda:[{ex:"nda",d:"2026-12-22",e:"2026-12-22",n:"NDA & NA (I) 2027 · last date to apply",t:"22 December 2026, 6:00 PM, only on upsconline.nic.in",apply:1},
    {ex:"nda",d:"2027-04-11",e:"2027-04-11",n:"NDA & NA (I) 2027 · written exam",t:"Sunday 11 April 2027"},
    {ex:"nda",d:"2027-05-12",e:"2027-06-01",n:"NDA & NA (II) 2027 · applications",t:"Notice on 12 May 2027 · apply by 1 June 2027 (UPSC calendar)",apply:1},
    {ex:"nda",d:"2027-09-19",e:"2027-09-19",n:"NDA & NA (II) 2027 · written exam",t:"Sunday 19 September 2027 (UPSC calendar)"}]};
const TRKHI={jee:{phy11:[1,2,3,4,5,6,10,13],chem11:[0,1,3,5,7,8],math11:[0,2,5,6,7,8,9,11]},nda:{math11:[0,2,3,5,6,7,8,9,12]}};
const TRKPICK={
  jee:{t:"JEE section",tag:"Droppers · only JEE",d:"JEE Main and Advanced: Physics, Chemistry and Maths of Class 11 and Class 12 in one place, with no school or board pages.",
    f:["Full syllabus tracker, Class 11 + 12","Drop-year roadmap to exam day","Official 2027 dates and an eligibility check","Mocks with the real marking, papers by year"]},
  nda:{t:"NDA section",tag:"Droppers · only NDA",d:"NDA & NA (UPSC): Maths of Class 11 and 12 and the GAT paper (English for NDA and General Knowledge), with help for the SSB interview.",
    f:["English in the NDA style: errors, vocabulary, comprehension","Maths 11 + 12 and GK with full mocks","SSB interview guide and a fitness log","Official 2027 dates and an age check"]}};
const trkD0=()=>{const t=new Date();t.setHours(0,0,0,0);return t};
const trkDays=d=>Math.round((new Date(d+"T00:00:00")-trkD0())/864e5);
const trkFmt=d=>new Date(d+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
const trkAdd=(d,n)=>{const x=new Date(d+"T00:00:00");x.setDate(x.getDate()+n);return dateKey(x)};
function trkNext(ex,t){const L=(TRKCAL[t||TRACK]||[]).filter(x=>!x.apply&&(!ex||x.ex===ex)&&trkDays(x.e)>=0);return L[0]||null}
function trkHi(s,g){const t=TRACK||"jee",own=(TRKHI[t]||{})[s];if(own)return own.includes(g);const E=EXAMS[t==="nda"?"nda":"jee"];return !!(E&&E.hi&&E.hi[s]&&E.hi[s].includes(g))}
const trkCls=s=>/11$/.test(s)?"11":["phy","chem","math","bio"].includes(s)?"12":"GAT";
function trkLeft(x){const n=trkDays(x.d),e=trkDays(x.e);return e<0?"Done":n>1?n+" days":n===1?"Tomorrow":n===0?"Today":"On now"}

/* class page: the two sections, after the class cards */
function trackPickHTML(){return `<div class="trk"><div class="trk-h"><h2>Preparing only for an exam?</h2><p class="note">Taking a drop year, or studying only for JEE or NDA? Pick a section. It has the Class 11 and Class 12 syllabus together, and nothing from school or board exams.</p></div>
  <div class="trkgrid">${TRACKS.map(t=>{const I=TRKPICK[t],K=TRACKINFO[t],on=CLASS===t,nx=trkNext(null,t);
    return `<div class="trkcard t-${t} ${on?"on":""}"><div class="trktop"><span class="trkic" aria-hidden="true">${K.ic}</span><div class="trkt"><h3>${I.t}</h3><span class="clstag">${I.tag}</span></div>${on?`<span class="tag">Current</span>`:""}</div>
    <p class="note">${I.d}</p><ul class="trkfeat">${I.f.map(x=>`<li>${x}</li>`).join("")}</ul>
    ${nx?`<p class="trknx">Next: <b>${nx.n}</b> · ${trkFmt(nx.d)} · ${trkLeft(nx)}</p>`:""}
    <div class="row"><button class="btn" data-cls="${t}">${on?"Continue in the "+I.t:"Choose the "+I.t}</button></div></div>`}).join("")}</div></div>`}
/* streams / exam pages do not apply inside a section */
function trackSwitchHTML(){const I=TRACKINFO[TRACK];return `<div class="card"><h2>You are in the ${I.sec}</h2><p class="note" style="margin-top:0">The ${I.sec} has no streams and no board part. For school or board exams, choose your class instead.</p><div class="row"><button class="btn" data-go="xhome">Go to ${I.name} home</button><button class="btn ghost" data-go="classes">Change class or section</button></div></div>`}
/* the section card on the Home page */
function trackHomeHTML(){const I=TRACKINFO[TRACK],up=(TRKCAL[TRACK]||[]).filter(x=>trkDays(x.e)>=0).slice(0,3);
  const tiles=[["tsyl","Full syllabus","Class 11 + 12 chapters"],["tplan","Drop-year roadmap","Phases to exam day"],["tguide","Dates & eligibility","Official 2027 dates"],...(TRACK==="nda"?[["tssb","SSB & fitness","Interview + fitness log"]]:[])];
  return `<div class="card trkhome"><div class="trkhome-h"><span class="trkic" aria-hidden="true">${I.ic}</span><div class="trkt"><b>${I.sec} · droppers</b><small>${I.full} · Class 11 + 12</small></div><button type="button" class="linkbtn" data-go="classes">Change</button></div>
  ${up.length?`<ul class="trkcal">${up.map(x=>`<li class="${x.apply?"apply":""}"><span><b>${x.n}</b><small>${x.t}</small></span><em>${trkLeft(x)}</em></li>`).join("")}</ul>`:`<p class="note">The official dates of the next exams are not out yet. Add your own date on the exam info page.</p>`}
  <div class="trktiles">${tiles.map(([id,l,d],i)=>`<button type="button" class="trktile" data-go="${id}" style="--i:${i}">${icon(id)}<span><b>${l}</b><small>${d}</small></span></button>`).join("")}</div></div>`}

function trkHead(title,desc){return `<div class="pagehead"><div class="eyebrow">${TRACKINFO[TRACK].sec} · droppers</div><h1>${title}</h1>${desc?`<p>${desc}</p>`:""}</div>`}
function renderTrack(id){const box=document.getElementById(id);if(!box)return;
  if(!TRACK){box.innerHTML=`<div class="stack"><div class="pagehead"><div class="eyebrow">JEE and NDA sections</div><h1>Only for the JEE and NDA sections</h1></div><div class="card"><p style="margin-top:0">This page is part of the JEE and NDA sections for droppers and exam-only students. Pick one on the class page.</p><button class="btn" data-go="classes">Open the class page</button></div></div>`;return}
  if(id==="tsyl")tSyl(box);else if(id==="tplan")tPlan(box);else if(id==="tguide")tGuide(box);else if(id==="tssb")tSsb(box)}

/* ----- exam dates & eligibility ----- */
const TRKEL={jee:{
  "2027":[1,1,"Taking Class 12 in 2027: you can take JEE Main 2027.","Allowed by the Class 12 rule (first time in 2027). You also need a top 2,50,000 rank in JEE Main 2027 and to meet the age rule."],
  "2026":[1,1,"Class 12 in 2026: you can take JEE Main 2027.","Allowed by the Class 12 rule (first time in 2026). If you also took JEE Advanced 2026, 2027 is your second and last attempt."],
  "2025":[1,0,"Passed Class 12 in 2025: you can take JEE Main 2027 (2025 is the earliest year allowed).","Not allowed if you first took Class 12 in 2025. One exception: if your board declared its 2024-25 results on or after 12 June 2025, read the brochure."],
  "2024":[0,0,"Passed Class 12 in 2024 or earlier: not allowed for JEE Main 2027.","Not allowed."]}};
const TRKRULES={jee:[["JEE Main 2027",["No age limit.","Class 12 passed in 2025 or 2026, or taking it in 2027.","Two sessions (January and April); your better score counts."]],
    ["JEE Advanced 2027",["Be in the top 2,50,000 of JEE Main 2027 (B.E./B.Tech paper).","Born on or after 1 October 2002 (SC, ST and PwD: on or after 1 October 1997).","At most two attempts, in two years in a row.","First took Class 12 in 2026 or 2027, with Physics, Chemistry and Maths.","Not admitted to an IIT earlier (details in the brochure)."]]],
  nda:[["NDA & NA (I) 2027",["Unmarried men and women.","Born from 1 July 2008 to 1 July 2011 (both dates included).","Army wing: Class 12 in any stream. Air Force, Navy and Naval Academy: Class 12 with Physics, Chemistry and Maths.","You can apply while you are in Class 12.","Apply only on upsconline.nic.in, by 22 December 2026, 6:00 PM."]],
    ["NDA & NA (II) 2027",["Its own date-of-birth window comes in its notice on 12 May 2027: check it there."]]]};
const TRKLINKS={jee:[["JEE (Main) · NTA","https://jeemain.nta.nic.in"],["JEE (Advanced) 2027","https://jeeadv.ac.in"],["JoSAA counselling","https://josaa.nic.in"]],
  nda:[["UPSC","https://upsc.gov.in"],["UPSC online application","https://upsconline.nic.in"],["Indian Army","https://joinindianarmy.nic.in"],["Indian Navy","https://www.joinindiannavy.gov.in"]]};
let TRKY="";
function trkJeeRes(y){const r=TRKEL.jee[y];if(!r)return "";const L=(ok,t,x)=>`<li class="${ok?"ok":"no"}"><span aria-hidden="true">${ok?"✓":"✗"}</span><span><b>${t}</b> ${x}</span></li>`;
  return `<ul class="trkres">${L(r[0],"JEE Main 2027:",r[2])}${L(r[1],"JEE Advanced 2027:",r[3])}</ul><p class="note">A quick check only. Read the official brochure before you fill the form.</p>`}
function trkDobRes(v){if(!/^\d{4}-\d{2}-\d{2}$/.test(v||""))return "";const ok=v>="2008-07-01"&&v<="2011-07-01",old=v<"2008-07-01";
  return `<ul class="trkres"><li class="${ok?"ok":"no"}"><span aria-hidden="true">${ok?"✓":"✗"}</span><span><b>NDA & NA (I) 2027:</b> ${ok?"your date of birth is inside the window (1 July 2008 to 1 July 2011).":old?"born before 1 July 2008, so over the age limit for this exam.":"born after 1 July 2011, so under the age limit for this exam. A later NDA exam may fit."}</span></li></ul><p class="note">Only the date-of-birth rule is checked here; the notice has the other conditions.</p>`}
function tGuide(box){const T=TRACK,cal=TRKCAL[T];
  const rows=cal.map(x=>{const past=trkDays(x.e)<0,set=!x.apply&&exDates[x.ex]===x.d;return `<li class="${past?"past":""} ${x.apply?"apply":""}"><span class="tgn"><b>${x.n}</b><small>${x.t}</small></span><span class="tgd">${trkLeft(x)}</span>${!x.apply&&!past?`<button type="button" class="btn ghost small" data-trkdate="${x.ex}|${x.d}" aria-pressed="${set}">${set?"Countdown set ✓":"Use for countdown"}</button>`:""}</li>`}).join("");
  const check=T==="jee"?`<label for="trkY">When did you first take the Class 12 board exam?</label><select id="trkY"><option value="">Choose a year</option>${[["2027","2027 (taking it now)"],["2026","2026"],["2025","2025"],["2024","2024 or earlier"]].map(([v,l])=>`<option value="${v}" ${TRKY===v?"selected":""}>${l}</option>`).join("")}</select><div id="trkRes" aria-live="polite">${trkJeeRes(TRKY)}</div>`
    :`<label for="trkDob">Your date of birth (as in your Class 10 certificate)</label><input type="date" id="trkDob" min="2000-01-01" max="2016-12-31"><div id="trkRes" aria-live="polite"></div>`;
  box.innerHTML=`<div class="stack">${trkHead("Exam dates & eligibility","The official 2027 dates and the rules for who can take the exam. Checked on 11 December 2026 from the official websites. Dates can change, so check the official site before you apply.")}
  <div class="card"><h2>Official calendar</h2><ul class="tglist">${rows}</ul><p class="note" style="margin-bottom:0">“Use for countdown” puts that date on your Home countdown.</p></div>
  <div class="card trkck"><h2>${T==="jee"?"Can I take JEE Main and Advanced in 2027?":"Does my age fit NDA (I) 2027?"}</h2>${check}</div>
  ${TRKRULES[T].map(([h,L])=>`<div class="card"><h2>${h}: who can take it</h2><ul class="trkrules">${L.map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("")}
  <div class="card"><h2>Official websites</h2><ul class="reslist">${TRKLINKS[T].map(([n,u])=>`<li><span><b>${n}</b><br><small class="note">${u.replace(/^https:\/\/(www\.)?/,"")}</small></span><a class="btn ghost small" href="${u}" target="_blank" rel="noopener">Open</a></li>`).join("")}</ul><p class="note" style="margin-bottom:0">Pay fees and fill forms only on these sites. Ignore “direct link” messages on WhatsApp.</p></div></div>`}

/* ----- drop-year roadmap ----- */
const TRKPH={
  c11:{t:"Class 11 syllabus",jee:["Physics: mechanics first (motion, laws of motion, work and energy, rotation, gravitation), then heat and waves","Chemistry: mole concept, atomic structure, bonding, equilibrium, organic basics (GOC), hydrocarbons","Maths: sets, trigonometry, sequences, P&C, binomial, straight lines, conics, limits","Every chapter: finish its course steps and the chapter test"],
    nda:["Maths Class 11: sets, trigonometry, complex numbers, P&C, binomial, sequences, straight lines, conics, statistics","English for NDA: one chapter every three or four days","GK: one area a week (polity, geography, history, science)","Fitness: easy runs, three days a week"],ch:t=>t==="jee"?["phy11","chem11","math11"]:["math11","ndaeng"]},
  c12:{t:"Class 12 syllabus",jee:["Physics: electrostatics, current, magnetism, EMI and AC, optics, modern physics","Chemistry: solutions, electrochemistry, kinetics, coordination compounds, organic reactions","Maths: calculus (the biggest part), vectors and 3D, matrices and determinants, probability","Keep Class 11 alive: one old chapter test every week"],
    nda:["Maths Class 12: matrices, determinants, calculus, vectors, 3D, probability","GK: current events every day, static GK chapters","English: revise the rules, learn words every day","Fitness: four days a week"],ch:t=>t==="jee"?["phy","chem","math"]:["math","sgk"]},
  hi:{t:"High-weight chapters first (Class 11 + 12)",jee:["Start with the ★ chapters in Full syllabus","One subject block a day: Physics → Chemistry → Maths","A chapter test after every chapter","One full mock every Sunday"],nda:["Start with the ★ Maths chapters in Full syllabus","English and GK every day","One Maths paper and one GAT paper a week","Fitness four days a week"],hi:1},
  mock:{t:"Full mocks and previous papers",jee:["Two full mocks a week, with the real timing and marking","Spend as long on the analysis as on the test","Solve previous years' papers (Papers by year)","Re-do your Revision list every day"],nda:["One Maths paper and one GAT paper a week","Previous years' papers (Papers by year)","Re-do your Revision list every day","Practise the 2.4 km run four days a week"]},
  sprint:{t:"Sprint: high-weight chapters and mocks",jee:["Only the ★ chapters you have not finished","Two full mocks a week","Formula sheets and key facts every day","No brand-new long topics now"],nda:["Only the ★ Maths chapters you have not finished","A GAT mini test every second day","Key facts and GK every day","No brand-new long topics now"],hi:1},
  rev:{t:"Final revision",jee:["Formula sheets, key facts and flashcards","Revision list: re-do every wrong question","One mock every two or three days, at the real exam time","Sleep well and keep the same daily routine"],nda:["Maths formulas and key facts, GK flashcards","Revision list: re-do every wrong question","One Maths and one GAT paper every few days, at exam time","Sleep well; keep up light fitness"]}};
const TRKGAP={jee:{"jee>jee":{t:"Between the two sessions",g:["Check your Session 1 score and the answer key on the NTA site","Finish the chapters you skipped","Three mocks a week and JEE Main papers by year","Keep two hours a day for Advanced-level problems"]},
    "jee>jeeadv":{t:"JEE Advanced preparation",g:["Only if you are in the top 2,50,000 of JEE Main","Multi-correct, numerical and matching-list questions","Paper 1 and Paper 2 style mocks every week","Register for JEE Advanced on time on jeeadv.ac.in"]}},
  nda:{"nda>nda":{t:"After NDA (I): SSB and the next attempt",g:["If you clear the written exam: prepare for the SSB interview (SSB & fitness page)","If not: NDA (II) is next, so keep studying (check that your age fits its notice)","Fitness every day","Read a newspaper every day for GK and the interview"]}}};
function trkChaps(subs,hiOnly){return subs.filter(s=>CHAP[s]).flatMap(s=>CHAP[s].map((n,g)=>[s,g,n]).filter(([s2,g2])=>!hiOnly||trkHi(s2,g2)))}
function trkPhases(){const T=TRACK,today=dateKey(trkD0()),up=(TRKCAL[T]||[]).filter(x=>!x.apply&&trkDays(x.e)>=0);if(!up.length)return null;
  const P=[],add=(k,from,to,list,chs)=>{const n=Math.round((new Date(to+"T00:00:00")-new Date(from+"T00:00:00"))/864e5)+1;if(n>0)P.push({k,t:TRKPH[k]?TRKPH[k].t:k,from,to,n,goals:list,chs})};
  const D=trkDays(up[0].d);
  if(D>0){const segs=D>=150?[[.35,"c11"],[.35,"c12"],[.2,"mock"],[.1,"rev"]]:D>=60?[[.55,"hi"],[.3,"mock"],[.15,"rev"]]:D>=21?[[.65,"sprint"],[.35,"rev"]]:[[1,"rev"]];
    let st=0;segs.forEach(([f,k],i)=>{const len=i===segs.length-1?D-st:Math.max(1,Math.round(D*f));const ph=TRKPH[k],subs=ph.ch?ph.ch(T):TRACKINFO[T].keys;
      add(k,trkAdd(today,st),trkAdd(today,st+len-1),ph[T],(ph.ch||ph.hi)?trkChaps(subs,!!ph.hi):null);st+=len})}
  up.forEach((x,i)=>{P.push({k:"exam",t:x.n,from:x.d,to:x.e,n:0,exam:1,goals:[x.t]});const nx=up[i+1];if(!nx)return;
    const gp=(TRKGAP[T]||{})[x.ex+">"+nx.ex];if(!gp)return;let from=trkAdd(x.e,1);if(from<today)from=today;const to=trkAdd(nx.d,-1);if(to>=from){const n=Math.round((new Date(to+"T00:00:00")-new Date(from+"T00:00:00"))/864e5)+1;P.push({k:"gap",t:gp.t,from,to,n,goals:gp.g})}});
  return P}
const TRKWEEK={jee:["Monday to Saturday: three study blocks a day, one per subject, about 90 minutes each","Every day: 30 minutes on the Revision list (your mistakes)","Sunday: one full mock at the real exam time, then the analysis","Sleep 7–8 hours; take a short break every hour"],
  nda:["Maths: two hours a day","English for NDA: 45 minutes · GK: one hour (newspaper + static GK)","Fitness: 45 minutes, early morning","Sunday: one Maths paper and one GAT paper"]};
function tPlan(box){const T=TRACK,P=trkPhases(),today=dateKey(trkD0()),nx=trkNext(null);
  const chips=chs=>chs&&chs.length?`<details class="trkchs"><summary>Chapters in this phase (${chs.length})</summary><div class="chiprow">${chs.map(([s,g,n])=>`<button type="button" class="trkchip" data-chgo="${s}|${g}|overview"><small>${trkCls(s)}</small>${escH(n)}${trkHi(s,g)?" ★":""}</button>`).join("")}</div></details>`:"";
  const ph=P?P.map(p=>{const now=!p.exam&&p.from<=today&&p.to>=today,past=p.to<today;return `<li class="trkph ${p.exam?"exam":""} ${now?"now":""} ${past?"past":""}"><div class="trkph-h"><b>${p.t}</b><span>${p.exam?(p.from===p.to?trkFmt(p.from):trkFmt(p.from)+" – "+trkFmt(p.to)):trkFmt(p.from)+" – "+trkFmt(p.to)+" · "+p.n+" day"+(p.n===1?"":"s")}${now?" · <em>now</em>":""}</span></div>${p.exam?`<p class="note" style="margin:0">${p.goals[0]}</p>`:`<ul>${p.goals.map(g=>`<li>${g}</li>`).join("")}</ul>${chips(p.chs)}`}</li>`}).join(""):"";
  box.innerHTML=`<div class="stack">${trkHead("Drop-year roadmap","Your time till the exam, cut into phases. It uses the official 2027 dates and moves on by itself as the days pass. For a day-by-day list of chapters, use My study plan.")}
  ${P?`<div class="card trkplan-top"><div><b>${nx?trkLeft(nx):"—"}</b><span>${nx?"to "+nx.n:""}</span></div><div><b>${TRACKINFO[T].keys.filter(s=>CHAP[s]).reduce((a,s)=>a+CHAP[s].length,0)}</b><span>chapters in the syllabus</span></div><div class="row"><button type="button" class="btn small" data-go="myplan">Make my day-by-day plan</button><button type="button" class="btn ghost small" data-go="tsyl">Full syllabus</button></div></div>
  <ol class="trkphases">${ph}</ol>`:`<div class="card"><p style="margin-top:0">The official dates for the next exams are not out yet. Set your own target date in My study plan.</p><button class="btn" data-go="myplan">My study plan</button></div>`}
  <div class="card"><h2>A good week</h2><ul class="trkrules">${TRKWEEK[T].map(x=>`<li>${x}</li>`).join("")}</ul></div></div>`}

/* ----- full syllabus (Class 11 + 12) ----- */
let TSYF="all";
const TSYG={jee:[["Physics",["phy11","phy"]],["Chemistry",["chem11","chem"]],["Maths",["math11","math"]]],nda:[["Maths",["math11","math"]],["English for NDA (GAT)",["ndaeng"]],["General Knowledge (GAT)",["sgk"]]]};
function trkSum(){const w=document.querySelector("#tsyl .tsyl");if(!w)return;const rows=[...w.querySelectorAll(".tsrow")],c={done:0,part:0,none:0};rows.forEach(r=>{if(c[r.dataset.st]!=null)c[r.dataset.st]++});
  const left=rows.length-c.done-c.part-c.none,el=w.querySelector(".tssum");
  if(el)el.innerHTML=`<b>${c.done}</b> of ${rows.length} chapters complete · <b>${c.part}</b> in progress · <b>${c.none}</b> not started${left?` <small class="note">(${left} still being counted)</small>`:""}`;
  const bar=w.querySelector(".tsbar i");if(bar)bar.style.width=(rows.length?Math.round((c.done+c.part*.5)*100/rows.length):0)+"%";
  w.querySelectorAll(".tsgrp").forEach(g=>{const r=[...g.querySelectorAll(".tsrow")],d=r.filter(x=>x.dataset.st==="done").length,h=g.querySelector(".tsgn");if(h)h.textContent=`${d} of ${r.length} complete`})}
function tSyl(box){const T=TRACK,keys=[],F=[["all","All"],["hi","★ High weight"],["none","Not started"],["part","In progress"],["done","Complete"]];
  const grp=TSYG[T].map(([t,subs])=>{const rows=trkChaps(subs,false);if(!rows.length)return "";
    return `<div class="card tsgrp"><div class="today-h"><h2>${t}</h2><span class="note tsgn"></span></div><ul class="tslist">${rows.map(([s,g,n])=>{keys.push(s+"|"+g);const hi=trkHi(s,g);
      return `<li class="tsrow" data-hi="${hi?1:0}" data-st=""><button type="button" class="tsbtn" data-chgo="${s}|${g}|overview" style="--c:${C(s)}"><span class="tscls">${trkCls(s)}</span><span class="tsn">${escH(n)}${hi?`<span class="tshi" title="High weight"> ★<span class="sr">high weight</span></span>`:""}</span><span class="tsp" data-cprog="${s}|${g}" data-cfmt="ab"></span></button></li>`}).join("")}</ul></div>`}).join("");
  box.innerHTML=`<div class="stack">${trkHead("Full syllabus · Class 11 + 12",`Every chapter of the ${T==="jee"?"JEE":"NDA"} syllabus in one list. ★ marks chapters that are asked more often. The number on the right is how many course steps you have done; tap a chapter to open its course.`)}
  <div class="tsyl" data-f="${TSYF}"><div class="card"><div class="tssum" aria-live="polite"></div><div class="bar tsbar" style="margin-top:8px"><i style="width:0%"></i></div>
  <div class="pills" role="group" aria-label="Show chapters" style="margin:12px 0 0">${F.map(([k,l])=>`<button type="button" class="pill ${TSYF===k?"on":""}" style="--c:var(--tint)" data-tsf="${k}" aria-pressed="${TSYF===k}">${l}</button>`).join("")}</div></div>
  ${grp}</div></div>`;
  try{cprogShowKeys(keys)}catch(e){}trkSum()}

/* ----- NDA: SSB interview and fitness ----- */
let fitlog=store.get("bph_fit",{});
const FITACT=[["run","2.4 km run"],["skip","Skipping"],["push","Push-ups"],["sit","Sit-ups"],["chin","Chin-ups"]];
function fitWeek(){const t=trkD0(),dow=(t.getDay()+6)%7,mon=new Date(t);mon.setDate(t.getDate()-dow);return Array.from({length:7},(_,i)=>{const d=new Date(mon);d.setDate(mon.getDate()+i);return dateKey(d)})}
function fitGridHTML(){const wk=fitWeek(),today=dateKey(trkD0());let n=0,days=0;wk.forEach(d=>{const o=fitlog[d]||{},k=Object.keys(o).filter(a=>o[a]).length;n+=k;if(k)days++});
  const dl=d=>new Date(d+"T00:00:00").toLocaleDateString("en-IN",{weekday:"short"}),dfull=d=>new Date(d+"T00:00:00").toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"short"});
  return `<p class="note" style="margin-top:0" aria-live="polite"><b>This week:</b> ${n} ticks on ${days} day${days===1?"":"s"}.</p><div class="tablewrap" tabindex="0" role="region" aria-label="Fitness log for this week"><table class="fitgrid"><caption class="sr">Fitness log, this week</caption><thead><tr><th scope="col">Activity</th>${wk.map(d=>`<th scope="col" class="${d===today?"today":""}">${dl(d)}</th>`).join("")}</tr></thead><tbody>
  ${FITACT.map(([a,l])=>`<tr><th scope="row">${l}</th>${wk.map(d=>{const on=!!(fitlog[d]&&fitlog[d][a]),fut=d>today;return `<td class="${d===today?"today":""}"><input type="checkbox" data-fit="${d}|${a}" aria-label="${l}, ${dfull(d)}" ${on?"checked":""} ${fut?"disabled":""}></td>`}).join("")}</tr>`).join("")}</tbody></table></div>`}
function tSsb(box){if(TRACK!=="nda"){box.innerHTML=`<div class="stack">${trkHead("SSB interview & fitness","")}<div class="card"><p style="margin-top:0">This page is part of the NDA section.</p><button class="btn" data-go="classes">Change section</button></div></div>`;return}
  const DAYS=[["Day 1 · Screening","Officer Intelligence Rating (OIR): verbal and non-verbal reasoning tests. Picture Perception and Discussion Test (PPDT): you see a hazy picture, write a story, then discuss it in a group. Only those screened in stay for the next days."],
    ["Day 2 · Psychology tests","Thematic Apperception Test (TAT): stories on pictures. Word Association Test (WAT): a sentence for each word, a few seconds each. Situation Reaction Test (SRT): what you would do in short situations. Self Description (SD): what your parents, teachers, friends and you think of you."],
    ["Days 3 and 4 · Group tasks (GTO)","Group discussion, group planning exercise, progressive group task, half group task, individual obstacles, command task, lecturette and final group task. They show how you lead, plan and work with others."],
    ["Personal interview","On one of the days 2 to 4: about your family, studies, hobbies, the news and why you want to join. Keep it honest and match your answers to your application form."],
    ["Day 5 · Conference","All the assessors meet you briefly and announce the result. Recommended candidates go on to the medical examination."]];
  const PREP=["Read a newspaper every day: GK for the exam and talking points for the interview","Practise reasoning puzzles for the OIR test","Write two or three short stories on pictures each week, with a clear, positive ending","Speak for two minutes on a simple topic every day, in English and in Hindi","Be honest; the tests check the same qualities in many ways"];
  const FIT=["Running 2.4 km in 15 minutes","Skipping","Push-ups and sit-ups: at least 20 each","Chin-ups: at least 8","Rope climbing: 3 to 4 metres"];
  box.innerHTML=`<div class="stack">${trkHead("SSB interview & fitness","What comes after the written exam, the five days of the SSB interview, and a simple weekly fitness log.")}
  <div class="card"><h2>From the written exam to the academy</h2><ol class="ssbflow"><li><b>Written exam</b><span>Maths 300 + GAT 600 = 900 marks</span></li><li><b>SSB interview</b><span>Five days, 900 marks. The Air Force flying branch also has a pilot aptitude test (CPSS).</span></li><li><b>Medical examination</b><span>For those recommended by the SSB</span></li><li><b>Final merit list</b><span>Written + SSB marks</span></li><li><b>Training</b><span>NDA, Khadakwasla (Pune), or the Indian Naval Academy</span></li></ol></div>
  <div class="card"><h2>The SSB in five days</h2><div class="ssbdays">${DAYS.map(([h,d])=>`<div class="ssbday"><b>${h}</b><p>${d}</p></div>`).join("")}</div></div>
  <div class="card"><h2>Get SSB-ready while you study</h2><ul class="trkrules">${PREP.map(x=>`<li>${x}</li>`).join("")}</ul></div>
  <div class="card"><h2>Fitness: UPSC's advice</h2><p class="note" style="margin-top:0">The NDA notice advises candidates to keep fit, for example:</p><ul class="trkrules">${FIT.map(x=>`<li>${x}</li>`).join("")}</ul><p class="note" style="margin-bottom:0">Build up slowly. Stop if something hurts, and ask a doctor or a coach if you are unsure.</p></div>
  <div class="card"><h2>Fitness log</h2><div id="fitBox">${fitGridHTML()}</div></div></div>`}

document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.trkdate){const [ex,dt]=d.trkdate.split("|");if(EXAMS[ex]&&/^\d{4}-\d{2}-\d{2}$/.test(dt)){exDates[ex]=dt;store.set("bph_exdates",exDates);try{renderAllX()}catch(_){}const box=document.getElementById("tguide");if(box)tGuide(box);const nb=document.querySelector(`[data-trkdate="${d.trkdate}"]`);if(nb)nb.focus()}}
  if(d.tsf){TSYF=d.tsf;const w=document.querySelector("#tsyl .tsyl");if(w)w.dataset.f=TSYF;document.querySelectorAll("#tsyl [data-tsf]").forEach(x=>{const on=x.dataset.tsf===TSYF;x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on))})}});
document.addEventListener("change",e=>{const t=e.target;if(!t)return;
  if(t.id==="trkY"){TRKY=t.value;const r=document.getElementById("trkRes");if(r)r.innerHTML=trkJeeRes(TRKY)}
  if(t.id==="trkDob"){const r=document.getElementById("trkRes");if(r)r.innerHTML=trkDobRes(t.value)}
  if(t.dataset&&t.dataset.fit){const [dt,a]=t.dataset.fit.split("|");fitlog=store.get("bph_fit",{});const o=fitlog[dt]||{};if(t.checked)o[a]=1;else delete o[a];if(Object.keys(o).length)fitlog[dt]=o;else delete fitlog[dt];store.set("bph_fit",fitlog);
    const fb=document.getElementById("fitBox");if(fb){const p=fb.querySelector("p");const tmp=document.createElement("div");tmp.innerHTML=fitGridHTML();const np=tmp.querySelector("p");if(p&&np)p.innerHTML=np.innerHTML}}});

/* AI Saathi and Friends & leaderboard were removed (13 Dec 2026): clear what they kept on this device */
try{["bph_aiok","bph_aiday","bph_ailang","bph_aitab","bph_soc","bph_socme"].forEach(k=>localStorage.removeItem(k));["bph_aist","bph_socst"].forEach(k=>sessionStorage.removeItem(k))}catch(e){}


/* ================= ENGAGEMENT: study time + daily goal, Study Session rounds, XP / levels / missions / medals for every class, celebrations =================
   Study time counts only while the student is really studying: a study page is open and on screen and they touched, typed or scrolled in the
   last 2.5 minutes, or a test, a mock or a study-session round is running, or the Focus timer runs. Menus, games, breaks and idle time do not count.
   Healthy by design: rounds of 25 or 50 minutes with a break after each, a longer break after 4 rounds, a sleep notice after 11 pm.
   No streak-loss fear, no notifications at night, no endless feed. */
let TIMEST=store.get("bph_time",{});if(!TIMEST||typeof TIMEST!=="object"||Array.isArray(TIMEST))TIMEST={};
const GOALS=[60,90,120,180,240,300,360];
function GOALM(){const v=+store.get("bph_goal",120);return GOALS.includes(v)?v:120}
function timeOn(k){const r=TIMEST[k];return r&&typeof r==="object"&&typeof r.t==="number"&&r.t>0?r.t:0}
function timeToday(){try{return timeOn(todayKey())}catch(e){return 0}}
const minOf=sec=>Math.floor((sec||0)/60);
const niceDate=k=>{try{return new Date(k+"T12:00:00").toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})}catch(e){return k}};
/* pages that never count: start screens, menus and hubs, settings, games, results and reports */
const TNO=new Set(["btime","friends","gate","classes","streams","modes","account","about","relax","fun","links","me","corner","report","stats","stime","examinfo","tguide","results","skills","tips","home","xhome","learn","practice","revise"]);
let TACT=Date.now(),TLAST=Date.now(),TSEC=0,TBEST={k:null,v:0};
function tAct(){TACT=Date.now()}
["pointerdown","keydown","touchstart","wheel"].forEach(ev=>document.addEventListener(ev,tAct,{passive:true,capture:true}));
window.addEventListener("scroll",tAct,{passive:true});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")tTick(true);else{TLAST=Date.now();TACT=Date.now()}});
function tBusy(){try{return !!((EX&&!EX.submitted)||(MK&&!MK.done)||(SS&&SS.on&&SS.step<4))}catch(e){return false}}
function tSubj(pg){try{if(FT.running&&SUBJ[FT.s])return FT.s;if(EX&&!EX.submitted&&SUBJ[EX.s])return EX.s;
  if(MK&&!MK.done&&MK.qs&&MK.qs[MK.cur]&&SUBJ[MK.qs[MK.cur].s])return MK.qs[MK.cur].s;
  if(SS&&SS.on&&SUBJ[SS.s]&&(pg==="sess"||pg==="chapter"))return SS.s;if(pg==="chapter"&&SUBJ[CHS.s])return CHS.s;if(SUBJ[pg])return pg;
  if(cur&&typeof cur==="object"&&SUBJ[cur[pg]])return cur[pg]}catch(e){}return "_"}
function tSave(){const ks=Object.keys(TIMEST).filter(k=>/^\d{4}-\d{2}-\d{2}$/.test(k)).sort();while(ks.length>400)delete TIMEST[ks.shift()];store.set("bph_time",TIMEST)}
function tBestBefore(k){if(TBEST.k!==k){TBEST={k,v:Object.keys(TIMEST).filter(d=>d!==k).reduce((m,d)=>Math.max(m,timeOn(d)),0)}}return TBEST.v}
function tTick(flush){const now=Date.now(),dt=Math.round((now-TLAST)/1000);TLAST=now;if(dt<=0)return;
  const pg=curPage(),vis=flush===true||document.visibilityState!=="hidden";let on=false;
  try{on=FT.running||(vis&&!(SS&&SS.on&&SS.step===5)&&((tBusy()&&now-TACT<600000)||(ttsBusy()&&now-TACT<1800000)||(vidBusy()&&now-TACT<2700000)||(!TNO.has(pg)&&now-TACT<150000)))}catch(e){}
  const add=Math.min(dt,FT.running&&!vis?70:30),k=todayKey();try{hcTick(on,on?add:Math.min(dt,600))}catch(e){}
  if(!on)return;let r=TIMEST[k];if(!r||typeof r!=="object")r=TIMEST[k]={t:0,s:{}};
  if(typeof r.t!=="number")r.t=0;if(!r.s||typeof r.s!=="object")r.s={};
  const sj=tSubj(pg),before=r.t;r.t+=add;r.s[sj]=(r.s[sj]||0)+add;tSave();
  TSEC+=add;let m=0;while(TSEC>=60){TSEC-=60;m++}
  if(m)try{const t=xpDay();t.min=(t.min||0)+m;xpAdd(m,"",true)}catch(e){}
  try{tCheck(k,before,r.t)}catch(e){}
  try{if(pg==="home"||pg==="xhome")engPaint();else if(pg==="stime"&&m)renderStime(true)}catch(e){}}
function tCheck(k,b,a){const g=GOALM()*60;
  if(b<g&&a>=g&&!XP9.once[k+"|goal"]){XP9.once[k+"|goal"]=1;xpSave();celebrate({ic:"🎯",t:"Daily goal done!",s:fmtMin(GOALM())+" of study today. Great work: take a proper break.",big:1})}
  const best=tBestBefore(k);if(best>=1800&&b<=best&&a>best&&!XP9.once[k+"|best"]){XP9.once[k+"|best"]=1;xpSave();celebrate({ic:"🏆",t:"New record!",s:"Your longest study day so far: "+fmtMin(minOf(a))})}}
setInterval(tTick,10000);

/* ---------- medals for each chapter course: Bronze = half the steps, Silver = all steps, Gold = all steps + 80% ---------- */
const MEDN=["","Bronze","Silver","Gold"],MEDI=["","🥉","🥈","🥇"],MEDXP=[0,30,80,150];
let MEDAL=store.get("bph_medal",{});if(!MEDAL||typeof MEDAL!=="object"||Array.isArray(MEDAL))MEDAL={};
function medalOf(s,g){const v=MEDAL[s+"|"+g],l=v&&typeof v==="object"?+v.l||0:+v||0;return Math.max(0,Math.min(3,l))}
function medalLevel(s,g,P){if(!P||!P.n||P.d*2<P.n)return 0;if(P.d<P.n)return 1;
  const best=chTests(s,g).reduce((a,h)=>Math.max(a,h.max?h.got/h.max:0),0),a=att[s+"|"+CHAP[s][g]]||[0,0];
  return best>=.8||(a[1]>=20&&a[0]>=a[1]*.8)?3:2}
function medalHTML(s,g){const m=medalOf(s,g);return m?`<span class="medal m${m}"><span aria-hidden="true">${MEDI[m]}</span> ${MEDN[m]} medal</span>`:""}
function medalNext(s,g,P){const m=medalOf(s,g);if(!P||!P.n)return "";if(m>=3)return "🥇 Gold medal: you have mastered this chapter.";
  if(m===2)return "Next: 🥇 Gold. Score 80% in the chapter test, or get 80% right over 20 practice questions.";
  if(m===1)return `Next: 🥈 Silver. Finish all ${P.n} steps.`;const need=Math.max(1,Math.ceil(P.n/2)-P.d);return `Next: 🥉 Bronze. Finish ${need} more step${need>1?"s":""}.`}
/* rewards each newly finished course step (+15 XP), a finished chapter (+100 XP) and a new medal, once each, then celebrates */
function engSync(s,g,P){try{if(!s||!SUBJ[s]||!CHAP[s]||!CHAP[s][g])return;const key=s+"|"+g;if(!P){if(!CSC[key])return;P=chProg(s,g)}if(!P||!P.n)return;
  const E=XP9.ever,first=!E["seen|"+key],t0=new Date().setHours(0,0,0,0),cr=course[key]||{};E["seen|"+key]=1;let steps=0,live=0;
  P.st.forEach((k,i)=>{if(P.dn[i]&&!E["st|"+key+"|"+k]){E["st|"+key+"|"+k]=1;steps++;if(!first||(typeof cr[k]==="number"&&cr[k]>=t0))live++}});
  const full=P.d===P.n&&!E["ch|"+key];if(full)E["ch|"+key]=1;
  const was=medalOf(s,g),now=medalLevel(s,g,P);let mxp=0;
  if(now>was){for(let l=was+1;l<=now;l++)mxp+=MEDXP[l];MEDAL[key]={l:now,at:Date.now()};store.set("bph_medal",MEDAL)}
  if(live){const t=xpDay();t.step=(t.step||0)+live}
  const total=steps*15+(full?100:0)+mxp;if(total)xpAdd(total,"");else xpSave();
  if(now>was){celebrate({ic:MEDI[now],t:MEDN[now]+" medal!",s:SUBJ[s].name+" · "+CHAP[s][g],big:now===3});
    if(curPage()==="chapter"&&CHS.s===s&&+CHS.g===g)setTimeout(()=>{try{renderChapter(true)}catch(e){}},0)}
  else if(full&&!first)celebrate({ic:"🎉",t:"Chapter complete!",s:CHAP[s][g]})}catch(e){console.warn(e)}}
function engAfterAttempt(s,chn){try{const g=CHAP[s]?CHAP[s].indexOf(chn):-1;if(g>=0&&CSC[s+"|"+g])engSync(s,g)}catch(e){}}
function engTest(p){try{xpAdd(40+(p>=.8?40:0),"test")}catch(e){}}

/* ---------- celebrations: a small card at the top, confetti (not with reduced motion), a soft chime and a buzz on Android ---------- */
var CELQ=[],CELON=false;
function sndOn(){return store.get("bph_snd",1)!==0}
function celebrate(o){if(!o)return;CELQ.push(o);if(CELQ.length>4)CELQ.splice(0,CELQ.length-4);if(!CELON)celNext()}
function celNext(){if(document.getElementById("nudge")&&CELQ.length){CELON=true;setTimeout(()=>{CELON=false;celNext()},1500);return}const o=CELQ.shift();if(!o){CELON=false;return}CELON=true;const host=document.querySelector("main")||document.body;
  let live=document.getElementById("celLive");if(!live){live=document.createElement("p");live.id="celLive";live.className="vh";live.setAttribute("role","status");host.appendChild(live)}
  const old=document.getElementById("celeb");if(old)old.remove();
  const el=document.createElement("div");el.id="celeb";el.className="celeb"+(o.big?" big":"");
  el.innerHTML=`<div class="celcard"><span class="celic" aria-hidden="true">${o.ic||"🎉"}</span><span class="celtx"><b>${escH(o.t)}</b>${o.s?`<small>${escH(o.s)}</small>`:""}</span><button type="button" class="celx" aria-label="Close message">✕</button></div>`;
  host.appendChild(el);live.textContent="";setTimeout(()=>{live.textContent=o.t+(o.s?". "+o.s:"")},60);
  if(!RMOT())confetti(o.big?150:80);
  if(sndOn()){chime(!!o.big);try{if(navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate(o.big?[40,60,40,60,90]:[30,50,30])}catch(e){}}
  let done=false;const esc=e=>{if(e.key==="Escape")close()};
  const close=()=>{if(done)return;done=true;document.removeEventListener("keydown",esc,true);el.classList.add("out");setTimeout(()=>{el.remove();celNext()},RMOT()?0:220)};
  document.addEventListener("keydown",esc,true);el.querySelector(".celx").addEventListener("click",close);setTimeout(close,o.big?4200:3200)}
function confetti(n){try{const c=document.createElement("canvas");c.className="confetti";c.setAttribute("aria-hidden","true");const W=innerWidth,H=innerHeight,dpr=Math.min(2,window.devicePixelRatio||1);
  c.width=W*dpr;c.height=H*dpr;document.body.appendChild(c);const x=c.getContext("2d");x.scale(dpr,dpr);
  const cols=["#22e1ff","#a855f7","#f472b6","#ffd23f","#4ade80","#ff9f43"],P=[];
  for(let i=0;i<n;i++)P.push({x:W/2+(Math.random()-.5)*Math.min(W,520)*.5,y:Math.min(150,H*.2),vx:(Math.random()-.5)*10,vy:-Math.random()*9-3,s:5+Math.random()*5,r:Math.random()*6,vr:(Math.random()-.5)*.35,c:cols[i%cols.length]});
  const t0=performance.now(),D=1900,step=t=>{const k=(t-t0)/D;x.clearRect(0,0,W,H);
    P.forEach(p=>{p.vy+=.28;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.globalAlpha=Math.max(0,1-k*k);x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});
    if(k<1&&c.isConnected)requestAnimationFrame(step);else c.remove()};requestAnimationFrame(step);setTimeout(()=>c.remove(),D+600)}catch(e){}}
function chime(big){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const A=window.__ACX=window.__ACX||new AC();if(A.state==="suspended"&&A.resume)A.resume().catch(()=>{});
  const t=A.currentTime+.03,notes=big?[523.25,659.25,783.99,1046.5]:[659.25,783.99,1046.5];
  notes.forEach((f,i)=>{const o=A.createOscillator(),gn=A.createGain(),at=t+i*.11;o.type="triangle";o.frequency.value=f;gn.gain.setValueAtTime(0,at);gn.gain.linearRampToValueAtTime(.07,at+.02);gn.gain.exponentialRampToValueAtTime(.0008,at+.5);o.connect(gn);gn.connect(A.destination);o.start(at);o.stop(at+.55)})}catch(e){}}

/* ---------- Home card: today's goal ring, level, XP, missions, Start study session ---------- */
function missHTML(t){return `<ul class="m9miss egmiss">${MISS().map(([id,l,f,b,h])=>{const ok=f(t),lab=typeof l==="function"?l():l;return `<li class="${ok?"done":""}"><span class="m9chk" aria-hidden="true">${ok?"✅":"⬜"}</span><span><b>${lab}</b><small>${h} · +${b} XP${ok?" · done":""}</small></span></li>`}).join("")}</ul>`}
function gRing(p,sz,sw,col){const r=(sz-sw)/2,c=2*Math.PI*r,h=sz/2;return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" aria-hidden="true"><circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="${sw}"/><circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c*(1-Math.min(100,p)/100)).toFixed(2)}" transform="rotate(-90 ${h} ${h})"/></svg>`}
function hmShort(m){return m<60?m+"m":Math.floor(m/60)+"h"+(m%60?" "+(m%60)+"m":"")}
function goalRingHTML(sz){const g=GOALM(),sec=timeToday(),m=minOf(sec),p=Math.min(100,Math.round(sec*100/(g*60))),done=p>=100;
  return `<div class="egring${done?" done":""}" role="img" aria-label="Studied ${fmtMin(m)} of your ${fmtMin(g)} goal today">${gRing(p,sz||96,9,done?"var(--good)":"var(--hl)")}<span class="egrt" aria-hidden="true"><b>${hmShort(m)}</b><small>of ${hmShort(g)}</small></span></div>`}
function engCardHTML(){const on=!!(SS&&SS.on),rt=xpDay().rnd||0,sb=`<button type="button" class="btn" data-go="sess">${on?"▶ Continue session":"▶ Start study session"}</button>`;
  if(CLS==="9")return `<div class="card engcard eg9"><div class="egtop">${goalRingHTML(84)}<div class="eglv"><b class="egh">Aaj ki padhai</b><small>${rt?rt+" round"+(rt>1?"s":"")+" done today · ":""}Learn → practice → quiz → fix, then a break</small><div class="row egbtns">${sb}<button type="button" class="btn ghost small" data-go="stime">Study time</button></div></div></div></div>`;
  const L=lv9(XP9.t),t=xpDay();
  return `<div class="card engcard"><div class="egtop">${goalRingHTML(96)}<div class="eglv"><div class="eglvh"><span class="egav" aria-hidden="true">${L.ic}</span><div><b>Level ${L.i+1} · ${escH(L.name)}</b><small><b class="num">${XP9.t.toLocaleString("en-IN")}</b> XP · +${t.xp.toLocaleString("en-IN")} today</small></div></div>
  <div class="bar egbar" role="progressbar" aria-label="Progress to the next level" aria-valuenow="${L.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${L.pct}%"></i></div><small class="egnext">${L.to?`${(L.to-XP9.t).toLocaleString("en-IN")} XP to ${L.next}`:""}</small></div></div>
  <h3 class="m9h">Aaj ke missions</h3>${missHTML(t)}
  <div class="row egbtns">${sb}<button type="button" class="btn ghost small" data-go="stime">Study time &amp; goal</button>${rt?`<span class="note" style="margin:0">${rt} round${rt>1?"s":""} today</span>`:""}</div></div>`}
function renderEng(){const b=document.getElementById("engBox");if(b)b.innerHTML=engCardHTML()}
function engPaint(){["engBox","engBoxX"].forEach(id=>{const b=document.getElementById(id);if(!b||!b.offsetParent||b.contains(document.activeElement))return;b.innerHTML=engCardHTML()})}

/* ---------- Study time & goal page: goal ring, last 7 days, 12-week calendar, records, weekly report ---------- */
function stDays(n){const out=[],d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(n-1));for(let i=0;i<n;i++){out.push({k:dateKey(d),d:new Date(d)});d.setDate(d.getDate()+1)}return out}
function stBarsHTML(days,g){const vals=days.map(x=>minOf(timeOn(x.k))),mx=Math.max(g,60,...vals)*1.18,tk=todayKey(),pc=v=>(v*100/mx).toFixed(1);
  const lab=`Minutes studied in the last 7 days: ${days.map((x,i)=>x.d.toLocaleDateString("en-IN",{weekday:"short"})+" "+fmtMin(vals[i])).join(", ")}. Daily goal ${fmtMin(g)}.`;
  return `<div class="stbars" role="img" aria-label="${lab}"><div class="stplot"><div class="stgoal-l" style="bottom:${pc(g)}%"><span>goal ${hmShort(g)}</span></div>${days.map((x,i)=>{const v=vals[i];return `<div class="stcol" style="--h:${pc(v)}%">${v?`<span class="stv">${hmShort(v)}</span>`:""}<i class="stb${v>=g?" ok":""}"></i></div>`}).join("")}</div><div class="stdays">${days.map(x=>`<span>${x.k===tk?"Today":x.d.toLocaleDateString("en-IN",{weekday:"short"})}</span>`).join("")}</div></div>`}
function stHeatHTML(g){const today=new Date();today.setHours(12,0,0,0);const dow=(today.getDay()+6)%7,start=new Date(today);start.setDate(start.getDate()-dow-77);
  let cells="",days=0,sum=0,bk=null,bv=0;
  for(let w=0;w<12;w++)for(let r=0;r<7;r++){const d=new Date(start);d.setDate(start.getDate()+w*7+r);if(d>today){cells+=`<i class="hm f"></i>`;continue}
    const k=dateKey(d),v=timeOn(k),lv=v<60?0:v<g*15?1:v<g*30?2:v<g*60?3:4;sum+=v;if(v>=60){days++;if(v>bv){bv=v;bk=k}}
    cells+=`<i class="hm l${lv}" title="${niceDate(k)}: ${v>=60?fmtMin(minOf(v)):"no study"}"></i>`}
  const lab=`Last 12 weeks: you studied on ${days} day${days===1?"":"s"}, ${fmtMin(minOf(sum))} in all.${bk?" Best day: "+niceDate(bk)+", "+fmtMin(minOf(bv))+".":""}`;
  return `<div class="hmwrap"><div class="hmdays" aria-hidden="true"><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span><span>Sun</span></div><div class="hmgrid" role="img" aria-label="${lab}">${cells}</div></div><p class="note" style="margin:8px 0 6px">${lab}</p><div class="hmkey" aria-hidden="true">Less <i class="hm l0"></i><i class="hm l1"></i><i class="hm l2"></i><i class="hm l3"></i><i class="hm l4"></i> More · green = goal met</div>`}
function stWeekHTML(){const D=stDays(7),by={};let tot=0;D.forEach(x=>{const r=TIMEST[x.k];if(r&&r.s&&typeof r.s==="object")Object.entries(r.s).forEach(([k,v])=>{if(typeof v!=="number")return;by[k]=(by[k]||0)+v;tot+=v})});
  const rows=Object.entries(by).filter(([,v])=>v>=30).sort((a,b)=>b[1]-a[1]),mx=rows.length?rows[0][1]:1;let qn=0,qc=0,xp=0,steps=0,rnd=0;
  D.forEach(x=>{const q=qlog[x.k];if(q){qn+=q.n||0;qc+=q.c||0}const d=XP9.d[x.k];if(d){xp+=d.xp||0;steps+=d.step||0;rnd+=d.rnd||0}});
  const wk=Date.now()-7*864e5,md=[0,0,0,0];Object.values(MEDAL).forEach(v=>{if(v&&typeof v==="object"&&v.at>=wk&&v.l>=1&&v.l<=3)md[v.l]++});
  const nm=k=>k==="_"?"Other study pages":SUBJ[k]?SUBJ[k].name:"Other subjects";
  return `<div class="card"><h2>This week's report</h2><p class="note">Last 7 days: ${D[0].d.toLocaleDateString("en-IN",{day:"numeric",month:"short"})} to today.</p>
  <div class="tiles strep"><div class="tile"><b>${hmShort(minOf(tot))}</b><span>study time</span></div><div class="tile"><b>${qn}</b><span>question${qn===1?"":"s"}${qn?` · ${Math.round(qc*100/qn)}% right`:""}</span></div><div class="tile"><b>${xp.toLocaleString("en-IN")}</b><span>XP earned</span></div><div class="tile"><b>${steps}</b><span>course step${steps===1?"":"s"} finished</span></div><div class="tile"><b>${rnd}</b><span>study round${rnd===1?"":"s"}</span></div><div class="tile"><b>${md[1]+md[2]+md[3]}</b><span>new medals${md[3]?" · 🥇 "+md[3]:""}${md[2]?" · 🥈 "+md[2]:""}${md[1]?" · 🥉 "+md[1]:""}</span></div></div>
  <h3 class="sth3">Time by subject</h3>${rows.length?`<ul class="stsub">${rows.map(([k,v])=>`<li style="--c:${SUBJ[k]?C(k):"var(--muted)"}"><span>${escH(nm(k))}</span><span class="bar" aria-hidden="true"><i style="width:${Math.max(3,Math.round(v*100/mx))}%"></i></span><b>${fmtMin(minOf(v))}</b></li>`).join("")}</ul>`:`<p class="note">No study time yet this week. Start a study session from Home.</p>`}${wkBtn()}</div>`}
function renderStime(soft){const box=document.getElementById("stBox");if(!box)return;if(soft&&box.contains(document.activeElement)&&document.activeElement!==document.body)return;
  const g=GOALM(),sec=timeToday(),all=Object.keys(TIMEST).filter(k=>/^\d{4}-\d{2}-\d{2}$/.test(k)),
    best=all.reduce((a,k)=>timeOn(k)>a.v&&timeOn(k)>=60?{k,v:timeOn(k)}:a,{k:null,v:0}),total=all.reduce((a,k)=>a+timeOn(k),0),
    w7=stDays(7).reduce((a,x)=>a+timeOn(x.k),0),p7=stDays(14).slice(0,7).reduce((a,x)=>a+timeOn(x.k),0),met=stDays(30).filter(x=>timeOn(x.k)>=g*60).length,dm=minOf(w7)-minOf(p7);
  box.innerHTML=`<div class="two"><div class="card stgoal"><h2>Today</h2><div class="stg-top">${goalRingHTML(120)}<div><p class="stg-big"><b>${fmtMin(minOf(sec))}</b> of ${fmtMin(g)}</p><p class="note" style="margin:4px 0 0">${sec>=g*60?"Goal done! 🎉 Rest well tonight.":fmtMin(Math.max(1,Math.ceil((g*60-sec)/60)))+" to go"}</p></div></div>
    <div class="stg-pick" role="group" aria-label="Daily goal"><span class="ih">Daily goal</span>${GOALS.map(m=>`<button type="button" class="pill${m===g?" on":""}" data-stgoal="${m}" aria-pressed="${m===g}">${hmShort(m)}</button>`).join("")}</div>
    <p class="note" style="margin:0">A steady 2 to 5 hours a day, in rounds with breaks, works better than one very long tiring day.</p></div>
   <div class="card"><h2>Records</h2><div class="tiles strec"><div class="tile"><b>${hmShort(minOf(w7))}</b><span>last 7 days${p7?` · ${dm>=0?"▲ "+fmtMin(dm)+" more":"▼ "+fmtMin(-dm)+" less"} than the week before`:""}</span></div><div class="tile"><b>${best.k?hmShort(minOf(best.v)):"–"}</b><span>best day${best.k?" · "+niceDate(best.k):""}</span></div><div class="tile"><b>${met}</b><span>days goal met (last 30)</span></div><div class="tile"><b>${hmShort(minOf(total))}</b><span>total study time</span></div></div></div></div>
  <div class="card"><h2>Last 7 days</h2>${stBarsHTML(stDays(7),g)}</div>
  <div class="card"><h2>12-week calendar</h2>${stHeatHTML(g)}</div>
  ${stWeekHTML()}
  <div class="card sthealth"><h2>Healthy study</h2><ul class="sttips"><li>⏱️ Study in rounds of 25 to 50 minutes, with a break after each.</li><li>👀 Every 20 minutes, look at something 20 feet away for 20 seconds.</li><li>🌙 Sleep 7 to 8 hours and stop by 11 pm: your brain saves what you learnt while you sleep.</li><li>💧 Keep water nearby and stand up between rounds.</li></ul>
   <fieldset class="sthl"><legend>Reminders</legend><label class="stsnd"><input type="checkbox" data-hlt="eye"${hOn("eye")?" checked":""}> 👀 Eye break (20-20-20) after every 20 minutes of study</label><label class="stsnd"><input type="checkbox" data-hlt="brk"${hOn("brk")?" checked":""}> 🧘 Break reminder after 50 minutes in a row</label><label class="stsnd"><input type="checkbox" data-hlt="sleep"${hOn("sleep")?" checked":""}> 🌙 Sleep reminder after 11 pm</label>
   <label class="stsnd" for="sndTog"><input type="checkbox" id="sndTog"${sndOn()?" checked":""}> 🔔 Sound and vibration when you finish a round, reach a goal or win a medal</label></fieldset>
   <p class="note frzline">${frzLine()}</p>
   <p class="note" style="margin:6px 0 0">Time counts while you study in the app: chapters, practice, tests and study sessions. Menus, games, breaks and idle time (no touch, key or scroll for 2½ minutes) do not count.</p></div>`}

/* ---------- STUDY SESSION: one round = Learn → Practice (adaptive) → Quick quiz (spaced) → Fix mistakes → summary → break ---------- */
const SSK="bph_sess_cur",SSTEPS=["learn","practice","quiz","fix","sum","brk"],SSL={learn:"Learn",practice:"Practice",quiz:"Quick quiz",fix:"Fix mistakes",sum:"Round done",brk:"Break"},SSMIN={50:[15,15,10,5],25:[8,8,5,4]};
let SS=store.get(SSK,null);if(!SS||typeof SS!=="object"||SS.v!==1||!SS.on||!SUBJ[SS.s]||!CHAP[SS.s]||!CHAP[SS.s][SS.g]||!(Date.now()-(SS.at||0)<3*3600e3))SS=null;
let SSF={},SKILL=store.get("bph_qskill",{});if(!SKILL||typeof SKILL!=="object"||Array.isArray(SKILL))SKILL={};
const ssLate=()=>{const h=new Date().getHours();return h>=23||h<5};
const ssK=x=>String(x&&x.q||"").replace(/<[^>]+>/g,"").slice(0,90);
function ssSave(){if(SS){SS.at=Date.now();store.set(SSK,SS)}else{try{localStorage.removeItem(SSK)}catch(e){}try{delete window.__MEM[SSK]}catch(e){}}}
function ssItem(x){return {id:String(x.id),s:x.s,ch:x.ch,chn:x.chn||(CHAP[x.s]||[])[x.ch]||"General",t:x.t==="ar"?"ar":"mcq",d:[1,2,3].includes(x.d)?x.d:2,q:x.q,o:x.o.slice(),a:x.a,sol:x.sol||"",gen:x.gen?1:0}}
const ssOK=x=>!!x&&x.id!=null&&Array.isArray(x.o)&&x.o.length>1&&typeof x.a==="number"&&x.a>=0&&x.a<x.o.length&&!!x.q;
function ssSkill(s,g){const k=s+"|"+g,v=SKILL[k];if(typeof v==="number"&&v>=0&&v<=1)return v;const a=att[s+"|"+(CHAP[s]||[])[g]];return a&&a[1]>=5?Math.min(.85,Math.max(.15,a[0]/a[1]-.15)):.4}
const ssLvl=v=>v<.4?"Easy":v<.7?"Medium":"Hard";
function ssSkillUpd(ok){const k=SS.s+"|"+SS.g;let v=ssSkill(SS.s,SS.g);v=ok?v+(1-v)*.15:v-v*.2;SKILL[k]=Math.round(v*1000)/1000;store.set("bph_qskill",SKILL)}
function ssLearnTab(s,g){try{const P=chProg(s,g),R=["story","topics","notes","video","formulas","facts","ncert"],nx=P.st.find((k,i)=>R.includes(k)&&!P.dn[i]);if(nx)return nx;return ["notes","formulas","facts","topics"].find(k=>P.st.includes(k))||"notes"}catch(e){return "notes"}}
function ssPool(s,g){const out=[],seen=new Set(),add=x=>{if(!ssOK(x)||x.s!==s||x.ch!==g)return;const k=ssK(x);if(seen.has(k))return;seen.add(k);out.push(ssItem(x))};
  try{shuffle(chBank(s,g)).forEach(add)}catch(e){}if(out.length<20){try{mockPick(s,20,g,{}).forEach(add)}catch(e){}}return out.slice(0,40)}
function ssPickNext(){const used=new Set(SS.used||[]),left=(SS.pool||[]).filter(x=>!used.has(ssK(x)));if(!left.length)return null;
  const d=(v=>v<.4?1:v<.7?2:3)(ssSkill(SS.s,SS.g));let best=null,bd=9;shuffle(left).forEach(x=>{const dd=Math.abs((x.d||2)-d);if(dd<bd){bd=dd;best=x}});return best}
function ssQuizList(){const s=SS.s,g=SS.g,out=[],used=new Set(SS.used||[]),put=x=>{if(!ssOK(x)||!SUBJ[x.s])return false;const k=ssK(x);if(used.has(k))return false;used.add(k);out.push(ssItem(x));return true};
  shuffle(SS.pool||[]).some(x=>{put(x);return out.length>=3});
  if(out.length<3)try{mockPick(s,8,g,{}).filter(x=>x.s===s).some(x=>{put(x);return out.length>=3})}catch(e){}
  const prev=shuffle((CHAP[s]||[]).map((_,i)=>i).filter(i=>i!==g&&(((att[s+"|"+CHAP[s][i]]||[0,0])[1]>0)||(course[s+"|"+i]&&Object.keys(course[s+"|"+i]).length))));let k=0;
  for(const c of prev){if(k>=2)break;let got=false;try{got=shuffle(BANK.filter(x=>x.s===s&&x.ch===c&&(x.t==="mcq"||x.t==="ar"))).slice(0,6).some(put)}catch(e){}if(!got)try{got=mockPick(s,4,c,{}).filter(x=>x.s===s&&x.ch===c).some(put)}catch(e){}if(got)k++}
  if(out.length<5)shuffle(SS.pool||[]).some(x=>{put(x);return out.length>=5});return out.slice(0,5)}
function ssFixList(){const used=new Set(),rw=[],old=[];(SS.wr||[]).forEach(x=>{const k=ssK(x);if(!used.has(k)){used.add(k);rw.push(x)}});
  const ids=Object.keys(mist).filter(id=>mist[id]).sort((a,b)=>mist[a]-mist[b]);
  for(const id of ids){if(old.length>=3)break;let x=null;try{x=getItem(id)}catch(e){}if(!ssOK(x)||x.s!==SS.s)continue;const k=ssK(x);if(used.has(k))continue;used.add(k);const it=ssItem(x);it.old=1;old.push(it)}
  return rw.slice(0,Math.max(5,8-old.length)).concat(old).slice(0,8)}
function ssRound(){Object.assign(SS,{step:0,t0:Date.now(),st:Date.now(),i:0,ans:null,qs:[],pool:null,used:[],wr:[],res:{practice:[0,0],quiz:[0,0],fix:[0,0]},fixed:0,nofix:0,xp0:XP9.t,sk0:ssSkill(SS.s,SS.g),lt:ssLearnTab(SS.s,SS.g),brkEnd:0,rang:0,te:0,ask:null})}
function ssStart(s,g,len){g=+g;if(!SUBJ[s]||!CHAP[s]||!CHAP[s][g])return false;len=+len===25?25:50;store.set("bph_sesslen",len);
  SS={v:1,on:1,s,g,len,r:1,done:0,at:Date.now(),lateOK:ssLate()?1:0};ssRound();ssSave();renderSess();ssHud();try{scrollTo(0,0)}catch(e){}ssLive("Round 1 started: "+SSL.learn+".");return true}
function ssStartForm(force){const sb=document.getElementById("ssSub"),cb=document.getElementById("ssCh"),lr=document.querySelector('input[name="sslen"]:checked');
  const s=sb?sb.value:SSF.s,g=cb?+cb.value:+SSF.g,len=lr?+lr.value:(SSF.len||50);if(ssLate()&&!force){renderSess();return}ssStart(s,g,len)}
function ssLive(t){const el=document.getElementById("ssLive");if(el){el.textContent="";setTimeout(()=>{el.textContent=t},40)}}
function ssFocus(...sels){setTimeout(()=>{try{let el=null;for(const q of sels){el=document.querySelector(q);if(el)break}if(el){if(!el.hasAttribute("tabindex")&&!/^(BUTTON|A|INPUT|SELECT)$/.test(el.tagName))el.setAttribute("tabindex","-1");el.focus({preventScroll:true})}}catch(e){}},30)}
function ssEnter(n){SS.step=n;SS.st=Date.now();SS.i=0;SS.ans=null;SS.qs=[];
  if(n===1){if(!SS.pool)SS.pool=ssPool(SS.s,SS.g);const x=ssPickNext();if(x){SS.qs=[x];SS.used.push(ssK(x))}}
  else if(n===2){SS.qs=ssQuizList();SS.qs.forEach(x=>SS.used.push(ssK(x)))}
  else if(n===3){SS.qs=ssFixList();if(!SS.qs.length){SS.nofix=1;return ssFinish()}}
  else return ssFinish();
  SS.used=SS.used.slice(-80);ssSave();renderSess();ssHud();try{scrollTo(0,0)}catch(e){}ssLive("Step "+(n+1)+" of 4: "+SSL[SSTEPS[n]]+".");ssFocus("#ssBox .qt","#ssBox .ssq h2","#ssBox h2")}
function ssFinish(){SS.step=4;SS.st=Date.now();SS.te=Date.now();SS.done=(SS.done||0)+1;SS.pool=null;ssSave();try{xpAdd(50,"rnd")}catch(e){}
  renderSess();ssHud();try{scrollTo(0,0)}catch(e){}celebrate({ic:"✅",t:"Round "+SS.r+" complete!",s:"+50 XP · now take your break"});ssFocus("#ssBox .sssum h2")}
function ssAnswer(j){if(!SS||!SS.on)return;const st=SSTEPS[SS.step],x=SS.qs[SS.i];if(!x||SS.ans!=null||!["practice","quiz","fix"].includes(st)||!(j>=0&&j<x.o.length))return;
  SS.ans=j;const ok=j===x.a,R=SS.res[st]||(SS.res[st]=[0,0]);R[ok?0:1]++;
  if(!ok&&st!=="fix"&&!SS.wr.some(w=>ssK(w)===ssK(x)))SS.wr.push(x);
  if((st==="practice"||st==="quiz")&&x.s===SS.s&&x.ch===SS.g)ssSkillUpd(ok);
  if(ok&&st==="fix"&&mist[x.id]){delete mist[x.id];store.set("bph_mist",mist);SS.fixed=(SS.fixed||0)+1;try{updateRevBadge()}catch(e){}}
  ssSave();
  try{logAttempt(x.s,x.chn||"General",ok)}catch(e){}
  if(!ok)try{addMistake(x.id,x.gen?Object.assign({},x,{gen:true}):x);updateRevBadge()}catch(e){}
  renderSess();ssLive(ok?"Correct.":"Not correct. The answer is "+L(x.a)+".");ssFocus("#ssBox [data-ssnext]");
  if(x.s===SS.s&&x.ch===SS.g)try{engSync(SS.s,SS.g)}catch(e){}}
function ssAdvance(){if(!SS||!SS.on)return;const st=SSTEPS[SS.step];if(SS.qs[SS.i]&&SS.ans==null)return;
  if(st==="practice"){if(SS.qs.length<10){const x=ssPickNext();if(x){SS.qs.push(x);SS.used.push(ssK(x));SS.i=SS.qs.length-1;SS.ans=null;ssSave();renderSess();ssFocus("#ssBox .qt");return}}return ssEnter(2)}
  if(SS.i<SS.qs.length-1){SS.i++;SS.ans=null;ssSave();renderSess();ssFocus("#ssBox .qt");return}
  ssEnter(SS.step+1)}
function ssReadDone(){try{const P=chProg(SS.s,SS.g),i=P.st.indexOf(SS.lt);if(i>=0&&!P.dn[i]&&SS.lt!=="test"&&SS.lt!=="practice")chMark(SS.s,SS.g,SS.lt,true);engSync(SS.s,SS.g)}catch(e){}ssEnter(1)}
function ssBreak(min){if(!SS)return;SS.step=5;SS.brkLen=min;SS.brkEnd=Date.now()+min*60000;SS.rang=0;ssSave();renderSess();ssHud();ssLive("Break started: "+min+" minutes.");ssFocus("#ssBox .ssbrk h2")}
function ssNextRound(force){if(!SS)return;if(ssLate()&&!force&&!SS.lateOK){SS.ask="late";ssSave();renderSess();ssFocus("#ssBox h2");return}if(force)SS.lateOK=1;
  try{const P=chProg(SS.s,SS.g);if(P.n&&P.d>=P.n&&SS.g<CHAP[SS.s].length-1)SS.g++}catch(e){}
  SS.r=(SS.r||1)+1;ssRound();ssSave();renderSess();ssHud();try{scrollTo(0,0)}catch(e){}ssLive("Round "+SS.r+" started: "+SSL.learn+".");ssFocus("#ssBox .sslearn h2")}
function ssEnd(){const n=SS&&SS.done||0;SS=null;ssSave();renderSess();ssHud();alertBox(n?`Session ended: ${n} round${n>1?"s":""} done. Well done! 👏`:"Session ended.")}
function ssClockTxt(){const st=SSTEPS[SS.step];
  if(st==="brk"){const l=Math.round((SS.brkEnd-Date.now())/1000);return l>0?{a:"Break ☕",b:fmt(l)+" left",over:false}:{a:"Break over",b:"Start round "+(SS.r+1),over:true}}
  if(st==="sum")return {a:"Round "+SS.r+" done",b:"Time for your break",over:true};
  const l=Math.round(SSMIN[SS.len][SS.step]*60-(Date.now()-SS.st)/1000);return {a:"Round "+SS.r+" · "+SSL[st],b:l>0?fmt(l)+" left":"Time's up · move on",over:l<=0}}
function ssHudEl(){let el=document.getElementById("sessHud");if(el)return el;el=document.createElement("div");el.id="sessHud";el.className="sesshud";el.hidden=true;el.setAttribute("role","region");el.setAttribute("aria-label","Study session");
  el.innerHTML=`<button type="button" class="shbtn" data-go="sess"><span class="shic" aria-hidden="true">📚</span><span class="shtx"><b></b><small></small></span><span class="shgo">Open ›</span></button>`;document.body.appendChild(el);return el}
function ssHud(){const on=!!(SS&&SS.on),pg=curPage(),show=on&&pg!=="sess"&&pg!=="gate";document.body.classList.toggle("hashud",show);
  const el=document.getElementById("sessHud")||(show?ssHudEl():null);if(!el)return;el.hidden=!show;if(!show)return;const t=ssClockTxt();
  el.querySelector(".shic").textContent=SS.step===5?"☕":"📚";el.querySelector(".shtx b").textContent=t.a;el.querySelector(".shtx small").textContent=t.b;el.classList.toggle("over",!!t.over)}
function ssTick(){if(!SS||!SS.on){if(document.body.classList.contains("hashud"))ssHud();return}ssHud();
  const c=document.getElementById("ssClock");if(c)c.textContent=ssClockTxt().b;
  if(SS.step===5){const left=Math.round((SS.brkEnd-Date.now())/1000),bt=document.getElementById("ssBrkT");if(bt)bt.textContent=fmt(Math.max(0,left));
    if(left<=0&&!SS.rang){SS.rang=1;ssSave();if(sndOn())chime(false);alertBox("Break over! Ready for round "+(SS.r+1)+"?");if(curPage()==="sess")renderSess()}}}
setInterval(ssTick,1000);
function ssSetupHTML(){const subs=gsSubs().filter(k=>CHAP[k]&&CHAP[k].length);if(!subs.length)return `<div class="card"><p>No chapters are set up for your subjects yet.</p></div>`;
  let s=SSF.s,g=+SSF.g;if(!subs.includes(s)){const Lc=store.get("bph_lastch",null);if(Lc&&subs.includes(Lc.s)&&CHAP[Lc.s][+Lc.g]){s=Lc.s;g=+Lc.g}else{s=subs.find(k=>SUBJ[k].units)||subs[0];g=0;try{g=nextCh(s)}catch(e){}}SSF.s=s;SSF.g=g}
  if(!(g>=0&&g<CHAP[s].length))g=SSF.g=0;const len=SSF.len||(+store.get("bph_sesslen",50)===25?25:50),late=ssLate(),M=SSMIN[len],rt=xpDay().rnd||0,brk=len===50?10:5;
  return `<div class="card sssetup" style="--c:${C(s)}"><h2>Start a round</h2>
  <div class="ssform"><label for="ssSub">Subject</label><select id="ssSub">${subs.map(k=>`<option value="${k}"${k===s?" selected":""}>${escH(SUBJ[k].name)}</option>`).join("")}</select>
  <label for="ssCh">Chapter</label><select id="ssCh">${CHAP[s].map((n,i)=>{const m=medalOf(s,i);return `<option value="${i}"${i===g?" selected":""}>${i+1}. ${escH(n)}${m?" "+MEDI[m]:""}</option>`}).join("")}</select></div>
  <fieldset class="sslen"><legend>Round length</legend>${[50,25].map(m=>`<label class="sslenopt"><input type="radio" name="sslen" value="${m}"${m===len?" checked":""}><span><b>${m} minutes</b><small>then a ${m===50?10:5}-minute break</small></span></label>`).join("")}</fieldset>
  ${late?`<div class="sslate" role="note"><b>🌙 It's late.</b> Your brain saves what you studied while you sleep. Best to sleep now and do a fresh round tomorrow.</div>`:""}
  <div class="row"><button type="button" class="btn" data-ssstart="${late?"late":"1"}">${late?"Start anyway":"▶ Start round"}</button>${rt?`<span class="note" style="margin:0">Rounds today: <b>${rt}</b></span>`:""}</div></div>
  <div class="card"><h2>How a round works</h2><ol class="sshow">
   <li><b>Learn · ${M[0]} min</b><span>Read the chapter's next part: notes, topics or formulas.</span></li>
   <li><b>Practice · ${M[1]} min</b><span>10 questions. They get harder when you get them right and easier when you don't.</span></li>
   <li><b>Quick quiz · ${M[2]} min</b><span>5 questions, 2 of them from chapters you did before, so you don't forget them.</span></li>
   <li><b>Fix mistakes · ${M[3]} min</b><span>Your wrong answers again, plus up to 3 old ones from your revision list.</span></li>
   <li><b>Break · ${brk} min</b><span>Stand up, drink water, rest your eyes. After 4 rounds in a day, take 30 minutes.</span></li></ol>
   <p class="note" style="margin:0">A finished round gives <b>+50 XP</b>. Every minute you study counts towards your daily goal.</p></div>`}
function ssHeadHTML(){const name=CHAP[SS.s][SS.g],stp=Math.min(SS.step,4);
  return `<div class="card sshead" style="--c:${C(SS.s)}"><div class="ssh-top"><div><small>${escH(SUBJ[SS.s].name)} · Round ${SS.r}</small><b>${escH(name)}</b></div><div class="ssclock"><small>${SS.step<4?"This step":SS.step===5?"Break":"Round"}</small><b id="ssClock">${escH(ssClockTxt().b)}</b></div></div>
  <ol class="sssteps" aria-label="Steps in this round">${["learn","practice","quiz","fix"].map((k,i)=>`<li class="${i<stp?"done":i===stp?"on":""}"${i===stp?' aria-current="step"':""}><span aria-hidden="true">${i<stp?"✓":i+1}</span>${SSL[k]}${i<stp?'<i class="vh"> (done)</i>':""}</li>`).join("")}</ol></div>`}
function ssLearnHTML(){const s=SS.s,g=SS.g,lt=SS.lt;let dn=false;try{const P=chProg(s,g),i=P.st.indexOf(lt);dn=i>=0&&P.dn[i]}catch(e){}const nm=CSTEPL(s,lt);
  return `<div class="card sslearn"><h2>Step 1 · Learn</h2><p>Read the <b>${escH(nm)}</b> of this chapter${dn?" again (you finished this step before ✓)":""}. Go slowly and write down 3 things you want to remember.</p>
  <div class="row"><button type="button" class="btn" data-sslearn="1">Open ${escH(nm)} ›</button>${ttsOK()&&chNC(s,g)?`<button type="button" class="btn ghost" data-sslisten="1">🔊 Notes suno</button>`:""}</div>
  <p class="note">The round's timer keeps running while you read. Come back with the <b>session bar</b> at the bottom of the screen.</p>
  <div class="row"><button type="button" class="btn ghost" data-ssread="1">${dn?"Go to practice ›":"✓ I've read it · go to practice"}</button></div></div>`}
function ssQHTML(st){const H={practice:"Step 2 · Practice",quiz:"Step 3 · Quick quiz",fix:"Step 4 · Fix mistakes"}[st],x=SS.qs[SS.i];
  if(!x)return `<div class="card ssq"><h2>${H}</h2><p>${st==="practice"?"This chapter has no practice questions yet.":"No questions for this step."} Let's move on.</p><div class="row"><button type="button" class="btn" data-ssskip="1">Next step ›</button></div></div>`;
  const N=st==="practice"?Math.max(SS.qs.length,Math.min(10,(SS.pool||[]).length)):SS.qs.length,ans=SS.ans,ok=ans!=null&&ans===x.a,
    last=st==="practice"?(SS.qs.length>=10||!ssPickNext()):SS.i>=SS.qs.length-1,d=x.d||2;
  const tags=[`<span class="tag m">Question ${SS.i+1} of ${N}</span>`,`<span class="tag d${d}">${DIFF_L[d]}</span>`];
  if(x.s!==SS.s||x.ch!==SS.g)tags.push(`<span class="tag">Earlier chapter: ${escH(x.chn)}</span>`);if(st==="fix")tags.push(`<span class="tag warn">${x.old?"From your revision list":"Wrong in this round"}</span>`);
  return `<div class="card ssq"><div class="today-h"><h2>${H}</h2>${st==="practice"?`<span class="note" style="margin:0">Your level here: <b>${ssLvl(ssSkill(SS.s,SS.g))}</b></span>`:""}</div>
  <div class="q" style="--c:${C(x.s)}"><div class="qhead">${tags.join("")}</div><div class="qt">${x.q}</div>
  ${x.o.map((o,j)=>{let c="opt";if(ans!=null){if(j===x.a)c+=" right";else if(j===ans)c+=" wrong"}return `<button type="button" class="${c}" data-ssopt="${j}"${ans!=null?" disabled":""}>${L(j)}. ${o}</button>`}).join("")}
  ${ans!=null?`<div class="ans">${ok?`<b class="ok">Correct.</b>`:`<b class="no">The answer is ${L(x.a)}.</b>`} ${x.sol||""}</div>`:""}</div>
  ${ans!=null?`<div class="row" style="margin-top:12px"><button type="button" class="btn" data-ssnext="1">${last?"Next step ›":"Next question ›"}</button></div>`:""}</div>`}
function ssSumHTML(){const R=SS.res,n=R.practice[0]+R.practice[1]+R.quiz[0]+R.quiz[1],r=R.practice[0]+R.quiz[0],acc=n?Math.round(r*100/n):0,
    min=Math.max(1,Math.round(((SS.te||Date.now())-SS.t0)/60000)),xp=Math.max(0,XP9.t-SS.xp0),rt=xpDay().rnd||0,long=rt>0&&rt%4===0,bl=long?30:(SS.len===50?10:5);
  let P=null;try{P=chProg(SS.s,SS.g)}catch(e){}const md=medalOf(SS.s,SS.g);
  return `<div class="card sssum"><h2>Round ${SS.r} complete! 🎉</h2>
  <div class="tiles"><div class="tile"><b>${min} min</b><span>studied</span></div><div class="tile"><b>${n}</b><span>question${n===1?"":"s"}</span></div><div class="tile"><b>${n?acc+"%":"–"}</b><span>right</span></div><div class="tile"><b>+${xp}</b><span>XP earned</span></div><div class="tile"><b>${SS.fixed||0}</b><span>mistake${SS.fixed===1?"":"s"} fixed</span></div></div>
  ${SS.nofix?`<p class="note">No mistakes to fix this round. 👏</p>`:""}
  <p>Practice level in this chapter: <b>${ssLvl(SS.sk0)}</b> → <b>${ssLvl(ssSkill(SS.s,SS.g))}</b></p>
  ${P&&P.n?`<p style="margin-bottom:6px">Chapter course: <b>${P.d} of ${P.n} steps</b>${md?` · ${MEDI[md]} ${MEDN[md]} medal`:""}</p><div class="bar" role="img" aria-label="Chapter course ${P.p}% done"><i style="width:${P.p}%"></i></div><p class="note" style="margin-top:6px">${medalNext(SS.s,SS.g,P)}</p>`:""}
  ${long?`<p class="sslong">💪 ${rt} rounds today. Great work! Take a <b>longer 30-minute break</b> now: eat something, walk, rest your eyes.</p>`:""}
  <div class="row"><button type="button" class="btn" data-ssbrk="${bl}">☕ Start ${bl}-minute break</button><button type="button" class="btn ghost small" data-ssnextround="1">Skip the break</button></div></div>`}
function ssBrkHTML(){const left=Math.max(0,Math.round((SS.brkEnd-Date.now())/1000)),over=left<=0;
  return `<div class="card ssbrk"><h2>${over?"Break over":"Break time ☕"}</h2><div class="ssbig num" id="ssBrkT">${fmt(left)}</div>
  <ul class="ssbtips"><li>🧍 Stand up and stretch</li><li>💧 Drink a glass of water</li><li>👀 Look at something 20 feet away for 20 seconds</li><li>📵 Skip the phone feed: let your brain rest</li></ul>
  <div class="row"><button type="button" class="btn${over?"":" ghost"}" data-ssnextround="1">${over?"▶ Start round "+(SS.r+1):"End the break early · start round "+(SS.r+1)}</button></div></div>`}
function ssRunHTML(){if(SS.ask==="late")return `<div class="card sslate-card"><h2>🌙 It's late</h2><p>You studied ${fmtMin(minOf(timeToday()))} today. Your brain saves what you learnt while you sleep, so a fresh round tomorrow will go faster.</p><div class="row"><button type="button" class="btn" data-ssend="1">Stop for today</button><button type="button" class="btn ghost" data-ssnextround="late">One more round anyway</button></div></div>`;
  const st=SSTEPS[SS.step],body=st==="learn"?ssLearnHTML():st==="sum"?ssSumHTML():st==="brk"?ssBrkHTML():ssQHTML(st);
  return ssHeadHTML()+body+`<div class="row ssfoot"><button type="button" class="btn ghost small" data-ssend="1">End session</button></div>`}
function renderSess(){const box=document.getElementById("ssBox");if(!box)return;box.innerHTML=SS&&SS.on?ssRunHTML():ssSetupHTML()}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.sessgo){const [s,g]=d.sessgo.split("|");if(!(SS&&SS.on))SSF={s,g:+g,len:SSF.len};go("sess");return}
  if(d.stgoal){store.set("bph_goal",+d.stgoal);renderStime();try{engPaint()}catch(_){}ssFocus(`[data-stgoal="${+d.stgoal}"]`);return}
  if(d.ssstart){ssStartForm(d.ssstart==="late");return}
  if(!SS||!SS.on)return;
  if(d.ssopt!=null){ssAnswer(+d.ssopt);return}
  if(d.ssnext){ssAdvance();return}
  if(d.ssskip){ssEnter(SS.step+1);return}
  if(d.sslearn){CHS={s:SS.s,g:SS.g,tab:SS.lt||"overview",more:0};saveCHS();go("chapter");return}
  if(d.sslisten){CHS={s:SS.s,g:SS.g,tab:"notes",more:0};saveCHS();go("chapter");const card=document.querySelector("#chapter .ncard");if(card)ttsStart(card);return}
  if(d.ssread){ssReadDone();return}
  if(d.ssbrk){ssBreak(+d.ssbrk||10);return}
  if(d.ssnextround){ssNextRound(d.ssnextround==="late");return}
  if(d.ssend){ssEnd();return}});
document.addEventListener("change",e=>{const t=e.target;if(!t)return;
  if(t.id==="ssSub"){SSF.s=t.value;SSF.g=0;try{SSF.g=nextCh(t.value)||0}catch(_){}renderSess();ssFocus("#ssSub")}
  else if(t.id==="ssCh")SSF.g=+t.value;else if(t.name==="sslen"){SSF.len=+t.value===25?25:50;renderSess();ssFocus(`#ssBox input[name="sslen"][value="${SSF.len}"]`)}else if(t.id==="sndTog")store.set("bph_snd",t.checked?1:0);else if(t.dataset&&t.dataset.hlt){HLT[t.dataset.hlt]=t.checked?1:0;store.set("bph_health",HLT)}});
try{ssHud()}catch(e){}


/* ================= VIDEOS INSIDE THE APP · NOTES SUNO (read aloud) · HEALTHY-STUDY REMINDERS · STREAK FREEZE ================= */

/* ---------- videos: the student finds a YouTube video (search opens YouTube), pastes its link, and it plays inside the chapter from then on.
   No API key is needed: the player is YouTube's own privacy-enhanced embed (youtube-nocookie.com). It needs internet.
   In the saved one-file version (file://) YouTube refuses embedded players, so there it opens on YouTube instead. ---------- */
let VIDS=store.get("bph_vid",{});if(!VIDS||typeof VIDS!=="object"||Array.isArray(VIDS))VIDS={};
const VEDIT={},YTID=/^[\w-]{11}$/,YTLIST=/^[\w-]{10,64}$/;
function ytT(x){const t=x.searchParams.get("t")||x.searchParams.get("start");if(!t)return 0;const m=String(t).match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);return m?(+m[1]||0)*3600+(+m[2]||0)*60+(+m[3]||0):0}
function ytParse(u){u=String(u||"").trim();if(!u)return null;const f=u.match(/https?:\/\/\S+/i);if(f)u=f[0];if(YTID.test(u))return {v:u};let x;
  try{x=new URL(/^https?:\/\//i.test(u)?u:"https://"+u)}catch(e){return null}const h=x.hostname.toLowerCase().replace(/^(www\.|m\.|music\.)/,""),p=x.pathname;let m;
  if(h==="youtu.be"){const id=p.slice(1).split("/")[0];return YTID.test(id)?{v:id,t:ytT(x)}:null}
  if(h!=="youtube.com"&&h!=="youtube-nocookie.com")return null;
  const v=x.searchParams.get("v"),l=x.searchParams.get("list"),L=l&&YTLIST.test(l)?l:undefined;
  if(p==="/watch"&&v&&YTID.test(v))return {v,l:L,t:ytT(x)};
  if((m=p.match(/^\/(?:shorts|embed|live|v)\/([\w-]{11})(?:[/?#]|$)/)))return {v:m[1],l:L,t:ytT(x)};
  if((p==="/playlist"||p==="/embed/videoseries")&&L)return {l:L};
  return null}
function ytSrc(o){const q="rel=0&modestbranding=1&playsinline=1"+(o.t?"&start="+o.t:"");return "https://www.youtube-nocookie.com/embed/"+(o.v?o.v+"?"+q+(o.l?"&list="+o.l:""):"videoseries?list="+o.l+"&"+q)}
function ytWatch(o){return o.v?"https://www.youtube.com/watch?v="+o.v+(o.l?"&list="+o.l:"")+(o.t?"&t="+o.t+"s":""):"https://www.youtube.com/playlist?list="+o.l}
function chVideoHTML(s,g,name){const q=chVidQ(s,g),key=s+"|"+g,V=VIDS[key],has=!!(V&&(V.v||V.l)),edit=!has||!!VEDIT[key],file=location.protocol==="file:",off=navigator.onLine===false;
  const nc="https://www.youtube.com/@ncertofficial/search?query="+encodeURIComponent(q),all="https://www.youtube.com/results?search_query="+encodeURIComponent(q+" one shot");
  let h=`<div class="card cvid"><h2>Video lesson: ${name}</h2>`;
  if(has){const w=ytWatch(V);
    h+=file||off?`<div class="vidoff"><p>${off?"You're offline. Videos need internet: connect and open this step again.":"Videos play inside the app on the website. In this saved file they open on YouTube."}</p><a class="btn" href="${w}" target="_blank" rel="noopener">▶ Open on YouTube ↗</a></div>`
      :`<div class="vidbox"><iframe class="vidframe" src="${ytSrc(V)}" title="Video lesson: ${escH(name)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="note vidsrc">Plays from YouTube. Your saved video for this chapter.</p>`;
    h+=`<div class="row vidact">${edit?"":`<button type="button" class="btn ghost small" data-vidchg="1">Change video</button>`}<button type="button" class="linkbtn" data-viddel="1">Remove video</button>${file||off?"":`<a class="linkbtn" href="${w}" target="_blank" rel="noopener">Open on YouTube ↗</a>`}</div>`}
  else h+=`<p class="note" style="margin-top:0">Find a video you like on YouTube, then paste its link here. From then on it plays right here, inside this chapter.</p>`;
  if(edit)h+=`<div class="vidadd"><div class="vidfind"><a class="vidbtn" href="${nc}" target="_blank" rel="noopener"><span class="vic" aria-hidden="true">▶</span><span class="vtx"><b>Free NCERT Official videos</b><small>YouTube search: ${escH(q)}</small></span><span class="hgo" aria-hidden="true">↗</span></a>
    <a class="vidbtn" href="${all}" target="_blank" rel="noopener"><span class="vic" aria-hidden="true">🔎</span><span class="vtx"><b>Search all of YouTube</b><small>Any teacher you like: one-shots, chapter videos</small></span><span class="hgo" aria-hidden="true">↗</span></a></div>
    <form class="vidform" data-vidform="1" novalidate><label for="vidUrl"><b>${has?"New video link":"Paste the video link"}</b></label><div class="vidrow"><input id="vidUrl" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://youtu.be/…" aria-describedby="vidHelp vidMsg">${navigator.clipboard&&navigator.clipboard.readText?`<button type="button" class="btn ghost small" data-vidpaste="1">📋 Paste</button>`:""}<button type="submit" class="btn">Play here</button></div>
    <p class="note" id="vidHelp">On a phone: in YouTube tap <b>Share → Copy link</b>, come back and paste it here. Playlist links work too.</p><p class="vidmsg" id="vidMsg" role="status"></p>${has?`<button type="button" class="linkbtn" data-vidcancel="1">Cancel</button>`:""}</form></div>`;
  h+=`<div class="vidqr"><b>From your NCERT book (DIKSHA)</b><p>Most NCERT textbooks have a QR code at the start of each chapter. Scan it with the DIKSHA app or Google Lens to open NCERT's own videos for this chapter.</p><a href="https://diksha.gov.in/" target="_blank" rel="noopener">Open DIKSHA ↗</a></div>
  <p class="note">Watched it? Tap <b>Mark as done</b> below to go to the next step.</p></div>`;
  return h}
function vidSave(f){const inp=f.querySelector("#vidUrl"),msg=f.querySelector(".vidmsg");if(!CHS.s||!inp)return;const o=ytParse(inp.value);
  if(!o){if(msg)msg.textContent=inp.value.trim()?"That doesn't look like a YouTube video link. In YouTube tap Share → Copy link, then paste it here.":"Paste a YouTube link first.";inp.setAttribute("aria-invalid","true");inp.focus();return}
  const key=CHS.s+"|"+CHS.g;VIDS[key]=Object.assign({},o,{at:Date.now()});store.set("bph_vid",VIDS);delete VEDIT[key];renderChapter(true);alertBox("Video saved for this chapter ✓ It plays here every time.");ssFocus("#chapter .vidframe","#chapter .vidoff .btn")}
function vidBusy(){const a=document.activeElement;return !!(a&&a.classList&&a.classList.contains("vidframe")&&a.isConnected)}
document.addEventListener("submit",e=>{const f=e.target;if(f&&f.matches&&f.matches("[data-vidform]")){e.preventDefault();vidSave(f)}});
window.addEventListener("blur",()=>{setTimeout(()=>{if(vidBusy())tAct()},0)});
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!CHS.s)return;const d=b.dataset,key=CHS.s+"|"+CHS.g;
  if(d.vidchg){VEDIT[key]=1;renderChapter(true);ssFocus("#vidUrl")}
  else if(d.vidcancel){delete VEDIT[key];renderChapter(true);ssFocus("#chapter [data-vidchg]")}
  else if(d.viddel){delete VIDS[key];delete VEDIT[key];store.set("bph_vid",VIDS);renderChapter(true);alertBox("Video removed from this chapter.");ssFocus("#vidUrl")}
  else if(d.vidpaste){try{navigator.clipboard.readText().then(t=>{const i=document.getElementById("vidUrl");if(i&&t){i.value=t.trim();i.removeAttribute("aria-invalid");const m=document.getElementById("vidMsg");if(m)m.textContent=ytParse(t)?"Link pasted. Tap Play here.":"That doesn't look like a YouTube link."}},()=>{const m=document.getElementById("vidMsg");if(m)m.textContent="Couldn't read the clipboard. Long-press the box and choose Paste."})}catch(_){}}});

/* ---------- NOTES SUNO: the phone's own voice reads the notes aloud, part by part, highlighting each line (no internet or account needed) ---------- */
const TTSI={pause:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/></svg>',play:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',next:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 5v14l9-7zM15.5 5H18v14h-2.5z" fill="currentColor"/></svg>',prev:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M19 5v14l-9-7zM8.5 5H6v14h2.5z" fill="currentColor"/></svg>',stop:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>',gear:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 7h9M18 7h2M4 17h3M12 17h8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="15.5" cy="7" r="2.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="9.5" cy="17" r="2.5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>'};
/* Read aloud 2.0: picks the clearest voice on the device (Natural / Online / Google voices first, Indian English first),
   reads sentence by sentence and marks the sentence (and the word, where the voice reports it) inside the notes,
   back / pause / next, tap any line to jump there, speed, pitch, voice choice, clear mode, captions, keeps the screen on.
   Volume is always full (1.0); the device volume is the upper limit and the app says so honestly. */
const TTS={on:0,paused:0,q:[],i:0,blocks:null,card:null,title:"",u:null,gen:0,lastBi:null,t0:0,est:0,wl:null,bad:{},gap:null,hiWarn:0,tipUntil:0},TTSR=[0.8,1,1.25,1.5],TTSPI=[[0.9,"Lower"],[1,"Normal"],[1.15,"Higher"]];
function ttsOK(){try{return "speechSynthesis" in window&&!!window.speechSynthesis&&typeof window.SpeechSynthesisUtterance==="function"}catch(e){return false}}
function ttsRate(){const r=+store.get("bph_ttsrate",1);return TTSR.includes(r)?r:1}
function ttsPitch(){const p=+store.get("bph_ttspitch",1);return TTSPI.some(x=>x[0]===p)?p:1}
function ttsClear(){return !!store.get("bph_ttsclear",0)}
function ttsCap(){return !!store.get("bph_ttscap",0)}
function ttsEsc(t){return String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
const TTSW=[[/ε₀/g," epsilon nought "],[/μ₀/g," mu nought "],[/°C\b/g," degree Celsius "],[/\bd([a-zA-Zθ])\s*\/\s*d([a-zA-Z])\b/g," d $1 by d $2 "],[/⟹/g," so "],[/∴/g," therefore "],[/∵/g," because "],[/∫/g," integral of "],[/∑|Σ/g," sum of "],[/∂/g," partial "],[/∠/g," angle "],[/⊥/g," perpendicular to "],[/∥/g," parallel to "],[/∈/g," belongs to "],[/∉/g," does not belong to "],[/⊆|⊂/g," is a subset of "],[/∪/g," union "],[/∩/g," intersection "],[/∀/g," for all "],[/∃/g," there exists "],[/≡/g," is identical to "],[/Å/g," angstrom "],[/(\w)\s*·\s*(\w)/g,"$1 times $2"],[/%/g," percent "],
 [/→|⟶/g," gives "],[/⇒/g," so "],[/⇌/g," is in equilibrium with "],[/↑/g," up "],[/↓/g," down "],[/×/g," times "],[/÷/g," divided by "],[/±/g," plus or minus "],[/≈/g," approximately "],[/≠/g," is not equal to "],[/≤/g," is less than or equal to "],[/≥/g," is greater than or equal to "],[/∝/g," is proportional to "],[/√/g," root "],[/∞/g," infinity "],[/π/g," pi "],[/θ/g," theta "],[/λ/g," lambda "],[/μ/g," mu "],[/Δ/g," delta "],[/Ω/g," ohm "],[/α/g," alpha "],[/β/g," beta "],[/γ/g," gamma "],[/ε/g," epsilon "],[/ρ/g," rho "],[/σ/g," sigma "],[/ω/g," omega "],[/φ/g," phi "],[/°/g," degree "],[/−/g," minus "],[/=/g," equals "],[/\+/g," plus "],[/&/g," and "],[/\be\.g\./gi,"for example"],[/\bi\.e\./gi,"that is"],[/\betc\./gi,"etcetera"],[/\bvs\.?\s/gi,"versus "]];
const SUPD={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"minus "},SUBD={"₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9"};
function ttsClean(t){t=String(t||"").replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu," ").replace(/[⁰¹²³⁴-⁹⁻]+/g,m=>m==="²"?" squared ":m==="³"?" cubed ":" to the power "+[...m].map(c=>SUPD[c]||"").join("")+" ");TTSW.forEach(([a,b])=>{t=t.replace(a,b)});
  t=t.replace(/[₀-₉]+/g,m=>" "+[...m].map(c=>SUBD[c]).join("")+" ").replace(/(\d)\s*\/\s*(\d)/g,"$1 by $2").replace(/([A-Za-z])\s*\/\s*([A-Za-z])/g,"$1 per $2").replace(/\s*\/\s*/g," by ").replace(/\s+/g," ").trim();return t}
/* ---- voices: rank every voice the device has; the person's own choice (saved on this device) wins ---- */
function ttsVoices(){try{return (speechSynthesis.getVoices()||[]).filter(v=>v&&v.lang)}catch(e){return []}}
function ttsKey(v){return v?String(v.voiceURI||v.name||""):""}
function ttsScore(v,lang){const L=String(v.lang||"").replace("_","-").toLowerCase(),n=String(v.name||"").toLowerCase();let s;
  if(lang==="hi"){if(L.indexOf("hi")!==0)return -1;s=100}else{if(L.indexOf("en")!==0)return -1;s=L==="en-in"?60:L==="en-gb"?42:L==="en-us"?38:30}
  if(/natural|neural/.test(n))s+=30;else if(/online|premium|enhanced|wavenet|studio/.test(n))s+=22;else if(/google/.test(n))s+=16;
  if(/compact|espeak|robot|novelty|whisper|bad news|bells|boing|bubbles|cellos|zarvox|trinoids|albert|bahh|jester|organ|superstar|wobble|deranged|hysterical|pipe organ/.test(n))s-=45;
  if(TTS.bad[ttsKey(v)])s-=200;return s}
function ttsList(lang){return ttsVoices().filter(v=>ttsScore(v,lang)>=0||TTS.bad[ttsKey(v)]).filter(v=>{const L=String(v.lang).toLowerCase();return lang==="hi"?L.indexOf("hi")===0:L.indexOf("en")===0}).sort((a,b)=>ttsScore(b,lang)-ttsScore(a,lang))}
function ttsVoice(lang){const V=ttsVoices();if(!V.length)return null;const want=(store.get("bph_ttsvoice",{})||{})[lang==="hi"?"hi":"en"];
  if(want&&!TTS.bad[want]){const v=V.find(x=>ttsKey(x)===want);if(v)return v}
  let best=null,bs=-1;V.forEach(v=>{const s=ttsScore(v,lang);if(s>bs){bs=s;best=v}});return bs>=0?best:null}
/* ---- what to read: every line of the card, in page order; text inside pictures, buttons and closed answers is skipped ---- */
const TTSSEL="header h2,.nsec h3,.nsec li,.sn>h3,.sn>p,.sn>ul>li,.sn>ol>li,.sn>.snf,.sn>.snbox,.sn>figure figcaption,.hingtxt,.qt,.opt,.ans";
function ttsMapEl(el){const nodes=[];let raw="",pb=null;
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p)return NodeFilter.FILTER_REJECT;if(p.closest("svg,.qfig,button:not(.opt),.vh,.tag,.saybtn,.afr,[aria-hidden=\"true\"],script,style"))return NodeFilter.FILTER_REJECT;const dd=p.closest("details");if(dd&&!dd.open&&!p.closest("summary"))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
  let n;while((n=w.nextNode())){const blk=n.parentElement.closest("li,p,div,h2,h3,h4,summary,dt,dd,td,figcaption");
    if(raw&&(blk!==pb||(n.previousSibling&&n.previousSibling.nodeName==="BR"))&&!/\s$/.test(raw))raw+=/[.!?:;।]$/.test(raw)?" ":". ";
    pb=blk;nodes.push({n,a:raw.length});raw+=n.data}
  return {nodes,raw}}
function ttsBlocks(card){const out=[],vis=el=>!!el&&!el.closest("[hidden]")&&el.getClientRects().length>0;
  card.querySelectorAll(TTSSEL).forEach(el=>{if(!vis(el)||out.some(b=>b.el.contains(el)))return;const map=ttsMapEl(el);if(!ttsClean(map.raw))return;
    out.push({el,raw:map.raw,map,lang:el.classList.contains("hingtxt")?"hing":/[ऀ-ॿ]/.test(map.raw)?"hi":"en"})});return out}
/* sentences with their place in the text, so the sentence being read can be marked; long ones are cut at a comma */
function ttsSplit(raw){const cut=[],re=/([.!?।]+["'”’)\]]*\s+)|([;:]\s+)/g;let a=0,m;
  while((m=re.exec(raw))){const e=m.index+m[0].length;if(m[1]&&m[1][0]==="."){const pre=raw.slice(Math.max(a,m.index-8),m.index);if(/(?:^|[\s(])(?:e\.g|i\.e|etc|vs|viz|approx|fig|no|dr|mr|mrs|ms|st|eq|ch|prof|sr|jr|ex|pg|vol)$/i.test(pre)||(/(?:^|[\s(])[A-Z]$/.test(pre)&&!/\d\s*[A-Z]$/.test(pre)))continue}cut.push([a,e]);a=e}
  if(a<raw.length)cut.push([a,raw.length]);
  const res=[];cut.forEach(([x,y])=>{const L=res[res.length-1];if(L&&(y-x<12||L[1]-L[0]<12)&&y-L[0]<170)L[1]=y;else res.push([x,y])});
  return res.flatMap(([x,y])=>{const parts=[];while(y-x>170){let c=raw.lastIndexOf(", ",x+150);if(c<=x+40)c=raw.lastIndexOf(" ",x+160);c=c<=x?x+160:c+1;parts.push([x,c]);x=c}parts.push([x,y]);return parts}).filter(([x,y])=>raw.slice(x,y).trim())}
function ttsChunks(t){return ttsSplit(String(t||"")).map(([a,z])=>t.slice(a,z).trim())}
/* ---- marking the sentence and word inside the page (CSS Custom Highlight API; older browsers just mark the line) ---- */
const TTSHL=(()=>{try{return !!(window.CSS&&CSS.highlights&&typeof window.Highlight==="function")}catch(e){return false}})();
function ttsRange(b,a,z){const N=b&&b.map&&b.map.nodes;if(!N||!N.length)return null;const at=p=>{let k=0;for(let j=0;j<N.length;j++){if(N[j].a<=p)k=j;else break}const x=N[k];return [x.n,Math.max(0,Math.min(p-x.a,x.n.data.length))]};
  try{const r=document.createRange(),s=at(a),e=at(z);r.setStart(s[0],s[1]);r.setEnd(e[0],e[1]);return r}catch(e){return null}}
function ttsHiClear(){if(!TTSHL)return;try{CSS.highlights.delete("tts-say");CSS.highlights.delete("tts-word")}catch(e){}}
function ttsHi(it){if(!TTSHL)return;try{const r=ttsRange(TTS.blocks[it.bi],it.a,it.z);CSS.highlights.delete("tts-word");if(r)CSS.highlights.set("tts-say",new Highlight(r));else CSS.highlights.delete("tts-say");it.cur=it.a}catch(e){}}
function ttsWord(it,ci,cl){const sp=it.t.slice(ci,cl?ci+cl:undefined).match(/^[\p{L}\p{N}'’-]+/u);if(!sp)return;const w=sp[0].toLowerCase(),b=TTS.blocks&&TTS.blocks[it.bi];if(!b)return;
  const from=it.cur==null?it.a:it.cur,k=b.raw.toLowerCase().indexOf(w,from);if(k<0||k>=it.z||k-from>60)return;it.cur=k+w.length;
  if(TTSHL)try{const r=ttsRange(b,k,k+w.length);if(r)CSS.highlights.set("tts-word",new Highlight(r))}catch(e){}
  const cap=document.querySelector("#ttsBar .ttscap");if(cap&&!cap.hidden&&TTS.tipUntil<Date.now()){const s=b.raw.slice(it.a,it.z),o=k-it.a;cap.innerHTML=ttsEsc(s.slice(0,o))+"<mark>"+ttsEsc(s.slice(o,o+w.length))+"</mark>"+ttsEsc(s.slice(o+w.length))}}
/* ---- keep the screen on while reading (where the browser allows it) ---- */
async function ttsWake(on){try{if(on){if(!TTS.wl&&navigator.wakeLock&&document.visibilityState==="visible"){const w=await navigator.wakeLock.request("screen");if(!TTS.on||TTS.paused){try{w.release()}catch(e){}return}TTS.wl=w;try{w.addEventListener("release",()=>{if(TTS.wl===w)TTS.wl=null})}catch(e){}}}else if(TTS.wl){const w=TTS.wl;TTS.wl=null;await w.release()}}catch(e){TTS.wl=null}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&TTS.on&&!TTS.paused)ttsWake(1)});
function ttsStart(card,o){if(!ttsOK()||!card)return false;ttsStop();const B=ttsBlocks(card);if(!B.length){alertBox("There is nothing to read here.");return false}
  const h=card.querySelector("header h2");
  Object.assign(TTS,{on:1,paused:0,card,blocks:B,q:[],i:0,lastBi:null,t0:0,title:(o&&o.title)||((h||{}).textContent||"Notes").replace(/: (short|simple) notes$/,"")});
  B.forEach((b,bi)=>ttsSplit(b.raw).forEach(([a,z])=>{const t=ttsClean(b.raw.slice(a,z));if(t)TTS.q.push({bi,a,z,t,lang:b.lang})}));
  if(!TTS.q.length){ttsStop();alertBox("There is nothing to read here.");return false}
  if(B.some(b=>b.lang==="hi")&&!TTS.hiWarn){const V=ttsVoices();if(V.length&&!ttsVoice("hi")){TTS.hiWarn=1;alertBox("No Hindi voice on this phone. Add Hindi in your phone's Text-to-speech settings for better Hindi reading.")}}
  if(!store.get("bph_ttstip",0)){store.set("bph_ttstip",1);TTS.tipUntil=Date.now()+7000}
  ttsWake(1);ttsSpeak();return true}
function ttsSpeak(){if(!TTS.on||TTS.paused)return;clearTimeout(TTS.gap);const it=TTS.q[TTS.i];if(!it){ttsDone();return}TTS.gen++;const g=TTS.gen;ttsMark(it.bi);ttsHi(it);let u;
  try{u=new SpeechSynthesisUtterance(it.t)}catch(e){ttsStop();return}
  const vl=it.lang==="hing"?(store.get("bph_ttshing","en")==="hi"?"hi":"en"):it.lang,v=ttsVoice(vl);
  u.lang=v&&v.lang?String(v.lang).replace("_","-"):(vl==="hi"?"hi-IN":"en-IN");if(v)try{u.voice=v}catch(e){}
  u.rate=ttsRate()*(ttsClear()?0.9:1);u.pitch=ttsPitch();u.volume=1;
  u.onstart=()=>{if(g===TTS.gen)TTS.t0=Date.now()};
  u.onend=()=>{if(g!==TTS.gen||!TTS.on||TTS.paused)return;TTS.t0=0;TTS.i++;if(ttsClear()){TTS.gap=setTimeout(()=>{if(g===TTS.gen)ttsSpeak()},420)}else ttsSpeak()};
  u.onerror=ev=>{if(g!==TTS.gen||!TTS.on||TTS.paused)return;const er=ev&&ev.error;if(er==="interrupted"||er==="canceled")return;TTS.t0=0;
    if(er==="not-allowed"){ttsStop();alertBox("Tap 🔊 Notes suno again to start reading.");return}
    if(v&&!TTS.bad[ttsKey(v)]&&/network|synthesis|voice|language/.test(String(er||""))){TTS.bad[ttsKey(v)]=1;ttsSpeak();return}  /* that voice failed (often an online voice with no internet): try the next best one */
    TTS.i++;ttsSpeak()};
  u.onboundary=ev=>{if(g!==TTS.gen||(ev.name&&ev.name!=="word"))return;try{ttsWord(it,ev.charIndex||0,ev.charLength||0)}catch(e){}};
  TTS.u=u;TTS.t0=Date.now();TTS.est=Date.now()+Math.round(it.t.length*95/Math.max(0.5,u.rate))+9000;
  try{if(speechSynthesis.paused)speechSynthesis.resume()}catch(e){}
  try{speechSynthesis.speak(u)}catch(e){ttsStop();return}ttsBar()}
function ttsMark(bi){(TTS.blocks||[]).forEach((b,i)=>b.el.classList.toggle("ttsread",i===bi));const el=TTS.blocks&&TTS.blocks[bi]&&TTS.blocks[bi].el;
  if(el&&TTS.lastBi!==bi){TTS.lastBi=bi;try{const r=el.getBoundingClientRect(),bar=document.getElementById("ttsBar"),lim=bar&&!bar.hidden?bar.getBoundingClientRect().top-12:innerHeight-180;if(r.top<90||r.bottom>lim)el.scrollIntoView({block:"center",behavior:RMOT()?"auto":"smooth"})}catch(e){}}}
function ttsHalt(){TTS.gen++;clearTimeout(TTS.gap);TTS.t0=0;try{speechSynthesis.cancel()}catch(e){}}
function ttsPause(){if(!TTS.on)return;if(TTS.paused){TTS.paused=0;ttsWake(1);ttsSpeak()}else{TTS.paused=1;ttsHalt();ttsWake(0);ttsBar()}}
function ttsJump(bi){if(!TTS.on)return;const j=TTS.q.findIndex(x=>x.bi===bi);if(j<0)return;TTS.i=j;TTS.paused=0;ttsHalt();ttsWake(1);ttsSpeak()}
function ttsSkip(){if(!TTS.on)return;const bi=(TTS.q[TTS.i]||{}).bi;let j=TTS.i;while(j<TTS.q.length&&TTS.q[j].bi===bi)j++;TTS.i=j;TTS.paused=0;ttsHalt();ttsSpeak()}
function ttsPrev(){if(!TTS.on||!TTS.q.length)return;const k=Math.min(TTS.i,TTS.q.length-1),bi=TTS.q[k].bi,first=TTS.q.findIndex(x=>x.bi===bi);
  if(k===first&&first>0){const pb=TTS.q[first-1].bi;TTS.i=TTS.q.findIndex(x=>x.bi===pb)}else TTS.i=first;TTS.paused=0;ttsHalt();ttsWake(1);ttsSpeak()}
function ttsRedo(){if(TTS.on&&!TTS.paused){ttsHalt();ttsSpeak()}else ttsBar()}
function ttsRateNext(){const n=TTSR[(TTSR.indexOf(ttsRate())+1)%TTSR.length];store.set("bph_ttsrate",n);ttsRedo();ttsOptsSync()}
function ttsStop(){const was=TTS.on;TTS.on=0;TTS.paused=0;if(was||TTS.blocks)ttsHalt();(TTS.blocks||[]).forEach(b=>{try{b.el.classList.remove("ttsread")}catch(e){}});ttsHiClear();ttsWake(0);Object.assign(TTS,{blocks:null,card:null,lastBi:null,u:null,t0:0});ttsBar()}
function ttsDone(){ttsStop();alertBox(SS&&SS.on&&SS.step===0?"Notes finished ✓ Now open the session bar and start Practice.":"Finished reading ✓")}
function ttsBusy(){return !!(TTS.on&&!TTS.paused)}
function ttsGuard(){if(!TTS.on)return;const cb=TTS.blocks&&TTS.q[TTS.i]&&TTS.blocks[TTS.q[TTS.i].bi];
  if(!TTS.card||!TTS.card.isConnected||!TTS.card.getClientRects().length||(cb&&(!cb.el.isConnected||cb.el.closest("[hidden]")))){ttsStop();return}
  /* some voices stop without saying so (a known browser fault): move on instead of going quiet */
  if(!TTS.paused&&TTS.t0){const ss=window.speechSynthesis;if(ss&&typeof ss.speaking==="boolean"&&(Date.now()>TTS.est||(!ss.speaking&&!ss.pending&&Date.now()-TTS.t0>8000))){ttsHalt();TTS.i++;ttsSpeak()}}}
function ttsBar(){let el=document.getElementById("ttsBar");document.body.classList.toggle("hastts",!!TTS.on);if(!TTS.on){if(el)el.hidden=true;return}
  if(!el){el=document.createElement("div");el.id="ttsBar";el.className="ttsbar";el.setAttribute("role","region");el.setAttribute("aria-label","Reading aloud");
    el.innerHTML=`<div class="ttstop"><span class="ttsic" aria-hidden="true">🔊</span><span class="ttstx"><b></b><small></small></span></div><div class="ttscap" aria-hidden="true" hidden></div><div class="ttsctl"><button type="button" class="ttsb" data-ttsc="prev" aria-label="Go back one point">${TTSI.prev}</button><button type="button" class="ttsb ttsmain" data-ttsc="pause"></button><button type="button" class="ttsb" data-ttsc="next" aria-label="Skip to the next point">${TTSI.next}</button><button type="button" class="ttsb ttsr" data-ttsc="rate"></button><button type="button" class="ttsb" data-ttsc="opts" aria-haspopup="dialog" aria-expanded="false" aria-label="Voice settings: voice, speed, pitch, captions">${TTSI.gear}</button><button type="button" class="ttsb" data-ttsc="stop" aria-label="Stop reading">${TTSI.stop}</button></div>`;document.body.appendChild(el)}
  el.hidden=false;const it=TTS.q[TTS.i]||{},n=(TTS.blocks||[]).length,r=ttsRate();el.querySelector(".ttstx b").textContent=TTS.title;el.querySelector(".ttstx small").textContent=(TTS.paused?"Paused":"Reading")+(n?` · ${Math.min(n,(it.bi||0)+1)} of ${n}`:"");
  const p=el.querySelector('[data-ttsc="pause"]');p.innerHTML=TTS.paused?TTSI.play:TTSI.pause;p.setAttribute("aria-label",TTS.paused?"Resume reading":"Pause reading");
  const rb=el.querySelector('[data-ttsc="rate"]');rb.textContent=r+"×";rb.setAttribute("aria-label","Reading speed "+r+" times. Tap to change.");
  const cap=el.querySelector(".ttscap"),tip=TTS.tipUntil>Date.now();cap.hidden=!(ttsCap()||tip);
  if(!cap.hidden){cap.classList.toggle("tip",tip);if(tip)cap.textContent="New: tap a line to read from there · ⚙ picks a clearer voice";else{const b=TTS.blocks&&TTS.blocks[it.bi];cap.textContent=b?b.raw.slice(it.a,it.z).trim():""}}
  if(tip)setTimeout(()=>{if(TTS.on&&TTS.tipUntil&&TTS.tipUntil<=Date.now()){TTS.tipUntil=0;ttsBar()}},Math.max(50,TTS.tipUntil-Date.now()+30))}
/* ---- settings sheet: voice, speed, pitch, Hinglish voice, clear mode, captions, test, help for a low voice ---- */
function ttsOptsHTML(){const V=ttsVoices(),pref=store.get("bph_ttsvoice",{})||{},en=ttsList("en"),hi=ttsList("hi"),hg=store.get("bph_ttshing","en")==="hi"?"hi":"en";
  const lab=v=>`${ttsEsc(v.name)} (${ttsEsc(String(v.lang).replace("_","-"))})${/natural|neural|online|premium|enhanced/i.test(v.name)?" ★ clear":""}${v.localService===false?" · needs internet":""}${TTS.bad[ttsKey(v)]?" · did not work":""}`;
  const sel=(list,cur,lang)=>`<select data-ttsov="${lang}"><option value="">Best voice on this device (automatic)</option>${list.map(v=>`<option value="${ttsEsc(ttsKey(v))}" ${ttsKey(v)===cur?"selected":""}>${lab(v)}</option>`).join("")}</select>`;
  const seg=(attr,list,cur)=>`<div class="seg">${list.map(([v,l])=>`<button type="button" class="${v===cur?"on":""}" ${attr}="${v}" aria-pressed="${v===cur}">${l}</button>`).join("")}</div>`;
  const bE=ttsVoice("en"),bH=ttsVoice("hi");
  return `<div class="ttsoh"><h2 id="ttsoT">Read-aloud settings</h2><button type="button" class="ttsb" data-ttso="close" aria-label="Close settings">${TTSI.stop}</button></div>
  ${V.length?`<label class="ttsol">English voice${sel(en,pref.en,"en")}</label><p class="note ttsnow">Now using: <b>${bE?ttsEsc(bE.name):"the device's default voice"}</b></p>
  ${hi.length?`<label class="ttsol">Hindi voice${sel(hi,pref.hi,"hi")}</label><p class="note ttsnow">Now using: <b>${bH?ttsEsc(bH.name):"—"}</b></p>`:`<p class="note">No Hindi voice on this device, so Hindi lines use the English voice. You can add one in your phone's Text-to-speech settings.</p>`}`:`<p class="note">Your device has not listed its voices yet. Start reading once, then open this again.</p>`}
  <div class="ttsol"><span>Speed</span>${seg("data-ttsor",TTSR.map(r=>[r,r+"×"]),ttsRate())}</div>
  <div class="ttsol"><span>Pitch</span>${seg("data-ttsop",TTSPI,ttsPitch())}</div>
  <div class="ttsol"><span>Hinglish explanations are read by</span>${seg("data-ttsoh",[["en","English (India) voice"],["hi","Hindi voice"]],hg)}</div>
  <label class="ttsck"><input type="checkbox" data-ttsoc="clear" ${ttsClear()?"checked":""}> <span><b>Clear mode</b>: a little slower, with a short pause after every sentence</span></label>
  <label class="ttsck"><input type="checkbox" data-ttsoc="cap" ${ttsCap()?"checked":""}> <span><b>Captions</b>: show the sentence being read in the reading bar</span></label>
  <div class="row"><button type="button" class="btn small" data-ttso="test">▶ Test the voice</button></div>
  <details class="ttslow"><summary>Voice too low or not clear?</summary><ol>
   <li>The app always plays at full volume (100%). Your phone's <b>media volume</b> is the limit: press the volume-up key while it is reading.</li>
   <li>Choose a voice marked <b>★ clear</b> (Natural / Online / Enhanced). They are clearer and usually louder than basic voices.</li>
   <li><b>Android:</b> Settings → search “Text-to-speech” → choose <b>Speech Services by Google</b> → ⚙ → Install voice data → English (India) → download a voice. Then come back and pick it here.</li>
   <li><b>iPhone / iPad:</b> Settings → Accessibility → Spoken Content → Voices → English → download an <b>Enhanced</b> or <b>Premium</b> voice.</li>
   <li><b>Windows:</b> Microsoft Edge has “Online (Natural)” voices. In Chrome, voices named “Google …” need internet.</li>
   <li>Earphones or a small speaker give the loudest, clearest sound. Turn on <b>Clear mode</b> if words run together.</li></ol></details>`}
function ttsOptsSync(){const p=document.getElementById("ttsOpts");if(p&&!p.hidden){const f=document.activeElement&&p.contains(document.activeElement)?document.activeElement:null,fk=f&&(f.dataset.ttsov?"[data-ttsov='"+f.dataset.ttsov+"']":f.dataset.ttsor?"[data-ttsor='"+f.dataset.ttsor+"']":f.dataset.ttsop?"[data-ttsop='"+f.dataset.ttsop+"']":f.dataset.ttsoh?"[data-ttsoh='"+f.dataset.ttsoh+"']":f.dataset.ttsoc?"[data-ttsoc='"+f.dataset.ttsoc+"']":null);
  p.innerHTML=ttsOptsHTML();if(fk){const g=p.querySelector(fk);if(g)g.focus()}}}
function ttsOptsOpen(from){let p=document.getElementById("ttsOpts");if(!p){p=document.createElement("div");p.id="ttsOpts";p.className="ttsopts";p.setAttribute("role","dialog");p.setAttribute("aria-labelledby","ttsoT");document.body.appendChild(p)}
  TTS.optFrom=from||null;p.innerHTML=ttsOptsHTML();p.hidden=false;document.body.classList.add("hasttso");document.querySelectorAll('[data-ttsc="opts"]').forEach(b=>b.setAttribute("aria-expanded","true"));
  try{(p.querySelector("select,button:not([data-ttso=close])")||p).focus()}catch(e){}}
function ttsOptsClose(){const p=document.getElementById("ttsOpts");if(!p||p.hidden)return;p.hidden=true;document.body.classList.remove("hasttso");document.querySelectorAll('[data-ttsc="opts"]').forEach(b=>b.setAttribute("aria-expanded","false"));
  const f=TTS.optFrom&&TTS.optFrom.isConnected?TTS.optFrom:document.querySelector('#ttsBar [data-ttsc="opts"]');try{f&&f.focus()}catch(e){}}
function ttsTest(){if(!ttsOK())return;if(TTS.on&&!TTS.paused)ttsPause();ttsHalt();const say=(t,lang)=>{const v=ttsVoice(lang),u=new SpeechSynthesisUtterance(t);u.lang=v&&v.lang?String(v.lang).replace("_","-"):(lang==="hi"?"hi-IN":"en-IN");if(v)try{u.voice=v}catch(e){}u.rate=ttsRate()*(ttsClear()?0.9:1);u.pitch=ttsPitch();u.volume=1;try{speechSynthesis.speak(u)}catch(e){}};
  say("This is how your notes will sound. Electric field lines start on positive charges and end on negative charges.","en");if(ttsList("hi").length)say("यह हिंदी आवाज़ है। नोट्स इसी आवाज़ में पढ़े जाएँगे।","hi")}
function ttsSay(btn){const k=btn.dataset.say,root=k==="hing"?btn.closest(".hing"):btn.closest(".q,.ncq,.ncard");if(!root)return;if(TTS.on&&TTS.card===root){ttsStop();return}
  ttsStart(root,{title:k==="hing"?"Hinglish explanation":k==="q"?"Question and answer":""})}
document.addEventListener("click",e=>{const b=e.target.closest("button");
  if(!b){if(TTS.on&&TTS.blocks&&!e.target.closest("a,input,select,textarea,label,summary,#ttsBar,#ttsOpts")){const bi=TTS.blocks.findIndex(x=>x.el.contains(e.target));if(bi>=0)ttsJump(bi)}return}
  const d=b.dataset;
  if(d.tts){const card=b.closest(".ncard");if(TTS.on&&TTS.card===card)ttsStop();else ttsStart(card);return}
  if(d.say){ttsSay(b);return}
  if(d.ttsset){ttsOptsOpen(b);return}
  if(d.ttsc){if(d.ttsc==="pause")ttsPause();else if(d.ttsc==="next")ttsSkip();else if(d.ttsc==="prev")ttsPrev();else if(d.ttsc==="rate")ttsRateNext();else if(d.ttsc==="opts"){const p=document.getElementById("ttsOpts");if(p&&!p.hidden)ttsOptsClose();else ttsOptsOpen(b)}else{ttsOptsClose();ttsStop()}return}
  if(d.ttso){if(d.ttso==="close")ttsOptsClose();else if(d.ttso==="test")ttsTest();return}
  if(d.ttsor){store.set("bph_ttsrate",+d.ttsor);ttsRedo();ttsOptsSync();return}
  if(d.ttsop){store.set("bph_ttspitch",+d.ttsop);ttsRedo();ttsOptsSync();return}
  if(d.ttsoh){store.set("bph_ttshing",d.ttsoh);ttsRedo();ttsOptsSync();return}});
document.addEventListener("change",e=>{const t=e.target,d=t.dataset||{};
  if(d.ttsov){const p=store.get("bph_ttsvoice",{})||{};if(t.value){p[d.ttsov]=t.value;delete TTS.bad[t.value]}else delete p[d.ttsov];store.set("bph_ttsvoice",p);ttsRedo();ttsOptsSync()}
  if(d.ttsoc){store.set(d.ttsoc==="clear"?"bph_ttsclear":"bph_ttscap",t.checked?1:0);ttsRedo();ttsBar()}});
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const p=document.getElementById("ttsOpts");if(p&&!p.hidden){ttsOptsClose();e.stopPropagation()}},true);
setInterval(ttsGuard,1000);
try{if(ttsOK()&&speechSynthesis.getVoices){speechSynthesis.getVoices();if(speechSynthesis.addEventListener)speechSynthesis.addEventListener("voiceschanged",()=>{ttsOptsSync()})}}catch(e){}

/* ---------- healthy-study reminders: 20-20-20 eye break, a break after 50 minutes in a row, a sleep reminder after 11 pm, a pat on the back at 6 hours.
   Small cards that never block the page. Not shown during a timed test or on a break. Each can be turned off on the Study time page. ---------- */
let HLT=store.get("bph_health",{});if(!HLT||typeof HLT!=="object"||Array.isArray(HLT))HLT={};
const hOn=k=>HLT[k]!==0;
const HC=window.__HC=window.__HC||{run:0,eye:0,idle:0};
var NDT=0,NDI=0;
function liveSay(t){const host=document.querySelector("main")||document.body;let live=document.getElementById("celLive");if(!live){live=document.createElement("p");live.id="celLive";live.className="vh";live.setAttribute("role","status");host.appendChild(live)}live.textContent="";setTimeout(()=>{live.textContent=t},60)}
function hcTick(on,sec){if(!(sec>0))return;if(on){HC.run+=sec;HC.eye+=sec;HC.idle=0}else{HC.idle+=sec;if(HC.idle>=60)HC.eye=0;if(HC.idle>=300)HC.run=0;return}
  if(document.visibilityState==="hidden"||document.getElementById("nudge")||document.getElementById("celeb"))return;
  try{if((EX&&!EX.submitted)||(MK&&!MK.done)||(SS&&SS.on&&SS.step===5))return}catch(e){}
  const now=new Date(),h=now.getHours(),late=h>=23||h<4,nk=h<4?dateKey(new Date(now.getTime()-864e5)):todayKey();HC.late=late?(HC.late||0)+sec:0;
  if(hOn("sleep")&&late&&HC.late>=600&&!XP9.once[nk+"|sleepnudge"]){XP9.once[nk+"|sleepnudge"]=1;xpSave();nudgeSleep();return}
  if(timeToday()>=21600&&!XP9.once[todayKey()+"|sixnudge"]){XP9.once[todayKey()+"|sixnudge"]=1;xpSave();nudgeShow({id:"six",ic:"💪",t:"6 hours of study today!",s:"Amazing work. Rest your eyes and body now: tomorrow you will remember more.",b:[["OK","ok"]],auto:60});return}
  if(hOn("brk")&&!(SS&&SS.on)&&HC.run>=3000){nudgeShow({id:"brk",ic:"🧘",t:"50 minutes in a row: time for a break",s:"Stand up, stretch, drink water and rest your eyes for 5 to 10 minutes. A break helps you remember more.",b:[["Take a break","brkgo"],["5 more minutes","brklater"],["Don't remind me","brkoff"]],auto:120,autoAct:"brklater"});return}
  if(hOn("eye")&&HC.eye>=1200){nudgeShow({id:"eye",ic:"👀",t:"Eye break: 20-20-20",s:"You've studied for 20 minutes. Look at something about 20 feet (6 metres) away for 20 seconds and blink a few times.",b:[["Start 20 seconds","eyego"],["Later","eyelater"],["Don't remind me","eyeoff"]],auto:90,autoAct:"eyelater"})}}
function nudgeSleep(){const t=new Date().toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit"});nudgeShow({id:"sleep",ic:"🌙",t:`It's ${t}: time to wind down`,s:"Your brain saves today's learning while you sleep. Finish this part and sleep for 7 to 8 hours.",b:[["OK, wrapping up","ok"],["Don't remind me","sleepoff"]],auto:120})}
function nudgeShow(o){if(document.getElementById("nudge"))return false;const host=document.querySelector("main")||document.body,el=document.createElement("div");el.id="nudge";el.className="nudge";el.dataset.kind=o.id||"";el.setAttribute("role","region");el.setAttribute("aria-label","Health reminder");
  el.innerHTML=`<div class="ndcard"><span class="ndic" aria-hidden="true">${o.ic}</span><div class="ndtx"><b class="ndt">${escH(o.t)}</b><span class="ndsub">${escH(o.s)}</span><div class="ndbtns">${o.b.map(([l,a],i)=>`<button type="button" class="btn small${i?" ghost":""}" data-nd="${a}">${escH(l)}</button>`).join("")}</div></div></div>`;
  host.appendChild(el);liveSay(o.t+". "+o.s);clearTimeout(NDT);if(o.auto)NDT=setTimeout(()=>nudgeAct(o.autoAct||"ok"),o.auto*1000);return true}
function nudgeClose(){clearTimeout(NDT);clearInterval(NDI);const el=document.getElementById("nudge");if(el)el.remove()}
function nudgeAct(a){const off=k=>{HLT[k]=0;store.set("bph_health",HLT);nudgeClose();alertBox("Reminder turned off. You can turn it on again on the Study time & goal page.")};
  if(a==="eyego"){const el=document.getElementById("nudge");if(!el)return;clearTimeout(NDT);let n=20;el.querySelector(".ndt").textContent="Look far away…";el.querySelector(".ndsub").innerHTML=`<span class="ndcount num" aria-hidden="true">20</span> seconds left. Relax your eyes and blink.`;el.querySelector(".ndbtns").innerHTML=`<button type="button" class="btn small ghost" data-nd="eyelater">Stop</button>`;liveSay("Eye break started: 20 seconds.");
    clearInterval(NDI);NDI=setInterval(()=>{n--;const c=el.querySelector(".ndcount");if(c)c.textContent=String(Math.max(0,n));if(n<=0){clearInterval(NDI);HC.eye=0;el.querySelector(".ndt").textContent="Eyes rested ✓";el.querySelector(".ndsub").textContent="+5 XP. Back to study!";el.querySelector(".ndbtns").innerHTML="";liveSay("Eyes rested. Plus 5 XP.");try{xpAdd(5,"")}catch(e){}NDT=setTimeout(nudgeClose,1800)}},1000);return}
  if(a==="eyelater"){HC.eye=900;nudgeClose();return}
  if(a==="eyeoff"){HC.eye=0;off("eye");return}
  if(a==="brkgo"){HC.run=0;HC.eye=0;nudgeClose();go("relax");return}
  if(a==="brklater"){HC.run=2700;nudgeClose();return}
  if(a==="brkoff"){HC.run=0;off("brk");return}
  if(a==="sleepoff"){off("sleep");return}
  nudgeClose()}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(b&&b.dataset.nd)nudgeAct(b.dataset.nd)});

/* ---------- streak freeze: a missed day doesn't break the streak if a freeze is left. Everyone starts with 1, earns 1 for every 7 days in a row, keeps at most 2. ---------- */
var FRZ=store.get("bph_freeze",null);if(!FRZ||typeof FRZ!=="object"||typeof FRZ.n!=="number")FRZ={n:1,used:{},earned:{}};if(!FRZ.used||typeof FRZ.used!=="object")FRZ.used={};if(!FRZ.earned||typeof FRZ.earned!=="object")FRZ.earned={};FRZ.n=Math.max(0,Math.min(2,FRZ.n|0));
function frzSave(){[FRZ.used,FRZ.earned].forEach(o=>{const ks=Object.keys(o).sort();while(ks.length>60)delete o[ks.shift()]});store.set("bph_freeze",FRZ)}
function frzCheck(){try{if(!FRZ.n)return 0;const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-1);const gap=[];
  for(let i=0;i<3;i++){const k=dateKey(d);if(days[k]||FRZ.used[k])break;gap.push(k);d.setDate(d.getDate()-1)}
  if(!gap.length||gap.length>FRZ.n)return 0;const k2=dateKey(d);if(!(days[k2]||FRZ.used[k2]))return 0;
  gap.forEach(k=>{FRZ.used[k]=1});FRZ.n-=gap.length;frzSave();const n=gap.length;
  setTimeout(()=>{try{celebrate({ic:"❄️",t:"Streak saved!",s:(n>1?n+" streak freezes":"A streak freeze")+" covered the day"+(n>1?"s":"")+" you missed."});updateStreak()}catch(e){}},1200);return n}catch(e){return 0}}
function frzEarn(){const n=streak(),k=todayKey();if(n>0&&n%7===0&&!FRZ.earned[k]){FRZ.earned[k]=1;if(FRZ.n<2){FRZ.n++;frzSave();celebrate({ic:"❄️",t:"Streak freeze earned!",s:n+" days in a row. If you miss a day, it keeps your streak safe."})}else frzSave()}}
function frzLine(){return `❄️ Streak freezes: <b>${FRZ.n}</b> of 2. Miss a day and one is used by itself, so your streak stays. You earn one for every 7 days in a row.`}
frzCheck();

/* ---------- Study plus (Dec 2026): Simple notes (the whole chapter in easy words, with diagrams, worked examples, tips),
   diagram-based questions (MCQ + theory), more question types to filter by, and a "how to write it for full marks" line under answers.
   Data: sn-*.js (window.SNX[subject][chapter] = text), diag2.js (more diagrams: window.DIAGX lists + DIAGSVG pictures),
   bq-12.js (more board-pattern questions; row[8] = {fig, k}). ---------- */
const QKL={num:"Numerical",der:"Derivation",rsn:"Give reasons",dif:"Differentiate / compare",def:"Definition / law",gr:"Graph-based",exp:"Experiment / activity",prf:"Proof",rd:"Reading passage",wr:"Writing task",lit:"Literature"};
const TYPE_X=[["mcq","MCQ",1],["ar","Assertion–Reason",1],["sa2","Short answer · 2 marks",0],["sa3","Short answer · 3 marks",0],["sa","Short answer (all)",1],["case","Case-based",1],["la","Long answer",1],["fig","Diagram-based (MCQ + theory)",0]];
const QT_CHIPS=[["all","All types"],["mcq","MCQ"],["ar","Assertion–Reason"],["sa2","2 marks"],["sa3","3 marks"],["la","Long answer"],["case","Case-based"],["fig","Diagram"],["num","Numerical"],["der","Derivation"],["rsn","Give reasons"],["dif","Differences"],["gr","Graphs"],["prf","Proofs"],["rd","Reading"],["wr","Writing"],["lit","Literature"]];
function tMatch(x,t){if(!t||t==="all")return true;if(t==="sa2")return x.t==="sa"&&x.m===2;if(t==="sa3")return x.t==="sa"&&x.m===3;if(t==="fig")return !!x.fig;if(QKL[t])return x.qk===t;return x.t===t}
function bankTypeOpts(s){const pool=bankPool(s);return TYPE_X.concat(Object.entries(QKL).map(([k,l])=>[k,l,0])).map(([k,l,always])=>{const n=pool.filter(x=>tMatch(x,k)).length;return n||always?`<option value="${k}">${l}${n?` (${n})`:""}</option>`:""}).join("")}
function qtChips(qtc,qt){return qtc.length>2?`<div class="tpchips qtchips" role="group" aria-label="Practise by question type">${qtc.map(([k,l,n])=>`<button class="tpc ${k===qt?"on":""}" data-chqt="${k}" aria-pressed="${k===qt}">${l} <b>${n}</b></button>`).join("")}</div>`:""}
/* the line under a theory answer: what the examiner looks for at that many marks */
function ansFrame(x){if(!x||x.o||/class="mk"/.test(x.sol||""))return "";const s=x.s||"",m=+x.m||0;if(!m||!/^(sa|la|case)$/.test(x.t))return "";let t="";
  if(/^eng/.test(s))t=x.t==="la"?"Right format (for a letter, notice, report or article) + clear points in paragraphs + correct grammar, within the word limit.":x.t==="case"?"Answer every part in full sentences. Copy words from the passage only when the question asks for them.":"Answer in 2–3 sentences: the point + one detail from the text that proves it.";
  else if(/^math/.test(s))t=m>=5?"Write what is given and the formula, then every step with its reason; draw the figure if there is one; box the final answer.":x.t==="case"?"Answer each part separately and show the working for each.":m>=3?"Show every step; the last mark is for the correct final answer.":"Write the main step and the final answer.";
  else if(/^(phy|chem|bio)/.test(s))t=x.qk==="num"?"Formula → values put in with units → final answer with the unit.":x.t==="case"?"Answer each part separately; give a reason or formula wherever you can.":m>=5?"Neat labelled diagram + explanation or derivation in steps + the final result or conclusion.":m>=3?"Three clear points, or formula + working + answer with unit; add a diagram if it helps.":"Two clear points, or a definition + formula.";
  return t?`<div class="afr"><b>✍️ For full marks (${m} mark${m>1?"s":""}):</b> ${t}</div>`:""}
/* ---- Simple notes ---- */
function snHas(s){const X=window.SNX&&SNX[s];return !!(X&&X.some(Boolean))}
function snText(s,i){const X=window.SNX&&SNX[s];return (X&&X[i])||""}
function dgName(key){const [s,i]=String(key).split("|"),L=DIAG[s];return L&&L[+i]?L[+i][0]:"diagram"}
function snFig(key,cap){const sv=(window.DIAGSVG||{})[key];if(!sv)return "";const nm=cap||dgName(key);return `<figure class="snfig"><div class="dgfig" role="button" tabindex="0" aria-label="Labelled diagram: ${ncEsc(nm)}. Tap to enlarge">${sv}</div><figcaption>Simplified diagram: ${nm}<span class="fzhint" aria-hidden="true"> · tap to enlarge</span></figcaption></figure>`}
function snRender(txt){let h="",list=0,ex=null;const rec=[],LAB={TIP:"Exam tip",MISTAKE:"Common mistake",REAL:"In real life",REMEMBER:"Remember"};
  const endList=()=>{if(list){h+="</ul>";list=0}},endEx=()=>{if(ex!==null){h+=ex+"</div>";ex=null}},end=()=>{endList();endEx()};
  String(txt||"").split("\n").forEach(r=>{const l=r.trim();if(!l){end();return}
    if(ex!==null&&l.startsWith("=> ")){ex+=`<span class="snstep">${l.slice(3)}</span>`;return}
    if(l.startsWith("- ")){endEx();if(!list){h+="<ul>";list=1}h+=`<li>${l.slice(2)}</li>`;return}
    end();let m;
    if(l.startsWith("## "))h+=`<h3>${l.slice(3)}</h3>`;
    else if(l.startsWith("> "))h+=`<p class="snlead">${l.slice(2)}</p>`;
    else if(l.startsWith("= "))h+=`<div class="snf">${l.slice(2)}</div>`;
    else if((m=l.match(/^(TIP|MISTAKE|REAL|REMEMBER):\s*(.*)$/)))h+=`<div class="snbox ${m[1].toLowerCase()}"><b>${LAB[m[1]]}:</b> ${m[2]}</div>`;
    else if((m=l.match(/^EG:\s*(.*)$/)))ex=`<div class="snbox eg"><b>Worked example:</b> ${m[1]}`;
    else if((m=l.match(/^CHECK:\s*(.*?)\s*\|\|\s*(.*)$/)))h+=`<details class="snbox chk"><summary><b>Check yourself:</b> ${m[1]}</summary><p>${m[2]}</p></details>`;
    else if((m=l.match(/^FIG:\s*([a-z0-9]+\|\d+)\s*(?:\|\s*(.*))?$/)))h+=snFig(m[1],m[2]);
    else if((m=l.match(/^RECAP:\s*(.*)$/)))rec.push(m[1]);
    else h+=`<p>${l}</p>`});
  end();if(rec.length)h+=`<div class="snbox sum"><b>Quick recap</b><ul>${rec.map(x=>`<li>${x}</li>`).join("")}</ul></div>`;return h}
function snToggle(s){if(!snHas(s)||bookKind(s)==="exam")return "";const v=NCST.view==="simple";
  return `<div class="seg snseg" role="group" aria-label="Type of notes" style="margin-top:10px"><button class="${v?"":"on"}" data-nview="short" aria-pressed="${!v}">Short notes</button><button class="${v?"on":""}" data-nview="simple" aria-pressed="${v}">Simple notes${store.get("bph_snseen",0)?"":` <span class="snnew">NEW</span>`}</button></div>${v?`<p class="note" style="margin:6px 0 0">The whole chapter explained in easy words, with diagrams, worked examples, exam tips and common mistakes.</p>`:""}`}
function snCard(c,s,idp,where){const i=+String(c.key).split("~")[1],t=c.old?"":snText(s,i);if(!t)return "";
  return `<article class="ncard sncard" id="${idp}-${c.key}" style="--c:${C(s)}"><header><h2>${c.name}: simple notes</h2><span class="tag sntag">Easy words · full chapter</span></header><div class="sn">${snRender(t)}</div><div class="row" style="margin-top:12px">${ttsOK()?`<button type="button" class="btn ghost small" data-tts="1">🔊 Simple notes suno</button>`:""}${where==="c"?`${ttsOK()?`<button type="button" class="btn ghost small" data-ttsset="1">⚙ Voice</button>`:""}${tszQuick()}<button class="btn ghost small" data-chtab="practice">Practise this chapter</button>`:`<button class="btn ghost small" data-chgo="${s}|${i}|notes">Open chapter page</button>`}${snPrintBtn()}</div>${hingHTML(c,where)}</article>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-nview]");if(!b)return;NCST.view=b.dataset.nview==="simple"?"simple":"short";if(NCST.view==="simple")store.set("bph_snseen",1);saveNC();try{ttsStop()}catch(_){}
  const ch=document.getElementById("chapter"),v=NCST.view,fo=()=>{const x=document.querySelector(`.sec.on [data-nview="${v}"]`);try{x&&x.focus()}catch(_){}};
  if(ch&&ch.classList.contains("on")){setTimeout(fo,40);return}  /* the chapter page draws itself again after any button press */
  try{renderNotes()}catch(err){console.error(err)}fo()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-chqt]");if(!b||!CHS)return;CHS.qt=b.dataset.chqt;CHS.more=0;try{saveCHS()}catch(_){}});
/* ---- tap a diagram (in simple notes or a question) to see it large; scroll or pinch inside ---- */
let FZFROM=null;
function figZoom(f){const sv=f.querySelector("svg");if(!sv)return;let z=document.getElementById("figZoom");
  if(!z){z=document.createElement("div");z.id="figZoom";z.className="figzoom";z.setAttribute("role","dialog");z.setAttribute("aria-modal","true");z.setAttribute("aria-labelledby","fzT");document.body.appendChild(z)}
  const cap=(f.closest("figure")||f).querySelector("figcaption"),t=(cap?cap.textContent.replace(/ · tap to enlarge$/,"").replace(/^Simplified diagram:?\s*/,""):"")||"Diagram";
  z.innerHTML=`<div class="fzbar"><b id="fzT">${ncEsc(t)}</b><button type="button" class="ttsb" data-fzclose="1" aria-label="Close the enlarged diagram">✕</button></div><div class="fzbody" style="--c:${getComputedStyle(f).getPropertyValue("--c")||"var(--hl)"}">${sv.outerHTML}</div><p class="fznote">Scroll sideways or pinch to zoom. Simplified (schematic) diagram.</p>`;
  z.hidden=false;FZFROM=f;document.body.classList.add("hasfz");try{z.querySelector("[data-fzclose]").focus()}catch(_){}}
function figZoomClose(){const z=document.getElementById("figZoom");if(!z||z.hidden)return;z.hidden=true;document.body.classList.remove("hasfz");try{FZFROM&&FZFROM.isConnected&&FZFROM.focus()}catch(_){}FZFROM=null}
document.addEventListener("click",e=>{if(e.target.closest("[data-fzclose]")||e.target.id==="figZoom"){figZoomClose();return}
  const f=e.target.closest(".snfig .dgfig,.qfig");if(f&&!e.target.closest("button,a,#figZoom"))figZoom(f)});
document.addEventListener("keydown",e=>{const z=document.getElementById("figZoom");if(z&&!z.hidden&&e.key==="Escape"){figZoomClose();e.stopPropagation();return}
  if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches(".snfig .dgfig,.qfig")){e.preventDefault();figZoom(e.target)}},true);

/* ---------- Tools (Dec 2026) ----------
   1. Text size (A− / A+): bigger or smaller reading text in notes, questions, answers and tables. Saved on this device only.
   2. Result card: a picture of a test score to share on WhatsApp or save.
   3. Doubt Finder: type a doubt in English or Hinglish; it searches the app's own notes, simple notes, formulas,
      Hinglish explanations and solved questions. It is a search, not AI: it never writes new answers.
   4. Study Buddies: compare progress with friends — share your progress card as a link, add friends' cards, see a leaderboard.
      No server and no chat: a card changes only when its owner sends a new link. Nickname only. */

/* small shared helpers */
function tlSay(t){let el=document.getElementById("tlSay");if(!el){el=document.createElement("p");el.id="tlSay";el.className="vh";el.setAttribute("aria-live","polite");document.body.appendChild(el)}el.textContent="";setTimeout(()=>{el.textContent=t},30)}
async function tlCopy(t){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(t);return true}}catch(e){}
  try{const a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.position="fixed";a.style.top="0";a.style.opacity="0";document.body.appendChild(a);a.select();const ok=document.execCommand("copy");a.remove();return !!ok}catch(e){return false}}
function tlAgo(min){const m=Math.max(0,Math.floor(Date.now()/60000)-min);if(m<60)return "just now";const h=Math.floor(m/60);if(h<24)return h+(h>1?" hours ago":" hour ago");const d=Math.floor(h/24);return d===1?"yesterday":d+" days ago"}

/* ===== 1. Text size ===== */
var TSZ_STEPS=[0.9,1,1.12,1.25,1.4],TSZ_NAMES=["Small","Normal","Big","Bigger","Biggest"];
function tszGet(){const v=+store.get("bph_tsz",1);return Number.isInteger(v)&&v>=0&&v<TSZ_STEPS.length?v:1}
function tszApply(i){const r=document.documentElement;
  if(i===1){delete r.dataset.tsz;r.style.removeProperty("--tsz")}else{r.dataset.tsz=String(i);r.style.setProperty("--tsz",String(TSZ_STEPS[i]))}
  document.querySelectorAll("[data-tszlbl]").forEach(e=>{e.textContent=TSZ_NAMES[i]});
  document.querySelectorAll("[data-tszb]").forEach(b=>{const d=+b.dataset.tszb;b.disabled=d<0?i<=0:i>=TSZ_STEPS.length-1})}
function tszSet(i){i=Math.max(0,Math.min(TSZ_STEPS.length-1,i));store.set("bph_tsz",i);tszApply(i);tlSay("Text size: "+TSZ_NAMES[i])}
try{BK_LOCAL.add("bph_tsz")}catch(e){}
try{tszApply(tszGet())}catch(e){}
function tszTile(n){const v=tszGet();return `<div class="htile tsztile" style="--i:${n||3}" role="group" aria-label="Text size"><span class="hti">${icon("tsz")}</span><span class="htx"><b>Text size</b><small data-tszlbl="1">${TSZ_NAMES[v]}</small></span><span class="tszbtns"><button type="button" class="tszb" data-tszb="-1" aria-label="Smaller text" ${v<=0?"disabled":""}>A−</button><button type="button" class="tszb" data-tszb="1" aria-label="Bigger text" ${v>=TSZ_STEPS.length-1?"disabled":""}>A+</button></span></div>`}
function tszQuick(){const v=tszGet();return `<span class="tszq" role="group" aria-label="Text size"><button type="button" class="tszb" data-tszb="-1" aria-label="Smaller text" ${v<=0?"disabled":""}>A−</button><button type="button" class="tszb" data-tszb="1" aria-label="Bigger text" ${v>=TSZ_STEPS.length-1?"disabled":""}>A+</button></span>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-tszb]");if(!b||b.disabled)return;tszSet(tszGet()+(+b.dataset.tszb>0?1:-1))});

/* ===== 2. Result card (a picture to share) ===== */
function rcFromExam(){if(!EX||!EX.submitted)return null;const sc=exScore();
  return {title:EX.title||"Test",sub:SUBJ[EX.s]?SUBJ[EX.s].name:"",got:sc.got,max:EX.total,pend:sc.pend,at:Date.now(),
    rows:sc.by.map(([sec,g])=>[`Section ${sec.name}${sec.desc?" · "+gsPlain(sec.desc):""}`,g,sec.each*sec.items.length])}}
function rcFromResult(i){const r=resAll()[+i];if(!r)return null;return {title:r.title,sub:"",got:Math.round(r.got*100)/100,max:r.max,pend:r.pend||0,at:r.at,rows:[]}}
function rcExtras(){let st=0,lv=null;try{st=streak()}catch(e){}try{lv=lv9(XP9.t||0)}catch(e){}return {streak:st,level:lv?lv.name:"",nick:(FME&&FME.nick)||""}}
function rcWrap(x,t,maxW,lines){const words=String(t).split(/\s+/).filter(Boolean),out=[];let cur="";
  for(const w of words){const tryL=cur?cur+" "+w:w;if(x.measureText(tryL).width<=maxW||!cur)cur=tryL;else{out.push(cur);cur=w}}if(cur)out.push(cur);
  if(out.length>lines){const keep=out.slice(0,lines);let last=keep[lines-1];while(last.length>1&&x.measureText(last+"…").width>maxW)last=last.slice(0,-1);keep[lines-1]=last.replace(/\s+\S*$/,"")+"…";return keep}return out}
function rcRound(x,X,Y,W,H,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()}
function rcLogo(){return new Promise(res=>{try{const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">${LOGOMARK.split("@@").join("rc")}</svg>`,img=new Image();
  const t=setTimeout(()=>res(null),1500);img.onload=()=>{clearTimeout(t);res(img)};img.onerror=()=>{clearTimeout(t);res(null)};img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)}catch(e){res(null)}})}
async function rcFonts(){try{await Promise.race([Promise.all(["700 60px 'Space Grotesk'","700 30px Figtree","600 30px Figtree","500 28px Figtree"].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,1200))])}catch(e){}}
async function rcDraw(D,noLogo){const W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d");
  await rcFonts();const DF2="'Space Grotesk','Bricolage Grotesque','Segoe UI',system-ui,sans-serif",BF="Figtree,'Segoe UI',system-ui,sans-serif";
  x.fillStyle="#04060F";x.fillRect(0,0,W,H);
  let g=x.createRadialGradient(170,140,0,170,140,760);g.addColorStop(0,"rgba(34,225,255,.30)");g.addColorStop(1,"rgba(34,225,255,0)");x.fillStyle=g;x.fillRect(0,0,W,H);
  g=x.createRadialGradient(930,1220,0,930,1220,820);g.addColorStop(0,"rgba(168,85,247,.32)");g.addColorStop(1,"rgba(168,85,247,0)");x.fillStyle=g;x.fillRect(0,0,W,H);
  rcRound(x,56,56,W-112,H-112,44);x.fillStyle="rgba(255,255,255,.045)";x.fill();x.lineWidth=2;x.strokeStyle="rgba(255,255,255,.12)";x.stroke();
  const logo=noLogo?null:await rcLogo();if(logo)x.drawImage(logo,108,104,92,92);
  const tx=logo?222:108;x.textBaseline="alphabetic";x.fillStyle="#FFFFFF";x.font=`700 40px ${DF2}`;x.fillText("Class 9–12 Study Hub",tx,146);
  x.fillStyle="rgba(255,255,255,.62)";x.font=`500 27px ${BF}`;x.fillText("My test result · "+new Date(D.at||Date.now()).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}),tx,186);
  x.fillStyle="#22E1FF";x.font=`700 26px ${BF}`;x.fillText((D.sub||"Test").toUpperCase(),108,292);
  x.fillStyle="#FFFFFF";x.font=`700 54px ${DF2}`;const tl=rcWrap(x,D.title||"Test",W-216,2);tl.forEach((l,i)=>x.fillText(l,108,356+i*64));
  const rows0=(D.rows||[]).filter(r=>r&&r.length>=3),pct=D.max>0?Math.max(0,Math.min(100,Math.round(D.got*100/D.max))):0,cx=W/2,R=rows0.length?150:185,cy=(tl.length>1?468:410)+R+17;
  x.lineCap="round";x.lineWidth=34;x.strokeStyle="rgba(255,255,255,.09)";x.beginPath();x.arc(cx,cy,R,0,Math.PI*2);x.stroke();
  if(pct>0){g=x.createLinearGradient(cx-R,cy-R,cx+R,cy+R);g.addColorStop(0,"#22E1FF");g.addColorStop(1,"#A855F7");x.strokeStyle=g;x.beginPath();x.arc(cx,cy,R,-Math.PI/2,-Math.PI/2+Math.PI*2*pct/100);x.stroke()}
  x.textAlign="center";x.fillStyle="#FFFFFF";x.font=`700 ${R>160?112:96}px ${DF2}`;x.fillText(pct+"%",cx,cy+(R>160?22:18));
  x.fillStyle="rgba(255,255,255,.75)";x.font=`600 ${R>160?34:30}px ${BF}`;x.fillText(`${D.got} / ${D.max} marks`,cx,cy+(R>160?80:68));
  const word=pct>=90?"Outstanding!":pct>=75?"Great work!":pct>=50?"Good going!":"Practice makes it better!";
  x.fillStyle="#22E1FF";x.font=`700 34px ${DF2}`;x.fillText(word,cx,cy+R+72);
  let y=cy+R+118;x.textAlign="left";
  if(D.pend){x.fillStyle="rgba(255,255,255,.6)";x.font=`500 26px ${BF}`;x.textAlign="center";x.fillText(`Score so far · ${D.pend} written answer${D.pend>1?"s":""} still to self-mark`,cx,y);x.textAlign="left";y+=48}
  const fit=Math.max(0,Math.floor((1110-(y+6))/52)+1);let rows=rows0.slice(0,Math.min(5,fit)),extra=0;if(rows0.length>rows.length&&rows.length){rows=rows.slice(0,-1);extra=rows0.length-rows.length}
  if(rows.length){y+=6;rows.forEach(([n,a,b])=>{rcRound(x,108,y-33,W-216,46,13);x.fillStyle="rgba(255,255,255,.06)";x.fill();x.fillStyle="rgba(255,255,255,.85)";x.font=`600 25px ${BF}`;
    const nm=rcWrap(x,n,W-460,1)[0];x.fillText(nm,132,y);x.textAlign="right";x.fillStyle="#FFFFFF";x.font=`700 27px ${DF2}`;x.fillText(`${a} / ${b}`,W-132,y);x.textAlign="left";y+=52});
    if(extra){x.fillStyle="rgba(255,255,255,.6)";x.font=`500 24px ${BF}`;x.textAlign="center";x.fillText(`+ ${extra} more section${extra>1?"s":""} in the app`,cx,y-4);x.textAlign="left"}}
  const ex=rcExtras(),chips=[];if(ex.streak>0)chips.push(`${ex.streak}-day streak`);if(ex.level)chips.push("Level: "+ex.level);if(ex.nick)chips.push("by "+ex.nick);
  if(chips.length){x.font=`700 26px ${BF}`;let widths=chips.map(c=>x.measureText(c).width+44);while(chips.length>1&&widths.reduce((a,b)=>a+b,0)+(chips.length-1)*16>W-216){chips.pop();widths.pop()}
    const tot=widths.reduce((a,b)=>a+b,0)+(chips.length-1)*16;let cxp=Math.max(108,(W-tot)/2);const cyp=1172;
    chips.forEach((c,i)=>{rcRound(x,cxp,cyp-36,widths[i],52,26);x.fillStyle="rgba(168,85,247,.18)";x.fill();x.strokeStyle="rgba(168,85,247,.55)";x.lineWidth=2;x.stroke();x.fillStyle="#FFFFFF";x.fillText(c,cxp+22,cyp);cxp+=widths[i]+16})}
  x.fillStyle="rgba(255,255,255,.55)";x.font=`500 26px ${BF}`;x.textAlign="center";x.fillText("Practise free: class12-prep-hub.vercel.app",cx,H-108);x.textAlign="left";
  return cv}
function rcBlob(cv){return new Promise((res,rej)=>{try{cv.toBlob(b=>b?res(b):rej(new Error("no image")),"image/png")}catch(e){rej(e)}})}
var RC={from:null,url:null,blob:null};
function rcClose(){const ov=document.getElementById("rcModal");if(ov)ov.remove();document.body.classList.remove("rcopen");if(RC.url){try{URL.revokeObjectURL(RC.url)}catch(e){}RC.url=null}RC.blob=null;try{RC.from&&RC.from.isConnected&&RC.from.focus()}catch(e){}}
async function rcOpen(D,from){if(!D)return;rcClose();RC.from=from||document.activeElement;
  const ov=document.createElement("div");ov.id="rcModal";ov.className="rcmodal";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-labelledby","rcTitle");
  ov.innerHTML=`<div class="rcbox"><div class="rchead"><h2 id="rcTitle">Your result card</h2><button type="button" class="gsx" data-rcclose="1" aria-label="Close">✕</button></div><div class="rcimg"><p class="note">Making your card…</p></div><div class="row rcbtns"></div><p class="note rcnote">Share it only with people you know. The card shows your score, streak and level, never your name or account.</p></div>`;
  document.body.appendChild(ov);document.body.classList.add("rcopen");try{ov.querySelector("[data-rcclose]").focus()}catch(e){}
  const pct=D.max>0?Math.max(0,Math.min(100,Math.round(D.got*100/D.max))):0,alt=`Result card: ${D.title}, ${D.got} out of ${D.max} marks, ${pct} percent.`;
  let blob=null;try{blob=await rcBlob(await rcDraw(D))}catch(e){try{blob=await rcBlob(await rcDraw(D,1))}catch(e2){blob=null}}
  if(!document.body.contains(ov))return;
  if(!blob){ov.querySelector(".rcimg").innerHTML=`<p class="note">Sorry, this browser could not make the picture.</p>`;return}
  RC.blob=blob;RC.url=URL.createObjectURL(blob);const file=new File([blob],"study-hub-result.png",{type:"image/png"});
  let share=false;try{share=!!(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]}))}catch(e){}
  ov.querySelector(".rcimg").innerHTML=`<img src="${RC.url}" alt="${escH(alt)}" width="1080" height="1350">`;
  ov.querySelector(".rcbtns").innerHTML=`${share?`<button type="button" class="btn" data-rcshare="1">📤 Share (WhatsApp…)</button>`:""}<a class="btn ${share?"ghost":""}" href="${RC.url}" download="study-hub-result.png" data-rcsave="1">⬇ Save image</a><button type="button" class="btn ghost" data-rcclose="1">Close</button>`;
  tlSay("Your result card is ready")}
document.addEventListener("click",async e=>{const b=e.target.closest("[data-rcex],[data-rcres],[data-rcclose],[data-rcshare]");if(!b)return;
  if(b.dataset.rcex){rcOpen(rcFromExam(),b);return}
  if(b.dataset.rcres!=null){rcOpen(rcFromResult(b.dataset.rcres),b);return}
  if(b.dataset.rcclose){rcClose();return}
  if(b.dataset.rcshare&&RC.blob){const file=new File([RC.blob],"study-hub-result.png",{type:"image/png"});try{await navigator.share({files:[file],title:"My test result",text:"My test result on Class 9–12 Study Hub"})}catch(err){}}});
document.addEventListener("keydown",e=>{const ov=document.getElementById("rcModal");if(!ov)return;if(e.key==="Escape"){e.preventDefault();rcClose();return}
  if(e.key==="Tab"){const f=[...ov.querySelectorAll("button,a[href]")].filter(el=>!el.disabled&&el.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
document.addEventListener("click",e=>{const ov=document.getElementById("rcModal");if(ov&&e.target===ov)rcClose()});

/* ===== 3. Doubt Finder (search over the app's own content; not AI) ===== */
var DF={idx:null,q:"",s:"all",open:{},saved:"",busy:false};
var DF_STOP=new Set(("a an the is are was were be been being am of to in on at by for from with as and or not no yes it its this that these those there here what which who whom whose why how when where does do did done doing can could should would will shall may might must has have had i me my we our you your he she they them their his her than then so such into out up down over about also very just only more most less any some all each every both other same too give explain define write find tell describe please plz pls sir mam difference differences between differentiate distinguish compare comparison versus vs example examples meaning means important "+
  "kya kia hai ha hain he hota hoti hote hua hue hui kaise kaisa kaisi kese kyu kyun kyon kyo kiu ka ki ke ko se mein mai main ma aur ya nahi nhi na toh kab kaun kon kis kisi kuch batao bataiye bata btao samjhao samjha samjhaye samajh samjh mujhe muje mujko hum tum aap matlab yeh ye woh wo vo isme usme iska uska inka unka kar karo kare karte karta karti krte krta jata jati jate raha rahi rahe tha thi sakta sakte sakti chahiye wala wali wale liye lie bhi hi par pe hota hai").split(/\s+/));
var DF_SYN={chumbak:"magnet",chumbakiya:"magnetic",prakash:"light",urja:"energy",bijli:"electricity",vidyut:"electric",dhara:"current",pratirodh:"resistance",gati:"motion",vegh:"velocity",tvaran:"acceleration",dabav:"pressure",taap:"heat",tapman:"temperature",parmanu:"atom",anu:"molecule",koshika:"cell",paudha:"plant",paudhe:"plant",beej:"seed",rakt:"blood",khoon:"blood",jeen:"gene"};
function dfStem(w){if(w.length<=3)return w;if(w.endsWith("ies")&&w.length>4)return w.slice(0,-3)+"y";if(/(ss|us|is|ous)$/.test(w))return w;if(/(xes|ches|shes|sses|oes)$/.test(w))return w.slice(0,-2);if(w.endsWith("s"))return w.slice(0,-1);return w}
function dfToks(t){const out=[];String(dfDeva(t||"")).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/'s\b/g,"").replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").split(" ").forEach(w=>{if(!w||DF_STOP.has(w))return;if(w.length<2&&!/[0-9]/.test(w))return;w=DF_SYN[w]||w;w.split(" ").forEach(v=>out.push(dfStem(v)))});return out}
function dfSnLines(txt){const out=[];let h="",eg=null;const push=o=>{if(o&&o.t)out.push(o)};
  String(txt||"").split("\n").forEach(r=>{const l=r.trim();if(!l){push(eg);eg=null;return}
    if(eg&&l.startsWith("=> ")){eg.t+=" "+gsPlain(l.slice(3));return}push(eg);eg=null;let m;
    if(l.startsWith("## ")){h=gsPlain(l.slice(3)).replace(/^\d+\.\s*/,"");return}
    if(/^FIG:/.test(l))return;
    if((m=l.match(/^EG:\s*(.*)$/))){eg={t:"Worked example: "+gsPlain(m[1]),h};return}
    if((m=l.match(/^CHECK:\s*(.*?)\s*\|\|\s*(.*)$/))){push({t:gsPlain(m[1])+" — "+gsPlain(m[2]),h});return}
    if((m=l.match(/^(TIP|MISTAKE|REAL|REMEMBER):\s*(.*)$/))){push({t:({TIP:"Exam tip: ",MISTAKE:"Common mistake: ",REAL:"In real life: ",REMEMBER:"Remember: "})[m[1]]+gsPlain(m[2]),h});return}
    if((m=l.match(/^RECAP:\s*(.*)$/))){push({t:"Recap: "+gsPlain(m[1]),h:h||"Quick recap"});return}
    push({t:gsPlain(l.replace(/^(- |> |= )/,"")),h})});push(eg);return out}
function dfBuild(){const docs=[],post=new Map(),subs=gsSubs();let tot=0;
  const add=(o,text)=>{const toks=dfToks(text);if(!toks.length)return;const id=docs.length;o.n=toks.length;tot+=toks.length;docs.push(o);const tf=new Map();toks.forEach(w=>tf.set(w,(tf.get(w)||0)+1));tf.forEach((c,w)=>{let p=post.get(w);if(!p){p=[];post.set(w,p)}p.push(id,c)})};
  subs.forEach(s=>{const chs=CHAP[s]||[];
    chs.forEach((c,g)=>{add({k:"chap",t:c,s,g},c);let tl=[];try{tl=chTopics(s,g)||[]}catch(e){}tl.forEach(tp=>{const t=gsPlain(tp);if(t)add({k:"topic",t,s,g},t)})});
    try{ncChapters(s,"new").forEach(c=>{const g=+String(c.key).split("~")[1];if(!(g>=0))return;parseNotes(c.e.notes,"new").forEach(x=>{const h=gsPlain(x.h);(x.pts||[]).forEach(p=>{const t=gsPlain(p);if(t&&t.length>8)add({k:"note",t,h,s,g},t+" "+h)})})})}catch(e){}
    try{((window.SNX&&SNX[s])||[]).forEach((txt,g)=>{if(!txt)return;dfSnLines(txt).forEach(o=>{if(o.t.length>8)add({k:"sn",t:o.t,h:o.h,s,g},o.t+" "+o.h)})})}catch(e){}
    try{fsData(s).forEach(c=>{const g=chs.indexOf(c[0]);if(g<0)return;(c[1]||[]).forEach(r=>{const t=gsPlain(r[0]),f=gsPlain(r[1]);if(t)add({k:"formula",t,fh:r[1],f,s,g},t+" "+t+" "+f)})})}catch(e){}
    try{((window.HING&&HING[s])||[]).forEach((txt,g)=>{if(!txt)return;gsPlain(txt).replace(/([.!?।])\s+/g,"$1\n").split("\n").forEach(sen=>{sen=sen.trim();if(sen.length>24)add({k:"hing",t:sen,s,g},sen)})})}catch(e){}});
  BANK.forEach(x=>{if(!subs.includes(x.s)||!x.q)return;const q=gsPlain(x.q),sol=gsPlain(x.sol||"").slice(0,700),opt=x.o&&x.o[x.a]!=null?gsPlain(x.o[x.a]):"";add({k:"q",t:q,id:x.id,s:x.s,g:x.ch},q+" "+q+" "+opt+" "+sol)});
  return {docs,post,avg:tot/Math.max(1,docs.length),subs:subs.join(",")}}
var DFW={note:1.12,sn:1.15,formula:1.05,q:1,hing:.9,topic:1,chap:1};
function dfSearch(q,sf){const I=DF.idx;if(!I)return {main:[],chaps:[],terms:[]};const terms=[...new Set(dfToks(q))].slice(0,14);if(!terms.length)return {main:[],chaps:[],terms};
  const N=I.docs.length,k1=1.2,b=.6,score=new Map(),hit=new Map();let known=0;
  const miss=terms.filter(w=>!I.post.has(w));terms.forEach(w=>{const p=I.post.get(w);if(!p)return;known++;const df=p.length/2,idf=Math.log(1+(N-df+.5)/(df+.5));
    for(let j=0;j<p.length;j+=2){const id=p[j],d=I.docs[id];if(sf&&sf!=="all"&&d.s!==sf)continue;const tf=p[j+1];score.set(id,(score.get(id)||0)+idf*tf*(k1+1)/(tf+k1*(1-b+b*d.n/I.avg)));hit.set(id,(hit.get(id)||0)+1)}});
  if(!known)return {main:[],chaps:[],terms,miss};
  const isCh=d=>d.k==="chap"||d.k==="topic";
  let list=[];score.forEach((sc,id)=>{const d=I.docs[id],cov=hit.get(id)/known;list.push([sc*Math.pow(cov,1.6)*(DFW[d.k]||1),id])});list.sort((a,b)=>b[0]-a[0]);
  list=list.slice(0,300).map(([v,id])=>{const d=I.docs[id],dt=dfToks(d.t);if(terms.length>1){let bi=0;for(let i=0;i+1<terms.length;i++){for(let j=0;j+1<dt.length;j++)if(dt[j]===terms[i]&&dt[j+1]===terms[i+1]){bi++;break}}if(bi)v*=1+Math.min(.6,.25*bi)}if(dt.length&&terms.includes(dt[0]))v*=1.15;return [v,id]});
  list.sort((a,b)=>b[0]-a[0]);const firstOf=f=>{const x=list.find(([,id])=>f(I.docs[id]));return x?x[0]:0},topM=firstOf(d=>!isCh(d)),topC=firstOf(isCh),main=[],chaps=[],per={},seenCh=new Set(),seenT=new Set();let best=0;
  for(const [v,id] of list){const d=I.docs[id];
    if(isCh(d)){if(v<topC*.45||chaps.length>=4)continue;const key=d.s+"|"+d.g+"|"+d.k+"|"+d.t;if(!seenCh.has(key)){seenCh.add(key);chaps.push(d)}continue}
    if(main.length>=10||v<topM*.3)continue;const tk=d.t.toLowerCase().slice(0,90);if(seenT.has(tk))continue;const gk=d.k+"|"+d.s+"|"+d.g+"|"+(d.h||"");if((per[gk]||0)>=2)continue;per[gk]=(per[gk]||0)+1;seenT.add(tk);main.push(d);best=Math.max(best,hit.get(id)||0)}
  return {main,chaps,terms,miss,all:best>=terms.length}}
function dfRe(q){const words=new Set();dfToks(q).forEach(w=>{if(w.length>=3)words.add(w)});String(q||"").toLowerCase().replace(/[^a-z0-9 ]+/g," ").split(" ").forEach(w=>{if(w.length>=3&&!DF_STOP.has(w))words.add(w)});
  const list=[...words].sort((a,b)=>b.length-a.length).map(gsRe);if(!list.length)return null;try{return new RegExp("\\b("+list.join("|")+")[a-z]*","gi")}catch(e){return null}}
function dfMark(t,re){const h=escH(t);if(!re)return h;return h.split(/(&[a-z#0-9]+;)/i).map(p=>/^&[a-z#0-9]+;$/i.test(p)?p:p.replace(re,"<mark>$&</mark>")).join("")}
function dfCut(t,re,n){if(t.length<=n)return t;let i=0;if(re){re.lastIndex=0;const m=re.exec(t);if(m)i=m.index;re.lastIndex=0}const a=Math.max(0,Math.min(i-40,t.length-n));return (a?"…":"")+t.slice(a,a+n).trim()+(a+n<t.length?"…":"")}
function dfExamples(){const out=[],subs=gsSubs();subs.forEach((s,i)=>{if(out.length>=4)return;try{const g=nextCh(s),tl=chTopics(s,g)||[],tp=gsPlain(tl[0]||(CHAP[s]||[])[g]||"");if(tp)out.push(i%2?`Explain ${tp}`:`${tp} kya hai?`)}catch(e){}});return out}
function dfIntro(){const ex=dfExamples(),open=(doubts||[]).filter(x=>x&&!x.ok).slice(0,4);
  return `${ex.length?`<div class="card"><h2>Try asking</h2><div class="gstags">${ex.map(t=>`<button type="button" class="gstag" data-dfq="${escH(t)}">${escH(t)}</button>`).join("")}</div></div>`:""}
  ${open.length?`<div class="card"><h2>My doubts</h2><ul class="dfmy">${open.map(x=>`<li><span>${escH(x.t)}</span><button type="button" class="mini" data-dfq="${escH(x.t)}">Find answer</button></li>`).join("")}</ul><button type="button" class="linkbtn" data-go="saved">See all my doubts</button></div>`:""}
  <div class="card dfhow"><h2>How it works</h2><ul><li>Type a doubt in your own words, in English, Hinglish or Hindi.${dfvAPI()?" Or tap 🎤 and speak it.":""}</li><li>It looks through the notes, simple notes, formulas, Hinglish explanations and solved questions of your subjects.</li><li>It shows the closest matches, each with a button to open the full chapter. It does not make up answers: if nothing fits, save the doubt and ask your teacher.</li>${dfvAPI()?`<li>Voice: your browser's speech service turns your voice into text (in Chrome that is Google's service, so voice needs internet). The app keeps only the text, on your device.</li>`:""}</ul></div>`}
function dfItem(d,re){const S=SUBJ[d.s],ch=(CHAP[d.s]||[])[d.g]||"",nc=d.k==="q"&&String(d.id).startsWith("nc~");
  const tag={note:"Short notes",sn:"Simple notes",formula:"Formula",q:nc?"NCERT question":"Solved question",hing:"Hinglish"}[d.k]||"Notes",ctx=escH([d.h,ch,S&&S.name].filter(Boolean).join(" · "));let body="",btn="";
  if(d.k==="q"){const x=BANK.find(y=>y.id===d.id),o=!!DF.open[d.id];body=`<p class="dfp">${dfMark(dfCut(d.t,re,240),re)}</p>`;
    if(o&&x)body+=`<div class="dfans">${x.o?`<ol class="gsopts" type="A">${x.o.map((op,j)=>`<li class="${j===x.a?"ok":""}">${op}</li>`).join("")}</ol>`:""}<div class="ans">${x.o?`<b>Answer: ${String.fromCharCode(65+x.a)}.</b> `:"<b>Solution:</b> "}${x.sol||""}</div></div>`;
    btn=`<button type="button" class="btn small" data-dfans="${escH(d.id)}" aria-expanded="${o}">${o?"Hide answer":"Show answer"}</button><button type="button" class="btn ghost small" data-chgo="${d.s}|${d.g}|practice">Practise this chapter</button>`}
  else if(d.k==="formula"){body=`<p class="dfp"><b>${dfMark(d.t,re)}</b></p><div class="dff">${d.fh}</div>`;btn=`<button type="button" class="btn ghost small" data-chgo="${d.s}|${d.g}|formulas">Open formulas</button>`}
  else{body=`<p class="dfp">${dfMark(dfCut(d.t,re,280),re)}</p>`;btn=`<button type="button" class="btn ghost small" data-chgo="${d.s}|${d.g}|notes" data-dfview="${d.k==="sn"?"simple":"short"}"${d.k==="hing"?` data-dfhing="${d.s}~${d.g}"`:""}>${d.k==="sn"?"Open simple notes":d.k==="hing"?"Open Hinglish explanation":"Open notes"}</button>`}
  return `<li class="dfi" style="--c:${C(d.s)}"><div class="dfh"><span class="tag dft">${tag}</span><small>${ctx}</small></div>${body}<div class="row dfb">${btn}</div></li>`}
function dfResults(){const q=DF.q,R=dfSearch(q,DF.s),re=dfRe(q),saved=DF.saved===q;
  const more=`<div class="card dfmore"><p style="margin-top:0">${R.main.length?"Not what you needed?":"No close match in the app's notes and questions."} Try other words, like the chapter name or the main term, or save it to <b>My doubts</b> and ask a teacher or friend.</p><div class="row"><button type="button" class="btn small" data-dfsave="1" ${saved?"disabled":""}>${saved?"Saved to My doubts ✓":"Save to My doubts"}</button><button type="button" class="btn ghost small" data-go="saved">Open My doubts</button></div></div>`;
  if(!R.main.length&&!R.chaps.length)return {n:0,h:`<div class="card dfnone"><h2>Nothing close found</h2><p class="note" style="margin-top:0">The search looked for: ${R.terms.length?R.terms.map(t=>`<b>${escH(t)}</b>`).join(", "):"(no useful words, try a longer doubt)"}.${DF.s!=="all"?` Only in ${escH(SUBJ[DF.s].name)}: <button type="button" class="linkbtn" data-dfs="all">search all subjects</button>.`:""}</p></div>`+more};
  const weak=R.miss&&R.miss.length?`<p class="dfweak">Not found anywhere in your subjects: ${R.miss.map(w=>`<b>${escH(w)}</b>`).join(", ")}. ${R.miss.length*2>=R.terms.length?"These results match only your other words, so they may not answer your doubt.":"The results below match your other words."}</p>`:R.terms.length>1&&!R.all&&R.main.length?`<p class="dfweak">No single result has all your key words (${R.terms.map(w=>`<b>${escH(w)}</b>`).join(", ")}), so these are only the closest matches. They may not answer your doubt.</p>`:"";
  return {n:R.main.length,h:`<p class="note dfsum">Closest matches in the app for <b>“${escH(q)}”</b>. Read them, then open the chapter for the full idea.</p>${weak}
  ${R.chaps.length?`<div class="dfchips"><span class="note">Open:</span>${R.chaps.map(d=>`<button type="button" class="chip2" style="--c:${C(d.s)}" data-chgo="${d.s}|${d.g}|${d.k==="topic"?"topics":"overview"}">${escH(d.k==="topic"?d.t+" · "+((CHAP[d.s]||[])[d.g]||""):d.t)}</button>`).join("")}</div>`:""}
  ${R.main.length?`<ol class="dflist">${R.main.map(d=>dfItem(d,re)).join("")}</ol>`:""}${more}`}}
function dfShow(){const res=document.getElementById("dfRes");if(!res)return;const say=document.getElementById("dfSay");
  if(!DF.q){res.innerHTML=dfIntro();if(say)say.textContent="";return}
  const subs=gsSubs().join(",");if(!DF.idx||DF.idx.subs!==subs){if(DF.busy)return;DF.busy=true;res.innerHTML=`<div class="card"><p class="note" style="margin:0">Getting the search ready…</p></div>`;
    setTimeout(()=>{try{DF.idx=dfBuild()}catch(e){console.error(e);DF.idx={docs:[],post:new Map(),avg:1,subs}}DF.busy=false;dfShow()},30);return}
  const r=dfResults();res.innerHTML=r.h;if(say)say.textContent=r.n?`${r.n} matches found`:"No close match found"}
function renderDoubt(){const box=document.getElementById("dfBox");if(!box)return;const subs=gsSubs();if(DF.s!=="all"&&!subs.includes(DF.s))DF.s="all";
  box.innerHTML=`<div class="card dfask"><form id="dfForm" class="dfform" autocomplete="off"><label for="dfIn"><b>Your doubt</b> <small class="note">English, Hinglish or <span lang="hi">हिंदी</span></small></label><textarea id="dfIn" rows="2" maxlength="300" placeholder="e.g. Ohm ka law kya hai? · Why is DNA a double helix? · प्रकाश संश्लेषण क्या है?">${escH(DF.q)}</textarea>${dfvUI()}
  <div class="dfsubs" role="group" aria-label="Search in">${[["all","All subjects"],...subs.map(s=>[s,SUBJ[s].name])].map(([k,l])=>`<button type="button" class="gsc" data-dfs="${k}" aria-pressed="${DF.s===k}">${escH(l)}</button>`).join("")}</div>
  <div class="row"><button type="submit" class="btn">🔎 Find answer</button><span class="note dfnot">Searches this app's own notes and solved questions. Not AI: it does not write new answers.</span></div></form><p class="vh" id="dfSay" aria-live="polite"></p></div><div id="dfRes" class="stack"></div>`;
  dfShow()}
function dfRun(q){DF.q=String(q||"").replace(/\s+/g," ").trim().slice(0,300);DF.open={};const sec=document.getElementById("doubt");if(sec&&sec.classList.contains("on")){const i=document.getElementById("dfIn");if(i)i.value=DF.q;dfShow()}else go("doubt")}
document.addEventListener("submit",e=>{if(!e.target||e.target.id!=="dfForm")return;e.preventDefault();const i=document.getElementById("dfIn");dfRun(i?i.value:"")});
document.addEventListener("keydown",e=>{if(e.target&&e.target.id==="dfIn"&&e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();const f=document.getElementById("dfForm");if(f){if(f.requestSubmit)f.requestSubmit();else dfRun(e.target.value)}}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-chgo][data-dfview]");if(!b)return;try{NCST.view=b.dataset.dfview==="simple"?"simple":"short";saveNC()}catch(err){}if(b.dataset.dfhing){try{HOPEN[b.dataset.dfhing]=true}catch(err){}}},true);
document.addEventListener("click",e=>{const b=e.target.closest("[data-dfq],[data-dfs],[data-dfans],[data-dfsave]");if(!b)return;const d=b.dataset;
  if(d.dfq!=null){if(b.closest("#gs"))try{gsClose()}catch(err){}dfRun(d.dfq);return}
  if(d.dfs){DF.s=d.dfs;document.querySelectorAll("[data-dfs]").forEach(x=>{if(x.classList.contains("gsc"))x.setAttribute("aria-pressed",String(x.dataset.dfs===DF.s))});dfShow();return}
  if(d.dfans){DF.open[d.dfans]=!DF.open[d.dfans];const li=b.closest(".dfi"),doc=DF.idx&&DF.idx.docs.find(x=>x.k==="q"&&x.id===d.dfans);if(li&&doc){li.outerHTML=dfItem(doc,dfRe(DF.q));const nb=document.querySelector(`[data-dfans="${CSS.escape(d.dfans)}"]`);try{nb&&nb.focus()}catch(err){}}return}
  if(d.dfsave&&DF.q){if(!doubts.some(x=>x&&x.t===DF.q)){doubts.unshift({t:DF.q,at:Date.now(),ok:false});store.set("bph_doubts",doubts)}DF.saved=DF.q;b.disabled=true;b.textContent="Saved to My doubts ✓";tlSay("Saved to My doubts")}});

/* ===== 4. Study Buddies (compare progress with friends through share links; no server, no chat) ===== */
var FRK="bph_friends",FRMEK="bph_frme",FRL=store.get(FRK,[]),FME=store.get(FRMEK,{}),FRP=null,FRT="w",FRDEL=null,FRMSG="";
if(!Array.isArray(FRL))FRL=[];if(!FME||typeof FME!=="object"||Array.isArray(FME))FME={};
function frRandId(){try{const a=new Uint8Array(8);crypto.getRandomValues(a);return [...a].map(v=>(v%36).toString(36)).join("")+"0a".slice(0,2)}catch(e){return (Math.random().toString(36).slice(2,12)+"00000000").slice(0,10)}}
function frNick(v){return String(v==null?"":v).replace(/[\u0000-\u001f\u007f-\u009f<>"'`\\{}]/g,"").replace(/\s+/g," ").trim().slice(0,20)}
function frWeekMin(){let t=0;const d=new Date();for(let i=0;i<7;i++){try{t+=timeOn(dateKey(d))}catch(e){}d.setDate(d.getDate()-1)}return Math.round(t/60)}
function frMine(){const [q,a]=attTot();let b=0;try{b=badgeList().filter(x=>x[2]).length}catch(e){}let s=0;try{s=streak()}catch(e){}
  return {v:1,id:FME.fid||"",n:FME.nick||"",c:String(CLS||""),x:Math.max(0,Math.round(+XP9.t||0)),s,w:frWeekMin(),q,a,b,d:Math.floor(Date.now()/60000)}}
function b64uEnc(str){const bytes=new TextEncoder().encode(str);let bin="";bytes.forEach(v=>{bin+=String.fromCharCode(v)});return btoa(bin).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function b64uDec(s){s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";const bin=atob(s),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return new TextDecoder().decode(bytes)}
function frHash(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(36)}
function frEncode(c){const j=JSON.stringify(c);return b64uEnc(j)+"."+frHash(j)}
function frClean(o){if(!o||typeof o!=="object"||o.v!==1)return null;const num=(v,max)=>{v=Math.round(+v);return Number.isFinite(v)?Math.max(0,Math.min(max,v)):0};
  const id=String(o.id||"");if(!/^[a-z0-9]{8,16}$/.test(id))return null;const n=frNick(o.n);if(n.length<2)return null;
  const now=Math.floor(Date.now()/60000),d=Math.round(+o.d);if(!Number.isFinite(d)||d<29000000||d>now+1440)return null;
  return {v:1,id,n,c:["9","10","11","12"].includes(String(o.c))?String(o.c):"",x:num(o.x,1e7),s:num(o.s,3650),w:num(o.w,10080),q:num(o.q,1e7),a:num(o.a,100),b:num(o.b,500),d}}
function frDecode(code){try{code=String(code||"").trim();const m=code.match(/friend=([A-Za-z0-9_\-]+\.[a-z0-9]+)/);if(m)code=m[1];if(code.length>1500||!/^[A-Za-z0-9_\-]+\.[a-z0-9]+$/.test(code))return null;
  const k=code.lastIndexOf("."),j=b64uDec(code.slice(0,k));if(frHash(j)!==code.slice(k+1))return null;return frClean(JSON.parse(j))}catch(e){return null}}
function frBase(){try{if(/^https?:$/.test(location.protocol)&&!/claudeusercontent|claude\.ai|localhost|127\.0\.0\.1|\[::1\]/.test(location.host))return location.origin+location.pathname}catch(e){}return "https://class12-prep-hub.vercel.app/"}
function frLink(){if(!FME.fid){FME.fid=frRandId();store.set(FRMEK,FME)}return frBase()+"#friend="+frEncode(frMine())}
function frText(){return `Be my Study Buddy on Class 9–12 Study Hub! Add my card and let's see who studies more this week. I'm "${FME.nick}". Open this link:`}
function frLevel(c){try{if(c.c==="9"){let i=0;LV9.forEach((l,k)=>{if(c.x>=l[0])i=k});return LV9[i][2]+" "+LV9[i][1]}const L=lvX(c.x);return L.ic+" "+L.name}catch(e){return ""}}
function frCatch(h){const m=String(h||"").match(/^#?friend=([A-Za-z0-9_\-]+\.[a-z0-9]+)/);if(!m)return false;FRP=frDecode(m[1])||{bad:1};try{sessionStorage.setItem("bph_frpend",m[1])}catch(e){}return true}
function frDone(){FRP=null;try{sessionStorage.removeItem("bph_frpend")}catch(e){}}
try{if(frCatch(location.hash))history.replaceState(null,"",location.pathname+location.search+"#friends");else{const p=sessionStorage.getItem("bph_frpend");if(p)FRP=frDecode(p)||{bad:1}}}catch(e){}
/* called first by the app's own hashchange listener: a friend link opened while the app is already open */
function frHashCatch(){try{if(!frCatch(location.hash))return false;history.replaceState(null,"",location.pathname+location.search+"#friends");go("friends");return true}catch(e){return false}}
function frJump(id){if((id==="home"||id==="xhome")&&FRP&&!FRP.jumped&&!GATED()){FRP.jumped=1;setTimeout(()=>{try{go("friends")}catch(e){}},0)}}
function frAdd(c){if(!c)return "bad";if(FME.fid&&c.id===FME.fid)return "self";const i=FRL.findIndex(f=>f&&f.id===c.id);
  if(i>=0){if(c.d<FRL[i].d)return "older";FRL[i]=Object.assign({},c,{at:FRL[i].at||Date.now()});store.set(FRK,FRL);return "updated"}
  if(FRL.length>=50)return "full";FRL.push(Object.assign({},c,{at:Date.now()}));store.set(FRK,FRL);return "added"}
var FRMSGS={bad:"This link looks broken or changed. Ask your friend to send it again.",self:"That is your own card.",older:"You already have a newer card from this friend.",full:"You can keep up to 50 friends. Remove one first.",added:"Friend added.",updated:"Friend's card updated."};
function frCardHTML(c,mine){const nm=c.n||"Your nickname";return `<div class="frcard${mine?" mine":""}"><div class="frtop"><span class="frav" aria-hidden="true">${escH(nm.charAt(0).toUpperCase())}</span><div class="frid"><b>${escH(nm)}</b><small>${c.c?"Class "+escH(c.c)+" · ":""}${escH(frLevel(c))}</small></div>${mine?"":`<small class="frage">Card from ${tlAgo(c.d)}</small>`}</div>
  <div class="frstats"><span><b data-nomath>${c.w}</b><small>min this week</small></span><span><b data-nomath>${c.s}</b><small>day streak</small></span><span><b data-nomath>${c.x}</b><small>XP</small></span><span><b data-nomath>${c.q}</b><small>questions</small></span><span><b data-nomath>${c.q?c.a+"%":"—"}</b><small>accuracy</small></span><span><b data-nomath>${c.b}</b><small>badges</small></span></div></div>`}
var FRTABS=[["w","This week"],["x","XP"],["s","Streak"],["a","Accuracy"]];
function frVal(c,k){return k==="a"?(c.q>=20?c.a:-1):(+c[k]||0)}
function frShowVal(c,k){if(k==="w")return c.w+" min";if(k==="x")return c.x+" XP";if(k==="s")return c.s+(c.s===1?" day":" days");return c.q>=20?c.a+"%":"—"}
function frBoard(){const me=Object.assign(frMine(),{me:1,n:FME.nick||"You"}),all=[me,...FRL.filter(Boolean)],k=FRT,rows=all.slice().sort((a,b)=>frVal(b,k)-frVal(a,k)||b.x-a.x);
  return `<div class="seg frtabs" role="group" aria-label="Rank by">${FRTABS.map(([t,l])=>`<button type="button" class="${t===k?"on":""}" data-frt="${t}" aria-pressed="${t===k}">${l}</button>`).join("")}</div>
  ${k==="a"?`<p class="note">Accuracy counts only for people with at least 20 questions answered.</p>`:""}
  <ol class="frlist">${rows.map((c,i)=>`<li class="${c.me?"me":""}"><span class="frrank" aria-label="Rank ${i+1}">${i<3&&frVal(c,k)>0?["🥇","🥈","🥉"][i]:i+1}</span><span class="frav sm" aria-hidden="true">${escH(String(c.n||"?").charAt(0).toUpperCase())}</span><span class="frwho"><b>${escH(c.n)}${c.me?" (you)":""}</b><small>${c.c?"Class "+escH(c.c)+" · ":""}${c.me?"your card today":"card from "+tlAgo(c.d)}${!c.me&&Math.floor(Date.now()/60000)-c.d>10080?" · old card":""}</small></span><b class="frv" data-nomath>${frShowVal(c,k)}</b>${c.me?"":FRDEL===c.id?`<span class="frdel"><button type="button" class="mini" data-frdelok="${escH(c.id)}">Remove</button><button type="button" class="mini" data-frdelno="1">Keep</button></span>`:`<button type="button" class="mini frx" data-frdel="${escH(c.id)}" aria-label="Remove ${escH(c.n)}">✕</button>`}</li>`).join("")}</ol>
  ${FRL.length?"":`<p class="note">No friends yet. Share your card, and add the cards your friends send you.</p>`}`}
function frPendHTML(){if(!FRP)return "";if(FRP.bad)return `<div class="card frpend"><h2>Friend link not working</h2><p style="margin-top:0">${FRMSGS.bad}</p><button type="button" class="btn small" data-frskip="1">OK</button></div>`;
  const self=FME.fid&&FRP.id===FME.fid;return `<div class="card frpend"><h2>${self?"This is your own card":"Add this friend?"}</h2>${frCardHTML(FRP,0)}<p class="note">Add only people you know in real life. You can remove a friend any time.</p><div class="row">${self?`<button type="button" class="btn small" data-frskip="1">OK</button>`:`<button type="button" class="btn" data-fradd="1">Add friend</button><button type="button" class="btn ghost" data-frskip="1">Don't add</button>`}</div></div>`}
function renderFriends(){const box=document.getElementById("frBox");if(!box)return;const me=frMine(),has=(FME.nick||"").length>=2;let wa="";
  if(has){try{wa="https://wa.me/?text="+encodeURIComponent(frText()+" "+frLink())}catch(e){}}
  box.innerHTML=`${frPendHTML()}
  <div class="card frme"><h2>My card</h2><label for="frNick" class="frlab"><b>Nickname</b> <small class="note">not your real name · 2 to 20 letters</small></label>
   <div class="row frrow"><input id="frNick" type="text" maxlength="20" value="${escH(FME.nick||"")}" placeholder="e.g. Rocket Riya" autocomplete="off" spellcheck="false"><button type="button" class="btn small" data-frnick="1">Save</button></div>
   ${frCardHTML(Object.assign({},me,{n:FME.nick||""}),1)}
   ${has?`<div class="row"><button type="button" class="btn" data-frshare="1">📤 Share my card</button>${wa?`<a class="btn ghost" href="${escH(wa)}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`:""}<button type="button" class="btn ghost" data-frcopy="1">Copy link</button></div><p class="note">Your card is a snapshot of today. Send a new link when you want friends to see your latest progress.</p>`:`<p class="note">Save a nickname first, then you can share your card.</p>`}</div>
  <div class="card"><h2>Add a friend</h2><p class="note" style="margin-top:0">Open the link your friend sent you, or paste it here.</p><div class="row frrow"><input id="frIn" type="text" inputmode="url" placeholder="Paste your friend's link" autocomplete="off" spellcheck="false" aria-label="Friend's link"><button type="button" class="btn small" data-frpaste="1">Add</button></div>${FRMSG?`<p class="frmsg">${escH(FRMSG)}</p>`:""}</div>
  <div class="card frboard"><h2>Leaderboard</h2>${frBoard()}</div>
  <div class="card frsafe"><h2>Safe and simple</h2><ul><li>Shared on a card: nickname, class, level, XP, streak, minutes this week, questions answered, accuracy and badges. Never your name, username, phone or email.</li><li>There is no chat and no server. Cards stay on this phone and change only when a friend sends a new link.</li><li>Share your link only with people you know in real life.</li><li>Compare for fun. The best comparison is still with your own last week.</li></ul></div>`;FRMSG=""}
function frStatus(t,focusSel,keepMsg){FRMSG=keepMsg?t:"";renderFriends();tlSay(t);if(focusSel){const el=document.querySelector(focusSel);try{if(el&&/^H\d$/.test(el.tagName))el.setAttribute("tabindex","-1");el&&el.focus()}catch(e){}}}
document.addEventListener("click",async e=>{const b=e.target.closest("[data-frnick],[data-frshare],[data-frcopy],[data-frpaste],[data-fradd],[data-frskip],[data-frt],[data-frdel],[data-frdelok],[data-frdelno]");if(!b)return;const d=b.dataset;
  if(d.frnick){const el=document.getElementById("frNick"),n=frNick(el?el.value:"");if(n.length<2){tlSay("Nickname needs at least 2 letters");if(el){el.setAttribute("aria-invalid","true");el.focus()}return}FME.nick=n;if(!FME.fid)FME.fid=frRandId();store.set(FRMEK,FME);frStatus("Nickname saved","[data-frshare]");return}
  if(d.frshare){const link=frLink(),text=frText();if(navigator.share){try{await navigator.share({title:"My study card",text,url:link});return}catch(err){if(err&&err.name==="AbortError")return}}const ok=await tlCopy(text+" "+link);tlSay(ok?"Link copied. Paste it in WhatsApp or a message.":"Could not copy. Use the WhatsApp button.");return}
  if(d.frcopy){const ok=await tlCopy(frText()+" "+frLink());tlSay(ok?"Link copied":"Could not copy");b.textContent=ok?"Copied ✓":"Copy failed";setTimeout(()=>{if(b.isConnected)b.textContent="Copy link"},2200);return}
  if(d.frpaste){const el=document.getElementById("frIn"),c=frDecode(el?el.value:"");const r=frAdd(c);frStatus(FRMSGS[r]+(c&&(r==="added"||r==="updated")?" ("+c.n+")":""),"#frIn",1);return}
  if(d.fradd&&FRP&&!FRP.bad){const c=FRP;frDone();const r=frAdd(c);frStatus(FRMSGS[r]+(r==="added"||r==="updated"?" ("+c.n+")":""),".frboard h2",1);return}
  if(d.frskip){frDone();renderFriends();const h=document.querySelector(".frme h2");try{h&&h.setAttribute("tabindex","-1");h&&h.focus()}catch(err){}return}
  if(d.frt){FRT=d.frt;renderFriends();const nb=document.querySelector(`[data-frt="${FRT}"]`);try{nb&&nb.focus()}catch(err){}return}
  if(d.frdel){FRDEL=d.frdel;renderFriends();const nb=document.querySelector("[data-frdelno]");try{nb&&nb.focus()}catch(err){}return}
  if(d.frdelno){FRDEL=null;renderFriends();return}
  if(d.frdelok){const id=d.frdelok,i=FRL.findIndex(f=>f&&f.id===id);let nm="";if(i>=0){nm=FRL[i].n;FRL.splice(i,1);store.set(FRK,FRL)}FRDEL=null;frStatus(nm?nm+" removed":"Removed",".frboard h2")}});
document.addEventListener("keydown",e=>{if(e.key!=="Enter"||!e.target)return;if(e.target.id==="frNick"){e.preventDefault();const b=document.querySelector("[data-frnick]");b&&b.click()}if(e.target.id==="frIn"){e.preventDefault();const b=document.querySelector("[data-frpaste]");b&&b.click()}});

/* ===== 5. Report a mistake (no server: the student sends the report through an app they choose) ===== */
var RPT_TO=""; /* an email address for reports; empty until the makers set one up, so the student chooses who gets it */
var RPT={from:null,o:null,drafts:{}};
var RPT_PARTS=[["notes","Notes"],["simple","Simple notes"],["facts","Key facts or formulas"],["question","A practice or exam question"],["ncert","NCERT solutions"],["diagram","A diagram"],["video","Video"],["other","Something else"]];
function rptTabPart(t){return ({notes:"notes",formulas:"facts",facts:"facts",practice:"question",pyq:"question",test:"question",ncert:"ncert",video:"video"})[t]||"other"}
function rptPlain(h){const d=document.createElement("div");d.innerHTML=String(h==null?"":h);return (d.textContent||"").replace(/\s+/g," ").trim()}
function rptList(){const L=store.get("bph_reports",[]);return Array.isArray(L)?L:[]}
function rptCls(){let st="";try{const x=STREAMS&&STREAM&&STREAMS[STREAM.id];if(x&&!/^Class /.test(x.name)&&STREAM.id!=="custom")st=x.name}catch(e){}return "Class "+CLS+(st?" · "+st:"")}
function rptFromChapter(){const s=CHS.s,g=+CHS.g;if(!s||!SUBJ[s]||!CHAP[s]||!(g>=0))return null;const t=CHS.tab||"overview";
  let part=rptTabPart(t);if(t==="notes"){try{if(NCST.view==="simple"&&snHas(s))part="simple"}catch(e){}}
  return {key:"c|"+s+"|"+g,subj:SUBJ[s].name,g,ch:CHAP[s][g],part,where:""}}
function rptFromQ(id){let x=null;try{x=getItem(id)}catch(e){}if(!x||!SUBJ[x.s])return null;const g=+x.ch;
  return {key:"q|"+id,subj:SUBJ[x.s].name,g:g>=0?g:null,ch:x.chn||(CHAP[x.s]&&CHAP[x.s][g])||"",part:"question",where:"Question: "+rptPlain(x.q).slice(0,110)+(rptPlain(x.q).length>110?"…":""),qid:id}}
function rptText(o,v){const pl=(RPT_PARTS.find(p=>p[0]===v.part)||RPT_PARTS[RPT_PARTS.length-1])[1];
  const L=["⚑ Mistake report — Class 9–12 Study Hub",rptCls(),"Subject: "+o.subj];if(o.ch)L.push((o.g!=null&&o.g>=0?"Chapter "+(o.g+1)+": ":"Chapter: ")+o.ch);L.push("Part: "+pl);
  if(o.qid)L.push("Question id: "+o.qid);if(v.where)L.push("Where: "+v.where);L.push("What is wrong: "+v.what);if(v.fix)L.push("What it should say: "+v.fix);
  L.push("Reported on "+new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})+" · class12-prep-hub.vercel.app");return L.join("\n")}
function rptVals(){const q=id=>{const el=document.getElementById(id);return el?String(el.value||"").replace(/\s+/g," ").trim():""};return {part:q("rptPart")||"other",where:q("rptWhere"),what:q("rptWhat"),fix:q("rptFix")}}
function rptSavedHTML(){const L=rptList();if(!L.length)return "";
  return `<details class="rptsaved"><summary>Saved on this phone (${L.length})</summary><ul>${L.slice(0,8).map(r=>`<li><b>${escH(r.h||"Report")}</b><span>${escH(String(r.w||"").slice(0,90))}</span></li>`).join("")}</ul><div class="row"><button type="button" class="btn ghost small" data-rptcopyall="1">📋 Copy all</button><button type="button" class="btn ghost small" data-rptclear="1">Delete saved reports</button></div></details>`}
function rptClose(){const ov=document.getElementById("rptModal");if(ov){if(RPT.o)RPT.drafts[RPT.o.key]=rptVals();ov.remove()}document.body.classList.remove("rcopen");try{RPT.from&&RPT.from.isConnected&&RPT.from.focus()}catch(e){}RPT.o=null}
function rptOpen(o,from){if(!o)return;rptClose();RPT.o=o;RPT.from=from||document.activeElement;const dr=RPT.drafts[o.key]||{};
  const ov=document.createElement("div");ov.id="rptModal";ov.className="rcmodal";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-labelledby","rptTitle");
  const part=dr.part||o.part,share=!!navigator.share;
  ov.innerHTML=`<div class="rcbox rptbox"><div class="rchead"><h2 id="rptTitle">⚑ Report a mistake</h2><button type="button" class="gsx" data-rptclose="1" aria-label="Close">✕</button></div>
  <p class="rptctx"><b>${escH(o.subj)}</b>${o.ch?` · ${o.g!=null&&o.g>=0?"Chapter "+(o.g+1)+": ":""}${escH(o.ch)}`:""}</p>
  <form class="rptform" novalidate onsubmit="return false">
  <label for="rptPart">Which part?</label><select id="rptPart">${RPT_PARTS.map(p=>`<option value="${p[0]}" ${p[0]===part?"selected":""}>${p[1]}</option>`).join("")}</select>
  <label for="rptWhere">Where exactly? <small>(optional: a heading, the question, or the first few words)</small></label><input id="rptWhere" type="text" maxlength="200" autocomplete="off" value="${escH(dr.where!=null?dr.where:o.where)}">
  <label for="rptWhat">What is wrong?</label><textarea id="rptWhat" rows="3" maxlength="800" required aria-required="true" aria-describedby="rptErr">${escH(dr.what||"")}</textarea>
  <label for="rptFix">What should it say? <small>(optional, if you know)</small></label><textarea id="rptFix" rows="2" maxlength="800">${escH(dr.fix||"")}</textarea>
  <p id="rptErr" class="rpterr" hidden>Please write what is wrong (at least a few words).</p></form>
  <p class="note rptnote">This app has no server, so nothing is sent by itself. Choose how to send your report: to your teacher, a classmate who knows the app makers, or the app makers themselves. Don't write your name, phone number or any personal details. A copy stays on this phone.</p>
  <div class="row rptbtns">${share?`<button type="button" class="btn" data-rptshare="1">📤 Share report</button>`:""}<button type="button" class="btn ${share?"ghost":""}" data-rptwa="1">WhatsApp</button><button type="button" class="btn ghost" data-rptcopy="1">📋 Copy</button>${RPT_TO?`<button type="button" class="btn ghost" data-rptmail="1">✉ Email the makers</button>`:""}</div>
  <p class="note rptstat" role="status" aria-live="polite"></p><div class="rptsavedbox">${rptSavedHTML()}</div></div>`;
  document.body.appendChild(ov);document.body.classList.add("rcopen");try{document.getElementById(dr.what?"rptFix":"rptWhat").focus()}catch(e){}}
function rptReady(){const v=rptVals(),err=document.getElementById("rptErr"),w=document.getElementById("rptWhat");
  if(v.what.length<4){if(err){err.hidden=false}if(w){w.setAttribute("aria-invalid","true");try{w.focus()}catch(e){}}tlSay("Please write what is wrong");return null}
  if(err)err.hidden=true;if(w)w.removeAttribute("aria-invalid");const o=RPT.o;if(!o)return null;const txt=rptText(o,v);
  const L=rptList();if(!L.length||L[0].t!==txt){const pl=(RPT_PARTS.find(p=>p[0]===v.part)||RPT_PARTS[7])[1];L.unshift({at:Date.now(),t:txt,h:o.subj+(o.g!=null&&o.g>=0?" · Ch "+(o.g+1):"")+" · "+pl,w:v.what});store.set("bph_reports",L.slice(0,30))}
  const box=document.querySelector("#rptModal .rptsavedbox");if(box){const op=!!box.querySelector("details[open]");box.innerHTML=rptSavedHTML();if(op){const dd=box.querySelector("details");dd&&(dd.open=true)}}
  return {txt,v,o}}
function rptStat(t){const el=document.querySelector("#rptModal .rptstat");if(el){el.textContent="";setTimeout(()=>{el.textContent=t},30)}}
function rptCopyText(t){if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(t).then(()=>true,()=>rptCopyOld(t));return Promise.resolve(rptCopyOld(t))}
function rptCopyOld(t){try{const a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();const ok=document.execCommand("copy");a.remove();return ok}catch(e){return false}}
document.addEventListener("click",async e=>{const b=e.target.closest("[data-rpt],[data-rptq],[data-rptclose],[data-rptshare],[data-rptwa],[data-rptcopy],[data-rptmail],[data-rptcopyall],[data-rptclear]");if(!b)return;const d=b.dataset;
  if(d.rpt){rptOpen(rptFromChapter(),b);return}
  if(d.rptq){rptOpen(rptFromQ(d.rptq),b);return}
  if(d.rptclose){rptClose();return}
  if(d.rptcopyall){const L=rptList();const ok=await rptCopyText(L.map(r=>r.t).join("\n\n"));rptStat(ok?`Copied ${L.length} report${L.length===1?"":"s"}. Paste them in WhatsApp or email.`:"This browser could not copy. Press and hold to select the text instead.");return}
  if(d.rptclear){store.set("bph_reports",[]);const box=document.querySelector("#rptModal .rptsavedbox");if(box)box.innerHTML="";rptStat("Saved reports deleted from this phone.");try{const c=document.querySelector("#rptModal [data-rptcopy]");c&&c.focus()}catch(err){}return}
  const r=rptReady();if(!r)return;
  if(d.rptshare){try{await navigator.share({title:"Mistake report",text:r.txt});rptStat("Report ready to send. Thank you for helping fix the app!")}catch(err){if(!(err&&err.name==="AbortError"))rptStat("Sharing didn't open. Use Copy instead.")}return}
  if(d.rptwa){try{window.open("https://wa.me/?text="+encodeURIComponent(r.txt),"_blank","noopener")}catch(err){}rptStat("WhatsApp opened: pick who to send it to. Thank you!");return}
  if(d.rptcopy){const ok=await rptCopyText(r.txt);rptStat(ok?"Report copied. Paste it in WhatsApp, email or any app.":"This browser could not copy. Press and hold to select the text instead.");return}
  if(d.rptmail&&RPT_TO){location.href="mailto:"+RPT_TO+"?subject="+encodeURIComponent("Mistake report: "+r.o.subj+(r.o.ch?" – "+r.o.ch:""))+"&body="+encodeURIComponent(r.txt);rptStat("Your email app should open now. Thank you!");return}});
document.addEventListener("keydown",e=>{const ov=document.getElementById("rptModal");if(!ov)return;if(e.key==="Escape"){e.preventDefault();rptClose();return}
  if(e.key==="Tab"){const f=[...ov.querySelectorAll("button,a[href],input,select,textarea,summary")].filter(el=>!el.disabled&&el.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
try{BK_LOCAL.add("bph_reports")}catch(e){}

/* ---------- Part 2 (Dec 2026): new features that run without our own server ----------
   1. Voice doubts: a 🎤 button in Doubt Finder (English/Hinglish or Hindi), and Hindi (Devanagari) doubts, typed or
      spoken, are turned into the English words the notes use. The browser's speech service turns speech into text
      (in Chrome that is Google's service, so voice needs internet); the app keeps only the text.
   2. Simple notes: Print / Save as PDF (only that chapter's notes, check-yourself answers open, diagrams kept).
   3. App shortcuts: ./#daily opens today's practice set (Quick quiz in board mode, Daily practice in exam modes).
   4. Weekly report photo: a picture of this week's study to share or save, like the result card.
   5. Board exam timetable (Classes 10 and 12, board mode): a countdown to every paper and a day-wise plan up to the
      last paper. Default dates come from the CBSE date sheet for the 2027 Board Examinations (released 6 Nov 2026). */

/* ===== 1. Voice doubts + Hindi doubts ===== */
function dfHiNorm(w){return String(w||"").normalize("NFC").replace(/[\u200C\u200D]/g,"").replace(/\u093C/g,"").replace(/\u0901/g,"\u0902")
  .replace(/[\u0919\u091E\u0923\u0928\u092E]\u094D(?=[\u0915-\u092E])/g,"\u0902")}
var DF_HI_STOP=new Set(("क्या है हैं था थी थे हो होता होती होते हुआ हुई हुए कैसे कैसा कैसी क्यों क्यूँ क्यूं कब कहाँ कहां कौन कौनसा कौनसी किस किसे किसको "+
  "किसका किसकी किसके का की के को में मे से पर और या एक यह ये वह वो इस उस इसका उसका इसकी उसकी इसके उसके इसमें उसमें इन उन मतलब अर्थ बताओ बताइए "+
  "बताइये बताएं बताएँ बताना बतायें बताइयेगा समझाओ समझाइए समझाइये समझाएं समझाएँ समझाना समझाइयेगा कहते कहा कहलाता कहलाती कहलाते जाता जाती जाते "+
  "जा रहा रही रहे सकता सकती सकते चाहिए भी ही तो ना नहीं मुझे हमें आप तुम मैं हम कृपया प्लीज कुछ सब सभी किसी दो लिखो लिखिए परिभाषा अंतर बीच "+
  "प्रकार उदाहरण कौन-कौन क्या-क्या कर करते करता करती करें करो किया की गई गया गए वाला वाली वाले लिए द्वारा साथ बारे बारें कक्षा पाठ अध्याय "+
  "प्रश्न उत्तर सवाल जवाब विज्ञान गणित इतिहास भूगोल अर्थशास्त्र भौतिकी रसायन जीवविज्ञान हिंदी अंग्रेजी विषय").split(/\s+/).map(dfHiNorm));
/* Hindi (and Hindi-spelt English) study words → the English words used in the notes and questions */
var DF_HI_RAW={
  /* physics */
  "ओम":"ohm","नियम":"law","बल":"force","ऊर्जा":"energy","कार्य":"work","शक्ति":"power","प्रकाश":"light","विद्युत":"electric","बिजली":"electricity",
  "विद्युत धारा":"electric current","धारा":"current","प्रतिरोध":"resistance","प्रतिरोधकता":"resistivity","चालकता":"conductivity","चालक":"conductor",
  "विभवांतर":"potential difference","विभव":"potential","आवेश":"charge","विद्युत क्षेत्र":"electric field","चुंबक":"magnet","चुंबकीय":"magnetic","चुंबकत्व":"magnetism",
  "चुंबकीय क्षेत्र":"magnetic field","प्रेरण":"induction","विद्युत चुंबकीय प्रेरण":"electromagnetic induction","गति":"motion","वेग":"velocity",
  "चाल":"speed","त्वरण":"acceleration","संवेग":"momentum","जड़त्व":"inertia","घर्षण":"friction","गुरुत्वाकर्षण":"gravitation","गुरुत्व":"gravity",
  "द्रव्यमान":"mass","भार":"weight","घनत्व":"density","दाब":"pressure","उत्प्लावन":"buoyancy","उत्प्लावन बल":"buoyant force","ऊष्मा":"heat","ताप":"heat",
  "तापमान":"temperature","तरंग":"wave","तरंगदैर्ध्य":"wavelength","तरंग दैर्ध्य":"wavelength","आवृत्ति":"frequency","आयाम":"amplitude","ध्वनि":"sound",
  "प्रतिध्वनि":"echo","परावर्तन":"reflection","अपवर्तन":"refraction","अपवर्तनांक":"refractive index","लेंस":"lens","दर्पण":"mirror","प्रिज्म":"prism",
  "विक्षेपण":"dispersion","वर्ण विक्षेपण":"dispersion","प्रकीर्णन":"scattering","व्यतिकरण":"interference","विवर्तन":"diffraction","ध्रुवण":"polarisation",
  "संधारित्र":"capacitor","धारिता":"capacitance","प्रत्यावर्ती धारा":"alternating current","दिष्ट धारा":"direct current","ट्रांसफार्मर":"transformer",
  "ट्रांसफॉर्मर":"transformer","जनित्र":"generator","मोटर":"motor","अर्धचालक":"semiconductor","डायोड":"diode","नाभिक":"nucleus","नाभिकीय":"nuclear",
  "रेडियोधर्मिता":"radioactivity","फोटॉन":"photon","इलेक्ट्रॉन":"electron","प्रोटॉन":"proton","न्यूट्रॉन":"neutron","परमाणु":"atom","अणु":"molecule",
  "प्रकाश विद्युत प्रभाव":"photoelectric effect","प्रत्यास्थता":"elasticity","श्यानता":"viscosity","पृष्ठ तनाव":"surface tension","दोलन":"oscillation",
  "सरल आवर्त गति":"simple harmonic motion","घूर्णन":"rotation","बलाघूर्ण":"torque","कोणीय":"angular","प्रक्षेप्य":"projectile","सदिश":"vector",
  "अदिश":"scalar","मात्रक":"unit","मापन":"measurement","विमा":"dimension","ऊष्मागतिकी":"thermodynamics","न्यूटन":"newton","कूलॉम":"coulomb",
  "जूल":"joule","वाट":"watt","वोल्ट":"volt","एम्पियर":"ampere","किरचॉफ":"kirchhoff","फैराडे":"faraday","लेंज":"lenz","हुक":"hooke",
  "आर्किमिडीज":"archimedes","पास्कल":"pascal","बरनौली":"bernoulli","उपग्रह":"satellite","ग्रह":"planet",
  /* chemistry */
  "अम्ल":"acid","क्षार":"base","क्षारक":"base","लवण":"salt","धातु":"metal","अधातु":"non metal","उपधातु":"metalloid","अभिक्रिया":"reaction",
  "रासायनिक अभिक्रिया":"chemical reaction","रासायनिक":"chemical","समीकरण":"equation","रासायनिक समीकरण":"chemical equation","तत्व":"element",
  "तत्त्व":"element","यौगिक":"compound","मिश्रण":"mixture","विलयन":"solution","विलेय":"solute","विलायक":"solvent","सांद्रता":"concentration",
  "मोल":"mole","मोलरता":"molarity","मोललता":"molality","संयोजकता":"valency","आबंध":"bond","बंध":"bond","सहसंयोजक":"covalent","आयनिक":"ionic",
  "आयन":"ion","ऑक्सीकरण":"oxidation","उपचयन":"oxidation","अपचयन":"reduction","संक्षारण":"corrosion","विकृतगंधिता":"rancidity","उत्प्रेरक":"catalyst",
  "साम्य":"equilibrium","संतुलन":"equilibrium","कार्बन":"carbon","हाइड्रोकार्बन":"hydrocarbon","एल्केन":"alkane","एल्कीन":"alkene","एल्काइन":"alkyne",
  "ऐल्कोहॉल":"alcohol","एल्कोहल":"alcohol","एस्टर":"ester","साबुन":"soap","अपमार्जक":"detergent","आवर्त सारणी":"periodic table","आवर्त":"periodic",
  "सारणी":"table","परमाणु क्रमांक":"atomic number","परमाणु द्रव्यमान":"atomic mass","समस्थानिक":"isotope","समभारिक":"isobar",
  "इलेक्ट्रॉनिक विन्यास":"electronic configuration","विन्यास":"configuration","कक्षक":"orbital","कोश":"shell","संकरण":"hybridisation",
  "विद्युत अपघटन":"electrolysis","वैद्युत अपघटन":"electrolysis","अपघटन":"decomposition","संयोजन":"combination","विस्थापन":"displacement",
  "द्विविस्थापन":"double displacement","अवक्षेपण":"precipitation","उदासीनीकरण":"neutralisation","सूचक":"indicator","अपररूप":"allotrope",
  "अपररूपता":"allotropy","हीरा":"diamond","ग्रेफाइट":"graphite","धातुकर्म":"metallurgy","अयस्क":"ore","खनिज":"mineral","मिश्रातु":"alloy",
  "गलनांक":"melting point","क्वथनांक":"boiling point","वाष्पन":"evaporation","ऊर्ध्वपातन":"sublimation","विसरण":"diffusion","परासरण":"osmosis",
  "कोलाइड":"colloid","निलंबन":"suspension","जैव अणु":"biomolecule","प्रोटीन":"protein","कार्बोहाइड्रेट":"carbohydrate","विटामिन":"vitamin",
  "एंजाइम":"enzyme","किण्वक":"enzyme","बहुलकीकरण":"polymerisation",
  /* biology */
  "कोशिका":"cell","ऊतक":"tissue","अंग":"organ","जीव":"organism","पौधा":"plant","पौधे":"plant","पादप":"plant","जंतु":"animal","प्राणी":"animal",
  "प्रकाश संश्लेषण":"photosynthesis","प्रकाशसंश्लेषण":"photosynthesis","श्वसन":"respiration","पाचन":"digestion","उत्सर्जन":"excretion",
  "परिसंचरण":"circulation","हृदय":"heart","रक्त":"blood","खून":"blood","वृक्क":"kidney","गुर्दा":"kidney","गुर्दे":"kidney","फेफड़ा":"lung",
  "फेफड़े":"lung","फुफ्फुस":"lung","तंत्रिका":"nerve","तंत्रिका तंत्र":"nervous system","मस्तिष्क":"brain","हार्मोन":"hormone","हॉर्मोन":"hormone",
  "अंतःस्रावी":"endocrine","प्रजनन":"reproduction","जनन":"reproduction","लैंगिक":"sexual","अलैंगिक":"asexual","निषेचन":"fertilisation",
  "परागण":"pollination","भ्रूण":"embryo","युग्मनज":"zygote","युग्मक":"gamete","गुणसूत्र":"chromosome","जीन":"gene","आनुवंशिकता":"heredity",
  "वंशागति":"inheritance","जैव विकास":"evolution","उत्परिवर्तन":"mutation","प्राकृतिक वरण":"natural selection","पारितंत्र":"ecosystem",
  "पारिस्थितिक तंत्र":"ecosystem","खाद्य श्रृंखला":"food chain","खाद्य जाल":"food web","जैव विविधता":"biodiversity","पर्यावरण":"environment",
  "प्रदूषण":"pollution","ओजोन":"ozone","जीवाणु":"bacteria","विषाणु":"virus","कवक":"fungi","शैवाल":"algae","रोग":"disease","प्रतिरक्षा":"immunity",
  "टीका":"vaccine","टीकाकरण":"vaccination","प्रतिजैविक":"antibiotic","डीएनए":"dna","आरएनए":"rna","प्रतिकृतियन":"replication","अनुलेखन":"transcription",
  "अनुवादन":"translation","जैव प्रौद्योगिकी":"biotechnology","पुनर्योगज":"recombinant","क्लोनिंग":"cloning","हरितलवक":"chloroplast",
  "माइटोकॉन्ड्रिया":"mitochondria","केंद्रक":"nucleus","कोशिका भित्ति":"cell wall","कोशिका झिल्ली":"cell membrane","झिल्ली":"membrane",
  "रंध्र":"stomata","वाष्पोत्सर्जन":"transpiration","जाइलम":"xylem","फ्लोएम":"phloem","पुष्प":"flower","फूल":"flower","बीज":"seed","फल":"fruit",
  "जड़":"root","तना":"stem","पत्ती":"leaf","पत्तियाँ":"leaf","पत्ता":"leaf","नेफ्रॉन":"nephron","न्यूरॉन":"neuron","अग्न्याशय":"pancreas","यकृत":"liver",
  "आमाशय":"stomach","आंत":"intestine","पित्त":"bile","मलेरिया":"malaria","कैंसर":"cancer","एड्स":"aids","वृद्धि":"growth",
  /* maths */
  "बहुपद":"polynomial","द्विघात":"quadratic","रैखिक":"linear","चर":"variable","रैखिक समीकरण":"linear equation","द्विघात समीकरण":"quadratic equation",
  "समांतर श्रेढ़ी":"arithmetic progression","समांतर श्रेणी":"arithmetic progression","श्रेढ़ी":"progression","त्रिभुज":"triangle","समरूप":"similar",
  "सर्वांगसम":"congruent","वृत्त":"circle","स्पर्श रेखा":"tangent","स्पर्शरेखा":"tangent","जीवा":"chord","त्रिज्या":"radius","व्यास":"diameter",
  "परिधि":"circumference","क्षेत्रफल":"area","आयतन":"volume","पृष्ठीय क्षेत्रफल":"surface area","बेलन":"cylinder","शंकु":"cone","गोला":"sphere",
  "घन":"cube","घनाभ":"cuboid","निर्देशांक":"coordinate","निर्देशांक ज्यामिति":"coordinate geometry","दूरी":"distance","सूत्र":"formula",
  "दूरी सूत्र":"distance formula","विभाजन सूत्र":"section formula","त्रिकोणमिति":"trigonometry","त्रिकोणमितीय":"trigonometric","ऊंचाई":"height",
  "प्रायिकता":"probability","सांख्यिकी":"statistics","माध्य":"mean","माध्यक":"median","माध्यिका":"median","वास्तविक संख्या":"real number",
  "वास्तविक संख्याएं":"real number","संख्या":"number","अपरिमेय":"irrational","परिमेय":"rational","अभाज्य":"prime","गुणनखंड":"factor",
  "गुणनखंडन":"factorisation","समुच्चय":"set","संबंध":"relation","फलन":"function","प्रतिलोम":"inverse","आव्यूह":"matrix","सारणिक":"determinant",
  "सांतत्य":"continuity","अवकलनीयता":"differentiability","अवकलज":"derivative","अवकलन":"differentiation","समाकलन":"integration","समाकल":"integral",
  "अवकल समीकरण":"differential equation","त्रिविमीय ज्यामिति":"three dimensional geometry","रैखिक प्रोग्रामन":"linear programming","क्रमचय":"permutation",
  "संचय":"combination","द्विपद प्रमेय":"binomial theorem","द्विपद":"binomial","प्रमेय":"theorem","शंकु परिच्छेद":"conic section","परवलय":"parabola",
  "दीर्घवृत्त":"ellipse","अतिपरवलय":"hyperbola","सम्मिश्र संख्या":"complex number","असमिका":"inequality","अनुक्रम":"sequence",
  "कोण":"angle","रेखा":"line","समांतर":"parallel","लंब":"perpendicular","पाइथागोरस":"pythagoras","बिंदु":"point","ढाल":"slope",
  /* economics, commerce */
  "मांग":"demand","पूर्ति":"supply","आपूर्ति":"supply","मांग की लोच":"elasticity of demand","लोच":"elasticity","उपयोगिता":"utility","उपभोक्ता":"consumer",
  "उत्पादक":"producer","उत्पादन":"production","उत्पादन फलन":"production function","लागत":"cost","आगम":"revenue","बाजार":"market","कीमत":"price",
  "मूल्य":"price","प्रतियोगिता":"competition","पूर्ण प्रतियोगिता":"perfect competition","एकाधिकार":"monopoly","राष्ट्रीय आय":"national income",
  "आय":"income","मुद्रा":"money","बैंक":"bank","केंद्रीय बैंक":"central bank","ऋण":"credit","साख":"credit","बजट":"budget",
  "भुगतान शेष":"balance of payments","विनिमय दर":"exchange rate","मुद्रास्फीति":"inflation","महंगाई":"inflation","बेरोजगारी":"unemployment",
  "गरीबी":"poverty","विकास":"development","आर्थिक विकास":"economic development","उदारीकरण":"liberalisation","निजीकरण":"privatisation",
  "वैश्वीकरण":"globalisation","आंकड़े":"data","आंकड़ों":"data","सहसंबंध":"correlation","सूचकांक":"index number","केंद्रीय प्रवृत्ति":"central tendency",
  "लेखांकन":"accounting","लेखा":"account","खाता":"account","रोजनामचा":"journal","खाताबही":"ledger","तलपट":"trial balance","ह्रास":"depreciation",
  "मूल्यह्रास":"depreciation","साझेदारी":"partnership","साझेदार":"partner","ख्याति":"goodwill","ऋणपत्र":"debenture","रोकड़ बही":"cash book",
  "बैंक समाधान विवरण":"bank reconciliation statement","लाभ":"profit","हानि":"loss","पूंजी":"capital","संपत्ति":"asset","परिसंपत्ति":"asset",
  "देयता":"liability","दायित्व":"liability","प्रबंधन":"management","प्रबंध":"management","नियोजन":"planning","संगठन":"organising",
  "नियुक्तिकरण":"staffing","निर्देशन":"directing","नियंत्रण":"controlling","विपणन":"marketing","उपभोक्ता संरक्षण":"consumer protection",
  "व्यवसाय":"business","उद्यमिता":"entrepreneurship","कंपनी":"company","वित्तीय विवरण":"financial statements","नकद प्रवाह विवरण":"cash flow statement",
  /* history, political science, geography, psychology, sociology */
  "लोकतंत्र":"democracy","संविधान":"constitution","मौलिक अधिकार":"fundamental rights","अधिकार":"rights","कर्तव्य":"duties","न्यायपालिका":"judiciary",
  "विधायिका":"legislature","कार्यपालिका":"executive","संसद":"parliament","चुनाव":"election","निर्वाचन":"election","संघवाद":"federalism",
  "धर्मनिरपेक्षता":"secularism","राष्ट्रवाद":"nationalism","स्वतंत्रता":"freedom","समानता":"equality","न्याय":"justice","नागरिकता":"citizenship",
  "शीत युद्ध":"cold war","गुटनिरपेक्ष":"non aligned","संयुक्त राष्ट्र":"united nations","क्रांति":"revolution","फ्रांसीसी क्रांति":"french revolution",
  "औद्योगिक क्रांति":"industrial revolution","उपनिवेशवाद":"colonialism","उपनिवेश":"colony","राष्ट्रीय आंदोलन":"national movement","आंदोलन":"movement",
  "विद्रोह":"revolt","हड़प्पा":"harappan","सभ्यता":"civilisation","मुगल":"mughal","विजयनगर":"vijayanagara","भक्ति":"bhakti","सूफी":"sufi",
  "विभाजन":"partition","जनसंख्या":"population","प्रवास":"migration","जलवायु":"climate","मौसम":"weather","मानसून":"monsoon","मृदा":"soil",
  "मिट्टी":"soil","वन":"forest","जंगल":"forest","वन्यजीव":"wildlife","जल":"water","पानी":"water","संसाधन":"resource","उद्योग":"industry",
  "कृषि":"agriculture","खेती":"agriculture","परिवहन":"transport","संचार":"communication","व्यापार":"trade","मानचित्र":"map","नक्शा":"map",
  "अक्षांश":"latitude","देशांतर":"longitude","भूकंप":"earthquake","ज्वालामुखी":"volcano","महासागर":"ocean","चट्टान":"rock","शैल":"rock",
  "पर्वत":"mountain","नदी":"river","मनोविज्ञान":"psychology","बुद्धि":"intelligence","व्यक्तित्व":"personality","तनाव":"stress",
  "मनोवैज्ञानिक विकार":"psychological disorder","चिकित्सा":"therapy","अभिवृत्ति":"attitude","समाजशास्त्र":"sociology","समाज":"society","जाति व्यवस्था":"caste system","भारत":"india","भारतीय":"indian","चीन":"china","अमेरिका":"america","रूस":"russia",
  "पाकिस्तान":"pakistan","जापान":"japan","ब्रिटेन":"britain","फ्रांस":"france","यूरोप":"europe","गांधी":"gandhi","नेहरू":"nehru","अंबेडकर":"ambedkar","अकबर":"akbar",
  "परिवार":"family","जनजाति":"tribe","आदिवासी":"tribal","महिला":"women","सामाजिक":"social","आर्थिक":"economic","राजनीतिक":"political",
  /* English */
  "व्याकरण":"grammar","निबंध":"essay","पत्र":"letter","विज्ञापन":"advertisement","भाषण":"speech","वाद विवाद":"debate",
  "कविता":"poem","कहानी":"story","सारांश":"summary","लेखक":"author","कवि":"poet",
  /* English words as Hindi speech is often written */
  "फोटोसिंथेसिस":"photosynthesis","रेजिस्टेंस":"resistance","करंट":"current","वोल्टेज":"voltage","मैग्नेट":"magnet","मैग्नेटिक":"magnetic",
  "फील्ड":"field","फोर्स":"force","एनर्जी":"energy","पावर":"power","मोमेंटम":"momentum","एक्सीलरेशन":"acceleration","वेलोसिटी":"velocity",
  "ग्रेविटी":"gravity","ग्रेविटेशन":"gravitation","थ्योरम":"theorem","फार्मूला":"formula","फॉर्मूला":"formula","इक्वेशन":"equation",
  "डेरिवेटिव":"derivative","इंटीग्रेशन":"integration","मैट्रिक्स":"matrix","डिटरमिनेंट":"determinant","प्रोबेबिलिटी":"probability",
  "पॉलिनोमियल":"polynomial","ट्रायंगल":"triangle","सर्कल":"circle","एसिड":"acid","सॉल्ट":"salt","मेटल":"metal","रिएक्शन":"reaction",
  "एलिमेंट":"element","कंपाउंड":"compound","मॉलिक्यूल":"molecule","एटम":"atom","सेल":"cell","टिशू":"tissue","हार्ट":"heart","किडनी":"kidney",
  "ब्रेन":"brain","डिमांड":"demand","सप्लाई":"supply","इलास्टिसिटी":"elasticity","मार्केट":"market","इन्फ्लेशन":"inflation","अकाउंट":"account",
  "अकाउंटिंग":"accounting","लेजर":"ledger","जर्नल":"journal","डेप्रिसिएशन":"depreciation","पार्टनरशिप":"partnership","गुडविल":"goodwill",
  "डिबेंचर":"debenture","मैनेजमेंट":"management","मार्केटिंग":"marketing","कॉन्स्टिट्यूशन":"constitution","डेमोक्रेसी":"democracy",
  "फेडरलिज्म":"federalism","सेकुलरिज्म":"secularism","नेशनलिज्म":"nationalism","क्लाइमेट":"climate","रिवॉल्यूशन":"revolution","ग्रामर":"grammar",
  "टेंस":"tense","पोएम":"poem","चैप्टर":"chapter","न्यूट्रल":"neutral","रिफ्लेक्शन":"reflection","रिफ्रैक्शन":"refraction","मिरर":"mirror"
};
var DF_HI=new Map(Object.entries(DF_HI_RAW).map(([k,v])=>[k.split(/\s+/).map(dfHiNorm).join(" "),v]));
var DFR_C={"क":"k","ख":"kh","ग":"g","घ":"gh","ङ":"n","च":"ch","छ":"chh","ज":"j","झ":"jh","ञ":"n","ट":"t","ठ":"th","ड":"d","ढ":"dh","ण":"n","त":"t",
  "थ":"th","द":"d","ध":"dh","न":"n","प":"p","फ":"ph","ब":"b","भ":"bh","म":"m","य":"y","र":"r","ल":"l","ळ":"l","व":"v","श":"sh","ष":"sh","स":"s","ह":"h"},
  DFR_N={"क":"q","ख":"kh","ग":"g","ज":"z","ड":"r","ढ":"rh","फ":"f"},
  DFR_V={"अ":"a","आ":"aa","इ":"i","ई":"i","उ":"u","ऊ":"u","ऋ":"ri","ए":"e","ऐ":"ai","ओ":"o","औ":"au","ऑ":"o","ऍ":"e"},
  DFR_M={"\u093E":"a","\u093F":"i","\u0940":"i","\u0941":"u","\u0942":"u","\u0943":"ri","\u0947":"e","\u0948":"ai","\u094B":"o","\u094C":"au","\u0949":"o","\u0945":"e"};
/* a Hindi word written in Roman letters, the way Hinglish is usually typed (the last silent "a" is dropped) */
function dfHiRoman(w){w=String(w||"").normalize("NFC");let out="",i=0,inh=false;
  while(i<w.length){const c=w[i];inh=false;
    if(DFR_C[c]){let r=DFR_C[c];i++;if(w[i]==="\u093C"){r=DFR_N[c]||r;i++}
      if(DFR_M[w[i]]){r+=DFR_M[w[i]];i++}else if(w[i]==="\u094D"){i++}else{r+="a";inh=true}out+=r;continue}
    if(DFR_V[c]){out+=DFR_V[c];i++;continue}
    if(c==="\u0902"||c==="\u0901"){out+="n";i++;continue}
    if(c==="\u0903"){out+="h";i++;continue}
    const dg="०१२३४५६७८९".indexOf(c);if(dg>=0){out+=String(dg);i++;continue}
    i++}
  if(inh&&out.length>2)out=out.slice(0,-1);return out}
var DF_HI_SUF=["ियों","ियां","ाओं","ओं","ों","ें","ाएं","एं","ी","े","ा"];
function dfHiLook(w){if(DF_HI.has(w))return DF_HI.get(w);for(const s of DF_HI_SUF){if(w.length>s.length+1&&w.endsWith(s)){const b=w.slice(0,-s.length);
  for(const t of [b,b+"ा",b+"ी"])if(DF_HI.has(t))return DF_HI.get(t)}}return null}
/* turn every Hindi (Devanagari) part of a doubt into English study words or Hinglish; other text is left as it is */
function dfDeva(t){t=String(t==null?"":t);if(!/[\u0900-\u097F]/.test(t))return t;
  return t.replace(/[\u0900-\u097F]+(?:[\s\-]+[\u0900-\u097F]+)*/g,run=>{const raw=run.split(/[\s\-\u0964\u0965]+/).filter(Boolean),nm=raw.map(dfHiNorm),out=[];
    for(let i=0;i<nm.length;){let hit=false;
      for(let L=Math.min(3,nm.length-i);L>=2;L--){const k=nm.slice(i,i+L).join(" ");if(DF_HI.has(k)){out.push(DF_HI.get(k));i+=L;hit=true;break}}
      if(hit)continue;const w=nm[i],m=dfHiLook(w);
      if(m)out.push(m);else if(!DF_HI_STOP.has(w)){const r=dfHiRoman(raw[i]);if(r)out.push(r)}i++}
    return " "+out.join(" ")+" "})}
/* the 🎤 button: the browser's own speech recognition (Chrome, Edge, Android, Safari); hidden where it does not exist */
var DFV={rec:null,on:false,skip:null,lang:(()=>{try{return store.get("bph_dfmic","en-IN")==="hi-IN"?"hi-IN":"en-IN"}catch(e){return "en-IN"}})(),tmo:0,err:"",fin:"",tmp:""};
try{BK_LOCAL.add("bph_dfmic")}catch(e){}
function dfvAPI(){return window.SpeechRecognition||window.webkitSpeechRecognition||null}
function dfvBtn(){return DFV.on?`<span class="dfdot" aria-hidden="true"></span> Listening… tap to stop`:"🎤 Speak your doubt"}
function dfvUI(){if(!dfvAPI())return "";const hi=DFV.lang==="hi-IN";
  return `<div class="dfvoice"><button type="button" class="btn ghost dfmic${DFV.on?" on":""}" data-dfmic="1" aria-pressed="${DFV.on}">${dfvBtn()}</button><span class="note dflab" aria-hidden="true">Speak in</span><span class="dflang" role="group" aria-label="Language you will speak in"><button type="button" class="gsc" data-dfml="en-IN" aria-pressed="${!hi}">English / Hinglish</button><button type="button" class="gsc" data-dfml="hi-IN" aria-pressed="${hi}" lang="hi">हिंदी</button></span></div><p class="note dfvmsg" id="dfvMsg" role="status"></p>`}
function dfvMsg(t){const m=document.getElementById("dfvMsg");if(m)m.textContent=t||""}
function dfvPaint(){document.querySelectorAll("[data-dfmic]").forEach(b=>{b.innerHTML=dfvBtn();b.setAttribute("aria-pressed",String(DFV.on));b.classList.toggle("on",DFV.on)})}
function dfvErr(x){return x==="not-allowed"||x==="service-not-allowed"?"The microphone is blocked for this site. Allow it in your browser's site settings (tap 🔒 next to the address), or type your doubt."
  :x==="network"?"Voice needs internet (your browser's speech service does the listening). Type your doubt instead: typed search works offline too."
  :x==="audio-capture"?"No microphone was found. Please type your doubt."
  :x==="language-not-supported"?"Hindi voice isn't available in this browser. Try English / Hinglish, or type your doubt."
  :x==="aborted"?"Stopped."
  :"Didn't hear anything. Tap 🎤 and speak again, or type your doubt."}
function dfvStop(){try{DFV.rec&&DFV.rec.stop()}catch(e){}}
/* stop without searching (leaving the page, switching the language) */
function dfvCancel(note){if(!DFV.rec&&!DFV.on)return;DFV.skip=note==null?"":String(note);try{DFV.rec&&DFV.rec.abort()}catch(e){try{DFV.rec&&DFV.rec.stop()}catch(e2){}}}
function dfvStart(){const R=dfvAPI();if(!R)return;if(DFV.on||DFV.rec){dfvStop();return}
  if(navigator.onLine===false){dfvMsg(dfvErr("network"));return}
  let r;try{r=new R()}catch(e){dfvMsg("Voice input could not start in this browser. Please type your doubt.");return}
  DFV.rec=r;DFV.err="";DFV.fin="";DFV.tmp="";DFV.skip=null;
  try{r.lang=DFV.lang;r.interimResults=true;r.continuous=false;r.maxAlternatives=1}catch(e){}
  r.onstart=()=>{DFV.on=true;dfvPaint();dfvMsg(DFV.lang==="hi-IN"?"Listening… speak your doubt in Hindi.":"Listening… speak your doubt.");tlSay("Listening");clearTimeout(DFV.tmo);DFV.tmo=setTimeout(()=>{try{r.stop()}catch(e){}},15000)};
  r.onresult=e=>{let fin="",tmp="";const L=e&&e.results?e.results:[];for(let i=0;i<L.length;i++){const x=L[i],t=x&&x[0]?String(x[0].transcript||""):"";if(x.isFinal)fin+=t;else tmp+=t}
    DFV.fin=fin;DFV.tmp=tmp;const box=document.getElementById("dfIn");if(box)box.value=(fin+tmp).replace(/\s+/g," ").trim()};
  r.onerror=e=>{DFV.err=(e&&e.error)||"error"};
  r.onend=()=>{clearTimeout(DFV.tmo);DFV.on=false;DFV.rec=null;dfvPaint();if(DFV.skip!=null){dfvMsg(DFV.skip);DFV.skip=null;return}const t=(DFV.fin||DFV.tmp||"").replace(/\s+/g," ").trim();
    if(t&&DFV.err!=="aborted"){const w=[...new Set(dfToks(t))];dfvMsg(`You said: “${t}”${w.length&&/[\u0900-\u097F]/.test(t)?` · searched for: ${w.join(", ")}`:""}`);dfRun(t);return}
    dfvMsg(dfvErr(DFV.err))};
  try{r.start()}catch(e){DFV.rec=null;DFV.on=false;dfvPaint();dfvMsg("Voice input could not start. Please try again, or type your doubt.")}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-dfmic],[data-dfml]");if(!b)return;
  if(b.dataset.dfmic){dfvStart();return}
  DFV.lang=b.dataset.dfml==="hi-IN"?"hi-IN":"en-IN";try{store.set("bph_dfmic",DFV.lang)}catch(err){}
  document.querySelectorAll("[data-dfml]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.dfml===DFV.lang)));
  const m=DFV.lang==="hi-IN"?"Voice language: Hindi (हिंदी). Tap 🎤 to speak.":"Voice language: English / Hinglish. Tap 🎤 to speak.";if(DFV.on||DFV.rec)dfvCancel(m);else dfvMsg(m)});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&(DFV.on||DFV.rec))dfvCancel("Stopped listening.")});

/* ===== 2. Simple notes: Print / Save as PDF ===== */
function snPrintBtn(){return `<button type="button" class="btn ghost small" data-snprint="1">🖨 Print / Save as PDF</button>`}
function snPrintBox(card){const sn=card&&card.querySelector(".sn");if(!sn)return null;
  const key=String(card.id||"").replace(/^[a-z]+-/,""),s=key.split("~")[0],sub=SUBJ[s]?SUBJ[s].name:"",
    nm=((card.querySelector("h2")||{}).textContent||"Simple notes").replace(/:\s*simple notes\s*$/i,"").trim(),c=sn.cloneNode(true);
  c.querySelectorAll("details").forEach(d=>d.setAttribute("open",""));
  c.querySelectorAll("button,input,select,textarea,.fzhint,[hidden]").forEach(e=>e.remove());
  c.querySelectorAll("[role],[tabindex],[id],[aria-label]").forEach(e=>{["role","tabindex","id","aria-label"].forEach(a=>e.removeAttribute(a))});
  c.querySelectorAll(".ttsread").forEach(e=>e.classList.remove("ttsread"));
  let col="";try{col=getComputedStyle(card).getPropertyValue("--c").trim()}catch(e){}
  const box=document.createElement("div");box.id="snPrint";box.className="snprint";box.setAttribute("aria-hidden","true");if(SUBJ[s])box.style.setProperty("--c",/^(#|rgb)/.test(col)?`color-mix(in srgb,${col} 72%,#000)`:C(s));
  box.innerHTML=`<header class="snph"><p class="snpb">Class 9–12 Study Hub</p><h1>${escH(nm)}</h1><p class="snps">${escH(CLSNAME())}${sub?" · "+escH(sub):""} · Simple notes</p></header>`;
  box.appendChild(c);
  box.insertAdjacentHTML("beforeend",`<footer class="snpf">class12-prep-hub.vercel.app · Notes in easy words. Diagrams are simplified. Printed ${new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}.</footer>`);
  return {box,nm,col}}
function snCSS(){let out="";try{for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}if(!rs)continue;
  for(const r of rs){const sel=r.selectorText||"";if(r.type===1&&/\.(sn|snp\w*|dg\w*|m(?:th|fr|nu|de|sl|rt|rd|x))\b|\.sn[a-z]/.test(sel)&&!/html\[data-tsz\]/.test(sel))out+=r.cssText+"\n"}}}catch(e){}return out}
/* phones and in-app browsers without printing: a printable copy of the notes (with the diagrams) is downloaded instead */
function snDownload(P){const col=P.col||"#2563eb",
  css=`:root{--ink:#111;--muted:#444;--line:#bbb;--surface:#fff;--surface-2:#f5f5f7;--bg:#fff;--hl:#2563eb;--display:system-ui,-apple-system,"Segoe UI",Arial,sans-serif;--body:system-ui,-apple-system,"Segoe UI",Arial,sans-serif;--c:color-mix(in srgb,${col} 78%,#000)}
body{font:15px/1.6 var(--body);color:var(--ink);background:#fff;max-width:820px;margin:20px auto;padding:0 16px}.snph h1{font:800 24px/1.25 var(--display);margin:2px 0 4px}.snpb{margin:0;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#555}.snps{margin:0 0 10px;color:#444}.snpf{margin-top:18px;padding-top:8px;border-top:1px solid #bbb;font-size:12px;color:#555}
.sn{max-width:none}.sn .snfig .dgfig svg{min-width:0!important}@media print{body{margin:0;max-width:none}}`,
  html='<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escH(P.nm)+' – simple notes</title><style>'+css+snCSS()+'</style></head><body>'+P.box.innerHTML+'<script>addEventListener("load",function(){setTimeout(function(){try{print()}catch(e){}},600)})<\/script></body></html>',
  fname=(P.nm.replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"")||"chapter")+"-simple-notes.html";
  const ns=typeof DLNS!=="undefined"&&DLNS;
  saveFile(fname,html,"text/html").then(ok=>alertBox(ok?(ns?"Printable notes saved. Open the file in Chrome: the print screen opens by itself. Choose 'Save as PDF'.":"Printing doesn't open here, so a printable copy of these notes was downloaded. Open it from Downloads in Chrome: the print screen opens by itself. Choose 'Save as PDF'."):"Printing is blocked here. Open the site in Chrome (not inside WhatsApp) and try again."))}
function snPrintEnd(){document.body.classList.remove("snprinting");const b=document.getElementById("snPrint");if(b)b.remove()}
function snPrint(btn){const card=btn&&btn.closest(".sncard"),P=snPrintBox(card);if(!P)return;snPrintEnd();
  document.body.appendChild(P.box);document.body.classList.add("snprinting");
  let fired=false;const on=()=>{fired=true},after=()=>{window.removeEventListener("afterprint",after);snPrintEnd()};
  window.addEventListener("beforeprint",on,{once:true});window.addEventListener("afterprint",after);
  try{window.print()}catch(e){}
  setTimeout(()=>{window.removeEventListener("beforeprint",on);if(fired){setTimeout(after,60000);return}
    window.removeEventListener("afterprint",after);snPrintEnd();snDownload(P)},1200)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-snprint]");if(!b)return;e.preventDefault();snPrint(b)});

/* ===== 3. App shortcuts (manifest): ./#daily opens today's practice set ===== */
function p2Alias(id){if(id==="daily")return (typeof MODE!=="undefined"&&MODE!=="board")?"xdaily":"quiz";return id}

/* ===== 4. Weekly report photo (like the result card) ===== */
function wkData(){const D=stDays(7),P=stDays(14).slice(0,7),by={};
  const sum=(L,acc)=>{let t=0;L.forEach(x=>{const r=TIMEST[x.k];if(r&&r.s&&typeof r.s==="object")Object.entries(r.s).forEach(([k,v])=>{if(typeof v!=="number"||!(v>0))return;if(acc)acc[k]=(acc[k]||0)+v;t+=v})});return t};
  const tot=sum(D,by),prev=sum(P,null);let qn=0,qc=0,xp=0,steps=0,rnd=0;
  D.forEach(x=>{const q=qlog[x.k];if(q){qn+=q.n||0;qc+=q.c||0}const d=XP9&&XP9.d&&XP9.d[x.k];if(d){xp+=d.xp||0;steps+=d.step||0;rnd+=d.rnd||0}});
  const wk=Date.now()-7*864e5;let md=0;try{Object.values(MEDAL||{}).forEach(v=>{if(v&&typeof v==="object"&&v.at>=wk&&v.l>=1&&v.l<=3)md++})}catch(e){}
  const g=GOALM(),days=D.map(x=>({k:x.k,d:x.d,m:minOf(timeOn(x.k))})),met=days.filter(x=>x.m>=g).length,
    subs=Object.entries(by).filter(([k,v])=>k!=="_"&&SUBJ[k]&&v>=60).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v])=>({k,n:SUBJ[k].name,m:minOf(v)}));
  let st=0;try{st=streak()}catch(e){}let fm=0,fs=0;try{const ks=new Set(D.map(x=>x.k));D.forEach(x=>{const r=slog[x.k];if(r&&typeof r==="object")fm+=Object.values(r).reduce((a,b)=>a+(+b||0),0)});if(typeof FMLOG!=="undefined")fs=FMLOG.filter(x=>ks.has(x.d)).length}catch(e){}
  const F2=typeof FMLOG!=="undefined";return Object.assign({days,tot:minOf(tot),prev:minOf(prev),qn,qc,xp,steps,rnd,md,g,met,subs,st,any:tot>=60||qn>0||xp>0||steps>0||rnd>0||(F2&&fm>0)},F2?{fm:Math.round(fm),fs}:{})}
function wkCol(k){let c="";try{c=getComputedStyle(document.documentElement).getPropertyValue("--"+k).trim()}catch(e){}
  let m=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c);if(!m)return "#22E1FF";let h=m[1];if(h.length===3)h=h.split("").map(z=>z+z).join("");
  let r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);const L=(0.2126*r+0.7152*g+0.0722*b)/255;
  if(L<0.55){const f=Math.min(0.6,0.55-L+0.25);r=Math.round(r+(255-r)*f);g=Math.round(g+(255-g)*f);b=Math.round(b+(255-b)*f)}return `rgb(${r},${g},${b})`}
async function wkDraw(Wd,noLogo){const W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d");
  await rcFonts();const DF2="'Space Grotesk','Bricolage Grotesque','Segoe UI',system-ui,sans-serif",BF="Figtree,'Segoe UI',system-ui,sans-serif";
  x.fillStyle="#04060F";x.fillRect(0,0,W,H);
  let g=x.createRadialGradient(170,140,0,170,140,760);g.addColorStop(0,"rgba(34,225,255,.30)");g.addColorStop(1,"rgba(34,225,255,0)");x.fillStyle=g;x.fillRect(0,0,W,H);
  g=x.createRadialGradient(930,1220,0,930,1220,820);g.addColorStop(0,"rgba(168,85,247,.32)");g.addColorStop(1,"rgba(168,85,247,0)");x.fillStyle=g;x.fillRect(0,0,W,H);
  rcRound(x,56,56,W-112,H-112,44);x.fillStyle="rgba(255,255,255,.045)";x.fill();x.lineWidth=2;x.strokeStyle="rgba(255,255,255,.12)";x.stroke();
  const logo=noLogo?null:await rcLogo();if(logo)x.drawImage(logo,108,104,92,92);
  const tx=logo?222:108,fd=d=>d.toLocaleDateString("en-IN",{day:"numeric",month:"short"});x.textBaseline="alphabetic";x.textAlign="left";
  x.fillStyle="#FFFFFF";x.font=`700 40px ${DF2}`;x.fillText("Class 9–12 Study Hub",tx,146);
  x.fillStyle="rgba(255,255,255,.62)";x.font=`500 27px ${BF}`;x.fillText(`My study week · ${fd(Wd.days[0].d)} – ${fd(Wd.days[6].d)}`,tx,186);
  /* total time and change from last week */
  x.fillStyle="#22E1FF";x.font=`700 26px ${BF}`;x.fillText("LAST 7 DAYS",108,268);
  x.fillStyle="#FFFFFF";x.font=`700 104px ${DF2}`;x.fillText(hmShort(Wd.tot),102,372);
  x.fillStyle="rgba(255,255,255,.78)";x.font=`600 30px ${BF}`;x.fillText("studied in the app",108,418);
  const dm=Wd.tot-Wd.prev;let dl,dc;
  if(Wd.prev===0)dl=Wd.tot>0?"A great start!":"",dc="#22E1FF";else if(dm>0)dl=`▲ ${hmShort(dm)} more than last week`,dc="#4ADE80";else if(dm<0)dl=`▼ ${hmShort(-dm)} less than last week`,dc="#FBBF24";else dl="Same as last week",dc="rgba(255,255,255,.78)";
  if(dl){x.fillStyle=dc;x.font=`700 30px ${BF}`;x.fillText(dl,108,464)}
  /* goal ring: days the daily goal was met */
  const rx=W-206,ry=350,R=84;x.lineCap="round";x.lineWidth=24;x.strokeStyle="rgba(255,255,255,.10)";x.beginPath();x.arc(rx,ry,R,0,Math.PI*2);x.stroke();
  if(Wd.met>0){g=x.createLinearGradient(rx-R,ry-R,rx+R,ry+R);g.addColorStop(0,"#22E1FF");g.addColorStop(1,"#A855F7");x.strokeStyle=g;x.beginPath();x.arc(rx,ry,R,-Math.PI/2,-Math.PI/2+Math.PI*2*Wd.met/7);x.stroke()}
  x.textAlign="center";x.fillStyle="#FFFFFF";x.font=`700 54px ${DF2}`;x.fillText(`${Wd.met}/7`,rx,ry+18);
  x.fillStyle="rgba(255,255,255,.72)";x.font=`600 24px ${BF}`;x.fillText(`days goal met (${hmShort(Wd.g)})`,rx,ry+R+50);
  /* bars: study time each day, dashed line = daily goal */
  const L0=108,CW=W-216,top=566,bot=726,gap=22,bw=Math.floor((CW-6*gap)/7),mx=Math.max(Wd.g,...Wd.days.map(d=>d.m),1);
  x.textAlign="left";x.fillStyle="rgba(255,255,255,.85)";x.font=`700 26px ${BF}`;x.fillText("Study time each day",L0,528);
  x.textAlign="right";x.fillStyle="rgba(255,255,255,.6)";x.font=`500 22px ${BF}`;x.fillText(`dashed line = goal ${hmShort(Wd.g)}`,L0+CW,528);
  Wd.days.forEach((d,i)=>{const bx=L0+i*(bw+gap),h=Math.round((bot-top)*d.m/mx);
    rcRound(x,bx,top,bw,bot-top,14);x.fillStyle="rgba(255,255,255,.06)";x.fill()});
  const gy=Math.round(bot-(bot-top)*Wd.g/mx);x.setLineDash([12,9]);x.strokeStyle="rgba(255,255,255,.55)";x.lineWidth=2;x.beginPath();x.moveTo(L0-6,gy);x.lineTo(L0+CW+6,gy);x.stroke();x.setLineDash([]);
  Wd.days.forEach((d,i)=>{const bx=L0+i*(bw+gap),h=Math.round((bot-top)*d.m/mx);
    if(h>0){const hh=Math.max(h,10);g=x.createLinearGradient(0,bot-hh,0,bot);g.addColorStop(0,d.m>=Wd.g?"#22E1FF":"rgba(34,225,255,.75)");g.addColorStop(1,d.m>=Wd.g?"#A855F7":"rgba(168,85,247,.6)");
      rcRound(x,bx,bot-hh,bw,hh,Math.min(14,hh/2));x.fillStyle=g;x.fill();
      x.textAlign="center";x.fillStyle="#FFFFFF";x.font=`700 21px ${BF}`;x.fillText(hmShort(d.m),bx+bw/2,Math.max(top-8,bot-hh-10))}
    x.textAlign="center";x.fillStyle=i===6?"#22E1FF":"rgba(255,255,255,.7)";x.font=`${i===6?700:600} 22px ${BF}`;
    x.fillText(i===6?"Today":d.d.toLocaleDateString("en-IN",{weekday:"short"}),bx+bw/2,bot+34)});
  /* tiles (two more when Focus Mode 2.0 is in the app) */
  const F2=typeof FMLOG!=="undefined",acc=Wd.qn?Math.round(Wd.qc*100/Wd.qn)+"%":"–",T=[[Wd.qn.toLocaleString("en-IN"),Wd.qn===1?"question answered":"questions answered"],[acc,"answers right"],[Wd.xp.toLocaleString("en-IN"),"XP earned"],
    [String(Wd.st),"day streak"],...(F2?[[Wd.fm?hmShort(Wd.fm):"0m","on focus timer"],[String(Wd.fs),Wd.fs===1?"focus session":"focus sessions"]]:[]),[String(Wd.steps),Wd.steps===1?"course step":"course steps"],[String(Wd.md),Wd.md===1?"new medal":"new medals"]],nc=F2?4:3,gp=F2?16:20,tw=Math.floor((CW-(nc-1)*gp)/nc),th=92;
  T.forEach(([v,l],i)=>{const c=i%nc,r=Math.floor(i/nc),X=L0+c*(tw+gp),Y=794+r*(th+16),px=F2?18:22;rcRound(x,X,Y,tw,th,18);x.fillStyle="rgba(255,255,255,.06)";x.fill();x.strokeStyle="rgba(255,255,255,.10)";x.lineWidth=2;x.stroke();
    x.textAlign="left";x.fillStyle="#FFFFFF";x.font=`700 ${F2?34:40}px ${DF2}`;x.fillText(F2?rcWrap(x,v,tw-36,1)[0]:v,X+px,Y+(F2?46:48));x.fillStyle="rgba(255,255,255,.66)";x.font=`500 ${F2?19:21}px ${BF}`;x.fillText(rcWrap(x,l,tw-(F2?36:44),1)[0],X+px,Y+(F2?76:78))});
  /* top subjects */
  let y=1046;
  if(Wd.subs.length){x.textAlign="left";x.fillStyle="rgba(255,255,255,.85)";x.font=`700 26px ${BF}`;x.fillText("Top subjects",L0,y);y+=18;const mxs=Wd.subs[0].m||1;
    Wd.subs.forEach(sb=>{const col=wkCol(sb.k);x.fillStyle=col;x.beginPath();x.arc(L0+10,y+22,9,0,Math.PI*2);x.fill();
      x.fillStyle="#FFFFFF";x.font=`600 25px ${BF}`;x.textAlign="left";x.fillText(rcWrap(x,sb.n,300,1)[0],L0+32,y+31);
      const bx=L0+350,bw2=CW-350-130;rcRound(x,bx,y+12,bw2,20,10);x.fillStyle="rgba(255,255,255,.08)";x.fill();rcRound(x,bx,y+12,Math.max(20,Math.round(bw2*sb.m/mxs)),20,10);x.fillStyle=col;x.fill();
      x.textAlign="right";x.fillStyle="#FFFFFF";x.font=`700 25px ${DF2}`;x.fillText(hmShort(sb.m),L0+CW,y+31);y+=46})}
  else{x.textAlign="center";x.fillStyle="rgba(255,255,255,.7)";x.font=`600 28px ${BF}`;x.fillText("Every day of study adds up. Keep going!",W/2,1110)}
  x.textAlign="center";x.fillStyle="rgba(255,255,255,.55)";x.font=`500 26px ${BF}`;x.fillText("Study free: class12-prep-hub.vercel.app",W/2,H-108);x.textAlign="left";
  return cv}
function wkBtn(){let W0=null;try{W0=wkData()}catch(e){}if(!W0||!W0.any)return `<p class="note wknote">Your weekly report photo appears here once you study this week.</p>`;
  return `<div class="row wkrow"><button type="button" class="btn ghost small" data-wkcard="1">📸 Weekly report photo</button><span class="note">A picture of this week's study to share or save.</span></div>`}
async function wkOpen(from){let Wd=null;try{Wd=wkData()}catch(e){}if(!Wd||!Wd.any)return;rcClose();RC.from=from||document.activeElement;
  const ov=document.createElement("div");ov.id="rcModal";ov.className="rcmodal";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-labelledby","rcTitle");
  ov.innerHTML=`<div class="rcbox"><div class="rchead"><h2 id="rcTitle">Your weekly report photo</h2><button type="button" class="gsx" data-rcclose="1" aria-label="Close">✕</button></div><div class="rcimg"><p class="note">Making your photo…</p></div><div class="row rcbtns"></div><p class="note rcnote">Share it only with people you know. The photo shows your study time and scores for the last 7 days, never your name or account.</p></div>`;
  document.body.appendChild(ov);document.body.classList.add("rcopen");try{ov.querySelector("[data-rcclose]").focus()}catch(e){}
  let blob=null;try{blob=await rcBlob(await wkDraw(Wd))}catch(e){try{blob=await rcBlob(await wkDraw(Wd,1))}catch(e2){blob=null}}
  if(!document.body.contains(ov))return;
  if(!blob){ov.querySelector(".rcimg").innerHTML=`<p class="note">Sorry, this browser could not make the picture.</p>`;return}
  RC.blob=blob;RC.url=URL.createObjectURL(blob);let share=false;
  try{const file=new File([blob],"study-hub-week.png",{type:"image/png"});share=!!(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]}))}catch(e){}
  const alt=`Weekly report: ${hmShort(Wd.tot)} studied in the last 7 days, daily goal met on ${Wd.met} of 7 days, ${Wd.qn} questions answered${typeof FMLOG!=="undefined"?`, ${Wd.fm?hmShort(Wd.fm):"0m"} on the focus timer`:""}.`;
  ov.querySelector(".rcimg").innerHTML=`<img src="${RC.url}" alt="${escH(alt)}" width="1080" height="1350">`;
  ov.querySelector(".rcbtns").innerHTML=`${share?`<button type="button" class="btn" data-wkshare="1">📤 Share (WhatsApp…)</button>`:""}<a class="btn ${share?"ghost":""}" href="${RC.url}" download="study-hub-week.png">⬇ Save image</a><button type="button" class="btn ghost" data-rcclose="1">Close</button>`;
  tlSay("Your weekly report photo is ready")}
document.addEventListener("click",async e=>{const b=e.target.closest("[data-wkcard],[data-wkshare]");if(!b)return;
  if(b.dataset.wkcard){wkOpen(b);return}
  if(RC.blob){const file=new File([RC.blob],"study-hub-week.png",{type:"image/png"});try{await navigator.share({files:[file],title:"My study week",text:"My study week on Class 9–12 Study Hub"})}catch(err){}}});

/* ===== 5. Board exam timetable: countdown to every paper + a day-wise plan up to the last paper (Classes 10 and 12, board mode) ===== */
function uiL(en,hi){return typeof UIL!=="undefined"&&UIL.on?hi:en}
var BT_SRC="CBSE date sheet for the 2027 Board Examinations, released on 6 Nov 2026 (cbse.gov.in)";
var BTT={all:false,msg:""},btPlan=store.get("bph_btplan",null),btDone=store.get("bph_btdone",{});
if(!btDone||typeof btDone!=="object"||Array.isArray(btDone))btDone={};
if(btPlan&&(typeof btPlan!=="object"||!Array.isArray(btPlan.days)))btPlan=null;
function btOn(){return typeof MODE!=="undefined"&&MODE==="board"&&BOARDCLS()}
function btT0(){const t=new Date();t.setHours(0,0,0,0);return t}
function btDK(base,n){const d=new Date(base);d.setDate(d.getDate()+n);return dateKey(d)}
function btDiff(a,b){return Math.round((new Date(b+"T00:00:00")-new Date(a+"T00:00:00"))/864e5)}
function btNice(k,o){try{return new Date(k+"T00:00:00").toLocaleDateString(uiL("en-IN","hi-IN"),o||{weekday:"short",day:"numeric",month:"short"})}catch(e){return k}}
/* every paper of this class and stream that has a date, in date order */
function btPapers(){return KEYS.filter(s=>SUBJ[s]&&typeof dates[s]==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(dates[s])).map(s=>({s,d:dates[s],own:dates[s]!==(DEF_DATES[s]||"")}))
  .sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:KEYS.indexOf(a.s)-KEYS.indexOf(b.s))}
function btSig(){return btPapers().map(p=>p.s+":"+p.d).join(",")}
function btGroups(P){const G=[];P.forEach(p=>{const g=G[G.length-1];if(g&&g.d===p.d)g.ss.push(p.s);else G.push({d:p.d,ss:[p.s]})});return G}
function btNames(ss){return ss.map(s=>SUBJ[s].name).join(" / ")}
/* items: ["c",subject,chapter,again] chapter · ["m",subject] sample paper · ["f",subject,part] final revision · ["e",subject] the paper */
function btMake(hours){const t0=btT0(),tk=dateKey(t0),P=btPapers().filter(p=>p.d>=tk);if(!P.length)return null;
  const G=btGroups(P),perDay=Math.max(1,Math.round(hours/1.5)),days=[],subs=[...new Set(P.map(p=>p.s))];
  const acc=k=>{const v=att[k];return v&&v[1]>=3?v[0]/v[1]:null},wOf=(s,n)=>{const a=acc(s+"|"+n);return a===null?1:a<0.5?2:a<0.75?1.5:0.6};
  const n1=btDiff(tk,G[0].d);let cap=0,heavy=false;
  if(n1>0){const fin=Math.min(2,n1),span=n1-fin,mock=new Set();if(span>=10)for(let i=6;i<span;i+=7)mock.add(i);const study=span-mock.size;
    const per={};subs.forEach(s=>{per[s]=ALLCH(s).map((n,i)=>({s,i,w:wOf(s,n)}))});
    const order=[];let left=true;while(left){left=false;subs.forEach(s=>{const q=per[s];if(q&&q.length){order.push(q.shift());left=true}})}
    const slots=[];order.forEach(x=>{slots.push(x);if(x.w>=1.5)slots.push(Object.assign({},x,{again:1}))});
    cap=study>0?Math.max(perDay,Math.ceil(slots.length/study)):0;heavy=cap>perDay;let p=0,mk=0;
    for(let i=0;i<span;i++){const d=btDK(t0,i);
      if(mock.has(i)){days.push({d,k:"mock",items:[["m",subs[mk%subs.length]]]});mk++;continue}
      const it=slots.slice(p,p+cap);p+=cap;days.push({d,k:"study",items:it.map(x=>["c",x.s,x.i,x.again?1:0])})}
    for(let i=span;i<n1;i++)days.push({d:btDK(t0,i),k:"final",items:G[0].ss.map(s=>["f",s,i===n1-1?2:1])})}
  G.forEach((g,j)=>{days.push({d:g.d,k:"exam",items:g.ss.map(s=>["e",s])});const nx=G[j+1];if(!nx)return;const gap=btDiff(g.d,nx.d)-1;if(gap<1)return;
    const ch=[];const per=nx.ss.map(s=>ALLCH(s).map((n,i)=>[s,i]));let left=true;while(left){left=false;per.forEach(q=>{if(q.length){ch.push(q.shift());left=true}})}
    if(gap===1){days.push({d:btDK(new Date(g.d+"T00:00:00"),1),k:"final",items:[...ch.map(([s,i])=>["c",s,i,1]),...nx.ss.map(s=>["f",s,2])]});return}
    const rd=gap-1,c2=Math.max(1,Math.ceil(ch.length/rd));
    for(let i=0;i<rd;i++){const it=ch.slice(i*c2,(i+1)*c2);days.push({d:btDK(new Date(g.d+"T00:00:00"),1+i),k:"rev",items:it.length?it.map(([s,i2])=>["c",s,i2,1]):nx.ss.map(s=>["m",s])})}
    days.push({d:btDK(new Date(g.d+"T00:00:00"),gap),k:"final",items:nx.ss.map(s=>["f",s,2])})});
  return {v:1,cls:CLS,mode:"board",sig:btSig(),hours,made:Date.now(),cap,heavy,days}}
function btItem(it,d,j,next){const id=`bt-${d}-${j}`,k=d+"|"+j,ck=btDone[k]?"checked":"",S=SUBJ[it[1]];if(!S)return "";
  const lab=(txt,sub)=>`<label class="p2item btitem" for="${id}" style="--c:${C(it[1])}"><input type="checkbox" id="${id}" data-bt="${k}" ${ck}> <span>${txt}</span><small>${sub}</small></label>`;
  if(it[0]==="c"){const n=ALLCH(it[1])[it[2]];return n?lab(`${it[3]?uiL("Revise: ","रिवाइज़: "):""}${escH(n)}`,escH(S.name)):""}
  if(it[0]==="m")return lab(uiL(`Sample paper: write one full ${escH(S.name)} paper in 3 hours, then check it and note your mistakes`,`सैंपल पेपर: ${escH(S.name)} का एक पूरा पेपर 3 घंटे में लिखें, फिर जाँचें और अपनी गलतियाँ नोट करें`),escH(S.name));
  if(it[0]==="f")return lab(it[2]===2?uiL(`Last day before ${escH(S.name)}: formula sheet, diagrams, your revision list. Keep the admit card and pens ready. Sleep early.`,`${escH(S.name)} से पहले का आख़िरी दिन: फ़ॉर्मूला शीट, डायग्राम, अपनी रिवीज़न लिस्ट। एडमिट कार्ड और पेन तैयार रखें। जल्दी सोएँ।`):uiL(`Final revision of ${escH(S.name)}: every chapter quickly, then one sample paper`,`${escH(S.name)} का फ़ाइनल रिवीज़न: हर चैप्टर जल्दी से, फिर एक सैंपल पेपर`),escH(S.name));
  if(it[0]==="e")return `<div class="btexam" style="--c:${C(it[1])}"><b>📝 ${escH(S.name)} ${uiL("paper","पेपर")}</b><span>${uiL(`10:30 am · read the whole paper in the 15-minute reading time first${next?`. After the paper: rest, don't discuss answers, then start ${escH(next)}.`:". This is your last paper. All the best!"}`,`सुबह 10:30 · पहले 15 मिनट के रीडिंग टाइम में पूरा पेपर पढ़ें${next?`। पेपर के बाद: आराम करें, जवाबों पर बहस न करें, फिर ${escH(next)} शुरू करें।`:"। यह आपका आख़िरी पेपर है। शुभकामनाएँ!"}`)}</span></div>`;
  return ""}
function btPlanHTML(){const tk=dateKey(btT0()),P=btPlan,G=btGroups(btPapers());
  const nextOf=d=>{const g=G.find(x=>x.d>d);return g?btNames(g.ss):""};
  const show=P.days.filter(d=>d.d>=tk||(d.k!=="exam"&&d.items.some((x,j)=>x[0]!=="e"&&!btDone[d.d+"|"+j])));
  const tot=P.days.reduce((a,d)=>a+d.items.filter(x=>x[0]!=="e").length,0),dn=P.days.reduce((a,d)=>a+d.items.filter((x,j)=>x[0]!=="e"&&btDone[d.d+"|"+j]).length,0),
    lim=BTT.all?show.length:Math.min(show.length,21),KL={study:"Study",mock:"Mock day",final:"Final revision",rev:"Revision",exam:"Paper day"};
  return `<div class="card"><div class="row" style="justify-content:space-between"><b class="btprog">${dn} of ${tot} tasks done</b><span class="note" style="margin:0">${P.heavy?uiL(`${P.cap} chapters a day to finish in time. Start with weak and high-marks chapters.`,`समय पर पूरा करने के लिए रोज़ ${P.cap} चैप्टर। कमज़ोर और ज़्यादा अंक वाले चैप्टर से शुरू करें।`):""}</span></div><div class="bar" style="margin-top:6px"><i style="width:${tot?Math.round(dn*100/tot):0}%"></i></div></div>
  <div class="card"><h2>Day by day</h2><div class="plan2 btplan">${show.slice(0,lim).map(d=>`<div class="p2day btday k-${d.k}${d.d===tk?" today":""}${d.d<tk?" late":""}"><div class="p2d">${d.d===tk?"Today":btNice(d.d)} <span class="bttag">${KL[d.k]||""}</span></div>${d.items.map((x,j)=>btItem(x,d.d,j,d.k==="exam"?nextOf(d.d):"")).join("")}</div>`).join("")}</div>
  ${show.length>lim?`<div class="row" style="margin-top:10px"><button type="button" class="btn ghost small" data-btall="1">Show all ${show.length} days</button></div>`:""}</div>`}
function renderBtime(){const box=document.getElementById("btBox");if(!box)return;
  if(!btOn()){box.innerHTML=`<div class="card"><h2>For Class 10 and 12 board exams</h2><p>${uiL("This timetable is made from the CBSE board exam dates, so it is for Class 10 and Class 12 in board exam mode.","यह टाइमटेबल CBSE बोर्ड परीक्षा की तिथियों से बनता है, इसलिए यह बोर्ड मोड में क्लास 10 और 12 के लिए है।")}</p><div class="row"><button class="btn small" data-go="myplan">My study plan</button><button class="btn ghost small" data-go="${typeof MODE!=="undefined"&&MODE!=="board"?"xhome":"home"}">Home</button></div></div>`;return}
  const tk=dateKey(btT0()),P=btPapers(),G=btGroups(P),up=G.filter(g=>g.d>=tk),nod=KEYS.filter(s=>SUBJ[s]&&!P.some(p=>p.s===s)),own=P.some(p=>p.own);
  let h="";
  if(!P.length)h+=`<div class="card"><h2>No exam dates yet</h2><p>${uiL("Add your paper dates in Exam info, then come back here.","परीक्षा जानकारी में अपने पेपर की तिथियाँ डालें, फिर यहाँ आएँ।")}</p><button class="btn small" data-go="examinfo">Set exam dates</button></div>`;
  else if(!up.length)h+=`<div class="card btcount"><h2>All your papers are over 🎉</h2><p>${uiL("Well done! Your results come from CBSE. Keep an eye on cbse.gov.in.","शाबाश! आपका रिज़ल्ट CBSE देगा। cbse.gov.in देखते रहें।")}</p></div>`;
  else{const f=up[0],l=up[up.length-1],df=btDiff(tk,f.d),dl=btDiff(tk,l.d);
    h+=`<div class="card btcount"><div class="btbig"><b>${df===0?uiL("Today","आज"):df}</b><span>${df===0?uiL(`${escH(btNames(f.ss))} paper today. All the best!`,`आज ${escH(btNames(f.ss))} का पेपर है। शुभकामनाएँ!`):uiL(`day${df===1?"":"s"} to your ${G[0]===f?"first":"next"} paper: <b>${escH(btNames(f.ss))}</b>, ${btNice(f.d,{weekday:"long",day:"numeric",month:"long"})}`,`दिन बाकी, आपके ${G[0]===f?"पहले":"अगले"} पेपर में: <b>${escH(btNames(f.ss))}</b>, ${btNice(f.d,{weekday:"long",day:"numeric",month:"long"})}`)}</span></div>
    ${up.length>1?`<p class="note" style="margin:8px 0 0">${uiL(`${dl} days to your last paper: <b>${escH(btNames(l.ss))}</b>, ${btNice(l.d,{day:"numeric",month:"long"})}.`,`आख़िरी पेपर में ${dl} दिन: <b>${escH(btNames(l.ss))}</b>, ${btNice(l.d,{day:"numeric",month:"long"})}।`)}</p>`:""}</div>`}
  if(P.length){h+=`<div class="card"><h2>Your board papers</h2><ol class="btlist">${G.map((g,j)=>{const dd=btDiff(tk,g.d),past=dd<0,nx=G[j+1],gap=nx?btDiff(g.d,nx.d)-1:0,ow=g.ss.some(s=>P.find(p=>p.s===s).own);
      return `<li class="btrow${past?" done":""}${dd===0?" now":""}" style="--c:${C(g.ss[0])}"><span class="btdate"><b>${btNice(g.d,{day:"numeric"})}</b><small>${btNice(g.d,{month:"short"})}</small></span><span class="btname"><b>${escH(btNames(g.ss))}</b><small>${btNice(g.d,{weekday:"long"})} · ${uiL("10:30 am","सुबह 10:30")}${ow?uiL(" · your date"," · आपकी तारीख़"):""}</small></span><span class="btleft">${past?"Done ✓":dd===0?"Today":dd===1?"Tomorrow":dd+" days"}</span></li>${nx&&gap>0?`<li class="btgap">${gap} day${gap>1?"s":""} to prepare for ${escH(btNames(nx.ss))}</li>`:""}`}).join("")}</ol>
    ${nod.length?`<p class="note">${uiL("No date set for ","इनकी तारीख़ नहीं डाली गई: ")}${nod.map(s=>escH(SUBJ[s].name)).join(", ")}. <button type="button" class="linkbtn" data-go="examinfo">Add it in Exam info</button></p>`:""}
    <p class="note btsrc">${uiL(`Dates: ${BT_SRC}. Papers start at 10:30 am.${own?" Dates marked “your date” were changed by you in Exam info.":""} Always check your admit card and cbse.gov.in for any change.${CLS==="10"?" Class 10 also has a second, optional board exam in May; its dates are not out yet, so it is not in this timetable.":""}`,`तिथियाँ: 2027 बोर्ड परीक्षाओं की CBSE डेट शीट, 6 नवंबर 2026 को जारी (cbse.gov.in)। पेपर सुबह 10:30 बजे शुरू होते हैं।${own?" “आपकी तारीख़” वाली तिथियाँ आपने परीक्षा जानकारी में बदली हैं।":""} किसी भी बदलाव के लिए अपना एडमिट कार्ड और cbse.gov.in ज़रूर देखें।${CLS==="10"?" क्लास 10 की मई में एक दूसरी, वैकल्पिक बोर्ड परीक्षा भी है; उसकी तिथियाँ अभी नहीं आईं, इसलिए वह इस टाइमटेबल में नहीं है।":""}`)}</p>
    <div class="row"><button type="button" class="btn ghost small" data-go="examinfo">Edit dates</button></div></div>`}
  if(up.length){const valid=btPlan&&btPlan.cls===CLS&&btPlan.mode==="board"&&btPlan.days.length,old=valid&&btPlan.sig!==btSig();
    h+=`<div class="card"><h2>${valid?"Your day-wise timetable":"Make my day-wise timetable"}</h2><p class="note" style="margin-top:0">${uiL("Up to your first paper: every chapter of your subjects, weak chapters twice, a sample-paper day every week, and the last 2 days for your first paper. Between papers: the free days before each paper go to that subject.","पहले पेपर तक: आपके विषयों का हर चैप्टर, कमज़ोर चैप्टर दो बार, हर हफ़्ते एक सैंपल पेपर का दिन, और आख़िरी 2 दिन पहले पेपर के लिए। पेपरों के बीच: हर पेपर से पहले के खाली दिन उसी विषय के लिए।")}</p>
    ${old?`<p class="btwarn" role="note">${uiL("Your exam dates or subjects changed after this timetable was made. Rebuild it to use the new dates.","यह टाइमटेबल बनने के बाद आपकी परीक्षा तिथियाँ या विषय बदले हैं। नई तिथियों के लिए इसे दोबारा बनाएँ।")}</p>`:""}
    <div class="row"><label for="btHrs">Hours a day <select id="btHrs">${[1,2,3,4,5,6,8].map(n=>`<option ${n===(valid?btPlan.hours:3)?"selected":""}>${n}</option>`).join("")}</select></label><button type="button" class="btn small" data-btmake="1">${valid?"Rebuild timetable":"Make timetable"}</button>${valid?`<button type="button" class="btn ghost small" data-btprint="1">🖨 Print / Save as PDF</button>`:""}</div><p class="note" id="btSay" role="status">${escH(BTT.msg)}</p></div>`;
    if(valid)h+=btPlanHTML();
    h+=`<div class="card"><h2>Exam day checklist</h2><ul class="btcheck">${uiL(["Night before: admit card, pens, pencil, eraser, scale (geometry box for Maths), a clear water bottle. Check your admit card for what is allowed.","Reach the centre early: the reporting time is on your admit card.","Use the 15-minute reading time to read the whole paper and plan which questions to do first.","Keep the last 10 minutes to check your answers."],["पिछली रात: एडमिट कार्ड, पेन, पेंसिल, रबर, स्केल (मैथ्स के लिए ज्यामिति बॉक्स), पारदर्शी पानी की बोतल। क्या ले जा सकते हैं, यह एडमिट कार्ड पर देखें।","सेंटर जल्दी पहुँचें: पहुँचने का समय एडमिट कार्ड पर लिखा है।","15 मिनट के रीडिंग टाइम में पूरा पेपर पढ़ें और तय करें कि कौन-से प्रश्न पहले करने हैं।","आख़िरी 10 मिनट जवाब जाँचने के लिए रखें।"]).map(t=>`<li>${t}</li>`).join("")}</ul></div>`}
  box.innerHTML=h;BTT.msg=""}
document.addEventListener("click",e=>{const b=e.target.closest("[data-btmake],[data-btall],[data-btprint]");if(!b)return;
  if(b.dataset.btmake){const hr=+((document.getElementById("btHrs")||{}).value||3)||3,p=btMake(hr);if(!p){BTT.msg=uiL("No papers left to plan.","प्लान करने के लिए कोई पेपर बाकी नहीं।");renderBtime();return}
    btPlan=p;btDone={};store.set("bph_btplan",btPlan);store.set("bph_btdone",btDone);BTT.all=false;BTT.msg=uiL(`Timetable ready: ${p.days.length} days, up to your last paper.`,`टाइमटेबल तैयार: ${p.days.length} दिन, आख़िरी पेपर तक।`);renderBtime();
    try{const t=document.getElementById("btSay");t&&t.scrollIntoView({block:"center"})}catch(err){}return}
  if(b.dataset.btall){BTT.all=true;renderBtime();return}
  if(b.dataset.btprint){BTT.all=true;renderBtime();setTimeout(()=>{try{doPrint()}catch(err){}},50)}});
document.addEventListener("change",e=>{const k=e.target&&e.target.dataset&&e.target.dataset.bt;if(!k)return;if(e.target.checked)btDone[k]=1;else delete btDone[k];store.set("bph_btdone",btDone);
  const d=document.querySelector("#btBox .btprog");if(d&&btPlan){const tot=btPlan.days.reduce((a,x)=>a+x.items.filter(y=>y[0]!=="e").length,0),dn=btPlan.days.reduce((a,x)=>a+x.items.filter((y,j)=>y[0]!=="e"&&btDone[x.d+"|"+j]).length,0);
    d.textContent=`${dn} of ${tot} tasks done`;const bar=d.closest(".card").querySelector(".bar i");if(bar)bar.style.width=(tot?Math.round(dn*100/tot):0)+"%"}});

/* ===== 6. Hindi interface: menus, page names, buttons and labels in Hindi. Notes, questions and answers stay in English.
   The words come from ui-hi.js (window.UI_HI: exact strings + a few patterns with numbers). Nothing leaves the device. ===== */
var UIL={on:false,dict:null,re:[],obs:null,loading:false};
try{UIL.on=store.get("bph_lang","en")==="hi";BK_LOCAL.add("bph_lang")}catch(e){}
/* study content is never translated */
var UI_SKIP=".sn,.nsec,.ncols,.nbody,.qt,.qtext,.opt,.qopts,.hingtxt,.dfb,.dfh small,.fsheet,.fbody,.frow,.flash .fq,.flash .fa,.fcard,.ncq,.ans,.expl,.sol,svg,math,script,style,textarea,input,code,pre,.mth,[data-noui],#snPrint,.p2item span,.btitem span,.chname,.toc,.qsrc";
function uiSetDict(D){if(!D||typeof D!=="object")return false;UIL.dict=D.exact||{};UIL.re=(D.re||[]).map(([p,f,r])=>{try{return [new RegExp(p,f||""),r]}catch(e){return null}}).filter(Boolean);return true}
function uiT(t){if(!UIL.dict||t==null)return null;const k=String(t).replace(/\s+/g," ").trim();if(!k||!/[A-Za-z]/.test(k))return null;let v=UIL.dict[k];
  if(v==null)for(const [r,rep] of UIL.re){if(r.test(k)){v=k.replace(r,rep);break}}
  if(v==null||v===k)return null;const m=String(t).match(/^(\s*)[\s\S]*?(\s*)$/);return (m?m[1]:"")+v+(m?m[2]:"")}
function uiAttr(e){["aria-label","placeholder","title"].forEach(a=>{const o=e.getAttribute(a);if(!o)return;const v=uiT(o);if(v!=null)e.setAttribute(a,v.trim())})}
function uiApply(root){if(!UIL.on||!UIL.dict||!root)return;const el=root.nodeType===1?root:root.parentElement;if(!el||(el.closest&&el.closest(UI_SKIP)))return;
  if(root.nodeType===3){const v=uiT(root.nodeValue);if(v!=null)root.nodeValue=v;return}if(root.nodeType!==1)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:n=>n.nodeType===1?(n.matches(UI_SKIP)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_SKIP):NodeFilter.FILTER_ACCEPT}),T=[];let n;
  while((n=w.nextNode()))T.push(n);T.forEach(t=>{const v=uiT(t.nodeValue);if(v!=null)t.nodeValue=v});
  if(root.hasAttribute("aria-label")||root.hasAttribute("placeholder")||root.hasAttribute("title"))uiAttr(root);
  root.querySelectorAll("[aria-label],[placeholder],[title]").forEach(e=>{if(!e.closest(UI_SKIP))uiAttr(e)})}
function uiObserve(){if(UIL.obs||!window.MutationObserver)return;UIL.obs=new MutationObserver(ms=>{if(!UIL.on||!UIL.dict)return;const R=new Set();
    ms.forEach(m=>{if(m.type==="childList")m.addedNodes.forEach(x=>R.add(x));else R.add(m.target)});
    R.forEach(r=>{try{if(r.isConnected)uiApply(r)}catch(e){}});UIL.obs.takeRecords()});
  UIL.obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["aria-label","placeholder","title"]})}
function uiStart(){if(!UIL.on||!UIL.dict)return;document.documentElement.dataset.ui="hi";uiApply(document.body);uiObserve();try{UIL.obs.takeRecords()}catch(e){}}
function uiFile(){try{const m=JSON.parse(document.getElementById("datamap").textContent);const r=m.find(x=>/(^|\/)ui-hi\.js$/.test(x[0]));return r?r[0]:"ui-hi.js"}catch(e){return "ui-hi.js"}}
function uiLoad(cb){if(window.UI_HI&&uiSetDict(window.UI_HI)){cb&&cb(true);return}if(UIL.loading)return;UIL.loading=true;const f=uiFile(),s=document.createElement("script");s.src=f;
  s.onload=()=>{UIL.loading=false;const ok=uiSetDict(window.UI_HI);try{if(ok&&window.__DATA){__DATA.loaded[f]=1;__DATA.tellSW()}}catch(e){}cb&&cb(ok)};
  s.onerror=()=>{UIL.loading=false;cb&&cb(false)};document.head.appendChild(s)}
function uiLangRow(){const hi=UIL.on;return `<div class="uilrow" role="group" aria-label="App language"><span class="note" data-noui>App language · <span lang="hi">ऐप की भाषा</span></span><button type="button" class="gsc" data-uilang="en" aria-pressed="${!hi}" data-noui>English</button><button type="button" class="gsc" data-uilang="hi" aria-pressed="${hi}" lang="hi" data-noui>हिंदी</button></div>`}
function uiTile(n){const hi=UIL.on;return `<div class="htile uitile" style="--i:${n||4}" role="group" aria-label="App language"><span class="hti">${icon("uilang")}</span><span class="htx" data-noui><b>Language · <span lang="hi">भाषा</span></b><small>${hi?`<span lang="hi">हिंदी: मेनू और बटन हिंदी में</span>`:"English"}</small></span><span class="uibtns"><button type="button" class="gsc" data-uilang="en" aria-pressed="${!hi}" data-noui>English</button><button type="button" class="gsc" data-uilang="hi" aria-pressed="${hi}" lang="hi" data-noui>हिंदी</button></span></div>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-uilang]");if(!b)return;const want=b.dataset.uilang==="hi";if(want===UIL.on)return;
  if(!want){store.set("bph_lang","en");alertBox("Switching to English…");setTimeout(()=>{try{location.reload()}catch(err){}},300);return}
  b.disabled=true;uiLoad(ok=>{b.disabled=false;if(!ok){alertBox("Hindi could not load. Check your internet once and try again.");return}
    UIL.on=true;store.set("bph_lang","hi");document.querySelectorAll("[data-uilang]").forEach(x=>x.setAttribute("aria-pressed",String((x.dataset.uilang==="hi")===UIL.on)));
    uiStart();try{const sec=document.querySelector(".sec.on");if(sec&&sec.id==="me")renderMe()}catch(err){}alertBox("अब मेनू और बटन हिंदी में हैं। नोट्स और प्रश्न अंग्रेज़ी में ही रहेंगे।")})});
/* start: the words were loaded before the app (data loader), or are fetched now */
if(UIL.on){if(window.UI_HI&&uiSetDict(window.UI_HI))uiStart();else uiLoad(ok=>{if(ok)uiStart();else{UIL.on=false}})}

var RUNID=(window.__RUNID=(window.__RUNID||0)+1),INITBOOT=true,
  INITQ=KEYS.map(k=>()=>renderSubject(k)).concat([()=>renderTracker(),()=>renderPYQ(),()=>renderTest(),()=>renderQuiz(),()=>renderImp(),()=>renderBuilder(),()=>renderPapers(),()=>renderExam(),()=>renderMistakes(),()=>renderStats(),()=>renderFocus(),()=>renderFormulas(),()=>renderCorner(),()=>renderPlanner(),()=>renderMock(),()=>renderNotes(),()=>renderNcert(),()=>renderBank(),()=>syncLabels()]);
function initFlush(){while(INITQ.length){const f=INITQ.shift();try{f()}catch(e){console.error(e)}}}
function initDrain(){if(window.__RUNID!==RUNID)return;const t=performance.now();while(INITQ.length&&performance.now()-t<25){const f=INITQ.shift();try{f()}catch(e){console.error(e)}}if(INITQ.length)setTimeout(initDrain,16)}
[()=>classCopy(),()=>renderHome(),()=>updateRevBadge(),()=>renderStreams(),()=>syncLabels(),()=>renderAllX(),()=>renderModes(),()=>updateStreak(),()=>renderQuick()].forEach(f=>{try{f()}catch(e){console.error(e)}});
try{restoreRuns()}catch(e){console.error(e);saveRuns.ready=true}
try{const h=location.hash.slice(1),bad=(MODE==="board"&&h[0]==="x")||(MODE!=="board"&&!h);go(GATED()?"gate":!CLASS?"classes":!STREAM?"streams":NEEDMODE?"modes":(bad||!h)?(MODE==="board"?"home":"xhome"):h)}catch(e){console.error(e)}
NAVREADY=true;try{updateNavMeta()}catch(e){}
INITBOOT=false;setTimeout(initDrain,50);
try{const bt=document.getElementById("fxBoot");if(bt)setTimeout(()=>bt.classList.add("done"),350)}catch(e){}
document.addEventListener("pointermove",e=>{if(document.documentElement.dataset.skin!=="future"||e.pointerType!=="mouse")return;const el=e.target.closest&&e.target.closest(".card,.qt2,.subcard,.stcard");if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty("--mx",(e.clientX-r.left)+"px");el.style.setProperty("--my",(e.clientY-r.top)+"px")},{passive:true});

;(function(){const ex={go:()=>go,MK:()=>MK,EXSEL:()=>EXSEL,renderAllX:()=>renderAllX,renderMock:()=>renderMock,mockPick:()=>mockPick,mockRows:()=>mockRows,EXAMS:()=>EXAMS,parseNum:()=>parseNum,alertBox:()=>alertBox,STREAM:()=>STREAM,MODE:()=>MODE,KEYS:()=>KEYS,GQ:()=>GQ,BANK:()=>BANK,SUBJ:()=>SUBJ,BANKRAW:()=>BANKRAW,fsData:()=>fsData,ALLCH:()=>ALLCH,modeSubjects:()=>modeSubjects,chTopics:()=>chTopics,chBank:()=>chBank,qTopic:()=>qTopic,JL_M:()=>JL_M,LV:()=>LV,lvPool:()=>lvPool,lvBuild:()=>lvBuild,lvCheck:()=>lvCheck,lvTyped:()=>lvTyped,lvScore:()=>lvScore,lvLevel:()=>lvLevel,lvNums:()=>lvNums,lvIsNum:()=>lvIsNum,lvNumMatch:()=>lvNumMatch,lvStart:()=>lvStart,addMistake:()=>addMistake,lvGenItem:()=>lvGenItem,ntHits:()=>ntHits,fsHits:()=>fsHits,NCST:()=>NCST,FSS:()=>FSS,lvNcOf:()=>lvNcOf,lvNoteItems:()=>lvNoteItems,chNC:()=>chNC,parseNotes:()=>parseNotes,CHAP:()=>CHAP,seededFor:()=>seededFor,GS:()=>GS,gsOpen:()=>gsOpen,gsFind:()=>gsFind,chProg:()=>chProg,course:()=>course,CHS:()=>CHS,renderChapter:()=>renderChapter,resAll:()=>resAll,TRACK:()=>TRACK,trkNext:()=>trkNext,trkPhases:()=>trkPhases,trkHi:()=>trkHi,exDates:()=>exDates,CSC:()=>CSC,CUREX:()=>CUREX,NAV:()=>NAV,SECMAP:()=>SECMAP,dateKey:()=>dateKey,SS:()=>SS,TIMEST:()=>TIMEST,XP9:()=>XP9,lv9:()=>lv9,MEDAL:()=>MEDAL,medalOf:()=>medalOf,engSync:()=>engSync,timeToday:()=>timeToday,tTick:()=>tTick,GOALM:()=>GOALM,celebrate:()=>celebrate,MISS:()=>MISS,SKILL:()=>SKILL,ssStart:()=>ssStart,xpAdd:()=>xpAdd,xpDay:()=>xpDay,renderStime:()=>renderStime,renderSess:()=>renderSess,ssEnter:()=>ssEnter,att:()=>att,mist:()=>mist,ytParse:()=>ytParse,VIDS:()=>VIDS,TTS:()=>TTS,ttsStart:()=>ttsStart,ttsStop:()=>ttsStop,ttsVoice:()=>ttsVoice,ttsList:()=>ttsList,ttsSplit:()=>ttsSplit,ttsBlocks:()=>ttsBlocks,ttsPrev:()=>ttsPrev,ttsJump:()=>ttsJump,ttsOptsOpen:()=>ttsOptsOpen,ttsOptsClose:()=>ttsOptsClose,TTSHL:()=>TTSHL,ttsBar:()=>ttsBar,ttsSay:()=>ttsSay,FRZ:()=>FRZ,streak:()=>streak,frzCheck:()=>frzCheck,HLT:()=>HLT,HC:()=>HC,days:()=>days,ttsClean:()=>ttsClean,snRender:()=>snRender,snHas:()=>snHas,snText:()=>snText,tMatch:()=>tMatch,QKL:()=>QKL,DIAG:()=>DIAG,NCST:()=>NCST,ansFrame:()=>ansFrame,bankTypeOpts:()=>bankTypeOpts,dfDeva:()=>dfDeva,dfHiRoman:()=>dfHiRoman,dfHiNorm:()=>dfHiNorm,DF_HI:()=>DF_HI,DFV:()=>DFV,dfvAPI:()=>dfvAPI,dfvStart:()=>dfvStart,dfvStop:()=>dfvStop,dfvCancel:()=>dfvCancel,snPrint:()=>snPrint,snPrintBox:()=>snPrintBox,snCSS:()=>snCSS,p2Alias:()=>p2Alias,wkData:()=>wkData,wkDraw:()=>wkDraw,wkOpen:()=>wkOpen,btMake:()=>btMake,btPapers:()=>btPapers,btSig:()=>btSig,BTPLAN:()=>btPlan,BTDONE:()=>btDone,renderBtime:()=>renderBtime,UIL:()=>UIL,uiT:()=>uiT,uiApply:()=>uiApply,uiLoad:()=>uiLoad,uiStart:()=>uiStart,UI_SKIP:()=>UI_SKIP,tszGet:()=>tszGet,tszSet:()=>tszSet,TSZ_STEPS:()=>TSZ_STEPS,BKLOCAL:()=>BK_LOCAL,rcDraw:()=>rcDraw,rcFromExam:()=>rcFromExam,rcFromResult:()=>rcFromResult,dfBuild:()=>dfBuild,dfSearch:()=>dfSearch,dfToks:()=>dfToks,dfRun:()=>dfRun,DF:()=>DF,frEncode:()=>frEncode,frDecode:()=>frDecode,frMine:()=>frMine,frAdd:()=>frAdd,FRL:()=>FRL,FME:()=>FME,FRP:()=>FRP,rptText:()=>rptText,rptFromChapter:()=>rptFromChapter,rptFromQ:()=>rptFromQ,rptList:()=>rptList,RPT:()=>RPT,RPT_PARTS:()=>RPT_PARTS};for(const k in ex){try{Object.defineProperty(window,k,{get:ex[k],configurable:true})}catch(_){}}})();
};
window.__APP();
