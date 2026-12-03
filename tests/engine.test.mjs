import test from "node:test";
import assert from "node:assert/strict";
import {
  SAMPLE_CONTRACTS,
  analyzeContractDeterministic,
  buildLlmPrompt,
  exportMarkdownReport,
} from "../docs/engine.mjs";

test("detects multiple critical & high traps in predatory freelance agreement", () => {
  const res = analyzeContractDeterministic(SAMPLE_CONTRACTS.freelance_trap.text);
  assert.ok(res.riskScore >= 80, `Expected high risk score, got ${res.riskScore}`);
  assert.equal(res.riskBand, "CRITICAL");
  const ids = new Set(res.findings.map((f) => f.ruleId));
  assert.ok(ids.has("ip_all_inventions"));
  assert.ok(ids.has("unlimited_liability"));
  assert.ok(ids.has("non_compete_overreach"));
  assert.ok(ids.has("delayed_payment_net60"));
  assert.ok(ids.has("unilateral_termination"));
});

test("balanced NDA triggers zero false positives thanks to negation guards", () => {
  const res = analyzeContractDeterministic(SAMPLE_CONTRACTS.balanced_nda.text);
  assert.equal(res.findings.length, 0, `Expected 0 findings, got ${JSON.stringify(res.findings)}`);
  assert.equal(res.riskScore, 0);
  assert.equal(res.riskBand, "CLEAN");
});

test("SaaS MSA produces moderate risk score between clean NDA and predatory freelance", () => {
  const nda = analyzeContractDeterministic(SAMPLE_CONTRACTS.balanced_nda.text);
  const saas = analyzeContractDeterministic(SAMPLE_CONTRACTS.saas_msa.text);
  const trap = analyzeContractDeterministic(SAMPLE_CONTRACTS.freelance_trap.text);
  assert.ok(nda.riskScore < saas.riskScore && saas.riskScore < trap.riskScore);
  assert.equal(saas.riskBand, "MODERATE");
});

test("prompt builder and markdown export produce structured audit output", () => {
  const res = analyzeContractDeterministic(SAMPLE_CONTRACTS.saas_msa.text);
  const prompt = buildLlmPrompt(SAMPLE_CONTRACTS.saas_msa.text, res);
  assert.ok(prompt.includes("ContractLens AI"));
  assert.ok(prompt.includes("Auto-Renewal"));
  const md = exportMarkdownReport(res, {
    executive_summary: "Focus on Net-60 and 90-day auto-renewal first.",
    negotiation_priority: ["Change Net-60 to Net-15", "Remove auto-renewal"],
  });
  assert.ok(md.includes("# ContractLens AI — Risk & Redline Report"));
  assert.ok(md.includes("Known Limitations & Failure Cases"));
  assert.ok(md.includes("Focus on Net-60"));
});
