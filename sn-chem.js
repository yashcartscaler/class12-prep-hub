/* Simple notes: Class 12 CHEMISTRY — each chapter explained in easy words, with diagrams, worked examples, exam tips
   and common mistakes. Follows the current (rationalised) NCERT book. Same markup as sn-phy.js. */
window.SNX=window.SNX||{};
SNX.chem=[
/* 0 Solutions */
`> A solution is a uniform mixture. This chapter tells you how to measure "how much is dissolved", how vapour pressure changes, and four properties that depend only on the number of solute particles.
## 1. Types and concentration
A solution has a solvent (the larger part) and one or more solutes. Ways to express concentration:
- Mass percentage = (mass of solute/mass of solution) × 100
- Mole fraction x_A = n_A/(n_A + n_B); all mole fractions add up to 1
- Molarity M = moles of solute per litre of solution (changes with temperature, because volume changes)
- Molality m = moles of solute per kg of solvent (does not change with temperature)
- ppm = parts per million, used for very dilute solutions such as pollutants
TIP: For colligative property questions, always use molality (m), not molarity.
## 2. Solubility
- Solids in liquids: "like dissolves like" — polar solutes dissolve in polar solvents.
- Gases in liquids: solubility rises with pressure and falls with temperature.
= Henry's law: p = K_H × x (partial pressure of gas = K_H × its mole fraction in solution)
A larger K_H means a less soluble gas.
REAL: Soft drinks are bottled under high CO₂ pressure; when you open the bottle, pressure drops and bubbles come out. Deep-sea divers get "bends" when dissolved N₂ bubbles out of their blood as they rise quickly.
## 3. Vapour pressure and Raoult's law
Above any liquid some molecules escape into vapour; the pressure of this vapour (at equilibrium) is its vapour pressure.
= Raoult's law: p_A = p°_A × x_A (each volatile component)
= Total pressure p = p°_A x_A + p°_B x_B
FIG: chem|7
- Ideal solutions obey Raoult's law exactly: ΔmixH = 0 and ΔmixV = 0 (e.g. benzene + toluene).
- Positive deviation: A–B attractions weaker than A–A and B–B; vapour pressure higher than expected (ethanol + acetone).
- Negative deviation: A–B attractions stronger; vapour pressure lower (chloroform + acetone, which form hydrogen bonds).
- Azeotropes are mixtures that boil at a constant temperature and cannot be separated by distillation.
## 4. Colligative properties
These depend only on the number of solute particles, not on what they are. Use them to find molar masses.
- Relative lowering of vapour pressure: (p° − p)/p° = x_solute
- Elevation of boiling point: ΔTb = Kb × m
- Depression of freezing point: ΔTf = Kf × m
- Osmotic pressure: π = CRT
FIG: chem|5
FIG: chem|6
REAL: Salt is spread on icy roads because it lowers the freezing point of water. A raisin swells in water because water enters it by osmosis.
EG: 1.8 g of glucose (M = 180 g/mol) is dissolved in 100 g of water. Find ΔTb. (Kb = 0.52 K kg/mol)
=> moles = 1.8/180 = 0.01; molality = 0.01/0.1 kg = 0.1 mol/kg
=> ΔTb = 0.52 × 0.1 = 0.052 K, so water boils at 373.152 K
= Molar mass from ΔTb: M₂ = (Kb × w₂ × 1000)/(ΔTb × w₁)
## 5. Isotonic, hypertonic, hypotonic
Isotonic solutions have the same osmotic pressure. A cell in a hypertonic solution (more concentrated) loses water and shrinks; in a hypotonic solution it gains water and swells. Normal saline (0.9% NaCl) is isotonic with blood.
## 6. Reverse osmosis
If a pressure greater than π is applied on the solution side, solvent flows out of the solution through the membrane. This is used to make drinking water from sea water.
## 7. Abnormal molar masses and van 't Hoff factor
Electrolytes split into ions, so they give more particles than expected; molecules like acetic acid in benzene pair up (associate) and give fewer.
= i = (observed colligative property)/(calculated value) = (normal molar mass)/(observed molar mass)
= With i: ΔTb = iKbm, ΔTf = iKfm, π = iCRT
- NaCl: i ≈ 2; K₂SO₄: i ≈ 3; acetic acid in benzene (dimer): i ≈ 0.5.
MISTAKE: Using i = 1 for salts like NaCl or CaCl₂. For complete dissociation, i = number of ions formed (2 and 3).
CHECK: Which has the higher boiling point: 0.1 m glucose or 0.1 m NaCl? || 0.1 m NaCl, because it gives about 0.2 m of particles (i ≈ 2) while glucose gives 0.1 m.
RECAP: Molality does not change with temperature; molarity does.
RECAP: Henry's law p = K_H x; Raoult's law p_A = p°_A x_A.
RECAP: Colligative: Δp/p° = x₂, ΔTb = Kb m, ΔTf = Kf m, π = CRT.
RECAP: van 't Hoff factor i corrects for dissociation (i > 1) or association (i < 1).`,
/* 1 Electrochemistry */
`> Electrochemistry links chemical reactions and electricity: cells make electricity from reactions, and electrolysis uses electricity to drive reactions.
## 1. Galvanic (electrochemical) cells
A redox reaction is split into two half-cells. Oxidation happens at the anode (negative), reduction at the cathode (positive). Electrons flow through the outer wire from anode to cathode; a salt bridge completes the circuit and keeps the solutions neutral.
FIG: chem|0
= Daniell cell: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), E°cell = 1.10 V
= Cell notation: Zn | Zn²⁺(aq) || Cu²⁺(aq) | Cu
TIP: Remember "An Ox, Red Cat": ANode → OXidation, REDuction → CAThode.
## 2. Electrode potential and the SHE
The standard hydrogen electrode (SHE) is given E° = 0 V by agreement. Other electrodes are measured against it.
FIG: chem|1
= E°cell = E°cathode − E°anode (both as reduction potentials)
- More negative E° → stronger reducing agent (e.g. Li, Zn).
- More positive E° → stronger oxidising agent (e.g. F₂).
## 3. Nernst equation
Cell potential depends on concentrations.
= E = E° − (0.059/n) log Q at 298 K
For an electrode Mⁿ⁺ + ne⁻ → M: E = E° − (0.059/n) log(1/[Mⁿ⁺]).
At equilibrium E = 0, which gives:
= E°cell = (0.059/n) log Kc, and ΔG° = −nFE°cell
A positive E°cell means a negative ΔG°: the reaction happens on its own. F = 96500 C/mol.
EG: Find E°cell and ΔG° for the Daniell cell. (E°Zn²⁺/Zn = −0.76 V, E°Cu²⁺/Cu = +0.34 V)
=> E°cell = 0.34 − (−0.76) = 1.10 V
=> ΔG° = −nFE° = −2 × 96500 × 1.10 = −212300 J ≈ −212.3 kJ/mol (spontaneous)
## 4. Conductance of solutions
- Resistance R = ρl/A; conductance G = 1/R (siemens, S).
- Conductivity κ = 1/ρ, the conductance of 1 cm³ of solution. Cell constant G* = l/A, so κ = G* /R.
- Molar conductivity Λm = κ × 1000/C (S cm² mol⁻¹), the conducting power of all ions from one mole.
On dilution, κ falls (fewer ions per cm³) but Λm rises (ions move more freely and weak electrolytes ionise more).
FIG: chem|8
## 5. Kohlrausch's law
= Λ°m = ν₊λ°₊ + ν₋λ°₋ (each ion adds its own share at infinite dilution)
Uses: find Λ°m of weak electrolytes (which cannot be found from the graph), and the degree of dissociation α = Λm/Λ°m, and Ka = Cα²/(1 − α).
MISTAKE: Saying conductivity increases on dilution. Conductivity (κ) decreases; molar conductivity (Λm) increases.
## 6. Electrolysis
Electricity forces a non-spontaneous reaction. Faraday's first law: mass deposited w = ZIt (Z = electrochemical equivalent). One faraday (96500 C) is the charge of one mole of electrons.
- Molten NaCl: Na at the cathode, Cl₂ at the anode.
- Aqueous NaCl: H₂ at the cathode (water is reduced more easily than Na⁺), Cl₂ at the anode.
## 7. Batteries, fuel cells, corrosion
- Primary cells cannot be recharged (dry cell, mercury cell). Secondary cells can be (lead storage battery, nickel–cadmium cell).
- Fuel cells turn the energy of burning a fuel directly into electricity.
FIG: chem|9
- Corrosion (rusting of iron) is an electrochemical process: iron is oxidised where it acts as an anode, and oxygen is reduced at a cathode area. It is prevented by painting, galvanising (zinc coating) or using a more reactive metal as a sacrificial electrode.
CHECK: Why does a mercury cell give a steady voltage for its whole life? || Its overall reaction, Zn(Hg) + HgO → ZnO + Hg, involves no ions in solution whose concentration changes, so its potential stays at about 1.35 V.
RECAP: Anode: oxidation (−); cathode: reduction (+); E°cell = E°c − E°a.
RECAP: Nernst: E = E° − (0.059/n) log Q; ΔG° = −nFE°; E° = (0.059/n) log K.
RECAP: κ falls, Λm rises on dilution; Kohlrausch: Λ°m = sum of ionic λ°.
RECAP: Faraday: 96500 C per mole of electrons; fuel cells; corrosion is electrochemical.`,
/* 2 Chemical Kinetics */
`> Kinetics is about speed: how fast a reaction goes, what decides the speed, and how temperature and catalysts change it.
## 1. Rate of reaction
Rate is the change in concentration per unit time. For R → P:
= Rate = −Δ[R]/Δt = +Δ[P]/Δt (unit: mol L⁻¹ s⁻¹)
For aA + bB → cC, divide by the coefficients: rate = −(1/a)Δ[A]/Δt = (1/c)Δ[C]/Δt. The instantaneous rate is the slope of the concentration–time graph at a point.
## 2. Rate law, order and molecularity
= Rate = k[A]^x[B]^y
- Order = x + y. It is found by experiment and can be 0, a fraction or a whole number.
- Molecularity = number of molecules colliding in one elementary step: 1, 2 or rarely 3. It is always a whole number.
- For a complex reaction, the slowest step decides the rate (rate-determining step).
- Units of k: zero order mol L⁻¹ s⁻¹; first order s⁻¹; second order L mol⁻¹ s⁻¹.
MISTAKE: Writing the order from the coefficients of the balanced equation. Order comes only from experiments.
## 3. Integrated rate equations
FIG: chem|10
= Zero order: [R] = [R]₀ − kt; t½ = [R]₀ ÷ 2k
= First order: k = (2.303/t) log([R]₀/[R]); t½ = 0.693/k
The half-life of a first-order reaction does not depend on the starting concentration. Pseudo first-order reactions look first order because one reactant is in large excess (e.g. hydrolysis of an ester in lots of water).
EG: A first-order reaction is 75% complete in 60 minutes. Find its half-life.
=> 75% complete means [R] = [R]₀/4. k = (2.303/60) log 4 = (2.303/60) × 0.602 = 0.0231 min⁻¹
=> t½ = 0.693/0.0231 = 30 min. (Shortcut: 75% = two half-lives, so t½ = 60/2 = 30 min.)
TIP: In first order, 50% takes one half-life, 75% takes two and 87.5% takes three. Look for this shortcut first.
## 4. Temperature and the Arrhenius equation
Most reactions go about twice as fast for every 10 K rise in temperature near room temperature.
= k = A e^(−Ea/RT)
= log(k₂/k₁) = (Ea/2.303R)(1/T₁ − 1/T₂)
Ea (activation energy) is the extra energy molecules need to reach the activated complex. Only collisions with at least this energy (and the right orientation) succeed.
FIG: chem|2
FIG: chem|11
## 5. Catalysts
A catalyst gives the reaction a different path with a lower activation energy, so it speeds up both forward and backward reactions equally. It does not change ΔG, ΔH or the equilibrium constant, and is not used up.
## 6. Collision theory
Rate = Z_AB × e^(−Ea/RT) × P, where Z_AB is the collision frequency and P (the steric factor) accounts for the need for proper orientation.
REAL: Food is kept in a fridge because lower temperature slows down the reactions that spoil it.
CHECK: Does a catalyst change the enthalpy of a reaction? || No. It only lowers the activation energy; the energies of reactants and products stay the same.
RECAP: Rate = k[A]^x[B]^y; order from experiment, molecularity from the mechanism.
RECAP: Zero order: t½ = [R]₀ ÷ 2k; first order: t½ = 0.693/k.
RECAP: k = A e^(−Ea/RT); ln k vs 1/T slope = −Ea/R.
RECAP: Catalyst lowers Ea; does not change ΔH or K.`,
/* 3 d- and f-Block Elements */
`> Transition metals (d-block) are the metals of daily life — iron, copper, zinc. This chapter explains their special properties and the lanthanoids and actinoids (f-block).
## 1. Position and electronic configuration
The d-block lies between groups 3 and 12. General configuration: (n − 1)d¹⁻¹⁰ ns¹⁻². A transition element has a partly filled d subshell in the atom or in a common ion.
- Exceptions: Cr = [Ar]3d⁵4s¹ and Cu = [Ar]3d¹⁰4s¹ (half-filled and fully filled d subshells are extra stable).
- Zn, Cd and Hg (d¹⁰ in atom and ions) are not regarded as transition elements.
## 2. General properties
- They are hard metals with high melting points (strong metallic bonding using d electrons as well).
- Atomic radii fall across a series and then level off; 4d and 5d elements have almost the same size because of the lanthanoid contraction.
FIG: chem|12
- Ionisation enthalpy rises slowly across a series.
## 3. Variable oxidation states
Because the (n − 1)d and ns electrons have similar energies, transition metals show many oxidation states. Manganese shows +2 to +7. The highest states appear in oxides and fluorides (e.g. Mn₂O₇, MnO₄⁻) because oxygen and fluorine are very electronegative.
TIP: E° values explain stability: Mn³⁺ is unstable (it gains an electron to become d⁵ Mn²⁺), while Fe³⁺ (d⁵) is more stable than Fe²⁺.
## 4. Colour and magnetic behaviour
- Colour: in a compound, the d orbitals split into groups of different energy. An electron absorbs visible light to jump between them (d–d transition) and we see the remaining colour. Ions with d⁰ (Sc³⁺, Ti⁴⁺) or d¹⁰ (Zn²⁺, Cu⁺) are colourless.
- Magnetism: unpaired electrons make an ion paramagnetic.
= Magnetic moment μ = √(n(n + 2)) BM, n = number of unpaired electrons
EG: Find the magnetic moment of Fe²⁺ (Z = 26).
=> Fe²⁺ = [Ar]3d⁶: four unpaired electrons (n = 4)
=> μ = √(4 × 6) = √24 ≈ 4.9 BM
## 5. Catalysts, interstitial compounds and alloys
- Many act as catalysts (V₂O₅ in the contact process, Fe in the Haber process, Ni in hydrogenation) because they show variable oxidation states and provide surfaces for reactants.
- Interstitial compounds: small atoms (H, C, N) fit in the gaps of the metal lattice; they are hard and have high melting points (e.g. steel).
- Alloys form easily because the metal atoms have similar sizes (brass = Cu + Zn).
## 6. Lanthanoids (4f series, Ce to Lu)
- Common oxidation state +3; some show +2 or +4 (Ce⁴⁺, Eu²⁺) to reach f⁰, f⁷ or f¹⁴.
- Lanthanoid contraction: a steady decrease in atomic and ionic size from La to Lu, because 4f electrons shield the outer electrons poorly. Results: Zr and Hf are almost the same size and hard to separate, and the basicity of hydroxides decreases from La(OH)₃ to Lu(OH)₃.
## 7. Actinoids (5f series, Th to Lr)
They are radioactive. They show more oxidation states than lanthanoids (up to +7), because 5f, 6d and 7s levels have similar energies. The actinoid contraction is larger than the lanthanoid contraction.
MISTAKE: Saying Zn²⁺ compounds are coloured. Zn²⁺ is 3d¹⁰, so no d–d transition is possible; its compounds are white.
CHECK: Why is Cu²⁺ coloured but Cu⁺ colourless? || Cu²⁺ is 3d⁹ with an unpaired electron, so d–d transitions occur; Cu⁺ is 3d¹⁰, so none can.
RECAP: Configuration (n − 1)d¹⁻¹⁰ns¹⁻²; Cr and Cu are exceptions.
RECAP: Variable oxidation states, colour (d–d), paramagnetism μ = √(n(n + 2)) BM.
RECAP: Catalysts, interstitial compounds, alloys.
RECAP: Lanthanoid contraction: 4d ≈ 5d sizes; actinoids show more oxidation states.`,
/* 4 Coordination Compounds */
`> In a coordination compound, a central metal holds a group of molecules or ions (ligands) by coordinate bonds. Haemoglobin, chlorophyll and vitamin B₁₂ are all coordination compounds.
## 1. Werner's theory and key terms
Werner said metals have two kinds of valency: primary (ionisable, the oxidation state) and secondary (non-ionisable, the coordination number). In [Co(NH₃)₆]Cl₃, Co has primary valency 3 (three Cl⁻ outside) and secondary valency 6.
- Ligand: an ion or molecule that donates a lone pair to the metal. Monodentate (Cl⁻, NH₃), bidentate (en, ox²⁻), polydentate (EDTA⁴⁻, hexadentate).
- Chelate: a ring formed when a ligand binds through two or more atoms; chelates are extra stable.
- Ambidentate ligand: can bind through either of two atoms (NO₂⁻ via N or O; SCN⁻ via S or N).
- Coordination number: number of donor atoms attached to the metal.
- Coordination entity: the metal with its ligands, written in square brackets.
## 2. Naming (IUPAC)
- Name the cation first, then the anion.
- Inside the bracket: ligands in alphabetical order, then the metal, then its oxidation state in Roman numerals.
- Anionic ligands end in -o (chlorido, cyanido); water is aqua, NH₃ is ammine, CO is carbonyl.
- If the complex is an anion, the metal name ends in -ate (ferrate, cuprate).
EG: Name [Co(NH₃)₄Cl₂]Cl.
=> Ligands: ammine (×4 → tetraammine) and chlorido (×2 → dichlorido); alphabetical: ammine before chlorido
=> Oxidation state of Co: x + 0 − 2 = +1 ⇒ x = +3 → tetraamminedichloridocobalt(III) chloride
## 3. Isomerism
- Structural: ionisation ([Co(NH₃)₅SO₄]Br and [Co(NH₃)₅Br]SO₄), linkage (–NO₂ vs –ONO), coordination, solvate (hydrate).
- Geometrical (cis–trans): in square planar MA₂B₂ and octahedral MA₄B₂ complexes.
FIG: chem|4
- Optical: mirror images that cannot be superimposed, e.g. [Co(en)₃]³⁺ and cis-[PtCl₂(en)₂]²⁺.
## 4. Valence bond theory (VBT)
The metal uses hybrid orbitals to accept lone pairs: d²sp³ or sp³d² → octahedral; dsp² → square planar; sp³ → tetrahedral.
- [Co(NH₃)₆]³⁺: d²sp³ (inner orbital), all electrons paired, diamagnetic.
- [CoF₆]³⁻: sp³d² (outer orbital), four unpaired electrons, paramagnetic.
VBT cannot explain colour and does not distinguish strong and weak ligands well.
## 5. Crystal field theory (CFT)
Ligands are treated as point charges that push the d orbitals to different energies.
FIG: chem|3
- Octahedral: t₂g (lower, 3 orbitals) and e_g (upper, 2 orbitals), gap Δo.
- If Δo > pairing energy P (strong-field ligand), electrons pair up in t₂g → low spin. If Δo < P (weak field), they spread out → high spin.
FIG: chem|13
= Spectrochemical series (weak → strong): I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CN⁻ < CO
- Colour comes from d–d transitions: the complex absorbs some visible light and shows the complementary colour. [Ti(H₂O)₆]³⁺ is violet.
## 6. Importance
Haemoglobin (Fe), chlorophyll (Mg) and vitamin B₁₂ (Co) are complexes. EDTA is used to treat lead poisoning and to measure water hardness. Cis-platin is an anti-cancer drug.
MISTAKE: Forgetting that the coordination number counts donor atoms, not ligands. In [Co(en)₃]³⁺ there are 3 ligands but the coordination number is 6.
CHECK: Why is [Ni(CN)₄]²⁻ diamagnetic but [NiCl₄]²⁻ paramagnetic? || CN⁻ is a strong ligand: Ni²⁺ (d⁸) pairs its electrons and uses dsp² (square planar). Cl⁻ is weak: sp³ (tetrahedral) with two unpaired electrons.
RECAP: Primary valency = oxidation state; secondary valency = coordination number.
RECAP: Naming: ligands alphabetically, metal, oxidation state; -ate for anionic complexes.
RECAP: Isomerism: structural + stereo (geometrical, optical).
RECAP: CFT: Δo vs P decides low spin or high spin; spectrochemical series.`,
/* 5 Haloalkanes and Haloarenes */
`> When a hydrogen in a hydrocarbon is replaced by a halogen, we get haloalkanes (alkyl halides) and haloarenes (aryl halides). The C–X bond is polar, and that explains most of their reactions.
## 1. Classification and naming
- Haloalkanes: 1°, 2° or 3° depending on how many carbons are attached to the C carrying X.
- Allylic halide: X on the carbon next to a C=C. Benzylic halide: X on a carbon attached to a benzene ring.
- Haloarenes: X directly on the benzene ring (chlorobenzene).
## 2. Preparation
- From alcohols: R–OH + HCl (with ZnCl₂), or with PCl₅, PCl₃ or SOCl₂ (SOCl₂ is best: the by-products SO₂ and HCl are gases).
- From alkenes: adding HX (Markovnikov's rule: H goes to the carbon that already has more H).
- Halogen exchange: Finkelstein (R–Cl + NaI in acetone → R–I) and Swarts (R–Br + AgF → R–F).
- Haloarenes: electrophilic substitution of benzene with Cl₂/FeCl₃, or the Sandmeyer reaction from diazonium salts.
## 3. Physical properties
Boiling points rise with the size of the halogen (R–I > R–Br > R–Cl > R–F) and fall with branching. They are only slightly soluble in water because they cannot form hydrogen bonds with it.
## 4. Nucleophilic substitution
A nucleophile (OH⁻, CN⁻, NH₃…) replaces the halogen.
- SN2: one step; the nucleophile attacks from the back as the halide leaves; rate = k[RX][Nu⁻]; the configuration is inverted. Fastest for CH₃X and 1° halides.
FIG: chem|14
- SN1: two steps; the C–X bond breaks first to give a carbocation (slow step), then the nucleophile attacks; rate = k[RX]. Fastest for 3° halides (most stable carbocation). With a chiral substrate it gives a racemic mixture.
TIP: Order of reactivity — SN2: CH₃X > 1° > 2° > 3°; SN1: 3° > 2° > 1° > CH₃X. For the same alkyl group, R–I > R–Br > R–Cl > R–F (weakest C–X bond breaks easiest).
## 5. Optical activity
A carbon attached to four different groups is chiral (asymmetric). A chiral molecule rotates plane-polarised light: dextrorotatory (+) or laevorotatory (−). Equal amounts of the two enantiomers give a racemic mixture, which is optically inactive.
## 6. Elimination and reactions with metals
- With alcoholic KOH, haloalkanes lose HX to give alkenes. Saytzeff's rule: the more substituted alkene (fewer H on the double-bond carbons) is the main product.
- With Mg in dry ether they form Grignard reagents (R–MgX), very useful in making alcohols. Wurtz reaction: 2RX + 2Na (dry ether) → R–R.
## 7. Haloarenes are less reactive
Haloarenes resist nucleophilic substitution because the C–X bond gets partial double-bond character (resonance with the ring), the carbon is sp² (bond is stronger and shorter), and a phenyl cation is unstable. Electron-withdrawing groups (–NO₂) at ortho/para positions make substitution easier. In electrophilic substitution the halogen is ortho/para directing but slightly deactivating.
## 8. Polyhalogen compounds
CHCl₃ (chloroform) was once an anaesthetic; it slowly forms poisonous phosgene in air, so it is stored in dark bottles filled to the top. CCl₄ and freons (CFCs) damage the ozone layer; DDT is an insecticide that builds up in food chains.
MISTAKE: Saying aqueous KOH gives alkenes. Aqueous KOH mainly gives alcohols (substitution); alcoholic KOH gives alkenes (elimination).
CHECK: Why does 2-bromobutane react with NaOH by SN1 to give an optically inactive product? || The flat carbocation can be attacked equally from both sides, giving equal amounts of both enantiomers (racemic mixture).
RECAP: SN2: one step, inversion, CH₃X fastest; SN1: carbocation, racemisation, 3° fastest.
RECAP: Alcoholic KOH → elimination (Saytzeff); aqueous KOH → substitution.
RECAP: Haloarenes resist SN (resonance, sp² C); o/p directing.
RECAP: Grignard RMgX, Wurtz, Finkelstein, Swarts; CHCl₃ and CFC uses and dangers.`,
/* 6 Alcohols, Phenols and Ethers */
`> All three contain oxygen: alcohols have –OH on an sp³ carbon, phenols have –OH on a benzene ring, and ethers have R–O–R′. Hydrogen bonding and the acidity of phenol are the key ideas.
## 1. Structure
In alcohols the C–O–H angle is about 108.9°. In phenol the C–O bond is shorter than in methanol, because of partial double-bond character from resonance with the ring. In ethers the C–O–C angle (about 111.7°) is larger than tetrahedral, because of repulsion between the bulky groups.
## 2. Preparation
- Alcohols: hydration of alkenes (acid-catalysed, Markovnikov), hydroboration–oxidation (anti-Markovnikov), reduction of aldehydes, ketones and acids (LiAlH₄, NaBH₄, H₂/Pd), and from Grignard reagents with carbonyl compounds.
- Grignard rule: HCHO → 1° alcohol; other aldehydes → 2°; ketones → 3°.
- Phenol: from chlorobenzene (Dow's process), from benzene sulphonic acid, from diazonium salts, or from cumene (also gives acetone).
## 3. Physical properties
FIG: chem|15
Alcohols and phenols boil much higher than hydrocarbons or ethers of similar mass, because of hydrogen bonding. Lower alcohols are soluble in water for the same reason.
## 4. Acidity
- Alcohols are very weak acids (react with Na to give H₂). Acidity: 1° > 2° > 3° (alkyl groups push electrons towards O).
- Phenol is more acidic than alcohols: the phenoxide ion is stabilised by resonance (its negative charge spreads into the ring).
- Electron-withdrawing groups (–NO₂) increase phenol's acidity, especially at ortho/para positions; electron-donating groups (–CH₃) decrease it.
TIP: Order to remember: picric acid (2,4,6-trinitrophenol) > p-nitrophenol > phenol > p-cresol > ethanol.
## 5. Reactions of alcohols
- With acids: esterification (alcohol + carboxylic acid ⇌ ester + water, with conc. H₂SO₄).
- With HX: Lucas test (conc. HCl + ZnCl₂): 3° alcohols turn cloudy at once, 2° in about 5 minutes, 1° not at room temperature.
- Dehydration with conc. H₂SO₄ at 443 K gives alkenes; ease: 3° > 2° > 1°.
- Oxidation: 1° → aldehyde (with PCC) → acid; 2° → ketone; 3° resist oxidation. Hot Cu at 573 K dehydrogenates 1° to aldehydes and 2° to ketones, while 3° alcohols are dehydrated to alkenes.
## 6. Reactions of phenol
- The –OH group activates the ring and directs incoming groups to ortho and para positions.
- Bromine water gives a white precipitate of 2,4,6-tribromophenol at once.
- Dilute HNO₃ gives o- and p-nitrophenol (separated by steam distillation: the ortho isomer is steam-volatile because of intramolecular hydrogen bonding).
- Kolbe's reaction: sodium phenoxide + CO₂ → salicylic acid. Reimer–Tiemann: phenol + CHCl₃ + NaOH → salicylaldehyde.
## 7. Ethers
- Made by dehydration of alcohols (at 413 K, best for simple symmetrical ethers) or by Williamson synthesis: R–X + R′–ONa → R–O–R′ (use a 1° alkyl halide; 3° halides give alkenes instead).
- Cleavage by HI: with a methyl alkyl ether, the halide goes to the methyl group (CH₃I) by SN2; with a tertiary alkyl group, the halide goes to the tertiary carbon (SN1). Anisole + HI gives phenol and CH₃I.
REAL: Ethanol is used in sanitisers and as a fuel additive; methanol is poisonous and can cause blindness even in small amounts.
MISTAKE: In Williamson synthesis, choosing a tertiary alkyl halide. It gives an alkene by elimination; use the alkoxide of the tertiary group and a primary halide instead.
CHECK: Why is o-nitrophenol more volatile than p-nitrophenol? || o-Nitrophenol forms an intramolecular hydrogen bond (within one molecule), while p-nitrophenol forms intermolecular hydrogen bonds that hold molecules together.
RECAP: H-bonding → high boiling points and water solubility.
RECAP: Phenol is more acidic than alcohols (resonance-stabilised phenoxide); –NO₂ increases acidity.
RECAP: Lucas test 3° > 2° > 1°; oxidation 1° → aldehyde → acid, 2° → ketone.
RECAP: Phenol: o/p substitution, tribromophenol, Kolbe, Reimer–Tiemann; ethers: Williamson, HI cleavage.`,
/* 7 Aldehydes, Ketones and Carboxylic Acids */
`> These compounds contain the carbonyl group C=O. Aldehydes and ketones mostly undergo nucleophilic addition; carboxylic acids are the most acidic organic compounds you study.
## 1. The carbonyl group
FIG: chem|16
The carbonyl carbon is sp², flat, with angles near 120°. The C=O bond is polar (C δ+, O δ−), so nucleophiles attack the carbon.
## 2. Preparation
- Aldehydes: oxidation of 1° alcohols (PCC), Rosenmund reduction (acid chloride + H₂/Pd–BaSO₄), Stephen reaction (nitrile + SnCl₂/HCl, then water), Etard reaction (toluene + CrO₂Cl₂ → benzaldehyde).
- Ketones: oxidation of 2° alcohols, from acid chlorides with dialkylcadmium, from nitriles with Grignard reagents, Friedel–Crafts acylation (benzene + RCOCl/AlCl₃).
- Carboxylic acids: oxidation of 1° alcohols and aldehydes, hydrolysis of nitriles, Grignard reagent + CO₂ (dry ice), oxidation of alkylbenzenes with KMnO₄ (whole side chain → –COOH).
## 3. Nucleophilic addition
Aldehydes are more reactive than ketones: they have less crowding around the carbon and fewer electron-pushing alkyl groups.
- HCN → cyanohydrins; NaHSO₃ → bisulphite addition products (used to separate them).
- Alcohols → hemiacetals and acetals (aldehydes) or ketals (ketones).
- Ammonia derivatives (H₂N–Z) → C=N–Z: hydroxylamine → oxime, hydrazine → hydrazone, 2,4-DNP → orange-red 2,4-dinitrophenylhydrazone (test for C=O).
## 4. Reduction and oxidation
- Clemmensen (Zn–Hg/conc. HCl) and Wolff–Kishner (NH₂NH₂, then KOH/glycol) reduce C=O to CH₂.
- Aldehydes are easily oxidised; ketones are not. Tests that tell them apart: Tollens' reagent gives a silver mirror; Fehling's solution gives a red-brown precipitate of Cu₂O (aromatic aldehydes do not respond to Fehling's).
## 5. Reactions due to α-hydrogen
- Aldol condensation: aldehydes/ketones with α-H, in dilute NaOH, give β-hydroxy aldehydes/ketones, which lose water on heating to form α,β-unsaturated compounds.
- Cannizzaro reaction: aldehydes with no α-H (HCHO, C₆H₅CHO) in concentrated alkali — one molecule is oxidised to the acid salt and another reduced to the alcohol.
- Haloform reaction: methyl ketones (CH₃CO–) with NaOX give haloform; with I₂/NaOH a yellow precipitate of iodoform (CHI₃) forms.
TIP: Iodoform test is positive for CH₃CO– groups and for alcohols with CH₃CH(OH)– (they are first oxidised): ethanol and acetaldehyde give it, methanol does not.
## 6. Carboxylic acids
They form strong hydrogen-bonded dimers, so they boil higher than alcohols of similar mass.
- Acidity: the carboxylate ion is stabilised by two equal resonance structures. Electron-withdrawing groups increase acidity (FCH₂COOH > ClCH₂COOH > CH₃COOH); electron-donating groups decrease it.
- They react with NaHCO₃ releasing CO₂ (brisk effervescence) — phenols do not, which tells them apart.
- Reactions: with PCl₅ or SOCl₂ → acid chlorides; with alcohols → esters; with NH₃ → amides; decarboxylation (soda lime) → alkane with one less carbon; HVZ reaction (X₂/red P) → α-halo acids.
EG: Arrange in increasing acidity: CH₃COOH, ClCH₂COOH, Cl₂CHCOOH, HCOOH.
=> More electron-withdrawing Cl atoms → more acidic; HCOOH is more acidic than CH₃COOH (no electron-pushing CH₃)
=> CH₃COOH < HCOOH < ClCH₂COOH < Cl₂CHCOOH
MISTAKE: Saying all aldehydes give Fehling's test. Benzaldehyde (aromatic) does not, though it gives Tollens' test.
CHECK: Which gives a positive iodoform test: propanal or propanone? || Propanone (CH₃COCH₃) — it has the CH₃CO– group; propanal does not.
RECAP: C=O is polar; nucleophilic addition; aldehydes more reactive than ketones.
RECAP: Tollens' (silver mirror) and Fehling's (red ppt) distinguish aldehydes from ketones.
RECAP: Aldol (α-H present), Cannizzaro (no α-H), iodoform (CH₃CO–).
RECAP: Acids: resonance-stabilised carboxylate; EWG increase acidity; NaHCO₃ test.`,
/* 8 Amines */
`> Amines are organic relatives of ammonia: one or more H atoms of NH₃ are replaced by alkyl or aryl groups. Their lone pair on nitrogen makes them bases.
## 1. Structure and classification
- 1° amine: R–NH₂; 2°: R₂NH; 3°: R₃N.
- Nitrogen is sp³ with one lone pair, so the molecule is pyramidal (C–N–C angle about 108° in trimethylamine).
FIG: chem|17
## 2. Preparation
- Reduction of nitro compounds (Fe/HCl or H₂/Pd) — common way to make aniline.
- Ammonolysis of alkyl halides (gives a mixture of 1°, 2°, 3° amines and quaternary salts).
- Reduction of nitriles (LiAlH₄) and amides (LiAlH₄).
- Gabriel phthalimide synthesis: gives pure 1° aliphatic amines (not aromatic amines).
- Hoffmann bromamide degradation: amide + Br₂ + NaOH → amine with one carbon fewer.
## 3. Physical properties
1° and 2° amines form hydrogen bonds (N–H···N), so they boil higher than alkanes, but lower than alcohols (N is less electronegative than O). 3° amines have no N–H, so they boil lowest among isomers.
## 4. Basic character
The lone pair accepts a proton. Larger Kb (smaller pKb) means a stronger base.
- Aliphatic amines are stronger bases than ammonia (alkyl groups push electrons to N).
- In water (methyl series): (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ — a balance of electron push, hydrogen bonding with water (solvation) and crowding.
- Aromatic amines (aniline) are much weaker bases: the lone pair is spread into the benzene ring by resonance.
TIP: Electron-donating groups on the ring (–CH₃, –OCH₃) make aniline more basic; electron-withdrawing ones (–NO₂) make it less basic.
## 5. Chemical reactions
- Acylation: with acid chlorides or anhydrides → amides (used to protect –NH₂ in aniline).
- Carbylamine test: 1° amines (aliphatic and aromatic) + CHCl₃ + alcoholic KOH → isocyanide with a very bad smell. 2° and 3° amines do not respond.
- Hinsberg's reagent (benzenesulphonyl chloride) separates 1°, 2° and 3° amines: the product from a 1° amine dissolves in alkali, from a 2° amine it does not, and a 3° amine does not react.
- Aniline with bromine water gives a white precipitate of 2,4,6-tribromoaniline at once. To get only the para product, first acetylate aniline (to reduce the –NH₂ group's activating power).
- Nitration of aniline gives a lot of meta product, because in acid –NH₂ becomes –NH₃⁺, which is meta directing.
- Aniline does not undergo Friedel–Crafts reactions (it forms a salt with AlCl₃).
## 6. Diazonium salts
Aniline + NaNO₂ + HCl at 273–278 K → benzenediazonium chloride, C₆H₅N₂⁺Cl⁻ (stable only when cold).
- Replacement reactions: Sandmeyer (CuCl/CuBr/CuCN → Cl, Br, CN), with KI → iodobenzene, with water → phenol, with H₃PO₂ → benzene.
- Coupling: with phenol or aniline → brightly coloured azo dyes (–N=N–), e.g. p-hydroxyazobenzene (orange).
EG: Convert aniline into chlorobenzene.
=> Step 1: aniline + NaNO₂/HCl at 0–5 °C → benzenediazonium chloride
=> Step 2: add CuCl/HCl (Sandmeyer) → chlorobenzene + N₂
MISTAKE: Using the Gabriel synthesis to make aniline. It does not work for aromatic amines, because aryl halides do not undergo nucleophilic substitution with the phthalimide anion.
CHECK: Why is aniline a weaker base than methylamine? || In aniline the lone pair on N is delocalised into the benzene ring, so it is less available to accept a proton; in methylamine the CH₃ group pushes electrons towards N.
RECAP: Amines are bases; aliphatic > NH₃ > aromatic.
RECAP: Carbylamine test → 1° amines only; Hinsberg separates 1°, 2°, 3°.
RECAP: –NH₂ is o/p directing and strongly activating; acetylate to control it.
RECAP: Diazonium salts at 0–5 °C; Sandmeyer replacements; azo coupling gives dyes.`,
/* 9 Biomolecules */
`> Biomolecules are the chemicals of life: carbohydrates for energy, proteins for structure and enzymes, nucleic acids for heredity, and vitamins for health.
## 1. Carbohydrates
Carbohydrates are polyhydroxy aldehydes or ketones, or compounds that give them on hydrolysis.
- Monosaccharides cannot be hydrolysed further: glucose (an aldohexose), fructose (a ketohexose).
- Oligosaccharides give 2–10 monosaccharides: sucrose, maltose, lactose (disaccharides).
- Polysaccharides give many: starch, cellulose, glycogen.
- Reducing sugars (free aldehyde or ketone group) reduce Tollens' and Fehling's reagents: all monosaccharides, maltose, lactose. Sucrose is non-reducing.
## 2. Glucose
Open-chain structure: a six-carbon chain with –CHO at C1 and –OH groups on the other carbons. Evidence: it forms an oxime (C=O present), gives a penta-acetate (five –OH groups), and gives n-hexane with HI (straight chain).
Some facts the open chain cannot explain (no reaction with NaHSO₃ or Schiff's reagent, two forms α and β) are explained by the ring structure.
FIG: chem|18
- α and β glucose differ only at C1 (anomers). The ring with five C and one O is called a pyranose.
- D and L show the position of –OH on the lowest chiral carbon, compared with glyceraldehyde; they do not tell the direction of rotation of light.
## 3. Important di- and polysaccharides
- Sucrose = α-D-glucose + β-D-fructose (joined through C1 of glucose and C2 of fructose, so it is non-reducing). Hydrolysis gives invert sugar.
- Maltose = 2 α-D-glucose; lactose (milk sugar) = β-D-galactose + β-D-glucose.
- Starch = amylose (unbranched, water soluble, 15–20%) + amylopectin (branched, 80–85%). Glycogen ("animal starch") is even more branched. Cellulose is a straight chain of β-D-glucose — humans cannot digest it.
## 4. Proteins
Proteins are polymers of α-amino acids joined by peptide bonds.
FIG: chem|19
- Essential amino acids must come from food (e.g. valine, leucine); non-essential ones the body can make.
- Amino acids exist as zwitterions (H₃N⁺–CHR–COO⁻), so they have high melting points and dissolve in water.
- Structure: primary (sequence of amino acids), secondary (α-helix, β-pleated sheet, held by hydrogen bonds), tertiary (overall folding), quaternary (arrangement of several chains).
- Fibrous proteins (keratin, myosin) are long and insoluble; globular proteins (insulin, albumin) are round and soluble.
- Denaturation: heat or a pH change destroys the 2° and 3° structure and the protein loses its activity, but the primary structure stays. Boiling an egg and curdling milk are examples.
## 5. Enzymes
Enzymes are biological catalysts, mostly globular proteins. They are highly specific and work best at body temperature and a particular pH. They lower the activation energy of reactions (e.g. maltase changes maltose into glucose).
## 6. Vitamins
Vitamins are needed in small amounts for normal health.
- Fat-soluble: A, D, E, K (stored in the liver and fatty tissue).
- Water-soluble: B group and C (must be taken regularly; excess leaves the body in urine). B₁₂ is an exception that can be stored.
- Deficiency diseases: A → night blindness; D → rickets; C → scurvy; B₁ → beriberi; K → slow blood clotting.
## 7. Nucleic acids
DNA and RNA are polymers of nucleotides. Nucleotide = nitrogenous base + pentose sugar + phosphate; nucleoside = base + sugar.
- DNA: sugar 2-deoxyribose; bases A, G, C, T; double helix with A pairing with T and G with C (hydrogen bonds). It carries hereditary information.
- RNA: sugar ribose; bases A, G, C, U; usually single-stranded. It helps make proteins (mRNA, tRNA, rRNA).
- Nucleotides are joined by phosphodiester links between C5′ of one sugar and C3′ of the next.
MISTAKE: Saying D-glucose is dextrorotatory because of the "D". The D/L label is about configuration; (+) or (−) tells the rotation of light. D-glucose happens to be (+), but D-fructose is (−).
CHECK: Why is sucrose a non-reducing sugar? || Its glucose and fructose are joined through their reducing carbons (C1 of glucose and C2 of fructose), so no free aldehyde or ketone group is left.
RECAP: Mono-, oligo-, polysaccharides; reducing vs non-reducing sugars.
RECAP: Glucose: open chain + pyranose ring; α and β anomers differ at C1.
RECAP: Proteins: peptide bonds; 1°, 2°, 3°, 4° structure; denaturation.
RECAP: Vitamins A, D, E, K fat-soluble; B, C water-soluble; DNA (A–T, G–C, deoxyribose) vs RNA (U, ribose).`
];
