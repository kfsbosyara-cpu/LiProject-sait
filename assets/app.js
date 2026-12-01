(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const config = window.LI_CONFIG || {};
  const projects = Array.isArray(window.LI_PROJECTS) ? window.LI_PROJECTS : [];
  const grid = $('#projectGrid');

  // Project index — editorial cards with deliberately varied rhythm.
  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function projectCard(project, position) {
    const number = String(project.number || position + 1).padStart(2, '0');
    return `
      <a class="project-card" href="project.html?id=${encodeURIComponent(project.id)}" data-category="${escapeHtml(project.category)}">
        <div class="project-card-visual">
          <img src="${escapeHtml(project.cover)}" alt="${escapeHtml(project.title)} — ${escapeHtml(project.categoryName)}" loading="lazy">
          <div class="project-card-meta"><span>${escapeHtml(project.categoryName).toUpperCase()}</span><span>LI / STUDY ${number}</span></div>
          <span class="project-card-index">${escapeHtml(project.area)} · ${escapeHtml(project.year)}</span>
          <span class="project-card-open" aria-hidden="true">↗</span>
        </div>
        <div class="project-card-info"><div><small>${escapeHtml(project.location || project.categoryName)}</small><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.subtitle)}</p></div><span class="project-card-arrow" aria-hidden="true">↗</span></div>
      </a>`;
  }

  function renderProjects(filter = 'all') {
    if (!grid) return;
    const visible = projects.filter(project => filter === 'all' || project.category === filter);
    grid.innerHTML = visible.map(projectCard).join('');
    $$('.project-card', grid).forEach((card, index) => {
      card.style.setProperty('--card-order', index);
      card.addEventListener('pointermove', event => {
        if (window.matchMedia('(hover: none)').matches) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--px', `${((event.clientX - rect.left) / rect.width * 100).toFixed(1)}%`);
        card.style.setProperty('--py', `${((event.clientY - rect.top) / rect.height * 100).toFixed(1)}%`);
      });
    });
  }

  $$('.filter-button').forEach(button => button.addEventListener('click', () => {
    $$('.filter-button').forEach(item => item.classList.toggle('is-active', item === button));
    renderProjects(button.dataset.filter || 'all');
  }));
  renderProjects();

  // Mobile navigation.
  const menuToggle = $('#menuToggle');
  const mobileNav = $('#mobileNav');
  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('is-open');
      document.body.classList.remove('menu-open');
    };
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(open));
      mobileNav.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
    });
    $$('a', mobileNav).forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  }

  // Service modals: practical descriptions instead of fixed price promises.
  const serviceDetails = {
    planning: {
      number: '01', eyebrow: 'FUNCTION / FLOW / ZONING', title: 'Планировка',
      lead: 'Сначала пространство должно работать. Затем — впечатлять.',
      description: 'Планировочное решение отвечает на вопрос, как пространство будет жить каждый день: где проходят маршруты, как связаны комнаты, хватает ли приватности, света и мест хранения. Мы смотрим не только на размеры, но и на сценарии — утро, работу, отдых, встречи.',
      includes: ['Изучение исходного плана, размеров и ограничений объекта', 'Функциональное зонирование и варианты расстановки', 'Проверка проходов, мебели, хранения и взаимосвязи зон', 'Уточнение выбранного решения и ключевых размеров'],
      result: 'Понятная схема организации пространства и аргументированное решение, которое можно использовать как основу следующего этапа.',
      when: 'Когда помещение есть, но непонятно, как распределить функции; когда текущая схема неудобна; перед ремонтом, перепланировкой или покупкой объекта.'
    },
    design: {
      number: '02', eyebrow: 'LIGHT / MATERIAL / MOOD', title: 'Дизайн интерьера',
      lead: 'Не набор красивых предметов, а цельная среда с собственным характером.',
      description: 'Дизайн-проект связывает архитектуру помещения с материалами, светом, цветом, мебелью и деталями. Важно не просто назвать стиль, а создать систему решений, которая поддерживает ваш образ жизни и особенности самого объекта.',
      includes: ['Поиск визуальной концепции, палитры и характера интерьера', 'Подбор отделочных материалов, фактур и сочетаний', 'Сценарии освещения и принципы меблировки', 'Визуализации и рабочие материалы — по согласованному составу'],
      result: 'Целостное визуальное направление и согласованный комплект материалов, достаточный для дальнейшей реализации в рамках выбранного объёма.',
      when: 'Когда планировка уже понятна или не требует изменений, но хочется продумать атмосферу, материалы, освещение и общее восприятие интерьера.'
    },
    full: {
      number: '03', eyebrow: 'FROM PLAN TO DETAIL', title: 'Комплексный проект',
      lead: 'Когда логика пространства и его визуальный язык создаются как одно целое.',
      description: 'Комплексный формат объединяет планировочную работу и дизайн интерьера. Зонирование, мебель, свет и материалы развиваются в единой концепции, поэтому функция и эстетика не спорят друг с другом.',
      includes: ['Разбор задачи, исходных данных и особенностей объекта', 'Разработка и согласование планировочного решения', 'Формирование общей концепции интерьера', 'Проработка материалов, света и деталей в согласованном составе'],
      result: 'Последовательная проектная логика — от организации пространства до его визуального образа, без разрыва между планом и интерьерной концепцией.',
      when: 'Когда объект требует комплексного подхода или работа начинается с нуля и важно, чтобы функциональность и эстетика развивались вместе.'
    }
  };

  const serviceDialog = $('#serviceDialog');
  const serviceNodes = {
    number: $('#serviceModalNumber'), eyebrow: $('#serviceModalEyebrow'), title: $('#serviceModalTitle'),
    lead: $('#serviceModalLead'), description: $('#serviceModalDescription'), includes: $('#serviceModalIncludes'),
    result: $('#serviceModalResult'), when: $('#serviceModalWhen')
  };
  function closeServiceDialog() { if (serviceDialog?.open) serviceDialog.close(); }
  $$('[data-service]').forEach(button => button.addEventListener('click', () => {
    const item = serviceDetails[button.dataset.service];
    if (!item || !serviceDialog) return;
    serviceNodes.number.textContent = item.number;
    serviceNodes.eyebrow.textContent = item.eyebrow;
    serviceNodes.title.textContent = item.title;
    serviceNodes.lead.textContent = item.lead;
    serviceNodes.description.textContent = item.description;
    serviceNodes.includes.innerHTML = item.includes.map(line => `<li>${escapeHtml(line)}</li>`).join('');
    serviceNodes.result.textContent = item.result;
    serviceNodes.when.textContent = item.when;
    if (typeof serviceDialog.showModal === 'function') serviceDialog.showModal();
    else serviceDialog.setAttribute('open', '');
  }));
  $('#serviceModalClose')?.addEventListener('click', closeServiceDialog);
  serviceDialog?.addEventListener('click', event => { if (event.target === serviceDialog) closeServiceDialog(); });
  $('#serviceModalCta')?.addEventListener('click', closeServiceDialog);

  // Material playground: image, palette and description move together.
  const moods = {
    earth: {
      code: 'MOOD / 01 — TACTILE', title: 'Тёплая сдержанность',
      description: 'Натуральное дерево, мягкий камень, приглушённый свет и спокойные переходы оттенков. Атмосфера, которая не требует внимания, но запоминается.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=88',
      note: '01 / WOOD · LIMESTONE · SOFT LIGHT', swatches: [{name:'Лён',color:'#d9cdb9'},{name:'Дуб',color:'#a47f5d'},{name:'Известняк',color:'#9c988b'}]
    },
    sculpt: {
      code: 'MOOD / 02 — VOLUME', title: 'Скульптурная тишина',
      description: 'Монолитные объёмы, выразительные тени, минеральные поверхности и минимум визуального шума. Пространство строится на пропорциях, свете и тактильности.',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=88',
      note: '02 / MINERAL · SHADOW · VOLUME', swatches: [{name:'Графит',color:'#343631'},{name:'Бетон',color:'#99988f'},{name:'Пепел',color:'#c7c2b5'}]
    },
    classic: {
      code: 'MOOD / 03 — DETAIL', title: 'Новая классика',
      description: 'Узнаваемые архитектурные пропорции, деликатный рельеф, тёплый металл и современная мебель. Классические мотивы без тяжести и буквального цитирования.',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=88',
      note: '03 / PROPORTION · BRASS · DETAIL', swatches: [{name:'Слоновая кость',color:'#e6dfd1'},{name:'Орех',color:'#71533f'},{name:'Латунь',color:'#aa8b56'}]
    }
  };
  const moodImage = $('#moodImage');
  const moodButtons = $$('[data-mood]');
  let moodTimer;
  function renderMood(key) {
    const item = moods[key];
    if (!item || !moodImage) return;
    $('#moodCode').textContent = item.code;
    $('#moodTitle').textContent = item.title;
    $('#moodDescription').textContent = item.description;
    $('#moodImageNote').textContent = item.note;
    moodImage.classList.add('is-changing');
    window.clearTimeout(moodTimer);
    const preload = new Image();
    preload.onload = () => {
      moodImage.src = item.image;
      requestAnimationFrame(() => moodImage.classList.remove('is-changing'));
    };
    preload.onerror = () => moodImage.classList.remove('is-changing');
    preload.src = item.image;
    $('#moodSwatches').innerHTML = item.swatches.map(swatch => `<span class="swatch"><i style="--swatch:${swatch.color}"></i>${escapeHtml(swatch.name)}</span>`).join('');
    moodButtons.forEach(button => {
      const active = button.dataset.mood === key;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const number = Object.keys(moods).indexOf(key) + 1;
    $('#moodImageCounter').textContent = `${String(number).padStart(2, '0')} — 03`;
  }
  moodButtons.forEach(button => button.addEventListener('click', () => renderMood(button.dataset.mood)));
  if (moodImage) renderMood('earth');

  // Brief builder: gathers context, never estimates a project price.
  const briefChoices = { object: 'Квартира', service: 'Планировка' };
  $$('[data-choice-group]').forEach(group => {
    const key = group.dataset.choiceGroup;
    $$('.choice', group).forEach(button => button.addEventListener('click', () => {
      briefChoices[key] = button.dataset.value;
      $$('.choice', group).forEach(choice => choice.classList.toggle('is-selected', choice === button));
    }));
  });
  function makeBrief() {
    const note = $('#briefMessage')?.value.trim() || 'Пока без дополнительных комментариев.';
    return `Здравствуйте! Хочу обсудить проект с Li Project.\n\nТип объекта: ${briefChoices.object}\nИнтересующая услуга: ${briefChoices.service}\nКомментарий: ${note}`;
  }
  $('#copyBrief')?.addEventListener('click', async () => {
    const text = makeBrief();
    const status = $('#copyStatus');
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
      else {
        const helper = document.createElement('textarea'); helper.value = text;
        helper.style.position = 'fixed'; helper.style.opacity = '0'; document.body.appendChild(helper);
        helper.select(); document.execCommand('copy'); helper.remove();
      }
      status.textContent = 'Бриф скопирован. Его можно отправить студии в сообщении.';
    } catch (error) {
      status.textContent = 'Не удалось скопировать автоматически. Выделите текст и скопируйте вручную.';
    }
  });

  // Contact destination is configured in assets/config.js.
  const contactLink = $('#contactLink');
  const briefContact = $('#briefContact');
  let contactUrl = '';
  if (config.telegramUrl) contactUrl = config.telegramUrl;
  else if (config.email) contactUrl = `mailto:${config.email}`;
  else if (config.phone) contactUrl = `tel:${String(config.phone).replace(/[^+\d]/g, '')}`;
  if (contactLink) {
    if (contactUrl) {
      contactLink.href = contactUrl;
      if (/^https?:/i.test(contactUrl)) { contactLink.target = '_blank'; contactLink.rel = 'noopener noreferrer'; }
    } else {
      contactLink.addEventListener('click', event => {
        event.preventDefault();
        alert('Контакты студии ещё не добавлены. Укажите Telegram, почту или телефон в файле assets/config.js.');
      });
    }
  }
  if (briefContact && contactUrl) {
    briefContact.href = contactUrl;
    if (/^https?:/i.test(contactUrl)) { briefContact.target = '_blank'; briefContact.rel = 'noopener noreferrer'; }
    briefContact.textContent = 'Связаться со студией ↗';
  }

  // FAQ: only one answer open at a time.
  $$('.faq-item').forEach(item => item.addEventListener('toggle', () => {
    if (!item.open) return;
    $$('.faq-item').forEach(other => { if (other !== item) other.open = false; });
  }));

  // Footer year and reading progress.
  const year = $('#yearNow');
  if (year) year.textContent = new Date().getFullYear();
  const progress = $('#pageProgress');
  function updateProgress() {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  // Scroll reveals, with a no-motion fallback.
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.1 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-in'));
})();
