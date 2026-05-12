const http = require('http');

const port = process.env.PORT || 3000;
const tag = process.env.GIT_TAG || 'untagged';

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', tag }));
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`zcp-pipeline-probe ${tag}\n`);
});

server.listen(port, () => {
  console.log(`zcp-pipeline-probe listening on :${port}`);
});
