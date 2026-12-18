const placeForm = document.getElementById('place-form');
const locateBtn = document.getElementById('locate-btn');
const addressInput = document.getElementById('address-input');
const mapContainer = document.getElementById('map');

function handleAddressSubmit(event) {
  event.preventDefault();
  const address = addressInput ? addressInput.value.trim() : '';
  if (!address) {
    return;
  }
  console.log('Searching for address:', address);
}

function handleLocateClick() {
  console.log('Requesting user location...');
}

if (placeForm) {
  placeForm.addEventListener('submit', handleAddressSubmit);
}

if (locateBtn) {
  locateBtn.addEventListener('click', handleLocateClick);
}

if (mapContainer) {
  console.log('Project setup initialized with #map container.');
}



//DOM Query
const placeForm = document.getElementById('place-form');
const addressInput = document.querySelector('#address-input');
const locateBtn = document.querySelector('#locate-btn');
const shareBtn = document.querySelector('#share-btn');
const mapContainer = document.getElementById('map');

function getSelectedElements() {
  return {
    placeForm,
    addressInput,
    locateBtn,
    shareBtn,
    mapContainer,
  };
}

function logDomAvailability() {
  const elements = getSelectedElements();
  Object.entries(elements).forEach(([name, el]) => {
    console.log(`${name}:`, el ? 'found' : 'not found');
  });
}

logDomAvailability();


// function properties
function getCurrentLocation(options = { enableHighAccuracy: false, timeout: 10000 }) {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
      },
      (error) => {
        reject(error);
      },
      options
    );
  });
}

// Example usage when clicking the "Use Current Location" button
async function handleLocateUser() {
  try {
    const coords = await getCurrentLocation();
    console.log('User coordinates:', coords);
    return coords;
  } catch (error) {
    console.error('Could not get user location:', error.message || error);
    return null;
  }
}

const locateBtn = document.getElementById('locate-btn');
if (locateBtn) {
  locateBtn.addEventListener('click', handleLocateUser);
}



//hiding a modal + backdrop
class Modal {
  constructor(contentId, fallbackText) {
    this.fallbackText = fallbackText;
    this.contentTemplateEl = document.getElementById(contentId);
    this.modalBackdropEl = null;
    this.modalElement = null;
  }

  show() {
    if (!this.contentTemplateEl || !('content' in document.createElement('template'))) {
      alert(this.fallbackText);
      return;
    }

    const modalElements = document.importNode(this.contentTemplateEl.content, true);
    this.modalElement = modalElements.querySelector('.modal');
    this.modalBackdropEl = modalElements.querySelector('.backdrop');

    if (this.modalBackdropEl) {
      this.modalBackdropEl.addEventListener('click', () => this.hide());
    }

    const closeBtn = this.modalElement ? this.modalElement.querySelector('[data-close-modal]') : null;
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.hide());
    }

    document.body.append(this.modalElement, this.modalBackdropEl);
  }

  hide() {
    if (this.modalElement) {
      this.modalElement.remove();
      this.modalElement = null;
    }

    if (this.modalBackdropEl) {
      this.modalBackdropEl.remove();
      this.modalBackdropEl = null;
    }
  }
}

// Example usage when loading location/map data
const loadingModal = new Modal('loading-modal-template', 'Loading location data, please wait...');

async function runWithModal(taskFn) {
  loadingModal.show();
  try {
    return await taskFn();
  } finally {
    loadingModal.hide();
  }
}



// assets/scripts/Map.js — encapsulated map renderer using Google Maps JavaScript API
export class MapView {
  constructor(coords) {
    this.coords = coords;
    this.render(coords);
  }

  render(coordinates) {
    const mapContainer = document.getElementById('map');

    if (!mapContainer) {
      throw new Error('Could not find #map element in the DOM.');
    }

    if (!window.google || !window.google.maps) {
      throw new Error('Google Maps SDK has not loaded yet.');
    }

    mapContainer.innerHTML = '';

    const map = new window.google.maps.Map(mapContainer, {
      center: coordinates,
      zoom: 16,
    });

    new window.google.maps.Marker({
      position: coordinates,
      map,
    });
  }
}

//inner.HTML

document.getElementById('map').innerHTML = '';

const map = new ol.Map({
  target: 'map',
  layers: [
    new ol.layer.Tile({
      source: new ol.source.OSM(),
    }),
  ],
  view: new ol.View({
    center: ol.proj.fromLonLat([coordinates.lng, coordinates.lat]),
    zoom: 16,
  }),
});


