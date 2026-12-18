const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', module: 'Node.js Backend' });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});


// host-demo.js — demonstrating a Node.js host environment using built-in APIs
const fs = require('fs');
const path = require('path');

function inspectHostEnvironment() {
  const hostInfo = {
    runtime: typeof process !== 'undefined' ? 'Node.js' : 'Browser',
    nodeVersion: typeof process !== 'undefined' ? process.version : null,
    workingDirectory: typeof process !== 'undefined' ? process.cwd() : null,
  };

  console.log('Host environment:', hostInfo);

  // Example of host-provided filesystem API in Node.js
  const samplePath = path.join(__dirname, 'host-check.txt');
  fs.writeFileSync(samplePath, 'Executed by the Node.js host environment.\n', 'utf8');
  const content = fs.readFileSync(samplePath, 'utf8');
  console.log('Read back from host filesystem:', content.trim());
}

inspectHostEnvironment();

//basic node js

const fs = require('fs');
const path = require('path');

console.log('Node.js runtime version:', process.version);
console.log('Hello from my first Node.js script!');

const outputFile = path.join(__dirname, 'hello-node.txt');
fs.writeFileSync(outputFile, 'Created with Node.js fs module\n', 'utf8');

const savedText = fs.readFileSync(outputFile, 'utf8');
console.log('File contents:', savedText.trim());



// file-access.js — using Node.js built-in `fs` and `path` modules
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'notes.txt');

// Write data to a file (creates or overwrites notes.txt)
fs.writeFileSync(filePath, 'Node.js modules make file access straightforward.\n', 'utf8');

// Read data back from the file
const fileContents = fs.readFileSync(filePath, 'utf8');
console.log(fileContents);



// server.js — handling incoming HTTP requests with Node.js's built-in `http` module
const http = require('http');

const server = http.createServer((req, res) =>
     {
  console.log('Incoming request:', req.method, req.url);

  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  if (req.url === '/') {
    res.statusCode = 200;
    res.end('<h1>Welcome to the Node.js HTTP Server</h1>');
    return;
  }

  if (req.url === '/about') {
    res.statusCode = 200;
    res.end('<h1>About Page</h1><p>Handled via req.url routing.</p>');
    return;
  }

  res.statusCode = 404;
  res.end('<h1>404 Not Found</h1>');
});

server.listen(3000, () => {
  console.log('HTTP server running on http://localhost:3000');
});


// app.js — sending HTML responses from a Node.js HTTP server
const http = require('http');
const fs = require('fs');
const path = require('path');

const ser = http.createServer((req, res) => 
    {
  if (req.url === '/form') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <title>Node.js HTML Response</title>
        </head>
        <body>
          <h1>Submit a Name</h1>
          <form action="/greet" method="POST">
            <input type="text" name="username" placeholder="Enter name" required />
            <button type="submit">Send</button>
          </form>
        </body>
      </html>
    `);
    return;
  }

  // Optional: serving an external HTML file from disk
  const htmlPath = path.join(__dirname, 'index.html');
  fs.readFile(htmlPath, 'utf8', (err, htmlContent) => {
    if (err) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h1>Hello from Node.js</h1><p>HTML response sent.</p>');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(htmlContent);
  });
});

ser.listen(3000, () => {
  console.log('Server listening on http://localhost:3000');
});


// app.js — collecting and parsing incoming request body chunks in Node.js
const http = require('http');

function parseRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];

    req.on('data', (chunk) => {
      chunks.push(chunk);
    });

    req.on('end', () => {
      const rawBody = Buffer.concat(chunks).toString('utf8');
      const contentType = req.headers['content-type'] || '';

      try {
        if (!rawBody) {
          return resolve({});
        }
        if (contentType.includes('application/json')) {
          return resolve(JSON.parse(rawBody));
        }
        if (contentType.includes('application/x-www-form-urlencoded')) {
          return resolve(Object.fromEntries(new URLSearchParams(rawBody)));
        }
        return resolve({ raw: rawBody });
      } catch (err) {
        reject(err);
      }
    });

    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => 
    {
  if (req.method === 'POST' && req.url === '/submit') {
    try {
      const parsedData = await parseRequestBody(req);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ received: parsedData }));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Invalid request payload' }));
    }
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
});

server.listen(3000, () => {
  console.log('Server listening on http://localhost:3000');
});