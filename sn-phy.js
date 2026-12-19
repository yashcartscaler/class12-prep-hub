/* Simple notes: Class 12 PHYSICS — each chapter explained in easy words, start to end, with diagrams, worked examples,
   exam tips and common mistakes. Follows the current (rationalised) NCERT book. Markup: "## heading", "- point", "= formula",
   "TIP:", "MISTAKE:", "REAL:", "REMEMBER:", "EG:" with "=> steps", "FIG: subject|index", "CHECK: question || answer", "RECAP:". */
window.SNX=window.SNX||{};
SNX.phy=[
/* 0 Electric Charges and Fields */
`> Charges push or pull each other. This chapter tells you how strong that push is, how to draw it with field lines, and a shortcut (Gauss's law) to find fields quickly.
## 1. What is electric charge?
Charge is a property of matter, like mass. It comes in two kinds: positive and negative. Like charges repel, unlike charges attract.
- Charge is quantised: any charge is a whole-number multiple of e = 1.6 × 10⁻¹⁹ C. So q = ne.
- Charge is conserved: it is never made or destroyed, only moved from one body to another.
- Charge is additive: total charge is the simple algebraic sum, e.g. +3 C and −1 C together make +2 C.
REAL: When you rub a balloon on your hair, electrons move from hair to balloon. No charge is created; it is only transferred.
## 2. Conductors, insulators and charging by induction
Conductors (metals, our body) let charges move freely. Insulators (glass, plastic) do not. A charged rod brought near a metal sphere pulls opposite charges to the near side; if you earth the sphere and then remove the earthing before taking the rod away, the sphere is left charged. This is charging by induction, and no contact is needed.
## 3. Coulomb's law: how strong is the force?
= F = kq₁q₂/r², where k = 1/4πε₀ = 9 × 10⁹ N m² C⁻²
The force acts along the line joining the two charges. Double the distance and the force becomes one-fourth (inverse-square law). In a medium of dielectric constant K the force becomes F/K.
EG: Two charges of +2 μC and +3 μC are 30 cm apart. Find the force.
=> F = 9 × 10⁹ × (2 × 10⁻⁶)(3 × 10⁻⁶)/(0.3)²
=> F = 9 × 10⁹ × 6 × 10⁻¹²/0.09 = 0.6 N (repulsive, since both are positive)
MISTAKE: Forgetting to convert μC to C and cm to m. Always change to SI units first.
## 4. Many charges: superposition
The force on one charge due to several others is the vector sum of the separate forces. Each pair acts as if the others were not there. Add them like vectors (use components or the parallelogram law), not like ordinary numbers.
## 5. Electric field
The electric field at a point is the force on a unit positive test charge placed there: E = F/q₀. Its unit is N/C (same as V/m).
= Field of a point charge: E = kq/r² (outwards for +q, inwards for −q)
Once you know E, the force on any charge q is simply F = qE.
## 6. Electric field lines
Field lines are imaginary curves that show the direction of E at every point.
- They start on positive charges and end on negative charges.
- Two lines never cross (the field at a point has only one direction).
- Where lines are closer, the field is stronger.
- They do not form closed loops.
FIG: phy|0
## 7. Electric dipole
A dipole is a pair of equal and opposite charges, +q and −q, a small distance 2a apart. Its dipole moment p = q × 2a points from −q to +q.
- On the axis (far away): E = 2kp/r³
- On the equator (far away): E = kp/r³, pointing opposite to p
- Dipole field falls as 1/r³ — faster than a single charge's 1/r².
In a uniform field the net force on a dipole is zero, but there is a torque that turns it to line up with the field.
= τ = p × E, so τ = pE sin θ
FIG: phy|16
CHECK: When is the torque on a dipole zero? || When p is along E (θ = 0°, stable) or exactly opposite (θ = 180°, unstable).
## 8. Continuous charge and electric flux
Charge spread over a line, a surface or a volume is described by λ (C/m), σ (C/m²) or ρ (C/m³). Electric flux counts how much field passes through an area: Φ = E·A = EA cos θ. Unit: N m² C⁻¹.
## 9. Gauss's law
= Total flux through any closed surface = (charge enclosed)/ε₀
Flux depends only on the charge inside, not on the shape of the surface or on charges outside. Use it when the charge is very symmetric:
- Infinitely long straight wire: E = λ/2πε₀r
- Infinite plane sheet: E = σ/2ε₀ (same at every distance)
- Thin spherical shell: E = kq/r² outside, E = 0 inside
FIG: phy|17
TIP: In a Gauss's law derivation, first draw and name the Gaussian surface, then say why flux through some parts is zero. Examiners give a mark for this step.
RECAP: Charge is quantised, conserved and additive.
RECAP: F = kq₁q₂/r²; E = F/q₀; field lines never cross.
RECAP: Dipole: p = q·2a, τ = pE sin θ, field ∝ 1/r³.
RECAP: Gauss: Φ = q_in/ε₀ → wire λ/2πε₀r, sheet σ/2ε₀, shell 0 inside.`,
/* 1 Electrostatic Potential and Capacitance */
`> Potential is like "electric height": a positive charge rolls from high potential to low potential. Capacitors are devices that store charge and energy.
## 1. Electric potential
The potential at a point is the work done to bring a unit positive charge from infinity to that point, without speeding it up. Unit: volt (1 V = 1 J/C). Potential is a scalar, so potentials from many charges simply add.
= Potential of a point charge: V = kq/r
= Potential difference: V_B − V_A = W(A→B)/q
Work done by the electric field does not depend on the path, only on the start and end points (the field is conservative).
## 2. Potential of a dipole and of a group of charges
- Dipole (far away): V = kp cos θ/r²; it is zero everywhere on the equatorial line.
- Many charges: V = k(q₁/r₁ + q₂/r₂ + …), added as plain numbers with their signs.
MISTAKE: Adding potentials like vectors. Potential has no direction — just add with signs.
## 3. Equipotential surfaces
An equipotential surface has the same potential at every point, so no work is done in moving a charge along it.
- Field lines are always perpendicular to equipotential surfaces.
- Point charge: concentric spheres. Uniform field: parallel planes.
- E points from higher to lower potential, and E = −dV/dr.
FIG: phy|1
## 4. Potential energy of charges
= Two charges: U = kq₁q₂/r
= Dipole in a field: U = −pE cos θ (lowest when p is along E)
For three charges, add the energy of every pair: U = k(q₁q₂/r₁₂ + q₂q₃/r₂₃ + q₁q₃/r₁₃).
## 5. Conductors in electrostatics
- E = 0 inside a conductor, and any extra charge sits on its outer surface.
- Just outside, E is perpendicular to the surface: E = σ/ε₀.
- The whole conductor is at one potential.
- A hollow conductor shields its inside from outside fields (electrostatic shielding).
REAL: Sitting inside a car during lightning is safe because the metal body shields you.
## 6. Dielectrics and polarisation
A dielectric is an insulator. In a field its molecules get polarised: tiny dipoles line up and produce a field opposite to the outside field, so the field inside is reduced. The dielectric constant K tells how much: E inside = E₀/K.
## 7. Capacitor and capacitance
A capacitor is two conductors separated by an insulator. Charge Q on it is proportional to the voltage V: Q = CV. Capacitance C is in farad (F); μF and pF are common.
= Parallel-plate capacitor: C = ε₀A/d
= With a dielectric filling the gap: C = Kε₀A/d (K times bigger)
FIG: phy|2
EG: A parallel-plate capacitor has plates of area 0.02 m² placed 1 mm apart. Find C, and the new C if mica (K = 6) fills the gap.
=> C = ε₀A/d = 8.85 × 10⁻¹² × 0.02/0.001 = 1.77 × 10⁻¹⁰ F = 177 pF
=> With mica: C = 6 × 177 pF ≈ 1062 pF
## 8. Combining capacitors
- Series: 1/C = 1/C₁ + 1/C₂ + … (same charge on each; voltages add)
- Parallel: C = C₁ + C₂ + … (same voltage on each; charges add)
FIG: phy|18
TIP: Capacitors combine in the opposite way to resistors. Series capacitors give a smaller total; parallel ones give a bigger total.
## 9. Energy stored in a capacitor
= U = ½CV² = Q²/2C = ½QV
The energy is stored in the electric field between the plates. Energy per unit volume (energy density) = ½ε₀E².
CHECK: A charged capacitor is disconnected and a dielectric slab is pushed in. What happens to Q, V and U? || Q stays the same (it cannot leave), C becomes K times, so V = Q/C becomes V/K and U = Q²/2C becomes U/K.
RECAP: V = kq/r; potential is a scalar; E = −dV/dr.
RECAP: Equipotentials ⟂ field lines; no work along them.
RECAP: C = ε₀A/d, K times with a dielectric; series and parallel rules.
RECAP: U = ½CV²; battery removed → Q constant; battery connected → V constant.`,
/* 2 Current Electricity */
`> Current is charge on the move. This chapter explains why it flows, what resists it, and two rules (Kirchhoff's) to solve any circuit.
## 1. Electric current
Current is the rate of flow of charge: I = q/t. Unit: ampere (A). Its direction is taken as the direction positive charges would move — opposite to the electrons' motion in a wire.
## 2. Drift velocity: why electrons crawl
Free electrons in a metal move randomly at high speeds, but with no field they go nowhere on average. A field gives them a tiny average speed in one direction, the drift velocity (about 1 mm/s).
= v_d = eEτ/m (τ = average time between collisions, called relaxation time)
= I = neAv_d (n = free electrons per m³, A = area)
REAL: A bulb lights instantly even though electrons drift slowly, because the electric field travels through the wire almost at the speed of light and pushes all the electrons at once.
## 3. Ohm's law, resistance and resistivity
= V = IR (at constant temperature)
= R = ρl/A (ρ = resistivity, a property of the material)
Resistance grows with length and falls with area. Resistivity depends only on the material and temperature: ρ = m/(ne²τ).
- Current density j = I/A; Ohm's law can also be written j = σE (σ = 1/ρ, conductivity).
- Mobility μ = v_d/E: how easily a charge carrier drifts.
- Ohm's law fails for diodes and for some materials where V–I is not a straight line or depends on the direction of V.
EG: A copper wire is stretched to twice its length (volume stays the same). What happens to its resistance?
=> Length becomes 2l; since volume is fixed, area becomes A/2.
=> R' = ρ(2l)/(A/2) = 4ρl/A = 4R
## 4. Temperature and resistivity
For metals, ρ increases with temperature: ρ_T = ρ₀[1 + α(T − T₀)]. Hotter metal → more vibration of ions → more collisions → smaller τ. For semiconductors, ρ falls with temperature because more charge carriers become free. Alloys such as nichrome and manganin change very little, so they are used in standard resistors.
## 5. Electrical energy and power
= P = VI = I²R = V²/R
Energy used = P × t. The unit used on electricity bills is the kilowatt-hour: 1 kWh = 3.6 × 10⁶ J. Power is lost as heat in transmission lines as I²R, so electricity is sent at high voltage and low current.
## 6. Cells, emf and internal resistance
The emf ε of a cell is the voltage between its terminals when no current flows. A real cell has an internal resistance r. When it supplies current I through an external resistor R:
= I = ε/(R + r), and terminal voltage V = ε − Ir
FIG: phy|19
- Cells in series: ε_total = ε₁ + ε₂, r_total = r₁ + r₂
- Cells in parallel (equal cells): emf stays ε, internal resistance becomes r/n
MISTAKE: Saying terminal voltage equals emf in a working circuit. It is less than ε by Ir while the cell gives current.
## 7. Kirchhoff's rules
- Junction rule: total current into a junction = total current out (charge is conserved).
- Loop rule: around any closed loop, the sum of emfs = sum of IR drops (energy is conserved).
TIP: Mark a current direction in each branch before you start. If an answer comes out negative, the current simply flows the other way — do not redo the problem.
## 8. Wheatstone bridge
Four resistors P, Q, R, S form a diamond with a galvanometer across the middle. When P/Q = R/S, no current flows through the galvanometer: the bridge is balanced. This lets you find an unknown resistance very accurately.
FIG: phy|3
CHECK: Why is the balance point of a Wheatstone bridge not affected by the cell's internal resistance? || At balance no current flows through the galvanometer; the condition P/Q = R/S does not involve the cell at all.
RECAP: I = neAv_d; v_d = eEτ/m; ρ = m/ne²τ.
RECAP: R = ρl/A; metals: ρ rises with T; semiconductors: ρ falls.
RECAP: V = ε − Ir; series and parallel cells.
RECAP: Junction rule (charge) and loop rule (energy); bridge balance P/Q = R/S.`,
/* 3 Moving Charges and Magnetism */
`> Moving charges (currents) make magnetic fields, and magnetic fields push on moving charges. Motors, meters and speakers all work on this idea.
## 1. Oersted's discovery
In 1820 Oersted saw a compass needle turn near a wire carrying current. So electricity and magnetism are linked: a current produces a magnetic field.
## 2. Force on a moving charge (Lorentz force)
= F = q(v × B), so F = qvB sin θ
- The force is perpendicular to both v and B, so it changes direction but not speed — it does no work.
- With both fields present: F = q(E + v × B).
- Unit of B is tesla (T).
## 3. Motion in a magnetic field
If v is perpendicular to B, the charge moves in a circle.
= Radius r = mv/qB; time period T = 2πm/qB (does not depend on speed)
If v makes an angle with B, the path is a helix (a spring shape).
## 4. Biot–Savart law
Each small piece of a current-carrying wire makes a small field: dB = (μ₀/4π) I dl sin θ/r². μ₀ = 4π × 10⁻⁷ T m/A.
- Centre of a circular loop: B = μ₀I/2R (N turns: μ₀NI/2R)
- On the axis of a loop: B = μ₀IR²/[2(R² + x²)^(3/2)]
FIG: phy|20
## 5. Ampere's circuital law
= ∮B·dl = μ₀ × (current enclosed)
Like Gauss's law, it gives B quickly when there is symmetry:
- Long straight wire: B = μ₀I/2πr
- Long solenoid (inside): B = μ₀nI, where n = turns per metre; the field is uniform inside and nearly zero outside
FIG: phy|4
TIP: Right-hand thumb rule: thumb along the current, curled fingers give the direction of B. Use it every time a direction is asked.
## 6. Force on a current-carrying wire
= F = I(l × B), so F = BIl sin θ
Two parallel wires: currents in the same direction attract, opposite directions repel.
= Force per metre: F/l = μ₀I₁I₂/2πd
One ampere is the current that, in two very long parallel wires 1 m apart in vacuum, gives a force of 2 × 10⁻⁷ N per metre.
## 7. Torque on a current loop and the magnetic dipole
A current loop in a uniform field feels no net force but a torque:
= τ = m × B, where magnetic moment m = NIA
So a current loop behaves like a small bar magnet (a magnetic dipole). An electron going round a nucleus is also a tiny magnetic dipole.
## 8. Moving coil galvanometer
A coil hangs in a radial magnetic field made by concave pole pieces and a soft iron core. Current makes the coil turn; a spring twists back.
= NIAB = kφ, so φ = (NAB/k) I — deflection is proportional to current
- Current sensitivity = φ/I = NAB/k; voltage sensitivity = NAB/kR.
- Galvanometer → ammeter: connect a small resistance (shunt) in parallel.
- Galvanometer → voltmeter: connect a large resistance in series.
FIG: phy|5
MISTAKE: Thinking that doubling the turns doubles the voltage sensitivity. The coil's resistance also doubles, so voltage sensitivity stays about the same.
CHECK: Why is the field made radial in a galvanometer? || So the plane of the coil is always parallel to B; then the torque is NIAB at every angle and the scale is linear.
RECAP: F = q(v × B): no work, circular path r = mv/qB.
RECAP: Loop centre μ₀I/2R; wire μ₀I/2πr; solenoid μ₀nI.
RECAP: Parallel wires: like currents attract; F/l = μ₀I₁I₂/2πd.
RECAP: τ = NIAB sin θ; galvanometer: shunt → ammeter, series R → voltmeter.`,
/* 4 Magnetism and Matter */
`> Here you study magnets themselves: their field lines, how materials respond to a magnetic field, and why some materials become magnets.
## 1. The bar magnet
A bar magnet has a north and a south pole. Poles always come in pairs — break a magnet and each piece has both poles (no isolated pole exists). A bar magnet behaves like a solenoid carrying current, and its magnetic moment m points from S to N inside it.
## 2. Magnetic field lines
- They form closed loops: outside the magnet they go from N to S, inside from S to N.
- They never cross.
- Closer lines mean a stronger field.
## 3. Bar magnet as a magnetic dipole
Its far field looks just like an electric dipole's field, with p replaced by m and 1/4πε₀ replaced by μ₀/4π.
= Axial field: B = (μ₀/4π)(2m/r³); equatorial field: B = (μ₀/4π)(m/r³)
= Torque in a uniform field: τ = m × B; potential energy U = −mB cos θ
REAL: A compass needle is a tiny bar magnet. The torque from the Earth's field turns it until it points along the field.
## 4. Gauss's law for magnetism
= Net magnetic flux through any closed surface = 0
Every field line that goes out of a closed surface also comes back in, because there are no magnetic monopoles. (Compare: for electric charges, flux = q/ε₀.)
## 5. Describing a material in a field
- Magnetisation M: magnetic moment per unit volume.
- Magnetic intensity H: the part of the field due to outside currents, H = nI for a solenoid.
- Total field: B = μ₀(H + M) = μ₀μᵣH.
- Susceptibility χ = M/H; relative permeability μᵣ = 1 + χ.
## 6. Three kinds of materials
FIG: phy|21
- Diamagnetic (bismuth, copper, water): weakly repelled; χ small and negative; they push field lines out. A superconductor is a perfect diamagnet (χ = −1).
- Paramagnetic (aluminium, sodium, oxygen): weakly attracted; χ small and positive. Their atoms have tiny moments that line up a little in a field.
- Ferromagnetic (iron, cobalt, nickel): strongly attracted; χ very large. Groups of atoms called domains line up strongly.
= Curie's law (paramagnets): χ = C/T — heating makes them weaker
Above the Curie temperature, a ferromagnet becomes paramagnetic.
MISTAKE: Saying diamagnetism appears only in some materials. Every material has it; it is only noticed when there is no stronger para- or ferromagnetism.
## 7. Permanent magnets and electromagnets
Steel keeps its magnetism after the magnetising field is removed (high retentivity and coercivity), so it makes good permanent magnets. Soft iron loses magnetism easily, so it is used for electromagnets and transformer cores.
CHECK: Why are field lines closed loops but electric field lines are not? || Magnetic monopoles do not exist, so lines have nowhere to begin or end; electric lines begin on + charges and end on − charges.
RECAP: Poles come in pairs; field lines are closed loops.
RECAP: Bar magnet = magnetic dipole: B ∝ 1/r³, τ = m × B, U = −mB cos θ.
RECAP: Gauss's law for magnetism: net flux = 0.
RECAP: Dia (χ < 0), para (χ small > 0, χ = C/T), ferro (χ huge, domains).`,
/* 5 Electromagnetic Induction */
`> A changing magnetic field makes a current — no battery needed. This is how every power station and generator makes electricity.
## 1. Faraday's experiments
Move a magnet into a coil and a galvanometer deflects; hold it still and the deflection stops; pull it out and it deflects the other way. Changing the current in a nearby coil does the same. The key word is change.
## 2. Magnetic flux
= Φ = B·A = BA cos θ (unit: weber, Wb = T m²)
Flux measures how much magnetic field passes through a loop. It changes if B changes, if the area changes, or if the loop turns.
## 3. Faraday's law
= Induced emf ε = −N dΦ/dt
The faster the flux changes, the bigger the emf. N is the number of turns.
## 4. Lenz's law (the minus sign)
The induced current flows in the direction that opposes the change producing it.
FIG: phy|22
- Push a N pole in → the near face of the coil becomes N and repels it.
- Pull it out → the near face becomes S and attracts it back.
Lenz's law follows from conservation of energy: you have to do work to move the magnet, and that work becomes electrical energy.
TIP: In "find the direction" questions, first ask: is the flux increasing or decreasing? The induced current makes a field against an increase and along a decrease.
## 5. Motional emf
A rod of length l moving with speed v perpendicular to a field B has an emf across its ends:
= ε = Blv
The free charges in the rod feel the force q(v × B) and pile up at the ends. If the rod is part of a closed circuit, a current flows and a force BIl opposes the motion.
EG: A 0.5 m rod moves at 4 m/s across a field of 0.2 T. Find the emf.
=> ε = Blv = 0.2 × 0.5 × 4 = 0.4 V
## 6. Inductance
- Self-induction: a changing current in a coil induces an emf in the same coil, ε = −L dI/dt. L is the self-inductance (unit: henry, H). For a long solenoid L = μ₀n²Al.
- Mutual induction: a changing current in one coil induces an emf in a nearby coil, ε₂ = −M dI₁/dt.
- Energy stored in an inductor: U = ½LI².
REAL: A coil fights sudden changes in current, a bit like a heavy flywheel resists changes in speed. That is why switching off a circuit with a big coil can give a spark.
## 7. AC generator
A coil rotates in a magnetic field, so the flux through it keeps changing and an alternating emf is produced.
= ε = NBAω sin ωt, peak emf ε₀ = NBAω
FIG: phy|6
MISTAKE: Saying the emf is largest when the flux is largest. The emf is largest when the flux is zero (coil parallel to B), because that is when the flux is changing fastest.
CHECK: A magnet is dropped through a long copper tube. Why does it fall slowly? || The falling magnet changes the flux in the tube, inducing currents that (by Lenz's law) oppose its motion.
RECAP: Φ = BA cos θ; ε = −N dΦ/dt.
RECAP: Lenz: induced current opposes the change (energy conservation).
RECAP: Motional emf Blv; L = μ₀n²Al; U = ½LI².
RECAP: AC generator: ε = NBAω sin ωt.`,
/* 6 Alternating Current */
`> The electricity at home is AC: its voltage goes up and down 50 times a second. This chapter explains how R, L and C behave with AC, resonance, power and transformers.
## 1. AC voltage and current
= v = v_m sin ωt, ω = 2πf (in India f = 50 Hz)
The average of AC over a full cycle is zero, so we use the rms (root mean square) value, which gives the same heating as that DC value.
= I_rms = I_m/√2 ≈ 0.707 I_m; V_rms = V_m/√2
REAL: The "220 V" supply at home is the rms value. Its peak is about 311 V.
## 2. R, L and C one at a time
- Resistor: V and I are in phase. R does not depend on frequency.
- Inductor: I lags V by 90°. Reactance X_L = ωL — grows with frequency, so L blocks high frequencies.
- Capacitor: I leads V by 90°. Reactance X_C = 1/ωC — falls with frequency, so C blocks DC (f = 0) completely.
TIP: Remember "CIVIL": in a C, I leads V; in an L, V leads I.
## 3. Phasors
A phasor is a rotating arrow whose length is the peak value and whose projection on the vertical axis gives the instantaneous value. Phase differences become angles between arrows, so voltages can be added like vectors.
## 4. Series LCR circuit
The same current flows through all three parts, but their voltages are out of step, so add them with a phasor diagram.
FIG: phy|23
= Impedance Z = √(R² + (X_L − X_C)²); I_m = V_m/Z
= Phase angle: tan φ = (X_L − X_C)/R
## 5. Resonance
When X_L = X_C, they cancel: Z = R (smallest), so the current is largest.
= Resonant frequency ω₀ = 1/√(LC), f₀ = 1/(2π√(LC))
- Quality factor Q = ω₀L/R tells how sharp the resonance is: a smaller R gives a sharper peak.
REAL: Tuning a radio means changing C until the circuit resonates with one station's frequency.
## 6. Power in AC
= Average power P = V_rms I_rms cos φ; power factor = cos φ = R/Z
- Pure R: cos φ = 1, full power.
- Pure L or pure C: cos φ = 0, no average power used. A current that uses no power is called wattless current.
MISTAKE: Writing P = V_rms × I_rms for every circuit. You must multiply by cos φ unless the circuit is purely resistive.
## 7. Transformer
Two coils on a soft iron core. AC in the primary makes a changing flux, which induces an emf in the secondary.
= V_s/V_p = N_s/N_p = I_p/I_s (ideal transformer)
- Step-up: N_s > N_p (voltage up, current down). Step-down: N_s < N_p.
- Energy losses: copper loss (heat in the windings), eddy-current loss (reduced by a laminated core), hysteresis loss, and flux leakage.
- A transformer works only with AC, because DC gives no changing flux.
FIG: phy|7
EG: A step-down transformer changes 220 V to 11 V. The primary has 2000 turns. How many turns does the secondary have?
=> N_s = N_p × V_s/V_p = 2000 × 11/220 = 100 turns
CHECK: Why is power sent over long distances at a very high voltage? || For the same power, high voltage means low current, so the I²R heat loss in the wires is much smaller.
RECAP: V_rms = V_m/√2; X_L = ωL; X_C = 1/ωC.
RECAP: Z = √(R² + (X_L − X_C)²); tan φ = (X_L − X_C)/R.
RECAP: Resonance: ω₀ = 1/√LC, Z = R, current maximum.
RECAP: P = V_rms I_rms cos φ; transformer V_s/V_p = N_s/N_p.`,
/* 7 Electromagnetic Waves */
`> Light, radio, X-rays and microwaves are all the same kind of wave — electric and magnetic fields travelling together. This short chapter is high-scoring.
## 1. Displacement current
Ampere's law had a gap: while a capacitor charges, current flows in the wires but not across the gap, yet a magnetic field exists there too. Maxwell said a changing electric field also acts like a current, called displacement current.
= i_d = ε₀ dΦ_E/dt
= Ampere–Maxwell law: ∮B·dl = μ₀(i_c + i_d)
So a changing electric field makes a magnetic field, just as a changing magnetic field makes an electric field.
## 2. What an EM wave is
An accelerating charge makes oscillating E and B fields that keep creating each other and travel outwards.
FIG: phy|24
- E and B are perpendicular to each other and to the direction of travel: EM waves are transverse.
- E and B oscillate in phase, and E₀/B₀ = c.
- They need no medium — they travel through vacuum.
= Speed in vacuum: c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s; in a medium v = 1/√(με)
- They carry energy and momentum, so they can push on a surface (radiation pressure).
## 3. The electromagnetic spectrum (longest to shortest wavelength)
- Radio waves (> 0.1 m): made by charges moving in aerials; used in radio and TV.
- Microwaves (0.1 m to 1 mm): made by special vacuum tubes; used in radar and microwave ovens.
- Infrared (1 mm to 700 nm): heat waves from hot bodies; used in TV remotes and night vision.
- Visible light (700 nm to 400 nm): the only part our eyes see.
- Ultraviolet (400 nm to 1 nm): from the Sun; absorbed by the ozone layer; used to kill germs.
- X-rays (1 nm to 10⁻³ nm): made when fast electrons hit a metal target; used in medical imaging.
- Gamma rays (< 10⁻³ nm): from atomic nuclei; used in cancer treatment.
TIP: Learn the order with a short phrase: "Raja Muskuraya In Valley Under X-ray Glow" — Radio, Micro, IR, Visible, UV, X-ray, Gamma.
REAL: The ozone layer absorbs most of the Sun's harmful UV. The greenhouse effect is caused by infrared being trapped near the Earth.
MISTAKE: Saying different EM waves travel at different speeds in vacuum. All travel at c; they differ only in frequency and wavelength.
CHECK: Which EM wave is used to kill germs in water purifiers? || Ultraviolet rays.
RECAP: Displacement current i_d = ε₀ dΦ_E/dt fixes Ampere's law.
RECAP: EM waves: transverse, E ⊥ B ⊥ v, E₀/B₀ = c, no medium needed.
RECAP: c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s.
RECAP: Spectrum order and one use of each.`,
/* 8 Ray Optics and Optical Instruments */
`> Ray optics treats light as straight lines (rays). You will learn mirrors, refraction, lenses, prisms and how microscopes and telescopes make things look bigger.
## 1. Reflection by spherical mirrors
Angle of incidence = angle of reflection. For a spherical mirror the focal length is half the radius: f = R/2.
= Mirror formula: 1/v + 1/u = 1/f; magnification m = −v/u
Sign convention: measure all distances from the pole; distances in the direction of the incoming light are positive, against it are negative. Heights above the axis are positive.
## 2. Refraction
Light bends when it goes from one medium to another because its speed changes.
= Snell's law: n₁ sin i = n₂ sin r; n = c/v
- Going into a denser medium, light bends towards the normal.
- Real depth/apparent depth = n — a pool looks shallower than it is.
## 3. Total internal reflection
If light goes from a denser to a rarer medium at an angle larger than the critical angle c, it is fully reflected back.
= sin c = 1/n (for a medium of index n in air)
FIG: phy|32
REAL: Optical fibres carry internet data as light bouncing inside a thin glass core, losing very little energy.
## 4. Refraction at curved surfaces and lenses
= Single curved surface: n₂/v − n₁/u = (n₂ − n₁)/R
= Lens maker's formula: 1/f = (n − 1)(1/R₁ − 1/R₂)
= Lens formula: 1/v − 1/u = 1/f; magnification m = v/u
= Power P = 1/f (f in metres), unit dioptre (D)
- Convex (converging) lens: f positive. Concave (diverging) lens: f negative.
- Lenses in contact: 1/f = 1/f₁ + 1/f₂, so P = P₁ + P₂.
FIG: phy|8
MISTAKE: Using the mirror formula (1/v + 1/u) for lenses. The lens formula has a minus sign: 1/v − 1/u = 1/f.
EG: An object is 30 cm in front of a convex lens of focal length 20 cm. Find the image.
=> u = −30 cm, f = +20 cm. 1/v = 1/f + 1/u = 1/20 − 1/30 = 1/60
=> v = +60 cm (real image on the other side); m = v/u = 60/−30 = −2 (inverted, twice as big)
## 5. Prism
Light bends twice in a prism, towards the base.
FIG: phy|25
= A + δ = i + e and r₁ + r₂ = A
= At minimum deviation: n = sin[(A + δm)/2]/sin(A/2)
For a thin prism, δ = (n − 1)A. White light splits into colours (dispersion) because n is different for each colour: violet bends most, red least.
## 6. Optical instruments
- Simple microscope (a convex lens): magnification m = 1 + D/f when the image is at the near point (D = 25 cm).
- Compound microscope: an objective of short focal length makes a real, enlarged image; the eyepiece magnifies it further. m ≈ (L/f_o)(D/f_e).
FIG: phy|9
- Astronomical telescope: the objective has a long focal length, the eyepiece a short one. Normal adjustment: m = f_o/f_e, tube length f_o + f_e.
FIG: phy|10
TIP: For a telescope you want a large f_o and a large objective diameter (more light, sharper detail). For a microscope you want small focal lengths for both lenses.
CHECK: Why does a diamond sparkle? || Its refractive index is high (about 2.42), so its critical angle is small (about 24°); light entering it is totally reflected many times before coming out.
RECAP: Mirror: 1/v + 1/u = 1/f; lens: 1/v − 1/u = 1/f; P = 1/f.
RECAP: Snell n₁ sin i = n₂ sin r; TIR when sin c = 1/n is exceeded.
RECAP: Prism: n = sin[(A + δm)/2]/sin(A/2).
RECAP: Microscope m ≈ (L/f_o)(D/f_e); telescope m = f_o/f_e.`,
/* 9 Wave Optics */
`> Light is also a wave. Thinking of light as waves explains interference (bright and dark fringes) and diffraction (bending round edges) — things rays cannot explain.
## 1. Wavefronts and Huygens' principle
A wavefront is a surface on which every point vibrates in the same phase. Rays are perpendicular to wavefronts.
- Point source → spherical wavefronts; far away → plane wavefronts.
- Huygens' principle: every point on a wavefront acts as a new source of small waves (secondary wavelets); the new wavefront is the surface touching all of them.
Using Huygens' idea you can prove the laws of reflection and Snell's law, and show that light travels slower in a denser medium.
## 2. Coherent sources and interference
Two sources are coherent if they have a constant phase difference. Their waves add up:
- Constructive interference (bright): path difference = nλ.
- Destructive interference (dark): path difference = (n + ½)λ.
Two separate bulbs are never coherent, so we use one source and split its light — as in Young's experiment.
## 3. Young's double-slit experiment
Light from one slit falls on two close slits S₁ and S₂, which act as coherent sources. Bright and dark bands (fringes) appear on a screen.
FIG: phy|11
= Fringe width β = λD/d (D = slit-to-screen distance, d = slit separation)
- All fringes have equal width.
- Intensity: I = 4I₀cos²(φ/2); bright fringes have 4 times the intensity of one slit.
EG: In Young's experiment, d = 0.5 mm, D = 1 m and λ = 600 nm. Find the fringe width.
=> β = λD/d = 600 × 10⁻⁹ × 1/(0.5 × 10⁻³) = 1.2 × 10⁻³ m = 1.2 mm
CHECK: What happens to the fringes if the whole apparatus is dipped in water? || λ becomes λ/n, so the fringe width becomes β/n — the fringes get closer.
## 4. Diffraction at a single slit
Light passing through one narrow slit spreads out. The screen shows a broad, bright central maximum with much fainter maxima on both sides.
FIG: phy|26
= Minima: a sin θ = nλ (n = ±1, ±2, …)
= Width of central maximum = 2λD/a
A narrower slit makes the pattern wider. Diffraction is noticeable only when the slit size is comparable to the wavelength — this is why we see sound bend round doors easily but not light.
TIP: Do not mix the two: in interference all fringes are equally wide and equally bright; in single-slit diffraction the central band is twice as wide and the side bands get fainter.
MISTAKE: Writing a sin θ = nλ as the condition for maxima. In single-slit diffraction it gives the minima (dark bands).
RECAP: Wavefront ⟂ ray; Huygens: secondary wavelets.
RECAP: Bright: path diff nλ; dark: (n + ½)λ; coherent sources needed.
RECAP: YDSE: β = λD/d, equal fringes, I = 4I₀cos²(φ/2).
RECAP: Single slit: minima a sin θ = nλ; central width 2λD/a.`,
/* 10 Dual Nature of Radiation and Matter */
`> Light sometimes behaves like particles (photons), and particles like electrons sometimes behave like waves. This chapter shows both sides.
## 1. Electron emission
Electrons can leave a metal surface only if they get at least a minimum energy, called the work function φ₀ (measured in eV; 1 eV = 1.6 × 10⁻¹⁹ J). They can get it by heating (thermionic emission), by a strong field (field emission) or by light (photoelectric emission).
## 2. The photoelectric effect: what experiments show
FIG: phy|12
- Below a threshold frequency ν₀, no electrons come out, however bright the light.
- Above ν₀, electrons come out instantly — there is no time lag.
- The photocurrent is proportional to the intensity of light.
- The maximum kinetic energy of the electrons depends on frequency, not intensity. A reverse voltage V₀ (stopping potential) stops even the fastest electrons: K_max = eV₀.
FIG: phy|27
## 3. Why waves fail and photons work
The wave picture says brighter light should give faster electrons and that any frequency should work after waiting long enough — both are wrong. Einstein said light comes in packets (photons), each with energy E = hν. One photon gives all its energy to one electron.
= Einstein's equation: K_max = hν − φ₀ = eV₀
= Threshold frequency ν₀ = φ₀/h
- The V₀–ν graph is a straight line with slope h/e for every metal.
- Brighter light means more photons, so more electrons (more current) — but each electron gets the same energy.
EG: Light of frequency 1.5 × 10¹⁵ Hz falls on a metal with work function 4.0 eV. Find the maximum kinetic energy and the stopping potential. (h = 6.63 × 10⁻³⁴ J s)
=> hν = 6.63 × 10⁻³⁴ × 1.5 × 10¹⁵ = 9.95 × 10⁻¹⁹ J ≈ 6.2 eV
=> K_max = 6.2 − 4.0 = 2.2 eV, so V₀ = 2.2 V
MISTAKE: Saying that increasing intensity increases the stopping potential. It increases only the current; V₀ depends on frequency alone.
## 4. Photons
- Energy E = hν = hc/λ; momentum p = h/λ.
- Photons are always moving at c and have zero rest mass.
- In a collision with an electron, energy and momentum are conserved.
## 5. Matter waves (de Broglie)
De Broglie suggested that moving particles also have a wavelength:
= λ = h/p = h/mv
= For an electron accelerated through V volts: λ = h/√(2meV) ≈ 1.227/√V nm
Everyday objects have far too much momentum, so their wavelengths are tiny and unnoticeable. Electrons have wavelengths similar to X-rays, which is why electron microscopes can see tiny details.
TIP: In a question like "an electron and a proton have the same kinetic energy; which has the longer wavelength?", use λ = h/√(2mK): the lighter electron has the longer wavelength.
CHECK: Why can't an ordinary cricket ball show wave behaviour? || Its mass is large, so λ = h/mv is extremely small (about 10⁻³⁴ m), far too small to detect.
RECAP: Photoelectric laws: threshold ν₀, no time lag, current ∝ intensity, K_max ∝ (ν − ν₀).
RECAP: K_max = hν − φ₀ = eV₀; slope of V₀–ν graph = h/e.
RECAP: Photon: E = hν, p = h/λ.
RECAP: de Broglie: λ = h/mv; electron λ = 1.227/√V nm.`,
/* 11 Atoms */
`> What does an atom look like inside? Rutherford found the nucleus, and Bohr explained why atoms give sharp spectral lines.
## 1. Rutherford's α-particle scattering experiment
Fast α-particles (helium nuclei) were fired at a thin gold foil.
FIG: phy|28
- Most passed straight through → the atom is mostly empty space.
- A few were deflected through large angles, and about 1 in 8000 bounced back → all the positive charge and nearly all the mass are packed into a tiny nucleus.
= Distance of closest approach: r₀ = 2kZe²/K (K = kinetic energy of the α-particle)
- The impact parameter b is the perpendicular distance of the α-particle's path from the nucleus. Small b → large deflection; b = 0 → it bounces straight back.
## 2. Problems with Rutherford's model
An electron going round a nucleus is accelerating, so by classical physics it should radiate energy, spiral in and crash into the nucleus. It should also give a continuous spectrum. Real atoms are stable and give line spectra.
## 3. Bohr's model (three postulates)
- Electrons move in certain allowed orbits without radiating energy (stationary orbits).
- Allowed orbits have angular momentum mvr = nh/2π (n = 1, 2, 3 …).
- An electron jumping from a higher to a lower orbit gives out a photon: hν = E_i − E_f.
= Radius rₙ = 0.53 n² Å (for hydrogen)
= Energy Eₙ = −13.6/n² eV
The minus sign means the electron is bound. The ground state (n = 1) has −13.6 eV, so 13.6 eV is the ionisation energy of hydrogen.
## 4. The hydrogen spectrum
FIG: phy|13
- Lyman series: jumps down to n = 1 (ultraviolet).
- Balmer series: jumps down to n = 2 (visible).
- Paschen, Brackett, Pfund: down to n = 3, 4, 5 (infrared).
= 1/λ = R(1/n_f² − 1/n_i²), R = 1.097 × 10⁷ m⁻¹
EG: Find the energy of the photon given out when the electron in a hydrogen atom jumps from n = 3 to n = 2.
=> E₃ = −13.6/9 = −1.51 eV; E₂ = −13.6/4 = −3.40 eV
=> Photon energy = −1.51 − (−3.40) = 1.89 eV (red light of the Balmer series)
## 5. De Broglie's explanation of Bohr's rule
An electron's wave must fit a whole number of wavelengths round its orbit: 2πr = nλ. With λ = h/mv this gives mvr = nh/2π — Bohr's second postulate.
MISTAKE: Saying kinetic energy grows as the electron moves to a higher orbit. In higher orbits KE becomes smaller and total energy becomes less negative (higher). KE = −E and PE = 2E.
TIP: Number of possible spectral lines when an electron falls from level n to the ground state = n(n − 1)/2.
CHECK: Why is the Balmer series visible but the Lyman series not? || Jumps to n = 2 release smaller energies (about 1.9–3.4 eV), which fall in the visible range; jumps to n = 1 release 10.2–13.6 eV, which is ultraviolet.
RECAP: Rutherford: tiny dense positive nucleus; r₀ = 2kZe²/K.
RECAP: Bohr: mvr = nh/2π; rₙ ∝ n²; Eₙ = −13.6/n² eV.
RECAP: Lyman → n = 1 (UV), Balmer → n = 2 (visible), Paschen → n = 3 (IR).
RECAP: de Broglie: 2πr = nλ explains quantised orbits.`,
/* 12 Nuclei */
`> The nucleus is tiny but holds huge energy. Here you learn what holds it together, why its mass is "missing", and how fission and fusion release energy.
## 1. Inside the nucleus
A nucleus has Z protons and N neutrons; the mass number A = Z + N. It is written as ᴬ_Z X.
- Isotopes: same Z, different A (e.g. ¹²C and ¹⁴C).
- Isobars: same A, different Z. Isotones: same N.
- Atomic mass unit: 1 u = 1/12 of the mass of a carbon-12 atom = 1.66 × 10⁻²⁷ kg.
## 2. Size and density
= Radius R = R₀A^(1/3), R₀ ≈ 1.2 fm (1 fm = 10⁻¹⁵ m)
Volume is proportional to A, so the density of nuclear matter (about 2.3 × 10¹⁷ kg/m³) is the same for all nuclei.
## 3. Mass–energy and mass defect
Einstein: mass is a form of energy, E = mc². 1 u of mass is equal to 931.5 MeV of energy.
The mass of a nucleus is always less than the total mass of its separate protons and neutrons. The difference is the mass defect:
= Δm = [Zm_p + (A − Z)m_n] − M(nucleus)
= Binding energy = Δm c² (energy needed to pull the nucleus completely apart)
EG: The mass defect of a helium-4 nucleus is 0.0304 u. Find its binding energy and the binding energy per nucleon.
=> BE = 0.0304 × 931.5 MeV ≈ 28.3 MeV
=> BE per nucleon = 28.3/4 ≈ 7.1 MeV
## 4. The binding energy curve
FIG: phy|29
- BE per nucleon rises quickly for light nuclei, is highest (about 8.8 MeV) near iron-56, then slowly falls for heavy nuclei.
- It is nearly constant (about 8 MeV) for A between 30 and 170 — the nuclear force acts only between close neighbours (it saturates).
## 5. Nuclear force
- It is the strongest force in nature, much stronger than the electric repulsion between protons.
- It is short-range: it acts only within a few femtometres.
- It is nearly the same between n–n, n–p and p–p (charge independent).
## 6. Fission and fusion
- Fission: a heavy nucleus such as uranium-235 absorbs a neutron and splits into two medium nuclei, releasing about 200 MeV and 2–3 neutrons. These neutrons can cause more fissions — a chain reaction. Nuclear reactors control it.
- Fusion: light nuclei join to make a heavier nucleus, e.g. hydrogen into helium in the Sun. It needs extremely high temperatures (millions of kelvin) so that nuclei can overcome their electric repulsion.
TIP: Both fission and fusion release energy because the products have higher binding energy per nucleon than the starting nuclei — use the curve to explain this.
MISTAKE: Saying energy is released because mass is "destroyed" without saying how. Say: the products have less total mass; the mass difference Δm appears as energy Δm c².
CHECK: Why is fusion difficult to achieve on Earth? || The nuclei repel strongly; they must be given huge kinetic energies (very high temperatures) and held together long enough, which is technically very hard.
RECAP: A = Z + N; R = R₀A^(1/3); nuclear density is the same for all nuclei.
RECAP: Δm = (Zm_p + Nm_n) − M; BE = Δm c²; 1 u = 931.5 MeV.
RECAP: BE/A peak ≈ 8.8 MeV at A ≈ 56.
RECAP: Nuclear force: strongest, short-range, charge independent; fission and fusion.`,
/* 13 Semiconductor Electronics */
`> Semiconductors such as silicon are the base of every phone and computer. This chapter explains how they conduct, how a p–n junction works, and how a diode turns AC into DC.
## 1. Conductors, semiconductors and insulators
Electrons in a solid have energy bands. The valence band (VB) is the highest filled band; the conduction band (CB) is above it. The energy gap Eg between them decides everything.
FIG: phy|30
- Conductors (metals): bands overlap, so electrons move freely.
- Semiconductors: small gap (Si 1.1 eV, Ge 0.7 eV); a few electrons can jump the gap at room temperature.
- Insulators: large gap (more than 3 eV); almost no electrons can jump.
## 2. Intrinsic semiconductors
Pure silicon or germanium. When an electron jumps to the CB, it leaves a vacancy called a hole, which acts like a positive charge. Number of free electrons = number of holes: nₑ = nₕ = nᵢ. Conductivity rises with temperature.
## 3. Extrinsic semiconductors (doping)
Adding a tiny amount of impurity changes conductivity enormously.
- n-type: add a pentavalent atom (P, As, Sb) — a donor. Electrons are the majority carriers, holes the minority.
- p-type: add a trivalent atom (B, Al, In) — an acceptor. Holes are the majority carriers.
= In both types: nₑ × nₕ = nᵢ²
MISTAKE: Saying an n-type semiconductor is negatively charged. It is electrically neutral; every extra electron is balanced by a positive donor ion.
## 4. The p–n junction
When p and n regions are joined, electrons diffuse from n to p and holes from p to n. This leaves a thin region near the junction with no free carriers — the depletion layer — and a built-in barrier potential (about 0.7 V for Si) that stops further diffusion.
## 5. Biasing the diode
FIG: phy|14
- Forward bias (p to +, n to −): the barrier gets lower and the depletion layer thinner; a large current (mA) flows after the knee voltage.
- Reverse bias (p to −, n to +): the barrier gets higher and the depletion layer wider; only a tiny current (μA) flows, due to minority carriers, until breakdown.
FIG: phy|31
TIP: When asked for the V–I graph, label both axes with units (mA for forward, μA for reverse), mark the knee voltage and the breakdown voltage.
## 6. The diode as a rectifier
A rectifier changes AC into DC because a diode conducts in one direction only.
- Half-wave rectifier: one diode; output only during half of each cycle. Output frequency = input frequency (50 Hz).
- Full-wave rectifier: two diodes with a centre-tap transformer; each conducts in alternate halves, so current flows through the load in the same direction all the time. Output frequency = 2 × input (100 Hz).
FIG: phy|15
A capacitor connected across the load (a filter) smooths the bumpy output into steady DC.
CHECK: Why is the output of a full-wave rectifier better than a half-wave rectifier? || It uses both halves of the AC cycle, so its average output is twice as large and its ripple is smaller and easier to filter.
RECAP: Bands: overlap (conductor), small Eg (semiconductor), large Eg (insulator).
RECAP: n-type: donors, electrons majority; p-type: acceptors, holes majority; nₑnₕ = nᵢ².
RECAP: Depletion layer and barrier potential; forward bias conducts, reverse bias blocks.
RECAP: Half-wave (50 Hz ripple) vs full-wave (100 Hz ripple) rectifier.`
];