export async function getAddressFromCoords(coords) {
  return '6th Avenue'; // return any dummy address you want
}

export async function getCoordsFromAddress(address) {
  return { lat: 47.01, lng: 33.55 }; // return any dummy coordinates you want
}

// assets/scripts/location.js — reverse geocoding (coordinates -> address)
const GOOGLE_API_KEY = 'YOUR_API_KEY';

export async function getAddressFromCoords(coords) {
  if (!coords || typeof coords.lat !== 'number' || typeof coords.lng !== 'number') {
    throw new Error('Invalid coordinates provided.');
  }

  const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${encodeURIComponent(
    coords.lat
  )},${encodeURIComponent(coords.lng)}&key=${encodeURIComponent(GOOGLE_API_KEY)}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch address from coordinates.');
  }

  const data = await response.json();
  if (data.status !== 'OK' || !data.results || !data.results.length) {
    throw new Error('Could not resolve an address for these coordinates.');
  }

  return data.results[0].formatted_address;
}


// assets/scripts/app.js — using getAddressFromCoords with user location
import { getAddressFromCoords } from './location.js';

async function onLocateSuccess(position) {
  const coords = {
    lat: position.coords.latitude,
    lng: position.coords.longitude,
  };

  try {
    const address = await getAddressFromCoords(coords);
    console.log('Resolved address:', address, 'for coords:', coords);
  } catch (error) {
    console.error('Address lookup failed:', error.message);
  }
}


import { getCoordsFromAddress } from './location.js';

const placeForm = document.getElementById('place-form');
const addressInput = document.getElementById('address-input');

async function handlePlaceSubmit(event) {
  event.preventDefault();
  const address = addressInput ? addressInput.value.trim() : '';
  if (!address) {
    return;
  }

  try {
    const coordinates = await getCoordsFromAddress(address);
    console.log('Coordinates for address:', coordinates);
    // Pass `coordinates` and `address` into your map renderer / state updater here
  } catch (error) {
    console.error('Geocoding error:', error.message);
  }
}

if (placeForm) {
  placeForm.addEventListener('submit', handlePlaceSubmit);
}


// assets/scripts/share.js — construct and parse a shareable place URL
export function createSharePlaceLink({ address, coords, baseUrl = window.location.origin + window.location.pathname }) {
  const url = new URL(baseUrl);

  if (address) {
    url.searchParams.set('address', address);
  }

  if (coords && typeof coords.lat === 'number' && typeof coords.lng === 'number') {
    url.searchParams.set('lat', String(coords.lat));
    url.searchParams.set('lng', String(coords.lng));
  }

  return url.toString();
}

export function readSharedPlaceFromUrl(search = window.location.search) {
  const params = new URLSearchParams(search);
  const address = params.get('address');
  const lat = Number(params.get('lat'));
  const lng = Number(params.get('lng'));

  const hasValidCoords = Number.isFinite(lat) && Number.isFinite(lng) && params.has('lat') && params.has('lng');

  if (!address && !hasValidCoords) {
    return null;
  }

  return {
    address: address || '',
    coords: hasValidCoords ? { lat, lng } : null,
  };
}

// assets/scripts/app.js — generating and populating a read-only share link input when a place is chosen
import { createSharePlaceLink } from './share.js';

const shareInput = document.getElementById('share-link-input');
const shareBtn = document.getElementById('share-btn');

let currentPlace = null; // e.g., { address: '6th Avenue', coords: { lat: 47.01, lng: 33.55 } }

function updateShareLinkUI(place) {
  if (!shareInput || !shareBtn) {
    return;
  }

  if (!place || !place.coords) {
    shareInput.value = '';
    shareBtn.disabled = true;
    return;
  }

  shareInput.value = createSharePlaceLink(place);
  shareBtn.disabled = false;
}


// assets/scripts/clipboard.js — copy text using Clipboard API with fallback
export async function copyToClipboard(text) {
  if (!text) {
    throw new Error('Nothing to copy to clipboard.');
  }

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Fallback for environments where navigator.clipboard is unavailable
  const tempInput = document.createElement('textarea');
  tempInput.value = text;
  tempInput.setAttribute('readonly', '');
  tempInput.style.position = 'fixed';
  tempInput.style.opacity = '0';
  document.body.appendChild(tempInput);
  tempInput.select();

  const succeeded = document.execCommand('copy');
  tempInput.remove();

  if (!succeeded) {
    throw new Error('Fallback clipboard copy failed.');
  }
}

// assets/scripts/app.js — wiring the share button to copy the generated link
import { copyToClipboard } from './clipboard.js';

