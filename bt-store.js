/* BoysToys 50MB IndexedDB Storage Helper (bt-store.js) */
(function (w) {
  const DB_NAME = 'bt_admin_db_v1';
  const STORE = 'kv';
  const KEY = 'bt_admin_state_v1';
  const LIMIT_MB = 50;

  function openDB() {
    return new Promise((resolve, reject) => {
      if (!w.indexedDB) return reject(new Error('IndexedDB unavailable'));
      const req = w.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGet(key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).get(key || KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbSet(val, key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      const req = tx.objectStore(STORE).put(val, key || KEY);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbDel(key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      const req = tx.objectStore(STORE).delete(key || KEY);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }

  function byteSizeMB(obj) {
    try {
      const str = typeof obj === 'string' ? obj : JSON.stringify(obj || {});
      return (str.length * 2) / (1024 * 1024);
    } catch (e) { return 0; }
  }

  async function loadBestState(pubData) {
    let loc = null;
    try { loc = await idbGet(KEY); } catch (e) {}
    if (!loc) {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) loc = JSON.parse(raw);
      } catch (e) {}
    }
    const pub = (pubData && typeof pubData === 'object') ? pubData : null;
    const pubTs = (pub && Number(pub._publishedAt || pub._updatedAt)) || 0;
    const locTs = (loc && Number(loc._updatedAt || loc._publishedAt)) || 0;
    if (pub && (!loc || pubTs > locTs)) return { data: pub, source: 'pub' };
    if (loc && typeof loc === 'object') return { data: loc, source: 'idb' };
    return { data: pub || null, source: pub ? 'pub' : 'none' };
  }

  w.BTStore = { KEY, LIMIT_MB, get: idbGet, set: idbSet, remove: idbDel, byteSizeMB, loadBestState };
})(window);
