import { DB_NAME, DB_VERSION, SAVE_KEY, STORE_NAME } from "./gameData.js";

let dbHandle = null;

export async function loadGameState() {
  try {
    dbHandle = await openDb();
    return await dbGet(SAVE_KEY);
  } catch (error) {
    const saved = window.localStorage.getItem(DB_NAME);
    return saved ? JSON.parse(saved) : null;
  }
}

export async function saveGameState(game) {
  const payload = { ...game, lastSaved: Date.now() };
  try {
    if (!dbHandle) dbHandle = await openDb();
    await dbPut(SAVE_KEY, payload);
    return "Saved";
  } catch (error) {
    window.localStorage.setItem(DB_NAME, JSON.stringify(payload));
    return "Saved local";
  }
}

function openDb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}

function dbGet(key) {
  return new Promise((resolve, reject) => {
    const tx = dbHandle.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const request = store.get(key);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result || null);
  });
}

function dbPut(key, value) {
  return new Promise((resolve, reject) => {
    const tx = dbHandle.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const request = store.put(value, key);
    request.onerror = () => reject(request.error);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
