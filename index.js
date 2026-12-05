const express = require('express');
const Unblocker = require('unblocker');

const app = express();
const unblocker = new Unblocker({ prefix: '/proxy/' });

app.use(unblocker);

app.get('/', (req, res) => {
  res.send(`
    <!doctype html>
    <html>
    <head><title>Proxy</title></head>
    <body style="font-family:system-ui;background:#0d1117;color:#fff;display:grid;place-items:center;height:100vh;margin:0;">
      <form onsubmit="event.preventDefault(); location.href='/proxy/' + document.getElementById('u').value;">
        <input id="u" type="url" placeholder="https://example.com" required style="padding:10px;width:300px;border-radius:6px;border:1px solid #333;background:#161b22;color:#fff;">
        <button type="submit" style="padding:10px 16px;border-radius:6px;border:none;background:#238636;color:#fff;font-weight:bold;">Go</button>
      </form>
    </body>
    </html>
  `);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Running on ' + port));
