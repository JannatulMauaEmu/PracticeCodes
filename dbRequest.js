const dbRequest = indexedDB.open('ShopDB', 1);
dbRequest.onupgradeneeded = (event) => {
  const db = event.target.result;

  if (!db.objectStoreNames.contains('products')) {
    const productStore = db.createObjectStore('products', {
      keyPath: 'id',
      autoIncrement: true,
    });

    productStore.createIndex('title', 'title', { unique: false });
  }
};

dbRequest.onsuccess = (event) => {
  const db = event.target.result;
  console.log('Database opened successfully:', db.name);
};

dbRequest.onerror = (event) => {
  console.error('IndexedDB error:', event.target.error);
};