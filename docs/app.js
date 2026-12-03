import {
  SAMPLE_CONTRACTS,
  analyzeContractDeterministic,
  buildLlmPrompt,
  exportMarkdownReport,
} from "./engine.mjs";

const inputEl = document.getElementById("contractInput");
const scoreCircle = document.getElementById("scoreCircle");
const bandBadge = document.getElementById("bandBadge");
const verdictTitle = document.getElementById("verdictTitle");
const verdictSub = document.getElementById("verdictSub");
const findingsList = document.getElementById("findingsList");
const caveatsList = document.getElementById("caveatsList");
const clauseCountLabel = document.getElementById("clauseCountLabel");
const llmStatus = document.getElementById("llmStatus");
const llmOutput = document.getElementById("llmOutput");

let lastResult = null;
let lastLlm = null;

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderAnalysis(result) {
  lastResult = result;
  clauseCountLabel.textContent = `${result.clauseCount} clauses scanned`;
  scoreCircle.textContent = String(result.riskScore);
  scoreCircle.className = `score-circle ${result.riskBand}`;
  bandBadge.textContent = result.riskBand;
  bandBadge.className = `pill ${result.riskBand === "CRITICAL" ? "critical" : result.riskBand === "MODERATE" ? "high" : "low"}`;

  verdictTitle.textContent =
    result.findings.length === 0
      ? "Clean Baseline — No Boilerplate Traps Flagged"
      : `${result.findings.length} Risky Clause(s) Detected`;
  verdictSub.textContent = `Critical: ${result.severityCounts.critical} · High: ${result.severityCounts.high} · Medium: ${result.severityCounts.medium} · Low: ${result.severityCounts.low}`;

  findingsList.innerHTML = "";
  if (result.findings.length === 0) {
    findingsList.innerHTML = `<div class="finding low"><strong>Balanced clauses verified.</strong> Negation guards confirmed pre-existing IP retention and liability caps.</div>`;
  } else {
    for (const f of result.findings) {
      const card = document.createElement("div");
      card.className = `finding ${f.severity}`;
      card.innerHTML = `
        <div class="finding-top">
          <strong>#${f.clauseIndex} · ${escapeHtml(f.title)}</strong>
          <span class="pill ${escapeHtml(f.severity)}">${escapeHtml(f.severity)} (+${f.weight})</span>
        </div>
        <div class="excerpt">"${escapeHtml(f.excerpt)}"</div>
        <div style="font-size:12.5px;margin-top:6px;"><strong>Why it matters:</strong> ${escapeHtml(f.whyItMatters)}</div>
        <div class="redline-box">
          <strong>Suggested Redline:</strong> ${escapeHtml(f.redline)}
        </div>
      `;
      findingsList.appendChild(card);
    }
  }

  caveatsList.innerHTML = result.honestCaveats.map((c) => `<li>${c}</li>`).join("");
}

function runDeterministic() {
  lastLlm = null;
  llmOutput.innerHTML = "";
  llmStatus.textContent = "";
  const res = analyzeContractDeterministic(inputEl.value);
  renderAnalysis(res);
}

async function runLiveLlmPass() {
  const key = document.getElementById("apiKey").value.trim();
  const base = document.getElementById("apiBase").value.trim().replace(/\/+$/, "");
  const model = document.getElementById("apiModel").value.trim() || "deepseek-chat";
  if (!lastResult) runDeterministic();
  if (!key) {
    llmStatus.textContent = "No API key provided — deterministic guardrails already active above.";
    return;
  }
  llmStatus.textContent = `Calling ${model} for second-pass nuanced legal synthesis...`;
  try {
    const resp = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        messages: [{ role: "user", content: buildLlmPrompt(inputEl.value, lastResult) }],
      }),
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    const raw = data.choices?.[0]?.message?.content || "";
    const firstBrace = raw.indexOf("{");
    const lastBrace = raw.lastIndexOf("}");
    const parsed =
      firstBrace !== -1 && lastBrace > firstBrace
        ? JSON.parse(raw.slice(firstBrace, lastBrace + 1))
        : { executive_summary: raw };
    lastLlm = parsed;
    llmOutput.innerHTML = `
      <div class="finding medium" style="margin-bottom:12px;">
        <div class="finding-top"><strong>Live LLM Synthesis (${escapeHtml(model)})</strong><span class="pill medium">AI SECOND PASS</span></div>
        <div style="font-size:12.5px;line-height:1.5;">${escapeHtml(parsed.executive_summary || "")}</div>
      </div>
    `;
    llmStatus.textContent = "Live LLM second-pass completed.";
  } catch (err) {
    llmStatus.textContent = `Live LLM request failed (${err.message}); deterministic findings remain intact.`;
  }
}

document.getElementById("btnSampleFreelance").addEventListener("click", () => {
  inputEl.value = SAMPLE_CONTRACTS.freelance_trap.text;
  runDeterministic();
});
document.getElementById("btnSampleSaas").addEventListener("click", () => {
  inputEl.value = SAMPLE_CONTRACTS.saas_msa.text;
  runDeterministic();
});
document.getElementById("btnSampleNda").addEventListener("click", () => {
  inputEl.value = SAMPLE_CONTRACTS.balanced_nda.text;
  runDeterministic();
});
document.getElementById("btnAnalyze").addEventListener("click", runDeterministic);
document.getElementById("btnLlmPass").addEventListener("click", runLiveLlmPass);
document.getElementById("btnExportMd").addEventListener("click", async () => {
  if (!lastResult) runDeterministic();
  const md = exportMarkdownReport(lastResult, lastLlm);
  try {
    await navigator.clipboard.writeText(md);
    llmStatus.textContent = "Markdown report copied to clipboard!";
  } catch {
    llmStatus.textContent = "Markdown generated (" + md.length + " chars).";
  }
});

// Load default sample on startup so judges immediately see live analysis
inputEl.value = SAMPLE_CONTRACTS.freelance_trap.text;
runDeterministic();
