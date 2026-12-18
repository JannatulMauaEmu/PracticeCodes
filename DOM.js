const listEl = document.getElementById('items-list');
const item = document.createElement('li');
item.textContent = 'New item';
listEl.appendChild(item);

//function
function ItemsList({ items }) {
  return (
    <ul>
      {items.map((label, index) => (
        <li key={index}>{label}</li>
      ))}
    </ul>
  );
}

//HTTP Request
import axios from 'axios';

export async function fetchPlaces(endpoint) {
  const response = await axios.get(endpoint);
  return response.data;
}

//Component based UI example
export function PlaceBadge({ name }) {
  return <span className="place-badge">{name}</span>;
}

//DOM element
const container = document.getElementById('status-container');
container.innerHTML = '';

const badge = document.createElement('p');
badge.className = 'status-badge';
badge.textContent = 'Tracking Active';
container.appendChild(badge);

//declarative

export function StatusBadge({ isActive }) {
  return (
    <p className="status-badge">
      {isActive ? 'Tracking Active' : 'Tracking Paused'}
    </p>
  );
}

export function App() {
  return (
    <main id="status-container">
      <StatusBadge isActive={true} />
    </main>
  );
}

//DOM elements

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

//// src/App.js & src/components/PlaceItem.jsx — declarative component composition
import React, { useState } from 'react';

function PlaceItem({ title, address, onSelect }) {
  return (
    <li className="place-item">
      <div>
        <h3>{title}</h3>
        <p>{address}</p>
      </div>
      <button type="button" onClick={() => onSelect(title)}>
        Inspect
      </button>
    </li>
  );
}

export default function App() {
  const [selectedPlace, setSelectedPlace] = useState(null);

  const places = [
    { id: 'p1', title: 'Central Park', address: 'New York, NY' },
    { id: 'p2', title: 'Millennium Park', address: 'Chicago, IL' },
  ];

  return (
    <main>
      <h1>React Project Walkthrough</h1>
      {selectedPlace && <p>Selected: {selectedPlace}</p>}
      <ul>
        {places.map((place) => (
          <PlaceItem
            key={place.id}
            title={place.title}
            address={place.address}
            onSelect={setSelectedPlace}
          />
        ))}
      </ul>
    </main>
  );
}