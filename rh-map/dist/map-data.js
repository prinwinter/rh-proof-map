// Major implications from Rubinstein, outline v1.5.
export const nodes=[
  {
    "id": "rh",
    "title": "Riemann hypothesis",
    "ref": "RH",
    "section": 3,
    "card": "\\operatorname{Re}\\rho=\\tfrac12",
    "text": "Every nontrivial zero of the Riemann zeta function lies on the critical line.",
    "math": [
      "\\zeta(\\rho)=0,\\quad 0<\\operatorname{Re}\\rho<1\\quad\\Longrightarrow\\quad\\operatorname{Re}\\rho=\\tfrac12"
    ],
    "note": "The corollary in §3 combines the one-sided bound with the choice of the prime. The functional equation supplies the symmetry of the zeros.",
    "requires": [
      "criterion",
      "bound",
      "prime"
    ]
  },
  {
    "id": "criterion",
    "title": "One-sided criterion",
    "ref": "§3",
    "section": 3,
    "card": "L(\\rho,\\psi)\\ne0",
    "text": "Fix $\\tfrac12<\\beta<1$ and $H\\ge0$. Suppose the following two conditions hold:",
    "math": [
      "R(y)\\le y^{\\beta-1}\\quad\\text{for all sufficiently large }y",
      "L(s,\\psi\\chi_d)\\ne0\\quad(\\operatorname{Re}s\\ge\\beta,\\ |\\operatorname{Im}s|\\le H)"
    ],
    "after": "The second condition holds for every character $\\psi$ modulo $Q$. Then, for every such character:",
    "conclusion": "L(\\rho,\\psi)\\ne0\\quad(\\rho\\ne1,\\ \\operatorname{Re}\\rho>\\beta,\\ |\\operatorname{Im}\\rho|\\le H)",
    "note": "The outline proves this criterion using Landau’s lemma.",
    "requires": [],
    "sourceSections": [
      2,
      3
    ]
  },
  {
    "id": "bound",
    "title": "One-sided bound",
    "ref": "§10",
    "section": 10,
    "card": "R(y)\\le y^{-1/2+\\varepsilon}",
    "text": "For every prime $d\\equiv9239\\pmod{18480}$ and every $\\varepsilon>0$,",
    "math": [
      "R(y)\\le y^{-1/2+\\varepsilon}\\quad\\text{for all sufficiently large real }y."
    ],
    "note": "Section 10 deduces this bound from (M), the two-scale identity, the parameter construction and the prime number theorem for a fixed modulus.",
    "requires": [
      "main"
    ]
  },
  {
    "id": "prime",
    "title": "Choice of the prime",
    "ref": "§4",
    "section": 4,
    "card": "L(s,\\psi\\chi_d)\\ne0",
    "text": "For $\\beta>\\tfrac12$ and real $H$, there is a prime $d\\equiv9239\\pmod{18480}$ such that, for every character $\\psi$ modulo $Q$,",
    "math": [
      "L(s,\\psi\\chi_d)\\ne0\\quad(\\operatorname{Re}s\\ge\\beta,\\ |\\operatorname{Im}s|\\le H)."
    ],
    "note": "Section 4 outlines the zero-density argument for quadratic twists. Its full proof is in the formal development.",
    "requires": [],
    "sourceSections": [
      2,
      4
    ]
  },
  {
    "id": "main",
    "title": "Main inequality",
    "ref": "(M) · §9",
    "section": 9,
    "card": "m\\,\\mathrm{rem}\\le fa(\\log b)^5",
    "text": "For the data supplied by Construction and scales at each sufficiently large scale,",
    "math": [
      "m\\,\\mathrm{rem}\\le fa(\\log b)^5."
    ],
    "note": "Section 9 proves the deduction from A, B and C. Their upper and lower bounds use the same main term h.",
    "requires": [
      "a",
      "b",
      "c"
    ]
  },
  {
    "id": "a",
    "title": "Short forms",
    "ref": "Theorem A · §12",
    "section": 12,
    "card": "\\|\\Theta_1(g\\mathfrak p\\varphi)\\|_\\sigma^2\\le e^{h-m\\,\\mathrm{rem}+\\mathcal E}",
    "text": "For the data in Construction and scales, the integral source forms satisfying",
    "math": [
      "\\|\\Theta_1(g\\mathfrak p\\varphi)\\|_\\sigma^2\\le e^{h-m\\,\\mathrm{rem}+\\mathcal E}\\quad\\text{for every }g,\\sigma"
    ],
    "after": "span $S$. For finite $T\\subseteq G$, every family from the translated images of integral source forms has index at most",
    "conclusion": "|T|\\,\\dim S\\cdot2fa(\\log b)^3.",
    "note": "Section 12 outlines the proof; §11 supplies the seesaw identity. The full proof is in the formal development.",
    "requires": [],
    "sourceSections": [
      9,
      11,
      12
    ]
  },
  {
    "id": "b",
    "title": "Enough forms",
    "ref": "Theorem B · §13",
    "section": 13,
    "card": "\\dim\\!\\sum_{g\\in T}g\\mathfrak p(S)\\ge(1-4/b^2)D",
    "text": "For the data in Construction and scales, $D>0$ and some $T\\subseteq G$ satisfies",
    "math": [
      "|T|\\,\\dim S\\le5D\\log(1+2b^2)",
      "\\dim\\!\\sum_{g\\in T}g\\mathfrak p(S)\\ge(1-4/b^2)D."
    ],
    "note": "Section 13 outlines the second-moment argument. The full proof is in the formal development.",
    "requires": [],
    "sourceSections": [
      11,
      13
    ]
  },
  {
    "id": "c",
    "title": "Integral forms are long",
    "ref": "Theorem C · §§9, 14",
    "section": 14,
    "card": "D(h-3\\mathcal E)\\le c+2\\delta",
    "text": "For the data in Construction and scales, let $n\\ge(1-4/b^2)D$ independent target forms have index at most $\\delta$ and covolume at most $c$. Then",
    "math": [
      "D(h-3\\mathcal E)\\le c+2\\delta."
    ],
    "note": "Section 9 states the bound; §14 outlines its proof. The full proof is in the formal development.",
    "requires": [],
    "sourceSections": [
      9,
      11,
      14
    ]
  }
];
export const layers=[["rh"],["bound","criterion","prime"],["main"],["a","b","c"]];
export const toolLocations={
  "construction": {
    "owner": "main",
    "index": 0,
    "step": 0
  },
  "volume": {
    "owner": "main",
    "index": 1,
    "step": 0
  },
  "parameters": {
    "owner": "bound",
    "index": 0,
    "step": 1
  },
  "auxiliary-errors": {
    "owner": "bound",
    "index": 1,
    "step": 2
  },
  "real-extension": {
    "owner": "bound",
    "index": 2,
    "step": 3
  },
  "zeta-link": {
    "owner": "rh",
    "index": 0,
    "step": 3
  },
  "reflection": {
    "owner": "rh",
    "index": 1,
    "step": 4
  }
};
