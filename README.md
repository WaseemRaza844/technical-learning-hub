# Technical Learning Hub
An interactive technical learning and interview preparation platform covering GenAI, machine learning, software engineering, wireless networks, and system design.

## Start now: GenAI entry-level sprint
25 interview questions, 15 MCQs and 5 Python exercises, grouped by topic. Answers and code solutions are folded. MCQs show feedback immediately. No API key or backend required.

### Run in GitHub Codespaces (private)
Open Code → Codespaces → Create codespace on main. In the terminal:
```bash
python -m http.server 8000 --bind 0.0.0.0 --directory docs
```
Open port 8000 in your browser from the Ports tab; keep the port private. To practice Python, edit practice.py and run:
```bash
python practice.py
```
Tests initially fail because the functions are intentionally unfinished. Practice locally with the same commands, or open docs/index.html directly (browser dictation and clipboard behavior may vary).

### Optional GitHub Pages
If your plan supports Pages for a private repository, select Settings → Pages → Deploy from a branch → main → /docs. A private repository does not necessarily mean a private Pages site. Do not publish personal answers or secrets. No Pages configuration was changed by this commit.

### Two-hour learning plan
- 20 min: AI, ML, GenAI, GPT, LLMs and tokens.
- 25 min: Transformers, attention, BERT/GPT, inference and context.
- 20 min: pretraining, instruction tuning, RLHF, LoRA and quantization.
- 30 min: prompts, RAG, vector search, agents, LangGraph and MCP.
- 25 min: evaluation, security, scenarios, and at least two coding challenges.

Try explaining each interview question before revealing the answer. Use the MCQs to identify weak concepts. The full 45-item bank is a reference, not a requirement to finish every exercise in two hours.

## Files
- docs/index.html — static UI, filters and scrolling layout
- docs/app.js — feedback, local progress and evaluation-prompt copying
- docs/data/genai.js — version-controlled question bank
- practice.py — editable Python exercises and unit tests
- .devcontainer/devcontainer.json — private forwarded development port

## Limitations
Voice dictation relies on browser speech recognition and may send speech to the browser provider; raw audio is not stored by this app. Progress stays in browser localStorage and can be exported, not synced across devices. Open-ended grading is done in ChatGPT using copied prompts; code runs in Python, not directly in the web page. No paid services or credentials are required. More modules can be added to the module registry in docs/app.js.
