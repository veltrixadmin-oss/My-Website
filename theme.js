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
      document.body && (document.body.style.backgroundColor = '#0B1120');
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
      document.body && (document.body.style.backgroundColor = '#F8FAFC');
    }

    // Update meta theme-color for Android status bar / PWA
    let meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#0B1120' : t.light);
  }

  // Inject CSS for the Settings Modal + Dark Mode compatibility
  function injectStyles() {
    if (document.getElementById('veltrix-theme-styles')) return;
    const style = document.createElement('style');
    style.id = 'veltrix-theme-styles';
    style.textContent = `
      [data-mode="dark"] body { background-color: #0B1120 !important; color: #F1F5F9 !important; }
      [data-mode="dark"] .topbar,
      [data-mode="dark"] .drawer,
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
      [data-mode="dark"] .drawer a:hover,
      [data-mode="dark"] .drawer a.active,
      [data-mode="dark"] .pm-item:hover {
        background-color: #1E293B !important;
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
      [data-mode="dark"] tbody td { border-bottom-color: #1E293B !important; }

      /* Settings Modal */
      #vt-settings-backdrop {
        display: none; position: fixed; inset: 0; background: rgba(2, 6, 23, 0.55);
        z-index: 900; align-items: center; justify-content: center; padding: 16px;
      }
      #vt-settings-backdrop.open { display: flex; }
      .vt-modal {
        background: var(--surface, #FFFFFF); color: var(--text-main, #0F172A);
        width: 100%; max-width: 380px; border-radius: 14px; padding: 20px;
        border: 1px solid var(--border, #E2E8F0);
        border-top: 4px solid var(--navy, #0B193C);
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.25);
        font-family: 'Inter', system-ui, sans-serif;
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
      .vt-theme-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 18px; }
      .vt-theme-btn {
        border: 2px solid var(--border, #E2E8F0); background: var(--surface-muted, #F1F5F9);
        color: var(--text-main, #0F172A); border-radius: 10px; padding: 10px 6px;
        display: flex; flex-direction: column; align-items: center; gap: 6px;
        font-size: 0.72rem; font-weight: 700; cursor: pointer;
      }
      .vt-theme-btn.active { border-color: var(--navy, #0B193C); }
      .vt-swatch { width: 22px; height: 22px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.6); }
      .vt-done-btn {
        width: 100%; background: var(--navy, #0B193C); color: #FFFFFF; border: none;
        border-radius: 8px; padding: 11px; font-size: 0.78rem; font-weight: 800;
        text-transform: uppercase; letter-spacing: 0.05em; cursor: pointer;
      }
    `;
    document.head.appendChild(style);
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
          <h2 class="vt-title">Appearance Settings</h2>
          <button type="button" class="vt-close" id="vt-close-btn" aria-label="Close">&times;</button>
        </div>

        <div class="vt-label">Display Mode</div>
        <div class="vt-mode-row">
          <button type="button" class="vt-mode-btn" data-vt-mode="light">☀️ Light Mode</button>
          <button type="button" class="vt-mode-btn" data-vt-mode="dark">🌙 Dark Mode</button>
        </div>

        <div class="vt-label">Color Theme (5 Themes)</div>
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
      // Close the slide-out drawer if it is open
      const drawer = document.getElementById('drawer');
      const dBackdrop = document.getElementById('drawer-backdrop');
      if (drawer) drawer.classList.remove('open');
      if (dBackdrop) dBackdrop.classList.remove('open');
    };
  }

  // Apply immediately on script load
  injectStyles();
  applyTheme(getMode(), getTheme());

  window.addEventListener('DOMContentLoaded', () => {
    injectModal();
    applyTheme(getMode(), getTheme());
  });
})();