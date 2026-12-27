window.VeltrixUtils = {
  inr(num, maxDigits = 2) {
    return '₹' + Number(num || 0).toLocaleString('en-IN', { maximumFractionDigits: maxDigits });
  },

  escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  },

  loadJson(key, fallback = []) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  saveJson(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },

  getMonthKey(dateStr) {
    if (!dateStr || typeof dateStr !== 'string' || dateStr.length < 7) {
      const now = new Date();
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    }
    return dateStr.slice(0, 7);
  },

  formatMonthLabel(monthKey, format = 'short') {
    if (!monthKey || monthKey === 'all') return 'ALL MONTHS';
    const [y, m] = monthKey.split('-').map(Number);
    return new Date(y, m - 1, 1)
      .toLocaleString('en-IN', { month: format, year: 'numeric' })
      .toUpperCase();
  }
};