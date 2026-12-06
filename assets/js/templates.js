(function () {
  'use strict';

  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const esc = (value) => String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

  const templates = {
    tpl1: {
      title: 'Шаблон 01 — тёмный сервисный лендинг',
      document: `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box;border-radius:0}body{margin:0;background:#111;color:#f5f5f5;font-family:Arial,sans-serif}header{display:flex;justify-content:space-between;gap:20px;padding:22px 34px;border-bottom:1px solid #ffb703;color:#ffb703;font:700 12px monospace;text-transform:uppercase}main{display:grid;grid-template-columns:1.05fr .95fr;min-height:calc(100vh - 66px)}.copy{padding:44px;border-right:1px solid #ffb703;display:flex;flex-direction:column;justify-content:center}.tag{width:max-content;border:1px solid #ffb703;color:#ffb703;padding:6px 9px;font:700 11px monospace;text-transform:uppercase}h1{margin:24px 0 18px;font-size:86px;line-height:.88;letter-spacing:-.07em;text-transform:uppercase}h1 span{color:#ffb703}p{max-width:560px;color:#d7d7d7;font-size:18px;line-height:1.35}.cta{display:inline-block;width:max-content;margin-top:14px;background:#ffb703;color:#111;padding:16px 22px;text-decoration:none;font:900 12px monospace;text-transform:uppercase}.stack{display:grid;grid-template-columns:1fr 1fr;align-content:center;gap:14px;padding:34px}.card{border:1px solid #f5f5f5;padding:20px;min-height:150px}.card small{color:#ffb703;font:11px monospace;text-transform:uppercase}.card b{display:block;margin:15px 0 10px;font-size:24px;text-transform:uppercase}.card span{font:22px monospace}@media(max-width:760px){main{grid-template-columns:1fr}.copy{padding:32px 22px;border-right:0;border-bottom:1px solid #ffb703}.stack{padding:22px}h1{font-size:54px}}</style></head><body><header><span>Логотип</span><span>Ремонт · Срок · Цена</span></header><main><section class="copy"><span class="tag">Срочно / сегодня</span><h1>Ремонт без <span>угадайки</span></h1><p>Понятная диагностика, фиксированная смета до начала работ и письменная гарантия после запуска.</p><a class="cta" href="https://t.me/RaysDevelopment">Получить расчёт →</a></section><aside class="stack"><div class="card"><small>01 / Диагностика</small><b>Покажем, что сломано</b><span>0 ₽ при ремонте</span></div><div class="card"><small>02 / Смета</small><b>Цена до старта</b><span>письменно</span></div><div class="card"><small>03 / Срок</small><b>Быстрый ремонт</b><span>от 30 минут</span></div><div class="card"><small>04 / Гарантия</small><b>Фиксируем срок</b><span>до 90 дней</span></div></aside></main></body></html>`,
    },
    tpl2: {
      title: 'Шаблон 02 — светлый открытый прайс',
      document: `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box;border-radius:0}body{margin:0;background:#f4f4f4;color:#000;font-family:Arial,sans-serif}header{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:20px 34px;border-bottom:3px solid #000;font:800 12px monospace;text-transform:uppercase}main{padding:38px 34px}.topline{display:grid;grid-template-columns:1fr 300px;align-items:end;gap:34px;border-bottom:3px solid #000;padding-bottom:24px}h1{margin:0;font-size:82px;line-height:.9;letter-spacing:-.065em;text-transform:uppercase}.note{font-size:14px;line-height:1.45}.table{width:100%;border-collapse:collapse;margin-top:24px;background:#fff}th,td{padding:17px 15px;border-bottom:1px solid #000;text-align:left}th{background:#000;color:#fff;font:700 11px monospace;text-transform:uppercase}.price{font:800 16px monospace;white-space:nowrap}.cta{display:inline-block;margin-top:22px;background:#000;color:#fff;padding:16px 22px;text-decoration:none;font:900 12px monospace;text-transform:uppercase}@media(max-width:760px){.topline{grid-template-columns:1fr}h1{font-size:50px}.table{font-size:13px}}</style></head><body><header><span>Логотип</span><span>Прайс · График · Контакты</span></header><main><div class="topline"><h1>Цены без звёздочек</h1><p class="note">Открытый прайс, понятные сроки и один следующий шаг: запросить точный расчёт по вашим параметрам.</p></div><table class="table"><tr><th>Услуга</th><th>Что входит</th><th>Срок</th><th>Цена</th></tr><tr><td>Позиция 01</td><td>Базовый комплекс</td><td>1 день</td><td class="price">от 2 500 ₽</td></tr><tr><td>Позиция 02</td><td>Популярное решение</td><td>2 дня</td><td class="price">от 5 000 ₽</td></tr><tr><td>Позиция 03</td><td>Расширенный пакет</td><td>3–5 дней</td><td class="price">от 9 000 ₽</td></tr><tr><td>Позиция 04</td><td>Индивидуальная задача</td><td>по смете</td><td class="price">по смете</td></tr></table><a class="cta" href="https://t.me/RaysDevelopment">Запросить расчёт →</a></main></body></html>`,
    },
    tpl3: {
      title: 'Шаблон 03 — журнальный стиль',
      document: `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box;border-radius:0}body{margin:0;background:#f7efe3;color:#173f2c;font-family:Georgia,serif}header{display:flex;justify-content:space-between;padding:24px 34px;border-bottom:1px solid #173f2c;text-transform:uppercase;font:700 11px monospace}main{padding:40px 34px}.issue{font:700 11px monospace;letter-spacing:.12em;text-transform:uppercase}h1{max-width:1050px;margin:24px 0;font-size:86px;line-height:.9;letter-spacing:-.055em;font-weight:400}.rule{height:1px;background:#173f2c;margin:26px 0}.columns{columns:2;column-gap:44px}.columns p{break-inside:avoid;font-size:17px;line-height:1.58;margin:0 0 18px}.facts{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid #173f2c;margin:28px 0}.fact{padding:18px;border-right:1px solid #173f2c}.fact:last-child{border-right:0}.fact b{display:block;font-size:30px;margin-bottom:6px}.cta{display:inline-block;background:#173f2c;color:#f7efe3;padding:15px 22px;text-decoration:none;font:800 12px monospace;text-transform:uppercase}@media(max-width:760px){h1{font-size:48px}.columns{columns:1}.facts{grid-template-columns:1fr}.fact{border-right:0;border-bottom:1px solid #173f2c}}</style></head><body><header><span>Логотип</span><span>Люди · Пространство · Подход</span></header><main><div class="issue">Независимый сервис · Философия · Практика</div><h1>Место, куда возвращаются без скидочных листовок</h1><div class="rule"></div><div class="columns"><p>Крупная типографика и спокойный темп вместо крика. Читатель сначала понимает атмосферу, потом — состав услуги и только затем — кнопку записи.</p><p>Подходит студиям, салонам, пространствам и экспертам, где выбор начинается с доверия, а не с агрессивного оффера.</p></div><div class="facts"><div class="fact"><b>01</b>Философия</div><div class="fact"><b>02</b>Команда</div><div class="fact"><b>03</b>Запись</div></div><a class="cta" href="https://t.me/RaysDevelopment">Обсудить проект →</a></main></body></html>`,
    },
    tpl4: {
      title: 'Шаблон 04 — тёплая кофейня и пекарня',
      document: `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box;border-radius:0}body{margin:0;background:#c96f4a;color:#fff4e8;font-family:Georgia,serif}header{display:flex;justify-content:space-between;gap:18px;padding:20px 32px;border-bottom:1px solid #fff4e8;text-transform:uppercase;font:700 12px monospace}main{min-height:calc(100vh - 64px);display:grid;grid-template-columns:.9fr 1.1fr}.hero{padding:42px 32px;display:flex;flex-direction:column;justify-content:center;border-right:1px solid #fff4e8}.eyebrow{font:700 11px monospace;letter-spacing:.1em;text-transform:uppercase}h1{font-size:72px;line-height:.92;letter-spacing:-.055em;margin:20px 0}p{font-size:17px;line-height:1.4;max-width:470px;color:#ffe1cf}.menu{padding:32px;display:grid;grid-template-rows:auto 1fr auto;gap:16px}.menu-card{background:#fff4e8;color:#3a2116;padding:18px}.menu-card h2{margin:0 0 12px;font:800 13px monospace;text-transform:uppercase;letter-spacing:.08em}.items{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.item{border:1px solid #3a2116;padding:12px}.item b{display:block;font-size:17px}.item span{display:block;margin-top:10px;font:18px monospace}.cta{display:inline-block;width:max-content;margin-top:12px;background:#3a2116;color:#fff4e8;padding:15px 20px;text-decoration:none;font:800 12px monospace;text-transform:uppercase}@media(max-width:760px){main{grid-template-columns:1fr}.hero{padding:32px 22px;border-right:0;border-bottom:1px solid #fff4e8}.menu{padding:22px}h1{font-size:48px}.items{grid-template-columns:1fr}}</style></head><body><header><span>Кофе / кухня</span><span>Меню · Адрес · Заказ</span></header><main><section class="hero"><div class="eyebrow">Каждое утро / до 12:00</div><h1>Свежее, пока город просыпается</h1><p>Кофе, выпечка и короткое меню, которое одинаково хорошо работает на сайте и на вывеске у двери.</p><a class="cta" href="https://t.me/RaysDevelopment">Забронировать столик →</a></section><aside class="menu"><div class="menu-card"><h2>Популярное сегодня</h2><div class="items"><div class="item"><b>Круассан с миндалём</b><span>180 ₽</span></div><div class="item"><b>Фильтр</b><span>160 ₽</span></div><div class="item"><b>Завтрак с лососем</b><span>390 ₽</span></div><div class="item"><b>Сырники</b><span>280 ₽</span></div></div></div><div class="menu-card"><h2>Для тех, кто с собой</h2><p style="color:#3a2116;margin:0">Соберём страницу с меню, адресом, графиком и кнопкой заказа в мессенджер.</p></div></aside></main></body></html>`,
    },
    tpl5: {
      title: 'Шаблон 05 — клиника и здоровье',
      document: `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box;border-radius:0}body{margin:0;background:#e7fffa;color:#073b3a;font-family:Arial,sans-serif}header{display:flex;justify-content:space-between;gap:18px;padding:20px 34px;border-bottom:2px solid #0f766e;color:#0f766e;font:800 12px monospace;text-transform:uppercase}main{display:grid;grid-template-columns:.9fr 1.1fr;min-height:calc(100vh - 64px)}.copy{padding:44px 34px;display:flex;flex-direction:column;justify-content:center}.tag{width:max-content;background:#0f766e;color:#e7fffa;padding:6px 9px;font:700 11px monospace;text-transform:uppercase}h1{font-size:66px;line-height:.98;letter-spacing:-.055em;margin:22px 0}p{font-size:17px;line-height:1.4;color:#24504f;max-width:520px}.cta{display:inline-block;width:max-content;margin-top:12px;background:#073b3a;color:#e7fffa;padding:15px 22px;text-decoration:none;font:900 12px monospace;text-transform:uppercase}.panel{padding:32px;display:grid;align-content:center;gap:12px;background:#ffffff;border-left:1px solid #0f766e}.service{display:grid;grid-template-columns:auto 1fr auto;gap:14px;align-items:center;border:1px solid #0f766e;padding:15px}.service b{font-size:18px}.service span{font:16px monospace}.service small{font:10px monospace;color:#0f766e;text-transform:uppercase}@media(max-width:760px){main{grid-template-columns:1fr}.copy{padding:32px 22px}.panel{border-left:0;border-top:1px solid #0f766e;padding:22px}h1{font-size:44px}}</style></head><body><header><span>Медицина / здоровье</span><span>Врачи · Услуги · Запись</span></header><main><section class="copy"><span class="tag">Запись онлайн</span><h1>Здоровье без тревоги</h1><p>Понятная структура для клиники: врачи, услуги, стоимость и быстрый переход к записи без давления и мелкого шрифта.</p><a class="cta" href="https://t.me/RaysDevelopment">Записаться на консультацию →</a></section><aside class="panel"><div class="service"><small>01</small><b>Первичная консультация</b><span>60 мин</span></div><div class="service"><small>02</small><b>Диагностика</b><span>1 день</span></div><div class="service"><small>03</small><b>Программа лечения</b><span>по плану</span></div><div class="service"><small>04</small><b>Повторный приём</b><span>30 мин</span></div></aside></main></body></html>`,
    },
    tpl6: {
      title: 'Шаблон 06 — графит и жёлтый барбершоп',
      document: `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box;border-radius:0}body{margin:0;background:#101827;color:#fff;font-family:Arial Black,Arial,sans-serif}header{display:flex;justify-content:space-between;gap:18px;padding:20px 32px;border-bottom:1px solid #ffd500;color:#ffd500;font:800 11px monospace;text-transform:uppercase}main{display:grid;grid-template-columns:90px 1fr 390px;min-height:calc(100vh - 62px)}.bar{background:#ffd500;color:#101827;display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;transform:rotate(180deg);font:900 18px monospace;letter-spacing:.18em;text-transform:uppercase}.copy{display:flex;flex-direction:column;justify-content:center;padding:38px}.tag{width:max-content;border:2px solid #ffd500;color:#ffd500;padding:7px 10px;font:800 11px monospace;text-transform:uppercase}h1{margin:24px 0;font-size:98px;line-height:.84;letter-spacing:-.075em;text-transform:uppercase}h1 span{color:#ffd500}p{max-width:480px;color:#d4d8e5;font:16px/1.4 Arial,sans-serif}.panel{background:#fff;color:#101827;padding:30px;display:grid;align-content:center;gap:12px}.item{border:2px solid #101827;padding:14px}.item b{display:block;text-transform:uppercase;font-size:18px}.item span{display:block;margin-top:8px;font:20px monospace}.cta{display:block;text-align:center;background:#101827;color:#ffd500;padding:16px;text-decoration:none;font:900 12px monospace;text-transform:uppercase}@media(max-width:800px){main{grid-template-columns:1fr}.bar{display:none}.copy{padding:32px 22px}.panel{border-top:1px solid #ffd500}h1{font-size:58px}}</style></head><body><header><span>Барбершоп</span><span>Мастера · Цены · Время</span></header><main><div class="bar">Fresh Cut / Walk In</div><section class="copy"><span class="tag">Сегодня / без ожидания</span><h1>Чисто.<br />Точно.<br /><span>Сразу.</span></h1><p>Для тех, кто выбирает мастера по работе, а не по речам. Каталог мастеров, открытые цены и прямая запись.</p></section><aside class="panel"><div class="item"><b>Мужская стрижка</b><span>2 200 ₽</span></div><div class="item"><b>Fade + борода</b><span>3 400 ₽</span></div><div class="item"><b>Детская стрижка</b><span>1 500 ₽</span></div><a class="cta" href="https://t.me/RaysDevelopment">Выбрать мастера →</a></aside></main></body></html>`,
    },
    tpl7: {
      title: 'Шаблон 07 — фитнес и энергия',
      document: `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box;border-radius:0}body{margin:0;background:#ff5a1f;color:#111;font-family:Arial Black,Arial,sans-serif}header{display:flex;justify-content:space-between;gap:18px;padding:20px 32px;border-bottom:3px solid #111;text-transform:uppercase;font:800 11px monospace}main{min-height:calc(100vh - 62px);display:grid;grid-template-columns:1.15fr .85fr}.copy{padding:44px 32px;display:flex;flex-direction:column;justify-content:center}.tag{width:max-content;background:#111;color:#ff5a1f;padding:7px 10px;font:800 11px monospace;text-transform:uppercase}h1{margin:22px 0;font-size:108px;line-height:.82;letter-spacing:-.085em;text-transform:uppercase}p{max-width:520px;font:18px/1.35 Arial,sans-serif}.panel{background:#111;color:#fff;padding:32px;display:flex;flex-direction:column;justify-content:center}.metric{border-bottom:1px solid #ff5a1f;padding:17px 0}.metric b{display:block;color:#ff5a1f;font-size:38px}.metric span{font:12px monospace;text-transform:uppercase;color:#ffd8c7}.cta{display:inline-block;width:max-content;margin-top:22px;background:#ff5a1f;color:#111;padding:16px 22px;text-decoration:none;font:900 12px monospace;text-transform:uppercase}@media(max-width:800px){main{grid-template-columns:1fr}.copy{padding:32px 22px}.panel{border-top:3px solid #111}h1{font-size:62px}}</style></head><body><header><span>Фитнес / результат</span><span>Пробное · Абонемент</span></header><main><section class="copy"><span class="tag">Старт сегодня</span><h1>Меньше слов.<br />Больше формы.</h1><p>Одна цель на первом экране: привести человека на пробную тренировку и сразу показать формат занятий.</p><a class="cta" href="https://t.me/RaysDevelopment">Записаться на пробное →</a></section><aside class="panel"><div class="metric"><b>60 мин</b><span>силовая / группа</span></div><div class="metric"><b>3 раза</b><span>в неделю по плану</span></div><div class="metric"><b>1 trainer</b><span>сопровождение в зале</span></div></aside></main></body></html>`,
    },
    tpl8: {
      title: 'Шаблон 08 — продуктовый SaaS',
      document: `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box;border-radius:0}body{margin:0;background:#eef4ff;color:#123c8c;font-family:Arial,sans-serif}header{display:flex;justify-content:space-between;gap:18px;padding:19px 32px;border-bottom:1px solid #123c8c;font:800 11px monospace;text-transform:uppercase}main{display:grid;grid-template-columns:.85fr 1.15fr;min-height:calc(100vh - 60px)}.copy{padding:42px 32px;display:flex;flex-direction:column;justify-content:center}.tag{width:max-content;border:1px solid #1d4ed8;color:#1d4ed8;padding:6px 9px;font:800 11px monospace;text-transform:uppercase}h1{font-size:68px;line-height:.94;letter-spacing:-.06em;margin:22px 0}p{font-size:17px;line-height:1.4;max-width:500px;color:#2d4f7c}.cta{display:inline-block;width:max-content;margin-top:12px;background:#1d4ed8;color:#fff;padding:15px 22px;text-decoration:none;font:900 12px monospace;text-transform:uppercase}.dash{padding:30px;display:grid;grid-template-columns:1fr 1fr;align-content:center;gap:12px;background:#fff;border-left:1px solid #123c8c}.card{border:1px solid #123c8c;padding:16px}.card small{font:10px monospace;text-transform:uppercase;color:#1d4ed8}.card b{display:block;font-size:30px;margin-top:10px}.bars{grid-column:1/-1;height:150px;border:1px solid #123c8c;display:flex;align-items:end;gap:12px;padding:16px}.bars i{display:block;background:#1d4ed8;width:18%}.b1{height:38%}.b2{height:64%}.b3{height:52%}.b4{height:84%}.b5{height:72%}@media(max-width:800px){main{grid-template-columns:1fr}.copy{padding:32px 22px}.dash{border-left:0;border-top:1px solid #123c8c;padding:22px}h1{font-size:46px}}</style></head><body><header><span>Аналитика / SaaS</span><span>Возможности · Тарифы · Демо</span></header><main><section class="copy"><span class="tag">Демо за 15 минут</span><h1>Данные в один экран</h1><p>Продуктовая страница для сервиса: ценность, ключевые сценарии, тарифы и форма запроса демо через Telegram.</p><a class="cta" href="https://t.me/RaysDevelopment">Запросить демо →</a></section><aside class="dash"><div class="card"><small>Заявки</small><b>+128%</b></div><div class="card"><small>Цикл сделки</small><b>−31%</b></div><div class="bars"><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i><i class="b5"></i></div><div class="card"><small>Стартовый тариф</small><b>от 4 900 ₽</b></div><div class="card"><small>Интеграции</small><b>CRM · API</b></div></aside></main></body></html>`,
    },
  };

  const modal = qs('#templateModal');
  const frame = qs('#templateFrame');
  const modalTitle = qs('#templateModalTitle');

  if (modal && frame) {
    const openModal = (key) => {
      const template = templates[key];
      if (!template) return;
      frame.srcdoc = template.document;
      if (modalTitle) modalTitle.textContent = template.title;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      qs('[data-close-modal]', modal)?.focus();
    };

    const closeModal = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      frame.removeAttribute('srcdoc');
    };

    qsa('[data-open-template]').forEach((button) => {
      button.addEventListener('click', () => openModal(button.dataset.openTemplate));
    });
    qsa('[data-close-modal]').forEach((button) => button.addEventListener('click', closeModal));
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
    qsa('[data-preview-width]').forEach((button) => {
      button.addEventListener('click', () => {
        const isMobile = button.dataset.previewWidth === 'mobile';
        frame.style.width = isMobile ? '390px' : '100%';
        frame.style.margin = isMobile ? '0 auto' : '0';
      });
    });
  }

  // Local first-screen builder with custom colors (no server, no form submission)
  const builderFrame = qs('#builderFrame');
  if (!builderFrame) return;

  const niche = qs('#builderNiche');
  const slogan = qs('#builderSlogan');
  const bgInput = qs('#builderBg');
  const inkInput = qs('#builderInk');
  const accentInput = qs('#builderAccent');
  const layout = qs('#builderLayout');
  const showOffers = qs('#builderOffers');
  const showCta = qs('#builderCta');
  const builderLink = qs('#builderTelegramLink');
  const paletteButtons = qsa('[data-palette]');

  const renderBuilder = () => {
    const title = esc(niche?.value.trim() || 'Ваша компания');
    const text = esc(slogan?.value.trim() || 'Краткое описание предложения и главная выгода для клиента.');
    const bg = bgInput?.value || '#ffffff';
    const ink = inkInput?.value || '#000000';
    const accent = accentInput?.value || '#000000';
    const mode = layout?.value || 'left';
    const centered = mode === 'center';
    const split = mode === 'split';

    const offerItems = '<div><b>01</b><span>Услуга и срок</span><strong>от 5 000 ₽</strong></div><div><b>02</b><span>Прайс и состав</span><strong>от 8 000 ₽</strong></div><div><b>03</b><span>Комплекс под ключ</span><strong>от 12 000 ₽</strong></div>';
    const offerHtml = showOffers?.checked ? `<div class="offers">${offerItems}</div>` : '';
    const ctaHtml = showCta?.checked ? '<a class="cta" href="https://t.me/RaysDevelopment">Получить расчёт →</a>' : '';
    const mainClass = split ? 'split' : centered ? 'center' : 'left';

    builderFrame.srcdoc = `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box;border-radius:0}body{margin:0;background:${bg};color:${ink};font-family:Arial,sans-serif}header{display:flex;justify-content:space-between;gap:16px;padding:18px 24px;border-bottom:1px solid ${ink};font:800 11px monospace;text-transform:uppercase}main{min-height:calc(100vh - 57px);padding:34px 24px 26px;display:flex;flex-direction:column;${centered ? 'align-items:center;text-align:center;justify-content:center;' : 'justify-content:center;'}}main.split{display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:26px}.tag{width:max-content;border:1px solid ${accent};color:${accent};padding:6px 9px;font:800 10px monospace;text-transform:uppercase}h1{max-width:760px;margin:22px 0 16px;font-size:62px;line-height:.92;letter-spacing:-.06em;text-transform:uppercase}p{max-width:600px;margin:0 0 24px;font-size:17px;line-height:1.35;opacity:.72}.cta{display:inline-block;background:${accent};color:${bg};border:1px solid ${accent};padding:14px 20px;text-decoration:none;font:900 11px monospace;text-transform:uppercase}.offers{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;margin-top:28px}.split .offers{grid-template-columns:1fr;margin-top:0}.offers div{border:1px solid ${ink};padding:14px}.offers b,.offers strong{font-family:monospace}.offers strong{color:${accent}}.offers span{display:block;margin:8px 0;opacity:.72;font-size:12px}@media(max-width:760px){main.split{display:flex}h1{font-size:42px}.offers,.split .offers{grid-template-columns:1fr}}</style></head><body><header><span>${title}</span><span>О нас · Услуги · Контакты</span></header><main class="${mainClass}">${split ? `<section><span class="tag">Первый экран</span><h1>${title}</h1><p>${text}</p>${ctaHtml}</section><section>${offerHtml}</section>` : `<span class="tag">Первый экран</span><h1>${title}</h1><p>${text}</p>${ctaHtml}${offerHtml}`}</main></body></html>`;

    if (builderLink) {
      const summary = [
        'Привет! Собрал пример первого экрана на сайте RaysDev.',
        `Ниша: ${niche?.value.trim() || 'Ваша компания'}`,
        `Оффер: ${slogan?.value.trim() || 'Короткое описание предложения'}`,
        `Цвета: фон ${bg}, текст ${ink}, акцент ${accent}`,
        `Раскладка: ${mode}`,
        `Блоки: ${showOffers?.checked ? 'услуги и цены' : 'без цен'}; CTA: ${showCta?.checked ? 'да' : 'нет'}`,
      ].join('\n');
      builderLink.href = `https://t.me/RaysDevelopment?text=${encodeURIComponent(summary)}`;
    }
  };

  paletteButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const [bg, ink, accent] = (button.dataset.palette || '').split(',');
      if (bgInput && bg) bgInput.value = bg;
      if (inkInput && ink) inkInput.value = ink;
      if (accentInput && accent) accentInput.value = accent;
      renderBuilder();
    });
  });

  [niche, slogan, bgInput, inkInput, accentInput, layout, showOffers, showCta].forEach((control) => {
    if (!control) return;
    control.addEventListener('input', renderBuilder);
    control.addEventListener('change', renderBuilder);
  });
  renderBuilder();
})();
