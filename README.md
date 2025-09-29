
# Contatos Fullstack (minimal)

Contains two folders:
- backend : a tiny Express proxy that forwards requests to the hosted API (default: https://api-contatos-30-05-2025-1-qypf.onrender.com/)
- frontend: a minimal Expo React Native app that consumes the backend (or the hosted API directly).

How to run locally:
1. Start the backend proxy (from this repo's backend folder):
   - Set API_BASE_URL if you want to point to a different API.
   - npm install && npm start

2. Start the frontend (Expo):
   - cd frontend
   - npm install && npm start
   - Open the app in an emulator or on device via Expo.

Notes:
- The app expects the upstream API to provide the following paths (common REST patterns):
  GET  /contatos          -> list contacts
  POST /contatos          -> create contact (body JSON: { nome, telefone })
  DELETE /contatos/:id    -> delete contact by id
If your API uses different route names/fields, adjust `App.js` accordingly.
