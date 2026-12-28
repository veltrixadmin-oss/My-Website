/* ==========================================================================
   Veltrix Group Fleet Portal — Shared UI Shell, Drawer & Live Expiry Alerts
   ========================================================================== */

(function () {
  // Keep default Veltrix Light Navy look (clear any previously saved theme/mode)
  localStorage.removeItem('veltrix-mode');
  localStorage.removeItem('veltrix-theme');
  document.documentElement.removeAttribute('data-mode');
  document.documentElement.removeAttribute('data-theme');

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', '#0B193C');

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  }

  // Read Fleet Document Expiry Alerts (<= 30 days)
  function getExpiryAlerts() {
    let fleet = [];
    try {
      fleet = JSON.parse(localStorage.getItem('veltrix-fleet') || '[]');
    } catch {
      fleet = [];
    }

    const today = new Date();
    const fields = [
      ['insuranceExpiry', 'Insurance'],
      ['fitnessExpiry', 'Fitness'],
      ['permitExpiry', 'Permit'],
      ['pucExpiry', 'PUC'],
      ['roadTaxExpiry', 'Road Tax']
    ];

    const alerts = [];
    fleet.forEach((truck) => {
      fields.forEach(([key, label]) => {
        if (!truck[key]) return;
        const daysLeft = Math.ceil((new Date(truck[key]) - today) / 86400000);
        if (daysLeft <= 30) {
          alerts.push({
            plate: truck.plate || 'TRUCK',
            label,
            daysLeft,
            urgent: daysLeft <= 7
          });
        }
      });
    });

    return alerts.sort((a, b) => a.daysLeft - b.daysLeft);
  }

  // Count pending offline sync items (from js/core/sync-queue.js)
  function getPendingSyncCount() {
    try {
      const q = JSON.parse(localStorage.getItem('veltrix-sync-queue') || '[]');
      return Array.isArray(q) ? q.length : 0;
    } catch {
      return 0;
    }
  }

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
      { href: 'index.html',           label: 'Dashboard',       icon: 'layout-dashboard' },
      { href: 'trips.html',           label: 'Trips',           icon: 'map-pin' },
      { href: 'expenses.html',        label: 'Expenses',        icon: 'receipt' },
      { href: 'ledger.html',          label: 'Ledger Book',     icon: 'book-open' },
      { href: 'drivers-payment.html', label: 'Driver Payments', icon: 'wallet' },
      { href: 'fleet.html',           label: 'Fleet',           icon: 'truck' },
      { href: 'tracking.html',        label: 'Live GPS',        icon: 'navigation' },
      { href: 'about.html',           label: 'About',           icon: 'info' },
      { href: 'contact.html',         label: 'Contact',         icon: 'phone-call' }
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
        if (typeof cloudSignOut === 'function') {
          cloudSignOut();
        } else {
          localStorage.removeItem('veltrix-user-session');
          window.location.href = 'login.html';
        }
      });
    }

    if (typeof lucide !== 'undefined' && lucide.createIcons) {
      lucide.createIcons();
    }
  }

  // Stylish Notification Panel with Live Expiry Alerts & Offline Sync Status
  function injectNotificationPanel() {
    if (document.getElementById('vt-notif-style')) return;
    const style = document.createElement('style');
    style.id = 'vt-notif-style';
    style.textContent = `
      .vt-notif-backdrop {
        display: none; position: fixed; inset: 0; background: rgba(11, 25, 60, 0.25);
        backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px); z-index: 800;
      }
      .vt-notif-backdrop.open { display: block; }
      .vt-notif-panel {
        position: fixed; top: 62px; right: 12px; width: calc(100% - 24px); max-width: 340px;
        max-height: 75vh; overflow-y: auto;
        background: #FFFFFF; border: 1px solid #E2E8F0; border-top: 3px solid #0B193C;
        border-radius: 14px; box-shadow: 0 14px 36px rgba(11, 25, 60, 0.18);
        padding: 12px; z-index: 810; font-family: 'Inter', system-ui, sans-serif;
        transform: translateY(-10px) scale(0.97); opacity: 0; pointer-events: none;
        transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .vt-notif-panel.open { transform: translateY(0) scale(1); opacity: 1; pointer-events: auto; }
      .vt-notif-head {
        display: flex; justify-content: space-between; align-items: center;
        padding-bottom: 8px; margin-bottom: 8px; border-bottom: 1px solid #F1F5F9;
      }
      .vt-notif-title { font-size: 0.8rem; font-weight: 800; color: #0B193C; letter-spacing: 0.04em; text-transform: uppercase; }
      .vt-notif-badge {
        font-size: 0.62rem; font-weight: 700; background: #FEF2F2; color: #DC2626;
        padding: 2px 7px; border-radius: 999px;
      }
      .vt-notif-badge.ok { background: #F0FDF4; color: #16A34A; }
      .vt-notif-item {
        display: flex; gap: 10px; align-items: flex-start; padding: 9px;
        border-radius: 10px; background: #F8FAFC; border: 1px solid #EEF2F6; margin-bottom: 6px;
      }
      .vt-notif-dot {
        width: 8px; height: 8px; border-radius: 50%; background: #F59E0B; margin-top: 5px; flex-shrink: 0;
      }
      .vt-notif-dot.red { background: #DC2626; }
      .vt-notif-dot.green { background: #16A34A; }
      .vt-notif-msg { font-size: 0.78rem; font-weight: 700; color: #0F172A; line-height: 1.3; }
      .vt-notif-sub { font-size: 0.66rem; color: #64748B; margin-top: 2px; }
      .vt-notif-close {
        width: 100%; border: none; background: #0B193C; color: #FFFFFF;
        border-radius: 8px; padding: 8px; font-size: 0.7rem; font-weight: 700;
        text-transform: uppercase; letter-spacing: 0.05em; cursor: pointer; margin-top: 4px;
      }
    `;
    document.head.appendChild(style);

    const alerts = getExpiryAlerts();
    const pendingSync = getPendingSyncCount();
    const totalAlerts = alerts.length + (pendingSync > 0 ? 1 : 0);

    document.querySelectorAll('.notif-dot').forEach((dot) => {
      dot.style.display = totalAlerts > 0 ? 'block' : 'none';
    });

    const backdrop = document.createElement('div');
    backdrop.className = 'vt-notif-backdrop';
    const panel = document.createElement('div');
    panel.className = 'vt-notif-panel';

    const alertsHtml = alerts.map((a) => `
      <div class="vt-notif-item">
        <span class="vt-notif-dot ${a.urgent ? 'red' : ''}"></span>
        <div>
          <div class="vt-notif-msg">${escapeHtml(a.plate)} — ${escapeHtml(a.label)}</div>
          <div class="vt-notif-sub">${a.daysLeft <= 0 ? 'Expired! Renew immediately.' : `Expires in ${a.daysLeft} day(s)`}</div>
        </div>
      </div>
    `).join('');

    const syncHtml = pendingSync > 0
      ? `
        <div class="vt-notif-item">
          <span class="vt-notif-dot"></span>
          <div>
            <div class="vt-notif-msg">${pendingSync} offline update(s) queued</div>
            <div class="vt-notif-sub">Will sync to Supabase automatically when online.</div>
          </div>
        </div>
      `
      : `
        <div class="vt-notif-item">
          <span class="vt-notif-dot green"></span>
          <div>
            <div class="vt-notif-msg">All fleet &amp; ledger entries synced.</div>
            <div class="vt-notif-sub">Cloud Sync Active</div>
          </div>
        </div>
      `;

    panel.innerHTML = `
      <div class="vt-notif-head">
        <span class="vt-notif-title">Notifications</span>
        <span class="vt-notif-badge ${totalAlerts === 0 ? 'ok' : ''}">
          ${totalAlerts > 0 ? `${totalAlerts} Alert${totalAlerts > 1 ? 's' : ''}` : 'All Clear'}
        </span>
      </div>
      ${alertsHtml}
      ${syncHtml}
      <button type="button" class="vt-notif-close" id="vt-notif-ok">Got it</button>
    `;
    document.body.appendChild(backdrop);
    document.body.appendChild(panel);

    const closeNotif = () => {
      panel.classList.remove('open');
      backdrop.classList.remove('open');
    };
    backdrop.addEventListener('click', closeNotif);
    document.getElementById('vt-notif-ok').addEventListener('click', closeNotif);

    document.querySelectorAll('button[aria-label="Notifications"]').forEach(btn => {
      btn.removeAttribute('onclick');
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        panel.classList.toggle('open');
        backdrop.classList.toggle('open');
      });
    });
  }

  injectDrawerStyles();
  window.addEventListener('DOMContentLoaded', () => {
    enhanceDrawer();
    injectNotificationPanel();
  });
})();