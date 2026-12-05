export const lessons = {
  "main": {
    "kind": "Deduction",
    "intro": "We take Short forms, Enough forms and Integral forms are long as inputs for the same constructed data. We will compare their upper and lower bounds and isolate the remainder. The common main term need not be evaluated: its contribution can be removed using its sign.",
    "symbols": [
      "The target space has dimension $D>0$. We select $n$ independent forms from it, so $n\\le D$. The quantity $h\\ge0$ is the common main term, and $\\mathcal E=fa(\\log b)^4$ is an error allowance.",
      "The parameter $\\delta\\ge0$ bounds the index, and $c$ bounds the covolume, as specified in Construction and scales. The calculation below uses the inequalities these quantities satisfy. All logarithms are natural."
    ],
    "assumptions": [
      {
        "title": "Construction and scales",
        "section": 11,
        "body": [
          {
            "text": "Fix a prime $d\\equiv9239\\pmod{18480}$ and $0<\\eta<1/100$. For every sufficiently large integer $x$, we assume the existence of one compatible collection of spaces, maps and arithmetic data with the properties below. Short forms, Enough forms and Integral forms are long are assumed estimates for this same collection."
          },
          {
            "text": "There is a finite-dimensional source space $S$ with a specified family of integral source forms, and a target space of dimension $D>0$. A finite group $G$ acts on the target. The normalized Poincaré map $\\mathfrak p$ sends source forms into the target; $g\\mathfrak p$ means first applying $\\mathfrak p$, then the action of $g\\in G$."
          },
          {
            "text": "The data also supply a chain $\\Theta_1$ of $m$ untwisted theta lifts, its allowed twisted versions $\\Theta_\\xi$, and the inner products and integral structures used to measure them. The lifts have algebraic entries. For an automorphism $\\sigma$ of $\\mathbb C$, the notation $\\|v\\|_\\sigma^2$ means the squared length after applying $\\sigma$ to every entry of $v$. These maps and measurements are inputs here."
          },
          {
            "text": "The parameters satisfy the following conditions. The main term $h$ and remainder $\\mathrm{rem}$ belong to the construction; the same values occur in all three estimates. The symbol $\\delta$ is a nonnegative index bound for a chosen family, not an independently fixed parameter of the construction."
          },
          {
            "math": "D>0,\\quad f,a,m>0,\\quad h,\\delta\\ge0,\\quad \\log b\\ge127"
          },
          {
            "math": "\\mathcal E=fa(\\log b)^4"
          },
          {
            "text": "For independent target forms $y_1,\\ldots,y_n$, put $v_i=\\Theta_1y_i$. A covolume bound $c$ means $\\log H_\\sigma\\le c$ for every $\\sigma$, where $H_\\sigma=\\det(\\langle\\sigma v_i,\\sigma v_j\\rangle)$. This determinant measures squared volume. Thus $c$ bounds its logarithm, not the volume itself. The injectivity of the lifts on the target forms is part of the assumed construction."
          },
          {
            "text": "An index bound controls denominators in the lifts. More precisely, choose $\\delta_\\ell\\ge0$ with $\\delta=\\sum_\\ell\\delta_\\ell\\log\\ell$. For each prime $\\ell$ and each embedding $\\iota$ of the field of entries into $\\overline{\\mathbb Q}_\\ell$, there must be a matrix $U_\\iota$ with integral entries at $\\iota$ and determinant valuation at most $\\delta_\\ell$. After transforming the family by this matrix, its lifts must be integral at $\\iota$, simultaneously for every allowed $m$-fold twist of conductor prime to $\\ell$. The matrix may depend on $\\iota$; the bound $\\delta_\\ell$ does not. The allowed twists and local integral structures are supplied with the construction."
          },
          {
            "text": "The same data must satisfy Parameters and two-scale identity and Auxiliary error bounds. This ties $\\mathrm{rem}$ to the prime-sum error used in One-sided bound. As $x$ increases, $b$ can be made arbitrarily large, so all later lower thresholds on $b$ can be met."
          },
          {
            "text": "We assume the existence of this compatible construction and the stated estimates. The derivations explain their consequences; they do not construct the automorphic spaces or prove these assumed inputs."
          }
        ],
        "sourceSections": [
          9,
          11
        ]
      },
      {
        "title": "Basis selection and Hadamard",
        "section": 9,
        "body": [
          {
            "text": "A spanning family contains an independent subfamily spanning the same space. This is the basis-selection fact from linear algebra."
          },
          {
            "text": "Hadamard's inequality bounds the squared volume of independent vectors by the product of their squared lengths. If each of $n$ lifted forms has squared length at most $e^K$ at every conjugate, that product is at most $e^{nK}$. Taking logarithms gives the covolume bound $c=nK$ defined in Construction and scales."
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Select a family for all three estimates",
        "body": [
          {
            "text": "Enough forms provides a finite set $T$ of translations whose images of the source space $S$ span at least $(1-4/b^2)D$ dimensions. Short forms says that the short integral forms span $S$. Their translated images therefore span that same target subspace."
          },
          {
            "text": "Use Basis selection and Hadamard to choose a basis of this subspace, and call its size $n$. The subspace has dimension at most $D$. Moreover, $\\log b\\ge127$ implies $b^2\\ge8$, so $1-4/b^2\\ge\\tfrac12$. Hence:"
          },
          {
            "math": "\\frac D2\\le\\left(1-\\frac4{b^2}\\right)D\\le n\\le D"
          },
          {
            "text": "Enough forms also bounds $|T|\\dim S$. Short forms bounds the index of the selected family using that same quantity:"
          },
          {
            "math": "|T|\\,\\dim S\\le5D\\log(1+2b^2),\\quad \\delta\\le2|T|\\,\\dim S\\,fa(\\log b)^3"
          },
          {
            "text": "Substitute the first estimate into the second. The factor $2$ becomes $2\\cdot5=10$:"
          },
          {
            "math": "\\delta\\le10D\\log(1+2b^2)fa(\\log b)^3"
          }
        ]
      },
      {
        "title": "Compare the upper and lower estimates",
        "body": [
          {
            "text": "Short forms bounds every squared length by $\\exp(h-m\\,\\mathrm{rem}+\\mathcal E)$. In Basis selection and Hadamard, put $K=h-m\\,\\mathrm{rem}+\\mathcal E$. The resulting covolume bound is:"
          },
          {
            "math": "c=n(h-m\\,\\mathrm{rem}+\\mathcal E)"
          },
          {
            "text": "Our selected family satisfies $n\\ge(1-4/b^2)D$ and has index bounded by $\\delta$. These are precisely the hypotheses needed for Integral forms are long. Apply it to this family and substitute the value of $c$:"
          },
          {
            "math": "D(h-3\\mathcal E)\\le n(h-m\\,\\mathrm{rem}+\\mathcal E)+2\\delta"
          },
          {
            "text": "Both estimates concern the same family. This is what allows us to put the upper bound into the lower-bound inequality."
          }
        ]
      },
      {
        "title": "Remove the common main term",
        "body": [
          {
            "text": "Expand both sides, move $nm\\,\\mathrm{rem}$ to the left, and collect the other terms on the right:"
          },
          {
            "math": "nm\\,\\mathrm{rem}\\le(n-D)h+(3D+n)\\mathcal E+2\\delta"
          },
          {
            "text": "The coefficient of $h$ is $n-D$. Since $n\\le D$ and $h\\ge0$, the product $(n-D)h$ is nonpositive. Dropping it makes the right-hand side larger, so the upper bound remains valid:"
          },
          {
            "math": "nm\\,\\mathrm{rem}\\le(3D+n)\\mathcal E+2\\delta"
          },
          {
            "text": "This eliminates $h$ without computing it. It is a sign comparison, so it does not require $n=D$."
          }
        ]
      },
      {
        "title": "Divide and simplify the coefficients",
        "body": [
          {
            "text": "Since $n\\ge D/2>0$, division by $n$ preserves the inequality. Before estimating the coefficients, we have:"
          },
          {
            "math": "m\\,\\mathrm{rem}\\le\\left(3\\frac Dn+1\\right)\\mathcal E+\\frac{2\\delta}{n}"
          },
          {
            "text": "The bound $n\\ge D/2$ gives $D/n\\le2$ and $1/n\\le2/D$. Thus $3D/n+1\\le7$ and $2/n\\le4/D$. Because $\\mathcal E$ and $\\delta$ are nonnegative, increasing their coefficients gives a valid upper bound:"
          },
          {
            "math": "m\\,\\mathrm{rem}\\le7\\mathcal E+\\frac{4\\delta}{D}"
          },
          {
            "text": "Substitute $\\mathcal E=fa(\\log b)^4$ and the index bound from the first step. In the second term, $D$ cancels and $4\\cdot10=40$:"
          },
          {
            "math": "m\\,\\mathrm{rem}\\le7fa(\\log b)^4+40\\log(1+2b^2)fa(\\log b)^3"
          }
        ]
      },
      {
        "title": "Put the two error terms into one bound",
        "body": [
          {
            "text": "For $b\\ge3$, we have $1+2b^2\\le b^3$. Indeed, $b^3-2b^2-1=b^2(b-2)-1\\ge8$. Taking logarithms gives $\\log(1+2b^2)\\le3\\log b$."
          },
          {
            "text": "Use this in the second term of the previous inequality. It contributes at most $120fa(\\log b)^4$. Adding the first term gives coefficient $7+120=127$. Finally, $\\log b\\ge127$ lets us replace this coefficient by one further factor of $\\log b$:"
          },
          {
            "math": "m\\,\\mathrm{rem}\\le127fa(\\log b)^4\\le fa(\\log b)^5"
          },
          {
            "text": "This proves the Main inequality from the three stated theorems and the supporting construction and linear-algebra inputs."
          }
        ]
      }
    ]
  },
  "bound": {
    "kind": "Deduction",
    "intro": "We assume the Main inequality and the supporting inputs below. Our goal is to turn the bound on the constructed remainder into a bound on the prime-sum error. We first work at integer scales, pass to real scales, and then remove a fixed multiplicative constant.",
    "symbols": [
      "Fix a prime $d\\equiv9239\\pmod{18480}$ and a number $\\varepsilon>0$. We want $R(y)\\le y^{-1/2+\\varepsilon}$ for every sufficiently large real $y$. Here $R$ is the remainder in the weighted prime sum; $R_1$ is the corresponding remainder without the congruence restriction.",
      "The construction uses positive parameters $a,f,b,m,A_0,B_0$ and an auxiliary cutoff $x_1$. The quantity $\\mathrm{rem}$ comes from the Main inequality; the identity below relates it to $R$. We also use $Q=18480$ and $\\varphi(Q)=3840$."
    ],
    "assumptions": [
      {
        "title": "Parameters and two-scale identity",
        "section": 9,
        "body": [
          {
            "text": "For the data supplied by Construction and scales, the positive parameters satisfy:"
          },
          {
            "math": "m\\ge\\sqrt{x},\\quad \\log b\\le2x^\\eta"
          },
          {
            "math": "f=A_0\\varphi(Q),\\quad \\frac{A_0}{B_0}\\le\\log b"
          },
          {
            "math": "\\mathrm{rem}=a\\left[B_0\\bigl(R(x)-R(x_1)\\bigr)+A_0R_1(x_1)\\right]"
          },
          {
            "text": "The last identity relates $\\mathrm{rem}$ to the error $R(x)$ we want to control and two errors evaluated at $x_1$. The existence of parameters satisfying all these conditions is an input."
          }
        ]
      },
      {
        "title": "Auxiliary error bounds",
        "section": 10,
        "body": [
          {
            "text": "For the chosen auxiliary cutoff $x_1$, the prime number theorem for a fixed modulus gives, for sufficiently large $x$:"
          },
          {
            "math": "|R(x_1)|\\le x^{-2},\\quad |R_1(x_1)|\\le x^{-2}"
          },
          {
            "text": "The threshold may depend on $d$ and $\\eta$. These absolute-value estimates control either sign of the auxiliary errors."
          }
        ]
      },
      {
        "title": "From integers to real numbers",
        "section": 10,
        "body": [
          {
            "text": "For a real number $y\\ge2$, let $n=\\lfloor y\\rfloor$ be the greatest integer not exceeding $y$. Monotonicity of the weighted sum and Chebyshev's estimate give:"
          },
          {
            "math": "R(y)\\le R(n)+\\frac{12}{y}"
          },
          {
            "text": "This compares the remainder at a real argument with the remainder at the preceding integer. We use this comparison as an input."
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Reserve a small amount in the exponent",
        "body": [
          {
            "text": "Given the requested $\\varepsilon>0$, choose a smaller number $\\eta$ so that the construction is available and seven copies of $\\eta$ still fit inside $\\varepsilon$:"
          },
          {
            "math": "\\eta=\\min\\!\\left(\\frac{\\varepsilon}{7},\\frac1{200}\\right)"
          },
          {
            "text": "Thus $0<\\eta<\\tfrac1{100}$ and $7\\eta\\le\\varepsilon$. We will first get exponent $-\\tfrac12+6\\eta$. The remaining $\\eta$ will absorb a fixed constant at the end."
          }
        ]
      },
      {
        "title": "Isolate the prime-sum error",
        "body": [
          {
            "text": "Start with $m\\,\\mathrm{rem}\\le fa(\\log b)^5$. Divide by $ma>0$ and substitute Parameters and two-scale identity. The factor $a$ cancels:"
          },
          {
            "math": "B_0\\bigl(R(x)-R(x_1)\\bigr)+A_0R_1(x_1)\\le\\frac{f(\\log b)^5}{m}"
          },
          {
            "text": "Divide by $B_0>0$ and move the terms evaluated at $x_1$ to the right. This isolates $R(x)$:"
          },
          {
            "math": "R(x)\\le\\frac{f(\\log b)^5}{mB_0}+R(x_1)-\\frac{A_0}{B_0}R_1(x_1)"
          },
          {
            "text": "We do not know the signs of the auxiliary errors, so bound each signed term above by its absolute-value version. Then use $f=A_0\\varphi(Q)$ and $A_0/B_0\\le\\log b$:"
          },
          {
            "math": "R(x)\\le\\frac{\\varphi(Q)(\\log b)^6}{m}+|R(x_1)|+(\\log b)|R_1(x_1)|"
          },
          {
            "text": "Each term on the right can now be controlled by one of our inputs."
          }
        ]
      },
      {
        "title": "Insert the scale estimates",
        "body": [
          {
            "text": "Use $m\\ge\\sqrt{x}$, $\\log b\\le2x^\\eta$, and Auxiliary error bounds. The sixth power supplies $2^6=64$ and $x^{6\\eta}$, while division by $m$ supplies at most $x^{-1/2}$:"
          },
          {
            "math": "R(x)\\le64\\varphi(Q)x^{-1/2+6\\eta}+x^{-2}+2x^{\\eta-2}"
          },
          {
            "text": "For $x\\ge1$, smaller exponents give smaller powers. Both $-2$ and $\\eta-2$ are at most $-\\tfrac12+6\\eta$. Thus the last two terms are bounded by one and two copies, respectively, of this same power. Add their coefficients:"
          },
          {
            "math": "R(x)\\le Cx^\\alpha,\\quad C=64\\varphi(Q)+3,\\quad \\alpha=-\\frac12+6\\eta"
          },
          {
            "text": "Here $C$ is a fixed positive constant. Since $0<\\eta\\le\\tfrac1{200}$, we also have $-1<\\alpha<0$. The bound so far holds for sufficiently large integers $x$."
          }
        ]
      },
      {
        "title": "Pass from integers to real arguments",
        "body": [
          {
            "text": "Put $n=\\lfloor y\\rfloor$ for real $y\\ge2$. Then $n\\ge y/2$. Since $\\alpha<0$, raising both sides to the power $\\alpha$ reverses the comparison. Also $-\\alpha<1$, so $2^{-\\alpha}\\le2$:"
          },
          {
            "math": "n^\\alpha\\le(y/2)^\\alpha=2^{-\\alpha}y^\\alpha\\le2y^\\alpha"
          },
          {
            "text": "Once $y$ is large enough, $n$ is beyond the threshold for the integer bound $R(n)\\le Cn^\\alpha$. Use From integers to real numbers:"
          },
          {
            "math": "R(y)\\le2Cy^\\alpha+\\frac{12}{y}\\le(2C+12)y^\\alpha"
          },
          {
            "text": "The last inequality uses $\\alpha>-1$ and $y\\ge1$, which give $y^{-1}\\le y^\\alpha$. Thus the additional term $12/y$ fits into the same power bound."
          }
        ]
      },
      {
        "title": "Absorb the fixed coefficient",
        "body": [
          {
            "text": "We have $R(y)\\le(2C+12)y^\\alpha$. Since $\\eta>0$, the quantity $y^\\eta$ grows without bound. Increase the threshold until $2C+12\\le y^\\eta$. Then:"
          },
          {
            "math": "R(y)\\le y^{\\alpha+\\eta}=y^{-1/2+7\\eta}\\le y^{-1/2+\\varepsilon}"
          },
          {
            "text": "The first comparison absorbs the coefficient. The equality uses $\\alpha=-\\tfrac12+6\\eta$. The last comparison uses $7\\eta\\le\\varepsilon$ and $y\\ge1$."
          },
          {
            "text": "Our admissible prime $d$ and positive $\\varepsilon$ were arbitrary. The threshold may depend on them, exactly as the One-sided bound permits. This proves the bound for all sufficiently large real $y$."
          }
        ]
      }
    ]
  },
  "rh": {
    "kind": "Deduction",
    "intro": "We first rule out a nontrivial zero to the right of the critical line. The One-sided criterion is the rule that excludes it; Choice of the prime and the One-sided bound supply its two hypotheses. Reflection will then rule out the left side.",
    "symbols": [
      "Write a proposed zero as $\\rho=u+iv$, with $u=\\operatorname{Re}\\rho$ and $v=\\operatorname{Im}\\rho$. Nontrivial zeros satisfy $0<u<1$. Our goal is to show that $u=\\tfrac12$.",
      "The parameters $\\beta$ and $H$ describe the region in which we apply the criterion: $\\beta$ is a real-part threshold and $H$ bounds the absolute imaginary part. We choose them after choosing the proposed zero."
    ],
    "assumptions": [
      {
        "title": "Connecting the zeta function to the criterion",
        "section": 3,
        "body": [
          {
            "text": "The One-sided criterion concerns Dirichlet $L$-functions. To use its conclusion for $\\zeta$, we need the following identity for the principal character $\\psi_0$ modulo $Q$:"
          },
          {
            "math": "L(s,\\psi_0)=\\zeta(s)\\prod_{p\\mid Q}(1-p^{-s})"
          },
          {
            "text": "The product is over the finitely many primes dividing $Q$. At a nontrivial zero $\\rho$, it is defined, so $\\zeta(\\rho)=0$ implies $L(\\rho,\\psi_0)=0$. This implication is the connection we need; the identity itself is taken as an input."
          }
        ]
      },
      {
        "title": "Reflection of nontrivial zeros",
        "section": 1,
        "body": [
          {
            "text": "We use the following consequence of the functional equation for nontrivial zeros:"
          },
          {
            "math": "\\zeta(\\rho)=0\\ \\Longrightarrow\\ \\zeta(1-\\overline{\\rho})=0"
          },
          {
            "text": "If $\\rho=u+iv$, then $1-\\overline{\\rho}=(1-u)+iv$. The imaginary part stays the same and the real part is reflected across $\\tfrac12$. Thus a zero to the left would give a zero to the right."
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Place a threshold before the proposed zero",
        "body": [
          {
            "text": "Suppose, for a contradiction, that $\\zeta(\\rho)=0$ for a nontrivial zero $\\rho=u+iv$ with $\\tfrac12<u<1$. We need the zero to lie strictly to the right of $\\beta$. Taking the midpoint between $\\tfrac12$ and $u$ guarantees this:"
          },
          {
            "math": "\\beta=\\frac{u+1/2}{2},\\quad H=|v|,\\quad \\frac12<\\beta<u<1"
          },
          {
            "text": "The choice $H=|v|$ also puts this zero within the allowed height. These choices are made for this one proposed zero."
          }
        ]
      },
      {
        "title": "Choose a prime that works in this region",
        "body": [
          {
            "text": "Apply Choice of the prime with these values of $\\beta$ and $H$. It gives a prime $d\\equiv9239\\pmod{18480}$ such that, for every character $\\psi$ modulo $Q$, the twisted function has no zeros in the required region:"
          },
          {
            "math": "L(s,\\psi\\chi_d)\\ne0\\quad(\\operatorname{Re}s\\ge\\beta,\\ |\\operatorname{Im}s|\\le H)"
          },
          {
            "text": "Keep this $d$ fixed. We now have the zero-free hypothesis of the One-sided criterion. A single prime that works for every possible zero is not needed."
          }
        ]
      },
      {
        "title": "Match the exponent in the other hypothesis",
        "body": [
          {
            "text": "The other hypothesis requires an eventual bound with exponent $\\beta-1$. The One-sided bound gives exponent $-\\tfrac12+\\varepsilon$ for every $\\varepsilon>0$. Make them identical by choosing $\\varepsilon=\\beta-\\tfrac12$, which is positive:"
          },
          {
            "math": "-\\frac12+\\varepsilon=\\beta-1"
          },
          {
            "text": "Apply the One-sided bound to this $\\varepsilon$ and the same prime $d$. We obtain:"
          },
          {
            "math": "R(y)\\le y^{\\beta-1}\\quad\\text{for all sufficiently large }y"
          },
          {
            "text": "The criterion only requires the bound beyond some threshold. It is therefore enough that the threshold may depend on our chosen prime and exponent. Both hypotheses now hold together."
          }
        ]
      },
      {
        "title": "Apply the criterion to obtain a contradiction",
        "body": [
          {
            "text": "Our proposed zero satisfies $\\operatorname{Re}\\rho=u>\\beta$ and $|\\operatorname{Im}\\rho|\\le H$. Also $\\rho\\ne1$, since $u<1$. Apply the One-sided criterion, in particular to the principal character:"
          },
          {
            "math": "L(\\rho,\\psi_0)\\ne0"
          },
          {
            "text": "Connecting the zeta function to the criterion applies to this same $\\rho$. Since $\\zeta(\\rho)=0$, it gives:"
          },
          {
            "math": "L(\\rho,\\psi_0)=0"
          },
          {
            "text": "The same number cannot be both zero and nonzero. Our assumed zero to the right of the critical line cannot exist."
          }
        ]
      },
      {
        "title": "Use reflection to exclude the left side",
        "body": [
          {
            "text": "Suppose instead that a nontrivial zero had real part $u<\\tfrac12$. Reflection of nontrivial zeros would give a nontrivial zero with real part $1-u>\\tfrac12$. The preceding steps have already ruled this out."
          },
          {
            "text": "Every nontrivial zero lies neither to the right nor to the left of the critical line. Its real part must equal $\\tfrac12$."
          }
        ]
      }
    ]
  },
  "criterion": {
    "kind": "Assumed",
    "intro": "We take this theorem as an input. Its proof uses Landau’s lemma and complex analysis. To apply it here, the important point is to check both hypotheses for the same parameters.",
    "explanation": [
      {
        "text": "Fix $\\tfrac12<\\beta<1$ and $H\\ge0$. The first hypothesis is the eventual bound $R(y)\\le y^{\\beta-1}$. This is an upper bound on $R$; a bound on $|R|$ is not required."
      },
      {
        "text": "The second says that every twisted function $L(s,\\psi\\chi_d)$ is nonzero when $\\operatorname{Re}s\\ge\\beta$ and $|\\operatorname{Im}s|\\le H$. Here $\\psi$ runs over all characters modulo $Q$. The prime $d$ must be the one used to define $R$."
      },
      {
        "text": "When both hypotheses hold, the conclusion excludes zeros of the untwisted functions $L(\\rho,\\psi)$ with $\\operatorname{Re}\\rho>\\beta$ and $|\\operatorname{Im}\\rho|\\le H$, except for the excluded point $\\rho=1$. Notice that the real-part inequality in the conclusion is strict."
      },
      {
        "text": "Choice of the prime supplies the zero-free hypothesis. The One-sided bound supplies the error estimate after the exponent is matched. The Riemann hypothesis card performs that matching for one proposed zero."
      }
    ],
    "symbols": "Here $Q=18480$, the prime $d$ satisfies $d\\equiv9239\\pmod Q$, and $\\chi_d$ is its Legendre character. The remainder $R$ is the weighted prime-sum error for this same $d$, as in the One-sided bound."
  },
  "prime": {
    "kind": "Assumed",
    "intro": "We take the existence of this prime as an input. Its proof uses a zero-density argument; the walkthrough uses the conclusion without reconstructing that argument.",
    "explanation": [
      {
        "text": "First choose $\\beta>\\tfrac12$ and $H\\ge0$. The theorem provides a prime $d\\equiv9239\\pmod{18480}$ such that the functions $L(s,\\psi\\chi_d)$ are nonzero in the specified region, simultaneously for all characters $\\psi$ modulo $Q$."
      },
      {
        "text": "The region $\\operatorname{Re}s\\ge\\beta$, $|\\operatorname{Im}s|\\le H$ lies to the right of the vertical line at $\\beta$, between heights $-H$ and $H$. The prime is allowed to depend on those two parameters."
      },
      {
        "text": "The order of choices matters. In Riemann hypothesis, we choose a proposed zero, then a region containing it, then a suitable $d$. The One-sided bound holds for every admissible prime, so it can be used for this particular one."
      }
    ],
    "symbols": "Here $Q=18480$. The characters $\\psi$ range over all characters modulo $Q$, and $\\chi_d$ is the Legendre character attached to the prime $d$ that the theorem supplies."
  },
  "a": {
    "kind": "Assumed",
    "intro": "We assume Short forms for the data in Construction and scales. It supplies upper bounds for a family that still spans the source space.",
    "explanation": [
      {
        "text": "Saying that the short integral forms span $S$ means that every vector in $S$ is a linear combination of them. Restricting to this family therefore does not reduce the source space available for the construction."
      },
      {
        "text": "Their translated lifts $\\Theta_1(g\\mathfrak p\\varphi)$ satisfy the squared-length estimate for every $g$ and $\\sigma$. The exponent $h-m\\,\\mathrm{rem}+\\mathcal E$ contains the same main term $h$ used by the lower estimate."
      },
      {
        "text": "The second conclusion controls the index of a family chosen from finitely many translated images. It involves $|T|\\dim S$, where $|T|$ is the number of translations. Enough forms controls this factor."
      },
      {
        "text": "In Main inequality, these conclusions supply a covolume upper bound through Hadamard’s inequality and an index upper bound. Their numerical consequences can be followed without reconstructing the theta lifts."
      }
    ],
    "symbols": [
      "The source space is $S$. The map $g\\mathfrak p$ is a translated normalized Poincaré map, and $\\Theta_1$ is the untwisted chain of $m$ theta lifts. The index $\\sigma$ ranges over automorphisms of $\\mathbb C$, applied to the entries before measuring squared lengths.",
      "Here $\\mathcal E=fa(\\log b)^4$. Both $h$ and $\\mathrm{rem}$ are the shared quantities in Construction and scales. They must retain the same values when this estimate is combined with Integral forms are long."
    ]
  },
  "b": {
    "kind": "Assumed",
    "intro": "We assume both inequalities in Enough forms for the data in Construction and scales. A controlled collection of translates must reach a sufficiently large part of the target.",
    "explanation": [
      {
        "text": "The source space is $S$, and $g\\mathfrak p$ maps it into the target, as specified in Construction and scales. The target dimension $D$ counts independent directions. The space $\\sum_{g\\in T}g\\mathfrak p(S)$ is the span of the images obtained from the chosen translations."
      },
      {
        "text": "The first inequality bounds $|T|\\dim S$. This counts source dimensions across the translations before accounting for overlaps. Controlling it limits the index estimate in Short forms."
      },
      {
        "text": "The second inequality says that the images span at least $(1-4/b^2)D$ dimensions. For large $b$, this fraction is close to one. A basis of their span supplies enough independent forms to apply Integral forms are long."
      },
      {
        "text": "The first bound controls the cost of selecting the family; the second guarantees enough dimensions for the lower estimate. Main inequality needs both."
      }
    ]
  },
  "c": {
    "kind": "Assumed",
    "intro": "We assume Integral forms are long for the data in Construction and scales. It provides the lower estimate to compare with the upper estimates from Short forms and Enough forms.",
    "explanation": [
      {
        "text": "The hypothesis $n\\ge(1-4/b^2)D$ requires the independent family to span nearly all of the target. Enough forms makes such a choice possible."
      },
      {
        "text": "The bounds $c$ and $\\delta$ measure the covolume and index of the chosen family as defined in Construction and scales. The former controls logarithmic squared volume at every conjugate; the latter controls denominators in the lifts. To apply this estimate, both bounds must hold for the same family."
      },
      {
        "text": "The conclusion bounds $c+2\\delta$ from below. Short forms and Hadamard's inequality bound $c$ from above, while the index estimate bounds $\\delta$. Inserting those upper bounds yields the comparison in Main inequality."
      },
      {
        "text": "Both sides involve the same $h$. The calculation uses $n\\le D$ and $h\\ge0$ to remove its contribution. A numerical value of $h$ is therefore unnecessary."
      }
    ],
    "symbols": "Here $\\mathcal E=fa(\\log b)^4$. The main term $h$, the lifts, and the meanings of index and covolume are fixed in Construction and scales and shared by all three estimates."
  }
};
