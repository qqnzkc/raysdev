(function () {
  'use strict';

  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  // Mobile navigation
  const toggle = qs('[data-nav-toggle]');
  const nav = qs('[data-site-nav]');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 940) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Current year
  qsa('[data-current-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  // Generic catalog filters: services and demo cases
  function initFilters({
    searchSelector,
    buttonSelector,
    itemSelector,
    groupSelector,
    emptySelector,
    countSelector,
    categoryAttr = 'cat',
  }) {
    const search = qs(searchSelector);
    const buttons = qsa(buttonSelector);
    const items = qsa(itemSelector);
    const groups = groupSelector ? qsa(groupSelector) : [];
    const empty = emptySelector ? qs(emptySelector) : null;
    const count = countSelector ? qs(countSelector) : null;
    if (!buttons.length || !items.length) return;

    let activeCategory = 'all';

    const apply = () => {
      const query = (search?.value || '').trim().toLowerCase();
      let visible = 0;

      items.forEach((item) => {
        const category = item.dataset[categoryAttr] || 'all';
        const matchesCategory = activeCategory === 'all' || category === activeCategory;
        const matchesQuery = !query || item.textContent.toLowerCase().includes(query);
        const shouldShow = matchesCategory && matchesQuery;
        item.classList.toggle('hidden', !shouldShow);
        if (shouldShow) visible += 1;
      });

      groups.forEach((group) => {
        const hasVisibleItem = qsa(itemSelector, group).some((item) => !item.classList.contains('hidden'));
        group.classList.toggle('hidden', !hasVisibleItem);
      });

      if (empty) empty.classList.toggle('visible', visible === 0);
      if (count) count.textContent = `${visible} / ${items.length}`;
    };

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        activeCategory = button.dataset.filter || 'all';
        buttons.forEach((other) => {
          const isActive = other === button;
          other.classList.toggle('active', isActive);
          other.setAttribute('aria-pressed', String(isActive));
        });
        apply();
      });
    });

    if (search) search.addEventListener('input', apply);
    apply();
  }

  initFilters({
    searchSelector: '#serviceSearch',
    buttonSelector: '[data-service-filter]',
    itemSelector: '[data-service-item]',
    groupSelector: '[data-service-group]',
    emptySelector: '#servicesEmpty',
    countSelector: '#serviceCount',
    categoryAttr: 'cat',
  });

  initFilters({
    searchSelector: '#caseSearch',
    buttonSelector: '[data-case-filter]',
    itemSelector: '[data-case-item]',
    groupSelector: null,
    emptySelector: '#casesEmpty',
    countSelector: '#caseCount',
    categoryAttr: 'type',
  });

  // FAQ accordion
  qsa('.faq-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      if (!item) return;
      const willOpen = !item.classList.contains('open');
      item.classList.toggle('open', willOpen);
      button.setAttribute('aria-expanded', String(willOpen));
      const icon = qs('.faq-icon', button);
      if (icon) icon.textContent = willOpen ? '−' : '+';
    });
  });

  // Estimate calculator (client-side; no data is collected)
  const serviceSelect = qs('#estimateService');
  const complexitySelect = qs('#estimateComplexity');
  const optionInputs = qsa('[data-estimate-option]');
  const resultTotal = qs('#estimateTotal');
  const resultMonthly = qs('#estimateMonthly');
  const resultLines = qs('#estimateLines');
  const resultLink = qs('#estimateTelegramLink');

  if (serviceSelect && resultTotal && resultLines && resultLink) {
    const formatRub = (value) => `${Math.round(value).toLocaleString('ru-RU')} ₽`;

    const calculate = () => {
      const selected = serviceSelect.selectedOptions[0];
      const base = Number(selected?.dataset.price || 0);
      const serviceTitle = selected?.textContent.trim() || 'Услуга';
      const complexity = Number(complexitySelect?.selectedOptions[0]?.dataset.multiplier || 1);
      let oneTime = base * complexity;
      let monthly = 0;
      const lines = [
        { label: serviceTitle, value: base },
      ];

      if (complexity !== 1) {
        lines.push({ label: 'Сложность / объём', value: oneTime - base });
      }

      optionInputs.forEach((input) => {
        if (!input.checked) return;
        const add = Number(input.dataset.price || 0);
        const perMonth = input.dataset.perMonth === 'true';
        if (perMonth) {
          monthly += add;
          lines.push({ label: `${input.value} (ежемесячно)`, value: add, monthly: true });
        } else {
          oneTime += add;
          lines.push({ label: input.value, value: add });
        }
      });

      resultTotal.textContent = `от ${formatRub(oneTime)}`;
      if (resultMonthly) {
        resultMonthly.textContent = monthly ? `+ ${formatRub(monthly)} / мес` : 'без ежемесячных платежей';
      }

      resultLines.innerHTML = lines
        .map((line) => `<li><span>${line.label}</span><strong>${line.monthly ? 'ежемесячно' : 'включено'}</strong></li>`)
        .join('');

      const message = [
        'Привет! Хочу обсудить проект.',
        `Услуга: ${serviceTitle}`,
        `Смета на сайте: от ${formatRub(oneTime)}${monthly ? ` + ${formatRub(monthly)}/мес` : ''}`,
      ].join('\n');
      resultLink.href = `https://t.me/RaysDevelopment?text=${encodeURIComponent(message)}`;
    };

    serviceSelect.addEventListener('change', calculate);
    if (complexitySelect) complexitySelect.addEventListener('change', calculate);
    optionInputs.forEach((input) => input.addEventListener('change', calculate));
    calculate();
  }

  // Brief copy button
  const brief = qs('#briefText');
  const copyBrief = qs('#copyBrief');
  const copyStatus = qs('#copyBriefStatus');
  if (brief && copyBrief) {
    copyBrief.addEventListener('click', async () => {
      const text = brief.textContent.trim();
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          copied = true;
        }
      } catch (_) {
        copied = false;
      }

      if (!copied) {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand('copy');
        } catch (_) {
          copied = false;
        }
        document.body.removeChild(helper);
      }

      if (copyStatus) {
        copyStatus.textContent = copied ? 'Бриф скопирован.' : 'Не удалось скопировать — выделите текст вручную.';
      }
    });
  }
})();
