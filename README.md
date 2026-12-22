# Technical Learning Hub

**Live application:** https://waseemraza844.github.io/technical-learning-hub/

An interactive technical learning and interview preparation platform covering GenAI, machine learning, software engineering, wireless networks, and system design.

## Learning tracks
Choose a track tab, review the categorized refresher primer (concept blocks, worked examples, comparison tables and interview takeaways), then practice. Desktop uses up to 1680px of width with responsive columns and 19px default body text (17px on small screens); each interview answer includes a spoken response and deeper explanation. All interview answers and code solutions are folded. MCQs provide immediate feedback. No API key or backend required.

| Track | Primer topics | Interview/math | MCQs | Coding |
|---|---:|---:|---:|---:|
| GenAI & LLMs | 5 | 25 | 15 | 5 |
| Machine Learning | 5 | 24 | 13 | 4 |
| Deep Learning | 4 | 20 | 10 | 4 |
| Reinforcement Learning | 4 | 15 | 9 | 3 |
| Databases & SQL | 7 | 34 | 19 | 12 |
| Programming | 9 | 59 | 30 | 8 |

Practice files: `practice.py` (GenAI), `practice_ml.py`, `practice_dl.py`, `practice_rl.py`, `practice_sql.py`, `practice_programming.py`. The ML pipeline exercise is a separate scikit-learn sketch; other new exercises use the Python standard library and include unit tests.

### Programming practice
The programming track prioritizes cross-language concepts (Python, Java, C, C++) including OOP, copying and views, ownership, language runtimes, data structures, concurrency, testing and design. Python exercises use the standard library; run `python practice_programming.py` after implementing TODOs. Run `python practice_programming.py --self-test` to check reference solutions; CI also checks them. C/C++/Java code snippets are illustrative, not standalone executable exercises.

### Database & SQL practice
The database track includes a fixed university schema with keys, relationships, normalization, joins, CTEs, window functions and transactions. Use `python practice_sql.py --list` and `python practice_sql.py db-c1 --file answer.sql` to check your SQL against the sample database. `python practice_sql.py --schema` prints the DDL and sample rows. No credentials or database installation required. The runner compares result rows (including ordering); alternate correct queries are accepted. The CI workflow runs `python3 practice_sql.py --self-test` to validate every reference solution.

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

### GitHub Pages — permanent website
Expected site: https://waseemraza844.github.io/technical-learning-hub/

One-time activation:
1. Open [Settings → Pages](https://github.com/WaseemRaza844/technical-learning-hub/settings/pages).
2. Under Build and deployment → Source, choose **GitHub Actions**.
3. Open [Actions → Validate and deploy learning hub](https://github.com/WaseemRaza844/technical-learning-hub/actions/workflows/pages.yml), select Run workflow, and use main.
4. After the deployment job succeeds, open the URL in its github-pages environment.

Every push to main now triggers validation and deployment. The workflow assembles a dedicated static artifact from docs/ with the interactive index.html at its root, then verifies the public URL and JavaScript assets. A root-level index.html also provides the application if branch-root publishing is selected. The README is never the intended homepage. A private repository requires a GitHub plan supporting private-repository Pages; the published site may be publicly accessible even when the repository is private. Do not put personal information, credentials, or private answers into docs/. No repository visibility or Pages settings were changed by this commit.

Run the same content checks locally with `node scripts/validate-site.cjs` and `node --check docs/app.js`. The coding exercise unit tests intentionally fail until a learner implements the exercises; they are not deployment gates.

### Two-hour learning plan
- 20 min: AI, ML, GenAI, GPT, LLMs and tokens.
- 25 min: Transformers, attention, BERT/GPT, inference and context.
- 20 min: pretraining, instruction tuning, RLHF, LoRA and quantization.
- 30 min: prompts, RAG, vector search, agents, LangGraph and MCP.
- 25 min: evaluation, security, scenarios, and at least two coding challenges.

Try explaining each interview question before revealing the answer. Use the MCQs to identify weak concepts. The GenAI 45-item bank is a reference, not a requirement to finish every exercise in two hours.

## Files
- index.html — root-level application fallback for branch publishing
- scripts/build-site.cjs — creates the deployable website with an explicit homepage
- scripts/verify-live.cjs — confirms the live root serves the current interactive application
- docs/index.html — static UI, filters and scrolling layout
- docs/app.js — feedback, local progress and evaluation-prompt copying
- docs/data/genai.js — version-controlled question bank
- practice.py — editable Python exercises and unit tests
- .devcontainer/devcontainer.json — private forwarded development port

## Limitations
Voice dictation relies on browser speech recognition and may send speech to the browser provider; raw audio is not stored by this app. Progress stays in browser localStorage and can be exported, not synced across devices. Open-ended grading is done in ChatGPT using copied prompts; Python and SQL run in local Python or Codespaces, not directly in the web page. No paid services or credentials are required. More modules can be added to the module registry in docs/app.js and included as data scripts in docs/index.html. Each track has a primer and its own unique question IDs.
