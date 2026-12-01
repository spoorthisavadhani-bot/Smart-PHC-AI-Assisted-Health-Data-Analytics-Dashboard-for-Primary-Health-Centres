# Smart PHC Website

Project website and separate AI assistant page for the Smart PHC academic demonstration.

## Pages
- `index.html` — project overview
- `chatbot.html` — separate AI chatbot interface

## Publish with GitHub Pages
This project folder is inside the existing portfolio repository. After the files are committed, open repository **Settings → Pages** and ensure Pages is enabled from the `main` branch. The project page should then be available at:

`https://spoorthisavadhani-bot.github.io/Spoorthi-s-avadhani/smart-phc/`

Chatbot page:

`https://spoorthisavadhani-bot.github.io/Spoorthi-s-avadhani/smart-phc/chatbot.html`

## AI backend still required
GitHub Pages only serves static files. The chatbot interface calls a separate private backend at the URL in `config.js`. Do not put an API key in this folder or in a public GitHub repository. The backend must be deployed separately and configured with a secret key in the hosting provider's environment settings. Use synthetic data only; do not enter patient-identifying information. This is a project explainer, not a clinical tool.