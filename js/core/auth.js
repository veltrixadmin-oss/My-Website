/* ==========================================================================
   Veltrix Group Fleet Portal — Role-Based Access Helper
   ========================================================================== */

window.VeltrixAuth = {
  getSession() {
    try {
      return JSON.parse(localStorage.getItem('veltrix-user-session'));
    } catch {
      return null;
    }
  },

  isAdmin() {
    const s = this.getSession();
    // Replace with your actual admin login email if different
    return s?.role === 'admin' || s?.email === 'admin@veltrix.com';
  },

  applyRoleUI() {
    if (this.isAdmin()) return;
    document.querySelectorAll('[data-admin-only]').forEach((el) => {
      el.style.display = 'none';
    });
  }
};

window.addEventListener('DOMContentLoaded', () => {
  window.VeltrixAuth.applyRoleUI();
});