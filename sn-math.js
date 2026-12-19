/* Simple notes: Class 12 MATHEMATICS — each chapter explained in easy words, with worked examples, graphs,
   exam tips and common mistakes. Follows the current (rationalised) NCERT book. Same markup as sn-phy.js. */
window.SNX=window.SNX||{};
SNX.math=[
/* 0 Relations and Functions */
`> A relation pairs elements of one set with another; a function is a special relation where every input has exactly one output. This chapter is about the kinds of relations and functions.
## 1. Relations
A relation R from set A to set A is any subset of A × A. If (a, b) ∈ R we write a R b.
- Empty relation: no element is related (R = ∅).
- Universal relation: every element is related to every element (R = A × A).
## 2. Reflexive, symmetric, transitive
- Reflexive: (a, a) ∈ R for every a in A.
- Symmetric: if (a, b) ∈ R then (b, a) ∈ R.
- Transitive: if (a, b) ∈ R and (b, c) ∈ R then (a, c) ∈ R.
- Equivalence relation: reflexive, symmetric and transitive together. It splits A into separate groups called equivalence classes.
EG: On Z, R = {(a, b) : a − b is divisible by 3}. Is R an equivalence relation?
=> Reflexive: a − a = 0 is divisible by 3 ✓
=> Symmetric: if 3 divides a − b, it divides b − a = −(a − b) ✓
=> Transitive: if 3 divides a − b and b − c, it divides their sum a − c ✓. So R is an equivalence relation.
TIP: To show a relation is NOT reflexive, symmetric or transitive, one counter-example is enough. To show it IS, you must prove it for all elements.
## 3. Functions
A function f: A → B gives each element of A exactly one image in B. A is the domain, B the codomain, and the set of actual images is the range.
FIG: math|1
- One-one (injective): different inputs give different outputs. Test: f(x₁) = f(x₂) ⇒ x₁ = x₂.
- Onto (surjective): every element of B is an image; range = codomain. Test: for any y in B, solve y = f(x) and check x is in A.
- Bijective: both one-one and onto.
EG: Show f: R → R, f(x) = 3x + 2 is one-one and onto.
=> One-one: 3x₁ + 2 = 3x₂ + 2 ⇒ x₁ = x₂ ✓
=> Onto: for any real y, x = (y − 2)/3 is real and f(x) = y ✓. So f is bijective.
MISTAKE: Saying f(x) = x² is one-one on R. f(2) = f(−2) = 4, so it is not one-one. (It is one-one on [0, ∞).)
REAL: Roll numbers in a class form a one-one function from students to numbers — no two students share a roll number.
CHECK: Is f: N → N, f(x) = 2x onto? || No. Odd numbers like 3 are not images of any natural number, so the range is not all of N.
RECAP: Reflexive, symmetric, transitive → equivalence relation (equivalence classes).
RECAP: One-one: f(x₁) = f(x₂) ⇒ x₁ = x₂; onto: range = codomain.
RECAP: Bijective = one-one + onto.
RECAP: Counter-example disproves; general proof needed to prove.`,
/* 1 Inverse Trigonometric Functions */
`> sin⁻¹x answers the question "which angle has sine x?". Because many angles share the same sine, we pick one standard range, called the principal value branch.
## 1. Why we restrict the domain
sin x is not one-one on R (sin 0 = sin π = 0), so it has no inverse there. If we keep only [−π/2, π/2], sin x becomes one-one and onto [−1, 1], so it can be reversed.
## 2. Domains and principal value ranges
- sin⁻¹x: domain [−1, 1], range [−π/2, π/2]
- cos⁻¹x: domain [−1, 1], range [0, π]
- tan⁻¹x: domain R, range (−π/2, π/2)
- cot⁻¹x: domain R, range (0, π)
- sec⁻¹x: domain R − (−1, 1), range [0, π] − {π/2}
- cosec⁻¹x: domain R − (−1, 1), range [−π/2, π/2] − {0}
TIP: Learn the ranges by pairs: sin, tan and cosec live around 0 (between −π/2 and π/2); cos, cot and sec live between 0 and π.
## 3. Graphs
The graph of sin⁻¹x is the graph of sin x (on its principal branch) reflected in the line y = x. Swap the x and y coordinates of every point.
FIG: math|0
## 4. Finding principal values
EG: Find the principal value of sin⁻¹(−½).
=> We need θ in [−π/2, π/2] with sin θ = −½
=> θ = −π/6
EG: Find cos⁻¹(−½).
=> We need θ in [0, π] with cos θ = −½
=> θ = 2π/3 (not −π/3, which is outside [0, π])
MISTAKE: Writing cos⁻¹(−½) = −π/3. The answer must lie in the principal range [0, π]; use cos⁻¹(−x) = π − cos⁻¹x = π − π/3 = 2π/3.
## 5. Useful results
- sin⁻¹(−x) = −sin⁻¹x, tan⁻¹(−x) = −tan⁻¹x
- cos⁻¹(−x) = π − cos⁻¹x
- sin(sin⁻¹x) = x for x in [−1, 1]; but sin⁻¹(sin x) = x only when x is in [−π/2, π/2]
EG: Find sin⁻¹(sin 2π/3).
=> 2π/3 is not in [−π/2, π/2], so the answer is not 2π/3
=> sin 2π/3 = sin π/3, and π/3 is in the range, so the answer is π/3
CHECK: What is the domain of sin⁻¹(2x)? || −1 ≤ 2x ≤ 1, so x ∈ [−½, ½].
RECAP: Restrict domain to make trig functions one-one.
RECAP: sin⁻¹: [−π/2, π/2]; cos⁻¹: [0, π]; tan⁻¹: (−π/2, π/2).
RECAP: Graph of inverse = mirror of the function in y = x.
RECAP: Always check that your answer lies in the principal range.`,
/* 2 Matrices */
`> A matrix is a rectangular array of numbers. Matrices let us store and work with many numbers at once — they are used in computer graphics, economics and solving equations.
## 1. Order and types
A matrix with m rows and n columns has order m × n; aᵢⱼ is the entry in row i, column j.
- Row matrix (1 × n), column matrix (m × 1), square matrix (m = n).
- Diagonal matrix: square, all non-diagonal entries 0. Scalar matrix: diagonal entries equal. Identity matrix I: diagonal entries 1.
- Zero matrix O: all entries 0.
- Two matrices are equal if they have the same order and all corresponding entries are equal.
## 2. Operations
- Addition: add corresponding entries; only for matrices of the same order. A + B = B + A.
- Scalar multiplication: multiply every entry by k.
- Multiplication AB: possible only if the number of columns of A equals the number of rows of B. If A is m × n and B is n × p, AB is m × p.
= (AB)ᵢⱼ = (row i of A) · (column j of B)
EG: Find AB for A = [1 2; 3 4] and B = [2 0; 1 3].
=> Row 1 × columns: 1·2 + 2·1 = 4, 1·0 + 2·3 = 6
=> Row 2 × columns: 3·2 + 4·1 = 10, 3·0 + 4·3 = 12. So AB = [4 6; 10 12]
MISTAKE: Assuming AB = BA. Matrix multiplication is usually not commutative; AB may exist when BA does not. Also, AB = O does not mean A = O or B = O.
## 3. Transpose
Aᵀ (or A′) is made by turning rows into columns.
- (Aᵀ)ᵀ = A, (A + B)ᵀ = Aᵀ + Bᵀ, (kA)ᵀ = kAᵀ
= (AB)ᵀ = BᵀAᵀ (order reverses)
## 4. Symmetric and skew-symmetric matrices
- Symmetric: Aᵀ = A (aᵢⱼ = aⱼᵢ).
- Skew-symmetric: Aᵀ = −A (aᵢⱼ = −aⱼᵢ), so every diagonal entry is 0.
- Any square matrix can be written as symmetric + skew-symmetric:
= A = ½(A + Aᵀ) + ½(A − Aᵀ)
TIP: In "express as sum of symmetric and skew-symmetric" questions, check your answer: P + Q must give back A, P must equal Pᵀ and Q must have zeros on its diagonal.
## 5. Invertible matrices
A square matrix A is invertible if there is a matrix B with AB = BA = I; then B = A⁻¹. If an inverse exists, it is unique.
= (AB)⁻¹ = B⁻¹A⁻¹
REAL: Images on a screen are matrices of pixel values; rotating or resizing an image is done by multiplying by matrices.
CHECK: If A is 2 × 3 and B is 3 × 4, what is the order of AB? Does BA exist? || AB is 2 × 4. BA does not exist, since B has 4 columns but A has 2 rows.
RECAP: Order m × n; equal matrices have the same order and entries.
RECAP: AB needs columns of A = rows of B; usually AB ≠ BA.
RECAP: (AB)ᵀ = BᵀAᵀ; (AB)⁻¹ = B⁻¹A⁻¹.
RECAP: A = ½(A + Aᵀ) + ½(A − Aᵀ).`,
/* 3 Determinants */
`> Every square matrix has a number called its determinant. It tells whether the matrix has an inverse, gives areas of triangles, and helps solve systems of linear equations.
## 1. Calculating determinants
= 2 × 2: |a b; c d| = ad − bc
For 3 × 3, expand along any row or column using cofactors:
= |A| = a₁₁A₁₁ + a₁₂A₁₂ + a₁₃A₁₃
- Minor Mᵢⱼ: the determinant left after deleting row i and column j.
- Cofactor Aᵢⱼ = (−1)^(i+j) Mᵢⱼ (signs in a chessboard pattern: + − + / − + − / + − +).
TIP: Expand along the row or column with the most zeros — less work and fewer mistakes.
## 2. Area of a triangle
= Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|
FIG: math|13
Take the absolute value, because area cannot be negative. If the determinant is zero, the three points are collinear.
## 3. Adjoint and inverse
- adj A is the transpose of the matrix of cofactors.
= A(adj A) = (adj A)A = |A| I
= A⁻¹ = (1/|A|) adj A, which exists only if |A| ≠ 0
- If |A| = 0 the matrix is singular (no inverse); if |A| ≠ 0 it is non-singular.
- For 2 × 2: adj [a b; c d] = [d −b; −c a] (swap the diagonal, change the signs of the others).
EG: Find the inverse of A = [2 3; 1 4].
=> |A| = 8 − 3 = 5 ≠ 0, so A⁻¹ exists
=> adj A = [4 −3; −1 2], so A⁻¹ = (1/5)[4 −3; −1 2]
## 4. Solving equations with matrices
Write the equations as AX = B (A = coefficient matrix, X = unknowns, B = constants).
- If |A| ≠ 0: a unique solution X = A⁻¹B (the system is consistent).
- If |A| = 0: find (adj A)B. If it is not O, there is no solution (inconsistent). If it is O, there may be no solution or infinitely many.
EG: Solve x + y = 5, x − y = 1.
=> A = [1 1; 1 −1], |A| = −2, adj A = [−1 −1; −1 1]
=> X = A⁻¹B = (1/−2)[−1 −1; −1 1][5; 1] = (1/−2)[−6; −4] = [3; 2], so x = 3, y = 2
MISTAKE: Writing X = BA⁻¹. Because AX = B, multiply by A⁻¹ on the left: X = A⁻¹B.
CHECK: If |A| = 3 for a 3 × 3 matrix A, what is |adj A|? || |adj A| = |A|ⁿ⁻¹ = 3² = 9.
RECAP: 2 × 2: ad − bc; 3 × 3: expand with cofactors.
RECAP: Area = ½ |determinant|; zero area ⇒ collinear.
RECAP: A⁻¹ = adj A/|A| (|A| ≠ 0).
RECAP: AX = B ⇒ X = A⁻¹B; |A| = 0 ⇒ check (adj A)B.`,
/* 4 Continuity and Differentiability */
`> A continuous function has no breaks or jumps; a differentiable function also has no sharp corners. This chapter also gives every rule you need to differentiate.
## 1. Continuity
f is continuous at x = c if the left-hand limit, the right-hand limit and the value f(c) are all equal:
= lim (x→c⁻) f(x) = lim (x→c⁺) f(x) = f(c)
- Polynomials, sin x, cos x, eˣ and |x| are continuous everywhere; log x for x > 0; rational functions wherever the denominator is not zero.
- Sums, differences, products, quotients (denominator ≠ 0) and compositions of continuous functions are continuous.
EG: Find k so that f(x) = kx + 1 for x ≤ 2 and f(x) = 3x − 1 for x > 2 is continuous at x = 2.
=> LHL = f(2) = 2k + 1; RHL = 3(2) − 1 = 5
=> 2k + 1 = 5 ⇒ k = 2
## 2. Differentiability
f is differentiable at c if the left-hand derivative equals the right-hand derivative there.
- Every differentiable function is continuous, but not every continuous function is differentiable.
FIG: math|2
## 3. Rules of differentiation
- Chain rule: d/dx f(g(x)) = f′(g(x)) · g′(x).
- Product rule: (uv)′ = u′v + uv′. Quotient rule: (u/v)′ = (u′v − uv′)/v².
- d/dx (sin⁻¹x) = 1/√(1 − x²); d/dx (cos⁻¹x) = −1/√(1 − x²); d/dx (tan⁻¹x) = 1/(1 + x²).
- d/dx (eˣ) = eˣ; d/dx (log x) = 1/x.
## 4. Implicit differentiation
When y is mixed with x (like x² + y² = 25), differentiate both sides with respect to x and remember that d/dx (y²) = 2y (dy/dx).
EG: Find dy/dx if x² + xy + y² = 7.
=> 2x + (y + x dy/dx) + 2y dy/dx = 0
=> dy/dx (x + 2y) = −(2x + y), so dy/dx = −(2x + y)/(x + 2y)
## 5. Logarithmic differentiation
Use it for xˣ type functions or long products: take log on both sides first.
EG: Differentiate y = xˣ.
=> log y = x log x
=> (1/y) dy/dx = log x + 1, so dy/dx = xˣ(1 + log x)
## 6. Parametric form and second derivative
- If x = f(t), y = g(t): dy/dx = (dy/dt)/(dx/dt).
- Second derivative: d²y/dx² = d/dx (dy/dx).
MISTAKE: In parametric form, writing d²y/dx² = (d²y/dt²)/(d²x/dt²). Instead differentiate dy/dx with respect to t and divide by dx/dt.
CHECK: Is f(x) = |x − 3| differentiable at x = 3? || No. LHD = −1 and RHD = +1, so there is a corner at x = 3 (it is still continuous).
RECAP: Continuous at c: LHL = RHL = f(c).
RECAP: Differentiable ⇒ continuous; |x| is continuous but not differentiable at 0.
RECAP: Chain, product, quotient rules; derivatives of inverse trig, eˣ, log x.
RECAP: Implicit, logarithmic and parametric differentiation.`,
/* 5 Application of Derivatives */
`> Derivatives measure how fast things change. Here you use them to find rates of change, where a function rises or falls, and its highest and lowest values.
## 1. Rate of change
dy/dx is the rate of change of y with respect to x. If both depend on time, dy/dt = (dy/dx)(dx/dt).
FIG: math|4
EG: The radius of a circle increases at 0.5 cm/s. How fast is its area increasing when r = 4 cm?
=> A = πr², so dA/dt = 2πr (dr/dt)
=> dA/dt = 2π × 4 × 0.5 = 4π cm²/s
## 2. Increasing and decreasing functions
- f′(x) > 0 on an interval → f is increasing there.
- f′(x) < 0 → f is decreasing.
- f′(x) = 0 throughout → f is constant.
Method: find f′(x), set f′(x) = 0 to get the critical points, split the number line at them and check the sign of f′ in each interval.
EG: Find where f(x) = x² − 4x + 3 is increasing.
=> f′(x) = 2x − 4 = 0 at x = 2
=> f′ < 0 for x < 2 (decreasing) and f′ > 0 for x > 2 (increasing on (2, ∞))
## 3. Maxima and minima
FIG: math|3
- First derivative test: if f′ changes from + to − at c, f has a local maximum at c; from − to +, a local minimum; no change, neither (point of inflection).
- Second derivative test: f′(c) = 0 and f″(c) < 0 → local maximum; f″(c) > 0 → local minimum; f″(c) = 0 → the test fails, use the first derivative test.
- Absolute maximum and minimum on a closed interval [a, b]: find f at all critical points in the interval and at the end points a and b; the biggest is the absolute maximum, the smallest the absolute minimum.
## 4. Word problems on maxima and minima
1) Name the quantity to be maximised or minimised. 2) Write it in terms of one variable, using the given condition. 3) Differentiate, set equal to zero. 4) Check with the second derivative. 5) Answer what was asked.
EG: Find two positive numbers whose sum is 16 and whose product is maximum.
=> Let the numbers be x and 16 − x. P = x(16 − x) = 16x − x²
=> dP/dx = 16 − 2x = 0 ⇒ x = 8; d²P/dx² = −2 < 0, so maximum
=> The numbers are 8 and 8 (maximum product 64)
TIP: Always show the second derivative test (or the sign change of f′) — examiners give a mark for proving it is a maximum or minimum.
MISTAKE: Forgetting the end points in absolute maximum/minimum questions on [a, b]. The largest value may occur at an end point, not at a critical point.
CHECK: f(x) = x³ has f′(0) = 0. Is x = 0 a maximum or minimum? || Neither. f′(x) = 3x² ≥ 0 on both sides (no sign change), so x = 0 is a point of inflection.
RECAP: dy/dt = (dy/dx)(dx/dt) for related rates.
RECAP: f′ > 0 increasing, f′ < 0 decreasing.
RECAP: f′ = 0 and f″ < 0 → maximum; f″ > 0 → minimum.
RECAP: Absolute extremes on [a, b]: compare critical points and end points.`,
/* 6 Integrals */
`> Integration is the reverse of differentiation. Indefinite integrals give families of functions; definite integrals give a single number, such as an area.
## 1. Antiderivatives
If d/dx F(x) = f(x), then ∫ f(x) dx = F(x) + C. The constant C appears because the derivative of any constant is zero.
- ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫ (1/x) dx = log|x| + C
- ∫ eˣ dx = eˣ + C; ∫ sin x dx = −cos x + C; ∫ cos x dx = sin x + C
- ∫ sec²x dx = tan x + C; ∫ 1/√(1 − x²) dx = sin⁻¹x + C; ∫ 1/(1 + x²) dx = tan⁻¹x + C
## 2. Integration by substitution
Replace a part of the integrand by t so that its derivative also appears.
EG: Find ∫ 2x cos(x²) dx.
=> Put x² = t, so 2x dx = dt
=> ∫ cos t dt = sin t + C = sin(x²) + C
## 3. Standard integrals to remember
- ∫ dx/(x² + a²) = (1/a) tan⁻¹(x/a) + C
- ∫ dx/(x² − a²) = (1/2a) log|(x − a)/(x + a)| + C
- ∫ dx/√(a² − x²) = sin⁻¹(x/a) + C
- ∫ √(a² − x²) dx = (x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a) + C
## 4. Partial fractions
Split a rational function into simpler fractions, e.g. 1/((x − 1)(x + 2)) = A/(x − 1) + B/(x + 2), then integrate each part. Use it only when the degree of the numerator is less than that of the denominator (otherwise divide first).
## 5. Integration by parts
= ∫ u v dx = u ∫ v dx − ∫ (u′ ∫ v dx) dx
Choose u by the ILATE order: Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential.
EG: Find ∫ x eˣ dx.
=> u = x (algebraic), v = eˣ
=> ∫ x eˣ dx = x eˣ − ∫ 1·eˣ dx = x eˣ − eˣ + C
- Special form: ∫ eˣ [f(x) + f′(x)] dx = eˣ f(x) + C.
## 6. Definite integrals
= ∫ₐᵇ f(x) dx = F(b) − F(a) (fundamental theorem of calculus)
Useful properties:
- ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx
- ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx
- ∫₋ₐᵃ f(x) dx = 2∫₀ᵃ f(x) dx if f is even; = 0 if f is odd
EG: Evaluate ∫₀^(π/2) sin x/(sin x + cos x) dx.
=> Call it I. Using x → π/2 − x: I = ∫₀^(π/2) cos x/(cos x + sin x) dx
=> Adding: 2I = ∫₀^(π/2) 1 dx = π/2, so I = π/4
MISTAKE: Forgetting "+ C" in indefinite integrals, or adding it to a definite integral. Indefinite: always + C; definite: never.
CHECK: Evaluate ∫₋₁¹ x³ dx without integrating. || x³ is an odd function, so the integral over [−1, 1] is 0.
RECAP: Basic formulas + substitution + partial fractions + by parts (ILATE).
RECAP: ∫ eˣ[f + f′] dx = eˣ f + C.
RECAP: ∫ₐᵇ f = F(b) − F(a); ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx.
RECAP: Even function: double the half; odd function: zero.`,
/* 7 Application of Integrals */
`> A definite integral adds up thin strips, so it can measure the area of a region bounded by curves and lines.
## 1. Area under a curve
FIG: math|5
= Area bounded by y = f(x), the x-axis and the lines x = a and x = b: A = ∫ₐᵇ y dx
= Area bounded by x = g(y), the y-axis and y = c, y = d: A = ∫꜀ᵈ x dy
If the curve lies below the x-axis, the integral comes out negative; take its absolute value. If part is above and part below, find the parts separately and add their absolute values.
## 2. Steps to follow
1) Draw a rough sketch and shade the required region. 2) Find the points where the curves meet the axes or each other. 3) Decide whether vertical (dx) or horizontal (dy) strips are easier. 4) Write the integral with correct limits and evaluate. 5) Use symmetry when you can (e.g. find one quarter and multiply by 4).
TIP: A neat, labelled sketch with the region shaded usually carries a mark of its own — never skip it.
## 3. Circle
EG: Find the area of the circle x² + y² = a².
=> In the first quadrant y = √(a² − x²), x from 0 to a
=> Quarter area = ∫₀ᵃ √(a² − x²) dx = [(x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a)]₀ᵃ = πa²/4
=> Whole circle = 4 × πa²/4 = πa²
## 4. Ellipse
FIG: math|6
EG: Find the area of the ellipse x²/a² + y²/b² = 1.
=> In the first quadrant y = (b/a)√(a² − x²)
=> Quarter area = (b/a) × πa²/4 = πab/4, so whole area = πab
## 5. Parabola and line
EG: Find the area bounded by the parabola y² = 4x, the x-axis and the line x = 1 (in the first quadrant).
=> y = 2√x in the first quadrant
=> Area = ∫₀¹ 2√x dx = 2 × (2/3)[x^(3/2)]₀¹ = 4/3 square units
MISTAKE: Using the wrong limits — limits must be the x-values (for dx) or y-values (for dy) of the boundary of the shaded region, found from the sketch.
CHECK: Find the area bounded by y = x, the x-axis and x = 2. || ∫₀² x dx = [x²/2]₀² = 2 square units (a triangle with base 2 and height 2).
RECAP: Area = ∫ₐᵇ y dx (vertical strips) or ∫ x dy (horizontal strips).
RECAP: Sketch, find intersection points, choose strips, integrate.
RECAP: Circle πa²; ellipse πab — use symmetry (4 × quarter).
RECAP: Take absolute values for parts below the axis.`,
/* 8 Differential Equations */
`> A differential equation links a function with its derivatives. Solving it means finding the function — it is how scientists model growth, cooling and motion.
## 1. Order and degree
- Order: the highest derivative that appears.
- Degree: the power of the highest-order derivative, when the equation is a polynomial in its derivatives.
EG: Find the order and degree of (d²y/dx²)³ + (dy/dx)⁴ + y = 0.
=> Highest derivative is d²y/dx², so order = 2
=> Its power is 3, so degree = 3
MISTAKE: Giving a degree for equations like d²y/dx² + sin(dy/dx) = 0. They are not polynomials in the derivatives, so the degree is not defined.
## 2. General and particular solutions
A general solution contains arbitrary constants (as many as the order). A particular solution is found by using given conditions to fix the constants.
## 3. Variables separable
If the equation can be written f(y) dy = g(x) dx, integrate both sides.
EG: Solve dy/dx = xy.
=> dy/y = x dx
=> log|y| = x²/2 + C, so y = A e^(x²/2)
## 4. Homogeneous equations
dy/dx = F(x, y) is homogeneous if F(λx, λy) = F(x, y) (it can be written as a function of y/x). Put y = vx, so dy/dx = v + x dv/dx, then separate the variables.
EG: Solve dy/dx = (x + y)/x.
=> Put y = vx: v + x dv/dx = 1 + v ⇒ x dv/dx = 1
=> dv = dx/x ⇒ v = log|x| + C ⇒ y = x log|x| + Cx
## 5. Linear differential equations
= Form: dy/dx + Py = Q (P, Q functions of x only)
= Integrating factor IF = e^(∫P dx); solution: y × IF = ∫ (Q × IF) dx + C
EG: Solve dy/dx + y = eˣ.
=> P = 1, IF = eˣ
=> y eˣ = ∫ e²ˣ dx = e²ˣ/2 + C, so y = eˣ/2 + Ce⁻ˣ
TIP: Before solving, decide the type in this order: can I separate the variables? Is it homogeneous? Is it linear in y (or in x)? Then use that method.
REAL: Newton's law of cooling, population growth and radioactive-like decay are all described by dy/dt = ky, whose solution is y = y₀e^(kt).
CHECK: What is the integrating factor of dy/dx + (1/x)y = x²? || IF = e^(∫(1/x)dx) = e^(log x) = x.
RECAP: Order = highest derivative; degree = its power (if polynomial).
RECAP: Separable: f(y)dy = g(x)dx; homogeneous: y = vx.
RECAP: Linear: dy/dx + Py = Q, IF = e^(∫P dx), y·IF = ∫Q·IF dx + C.
RECAP: Number of arbitrary constants = order.`,
/* 9 Vector Algebra */
`> A vector has both size (magnitude) and direction, like a force or a velocity. Vector algebra lets us add them and multiply them in two different ways.
## 1. Basics
- Position vector of P(x, y, z): r = x î + y ĵ + z k̂; magnitude |r| = √(x² + y² + z²).
- Unit vector in the direction of a: â = a/|a|.
- Vector from A to B: AB = (position vector of B) − (position vector of A).
- Direction ratios of r are x, y, z; direction cosines are x/|r|, y/|r|, z/|r|.
## 2. Addition and scalar multiplication
FIG: math|7
- Triangle law and parallelogram law give a + b.
- a + b = b + a, (a + b) + c = a + (b + c).
- ka has magnitude |k||a|; it points the same way if k > 0 and opposite if k < 0.
- Section formula: the point dividing AB internally in ratio m : n has position vector (mb + na)/(m + n).
## 3. Dot (scalar) product
= a·b = |a||b| cos θ = a₁b₁ + a₂b₂ + a₃b₃
FIG: math|8
- a·b = 0 ⇔ a ⊥ b (for non-zero vectors).
- a·a = |a|²; î·î = 1, î·ĵ = 0.
- Projection of a on b = (a·b)/|b|.
EG: Find the angle between a = î + ĵ and b = î − ĵ + 2k̂.
=> a·b = 1 − 1 + 0 = 0
=> So cos θ = 0 and θ = 90° (the vectors are perpendicular)
## 4. Cross (vector) product
= a × b = |a||b| sin θ n̂ (n̂ perpendicular to both, by the right-hand rule)
= a × b = |î ĵ k̂; a₁ a₂ a₃; b₁ b₂ b₃|
- a × b = −(b × a) — the order matters.
- a × b = 0 ⇔ a ∥ b.
- î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ.
- |a × b| = area of the parallelogram with sides a and b; area of a triangle = ½|a × b|.
EG: Find the area of the parallelogram with adjacent sides a = 2î + ĵ and b = î + 3ĵ.
=> a × b = |î ĵ k̂; 2 1 0; 1 3 0| = (6 − 1)k̂ = 5k̂
=> Area = |a × b| = 5 square units
MISTAKE: Writing a·b as a vector or a × b as a number. Dot product gives a scalar; cross product gives a vector.
CHECK: If |a| = 3, |b| = 4 and a·b = 6, find the angle between them. || cos θ = 6/(3 × 4) = ½, so θ = 60°.
RECAP: â = a/|a|; AB = b − a; section formula (mb + na)/(m + n).
RECAP: a·b = |a||b|cos θ = Σaᵢbᵢ; zero ⇔ perpendicular.
RECAP: a × b = |a||b|sin θ n̂ (determinant); zero ⇔ parallel.
RECAP: |a × b| = parallelogram area; ½|a × b| = triangle area.`,
/* 10 Three Dimensional Geometry */
`> This chapter describes lines in space using direction cosines and vectors, and finds angles and shortest distances between lines.
## 1. Direction cosines and direction ratios
If a line makes angles α, β, γ with the x-, y- and z-axes, its direction cosines are l = cos α, m = cos β, n = cos γ.
FIG: math|9
= l² + m² + n² = 1
- Direction ratios a, b, c are any numbers proportional to l, m, n: l = a/√(a² + b² + c²), and so on.
- For the line through (x₁, y₁, z₁) and (x₂, y₂, z₂), direction ratios are x₂ − x₁, y₂ − y₁, z₂ − z₁.
## 2. Equation of a line
- Through a point with position vector a, parallel to vector b: r = a + λb (vector form).
= Cartesian form: (x − x₁)/a = (y − y₁)/b = (z − z₁)/c
- Through two points a and b: r = a + λ(b − a).
EG: Write the equation of the line through (1, 2, 3) parallel to 2î − ĵ + 4k̂.
=> Vector form: r = (î + 2ĵ + 3k̂) + λ(2î − ĵ + 4k̂)
=> Cartesian form: (x − 1)/2 = (y − 2)/(−1) = (z − 3)/4
## 3. Angle between two lines
= cos θ = |a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁² + b₁² + c₁²) √(a₂² + b₂² + c₂²))
- Perpendicular: a₁a₂ + b₁b₂ + c₁c₂ = 0. Parallel: a₁/a₂ = b₁/b₂ = c₁/c₂.
## 4. Skew lines and shortest distance
Skew lines are lines in space that neither meet nor are parallel. The shortest distance between them is along the common perpendicular.
FIG: math|10
= d = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|
= Parallel lines r = a₁ + λb, r = a₂ + μb: d = |b × (a₂ − a₁)| / |b|
If d = 0, the lines intersect.
TIP: For shortest-distance questions, write a₁, b₁, a₂, b₂ clearly first, then find b₁ × b₂, then a₂ − a₁, then the dot product. Most mistakes come from mixing these up.
MISTAKE: Forgetting the absolute value in the shortest-distance formula and giving a negative distance.
CHECK: Are the lines with direction ratios 1, 2, 3 and −2, −4, −6 parallel or perpendicular? || Parallel, because 1/−2 = 2/−4 = 3/−6.
RECAP: l² + m² + n² = 1; direction ratios ∝ direction cosines.
RECAP: Line: r = a + λb; (x − x₁)/a = (y − y₁)/b = (z − z₁)/c.
RECAP: Angle: cos θ = |Σa₁a₂| / (product of lengths).
RECAP: Shortest distance d = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|.`,
/* 11 Linear Programming */
`> Linear programming finds the best (maximum or minimum) value of a quantity like profit or cost when there are limits on resources. In Class 12 it is done by drawing graphs.
## 1. The words
- Decision variables: the unknowns, usually x and y (x ≥ 0, y ≥ 0).
- Objective function: the quantity to maximise or minimise, Z = ax + by.
- Constraints: linear inequalities that the variables must satisfy.
- Feasible region: the region where all constraints are true together. Every point in it is a feasible solution; the best one is the optimal solution.
## 2. Corner point method
FIG: math|11
1) Draw each constraint as a line (find its two intercepts) and shade the side that satisfies it (test with the origin).
2) Find the feasible region and its corner points (solve pairs of equations where lines meet).
3) Find Z at each corner point.
4) For a bounded region, the largest value is the maximum and the smallest is the minimum.
5) For an unbounded region, if M is the largest value, check whether the half-plane ax + by > M has any point in common with the region. If not, M is the maximum (similarly for minimum with < m).
EG: Maximise Z = 3x + 2y subject to x + 2y ≤ 10, 3x + y ≤ 15, x, y ≥ 0.
=> Corner points: O(0, 0), A(5, 0), B(4, 3), C(0, 5)
=> Z: O → 0, A → 15, B → 18, C → 10
=> Maximum Z = 18 at x = 4, y = 3
TIP: Present the corner points and the value of Z at each in a neat table — it makes your answer easy to check and is what examiners expect.
MISTAKE: Declaring a maximum for an unbounded region without checking the extra half-plane condition. The maximum may not exist.
REAL: A factory uses LPP to decide how many chairs and tables to make each week to earn the most profit with limited wood and labour hours.
CHECK: If Z has the same maximum value at two corner points, what does it mean? || Every point on the line segment joining those two corners also gives the same maximum — there are infinitely many optimal solutions.
RECAP: Objective function + constraints + non-negativity.
RECAP: Feasible region = common shaded region.
RECAP: Optimum at a corner point (bounded region).
RECAP: Unbounded region: check the half-plane condition.`,
/* 12 Probability */
`> Probability measures chance. This chapter is about probability when we already know something has happened (conditional probability), Bayes' theorem, and the average value of a random quantity.
## 1. Conditional probability
The probability of E when we know F has happened:
= P(E|F) = P(E ∩ F)/P(F), P(F) ≠ 0
- P(S|F) = P(F|F) = 1; P(E′|F) = 1 − P(E|F).
EG: Two coins are tossed. Find the probability of two heads given that at least one is a head.
=> F = {HH, HT, TH}, E ∩ F = {HH}
=> P(E|F) = (1/4)/(3/4) = 1/3
## 2. Multiplication rule and independent events
= P(E ∩ F) = P(E) P(F|E) = P(F) P(E|F)
- E and F are independent if P(E ∩ F) = P(E) P(F); then P(E|F) = P(E).
- If E and F are independent, so are E and F′, E′ and F, E′ and F′.
MISTAKE: Mixing up independent and mutually exclusive events. Mutually exclusive events cannot happen together (P(E ∩ F) = 0); independent events do not affect each other's chances. Two events with non-zero probabilities cannot be both.
## 3. Total probability and Bayes' theorem
If E₁, E₂, …, Eₙ are mutually exclusive and together cover all outcomes (a partition), then for any event A:
= P(A) = P(E₁)P(A|E₁) + P(E₂)P(A|E₂) + … (total probability)
= P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ) / Σ P(Eⱼ)P(A|Eⱼ) (Bayes' theorem)
Bayes' theorem works backwards: from the result A, it finds the chance of each cause.
FIG: math|12
TIP: Draw a tree diagram for every Bayes' question: causes on the first branches, the event on the second. Multiply along branches and add the ones you need.
## 4. Random variables and their distributions
A random variable X is a number assigned to each outcome of an experiment (e.g. the number of heads in 3 tosses). Its probability distribution lists every value xᵢ with its probability pᵢ, where every pᵢ ≥ 0 and Σpᵢ = 1.
= Mean (expectation) E(X) = Σ xᵢ pᵢ
EG: Find the mean number of heads when two coins are tossed.
=> X = 0, 1, 2 with probabilities 1/4, 1/2, 1/4
=> E(X) = 0 × 1/4 + 1 × 1/2 + 2 × 1/4 = 1
CHECK: P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. Are A and B independent? || Yes, because P(A)P(B) = 0.5 × 0.4 = 0.2 = P(A ∩ B).
RECAP: P(E|F) = P(E ∩ F)/P(F).
RECAP: Independent: P(E ∩ F) = P(E)P(F); not the same as mutually exclusive.
RECAP: Total probability and Bayes' theorem (use a tree).
RECAP: Distribution: Σp = 1; mean E(X) = Σxp.`
];
