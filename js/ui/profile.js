/* ==========================================================================
   Veltrix Group Fleet Portal — Profile Session Helper
   ========================================================================== */

(function () {
  function initProfile() {
    const raw = localStorage.getItem(
      window.VELTRIX_CONFIG?.KEYS?.SESSION || 'veltrix-user-session'
    );
    let session = null;
    try {
      session = raw ? JSON.parse(raw) : null;
    } catch {
      session = null;
    }

    const emailEl = document.getElementById('vt-user-email');
    if (emailEl && session?.email) {
      emailEl.textContent = session.email;
    }

    const nameEl = document.getElementById('vt-user-name');
    if (nameEl && session?.name) {
      nameEl.textContent = session.name;
    }

    document.querySelectorAll('[data-action="signout"]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (typeof cloudSignOut === 'function') {
          cloudSignOut();
        } else {
          localStorage.removeItem('veltrix-user-session');
          window.location.href = 'login.html';
        }
      });
    });
  }

  window.addEventListener('DOMContentLoaded', initProfile);
})();