localStorage.setItem('theme', 'dark');
const theme = localStorage.getItem('theme');

sessionStorage.setItem('draftNote', 'Work in progress');
const draftNote = sessionStorage.getItem('draftNote');

document.cookie = 'username=alex; max-age=86400; path=/';

const request = indexedDB.open('MyAppDB', 1);
request.onupgradeneeded = (event) => {
  const db = event.target.result;
  if (!db.objectStoreNames.contains('items')) {
    db.createObjectStore('items', { keyPath: 'id' });
  }
};