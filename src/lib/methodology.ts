export const METHODOLOGY_STEPS = [
  { n: 1, title: "Problem definition", text: "State the decision, its objective, scope, constraints, and time horizon." },
  { n: 2, title: "Evidence & data quality", text: "Collect sources, separate verified facts from assumptions, and flag gaps." },
  { n: 3, title: "Alternative identification", text: "List the feasible options under consideration, noting who proposed each." },
  { n: 4, title: "Multi-criteria evaluation", text: "Score alternatives against weighted benefit and cost criteria." },
  { n: 5, title: "Risk & uncertainty", text: "Register risks with likelihood, impact, evidence, and mitigation." },
  { n: 6, title: "Sensitivity & robustness", text: "Test how rankings change when weights or assumptions shift." },
  { n: 7, title: "Explainable recommendation", text: "Present a rationale that traces back to inputs, methods, and evidence." },
  { n: 8, title: "Human review & decision", text: "A qualified reviewer approves, rejects, or requests changes — and it is recorded." },
] as const;
