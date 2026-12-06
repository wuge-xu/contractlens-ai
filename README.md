> **Try Live Browser Contract Risk Auditor (Zero Install, 100% Client-Side):** https://wuge-xu.github.io/contract-guard.html
> **Commercial ContractLens AI + PatchPilot Audit Kit ($24):** https://chatterbox457.gumroad.com/l/lxddv

# ContractLens AI


> **Pro Commercial Kits & Support**: Looking for ready-to-deploy ZIP bundles, pre-verified test suites, and commercial-use templates? Check out our [Gumroad Engineering Store](https://chatterbox457.gumroad.com) ([\PLE-VerifyPro Suite\](https://chatterbox457.gumroad.com/l/nszjie) · [\Python Automation & Data QA Kit\](https://chatterbox457.gumroad.com/l/yuapxa)) or support on [Ko-fi](https://ko-fi.com/wugexu).

> **AI OpenBuild Hackathon Submission** — An honest, zero-backend **Clause Risk & Negotiation Redline Studio** combining deterministic negation-guarded rules with optional BYOK live LLM synthesis.

## Live Demo
- **Public Web App (GitHub Pages)**: https://wuge-xu.github.io/contractlens-ai/

## Why We Built It
Freelancers, indie builders, and small studios routinely sign 6-page MSAs and contractor agreements containing uncapped liability, Net-90 pay-when-paid traps, or background-IP grabs. Sending confidential client contracts to opaque third-party SaaS servers creates privacy risk, while pure-LLM analyzers suffer from hallucinations and inconsistent severity scoring.

**ContractLens AI** uses a **two-layer hybrid AI architecture**:
1. **Deterministic Guardrail Layer (`docs/engine.mjs`)**: Runs locally in `<2ms` with zero network calls, detects 8 high-impact commercial contract traps, applies explicit **negation guards** to prevent false positives on balanced agreements, and outputs copy-ready balanced redline counter-clauses.
2. **Optional Live LLM Second-Pass (BYOK)**: Visitors can optionally enter any OpenAI-compatible endpoint/key (e.g., DeepSeek `deepseek-chat`) directly in their browser to synthesize nuanced cross-clause interactions and prioritized negotiation tactics.

## Honest Limitations & Edge Cases Tested
- **Cross-section overrides**: Clauses split across separate exhibits or schedules (`"notwithstanding Schedule B"`) cannot be caught by single-paragraph regex alone—that is why the optional LLM second-pass exists.
- **Negation false positives**: Verified in `tests/engine.test.mjs` that balanced NDAs stating `"Contractor retains ownership of pre-existing intellectual property"` and `"liability is capped at..."` score `0/100 (CLEAN)`.
- **Not legal advice**: Built for rapid negotiation prep, never a substitute for qualified counsel.

## Run Tests Locally
```bash
npm test
```
