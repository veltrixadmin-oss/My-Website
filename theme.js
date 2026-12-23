(function () {
  // Keep default Veltrix Light Navy look (clear any previously saved theme/mode)
  localStorage.removeItem('veltrix-mode');
  localStorage.removeItem('veltrix-theme');
  document.documentElement.removeAttribute('data-mode');
  document.documentElement.removeAttribute('data-theme');

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', '#0B193C');

  // Inject stylish drawer CSS
  function injectDrawerStyles() {
    if (document.getElementById('veltrix-drawer-styles')) return;
    const style = document.createElement('style');
    style.id = 'veltrix-drawer-styles';
    style.textContent = `
      .drawer-backdrop {
        display: block !important;
        opacity: 0;
        pointer-events: none;
        background: rgba(11, 25, 60, 0.38) !important;
        backdrop-filter: blur(4px);
        -webkit-backdrop-filter: blur(4px);
        transition: opacity 0.28s ease !important;
      }
      .drawer-backdrop.open {
        opacity: 1 !important;
        pointer-events: auto !important;
      }

      .drawer {
        width: 272px !important;
        left: -290px !important;
        border-radius: 0 20px 20px 0 !important;
        padding: 20px 14px 18px !important;
        background: #FFFFFF !important;
        border-right: 1px solid #E2E8F0 !important;
        box-shadow: 12px 0 36px rgba(11, 25, 60, 0.16) !important;
        transition: left 0.32s cubic-bezier(0.22, 1, 0.36, 1) !important;
        display: flex !important;
        flex-direction: column !important;
        gap: 4px !important;
      }
      .drawer.open {
        left: 0 !important;
      }

      .vt-drawer-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 4px 8px 14px;
        margin-bottom: 10px;
        border-bottom: 1px solid #F1F5F9;
      }
      .vt-drawer-close {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 1px solid #E2E8F0;
        background: #F8FAFC;
        color: #0B193C;
        font-size: 1.1rem;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .vt-drawer-close:hover {
        background: #E2E8F0;
      }

      .drawer a.vt-link {
        display: flex !important;
        align-items: center !important;
        gap: 12px !important;
        padding: 11px 14px !important;
        border-radius: 10px !important;
        text-decoration: none !important;
        color: #0F172A !important;
        font-weight: 600 !important;
        font-size: 0.9rem !important;
        transition: transform 0.18s ease, background 0.18s ease, color 0.18s ease !important;
      }
      .drawer a.vt-link i {
        width: 18px;
        height: 18px;
        flex-shrink: 0;
        opacity: 0.8;
      }
      .drawer a.vt-link:hover {
        background: #F1F5F9 !important;
        transform: translateX(4px) !important;
      }
      .drawer a.vt-link.active {
        background: #0B193C !important;
        color: #FFFFFF !important;
        box-shadow: 0 4px 12px rgba(11, 25, 60, 0.2);
      }
      .drawer a.vt-link.active i {
        opacity: 1;
      }

      .vt-signout {
        margin-top: auto !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 8px !important;
        padding: 11px 14px !important;
        border-radius: 10px !important;
        background: #FEF2F2 !important;
        color: #DC2626 !important;
        border: 1px solid #FECACA !important;
        font-weight: 700 !important;
        font-size: 0.86rem !important;
        text-decoration: none !important;
        transition: background 0.15s ease, transform 0.15s ease !important;
      }
      .vt-signout:hover {
        background: #FEE2E2 !important;
        transform: translateY(-1px) !important;
      }
    `;
    document.head.appendChild(style);
  }

  function enhanceDrawer() {
    const drawer = document.getElementById('drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (!drawer) return;

    const currentPage = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

    const links = [
      { href: 'index.html',    label: 'Dashboard', icon: 'layout-dashboard' },
      { href: 'trips.html',    label: 'Trips',     icon: 'map-pin' },
      { href: 'expenses.html', label: 'Expenses',  icon: 'receipt' },
      { href: 'fleet.html',    label: 'Fleet',     icon: 'truck' },
      { href: 'tracking.html', label: 'Live GPS',  icon: 'navigation' },
      { href: 'about.html',    label: 'About',     icon: 'info' },
      { href: 'contact.html',  label: 'Contact',   icon: 'phone-call' }
    ];

    drawer.innerHTML = `
      <div class="vt-drawer-head">
        <div>
          <div class="brand-title">VELTRIX</div>
          <div class="brand-sub">GROUP</div>
        </div>
        <button type="button" class="vt-drawer-close" id="vt-drawer-close" aria-label="Close menu">&times;</button>
      </div>
      ${links.map(item => `
        <a href="${item.href}" class="vt-link ${currentPage === item.href ? 'active' : ''}">
          <i data-lucide="${item.icon}"></i>
          <span>${item.label}</span>
        </a>
      `).join('')}
      <a href="login.html" id="vt-restore-signout" class="vt-signout">
        <i data-lucide="log-out" style="width:16px;height:16px;"></i>
        <span>Sign Out</span>
      </a>
    `;

    const closeBtn = document.getElementById('vt-drawer-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        drawer.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
      });
    }

    const signOutLink = document.getElementById('vt-restore-signout');
    if (signOutLink) {
      signOutLink.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('veltrix-user-session');
        window.location.href = 'login.html';
      });
    }

    if (typeof lucide !== 'undefined' && lucide.createIcons) {
      lucide.createIcons();
    }
  }

  injectDrawerStyles();
  window.addEventListener('DOMContentLoaded', enhanceDrawer);
})();