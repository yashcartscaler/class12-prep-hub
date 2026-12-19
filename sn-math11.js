/* Simple notes: Class 11 MATHS — each chapter of the current (rationalised) NCERT book explained in easy words, with
   formula boxes, worked examples, exam tips, common mistakes, check-yourself questions and a quick recap. Topics follow
   the CBSE 2026-27 Class XI syllabus; a few extra results are clearly marked "Good to know (not in the CBSE board exam
   syllabus)". Same markup as sn-math.js. */
window.SNX=window.SNX||{};
SNX.math11=[
/* 0 Sets */
`> A set is a well-defined collection of objects. This chapter covers ways of writing sets, kinds of sets, subsets and intervals, Venn diagrams, and the operations union, intersection, difference and complement.
## 1. Sets and how to write them
- A set must be well defined: for any object we can say clearly whether it belongs. "The vowels of English" is a set; "five famous writers" is not, because "famous" means different things to different people.
- a ∈ A means a belongs to A; b ∉ A means it does not. Standard sets: N (natural numbers), Z (integers), Q (rational numbers), R (real numbers).
- Roster form lists the elements: {a, e, i, o, u}. Set-builder form states the common property: {x : x is a vowel of English}. In roster form each element is written once, and order does not matter.
## 2. Kinds of sets
- Empty (null) set φ or { }: no elements, e.g. {x : x is a natural number less than 1}. Singleton: exactly one element.
- Finite set: its elements can be counted; n(A) is the number of elements. Infinite set: otherwise (the set of natural numbers).
- Equal sets have exactly the same elements: {1, 2, 3} = {3, 1, 2}.
## 3. Subsets and intervals
- A ⊂ B if every element of A is also an element of B. Every set is a subset of itself, and φ is a subset of every set. If A ⊂ B and B ⊂ A, then A = B.
- N ⊂ Z ⊂ Q ⊂ R; the irrational numbers are T = R − Q.
- A set with n elements has 2ⁿ subsets (good to know: the set of all subsets is called its power set).
- Intervals (subsets of R): open (a, b) = {x : a < x < b}; closed [a, b] = {x : a ≤ x ≤ b}; half-open [a, b) and (a, b]. Each has length b − a.
- Universal set U: the large set that contains all the sets being discussed.
## 4. Venn diagrams and operations
- In a Venn diagram the universal set is a rectangle and the other sets are circles inside it.
= A ∪ B = {x : x ∈ A or x ∈ B};   A ∩ B = {x : x ∈ A and x ∈ B};   A − B = {x : x ∈ A and x ∉ B}
- Disjoint sets have no common element: A ∩ B = φ.
- Laws: A ∪ B = B ∪ A and A ∩ B = B ∩ A (commutative); (A ∪ B) ∪ C = A ∪ (B ∪ C) (associative); A ∪ φ = A and A ∩ U = A (identity); A ∪ A = A (idempotent); A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) (distributive).
## 5. Complement
= A′ = U − A = {x : x ∈ U and x ∉ A}
- A ∪ A′ = U;  A ∩ A′ = φ;  (A′)′ = A;  U′ = φ and φ′ = U.
= De Morgan's laws: (A ∪ B)′ = A′ ∩ B′;   (A ∩ B)′ = A′ ∪ B′
EG: U = {1, 2, 3, 4, 5, 6, 7, 8}, A = {1, 2, 3, 4} and B = {3, 4, 5, 6}. Find A ∪ B, A ∩ B, A − B and (A ∪ B)′.
=> A ∪ B = {1, 2, 3, 4, 5, 6};  A ∩ B = {3, 4}
=> A − B = {1, 2};  (A ∪ B)′ = {7, 8}
=> Check De Morgan: A′ = {5, 6, 7, 8} and B′ = {1, 2, 7, 8}, so A′ ∩ B′ = {7, 8} = (A ∪ B)′ ✓
- Good to know (for counting problems): n(A ∪ B) = n(A) + n(B) − n(A ∩ B).
TIP: Draw a Venn diagram and shade the region — set identities become easy to see and check.
MISTAKE: Writing {φ} for the empty set. {φ} is a set with one element (φ itself); the empty set is φ or { }.
CHECK: How many subsets does {a, b, c} have? || 2³ = 8, including φ and the set itself.
RECAP: Well-defined collections; roster and set-builder forms; N, Z, Q, R.
RECAP: Empty, singleton, finite, infinite and equal sets; subsets; 2ⁿ subsets.
RECAP: Intervals (a, b), [a, b], [a, b), (a, b]; universal set; Venn diagrams.
RECAP: Union, intersection, difference, complement; De Morgan's laws.`,
/* 1 Relations and Functions */
`> This chapter uses ordered pairs to define relations and functions, and introduces the real functions you will graph and use all through calculus.
## 1. Cartesian product
- An ordered pair (a, b) has a fixed order: (1, 2) ≠ (2, 1). (a, b) = (c, d) only if a = c and b = d.
= A × B = {(a, b) : a ∈ A, b ∈ B};   n(A × B) = n(A) × n(B)
- If A or B is empty, A × B is empty. R × R is the coordinate plane; R × R × R is three-dimensional space.
EG: If A = {1, 2} and B = {x, y, z}, find A × B and n(A × B).
=> A × B = {(1, x), (1, y), (1, z), (2, x), (2, y), (2, z)}
=> n(A × B) = 2 × 3 = 6
## 2. Relations
- A relation R from A to B is any subset of A × B. If (a, b) ∈ R, then b is the image of a.
- Domain: the set of all first elements; range: the set of all second elements (the images); co-domain: the whole of B. The range is a subset of the co-domain.
- If n(A) = p and n(B) = q, there are 2^(pq) relations from A to B.
- A relation can be shown in roster form, set-builder form or as an arrow diagram.
## 3. Functions
- A function f from A to B is a relation in which every element of A has exactly one image in B. We write f : A → B and y = f(x).
- In an arrow diagram, exactly one arrow leaves each element of A (two elements may share the same image).
- A real-valued function has its range in R; a real function has both its domain and range in R.
## 4. Standard real functions and their graphs
- Identity f(x) = x (a straight line through the origin at 45°); constant f(x) = c (a horizontal line); polynomial f(x) = a₀ + a₁x + … + aₙxⁿ (n a non-negative integer); rational f(x) = p(x)/q(x) with q(x) ≠ 0.
- Modulus f(x) = |x| (x for x ≥ 0, −x for x < 0): a V-shaped graph with range [0, ∞).
- Signum f(x) = |x|/x for x ≠ 0 and 0 at x = 0: it is 1 for x > 0 and −1 for x < 0; range {−1, 0, 1}.
- Greatest integer function f(x) = [x], the greatest integer not more than x: [2.7] = 2, [−1.2] = −2; its graph looks like a staircase.
- Exponential f(x) = aˣ (a > 0, a ≠ 1): domain R, range (0, ∞). Logarithmic f(x) = logₐ x: domain (0, ∞), range R.
## 5. Algebra of real functions
= (f + g)(x) = f(x) + g(x);   (f − g)(x) = f(x) − g(x);   (fg)(x) = f(x)·g(x);   (f/g)(x) = f(x)/g(x), g(x) ≠ 0
EG: f(x) = x² and g(x) = 2x + 1. Find (f + g)(2) and (f/g)(x).
=> (f + g)(2) = 4 + 5 = 9
=> (f/g)(x) = x² / (2x + 1), for x ≠ −1/2
- To find a domain, remove the values that make a denominator zero or put a negative number under an even root. For f(x) = 1/(x − 3), the domain is R − {3}.
TIP: To test whether a relation is a function, check that no first element appears twice with different second elements.
MISTAKE: Saying [−1.2] = −1. The greatest integer not more than −1.2 is −2.
CHECK: If n(A) = 2 and n(B) = 3, how many relations are there from A to B? || 2^(2 × 3) = 2⁶ = 64.
RECAP: Ordered pairs; A × B; n(A × B) = n(A)·n(B).
RECAP: A relation is a subset of A × B; domain, range, co-domain; 2^(pq) relations.
RECAP: A function gives each element of its domain exactly one image.
RECAP: Identity, constant, polynomial, rational, modulus, signum, greatest integer, exponential and logarithmic functions; f ± g, fg, f/g.`,
/* 2 Trigonometric Functions */
`> Trigonometry now goes beyond triangles to angles of any size. This chapter covers degrees and radians, trigonometric functions on the unit circle, their signs, domains, ranges and graphs, and the important sum, difference and multiple-angle identities.
## 1. Angles
- An angle is positive when measured anticlockwise and negative when clockwise. One complete turn = 360° = 2π radians.
- One radian is the angle at the centre made by an arc equal in length to the radius. Arc length l = rθ (θ in radians).
= π radians = 180°;   1 radian ≈ 57°16′;   1° = π/180 radian ≈ 0.01746 radian
EG: Convert 40°20′ into radians, and 3 radians into degrees.
=> 40°20′ = 40⅓° = (121/3) × (π/180) = 121π/540 radian
=> 3 radians = 3 × 180/π ≈ 171.9°
## 2. Functions on the unit circle
- If angle θ takes us to the point (x, y) on the unit circle, then cos θ = x and sin θ = y. So sin²θ + cos²θ = 1 for every θ.
- tan θ = sin θ/cos θ, cot θ = cos θ/sin θ, sec θ = 1/cos θ, cosec θ = 1/sin θ. Also 1 + tan²θ = sec²θ and 1 + cot²θ = cosec²θ.
- sin θ = 0 when θ = nπ; cos θ = 0 when θ = (2n + 1)π/2, n any integer.
## 3. Signs, domains and ranges
- Signs: quadrant I all positive; II sin and cosec positive; III tan and cot positive; IV cos and sec positive.
- sin and cos: domain R, range [−1, 1], period 2π. tan: domain R except odd multiples of π/2, range R, period π.
- sin(−x) = −sin x, cos(−x) = cos x, tan(−x) = −tan x.
- Allied angles: sin(π/2 − x) = cos x, cos(π/2 − x) = sin x; sin(π − x) = sin x, cos(π − x) = −cos x; sin(π + x) = −sin x, cos(π + x) = −cos x; sin(2π − x) = −sin x, cos(2π − x) = cos x.
## 4. Sum and difference formulas
= sin(x ± y) = sin x cos y ± cos x sin y
= cos(x ± y) = cos x cos y ∓ sin x sin y
= tan(x ± y) = (tan x ± tan y) / (1 ∓ tan x tan y);   cot(x + y) = (cot x cot y − 1) / (cot y + cot x)
EG: Find the exact value of sin 15°.
=> sin 15° = sin(45° − 30°) = sin 45° cos 30° − cos 45° sin 30°
=> = (1/√2)(√3/2) − (1/√2)(1/2) = (√3 − 1)/(2√2)
## 5. Multiple angles
= sin 2x = 2 sin x cos x = 2 tan x/(1 + tan²x)
= cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x = (1 − tan²x)/(1 + tan²x);   tan 2x = 2 tan x/(1 − tan²x)
= sin 3x = 3 sin x − 4 sin³x;   cos 3x = 4 cos³x − 3 cos x;   tan 3x = (3 tan x − tan³x)/(1 − 3 tan²x)
## 6. Sum-to-product and product-to-sum
= sin x + sin y = 2 sin((x + y)/2) cos((x − y)/2);   sin x − sin y = 2 cos((x + y)/2) sin((x − y)/2)
= cos x + cos y = 2 cos((x + y)/2) cos((x − y)/2);   cos x − cos y = −2 sin((x + y)/2) sin((x − y)/2)
- 2 sin x cos y = sin(x + y) + sin(x − y);  2 cos x cos y = cos(x + y) + cos(x − y);  2 sin x sin y = cos(x − y) − cos(x + y).
TIP: Learn the values at 0°, 30°, 45°, 60° and 90° first; other standard angles follow from the allied-angle rules.
MISTAKE: Writing sin(x + y) = sin x + sin y. Use sin x cos y + cos x sin y.
CHECK: In which quadrant are both sin and cos negative? || The third quadrant — only tan and cot are positive there.
RECAP: Positive and negative angles; π radians = 180°; l = rθ.
RECAP: Unit circle definitions; sin²x + cos²x = 1; signs by quadrant; domains, ranges and periods.
RECAP: sin(x ± y), cos(x ± y), tan(x ± y).
RECAP: sin 2x, cos 2x, tan 2x, sin 3x, cos 3x, tan 3x; sum-to-product formulas.`,
/* 3 Complex Numbers and Quadratic Equations */
`> Some quadratic equations, like x² + 1 = 0, have no real solution. This chapter introduces the number i = √−1, complex numbers and their algebra, the modulus and conjugate, and the Argand plane.
## 1. Complex numbers
- i = √−1, so i² = −1. Powers of i repeat in fours: i³ = −i and i⁴ = 1. For any integer k: i^(4k) = 1, i^(4k+1) = i, i^(4k+2) = −1, i^(4k+3) = −i.
- A complex number is z = a + ib with a, b real: a = Re z (real part), b = Im z (imaginary part). a + ib = c + id only if a = c and b = d.
- If b = 0 the number is real; if a = 0 and b ≠ 0 it is purely imaginary.
## 2. Algebra of complex numbers
= (a + ib) ± (c + id) = (a ± c) + i(b ± d)
= (a + ib)(c + id) = (ac − bd) + i(ad + bc)
- Addition and multiplication are closed, commutative and associative; 0 is the additive identity and 1 the multiplicative identity, and every non-zero z has a multiplicative inverse.
= 1/(a + ib) = (a − ib)/(a² + b²)   (multiply top and bottom by the conjugate)
- Identities such as (z₁ + z₂)² = z₁² + 2z₁z₂ + z₂² still hold. But √a × √b = √(ab) is not true when a and b are both negative.
EG: Write (3 + 2i)/(1 − i) in the form a + ib.
=> Multiply by (1 + i)/(1 + i): (3 + 2i)(1 + i)/(1 + 1) = (3 + 3i + 2i + 2i²)/2
=> = (1 + 5i)/2 = 1/2 + (5/2)i
## 3. Modulus and conjugate
= z̄ = a − ib;   |z| = √(a² + b²);   z·z̄ = |z|²;   z⁻¹ = z̄/|z|²
- |z₁z₂| = |z₁||z₂|;  |z₁/z₂| = |z₁|/|z₂|;  the conjugate of z₁ ± z₂ is z̄₁ ± z̄₂, and of z₁z₂ is z̄₁z̄₂.
## 4. Argand plane
- z = x + iy is shown as the point (x, y): the x-axis is the real axis and the y-axis the imaginary axis. |z| is the distance of the point from the origin.
- z̄ is the mirror image of z in the real axis.
## 5. Good to know (not in the CBSE board exam syllabus; useful for JEE)
- Polar form: z = r(cos θ + i sin θ), where r = |z| and θ is the argument (principal value in (−π, π]).
- A real quadratic ax² + bx + c = 0 with D = b² − 4ac < 0 has the complex roots x = (−b ± i√(4ac − b²))/2a, a conjugate pair.
TIP: To simplify a fraction with complex numbers, multiply the numerator and denominator by the conjugate of the denominator.
MISTAKE: Writing √(−4) × √(−9) = √36 = 6. In fact √(−4) × √(−9) = (2i)(3i) = 6i² = −6.
CHECK: Find i¹⁰³. || 103 = 4 × 25 + 3, so i¹⁰³ = i³ = −i.
RECAP: i² = −1; powers of i repeat every 4.
RECAP: z = a + ib; real and imaginary parts; equality; addition, multiplication, division.
RECAP: Conjugate a − ib; modulus √(a² + b²); z·z̄ = |z|²; inverse z̄/|z|².
RECAP: Argand plane: real and imaginary axes; |z| = distance from the origin.`,
/* 4 Linear Inequalities */
`> An inequality compares two expressions using <, >, ≤ or ≥. This chapter shows how to solve linear inequalities in one variable and show the solutions on a number line.
## 1. Basics
- Examples: 4x + 1 < 13 (strict) and 2x − 3 ≥ 9 (slack). In a linear inequality the variable appears only to the power 1.
- A solution is a value of the variable that makes the inequality true; all such values form the solution set.
## 2. Rules for solving
- Rule 1: the same number may be added to (or subtracted from) both sides without changing the sign of the inequality.
- Rule 2: both sides may be multiplied (or divided) by the same positive number without changing the sign. Multiplying or dividing by a negative number reverses the sign: < becomes >, ≤ becomes ≥.
EG: Solve 4x + 1 < 13 when x is (a) a natural number, (b) a real number.
=> 4x < 12, so x < 3
=> (a) x ∈ {1, 2};  (b) x ∈ (−∞, 3)
EG: Solve −2x + 3 ≥ 9 for real x.
=> −2x ≥ 6; dividing by −2 reverses the sign: x ≤ −3
=> Solution set (−∞, −3]
## 3. Number line
- A hollow circle marks an endpoint that is not included (< or >); a filled dot marks one that is included (≤ or ≥). Shade the part of the line that contains the solutions.
## 4. Fractions, double inequalities and word problems
- Clear fractions by multiplying both sides by the LCM of the denominators (a positive number).
EG: Solve (x − 2)/3 ≤ (x + 1)/4 for real x.
=> Multiply by 12: 4(x − 2) ≤ 3(x + 1), so 4x − 8 ≤ 3x + 3
=> x ≤ 11: solution set (−∞, 11]
- A double inequality is solved in one go: −5 ≤ 2x + 1 < 7 gives −6 ≤ 2x < 6, so −3 ≤ x < 3, that is x ∈ [−3, 3).
- In word problems "at least" means ≥ and "at most" means ≤.
EG: A batter scored 45 and 62 runs in two matches. How many runs must he score in the third to average at least 50?
=> (45 + 62 + x)/3 ≥ 50, so 107 + x ≥ 150
=> x ≥ 43 runs
- Good to know (not in the CBSE board exam syllabus): inequalities in two variables are solved graphically by shading a half-plane; this idea is used in linear programming in Class 12.
TIP: Whenever you multiply or divide by a negative number, flip the inequality sign in the same step.
MISTAKE: Dividing −3x > 6 by −3 and writing x > −2. The sign must reverse: x < −2.
CHECK: Solve 5 − 2x ≤ 1 for real x. || −2x ≤ −4, so x ≥ 2: the solution set is [2, ∞).
RECAP: Strict (<, >) and slack (≤, ≥) inequalities; solution set.
RECAP: Add or subtract freely; multiplying or dividing by a negative number reverses the sign.
RECAP: Number line: hollow circle = not included, filled dot = included.
RECAP: Fractions (multiply by the LCM), double inequalities, word problems.`,
/* 5 Permutations and Combinations */
`> This chapter is about counting without listing: the fundamental principle of counting, factorials, permutations (arrangements, where order matters) and combinations (selections, where order does not matter).
## 1. Fundamental principle of counting
- If one event can happen in m ways and, after it, a second event can happen in n ways, the two together can happen in m × n ways. The idea extends to any number of events.
EG: How many 3-digit numbers can be made from the digits 1 to 5 if (a) digits may repeat, (b) digits may not repeat?
=> (a) 5 × 5 × 5 = 125
=> (b) 5 × 4 × 3 = 60
## 2. Factorial
= n! = 1 × 2 × 3 × … × n;   0! = 1;   n! = n × (n − 1)!
## 3. Permutations (order matters)
= ⁿPᵣ = n!/(n − r)!   (0 ≤ r ≤ n);   ⁿPₙ = n!
- If repetition is allowed, r places can be filled from n objects in nʳ ways.
- If some objects are alike: n objects, of which p are of one kind and q of another (the rest all different), can be arranged in n!/(p! q!) ways.
EG: In how many ways can the letters of the word LEVEL be arranged?
=> 5 letters: L twice, E twice, V once
=> Arrangements = 5!/(2! × 2!) = 120/4 = 30
## 4. Combinations (order does not matter)
= ⁿCᵣ = n!/(r!(n − r)!);   ⁿPᵣ = ⁿCᵣ × r!
- ⁿCᵣ = ⁿCₙ₋ᵣ;  ⁿC₀ = ⁿCₙ = 1;  ⁿCₐ = ⁿC_b means a = b or a + b = n.
- Pascal's rule: ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ.
EG: A committee of 3 is chosen from 5 boys and 4 girls so that it has exactly 2 girls. In how many ways can this be done?
=> Choose 2 girls from 4: ⁴C₂ = 6;  choose 1 boy from 5: ⁵C₁ = 5
=> Total = 6 × 5 = 30 ways
## 5. Arrangement or selection?
- Words like "arrange", "order", "rank" and "numbers formed" point to permutations. "Choose", "select", "team", "committee" and "group" point to combinations.
- To select and then arrange, multiply ⁿCᵣ by r!.
TIP: Ask yourself: "Does changing the order give a new outcome?" If yes, use permutations; if no, use combinations.
MISTAKE: Forgetting that 0! = 1. That is why ⁿPₙ = n!/0! = n!.
CHECK: If ⁿC₈ = ⁿC₂, find n. || 8 ≠ 2, so 8 + 2 = n, giving n = 10.
RECAP: Fundamental principle: m × n ways.
RECAP: n!; 0! = 1.
RECAP: ⁿPᵣ = n!/(n − r)!; with repetition nʳ; alike objects n!/(p! q!).
RECAP: ⁿCᵣ = n!/(r!(n − r)!); ⁿCᵣ = ⁿCₙ₋ᵣ; Pascal's rule; ⁿPᵣ = r!·ⁿCᵣ.`,
/* 6 Binomial Theorem */
`> The binomial theorem gives a quick way to expand (a + b)ⁿ for any positive integer n, without multiplying the brackets one by one.
## 1. Pascal's triangle
- The coefficients of (a + b)ⁿ for n = 0, 1, 2, … form Pascal's triangle: each row starts and ends with 1, and every other number is the sum of the two numbers just above it.
- Rows: 1;  1 1;  1 2 1;  1 3 3 1;  1 4 6 4 1;  1 5 10 10 5 1.
## 2. The theorem
= (a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² + … + ⁿCₙ₋₁abⁿ⁻¹ + ⁿCₙbⁿ
- There are n + 1 terms. The power of a falls from n to 0 while the power of b rises from 0 to n; in every term the two powers add up to n.
- The numbers ⁿCᵣ are the binomial coefficients — exactly the numbers in row n of Pascal's triangle.
- The statement and proof for positive integer n are in the syllabus; learn the proof as given in your NCERT book.
## 3. Special cases
= (a − b)ⁿ = ⁿC₀aⁿ − ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² − … + (−1)ⁿ ⁿCₙbⁿ
= (1 + x)ⁿ = ⁿC₀ + ⁿC₁x + ⁿC₂x² + … + ⁿCₙxⁿ
- Putting x = 1 gives ⁿC₀ + ⁿC₁ + … + ⁿCₙ = 2ⁿ.
EG: Expand (x + 2)⁴.
=> Coefficients from row 4: 1, 4, 6, 4, 1
=> (x + 2)⁴ = x⁴ + 4x³(2) + 6x²(2²) + 4x(2³) + 2⁴ = x⁴ + 8x³ + 24x² + 32x + 16
## 4. Simple applications
EG: Find (1.01)⁵ correct to four decimal places.
=> (1 + 0.01)⁵ = 1 + 5(0.01) + 10(0.01)² + 10(0.01)³ + … = 1 + 0.05 + 0.001 + 0.00001 + …
=> ≈ 1.0510 (the remaining terms are far too small to matter)
EG: Show that 11⁹ − 1 is divisible by 10.
=> 11⁹ = (1 + 10)⁹ = 1 + ⁹C₁(10) + ⁹C₂(10²) + … + 10⁹
=> 11⁹ − 1 = 10[⁹C₁ + ⁹C₂(10) + … + 10⁸], a multiple of 10
- Good to know (not in the CBSE board exam syllabus; useful for JEE): the general term is T_(r+1) = ⁿCᵣ aⁿ⁻ʳ bʳ, and for even n the middle term is T_(n/2 + 1).
TIP: Write the Pascal row first, then fill in the falling powers of the first term and the rising powers of the second.
MISTAKE: Forgetting to raise the number in the second term to its power: in (x + 2)⁴ the third term is 6x²(2²) = 24x², not 12x².
CHECK: How many terms are there in the expansion of (a + b)⁷? || n + 1 = 8 terms.
RECAP: Pascal's triangle: each number is the sum of the two above it.
RECAP: (a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ; n + 1 terms; powers add up to n.
RECAP: (a − b)ⁿ has alternate signs; Σ ⁿCᵣ = 2ⁿ.
RECAP: Uses: expansions, approximations like (1.01)⁵, divisibility.`,
/* 7 Sequences and Series */
`> A sequence is a list of numbers in a definite order; a series is the sum of its terms. This chapter recalls arithmetic progressions and the arithmetic mean, and covers geometric progressions, their sums (including the infinite G.P.), the geometric mean and the relation between A.M. and G.M.
## 1. Sequences and series
- A sequence can be finite or infinite; aₙ is its nth (general) term. A series is a₁ + a₂ + a₃ + …, written with sigma notation as Σ aₖ.
- Fibonacci sequence: 1, 1, 2, 3, 5, 8, … — each term after the second is the sum of the two before it.
## 2. A.P. and arithmetic mean (recall)
= A.P.: aₙ = a + (n − 1)d;   Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)
- The arithmetic mean of a and b is A = (a + b)/2. Inserting n arithmetic means between a and b gives an A.P. with common difference d = (b − a)/(n + 1).
## 3. Geometric progression
- Each term after the first is the previous term multiplied by a fixed non-zero number r, the common ratio: a, ar, ar², …
= aₙ = arⁿ⁻¹;   Sₙ = a(rⁿ − 1)/(r − 1) = a(1 − rⁿ)/(1 − r)  (r ≠ 1);   if r = 1, Sₙ = na
EG: Find the 8th term and the sum of the first 8 terms of 3, 6, 12, …
=> a = 3 and r = 2, so a₈ = 3 × 2⁷ = 384
=> S₈ = 3(2⁸ − 1)/(2 − 1) = 3 × 255 = 765
## 4. Infinite G.P.
= If |r| < 1:  S∞ = a/(1 − r)
- If |r| ≥ 1, the sum does not settle to a finite value.
EG: Find the sum to infinity of 1 + 1/3 + 1/9 + …
=> a = 1, r = 1/3
=> S∞ = 1/(1 − 1/3) = 3/2
## 5. Geometric mean and the A.M.–G.M. relation
= G.M. of two positive numbers a and b:  G = √(ab)
- Inserting n geometric means between a and b gives a G.P. with r = (b/a)^(1/(n + 1)).
= For positive a and b:  A ≥ G, that is (a + b)/2 ≥ √(ab), with equality only when a = b
- If A and G are known, the numbers are the roots of x² − 2Ax + G² = 0.
EG: The A.M. of two positive numbers is 10 and their G.M. is 8. Find the numbers.
=> a + b = 20 and ab = 64
=> They are the roots of x² − 20x + 64 = 0, that is 16 and 4
- Good to know (not in the CBSE board exam syllabus): Σk = n(n + 1)/2, Σk² = n(n + 1)(2n + 1)/6, Σk³ = [n(n + 1)/2]².
TIP: To decide between A.P. and G.P., check the differences (A.P.) and the ratios (G.P.) of consecutive terms.
MISTAKE: Using S∞ = a/(1 − r) when |r| ≥ 1. The formula works only for |r| < 1.
CHECK: Insert one geometric mean between 4 and 36. || G = √(4 × 36) = √144 = 12, giving the G.P. 4, 12, 36.
RECAP: Sequence, series, general term, sigma notation, Fibonacci sequence.
RECAP: A.P.: aₙ = a + (n − 1)d; A.M. = (a + b)/2.
RECAP: G.P.: aₙ = arⁿ⁻¹; Sₙ = a(rⁿ − 1)/(r − 1); S∞ = a/(1 − r) for |r| < 1.
RECAP: G.M. = √(ab); A ≥ G; finding the numbers from A and G with x² − 2Ax + G² = 0.`,
/* 8 Straight Lines */
`> Coordinate geometry describes lines by equations. This chapter covers slope, the angle between two lines, the standard forms of the equation of a line, and the distance of a point from a line.
## 1. Recall from Class 10
= Distance PQ = √((x₂ − x₁)² + (y₂ − y₁)²)
= Section formula (internal, ratio m : n): ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n));   mid-point ((x₁ + x₂)/2, (y₁ + y₂)/2)
= Area of a triangle = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|
## 2. Slope
- The inclination θ is the angle a line makes with the positive x-axis (0° ≤ θ < 180°). Its slope is m = tan θ (for θ ≠ 90°); a vertical line has no defined slope.
= Slope through (x₁, y₁) and (x₂, y₂):  m = (y₂ − y₁)/(x₂ − x₁)
- Parallel lines: m₁ = m₂. Perpendicular lines (neither vertical): m₁m₂ = −1. Three points A, B, C are collinear if the slopes of AB and BC are equal.
## 3. Angle between two lines
= tan θ = |(m₂ − m₁)/(1 + m₁m₂)|   (1 + m₁m₂ ≠ 0)
- This gives the acute angle θ; the obtuse angle is 180° − θ.
## 4. Forms of the equation of a line
= Horizontal: y = a;   vertical: x = b
= Point-slope form: y − y₀ = m(x − x₀)
= Two-point form: y − y₁ = [(y₂ − y₁)/(x₂ − x₁)](x − x₁)
= Slope-intercept form: y = mx + c   (c = y-intercept)
= Intercept form: x/a + y/b = 1   (a and b are the x- and y-intercepts)
EG: Find the equation of the line through (2, 3) and (4, 7).
=> m = (7 − 3)/(4 − 2) = 2
=> y − 3 = 2(x − 2), so y = 2x − 1, or 2x − y − 1 = 0
- Every line can be written as Ax + By + C = 0 (A and B not both zero); its slope is −A/B when B ≠ 0.
## 5. Distance of a point from a line
= Distance of (x₁, y₁) from Ax + By + C = 0:  d = |Ax₁ + By₁ + C| / √(A² + B²)
= Distance between the parallel lines Ax + By + C₁ = 0 and Ax + By + C₂ = 0:  d = |C₁ − C₂| / √(A² + B²)
EG: Find the distance of the point (3, −2) from the line 3x − 4y − 2 = 0.
=> d = |3(3) − 4(−2) − 2| / √(9 + 16)
=> = |9 + 8 − 2| / 5 = 15/5 = 3 units
TIP: Before using the distance formula, bring the line to the form Ax + By + C = 0, with everything on one side.
MISTAKE: Saying perpendicular lines have equal slopes. Parallel lines have equal slopes; perpendicular lines have m₁m₂ = −1.
CHECK: What are the slope and intercepts of 3x + 4y − 12 = 0? || Slope = −3/4; x-intercept 4 and y-intercept 3, since it can be written x/4 + y/3 = 1.
RECAP: Distance, section and area formulas (recall).
RECAP: Slope m = tan θ = (y₂ − y₁)/(x₂ − x₁); parallel m₁ = m₂; perpendicular m₁m₂ = −1.
RECAP: Angle between lines: tan θ = |(m₂ − m₁)/(1 + m₁m₂)|.
RECAP: Point-slope, two-point, slope-intercept and intercept forms; distance |Ax₁ + By₁ + C|/√(A² + B²).`,
/* 9 Conic Sections */
`> Circles, parabolas, ellipses and hyperbolas are the curves we get by cutting a double cone with a plane. This chapter gives their standard equations and main properties.
## 1. Sections of a cone
- Take a double cone with a vertical axis and semi-vertical angle α, cut by a plane at angle β to the axis. If the plane does not pass through the vertex: β = 90° gives a circle; α < β < 90° an ellipse; β = α a parabola; 0 ≤ β < α a hyperbola.
- If the plane passes through the vertex we get degenerate conics: a point (α < β ≤ 90°), a straight line (β = α) or a pair of intersecting lines (0 ≤ β < α).
## 2. Circle
- The set of all points in a plane at a fixed distance (radius) from a fixed point (centre).
= Centre (h, k), radius r:  (x − h)² + (y − k)² = r²;   centre at the origin: x² + y² = r²
- The general form x² + y² + 2gx + 2fy + c = 0 has centre (−g, −f) and radius √(g² + f² − c).
EG: Find the centre and radius of x² + y² − 6x + 4y − 12 = 0.
=> Complete the squares: (x − 3)² + (y + 2)² = 12 + 9 + 4 = 25
=> Centre (3, −2), radius 5
## 3. Parabola
- The set of points that are equally far from a fixed line (the directrix) and a fixed point not on it (the focus).
= y² = 4ax: focus (a, 0), directrix x = −a, axis along the x-axis, opens to the right;   y² = −4ax opens to the left
= x² = 4ay: focus (0, a), directrix y = −a, opens upwards;   x² = −4ay opens downwards
- The latus rectum (the chord through the focus perpendicular to the axis) has length 4a.
EG: For y² = 12x, find the focus, the directrix and the length of the latus rectum.
=> 4a = 12, so a = 3
=> Focus (3, 0); directrix x = −3; latus rectum = 12
## 4. Ellipse
- The set of points the sum of whose distances from two fixed points (the foci) is constant (= 2a).
= x²/a² + y²/b² = 1 (a > b):  c² = a² − b²;  foci (±c, 0);  vertices (±a, 0);  major axis 2a, minor axis 2b
= Eccentricity e = c/a (0 < e < 1);   latus rectum = 2b²/a
- If the major axis lies along the y-axis, the equation is x²/b² + y²/a² = 1 and the foci are (0, ±c). As e gets closer to 0 the ellipse looks more like a circle.
## 5. Hyperbola
- The set of points the difference of whose distances from two foci is constant (= 2a).
= x²/a² − y²/b² = 1:  c² = a² + b²;  foci (±c, 0);  vertices (±a, 0);  transverse axis 2a, conjugate axis 2b
= Eccentricity e = c/a (e > 1);   latus rectum = 2b²/a
- y²/a² − x²/b² = 1 opens up and down, with foci (0, ±c). A hyperbola with a = b is called equilateral.
EG: Find the foci and eccentricity of x²/16 + y²/9 = 1 and of x²/16 − y²/9 = 1.
=> Ellipse: c² = 16 − 9 = 7, so foci (±√7, 0) and e = √7/4
=> Hyperbola: c² = 16 + 9 = 25, so foci (±5, 0) and e = 5/4
TIP: In an ellipse, a² is the larger denominator; in a hyperbola, a² is the denominator of the positive term, whichever is larger.
MISTAKE: Using c² = a² − b² for a hyperbola. For a hyperbola c² = a² + b²; for an ellipse c² = a² − b².
CHECK: Which conic has eccentricity exactly 1? || The parabola (an ellipse has e < 1 and a hyperbola e > 1).
RECAP: Conics as sections of a double cone; degenerate cases.
RECAP: Circle (x − h)² + (y − k)² = r²; general form with centre (−g, −f).
RECAP: Parabola y² = 4ax: focus (a, 0), directrix x = −a, latus rectum 4a.
RECAP: Ellipse c² = a² − b², e < 1; hyperbola c² = a² + b², e > 1; latus rectum 2b²/a.`,
/* 10 Introduction to Three Dimensional Geometry */
`> A point in space needs three coordinates. This chapter introduces the three axes and coordinate planes, the octants, the coordinates of a point and the distance between two points.
## 1. Axes, planes and octants
- Three mutually perpendicular lines through the origin O are the x-, y- and z-axes. They make three coordinate planes: the XY-plane (z = 0), the YZ-plane (x = 0) and the ZX-plane (y = 0).
- These planes divide space into eight octants, named by the signs of (x, y, z): I (+, +, +), II (−, +, +), III (−, −, +), IV (+, −, +), V (+, +, −), VI (−, +, −), VII (−, −, −), VIII (+, −, −).
## 2. Coordinates of a point
- A point P is written (x, y, z): x, y and z are its signed perpendicular distances from the YZ-, ZX- and XY-planes respectively.
- The origin is (0, 0, 0). A point on the x-axis is (x, 0, 0), on the y-axis (0, y, 0) and on the z-axis (0, 0, z). Every point in the XY-plane has z = 0, and so on.
EG: In which octant does the point (−3, 2, −5) lie?
=> Its signs are (−, +, −)
=> So it lies in octant VI
## 3. Distance between two points
= PQ = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²);   distance from the origin = √(x² + y² + z²)
EG: Find the distance between P(1, −3, 4) and Q(−4, 1, 2).
=> PQ = √((−5)² + 4² + (−2)²)
=> = √(25 + 16 + 4) = √45 = 3√5 units
- Uses: to test whether three points are collinear (the two shorter distances add up to the longest), or whether a triangle is isosceles or right-angled.
EG: Are A(1, 2, 3), B(2, 3, 4) and C(4, 5, 6) collinear?
=> AB = √(1 + 1 + 1) = √3;  BC = √(4 + 4 + 4) = 2√3;  AC = √(9 + 9 + 9) = 3√3
=> AB + BC = 3√3 = AC, so the points are collinear
- Good to know (not in the CBSE board exam syllabus): the section formula in space is ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n), (mz₂ + nz₁)/(m + n)).
TIP: To check collinearity, add the two shorter distances and compare the result with the longest one.
MISTAKE: Saying (0, 4, 0) lies only in the XY-plane. It lies on the y-axis, which is in both the XY-plane and the YZ-plane.
CHECK: What is the foot of the perpendicular from (3, −4, 5) to the XY-plane? || (3, −4, 0), because z = 0 in the XY-plane.
RECAP: Three axes; XY-plane (z = 0), YZ-plane (x = 0), ZX-plane (y = 0).
RECAP: Eight octants named by the signs of x, y, z.
RECAP: A point (x, y, z) as signed distances from the coordinate planes.
RECAP: Distance √(Δx² + Δy² + Δz²); collinearity and triangle checks.`,
/* 11 Limits and Derivatives */
`> Calculus is the study of change. This chapter gives an intuitive idea of limits, the standard limits (including trigonometric ones), the derivative as a rate of change and the slope of a tangent, and the rules for differentiating sums, products and quotients.
## 1. The idea of a limit
- lim (x→a) f(x) = L means f(x) gets as close to L as we like when x is close enough to a (with x ≠ a).
- There is a left-hand limit (x → a⁻) and a right-hand limit (x → a⁺). The limit exists only when both exist and are equal.
EG: f(x) = |x|/x. Does lim (x→0) f(x) exist?
=> For x > 0, f(x) = 1, so the right-hand limit is 1; for x < 0, f(x) = −1, so the left-hand limit is −1
=> They are different, so the limit does not exist
## 2. Algebra of limits
- If both limits exist: lim [f ± g] = lim f ± lim g; lim [fg] = lim f × lim g; lim [f/g] = lim f ÷ lim g (if lim g ≠ 0); lim [kf] = k lim f.
- For a polynomial, lim (x→a) p(x) = p(a). For a rational function, substitute if the denominator is not zero; if you get 0/0, factorise and cancel first.
= lim (x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹
EG: Evaluate lim (x→2) (x³ − 8)/(x − 2).
=> This is the standard limit with n = 3 and a = 2
=> = 3 × 2² = 12
## 3. Trigonometric and other standard limits
= lim (x→0) (sin x)/x = 1;   lim (x→0) (1 − cos x)/x = 0
- Also useful: lim (x→0) (tan x)/x = 1; lim (x→0) (eˣ − 1)/x = 1; lim (x→0) logₑ(1 + x)/x = 1.
EG: Evaluate lim (x→0) (sin 4x)/(sin 2x).
=> Write it as [(sin 4x)/(4x)] × [(2x)/(sin 2x)] × (4x/2x)
=> = 1 × 1 × 2 = 2
## 4. The derivative
= f′(a) = lim (h→0) [f(a + h) − f(a)]/h   (derivative from first principles)
- It is the instantaneous rate of change of f at a, and the slope of the tangent to y = f(x) at (a, f(a)). For a distance–time function it is the instantaneous velocity.
EG: Find the derivative of f(x) = x² from first principles.
=> f′(x) = lim (h→0) [(x + h)² − x²]/h = lim (h→0) (2xh + h²)/h
=> = lim (h→0) (2x + h) = 2x
## 5. Rules and standard derivatives
= (u ± v)′ = u′ ± v′;   (uv)′ = u′v + uv′;   (u/v)′ = (u′v − uv′)/v²;   (ku)′ = k u′
= d/dx (xⁿ) = n xⁿ⁻¹;   d/dx (c) = 0
= d/dx (sin x) = cos x;   d/dx (cos x) = −sin x;   d/dx (tan x) = sec²x
- Also: d/dx (sec x) = sec x tan x; d/dx (cosec x) = −cosec x cot x; d/dx (cot x) = −cosec²x.
EG: Differentiate y = x² sin x.
=> Product rule: y′ = (x²)′ sin x + x² (sin x)′
=> = 2x sin x + x² cos x
- Good to know (not in the CBSE board exam syllabus for Class 11): the chain rule, d/dx f(g(x)) = f′(g(x))·g′(x), is done fully in Class 12.
TIP: When direct substitution gives 0/0, factorise or use a standard limit — never write 0/0 as 1.
MISTAKE: Writing (uv)′ = u′v′. The product rule is u′v + uv′.
CHECK: What is the slope of the tangent to y = x³ at x = 1? || dy/dx = 3x², which is 3 at x = 1.
RECAP: A limit exists only when the left-hand and right-hand limits are equal.
RECAP: Algebra of limits; lim (xⁿ − aⁿ)/(x − a) = naⁿ⁻¹.
RECAP: lim (sin x)/x = 1; lim (1 − cos x)/x = 0.
RECAP: f′(a) = lim [f(a + h) − f(a)]/h; sum, product and quotient rules; derivatives of xⁿ, sin x, cos x, tan x.`,
/* 12 Statistics */
`> An average tells us the centre of the data, but not how spread out the values are. This chapter covers measures of dispersion — range, mean deviation, variance and standard deviation — for ungrouped and grouped data.
## 1. Dispersion and range
- Dispersion is the scatter of the values around a central value. Two data sets can have the same mean but very different spreads.
= Range = maximum value − minimum value
- The range is easy to find but uses only two values, so it says little about the rest of the data.
## 2. Mean deviation
= M.D.(a) = Σ|xᵢ − a| / n   (ungrouped data);   M.D.(a) = Σ fᵢ|xᵢ − a| / N   (frequency data, N = Σfᵢ)
- a is usually the mean x̄ or the median M. For continuous classes, the class mid-points are used as xᵢ.
- Median of grouped data: M = l + [(N/2 − C)/f] × h, where l is the lower limit of the median class, C the cumulative frequency of the class before it, f its frequency and h the class width.
EG: Find the mean deviation about the mean of 4, 7, 8, 9, 10, 12, 13, 17.
=> Mean = 80 ÷ 8 = 10
=> |xᵢ − 10| = 6, 3, 2, 1, 0, 2, 3, 7, with sum 24
=> M.D.(x̄) = 24 ÷ 8 = 3
- Limitation: taking absolute values ignores the signs, which makes further algebra difficult; so variance is preferred for deeper work.
## 3. Variance and standard deviation
= Variance σ² = Σ(xᵢ − x̄)²/n;   standard deviation σ = √variance
= Frequency data: σ² = Σfᵢ(xᵢ − x̄)²/N
= Shortcut: σ² = (Σxᵢ²)/n − x̄²;   step deviation yᵢ = (xᵢ − A)/h:  σ = h √[Σfᵢyᵢ²/N − (Σfᵢyᵢ/N)²]
EG: Find the variance and standard deviation of 2, 4, 6, 8, 10.
=> Mean = 30 ÷ 5 = 6; squared deviations 16, 4, 0, 4, 16, with sum 40
=> σ² = 40 ÷ 5 = 8, so σ = √8 ≈ 2.83
- A small standard deviation means the values are close to the mean; a large one means they are widely spread.
- Adding the same number to every value does not change σ; multiplying every value by k multiplies σ by |k|.
TIP: Make a table with columns xᵢ, fᵢ, fᵢxᵢ, (xᵢ − x̄) and fᵢ(xᵢ − x̄)² — it prevents calculation slips.
MISTAKE: Forgetting the square root at the end: σ² is the variance, σ is the standard deviation.
CHECK: The standard deviation of a data set is 3. What is it if every value is increased by 5? || Still 3 — adding a constant does not change the spread.
RECAP: Dispersion; range = maximum − minimum.
RECAP: Mean deviation about the mean or median; grouped data use class mid-points.
RECAP: Variance σ² = Σ(x − x̄)²/n; σ = √variance; shortcut and step-deviation formulas.
RECAP: σ is unchanged by adding a constant and multiplied by |k| when every value is multiplied by k.`,
/* 13 Probability */
`> Probability measures how likely an event is, on a scale from 0 to 1. This chapter uses sets to describe events and builds probability on three axioms, with rules for "not", "and" and "or" events.
## 1. Experiments, sample space and events
- A random experiment has more than one possible outcome, and we cannot say in advance which will occur. The set of all outcomes is the sample space S; each outcome is a sample point.
- Tossing two coins: S = {HH, HT, TH, TT}. Rolling a die: S = {1, 2, 3, 4, 5, 6}.
- An event is a subset of S. Impossible event: φ; sure event: S; simple event: one sample point; compound event: more than one sample point.
- An event E occurs if the outcome of the experiment is an element of E.
## 2. Algebra of events
- "Not A" = A′ = S − A;  "A or B" = A ∪ B;  "A and B" = A ∩ B;  "A but not B" = A − B = A ∩ B′.
- Mutually exclusive events cannot happen together: A ∩ B = φ. Exhaustive events together cover the whole sample space: E₁ ∪ E₂ ∪ … ∪ Eₙ = S.
## 3. Axiomatic approach
- Axioms: P(E) ≥ 0 for every event E; P(S) = 1; if E and F are mutually exclusive, P(E ∪ F) = P(E) + P(F).
- From these, 0 ≤ P(E) ≤ 1 and P(φ) = 0. When all outcomes are equally likely, P(E) = n(E)/n(S).
## 4. Rules
= P(A or B) = P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
= Mutually exclusive A and B: P(A ∪ B) = P(A) + P(B)
= P(not A) = P(A′) = 1 − P(A)
= P(A but not B) = P(A) − P(A ∩ B)
EG: A card is drawn from a well-shuffled pack of 52 cards. Find the probability that it is a face card or a spade.
=> P(face card) = 12/52, P(spade) = 13/52, P(face card that is a spade) = 3/52
=> P(face card or spade) = (12 + 13 − 3)/52 = 22/52 = 11/26
EG: Two dice are thrown. Find the probability that the sum is 9.
=> n(S) = 36; favourable outcomes (3, 6), (4, 5), (5, 4), (6, 3) → 4
=> P = 4/36 = 1/9
TIP: For two dice or two coins, write the sample space as a table before counting favourable outcomes.
MISTAKE: Simply adding P(A) + P(B) for events that can happen together. Subtract P(A ∩ B) unless they are mutually exclusive.
CHECK: If P(A) = 0.35, what is P(not A)? || 1 − 0.35 = 0.65.
RECAP: Random experiment; sample space; events as subsets of S.
RECAP: Not, and, or events; mutually exclusive and exhaustive events.
RECAP: Axioms: P(E) ≥ 0, P(S) = 1, additivity for mutually exclusive events.
RECAP: P(A ∪ B) = P(A) + P(B) − P(A ∩ B); P(A′) = 1 − P(A); P(A − B) = P(A) − P(A ∩ B).`
];
