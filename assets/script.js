const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
$('#year').textContent = new Date().getFullYear();

$('#menuToggle').addEventListener('click', () => $('#nav').classList.toggle('open'));
$$('#nav a').forEach(a => a.addEventListener('click', () => $('#nav').classList.remove('open')));

$$('.filter').forEach(button => button.addEventListener('click', () => {
  $$('.filter').forEach(item => item.classList.toggle('active', item === button));
  const category = button.dataset.filter;
  $$('.project-card').forEach(card => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
  });
}));

const details = {
  plan: {
    title: 'Планировка',
    text: 'Работаем с логикой пространства: изучаем исходный план, ваши привычки и необходимые сценарии жизни.',
    items: ['Анализ исходной планировки', 'Варианты расстановки мебели и зонирования', 'Финальное планировочное решение']
  },
  interior: {
    title: 'Дизайн интерьера',
    text: 'Подбираем визуальное направление и материалы, чтобы интерьер был цельным и подходил именно вам.',
    items: ['Концепция и референсы', 'Цвета, материалы и освещение', 'Подбор мебели и основных элементов']
  },
  full: {
    title: 'Полный проект',
    text: 'Комплексная работа, в которой планировка, визуальная концепция и технические решения развиваются вместе.',
    items: ['Планировочное решение', 'Дизайн-концепция и визуализации', 'Рабочая документация в согласованном составе']
  }
};
const dialog = $('#serviceDialog');
$$('.service').forEach(button => button.addEventListener('click', () => {
  const item = details[button.dataset.service];
  $('#dialogTitle').textContent = item.title;
  $('#dialogText').textContent = item.text;
  $('#dialogList').innerHTML = item.items.map(text => `<li>${text}</li>`).join('');
  dialog.showModal();
}));
$('#dialogClose').addEventListener('click', () => dialog.close());
$('#dialogContact').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
