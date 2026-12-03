# Devpost Submission Copy — AI OpenBuild ($150)

## Project Name
**ContractLens AI**

## Tagline
Zero-backend hybrid AI contract reviewer that flags predatory clauses in <2ms, writes balanced redlines, and documents its own edge-case limits.

## Links
- **GitHub Repository**: `https://github.com/wuge-xu/contractlens-ai`
- **Live Public Demo**: `https://wuge-xu.github.io/contractlens-ai/`
- **Built With**: `javascript`, `html5`, `css3`, `deepseek-api`, `openai-compatible-api`, `node-test`

## The Idea & How the AI Works
Freelancers and solo builders frequently sign commercial agreements hiding uncapped liability, background IP grabs, or Net-90 pay-when-paid clauses. **ContractLens AI** pairs a deterministic, negation-guarded rule engine (`docs/engine.mjs`) with an optional browser-side BYOK LLM second-pass (`deepseek-chat` or any OpenAI-compatible model). The deterministic layer guarantees instant, private, hallucination-free baseline scoring (`0–100`) and copy-ready redlines; the LLM layer synthesizes cross-clause risks and negotiation priority.

## Honest Limitations & Testing
- Automated `node --test` suite (`tests/engine.test.mjs`) verifies 4 core scenarios: critical trap detection on predatory freelance contracts, zero false positives on balanced NDAs (negation guards), monotonic risk ordering across 3 contract archetypes, and structured prompt/Markdown export.
- Explicitly documents failure cases right inside the UI (e.g., cross-referenced exhibits and legal double-negatives) so users know where deterministic parsing stops and human/LLM review begins.
