// Test double for the Resend API. Usage: node scripts/mock-email-provider.mjs 4010
// POST /emails -> 200 normally; 500 after POST /__mode {"fail":true}. GET /__last returns the last email.
import http from 'node:http';
let fail = false;
let last = null;
http
  .createServer((req, res) => {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      if (req.url === '/__mode') { fail = JSON.parse(body).fail; res.end('ok'); return; }
      if (req.url === '/__last') { res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(last)); return; }
      if (req.url === '/emails' && req.method === 'POST') {
        if (!req.headers.authorization?.startsWith('Bearer ')) { res.statusCode = 401; res.end('{}'); return; }
        if (fail) { res.statusCode = 500; res.end('{"message":"simulated failure"}'); return; }
        last = JSON.parse(body);
        res.setHeader('content-type', 'application/json');
        res.end('{"id":"mock-1"}');
        return;
      }
      res.statusCode = 404; res.end();
    });
  })
  .listen(Number(process.argv[2] || 4010), () => console.log('mock email provider ready'));
