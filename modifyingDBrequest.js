const request = indexedDB.open('ShopDB', 1);

request.onupgradeneeded = (event) => {
  const db = event.target.result;
  if (!db.objectStoreNames.contains('products')) {
    db.createObjectStore('products', { keyPath: 'id' });
  }
};

request.onsuccess = (event) => {
  const db = event.target.result;
  const addTx = db.transaction('products', 'readwrite');
  const addStore = addTx.objectStore('products');
  addStore.add({ id: 'p1', title: 'A Book', price: 12.99 });

  const getTx = db.transaction('products', 'readonly');
  const getStore = getTx.objectStore('products');
  const getReq = getStore.get('p1');
  getReq.onsuccess = () => {
    console.log('Fetched record:', getReq.result);
  };

  const putTx = db.transaction('products', 'readwrite');
  const putStore = putTx.objectStore('products');
  putStore.put({ id: 'p1', title: 'A Book (2nd Ed.)', price: 14.99 });


  const delTx = db.transaction('products', 'readwrite');
  const delStore = delTx.objectStore('products');
  delStore.delete('p1');
};