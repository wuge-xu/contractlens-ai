/**
 * ContractLens AI — Hybrid Deterministic + LLM Clause Risk & Redline Engine.
 * Works identically in Node.js (unit tests) and browser (zero-backend GitHub Pages).
 */

export const CLAUSE_RULES = [
  {
    id: "ip_all_inventions",
    title: "Overbroad IP & Background Invention Assignment",
    severity: "critical",
    weight: 22,
    patterns: [
      /\b(?:all|any)\s+(?:inventions|intellectual property|work product|ideas|developments)\b.{0,80}\b(?:whether or not|on or off|prior to|outside|assigns all right)\b/i,
      /\bwork made for hire\b.{0,90}\b(?:perpetual|irrevocable|worldwide|all background)\b/i,
    ],
    negationGuard: /\b(?:excludes?|retains?\s+ownership\s+of)\s+(?:prior|background|pre-existing)\s+(?:ip|intellectual property|inventions)\b/i,
    whyItMatters: "Could accidentally transfer ownership of your pre-existing libraries, side projects, or tools built outside working hours.",
    redline: "Contractor assigns IP solely in final Deliverables created specifically under this SOW upon full payment. Contractor retains all right, title, and interest in Pre-Existing IP and generic utilities, granting Client a non-exclusive license to use any Pre-Existing IP embedded in Deliverables.",
  },
  {
    id: "unlimited_liability",
    title: "Uncapped / Unlimited Liability or Indemnification",
    severity: "critical",
    weight: 22,
    patterns: [
      /\b(?:unlimited\s+liability|without\s+limit(?:ation)?|uncapped\s+indemnif)/i,
      /\bindemnify\b.{0,90}\b(?:any and all|all claims|consequential|indirect|punitive)\b/i,
    ],
    negationGuard: /\bliability\s+(?:shall\s+not\s+exceed|is\s+capped\s+at)\b/i,
    whyItMatters: "Exposes an individual builder or small studio to financial damages far exceeding the total contract fee.",
    redline: "Except for willful misconduct, each party's aggregate liability under this Agreement is capped at the total fees actually paid under the applicable SOW in the preceding 12 months, and neither party is liable for indirect or consequential damages.",
  },
  {
    id: "non_compete_overreach",
    title: "Broad Non-Compete / Industry Lock-Out",
    severity: "high",
    weight: 16,
    patterns: [
      /\b(?:non-compete|not\s+compete|refrain\s+from\s+(?:working|engaging|providing\s+services))\b.{0,90}\b(?:\d+\s*(?:months?|years?)|worldwide|similar\s+industry|competing)\b/i,
    ],
    negationGuard: /\bno\s+non-compete\b/i,
    whyItMatters: "Blocks you from taking future projects in your own technical domain for months or years after a short engagement.",
    redline: "Replace the non-compete with a targeted confidentiality and non-use obligation: Contractor will not disclose or use Client's Confidential Information for any third party, but remains free to serve other clients in the same industry.",
  },
  {
    id: "delayed_payment_net60",
    title: "Extended Payment Terms (Net-60 / Net-90 / Pay-When-Paid)",
    severity: "high",
    weight: 14,
    patterns: [
      /\bnet\s*(?:60|75|90|120)\b/i,
      /\bpay(?:able)?\s+(?:only\s+)?when\s+(?:client\s+is\s+)?paid\b/i,
      /\bwithin\s+(?:60|75|90|120)\s+days\s+of\s+invoice\b/i,
    ],
    negationGuard: null,
    whyItMatters: "Turns you into an interest-free lender and shifts Client's collection risk onto you.",
    redline: "Invoices are due Net-15 from receipt. Late undisputed balances accrue interest at 1.5% per month, and Contractor may pause work if any invoice is more than 10 business days overdue.",
  },
  {
    id: "auto_renewal_trap",
    title: "Silent Auto-Renewal with Narrow Cancellation Window",
    severity: "medium",
    weight: 10,
    patterns: [
      /\bautomatically\s+renew(?:s|ed)?\b.{0,160}\b(?:30|60|90)\s+days\b/i,
      /\bauto-renew(?:al)?\b.{0,120}\b(?:written\s+notice|unless\s+terminated)\b/i,
    ],
    negationGuard: /\bno\s+automatic\s+renewal\b/i,
    whyItMatters: "Locks you into another full annual term if you miss a narrow 60-to-90 day opt-out deadline.",
    redline: "Agreement expires at the end of the Initial Term unless renewed by mutual written consent (or allows cancellation at any time with 30 days' email notice and pro-rata refund).",
  },
  {
    id: "unilateral_termination",
    title: "One-Sided Termination Without Payment for Work Done",
    severity: "high",
    weight: 15,
    patterns: [
      /\bterminate\b.{0,80}\b(?:for\s+convenience|at\s+any\s+time|without\s+cause)\b.{0,90}\b(?:without\s+(?:further\s+)?(?:liability|obligation|payment)|sole\s+discretion)\b/i,
    ],
    negationGuard: /\bpaid\s+for\s+all\s+work\s+performed\b/i,
    whyItMatters: "Allows the other party to cancel mid-project and avoid paying for milestones already in progress.",
    redline: "Either party may terminate for convenience with 14 days' written notice; Client shall pay for all hours/milestones performed up to the effective termination date plus any non-cancellable expenses.",
  },
  {
    id: "unilateral_change",
    title: "Unilateral Terms Modification",
    severity: "medium",
    weight: 9,
    patterns: [
      /\b(?:may\s+modify|reserve(?:s)?\s+the\s+right\s+to\s+(?:change|amend|update))\b.{0,70}\b(?:at\s+any\s+time|without\s+(?:prior\s+)?notice|sole\s+discretion)\b/i,
    ],
    negationGuard: /\bmutual\s+written\s+(?:agreement|consent)\b/i,
    whyItMatters: "Lets one party silently rewrite pricing, SLA, or ownership terms after you sign.",
    redline: "Any amendment to this Agreement requires mutual written consent signed by authorized representatives of both parties.",
  },
  {
    id: "arbitration_distant_venue",
    title: "Mandatory Distant Venue / One-Sided Legal Fee Shifting",
    severity: "low",
    weight: 7,
    patterns: [
      /\b(?:waives?\s+(?:any\s+)?right\s+to\s+(?:jury\s+trial|class\s+action)|exclusive\s+jurisdiction)\b.{0,80}\b(?:prevailing\s+party|client['’]s\s+home|binding\s+arbitration)\b/i,
    ],
    negationGuard: null,
    whyItMatters: "Makes enforcing small unpaid invoices cost-prohibitive if you must litigate in a distant jurisdiction.",
    redline: "Disputes under $15,000 may be resolved via remote/online small-claims or expedited virtual arbitration, with each party bearing its own costs unless a party acts in bad faith.",
  },
];

export const SAMPLE_CONTRACTS = {
  freelance_trap: {
    label: "Predatory Freelance Dev Agreement (High Risk)",
    text: `INDEPENDENT CONTRACTOR AGREEMENT

1. Intellectual Property. Contractor hereby assigns all right, title, and interest in any inventions, intellectual property, work product, and ideas conceived whether or not during working hours or prior to this Agreement as a work made for hire on a perpetual, irrevocable, worldwide basis.

2. Payment Terms. Client shall pay approved invoices within 90 days of invoice (Net 90), and fees are payable only when Client is paid by its end customer.

3. Non-Compete. Contractor agrees to refrain from working or providing services in any similar industry for 24 months worldwide after termination.

4. Liability & Indemnification. Contractor accepts unlimited liability and agrees to indemnify Client against any and all claims, including consequential and indirect damages, without limitation.

5. Termination. Client may terminate this Agreement at any time without cause and without further liability or payment at its sole discretion. Client also reserves the right to modify these terms at any time without prior notice.`,
  },
  saas_msa: {
    label: "Aggressive Enterprise SaaS MSA (Medium Risk)",
    text: `MASTER SUBSCRIPTION AGREEMENT

1. Term & Renewal. This Agreement shall automatically renew for successive 12-month periods unless Customer provides written notice of non-renewal at least 90 days prior to the end of the current term.

2. Modifications. Vendor reserves the right to change or update SLA commitments and pricing at any time at its sole discretion.

3. Payment. Invoices are due Net 60 from the invoice date.

4. Disputes. Customer waives any right to jury trial or class action and submits to exclusive jurisdiction and binding arbitration in Vendor's home state, with prevailing party fee recovery.

5. Background IP. Each party retains ownership of pre-existing intellectual property brought into the engagement.`,
  },
  balanced_nda: {
    label: "Balanced Mutual Consulting NDA (Low Risk)",
    text: `MUTUAL NON-DISCLOSURE & CONSULTING AGREEMENT

1. Pre-Existing IP. Contractor retains ownership of pre-existing intellectual property and generic open-source tooling. Client owns final Deliverables upon full payment.

2. Payment. Undisputed invoices are due Net 15.

3. Liability Cap. Each party's aggregate liability is capped at the total fees paid in the prior 12 months.

4. Amendments. Changes require mutual written agreement signed by both parties. There is no non-compete and no automatic renewal.`,
  },
};

export function splitClauses(contractText) {
  return String(contractText || "")
    .split(/\n\s*\n+/)
    .map((block) => block.trim())
    .filter((block) => block.length > 0);
}

export function analyzeContractDeterministic(contractText) {
  const clauses = splitClauses(contractText);
  const findings = [];
  const seenRuleIds = new Set();

  for (let idx = 0; idx < clauses.length; idx++) {
    const clause = clauses[idx];
    for (const rule of CLAUSE_RULES) {
      if (seenRuleIds.has(rule.id)) continue;
      const matched = rule.patterns.some((re) => re.test(clause));
      if (!matched) continue;
      if (rule.negationGuard && rule.negationGuard.test(clause)) {
        continue;
      }
      seenRuleIds.add(rule.id);
      findings.push({
        ruleId: rule.id,
        clauseIndex: idx + 1,
        excerpt: clause.length > 260 ? clause.slice(0, 257) + "..." : clause,
        title: rule.title,
        severity: rule.severity,
        weight: rule.weight,
        whyItMatters: rule.whyItMatters,
        redline: rule.redline,
        source: "deterministic-guardrail",
      });
    }
  }

  const rawScore = findings.reduce((acc, f) => acc + f.weight, 0);
  const riskScore = Math.min(100, rawScore);
  const riskBand =
    riskScore >= 60 ? "CRITICAL" : riskScore >= 30 ? "MODERATE" : riskScore > 0 ? "LOW" : "CLEAN";

  const severityCounts = { critical: 0, high: 0, medium: 0, low: 0 };
  for (const f of findings) {
    severityCounts[f.severity] = (severityCounts[f.severity] || 0) + 1;
  }

  return {
    clauseCount: clauses.length,
    riskScore,
    riskBand,
    severityCounts,
    findings,
    honestCaveats: [
      "Deterministic regex guardrails can miss risks split across two separate sections or hidden in an external Schedule A.",
      "Double-negatives or bespoke legal idioms (e.g., 'notwithstanding Section 4.2') require human legal review or live LLM reasoning.",
      "This tool provides negotiation preparation—not formal legal advice.",
    ],
  };
}

export function buildLlmPrompt(contractText, baseline) {
  const detected = baseline.findings.map((f) => `- ${f.title} (${f.severity})`).join("\n") || "- None detected deterministically";
  return [
    "You are ContractLens AI, a concise commercial contract risk reviewer.",
    "Given the contract below and the baseline deterministic findings, return STRICT JSON:",
    '{"executive_summary": "...", "missed_subtle_risks": [{"title": "...", "severity": "high|medium|low", "whyItMatters": "...", "redline": "..."}], "negotiation_priority": ["1...", "2..."]}',
    "",
    "Baseline findings already caught:",
    detected,
    "",
    "Contract text:",
    String(contractText || "").slice(0, 5000),
  ].join("\n");
}

export function exportMarkdownReport(result, llmEnhancement = null) {
  const lines = [
    "# ContractLens AI — Risk & Redline Report",
    "",
    `- **Risk Score**: ${result.riskScore}/100 (${result.riskBand})`,
    `- **Clauses Scanned**: ${result.clauseCount}`,
    `- **Findings**: ${result.findings.length} (Critical: ${result.severityCounts.critical}, High: ${result.severityCounts.high}, Medium: ${result.severityCounts.medium}, Low: ${result.severityCounts.low})`,
    "",
    "## Flagged Clauses & Suggested Redlines",
    "",
  ];

  if (result.findings.length === 0) {
    lines.push("No high-risk boilerplate traps detected by deterministic rules.");
  } else {
    for (const f of result.findings) {
      lines.push(`### [${f.severity.toUpperCase()}] ${f.title} (Clause #${f.clauseIndex})`);
      lines.push(`> ${f.excerpt}`);
      lines.push(`- **Why it matters**: ${f.whyItMatters}`);
      lines.push(`- **Suggested Redline**: ${f.redline}`);
      lines.push("");
    }
  }

  if (llmEnhancement && llmEnhancement.executive_summary) {
    lines.push("## Live LLM Second-Pass Synthesis");
    lines.push(llmEnhancement.executive_summary);
    if (Array.isArray(llmEnhancement.negotiation_priority) && llmEnhancement.negotiation_priority.length) {
      lines.push("");
      lines.push("### Negotiation Priority");
      for (const p of llmEnhancement.negotiation_priority) {
        lines.push(`- ${p}`);
      }
    }
    lines.push("");
  }

  lines.push("## Known Limitations & Failure Cases");
  for (const c of result.honestCaveats) {
    lines.push(`- ${c}`);
  }
  return lines.join("\n");
}
