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

  const areaInput = document.getElementById('areaInput');
  const serviceSelect = document.getElementById('serviceSelect');
  const calcTotal = document.getElementById('calcTotal');
  function updateCalculator() {
    if (!areaInput || !serviceSelect || !calcTotal) return;
    const area = Math.max(0, Math.min(10000, Number(areaInput.value) || 0));
    const rate = Number(serviceSelect.value) || 0;
    calcTotal.textContent = new Intl.NumberFormat('ru-RU').format(area * rate) + ' ₽';
  }
  areaInput?.addEventListener('input', updateCalculator);
  serviceSelect?.addEventListener('change', updateCalculator);
  updateCalculator();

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
