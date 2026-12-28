/* Veltrix Global Stylish Dialogs & Toasts — replaces stock alert/confirm/prompt */
(function () {
  if (window.__vtDialogsLoaded) return;
  window.__vtDialogsLoaded = true;

  const STYLE_ID = 'vt-dialogs-style';
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .vtd-backdrop {
        display: none; position: fixed; inset: 0;
        background: rgba(11, 25, 60, 0.48);
        backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
        z-index: 9990; align-items: center; justify-content: center; padding: 16px;
      }
      .vtd-backdrop.open { display: flex; }

      .vtd-box {
        background: #FFFFFF; width: 100%; max-width: 360px;
        border-radius: 16px; padding: 22px 20px 18px;
        box-shadow: 0 20px 44px rgba(11, 25, 60, 0.24);
        border: 1px solid #E2E8F0; border-top: 4px solid #0B193C;
        text-align: center; font-family: 'Inter', system-ui, -apple-system, sans-serif;
        animation: vtdPop 0.18s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .vtd-box.danger { border-top-color: #EF4444; }
      .vtd-box.success { border-top-color: #16A34A; }
      .vtd-box.warn { border-top-color: #F97316; }

      @keyframes vtdPop {
        from { opacity: 0; transform: scale(0.94) translateY(6px); }
        to   { opacity: 1; transform: scale(1) translateY(0); }
      }

      .vtd-icon {
        width: 48px; height: 48px; margin: 0 auto 12px; border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        background: #EEF2FF; color: #0B193C; font-size: 1.35rem; font-weight: 800;
      }
      .vtd-icon.success { background: #DCFCE7; color: #16A34A; }
      .vtd-icon.danger  { background: #FEF2F2; color: #EF4444; }
      .vtd-icon.warn    { background: #FFF7ED; color: #F97316; }

      .vtd-title {
        font-size: 1rem; font-weight: 800; color: #0B193C; margin: 0 0 6px;
        letter-spacing: -0.01em;
      }
      .vtd-msg {
        font-size: 0.8rem; font-weight: 500; color: #64748B;
        line-height: 1.5; margin: 0 0 14px; word-break: break-word;
      }
      .vtd-msg strong { color: #0B193C; font-weight: 800; }

      .vtd-input-wrap { display: none; margin-bottom: 14px; text-align: left; }
      .vtd-input-wrap.show { display: block; }
      .vtd-input-label {
        display: block; font-size: 0.62rem; font-weight: 800; color: #64748B;
        text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px; text-align: center;
      }
      .vtd-input {
        width: 100%; height: 38px; border: 1.5px solid #CBD5E1; border-radius: 10px;
        padding: 0 12px; font: inherit; font-size: 0.88rem; font-weight: 700;
        color: #0B193C; background: #F8FAFC; outline: none; box-sizing: border-box;
      }
      .vtd-input.pin { text-align: center; letter-spacing: 0.28em; font-size: 1rem; }
      .vtd-input:focus { border-color: #0B193C; background: #FFFFFF; box-shadow: 0 0 0 3px rgba(11, 25, 60, 0.1); }
      .vtd-error {
        display: none; font-size: 0.68rem; font-weight: 700; color: #EF4444;
        text-align: center; margin-top: 5px;
      }
      .vtd-error.show { display: block; }

      .vtd-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .vtd-actions.single { grid-template-columns: 1fr; }

      .vtd-btn-cancel {
        background: #F1F5F9; color: #0B193C; border: 1px solid #E2E8F0;
        border-radius: 10px; padding: 10px 14px; font: inherit; font-size: 0.74rem;
        font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; cursor: pointer;
      }
      .vtd-btn-cancel:hover { background: #E2E8F0; }

      .vtd-btn-ok {
        background: #0B193C; color: #FFFFFF; border: none;
        border-radius: 10px; padding: 10px 14px; font: inherit; font-size: 0.74rem;
        font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em; cursor: pointer;
      }
      .vtd-btn-ok:hover { background: #071029; }
      .vtd-btn-ok.success { background: #16A34A; }
      .vtd-btn-ok.success:hover { background: #15803D; }
      .vtd-btn-ok.danger { background: #EF4444; }
      .vtd-btn-ok.danger:hover { background: #DC2626; }
      .vtd-btn-ok.warn { background: #F97316; }
      .vtd-btn-ok.warn:hover { background: #EA580C; }

      /* Toast Stack */
      .vtd-toast-wrap {
        position: fixed; top: 16px; right: 16px; z-index: 9995;
        display: flex; flex-direction: column; gap: 8px; pointer-events: none;
        max-width: min(320px, calc(100vw - 32px));
      }
      .vtd-toast {
        pointer-events: auto; background: #0B193C; color: #FFFFFF;
        padding: 10px 14px; border-radius: 10px; font-size: 0.78rem; font-weight: 600;
        box-shadow: 0 10px 26px rgba(11, 25, 60, 0.22);
        display: flex; align-items: center; gap: 8px;
        animation: vtdSlide 0.2s ease-out;
      }
      .vtd-toast.success { background: #15803D; }
      .vtd-toast.danger  { background: #DC2626; }
      .vtd-toast.warn    { background: #EA580C; }
      @keyframes vtdSlide {
        from { opacity: 0; transform: translateX(16px); }
        to   { opacity: 1; transform: translateX(0); }
      }
    `;
    document.head.appendChild(style);
  }

  function ensureDom() {
    let backdrop = document.getElementById('vtd-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'vtd-backdrop';
      backdrop.className = 'vtd-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.innerHTML = `
        <div class="vtd-box" id="vtd-box">
          <div class="vtd-icon" id="vtd-icon">i</div>
          <h3 class="vtd-title" id="vtd-title">Notice</h3>
          <p class="vtd-msg" id="vtd-msg"></p>
          <div class="vtd-input-wrap" id="vtd-input-wrap">
            <label class="vtd-input-label" id="vtd-input-label" for="vtd-input"></label>
            <input id="vtd-input" class="vtd-input" autocomplete="off">
            <div class="vtd-error" id="vtd-error"></div>
          </div>
          <div class="vtd-actions" id="vtd-actions">
            <button type="button" class="vtd-btn-cancel" id="vtd-cancel">Cancel</button>
            <button type="button" class="vtd-btn-ok" id="vtd-ok">OK</button>
          </div>
        </div>
      `;
      document.body.appendChild(backdrop);
    }
    let toastWrap = document.getElementById('vtd-toast-wrap');
    if (!toastWrap) {
      toastWrap = document.createElement('div');
      toastWrap.id = 'vtd-toast-wrap';
      toastWrap.className = 'vtd-toast-wrap';
      document.body.appendChild(toastWrap);
    }
    return { backdrop, toastWrap };
  }

  function iconChar(variant) {
    if (variant === 'success') return '✓';
    if (variant === 'danger') return '!';
    if (variant === 'warn') return '⚠';
    return 'i';
  }

  function openDialog({
    mode = 'alert', // 'alert' | 'confirm' | 'prompt'
    title = 'Notice',
    message = '',
    variant = 'navy',
    confirmText = 'OK',
    cancelText = 'Cancel',
    placeholder = '',
    defaultValue = '',
    inputLabel = '',
    requiredPasscode = null
  }) {
    return new Promise((resolve) => {
      const { backdrop } = ensureDom();
      const box = document.getElementById('vtd-box');
      const iconEl = document.getElementById('vtd-icon');
      const titleEl = document.getElementById('vtd-title');
      const msgEl = document.getElementById('vtd-msg');
      const inputWrap = document.getElementById('vtd-input-wrap');
      const inputLabelEl = document.getElementById('vtd-input-label');
      const inputEl = document.getElementById('vtd-input');
      const errEl = document.getElementById('vtd-error');
      const actionsEl = document.getElementById('vtd-actions');
      const okBtn = document.getElementById('vtd-ok');
      const cancelBtn = document.getElementById('vtd-cancel');

      box.className = `vtd-box ${variant === 'navy' ? '' : variant}`;
      iconEl.className = `vtd-icon ${variant === 'navy' ? '' : variant}`;
      iconEl.textContent = iconChar(variant);
      titleEl.textContent = title;
      msgEl.innerHTML = String(message || '').replace(/\n/g, '<br>');
      okBtn.textContent = confirmText;
      okBtn.className = `vtd-btn-ok ${variant === 'navy' ? '' : variant}`;
      cancelBtn.textContent = cancelText;
      errEl.classList.remove('show');
      errEl.textContent = '';

      if (mode === 'alert') {
        actionsEl.classList.add('single');
        cancelBtn.style.display = 'none';
      } else {
        actionsEl.classList.remove('single');
        cancelBtn.style.display = '';
      }

      if (mode === 'prompt' || requiredPasscode) {
        inputWrap.classList.add('show');
        inputLabelEl.textContent = inputLabel || (requiredPasscode ? 'Enter Passcode to Confirm' : '');
        inputEl.type = requiredPasscode ? 'password' : 'text';
        inputEl.inputMode = requiredPasscode ? 'numeric' : 'text';
        inputEl.maxLength = requiredPasscode ? 8 : 200;
        inputEl.placeholder = placeholder || (requiredPasscode ? '••••' : '');
        inputEl.value = requiredPasscode ? '' : defaultValue;
        inputEl.className = `vtd-input ${requiredPasscode ? 'pin' : ''}`;
      } else {
        inputWrap.classList.remove('show');
      }

      backdrop.classList.add('open');
      if (mode === 'prompt' || requiredPasscode) setTimeout(() => inputEl.focus(), 60);
      else setTimeout(() => okBtn.focus(), 40);

      const finish = (val) => {
        backdrop.classList.remove('open');
        okBtn.onclick = null;
        cancelBtn.onclick = null;
        backdrop.onclick = null;
        inputEl.onkeydown = null;
        document.removeEventListener('keydown', onKey);
        resolve(val);
      };

      const onConfirm = () => {
        if (requiredPasscode && inputEl.value.trim() !== String(requiredPasscode)) {
          errEl.textContent = 'Incorrect passcode. Please try again.';
          errEl.classList.add('show');
          inputEl.value = '';
          inputEl.focus();
          return;
        }
        if (mode === 'prompt') finish(inputEl.value);
        else finish(true);
      };

      const onKey = (e) => {
        if (e.key === 'Escape') finish(mode === 'prompt' ? null : false);
        else if (e.key === 'Enter' && document.activeElement !== cancelBtn) {
          e.preventDefault();
          onConfirm();
        }
      };

      okBtn.onclick = onConfirm;
      cancelBtn.onclick = () => finish(mode === 'prompt' ? null : false);
      backdrop.onclick = (e) => { if (e.target === backdrop) finish(mode === 'prompt' ? null : false); };
      document.addEventListener('keydown', onKey);
    });
  }

  window.vtAlert = (message, opts = {}) =>
    openDialog({ mode: 'alert', message, title: opts.title || 'Notice', variant: opts.variant || 'navy', confirmText: opts.confirmText || 'OK' });

  window.vtConfirm = (opts = {}) =>
    openDialog({ mode: 'confirm', confirmText: 'Confirm', ...opts });

  window.vtPrompt = (opts = {}) =>
    openDialog({ mode: 'prompt', confirmText: 'Save', ...opts });

  window.vtToast = (message, variant = 'navy', ms = 2800) => {
    const { toastWrap } = ensureDom();
    const t = document.createElement('div');
    t.className = `vtd-toast ${variant === 'navy' ? '' : variant}`;
    t.innerHTML = `<span>${iconChar(variant)}</span><span>${message}</span>`;
    toastWrap.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.2s ease'; setTimeout(() => t.remove(), 220); }, ms);
  };

  // Automatically upgrade every stock window.alert() across the entire app
  const nativeAlert = window.alert.bind(window);
  window.alert = function (msg) {
    try {
      const s = String(msg || '');
      let variant = 'navy';
      let title = 'Notice';
      if (/incorrect|error|fail|cannot|invalid|denied|missing|required|mandatory/i.test(s)) {
        variant = 'warn';
        title = 'Action Needed';
      } else if (/success|saved|updated|synced|completed|paid/i.test(s)) {
        variant = 'success';
        title = 'Success';
      }
      window.vtAlert(s, { title, variant });
    } catch {
      nativeAlert(msg);
    }
  };
})();