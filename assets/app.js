(function () {
  'use strict';
  const projects = Array.isArray(window.LI_PROJECTS) ? window.LI_PROJECTS : [];
  const grid = document.getElementById('projectGrid');
  const filters = document.querySelectorAll('.filter-btn');

  function projectCard(project, index) {
    const n = String(index + 1).padStart(2, '0');
    const total = String(projects.length).padStart(2, '0');
    return `
      <a class="project-card" href="project.html?id=${encodeURIComponent(project.id)}" data-category="${project.category}" style="--card-index:${index}">
        <div class="project-card-visual">
          <img src="${project.cover}" alt="${project.title} — ${project.categoryName.toLowerCase()}" loading="lazy">
          <div class="project-card-top"><span>${project.categoryName.toUpperCase()}</span><span class="project-card-open" aria-hidden="true">↗</span></div>
          <div class="project-card-bottom"><span class="project-card-count">LI / ${n}</span><span>${project.area} · ${project.year}</span></div>
          <span class="concept-tag">КОНЦЕПЦИЯ / ${n}</span>
        </div>
        <div class="project-card-info"><div><span class="project-category">${project.categoryName} · ${project.area}</span><h3>${project.title}</h3><p>${project.subtitle}</p></div><span class="project-card-arrow">↗</span></div>
      </a>`;
  }

  function renderProjects(filter) {
    if (!grid) return;
    const visible = projects.filter(project => filter === 'all' || project.category === filter);
    grid.innerHTML = visible.map(projectCard).join('');
    grid.querySelectorAll('.project-card').forEach((card, index) => {
      card.style.setProperty('--card-index', index);
      card.addEventListener('pointermove', event => {
        if (window.matchMedia('(hover: none)').matches) return;
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - .5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - .5) * 2;
        card.style.setProperty('--pointer-x', `${x.toFixed(2)}`);
        card.style.setProperty('--pointer-y', `${y.toFixed(2)}`);
      });
    });
  }

  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.classList.toggle('is-active', item === button));
    renderProjects(button.dataset.filter || 'all');
  }));
  renderProjects('all');

  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(open));
      mobileNav.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
    });
    mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('is-open');
      document.body.classList.remove('menu-open');
    }));
  }


  const serviceDetails = {
    planning: {
      number:'01', eyebrow:'ПРОСТРАНСТВО И ЛОГИКА', title:'Планировка',
      lead:'Сначала пространство должно работать. Затем — впечатлять.',
      description:'Планировочное решение отвечает на вопрос, как пространство будет жить каждый день: где проходят маршруты, как связаны комнаты, хватает ли приватности, света и мест хранения.',
      includes:['Изучение исходного плана и ваших сценариев жизни','Функциональное зонирование и варианты расстановки','Проверка логики проходов, мебели и хранения','Уточнение выбранного решения и ключевых размеров'],
      result:'Понятная схема организации пространства и аргументированное решение, которое можно использовать как основу для следующего этапа.',
      when:'Когда есть помещение, но пока непонятно, как лучше распределить функции; когда планировка кажется неудобной; перед ремонтом или покупкой объекта.'
    },
    design: {
      number:'02', eyebrow:'ОБРАЗ И АТМОСФЕРА', title:'Дизайн интерьера',
      lead:'Не набор красивых предметов, а цельная среда с собственным характером.',
      description:'Дизайн-проект связывает архитектуру помещения с материалами, светом, цветом, мебелью и деталями. Важно не просто выбрать стиль, а создать систему решений, которая поддерживает ваш образ жизни.',
      includes:['Поиск визуальной концепции и палитры','Подбор отделочных материалов и фактур','Сценарии освещения и принципы меблировки','Визуализации и рабочие материалы — по согласованному составу'],
      result:'Целостное визуальное направление и согласованный комплект материалов, достаточный для дальнейшей реализации в рамках выбранного объёма.',
      when:'Когда планировка уже понятна или не требует изменений, но хочется продумать атмосферу, материалы, освещение и общее восприятие интерьера.'
    },
    full: {
      number:'03', eyebrow:'ОТ ПЛАНА ДО ОБРАЗА', title:'Комплексный проект',
      lead:'Когда логика пространства и его визуальный язык создаются как одно целое.',
      description:'Комплексный формат объединяет планировочную работу и дизайн интерьера. Решения не спорят друг с другом: зонирование, мебель, свет и материалы развиваются в единой концепции.',
      includes:['Разбор задачи, исходных данных и особенностей объекта','Разработка и согласование планировочного решения','Формирование общей концепции интерьера','Проработка материалов, света и деталей в согласованном составе'],
      result:'Последовательная проектная логика — от организации пространства до его визуального образа, без разрыва между планом и интерьерной концепцией.',
      when:'Когда объект требует комплексного подхода или вы начинаете работу с нуля и хотите, чтобы функциональность и эстетика развивались вместе.'
    }
  };
  const serviceDialog=document.getElementById('serviceDialog');
  const serviceFields={
    number:document.getElementById('serviceModalNumber'), eyebrow:document.getElementById('serviceModalEyebrow'),
    title:document.getElementById('serviceModalTitle'), lead:document.getElementById('serviceModalLead'),
    description:document.getElementById('serviceModalDescription'), includes:document.getElementById('serviceModalIncludes'),
    result:document.getElementById('serviceModalResult'), when:document.getElementById('serviceModalWhen')
  };
  function closeServiceDialog(){if(serviceDialog?.open)serviceDialog.close();}
  document.querySelectorAll('[data-service]').forEach(button=>button.addEventListener('click',()=>{
    const item=serviceDetails[button.dataset.service]; if(!item||!serviceDialog)return;
    serviceFields.number.textContent=item.number; serviceFields.eyebrow.textContent=item.eyebrow;
    serviceFields.title.textContent=item.title; serviceFields.lead.textContent=item.lead;
    serviceFields.description.textContent=item.description;
    serviceFields.includes.innerHTML=item.includes.map(line=>`<li>${line}</li>`).join('');
    serviceFields.result.textContent=item.result; serviceFields.when.textContent=item.when;
    if(typeof serviceDialog.showModal==='function')serviceDialog.showModal();else serviceDialog.setAttribute('open','');
  }));
  document.getElementById('serviceModalClose')?.addEventListener('click',closeServiceDialog);
  serviceDialog?.addEventListener('click',event=>{if(event.target===serviceDialog)closeServiceDialog();});
  document.getElementById('serviceModalCta')?.addEventListener('click',closeServiceDialog);

  const moods={
    earth:{code:'LI / MOOD 01',type:'TACTILE MINIMALISM',title:'Тёплая сдержанность',description:'Натуральное дерево, мягкий камень, приглушённый свет и спокойные переходы оттенков. Атмосфера, которая не требует внимания, но запоминается.',image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=88',alt:'Тёплый современный интерьер с деревом и натуральным камнем',label:'WOOD / STONE / SOFT LIGHT',palette:[{name:'Лён',color:'#d9cdb9'},{name:'Дуб',color:'#a47f5d'},{name:'Известняк',color:'#9c988b'}]},
    sculpt:{code:'LI / MOOD 02',type:'SCULPTURAL SPACE',title:'Скульптурная тишина',description:'Монолитные объёмы, выразительные тени, минеральные поверхности и минимум визуального шума. Пространство строится на пропорциях, свете и тактильности.',image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=88',alt:'Скульптурный интерьер с выразительными объёмами и светом',label:'MINERAL / SHADOW / VOLUME',palette:[{name:'Графит',color:'#343631'},{name:'Бетон',color:'#99988f'},{name:'Пепел',color:'#c7c2b5'}]},
    classic:{code:'LI / MOOD 03',type:'CONTEMPORARY CLASSIC',title:'Новая классика',description:'Узнаваемые архитектурные пропорции, деликатный рельеф, тёплый металл и современная мебель. Классические мотивы без тяжести и буквального цитирования.',image:'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=88',alt:'Современная классика в спокойной тёплой палитре',label:'PROPORTION / BRASS / DETAIL',palette:[{name:'Слоновая кость',color:'#e6dfd1'},{name:'Орех',color:'#71533f'},{name:'Латунь',color:'#aa8b56'}]}
  };
  const moodImage=document.getElementById('moodImage');
  const moodButtons=document.querySelectorAll('[data-mood]');
  let moodTimer;
  function renderMood(key){
    const mood=moods[key];if(!mood)return;
    document.getElementById('moodCode').textContent=mood.code;
    document.getElementById('moodType').textContent=mood.type;
    document.getElementById('moodTitle').textContent=mood.title;
    document.getElementById('moodDescription').textContent=mood.description;
    document.getElementById('moodImageLabel').textContent=mood.label;
    moodImage.alt=mood.alt;moodImage.classList.add('is-changing');clearTimeout(moodTimer);
    moodTimer=setTimeout(()=>{moodImage.src=mood.image;moodImage.classList.remove('is-changing');},170);
    document.getElementById('moodPalette').innerHTML=mood.palette.map(item=>`<span class="palette-chip"><i style="--chip-color:${item.color}"></i><span>${item.name}</span></span>`).join('');
    moodButtons.forEach(button=>{const active=button.dataset.mood===key;button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active));});
    const n=Object.keys(moods).indexOf(key)+1;
    document.querySelector('.atelier-image-index').innerHTML=`${String(n).padStart(2,'0')}<span> / </span>03`;
  }
  moodButtons.forEach(button=>button.addEventListener('click',()=>renderMood(button.dataset.mood)));
  if(moodImage)renderMood('earth');

  document.querySelectorAll('.faq-item').forEach(item=>item.addEventListener('toggle',()=>{
    if(!item.open)return;
    document.querySelectorAll('.faq-item').forEach(other=>{if(other!==item)other.open=false;});
  }));


  const contactLink = document.getElementById('contactLink');
  const config = window.LI_CONFIG || {};
  if (contactLink) {
    if (config.telegramUrl) {
      contactLink.href = config.telegramUrl;
      contactLink.target = '_blank';
      contactLink.rel = 'noopener noreferrer';
    } else if (config.email) {
      contactLink.href = `mailto:${config.email}`;
    } else if (config.phone) {
      contactLink.href = `tel:${config.phone.replace(/[^+\d]/g, '')}`;
    } else {
      contactLink.href = '#';
      contactLink.addEventListener('click', event => {
        event.preventDefault();
        alert('Контакты студии ещё не добавлены. Укажите Telegram, почту или телефон в файле assets/config.js.');
      });
    }
  }

  const year = document.getElementById('yearNow');
  if (year) year.textContent = new Date().getFullYear();

  const progress = document.getElementById('pageProgress');
  function updateProgress() {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-in'));
  }
})();
