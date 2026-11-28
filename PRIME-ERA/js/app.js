/* ПРАЙМ ЭРА — интерактивный каталог услуг, конструктор комплекса и слайдер */
(function () {
  'use strict';

  const WHATSAPP_PHONE = '79131017120';

  const CATEGORIES = [
    { id: 'popular', name: 'Популярное' },
    { id: 'wash', name: 'Мойка' },
    { id: 'clean', name: 'Химчистка и полировка' },
    { id: 'extra', name: 'Защита и доп. услуги' },
    { id: 'all', name: 'Все услуги' },
  ];

  const SERVICES = [
    // Флагманский комплекс
    {
      id: 'complex-full',
      cat: 'clean',
      popular: true,
      tag: 'Хит студии',
      name: 'Химчистка салона + полировка кузова',
      price: 20000,
      priceLabel: '20 000 – 25 000 ₽',
      img: 'assets/img/hero-duo.jpg',
      focus: '50% 55%',
      desc: 'Полная глубокая химчистка интерьера и восстановительная полировка кузова одним комплексом.',
    },
    // Мойка (6)
    {
      id: 'wash-new-era',
      cat: 'wash',
      popular: true,
      tag: 'Топ мойки',
      name: 'Новая эра',
      price: 4500,
      priceLabel: 'от 4 500 ₽',
      img: 'assets/img/porsche-green.jpg',
      focus: '50% 78%',
      desc: 'Детальная 3-фазная мойка кистями, кварцевание кузова, химчистка дисков (IronOFF), чистка динамиков, полная уборка салона и багажника, чернение резины.',
    },
    {
      id: 'wash-prime-std',
      cat: 'wash',
      popular: true,
      tag: 'Выбор клиентов',
      name: 'Прайм стандарт',
      price: 2200,
      priceLabel: 'от 2 200 ₽',
      img: 'assets/img/salon-merc-mat.jpg',
      focus: '50% 50%',
      desc: 'Мойка кузова в 3 фазы, стирка ковров, протирка стёкол с двух сторон, пылесос и влажная уборка салона, чернение резины, полироль пластика.',
    },
    {
      id: 'wash-prime-mini',
      cat: 'wash',
      popular: false,
      name: 'Прайм мини',
      price: 1200,
      priceLabel: 'от 1 200 ₽',
      img: 'assets/img/highlander-black.jpg',
      focus: '50% 82%',
      desc: 'Бережная мойка кузова в 3 фазы, сушка кузова турбосушкой, стирка ковров.',
    },
    {
      id: 'wash-complex',
      cat: 'wash',
      popular: false,
      name: 'Комплексная мойка',
      price: 1650,
      priceLabel: 'от 1 650 ₽',
      img: 'assets/img/bmw-front.jpg',
      focus: '50% 74%',
      desc: 'Двухфазная мойка кузова с сушкой и продувкой, стирка ковров, протирка стёкол, пылесос и влажная уборка салона.',
    },
    {
      id: 'wash-body-mats',
      cat: 'wash',
      popular: false,
      name: 'Кузов и коврики',
      price: 950,
      priceLabel: 'от 950 ₽',
      img: 'assets/img/salon-camry.jpg',
      focus: '50% 58%',
      desc: 'Двухфазная мойка кузова с сушкой и продувкой, стирка ковриков.',
    },
    {
      id: 'wash-rinse',
      cat: 'wash',
      popular: false,
      name: 'Ополаскивание',
      price: 600,
      priceLabel: 'от 600 ₽',
      img: 'assets/img/bay-work.jpg',
      focus: '50% 78%',
      desc: 'Однофазная мойка кузова и сгон воды со стёкол.',
    },

    // Химчистка и полировка (5)
    {
      id: 'clean-salon',
      cat: 'clean',
      popular: true,
      tag: 'Глубокая очистка',
      name: 'Химчистка салона',
      price: 10000,
      priceLabel: 'от 10 000 ₽',
      img: 'assets/img/salon-range.jpg',
      focus: '50% 55%',
      desc: 'Удаляем пятна, пыль и неприятные запахи профессиональной химией. Бережно к коже, алькантаре и текстилю.',
    },
    {
      id: 'clean-body',
      cat: 'clean',
      popular: true,
      name: 'Химчистка кузова',
      price: 5000,
      priceLabel: 'от 5 000 ₽',
      img: 'assets/img/polish-merc.jpg',
      focus: '50% 55%',
      desc: 'Удаляем металлические вкрапления, колодочную пыль, битумные пятна и въевшиеся загрязнения. Безопасно для ЛКП.',
    },
    {
      id: 'clean-engine',
      cat: 'clean',
      popular: true,
      tag: 'Безопасно',
      name: 'Химчистка подкапотного пространства',
      price: 3500,
      priceLabel: '3 500 ₽',
      img: 'assets/img/engine-camry.jpg',
      focus: '50% 60%',
      desc: 'Обработка контактов диэлектриком, защита электроники, двухэтапная мойка и тщательная продувка всех узлов.',
    },
    {
      id: 'clean-local',
      cat: 'clean',
      popular: false,
      name: 'Локальная химчистка элемента',
      price: 1500,
      priceLabel: 'от 1 500 ₽',
      img: 'assets/img/salon-door.jpg',
      focus: '50% 55%',
      desc: 'Точечная очистка отдельных частей салона: сиденье, ковролин, потолок, дверные карты или багажник.',
    },
    {
      id: 'clean-wheels',
      cat: 'clean',
      popular: false,
      name: 'Химчистка дисков (IronOFF)',
      price: 350,
      priceLabel: 'от 350 ₽',
      img: 'assets/img/wheel-red-st.jpg',
      focus: '50% 65%',
      desc: 'Удаление колодочной пыли, металлических вкраплений и въевшейся грязи с дисков.',
    },

    // Защита и доп. услуги (11)
    {
      id: 'extra-sonax',
      cat: 'extra',
      popular: true,
      tag: 'Защита 3–6 мес.',
      name: 'Sonax Netshield',
      price: 2000,
      priceLabel: 'от 2 000 ₽',
      img: 'assets/img/merc-vclass.jpg',
      focus: '50% 62%',
      desc: 'Полимерный защитный состав для кузова: стойкий гидрофобный слой, глубокий блеск и защита от реагентов и УФ-лучей.',
    },
    {
      id: 'extra-antidogd',
      cat: 'extra',
      popular: true,
      name: 'Антидождь',
      price: 1700,
      priceLabel: '1 700 ₽',
      img: 'assets/img/lexus-black.jpg',
      focus: '50% 68%',
      desc: 'Гидрофобное покрытие стёкол для идеальной видимости в дождь и лёгкого очищения от наледи.',
    },
    {
      id: 'extra-quartz',
      cat: 'extra',
      popular: false,
      name: 'Кварцевание кузова',
      price: 1100,
      priceLabel: 'от 1 100 ₽',
      img: 'assets/img/hummer-front.jpg',
      focus: '50% 72%',
      desc: 'Усиление блеска, гладкости и водоотталкивающего эффекта кузова после мойки.',
    },
    {
      id: 'extra-iron',
      cat: 'extra',
      popular: false,
      name: 'IronOFF (очистка от металла)',
      price: 1500,
      priceLabel: 'от 1 500 ₽',
      img: 'assets/img/bmw-foam.jpg',
      focus: '50% 55%',
      desc: 'Безопасное растворение металлических вкраплений и налёта на кузове и дисках.',
    },
    {
      id: 'extra-leather',
      cat: 'extra',
      popular: false,
      name: 'Чистка кожи + кондиционер',
      price: 1000,
      priceLabel: 'от 1 000 ₽',
      img: 'assets/img/salon-leather.jpg',
      focus: '50% 55%',
      desc: 'Бережная очистка кожаных элементов и питание защитным кондиционером от пересыхания.',
    },
    {
      id: 'extra-fog',
      cat: 'extra',
      popular: false,
      name: 'Сухой туман',
      price: 2000,
      priceLabel: '2 000 ₽',
      img: 'assets/img/salon-lexus.jpg',
      focus: '50% 50%',
      desc: 'Глубокое устранение стойких запахов в салоне и системе вентиляции.',
    },
    {
      id: 'extra-ozone',
      cat: 'extra',
      popular: false,
      name: 'Озонирование салона',
      price: 500,
      priceLabel: '500 ₽',
      img: 'assets/img/lounge.jpg',
      focus: '50% 55%',
      desc: 'Антибактериальная обработка и свежесть воздуха в салоне автомобиля.',
    },
    {
      id: 'extra-bitumen',
      cat: 'extra',
      popular: false,
      name: 'Удаление битума',
      price: 1000,
      priceLabel: 'от 1 000 ₽',
      img: 'assets/img/camry-studio.jpg',
      focus: '50% 78%',
      desc: 'Безопасное удаление дорожного битума и смолы без повреждения лака.',
    },
    {
      id: 'extra-tires',
      cat: 'extra',
      popular: false,
      name: 'Чернение резины',
      price: 400,
      priceLabel: '400 ₽',
      img: 'assets/img/hummer-black.jpg',
      focus: '50% 78%',
      desc: 'Насыщенный глубокий чёрный цвет и защита шин от растрескивания.',
    },
    {
      id: 'extra-bugs',
      cat: 'extra',
      popular: false,
      name: 'Удаление насекомых',
      price: 400,
      priceLabel: 'от 400 ₽',
      img: 'assets/img/landcruiser-matte.jpg',
      focus: '50% 78%',
      desc: 'Бережное удаление следов насекомых с бампера, капота, зеркал и лобового стекла.',
    },
    {
      id: 'extra-resin',
      cat: 'extra',
      popular: false,
      name: 'Удаление почек и смол',
      price: 350,
      priceLabel: 'от 350 ₽',
      img: 'assets/img/merc-gle.jpg',
      focus: '50% 65%',
      desc: 'Деликатное удаление древесных почек и смол с кузова автомобиля.',
    },
  ];

  let activeCat = 'popular';
  let carClass = 'Седан';
  let carModel = '';
  let selected = new Set(JSON.parse(localStorage.getItem('prime_era_complex') || '[]'));

  const fmt = (n) => `${Number(n).toLocaleString('ru-RU')} ₽`;
  const save = () => localStorage.setItem('prime_era_complex', JSON.stringify([...selected]));

  /* ---------- Тост ---------- */
  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-in');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-in'), 2000);
  }

  /* ---------- 1. Hero слайдер ---------- */
  const heroSlides = [...document.querySelectorAll('[data-hero-slide]')];
  const heroBars = [...document.querySelectorAll('.hero__bar')];
  const heroIdxEl = document.getElementById('hero-idx');
  let heroIdx = 0;
  let heroTimer = null;

  function setHeroSlide(idx) {
    heroIdx = ((idx % heroSlides.length) + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((s, i) => s.classList.toggle('is-active', i === heroIdx));
    heroBars.forEach((b, i) => b.classList.toggle('is-active', i === heroIdx));
    if (heroIdxEl) heroIdxEl.textContent = `0${heroIdx + 1}`;
  }
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let heroInView = true;

  function stopHeroAuto() {
    clearInterval(heroTimer);
    heroTimer = null;
  }
  function startHeroAuto() {
    stopHeroAuto();
    if (prefersReduced || heroSlides.length < 2 || !heroInView) return;
    heroTimer = setInterval(() => {
      if (!document.hidden && heroInView) setHeroSlide(heroIdx + 1);
    }, 5500);
  }
  heroBars.forEach((b) => b.addEventListener('click', () => {
    setHeroSlide(Number(b.dataset.slide));
    startHeroAuto();
  }));
  const heroEl = document.getElementById('hero');
  if (heroEl && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      heroInView = entries[0]?.isIntersecting ?? true;
      if (heroInView) startHeroAuto();
      else stopHeroAuto();
    }, { threshold: 0.15 }).observe(heroEl);
  } else {
    startHeroAuto();
  }

  /* ---------- 2. Табы и каталог услуг ---------- */
  function countCat(id) {
    if (id === 'all') return SERVICES.length;
    if (id === 'popular') return SERVICES.filter((s) => s.popular).length;
    return SERVICES.filter((s) => s.cat === id).length;
  }

  function renderTabs() {
    const root = document.getElementById('service-tabs');
    if (!root) return;
    root.innerHTML = CATEGORIES.map((c) => `
      <button type="button" role="tab"
              class="tab ${c.id === activeCat ? 'is-active' : ''}"
              aria-selected="${c.id === activeCat}"
              data-tab="${c.id}">
        <span>${c.name}</span>
        <small>${countCat(c.id)}</small>
      </button>
    `).join('');
  }

  function renderServices() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;
    const list = activeCat === 'all'
      ? SERVICES
      : activeCat === 'popular'
        ? SERVICES.filter((s) => s.popular)
        : SERVICES.filter((s) => s.cat === activeCat);

    const catName = (id) => CATEGORIES.find((c) => c.id === id)?.name || '';

    grid.innerHTML = list.map((s) => {
      const on = selected.has(s.id);
      return `
        <article class="svc-card ${on ? 'is-selected' : ''}">
          <div class="svc-card__media" data-zoom-src="${s.img}" data-zoom-cap="${s.name} — ${s.priceLabel}">
            <img src="${s.img}" alt="${s.name}" loading="lazy" style="object-position:${s.focus || '50% 65%'}">
            ${s.tag ? `<span class="svc-card__tag">${s.tag}</span>` : ''}
            <span class="zoom-pill" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
          </div>
          <div class="svc-card__body">
            <span class="svc-card__cat">${catName(s.cat)}</span>
            <h3 class="svc-card__title">${s.name}</h3>
            <p class="svc-card__desc">${s.desc}</p>
            <div class="svc-card__foot">
              <span class="svc-card__price">${s.priceLabel}</span>
              <button type="button" class="svc-card__btn ${on ? 'is-on' : ''}" data-toggle-svc="${s.id}">
                ${on ? '✓ В комплексе' : '+ В комплекс'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ---------- 3. Состояние комплекса и панель ---------- */
  function selectedList() {
    return SERVICES.filter((s) => selected.has(s.id));
  }

  function updateCounters() {
    const items = selectedList();
    const total = items.reduce((sum, s) => sum + s.price, 0);
    const badge = document.getElementById('header-count');
    const bar = document.getElementById('float-bar');
    const fCount = document.getElementById('float-count');
    const fTotal = document.getElementById('float-total');

    if (badge) {
      badge.textContent = String(items.length);
      badge.hidden = items.length === 0;
    }
    if (bar) {
      bar.hidden = items.length === 0;
      if (fCount) fCount.textContent = `Выбрано услуг: ${items.length}`;
      if (fTotal) fTotal.textContent = `от ${fmt(total)}`;
    }
  }

  function buildWhatsAppUrl() {
    const items = selectedList();
    const total = items.reduce((sum, s) => sum + s.price, 0);
    const lines = [
      'Здравствуйте! Хочу записаться в студию «Прайм Эра»:',
      '',
      ...items.map((s, i) => `${i + 1}. ${s.name} (${s.priceLabel})`),
      '',
      `Класс авто: ${carClass}`,
      carModel.trim() ? `Автомобиль / пожелания: ${carModel.trim()}` : '',
      `Ориентировочно: от ${fmt(total)}`,
    ].filter(Boolean);
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function renderDrawer() {
    const body = document.getElementById('drawer-body');
    const foot = document.getElementById('drawer-foot');
    const items = selectedList();

    if (!items.length) {
      body.innerHTML = `<div class="drawer__empty"><p>Вы пока не выбрали услуги.<br>Нажмите «+ В комплекс» на любой карточке в прайсе.</p></div>`;
      foot.innerHTML = `<button type="button" class="btn btn--gold btn--block" data-close-drawer>Перейти к услугам</button>`;
      return;
    }

    const total = items.reduce((sum, s) => sum + s.price, 0);
    body.innerHTML = `
      ${items.map((s) => `
        <div class="drawer__item">
          <div>
            <b>${s.name}</b>
            <span>${s.priceLabel}</span>
          </div>
          <button type="button" class="drawer__rm" data-toggle-svc="${s.id}" aria-label="Убрать ${s.name}">✕</button>
        </div>
      `).join('')}

      <div class="drawer__form">
        <span class="drawer__label">Класс автомобиля</span>
        <div class="car-classes">
          ${['Седан', 'Кроссовер', 'Внедорожник'].map((cls) => `
            <button type="button" class="car-class ${carClass === cls ? 'is-on' : ''}" data-car-class="${cls}">${cls}</button>
          `).join('')}
        </div>
        <label class="drawer__label" for="car-model-input">Марка авто и удобный день (необязательно)</label>
        <input id="car-model-input" class="drawer__input" type="text" placeholder="Например: BMW X5, завтра после 14:00" value="${carModel.replace(/"/g, '&quot;')}">
      </div>
    `;

    foot.innerHTML = `
      <div class="drawer__total">
        <span>Итого (ориентир)</span>
        <b>от ${fmt(total)}</b>
      </div>
      <a class="btn btn--gold btn--block" id="wa-send-btn" href="${buildWhatsAppUrl()}" target="_blank" rel="noopener">
        Отправить заявку в WhatsApp
      </a>
      <p class="drawer__note">Точную стоимость и свободное время подтвердит мастер студии по телефону или в WhatsApp.</p>
    `;

    const input = document.getElementById('car-model-input');
    input?.addEventListener('input', (e) => {
      carModel = e.target.value;
      const waBtn = document.getElementById('wa-send-btn');
      if (waBtn) waBtn.href = buildWhatsAppUrl();
    });
  }

  function openDrawer() {
    renderDrawer();
    const d = document.getElementById('complex-drawer');
    d.classList.add('is-open');
    d.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
  }
  function closeDrawer() {
    const d = document.getElementById('complex-drawer');
    d.classList.remove('is-open');
    d.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
  }

  function toggleService(id, forceAdd = false) {
    if (forceAdd) {
      selected.add(id);
      showToast('Добавлено в ваш комплекс');
    } else if (selected.has(id)) {
      selected.delete(id);
      showToast('Убрано из комплекса');
    } else {
      selected.add(id);
      showToast('Добавлено в ваш комплекс');
    }
    save();
    renderServices();
    updateCounters();
    if (document.getElementById('complex-drawer')?.classList.contains('is-open')) {
      renderDrawer();
    }
  }

  /* ---------- 4. События ---------- */
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-tab]');
    if (tab) {
      activeCat = tab.dataset.tab;
      renderTabs();
      renderServices();
      return;
    }

    const jump = e.target.closest('[data-jump-cat]');
    if (jump) {
      activeCat = jump.dataset.jumpCat;
      renderTabs();
      renderServices();
      const svcEl = document.getElementById('services'); if (svcEl) { if (lenis) lenis.scrollTo(svcEl, { offset: -72, duration: 1.05 }); else svcEl.scrollIntoView({ behavior: 'smooth' }); }
      return;
    }

    const tog = e.target.closest('[data-toggle-svc]');
    if (tog) {
      toggleService(tog.dataset.toggleSvc);
      return;
    }

    const add = e.target.closest('[data-add-service]');
    if (add) {
      toggleService(add.dataset.addService, true);
      openDrawer();
      return;
    }

    const clsBtn = e.target.closest('[data-car-class]');
    if (clsBtn) {
      carClass = clsBtn.dataset.carClass;
      renderDrawer();
      return;
    }

    if (e.target.closest('[data-close-drawer]')) {
      closeDrawer();
      return;
    }
  });

  document.getElementById('open-drawer-btn')?.addEventListener('click', openDrawer);
  document.getElementById('float-open-btn')?.addEventListener('click', openDrawer);

  // Мобильное меню
  const mmenu = document.getElementById('mobile-menu');
  const openMenu = () => { mmenu.classList.add('is-open'); mmenu.setAttribute('aria-hidden', 'false'); document.body.classList.add('is-locked'); };
  const closeMenu = () => { mmenu.classList.remove('is-open'); mmenu.setAttribute('aria-hidden', 'true'); document.body.classList.remove('is-locked'); };
  document.getElementById('burger-btn')?.addEventListener('click', openMenu);
  document.getElementById('close-menu-btn')?.addEventListener('click', closeMenu);
  mmenu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeDrawer(); closeMenu(); }
  });

  // Первый рендер
  renderTabs();
  renderServices();
  updateCounters();

  /* ---------- 5. Полноэкранный просмотр фотографий (Lightbox) ---------- */
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('aria-hidden', 'true');
  lb.innerHTML = `
    <button type="button" class="lightbox__close" data-lb="close" aria-label="Закрыть">
      <svg class="icon" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>
    </button>
    <button type="button" class="lightbox__nav lightbox__nav--prev" data-lb="prev" aria-label="Предыдущее фото">
      <svg class="icon" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
    <img class="lightbox__img" src="" alt="">
    <div class="lightbox__cap"><span class="lightbox__text"></span><span class="lightbox__counter"></span></div>
    <button type="button" class="lightbox__nav lightbox__nav--next" data-lb="next" aria-label="Следующее фото">
      <svg class="icon" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
    </button>
  `;
  document.body.appendChild(lb);

  const lbImg = lb.querySelector('.lightbox__img');
  const lbText = lb.querySelector('.lightbox__text');
  const lbCounter = lb.querySelector('.lightbox__counter');
  let lbItems = [];
  let lbIdx = 0;

  function collectGalleryItems() {
    const seen = new Set();
    const items = [];
    document.querySelectorAll('[data-zoom-src], .studio__photo img').forEach((el) => {
      const src = el.dataset?.zoomSrc || el.getAttribute('src');
      const cap = el.dataset?.zoomCap || el.getAttribute('alt') || '';
      if (src && !seen.has(src)) {
        seen.add(src);
        items.push({ src, cap });
      }
    });
    return items;
  }

  function showLb(idx) {
    if (!lbItems.length) return;
    lbIdx = ((idx % lbItems.length) + lbItems.length) % lbItems.length;
    const it = lbItems[lbIdx];
    lbImg.src = it.src;
    lbImg.alt = it.cap;
    lbText.textContent = it.cap;
    lbCounter.textContent = `${lbIdx + 1} / ${lbItems.length}`;
  }

  function openLb(src, cap) {
    lbItems = collectGalleryItems();
    let idx = lbItems.findIndex((x) => x.src === src);
    if (idx === -1) {
      lbItems.unshift({ src, cap });
      idx = 0;
    }
    showLb(idx);
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
  }

  function closeLb() {
    if (!lb.classList.contains('is-open')) return;
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
  }

  // Добавляем иконку лупы на фото студии
  document.querySelectorAll('.studio__photo').forEach((box) => {
    if (!box.querySelector('.zoom-pill')) {
      const pill = document.createElement('span');
      pill.className = 'zoom-pill';
      pill.setAttribute('aria-hidden', 'true');
      pill.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
      box.appendChild(pill);
    }
  });

  document.addEventListener('click', (e) => {
    const zoomCard = e.target.closest('[data-zoom-src]');
    if (zoomCard) {
      openLb(zoomCard.dataset.zoomSrc, zoomCard.dataset.zoomCap || '');
      return;
    }
    const studioPhoto = e.target.closest('.studio__photo');
    if (studioPhoto) {
      const im = studioPhoto.querySelector('img');
      if (im) openLb(im.getAttribute('src'), im.getAttribute('alt') || '');
      return;
    }
  });

  lb.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lb]');
    if (btn) {
      if (btn.dataset.lb === 'close') closeLb();
      if (btn.dataset.lb === 'prev') showLb(lbIdx - 1);
      if (btn.dataset.lb === 'next') showLb(lbIdx + 1);
      return;
    }
    if (e.target === lb) closeLb();
  });

  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
    if (e.key === 'ArrowRight') showLb(lbIdx + 1);
  });

  // Свайп влево/вправо на телефонах
  let tx0 = null;
  lb.addEventListener('touchstart', (e) => { tx0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (tx0 == null) return;
    const dx = e.changedTouches[0].clientX - tx0;
    if (Math.abs(dx) > 45) showLb(lbIdx + (dx < 0 ? 1 : -1));
    tx0 = null;
  }, { passive: true });


  /* ---------- 6. One-shot GPU scroll reveals (IntersectionObserver) ---------- */
  const revealTargets = document.querySelectorAll('[data-reveal], .section-head, .dir-card, .promo-card, .studio__top, .studio__photos, .studio__cards, .contacts__info, .contacts__map');
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const revIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revIO.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealTargets.forEach((el) => {
      el.setAttribute('data-reveal', '');
      revIO.observe(el);
    });
  }


  /* ---------- 7. Плавный инерционный скролл Lenis (как на ERALUNE) ---------- */
  let lenis = null;
  if (typeof window.Lenis === 'function' && !prefersReduced) {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Плавный переход по якорным ссылкам меню
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const id = link.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -72, duration: 1.1 });
      });
    });
  }

  // Синхронизируем паузу скролла с открытием модалок/меню
  const bodyObserver = new MutationObserver(() => {
    if (!lenis) return;
    if (document.body.classList.contains('is-locked')) lenis.stop();
    else lenis.start();
  });
  bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

})();
