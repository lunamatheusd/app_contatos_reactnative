
# Contatos Expo Frontend (minimal)

This is a minimal Expo React Native app that lists contacts and lets you add/delete contacts.

Important notes:
- The app is configured by default to call a backend proxy at `http://10.0.2.2:3000/api/` which is useful when running Android emulator on the same machine.
- If you run the backend on another host or use a physical device, change `BASE_URL` in `App.js` to point to your backend (or directly to the hosted API: https://api-contatos-30-05-2025-1-qypf.onrender.com/).

Quick start:
1. Install Expo CLI and dependencies:
```
cd frontend
npm install
npm start
```
2. Run on an emulator or device using Expo.
