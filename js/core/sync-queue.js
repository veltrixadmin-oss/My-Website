/* ==========================================================================
   Veltrix Group Fleet Portal — Offline Sync Queue
   ========================================================================== */

(function () {
  const QUEUE_KEY = 'veltrix-sync-queue';

  function readQueue() {
    try {
      const parsed = JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeQueue(items) {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(items));
  }

  // Save directly to Supabase when online; otherwise queue in localStorage
  window.queueCloudSave = async function (table, payload) {
    if (navigator.onLine && typeof cloudSave === 'function') {
      try {
        await cloudSave(table, payload);
        return true;
      } catch {}
    }

    const q = readQueue();
    // Replace existing queued item with same table + id instead of duplicating
    const idx = payload?.id
      ? q.findIndex((item) => item.table === table && item.payload?.id === payload.id)
      : -1;

    const entry = { table, payload, ts: Date.now() };
    if (idx !== -1) {
      q[idx] = entry;
    } else {
      q.push(entry);
    }

    writeQueue(q);
    return false;
  };

  // Push all queued saves back to Supabase once online
  window.flushSyncQueue = async function () {
    if (!navigator.onLine || typeof cloudSave !== 'function') return;
    const q = readQueue();
    if (!q.length) return;

    const remaining = [];
    for (const item of q) {
      try {
        await cloudSave(item.table, item.payload);
      } catch {
        remaining.push(item);
      }
    }
    writeQueue(remaining);
  };

  window.addEventListener('online', window.flushSyncQueue);
  window.addEventListener('DOMContentLoaded', window.flushSyncQueue);
})();