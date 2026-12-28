/* ==========================================================================
   Veltrix Group — Stylish Custom Select Picker (No Polling / Event-Driven)
   ========================================================================== */
(function () {
  const STYLE_ID = 'vt-stylish-select-styles';
  let activeMenu = null;
  let activeTrigger = null;

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      select.vt-native-hidden {
        position: absolute !important;
        opacity: 0 !important;
        pointer-events: none !important;
        width: 1px !important;
        height: 1px !important;
        overflow: hidden !important;
      }

      .vt-select-wrap {
        position: relative;
        width: 100%;
      }

      .vt-select-trigger {
        width: 100%;
        min-height: 36px;
        padding: 6px 11px;
        border-radius: 9px;
        border: 1.5px solid #CBD5E1;
        background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);
        color: #0B193C;
        font-family: inherit;
        font-size: 0.8rem;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        cursor: pointer;
        text-align: left;
        box-shadow: 0 1px 3px rgba(11, 25, 60, 0.05);
        transition: border-color 0.16s ease, box-shadow 0.16s ease;
      }
      .vt-select-trigger:hover {
        border-color: #94A3B8;
      }
      .vt-select-trigger[aria-expanded="true"] {
        border-color: #0B193C;
        box-shadow: 0 0 0 3px rgba(11, 25, 60, 0.12);
      }
      .vt-select-trigger.compact {
        min-height: 32px;
        height: 32px;
        border-radius: 999px;
        padding: 0 12px;
        font-size: 0.68rem;
        font-weight: 800;
      }
      .vt-select-trigger.mini {
        min-height: 25px;
        height: 25px;
        border-radius: 999px;
        padding: 0 9px;
        font-size: 0.58rem;
        font-weight: 800;
      }
      .vt-select-label {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .vt-select-chevron {
        width: 14px;
        height: 14px;
        flex-shrink: 0;
        color: #475569;
        transition: transform 0.18s ease;
      }
      .vt-select-trigger[aria-expanded="true"] .vt-select-chevron {
        transform: rotate(180deg);
        color: #0B193C;
      }

      .vt-select-backdrop {
        display: none;
        position: fixed;
        inset: 0;
        background: rgba(11, 25, 60, 0.34);
        backdrop-filter: blur(2px);
        z-index: 980;
      }
      .vt-select-backdrop.open {
        display: block;
      }

      .vt-select-popover {
        display: none;
        position: fixed;
        z-index: 990;
        background: #FFFFFF;
        border: 1px solid #CBD5E1;
        border-top: 3px solid #0B193C;
        border-radius: 14px;
        padding: 6px;
        box-shadow: 0 18px 42px rgba(11, 25, 60, 0.24);
        max-height: min(62vh, 360px);
        overflow-y: auto;
      }
      .vt-select-popover.open {
        display: flex;
        flex-direction: column;
        gap: 3px;
      }

      .vt-select-option {
        width: 100%;
        border: none;
        background: transparent;
        border-radius: 9px;
        padding: 10px 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-family: inherit;
        font-size: 0.84rem;
        font-weight: 700;
        color: #0F172A;
        text-align: left;
        cursor: pointer;
        transition: background 0.14s ease, color 0.14s ease;
      }
      .vt-select-option:hover:not(:disabled) {
        background: #F1F5F9;
      }
      .vt-select-option.selected {
        background: #0B193C;
        color: #FFFFFF;
      }
      .vt-select-option:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .vt-select-dot {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 2px solid #94A3B8;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .vt-select-option.selected .vt-select-dot {
        border-color: #FFFFFF;
      }
      .vt-select-option.selected .vt-select-dot::after {
        content: '';
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #FFFFFF;
      }

      @media (max-width: 639px) {
        .vt-select-popover.sheet {
          left: 10px !important;
          right: 10px !important;
          bottom: 12px !important;
          top: auto !important;
          width: auto !important;
          max-height: 68vh;
          border-radius: 16px;
          padding: 10px;
        }
        .vt-select-popover.sheet .vt-select-option {
          padding: 12px;
          font-size: 0.92rem;
        }
      }
    `;
    document.head.appendChild(style);
  }

  let backdropEl = null;
  let popoverEl = null;

  function ensurePortal() {
    if (popoverEl) return;
    backdropEl = document.createElement('div');
    backdropEl.className = 'vt-select-backdrop';
    backdropEl.addEventListener('click', closePopover);

    popoverEl = document.createElement('div');
    popoverEl.className = 'vt-select-popover';
    popoverEl.setAttribute('role', 'listbox');

    document.body.appendChild(backdropEl);
    document.body.appendChild(popoverEl);
  }

  function closePopover() {
    if (popoverEl) {
      popoverEl.classList.remove('open', 'sheet');
      popoverEl.innerHTML = '';
    }
    if (backdropEl) backdropEl.classList.remove('open');
    if (activeTrigger) activeTrigger.setAttribute('aria-expanded', 'false');
    activeMenu = null;
    activeTrigger = null;
  }

  function positionPopover(trigger) {
    const rect = trigger.getBoundingClientRect();
    const isMobile = window.innerWidth < 640;
    popoverEl.classList.toggle('sheet', isMobile);

    if (isMobile) {
      popoverEl.style.left = '';
      popoverEl.style.top = '';
      popoverEl.style.width = '';
      return;
    }

    const width = Math.max(rect.width, 220);
    const left = Math.min(Math.max(8, rect.left), window.innerWidth - width - 8);
    const spaceBelow = window.innerHeight - rect.bottom;
    const popHeight = Math.min(340, popoverEl.scrollHeight || 240);
    const top = spaceBelow >= popHeight + 12
      ? rect.bottom + 6
      : Math.max(8, rect.top - popHeight - 6);

    popoverEl.style.width = `${width}px`;
    popoverEl.style.left = `${left}px`;
    popoverEl.style.top = `${top}px`;
  }

  function openForSelect(selectEl, triggerBtn) {
    ensurePortal();
    if (activeMenu === selectEl) {
      closePopover();
      return;
    }
    closePopover();
    activeMenu = selectEl;
    activeTrigger = triggerBtn;

    const options = Array.from(selectEl.options);
    popoverEl.innerHTML = options.map((opt, idx) => {
      const selected = opt.selected || opt.value === selectEl.value;
      return `
        <button type="button"
          class="vt-select-option ${selected ? 'selected' : ''}"
          data-idx="${idx}"
          ${opt.disabled ? 'disabled' : ''}>
          <span class="vt-select-label">${opt.textContent}</span>
          <span class="vt-select-dot" aria-hidden="true"></span>
        </button>
      `;
    }).join('');

    popoverEl.querySelectorAll('.vt-select-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const chosen = selectEl.options[idx];
        if (!chosen || chosen.disabled) return;
        selectEl.selectedIndex = idx;
        selectEl.value = chosen.value;
        syncTrigger(selectEl);
        selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        closePopover();
      });
    });

    triggerBtn.setAttribute('aria-expanded', 'true');
    backdropEl.classList.add('open');
    popoverEl.classList.add('open');
    positionPopover(triggerBtn);
  }

  function syncTrigger(selectEl) {
    const wrap = selectEl._vtWrap;
    if (!wrap) return;
    const label = wrap.querySelector('.vt-select-label');
    const trigger = wrap.querySelector('.vt-select-trigger');
    const selectedOpt = selectEl.options[selectEl.selectedIndex] || selectEl.options[0];
    if (label) label.textContent = selectedOpt ? selectedOpt.textContent : 'Select';
    if (trigger) trigger.disabled = Boolean(selectEl.disabled);
  }

  function enhanceSelect(selectEl) {
    if (!selectEl || selectEl.dataset.vtEnhanced === '1') {
      syncTrigger(selectEl);
      return;
    }
    selectEl.dataset.vtEnhanced = '1';
    selectEl.classList.add('vt-native-hidden');

    const wrap = document.createElement('div');
    wrap.className = 'vt-select-wrap';
    if (selectEl.style.width) wrap.style.width = selectEl.style.width;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'vt-select-trigger';
    if (selectEl.classList.contains('month-input') || selectEl.classList.contains('filter-select') || selectEl.classList.contains('period-select')) {
      trigger.classList.add(selectEl.offsetHeight && selectEl.offsetHeight <= 27 ? 'mini' : 'compact');
    }
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = `
      <span class="vt-select-label"></span>
      <svg class="vt-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    `;

    selectEl.parentNode.insertBefore(wrap, selectEl);
    wrap.appendChild(trigger);
    wrap.appendChild(selectEl);
    selectEl._vtWrap = wrap;

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openForSelect(selectEl, trigger);
    });

    selectEl.addEventListener('change', () => syncTrigger(selectEl));
    syncTrigger(selectEl);
  }

  function refreshAll(root = document) {
    injectStyles();
    root.querySelectorAll('select').forEach(enhanceSelect);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePopover();
  });

  window.addEventListener('resize', () => {
    if (activeTrigger) positionPopover(activeTrigger);
  });

  window.addEventListener('DOMContentLoaded', () => refreshAll(document));
  window.vtRefreshSelects = refreshAll;
})();