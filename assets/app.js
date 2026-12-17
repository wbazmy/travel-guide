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
        document.dispatchEvent(new CustomEvent('checklist:updated'));
      });
    });
  });

  // Aggregate progress bar for multi-group checklists (checklist.html)
  const progressRoot = document.querySelector('[data-checklist-progress]');
  if (progressRoot) {
    const countEl = progressRoot.querySelector('[data-progress-count]');
    const fillEl = progressRoot.querySelector('[data-progress-fill]');
    const resetBtn = progressRoot.querySelector('[data-progress-reset]');
    const scope = progressRoot.dataset.checklistProgress;
    const boxes = Array.from(document.querySelectorAll(`.checklist[data-checklist^="${scope}"] input[type="checkbox"]`));

    function updateProgress() {
      const total = boxes.length;
      const done = boxes.filter((b) => b.checked).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      if (countEl) countEl.textContent = `${done} / ${total} (${pct}%)`;
      if (fillEl) fillEl.style.inlineSize = `${pct}%`;
    }

    document.addEventListener('checklist:updated', updateProgress);
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        boxes.forEach((box) => {
          if (box.checked) {
            box.checked = false;
            box.dispatchEvent(new Event('change'));
          }
        });
      });
    }
    updateProgress();
  }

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

  // Homepage 4-Day Interactive Tabs (index.html)
  const dayTabGroup = document.querySelector('[data-day-tabs]');
  if (dayTabGroup) {
    const tabs = Array.from(dayTabGroup.querySelectorAll('.day-tab[data-day]'));
    const panels = Array.from(document.querySelectorAll('.day-panel[data-day-panel]'));

    function activateDay(dayId) {
      tabs.forEach((tab) => {
        const active = tab.dataset.day === dayId;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.dayPanel !== dayId;
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => activateDay(tab.dataset.day));
    });

    const initialDay = new URLSearchParams(window.location.search).get('day');
    if (initialDay && tabs.some((t) => t.dataset.day === initialDay)) {
      const targetTab = tabs.find((t) => t.dataset.day === initialDay);
      setTimeout(() => targetTab.click(), 80);
    }
  }

  // Food & Cafe Guide Filter Pills (food.html)
  const foodFilterRoot = document.querySelector('[data-food-filters]');
  if (foodFilterRoot) {
    const pills = Array.from(foodFilterRoot.querySelectorAll('.map-pill[data-food-filter]'));
    const cards = Array.from(document.querySelectorAll('.food-card[data-food-tags]'));
    const countEl = foodFilterRoot.querySelector('[data-food-count]');

    function applyFoodFilter(filter) {
      let visible = 0;
      pills.forEach((pill) => {
        const on = pill.dataset.foodFilter === filter;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      cards.forEach((card) => {
        const tags = (card.dataset.foodTags || '').split(/\s+/);
        const show = filter === 'all' || tags.includes(filter);
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (countEl) countEl.textContent = `当前显示 ${visible} / ${cards.length} 家`;
    }

    pills.forEach((pill) => {
      pill.addEventListener('click', () => applyFoodFilter(pill.dataset.foodFilter));
    });
    applyFoodFilter('all');
  }

  // Day 1 Hongdae -> Yeonnam Interactive Route Map (index.html)
  const d1Map = document.querySelector('[data-d1-map]');
  if (d1Map) {
    const segs = Array.from(d1Map.querySelectorAll('.d1-seg[data-phase]'));
    const pins = Array.from(d1Map.querySelectorAll('.d1-pin[data-stop]'));
    const filterPills = Array.from(d1Map.querySelectorAll('.map-pill[data-filter]'));
    const titleEl = d1Map.querySelector('[data-d1-title]');
    const metaEl = d1Map.querySelector('[data-d1-meta]');
    const ctaEl = d1Map.querySelector('[data-d1-cta]');

    function applyFilter(phase) {
      filterPills.forEach((pill) => {
        const active = pill.dataset.filter === phase;
        pill.classList.toggle('is-active', active);
        pill.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      segs.forEach((seg) => {
        seg.classList.toggle('is-dim', phase !== 'all' && seg.dataset.phase !== phase);
      });
      pins.forEach((pin) => {
        pin.classList.toggle('is-dim', phase !== 'all' && pin.dataset.phase !== phase);
      });
    }

    function selectStop(pin) {
      pins.forEach((p) => {
        const sel = p === pin;
        p.classList.toggle('is-selected', sel);
        p.setAttribute('aria-pressed', sel ? 'true' : 'false');
      });
      if (titleEl && metaEl && ctaEl) {
        titleEl.textContent = pin.dataset.title || '';
        metaEl.textContent = pin.dataset.meta || '';
        ctaEl.setAttribute('href', '#' + pin.dataset.stop);
      }
    }

    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => applyFilter(pill.dataset.filter));
    });

    pins.forEach((pin) => {
      pin.addEventListener('click', () => {
        applyFilter('all');
        selectStop(pin);
      });
      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          applyFilter('all');
          selectStop(pin);
        }
      });
    });
  }
})();
