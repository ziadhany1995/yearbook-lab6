const http = require('node:http');
const crypto = require('node:crypto');

const sessions = new Set();

http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'POST' && req.url === '/mock-api/login') {
    let body = '';

    req.on('data', chunk => body += chunk);

    req.on('end', () => {
      let data;

      try {
        data = JSON.parse(body);
      } catch {
        res.writeHead(400);
        return res.end(JSON.stringify({ message: 'Invalid request' }));
      }

      if (
        data.email === 'mock.user@student.giu-uni.de' &&
        data.password === 'password123'
      ) {
        const token = crypto.randomUUID();
        sessions.add(token);

        res.setHeader(
          'Set-Cookie',
          `giu_session=${token}; HttpOnly; SameSite=Lax; Max-Age=3600; Path=/`
        );

        res.writeHead(200);
        res.end(JSON.stringify({ message: 'Login successful' }));
      } else {
        res.writeHead(500);
        res.end(JSON.stringify({
          message: 'Wrong username or password'
        }));
      }
    });

  } else if (req.method === 'GET' && req.url === '/mock-api/me') {
    const token = req.headers.cookie
      ?.match(/(?:^|;\s*)giu_session=([^;]+)/)?.[1];

    if (sessions.has(token)) {
      res.writeHead(200);
      res.end(JSON.stringify({
        email: 'mock.user@student.giu-uni.de'
      }));
    } else {
      res.writeHead(401);
      res.end(JSON.stringify({ message: 'Unauthorized' }));
    }
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ message: 'Not found' }));
  }

}).listen(3000, () => {
  console.log('Mock API running on port 3000');
});