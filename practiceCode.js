const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.send('<h1>Hello from Express.js!</h1>');
});

app.post('/submit', (req, res) => {
  res.json({ receivedBody: req.body });
});

app.listen(PORT, () => {
  console.log(`Express server running on http://localhost:${PORT}`);
});


// app.js — core Express.js middleware chain, path matching, and response helpers
const express = require('express');

const apper = express();
const PORTi = 3000;

// Global middleware running on every incoming request
app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});
app.use('/api', (req, res, next) => {
  console.log(`API request at ${req.requestTime}: ${req.method} ${req.originalUrl}`);
  next();
});
app.get('/', (req, res) => {
  res.status(200).send('<h1>Express.js Basics</h1><p>Middleware pipeline active.</p>');
});

// Route handler returning structured JSON
app.get('/api/status', (req, res) => {
  res.status(200).json({
    ok: true,
    timestamp: req.requestTime,
  });
});
app.use((req, res) => {
  res.status(404).send('<h1>404 - Route Not Found</h1>');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// app.js — extracting parsed request body data in Express.js via `req.body`
const express = require('express');

const appe = express();
const PORTE = 3000;
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get('/', (req, res) => {
  res.send(`
    <form action="/product" method="POST">
      <label for="title">Product Title</label>
      <input id="title" type="text" name="title" required />
      <button type="submit">Add Product</button>
    </form>
  `);
});

app.post('/product', (req, res) => {
  const { title } = req.body;
  console.log('Extracted product title:', title);
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// app.js — structuring Express routes and dynamic EJS rendering when enhancing a project
const path = require('path');
const express = require('express');

const appA = express();
const PORTA = 3000;

const router = express.Router();
const entries = [];

// Configure EJS view engine and views directory
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

router.get('/', (req, res) => {
  res.render('index', {
    pageTitle: 'Enhanced Node & Express App',
    entries,
  });
});

router.post('/entries', (req, res) => {
  const { title, note } = req.body;
  if (title) {
    entries.push({
      id: Date.now(),
      title: title.trim(),
      note: (note || '').trim(),
    });
  }
  res.redirect('/');
});

app.use(router);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


// routes/locations.js — modular Express Router defining basic REST endpoints
const express = require('express');

const routere = express.Router();
const locations = [
  { id: '1', name: 'Dhaka Hub', lat: 23.8103, lng: 90.4125 },
];

router.get('/locations', (req, res) => {
  res.status(200).json({ locations });
});

router.post('/locations', (req, res) => {
  const { name, lat, lng } = req.body;
  const newLocation = {
    id: String(Date.now()),
    name,
    lat,
    lng,
  };
  locations.push(newLocation);

  res.status(201).json({
    message: 'Location created',
    location: newLocation,
  });
});

module.exports = router;


// app.js — mounting JSON body parsing and REST routes in Express
const express = require('express');
const locationRoutes = require('./routes/locations');

const appE = express();
const PORTw = 3000;

app.use(express.json());
app.use(locationRoutes);

app.listen(PORT, () => {
  console.log(`REST API server running on http://localhost:${PORTw}`);
});


// app.js — configuring CORS headers and preflight OPTIONS handling in Express
const express = require('express');

const appp = express();
const PORTv = 3000;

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

app.get('/api/items', (req, res) => {
  res.json({ items: ['cors-enabled-item'] });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORTv}`);
});

