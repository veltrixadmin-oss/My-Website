(function () {
  const MODE_KEY = 'veltrix-mode';
  const THEME_KEY = 'veltrix-theme';

  // 6 Premium Themes with coordinated light/dark palettes and font colors
  const THEMES = {
    obsidian: {
      label: 'Obsidian',
      swatch: 'linear-gradient(135deg, #0B193C, #16A34A)',
      light: {
        bg: '#F8FAFC', surface: '#FFFFFF', muted: '#F1F5F9', border: '#E2E8F0',
        primary: '#0B193C', primaryDark: '#071029', accent: '#16A34A',
        textMain: '#0F172A', textMuted: '#475569', textLight: '#94A3B8'
      },
      dark: {
        bg: '#090D16', surface: '#111827', muted: '#1E293B', border: '#1F2937',
        primary: '#60A5FA', primaryDark: '#3B82F6', accent: '#34D399',
        textMain: '#F1F5F9', textMuted: '#94A3B8', textLight: '#64748B'
      }
    },
    sapphire: {
      label: 'Sapphire',
      swatch: 'linear-gradient(135deg, #0C4A6E, #0EA5E9)',
      light: {
        bg: '#F0F9FF', surface: '#FFFFFF', muted: '#E0F2FE', border: '#BAE6FD',
        primary: '#0C4A6E', primaryDark: '#082F49', accent: '#0284C7',
        textMain: '#082F49', textMuted: '#33658A', textLight: '#7DA2BA'
      },
      dark: {
        bg: '#06131F', surface: '#0B1F30', muted: '#132F47', border: '#1B405E',
        primary: '#38BDF8', primaryDark: '#0EA5E9', accent: '#22D3EE',
        textMain: '#F0F9FF', textMuted: '#93C5FD', textLight: '#5E8CA8'
      }
    },
    emerald: {
      label: 'Emerald',
      swatch: 'linear-gradient(135deg, #064E3B, #10B981)',
      light: {
        bg: '#ECFDF5', surface: '#FFFFFF', muted: '#D1FAE5', border: '#A7F3D0',
        primary: '#064E3B', primaryDark: '#022C22', accent: '#059669',
        textMain: '#064E3B', textMuted: '#2F6F5B', textLight: '#6B9F8E'
      },
      dark: {
        bg: '#051410', surface: '#0B221B', muted: '#133329', border: '#1C4A3C',
        primary: '#34D399', primaryDark: '#10B981', accent: '#4ADE80',
        textMain: '#ECFDF5', textMuted: '#86EFAC', textLight: '#588C76'
      }
    },
    bronze: {
      label: 'Bronze',
      swatch: 'linear-gradient(135deg, #78350F, #D97706)',
      light: {
        bg: '#FFFBEB', surface: '#FFFFFF', muted: '#FEF3C7', border: '#FDE68A',
        primary: '#78350F', primaryDark: '#451A03', accent: '#B45309',
        textMain: '#451A03', textMuted: '#854D0E', textLight: '#B5895A'
      },
      dark: {
        bg: '#140F0A', surface: '#1F170F', muted: '#2E2216', border: '#423120',
        primary: '#FBBF24', primaryDark: '#D97706', accent: '#F59E0B',
        textMain: '#FEF3C7', textMuted: '#D6B991', textLight: '#8F775A'
      }
    },
    amethyst: {
      label: 'Amethyst',
      swatch: 'linear-gradient(135deg, #4C1D95, #8B5CF6)',
      light: {
        bg: '#F5F3FF', surface: '#FFFFFF', muted: '#EDE9FE', border: '#DDD6FE',
        primary: '#4C1D95', primaryDark: '#2E1065', accent: '#7C3AED',
        textMain: '#2E1065', textMuted: '#6D4A9E', textLight: '#9C83C2'
      },
      dark: {
        bg: '#0E0A1A', surface: '#181129', muted: '#251B3D', border: '#352757',
        primary: '#C4B5FD', primaryDark: '#A78BFA', accent: '#8B5CF6',
        textMain: '#F5F3FF', textMuted: '#B8A5E0', textLight: '#7A68A3'
      }
    },
    crimson: {
      label: 'Crimson',
      swatch: 'linear-gradient(135deg, #881337, #E11D48)',
      light: {
        bg: '#FFF1F2', surface: '#FFFFFF', muted: '#FFE4E6', border: '#FECDD3',
        primary: '#881337', primaryDark: '#4C0519', accent: '#BE123C',
        textMain: '#4C0519', textMuted: '#9F465E', textLight: '#C78A9A'
      },
      dark: {
        bg: '#14080C', surface: '#210E14', muted: '#33161F', border: '#4A202D',
        primary: '#FDA4AF', primaryDark: '#FB7185', accent: '#F43F5E',
        textMain: '#FFF1F2', textMuted: '#E0A3B2', textLight: '#966170'
      }
    }
  };

  function getMode() {
    return localStorage.getItem(MODE_KEY) || 'light';
  }

  function getTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    return THEMES[saved] ? saved : 'obsidian';
  }

  function applyTheme(mode, themeKey) {
    const themeObj = THEMES[themeKey] || THEMES.obsidian;
    const isDark = mode === 'dark';
    const p = isDark ? themeObj.dark : themeObj.light;
    const root = document.documentElement;

    root.setAttribute('data-mode', mode);
    root.setAttribute('data-theme', themeKey);

    root.style.setProperty('--bg-page', p.bg);
    root.style.setProperty('--surface', p.surface);
    root.style.setProperty('--surface-muted', p.muted);
    root.style.setProperty('--border', p.border);
    root.style.setProperty('--navy', p.primary);
    root.style.setProperty('--navy-dark', p.primaryDark);
    root.style.setProperty('--green', p.accent);
    root.style.setProperty('--text-main', p.textMain);
    root.style.setProperty('--text-muted', p.textMuted);
    root.style.setProperty('--text-light', p.textLight);

    if (document.body) {
      document.body.style.backgroundColor = p.bg;
      document.body.style.color = p.textMain;
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? p.bg : p.primary);
  }

  function injectStyles() {
    if (document.getElementById('veltrix-theme-styles')) return;
    const style = document.createElement('style');
    style.id = 'veltrix-theme-styles';
    style.textContent = `
      /* Coordinated Typography & Surfaces */
      body {
        background-color: var(--bg-page) !important;
        color: var(--text-main) !important;
        transition: background-color 0.22s ease, color 0.22s ease;
      }
      .topbar, .bottom-nav, .kpi-card, .ai-card, .chart-card, .feed-card,
      .bank-card, .table-card, .v-card, .modal, .pending-banner, .profile-dropdown {
        background-color: var(--surface) !important;
        border-color: var(--border) !important;
        color: var(--text-main) !important;
      }
      .page-title, .brand-title, .ai-title, .chart-title, .modal-title,
      .bank-total, .cell-vehicle, .cell-date, .v-plate, .feed-title,
      .profile-name, .pm-item, .vt-title, .pt-plate {
        color: var(--navy) !important;
      }
      .page-subtitle, .kpi-label, .kpi-trend, .ai-sub, .feed-sub,
      .bank-card-title, .bank-item-ac, .cell-desc, .v-meta, .profile-email,
      thead th, .y-axis, .x-label, .pt-meta, .pt-fare, .form-group label {
        color: var(--text-muted) !important;
      }
      .ai-insight-box, .ai-score-bar-wrap, .ai-panel, .ai-mini,
      .bank-item, .map-topbar, .map-footer-note, thead th {
        background-color: var(--surface-muted) !important;
        border-color: var(--border) !important;
        color: var(--text-main) !important;
      }
      input, select, textarea {
        background-color: var(--surface) !important;
        border-color: var(--border) !important;
        color: var(--text-main) !important;
      }
      .btn-ghost, .btn-report, .btn-export, .btn-outline, .period-controls, .search-box {
        background-color: var(--surface-muted) !important;
        border-color: var(--border) !important;
        color: var(--text-main) !important;
      }
      .btn-navy, .btn-primary, .btn-analyze, .period-btn.active {
        background-color: var(--navy) !important;
        color: var(--surface) !important;
      }
      tbody td { border-bottom-color: var(--border) !important; color: var(--text-main); }
      .pm-item:hover { background-color: var(--surface-muted) !important; }
      .nav-tab { color: var(--text-light) !important; }
      .nav-tab.active { color: var(--navy) !important; }

      /* Attractive Animated Slide-Out Drawer */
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
        background: var(--surface) !important;
        border-right: 1px solid var(--border) !important;
        box-shadow: 12px 0 36px rgba(0, 0, 0, 0.18) !important;
        transition: left 0.32s cubic-bezier(0.22, 1, 0.36, 1) !important;
        display: flex !important;
        flex-direction: column !important;
        gap: 4px !important;
      }
      .drawer.open { left: 0 !important; }

      .drawer-brand-header {
        padding: 6px 10px 16px;
        margin-bottom: 10px;
        border-bottom: 1px solid var(--border);
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .drawer-close-btn {
        width: 32px; height: 32px; border-radius: 50%; border: none;
        background: var(--surface-muted); color: var(--navy);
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
        color: var(--text-main) !important;
        font-weight: 600 !important;
        font-size: 0.9rem !important;
        transition: transform 0.18s ease, background-color 0.18s ease, color 0.18s ease !important;
        opacity: 0;
        transform: translateX(-14px);
      }
      .drawer.open a.vt-nav-link { opacity: 1; transform: translateX(0); }
      .drawer.open a.vt-nav-link:nth-child(2) { transition-delay: 0.04s; }
      .drawer.open a.vt-nav-link:nth-child(3) { transition-delay: 0.07s; }
      .drawer.open a.vt-nav-link:nth-child(4) { transition-delay: 0.10s; }
      .drawer.open a.vt-nav-link:nth-child(5) { transition-delay: 0.13s; }
      .drawer.open a.vt-nav-link:nth-child(6) { transition-delay: 0.16s; }
      .drawer.open a.vt-nav-link:nth-child(7) { transition-delay: 0.19s; }
      .drawer.open a.vt-nav-link:nth-child(8) { transition-delay: 0.22s; }

      .drawer a.vt-nav-link:hover {
        background: var(--surface-muted) !important;
        transform: translateX(4px) !important;
      }
      .drawer a.vt-nav-link.active {
        background: var(--navy) !important;
        color: var(--surface) !important;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
      }
      .drawer a.vt-nav-link i { width: 18px; height: 18px; flex-shrink: 0; opacity: 0.85; }
      .drawer a.vt-nav-link.active i { opacity: 1; }

      .drawer-settings-btn {
        margin-top: auto !important;
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        padding: 12px 14px !important;
        border-radius: 12px !important;
        border: 1px solid var(--border) !important;
        background: var(--surface-muted) !important;
        color: var(--navy) !important;
        font-weight: 700 !important;
        font-size: 0.9rem !important;
        cursor: pointer !important;
        transition: transform 0.18s ease, border-color 0.18s ease !important;
      }
      .drawer-settings-btn:hover {
        border-color: var(--navy) !important;
        transform: translateY(-1px) !important;
      }
      .drawer-settings-left { display: inline-flex; align-items: center; gap: 10px; }

      /* Compact Settings Modal */
      #vt-settings-backdrop {
        display: none; position: fixed; inset: 0; background: rgba(2, 6, 23, 0.55);
        backdrop-filter: blur(3px);
        z-index: 900; align-items: center; justify-content: center; padding: 16px;
      }
      #vt-settings-backdrop.open { display: flex; }
      .vt-modal {
        background: var(--surface); color: var(--text-main);
        width: 100%; max-width: 320px; border-radius: 14px; padding: 16px;
        border: 1px solid var(--border);
        border-top: 3px solid var(--navy);
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.28);
        font-family: 'Inter', system-ui, sans-serif;
        animation: vtPop 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      }
      @keyframes vtPop {
        from { opacity: 0; transform: scale(0.95) translateY(8px); }
        to { opacity: 1; transform: scale(1) translateY(0); }
      }
      .vt-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
      .vt-title { font-size: 0.96rem; font-weight: 800; color: var(--navy); margin: 0; }
      .vt-close {
        background: transparent; border: none; font-size: 1.2rem; cursor: pointer;
        color: var(--text-muted); padding: 2px 6px; border-radius: 6px;
      }
      .vt-label {
        font-size: 0.62rem; font-weight: 800; text-transform: uppercase;
        letter-spacing: 0.06em; color: var(--text-muted); margin-bottom: 6px;
      }
      .vt-mode-row { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 12px; }
      .vt-mode-btn {
        border: 1.5px solid var(--border); background: var(--surface-muted);
        color: var(--text-main); border-radius: 8px; padding: 7px 6px;
        font-size: 0.74rem; font-weight: 700; cursor: pointer;
      }
      .vt-mode-btn.active {
        border-color: var(--navy); background: var(--navy); color: var(--surface);
      }
      .vt-theme-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 12px; }
      .vt-theme-btn {
        border: 1.5px solid var(--border); background: var(--surface-muted);
        color: var(--text-main); border-radius: 8px; padding: 7px 4px;
        display: flex; flex-direction: column; align-items: center; gap: 4px;
        font-size: 0.66rem; font-weight: 700; cursor: pointer;
        transition: border-color 0.15s ease, transform 0.15s ease;
      }
      .vt-theme-btn:hover { transform: translateY(-1px); }
      .vt-theme-btn.active { border-color: var(--navy); background: var(--surface); }
      .vt-swatch { width: 18px; height: 18px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,0.8); box-shadow: 0 1px 4px rgba(0,0,0,0.18); }

      .vt-done-btn {
        width: 100%; background: var(--navy); color: var(--surface); border: none;
        border-radius: 8px; padding: 8px; font-size: 0.72rem; font-weight: 800;
        text-transform: uppercase; letter-spacing: 0.05em; cursor: pointer;
      }
    `;
    document.head.appendChild(style);
  }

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

    if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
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
          <button type="button" class="vt-mode-btn" data-vt-mode="light">☀️ Light</button>
          <button type="button" class="vt-mode-btn" data-vt-mode="dark">🌙 Dark</button>
        </div>

        <div class="vt-label">Themes</div>
        <div class="vt-theme-grid">${themeButtons}</div>

        <button type="button" class="vt-done-btn" id="vt-done-btn">Done</button>
      </div>
    `;

    document.body.appendChild(backdrop);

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