const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
  <html>
  <body style="font-family:sans-serif;text-align:center;padding:80px;background:#0f1117;color:white">
    <h1>☁️ CloudScale — Project 2</h1>
    <p>Deployed by: mohammed yousef | anas gorman | adam salah </p>
    <p>Azure Container Instance — Running!</p>
  </body>
  </html>
  `);
});
server.listen(80, () => console.log('Running on port 80'));