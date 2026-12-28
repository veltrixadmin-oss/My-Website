/* Veltrix Custom Stylish Date Picker — replaces native OS calendar popup */
(function () {
  if (window.__vtDatePickerLoaded) return;
  window.__vtDatePickerLoaded = true;

  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DAYS = ['S','M','T','W','T','F','S'];

  if (!document.getElementById('vt-dp-style')) {
    const s = document.createElement('style');
    s.id = 'vt-dp-style';
    s.textContent = `
      .vtdp-backdrop {
        display: none; position: fixed; inset: 0;
        background: rgba(11, 25, 60, 0.52);
        backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
        z-index: 9998; align-items: center; justify-content: center; padding: 16px;
      }
      .vtdp-backdrop.open { display: flex; }

      .vtdp-card {
        width: 100%; max-width: 310px; background: #FFFFFF;
        border-radius: 18px; overflow: hidden;
        box-shadow: 0 22px 50px rgba(11, 25, 60, 0.28);
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        animation: vtdpPop 0.18s cubic-bezier(0.22, 1, 0.36, 1);
      }
      @keyframes vtdpPop {
        from { opacity: 0; transform: scale(0.93) translateY(8px); }
        to   { opacity: 1; transform: scale(1) translateY(0); }
      }

      .vtdp-head {
        background: linear-gradient(135deg, #0B193C 0%, #19529A 100%);
        color: #FFFFFF; padding: 14px 16px;
      }
      .vtdp-eyebrow {
        font-size: 0.6rem; font-weight: 700; letter-spacing: 0.1em;
        text-transform: uppercase; opacity: 0.78;
      }
      .vtdp-selected {
        font-size: 1.3rem; font-weight: 800; margin-top: 2px;
        letter-spacing: -0.02em;
      }

      .vtdp-nav {
        display: flex; align-items: center; justify-content: space-between;
        padding: 10px 12px 6px;
      }
      .vtdp-month-label {
        font-size: 0.84rem; font-weight: 800; color: #0B193C;
      }
      .vtdp-nav-btns { display: flex; gap: 4px; }
      .vtdp-arrow {
        width: 28px; height: 28px; border-radius: 50%; border: 1px solid #E2E8F0;
        background: #F8FAFC; color: #0B193C; font-size: 1rem; font-weight: 800;
        cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
      }
      .vtdp-arrow:hover { background: #E2E8F0; }

      .vtdp-grid {
        display: grid; grid-template-columns: repeat(7, 1fr);
        gap: 3px; padding: 4px 12px 10px; text-align: center;
      }
      .vtdp-dow {
        font-size: 0.62rem; font-weight: 800; color: #94A3B8;
        padding: 4px 0; text-transform: uppercase;
      }
      .vtdp-day {
        height: 34px; border: none; border-radius: 50%;
        background: transparent; color: #0F172A; font: inherit;
        font-size: 0.78rem; font-weight: 600; cursor: pointer;
        transition: background 0.12s ease, color 0.12s ease, transform 0.1s ease;
      }
      .vtdp-day:hover:not(.empty) { background: #EFF6FF; color: #19529A; }
      .vtdp-day.today { border: 1.5px solid #16A34A; color: #16A34A; font-weight: 800; }
      .vtdp-day.selected {
        background: #0B193C !important; color: #FFFFFF !important;
        font-weight: 800; box-shadow: 0 4px 10px rgba(11, 25, 60, 0.28);
      }
      .vtdp-day.empty { cursor: default; }

      .vtdp-foot {
        display: flex; align-items: center; justify-content: space-between;
        padding: 8px 12px 12px; border-top: 1px solid #F1F5F9;
      }
      .vtdp-btn {
        border: none; background: transparent; padding: 7px 12px;
        border-radius: 8px; font: inherit; font-size: 0.72rem; font-weight: 800;
        text-transform: uppercase; letter-spacing: 0.05em; cursor: pointer;
      }
      .vtdp-btn.today-btn { color: #16A34A; }
      .vtdp-btn.today-btn:hover { background: #ECFDF5; }
      .vtdp-btn.cancel { color: #64748B; }
      .vtdp-btn.cancel:hover { background: #F1F5F9; }
      .vtdp-btn.ok { background: #0B193C; color: #FFFFFF; padding: 7px 16px; }
      .vtdp-btn.ok:hover { background: #071029; }
    `;
    document.head.appendChild(s);
  }

  let backdrop = null;
  let activeInput = null;
  let viewYear = 2026;
  let viewMonth = 11;
  let selDate = new Date();

  function pad(n) { return String(n).padStart(2, '0'); }
  function toISO(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
  function fmtHead(d) { return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`; }

  function ensureDOM() {
    if (backdrop) return;
    backdrop = document.createElement('div');
    backdrop.className = 'vtdp-backdrop';
    backdrop.innerHTML = `
      <div class="vtdp-card" role="dialog" aria-modal="true">
        <div class="vtdp-head">
          <div class="vtdp-eyebrow">Select Date</div>
          <div class="vtdp-selected" id="vtdp-selected-label"></div>
        </div>
        <div class="vtdp-nav">
          <div class="vtdp-month-label" id="vtdp-month-label"></div>
          <div class="vtdp-nav-btns">
            <button type="button" class="vtdp-arrow" id="vtdp-prev" aria-label="Previous month">‹</button>
            <button type="button" class="vtdp-arrow" id="vtdp-next" aria-label="Next month">›</button>
          </div>
        </div>
        <div class="vtdp-grid" id="vtdp-grid"></div>
        <div class="vtdp-foot">
          <button type="button" class="vtdp-btn today-btn" id="vtdp-today">Today</button>
          <div style="display:flex;gap:4px;">
            <button type="button" class="vtdp-btn cancel" id="vtdp-cancel">Cancel</button>
            <button type="button" class="vtdp-btn ok" id="vtdp-ok">OK</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    document.getElementById('vtdp-prev').onclick = () => {
      viewMonth--;
      if (viewMonth < 0) { viewMonth = 11; viewYear--; }
      render();
    };
    document.getElementById('vtdp-next').onclick = () => {
      viewMonth++;
      if (viewMonth > 11) { viewMonth = 0; viewYear++; }
      render();
    };
    document.getElementById('vtdp-today').onclick = () => {
      selDate = new Date();
      viewYear = selDate.getFullYear();
      viewMonth = selDate.getMonth();
      render();
    };
    document.getElementById('vtdp-cancel').onclick = close;
    document.getElementById('vtdp-ok').onclick = () => {
      if (activeInput) {
        activeInput.value = toISO(selDate);
        activeInput.dispatchEvent(new Event('input', { bubbles: true }));
        activeInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
      close();
    };
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('open')) close();
    });
  }

  function render() {
    document.getElementById('vtdp-selected-label').textContent = fmtHead(selDate);
    document.getElementById('vtdp-month-label').textContent = `${MONTHS[viewMonth]} ${viewYear}`;
    const grid = document.getElementById('vtdp-grid');
    const firstDow = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const todayISO = toISO(new Date());
    const selISO = toISO(selDate);

    let html = DAYS.map(d => `<div class="vtdp-dow">${d}</div>`).join('');
    for (let i = 0; i < firstDow; i++) html += `<div class="vtdp-day empty"></div>`;
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${viewYear}-${pad(viewMonth + 1)}-${pad(day)}`;
      const cls = ['vtdp-day'];
      if (iso === todayISO) cls.push('today');
      if (iso === selISO) cls.push('selected');
      html += `<button type="button" class="${cls.join(' ')}" data-day="${day}">${day}</button>`;
    }
    grid.innerHTML = html;

    grid.querySelectorAll('.vtdp-day:not(.empty)').forEach(btn => {
      btn.onclick = () => {
        selDate = new Date(viewYear, viewMonth, Number(btn.dataset.day));
        render();
      };
    });
  }

  function open(input) {
    ensureDOM();
    activeInput = input;
    const parsed = input.value ? new Date(input.value + 'T00:00:00') : new Date();
    selDate = isNaN(parsed.getTime()) ? new Date() : parsed;
    viewYear = selDate.getFullYear();
    viewMonth = selDate.getMonth();
    render();
    backdrop.classList.add('open');
  }

  function close() {
    if (backdrop) backdrop.classList.remove('open');
    activeInput = null;
  }

  // Intercept clicks on every <input type="date"> across the app
  document.addEventListener('click', (e) => {
    const el = e.target;
    if (el && el.tagName === 'INPUT' && el.type === 'date') {
      e.preventDefault();
      el.blur();
      open(el);
    }
  });
})();