
/*
 Simple Express proxy that forwards requests to the hosted API.
 Configure the target API with the environment variable API_BASE_URL.
 Default: https://api-contatos-30-05-2025-1-qypf.onrender.com/
*/
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const fetch = require('node-fetch');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(morgan('dev'));

const API_BASE = process.env.API_BASE_URL || 'https://api-contatos-30-05-2025-1-qypf.onrender.com/';

// Helper to forward requests
async function forward(req, res, path) {
  try {
    const url = new URL(path, API_BASE).toString();
    const opts = { method: req.method, headers: { ...req.headers } };
    // Remove host headers (node-fetch will set)
    delete opts.headers.host;
    if (req.method !== 'GET' && req.body) opts.body = JSON.stringify(req.body);
    const resp = await fetch(url, opts);
    const text = await resp.text();
    try { // try parse JSON
      const json = JSON.parse(text);
      res.status(resp.status).json(json);
    } catch(e) { res.status(resp.status).send(text); }
  } catch (err) { console.error(err); res.status(500).json({ error: 'proxy error', details: err.message }); }
}

// Example routes: adjust if the upstream API has different paths.
// Proxy all /api/* to the upstream (keeps the same path after /api/)
app.use('/api/*', (req, res) => {
  const upstreamPath = req.originalUrl.replace('/api/', '');
  forward(req, res, upstreamPath);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy server running on http://localhost:${PORT} and forwarding to ${API_BASE}`));
