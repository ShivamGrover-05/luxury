// IndexedDB & LocalStorage robust storage for Hero background videos
const DB_NAME = "LCI_HERO_MEDIA_DB";
const STORE_NAME = "videos";
const DB_VERSION = 1;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      reject(new Error("IndexedDB not available"));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveVideoBlob(key: "desktop_blob" | "mobile_blob", file: Blob): Promise<string> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(file, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    // Return an immediate blob URL for preview
    const blobUrl = URL.createObjectURL(file);
    return blobUrl;
  } catch (err) {
    console.warn("IndexedDB save failed, falling back:", err);
    return URL.createObjectURL(file);
  }
}

export async function getVideoBlobUrl(key: "desktop_blob" | "mobile_blob"): Promise<string | null> {
  try {
    const db = await openDB();
    const blob = await new Promise<Blob | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    if (blob) {
      return URL.createObjectURL(blob);
    }
  } catch (err) {
    console.warn("IndexedDB read failed:", err);
  }
  return null;
}

export async function deleteVideoBlob(key: "desktop_blob" | "mobile_blob"): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {}
}

export async function hasVideoBlob(key: "desktop_blob" | "mobile_blob"): Promise<boolean> {
  try {
    const db = await openDB();
    const blob = await new Promise<Blob | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    return !!blob;
  } catch {
    return false;
  }
}

export function broadcastHeroVideoUpdate(detail: {
  mode?: "video" | "frames";
  desktopVideo?: string;
  mobileVideo?: string;
  hasDesktopBlob?: boolean;
  hasMobileBlob?: boolean;
  timestamp?: number;
}) {
  if (typeof window === "undefined") return;

  const payload = {
    ...detail,
    timestamp: detail.timestamp || Date.now(),
  };

  // 1. Dispatch custom DOM event
  window.dispatchEvent(new CustomEvent("heroVideoUpdated", { detail: payload }));

  // 2. BroadcastChannel to notify all other tabs/windows
  try {
    if ("BroadcastChannel" in window) {
      const bc = new BroadcastChannel("lci_hero_video_channel");
      bc.postMessage(payload);
      bc.close();
    }
  } catch {}

  // 3. LocalStorage event trigger
  try {
    localStorage.setItem("lci_hero_video_config", JSON.stringify(payload));
    localStorage.setItem("lci_hero_video_timestamp", String(payload.timestamp));
    if (payload.mode) {
      localStorage.setItem("lci_hero_active_mode", payload.mode);
    }
  } catch {}
}

