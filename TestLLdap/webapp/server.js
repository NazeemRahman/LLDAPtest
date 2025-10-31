const express = require('express');
const bodyParser = require('body-parser');
const fetch = require('node-fetch');
const app = express();
 
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
 
const FUNCTION_AUTH_URL = process.env.FUNCTION_AUTH_URL || "";
 
app.get('/', (req, res) => res.sendFile(__dirname + '/public/index.html'));
 
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!FUNCTION_AUTH_URL) {
    return res.status(500).send('Function auth URL not configured.');
  }
 
  try {
    const resp = await fetch(FUNCTION_AUTH_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
 
    const data = await resp.json();
 
    if (resp.ok && data.authenticated) {
      res.send(`<h2>Login Success for ${username}</h2><a href="/">Back</a>`);
    } else {
      res.status(401).send(`<h2>Login Failed</h2><p>${data.message || 'Invalid credentials'}</p><a href="/">Back</a>`);
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Error contacting Function App.');
  }
});
 
const port = process.env.PORT || 3000;
app.listen(port, () => console.log('App running on port', port));
