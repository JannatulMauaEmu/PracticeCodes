const loadUserData = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  return response.json();
};

if ('geolocation' in navigator) {
  navigator.geolocation.getCurrentPosition((position) => {
    const { latitude, longitude } = position.coords;
    console.log({ latitude, longitude });
  });
}



if (typeof fetch === 'function') {
  fetch('/api/items')
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.error(error));
} else {
  console.warn('fetch() is not supported in this browser environment.');
}

if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
  navigator.clipboard.writeText('Copied text');
}