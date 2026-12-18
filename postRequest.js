const express = require('express');

const router = express.Router();
const locations = [];

router.post('/location', (req, res) => {
  const { address, lat, lng } = req.body;
  const createdLocation = {
    id: String(Date.now()),
    address,
    coords: { lat, lng },
  };

  locations.push(createdLocation);

  // Send the generated ID back to the frontend client
  res.status(201).json({
    message: 'Stored location',
    id: createdLocation.id,
    location: createdLocation,
  });
});

module.exports = router;

async function saveLocationAndRenderLink(payload) {
  const response = await fetch('http://localhost:3000/location', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  const link = document.createElement('a');
  link.href = `/my-place/${data.id}`;
  link.textContent = `Open Location (${data.id})`;
  document.body.appendChild(link);
}


// routes/locations.js — fetching a single location by route parameter (`:lid`)
const express = require('express');

const routera = express.Router();
const locationsy = [
  { id: '1', address: '123 Main St', coords: { lat: 23.8103, lng: 90.4125 } },
];

router.get('/location/:lid', (req, res) => {
  const locationId = req.params.lid;
  const foundLocation = locations.find((item) => item.id === locationId);

  if (!foundLocation) {
    return res.status(404).json({ message: 'Not found!' });
  }

  return res.status(200).json({
    address: foundLocation.address,
    coords: foundLocation.coords,
  });
});

module.exports = routera;


// frontend.js — sending a GET request for a specific location ID
async function fetchLocationById(locationId) {
  const response = await fetch(`http://localhost:3000/location/${encodeURIComponent(locationId)}`);
  const data = await response.json();

  if (!response.ok) {
    console.error('Failed to fetch location:', data.message);
    return null;
  }

  return data; 
}


// db.js — connecting to MongoDB and accessing a database/collection
const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

async function getLocationsCollection() {
  await client.connect();
  const db = client.db('locations');
  return db.collection('user-locations');
}

module.exports = { getLocationsCollection };

// routes/locations.js — inserting and querying MongoDB documents in Express routes
const express = require('express');
const { ObjectId } = require('mongodb');
const { getLocationsCollection } = require('../db');

const routert = express.Router();

// POST /location — persist a new location document in MongoDB
router.post('/location', async (req, res) => {
  try {
    const { address, lat, lng } = req.body;
    const collection = await getLocationsCollection();

    const result = await collection.insertOne({
      address,
      coords: { lat, lng },
    });

    res.status(201).json({
      message: 'Stored location in MongoDB',
      id: result.insertedId,
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to store location' });
  }
});

// GET /location/:lid — retrieve a location document by MongoDB ObjectId
router.get('/location/:lid', async (req, res) => {
  try {
    const collection = await getLocationsCollection();
    const doc = await collection.findOne({ _id: new ObjectId(req.params.lid) });

    if (!doc) {
      return res.status(404).json({ message: 'Not found!' });
    }

    return res.status(200).json({
      address: doc.address,
      coords: doc.coords,
    });
  } catch (err) {
    return res.status(400).json({ message: 'Invalid location ID' });
  }
});

module.exports = routert;