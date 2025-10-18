# Repo Info

- Name: MeFit fullstack
- Frontend: static HTML/CSS/JS in mefit-project/frontend
- Backend: Node/Express in mefit-project/backend (entry: api/index.js)
- Common dev ports: 5000 for API

## Backend scripts
- dev: node --watch api/index.js (NODE_ENV=development)
- start: node api/index.js (NODE_ENV=production)

## Notes
- Frontend fetches API via script.js using a resilient base: prefers localhost:5000 on local; falls back to Render.
- You can override API base: localStorage.setItem('apiBase', 'http://localhost:5000/api')