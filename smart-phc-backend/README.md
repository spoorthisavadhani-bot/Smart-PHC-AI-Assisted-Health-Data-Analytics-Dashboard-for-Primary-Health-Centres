# Smart PHC AI backend

This Node.js service powers the separate chatbot page. GitHub Pages cannot run this backend; deploy this folder as a separate Node web service.

## Deployment settings
- Root directory: `smart-phc-backend`
- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `OPENAI_API_KEY`, `OPENAI_MODEL`, `ALLOWED_ORIGINS`

Set `ALLOWED_ORIGINS` to the exact GitHub Pages origin: `https://spoorthisavadhani-bot.github.io`.

Keep the API key only in the hosting provider's secret environment settings. Never add it to GitHub, browser JavaScript or a screenshot. API use may involve charges and account eligibility requirements; have a parent/guardian or project mentor supervise account and billing setup. Check current provider plans before deployment.

This is an academic project explainer, not a clinical system. Use synthetic data only.