// Preview only: switches between design variants of the home page.
(function () {
  var NAMES = ['Как сейчас', 'Светлый', 'Тетрадь', 'Плитки', 'Доска'];
  var root = document.documentElement;
  var q = parseInt(new URLSearchParams(location.search).get('d'), 10);
  var saved = 0;
  try { saved = parseInt(localStorage.getItem('design'), 10); } catch (e) {}
  var cur = q >= 1 && q <= NAMES.length ? q : (saved >= 1 && saved <= NAMES.length ? saved : 1);
  if (cur > 1) root.setAttribute('data-design', cur);

  function go(n) {
    n = (n - 1 + NAMES.length) % NAMES.length + 1;
    try { localStorage.setItem('design', n); } catch (e) {}
    location.href = location.pathname + '?d=' + n;
  }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html) e.innerHTML = html;
    return e;
  }

  function transform() {
    var content = document.querySelector('.hero-content');
    var text = el('div', 'hero-text');
    [].slice.call(content.children).forEach(function (c) {
      if (!c.classList.contains('hero-photo')) text.appendChild(c);
    });
    text.appendChild(el('p', 'hero-note', 'Бесплатно, 30 минут. Онлайн, один на один'));
    content.insertBefore(text, content.firstChild);
    if (cur === 5) {
      document.getElementById('hero').appendChild(el('div', 'board',
        '<span>a² + b² = c²</span><span>D = b² − 4ac</span><span>for i in range(10):</span><span>S = πr²</span>' +
        '<svg viewBox="0 0 200 160" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 128h176M100 150V10M182 122l7 6-7 6M94 17l6-8 6 8M48 18c14 76 34 109 52 110 18-1 38-34 52-110"/></svg>'));
      document.querySelector('.board').setAttribute('aria-hidden', 'true');
    }
    var order = ['hero', 'stats', 'directions', 'reviews', 'steps', 'about', 'trial', 'audience', 'programs', 'method',
      'parents', 'certificates', 'types', 'format', 'myths', 'pricing', 'guarantees', 'faq', 'contact-form', 'contacts', 'photo-gallery'];
    var prev = null;
    order.forEach(function (id) {
      var s = document.getElementById(id);
      if (prev) prev.after(s);
      prev = s;
    });
  }

  function bar() {
    var b = el('div', 'design-bar');
    b.setAttribute('role', 'group');
    b.setAttribute('aria-label', 'Вариант дизайна');
    b.appendChild(el('span', 'design-name', NAMES[cur - 1]));
    NAMES.forEach(function (n, i) {
      var x = el('button', i + 1 === cur ? 'on' : '', String(i + 1));
      x.type = 'button';
      x.title = n;
      x.setAttribute('aria-label', 'Дизайн ' + (i + 1) + ': ' + n);
      x.addEventListener('click', function () { go(i + 1); });
      b.appendChild(x);
    });
    document.body.appendChild(b);
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (cur > 1) transform();
    if (!/[?&]nobar/.test(location.search)) bar();
  });
})();
