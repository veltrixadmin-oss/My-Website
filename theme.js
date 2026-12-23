(function () {
  // Reset any saved theme or dark mode back to the original default look
  localStorage.removeItem('veltrix-mode');
  localStorage.removeItem('veltrix-theme');

  document.documentElement.removeAttribute('data-mode');
  document.documentElement.removeAttribute('data-theme');

  // Ensure the default Veltrix theme-color is restored for PWA/Android
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', '#0B193C');

  // Replace the drawer's bottom Settings button with Sign Out (keeping the rest of the drawer clean)
  function restoreDrawerSignOut() {
    const drawer = document.getElementById('drawer');
    if (!drawer) return;

    const currentPage = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

    drawer.innerHTML = `
      <div style="margin-bottom: 14px; padding-left: 8px;">
        <div class="brand-title">VELTRIX</div>
        <div class="brand-sub">GROUP</div>
      </div>
      <a href="index.html" class="${currentPage === 'index.html' ? 'active' : ''}">Dashboard</a>
      <a href="trips.html" class="${currentPage === 'trips.html' ? 'active' : ''}">Trips</a>
      <a href="expenses.html" class="${currentPage === 'expenses.html' ? 'active' : ''}">Expenses</a>
      <a href="fleet.html" class="${currentPage === 'fleet.html' ? 'active' : ''}">Fleet</a>
      <a href="tracking.html" class="${currentPage === 'tracking.html' ? 'active' : ''}">Live GPS</a>
      <a href="about.html" class="${currentPage === 'about.html' ? 'active' : ''}">About</a>
      <a href="contact.html" class="${currentPage === 'contact.html' ? 'active' : ''}">Contact</a>
      <a href="login.html" id="vt-restore-signout" style="color: #DC2626; margin-top: auto;">Sign Out</a>
    `;

    const signOutLink = document.getElementById('vt-restore-signout');
    if (signOutLink) {
      signOutLink.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('veltrix-user-session');
        window.location.href = 'login.html';
      });
    }
  }

  window.addEventListener('DOMContentLoaded', restoreDrawerSignOut);
})();