# Backend proxy

This is a tiny Express server that forwards requests from `/api/*` to the upstream API defined by `API_BASE_URL` environment variable.

Default `API_BASE_URL` is: https://api-contatos-30-05-2025-1-qypf.onrender.com/

Install:
```
cd backend
npm install
npm start
```

When running, it will listen on port 3000 by default.