const shareInput = document.getElementById('share-link-input');
const shareBtn = document.getElementById('share-btn');

async function handleShareClick() {
  const linkToShare = shareInput ? shareInput.value.trim() : '';
  if (!linkToShare) {
    return;
  }

  try {
    await copyToClipboard(linkToShare);
    console.log('Share link copied to clipboard:', linkToShare);
  } catch (error) {
    // Select the input value so the user can still copy manually if needed
    if (shareInput) {
      shareInput.focus();
      shareInput.select();
    }
    console.warn('Could not copy automatically:', error.message);
  }
}

if (shareBtn) {
  shareBtn.addEventListener('click', handleShareClick);
}

// assets/scripts/share.js — parse shared place query parameters from the URL
export function readSharedPlaceFromUrl(search = window.location.search) {
  const params = new URLSearchParams(search);
  const address = params.get('address');
  const lat = Number(params.get('lat'));
  const lng = Number(params.get('lng'));

  const hasValidCoords =
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    params.has('lat') &&
    params.has('lng');

  if (!address && !hasValidCoords) {
    return null;
  }

  return {
    address: address || '',
    coords: hasValidCoords ? { lat, lng } : null,
  };
}

// assets/scripts/app.js — render a shared place automatically when the page opens with query params
import { readSharedPlaceFromUrl } from './share.js';
import { getCoordsFromAddress } from './location.js';

const addressInput = document.getElementById('address-input');
const shareInput = document.getElementById('share-link-input');

async function renderSharedPlaceIfPresent() {
  const sharedPlace = readSharedPlaceFromUrl();
  if (!sharedPlace) {
    return;
  }

  let coords = sharedPlace.coords;
  let address = sharedPlace.address;

  try {
    if (!coords && address) {
      coords = await getCoordsFromAddress(address);
    }

    if (!coords) {
      return;
    }

    if (addressInput && address) {
      addressInput.value = address;
    }

    if (shareInput) {
      shareInput.value = window.location.href;
    }

    console.log('Rendering shared place:', { address, coords });
    // Pass `coords` (and optional `address`) into your map renderer (Google Maps or OpenLayers)
  } catch (error) {
    console.error('Failed to render shared place:', error.message);
  }
}

renderSharedPlaceIfPresent();


// assets/scripts/location.js — geolocation + reverse/forward geocoding helpers
const GOOGLE_API_KEY = 'YOUR_API_KEY';

export function getUserCoords(options = { enableHighAccuracy: false, timeout: 10000 }) {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported in this browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => reject(error),
      options
    );
  });
}

// Replace with Google Geocoding API fetch when billing/API key is active
export async function getAddressFromCoords(coords) {
  if (!coords || typeof coords.lat !== 'number' || typeof coords.lng !== 'number') {
    throw new Error('Invalid coordinates.');
  }


  return '6th Avenue';
}

// Replace with Google Geocoding API fetch when billing/API key is active
export async function getCoordsFromAddress(address) {
  const query = typeof address === 'string' ? address.trim() : '';
  if (!query) {
    throw new Error('Address cannot be empty.');
  }

  return { lat: 47.01, lng: 33.55 };
}



// assets/scripts/share.js — shareable link creation, parsing, and clipboard copy
export function createShareLink({ address, coords }) {
  const url = new URL(window.location.origin + window.location.pathname);
  if (address) {
    url.searchParams.set('address', address);
  }
  if (coords && Number.isFinite(coords.lat) && Number.isFinite(coords.lng)) {
    url.searchParams.set('lat', String(coords.lat));
    url.searchParams.set('lng', String(coords.lng));
  }
  return url.toString();
}

export function parseSharedPlace(search = window.location.search) {
  const params = new URLSearchParams(search);
  const address = params.get('address') || '';
  const hasLat = params.has('lat');
  const hasLng = params.has('lng');
  const lat = Number(params.get('lat'));
  const lng = Number(params.get('lng'));
  const coords = hasLat && hasLng && Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : null;

  if (!address && !coords) {
    return null;
  }
  return { address, coords };
}

export async function copyLinkToClipboard(text) {
  if (!text) {
    throw new Error('No link to copy.');
  }
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const helper = document.createElement('textarea');
  helper.value = text;
  helper.setAttribute('readonly', '');
  helper.style.position = 'fixed';
  helper.style.opacity = '0';
  document.body.append(helper);
  helper.select();
  const ok = document.execCommand('copy');
  helper.remove();
  if (!ok) {
    throw new Error('Clipboard copy fallback failed.');
  }
}