/* More board-pattern questions for Class 12 (Dec 2026): diagram-based MCQs and theory questions, assertion–reason,
   case-based, numericals, derivations, give-reasons and differences — each with a point-wise model answer and a marking line.
   Original questions written for practice; not copied from any board paper. Loaded last, so older question ids never change.
   Row: [chapter, type, difficulty, question, options, answer, solution, topic, {fig, k, m}] (m = marks, when different from the usual). */
(function(){
if(typeof BANKRAW==="undefined")return;
var SV=window.DIAGSVG||{};
function fig(key,map){var sv=SV[key];if(!sv)return "";if(map)for(var a in map)sv=sv.split(">"+a+"<").join(">"+map[a]+"<");return '<figure class="qfig" role="button" tabindex="0" aria-label="Diagram for this question. Tap to enlarge">'+sv+'<figcaption>Simplified diagram · tap to enlarge</figcaption></figure>'}
function md(t){var out=[],list=null;function close(){if(list){out.push("</"+list+">");list=null}}
  String(t).split("\n").forEach(function(l){l=l.trim();if(!l)return;var m;
    if(/^\d+\.\s/.test(l)){if(list!=="ol"){close();out.push("<ol>");list="ol"}out.push("<li>"+l.replace(/^\d+\.\s/,"")+"</li>");return}
    if(/^- /.test(l)){if(list!=="ul"){close();out.push("<ul>");list="ul"}out.push("<li>"+l.slice(2)+"</li>");return}
    close();
    if(/^= /.test(l))out.push('<div class="snf">'+l.slice(2)+'</div>');
    else if((m=l.match(/^MARKS:\s*(.*)$/)))out.push('<div class="mk"><b>Marking:</b> '+m[1]+'</div>');
    else if((m=l.match(/^FIG:\s*(\S+)$/)))out.push(fig(m[1]));
    else out.push("<p>"+l+"</p>")});
  close();return out.join("")}
var A={},CUR="phy";
function Q(ch,t,d,q,o,a,sol,m){m=m||{};var qq=(m.f?fig(m.f,m.map):"")+String(q).trim().replace(/\n/g,"<br>"),so=md((m.fs?"FIG: "+m.fs+"\n":"")+sol);
  (A[CUR]=A[CUR]||[]).push([ch,t,d,qq,o||0,a==null?0:a,so,"",{fig:m.f||m.fs||null,k:m.k||null,m:m.mk||null}])}

/* ======================= PHYSICS ======================= */
CUR="phy";
/* 0 Electric Charges and Fields */
Q(0,"mcq",2,`The figure shows an electric dipole in a uniform electric field E. Which statement is correct?`,["The net force is zero and the dipole turns clockwise, towards the direction of E","The net force is zero and the dipole does not turn","The net force on the dipole is qE, to the right","The dipole turns anticlockwise, away from E"],0,`The forces qE (on +q, to the right) and qE (on −q, to the left) are equal and opposite, so the net force is zero. They act at different points, so they form a couple. The top charge is pushed right and the bottom one left, so the dipole turns clockwise until p lines up with E.`,{f:"phy|16"});
Q(0,"mcq",1,`A long line charge is surrounded by the Gaussian cylinder shown. Through which part of the cylinder is the electric flux zero?`,["The curved surface","The two flat ends","Both the curved surface and the ends","No part — flux passes through all of it"],1,`E points radially outwards, so it is parallel to the flat ends (θ = 90° between E and the area vector). Flux = EA cos 90° = 0 through the ends. All the flux passes through the curved surface.`,{f:"phy|17"});
Q(0,"sa3",2,`Using Gauss's law, find the electric field at a distance r from an infinitely long straight wire with uniform linear charge density λ. Draw the Gaussian surface you use.`,0,0,`1. Take a coaxial cylinder of radius r and length l as the Gaussian surface (see figure).
2. By symmetry E is radial and has the same size everywhere on the curved surface. At the flat ends E is parallel to the surface, so the flux there is zero.
3. Flux through the curved surface = E × 2πrl.
4. Charge enclosed = λl. Gauss's law: E × 2πrl = λl/ε₀.
= E = λ/(2πε₀r), directed radially outwards for λ > 0
So E ∝ 1/r.
MARKS: figure of the Gaussian surface 1 + flux argument 1 + result 1`,{fs:"phy|17",k:"der"});
Q(0,"ar",2,`Assertion (A): Any extra charge given to a conductor resides on its outer surface.
Reason (R): In electrostatic equilibrium, the electric field everywhere inside a conductor is zero.`,0,0,`Both are true and R explains A. Since E = 0 inside, the flux through any Gaussian surface drawn just inside the conductor is zero, so by Gauss's law the charge inside is zero. The extra charge must therefore sit on the outer surface.`);
Q(0,"case",2,`Case study: A microwave oven heats food because water molecules are electric dipoles. In the oven, an electric field keeps changing direction, and the molecules keep trying to line up with it. As they twist back and forth, they jostle neighbours and the food warms up.
(i) What is the direction of the dipole moment of a dipole? (1)
(ii) Write the torque on a dipole p in a uniform field E. When is it maximum? (1)
(iii) What is the net force on a dipole in a uniform field? (1)
(iv) Compare the potential energy of the dipole at θ = 0° and θ = 180°. (1)`,0,0,`(i) From the negative charge to the positive charge, along the dipole axis.
(ii) τ = pE sin θ (τ = p × E); it is maximum, pE, when θ = 90°.
(iii) Zero — the forces qE and −qE cancel.
(iv) U = −pE cos θ: at 0° U = −pE (lowest, stable); at 180° U = +pE (highest, unstable).`);
Q(0,"sa2",1,`Give reasons: (a) Two electric field lines never cross each other. (b) A plastic comb run through dry hair attracts small bits of paper.`,0,0,`(a) At a crossing point the field would have two directions, which is impossible because E at a point has one definite direction.
(b) Rubbing transfers charge, so the comb becomes charged. It polarises the neutral paper bits (induces opposite charge on the near side), and the nearer opposite charge is attracted more strongly than the farther like charge is repelled.
MARKS: 1 + 1`,{k:"rsn"});
Q(0,"sa3",2,`Two point charges +4 μC and −4 μC are placed 6 cm apart in air. Find the electric field at the midpoint of the line joining them.`,0,0,`1. Distance of midpoint from each charge, r = 3 cm = 0.03 m.
2. Field due to each: E = kq/r² = 9 × 10⁹ × 4 × 10⁻⁶/(0.03)² = 4 × 10⁷ N/C.
3. Field of +q points away from it (towards −q); field of −q points towards −q. Both point the same way, so they add.
= E = 4 × 10⁷ + 4 × 10⁷ = 8 × 10⁷ N/C, directed towards the −4 μC charge
MARKS: formula 1 + values 1 + direction and answer 1`,{k:"num"});
Q(0,"la",3,`Derive an expression for the electric field at a point on the equatorial line of an electric dipole of moment p, at distance r from its centre. How does the field change with distance for r ≫ a?`,0,0,`1. Let charges −q and +q be at A and B, 2a apart; P is on the perpendicular bisector at distance r from the centre O.
2. Distance of P from each charge = √(r² + a²). Size of each field: E₊ = E₋ = kq/(r² + a²).
3. Resolve: the components perpendicular to the axis cancel; the components parallel to the axis add, both pointing from + to − (opposite to p).
4. Each parallel component = E₊ cos θ, with cos θ = a/√(r² + a²).
= E = 2kq·a/(r² + a²)^(3/2) = kp/(r² + a²)^(3/2), with p = 2qa
5. For r ≫ a: E = kp/r³, directed opposite to p.
So the equatorial field falls as 1/r³ — faster than the 1/r² field of a single charge.
MARKS: diagram 1 + components 2 + expression 1 + far-field result 1`,{k:"der"});
/* 1 Electrostatic Potential and Capacitance */
Q(1,"mcq",2,`Each capacitor in the figure is 6 μF. What are the equivalent capacitances of the series group (left) and of the parallel group (right)?`,["2 μF and 18 μF","18 μF and 2 μF","6 μF and 6 μF","3 μF and 12 μF"],0,`Series: 1/C = 1/6 + 1/6 + 1/6 = 1/2, so C = 2 μF. Parallel: C = 6 + 6 + 6 = 18 μF.`,{f:"phy|18",map:{"1/C = 1/C₁ + 1/C₂ + 1/C₃":"","same Q on each; V adds up":"","C = C₁ + C₂ + C₃ · same V; Q adds up":""},k:"num"});
Q(1,"mcq",2,`Four equal charges q are placed at the corners of a square of side a. The electric potential at the centre of the square is:`,["Zero","4kq/a","4√2 kq/a","2√2 kq/a"],2,`Distance of each corner from the centre = a/√2. Potential is a scalar, so V = 4 × kq/(a/√2) = 4√2 kq/a. (The field at the centre is zero, but the potential is not.)`,{k:"num"});
Q(1,"ar",2,`Assertion (A): The electric field is always perpendicular to an equipotential surface.
Reason (R): No work is done in moving a charge along an equipotential surface.`,0,0,`Both are true and R explains A. If E had a component along the surface, moving a charge along it would need work, and the points would not be at the same potential. Since W = 0 along the surface, E has no component along it — it must be perpendicular.`);
Q(1,"sa3",2,`A 600 pF capacitor is charged by a 200 V battery. (a) How much energy does it store? (b) It is disconnected and joined to an identical uncharged capacitor. Find the total energy now and explain the difference.`,0,0,`(a) U = ½CV² = ½ × 600 × 10⁻¹² × (200)² = 1.2 × 10⁻⁵ J.
(b) Charge Q = CV = 1.2 × 10⁻⁷ C is shared; total capacitance = 1200 pF, so common voltage V' = Q/C' = 100 V.
= U' = ½ × 1200 × 10⁻¹² × (100)² = 6 × 10⁻⁶ J
Half the energy (6 × 10⁻⁶ J) is lost as heat in the connecting wires and as electromagnetic radiation while charge flows from one capacitor to the other.
MARKS: (a) 1 + (b) common voltage and energy 1 + reason for loss 1`,{k:"num"});
Q(1,"sa2",2,`A parallel-plate capacitor stays connected to a battery while a dielectric slab of constant K fills the gap. How do C, V, Q and the field E between the plates change?`,0,0,`- C becomes KC (C = Kε₀A/d).
- V stays the same (fixed by the battery).
- Q = CV becomes KQ (the battery supplies extra charge).
- E = V/d stays the same.
MARKS: ½ each`,{k:"rsn"});
Q(1,"sa3",2,`Draw equipotential surfaces for (a) a point charge and (b) a uniform electric field. Write two properties of equipotential surfaces.`,0,0,`(a) Point charge: concentric spheres centred on the charge, closer together near the charge.
(b) Uniform field: equally spaced parallel planes perpendicular to the field.
Properties:
- No work is done in moving a charge along an equipotential surface.
- The field is always perpendicular to the surface, pointing from higher to lower potential.
- Two equipotential surfaces never intersect.
MARKS: two sketches 1 + 1, properties 1`,{fs:"phy|1"});
Q(1,"la",3,`A parallel-plate capacitor has plate area A and separation d. A dielectric slab of thickness t (t < d) and dielectric constant K is placed between the plates. Derive its capacitance. What does it become when t = d?`,0,0,`1. Let the plates carry charges ±Q; surface charge density σ = Q/A.
2. Field in the air gaps: E₀ = σ/ε₀. Field inside the slab: E = E₀/K.
3. Potential difference: V = E₀(d − t) + (E₀/K)t = (σ/ε₀)[d − t + t/K].
= C = Q/V = ε₀A/(d − t + t/K)
4. When t = d (slab fills the gap): C = Kε₀A/d, i.e. K times the air value.
MARKS: fields 2 + potential difference 1 + result 1 + special case 1`,{k:"der"});
Q(1,"case",2,`Case study: A camera flash charges a capacitor from a small battery, then empties it through the flash tube in about a millisecond, giving a bright burst of light.
(i) Write three expressions for the energy stored in a capacitor. (1)
(ii) A 100 μF capacitor is charged to 300 V. How much energy does it store? (1)
(iii) Two such capacitors are joined in series across the same 300 V supply. What is the total energy now? (1)
(iv) Why is a capacitor used instead of connecting the battery directly to the flash tube? (1)`,0,0,`(i) U = ½CV² = Q²/2C = ½QV.
(ii) U = ½ × 100 × 10⁻⁶ × (300)² = 4.5 J.
(iii) C_series = 50 μF, so U = ½ × 50 × 10⁻⁶ × (300)² = 2.25 J.
(iv) A capacitor can release its stored energy in a very short time, giving a very large current and a bright flash; a small battery cannot deliver such a large current.`);
/* 2 Current Electricity */
Q(2,"mcq",2,`The graph shows how the terminal voltage V of a cell changes with the current I it supplies. The line cuts the V-axis at 1.5 V and the I-axis at 3 A. The internal resistance of the cell is:`,["0.5 Ω","2 Ω","4.5 Ω","1.5 Ω"],0,`V = ε − Ir. The V-intercept gives ε = 1.5 V. The I-intercept is the short-circuit current ε/r = 3 A, so r = 1.5/3 = 0.5 Ω. (It is also the magnitude of the slope.)`,{f:"phy|19",k:"gr"});
Q(2,"mcq",1,`In a balanced Wheatstone bridge, P = 10 Ω, Q = 20 Ω and R = 15 Ω. The fourth resistance S is:`,["7.5 Ω","30 Ω","45 Ω","40 Ω"],1,`At balance P/Q = R/S, so S = RQ/P = 15 × 20/10 = 30 Ω.`,{f:"phy|3",k:"num"});
Q(2,"sa2",2,`Why is the terminal voltage of a cell less than its emf when it supplies current? In which situation is it more than the emf?`,0,0,`While supplying current I, part of the emf is used in driving current through the internal resistance r, so V = ε − Ir < ε.
While the cell is being charged (current is pushed into it from outside), V = ε + Ir > ε.
MARKS: 1 + 1`,{k:"rsn"});
Q(2,"sa3",2,`Derive the relation I = neAv_d between current and drift velocity. Name each symbol.`,0,0,`1. Consider a conductor of cross-section A with n free electrons per unit volume, each of charge e, drifting with speed v_d.
2. In time Δt, the electrons move a distance v_dΔt, so all electrons in the volume A·v_dΔt cross a given section.
3. Number crossing = nA·v_dΔt; charge crossing Δq = neAv_dΔt.
= I = Δq/Δt = neAv_d
n = number density of free electrons, e = electronic charge, A = area, v_d = drift speed.
MARKS: volume argument 1 + charge 1 + result 1`,{k:"der"});
Q(2,"sa3",3,`Two cells of emf 6 V and 4 V, each with internal resistance 1 Ω, are joined in series with their positive terminals connected together, and an 8 Ω resistor completes the circuit. Find (a) the current and (b) the terminal voltage of each cell.`,0,0,`(a) The cells oppose each other, so net emf = 6 − 4 = 2 V. Total resistance = 8 + 1 + 1 = 10 Ω.
= I = 2/10 = 0.2 A (driven by the 6 V cell)
(b) 6 V cell gives current: V₁ = 6 − 0.2 × 1 = 5.8 V.
4 V cell is being charged: V₂ = 4 + 0.2 × 1 = 4.2 V.
MARKS: current 1 + each terminal voltage 1`,{k:"num"});
Q(2,"ar",2,`Assertion (A): The resistance of a metal wire increases when it is heated.
Reason (R): The relaxation time of free electrons decreases as the temperature rises.`,0,0,`Both are true and R explains A. ρ = m/(ne²τ). On heating, ions vibrate more, collisions become more frequent and τ falls, so resistivity (and resistance) rises; n hardly changes in a metal.`);
Q(2,"case",1,`Case study: An electric kettle is rated 1100 W, 220 V. Riya uses it for 30 minutes every day. Electricity costs ₹8 per kWh.
(i) Find the resistance of the heating element and the current it draws. (1)
(ii) How much energy does it use in a day, in kWh? (1)
(iii) What does this cost per day? (1)
(iv) Why is the heating element made of nichrome and not copper? (1)`,0,0,`(i) R = V²/P = 220²/1100 = 44 Ω; I = P/V = 5 A.
(ii) Energy = 1.1 kW × 0.5 h = 0.55 kWh.
(iii) Cost = 0.55 × 8 = ₹4.40.
(iv) Nichrome has a high resistivity (more heat for the same size), a high melting point and does not oxidise easily when red hot; copper has very low resistivity and would oxidise.`);
Q(2,"la",3,`State Kirchhoff's two rules and the conservation law behind each. Using them, obtain the balance condition of a Wheatstone bridge.`,0,0,`1. Junction rule: the sum of currents entering a junction equals the sum leaving it — conservation of charge.
2. Loop rule: around any closed loop, the algebraic sum of emfs equals the algebraic sum of IR drops — conservation of energy.
3. Bridge ABCD: P (A–B), Q (B–C), R (A–D), S (D–C); galvanometer between B and D; cell between A and C.
4. At balance, I_g = 0, so the current I₁ in P also flows in Q, and I₂ in R also flows in S.
5. Loop ABDA: I₁P − I₂R = 0 (no drop across G). Loop BCDB: I₁Q − I₂S = 0.
= Dividing: P/Q = R/S
MARKS: two rules with laws 2 + diagram 1 + loop equations and result 2`,{fs:"phy|3",k:"der"});
/* 3 Moving Charges and Magnetism */
Q(3,"mcq",2,`In the figure, current I flows upwards in the long straight wire drawn in the plane of the page. The magnetic field at a point just to the right of the wire is:`,["Into the page","Out of the page","Upwards, along the wire","Towards the wire"],0,`Right-hand thumb rule: thumb upwards along I; the curled fingers go into the page on the right side of the wire and come out of the page on the left side.`,{f:"phy|20"});
Q(3,"mcq",2,`A proton and an α-particle enter the same uniform magnetic field with equal speeds, moving perpendicular to the field. The ratio of the radii of their circular paths, r_p : r_α, is:`,["1 : 2","2 : 1","1 : 4","1 : 1"],0,`r = mv/qB. For the same v and B, r ∝ m/q. Proton: m/e. α-particle: 4m/2e = 2m/e. So r_p : r_α = 1 : 2.`,{k:"num"});
Q(3,"sa2",1,`Why does a magnetic field do no work on a moving charged particle? What does it change?`,0,0,`The magnetic force F = q(v × B) is always perpendicular to the velocity, so F·v = 0 and no work is done; the kinetic energy and speed stay constant.
It changes only the direction of motion (the particle moves in a circle or helix).
MARKS: 1 + 1`,{k:"rsn"});
Q(3,"sa3",2,`Using Ampere's circuital law, find the magnetic field inside a long solenoid having n turns per unit length and carrying current I.`,0,0,`1. Take a rectangular loop PQRS with side PQ (length l) inside the solenoid, parallel to its axis, and RS outside.
2. Inside, B is uniform and along the axis; outside, B ≈ 0; on QR and SP, B is perpendicular to the path (or zero).
3. ∮B·dl = Bl (only from PQ).
4. Current enclosed = nlI.
= Bl = μ₀nlI ⇒ B = μ₀nI
MARKS: loop and argument 2 + result 1`,{fs:"phy|4",k:"der"});
Q(3,"sa3",2,`A galvanometer of resistance 20 Ω shows full-scale deflection for 5 mA. How will you convert it into (a) an ammeter of range 0–2 A and (b) a voltmeter of range 0–10 V?`,0,0,`(a) Connect a small shunt S in parallel: S = I_gG/(I − I_g) = (0.005 × 20)/(2 − 0.005) ≈ 0.050 Ω.
(b) Connect a large resistance R in series: R = V/I_g − G = 10/0.005 − 20 = 1980 Ω.
MARKS: (a) 1½ + (b) 1½`,{k:"num"});
Q(3,"ar",1,`Assertion (A): An ammeter is connected in series and a voltmeter in parallel with a circuit element.
Reason (R): An ideal ammeter has very low resistance and an ideal voltmeter very high resistance.`,0,0,`Both are true and R explains A. A low-resistance ammeter in series hardly changes the current it measures; a high-resistance voltmeter in parallel draws almost no current, so it hardly changes the voltage it measures.`);
Q(3,"case",2,`Case study: Two long, straight power cables run parallel to each other, 10 cm apart. Each carries a current of 100 A in the same direction.
(i) Do the cables attract or repel each other? (1)
(ii) Find the force per metre between them. (μ₀ = 4π × 10⁻⁷ T m/A) (1)
(iii) Define one ampere using this force. (1)
(iv) What changes if the current in one cable is reversed? (1)`,0,0,`(i) They attract (currents in the same direction).
(ii) F/l = μ₀I₁I₂/(2πd) = 4π × 10⁻⁷ × 100 × 100/(2π × 0.1) = 2 × 10⁻² N/m.
(iii) One ampere is the steady current which, flowing in two very long parallel wires 1 m apart in vacuum, produces a force of 2 × 10⁻⁷ N per metre of length.
(iv) The force keeps the same size but becomes repulsive.`);
Q(3,"la",3,`With a labelled diagram, explain the principle and working of a moving coil galvanometer. Why is the magnetic field made radial? Define its current sensitivity.`,0,0,`1. Principle: a current-carrying coil in a magnetic field experiences a torque.
2. Construction: a rectangular coil of N turns on a light frame, pivoted between concave pole pieces of a magnet, with a soft iron cylinder inside; a spring provides the restoring torque; a pointer moves over a scale.
3. Working: deflecting torque NIAB is balanced by restoring torque kφ: NIAB = kφ.
= φ = (NAB/k) I, so φ ∝ I (linear scale)
4. Radial field: the concave poles and soft iron core keep the plane of the coil parallel to B at every position, so the torque is always NIAB (sin 90° = 1) and the scale is uniform; the core also makes the field stronger.
5. Current sensitivity = φ/I = NAB/k (deflection per unit current).
MARKS: diagram 1 + principle and working 2 + radial field 1 + sensitivity 1`,{fs:"phy|5"});
/* 4 Magnetism and Matter */
Q(4,"mcq",2,`The figure shows field lines near three samples P, Q and R placed in the same uniform magnetic field. Which sample is diamagnetic?`,["P","Q","R","None of them"],0,`In P the lines bend away from the sample — it pushes the field out, which is diamagnetic behaviour. Q pulls lines in slightly (paramagnetic); R pulls them in strongly (ferromagnetic).`,{f:"phy|21",map:{"Diamagnetic":"P","Paramagnetic":"Q","Ferromagnetic":"R","pushes field out":"","pulls in a little":"","pulls in strongly":""}});
Q(4,"mcq",2,`The magnetic susceptibility of a paramagnetic salt is 2 × 10⁻⁴ at 300 K. Its susceptibility at 200 K will be:`,["1.33 × 10⁻⁴","2 × 10⁻⁴","3 × 10⁻⁴","4.5 × 10⁻⁴"],2,`Curie's law: χ ∝ 1/T, so χ₂ = χ₁ × T₁/T₂ = 2 × 10⁻⁴ × 300/200 = 3 × 10⁻⁴.`,{k:"num"});
Q(4,"sa2",1,`Write two differences between diamagnetic and paramagnetic substances.`,0,0,`- Diamagnetic substances are weakly repelled by a magnet; paramagnetic substances are weakly attracted.
- Diamagnetic: χ is small and negative and does not depend on temperature; paramagnetic: χ is small and positive and falls with temperature (χ = C/T).
(Also: field lines are pushed out of a diamagnetic sample but drawn slightly into a paramagnetic one.)
MARKS: 1 + 1`,{k:"dif"});
Q(4,"sa3",2,`A bar magnet of magnetic moment 1.5 J/T lies at 30° to a uniform magnetic field of 0.2 T. Find (a) the torque on it and (b) the work needed to turn it from the position along the field to the position opposite to the field.`,0,0,`(a) τ = mB sin θ = 1.5 × 0.2 × sin 30° = 0.15 N m.
(b) W = U(180°) − U(0°) = (−mB cos 180°) − (−mB cos 0°) = 2mB = 2 × 1.5 × 0.2 = 0.6 J.
MARKS: (a) 1 + (b) 2`,{k:"num"});
Q(4,"ar",1,`Assertion (A): Magnetic field lines always form closed loops.
Reason (R): Isolated magnetic poles (monopoles) do not exist.`,0,0,`Both are true and R explains A. With no monopoles there is nowhere for a field line to start or end, so every line closes on itself; this is also why the net magnetic flux through any closed surface is zero.`);
Q(4,"case",2,`Case study: An engineer must pick materials for two jobs: the core of an electromagnet in a scrapyard crane, and a permanent magnet for a loudspeaker.
(i) Which material — soft iron or steel — suits the electromagnet core, and why? (1)
(ii) Which suits the permanent magnet, and why? (1)
(iii) What happens to a ferromagnet heated above its Curie temperature? (1)
(iv) Name a diamagnetic substance and state how it behaves in a non-uniform field. (1)`,0,0,`(i) Soft iron: it magnetises strongly and loses its magnetism easily when the current is switched off (low retentivity and coercivity), so the crane can drop the scrap.
(ii) Steel: it keeps its magnetism (high retentivity and coercivity), so it stays magnetised.
(iii) It loses its ferromagnetism and becomes paramagnetic.
(iv) Bismuth (or copper, water); it moves from the stronger to the weaker part of the field.`);
Q(4,"sa2",2,`Why does a paramagnetic sample show greater magnetisation when it is cooled (in the same field)?`,0,0,`The atomic magnetic moments try to line up with the field, while thermal motion keeps disturbing their alignment. On cooling, thermal agitation becomes weaker, so more moments stay lined up and the magnetisation increases (Curie's law, M ∝ B/T).
MARKS: 2`,{k:"rsn"});
Q(4,"sa3",2,`State Gauss's law for magnetism. How is it different from Gauss's law in electrostatics, and what does the difference tell us?`,0,0,`1. Gauss's law for magnetism: the net magnetic flux through any closed surface is zero, ∮B·dA = 0.
2. In electrostatics the net flux through a closed surface is q/ε₀, which can be non-zero.
3. The difference shows that there are no isolated magnetic charges (monopoles): every field line leaving a closed surface must also enter it, so magnetic field lines form closed loops.
MARKS: statement 1 + comparison 1 + conclusion 1`,{k:"def"});
/* 5 Electromagnetic Induction */
Q(5,"mcq",1,`The N pole of a bar magnet is moved towards the coil, as shown. The face of the coil nearer to the magnet behaves as:`,["A north pole, so the magnet is repelled","A south pole, so the magnet is attracted","A north pole, so the magnet is attracted","Neither pole, because no current is induced"],0,`By Lenz's law the induced current opposes the approach of the N pole, so the near face of the coil becomes an N pole and repels the magnet. Work done against this repulsion becomes electrical energy.`,{f:"phy|22",map:{"N pole":"?"}});
Q(5,"mcq",1,`A 1 m long metal rod moves at 5 m/s perpendicular to a uniform magnetic field of 0.4 T. The emf induced across its ends is:`,["0.08 V","2 V","12.5 V","20 V"],1,`ε = Blv = 0.4 × 1 × 5 = 2 V.`,{k:"num"});
Q(5,"sa2",2,`Explain why Lenz's law is a consequence of the law of conservation of energy.`,0,0,`If the induced current helped the change instead of opposing it, a small push on a magnet would make it speed up on its own while also producing electrical energy — energy from nothing. Because the induced current opposes the change, work must be done against it, and this mechanical work is what appears as electrical energy.
MARKS: 2`,{k:"rsn"});
Q(5,"sa3",2,`A conducting rod of length l slides with speed v on two parallel rails in a uniform magnetic field B perpendicular to the plane of the rails. Derive the expression for the emf induced across the rod.`,0,0,`1. Let the rod and rails form a loop whose length x increases with time; area = lx.
2. Flux Φ = Blx.
3. ε = −dΦ/dt = −Bl dx/dt, and dx/dt = v.
= |ε| = Blv
(Alternative: each free charge feels the force qvB along the rod; the work per unit charge over length l is vBl.)
MARKS: flux 1 + differentiation 1 + result 1`,{k:"der"});
Q(5,"sa3",2,`A long solenoid has 500 turns, length 0.5 m and cross-sectional area 4 cm². (a) Find its self-inductance. (b) Find the emf induced when the current rises steadily from 0 to 2 A in 0.1 s.`,0,0,`(a) n = 500/0.5 = 1000 per metre. L = μ₀n²Al = 4π × 10⁻⁷ × (1000)² × 4 × 10⁻⁴ × 0.5 ≈ 2.5 × 10⁻⁴ H.
(b) |ε| = L dI/dt = 2.5 × 10⁻⁴ × (2/0.1) = 5.0 × 10⁻³ V (5 mV).
MARKS: (a) 2 + (b) 1`,{k:"num"});
Q(5,"ar",1,`Assertion (A): An emf is induced in a coil rotating in a uniform magnetic field.
Reason (R): The magnetic flux through the coil changes as it rotates.`,0,0,`Both are true and R explains A. Φ = NBA cos ωt keeps changing as the coil turns, so by Faraday's law an emf ε = NBAω sin ωt is induced.`);
Q(5,"case",2,`Case study: In a hydroelectric plant, falling water turns a coil of 100 turns, each of area 0.1 m², at 50 revolutions per second in a uniform magnetic field of 0.5 T.
(i) State the principle of an AC generator. (1)
(ii) Write the expression for the instantaneous emf. (1)
(iii) Find the peak emf. (1)
(iv) In which position of the coil is the emf maximum? (1)`,0,0,`(i) Electromagnetic induction: a changing magnetic flux through a coil induces an emf.
(ii) ε = NBAω sin ωt.
(iii) ω = 2π × 50 = 100π rad/s; ε₀ = NBAω = 100 × 0.5 × 0.1 × 100π ≈ 1571 V.
(iv) When the plane of the coil is parallel to B (flux zero), because the flux changes fastest there.`);
Q(5,"la",3,`Describe the construction and working of an AC generator with a labelled diagram, and show that the emf produced is ε = NBAω sin ωt.`,0,0,`1. Construction: armature coil of N turns, strong field magnets, slip rings on the axle, and carbon brushes that connect to the outside circuit.
2. Working: the coil is rotated with angular speed ω, so the angle between its area vector and B is θ = ωt.
3. Flux through the coil: Φ = NBA cos ωt.
4. Induced emf: ε = −dΦ/dt = NBAω sin ωt.
= ε = ε₀ sin ωt, with peak value ε₀ = NBAω
5. The emf changes direction every half rotation, so the current is alternating; its frequency equals the frequency of rotation.
MARKS: diagram 1 + construction 1 + derivation 2 + nature of output 1`,{fs:"phy|6",k:"der"});
/* 6 Alternating Current */
Q(6,"mcq",2,`From the phasor diagram of a series LCR circuit shown, the circuit is:`,["Inductive — the current lags behind the applied voltage","Capacitive — the current leads the applied voltage","Purely resistive — current and voltage are in phase","At resonance"],0,`Here V_L > V_C, so the resultant voltage V is ahead of the current I by angle φ: the circuit behaves inductively and the current lags the voltage.`,{f:"phy|23"});
Q(6,"mcq",2,`A series LCR circuit has L = 0.1 H and C = 10 μF. Its resonant frequency is about:`,["15.9 Hz","159 Hz","1000 Hz","50 Hz"],1,`ω₀ = 1/√(LC) = 1/√(0.1 × 10 × 10⁻⁶) = 1/√(10⁻⁶) = 1000 rad/s; f₀ = ω₀/2π ≈ 159 Hz.`,{k:"num"});
Q(6,"sa2",1,`A capacitor blocks direct current but allows alternating current to pass. Explain.`,0,0,`Capacitive reactance X_C = 1/(ωC) = 1/(2πfC). For DC, f = 0, so X_C is infinite and no steady current flows. For AC, f > 0 gives a finite X_C, and the capacitor keeps charging and discharging, so current flows in the circuit.
MARKS: 2`,{k:"rsn"});
Q(6,"sa3",2,`A series LCR circuit with R = 30 Ω, X_L = 60 Ω and X_C = 20 Ω is connected to a 200 V (rms) AC supply. Find (a) the impedance, (b) the rms current, (c) the power factor and (d) the average power.`,0,0,`(a) Z = √(R² + (X_L − X_C)²) = √(30² + 40²) = 50 Ω.
(b) I_rms = 200/50 = 4 A.
(c) cos φ = R/Z = 30/50 = 0.6.
(d) P = V_rms I_rms cos φ = 200 × 4 × 0.6 = 480 W (also = I²R = 16 × 30).
MARKS: ¾ each`,{k:"num"});
Q(6,"sa3",3,`Show that the average power consumed by a pure inductor over one complete cycle of AC is zero.`,0,0,`1. In a pure inductor the current lags the voltage by π/2: v = v_m sin ωt, i = i_m sin(ωt − π/2) = −i_m cos ωt.
2. Instantaneous power p = vi = −v_m i_m sin ωt cos ωt = −½ v_m i_m sin 2ωt.
3. The average of sin 2ωt over a complete cycle is zero.
= P_avg = 0
Energy taken during one quarter cycle (to build the magnetic field) is returned in the next quarter.
MARKS: phase relation 1 + power expression 1 + average 1`,{k:"der"});
Q(6,"ar",1,`Assertion (A): At resonance, the current in a series LCR circuit is maximum.
Reason (R): At resonance, the impedance of the circuit equals R, its minimum value.`,0,0,`Both are true and R explains A. At resonance X_L = X_C, so Z = √(R² + 0) = R, the smallest possible impedance; hence I = V/Z is largest.`);
Q(6,"case",2,`Case study: A phone charger contains a step-down transformer that changes 220 V AC to 11 V AC before rectification. Assume it is ideal.
(i) Find the turns ratio N_p : N_s. (1)
(ii) If the primary has 2400 turns, how many turns has the secondary? (1)
(iii) If the secondary supplies 2 A, what current does the primary draw? (1)
(iv) Name two energy losses in a real transformer and one way to reduce each. (1)`,0,0,`(i) N_p/N_s = V_p/V_s = 220/11 = 20 : 1.
(ii) N_s = 2400/20 = 120 turns.
(iii) I_p = I_s × V_s/V_p = 2 × 11/220 = 0.1 A.
(iv) Copper (I²R) loss in the windings — use thick copper wire; eddy-current loss in the core — use a laminated core (also: hysteresis loss — use soft iron; flux leakage — wind the coils over each other).`);
Q(6,"la",3,`Using a phasor diagram, obtain the expression for the impedance of a series LCR circuit and the phase angle between voltage and current. Hence write the condition and frequency for resonance.`,0,0,`1. The same current i = i_m sin ωt flows through R, L and C.
2. Voltage phasors: V_R in phase with I; V_L = IX_L leading I by 90°; V_C = IX_C lagging I by 90°.
3. V_L and V_C are opposite, so their resultant is (V_L − V_C); it is perpendicular to V_R.
4. V² = V_R² + (V_L − V_C)² = I²[R² + (X_L − X_C)²].
= Z = V/I = √(R² + (X_L − X_C)²); tan φ = (X_L − X_C)/R
5. Resonance: X_L = X_C ⇒ ωL = 1/ωC ⇒ ω₀ = 1/√(LC), f₀ = 1/(2π√(LC)); then Z = R and current is maximum.
MARKS: phasor diagram 1 + impedance 2 + phase angle 1 + resonance 1`,{fs:"phy|23",k:"der"});
/* 7 Electromagnetic Waves */
Q(7,"mcq",2,`In the electromagnetic wave shown, curve X is the electric field. Which statement about curve Y is correct?`,["Y is the magnetic field; it is in phase with X and perpendicular to it","Y is the magnetic field; it is 90° out of phase with X","Y is a second electric field, parallel to X","Y shows the direction in which the wave travels"],0,`In an EM wave, E and B oscillate in phase, at right angles to each other and to the direction of travel, with E₀ = cB₀.`,{f:"phy|24",map:{"E":"X","B":"Y","E ⊥ B ⊥ direction of travel; E₀ = cB₀":""}});
Q(7,"mcq",1,`Which of these electromagnetic radiations has the shortest wavelength?`,["Infrared","Ultraviolet","X-rays","Gamma rays"],3,`Order of decreasing wavelength: radio > microwave > infrared > visible > ultraviolet > X-rays > gamma rays. Gamma rays have the shortest wavelength (highest frequency).`);
Q(7,"sa2",2,`What is displacement current? Why did Maxwell need it?`,0,0,`Displacement current is the current-like effect of a changing electric field: i_d = ε₀ dΦ_E/dt.
Ampere's law gave different answers just outside a charging capacitor depending on which surface was chosen, because conduction current does not cross the gap. Adding i_d made the law consistent (∮B·dl = μ₀(i_c + i_d)) and showed that a changing E produces B — which led to EM waves.
MARKS: definition 1 + reason 1`,{k:"def"});
Q(7,"sa2",1,`Name the electromagnetic waves used (a) in radar, (b) in LASIK eye surgery, (c) in TV remote controls and (d) to treat cancer.`,0,0,`(a) Microwaves (b) Ultraviolet (c) Infrared (d) Gamma rays.
MARKS: ½ each`);
Q(7,"ar",1,`Assertion (A): Electromagnetic waves can travel through vacuum.
Reason (R): An EM wave consists of oscillating electric and magnetic fields that keep producing each other.`,0,0,`Both are true and R explains A. The changing E produces B and the changing B produces E, so the wave sustains itself without any material medium.`);
Q(7,"sa3",2,`The peak magnetic field of a plane EM wave in vacuum is 2 × 10⁻⁷ T and its frequency is 3 × 10¹⁰ Hz. Find (a) the peak electric field, (b) the wavelength, and (c) name the part of the spectrum.`,0,0,`(a) E₀ = cB₀ = 3 × 10⁸ × 2 × 10⁻⁷ = 60 V/m.
(b) λ = c/f = 3 × 10⁸/3 × 10¹⁰ = 0.01 m = 1 cm.
(c) Microwaves.
MARKS: 1 each`,{k:"num"});
Q(7,"case",1,`Case study: The Sun sends out a wide range of electromagnetic waves. The ozone layer absorbs most of the ultraviolet, while infrared from the Sun warms the Earth. Some of this infrared is trapped by gases in the atmosphere.
(i) Arrange UV, infrared and visible light in increasing order of wavelength. (1)
(ii) Why is the ozone layer important for life? (1)
(iii) What is the greenhouse effect? (1)
(iv) What is the speed of all these waves in vacuum? (1)`,0,0,`(i) Ultraviolet < visible < infrared.
(ii) It absorbs harmful UV rays, which can cause skin cancer and damage to the eyes.
(iii) Infrared radiation given out by the warm Earth is trapped by gases such as CO₂ and water vapour, keeping the Earth warmer than it would otherwise be.
(iv) 3 × 10⁸ m/s.`);
/* 8 Ray Optics */
Q(8,"mcq",2,`For the prism shown, when the angle of deviation is minimum, the ray inside the prism:`,["Travels parallel to the base of the prism","Travels along the normal to the first face","Is totally internally reflected","Meets the second face at the critical angle"],0,`At minimum deviation i = e and r₁ = r₂ = A/2; the path is symmetric, so the refracted ray inside travels parallel to the base.`,{f:"phy|25"});
Q(8,"mcq",2,`In the figure, three rays from a point in water meet the water–air surface. Which ray is totally internally reflected?`,["Ray 1","Ray 2","Ray 3","None of them"],2,`Ray 3 meets the surface at an angle greater than the critical angle, so it is reflected back into the water. Ray 2 is at the critical angle (grazes the surface); ray 1 refracts into air.`,{f:"phy|32",map:{"i < c: bends out":"ray 1","i = c":"ray 2","i > c: TIR":"ray 3","sin c = 1/n":""}});
Q(8,"mcq",1,`A convex lens of focal length 20 cm is placed in contact with a concave lens of focal length 40 cm. The power of the combination is:`,["+7.5 D","+2.5 D","−2.5 D","+5 D"],1,`P₁ = 1/0.20 = +5 D; P₂ = 1/(−0.40) = −2.5 D. P = P₁ + P₂ = +2.5 D (a converging combination of focal length 40 cm).`,{k:"num"});
Q(8,"sa2",1,`Why does a diamond sparkle more than a glass piece cut in the same shape?`,0,0,`Diamond has a very high refractive index (about 2.42), so its critical angle is small (about 24°), compared with about 42° for glass. Light entering a cut diamond strikes the inner faces at angles larger than the critical angle and is totally internally reflected many times before it comes out, so it sparkles.
MARKS: 2`,{k:"rsn"});
Q(8,"sa3",3,`A thin biconvex lens has both radii of curvature 20 cm and refractive index 1.5. Find its focal length (a) in air and (b) in water of refractive index 1.33.`,0,0,`Lens maker's formula: 1/f = (n_rel − 1)(1/R₁ − 1/R₂), with R₁ = +20 cm, R₂ = −20 cm.
(a) In air: 1/f = (1.5 − 1)(1/20 + 1/20) = 0.5 × 0.1 = 0.05, so f = 20 cm.
(b) In water: n_rel = 1.5/1.33 ≈ 1.128; 1/f = 0.128 × 0.1 = 0.0128, so f ≈ 78 cm.
The lens becomes much weaker in water.
MARKS: (a) 1½ + (b) 1½`,{k:"num"});
Q(8,"sa3",3,`Draw the path of a ray through a triangular prism and derive the relation n = sin[(A + δm)/2]/sin(A/2).`,0,0,`1. From the quadrilateral and triangle formed by the normals: r₁ + r₂ = A.
2. From the deviation at the two faces: δ = (i − r₁) + (e − r₂) = i + e − A.
3. At minimum deviation, i = e and r₁ = r₂ = r, so 2r = A ⇒ r = A/2, and δm = 2i − A ⇒ i = (A + δm)/2.
= n = sin i/sin r = sin[(A + δm)/2]/sin(A/2)
MARKS: ray diagram 1 + relations 1 + result 1`,{fs:"phy|25",k:"der"});
Q(8,"ar",2,`Assertion (A): A convex lens of glass can behave as a diverging lens when immersed in a liquid.
Reason (R): The focal length of a lens depends on its refractive index relative to the surrounding medium.`,0,0,`Both are true and R explains A. 1/f = (n_lens/n_medium − 1)(1/R₁ − 1/R₂). If the liquid is optically denser than the glass, n_lens/n_medium < 1, f becomes negative and the convex lens diverges light.`);
Q(8,"case",2,`Case study: In a school lab, students use a compound microscope with an objective of focal length 1 cm and an eyepiece of focal length 5 cm. The distance between the focal points (tube length) is about 15 cm. The final image is formed at the near point (25 cm).
(i) Which lens forms a real, magnified image? (1)
(ii) Write the approximate formula for the magnifying power. (1)
(iii) Estimate the magnifying power. (1)
(iv) Why are both lenses given small focal lengths? (1)`,0,0,`(i) The objective.
(ii) m ≈ (L/f_o)(D/f_e), or m = (L/f_o)(1 + D/f_e) for the image at the near point.
(iii) m ≈ (15/1) × (25/5) = 75 (about 90 using 1 + D/f_e).
(iv) Magnifying power increases as f_o and f_e decrease.`);
Q(8,"la",3,`Draw a labelled ray diagram of an astronomical telescope in normal adjustment. Derive its magnifying power and write its length. Give two ways to improve a telescope.`,0,0,`1. Normal adjustment: the final image is at infinity; the image formed by the objective lies at the focus of both lenses.
2. Angle subtended by the object at the objective: α ≈ h/f_o. Angle subtended by the final image: β ≈ h/f_e (h = height of the intermediate image).
= m = β/α = f_o/f_e; length of tube L = f_o + f_e
3. To improve: use an objective of large focal length (more magnification) and large aperture (more light, better resolving power); a short-focal-length eyepiece.
MARKS: ray diagram 2 + derivation 2 + improvements 1`,{fs:"phy|10",k:"der"});
/* 9 Wave Optics */
Q(9,"mcq",1,`In the single-slit diffraction pattern shown, if the slit is made narrower, the central maximum:`,["Becomes wider","Becomes narrower","Stays the same width but becomes brighter","Disappears"],0,`Width of central maximum = 2λD/a. Decreasing the slit width a increases the width of the central maximum (it also becomes less bright).`,{f:"phy|26"});
Q(9,"mcq",2,`In Young's double-slit experiment, the slit-to-screen distance is doubled and the slit separation is halved. The fringe width becomes:`,["Half","The same","Twice","Four times"],3,`β = λD/d. New β = λ(2D)/(d/2) = 4λD/d = 4β.`,{f:"phy|11",k:"num"});
Q(9,"sa2",1,`Write two differences between the interference pattern of Young's experiment and a single-slit diffraction pattern.`,0,0,`- Interference: all bright fringes have equal width; diffraction: the central maximum is twice as wide as the others.
- Interference: all bright fringes are (nearly) equally bright; diffraction: the side maxima get fainter quickly.
(Also: interference comes from two coherent sources; diffraction from different parts of the same wavefront.)
MARKS: 1 + 1`,{k:"dif"});
Q(9,"sa3",2,`In Young's experiment, light of wavelength 500 nm is used; the slits are 1 mm apart and the screen is 2 m away. Find (a) the fringe width, (b) the distance of the third bright fringe and (c) of the second dark fringe from the central bright fringe.`,0,0,`(a) β = λD/d = 500 × 10⁻⁹ × 2/10⁻³ = 1 × 10⁻³ m = 1 mm.
(b) y₃ = 3β = 3 mm.
(c) Second dark fringe: y = (2 − ½)β = 1.5 mm.
MARKS: 1 each`,{k:"num"});
Q(9,"sa3",3,`Using Huygens' principle, prove Snell's law of refraction for a plane wavefront going from a rarer to a denser medium.`,0,0,`1. A plane wavefront AB meets the surface; A touches it first. In time t, the wavelet from B travels BC = v₁t to the surface, while the wavelet from A travels AE = v₂t into the second medium.
2. The tangent CE from C to the wavelet centred at A is the refracted wavefront.
3. In triangles ABC and AEC: sin i = BC/AC = v₁t/AC and sin r = AE/AC = v₂t/AC.
= sin i/sin r = v₁/v₂ = n₂/n₁ (constant) ⇒ n₁ sin i = n₂ sin r
Since n₂ > n₁, v₂ < v₁: light is slower in the denser medium.
MARKS: construction 1 + geometry 1 + result 1`,{k:"der"});
Q(9,"ar",1,`Assertion (A): No interference pattern is seen when light from two separate sodium lamps falls on a screen.
Reason (R): Two independent sources of light are not coherent.`,0,0,`Both are true and R explains A. Light from separate lamps changes phase randomly millions of times a second, so the phase difference is not constant and the fringes shift too fast to be seen.`);
Q(9,"case",2,`Case study: A teacher shows Young's experiment using a laser of wavelength 650 nm. Students then repeat it with white light, and finally with the whole set-up under water (n = 4/3).
(i) Write the condition for a bright fringe in terms of path difference. (1)
(ii) What is seen with white light? (1)
(iii) What happens to the fringe width under water? (1)
(iv) If each slit alone gives intensity I₀, what is the intensity at a bright fringe? (1)`,0,0,`(i) Path difference = nλ (n = 0, 1, 2 …).
(ii) A white central fringe with a few coloured fringes on either side (blue/violet edges nearer the centre, red farther); beyond that, uniform illumination.
(iii) λ becomes λ/n, so β becomes 3/4 of its value in air — the fringes come closer.
(iv) 4I₀.`);
Q(9,"la",3,`Describe Young's double-slit experiment. Derive the expression for fringe width and show that bright and dark fringes are equally spaced.`,0,0,`1. Light from a narrow slit S falls on two close slits S₁ and S₂ (separation d), which act as coherent sources; fringes form on a screen at distance D.
2. For a point P at distance y from the centre: path difference S₂P − S₁P ≈ yd/D.
3. Bright fringe: yd/D = nλ ⇒ yₙ = nλD/d. Dark fringe: yd/D = (n + ½)λ ⇒ yₙ = (n + ½)λD/d.
= Fringe width β = yₙ₊₁ − yₙ = λD/d (same for bright and dark fringes)
4. β does not depend on n, so all fringes are equally spaced.
MARKS: set-up and diagram 1 + path difference 2 + fringe width 2`,{fs:"phy|11",k:"der"});
/* 10 Dual Nature of Radiation and Matter */
Q(10,"mcq",2,`The left graph shows photocurrent against collector potential for two intensities I₁ and I₂ of light of the same frequency. What does it show?`,["The stopping potential is the same, but the saturation current increases with intensity","The stopping potential increases with intensity","The saturation current does not depend on intensity","Brighter light gives faster photoelectrons"],0,`Both curves cut the axis at the same −V₀, so the maximum kinetic energy does not depend on intensity. The higher saturation level for I₂ shows that more electrons are emitted with brighter light.`,{f:"phy|27",k:"gr"});
Q(10,"mcq",1,`For any metal, the slope of the graph of stopping potential V₀ against frequency ν of the incident light is equal to:`,["h","h/e","e/h","φ₀/e"],1,`eV₀ = hν − φ₀ ⇒ V₀ = (h/e)ν − φ₀/e. It is a straight line of slope h/e, the same for all metals; the intercept on the ν-axis is the threshold frequency.`,{f:"phy|27",k:"gr"});
Q(10,"sa2",2,`Give two features of the photoelectric effect that the wave theory of light cannot explain, and say how the photon picture explains them.`,0,0,`- Threshold frequency: no emission below ν₀ however bright the light. Photon picture: one photon (energy hν) must give at least φ₀ to one electron, so hν ≥ φ₀ is needed.
- Instant emission with no time lag even in faint light: one photon is absorbed by one electron at once; energy is not collected slowly.
(Also: K_max depends on frequency, not intensity.)
MARKS: 1 + 1`,{k:"rsn"});
Q(10,"sa3",2,`Light of wavelength 400 nm falls on a metal with work function 2.14 eV. Find (a) the energy of a photon in eV, (b) the maximum kinetic energy of the emitted electrons and (c) the stopping potential. (Use hc = 1240 eV nm.)`,0,0,`(a) E = hc/λ = 1240/400 = 3.10 eV.
(b) K_max = E − φ₀ = 3.10 − 2.14 = 0.96 eV.
(c) V₀ = K_max/e = 0.96 V.
MARKS: 1 each`,{k:"num"});
Q(10,"sa3",2,`An electron is accelerated from rest through a potential difference of 100 V. Find its de Broglie wavelength. Would a proton accelerated through the same voltage have a longer or shorter wavelength? Why?`,0,0,`1. λ = h/√(2meV) = 1.227/√V nm = 1.227/10 nm ≈ 0.123 nm.
2. The proton gains the same kinetic energy eV but has about 1836 times more mass; λ = h/√(2mK) ∝ 1/√m, so its wavelength is shorter (about 43 times shorter).
MARKS: electron wavelength 2 + comparison with reason 1`,{k:"num"});
Q(10,"ar",1,`Assertion (A): Photoelectric emission starts as soon as light of suitable frequency falls on the metal.
Reason (R): A photon gives all its energy to a single electron in one go.`,0,0,`Both are true and R explains A. Since the energy is delivered in one packet to one electron, there is no need to wait for energy to build up; emission is practically instantaneous (within about 10⁻⁹ s).`);
Q(10,"case",2,`Case study: An automatic door uses a photocell. Light falls on a metal plate and photoelectrons complete a circuit; when a person blocks the light, the current stops and the door opens. The metal used has a threshold wavelength of 550 nm.
(i) What is meant by threshold frequency? (1)
(ii) Will red light of 650 nm work with this metal? Why? (1)
(iii) What happens to the current and to the maximum kinetic energy if the intensity of suitable light is doubled? (1)
(iv) Find the energy of a 500 nm photon in eV. (hc = 1240 eV nm) (1)`,0,0,`(i) The minimum frequency of light that can eject electrons from a metal surface; ν₀ = φ₀/h.
(ii) No: 650 nm is longer than the threshold wavelength 550 nm, so its frequency is below threshold and each photon has too little energy.
(iii) The current doubles (twice as many photons); K_max stays the same.
(iv) E = 1240/500 = 2.48 eV.`);
Q(10,"la",3,`Write Einstein's photoelectric equation and use it to explain (a) the threshold frequency, (b) why K_max does not depend on intensity, and (c) the shape of the V₀–ν graph. Draw the graph.`,0,0,`1. Einstein's equation: K_max = hν − φ₀, where hν is the photon energy and φ₀ the work function. Also K_max = eV₀.
2. (a) Emission needs K_max ≥ 0, i.e. hν ≥ φ₀ ⇒ ν ≥ ν₀ = φ₀/h — the threshold frequency.
3. (b) Each electron absorbs one photon; greater intensity means more photons, not more energy per photon, so K_max depends only on ν.
4. (c) V₀ = (h/e)ν − φ₀/e: a straight line with slope h/e (same for all metals), cutting the ν-axis at ν₀ and the V₀-axis at −φ₀/e.
MARKS: equation 1 + three explanations 3 + graph 1`,{fs:"phy|27",k:"der"});
/* 11 Atoms */
Q(11,"mcq",1,`In the α-particle scattering diagram, the α-particle that bounces straight back must have had an impact parameter that is:`,["Zero (or nearly zero)","Very large","Equal to the radius of the atom","Equal to the distance of closest approach"],0,`Head-on approach (impact parameter b ≈ 0) gives scattering through 180°: the particle stops at the distance of closest approach and returns.`,{f:"phy|28"});
Q(11,"mcq",2,`In the hydrogen atom, which transition gives the line of shortest wavelength in the Balmer series?`,["n = 3 → n = 2","n = 4 → n = 2","n = ∞ → n = 2","n = 2 → n = 1"],2,`The Balmer series ends on n = 2. The largest energy jump (shortest λ) in the series comes from n = ∞ to n = 2: 3.4 eV, λ ≈ 365 nm (series limit). n = 2 → 1 belongs to the Lyman series.`,{f:"phy|13"});
Q(11,"sa3",1,`State the three postulates of Bohr's model of the hydrogen atom.`,0,0,`1. The electron revolves only in certain stable orbits (stationary states) without radiating energy.
2. In these orbits the angular momentum is a whole-number multiple of h/2π: mvr = nh/2π (n = 1, 2, 3 …).
3. When the electron jumps from a higher energy state E_i to a lower one E_f, it emits a photon of frequency ν given by hν = E_i − E_f.
MARKS: 1 each`,{k:"def"});
Q(11,"sa3",2,`Find the energy of the electron in the n = 3 orbit of hydrogen, and the wavelength of the photon emitted when it jumps to n = 1. In which region of the spectrum is it? (hc = 1240 eV nm)`,0,0,`1. E₃ = −13.6/3² = −1.51 eV; E₁ = −13.6 eV.
2. Photon energy = −1.51 − (−13.6) = 12.09 eV.
= λ = 1240/12.09 ≈ 102.6 nm
3. It belongs to the Lyman series — the ultraviolet region.
MARKS: energy 1 + wavelength 1 + region 1`,{k:"num"});
Q(11,"sa2",2,`Why is Rutherford's model of the atom unstable according to classical physics? Which two observations does it fail to explain?`,0,0,`An electron moving in a circle is accelerating; classical theory says an accelerating charge radiates energy, so the electron should spiral into the nucleus in about 10⁻⁸ s.
It therefore fails to explain (i) the stability of atoms and (ii) the line (discrete) spectrum of atoms — it predicts a continuous spectrum.
MARKS: 1 + 1`,{k:"rsn"});
Q(11,"ar",1,`Assertion (A): The Lyman series of hydrogen lies in the ultraviolet region.
Reason (R): All Lyman transitions end on the ground state n = 1, where the energy differences are large.`,0,0,`Both are true and R explains A. Jumps ending on n = 1 release 10.2 eV to 13.6 eV, corresponding to wavelengths about 91–122 nm, which are ultraviolet.`);
Q(11,"case",2,`Case study: A hydrogen discharge tube glows with a few sharp colours. When viewed through a spectroscope, the lines visible to the eye all belong to one series.
(i) Name the series of visible lines. (1)
(ii) What is the ionisation energy of hydrogen in its ground state? (1)
(iii) How many spectral lines are possible when electrons fall from n = 4 to lower levels (including the ground state)? (1)
(iv) Find the radius of the n = 2 orbit. (r₁ = 0.53 Å) (1)`,0,0,`(i) The Balmer series.
(ii) 13.6 eV.
(iii) n(n − 1)/2 = 4 × 3/2 = 6 lines.
(iv) rₙ = n²r₁ = 4 × 0.53 = 2.12 Å.`);
Q(11,"la",3,`Using Bohr's postulates, derive the expressions for (a) the radius of the nth orbit and (b) the total energy of the electron in the nth orbit of the hydrogen atom.`,0,0,`1. Electrostatic attraction provides the centripetal force: mv²/r = ke²/r² ⇒ mv²r = ke² … (1)
2. Quantum condition: mvr = nh/2π ⇒ v = nh/(2πmr) … (2)
3. Putting (2) into (1): rₙ = n²h²/(4π²mke²) = n² × 0.53 Å.
4. KE = ½mv² = ke²/2r; PE = −ke²/r.
= Total energy E = −ke²/2r = −13.6/n² eV
5. The negative sign shows the electron is bound; E rises (less negative) as n increases.
MARKS: force balance 1 + radius 2 + energy 2`,{k:"der"});
/* 12 Nuclei */
Q(12,"mcq",1,`According to the binding energy per nucleon curve shown, a uranium-238 nucleus can release energy by:`,["Fission — splitting into two medium-mass nuclei","Fusion with another uranium nucleus","Capturing electrons","No process — it is the most stable nucleus"],0,`Uranium lies on the falling right part of the curve. Medium-mass products have higher BE per nucleon, so splitting (fission) releases energy.`,{f:"phy|29",k:"gr"});
Q(12,"mcq",2,`The ratio of the nuclear radii of ¹²⁵X and ²⁷Y is:`,["5 : 3","25 : 9","125 : 27","3 : 5"],0,`R = R₀A^(1/3). R₁/R₂ = (125/27)^(1/3) = 5/3.`,{k:"num"});
Q(12,"sa2",1,`Write two differences between nuclear fission and nuclear fusion.`,0,0,`- Fission: a heavy nucleus splits into lighter nuclei; fusion: light nuclei join to form a heavier nucleus.
- Fission can occur at ordinary temperatures (started by a neutron) and is used in reactors; fusion needs extremely high temperatures and powers the Sun and stars.
(Also: fusion gives more energy per unit mass of fuel.)
MARKS: 1 + 1`,{k:"dif"});
Q(12,"sa3",3,`Calculate the binding energy and binding energy per nucleon of ¹⁶O. Given: mass of ¹⁶O atom = 15.99491 u, mass of hydrogen atom = 1.00783 u, mass of neutron = 1.00867 u, 1 u = 931.5 MeV/c².`,0,0,`1. ¹⁶O has 8 protons and 8 neutrons. Mass of 8 H atoms + 8 neutrons = 8 × 1.00783 + 8 × 1.00867 = 16.13200 u.
2. Mass defect Δm = 16.13200 − 15.99491 = 0.13709 u.
= BE = 0.13709 × 931.5 ≈ 127.7 MeV
3. BE per nucleon = 127.7/16 ≈ 7.98 MeV.
MARKS: mass defect 1 + BE 1 + BE/A 1`,{k:"num"});
Q(12,"sa2",2,`Show that the density of nuclear matter is the same for all nuclei.`,0,0,`Mass of a nucleus ≈ A × m (m = mass of a nucleon). Volume = (4/3)πR³ = (4/3)πR₀³A, since R = R₀A^(1/3).
Density = Am/[(4/3)πR₀³A] = 3m/(4πR₀³), which does not contain A — so it is the same for all nuclei (about 2.3 × 10¹⁷ kg/m³).
MARKS: 2`,{k:"der"});
Q(12,"ar",2,`Assertion (A): The binding energy per nucleon is nearly constant for nuclei with mass number between 30 and 170.
Reason (R): The nuclear force is short-ranged, so each nucleon interacts only with its close neighbours.`,0,0,`Both are true and R explains A. Because the force saturates, adding more nucleons does not increase the binding of each one; so BE/A stays about 8 MeV over this range.`);
Q(12,"case",2,`Case study: A nuclear power station uses uranium-235. When a U-235 nucleus absorbs a slow neutron, it splits into two medium nuclei, releasing about 200 MeV and 2–3 neutrons. Control rods keep the reaction steady.
(i) Name the process. (1)
(ii) Why can this become a chain reaction? (1)
(iii) What is the job of the control rods? (1)
(iv) Estimate the energy released by complete fission of 1 g of U-235. (N_A = 6.0 × 10²³, 1 MeV = 1.6 × 10⁻¹³ J) (1)`,0,0,`(i) Nuclear fission.
(ii) Each fission releases 2–3 neutrons, which can cause further fissions.
(iii) They absorb extra neutrons so that on average only one neutron per fission causes another fission (steady rate).
(iv) Number of nuclei = 6.0 × 10²³/235 ≈ 2.55 × 10²¹; energy ≈ 2.55 × 10²¹ × 200 MeV ≈ 5.1 × 10²³ MeV ≈ 8.2 × 10¹⁰ J.`);
/* 13 Semiconductor Electronics */
Q(13,"mcq",2,`The figure shows energy bands of three solids P, Q and R (VB = valence band, CB = conduction band). Which one is a semiconductor?`,["P","Q","R","None of them"],1,`P has overlapping bands (conductor). Q has a small energy gap (about 1 eV) — semiconductor. R has a large gap (more than 3 eV) — insulator.`,{f:"phy|30",map:{"Conductor":"P","Semiconductor":"Q","Insulator":"R","Eg ≈ 1 eV":"E₁","Eg > 3 eV":"E₂","overlap":""}});
Q(13,"mcq",1,`For the silicon diode whose V–I characteristic is shown, the knee (threshold) voltage is about:`,["0.1 V","0.3 V","0.7 V","5 V"],2,`For silicon the forward current rises sharply after about 0.7 V (for germanium about 0.3 V).`,{f:"phy|31",map:{"knee ≈ 0.7 V (Si)":"knee"},k:"gr"});
Q(13,"sa2",1,`Write two differences between n-type and p-type semiconductors.`,0,0,`- n-type: made by adding a pentavalent impurity (P, As); p-type: by adding a trivalent impurity (B, Al, In).
- n-type: electrons are majority carriers and holes minority; p-type: holes are majority carriers and electrons minority.
(Also: donor levels lie just below the CB in n-type; acceptor levels just above the VB in p-type.)
MARKS: 1 + 1`,{k:"dif"});
Q(13,"sa3",2,`With labelled diagrams, explain what happens to the depletion layer and the current when a p–n junction is (a) forward biased and (b) reverse biased.`,0,0,`(a) Forward bias: p-side to the positive terminal, n-side to the negative. The applied voltage opposes the barrier, so the barrier height and depletion width decrease; majority carriers cross the junction and a large current (mA) flows once V exceeds the knee voltage.
(b) Reverse bias: p-side to the negative terminal. The applied voltage adds to the barrier, so the depletion layer widens; only a tiny current (μA) due to minority carriers flows, nearly independent of voltage until breakdown.
MARKS: two diagrams 1 + forward 1 + reverse 1`,{fs:"phy|14"});
Q(13,"sa3",2,`A pure silicon crystal has nᵢ = 1.5 × 10¹⁶ m⁻³. It is doped so that the electron concentration becomes 4.5 × 10²² m⁻³. Find the hole concentration and state the type of semiconductor obtained.`,0,0,`1. Law of mass action: nₑnₕ = nᵢ².
= nₕ = nᵢ²/nₑ = (1.5 × 10¹⁶)²/(4.5 × 10²²) = 2.25 × 10³²/4.5 × 10²² = 5 × 10⁹ m⁻³
2. Since nₑ ≫ nₕ, it is an n-type semiconductor (doped with a pentavalent impurity).
MARKS: relation 1 + calculation 1 + type 1`,{k:"num"});
Q(13,"ar",1,`Assertion (A): The resistance of a semiconductor decreases as its temperature rises.
Reason (R): At higher temperatures more electrons gain enough energy to cross the energy gap into the conduction band.`,0,0,`Both are true and R explains A. More electron–hole pairs mean more charge carriers, so conductivity rises and resistance falls (the opposite of a metal).`);
Q(13,"case",2,`Case study: A phone charger first steps down the 50 Hz mains voltage and then uses diodes to change AC into DC. A capacitor smooths the output.
(i) Which property of a diode makes it useful here? (1)
(ii) What is the frequency of the output ripple for a half-wave and for a full-wave rectifier? (1)
(iii) What does the capacitor do? (1)
(iv) Why is a full-wave rectifier preferred? (1)`,0,0,`(i) It conducts in one direction only (low resistance in forward bias, very high in reverse bias).
(ii) Half-wave: 50 Hz; full-wave: 100 Hz.
(iii) It charges when the output rises and discharges through the load when it falls, smoothing the pulsating output into nearly steady DC (it acts as a filter).
(iv) It uses both halves of the AC cycle, giving a larger average output and ripple that is easier to filter.`);
Q(13,"la",3,`Draw the circuit of a full-wave rectifier using two diodes. Explain its working and draw the input and output waveforms.`,0,0,`1. Circuit: a centre-tap transformer; diodes D₁ and D₂ connect the two ends of the secondary to one end of the load resistor; the other end of the load goes to the centre tap.
2. First half cycle: end A is positive with respect to the centre tap, so D₁ is forward biased and conducts; D₂ is reverse biased. Current flows through the load in one direction.
3. Second half cycle: end B becomes positive, so D₂ conducts and D₁ does not. Current through the load is again in the same direction.
4. Output: a series of positive half-wave pulses with no gaps — pulsating DC at twice the input frequency (100 Hz for 50 Hz mains). A capacitor filter smooths it.
MARKS: circuit 2 + working 2 + waveforms 1`,{fs:"phy|15"});

/* ======================= CHEMISTRY ======================= */
CUR="chem";
/* 0 Solutions */
Q(0,"mcq",2,`In the right-hand graph, curve P lies above the dashed ideal line. Which mixture behaves like curve P?`,["Ethanol + acetone","Chloroform + acetone","Benzene + toluene","Nitric acid + water"],0,`Curve P shows positive deviation (vapour pressure higher than Raoult's law predicts). In ethanol + acetone, acetone breaks some of ethanol's hydrogen bonds, so A–B attractions are weaker. Chloroform + acetone and HNO₃ + water show negative deviation; benzene + toluene is nearly ideal.`,{f:"chem|7",map:{"positive deviation":"curve P","negative deviation":"curve Q"}});
Q(0,"mcq",1,`In the set-up shown, the liquid level in the tube rises because:`,["Water moves through the membrane into the solution (osmosis)","Sugar moves out through the membrane into the water","The solution expands on warming","Air pressure pushes the solution up"],0,`The membrane lets solvent (water) pass but not sugar. Water flows from pure water into the solution, raising the level until the extra hydrostatic pressure equals the osmotic pressure.`,{f:"chem|6"});
Q(0,"mcq",2,`Which 0.1 m aqueous solution has the lowest freezing point?`,["Glucose","Urea","NaCl","CaCl₂"],3,`ΔTf = iKf m. CaCl₂ gives 3 ions (i ≈ 3), NaCl gives 2, glucose and urea do not ionise (i = 1). Largest i → largest depression → lowest freezing point.`,{k:"num"});
Q(0,"ar",1,`Assertion (A): The boiling point of a solution of a non-volatile solute is higher than that of the pure solvent.
Reason (R): A non-volatile solute lowers the vapour pressure of the solvent.`,0,0,`Both are true and R explains A. With lower vapour pressure, the solution must be heated to a higher temperature before its vapour pressure reaches the external (atmospheric) pressure.`);
Q(0,"sa2",1,`Give reasons: (a) Molality is preferred to molarity when studying colligative properties. (b) Aquatic animals are more comfortable in cold water than in warm water.`,0,0,`(a) Molality uses mass of solvent, which does not change with temperature; molarity uses volume, which does.
(b) The solubility of a gas (O₂) in water falls as temperature rises, so cold water holds more dissolved oxygen.
MARKS: 1 + 1`,{k:"rsn"});
Q(0,"sa3",2,`2 g of a non-volatile solute dissolved in 50 g of benzene lowers its freezing point by 0.40 K. Find the molar mass of the solute. (Kf of benzene = 5.12 K kg mol⁻¹)`,0,0,`= M₂ = (Kf × w₂ × 1000)/(ΔTf × w₁)
M₂ = (5.12 × 2 × 1000)/(0.40 × 50) = 10240/20 = 512 g mol⁻¹
MARKS: formula 1 + substitution 1 + answer with unit 1`,{k:"num"});
Q(0,"sa3",2,`Show that the relative lowering of vapour pressure of a solvent equals the mole fraction of a non-volatile solute.`,0,0,`1. Only the solvent (1) is volatile, so the vapour pressure of the solution p = p₁ = p°₁x₁ (Raoult's law).
2. x₁ = 1 − x₂, so p = p°₁(1 − x₂).
3. p°₁ − p = p°₁x₂.
= (p°₁ − p)/p°₁ = x₂
So the relative lowering depends only on the mole fraction of solute — a colligative property.
MARKS: Raoult's law 1 + steps 1 + result 1`,{k:"der"});
Q(0,"case",2,`Case study: A coastal city runs a reverse osmosis (RO) plant. Sea water is pushed against a semipermeable membrane at high pressure, and nearly pure water comes out on the other side.
(i) How is reverse osmosis different from osmosis? (1)
(ii) Estimate the osmotic pressure of 0.5 M NaCl at 300 K, taking i = 2. (R = 0.0821 L atm K⁻¹ mol⁻¹) (1)
(iii) What property must the membrane have? (1)
(iv) Why must the applied pressure be greater than the osmotic pressure? (1)`,0,0,`(i) In osmosis solvent flows from dilute to concentrated solution by itself; in reverse osmosis it is forced from the concentrated side to the dilute side by applying pressure.
(ii) π = iCRT = 2 × 0.5 × 0.0821 × 300 ≈ 24.6 atm.
(iii) It must let water pass but stop salt ions (semipermeable), e.g. a cellulose acetate film.
(iv) Only a pressure greater than π can reverse the natural direction of solvent flow.`);
Q(0,"la",3,`Define the van 't Hoff factor. 3.0 g of acetic acid (CH₃COOH, M = 60 g mol⁻¹) in 100 g of benzene lowers the freezing point by 1.40 K. Find the observed molar mass, the van 't Hoff factor and the degree of association. (Kf = 5.12 K kg mol⁻¹)`,0,0,`1. van 't Hoff factor i = (normal molar mass)/(observed molar mass) = (observed colligative property)/(calculated colligative property).
2. Observed M = (Kf × w₂ × 1000)/(ΔTf × w₁) = (5.12 × 3 × 1000)/(1.40 × 100) ≈ 109.7 g mol⁻¹.
3. i = 60/109.7 ≈ 0.547 (less than 1: association into dimers).
4. For 2A ⇌ A₂: i = 1 − α + α/2 = 1 − α/2.
= α = 2(1 − i) = 2(1 − 0.547) ≈ 0.906, i.e. about 91% association
MARKS: definition 1 + molar mass 1 + i 1 + association expression and answer 2`,{k:"num"});
/* 1 Electrochemistry */
Q(1,"mcq",1,`In the fuel cell shown, which gas is supplied at the anode, and what is the only product?`,["Hydrogen; water","Oxygen; water","Hydrogen; hydrogen peroxide","Oxygen; carbon dioxide"],0,`Hydrogen is oxidised at the anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻. Oxygen is reduced at the cathode. Overall 2H₂ + O₂ → 2H₂O, so water is the only product.`,{f:"chem|9"});
Q(1,"mcq",2,`In the graph, curve Y falls very steeply at low concentration. Curve Y represents:`,["A weak electrolyte such as acetic acid","A strong electrolyte such as KCl","A non-electrolyte such as sugar","Pure water"],0,`A weak electrolyte ionises much more on dilution, so its molar conductivity rises sharply near zero concentration. Its Λ°m cannot be found by extrapolation; Kohlrausch's law is used instead.`,{f:"chem|8",map:{"KCl (strong)":"curve X","CH₃COOH (weak)":"curve Y","Λm = Λ°m − A√c":""},k:"gr"});
Q(1,"mcq",1,`Given E°: Zn²⁺/Zn = −0.76 V, Fe²⁺/Fe = −0.44 V, Cu²⁺/Cu = +0.34 V, Ag⁺/Ag = +0.80 V. The strongest reducing agent is:`,["Zn","Fe","Cu","Ag"],0,`The most negative reduction potential means the metal loses electrons most easily, so Zn is the strongest reducing agent.`);
Q(1,"ar",1,`Assertion (A): The conductivity of an electrolyte solution decreases on dilution.
Reason (R): The number of ions per unit volume decreases on dilution.`,0,0,`Both are true and R explains A. Conductivity is the conductance of 1 cm³ of solution; on dilution there are fewer ions in each cm³, so κ falls (though molar conductivity rises).`);
Q(1,"sa2",2,`During electrolysis of aqueous NaCl, hydrogen (not sodium) is liberated at the cathode. Explain.`,0,0,`At the cathode both Na⁺ and water can be reduced. E° for 2H₂O + 2e⁻ → H₂ + 2OH⁻ is −0.83 V, much higher than −2.71 V for Na⁺ + e⁻ → Na, so water is reduced more easily and H₂ is liberated.
MARKS: 2`,{k:"rsn"});
Q(1,"sa3",2,`Calculate the emf at 298 K of the cell Zn | Zn²⁺(0.01 M) || Cu²⁺(0.1 M) | Cu, given E°cell = 1.10 V.`,0,0,`Cell reaction: Zn + Cu²⁺ → Zn²⁺ + Cu, n = 2.
= E = E° − (0.059/n) log([Zn²⁺]/[Cu²⁺])
E = 1.10 − (0.059/2) log(0.01/0.1) = 1.10 − 0.0295 × (−1) = 1.1295 V ≈ 1.13 V
MARKS: reaction and n 1 + Nernst equation 1 + answer 1`,{k:"num"});
Q(1,"sa3",2,`For the cell reaction Cu + 2Ag⁺ → Cu²⁺ + 2Ag, E°cell = 0.46 V. Calculate ΔG° and log K at 298 K. (F = 96500 C mol⁻¹)`,0,0,`1. n = 2.
2. ΔG° = −nFE° = −2 × 96500 × 0.46 = −88780 J ≈ −88.8 kJ mol⁻¹ (spontaneous).
3. log K = nE°/0.059 = 2 × 0.46/0.059 ≈ 15.6 (K ≈ 4 × 10¹⁵).
MARKS: n 1 + ΔG° 1 + log K 1`,{k:"num"});
Q(1,"case",2,`Case study: Iron railings near the sea rust much faster than those in a dry inland town. Engineers coat bridges with zinc or attach blocks of magnesium to steel pipes.
(i) Write the anode reaction during rusting. (1)
(ii) Write the cathode reaction (in acidic moisture). (1)
(iii) Why does salty air speed up rusting? (1)
(iv) How does a magnesium block protect a steel pipe? (1)`,0,0,`(i) Fe(s) → Fe²⁺(aq) + 2e⁻.
(ii) O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l).
(iii) Dissolved salt makes the moisture a better electrolyte, so the electrochemical cell on the iron surface works faster.
(iv) Magnesium is more reactive (more negative E°), so it is oxidised instead of iron — sacrificial protection.`);
Q(1,"la",3,`State Kohlrausch's law. Given Λ°m(HCl) = 426.2, Λ°m(NaCl) = 126.4 and Λ°m(CH₃COONa) = 91.0 S cm² mol⁻¹, find Λ°m(CH₃COOH). The conductivity of 0.001 M acetic acid is 4.82 × 10⁻⁵ S cm⁻¹; find its degree of dissociation and dissociation constant.`,0,0,`1. Kohlrausch's law: at infinite dilution each ion contributes independently, Λ°m = ν₊λ°₊ + ν₋λ°₋.
2. Λ°m(CH₃COOH) = Λ°m(CH₃COONa) + Λ°m(HCl) − Λ°m(NaCl) = 91.0 + 426.2 − 126.4 = 390.8 S cm² mol⁻¹.
3. Λm = κ × 1000/C = 4.82 × 10⁻⁵ × 1000/0.001 = 48.2 S cm² mol⁻¹.
4. α = Λm/Λ°m = 48.2/390.8 ≈ 0.123.
= Ka = Cα²/(1 − α) = 0.001 × (0.123)²/0.877 ≈ 1.7 × 10⁻⁵
MARKS: law 1 + Λ°m 1 + Λm 1 + α 1 + Ka 1`,{k:"num"});
/* 2 Chemical Kinetics */
Q(2,"mcq",2,`A reaction gives a straight line when ln[R] is plotted against time (graph Y). The order of the reaction and the slope of the line are:`,["First order; slope = −k","Zero order; slope = −k","First order; slope = +k","Second order; slope = −k/2.303"],0,`ln[R] = ln[R]₀ − kt is the integrated first-order equation: a straight line with slope −k. (A straight [R]–t line means zero order.)`,{f:"chem|10",map:{"Zero order: [R] = [R]₀ − kt":"Graph X","First order: ln[R] = ln[R]₀ − kt":"Graph Y"},k:"gr"});
Q(2,"mcq",1,`In an energy profile diagram, the path with a catalyst has:`,["A lower activation energy and the same ΔH","A lower activation energy and a smaller ΔH","A higher activation energy and the same ΔH","The same activation energy and a larger ΔH"],0,`A catalyst gives a new path with a lower energy barrier. The energies of reactants and products are unchanged, so ΔH (and the equilibrium constant) stay the same.`,{f:"chem|2"});
Q(2,"mcq",2,`The slope of a graph of ln k against 1/T for a reaction is −4000 K. The activation energy is about: (R = 8.314 J K⁻¹ mol⁻¹)`,["4.0 kJ mol⁻¹","33.3 kJ mol⁻¹","76.6 kJ mol⁻¹","481 kJ mol⁻¹"],1,`ln k = ln A − Ea/RT, so slope = −Ea/R. Ea = 4000 × 8.314 ≈ 33 256 J ≈ 33.3 kJ mol⁻¹.`,{f:"chem|11",k:"num"});
Q(2,"ar",2,`Assertion (A): The order of a reaction can be a fraction.
Reason (R): Order is found by experiment and is not fixed by the coefficients of the balanced equation.`,0,0,`Both are true and R explains A. Because order comes from the experimentally found rate law (which depends on the mechanism), it can be 0, a fraction or a whole number. Molecularity, by contrast, is always a whole number.`);
Q(2,"sa2",1,`Write two differences between order and molecularity of a reaction.`,0,0,`- Order is the sum of the powers of concentrations in the experimental rate law; molecularity is the number of species colliding in an elementary step.
- Order can be zero or fractional; molecularity is always a whole number (1, 2 or 3).
(Also: order applies to the overall reaction; molecularity only to elementary steps.)
MARKS: 1 + 1`,{k:"dif"});
Q(2,"sa3",2,`A first-order reaction has k = 2.31 × 10⁻³ s⁻¹. How long will it take for 8 g of the reactant to reduce to 2 g? What is its half-life?`,0,0,`= t = (2.303/k) log([R]₀/[R])
t = (2.303/2.31 × 10⁻³) × log(8/2) = 997 × 0.602 ≈ 600 s
Half-life t½ = 0.693/k = 0.693/2.31 × 10⁻³ = 300 s. (Check: 8 g → 2 g is two half-lives = 600 s.)
MARKS: formula 1 + time 1 + half-life 1`,{k:"num"});
Q(2,"sa3",3,`The rate constant of a reaction doubles when the temperature rises from 300 K to 310 K. Calculate the activation energy. (R = 8.314 J K⁻¹ mol⁻¹)`,0,0,`= log(k₂/k₁) = (Ea/2.303R)(1/T₁ − 1/T₂)
log 2 = (Ea/(2.303 × 8.314)) × (10/(300 × 310))
0.301 = Ea × 10/(19.147 × 93000)
Ea = 0.301 × 19.147 × 9300 ≈ 53 600 J mol⁻¹ ≈ 53.6 kJ mol⁻¹
MARKS: formula 1 + substitution 1 + answer 1`,{k:"num"});
Q(2,"case",2,`Case study: Medicines carry an expiry date because the active drug slowly decomposes. A drug decomposes by first-order kinetics with a half-life of 30 days at room temperature. Storing it in a cool place slows decomposition.
(i) What fraction of the drug remains after 90 days? (1)
(ii) Does the half-life depend on how much drug there was at the start? (1)
(iii) Why does keeping it cool slow decomposition? (1)
(iv) What is the rule of thumb for the effect of a 10 K rise on rate? (1)`,0,0,`(i) 90 days = 3 half-lives, so (½)³ = 1/8 = 12.5% remains.
(ii) No — for first order, t½ = 0.693/k is independent of initial concentration.
(iii) At lower temperature fewer molecules have energy equal to or greater than Ea, so the rate constant is smaller.
(iv) The rate roughly doubles (k₂/k₁ ≈ 2) for a 10 K rise near room temperature.`);
Q(2,"la",3,`Derive the integrated rate equation for a first-order reaction R → P. Show that its half-life is independent of the initial concentration.`,0,0,`1. Rate = −d[R]/dt = k[R] ⇒ d[R]/[R] = −k dt.
2. Integrating: ln[R] = −kt + I. At t = 0, [R] = [R]₀ ⇒ I = ln[R]₀.
3. ln[R] = ln[R]₀ − kt ⇒ k = (1/t) ln([R]₀/[R]).
= k = (2.303/t) log([R]₀/[R])
4. At t = t½, [R] = [R]₀/2: k = (2.303/t½) log 2 ⇒ t½ = 0.693/k.
5. [R]₀ does not appear, so the half-life is independent of the initial concentration.
MARKS: rate law and integration 2 + final equation 1 + half-life 2`,{k:"der"});
/* 3 d- and f-Block Elements */
Q(3,"mcq",1,`In the graph of atomic radii, the 4d and 5d curves almost overlap. This is because of:`,["Lanthanoid contraction","Actinoid contraction","Inert pair effect","Increase in nuclear charge in the 3d series"],0,`Between the 4d and 5d series come the 14 lanthanoids. Their 4f electrons shield poorly, so the 5d atoms are pulled in and end up almost the same size as the 4d atoms (e.g. Zr ≈ Hf).`,{f:"chem|12",map:{"4d ≈ 5d (lanthanoid contraction)":""}});
Q(3,"mcq",1,`Which of these ions is colourless in aqueous solution?`,["Ti³⁺","V³⁺","Sc³⁺","Cr³⁺"],2,`Sc³⁺ has the configuration 3d⁰, so no d–d transition is possible. Ti³⁺ (d¹), V³⁺ (d²) and Cr³⁺ (d³) are coloured.`);
Q(3,"mcq",2,`The spin-only magnetic moment of Mn²⁺ (Z = 25) is:`,["2.84 BM","3.87 BM","4.90 BM","5.92 BM"],3,`Mn²⁺ = [Ar]3d⁵ with 5 unpaired electrons. μ = √(n(n + 2)) = √35 ≈ 5.92 BM.`,{k:"num"});
Q(3,"ar",1,`Assertion (A): Transition metals readily form alloys.
Reason (R): The atomic sizes of transition metals are very similar.`,0,0,`Both are true and R explains A. Atoms of similar size can replace one another in the crystal lattice, so transition metals mix easily to form alloys (e.g. brass, bronze, stainless steel).`);
Q(3,"sa2",1,`Why do transition elements show variable oxidation states?`,0,0,`The (n − 1)d and ns orbitals have very similar energies, so electrons from both can be used in bonding. Different numbers of d electrons can therefore be lost or shared, giving several oxidation states (e.g. Mn: +2 to +7).
MARKS: 2`,{k:"rsn"});
Q(3,"sa3",2,`What is lanthanoid contraction? Give its cause and two consequences.`,0,0,`1. Lanthanoid contraction: the steady decrease in atomic and ionic radii from La to Lu.
2. Cause: as each new electron enters the 4f subshell, the 4f electrons shield one another (and the outer electrons) poorly from the increasing nuclear charge, so the effective nuclear charge rises and the size falls.
3. Consequences:
- The 4d and 5d elements of the same group have almost equal radii (Zr 160 pm, Hf 159 pm), so they are hard to separate.
- The basic character of the hydroxides decreases from La(OH)₃ to Lu(OH)₃.
MARKS: definition 1 + cause 1 + consequences 1`,{k:"def"});
Q(3,"sa2",1,`Why is zinc not regarded as a transition element?`,0,0,`Zinc has the configuration [Ar]3d¹⁰4s² and its common ion Zn²⁺ is 3d¹⁰. Neither the atom nor the ion has a partly filled d subshell, so it does not fit the definition of a transition element (it also shows no typical transition properties such as colour or variable oxidation states).
MARKS: 2`,{k:"rsn"});
Q(3,"case",2,`Case study: Many industrial processes use transition metals: iron in the Haber process, V₂O₅ in the contact process and nickel for hydrogenating oils. Steel is iron with a little carbon in the gaps of its lattice.
(i) Give two reasons why transition metals are good catalysts. (1)
(ii) What are interstitial compounds? (1)
(iii) Give two properties of interstitial compounds. (1)
(iv) Why is E°(Mn³⁺/Mn²⁺) highly positive (+1.57 V)? (1)`,0,0,`(i) They show variable oxidation states, and they provide a large surface on which reactants are adsorbed and react.
(ii) Compounds formed when small atoms such as H, C or N occupy the empty spaces in the metal lattice.
(iii) They are very hard, have high melting points and keep metallic conductivity; they are chemically inert.
(iv) Mn²⁺ has the extra-stable half-filled 3d⁵ configuration, so Mn³⁺ (3d⁴) readily gains an electron.`);
Q(3,"sa3",2,`Compare lanthanoids and actinoids on three points.`,0,0,`- Oxidation states: lanthanoids mainly +3 (a few +2, +4); actinoids show a wider range (up to +7), because 5f, 6d and 7s energies are close.
- Radioactivity: lanthanoids (except promethium) are not radioactive; all actinoids are radioactive.
- Contraction: the actinoid contraction is larger than the lanthanoid contraction (5f electrons shield even more poorly).
(Also: actinoids form complexes more easily.)
MARKS: 1 each`,{k:"dif"});
/* 4 Coordination Compounds */
Q(4,"mcq",2,`For the tetrahedral splitting shown, the splitting energy Δt is related to the octahedral splitting Δo (same metal and ligands) by:`,["Δt = (4/9)Δo","Δt = (9/4)Δo","Δt = Δo","Δt = 2Δo"],0,`Only four ligands are present and none point straight at the d orbitals, so the splitting is smaller: Δt ≈ (4/9)Δo. That is why tetrahedral complexes are almost always high spin.`,{f:"chem|13",map:{"Δt = 4/9 Δo, so tetrahedral complexes are always high spin":""}});
Q(4,"mcq",1,`The two forms of [Pt(NH₃)₂Cl₂] shown are:`,["Geometrical isomers; the cis form is an anti-cancer drug","Optical isomers; both rotate plane-polarised light","Linkage isomers","Ionisation isomers"],0,`In the square-planar complex the two Cl ligands can be next to each other (cis) or opposite (trans): geometrical isomers. cis-platin is used in cancer treatment.`,{f:"chem|4"});
Q(4,"mcq",2,`The coordination number and oxidation state of iron in K₃[Fe(C₂O₄)₃] are:`,["6 and +3","3 and +3","6 and +2","3 and +6"],0,`Oxalate (C₂O₄²⁻) is bidentate, so 3 × 2 = 6 donor atoms. Charge: x + 3(−2) = −3 ⇒ x = +3.`);
Q(4,"ar",2,`Assertion (A): [Fe(CN)₆]³⁻ is weakly paramagnetic, while [FeF₆]³⁻ is strongly paramagnetic.
Reason (R): CN⁻ is a strong-field ligand that causes electrons to pair, while F⁻ is a weak-field ligand.`,0,0,`Both are true and R explains A. Fe³⁺ is d⁵. With CN⁻, Δo > P, so the electrons pair in t₂g (t₂g⁵): one unpaired electron. With F⁻, Δo < P (t₂g³e_g²): five unpaired electrons.`);
Q(4,"sa2",1,`Write the IUPAC names of (a) [Co(NH₃)₅Cl]Cl₂ and (b) K₄[Fe(CN)₆].`,0,0,`(a) Pentaamminechloridocobalt(III) chloride.
(b) Potassium hexacyanidoferrate(II).
MARKS: 1 + 1`);
Q(4,"sa3",2,`Using valence bond theory, explain the hybridisation, shape and magnetic behaviour of [Ni(CN)₄]²⁻. (Z of Ni = 28)`,0,0,`1. Ni²⁺: [Ar]3d⁸ — two unpaired electrons in the free ion.
2. CN⁻ is a strong-field ligand: it forces the two unpaired 3d electrons to pair, leaving one 3d orbital empty.
3. One 3d, one 4s and two 4p orbitals hybridise: dsp², taking four lone pairs from CN⁻.
4. Shape: square planar. No unpaired electrons: diamagnetic.
MARKS: configuration 1 + hybridisation and shape 1 + magnetism 1`);
Q(4,"sa3",3,`Draw the splitting of d orbitals in an octahedral field. For a d⁴ ion, write the configuration with (a) a strong-field and (b) a weak-field ligand, and state the number of unpaired electrons.`,0,0,`Octahedral field: three t₂g orbitals go lower and two e_g orbitals higher; the gap is Δo.
(a) Strong field (Δo > P): electrons pair in t₂g — t₂g⁴e_g⁰, 2 unpaired electrons (low spin).
(b) Weak field (Δo < P): the fourth electron goes to e_g — t₂g³e_g¹, 4 unpaired electrons (high spin).
MARKS: diagram 1 + (a) 1 + (b) 1`,{fs:"chem|3"});
Q(4,"case",2,`Case study: EDTA is used to remove lead from the body of a poisoned child and to measure the hardness of water. Haemoglobin and chlorophyll are natural coordination compounds.
(i) What is the denticity of EDTA⁴⁻? (1)
(ii) What is the chelate effect? (1)
(iii) Name the metal in haemoglobin and in chlorophyll. (1)
(iv) Why does EDTA remove lead ions from the body? (1)`,0,0,`(i) Hexadentate (6 donor atoms: 2 N and 4 O).
(ii) Complexes formed by polydentate ligands (rings) are more stable than similar complexes of monodentate ligands.
(iii) Iron in haemoglobin; magnesium in chlorophyll.
(iv) EDTA forms a very stable, water-soluble chelate with Pb²⁺, which is then excreted in urine.`);
Q(4,"la",3,`Describe the types of isomerism shown by coordination compounds, giving one example of each.`,0,0,`1. Structural isomerism:
- Ionisation: [Co(NH₃)₅SO₄]Br and [Co(NH₃)₅Br]SO₄ give different ions in solution.
- Linkage: an ambidentate ligand binds through different atoms — [Co(NH₃)₅(NO₂)]²⁺ (nitrito-N) and [Co(NH₃)₅(ONO)]²⁺ (nitrito-O).
- Coordination: ligands swap between cationic and anionic entities — [Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆].
- Solvate (hydrate): [Cr(H₂O)₆]Cl₃ (violet) and [Cr(H₂O)₅Cl]Cl₂·H₂O (grey-green).
2. Stereoisomerism:
- Geometrical: cis and trans [Pt(NH₃)₂Cl₂]; fac and mer [Co(NH₃)₃(NO₂)₃].
- Optical: non-superimposable mirror images, e.g. [Co(en)₃]³⁺.
MARKS: structural 3 + stereo 2`);
/* 5 Haloalkanes and Haloarenes */
Q(5,"mcq",2,`The mechanism shown in the figure happens fastest with:`,["(CH₃)₃CBr","(CH₃)₂CHBr","CH₃CH₂Br","CH₃Br"],3,`This is the SN2 mechanism (back-side attack in one step). Crowding around the carbon blocks the nucleophile, so methyl halides react fastest: CH₃X > 1° > 2° > 3°.`,{f:"chem|14",map:{"One step: rate = k[RX][Nu⁻]; the molecule turns inside out like an umbrella":""}});
Q(5,"mcq",1,`The major product of heating 2-bromobutane with alcoholic KOH is:`,["But-1-ene","But-2-ene","Butan-2-ol","Butane"],1,`Alcoholic KOH causes elimination. By Saytzeff's rule the more substituted alkene (but-2-ene) is the main product.`);
Q(5,"mcq",1,`Which reagent converts an alkyl chloride into an alkyl iodide (Finkelstein reaction)?`,["NaI in dry acetone","KI in water","I₂ with red phosphorus","HI with ZnCl₂"],0,`R–Cl + NaI → R–I + NaCl. NaCl is insoluble in dry acetone and precipitates, which drives the reaction forward.`);
Q(5,"ar",1,`Assertion (A): Chlorobenzene is less reactive than chloromethane towards nucleophilic substitution.
Reason (R): The C–Cl bond in chlorobenzene has partial double-bond character due to resonance.`,0,0,`Both are true and R explains A. Resonance with the ring makes the C–Cl bond shorter and stronger, so it is harder to break. (The sp² carbon and the instability of a phenyl cation also contribute.)`);
Q(5,"sa2",1,`Write two differences between SN1 and SN2 reactions.`,0,0,`- SN1 takes place in two steps through a carbocation; SN2 in one step through a transition state.
- SN1 rate = k[RX] (first order); SN2 rate = k[RX][Nu⁻] (second order).
(Also: SN1 gives racemisation, SN2 gives inversion; 3° halides prefer SN1, 1° prefer SN2.)
MARKS: 1 + 1`,{k:"dif"});
Q(5,"sa3",2,`Give reasons: (a) Haloalkanes are only slightly soluble in water. (b) Chloroform is stored in dark bottles filled to the brim. (c) The dipole moment of CH₂Cl₂ is greater than that of CCl₄.`,0,0,`(a) They cannot form hydrogen bonds with water; energy needed to break water's hydrogen bonds is not recovered.
(b) In light and air chloroform slowly forms phosgene (COCl₂), a poison; dark bottles keep out light and filling them keeps out air.
(c) In CCl₄ the four C–Cl dipoles cancel (symmetrical tetrahedron), giving zero; in CH₂Cl₂ they do not cancel.
MARKS: 1 each`,{k:"rsn"});
Q(5,"sa3",2,`How will you convert (a) ethanol to chloroethane, (b) propene to 1-bromopropane, (c) aniline to chlorobenzene?`,0,0,`(a) C₂H₅OH + SOCl₂ → C₂H₅Cl + SO₂ + HCl (gaseous by-products escape).
(b) CH₃CH=CH₂ + HBr, in the presence of a peroxide → CH₃CH₂CH₂Br (anti-Markovnikov addition).
(c) C₆H₅NH₂ + NaNO₂ + HCl (273–278 K) → C₆H₅N₂⁺Cl⁻; then CuCl/HCl (Sandmeyer) → C₆H₅Cl + N₂.
MARKS: 1 each`);
Q(5,"case",3,`Case study: 2-Chlorobutane has a carbon attached to four different groups. A pure sample of one form rotates plane-polarised light. When it reacts with aqueous KOH in conditions that favour SN1, the product is optically inactive; in SN2 conditions the product has the opposite configuration.
(i) What is a chiral carbon? (1)
(ii) Why is a racemic mixture optically inactive? (1)
(iii) Why does SN1 give a racemic product? (1)
(iv) What happens to configuration in SN2, and why? (1)`,0,0,`(i) A carbon atom bonded to four different groups.
(ii) It has equal amounts of the two enantiomers; their equal and opposite rotations cancel.
(iii) The intermediate carbocation is planar, so the nucleophile can attack equally from either face.
(iv) It is inverted, because the nucleophile attacks from the side opposite the leaving group (Walden inversion).`);
Q(5,"la",3,`Explain the mechanisms of SN1 and SN2 reactions with suitable examples. How do the structure of the haloalkane and the stereochemistry of the product differ in the two?`,0,0,`1. SN2 (e.g. CH₃Cl + OH⁻ → CH₃OH + Cl⁻): one step; OH⁻ attacks the carbon from the back while Cl⁻ leaves; transition state HO···C···Cl; rate = k[RX][OH⁻].
2. SN1 (e.g. (CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻): step 1 (slow) C–Br breaks to give the carbocation (CH₃)₃C⁺; step 2 (fast) OH⁻ attacks; rate = k[RX].
3. Structure: SN2 is fastest for CH₃X and 1° halides (little crowding); SN1 for 3° halides (stable carbocation, helped by polar protic solvents).
4. Stereochemistry: SN2 gives inversion of configuration; SN1 gives racemisation (attack on both faces of the flat carbocation).
MARKS: SN2 2 + SN1 2 + comparison 1`,{fs:"chem|14"});
/* 6 Alcohols, Phenols and Ethers */
Q(6,"mcq",1,`The dotted lines in the figure explain why ethanol:`,["Boils at a much higher temperature than propane","Burns with a blue flame","Is a weaker acid than phenol","Reacts with sodium metal"],0,`The dotted lines are hydrogen bonds between alcohol molecules. Extra energy is needed to break them, so ethanol (351 K) boils far higher than propane (231 K), which has a similar molar mass.`,{f:"chem|15",map:{"ethanol boils at 351 K":"","propane (similar mass) at 231 K":""}});
Q(6,"mcq",2,`Which is the most acidic?`,["Phenol","p-Nitrophenol","p-Cresol","Ethanol"],1,`–NO₂ withdraws electrons and spreads the negative charge of the phenoxide ion further, so p-nitrophenol is most acidic. –CH₃ (p-cresol) donates electrons and lowers acidity; ethanol is far weaker than any phenol.`);
Q(6,"mcq",1,`Which alcohol turns Lucas reagent cloudy immediately at room temperature?`,["Propan-1-ol","Butan-2-ol","2-Methylpropan-2-ol","Methanol"],2,`Tertiary alcohols react at once because they form stable tertiary carbocations. Secondary alcohols take about 5 minutes; primary alcohols do not react at room temperature.`);
Q(6,"ar",1,`Assertion (A): Phenol is more acidic than ethanol.
Reason (R): The phenoxide ion is stabilised by resonance, but the ethoxide ion is not.`,0,0,`Both are true and R explains A. In phenoxide the negative charge spreads over the ring by resonance, making it more stable; in ethoxide the ethyl group even pushes extra electron density onto O.`);
Q(6,"sa2",2,`Why is o-nitrophenol steam volatile while p-nitrophenol is not?`,0,0,`o-Nitrophenol forms an intramolecular hydrogen bond (between –OH and the nearby –NO₂ in the same molecule), so its molecules are not held together and it is volatile. p-Nitrophenol forms intermolecular hydrogen bonds that associate its molecules, so it is much less volatile.
MARKS: 2`,{k:"rsn"});
Q(6,"sa3",2,`Write chemical equations for (a) Kolbe's reaction, (b) the Reimer–Tiemann reaction and (c) Williamson synthesis of ethoxyethane.`,0,0,`(a) Sodium phenoxide + CO₂ (400 K, 4–7 atm), then H⁺ → salicylic acid (2-hydroxybenzoic acid).
(b) Phenol + CHCl₃ + aqueous NaOH (340 K), then H⁺ → salicylaldehyde (2-hydroxybenzaldehyde).
(c) C₂H₅ONa + C₂H₅Br → C₂H₅OC₂H₅ + NaBr.
MARKS: 1 each`);
Q(6,"sa3",2,`Give a chemical test to distinguish between (a) ethanol and phenol, (b) propan-1-ol and propan-2-ol, (c) phenol and benzoic acid.`,0,0,`(a) Neutral FeCl₃: phenol gives a violet colour; ethanol does not. (Or bromine water: phenol gives a white precipitate.)
(b) Iodoform test (I₂ + NaOH): propan-2-ol gives a yellow precipitate of CHI₃; propan-1-ol does not.
(c) NaHCO₃ solution: benzoic acid gives brisk effervescence of CO₂; phenol does not.
MARKS: 1 each`);
Q(6,"case",2,`Case study: Ethanol made by fermenting sugarcane molasses is blended with petrol. Industrial alcohol is "denatured" by adding methanol and other substances, because methanol is highly poisonous — even small amounts can cause blindness.
(i) Name the enzymes used to make ethanol from sucrose. (1)
(ii) Why is alcohol denatured? (1)
(iii) Why is methanol poisonous? (1)
(iv) Give a test to tell ethanol from methanol. (1)`,0,0,`(i) Invertase (sucrose → glucose + fructose) and zymase (glucose → ethanol + CO₂), both from yeast.
(ii) To make it unfit for drinking, so it can be sold cheaply for industrial use.
(iii) In the body it is oxidised to methanal (formaldehyde) and then methanoic acid, which damage the optic nerve and cause blindness or death.
(iv) Iodoform test: ethanol gives a yellow precipitate of iodoform; methanol does not.`);
Q(6,"la",3,`Write the mechanism of acid-catalysed dehydration of ethanol to ethene at 443 K. Why do tertiary alcohols dehydrate most easily?`,0,0,`1. Step 1 — protonation: C₂H₅–OH + H⁺ ⇌ C₂H₅–OH₂⁺ (fast).
2. Step 2 — loss of water: C₂H₅–OH₂⁺ → CH₃CH₂⁺ + H₂O (slow, rate-determining).
3. Step 3 — loss of a proton: CH₃CH₂⁺ → CH₂=CH₂ + H⁺ (the acid catalyst is regenerated).
4. Ease of dehydration: 3° > 2° > 1°, because the slow step forms a carbocation and tertiary carbocations are the most stable (electron push from three alkyl groups).
MARKS: three steps 3 + reasoning 2`,{k:"der"});
/* 7 Aldehydes, Ketones and Carboxylic Acids */
Q(7,"mcq",1,`Nucleophiles attack the carbonyl carbon (marked) because:`,["The carbon carries a partial positive charge","The carbon has a lone pair","The oxygen carries a partial positive charge","The C=O bond is non-polar"],0,`Oxygen is more electronegative, so the C=O bond is polar with δ+ on carbon and δ− on oxygen. Electron-rich nucleophiles attack the δ+ carbon.`,{f:"chem|16",map:{"Nu⁻ attacks here":"?"}});
Q(7,"mcq",1,`Which compound does NOT undergo aldol condensation?`,["Ethanal","Propanone","Benzaldehyde","Propanal"],2,`Aldol condensation needs an α-hydrogen. Benzaldehyde has none (it undergoes Cannizzaro reaction instead).`);
Q(7,"mcq",2,`The strongest acid among the following is:`,["CH₃COOH","ClCH₂COOH","FCH₂COOH","HCOOH"],2,`Electron-withdrawing halogens stabilise the carboxylate ion; fluorine is the most electronegative, so FCH₂COOH is the strongest acid here.`);
Q(7,"ar",1,`Assertion (A): Aldehydes are more reactive than ketones towards nucleophilic addition.
Reason (R): In ketones, two alkyl groups crowd the carbonyl carbon and reduce its positive charge.`,0,0,`Both are true and R explains A. Steric hindrance and the +I effect of two alkyl groups make the ketone carbon less accessible and less positive.`);
Q(7,"sa2",1,`Give a chemical test to distinguish between (a) propanal and propanone, (b) benzoic acid and phenol.`,0,0,`(a) Tollens' reagent: propanal gives a silver mirror; propanone does not. (Or iodoform: only propanone gives a yellow precipitate.)
(b) NaHCO₃: benzoic acid gives effervescence of CO₂; phenol does not.
MARKS: 1 + 1`);
Q(7,"sa3",2,`Write equations for (a) the Cannizzaro reaction of methanal, (b) Clemmensen reduction of propanone and (c) the Hell–Volhard–Zelinsky reaction of ethanoic acid.`,0,0,`(a) 2HCHO + conc. KOH → CH₃OH + HCOOK.
(b) CH₃COCH₃ + Zn–Hg/conc. HCl → CH₃CH₂CH₃ + H₂O.
(c) CH₃COOH + Cl₂ (red P), then H₂O → ClCH₂COOH + HCl.
MARKS: 1 each`);
Q(7,"sa3",3,`An organic compound C₃H₆O gives a positive iodoform test but does not reduce Tollens' reagent. Identify it and write the iodoform reaction. Also name its isomer that reduces Tollens' reagent.`,0,0,`1. Not reducing Tollens' → not an aldehyde, so it is a ketone; a positive iodoform test → it has a CH₃CO– group.
2. The compound is propanone, CH₃COCH₃.
3. CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃ (yellow) + CH₃COONa + 3NaI + 3H₂O.
4. Its isomer propanal (CH₃CH₂CHO) reduces Tollens' reagent.
MARKS: reasoning 1 + identity and equation 1 + isomer 1`);
Q(7,"case",1,`Case study: Formalin, a 40% solution of methanal, is used to preserve biological specimens. Vinegar is a 6–8% solution of ethanoic acid. Ethanoic acid boils at 391 K, higher than propan-1-ol (370 K) of similar mass.
(i) Which test distinguishes methanal from ethanoic acid? (1)
(ii) Why does ethanoic acid boil higher than propan-1-ol? (1)
(iii) What gas is given off when vinegar is added to baking soda? (1)
(iv) Why is methanal used to preserve specimens? (1)`,0,0,`(i) Tollens' test: methanal gives a silver mirror (or NaHCO₃: only ethanoic acid gives CO₂).
(ii) Carboxylic acids form hydrogen-bonded dimers, which hold molecules together more strongly than in alcohols.
(iii) Carbon dioxide.
(iv) It reacts with proteins and makes tissues hard, and it kills microbes that cause decay.`);
Q(7,"la",3,`Explain why carboxylic acids are acidic. How do electron-withdrawing and electron-donating groups affect their acidity? Arrange CH₃COOH, Cl₂CHCOOH, ClCH₂COOH and HCOOH in increasing order of acidity.`,0,0,`1. R–COOH ⇌ R–COO⁻ + H⁺. The carboxylate ion is stabilised by two equivalent resonance structures; the negative charge is shared equally by both oxygens, so the acid ionises readily.
2. Electron-withdrawing groups (–Cl, –F, –NO₂) spread the negative charge further and stabilise the anion → stronger acid. More such groups or closer to –COOH → even stronger.
3. Electron-donating groups (–CH₃) intensify the negative charge and destabilise the anion → weaker acid.
= CH₃COOH < HCOOH < ClCH₂COOH < Cl₂CHCOOH
MARKS: resonance 2 + substituent effects 2 + order 1`,{k:"rsn"});
/* 8 Amines */
Q(8,"mcq",1,`The shape around the nitrogen atom in trimethylamine, shown in the figure, is:`,["Pyramidal","Trigonal planar","Tetrahedral with four bonds","Linear"],0,`N is sp³ hybridised with three bonds and one lone pair, so the arrangement of atoms is pyramidal (C–N–C ≈ 108°).`,{f:"chem|17"});
Q(8,"mcq",2,`Which is the strongest base in aqueous solution?`,["NH₃","CH₃NH₂","(CH₃)₂NH","C₆H₅NH₂"],2,`In water: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ > C₆H₅NH₂, a balance of the +I effect, solvation by hydrogen bonding and crowding. Aniline is weakest (lone pair delocalised into the ring).`);
Q(8,"mcq",1,`The carbylamine test is given by:`,["Aniline","N-Methylaniline","N,N-Dimethylaniline","Trimethylamine"],0,`Only primary amines (aliphatic or aromatic) give the foul-smelling isocyanide with CHCl₃ and alcoholic KOH. Aniline is a primary amine.`);
Q(8,"ar",1,`Assertion (A): Aniline does not undergo the Friedel–Crafts reaction.
Reason (R): Aniline forms a salt with the Lewis acid catalyst AlCl₃.`,0,0,`Both are true and R explains A. The lone pair on N bonds to AlCl₃, giving a positively charged nitrogen that strongly deactivates the ring.`);
Q(8,"sa2",1,`Why is aniline a weaker base than ammonia?`,0,0,`In aniline the lone pair on nitrogen is delocalised into the benzene ring by resonance, so it is less available to accept a proton. (Also, the anilinium ion is less stabilised by resonance than aniline.) In ammonia the lone pair is fully available.
MARKS: 2`,{k:"rsn"});
Q(8,"sa3",2,`How will you convert (a) benzene into aniline, (b) aniline into phenol, (c) aniline into 2,4,6-tribromoaniline?`,0,0,`(a) Benzene + conc. HNO₃/conc. H₂SO₄ → nitrobenzene; then Sn/HCl (or Fe/HCl) → aniline.
(b) Aniline + NaNO₂/HCl at 273–278 K → benzenediazonium chloride; warm with water → phenol + N₂ + HCl.
(c) Aniline + bromine water at room temperature → 2,4,6-tribromoaniline (white precipitate).
MARKS: 1 each`);
Q(8,"sa3",2,`How does Hinsberg's reagent help distinguish primary, secondary and tertiary amines?`,0,0,`Hinsberg's reagent is benzenesulphonyl chloride (C₆H₅SO₂Cl).
- Primary amine: forms N-alkylbenzenesulphonamide, which has an acidic N–H and dissolves in alkali.
- Secondary amine: forms N,N-dialkylbenzenesulphonamide, with no N–H; it is insoluble in alkali.
- Tertiary amine: does not react.
MARKS: 1 each`);
Q(8,"case",2,`Case study: Bright orange and red dyes are made by coupling diazonium salts with phenols or amines. Benzenediazonium chloride is made from aniline in an ice bath, and it must be used at once.
(i) What reagents and temperature are used for diazotisation? (1)
(ii) Why must the temperature be kept low? (1)
(iii) Name the orange dye formed with phenol (in alkali). (1)
(iv) What is formed when the diazonium salt is warmed with KI? (1)`,0,0,`(i) NaNO₂ and dilute HCl at 273–278 K (0–5 °C).
(ii) Diazonium salts decompose (giving phenol and N₂) at higher temperatures.
(iii) p-Hydroxyazobenzene.
(iv) Iodobenzene (with N₂ given off).`);
Q(8,"la",3,`Describe the Gabriel phthalimide synthesis and the Hoffmann bromamide degradation with equations. Why can't the Gabriel method be used to prepare aniline?`,0,0,`1. Gabriel synthesis: phthalimide + ethanolic KOH → potassium phthalimide; + R–X → N-alkylphthalimide; hydrolysis with NaOH (or hydrazine) → R–NH₂ (a pure primary amine).
2. Hoffmann bromamide degradation: R–CONH₂ + Br₂ + 4NaOH → R–NH₂ + Na₂CO₃ + 2NaBr + 2H₂O; the amine has one carbon fewer than the amide.
3. Aniline cannot be made by the Gabriel method because aryl halides do not undergo nucleophilic substitution with the phthalimide anion (the C–X bond is strengthened by resonance).
MARKS: Gabriel 2 + Hoffmann 2 + reason 1`);
/* 9 Biomolecules */
Q(9,"mcq",2,`In the Haworth structure shown, the –OH on C1 points down. This form of glucose is called:`,["α-D-glucopyranose","β-D-glucopyranose","α-D-glucofuranose","L-glucose"],0,`A six-membered ring with one oxygen is a pyranose. With the C1–OH down (on the opposite side to the CH₂OH group) it is the α anomer.`,{f:"chem|18",map:{"α-D-(+)-glucopyranose":"","C1–OH down: α":"","C1–OH up: β":""}});
Q(9,"mcq",1,`The link shown in the box, formed between two amino acids, is called:`,["A peptide (amide) bond","A glycosidic bond","A phosphodiester bond","A hydrogen bond"],0,`The –COOH of one amino acid and the –NH₂ of the next lose a water molecule, forming the –CO–NH– peptide (amide) link.`,{f:"chem|19",map:{"peptide bond":"?"}});
Q(9,"mcq",1,`Which of these is a non-reducing sugar?`,["Glucose","Maltose","Sucrose","Lactose"],2,`In sucrose, glucose and fructose are joined through their reducing groups (C1 of glucose and C2 of fructose), so it cannot reduce Tollens' or Fehling's reagent.`);
Q(9,"ar",2,`Assertion (A): Sucrose is dextrorotatory, but the mixture formed on its hydrolysis is laevorotatory.
Reason (R): The laevorotation of fructose (−92.4°) is larger than the dextrorotation of glucose (+52.5°).`,0,0,`Both are true and R explains A. Hydrolysis gives equal amounts of glucose and fructose; the larger negative rotation of fructose wins, so the sign of rotation changes — hence the product is called invert sugar.`);
Q(9,"sa2",1,`Write two differences between DNA and RNA.`,0,0,`- Sugar: DNA has 2-deoxyribose; RNA has ribose.
- Bases: DNA has thymine (A, G, C, T); RNA has uracil instead (A, G, C, U).
(Also: DNA is double-stranded and carries heredity; RNA is usually single-stranded and helps make proteins.)
MARKS: 1 + 1`,{k:"dif"});
Q(9,"sa3",2,`Give three reactions of glucose that support its open-chain structure, and two facts that the open-chain structure cannot explain.`,0,0,`Support:
- With HI on prolonged heating it gives n-hexane → six carbons in a straight chain.
- With hydroxylamine it forms an oxime → a carbonyl group is present.
- With acetic anhydride it forms a penta-acetate → five –OH groups.
(Also: bromine water oxidises it to gluconic acid → the carbonyl is an aldehyde.)
Not explained:
- It does not give Schiff's test or react with NaHSO₃, though it has an aldehyde group.
- It exists in two forms (α and β) with different melting points and rotations.
MARKS: 3 reactions 2 + 2 facts 1`);
Q(9,"sa2",2,`What is denaturation of proteins? Which level of structure is unaffected? Give an example.`,0,0,`Denaturation is the loss of a protein's biological activity when heat, a change in pH or chemicals destroy its secondary and tertiary structure (hydrogen bonds break and the chain unfolds).
The primary structure (sequence of amino acids joined by peptide bonds) is unaffected. Examples: boiling an egg (albumin coagulates), curdling of milk.
MARKS: 2`,{k:"def"});
Q(9,"case",1,`Case study: A doctor finds that a girl who avoids sunlight and milk has weak, soft bones, while her brother, who rarely eats fruit, has bleeding gums.
(i) Which vitamin deficiencies are these? (1)
(ii) Name the fat-soluble vitamins. (1)
(iii) Why must water-soluble vitamins be taken regularly? (1)
(iv) Which water-soluble vitamin is an exception and can be stored? (1)`,0,0,`(i) Vitamin D deficiency (rickets / soft bones) and vitamin C deficiency (scurvy / bleeding gums).
(ii) Vitamins A, D, E and K.
(iii) They are not stored in the body; any excess is removed in urine.
(iv) Vitamin B₁₂.`);
Q(9,"la",3,`Describe the primary, secondary, tertiary and quaternary structures of proteins. Distinguish between fibrous and globular proteins.`,0,0,`1. Primary: the sequence of amino acids in each polypeptide chain; changing even one amino acid can change the protein.
2. Secondary: the shape of the chain held by hydrogen bonds between –CO– and –NH– groups — α-helix (right-handed coil) or β-pleated sheet (chains side by side).
3. Tertiary: the overall folding of the whole chain, held by hydrogen bonds, disulphide links, van der Waals and electrostatic forces.
4. Quaternary: the arrangement of two or more polypeptide subunits (e.g. haemoglobin has four).
5. Fibrous proteins: long, thread-like, insoluble in water (keratin, myosin). Globular proteins: chains coiled into spheres, soluble in water (insulin, albumin).
MARKS: four structures 4 + fibrous vs globular 1`);

/* ======================= MATHEMATICS ======================= */
CUR="math";
var LPM={"Max Z = 3x + 2y":"Z = 3x + 2y","O: 0, A: 15, B: 18, C: 10":"","maximum 18 at B(4, 3)":""},TRM={"P(A) = 0.032 · P(E₁|A) = 0.012/0.032 = 0.375":"","→ 0.6 × 0.02 = 0.012":"","→ 0.4 × 0.05 = 0.020":""};
/* 0 Relations and Functions */
Q(0,"mcq",1,`Which of the arrow diagrams (i), (ii) and (iii) shows a function that is onto but not one-one?`,["(i)","(ii)","(iii)","None of them"],1,`In (ii) both 1 and 2 go to a (not one-one), but every element of B (a and b) is used (onto). (i) is one-one but not onto (d is unused); (iii) is both.`,{f:"math|1",map:{"one-one, not onto":"(i)","onto, not one-one":"(ii)","bijective":"(iii)"}});
Q(0,"mcq",2,`The relation R = {(1, 1), (2, 2), (3, 3), (1, 2)} on the set {1, 2, 3} is:`,["Reflexive and transitive but not symmetric","Reflexive and symmetric but not transitive","An equivalence relation","Symmetric only"],0,`All (a, a) are present, so R is reflexive. (1, 2) is in R but (2, 1) is not, so it is not symmetric. Checking every chain — (1, 1),(1, 2) → (1, 2); (1, 2),(2, 2) → (1, 2) — shows it is transitive.`,{k:"prf"});
Q(0,"mcq",1,`The function f: R → R, f(x) = x³ is:`,["One-one and onto","One-one but not onto","Onto but not one-one","Neither one-one nor onto"],0,`x₁³ = x₂³ ⇒ x₁ = x₂, so it is one-one. Every real y has the real cube root x = ∛y with f(x) = y, so it is onto.`);
Q(0,"ar",1,`Assertion (A): The function f: N → N, f(x) = 2x is not onto.
Reason (R): The odd natural numbers have no pre-image under f.`,0,0,`Both are true and R explains A. The range is {2, 4, 6, …}, which is not the whole codomain N, because no natural number doubles to an odd number.`);
Q(0,"sa2",1,`Show that the relation R on R given by R = {(a, b) : a ≤ b} is reflexive and transitive but not symmetric.`,0,0,`- Reflexive: a ≤ a for every real a, so (a, a) ∈ R.
- Transitive: a ≤ b and b ≤ c ⇒ a ≤ c, so (a, c) ∈ R.
- Not symmetric: (1, 2) ∈ R since 1 ≤ 2, but (2, 1) ∉ R since 2 ≰ 1.
MARKS: reflexive and transitive 1 + counter-example 1`,{k:"prf"});
Q(0,"sa3",2,`Show that the relation R on A = {1, 2, 3, …, 10} given by R = {(a, b) : |a − b| is a multiple of 3} is an equivalence relation. Write the set of elements related to 1.`,0,0,`1. Reflexive: |a − a| = 0 is a multiple of 3, so (a, a) ∈ R.
2. Symmetric: if |a − b| is a multiple of 3, so is |b − a| = |a − b|.
3. Transitive: if a − b = 3m and b − c = 3n, then a − c = 3(m + n), a multiple of 3.
So R is an equivalence relation.
= Elements related to 1: {1, 4, 7, 10}
MARKS: three properties 2 + equivalence class 1`,{k:"prf"});
Q(0,"sa3",2,`Show that f: R → R, f(x) = (2x − 1)/3 is one-one and onto.`,0,0,`1. One-one: (2x₁ − 1)/3 = (2x₂ − 1)/3 ⇒ 2x₁ = 2x₂ ⇒ x₁ = x₂.
2. Onto: take any real y. Solve y = (2x − 1)/3 ⇒ x = (3y + 1)/2, which is real.
3. f((3y + 1)/2) = (3y + 1 − 1)/3 = y, so every y has a pre-image.
Hence f is a bijection.
MARKS: one-one 1 + onto 2`,{k:"prf"});
Q(0,"case",2,`Case study: A school gives each of its 40 Class 12 students a locker. There are 50 lockers numbered 1 to 50, and no two students share a locker. Let f(student) = locker number.
(i) Is f a function? Why? (1)
(ii) Is f one-one? (1)
(iii) Is f onto the set of 50 lockers? (1)
(iv) What is the smallest number of lockers for which such a one-one f could also be onto? (1)`,0,0,`(i) Yes — every student gets exactly one locker.
(ii) Yes — no two students share a locker, so different students have different images.
(iii) No — only 40 of the 50 lockers are used, so 10 lockers have no pre-image.
(iv) 40 lockers (the two sets must have the same number of elements for a bijection).`);
Q(0,"la",3,`Show that the relation R on the set of all lines in a plane, given by R = {(L₁, L₂) : L₁ is parallel to L₂} (a line is taken as parallel to itself), is an equivalence relation. Find the set of all lines related to the line y = 3x − 1.`,0,0,`1. Reflexive: every line is parallel to itself, so (L, L) ∈ R.
2. Symmetric: if L₁ ∥ L₂ then L₂ ∥ L₁.
3. Transitive: if L₁ ∥ L₂ and L₂ ∥ L₃, then L₁ ∥ L₃ (all have the same slope or are all vertical).
So R is an equivalence relation.
4. Lines parallel to y = 3x − 1 have the same slope 3.
= Required set: {y = 3x + c : c ∈ R}
MARKS: three properties 3 + slope argument 1 + set 1`,{k:"prf"});
/* 1 Inverse Trigonometric Functions */
Q(1,"mcq",1,`From the graph of y = sin⁻¹x shown, the range of sin⁻¹x is:`,["[−π/2, π/2]","[0, π]","(−π/2, π/2)","[−1, 1]"],0,`The graph runs from (−1, −π/2) to (1, π/2), so the outputs fill [−π/2, π/2]; [−1, 1] is the domain.`,{f:"math|0",k:"gr"});
Q(1,"mcq",2,`The principal value of cos⁻¹(−√3/2) is:`,["−π/6","π/6","5π/6","7π/6"],2,`cos⁻¹(−x) = π − cos⁻¹x, so cos⁻¹(−√3/2) = π − π/6 = 5π/6, which lies in [0, π].`);
Q(1,"mcq",2,`The value of tan⁻¹(√3) − sec⁻¹(−2) is:`,["π","−π/3","π/3","2π/3"],1,`tan⁻¹(√3) = π/3. sec⁻¹(−2) = π − sec⁻¹(2) = π − π/3 = 2π/3. Difference = π/3 − 2π/3 = −π/3.`);
Q(1,"ar",2,`Assertion (A): sin⁻¹(sin 3π/4) = π/4.
Reason (R): The principal value branch of sin⁻¹x is [−π/2, π/2].`,0,0,`Both are true and R explains A. 3π/4 is outside [−π/2, π/2], so the answer is not 3π/4. sin 3π/4 = sin π/4, and π/4 lies in the principal branch, so sin⁻¹(sin 3π/4) = π/4.`);
Q(1,"sa2",1,`Find the domain of the function sin⁻¹(2x − 1).`,0,0,`sin⁻¹ needs its input in [−1, 1]: −1 ≤ 2x − 1 ≤ 1 ⇒ 0 ≤ 2x ≤ 2 ⇒ 0 ≤ x ≤ 1.
= Domain = [0, 1]
MARKS: inequality 1 + answer 1`);
Q(1,"sa2",2,`Evaluate cos⁻¹(cos 7π/6).`,0,0,`7π/6 is not in [0, π], so the answer is not 7π/6.
cos 7π/6 = −√3/2 = cos 5π/6, and 5π/6 is in [0, π].
= cos⁻¹(cos 7π/6) = 5π/6
MARKS: 2`);
Q(1,"sa3",2,`Find the value of tan⁻¹(1) + cos⁻¹(−1/2) + sin⁻¹(−1/2).`,0,0,`1. tan⁻¹(1) = π/4.
2. cos⁻¹(−1/2) = π − π/3 = 2π/3.
3. sin⁻¹(−1/2) = −π/6.
= Sum = π/4 + 2π/3 − π/6 = (3π + 8π − 2π)/12 = 9π/12 = 3π/4
MARKS: 1 each`);
Q(1,"case",2,`Case study: A wheelchair ramp rises 1 m over a horizontal distance of √3 m. The angle of the ramp is found using inverse trigonometric functions.
(i) Find the angle of the ramp using tan⁻¹. (1)
(ii) What is the principal value of sin⁻¹(1/2)? (1)
(iii) Write the domain and range of tan⁻¹x. (1)
(iv) Find cos⁻¹(cos(−π/3)). (1)`,0,0,`(i) θ = tan⁻¹(1/√3) = π/6 (30°).
(ii) π/6.
(iii) Domain R; range (−π/2, π/2).
(iv) cos(−π/3) = cos(π/3) = 1/2, so the answer is π/3 (it must lie in [0, π]).`);
/* 2 Matrices */
Q(2,"mcq",1,`If A is a 3 × 2 matrix and B is a 2 × 4 matrix, the order of AB is:`,["2 × 2","3 × 4","4 × 3","AB is not defined"],1,`Columns of A (2) = rows of B (2), so AB exists, with the rows of A and the columns of B: 3 × 4.`);
Q(2,"mcq",1,`The matrix A = [0 2; −2 0] is:`,["Symmetric","Skew-symmetric","Identity","Diagonal"],1,`Aᵀ = [0 −2; 2 0] = −A, and its diagonal entries are 0, so A is skew-symmetric.`);
Q(2,"mcq",1,`For matrices A and B for which AB is defined, (AB)ᵀ equals:`,["AᵀBᵀ","BᵀAᵀ","BA","(BA)ᵀ"],1,`The transpose of a product is the product of the transposes in reverse order: (AB)ᵀ = BᵀAᵀ.`);
Q(2,"ar",1,`Assertion (A): For square matrices A and B of the same order, AB need not equal BA.
Reason (R): Matrix multiplication is not commutative in general.`,0,0,`Both are true and R explains A. For example, A = [1 1; 0 0] and B = [1 0; 1 0] give AB = [2 0; 0 0] but BA = [1 1; 1 1].`);
Q(2,"sa2",1,`Find x and y if [x + y  2; 5  x − y] = [6  2; 5  2].`,0,0,`Equal matrices have equal corresponding entries: x + y = 6 and x − y = 2.
Adding: 2x = 8 ⇒ x = 4; then y = 2.
MARKS: equations 1 + values 1`);
Q(2,"sa3",2,`Express A = [3 5; 1 −1] as the sum of a symmetric and a skew-symmetric matrix.`,0,0,`1. Aᵀ = [3 1; 5 −1].
2. P = ½(A + Aᵀ) = ½[6 6; 6 −2] = [3 3; 3 −1] (Pᵀ = P, symmetric).
3. Q = ½(A − Aᵀ) = ½[0 4; −4 0] = [0 2; −2 0] (Qᵀ = −Q, skew-symmetric).
= A = P + Q = [3 3; 3 −1] + [0 2; −2 0]
MARKS: P 1 + Q 1 + check 1`);
Q(2,"sa3",3,`If A = [1 2; 2 1], show that A² − 2A − 3I = O. Hence find A⁻¹.`,0,0,`1. A² = [1·1 + 2·2  1·2 + 2·1; 2·1 + 1·2  2·2 + 1·1] = [5 4; 4 5].
2. A² − 2A − 3I = [5 − 2 − 3  4 − 4 − 0; 4 − 4 − 0  5 − 2 − 3] = O.
3. Multiply A² − 2A = 3I by A⁻¹: A − 2I = 3A⁻¹.
= A⁻¹ = ⅓(A − 2I) = ⅓[−1 2; 2 −1]
MARKS: A² 1 + verification 1 + inverse 1`);
Q(2,"case",1,`Case study: Two shops sell notebooks, pens and bags. Monday's sales: Shop 1 — 10 notebooks, 20 pens, 2 bags; Shop 2 — 15 notebooks, 10 pens, 4 bags. Prices: notebook ₹40, pen ₹10, bag ₹300. Let S = [10 20 2; 15 10 4] and P = [40; 10; 300].
(i) What is the order of S? (1)
(ii) Find SP. (1)
(iii) What does each entry of SP represent? (1)
(iv) Can PS be found? Give a reason. (1)`,0,0,`(i) 2 × 3.
(ii) SP = [10·40 + 20·10 + 2·300; 15·40 + 10·10 + 4·300] = [1200; 1900].
(iii) The total money each shop earned on Monday: Shop 1 ₹1200, Shop 2 ₹1900.
(iv) No — P is 3 × 1 and S is 2 × 3; P has 1 column but S has 2 rows, so PS is not defined.`);
/* 3 Determinants */
Q(3,"mcq",2,`The area of triangle ABC shown in the figure is:`,["14 square units","7 square units","3.5 square units","10 square units"],1,`Area = ½|1(2 − 5) + 5(5 − 1) + 3(1 − 2)| = ½|−3 + 20 − 3| = ½ × 14 = 7 square units.`,{f:"math|13",map:{"= ½ |1(2 − 5) + 5(5 − 1) + 3(1 − 2)|":"","= ½ × 14 = 7 square units":""},k:"num"});
Q(3,"mcq",2,`If A is a 3 × 3 matrix with |A| = 4, then |2A| is:`,["8","16","32","64"],2,`|kA| = kⁿ|A| for an n × n matrix: |2A| = 2³ × 4 = 32.`);
Q(3,"mcq",2,`For what value of k are the points (1, 1), (2, 3) and (k, 5) collinear?`,["1","2","3","4"],2,`Collinear ⇔ area = 0: 1(3 − 5) + 2(5 − 1) + k(1 − 3) = −2 + 8 − 2k = 0 ⇒ k = 3.`,{k:"num"});
Q(3,"ar",1,`Assertion (A): A square matrix A has an inverse only if |A| ≠ 0.
Reason (R): A⁻¹ = (1/|A|) adj A.`,0,0,`Both are true and R explains A. The formula needs division by |A|, which is impossible when |A| = 0; such a matrix is singular and has no inverse.`);
Q(3,"sa2",1,`Find adj A and A⁻¹ for A = [3 1; 2 4].`,0,0,`|A| = 12 − 2 = 10.
adj A = [4 −1; −2 3] (swap the diagonal entries, change the signs of the others).
= A⁻¹ = (1/10)[4 −1; −2 3]
MARKS: adj 1 + inverse 1`);
Q(3,"sa3",2,`Solve the system 2x + 3y = 8, x − y = −1 by the matrix method.`,0,0,`1. A = [2 3; 1 −1], X = [x; y], B = [8; −1]; |A| = −2 − 3 = −5 ≠ 0, so a unique solution exists.
2. adj A = [−1 −3; −1 2]; A⁻¹ = (1/−5)[−1 −3; −1 2].
3. X = A⁻¹B = (1/−5)[−8 + 3; −8 − 2] = (1/−5)[−5; −10] = [1; 2].
= x = 1, y = 2
MARKS: |A| 1 + inverse 1 + solution 1`);
Q(3,"sa3",1,`Evaluate the determinant |1 2 3; 0 4 5; 1 0 6|.`,0,0,`Expanding along the first column (it has a zero):
= 1 × |4 5; 0 6| − 0 + 1 × |2 3; 4 5|
= 1(24 − 0) + 1(10 − 12) = 24 − 2 = 22
MARKS: expansion 2 + answer 1`);
Q(3,"la",3,`Solve, using the inverse of a matrix: x + y + z = 6, x − y + z = 2, 2x + y − z = 1.`,0,0,`1. A = [1 1 1; 1 −1 1; 2 1 −1], B = [6; 2; 1].
2. |A| = 1(1 − 1) − 1(−1 − 2) + 1(1 + 2) = 0 + 3 + 3 = 6 ≠ 0.
3. Cofactors: A₁₁ = 0, A₁₂ = 3, A₁₃ = 3; A₂₁ = 2, A₂₂ = −3, A₂₃ = 1; A₃₁ = 2, A₃₂ = 0, A₃₃ = −2.
4. adj A = [0 2 2; 3 −3 0; 3 1 −2], A⁻¹ = (1/6) adj A.
5. X = A⁻¹B = (1/6)[0 + 4 + 2; 18 − 6 + 0; 18 + 2 − 2] = (1/6)[6; 12; 18].
= x = 1, y = 2, z = 3
MARKS: |A| 1 + cofactors and adjoint 2 + solution 2`,{k:"num"});
/* 4 Continuity and Differentiability */
Q(4,"mcq",1,`At x = 0, the function y = |x| shown in the graph is:`,["Continuous but not differentiable","Differentiable but not continuous","Both continuous and differentiable","Neither continuous nor differentiable"],0,`There is no break, so it is continuous. The left-hand derivative is −1 and the right-hand derivative is +1 (a corner), so it is not differentiable at 0.`,{f:"math|2",map:{"corner at 0: LHD = −1, RHD = +1":""},k:"gr"});
Q(4,"mcq",2,`The derivative of sin⁻¹x at x = 1/2 is:`,["1/2","2/√3","√3/2","2"],1,`d/dx sin⁻¹x = 1/√(1 − x²). At x = 1/2: 1/√(3/4) = 2/√3.`,{k:"num"});
Q(4,"mcq",1,`If y = e^(sin x), then dy/dx is:`,["e^(sin x)","cos x · e^(sin x)","−cos x · e^(sin x)","sin x · e^(cos x)"],1,`Chain rule: d/dx e^(u) = e^(u) du/dx with u = sin x, du/dx = cos x.`);
Q(4,"ar",1,`Assertion (A): The function f(x) = |x| is continuous at x = 0.
Reason (R): Every continuous function is differentiable.`,0,2,`A is true (LHL = RHL = f(0) = 0). R is false: |x| itself is continuous at 0 but not differentiable there. (It is true that every differentiable function is continuous.)`);
Q(4,"sa2",1,`Find k if f(x) = kx² for x ≤ 2 and f(x) = 3 for x > 2 is continuous at x = 2.`,0,0,`LHL = f(2) = 4k; RHL = 3.
Continuity: 4k = 3 ⇒ k = 3/4.
MARKS: limits 1 + value 1`);
Q(4,"sa3",2,`If x = a(θ + sin θ) and y = a(1 − cos θ), find dy/dx.`,0,0,`1. dx/dθ = a(1 + cos θ); dy/dθ = a sin θ.
2. dy/dx = (dy/dθ)/(dx/dθ) = sin θ/(1 + cos θ).
3. Using sin θ = 2 sin(θ/2) cos(θ/2) and 1 + cos θ = 2 cos²(θ/2):
= dy/dx = tan(θ/2)
MARKS: derivatives 1 + ratio 1 + simplification 1`);
Q(4,"sa3",2,`Differentiate y = (sin x)ˣ with respect to x.`,0,0,`1. Take logs: log y = x log(sin x).
2. Differentiate: (1/y)(dy/dx) = log(sin x) + x × (cos x/sin x).
= dy/dx = (sin x)ˣ [log(sin x) + x cot x]
MARKS: logs 1 + differentiation 1 + answer 1`);
Q(4,"sa3",3,`If y = sin⁻¹x, show that (1 − x²) d²y/dx² − x dy/dx = 0.`,0,0,`1. dy/dx = 1/√(1 − x²), so √(1 − x²) (dy/dx) = 1.
2. Square: (1 − x²)(dy/dx)² = 1.
3. Differentiate: (1 − x²) · 2(dy/dx)(d²y/dx²) − 2x(dy/dx)² = 0.
4. Divide by 2(dy/dx) (≠ 0): (1 − x²) d²y/dx² − x dy/dx = 0. Hence proved.
MARKS: first derivative 1 + squaring and differentiating 1 + result 1`,{k:"prf"});
Q(4,"case",2,`Case study: The charge for a taxi ride of x km is f(x) = 50 for 0 < x ≤ 2 and f(x) = 50 + k(x − 2) for x > 2. The company wants the fare to have no sudden jump at 2 km, and checks whether the rate of change is smooth there.
(i) Find the left-hand limit of f at x = 2. (1)
(ii) Show that f is continuous at x = 2 for every k. (1)
(iii) If k = 15, find the left- and right-hand derivatives at x = 2. (1)
(iv) Is f differentiable at x = 2 when k = 15? (1)`,0,0,`(i) 50.
(ii) RHL = 50 + k(0) = 50 = LHL = f(2), so f is continuous at 2 for any k.
(iii) LHD = 0 (fare is constant before 2 km); RHD = 15.
(iv) No — LHD ≠ RHD, so f is not differentiable at x = 2 (the graph has a corner).`);
/* 5 Application of Derivatives */
Q(5,"mcq",2,`A 5 m ladder leans against a wall, as shown. Its foot slides away from the wall at 2 m/s. When the foot is 3 m from the wall, the top slides down at:`,["1.5 m/s","2 m/s","2.67 m/s","0.75 m/s"],0,`x² + y² = 25; at x = 3, y = 4. 2x(dx/dt) + 2y(dy/dt) = 0 ⇒ 3 × 2 + 4(dy/dt) = 0 ⇒ dy/dt = −1.5 m/s. The minus sign means the top moves down at 1.5 m/s.`,{f:"math|4",k:"num"});
Q(5,"mcq",1,`At the local maximum of the curve shown, the first and second derivatives satisfy:`,["f′ = 0 and f″ < 0","f′ = 0 and f″ > 0","f′ > 0 and f″ = 0","f′ < 0 and f″ < 0"],0,`At a turning point the tangent is horizontal (f′ = 0). At a peak the curve bends downwards, so f″ < 0.`,{f:"math|3",map:{"f′ = 0, f″ < 0":"","f′ = 0, f″ > 0":""},k:"gr"});
Q(5,"mcq",2,`The function f(x) = x³ − 3x is decreasing on the interval:`,["(−∞, −1)","(−1, 1)","(1, ∞)","(0, ∞)"],1,`f′(x) = 3x² − 3 = 3(x − 1)(x + 1), which is negative between −1 and 1.`);
Q(5,"ar",2,`Assertion (A): f(x) = x³ has neither a maximum nor a minimum at x = 0.
Reason (R): f′(x) does not change sign as x passes through 0.`,0,0,`Both are true and R explains A. f′(x) = 3x² ≥ 0 on both sides of 0, so there is no sign change; x = 0 is a point of inflection.`);
Q(5,"sa2",1,`The side of a square sheet increases at 3 cm/s. How fast is its area increasing when the side is 10 cm?`,0,0,`A = s² ⇒ dA/dt = 2s (ds/dt) = 2 × 10 × 3 = 60 cm²/s.
MARKS: relation 1 + answer with unit 1`,{k:"num"});
Q(5,"sa3",2,`Find the intervals in which f(x) = 2x³ − 9x² + 12x + 1 is increasing or decreasing.`,0,0,`1. f′(x) = 6x² − 18x + 12 = 6(x − 1)(x − 2); f′(x) = 0 at x = 1, 2.
2. x < 1: f′ > 0; 1 < x < 2: f′ < 0; x > 2: f′ > 0.
= Increasing on (−∞, 1) and (2, ∞); decreasing on (1, 2)
MARKS: f′ and critical points 1 + sign check 1 + answer 1`);
Q(5,"sa3",2,`Find the absolute maximum and minimum values of f(x) = x³ − 6x² + 9x + 1 on [0, 4].`,0,0,`1. f′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3); critical points x = 1, 3 (both in [0, 4]).
2. f(0) = 1, f(1) = 5, f(3) = 1, f(4) = 5.
= Absolute maximum 5 (at x = 1 and x = 4); absolute minimum 1 (at x = 0 and x = 3)
MARKS: critical points 1 + values 1 + conclusion 1`);
Q(5,"la",3,`An open box is made from a square sheet of side 24 cm by cutting equal squares from each corner and folding up the sides. Find the side of the square to be cut so that the volume is maximum, and the maximum volume.`,0,0,`1. Let x cm be the side cut. Base = (24 − 2x) by (24 − 2x), height = x, with 0 < x < 12.
2. V = x(24 − 2x)².
3. dV/dx = (24 − 2x)² − 4x(24 − 2x) = (24 − 2x)(24 − 6x); dV/dx = 0 ⇒ x = 4 (x = 12 gives zero volume).
4. d²V/dx² = 24x − 192 (from V = 4x³ − 96x² + 576x); at x = 4 it is −96 < 0, so V is maximum.
= x = 4 cm; maximum volume = 4 × 16² = 1024 cm³
MARKS: volume function 1 + derivative and critical point 2 + second-derivative test 1 + answer 1`);
Q(5,"case",2,`Case study: A company's weekly profit (in ₹) from selling x hundred units is P(x) = −5x² + 125x + 37500.
(i) Find P′(x). (1)
(ii) For what x is P′(x) = 0? (1)
(iii) Show that this gives a maximum. (1)
(iv) Find the maximum weekly profit. (1)`,0,0,`(i) P′(x) = −10x + 125.
(ii) x = 12.5 (1250 units).
(iii) P″(x) = −10 < 0, so it is a maximum.
(iv) P(12.5) = −5(156.25) + 1562.5 + 37500 = ₹38 281.25.`);
/* 6 Integrals */
Q(6,"mcq",2,`∫ eˣ (sin x + cos x) dx equals:`,["eˣ cos x + C","eˣ sin x + C","−eˣ sin x + C","eˣ (sin x − cos x) + C"],1,`It has the form ∫ eˣ [f(x) + f′(x)] dx with f(x) = sin x, which equals eˣ f(x) + C = eˣ sin x + C.`);
Q(6,"mcq",1,`The value of ∫₋₁¹ x⁵ cos x dx is:`,["0","1","2 sin 1","2"],0,`x⁵ cos x is an odd function (f(−x) = −f(x)), so its integral over a symmetric interval is 0.`);
Q(6,"mcq",1,`∫ dx/(x² + 9) equals:`,["(1/3) tan⁻¹(x/3) + C","tan⁻¹(x/3) + C","(1/9) tan⁻¹(x/9) + C","(1/6) log|(x − 3)/(x + 3)| + C"],0,`∫ dx/(x² + a²) = (1/a) tan⁻¹(x/a) + C with a = 3.`);
Q(6,"ar",2,`Assertion (A): ∫₀^(π/2) sin x dx = ∫₀^(π/2) cos x dx.
Reason (R): ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx.`,0,0,`Both are true and R explains A. With a = π/2, f(π/2 − x) = sin(π/2 − x) = cos x, so the two integrals are equal (both equal 1).`);
Q(6,"sa2",1,`Find ∫ x² e^(x³) dx.`,0,0,`Put x³ = t, so 3x² dx = dt, x² dx = dt/3.
= ∫ eᵗ dt/3 = eᵗ/3 + C = e^(x³)/3 + C
MARKS: substitution 1 + answer 1`);
Q(6,"sa3",1,`Find ∫ x sin x dx.`,0,0,`By parts with u = x (algebraic), v = sin x (ILATE):
∫ x sin x dx = x(−cos x) − ∫ 1 × (−cos x) dx = −x cos x + ∫ cos x dx
= −x cos x + sin x + C
MARKS: choice of u 1 + formula 1 + answer 1`);
Q(6,"sa3",2,`Find ∫ dx/((x + 1)(x + 2)).`,0,0,`1. 1/((x + 1)(x + 2)) = A/(x + 1) + B/(x + 2) ⇒ 1 = A(x + 2) + B(x + 1).
2. x = −1: A = 1; x = −2: B = −1.
= ∫ [1/(x + 1) − 1/(x + 2)] dx = log|x + 1| − log|x + 2| + C = log|(x + 1)/(x + 2)| + C
MARKS: partial fractions 2 + answer 1`);
Q(6,"la",3,`Evaluate ∫₀^π x/(1 + sin x) dx.`,0,0,`1. Let I = ∫₀^π x/(1 + sin x) dx. Using ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx: I = ∫₀^π (π − x)/(1 + sin(π − x)) dx = ∫₀^π (π − x)/(1 + sin x) dx.
2. Adding: 2I = π ∫₀^π dx/(1 + sin x).
3. 1/(1 + sin x) = (1 − sin x)/cos²x = sec²x − sec x tan x, so ∫ dx/(1 + sin x) = tan x − sec x.
4. [tan x − sec x]₀^π = (0 − (−1)) − (0 − 1) = 2.
= 2I = 2π ⇒ I = π
MARKS: property 2 + integration 2 + answer 1`);
Q(6,"case",2,`Case study: The velocity of a toy car moving along a straight track is v(t) = 3t² + 2t m/s, where t is in seconds.
(i) Find ∫ v(t) dt. (1)
(ii) Find the distance travelled in the first 2 seconds. (1)
(iii) What is the average velocity over these 2 seconds? (1)
(iv) Which theorem lets you evaluate the definite integral using an antiderivative? (1)`,0,0,`(i) t³ + t² + C.
(ii) ∫₀² (3t² + 2t) dt = [t³ + t²]₀² = 8 + 4 = 12 m.
(iii) 12/2 = 6 m/s.
(iv) The fundamental theorem of calculus: ∫ₐᵇ f(t) dt = F(b) − F(a).`);
/* 7 Application of Integrals */
Q(7,"mcq",1,`The area enclosed by the ellipse x²/16 + y²/9 = 1 is:`,["7π","12π","25π","144π"],1,`Area = πab with a = 4, b = 3: π × 4 × 3 = 12π square units.`,{f:"math|6",k:"num"});
Q(7,"mcq",2,`The area bounded by y = x², the x-axis and the lines x = 0 and x = 3 is:`,["3 square units","9 square units","27 square units","6 square units"],1,`Area = ∫₀³ x² dx = [x³/3]₀³ = 9 square units.`,{f:"math|5",k:"num"});
Q(7,"mcq",1,`The area of the circle x² + y² = 16 is:`,["4π","8π","16π","64π"],2,`Area = πr² with r = 4: 16π. (By integration: 4∫₀⁴ √(16 − x²) dx = 4 × 4π = 16π.)`);
Q(7,"ar",3,`Assertion (A): The area bounded by y = sin x and the x-axis from x = 0 to x = 2π is ∫₀^(2π) sin x dx = 0.
Reason (R): The definite integral of a function over a part where its graph is below the x-axis is negative.`,0,3,`A is false; R is true. The integral from π to 2π is −2, which cancels the +2 from 0 to π. The actual area is |2| + |−2| = 4 square units: parts below the axis must be taken with absolute value.`);
Q(7,"sa2",1,`Find the area bounded by the line y = 2x, the x-axis and the line x = 3.`,0,0,`Area = ∫₀³ 2x dx = [x²]₀³ = 9 square units. (Check: a triangle with base 3 and height 6, ½ × 3 × 6 = 9.)
MARKS: integral 1 + answer 1`,{k:"num"});
Q(7,"sa3",2,`Find the area of the region bounded by the parabola y² = 8x and the line x = 2.`,0,0,`1. The region is symmetric about the x-axis; in the first quadrant y = √(8x) = 2√2 √x.
2. Upper half: ∫₀² 2√2 √x dx = 2√2 × (2/3)[x^(3/2)]₀² = 2√2 × (2/3) × 2√2 = 16/3.
= Total area = 2 × 16/3 = 32/3 square units
MARKS: sketch and symmetry 1 + integral 1 + answer 1`,{k:"num"});
Q(7,"sa3",2,`Using integration, find the area of the region bounded by y = √(9 − x²), the x-axis, and the lines x = 0 and x = 3.`,0,0,`1. y = √(9 − x²) is the upper half of the circle x² + y² = 9; between x = 0 and 3 the region is a quarter circle.
2. Area = ∫₀³ √(9 − x²) dx = [(x/2)√(9 − x²) + (9/2) sin⁻¹(x/3)]₀³.
= (0 + (9/2)(π/2)) − 0 = 9π/4 square units
MARKS: recognising the region 1 + formula 1 + answer 1`,{k:"num"});
Q(7,"la",3,`Using integration, find the area of the triangle with vertices A(1, 1), B(3, 4) and C(5, 1).`,0,0,`1. Base AC lies on y = 1. Line AB: slope 3/2, y = 1 + (3/2)(x − 1). Line BC: slope −3/2, y = 4 − (3/2)(x − 3).
2. Area = ∫₁³ [(1 + (3/2)(x − 1)) − 1] dx + ∫₃⁵ [(4 − (3/2)(x − 3)) − 1] dx.
3. First part: (3/2)[(x − 1)²/2]₁³ = (3/2)(2) = 3.
4. Second part: [3x − (3/4)(x − 3)²]₃⁵ = (15 − 3) − (9 − 0) = 3.
= Area = 3 + 3 = 6 square units (check: ½ × base 4 × height 3 = 6)
MARKS: equations of lines 1 + integrals 2 + evaluation 1 + answer 1`,{k:"num"});
Q(7,"case",1,`Case study: A town park has an elliptical flower bed whose longest width is 20 m and shortest width is 12 m. The gardener wants to know how much area to cover with soil.
(i) Write the equation of the ellipse with centre at the origin. (1)
(ii) Write the integral for the area of the quarter in the first quadrant. (1)
(iii) Find the total area. (1)
(iv) Find the area to one decimal place (π = 3.14). (1)`,0,0,`(i) a = 10, b = 6: x²/100 + y²/36 = 1.
(ii) ∫₀¹⁰ (6/10)√(100 − x²) dx.
(iii) Area = πab = 60π m².
(iv) 60 × 3.14 = 188.4 m².`);
/* 8 Differential Equations */
Q(8,"mcq",1,`The order and degree of (d²y/dx²)² + (dy/dx)³ + y = 0 are:`,["Order 2, degree 2","Order 2, degree 3","Order 3, degree 2","Order 1, degree 3"],0,`The highest derivative is d²y/dx² (order 2); its power is 2 (degree 2).`);
Q(8,"mcq",1,`The integrating factor of dy/dx − y = eˣ is:`,["eˣ","e⁻ˣ","x","−eˣ"],1,`P = −1, so IF = e^(∫−1 dx) = e⁻ˣ.`);
Q(8,"mcq",2,`The general solution of dy/dx = e^(x + y) is:`,["eˣ + e⁻ʸ = C","eˣ − e⁻ʸ = C","eˣ + eʸ = C","e⁻ˣ + eʸ = C"],0,`dy/dx = eˣeʸ ⇒ e⁻ʸ dy = eˣ dx ⇒ −e⁻ʸ = eˣ + c ⇒ eˣ + e⁻ʸ = C.`);
Q(8,"ar",1,`Assertion (A): dy/dx + y/x = x² is a linear differential equation.
Reason (R): It has the form dy/dx + Py = Q, where P and Q are functions of x only.`,0,0,`Both are true and R explains A. Here P = 1/x and Q = x²; y and dy/dx appear only to the first power.`);
Q(8,"sa2",1,`Solve dy/dx = (1 + y²)/(1 + x²).`,0,0,`Separate the variables: dy/(1 + y²) = dx/(1 + x²).
= tan⁻¹y = tan⁻¹x + C
MARKS: separation 1 + answer 1`);
Q(8,"sa3",2,`Solve x (dy/dx) − y = x².`,0,0,`1. Divide by x: dy/dx − (1/x)y = x. Here P = −1/x, Q = x.
2. IF = e^(∫−(1/x)dx) = e^(−log x) = 1/x.
3. y × (1/x) = ∫ x × (1/x) dx = x + C.
= y = x² + Cx
MARKS: standard form 1 + IF 1 + solution 1`);
Q(8,"sa3",3,`Solve the differential equation (x² + y²) dx = 2xy dy.`,0,0,`1. dy/dx = (x² + y²)/(2xy) — homogeneous. Put y = vx: v + x dv/dx = (1 + v²)/(2v).
2. x dv/dx = (1 − v²)/(2v) ⇒ 2v dv/(1 − v²) = dx/x.
3. Integrate: −log|1 − v²| = log|x| + c ⇒ x(1 − v²) = C.
= Substituting v = y/x: x² − y² = Cx
MARKS: substitution 1 + separation 1 + answer 1`);
Q(8,"la",3,`Find the particular solution of dy/dx + y cot x = 2 cos x, given that y = 0 when x = π/2.`,0,0,`1. Linear with P = cot x, Q = 2 cos x. IF = e^(∫cot x dx) = e^(log sin x) = sin x.
2. y sin x = ∫ 2 cos x sin x dx = ∫ sin 2x dx = −(cos 2x)/2 + C.
3. y = 0 at x = π/2: 0 = −(cos π)/2 + C = 1/2 + C ⇒ C = −1/2.
4. y sin x = −(cos 2x)/2 − 1/2 = −(1 + cos 2x)/2 = −cos²x.
= y = −cos²x/sin x (= −cos x cot x)
MARKS: IF 1 + general solution 2 + constant 1 + particular solution 1`);
Q(8,"case",2,`Case study: The population P of a town grows at a rate proportional to itself: dP/dt = kP. It doubles in 10 years.
(i) State the order and degree of the equation. (1)
(ii) Solve it, with P = P₀ at t = 0. (1)
(iii) Find k. (1)
(iv) What will the population be after 20 years? (1)`,0,0,`(i) Order 1, degree 1.
(ii) dP/P = k dt ⇒ log P = kt + c ⇒ P = P₀e^(kt).
(iii) 2P₀ = P₀e^(10k) ⇒ k = (log 2)/10 ≈ 0.0693 per year.
(iv) P = P₀e^(20k) = P₀(e^(10k))² = 4P₀ (four times the starting population).`);
/* 9 Vector Algebra */
Q(9,"mcq",1,`In the figure, |a| = 4 and the angle between a and b is 60°. The projection of a on b is:`,["2","2√3","4","8"],0,`Projection of a on b = |a| cos θ = 4 × 1/2 = 2.`,{f:"math|8",k:"num"});
Q(9,"mcq",1,`In the parallelogram law shown, the diagonal drawn from the common starting point of a and b represents:`,["a + b","a − b","b − a","a × b"],0,`Placing a and b tail to tail and completing the parallelogram, the diagonal from the common point is a + b.`,{f:"math|7"});
Q(9,"mcq",1,`The unit vector in the direction of 3î + 4k̂ is:`,["(3î + 4k̂)/5","(3î + 4k̂)/7","3î + 4k̂","(3î + 4k̂)/25"],0,`|3î + 4k̂| = √(9 + 16) = 5, so the unit vector is (3î + 4k̂)/5.`);
Q(9,"ar",1,`Assertion (A): î × ĵ = k̂ and ĵ × î = −k̂.
Reason (R): The cross product is anti-commutative: a × b = −(b × a).`,0,0,`Both are true and R explains A. Reversing the order of a cross product reverses its direction.`);
Q(9,"sa2",1,`Find λ if a = 2î + λĵ + k̂ and b = î − 2ĵ + 3k̂ are perpendicular.`,0,0,`Perpendicular ⇒ a·b = 0: 2(1) + λ(−2) + 1(3) = 0 ⇒ 5 − 2λ = 0 ⇒ λ = 5/2.
MARKS: condition 1 + answer 1`);
Q(9,"sa3",2,`Find the area of the triangle with vertices A(1, 1, 1), B(1, 2, 3) and C(2, 3, 1).`,0,0,`1. AB = ĵ + 2k̂, AC = î + 2ĵ.
2. AB × AC = |î ĵ k̂; 0 1 2; 1 2 0| = î(0 − 4) − ĵ(0 − 2) + k̂(0 − 1) = −4î + 2ĵ − k̂.
3. |AB × AC| = √(16 + 4 + 1) = √21.
= Area = ½√21 square units
MARKS: vectors 1 + cross product 1 + area 1`,{k:"num"});
Q(9,"sa3",1,`Find the angle between a = î + 2ĵ + 3k̂ and b = 3î − ĵ + 2k̂.`,0,0,`1. a·b = 3 − 2 + 6 = 7.
2. |a| = √14, |b| = √14.
= cos θ = 7/14 = 1/2 ⇒ θ = 60° (π/3)
MARKS: dot product 1 + magnitudes 1 + angle 1`,{k:"num"});
Q(9,"case",1,`Case study: A delivery drone flies 3 km east and then 4 km north. Take î as 1 km east and ĵ as 1 km north. A steady wind pushes it with force F = 2î + ĵ newtons.
(i) Write its total displacement d as a vector. (1)
(ii) Find the distance from start to finish. (1)
(iii) Find the unit vector in the direction of d. (1)
(iv) Find the work done by the wind, F·d (taking d in metres: 3000î + 4000ĵ). (1)`,0,0,`(i) d = 3î + 4ĵ (km).
(ii) |d| = √(9 + 16) = 5 km.
(iii) (3î + 4ĵ)/5.
(iv) W = 2 × 3000 + 1 × 4000 = 10 000 J.`);
Q(9,"la",2,`Given a = î + ĵ + k̂, b = 2î − ĵ + 3k̂ and c = î − 2ĵ + k̂: (a) find a unit vector parallel to 2a − b + 3c; (b) find the projection of a on b; (c) check whether a and c are perpendicular.`,0,0,`(a) 2a − b + 3c = (2 − 2 + 3)î + (2 + 1 − 6)ĵ + (2 − 3 + 3)k̂ = 3î − 3ĵ + 2k̂; its magnitude is √(9 + 9 + 4) = √22.
= Unit vector = (3î − 3ĵ + 2k̂)/√22
(b) a·b = 2 − 1 + 3 = 4, |b| = √14, so projection of a on b = 4/√14.
(c) a·c = 1 − 2 + 1 = 0, so a and c are perpendicular.
MARKS: (a) 2 + (b) 2 + (c) 1`,{k:"num"});
/* 10 Three Dimensional Geometry */
Q(10,"mcq",2,`A line makes angles 90°, 60° and 30° with the x-, y- and z-axes. Its direction cosines are:`,["0, 1/2, √3/2","1, 1/2, √3/2","0, √3/2, 1/2","0, 1/2, 1/2"],0,`l = cos 90° = 0, m = cos 60° = 1/2, n = cos 30° = √3/2. Check: 0 + 1/4 + 3/4 = 1.`,{f:"math|9",k:"num"});
Q(10,"mcq",1,`If the shortest distance between two lines in space is zero, the lines:`,["Intersect","Are skew","Are perpendicular but do not meet","Are parallel and distinct"],0,`Skew and distinct parallel lines are always a positive distance apart. Distance zero means they have a common point — they intersect.`,{f:"math|10"});
Q(10,"mcq",1,`The direction ratios of the line (x − 1)/2 = (y + 3)/(−1) = (z − 4)/5 are:`,["1, −3, 4","2, −1, 5","2, 1, 5","−1, 3, −4"],1,`In (x − x₁)/a = (y − y₁)/b = (z − z₁)/c, the denominators a, b, c are the direction ratios: 2, −1, 5.`);
Q(10,"ar",1,`Assertion (A): The lines r = (î + ĵ) + λ(2î − ĵ + k̂) and r = (2î + ĵ − k̂) + μ(4î − 2ĵ + 2k̂) are parallel.
Reason (R): Their direction vectors are proportional.`,0,0,`Both are true and R explains A. 4î − 2ĵ + 2k̂ = 2(2î − ĵ + k̂), so the lines have the same direction; they are distinct (î + ĵ does not lie on the second line), hence parallel.`);
Q(10,"sa2",1,`Find the angle between two lines whose direction ratios are 1, 2, 2 and 2, −1, 2.`,0,0,`cos θ = |1·2 + 2·(−1) + 2·2| / (√(1 + 4 + 4) √(4 + 1 + 4)) = 4/(3 × 3) = 4/9.
= θ = cos⁻¹(4/9)
MARKS: formula 1 + answer 1`);
Q(10,"sa3",1,`Find the vector and Cartesian equations of the line through the points (2, −1, 4) and (3, 1, 2).`,0,0,`1. Direction: (3 − 2)î + (1 + 1)ĵ + (2 − 4)k̂ = î + 2ĵ − 2k̂.
2. Vector form: r = (2î − ĵ + 4k̂) + λ(î + 2ĵ − 2k̂).
= Cartesian form: (x − 2)/1 = (y + 1)/2 = (z − 4)/(−2)
MARKS: direction 1 + vector form 1 + Cartesian form 1`);
Q(10,"sa3",2,`Show that the lines (x − 1)/2 = (y − 2)/3 = (z − 3)/4 and (x − 4)/5 = (y − 1)/2 = z/1 intersect, and find their point of intersection.`,0,0,`1. General points: (1 + 2λ, 2 + 3λ, 3 + 4λ) and (4 + 5μ, 1 + 2μ, μ).
2. From z: 3 + 4λ = μ. From x: 1 + 2λ = 4 + 5(3 + 4λ) ⇒ −18λ = 18 ⇒ λ = −1, so μ = −1.
3. Check y: 2 + 3(−1) = −1 and 1 + 2(−1) = −1 ✓ — the lines meet.
= Point of intersection: (−1, −1, −1)
MARKS: general points 1 + solving 1 + verification and point 1`);
Q(10,"la",3,`Find the shortest distance between the lines r = (î + 2k̂) + λ(î + ĵ) and r = (ĵ − k̂) + μ(ĵ + k̂).`,0,0,`1. a₁ = î + 2k̂, b₁ = î + ĵ; a₂ = ĵ − k̂, b₂ = ĵ + k̂.
2. b₁ × b₂ = |î ĵ k̂; 1 1 0; 0 1 1| = î(1 − 0) − ĵ(1 − 0) + k̂(1 − 0) = î − ĵ + k̂; |b₁ × b₂| = √3.
3. a₂ − a₁ = −î + ĵ − 3k̂.
4. (a₂ − a₁)·(b₁ × b₂) = −1 − 1 − 3 = −5.
= d = |−5|/√3 = 5/√3 units
Since d ≠ 0 and b₁, b₂ are not parallel, the lines are skew.
MARKS: identifying vectors 1 + cross product 1 + dot product 1 + distance 2`,{k:"num"});
Q(10,"case",2,`Case study: A straight water pipe in a building passes through the points A(1, 2, 3) and B(3, 4, 7) (in metres). An engineer wants to know if a valve at C(5, 6, 11) lies on the same pipe.
(i) Find the direction ratios of AB. (1)
(ii) Find its direction cosines. (1)
(iii) Write the Cartesian equation of the pipe. (1)
(iv) Does C lie on it? (1)`,0,0,`(i) 2, 2, 4 (or 1, 1, 2).
(ii) Dividing 1, 1, 2 by √6: 1/√6, 1/√6, 2/√6.
(iii) (x − 1)/1 = (y − 2)/1 = (z − 3)/2.
(iv) For C: (5 − 1)/1 = 4, (6 − 2)/1 = 4, (11 − 3)/2 = 4 — all equal, so C lies on the pipe.`);
/* 11 Linear Programming */
Q(11,"mcq",1,`For the feasible region shown, Z = 3x + 2y is maximum at:`,["O(0, 0)","A(5, 0)","B(4, 3)","C(0, 5)"],2,`Z at the corners: O → 0, A → 15, B → 18, C → 10. The largest value, 18, is at B(4, 3).`,{f:"math|11",map:LPM,k:"gr"});
Q(11,"mcq",2,`For the same feasible region, the maximum of Z = x + 3y is:`,["13 at B","15 at C","5 at A","18 at B"],1,`Z at the corners: O → 0, A → 5, B → 4 + 9 = 13, C → 15. Maximum 15 at C(0, 5).`,{f:"math|11",map:LPM,k:"gr"});
Q(11,"mcq",1,`If the feasible region of an LPP is bounded, the optimal value of Z = ax + by occurs:`,["At a corner point of the region","Only at the origin","At the centre of the region","Anywhere inside the region"],0,`Corner point theorem: on a bounded feasible region, the maximum and minimum of a linear objective function occur at corner points.`);
Q(11,"ar",1,`Assertion (A): If the feasible region is bounded, Z = ax + by has both a maximum and a minimum value.
Reason (R): On a bounded feasible region, the extreme values of Z occur at its corner points.`,0,0,`Both are true and R explains A. A bounded region has finitely many corner points; evaluating Z there always gives a largest and a smallest value.`);
Q(11,"sa2",1,`Define (a) feasible region and (b) optimal solution of a linear programming problem.`,0,0,`(a) Feasible region: the common region determined by all the constraints, including x ≥ 0, y ≥ 0; every point in it satisfies all the constraints.
(b) Optimal solution: a point of the feasible region that gives the maximum (or minimum) value of the objective function.
MARKS: 1 + 1`,{k:"def"});
Q(11,"sa3",3,`Solve graphically: minimise Z = 3x + 5y subject to x + y ≥ 2, x + 3y ≥ 3, x ≥ 0, y ≥ 0.`,0,0,`1. The feasible region is unbounded (above both lines). Corner points: (3, 0), (3/2, 1/2) [where x + y = 2 meets x + 3y = 3], and (0, 2).
2. Z: (3, 0) → 9; (3/2, 1/2) → 4.5 + 2.5 = 7; (0, 2) → 10. Smallest value 7.
3. As the region is unbounded, check the half-plane 3x + 5y < 7: it has no point in common with the feasible region.
= Minimum Z = 7 at x = 3/2, y = 1/2
MARKS: region and corners 1 + table 1 + unbounded check and answer 1`,{k:"gr"});
Q(11,"la",3,`A carpenter makes tables and chairs. A table needs 1 hour on the machine and 3 hours of hand-work; a chair needs 2 hours on the machine and 1 hour of hand-work. He has at most 10 machine-hours and 15 hand-work hours a day. The profit is ₹300 per table and ₹200 per chair. How many of each should he make to earn the maximum profit?`,0,0,`1. Let x = tables, y = chairs. Maximise Z = 300x + 200y.
2. Constraints: x + 2y ≤ 10 (machine), 3x + y ≤ 15 (hand-work), x ≥ 0, y ≥ 0.
3. Corner points of the feasible region: O(0, 0), A(5, 0), B(4, 3), C(0, 5).
4. Z: O → 0; A → 1500; B → 1200 + 600 = 1800; C → 1000.
= Maximum profit ₹1800 by making 4 tables and 3 chairs
MARKS: formulation 2 + graph and corners 2 + answer 1`,{fs:"math|11"});
Q(11,"case",2,`Case study: A dietician mixes two foods P and Q. Each kg of P has 2 units of vitamin A and 1 unit of vitamin B; each kg of Q has 1 unit of A and 2 units of B. The mixture must contain at least 8 units of A and 7 units of B. P costs ₹30/kg and Q costs ₹20/kg.
(i) Write the constraints. (1)
(ii) Find the corner points of the feasible region. (1)
(iii) Find the cost at each corner point. (1)
(iv) What is the minimum cost, and why is the corner check enough here? (1)`,0,0,`(i) 2x + y ≥ 8, x + 2y ≥ 7, x ≥ 0, y ≥ 0 (x kg of P, y kg of Q).
(ii) (0, 8), (3, 2) and (7, 0).
(iii) Z = 30x + 20y: (0, 8) → 160; (3, 2) → 130; (7, 0) → 210.
(iv) ₹130 with 3 kg of P and 2 kg of Q. The region is unbounded, but the half-plane 30x + 20y < 130 has no point in common with it, so 130 is the minimum.`);
/* 12 Probability */
Q(12,"mcq",2,`Using the probability tree shown, the probability that a randomly chosen bolt is defective is:`,["0.032","0.07","0.012","0.375"],0,`P(A) = P(E₁)P(A|E₁) + P(E₂)P(A|E₂) = 0.6 × 0.02 + 0.4 × 0.05 = 0.012 + 0.020 = 0.032 (total probability).`,{f:"math|12",map:TRM,k:"num"});
Q(12,"mcq",3,`From the same tree, a bolt is found to be defective. The probability that it was made by machine E₂ is:`,["0.4","0.05","0.625","0.375"],2,`Bayes' theorem: P(E₂|A) = (0.4 × 0.05)/0.032 = 0.020/0.032 = 0.625.`,{f:"math|12",map:TRM,k:"num"});
Q(12,"mcq",1,`If P(A) = 0.4 and P(B|A) = 0.5, then P(A ∩ B) is:`,["0.9","0.2","0.8","0.1"],1,`P(A ∩ B) = P(A) × P(B|A) = 0.4 × 0.5 = 0.2.`);
Q(12,"ar",1,`Assertion (A): If A and B are independent events with P(A) = 0.3 and P(B) = 0.4, then P(A ∩ B) = 0.12.
Reason (R): For independent events, P(A ∩ B) = P(A) × P(B).`,0,0,`Both are true and R explains A: 0.3 × 0.4 = 0.12.`);
Q(12,"sa2",1,`A die is thrown. Find the probability that the number is greater than 4, given that it is even.`,0,0,`F = {2, 4, 6} (even), E ∩ F = {6}.
= P(E|F) = P(E ∩ F)/P(F) = (1/6)/(3/6) = 1/3
MARKS: sets 1 + answer 1`);
Q(12,"sa3",1,`A coin is tossed three times. Find the probability distribution of the number of heads X and its mean.`,0,0,`1. X can be 0, 1, 2, 3 with probabilities 1/8, 3/8, 3/8, 1/8 (out of 8 equally likely outcomes).
2. Check: 1/8 + 3/8 + 3/8 + 1/8 = 1.
= Mean E(X) = 0(1/8) + 1(3/8) + 2(3/8) + 3(1/8) = 12/8 = 1.5
MARKS: distribution 2 + mean 1`);
Q(12,"sa3",2,`Bag I has 2 red and 3 black balls; Bag II has 4 red and 1 black ball. A bag is chosen at random and a ball drawn from it is red. Find the probability that it came from Bag II.`,0,0,`1. E₁, E₂: choosing Bag I, Bag II; P(E₁) = P(E₂) = 1/2. A: ball is red.
2. P(A|E₁) = 2/5, P(A|E₂) = 4/5.
3. P(A) = ½(2/5) + ½(4/5) = 3/5.
= P(E₂|A) = (½ × 4/5)/(3/5) = (2/5)/(3/5) = 2/3
MARKS: events 1 + total probability 1 + Bayes 1`);
Q(12,"case",3,`Case study: A disease affects 1% of a population. A test detects it in 99% of people who have it, but also gives a positive result for 2% of healthy people.
(i) Find the probability that a random person tests positive. (1)
(ii) A person tests positive. Find the probability that they have the disease. (1)
(iii) Why is this probability so much lower than 99%? (1)
(iv) Are "has the disease" and "tests positive" independent events? Why? (1)`,0,0,`(i) P(+) = 0.01 × 0.99 + 0.99 × 0.02 = 0.0099 + 0.0198 = 0.0297.
(ii) P(D|+) = 0.0099/0.0297 = 1/3.
(iii) The disease is rare, so most positive results come from the large healthy group's 2% false positives.
(iv) No — P(+|D) = 0.99 is very different from P(+) = 0.0297, so knowing one changes the chance of the other.`);
Q(12,"la",3,`A random variable X has the distribution P(X = 0) = k, P(X = 1) = 2k, P(X = 2) = 3k, P(X = 3) = 4k. (a) Find k. (b) Find P(X ≥ 2). (c) Find the mean of X. (d) Find P(X = 3 | X ≥ 2).`,0,0,`(a) k + 2k + 3k + 4k = 1 ⇒ 10k = 1 ⇒ k = 0.1.
(b) P(X ≥ 2) = 0.3 + 0.4 = 0.7.
(c) E(X) = 0(0.1) + 1(0.2) + 2(0.3) + 3(0.4) = 0.2 + 0.6 + 1.2 = 2.
(d) P(X = 3 | X ≥ 2) = P(X = 3)/P(X ≥ 2) = 0.4/0.7 = 4/7.
MARKS: (a) 1 + (b) 1 + (c) 2 + (d) 1`,{k:"num"});

/* ======================= ENGLISH CORE ======================= */
CUR="eng";
/* Reading (original passages written for practice) */
Q(0,"case",2,`Read the passage and answer the questions.
The chirping of house sparrows was once the first sound many Indian children heard in the morning. Today, in many big cities, the little brown bird has become a rare visitor. Bird watchers say there is no single reason. Modern buildings of glass and concrete have no gaps or ledges where sparrows can build nests. Gardens with native shrubs have given way to neatly tiled courtyards. Pesticides used in parks and farms have reduced the insects that sparrow chicks need to eat in their first days. Even the small grocery shop, where grain once spilled onto the floor, has been replaced by sealed packets in supermarkets.
The good news is that sparrows return quickly when they are given a little help. In several cities, school students and housing societies have put up wooden nest boxes, planted hedges and kept shallow bowls of water on balconies. Within a season or two, flocks have been seen again. World Sparrow Day, observed on 20 March, reminds us that protecting common birds is as important as saving rare ones, because a city without birdsong is a sign that something is wrong with the way we live.
(i) Give two reasons why sparrows are disappearing from cities. (2)
(ii) Why do sparrow chicks need insects? (1)
(iii) What does the passage suggest about helping sparrows? (1)
(iv) Find a word in paragraph 1 that means "covered with flat pieces of stone or clay". (1)
(v) What is the writer's tone in the last sentence? (1)
(vi) Suggest a suitable title for the passage. (1)`,0,0,`(i) Modern buildings have no gaps or ledges for nests, and pesticides have reduced the insects the chicks eat. (Also: tiled courtyards replacing native shrubs; sealed grain packets instead of spilled grain.)
(ii) Insects are the food sparrow chicks need in the first days of their life.
(iii) Small efforts — nest boxes, hedges and water bowls — can bring sparrows back within a season or two.
(iv) Tiled.
(v) Thoughtful and warning: the absence of birdsong shows something is wrong with our way of life.
(vi) "Bringing Back the Sparrow" (or "Where Have the Sparrows Gone?").`,{k:"rd",mk:7});
Q(0,"case",2,`Read the passage and answer the questions.
Most of us are taught to fear failure. A low mark is hidden from parents, a wrong answer is quickly erased, and a lost match is forgotten as soon as possible. Yet almost every useful skill is learnt by failing first. A child learning to walk falls hundreds of times; nobody calls the child a failure. Scientists repeat experiments that do not work, changing one thing at a time, until they understand why. Writers throw away pages before they find the right words.
The problem is not failure itself but what we tell ourselves about it. If we believe that ability is fixed, every mistake feels like proof that we are "not good enough", and we stop trying. If we believe ability grows with effort, a mistake becomes information: it shows us exactly what to practise next. Teachers can help by praising effort and strategy, not just correct answers, and by giving students a chance to correct their work.
This does not mean that marks do not matter. It means that the student who studies a wrong answer carefully today is more likely to get it right tomorrow than the student who simply hides it.
(i) What examples does the writer give to show that skills are learnt by failing? (2)
(ii) According to the passage, what is the real problem with failure? (1)
(iii) How can teachers help students deal with failure? (1)
(iv) Find a word in paragraph 2 that means "unchanging". (1)
(v) Which statement best sums up the passage — "marks are useless" or "mistakes are useful for learning"? Give a reason. (1)`,0,0,`(i) A child falls many times while learning to walk; scientists repeat failed experiments; writers throw away pages before finding the right words.
(ii) The real problem is what we tell ourselves about failure — believing that ability is fixed, so mistakes make us give up.
(iii) By praising effort and strategy, not only correct answers, and by letting students correct their work.
(iv) Fixed.
(v) "Mistakes are useful for learning" — the writer says marks do matter, but studying a wrong answer helps one improve.`,{k:"rd",mk:6});
Q(1,"case",2,`Read the passage and answer the questions.
A school in Indore carried out a survey of 400 students to find out how they travel to school. The results were: school bus 38%, parents' two-wheeler or car 30%, walking 14%, bicycle 12% and public transport 6%. Students who walked or cycled said they felt more alert in the first period. However, many cyclists complained that there was no safe cycle lane on the main road and that the school had only a small cycle stand. The student council has asked the school to build a covered cycle stand and to request the city council for a cycle lane. It also plans a "Walk and Cycle Wednesday" every week.
(i) Which mode of travel is used by the largest number of students? How many students is that? (2)
(ii) What percentage of students walk or cycle together? (1)
(iii) What problems do cyclists face? (1)
(iv) What two requests has the student council made? (1)
(v) What can you infer about the benefit of walking and cycling? (1)`,0,0,`(i) The school bus — 38% of 400, i.e. 152 students.
(ii) 14% + 12% = 26%.
(iii) There is no safe cycle lane on the main road and the cycle stand is small.
(iv) A covered cycle stand from the school, and a cycle lane from the city council.
(v) Walking and cycling make students feel more alert in class, so they help both health and learning.`,{k:"rd",mk:6});
Q(1,"case",3,`Read the passage and answer the questions.
A resident welfare association in Kochi studied the water used by 120 families for one month. On average, each family used 540 litres a day. Bathing took 35% of this water, flushing toilets 25%, washing clothes 20%, cleaning the house and utensils 12%, and drinking and cooking only 8%. The study found that families using buckets instead of showers used about 40 litres less every day. Leaking taps in 30 homes wasted nearly 15 litres per home daily. After the association fixed the leaks and shared tips on reusing water from washing for gardening, the average daily use fell to 470 litres.
(i) Which activity used the most water, and how many litres is that per family per day? (2)
(ii) What share of the water was used for drinking and cooking? (1)
(iii) How much water a day did the 30 leaking homes waste together? (1)
(iv) By how many litres did the average daily use fall? (1)
(v) Suggest one more way to save water, based on the passage. (1)`,0,0,`(i) Bathing — 35% of 540 litres = 189 litres a day.
(ii) 8%.
(iii) 30 × 15 = 450 litres a day.
(iv) 540 − 470 = 70 litres per family per day.
(v) Use a bucket instead of a shower (or reuse water from washing clothes for plants).`,{k:"rd",mk:6});
/* Writing */
Q(2,"sa",2,`You are Rohan/Riya, Head Boy/Head Girl of Sunrise Public School, Jaipur. Write a notice in about 50 words informing students about an Inter-House Debate Competition.`,0,0,`SUNRISE PUBLIC SCHOOL, JAIPUR
NOTICE
16 December 2026
INTER-HOUSE DEBATE COMPETITION
An Inter-House Debate Competition on the topic "Social Media Does More Harm Than Good" will be held on Friday, 10 January 2027, at 10 a.m. in the school auditorium. Each house may send two speakers (one for, one against) from Classes 9–12. Names should be given to the house captains by 3 January.
Riya (Head Girl)
MARKS: format 1 + content 2 + expression 1`,{k:"wr",mk:4});
Q(2,"sa",2,`You are Kabir, Secretary of the Eco Club of Green Field School, Lucknow. Write a notice in about 50 words for the school notice board about a "No Plastic Week".`,0,0,`GREEN FIELD SCHOOL, LUCKNOW
NOTICE
16 December 2026
NO PLASTIC WEEK
The Eco Club will observe "No Plastic Week" from 6 to 11 January 2027. Students are requested not to bring plastic bags, bottles or wrappers to school during the week. Cloth bags and steel bottles are encouraged. A poster competition on the theme will be held on 9 January. Contact the undersigned for details.
Kabir (Secretary, Eco Club)
MARKS: format 1 + content 2 + expression 1`,{k:"wr",mk:4});
Q(3,"sa",2,`Your school is opening a new reading room in its library. Draft a formal invitation in about 50 words to be sent to parents, inviting them to the inauguration.`,0,0,`The Principal, staff and students of Modern Public School, Bhopal request the pleasure of your company at the inauguration of the new library reading room "Pustak Ghar" by Smt. Asha Verma, noted children's author, on Saturday, 18 January 2027, at 10:30 a.m. in the school library.
RSVP: 0755-24xxxx (School Office)
MARKS: format 1 + content 2 + expression 1`,{k:"wr",mk:4});
Q(3,"sa",2,`You are Dr Nikhil Rao. You have received an invitation from Delhi Public School, Pune, to be the chief guest at its Annual Sports Day. Write a formal reply in about 50 words accepting it.`,0,0,`14, Lake View Road, Pune
16 December 2026
Dr Nikhil Rao thanks the Principal, staff and students of Delhi Public School, Pune for their kind invitation to be the chief guest at the Annual Sports Day on Friday, 24 January 2027, at 9 a.m. He is pleased to accept and looks forward to being present on the occasion.
MARKS: format 1 + content 2 + expression 1`,{k:"wr",mk:4});
Q(4,"la",2,`You are Aman Gupta of 22, Civil Lines, Kanpur. You saw an advertisement in The Times of India for the post of a Computer Operator at Shree Textiles, Kanpur. Write a letter of application with your résumé in 120–150 words.`,0,0,`22, Civil Lines, Kanpur — 16 December 2026
The Manager (HR), Shree Textiles, Kanpur
Subject: Application for the post of Computer Operator
Sir/Madam,
In response to your advertisement in The Times of India dated 14 December 2026, I wish to apply for the post of Computer Operator in your company.
I have passed Class 12 with 84% and completed a one-year Diploma in Computer Applications. I can type 45 words per minute and work well with MS Office and Tally. I worked as a part-time data-entry assistant for six months.
I am enclosing my résumé. I would be grateful for an opportunity to appear for an interview.
Yours faithfully, Aman Gupta
Enclosure: Résumé
RÉSUMÉ — Name: Aman Gupta | Address: 22, Civil Lines, Kanpur | Phone: 98xxxxxx21 | Email: aman.g@example.com
Education: Class 12 (CBSE), 2026, 84%; Diploma in Computer Applications, 2026
Skills: typing 45 wpm, MS Office, Tally, email handling
Experience: data-entry assistant (part-time), six months
Languages: English, Hindi | References: available on request
MARKS: format (letter + résumé) 1 + content 2 + expression 2`,{k:"wr"});
Q(4,"la",3,`You are Sneha Iyer of 7, Gandhi Nagar, Chennai. A play school, Little Steps, has advertised for a trainee teacher. Write a letter of application with your résumé in 120–150 words.`,0,0,`7, Gandhi Nagar, Chennai — 16 December 2026
The Principal, Little Steps Play School, Chennai
Subject: Application for the post of Trainee Teacher
Madam,
I came across your advertisement in The Hindu of 15 December 2026 for a trainee teacher, and I wish to apply for the post.
I have passed Class 12 with 88% and am pursuing a Nursery Teacher Training course through evening classes. I enjoy working with young children: for two years I have taught storytelling and drawing to children at our community centre. I am patient, cheerful and can speak English, Tamil and Hindi.
I enclose my résumé and request you to give me a chance to meet you for an interview.
Yours faithfully, Sneha Iyer
Enclosure: Résumé
RÉSUMÉ — Name: Sneha Iyer | Phone: 94xxxxxx56 | Email: sneha.i@example.com
Education: Class 12 (CBSE), 2026, 88%; Nursery Teacher Training (pursuing)
Experience: volunteer storytelling and art teacher, community centre (2 years)
Skills: storytelling, drawing, music, first aid
Languages: English, Tamil, Hindi | References: Mrs Lata Raman (Centre Head), 98xxxxxx40
MARKS: format (letter + résumé) 1 + content 2 + expression 2`,{k:"wr"});
Q(5,"la",2,`Write an article in 120–150 words on "Mental Health Matters for Students". You are Arjun/Aditi.`,0,0,`Mental Health Matters for Students
By Aditi
We take a child to the doctor for a fever, but rarely talk about worry, stress or sadness. Yet a healthy mind is as important as a healthy body.
Students today face heavy pressure: board exams, entrance tests, comparison with others and hours on social media. Constant stress can cause poor sleep, headaches, loss of interest and even anxiety or depression. Sadly, many students suffer silently because they fear being called weak.
The solution begins with talking. Parents and teachers should listen without judging, and schools should have trained counsellors. Students can help themselves with regular sleep, exercise, hobbies and short breaks from screens. Asking for help is a sign of strength, not weakness.
A school where students feel safe to share their feelings will produce not just high scorers but happy, confident young people.
MARKS: format (title, by-line) 1 + content 2 + expression 2`,{k:"wr"});
Q(5,"la",2,`Write an article in 120–150 words on "Every Drop Counts: Saving Water at Home". You are Neel/Nisha.`,0,0,`Every Drop Counts: Saving Water at Home
By Nisha
Many Indian cities face water shortages every summer, with tankers lining up in colonies. Much of this crisis begins in our own homes, where water is used carelessly.
A dripping tap can waste over ten litres a day. Long showers, running taps while brushing and washing cars with hosepipes waste far more. Since only a small share of water is used for drinking and cooking, most of the rest can be saved.
Simple habits help: use a bucket instead of a shower, close the tap while brushing, repair leaks at once and run washing machines only with full loads. Water used for washing vegetables can water plants. Housing societies can harvest rainwater from rooftops to recharge groundwater.
Saving water is not a government's job alone. If every family saves a little, together we can make sure that taps do not run dry.
MARKS: format (title, by-line) 1 + content 2 + expression 2`,{k:"wr"});
Q(6,"la",2,`You are Ishaan/Isha, Sports Captain of City Public School, Ludhiana. Write a report in 120–150 words on the school's Annual Sports Meet for the school magazine.`,0,0,`Annual Sports Meet at City Public School
By Isha, Sports Captain
City Public School, Ludhiana held its Annual Sports Meet on 12 December 2026 at the school ground. The chief guest, Olympian Mr Gurpreet Singh, declared the meet open after the march past by the four houses and the lighting of the torch.
The day included track events, relay races, long jump, shot put and a tug of war between teachers and students, which drew the loudest cheers. Students of the primary wing presented a colourful drill display. Two school records were broken in the 400 m and 1500 m races.
Tagore House won the overall trophy, while Arjun Mehta of Class 11 was declared the best athlete.
In his address, the chief guest encouraged students to play daily and to value fair play. The meet ended with the prize distribution and a vote of thanks by the Principal.
MARKS: format (heading, by-line) 1 + content 2 + expression 2`,{k:"wr"});
Q(6,"la",3,`As Secretary of the Social Service Club of Bal Vidya Mandir, Patna, write a report in 120–150 words on the club's visit to an old age home.`,0,0,`Visit to an Old Age Home
By Kunal, Secretary, Social Service Club
On 8 December 2026, thirty members of the Social Service Club of Bal Vidya Mandir, Patna, visited Anand Ashram, an old age home in Kankarbagh, with two teachers.
The students carried fruits, warm shawls and books collected from their classmates. They spent the morning talking to the residents, many of whom shared stories of their youth and of the freedom movement. A group of students sang old Hindi songs, and the residents happily joined in. Some students read newspapers aloud to residents with weak eyesight, while others helped in the kitchen.
The manager of the home thanked the students and said such visits make the residents feel cared for. The students returned with a deep respect for the elderly. The club has decided to visit the home every month.
MARKS: format (heading, by-line) 1 + content 2 + expression 2`,{k:"wr"});
/* Literature: Flamingo prose */
Q(7,"mcq",1,`In "The Last Lesson", why were the village elders sitting in M. Hamel's class?`,["To learn German","To show respect to M. Hamel and to their country, and out of regret for not learning French","To inspect the school for the Prussians","Because the town hall was closed"],1,`They came to thank M. Hamel for forty years of faithful service and to honour the country that was no longer theirs; they also regretted not having gone to school more.`,{k:"lit"});
Q(7,"sa2",1,`What changes did the order from Berlin bring to the school in "The Last Lesson"? (about 40 words)`,0,0,`The order said only German would be taught in the schools of Alsace and Lorraine. So M. Hamel gave his last French lesson; the class was solemn and quiet, elders sat on the back benches, and everyone, including Franz, listened with great attention.
MARKS: 2`,{k:"lit"});
Q(7,"sa2",2,`What was Franz's attitude to learning before and after the last lesson? (about 40 words)`,0,0,`Before, Franz was careless; he skipped lessons to play and dreaded grammar. On the last day he regretted wasting time, found his books dear, listened carefully and felt sorry he could not say his participles. He realised the value of learning his language.
MARKS: 2`,{k:"lit"});
Q(7,"la",2,`"We realise the value of something only when we lose it." Discuss this with reference to "The Last Lesson". (120–150 words)`,0,0,`In "The Last Lesson", Alphonse Daudet shows how people realise the worth of their language only when it is snatched from them. After the Prussian victory in 1870, an order from Berlin decrees that only German will be taught in Alsace and Lorraine.
Franz, who used to skip school and hated French grammar, suddenly feels that his books are old friends. He regrets wasting time and wishes he could recite his participles perfectly. The village elders, who had not cared to attend school, now sit in the classroom out of respect and regret. Even M. Hamel admits that he sometimes sent students to water his flowers instead of teaching them.
M. Hamel tells them that a people who keep their language hold the key to their freedom. The last lesson thus becomes a lesson in patriotism and in valuing our mother tongue before it is too late.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(8,"mcq",1,`In "Lost Spring", what does Mukesh dream of becoming?`,["A bangle maker like his father","A motor mechanic","A doctor","A shopkeeper"],1,`Unlike others in his family, Mukesh dares to dream of becoming a motor mechanic and driving a car — the one hopeful note in the chapter.`,{k:"lit"});
Q(8,"sa2",1,`Why did Saheb's family come to Delhi? (about 40 words)`,0,0,`Saheb's family lived in Dhaka, Bangladesh. Storms repeatedly swept away their fields and homes, leaving them with nothing. They came to Seemapuri in Delhi to find work, and Saheb now earns his living by searching through garbage.
MARKS: 2`,{k:"lit"});
Q(8,"sa2",2,`Why is Saheb no longer his own master after he starts working at the tea stall? (about 40 words)`,0,0,`At the tea stall Saheb earns 800 rupees and meals, but he must obey his employer and carry a steel canister for someone else. As a ragpicker he was free to roam; now he has a wage but has lost his freedom and carefree childhood.
MARKS: 2`,{k:"lit"});
Q(8,"la",2,`Describe the vicious circle that keeps the bangle makers of Firozabad poor, as shown in "Lost Spring". (120–150 words)`,0,0,`In "Lost Spring", Anees Jung shows that the bangle makers of Firozabad are trapped in poverty from generation to generation. Children work in dark, airless rooms beside furnaces at high temperatures, and many lose their eyesight before they become adults.
The families are caught in a web of exploiters: the sahukars (moneylenders) who give loans at high interest, the middlemen who buy bangles cheaply, the policemen who harass them, the bureaucrats and the politicians who do nothing to help. If the workers try to form a cooperative, they fear being beaten or jailed.
The elders also believe that bangle making is their God-given lineage, so they accept their fate. Poverty, lack of education and fear keep the children from going to school. Only Mukesh's dream of becoming a motor mechanic suggests that the circle can be broken.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(9,"mcq",1,`In "Deep Water", who threw the author into the deep end of the YMCA pool?`,["His swimming instructor","His elder brother","A big boy of about eighteen","A lifeguard"],2,`A big, careless boy of about eighteen picked him up and tossed him into the deep end, nearly drowning him.`,{k:"lit"});
Q(9,"sa2",1,`Why did Douglas choose the YMCA pool to learn swimming? (about 40 words)`,0,0,`Douglas had feared water since waves knocked him down on a beach as a child. The YMCA pool was safe: it was only two or three feet deep at the shallow end and nine feet at the deep end, so it seemed less dangerous than a river or the sea.
MARKS: 2`,{k:"lit"});
Q(9,"sa2",2,`How did the instructor make Douglas a swimmer? (about 40 words)`,0,0,`The instructor trained him step by step for months. He tied a rope to a belt around Douglas and moved him across the pool, then taught him to put his face under water and breathe out, and finally to kick his legs — building a swimmer piece by piece.
MARKS: 2`,{k:"lit"});
Q(9,"la",3,`How did William O. Douglas overcome his fear of water? What does his experience teach us? (120–150 words)`,0,0,`In "Deep Water", Douglas describes a fear of water that began when waves knocked him down as a small child and grew worse when a big boy threw him into the deep end of the YMCA pool. He nearly drowned, and for years the fear spoilt fishing, canoeing and swimming for him.
Determined to conquer it, he hired an instructor. For months, from October to April, the instructor trained him in small steps: holding him with a rope, teaching him to breathe out under water and to kick his legs. Even then Douglas was not sure the fear had gone, so he tested himself alone in lakes, swimming across them until the terror disappeared.
His experience teaches us that fear can be defeated by will power, patience and practice. He also learnt that facing a fear is far less terrible than the fear itself.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(10,"mcq",1,`In "The Rattrap", how did the peddler sign the letter he left for Edla?`,["The Rattrap Seller","Captain von Stahle","A Thief","Your Friend"],1,`He signed it Captain von Stahle, because being treated like a captain had awakened his self-respect and goodness.`,{k:"lit"});
Q(10,"sa2",1,`What was the peddler's philosophy about the world? (about 40 words)`,0,0,`The peddler thought the whole world was a big rattrap. Riches, joys, food, shelter and clothing were the bait it offered; as soon as anyone touched the bait, the trap closed on them, and everything came to an end.
MARKS: 2`,{k:"lit"});
Q(10,"sa2",2,`Why did Edla insist that the peddler should spend Christmas with them? (about 40 words)`,0,0,`Edla felt pity for the lonely, poor man. She said they had promised him Christmas cheer and should not chase him away. She wanted him to enjoy at least one day of peace and kindness, as the season itself meant love and goodwill.
MARKS: 2`,{k:"lit"});
Q(10,"la",2,`How does Edla's kindness change the peddler in "The Rattrap"? (120–150 words)`,0,0,`In "The Rattrap", Selma Lagerlöf shows how kindness can bring out the goodness hidden in a person. The peddler is a poor, lonely man who believes the world is a rattrap; he even steals thirty kronor from an old crofter who had treated him warmly.
When the ironmaster mistakes him for an old comrade, the peddler goes to the manor only because Edla, the ironmaster's daughter, persuades him gently. When the truth comes out, the ironmaster wants to call the police, but Edla insists that he should stay for Christmas, as they had promised. She treats him with respect and compassion, not as a thief.
This kindness touches the peddler deeply. He leaves a rattrap as a Christmas gift for Edla, returns the crofter's money and writes that he would have been caught in the world's trap had he not been treated like a captain. Edla's compassion redeems him.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(11,"mcq",1,`In "Indigo", what percentage of the refund did Gandhi accept from the landlords?`,["100%","50%","25%","15%"],2,`He accepted a 25% refund, because the principle — that the landlords had to surrender part of their money and prestige — mattered more than the amount.`,{k:"lit"});
Q(11,"sa2",1,`Why did Rajkumar Shukla follow Gandhi wherever he went? (about 40 words)`,0,0,`Rajkumar Shukla, a poor sharecropper from Champaran, wanted Gandhi to come and see the injustice of the indigo system. He was determined; he followed Gandhi from Lucknow to Cawnpore and Ahmedabad until Gandhi agreed to go with him to Champaran.
MARKS: 2`,{k:"lit"});
Q(11,"sa2",2,`Why did Gandhi refuse C. F. Andrews' offer to stay in Champaran? (about 40 words)`,0,0,`Gandhi felt that taking help from an Englishman would show weakness. The peasants and their Indian helpers had to learn to rely on themselves and win their freedom from fear by their own efforts. So he refused, to teach self-reliance.
MARKS: 2`,{k:"lit"});
Q(11,"la",2,`Why does Gandhi call the Champaran episode a turning point in his life? (120–150 words)`,0,0,`In "Indigo", Louis Fischer describes how Gandhi went to Champaran in 1917 to help sharecroppers who were forced to grow indigo on fifteen per cent of their land and then to pay compensation to the British landlords. Gandhi called this episode a turning point in his life.
When he was ordered to leave, he refused and was ready to face the court. Thousands of peasants gathered in support, and the government had to drop the case. Civil disobedience had won for the first time in modern India, and the peasants lost their fear of the British.
Gandhi also accepted only a 25% refund, showing that the principle mattered more than money. Beyond politics, he opened schools and worked for cleanliness and health. By refusing outside help, he taught self-reliance. Champaran thus showed that ordinary people could win freedom through courage and non-violence.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(12,"mcq",1,`In "Poets and Pancakes", "Pancake" was the name of:`,["A dish served in the studio canteen","A brand of make-up used in the studio","A Tamil film","A poet who worked in the studio"],1,`Pancake was the brand of make-up that Gemini Studios bought in large quantities for its actors.`,{k:"lit"});
Q(12,"sa2",1,`Why was the English poet's visit to Gemini Studios a puzzle for the staff? (about 40 words)`,0,0,`The studio made Tamil films for ordinary people, and nobody there knew English poetry. The staff could not follow the poet's accent or understand why he had come. Years later the author learnt he was Stephen Spender.
MARKS: 2`,{k:"lit"});
Q(12,"sa2",2,`How does Asokamitran create humour in "Poets and Pancakes"? Give two examples. (about 40 words)`,0,0,`He uses gentle self-mockery and satire: the office boy in the make-up department believed he was a great poet; the author was thought to be doing nothing because he only cut newspaper clippings; and the English poet's speech left everyone puzzled.
MARKS: 2`,{k:"lit"});
Q(12,"la",3,`Describe the working of Gemini Studios as presented in "Poets and Pancakes". (120–150 words)`,0,0,`Asokamitran's "Poets and Pancakes" gives a humorous picture of Gemini Studios in Madras in the 1940s. The make-up department used "Pancake" make-up in large quantities and turned decent-looking actors into monstrous figures under hot lights. A strict hierarchy existed even among make-up men, and the office boy there considered himself a neglected poet.
Kothamangalam Subbu, the No. 2 at Gemini, was creative and loyal to the boss; he could suggest solutions to any film problem. The story department had a legal adviser whose careless remark ended an actress's career. The author's own job of cutting newspaper clippings made others think he did nothing.
The studio enjoyed the visit of the Moral Re-Armament Army in 1952, but it was puzzled by the visit of an English poet, later known to be Stephen Spender. Through these incidents, the writer gently mocks the film world.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(13,"mcq",1,`According to Umberto Eco in "The Interview", he did much of his writing:`,["Only at night","In the empty spaces (spare moments) of the day","During long holidays","While travelling abroad"],1,`Eco said he used the "interstices" — small gaps in his day, such as waiting time — to think and write.`,{k:"lit"});
Q(13,"sa2",1,`Why do some famous writers dislike being interviewed? (about 40 words)`,0,0,`They feel interviews intrude into their private lives and take something away from them. V. S. Naipaul felt people are hurt by them, Kipling thought them immoral, and Wells found them an ordeal; they also fear being misquoted.
MARKS: 2`,{k:"lit"});
Q(13,"sa2",2,`Why was Eco surprised by the success of "The Name of the Rose"? (about 40 words)`,0,0,`"The Name of the Rose" is a serious novel — a detective story mixed with medieval history, theology and philosophy. Eco did not expect such a demanding book to sell millions of copies; he felt it may have come out at the right moment.
MARKS: 2`,{k:"lit"});
Q(13,"la",2,`"The interview is a supremely serviceable medium of communication." Discuss the merits and demerits of interviews, with reference to the chapter. (120–150 words)`,0,0,`Christopher Silvester's "The Interview" shows that the interview has become a common part of journalism in about 130 years. Supporters see it as an art and a source of truth: it brings us the views and personalities of famous people in their own words and gives vivid pictures of our times. Mukund Padmanabhan's interview with Umberto Eco, for example, tells us how Eco wrote in the empty spaces of his day and why his serious novel succeeded.
However, many celebrities dislike interviews. V. S. Naipaul felt people are wounded by them, Lewis Carroll avoided them, Rudyard Kipling called them immoral, and H. G. Wells found them an ordeal. Interviews can intrude into private life, misquote people and invade privacy.
So the interview is a powerful medium, but it must be handled with respect, honesty and sensitivity towards the person being interviewed.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(14,"mcq",1,`In "Going Places", Danny Casey is:`,["Sophie's brother","A young Irish football star","Jansie's father","A shop owner"],1,`Danny Casey is a young Irish football player whom Sophie admires and claims to have met.`,{k:"lit"});
Q(14,"sa2",1,`How is Jansie different from Sophie? (about 40 words)`,0,0,`Jansie is practical and realistic. She knows they are expected to work in the biscuit factory and warns Sophie not to dream too high. Sophie, in contrast, imagines owning a boutique or becoming an actress or a fashion designer.
MARKS: 2`,{k:"lit"});
Q(14,"sa2",2,`Why did Sophie wait at the canal, and what happened? (about 40 words)`,0,0,`Sophie believed Danny Casey had promised to meet her there. She waited till dark, imagining his arrival, but he never came. She felt deeply disappointed, which suggests the meeting had existed only in her imagination.
MARKS: 2`,{k:"lit"});
Q(14,"la",2,`"Going Places" is a story about the gap between dreams and reality. Discuss with reference to Sophie. (120–150 words)`,0,0,`A. R. Barton's "Going Places" presents Sophie, a school girl from a poor working-class family, who lives in a world of fantasy. Though she is expected to work in a biscuit factory after school, she dreams of owning a boutique, becoming an actress or a fashion designer.
Her friend Jansie is realistic and reminds her of the money and qualifications such dreams need. At home, her rough father and silent brother Geoff show the limits of her background. Sophie admires the young football star Danny Casey and tells Geoff she has met him and that he promised to see her again.
She waits for him at the canal, but he never comes. Her disappointment shows how far her dreams are from reality. The story gently shows that adolescent dreams are natural, but without effort and practical planning they can lead only to heartbreak.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
/* Literature: Flamingo poetry */
Q(15,"mcq",1,`In "My Mother at Sixty-six", why does the poet look out at the young trees and children?`,["To enjoy the scenery on her holiday","To take her mind off the painful thought of her mother's old age","To count the trees on the road","Because the driver asked her to"],1,`Looking at signs of youth and life outside helps her push away the fear of her mother's ageing and death.`,{k:"lit"});
Q(15,"sa2",1,`What is the poet's childhood fear in "My Mother at Sixty-six"? (about 40 words)`,0,0,`Her childhood fear is the fear of losing her mother — of separation and death. Seeing her mother's pale, aged face at the airport brings back that old fear, though as an adult she hides it behind a smile.
MARKS: 2`,{k:"lit"});
Q(15,"sa2",2,`Explain the contrast the poet draws between the scene inside and outside the car. (about 40 words)`,0,0,`Inside, her ageing mother dozes with a pale, lifeless face, suggesting decline and death. Outside, young trees seem to sprint past and happy children run out of their homes, suggesting youth, energy and life. The contrast deepens her sorrow.
MARKS: 2`,{k:"lit"});
Q(15,"la",2,`Explain how Kamala Das presents the fear of losing a parent in "My Mother at Sixty-six". (120–150 words)`,0,0,`In "My Mother at Sixty-six", Kamala Das describes a short journey to Cochin airport that makes her face a painful truth. Sitting beside her sleeping mother in the car, she notices her pale, open-mouthed face and compares it to a corpse. She suddenly realises how old her mother has become and fears that she may soon die.
To escape the thought, she looks outside at young trees racing past and children running happily — images of youth that contrast with her mother's age. At the airport, after the security check, she looks again and sees her mother's face as pale as the moon in late winter. Her childhood fear of losing her mother returns.
Yet she hides her pain, smiles and promises to see her soon. The poem thus captures love, helplessness and the human habit of hiding grief behind a smile.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(16,"mcq",1,`In "Keeping Quiet", the poet asks us to keep still while we count to:`,["Ten","Twelve","Twenty","A hundred"],1,`He asks everyone to count to twelve and stay still and silent for a moment.`,{k:"lit"});
Q(16,"sa2",1,`Does "Keeping Quiet" ask us to stop all activity? Explain. (about 40 words)`,0,0,`No. The poet clearly says he does not want total inactivity or death. He wants a short pause of silence for introspection, so that people can understand themselves, stop harming one another and nature, and then live more peacefully.
MARKS: 2`,{k:"lit"});
Q(16,"sa2",2,`What lesson does the Earth teach us, according to "Keeping Quiet"? (about 40 words)`,0,0,`The Earth seems dead in winter, yet it comes alive again in spring. Similarly, a period of silence and stillness that looks like inactivity can renew us and bring new life, understanding and peace.
MARKS: 2`,{k:"lit"});
Q(16,"la",3,`How can "keeping quiet" help to make the world a better place, according to Pablo Neruda? (120–150 words)`,0,0,`In "Keeping Quiet", Pablo Neruda asks all people to count to twelve and stay still, speaking no language and making no movement. He believes this moment of silence would create a strange sense of togetherness among human beings.
In that pause, fishermen would not harm whales, the man gathering salt would look at his hurt hands, and those preparing for war would stop and stand with their brothers. People who are always busy and never understand themselves would get time to look within.
The poet makes clear that he does not want total inactivity or death. Like the Earth, which seems lifeless in winter but becomes alive again, a period of quiet can renew us. Introspection would help people realise the futility of violence, destruction and greed. Thus keeping quiet can lead to peace, unity and care for nature.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(17,"mcq",1,`According to "A Thing of Beauty", a thing of beauty:`,["Fades with time","Is a joy for ever and its loveliness increases","Belongs only to the rich","Is found only in nature"],1,`Keats writes that "a thing of beauty is a joy for ever"; its loveliness grows and never passes into nothingness.`,{k:"lit"});
Q(17,"sa2",1,`What removes the "pall" from our dark spirits, according to Keats? (about 40 words)`,0,0,`Some shape of beauty removes the pall of sadness. Despite disappointments, gloomy days and unkind people, beautiful things — the sun, the moon, trees, flowers, streams and great stories — lift our spirits and give us hope.
MARKS: 2`,{k:"lit"});
Q(17,"sa2",2,`Why does Keats call beauty an "endless fountain of immortal drink"? (about 40 words)`,0,0,`Beauty, like a heavenly fountain, never runs dry. It keeps pouring joy, refreshment and strength into our lives from heaven, helping us bear life's sorrows. The metaphor shows that beauty is a lasting, divine blessing.
MARKS: 2`,{k:"lit"});
Q(17,"la",2,`How does beauty help us bear the sorrows of life, according to John Keats? (120–150 words)`,0,0,`In "A Thing of Beauty", an extract from "Endymion", John Keats says that "a thing of beauty is a joy for ever". Its loveliness increases and never passes into nothingness. Like a quiet bower, beauty gives us peaceful sleep, sweet dreams and good health.
Keats admits that life is full of sorrow: disappointments, lack of noble people, gloomy days and unhealthy ways. Yet every day we weave a flowery band that binds us to the earth, and some shape of beauty removes the pall from our dark spirits.
He lists many sources of beauty: the sun and the moon, trees giving shade to sheep, daffodils, clear rills, musk-roses and the grand stories of the mighty dead. All these are an endless fountain of immortal drink pouring from heaven. Thus beauty gives hope and keeps us attached to life.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(18,"mcq",1,`In "A Roadside Stand", the farmers at the stand mainly want:`,["Charity from city people","City money and a fair chance to earn","To move to the city","Free food"],1,`They want customers who pay — a chance to earn and live better — not charity.`,{k:"lit"});
Q(18,"sa2",1,`How do the city people react to the roadside stand? (about 40 words)`,0,0,`Most city people speed past without noticing the stand. The few who stop do so only to ask the way, to complain that the stand spoils the view, or to turn their cars around; they do not buy anything.
MARKS: 2`,{k:"lit"});
Q(18,"sa2",2,`Whom does the poet call "greedy good-doers", and why? (about 40 words)`,0,0,`He refers to powerful planners and officials who claim to help the rural poor by moving them to villages near shops and theatres. They are "greedy" because their schemes serve their own interests and take away the villagers' independence.
MARKS: 2`,{k:"lit"});
Q(18,"la",2,`How does "A Roadside Stand" show the gap between the rural poor and the urban rich? (120–150 words)`,0,0,`In "A Roadside Stand", Robert Frost describes a little shed set up by a poor farmer's family by the roadside, where they sell berries and squash. They hope that city people driving past will stop and buy, giving them a little cash to live better.
But the rich city travellers rush past without a glance. Those who stop only ask the way, complain that the stand spoils the scenery or use it to turn their cars. The poor do not want charity; they want a fair chance to earn.
Frost also criticises the "greedy good-doers" who plan to move the poor into villages near shops and theatres, pretending to help but really taking away their freedom. The poet feels deep sympathy for the waiting families. The poem thus exposes the indifference of the city towards rural poverty.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(19,"mcq",1,`In "Aunt Jennifer's Tigers", the heavy wedding band symbolises:`,["Her wealth","The burden of a male-dominated marriage","Her love for her husband","Her family's history"],1,`The heavy ring weighing down her hand stands for the oppression she suffers in her marriage.`,{k:"lit"});
Q(19,"sa2",1,`How are Aunt Jennifer's tigers different from her? (about 40 words)`,0,0,`The tigers are bold, proud and fearless; they prance confidently and are not afraid of men. Aunt Jennifer is timid and frightened; her fingers tremble and she finds even the needle hard to pull. The tigers show the freedom she lacks.
MARKS: 2`,{k:"lit"});
Q(19,"sa2",2,`Why will the tigers "go on prancing" after Aunt Jennifer's death? (about 40 words)`,0,0,`Art outlives the artist. The embroidered tigers will remain proud and unafraid long after Aunt Jennifer is gone, keeping alive the courage and freedom she longed for but could not enjoy in her own life.
MARKS: 2`,{k:"lit"});
Q(19,"la",3,`Discuss "Aunt Jennifer's Tigers" as a poem about the suffering of women in a male-dominated society. (120–150 words)`,0,0,`Adrienne Rich's "Aunt Jennifer's Tigers" contrasts a timid woman with the bold tigers she embroiders. The tigers prance proudly through a green forest, fearless of men — a picture of strength and freedom.
Aunt Jennifer herself is frightened. Her fingers flutter through the wool and she finds even the ivory needle hard to pull. The reason is the massive weight of her husband's wedding band on her hand, a symbol of the oppression she faces in marriage. Even after her death, her hands will remain marked by the ordeals she suffered.
Through embroidery, Aunt Jennifer creates in art the courage she cannot show in life. Her tigers will go on prancing after she is gone, suggesting both the lasting power of art and a silent protest. The poem thus exposes how patriarchy crushes women's spirit, while art offers them escape and expression.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
/* Literature: Vistas */
Q(20,"mcq",1,`In "The Third Level", where did Charley want to buy tickets to?`,["New York, 2026","Galesburg, Illinois, in 1894","Chicago","London"],1,`He wanted to escape with his wife to peaceful Galesburg of the 1890s, but his modern money was not accepted.`,{k:"lit"});
Q(20,"sa2",1,`What did Charley see on the third level? (about 40 words)`,0,0,`He saw a small old station with dim gas lights, wooden floors, brass spittoons, people in old-fashioned clothes, an old locomotive and a newspaper dated June 11, 1894 — as if he had gone back in time.
MARKS: 2`,{k:"lit"});
Q(20,"sa2",2,`What was Sam's explanation of the third level? (about 40 words)`,0,0,`Sam, a psychiatrist, said the third level was a waking dream — a wish fulfilment. The modern world is full of insecurity, fear and war, and Charley wanted to escape from it; his stamp collecting was also a form of escape.
MARKS: 2`,{k:"lit"});
Q(20,"la",2,`"The Third Level" is a story about escaping from the worries of modern life. Discuss. (120–150 words)`,0,0,`In Jack Finney's "The Third Level", Charley claims that Grand Central Station in New York has a secret third level. One evening, lost in its corridors, he reaches an old station of 1894, with gas lights, old-fashioned people and a newspaper dated June 11, 1894. He tries to buy tickets to Galesburg, a peaceful town of the past, but his modern money is not accepted.
His psychiatrist friend Sam explains that the third level is a waking dream: modern life is full of insecurity, fear and war, and Charley wants to escape. Even his stamp collecting is a way of escaping into the past.
Later Sam disappears, and Charley finds a letter from Sam written from Galesburg in 1894. This twist blurs fantasy and reality. The story shows how people long to escape the stress of modern life into a simpler, peaceful past.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(21,"mcq",1,`In "The Tiger King", what actually caused the Maharaja's death?`,["The hundredth tiger in the forest","A sliver from a wooden toy tiger","A hunting accident","An illness from old age"],1,`A sliver from the wooden toy tiger he bought for his son pricked his hand; the infection killed him — the "hundredth tiger".`,{k:"lit"});
Q(21,"sa2",1,`Why did the Maharaja decide to kill a hundred tigers? (about 40 words)`,0,0,`At his birth, the astrologers predicted that he would be killed by a tiger. To defy this prophecy and protect himself, he vowed to kill one hundred tigers, believing that the hundredth would be the one destined to kill him.
MARKS: 2`,{k:"lit"});
Q(21,"sa2",2,`Why did the Maharaja nearly lose his throne? (about 40 words)`,0,0,`A high-ranking British officer wanted to hunt a tiger in his state, but the Maharaja refused permission. To calm the officer's anger, he sent the officer's wife expensive diamond rings, spending a great deal to save his kingdom.
MARKS: 2`,{k:"lit"});
Q(21,"la",3,`How does Kalki use satire and irony in "The Tiger King"? (120–150 words)`,0,0,`Kalki's "The Tiger King" mocks the vanity and cruelty of rulers. The Maharaja of Pratibandapuram is told at birth that a tiger will cause his death, so he vows to kill a hundred tigers. He bans others from hunting, bribes a British officer's wife with diamond rings to save his throne, and even marries a princess from a state with many tigers so that he can continue killing.
The satire is sharp: his officials obey him blindly, and the exaggerated tale of the baby king speaking mocks royal pride. The hundredth tiger is an old animal from a park; it only faints, and the servants secretly kill it.
The final irony is that the king who killed ninety-nine real tigers dies because of a sliver from a cheap wooden toy tiger. The story shows the futility of arrogance and the senseless destruction of wildlife.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(22,"mcq",1,`In "Journey to the End of the Earth", the programme that takes high-school students to Antarctica is called:`,["Young Explorers","Students on Ice","Polar Pioneers","Ice Scouts"],1,`"Students on Ice" takes high-school students to the polar regions to help them understand and protect the planet.`,{k:"lit"});
Q(22,"sa2",1,`What was Gondwana? (about 40 words)`,0,0,`Gondwana was a huge supercontinent in the southern hemisphere about 650 million years ago, made of land that is now Antarctica and other southern continents. Its climate was warm, and it supported many plants and animals.
MARKS: 2`,{k:"lit"});
Q(22,"sa2",2,`Why are phytoplankton important for the Earth? (about 40 words)`,0,0,`Phytoplankton are tiny ocean plants that feed the entire southern ocean's food chain and use sunlight to absorb carbon dioxide and release oxygen. A small fall in their numbers could affect marine life and the global climate.
MARKS: 2`,{k:"lit"});
Q(22,"la",2,`Why is Antarctica important for studying climate change, as shown in "Journey to the End of the Earth"? (120–150 words)`,0,0,`In "Journey to the End of the Earth", Tishani Doshi describes her trip to Antarctica on a Russian research ship as part of the "Students on Ice" programme. She explains that Antarctica is the best place to study the Earth's past, present and future.
Its ice holds air bubbles that record carbon levels over half a million years, so scientists can compare the past with today's rising carbon. The continent was once part of the warm supercontinent Gondwana, showing how much the Earth can change. Today, melting ice and the thinning ozone layer warn us about global warming.
The writer also learns how small things matter: phytoplankton, tiny ocean plants, support the food chain and absorb carbon dioxide, and a small decline could have big effects. By taking young people there, the programme hopes to create future leaders who will protect the planet.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(23,"mcq",1,`In "The Enemy", why did the General not send the assassins to kill the American prisoner?`,["He changed his mind out of kindness","He forgot, being busy with his own illness","Sadao refused to let them in","The prisoner had already escaped"],1,`The General promised to send them but forgot, because he was thinking only of his own health.`,{k:"lit"});
Q(23,"sa2",1,`Why did Sadao's servants leave the house? (about 40 words)`,0,0,`The servants believed that sheltering and treating an enemy soldier was wrong and dangerous. They feared punishment and thought it was unpatriotic, so they left, leaving Sadao and Hana to manage alone.
MARKS: 2`,{k:"lit"});
Q(23,"sa2",2,`How did Sadao help the American escape? (about 40 words)`,0,0,`Sadao gave him food, clothes and his own boat, and told him to row to a nearby small island at night and wait there for a Korean fishing boat. He also gave him a signal to use if he ran out of food.
MARKS: 2`,{k:"lit"});
Q(23,"la",3,`Dr Sadao is torn between his duty as a doctor and his duty as a patriot. How does he resolve this conflict in "The Enemy"? (120–150 words)`,0,0,`In Pearl S. Buck's "The Enemy", Dr Sadao, a Japanese surgeon, finds a wounded American prisoner of war on the shore near his house during the Second World War. As a patriot he should hand over the enemy, but as a doctor he cannot let a man die.
Sadao chooses humanity first. With his wife Hana's help, he operates on the soldier and removes the bullet, even when the servants leave in protest. To protect himself and his country's interests, he tells the General, who promises to have the prisoner killed quietly — but forgets.
Finally, Sadao gives the American food, clothes and his boat and helps him escape to a nearby island. He thus serves his duty as a doctor by saving a life, and his duty as a Japanese by removing the enemy from his house. The story shows that humanity rises above hatred and war.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(24,"mcq",1,`In "On the Face of It", Mr Lamb's physical disability is:`,["A burnt face","A tin leg","Blindness","Deafness"],1,`Mr Lamb lost a leg in the war and walks with a tin leg; Derry's face was burnt by acid.`,{k:"lit"});
Q(24,"sa2",1,`Why does Mr Lamb keep his gate open? (about 40 words)`,0,0,`Mr Lamb is lonely and likes company. He keeps his gate open so that anyone — children, passers-by — can come in freely. He does not want to shut himself away from the world because of his disability.
MARKS: 2`,{k:"lit"});
Q(24,"sa2",2,`How does Mr Lamb help Derry change his outlook? (about 40 words)`,0,0,`Mr Lamb treats Derry normally and talks about enjoying bees, apples and sounds of nature. He shows that one's attitude matters more than appearance, so Derry stops pitying himself and decides to return and face the world.
MARKS: 2`,{k:"lit"});
Q(24,"la",2,`Compare Derry and Mr Lamb in "On the Face of It". (120–150 words)`,0,0,`Susan Hill's play "On the Face of It" brings together two lonely people with physical disabilities. Derry, a fourteen-year-old boy whose face was burnt by acid, is bitter and defensive. He hates people staring at him or pitying him, and he hides from the world.
Mr Lamb, an old man who lost a leg in the war, also faces loneliness and taunts — children call him "Lamey-Lamb" — but he is cheerful and welcoming. He keeps his gate open, enjoys bees, apples and the sounds of nature, and believes that attitude matters more than appearance.
Through their conversation, Mr Lamb makes Derry see that he can choose how to live. Derry decides to come back, even against his mother's wishes. When he returns, he finds Mr Lamb fallen from the ladder, yet Derry has gained the courage to face life. The play shows the power of positive thinking.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});
Q(25,"mcq",1,`In "Memories of Childhood", what made Bama realise the meaning of untouchability?`,["A fight at school","An elder carrying a packet of vadai by its string for a higher-caste man","Her teacher's punishment","A newspaper report"],1,`She saw an elder of her community carrying the snack packet by its string, so as not to "touch" it; her brother explained the caste discrimination behind it.`,{k:"lit"});
Q(25,"sa2",1,`Why did Zitkala-Ša resist having her hair cut? (about 40 words)`,0,0,`In her Native American culture, short hair was worn only by mourners, and shingled hair by cowards. Cutting her long hair was an insult to her identity and dignity, so she hid under a bed and fought until she was tied down.
MARKS: 2`,{k:"lit"});
Q(25,"sa2",2,`What advice did Bama's brother give her? (about 40 words)`,0,0,`He told her that people of their community were denied respect, but if she studied hard and stood first, people would come to her on their own. Education could win her dignity, so she worked hard and topped her class.
MARKS: 2`,{k:"lit"});
Q(25,"la",3,`How do the two accounts in "Memories of Childhood" show discrimination and resistance? (120–150 words)`,0,0,`"Memories of Childhood" brings together two women from different cultures. Zitkala-Ša, a Native American, describes her first day at a missionary school. The strict rules, tight clothes and stares humiliated her, and when she learnt that her long hair would be cut — a sign of mourning or cowardice in her culture — she hid under a bed. She was found, tied to a chair and her hair was shingled; she felt she had lost her spirit.
Bama, a Tamil Dalit writer, saw an elder carrying a vadai packet by its string to avoid "polluting" it for a higher-caste man. Her brother explained untouchability and told her that education could win her respect.
Both faced discrimination — of race and of caste — and both resisted: Zitkala-Ša by struggling against the haircut, Bama by studying hard and standing first. Their stories show the pain of injustice and the power of resistance.
MARKS: content 3 + organisation and expression 2 + accuracy 1`,{k:"lit",mk:6});

/* ---------- add everything to the bank (after all older files) ---------- */
for(var s in A){var dst=BANKRAW[s];if(dst)A[s].forEach(function(r){dst.push(r)})}
})();
