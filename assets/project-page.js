(function () {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const container = $('#projectContent');
  const projectId = new URLSearchParams(location.search).get('id');
  const project = (window.LI_PROJECTS || []).find(item => item.id === projectId);
  const year = $('#yearNow');
  if (year) year.textContent = new Date().getFullYear();

  const menuToggle = $('#menuToggle');
  const mobileNav = $('#mobileNav');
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
    container.innerHTML = `<section class="not-found"><p class="tiny-label">404 / PROJECT NOT FOUND</p><h1>Кажется, этой<br>страницы нет.</h1><a href="index.html#projects">Вернуться к проектам ↗</a></section>`;
    document.title = 'Проект не найден — Li Project';
    return;
  }

  document.title = `${project.title} — Li Project`;
  const images = [project.cover, ...(project.gallery || [])];
  const gallery = images.slice(1).map((src, index) => `
    <figure data-lightbox-index="${index + 1}">
      <img src="${src}" alt="${project.title} — визуальный фрагмент ${index + 2}" loading="lazy">
      <figcaption><span>${String(index + 2).padStart(2, '0')} / DETAIL STUDY</span><span>УВЕЛИЧИТЬ ↗</span></figcaption>
    </figure>`).join('');

  container.innerHTML = `
    <section class="detail-hero">
      <img src="${project.cover}" alt="${project.title} — ${project.categoryName}" fetchpriority="high">
      <div class="detail-hero-content">
        <a class="detail-back" href="index.html#projects">← ВСЕ ПРОЕКТЫ</a>
        <div class="detail-category">${project.categoryName.toUpperCase()} / ${project.year}</div>
        <h1>${project.title}</h1><p class="detail-subtitle">${project.subtitle}</p>
        <span class="detail-hero-tag">ДЕМОНСТРАЦИОННАЯ КОНЦЕПЦИЯ / LI PROJECT</span>
      </div>
      <span class="detail-code">LI / PROJECT ${project.number}</span>
    </section>
    <section class="detail-overview section-pad">
      <div class="detail-description"><p class="tiny-label">THE IDEA / ${project.number}</p><h2>${project.subtitle}</h2><p>${project.description}</p></div>
      <div class="detail-specs">
        <div><span>ТИП ПРОСТРАНСТВА</span><strong>${project.categoryName}</strong></div>
        <div><span>ПЛОЩАДЬ</span><strong>${project.area}</strong></div>
        <div><span>ЛОКАЦИЯ</span><strong>${project.location}</strong></div>
        <div><span>ГОД КОНЦЕПЦИИ</span><strong>${project.year}</strong></div>
        <div><span>НАПРАВЛЕНИЯ</span><strong>${project.services}</strong></div>
      </div>
    </section>
    <section class="detail-gallery section-pad">
      <div class="detail-gallery-title"><span>VISUAL RESEARCH / ${String(images.length).padStart(2, '0')} FRAMES</span><span>ЛИНИИ · СВЕТ · МАТЕРИАЛ</span></div>
      <div class="detail-gallery-grid">${gallery}</div>
    </section>
    <section class="detail-next section-pad">
      <p class="tiny-label">YOUR SPACE / NEXT STORY</p>
      <h2>Пространство<br><em>с вашим характером.</em></h2>
      <a href="index.html#brief">Обсудить свою задачу <b>↗</b></a>
    </section>`;

  // Full-screen gallery with keyboard navigation.
  const lightbox = $('#lightbox');
  const lightboxImage = $('img', lightbox);
  const lightboxCount = $('.lightbox-count', lightbox);
  let activeImage = 0;
  function showImage(index) {
    activeImage = (index + images.length) % images.length;
    lightboxImage.src = images[activeImage];
    lightboxImage.alt = `${project.title} — изображение ${activeImage + 1}`;
    lightboxCount.textContent = `${String(activeImage + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`;
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function openLightbox(index) {
    showImage(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  $$('.detail-gallery-grid figure').forEach(figure => figure.addEventListener('click', () => openLightbox(Number(figure.dataset.lightboxIndex))));
  $('.lightbox-close', lightbox).addEventListener('click', closeLightbox);
  $('.lightbox-prev', lightbox).addEventListener('click', () => showImage(activeImage - 1));
  $('.lightbox-next', lightbox).addEventListener('click', () => showImage(activeImage + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showImage(activeImage - 1);
    if (event.key === 'ArrowRight') showImage(activeImage + 1);
  });

  const progress = $('#pageProgress');
  function updateProgress() {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
})();
