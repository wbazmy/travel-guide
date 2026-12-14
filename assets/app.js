/* Shared client utilities: Invoker Commands copy buttons + localStorage checklists */
(() => {
  const timers = new WeakMap();
  let lastMessage = '';

  function legacyCopy(text) {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement('textarea'), { value: text });
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
    document.body.append(field);
    field.select();
    try {
      return document.execCommand('copy');
    } finally {
      field.remove();
      previousFocus?.focus?.({ preventScroll: true });
    }
  }

  function report(button, ok) {
    const status = button.nextElementSibling;
    clearTimeout(timers.get(button));
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');

    let message = ok ? '已复制 ✓' : '复制失败';
    if (message === lastMessage) message += '\u00A0';
    lastMessage = message;

    if (status) status.textContent = '';
    void button.offsetWidth;
    button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    if (status) requestAnimationFrame(() => { status.textContent = message; });

    timers.set(button, setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      if (status) status.textContent = '';
    }, 1800));
  }

  async function copy(button, target) {
    const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
    if (!text) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else if (!legacyCopy(text)) {
        throw new Error('Copy failed');
      }
      report(button, true);
    } catch {
      try {
        if (!legacyCopy(text)) throw new Error('Copy failed');
        report(button, true);
      } catch {
        report(button, false);
      }
    }
  }

  // Register Invoker Commands natively or fall back to click (never both)
  if ('CommandEvent' in window) {
    document.addEventListener('command', (event) => {
      if (event.command === '--copy' && event.source && event.target) {
        copy(event.source, event.target);
      }
    }, true);
  } else {
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const button = event.target.closest('button[command="--copy"]');
      if (!button) return;
      const target = document.getElementById(button.getAttribute('commandfor'));
      if (target) copy(button, target);
    });
  }

  // LocalStorage-backed interactive checklists
  document.querySelectorAll('.checklist').forEach((list) => {
    const key = 'seoul-guide-' + list.dataset.checklist;
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(key) || '{}');
    } catch {
      saved = {};
    }
    list.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      const row = box.closest('.check-item');
      if (saved[box.id]) {
        box.checked = true;
        row?.classList.add('done');
      }
      box.addEventListener('change', () => {
        row?.classList.toggle('done', box.checked);
        saved[box.id] = box.checked;
        try {
          localStorage.setItem(key, JSON.stringify(saved));
        } catch {
          // Ignore storage quota / private mode errors
        }
      });
    });
  });

  // NYE Overview Interactive Map (nye.html)
  const mapCard = document.querySelector('[data-nye-map]');
  if (mapCard) {
    const pins = Array.from(mapCard.querySelectorAll('.map-pin[data-plan]'));
    const routes = Array.from(mapCard.querySelectorAll('.map-route[data-plan]'));
    const pills = Array.from(mapCard.querySelectorAll('.map-pill[data-plan]'));
    const titleEl = mapCard.querySelector('[data-inspector-title]');
    const metaEl = mapCard.querySelector('[data-inspector-meta]');
    const ctaEl = mapCard.querySelector('[data-inspector-cta]');

    function selectPlan(planId) {
      pins.forEach((el) => {
        const active = el.dataset.plan === planId;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      routes.forEach((el) => {
        el.classList.toggle('is-active', el.dataset.plan === planId);
      });
      pills.forEach((el) => {
        const active = el.dataset.plan === planId;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      const activePill = pills.find((el) => el.dataset.plan === planId);
      if (activePill && titleEl && metaEl && ctaEl) {
        titleEl.textContent = activePill.dataset.title || '';
        metaEl.textContent = activePill.dataset.meta || '';
        ctaEl.setAttribute('href', '#plan-' + planId);
      }
    }

    pins.forEach((pin) => {
      pin.addEventListener('click', () => selectPlan(pin.dataset.plan));
      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectPlan(pin.dataset.plan);
        }
      });
    });

    pills.forEach((pill) => {
      pill.addEventListener('click', () => selectPlan(pill.dataset.plan));
    });

    selectPlan('lotte');
  }
})();
