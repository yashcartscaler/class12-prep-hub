/* Simple notes: Class 11 PHYSICS — each chapter of the current (rationalised) NCERT book explained in easy words, with
   formula boxes, worked examples, exam tips, common mistakes, check-yourself questions and a quick recap. Topics follow
   the CBSE 2026-27 Class XI syllabus. Same markup as sn-phy.js. g = 9.8 m/s² unless a question says 10. */
window.SNX=window.SNX||{};
SNX.phy11=[
/* 0 Units and Measurements */
`> Physics measures things. This chapter explains units, the SI system, significant figures (how many digits to trust), and dimensions — a powerful way to check and build formulas.
## 1. Units and the SI system
- A physical quantity = number × unit (for example 5 m). Fundamental (base) quantities have independent units; derived quantities are made from them (speed = length ÷ time).
- SI has seven base units: metre (m, length), kilogram (kg, mass), second (s, time), ampere (A, electric current), kelvin (K, temperature), mole (mol, amount of substance) and candela (cd, luminous intensity).
- Plane angle (radian, rad) and solid angle (steradian, sr) are dimensionless units.
- Prefixes: kilo (10³), mega (10⁶), giga (10⁹), milli (10⁻³), micro (10⁻⁶), nano (10⁻⁹), pico (10⁻¹²).
## 2. Significant figures
- They are the reliable digits plus the first uncertain digit in a measurement.
- All non-zero digits are significant; zeros between non-zero digits are significant; leading zeros (0.00…) are not significant; trailing zeros count only if there is a decimal point (2.500 has 4).
- Write numbers in scientific notation to avoid doubt: 4.70 × 10³ m has 3 significant figures.
- Multiplication or division: keep as many significant figures as the quantity with the fewest. Addition or subtraction: keep as many decimal places as the quantity with the fewest.
- Rounding: if the dropped digit is more than 5, raise the last kept digit; if less than 5, leave it; if it is exactly 5, NCERT makes the last kept digit even (2.745 → 2.74 and 2.735 → 2.74). Keep one extra digit in middle steps.
## 3. Dimensions
- Dimensions show how a quantity depends on the base quantities, written in square brackets: [M], [L], [T], [A], [K], [mol], [cd].
- Velocity [LT⁻¹]; acceleration [LT⁻²]; force [MLT⁻²]; work and energy [ML²T⁻²]; power [ML²T⁻³]; pressure [ML⁻¹T⁻²].
- Principle of homogeneity: every term added or compared in an equation must have the same dimensions.
## 4. Uses and limits of dimensional analysis
- Check whether an equation can be correct (a wrong equation is always caught; a correct-looking one may still have the wrong number in it).
- Deduce a relation between quantities, and convert units between systems.
EG: Find how the period T of a simple pendulum depends on its length l, mass m and g.
=> Let T = k lᵃ mᵇ gᶜ, so [T] = [L]ᵃ [M]ᵇ [LT⁻²]ᶜ
=> Compare powers: M: b = 0; T: −2c = 1, so c = −½; L: a + c = 0, so a = ½
=> T = k √(l/g) — the number k (= 2π) cannot come from dimensions
- Limits: dimensionless constants cannot be found, and relations with sums, sines, logs or exponentials cannot be derived this way.
TIP: To check a formula, write the dimensions of each term separately; if any one term differs, the formula is wrong.
MISTAKE: Counting the zeros in 0.0050 as significant. Only "50" counts here: it has 2 significant figures.
CHECK: How many significant figures are in 0.003050? || Four: 3, 0, 5 and the trailing 0 (after the decimal point).
RECAP: Seven SI base units: m, kg, s, A, K, mol, cd.
RECAP: Significant figures: rules for zeros; × and ÷ by figures, + and − by decimal places; round a 5 to even.
RECAP: Dimensions: force [MLT⁻²], energy [ML²T⁻²], pressure [ML⁻¹T⁻²].
RECAP: Dimensional analysis checks and derives relations, but cannot give constants like 2π.`,
/* 1 Motion in a Straight Line */
`> This chapter describes motion along a line: position, displacement, velocity and acceleration, their graphs, and the equations for uniformly accelerated motion.
## 1. Describing motion
- To describe motion we need a frame of reference: an origin, a direction taken as positive, and a clock.
- Path length (distance) is the total length travelled; displacement is the change in position (final − initial) and can be negative or zero.
- Average velocity = displacement ÷ time; average speed = path length ÷ time. Average speed is never less than the magnitude of average velocity.
- Uniform motion: equal displacements in equal time intervals; otherwise the motion is non-uniform.
## 2. Instantaneous velocity and acceleration
= v = dx/dt   and   a = dv/dt = d²x/dt²
- Instantaneous speed is the magnitude of instantaneous velocity.
- Acceleration can be positive or negative; "slowing down" happens when velocity and acceleration have opposite signs.
## 3. Graphs
- Position–time (x–t) graph: its slope gives velocity; a straight line means uniform velocity.
- Velocity–time (v–t) graph: its slope gives acceleration; the area under it gives displacement.
- For uniform acceleration the v–t graph is a straight line and the x–t graph is a parabola.
## 4. Equations of uniformly accelerated motion
= v = u + at
= s = ut + ½at²
= v² = u² + 2as
- These can be derived from the v–t graph (area and slope) or by integrating a = dv/dt.
- Free fall near the Earth: a = g = 9.8 m/s² downwards (air resistance ignored).
EG: A car starts from rest and speeds up at 2 m/s² for 5 s. Find its final speed and distance.
=> v = u + at = 0 + 2 × 5 = 10 m/s
=> s = ut + ½at² = 0 + ½ × 2 × 25 = 25 m
EG: A ball is thrown straight up at 19.6 m/s. How high does it go, and when does it reach the top?
=> At the top v = 0: 0 = 19.6² − 2 × 9.8 × h, so h = 384.16 ÷ 19.6 = 19.6 m
=> t = u ÷ g = 19.6 ÷ 9.8 = 2 s
## 5. Relative velocity
= v_AB = v_A − v_B   (velocity of A as seen by B)
- Two cars moving the same way at 60 and 50 km/h: the faster one moves away at 10 km/h relative to the other.
TIP: Fix one direction as positive at the start and use signs throughout (for a ball thrown up, take up as +, so a = −g).
MISTAKE: Saying an object at the top of its flight has zero acceleration. Its velocity is zero, but acceleration is still g downwards.
CHECK: What does the area under a velocity–time graph give? || The displacement in that time interval.
RECAP: Distance vs displacement; average speed vs average velocity.
RECAP: v = dx/dt, a = dv/dt; slope of x–t = velocity, slope of v–t = acceleration, area of v–t = displacement.
RECAP: v = u + at; s = ut + ½at²; v² = u² + 2as; free fall a = g.
RECAP: Relative velocity v_AB = v_A − v_B.`,
/* 2 Motion in a Plane */
`> In two dimensions we need vectors. This chapter covers vector addition and resolution, scalar and vector products, projectile motion and uniform circular motion.
## 1. Scalars and vectors
- Scalars have only magnitude (mass, time, speed, work); vectors have magnitude and direction (displacement, velocity, force).
- Two vectors are equal if they have the same magnitude and direction. Multiplying a vector by a number changes its length (and reverses it if the number is negative).
- Position vector r shows where a point is from the origin; displacement is the change in position vector.
## 2. Adding and resolving vectors
- Triangle and parallelogram laws give the resultant. For vectors A and B with angle θ between them:
= R = √(A² + B² + 2AB cos θ)
- Subtraction: A − B = A + (−B).
- Unit vectors î, ĵ, k̂ point along x, y and z and have magnitude 1. A vector in a plane: A = Aₓ î + Aᵧ ĵ, with Aₓ = A cos θ and Aᵧ = A sin θ.
- Add vectors by adding their components: Rₓ = Aₓ + Bₓ and Rᵧ = Aᵧ + Bᵧ.
## 3. Scalar and vector products
= A · B = AB cos θ   (a scalar, e.g. work = F · d)
= |A × B| = AB sin θ   (a vector, direction by the right-hand rule, e.g. torque = r × F)
- î · î = 1, î · ĵ = 0; î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ; and A × B = −(B × A).
## 4. Projectile motion
- A projectile moves with constant horizontal velocity (u cos θ) and constant downward acceleration g. Its path is a parabola.
= Time of flight T = 2u sin θ / g;   maximum height H = u² sin²θ / 2g;   range R = u² sin 2θ / g
- The range is greatest at θ = 45°. Angles θ and (90° − θ) give the same range.
EG: A ball is kicked at 20 m/s at 30° above the ground (take g = 10 m/s²). Find T, H and R.
=> T = 2 × 20 × sin 30° ÷ 10 = 2 s
=> H = 400 × (0.5)² ÷ 20 = 5 m
=> R = 400 × sin 60° ÷ 10 = 40 × 0.866 ≈ 34.6 m
## 5. Uniform circular motion
- Speed is constant but direction keeps changing, so there is an acceleration towards the centre (centripetal acceleration).
= a_c = v²/r = ω²r,   v = ωr,   T = 2πr/v = 2π/ω
TIP: Split projectile problems into two separate 1-D motions: horizontal (no acceleration) and vertical (acceleration g).
MISTAKE: Saying there is no acceleration in uniform circular motion because the speed is constant. The direction changes, so there is centripetal acceleration.
CHECK: At what angle of projection is the horizontal range maximum, and what is it? || At 45°; R_max = u²/g.
RECAP: Scalars vs vectors; resultant R = √(A² + B² + 2AB cos θ); components A cos θ and A sin θ.
RECAP: Dot product AB cos θ (scalar); cross product AB sin θ (vector, right-hand rule).
RECAP: Projectile: T = 2u sin θ/g, H = u² sin²θ/2g, R = u² sin 2θ/g; maximum range at 45°.
RECAP: Circular motion: a = v²/r = ω²r, towards the centre.`,
/* 3 Laws of Motion */
`> Newton's laws explain why things move the way they do. This chapter covers inertia, force and momentum, impulse, conservation of momentum, friction and circular motion on roads.
## 1. Newton's first law and inertia
- Aristotle thought a force is needed to keep a body moving; Galileo showed that, without friction, a moving body keeps moving.
- First law: a body stays at rest or in uniform motion in a straight line unless an external force acts on it. Inertia is this resistance to change in motion; mass measures inertia.
## 2. Second law, momentum and impulse
= p = mv;   F = dp/dt = ma (for constant mass)
- 1 newton (N) is the force that gives 1 kg an acceleration of 1 m/s².
= Impulse = F × Δt = change in momentum
- A large force acting for a short time (a bat hitting a ball) is described by its impulse. Catching a ball while moving the hands back increases Δt and reduces the force.
EG: A 0.5 kg ball moving at 10 m/s is stopped in 0.1 s. Find the impulse and the average force.
=> Impulse = change in momentum = 0.5 × 10 − 0 = 5 kg m/s (N s)
=> Average force = 5 ÷ 0.1 = 50 N
## 3. Third law and conservation of momentum
- Third law: to every action there is an equal and opposite reaction; the two forces act on different bodies, so they do not cancel.
- If no external force acts, the total momentum of a system stays constant. Example: the recoil of a gun.
EG: A 4 kg gun fires a 10 g bullet at 400 m/s. Find the gun's recoil speed.
=> Momentum before = 0, so 4 × V + 0.01 × 400 = 0
=> V = −4 ÷ 4 = −1 m/s (1 m/s backwards)
- Equilibrium of a particle: the vector sum of all forces is zero (for concurrent forces).
## 4. Friction
- Static friction adjusts itself up to a maximum: f_s ≤ μ_s N. Once sliding starts, kinetic friction f_k = μ_k N, and μ_k < μ_s.
- Rolling friction is much smaller than sliding friction; this is why wheels and ball bearings help.
- Friction is reduced by lubricants, ball bearings and streamlining; it is needed for walking, braking and writing.
## 5. Circular motion and roads
- A body moving in a circle needs a centripetal force mv²/r, supplied by tension, gravity, friction or a normal force.
= Level road: v_max = √(μ r g)
= Banked road (angle θ): v_max = √[ r g (μ + tan θ) / (1 − μ tan θ) ];   with no friction, v₀ = √(r g tan θ)
TIP: In every force problem, draw a free-body diagram for each body, showing all forces on it.
MISTAKE: Thinking action and reaction cancel. They act on different bodies, so each body feels its own force.
CHECK: Why does a cricketer pull his hands back while catching? || To increase the time of the catch, so the same change in momentum needs a smaller force.
RECAP: First law: inertia; second law: F = dp/dt = ma; third law: equal and opposite forces on different bodies.
RECAP: Impulse = FΔt = Δp; momentum is conserved without external force (gun recoil).
RECAP: Friction: f_s ≤ μ_sN, f_k = μ_kN; rolling < sliding; lubrication.
RECAP: Circular motion: mv²/r; level road √(μrg); banked road formulas.`,
/* 4 Work, Energy and Power */
`> Work, energy and power explain how forces transfer energy. This chapter covers work by constant and variable forces, kinetic and potential energy, conservation of energy, power and collisions.
## 1. Work
= W = F · d = F d cos θ
- Work is positive when force and displacement are in the same direction, negative when opposite (friction), and zero when perpendicular (centripetal force, a person carrying a bag on level ground does no work against gravity).
- Work by a variable force = area under the force–displacement graph (W = ∫F dx).
## 2. Energy and the work-energy theorem
= K = ½mv² = p²/2m
- Work-energy theorem: the work done by the net force equals the change in kinetic energy (W = ΔK).
- Potential energy is stored energy due to position or configuration: gravitational U = mgh (near the Earth), spring U = ½kx².
- Spring force F = −kx (Hooke's law), where k is the spring constant.
EG: A spring with k = 200 N/m is compressed by 10 cm. Find the stored energy.
=> U = ½kx² = ½ × 200 × (0.1)²
=> U = 1 J
## 3. Conservative forces and conservation of energy
- A force is conservative if the work it does does not depend on the path (gravity, spring force); then a potential energy can be defined. Friction is non-conservative.
- With only conservative forces, total mechanical energy (K + U) stays constant.
- Vertical circle on a string: at the top the speed must be at least √(gr); at the bottom it must be at least √(5gr) to complete the circle.
## 4. Power
= P = W/t = F · v
- SI unit: watt (1 W = 1 J/s); 1 horsepower = 746 W; 1 kWh = 3.6 × 10⁶ J (unit of electrical energy).
EG: A 50 kg student climbs 10 m of stairs in 20 s. Find the power.
=> Work = mgh = 50 × 9.8 × 10 = 4,900 J
=> P = 4,900 ÷ 20 = 245 W
## 5. Collisions
- Momentum is conserved in all collisions (no external force). In an elastic collision kinetic energy is also conserved; in an inelastic one some is lost; in a perfectly inelastic collision the bodies stick together.
= Perfectly inelastic: v = (m₁u₁ + m₂u₂)/(m₁ + m₂)
- Elastic collision in one dimension with m₂ at rest: v₁ = (m₁ − m₂)u₁/(m₁ + m₂) and v₂ = 2m₁u₁/(m₁ + m₂). Equal masses simply exchange velocities.
- Collisions in two dimensions: conserve momentum separately along x and y.
TIP: For a work question, first find the angle between force and displacement; the cos θ decides the sign.
MISTAKE: Assuming kinetic energy is conserved in every collision. Only momentum is always conserved; kinetic energy is conserved only in elastic collisions.
CHECK: Why does the centripetal force do no work on a body in uniform circular motion? || The force is always perpendicular to the displacement, so cos 90° = 0.
RECAP: W = Fd cos θ; variable force: area under F–x graph.
RECAP: K = ½mv²; W_net = ΔK; U = mgh, ½kx²; conservative vs non-conservative forces.
RECAP: P = W/t = F·v; 1 hp = 746 W; 1 kWh = 3.6 × 10⁶ J.
RECAP: Collisions: momentum always conserved; KE conserved only in elastic collisions.`,
/* 5 System of Particles and Rotational Motion */
`> Real bodies have size and can rotate. This chapter covers the centre of mass, torque, angular momentum, equilibrium, moment of inertia and the equations of rotational motion.
## 1. Centre of mass
= x_cm = (m₁x₁ + m₂x₂ + …) / (m₁ + m₂ + …)
- The centre of mass moves as if all the mass were there and all external forces acted on it; internal forces do not change its motion.
- For a uniform rod the centre of mass is at its middle; for symmetric uniform bodies it is at the centre of symmetry.
EG: A 2 kg mass is at x = 0 and a 3 kg mass at x = 5 m. Where is the centre of mass?
=> x_cm = (2 × 0 + 3 × 5) ÷ (2 + 3)
=> x_cm = 15 ÷ 5 = 3 m from the 2 kg mass
## 2. Torque and angular momentum
= τ = r × F,  |τ| = rF sin θ;   L = r × p
- Torque (moment of a force) is the turning effect of a force; angular momentum is the rotational analogue of momentum.
= τ = dL/dt
- If no external torque acts, angular momentum is conserved: a skater spins faster on pulling in her arms (I falls, so ω rises).
## 3. Equilibrium of a rigid body
- Conditions: net external force = 0 (no translation) and net external torque = 0 (no rotation).
- Principle of moments (lever): load × load arm = effort × effort arm. Mechanical advantage = load ÷ effort.
- Centre of gravity: the point where the total gravitational torque is zero; for uniform g it coincides with the centre of mass.
## 4. Moment of inertia and rotation
= I = Σ mr²;   I = Mk² (k = radius of gyration)
= Rotational KE = ½Iω²;   L = Iω;   τ = Iα
- Values (no derivations): thin ring about its central axis MR²; disc about its central axis ½MR²; solid sphere about a diameter (2/5)MR²; thin rod about the perpendicular axis through its centre ML²/12.
- Equations for constant angular acceleration: ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² = ω₀² + 2αθ.
- Analogues: mass ↔ moment of inertia, force ↔ torque, linear momentum ↔ angular momentum.
EG: A skater with I = 4 kg m² spins at 2 rad/s, then pulls in her arms so I = 1 kg m². Find her new angular speed.
=> L stays the same: 4 × 2 = 1 × ω
=> ω = 8 rad/s
TIP: Learn the linear–rotational pairs as a table; most rotation formulas are copies of linear ones.
MISTAKE: Treating moment of inertia as fixed for a body. It depends on the axis and on how mass is spread around it.
CHECK: Why does a diver curl up during a dive? || Curling reduces the moment of inertia; with angular momentum conserved, the angular speed increases.
RECAP: Centre of mass x_cm = Σmx/Σm; moves under external forces only.
RECAP: τ = r × F; L = r × p; τ = dL/dt; L conserved without external torque.
RECAP: Equilibrium: ΣF = 0 and Στ = 0; principle of moments.
RECAP: I = Σmr² = Mk²; KE = ½Iω²; L = Iω; τ = Iα; ring MR², disc ½MR², sphere (2/5)MR², rod ML²/12.`,
/* 6 Gravitation */
`> Gravitation holds planets in orbit and gives us weight. This chapter covers Kepler's laws, Newton's law of gravitation, variation of g, gravitational potential energy, escape speed and satellites.
## 1. Kepler's laws
- Law of orbits: planets move in ellipses with the Sun at one focus.
- Law of areas: the line joining a planet to the Sun sweeps equal areas in equal times (because angular momentum is conserved), so a planet moves faster when nearer the Sun.
- Law of periods: T² ∝ a³, where a is the semi-major axis.
## 2. Universal law of gravitation
= F = G m₁m₂ / r²,   G = 6.67 × 10⁻¹¹ N m² kg⁻²
- The force is always attractive, acts along the line joining the bodies and obeys the third law.
= g = GM/R²   (at the Earth's surface, about 9.8 m/s²)
## 3. Variation of g
= Height h (h ≪ R): g_h ≈ g(1 − 2h/R);   depth d: g_d = g(1 − d/R)
- g decreases going up and going down; it is zero at the centre of the Earth.
## 4. Gravitational potential energy
= U = −GMm/r;   potential V = −GM/r
- U is taken as zero at infinity, so it is negative for any bound system. Near the surface, the change in U is mgh.
## 5. Escape speed and satellites
= Escape speed v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s for the Earth
= Orbital speed v_o = √(GM/r);  near the surface v_o ≈ √(gR) ≈ 7.9 km/s
- Period of a satellite: T = 2π √(r³/GM).
- Energy of a satellite: KE = GMm/2r, PE = −GMm/r, total E = −GMm/2r (negative, so it is bound to the Earth).
EG: Find the Earth's escape speed (g = 9.8 m/s², R = 6.4 × 10⁶ m).
=> v_e = √(2gR) = √(2 × 9.8 × 6.4 × 10⁶)
=> v_e = √(1.254 × 10⁸) ≈ 1.12 × 10⁴ m/s = 11.2 km/s
REAL: (For interest — not in the current syllabus.) Communication satellites about 36,000 km above the equator go round once in about 24 hours, so they seem to stay still over one place.
REAL: (For interest — not in the current syllabus.) Astronauts in an orbiting spacecraft feel weightless because they and the spacecraft are falling freely around the Earth together — gravity has not vanished.
TIP: For "g at height" use g(1 − 2h/R) only when h is much smaller than R; otherwise use g R²/(R + h)².
MISTAKE: Saying escape speed depends on the mass of the object being thrown. It depends only on the planet's mass and radius.
CHECK: At what depth below the surface is g reduced to half its surface value? || g(1 − d/R) = g/2, so d = R/2 (about 3,200 km).
RECAP: Kepler: ellipses, equal areas, T² ∝ a³.
RECAP: F = Gm₁m₂/r²; g = GM/R²; g falls with height and depth.
RECAP: U = −GMm/r; escape speed √(2gR) ≈ 11.2 km/s.
RECAP: Orbital speed √(GM/r) ≈ 7.9 km/s near Earth; satellite total energy −GMm/2r.`,
/* 7 Mechanical Properties of Solids */
`> Solids change shape when forces act on them, and many spring back. This chapter covers stress, strain, Hooke's law, the stress–strain curve and the elastic moduli.
## 1. Elasticity and plasticity
- Elasticity: the property of a body to regain its shape and size when the deforming force is removed (steel is highly elastic). Plasticity: the body does not regain its shape (putty, clay).
## 2. Stress and strain
= Stress = restoring force per unit area = F/A   (unit: N/m² or pascal, Pa)
- Strain = change in dimension ÷ original dimension (no unit): longitudinal strain ΔL/L, volume strain ΔV/V, shearing strain (angle of shear θ ≈ Δx/L).
- Types of stress: tensile or compressive (longitudinal), shearing (tangential) and hydraulic (uniform pressure from all sides).
## 3. Hooke's law and the stress–strain curve
- Hooke's law: within the elastic limit, stress is proportional to strain.
- The stress–strain curve shows the proportional limit, the yield point (elastic limit), the ultimate tensile strength and the fracture point.
- Ductile materials (copper, steel) stretch a lot before breaking; brittle materials (glass) break soon after the elastic limit. Elastomers (rubber, aorta tissue) stretch a great deal and return.
## 4. Elastic moduli
= Young's modulus Y = (F/A) / (ΔL/L)
= Bulk modulus B = −p / (ΔV/V);   compressibility = 1/B
= Shear modulus G = (F/A) / θ
- Poisson's ratio = lateral strain ÷ longitudinal strain (no unit).
- Elastic potential energy stored per unit volume = ½ × stress × strain.
EG: A steel wire 2 m long with cross-section 1 mm² carries a load of 100 N. Find its extension (Y = 2 × 10¹¹ Pa).
=> ΔL = FL / (AY) = (100 × 2) ÷ (10⁻⁶ × 2 × 10¹¹)
=> ΔL = 200 ÷ (2 × 10⁵) = 10⁻³ m = 1 mm
## 5. Applications
- Steel is preferred for cranes and bridges because it has a high Young's modulus.
- Beams are often I-shaped: enough strength with less material and weight.
TIP: In elasticity numericals convert mm² to m² carefully: 1 mm² = 10⁻⁶ m².
MISTAKE: Saying rubber is more elastic than steel because it stretches more. Steel is more elastic: it needs much more stress for the same strain (higher Y).
CHECK: Which modulus applies when a solid is squeezed equally from all sides? || The bulk modulus.
RECAP: Elasticity vs plasticity; stress = F/A, strain = change ÷ original.
RECAP: Hooke's law; stress–strain curve: proportional limit, yield point, ultimate strength, fracture.
RECAP: Y, B, G and Poisson's ratio; energy per volume = ½ stress × strain.
RECAP: Ductile vs brittle; steel for cranes; I-shaped beams.`,
/* 8 Mechanical Properties of Fluids */
`> Liquids and gases flow. This chapter covers pressure and Pascal's law, streamline flow, Bernoulli's principle, viscosity and surface tension.
## 1. Pressure
= p = F/A;   pressure at depth h: p = p_a + ρgh
- Pressure in a fluid at rest is the same at all points at the same depth and acts equally in all directions. Gauge pressure = p − p_a.
- Atmospheric pressure at sea level ≈ 1.013 × 10⁵ Pa (1 atm).
- Pascal's law: pressure applied to an enclosed fluid is passed on equally in all directions. Uses: hydraulic lift, hydraulic brakes.
= Hydraulic lift: F₁/A₁ = F₂/A₂
EG: The small piston of a hydraulic lift has area 0.01 m² and the large one 0.5 m². What load can a 200 N force lift?
=> F₂ = F₁ × A₂/A₁ = 200 × 0.5 ÷ 0.01
=> F₂ = 10,000 N
## 2. Fluid flow and Bernoulli's principle
- Streamline (steady) flow: each particle follows a smooth path, and the velocity at any point does not change with time. Turbulent flow is irregular.
- Flow stays streamline only up to a limiting speed called the critical speed (critical velocity); above it the flow becomes turbulent.
= Equation of continuity: A₁v₁ = A₂v₂   (fluid flows faster where the pipe is narrow)
= Bernoulli: p + ½ρv² + ρgh = constant along a streamline
- Applications: speed of efflux (Torricelli) v = √(2gh); Venturi meter; atomiser; lift on an aircraft wing; a spinning ball swerving.
## 3. Viscosity
- Viscosity is the internal friction of a fluid. Coefficient of viscosity η: F = ηA (dv/dx); SI unit Pa s.
= Stokes' law: F = 6πηrv;   terminal velocity v_t = 2r²(ρ − σ)g / 9η
- A falling body reaches terminal velocity when the viscous force and buoyancy balance its weight (raindrops, a parachute).
## 4. Surface tension
- Surface tension S is the force per unit length on the surface of a liquid (N/m); it equals the surface energy per unit area.
- Angle of contact: acute for water on glass (it wets the glass), obtuse for mercury on glass.
= Excess pressure: inside a drop 2S/r;  inside a soap bubble 4S/r (two surfaces)
= Capillary rise: h = 2S cos θ / (ρ g r)
- Water rises in a thin glass tube; mercury goes down. Detergents lower surface tension to help clean clothes.
TIP: In Bernoulli questions compare two points on the same streamline and cancel what is equal.
MISTAKE: Thinking pressure is higher where a fluid flows faster. By Bernoulli's principle, pressure is lower where speed is higher.
CHECK: Why does water rise higher in a narrower capillary tube? || h = 2S cos θ/(ρgr), so a smaller radius gives a greater height.
RECAP: p = p_a + ρgh; Pascal's law; hydraulic lift F₁/A₁ = F₂/A₂.
RECAP: Continuity Av = constant; Bernoulli p + ½ρv² + ρgh = constant; applications.
RECAP: Viscosity; Stokes' law 6πηrv; terminal velocity.
RECAP: Surface tension; angle of contact; excess pressure 2S/r and 4S/r; capillary rise.`,
/* 9 Thermal Properties of Matter */
`> Heating changes temperature, size and state of matter. This chapter covers temperature scales, thermal expansion, specific heat, calorimetry, latent heat and the three ways heat travels.
## 1. Temperature and heat
- Temperature measures how hot a body is; heat is energy that flows because of a temperature difference.
= °F = (9/5)°C + 32;   T(K) = °C + 273.15
- Ideal gas equation PV = μRT links pressure, volume and absolute temperature; absolute zero is 0 K (−273.15 °C).
## 2. Thermal expansion
= ΔL = αLΔT;   ΔA = βAΔT;   ΔV = γVΔT;   for solids β = 2α, γ = 3α
- Anomalous expansion of water: water contracts when heated from 0 °C to 4 °C and has maximum density at 4 °C. So lakes freeze from the top down and aquatic life survives below.
- Uses and effects: gaps in railway tracks, bimetallic strips in thermostats.
## 3. Specific heat and calorimetry
= Q = mcΔT   (c = specific heat capacity, J kg⁻¹ K⁻¹)
- Water has a very high specific heat (about 4186 J kg⁻¹ K⁻¹), so it is used as a coolant and keeps coastal climates mild.
- Calorimetry: in a closed system, heat lost by the hot body = heat gained by the cold body.
EG: 0.2 kg of water at 80 °C is mixed with 0.3 kg of water at 20 °C. Find the final temperature.
=> Heat lost = heat gained: 0.2 × c × (80 − T) = 0.3 × c × (T − 20)
=> 16 − 0.2T = 0.3T − 6, so 0.5T = 22 and T = 44 °C
## 4. Change of state and latent heat
= Q = mL
- During melting or boiling the temperature stays constant while heat is absorbed. Latent heat of fusion of ice ≈ 3.33 × 10⁵ J/kg; latent heat of vaporisation of water ≈ 22.6 × 10⁵ J/kg.
- Boiling point rises with pressure (pressure cooker) and falls at high altitudes.
## 5. Heat transfer
= Conduction: H = KA(T_C − T_D)/L   (K = thermal conductivity)
- Convection: heat carried by the movement of a fluid (sea and land breezes, trade winds). Radiation: heat as electromagnetic waves, needing no medium (sunlight).
- Blackbody radiation: a perfect absorber is also a perfect emitter.
= Wien's law: λ_m T = b (b ≈ 2.9 × 10⁻³ m K);   Stefan–Boltzmann law: H = σAT⁴ (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴)
TIP: In calorimetry, write "heat lost = heat gained" first and include every body that changes temperature or state.
MISTAKE: Saying the temperature rises while ice is melting. It stays at 0 °C until all the ice has melted.
CHECK: Why do lakes freeze from the top in very cold places? || Water is densest at 4 °C; colder water stays on top and freezes first, while water at 4 °C stays below.
RECAP: Scales: °F = (9/5)°C + 32; K = °C + 273.15.
RECAP: Expansion ΔL = αLΔT; γ = 3α; anomalous expansion of water (densest at 4 °C).
RECAP: Q = mcΔT; calorimetry; Q = mL; latent heats of ice and steam.
RECAP: Conduction, convection, radiation; Wien's law λ_mT = b; Stefan's law H = σAT⁴.`,
/* 10 Thermodynamics */
`> Thermodynamics studies heat, work and internal energy. This chapter covers the zeroth, first and second laws, thermodynamic processes, heat engines, refrigerators and the Carnot engine.
## 1. Thermal equilibrium and the zeroth law
- Two systems are in thermal equilibrium when there is no net heat flow between them.
- Zeroth law: if A and B are each in thermal equilibrium with C, then A and B are in thermal equilibrium with each other. This defines temperature.
## 2. Heat, work and internal energy; the first law
- Internal energy U is the sum of the energies of the molecules; it depends only on the state (a state variable). Heat and work are ways of transferring energy, not things a body "has".
= First law: ΔQ = ΔU + ΔW   (heat supplied = rise in internal energy + work done by the system)
= Work at constant pressure: W = PΔV
- Specific heat capacities of an ideal gas: C_p − C_v = R.
## 3. Thermodynamic processes
- Quasi-static: very slow, so the system stays nearly in equilibrium at every step.
= Isothermal (T constant, ΔU = 0): PV = constant;   W = μRT ln(V₂/V₁)
= Adiabatic (no heat exchange, ΔQ = 0): PV^γ = constant;   W = μR(T₁ − T₂)/(γ − 1)
- Isochoric (V constant): W = 0, all heat raises U. Isobaric (P constant): W = P(V₂ − V₁). Cyclic: the system returns to its start, so ΔU = 0 and net heat = net work.
EG: 2 moles of an ideal gas expand isothermally at 300 K to twice their volume. Find the work done (R = 8.314 J mol⁻¹ K⁻¹, ln 2 = 0.693).
=> W = μRT ln(V₂/V₁) = 2 × 8.314 × 300 × 0.693
=> W ≈ 3,457 J (about 3.46 kJ)
## 4. Second law, heat engines and refrigerators
- Kelvin–Planck: no process is possible whose only result is absorbing heat from a reservoir and turning it completely into work. Clausius: no process is possible whose only result is moving heat from a colder body to a hotter one.
= Heat engine efficiency η = W/Q₁ = 1 − Q₂/Q₁;   refrigerator coefficient of performance α = Q₂/W
- A heat engine takes heat Q₁ from a hot reservoir, does work W and rejects Q₂ to a cold one; a refrigerator uses work to move heat from cold to hot.
## 5. Reversible processes and the Carnot engine
- A reversible process can be run backwards so that both the system and surroundings return to their original states; real processes (with friction or sudden changes) are irreversible.
= Carnot engine: η = 1 − T₂/T₁   (temperatures in kelvin)
- Carnot's theorem: no engine working between two temperatures can be more efficient than a Carnot engine, and its efficiency does not depend on the working substance.
TIP: Use the sign convention: heat given to the system is positive; work done by the system is positive.
MISTAKE: Using °C in the Carnot efficiency formula. Always convert temperatures to kelvin.
CHECK: An engine works between 500 K and 300 K. What is the greatest possible efficiency? || The Carnot efficiency: 1 − 300/500 = 0.4, that is 40%.
RECAP: Zeroth law defines temperature; first law ΔQ = ΔU + ΔW; C_p − C_v = R.
RECAP: Isothermal (PV const, W = μRT ln V₂/V₁), adiabatic (PV^γ const), isochoric, isobaric, cyclic.
RECAP: Second law (Kelvin–Planck, Clausius); engine η = 1 − Q₂/Q₁; refrigerator α = Q₂/W.
RECAP: Reversible vs irreversible; Carnot η = 1 − T₂/T₁; Carnot's theorem.`,
/* 11 Kinetic Theory */
`> Kinetic theory explains gas behaviour from the motion of molecules. This chapter covers the ideal gas equation, the pressure of a gas, the meaning of temperature, degrees of freedom, specific heats and mean free path.
## 1. Ideal gas equation
= PV = μRT = Nk_BT
- R = 8.314 J mol⁻¹ K⁻¹; Boltzmann constant k_B = R/N_A = 1.38 × 10⁻²³ J/K; Avogadro's number N_A = 6.022 × 10²³ per mole.
- Real gases behave like ideal gases at low pressure and high temperature.
- Boyle's law (PV constant at fixed T), Charles' law (V ∝ T at fixed P) and Dalton's law of partial pressures follow from it.
- Work done in compressing a gas: at constant pressure, work done on the gas = P(V₁ − V₂); for a slow isothermal compression, work done on the gas = μRT ln(V₁/V₂). (More on this in Thermodynamics.)
## 2. Assumptions of kinetic theory
- A gas is made of a very large number of tiny molecules in random motion; their size is negligible compared with the gaps between them.
- Collisions are elastic; there are no forces between molecules except during collisions.
## 3. Pressure and temperature
= P = (1/3) n m v̄² = (1/3) ρ v²_rms   (n = molecules per unit volume)
= Average kinetic energy per molecule = (3/2) k_B T;   v_rms = √(3RT/M)
- So temperature measures the average kinetic energy of the molecules; at the same temperature, lighter molecules move faster.
EG: Find the rms speed of nitrogen molecules at 300 K (M = 0.028 kg/mol).
=> v_rms = √(3RT/M) = √(3 × 8.314 × 300 ÷ 0.028)
=> v_rms = √(267,236) ≈ 517 m/s
## 4. Degrees of freedom and equipartition
- Degrees of freedom: independent ways a molecule can have energy. Monatomic gas: 3 (translation); rigid diatomic: 5 (3 translation + 2 rotation); vibration adds more at high temperatures.
- Law of equipartition: each degree of freedom gets ½k_BT of energy on average (each vibrational mode gets k_BT).
= Monatomic: C_v = (3/2)R, C_p = (5/2)R, γ = 5/3;   rigid diatomic: C_v = (5/2)R, C_p = (7/2)R, γ = 7/5
## 5. Mean free path
= λ = 1 / (√2 π d² n)
- The average distance a molecule travels between collisions; it is larger in a thinner gas or for smaller molecules.
TIP: Use M in kg/mol in v_rms = √(3RT/M); 28 g/mol is 0.028 kg/mol.
MISTAKE: Saying all molecules of a gas move at the same speed. They have a range of speeds; v_rms is a kind of average.
CHECK: How does the average kinetic energy of gas molecules change if the absolute temperature doubles? || It doubles, because it equals (3/2)k_BT.
RECAP: PV = μRT = Nk_BT; k_B = 1.38 × 10⁻²³ J/K.
RECAP: P = (1/3)ρv²_rms; average KE = (3/2)k_BT; v_rms = √(3RT/M).
RECAP: Degrees of freedom; equipartition ½k_BT each; C_v, C_p, γ for monatomic and diatomic gases.
RECAP: Mean free path λ = 1/(√2πd²n).`,
/* 12 Oscillations */
`> Many things move back and forth: pendulums, springs, strings. This chapter covers periodic motion, simple harmonic motion (SHM), its velocity, acceleration and energy, the spring and the simple pendulum.
## 1. Periodic and oscillatory motion
- Periodic motion repeats after a fixed time (the period T). Oscillatory motion is periodic motion back and forth about a mean position.
= Frequency ν = 1/T (hertz);   angular frequency ω = 2πν = 2π/T
## 2. Simple harmonic motion
= x(t) = A cos(ωt + φ)
- A is the amplitude, (ωt + φ) is the phase and φ the phase constant. SHM is the projection of uniform circular motion on a diameter.
= Velocity v = −ωA sin(ωt + φ),  |v| = ω√(A² − x²);   acceleration a = −ω²x
- Speed is greatest (ωA) at the mean position; acceleration is greatest (ω²A) at the extreme positions.
EG: A body in SHM has amplitude 0.1 m and ω = 10 rad/s. Find its greatest speed and greatest acceleration.
=> v_max = ωA = 10 × 0.1 = 1 m/s (at the mean position)
=> a_max = ω²A = 100 × 0.1 = 10 m/s² (at the extreme positions)
## 3. Force law and the spring
= F = −kx;   ω = √(k/m);   T = 2π √(m/k)
- The restoring force is proportional to the displacement and points towards the mean position.
EG: A 1 kg block on a spring with k = 100 N/m oscillates. Find ω and T.
=> ω = √(k/m) = √100 = 10 rad/s
=> T = 2π/ω = 6.28 ÷ 10 ≈ 0.63 s
## 4. Energy in SHM
= KE = ½k(A² − x²);   PE = ½kx²;   total E = ½kA² (constant)
- Energy keeps changing between kinetic and potential, but the total stays the same (no friction).
## 5. The simple pendulum
= T = 2π √(l/g)   (for small angles)
- The period does not depend on the mass of the bob or (for small swings) the amplitude.
EG: Find the period of a pendulum 1 m long (g = 9.8 m/s²).
=> T = 2π √(1 ÷ 9.8) = 6.283 × 0.319
=> T ≈ 2.0 s
TIP: Identify SHM by checking that acceleration is proportional to displacement and opposite in direction (a = −ω²x).
MISTAKE: Saying a pendulum swings faster with a heavier bob. The period depends only on length and g.
CHECK: Where is the speed of a body in SHM greatest, and where is its acceleration greatest? || Speed is greatest at the mean position; acceleration is greatest at the extreme positions.
RECAP: T, ν = 1/T, ω = 2πν; x = A cos(ωt + φ).
RECAP: v = ω√(A² − x²); a = −ω²x; SHM as projection of circular motion.
RECAP: F = −kx; spring T = 2π√(m/k); energy ½kA² constant.
RECAP: Simple pendulum T = 2π√(l/g).`,
/* 13 Waves */
`> Waves carry energy from place to place without carrying matter. This chapter covers transverse and longitudinal waves, wave speed, superposition, reflection, standing waves in strings and pipes, and beats.
## 1. Types of waves
- Mechanical waves need a medium. Transverse waves: particles move perpendicular to the wave (waves on a string). Longitudinal waves: particles move along the wave, making compressions and rarefactions (sound in air).
## 2. A progressive wave
= y(x, t) = A sin(kx − ωt + φ);   k = 2π/λ;   ω = 2πν
= Wave speed v = νλ = ω/k
- Wavelength λ is the distance between two neighbouring crests; the period is the time for one oscillation.
## 3. Speed of waves
= Transverse wave on a string: v = √(T/μ)   (T = tension, μ = mass per unit length)
= Sound (longitudinal): v = √(B/ρ);   in a gas (Laplace) v = √(γP/ρ)
- Newton assumed isothermal changes and got a value too low; Laplace corrected it by taking the changes as adiabatic. Sound is faster in solids and liquids than in gases.
## 4. Superposition and reflection
- Principle of superposition: when waves overlap, the resultant displacement is the sum of the individual displacements.
- Reflection at a rigid boundary turns a crest into a trough (phase change of π); at an open boundary there is no phase change.
## 5. Standing waves and beats
- Standing waves form when two identical waves travel in opposite directions; nodes have zero displacement and antinodes the largest.
= String fixed at both ends: ν_n = n v/2L   (n = 1, 2, 3 …; all harmonics)
= Pipe closed at one end: ν = (2n − 1) v/4L   (odd harmonics only);   open pipe: ν_n = n v/2L (all harmonics)
= Beat frequency = |ν₁ − ν₂|
EG: A string 0.5 m long, fixed at both ends, carries waves at 200 m/s. Find its fundamental frequency.
=> ν₁ = v/2L = 200 ÷ (2 × 0.5)
=> ν₁ = 200 Hz (the next harmonics are 400 Hz, 600 Hz …)
REAL: Musicians tune instruments using beats: two notes that are slightly different make the sound rise and fall; tuning stops when the beats disappear.
TIP: For pipes and strings, draw the standing wave pattern first (node at a closed end, antinode at an open end) and read off λ.
MISTAKE: Saying a pipe closed at one end gives all harmonics. It gives only odd harmonics.
CHECK: Two tuning forks of 256 Hz and 260 Hz are sounded together. How many beats per second are heard? || |260 − 256| = 4 beats per second.
RECAP: Transverse vs longitudinal waves; y = A sin(kx − ωt); v = νλ.
RECAP: String v = √(T/μ); sound v = √(γP/ρ) (Laplace correction).
RECAP: Superposition; reflection phase change at a rigid end.
RECAP: Standing waves: string and open pipe nv/2L, closed pipe (2n − 1)v/4L; beats |ν₁ − ν₂|.`
];
