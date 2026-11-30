(function () {
  'use strict';
  const container = document.getElementById('projectContent');
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id');
  const project = (window.LI_PROJECTS || []).find(item => item.id === projectId);
  const year = document.getElementById('yearNow');
  if (year) year.textContent = new Date().getFullYear();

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

  if (!project) {
    container.innerHTML = `<section class="not-found section-wrap"><p class="section-kicker">404 / ПРОЕКТ НЕ НАЙДЕН</p><h1>Кажется, этой<br><em>страницы нет.</em></h1><a class="button button-rust" href="index.html#projects">Вернуться к проектам <span>↗</span></a></section>`;
    document.title = 'Проект не найден — Li Project';
    return;
  }

  document.title = `${project.title} — Li Project`;
  const gallery = project.gallery.map((image, index) => `<figure class="detail-gallery-item"><img src="${image}" alt="${project.title} — изображение ${index + 2}" loading="lazy"><figcaption>${String(index + 2).padStart(2, '0')} / DETAIL STUDY</figcaption></figure>`).join('');
  container.innerHTML = `
    <section class="detail-hero">
      <img src="${project.cover}" alt="${project.title} — ${project.categoryName.toLowerCase()}" fetchpriority="high">
      <div class="detail-hero-overlay"></div>
      <div class="detail-hero-content"><a class="back-link" href="index.html#projects">← Все проекты</a><p class="eyebrow"><span class="eyebrow-dot"></span>${project.categoryName} / ${project.year}</p><h1>${project.title}</h1><p>${project.subtitle}</p><span class="detail-concept-label">ДЕМОНСТРАЦИОННАЯ КОНЦЕПЦИЯ / LI PROJECT</span></div>
      <span class="detail-hero-index">LI PROJECT / ${project.number}</span>
    </section>
    <section class="detail-overview section-wrap"><div class="detail-description"><p class="section-kicker">ОБЪЕКТ / ${project.number}</p><h2>${project.subtitle}</h2><p>${project.description}</p></div><div class="detail-specs"><div><span>ТИП ПРОСТРАНСТВА</span><strong>${project.categoryName}</strong></div><div><span>ПЛОЩАДЬ</span><strong>${project.area}</strong></div><div><span>ЛОКАЦИЯ</span><strong>${project.location}</strong></div><div><span>ГОД КОНЦЕПЦИИ</span><strong>${project.year}</strong></div><div><span>СОСТАВ РАБОТ</span><strong>${project.services}</strong></div></div></section>
    <section class="detail-gallery section-wrap"><div class="detail-gallery-heading"><p class="section-kicker">ВИЗУАЛЬНОЕ ИССЛЕДОВАНИЕ</p><span>ЛИНИИ / СВЕТ / МАТЕРИАЛ</span></div>${gallery}</section>
    <section class="detail-next section-wrap"><p class="section-kicker">ВАШ ПРОЕКТ МОЖЕТ БЫТЬ СЛЕДУЮЩИМ</p><h2>Пространство<br><em>с вашим характером.</em></h2><a class="button button-rust" href="index.html#contact">Обсудить проект <span>↗</span></a><a class="line-link detail-back-bottom" href="index.html#projects">← Вернуться в портфолио</a></section>`;

  const progress = document.getElementById('pageProgress');
  function updateProgress() {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
})();
