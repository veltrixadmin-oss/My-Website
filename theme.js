(function () {
  const MODE_KEY = 'veltrix-mode';
  const THEME_KEY = 'veltrix-theme';

  const THEMES = {
    navy:   { label: 'Navy',   light: '#0B193C', dark: '#3B82F6', accent: '#16A34A', swatch: '#0B193C' },
    ocean:  { label: 'Ocean',  light: '#0369A1', dark: '#38BDF8', accent: '#0EA5E9', swatch: '#0284C7' },
    forest: { label: 'Forest', light: '#14532D', dark: '#4ADE80', accent: '#16A34A', swatch: '#15803D' },
    sunset: { label: 'Sunset', light: '#9A3412', dark: '#FB923C', accent: '#F97316', swatch: '#EA580C' },
    royal:  { label: 'Royal',  light: '#4C1D95', dark: '#A78BFA', accent: '#7C3AED', swatch: '#6D28D9' }
  };

  function getMode() { return localStorage.getItem(MODE_KEY) || 'light'; }
  function getTheme() { return localStorage.getItem(THEME_KEY) || 'navy'; }

  function applyTheme(mode, themeKey) {
    const t = THEMES[themeKey] || THEMES.navy;
    const isDark = mode === 'dark';
    const root = document.documentElement;

    root.setAttribute('data-mode', mode);
    root.setAttribute('data-theme', themeKey);

    if (isDark) {
      root.style.setProperty('--bg-page', '#0B1120');
      root.style.setProperty('--surface', '#111827');
      root.style.setProperty('--surface-muted', '#1E293B');
      root.style.setProperty('--text-main', '#F1F5F9');
      root.style.setProperty('--text-muted', '#94A3B8');
      root.style.setProperty('--text-light', '#64748B');
      root.style.setProperty('--border', '#1F2937');
      root.style.setProperty('--navy', t.dark);
      root.style.setProperty('--navy-dark', t.swatch);
      root.style.setProperty('--green', t.accent);
      if (document.body) document.body.style.backgroundColor = '#0B1120';
    } else {
      root.style.setProperty('--bg-page', '#F8FAFC');
      root.style.setProperty('--surface', '#FFFFFF');
      root.style.setProperty('--surface-muted', '#F1F5F9');
      root.style.setProperty('--text-main', '#0F172A');
      root.style.setProperty('--text-muted', '#64748B');
      root.style.setProperty('--text-light', '#94A3B8');
      root.style.setProperty('--border', '#E2E8F0');
      root.style.setProperty('--navy', t.light);
      root.style.setProperty('--navy-dark', '#071029');
      root.style.setProperty('--green', t.accent);
      if (document.body) document.body.style.backgroundColor = '#F8FAFC';
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#0B1120' : t.light);
  }

  function injectStyles() {
    if (document.getElementById('veltrix-theme-styles')) return;
    const style = document.createElement('style');
    style.id = 'veltrix-theme-styles';
    style.textContent = `
      /* Dark Mode Surface Overrides */
      [data-mode="dark"] body { background-color: #0B1120 !important; color: #F1F5F9 !important; }
      [data-mode="dark"] .topbar,
      [data-mode="dark"] .bottom-nav,
      [data-mode="dark"] .kpi-card,
      [data-mode="dark"] .ai-card,
      [data-mode="dark"] .chart-card,
      [data-mode="dark"] .feed-card,
      [data-mode="dark"] .bank-card,
      [data-mode="dark"] .table-card,
      [data-mode="dark"] .v-card,
      [data-mode="dark"] .modal,
      [data-mode="dark"] .pending-banner,
      [data-mode="dark"] .profile-dropdown {
        background-color: #111827 !important;
        border-color: #1F2937 !important;
        color: #F1F5F9 !important;
      }
      [data-mode="dark"] .ai-insight-box,
      [data-mode="dark"] .ai-score-bar-wrap,
      [data-mode="dark"] .ai-panel,
      [data-mode="dark"] .ai-mini,
      [data-mode="dark"] .bank-item,
      [data-mode="dark"] .map-topbar,
      [data-mode="dark"] .map-footer-note,
      [data-mode="dark"] thead th {
        background-color: #0F172A !important;
        border-color: #1E293B !important;
        color: #E2E8F0 !important;
      }
      [data-mode="dark"] input,
      [data-mode="dark"] select,
      [data-mode="dark"] textarea {
        background-color: #0F172A !important;
        border-color: #334155 !important;
        color: #F1F5F9 !important;
      }
      [data-mode="dark"] .btn-ghost,
      [data-mode="dark"] .btn-report,
      [data-mode="dark"] .btn-export,
      [data-mode="dark"] .btn-outline,
      [data-mode="dark"] .period-controls,
      [data-mode="dark"] .search-box {
        background-color: #1E293B !important;
        border-color: #334155 !important;
        color: #F1F5F9 !important;
      }
      [data-mode="dark"] .profile-name,
      [data-mode="dark"] .pm-item { color: #F1F5F9 !important; }
      [data-mode="dark"] .pm-item:hover { background-color: #1E293B !important; }
      [data-mode="dark"] tbody td { border-bottom-color: #1E293B !important; }

      /* ---- Attractive Animated Slide-Out Drawer ---- */
      .drawer-backdrop {
        display: block !important;
        opacity: 0;
        pointer-events: none;
        background: rgba(2, 6, 23, 0.45) !important;
        backdrop-filter: blur(4px);
        -webkit-backdrop-filter: blur(4px);
        transition: opacity 0.28s ease !important;
      }
      .drawer-backdrop.open {
        opacity: 1 !important;
        pointer-events: auto !important;
      }

      .drawer {
        width: 276px !important;
        left: -290px !important;
        border-radius: 0 22px 22px 0 !important;
        padding: 22px 14px 18px !important;
        background: var(--surface, #FFFFFF) !important;
        box-shadow: 12px 0 36px rgba(11, 25, 60, 0.18) !important;
        transition: left 0.32s cubic-bezier(0.22, 1, 0.36, 1) !important;
        display: flex !important;
        flex-direction: column !important;
        gap: 4px !important;
      }
      .drawer.open { left: 0 !important; }

      [data-mode="dark"] .drawer {
        background: #0F172A !important;
        border-right: 1px solid #1E293B !important;
        box-shadow: 12px 0 40px rgba(0, 0, 0, 0.55) !important;
      }

      .drawer-brand-header {
        padding: 6px 10px 16px;
        margin-bottom: 10px;
        border-bottom: 1px solid var(--border, #E2E8F0);
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .drawer-close-btn {
        width: 32px; height: 32px; border-radius: 50%; border: none;
        background: var(--surface-muted, #F1F5F9); color: var(--navy, #0B193C);
        display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; font-size: 1.15rem; font-weight: 700;
      }
      .drawer-close-btn:hover { opacity: 0.8; }

      .drawer a.vt-nav-link {
        display: flex !important;
        align-items: center !important;
        gap: 12px !important;
        padding: 11px 14px !important;
        border-radius: 12px !important;
        text-decoration: none !important;
        color: var(--text-main, #0F172A) !important;
        font-weight: 600 !important;
        font-size: 0.9rem !important;
        transition: transform 0.18s ease, background-color 0.18s ease, color 0.18s ease !important;
        opacity: 0;
        transform: translateX(-14px);
      }
      .drawer.open a.vt-nav-link {
        opacity: 1;
        transform: translateX(0);
      }
      .drawer.open a.vt-nav-link:nth-child(2) { transition-delay: 0.04s; }
      .drawer.open a.vt-nav-link:nth-child(3) { transition-delay: 0.07s; }
      .drawer.open a.vt-nav-link:nth-child(4) { transition-delay: 0.10s; }
      .drawer.open a.vt-nav-link:nth-child(5) { transition-delay: 0.13s; }
      .drawer.open a.vt-nav-link:nth-child(6) { transition-delay: 0.16s; }
      .drawer.open a.vt-nav-link:nth-child(7) { transition-delay: 0.19s; }
      .drawer.open a.vt-nav-link:nth-child(8) { transition-delay: 0.22s; }

      .drawer a.vt-nav-link:hover {
        background: var(--surface-muted, #F1F5F9) !important;
        transform: translateX(4px) !important;
      }
      .drawer a.vt-nav-link.active {
        background: var(--navy, #0B193C) !important;
        color: #FFFFFF !important;
        box-shadow: 0 4px 12px rgba(11, 25, 60, 0.22);
      }
      .drawer a.vt-nav-link i {
        width: 18px; height: 18px; flex-shrink: 0; opacity: 0.85;
      }
      .drawer a.vt-nav-link.active i { opacity: 1; }

      .drawer-settings-btn {
        margin-top: auto !important;
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        padding: 12px 14px !important;
        border-radius: 12px !important;
        border: 1px solid var(--border, #E2E8F0) !important;
        background: var(--surface-muted, #F1F5F9) !important;
        color: var(--navy, #0B193C) !important;
        font-weight: 700 !important;
        font-size: 0.9rem !important;
        cursor: pointer !important;
        text-decoration: none !important;
        transition: transform 0.18s ease, border-color 0.18s ease !important;
      }
      .drawer-settings-btn:hover {
        border-color: var(--navy, #0B193C) !important;
        transform: translateY(-1px) !important;
      }
      .drawer-settings-left {
        display: inline-flex; align-items: center; gap: 10px;
      }

      /* ---- Settings Modal ---- */
      #vt-settings-backdrop {
        display: none; position: fixed; inset: 0; background: rgba(2, 6, 23, 0.55);
        backdrop-filter: blur(3px);
        z-index: 900; align-items: center; justify-content: center; padding: 16px;
      }
      #vt-settings-backdrop.open { display: flex; }
      .vt-modal {
        background: var(--surface, #FFFFFF); color: var(--text-main, #0F172A);
        width: 100%; max-width: 380px; border-radius: 16px; padding: 20px;
        border: 1px solid var(--border, #E2E8F0);
        border-top: 4px solid var(--navy, #0B193C);
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.28);
        font-family: 'Inter', system-ui, sans-serif;
        animation: vtPop 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      }
      @keyframes vtPop {
        from { opacity: 0; transform: scale(0.95) translateY(8px); }
        to { opacity: 1; transform: scale(1) translateY(0); }
      }
      .vt-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
      .vt-title { font-size: 1.05rem; font-weight: 800; color: var(--navy, #0B193C); margin: 0; }
      .vt-close {
        background: transparent; border: none; font-size: 1.3rem; cursor: pointer;
        color: var(--text-muted, #64748B); padding: 2px 8px; border-radius: 6px;
      }
      .vt-label {
        font-size: 0.68rem; font-weight: 800; text-transform: uppercase;
        letter-spacing: 0.06em; color: var(--text-muted, #64748B); margin-bottom: 8px;
      }
      .vt-mode-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 18px; }
      .vt-mode-btn {
        border: 2px solid var(--border, #E2E8F0); background: var(--surface-muted, #F1F5F9);
        color: var(--text-main, #0F172A); border-radius: 10px; padding: 10px;
        font-size: 0.82rem; font-weight: 700; cursor: pointer;
      }
      .vt-mode-btn.active {
        border-color: var(--navy, #0B193C); background: var(--navy, #0B193C); color: #FFFFFF;
      }
      .vt-theme-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 16px; }
      .vt-theme-btn {
        border: 2px solid var(--border, #E2E8F0); background: var(--surface-muted, #F1F5F9);
        color: var(--text-main, #0F172A); border-radius: 10px; padding: 10px 6px;
        display: flex; flex-direction: column; align-items: center; gap: 6px;
        font-size: 0.72rem; font-weight: 700; cursor: pointer;
      }
      .vt-theme-btn.active { border-color: var(--navy, #0B193C); }
      .vt-swatch { width: 22px; height: 22px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.65); }

      .vt-account-divider {
        border-top: 1px solid var(--border, #E2E8F0);
        margin: 6px 0 14px;
        padding-top: 14px;
      }
      .vt-signout-btn {
        width: 100%;
        display: flex; align-items: center; justify-content: center; gap: 8px;
        background: #FEF2F2; color: #DC2626;
        border: 1px solid #FECACA;
        border-radius: 10px; padding: 10px;
        font-size: 0.8rem; font-weight: 800;
        text-transform: uppercase; letter-spacing: 0.04em;
        cursor: pointer; text-decoration: none;
        margin-bottom: 10px;
      }
      .vt-signout-btn:hover { background: #FEE2E2; }

      .vt-done-btn {
        width: 100%; background: var(--navy, #0B193C); color: #FFFFFF; border: none;
        border-radius: 10px; padding: 11px; font-size: 0.78rem; font-weight: 800;
        text-transform: uppercase; letter-spacing: 0.05em; cursor: pointer;
      }
    `;
    document.head.appendChild(style);
  }

  // Automatically upgrade the slide-out drawer with icons, smooth close, and bottom Settings button
  function enhanceDrawer() {
    const drawer = document.getElementById('drawer');
    const dBackdrop = document.getElementById('drawer-backdrop');
    if (!drawer || drawer.dataset.vtEnhanced) return;
    drawer.dataset.vtEnhanced = 'true';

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
      <div class="drawer-brand-header">
        <div>
          <div class="brand-title">VELTRIX</div>
          <div class="brand-sub">GROUP</div>
        </div>
        <button type="button" class="drawer-close-btn" id="vt-drawer-close" aria-label="Close menu">&times;</button>
      </div>
      ${links.map(item => `
        <a href="${item.href}" class="vt-nav-link ${currentPage === item.href ? 'active' : ''}">
          <i data-lucide="${item.icon}"></i>
          <span>${item.label}</span>
        </a>
      `).join('')}
      <button type="button" class="drawer-settings-btn" id="vt-drawer-settings-btn">
        <span class="drawer-settings-left">
          <i data-lucide="settings" style="width:18px;height:18px;"></i>
          <span>Settings</span>
        </span>
        <i data-lucide="chevron-right" style="width:16px;height:16px;opacity:0.65;"></i>
      </button>
    `;

    const closeDrawer = () => {
      drawer.classList.remove('open');
      if (dBackdrop) dBackdrop.classList.remove('open');
    };

    document.getElementById('vt-drawer-close').addEventListener('click', closeDrawer);
    document.getElementById('vt-drawer-settings-btn').addEventListener('click', () => {
      closeDrawer();
      if (typeof window.openSettingsModal === 'function') window.openSettingsModal();
    });

    if (typeof lucide !== 'undefined' && lucide.createIcons) {
      lucide.createIcons();
    }
  }

  function injectModal() {
    if (document.getElementById('vt-settings-backdrop')) return;
    const backdrop = document.createElement('div');
    backdrop.id = 'vt-settings-backdrop';

    const themeButtons = Object.entries(THEMES).map(([key, t]) => `
      <button type="button" class="vt-theme-btn" data-vt-theme="${key}">
        <span class="vt-swatch" style="background:${t.swatch};"></span>
        <span>${t.label}</span>
      </button>
    `).join('');

    backdrop.innerHTML = `
      <div class="vt-modal">
        <div class="vt-header">
          <h2 class="vt-title">Settings</h2>
          <button type="button" class="vt-close" id="vt-close-btn" aria-label="Close">&times;</button>
        </div>

        <div class="vt-label">Display Mode</div>
        <div class="vt-mode-row">
          <button type="button" class="vt-mode-btn" data-vt-mode="light">☀️ Light Mode</button>
          <button type="button" class="vt-mode-btn" data-vt-mode="dark">🌙 Dark Mode</button>
        </div>

        <div class="vt-label">Color Theme (5 Themes)</div>
        <div class="vt-theme-grid">${themeButtons}</div>

        <div class="vt-account-divider">
          <div class="vt-label">Account</div>
          <button type="button" class="vt-signout-btn" id="vt-signout-btn">
            <i data-lucide="log-out" style="width:16px;height:16px;"></i>
            <span>Sign Out</span>
          </button>
        </div>

        <button type="button" class="vt-done-btn" id="vt-done-btn">Done</button>
      </div>
    `;

    document.body.appendChild(backdrop);

    if (typeof lucide !== 'undefined' && lucide.createIcons) {
      lucide.createIcons();
    }

    function syncActiveButtons() {
      const m = getMode();
      const th = getTheme();
      backdrop.querySelectorAll('[data-vt-mode]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.vtMode === m);
      });
      backdrop.querySelectorAll('[data-vt-theme]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.vtTheme === th);
      });
    }

    backdrop.querySelectorAll('[data-vt-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        localStorage.setItem(MODE_KEY, btn.dataset.vtMode);
        applyTheme(getMode(), getTheme());
        syncActiveButtons();
      });
    });

    backdrop.querySelectorAll('[data-vt-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        localStorage.setItem(THEME_KEY, btn.dataset.vtTheme);
        applyTheme(getMode(), getTheme());
        syncActiveButtons();
      });
    });

    document.getElementById('vt-signout-btn').addEventListener('click', () => {
      localStorage.removeItem('veltrix-user-session');
      window.location.href = 'login.html';
    });

    const closeModal = () => backdrop.classList.remove('open');
    document.getElementById('vt-close-btn').addEventListener('click', closeModal);
    document.getElementById('vt-done-btn').addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });

    window.openSettingsModal = function () {
      syncActiveButtons();
      backdrop.classList.add('open');
      const drawer = document.getElementById('drawer');
      const dBackdrop = document.getElementById('drawer-backdrop');
      if (drawer) drawer.classList.remove('open');
      if (dBackdrop) dBackdrop.classList.remove('open');
    };
  }

  injectStyles();
  applyTheme(getMode(), getTheme());

  window.addEventListener('DOMContentLoaded', () => {
    injectModal();
    enhanceDrawer();
    applyTheme(getMode(), getTheme());
  });
})();