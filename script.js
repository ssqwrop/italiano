// ---------- ОБЩИЕ ДАННЫЕ ----------
const CONTACTS = `
  <p>📍 Астраханская область, ул. Савушкина, 24А</p>
  <p>📞 +7 (8512) 54-17-00</p>
  <p>🕒 Режим работы: пн, вт, чт — 11:00–23:00;<br>
     пт–вс — 11:00–00:00.</p>
`;

// ---------- ВСТАВКА ШАПКИ И НАВИГАЦИИ ----------
function renderHeader() {
  const current = location.pathname.split('/').pop() || 'index.html';

  const links = [
    { href: 'index.html',   label: 'О нас',          cls: '' },
    { href: 'menu.html',    label: 'Меню',           cls: '' },
    { href: 'gallery.html', label: 'Фото помещения', cls: 'bordo' },
    { href: 'contacts.html',label: 'Контакты',       cls: 'bordo' },
  ];

  const navHTML = links.map(l => {
    const active = (l.href === current) ? ' active' : '';
    return `<a href="${l.href}" class="${l.cls}${active}">${l.label}</a>`;
  }).join('');

  const header = document.getElementById('site-header');
  const nav = document.getElementById('site-nav');

  if (header) {
    header.className = 'header';
    header.innerHTML = `
      <div class="logo"><img src="img/Логотип.png" alt="Итальяно пиццерия"></div>
      <div class="contacts-mini">${CONTACTS}</div>
    `;
  }
  if (nav) {
    nav.className = 'nav';
    nav.innerHTML = navHTML;
  }
}

// ---------- ЛАЙТБОКС ----------
function initLightbox() {
  // создаём разметку один раз
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = `
    <button class="lightbox-close" aria-label="Закрыть">×</button>
    <img src="" alt="">
  `;
  document.body.appendChild(lb);

  const lbImg = lb.querySelector('img');
  const lbClose = lb.querySelector('.lightbox-close');

  // все кликабельные фото
  document.querySelectorAll('.menu-photo img, .gallery .frame img')
    .forEach(img => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lb.classList.add('open');
      });
    });

  // закрытие: клик по фону, крестику, Esc
  lb.addEventListener('click', e => {
    if (e.target === lb || e.target === lbClose) lb.classList.remove('open');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') lb.classList.remove('open');
  });
}

// ---------- ЗАПУСК ----------
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  initLightbox();
});