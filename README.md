# CASPAM — Interactive Machine Learning Lab

**Course:** MATH 461 — Fundamentals of Machine Learning  
**Student:** Misbah Naz | **Roll No.:** BSM 23 2243  
**Institution:** CASPAM, Bahauddin Zakariya University, Multan

## Included in this package
- Responsive interactive learning website with the 19 course topics.
- Interactive regression, kNN, k-Means and FMCG stockout-risk demonstrations.
- A 30-question assessment quiz.
- **Practice & Solve:** built-in questions with answer checking and worked steps. This works without an API key.
- **Ask your own question:** optional AI tutor endpoint using a Netlify Function. The API key is kept server-side and is never included in the public HTML.

## Publish the website from an Android phone
1. Download and extract this ZIP on your phone (or upload the ZIP directly if the hosting service accepts it).
2. Open https://app.netlify.com/drop in Chrome and sign in/create a free Netlify account.
3. Upload the extracted website folder (the folder containing `index.html`, `netlify.toml` and the `netlify` folder). If the Drop page accepts a ZIP, upload this ZIP.
4. Wait for deployment and copy the public `https://....netlify.app` address.
5. Open that link in a private/incognito tab and test the practice questions, labs and quiz.

## Enable the optional AI Question Solver
The built-in Practice & Solve section is functional without any API subscription. The custom AI solver requires an API provider account and may incur usage charges.
1. Create an API key with a provider compatible with the OpenAI Chat Completions API.
2. In Netlify, open your site → Site configuration (or Project configuration) → Environment variables.
3. Add `AI_API_KEY` with your secret key. Optionally add `AI_MODEL` (default `gpt-4o-mini`) and `AI_BASE_URL` (default `https://api.openai.com/v1`).
4. Trigger a new deploy, then test Ask your own question.
5. Never paste the API key into `index.html`, GitHub, or any public code file.

If no API key is configured, the AI panel will clearly explain the setup needed; all other learning tools and built-in question practice remain available.

## Important academic transparency
This is an educational demonstration. The FMCG stockout tool is a transparent rule-based exposure calculator, **not a trained Random Forest prediction model**. The rotating 3D feature cube is conceptual, not a fitted 3D model visualization. Do not describe these as completed trained-model or quantitative rubric deliverables. Before submission, add documented datasets, trained and evaluated models, additional genuine visualizations/simulations, algorithm animations and references, and verify every claim in a live demonstration.

## GitHub repository
The competition guide also requires a public GitHub repository. Create a public repository and upload the contents of this folder. Include this README and cite any datasets, libraries and external code you use.
