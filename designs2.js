// Preview only: variants 6-10. Each has its own page structure, filled with the content of the original page.
window.V = (function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; };
  var txt = function (s, r) { var e = $(s, r); return e ? e.textContent.trim().replace(/\s+/g, ' ') : ''; };
  var bare = function (s) { return s.replace(/^[^\p{L}\d«]+/u, ''); };
  var map = function (a, f) { return a.map(f).join(''); };

  function read() {
    var D = {};
    D.title = txt('.hero-title'); D.name = 'Анастасия Викторовна Майер'; D.exp = txt('.hero-experience');
    D.promise = txt('.hero-promise'); D.countries = txt('.hero-countries span:last-child');
    D.stats = $$('#stats .stat-item').map(function (e) { return { n: txt('.stat-number', e), l: bare(txt('.stat-label', e)) }; });
    D.dirs = $$('#directions .direction-card').map(function (e) { return { e: txt('.card-emoji', e), h: txt('h3', e), p: txt('p', e), u: e.getAttribute('href') }; });
    var list = function (sel, h) { return $$(sel).map(function (e) { return { h: bare(txt(h, e)), p: txt('p', e) }; }); };
    D.steps = list('#steps .step-card', 'h3'); D.parents = list('#parents .parent-card', 'h4'); D.guar = list('#guarantees .guarantee-card', 'h3');
    D.family = $('.family-card').innerHTML;
    D.faq = $$('#faq .faq-item').map(function (e) { return { q: txt('.faq-question span', e), a: $('.faq-answer-inner', e).innerHTML }; });
    D.programs = $$('#programs .program-item').map(function (e) { return { q: txt('.program-question span', e), a: $('.program-answer-inner', e).innerHTML }; });
    D.price = txt('#pricing .pricing-card p');
    var about = $('.about-text').cloneNode(true); $('.resume-buttons', about).remove();
    D.intro = about.firstElementChild.innerHTML; D.about = about.innerHTML;
    about.firstElementChild.remove(); D.aboutRest = about.innerHTML;
    D.contacts = $$('#contacts .contact-item').map(function (e) { return { l: txt('.contact-label', e), v: $('.contact-value', e).innerHTML }; });
    return D;
  }

  var acc = function (items) { return map(items, function (x) { return '<details><summary>' + esc(x.q) + '</summary><div>' + x.a + '</div></details>'; }); };
  var contacts = function (D) { return map(D.contacts, function (c) { return '<p><small>' + esc(c.l) + '</small> ' + c.v + '</p>'; }); };
  var CTA = '<a class="v-btn" href="#contact-form">Записаться на пробный урок</a>';
  var NOTE = 'Бесплатно, 30 минут. Онлайн, один на один';
  var IMG = '<img src="teacher.jpg" width="640" height="861" alt="Анастасия Викторовна Майер, репетитор по математике и информатике">';
  var th = function (i) { return 'photo-galery/thumbs/photo-' + i + '.jpg'; };

  var T = {};

  /* 6. Афиша */
  T[6] = function (D) {
    var fit = function (w, c) { return '<div class="fit ' + (c || '') + '" aria-hidden="true"><span>' + w + '</span></div>'; };
    var mq = ['Математика', 'Информатика', 'ВПР', 'ОГЭ', 'ЕГЭ', 'Python', 'Pascal', 'Робототехника'];
    var line = map(mq, function (x) { return '<span>' + x + '</span><i>✳</i>'; });
    return '<section class="p-hero"><h1 class="sr">' + esc(D.title) + '. ' + D.name + '</h1>' +
      '<div class="p-words">' + fit('МАТЕМАТИКА', 'd') + fit('ИНФОРМАТИКА', 'd') + fit('МАТЕ', 'm') + fit('МАТИКА', 'm') + fit('ИНФОР', 'm') + fit('МАТИКА', 'm') +
      '<div class="p-photo">' + IMG + '</div></div>' +
      '<div class="p-foot"><p><b>' + D.name + '</b>' + esc(D.exp) + '</p><p>' + esc(D.promise) + '</p><div>' + CTA + '<small>' + NOTE + '</small></div></div></section>' +
      '<div class="p-mq" aria-hidden="true"><div>' + line + line + line + '</div></div>' +
      '<section class="p-dirs" id="types"><h2 class="sr">Направления занятий</h2>' + map(D.dirs, function (d) { return '<a href="' + d.u + '"><b>' + esc(d.h) + '</b><span>' + esc(d.p) + '</span><i>→</i></a>'; }) + '</section>' +
      '<section class="p-stats"><h2 class="sr">Результаты</h2>' + map(D.stats, function (s) { return '<div><b>' + s.n + '</b><span>' + esc(s.l) + '</span></div>'; }) + '</section>' +
      '<section class="p-rev" id="reviews"><h2>' + fit('ОТЗЫВЫ') + '<span class="sr">Отзывы</span></h2><div class="p-slides" data-reviews></div></section>' +
      '<section class="p-steps" id="method"><h2 class="sr">Как проходят занятия</h2>' + map(D.steps, function (s, i) { return '<div><b>' + (i + 1) + '</b><h3>' + esc(s.h) + '</h3><p>' + esc(s.p) + '</p></div>'; }) + '</section>' +
      '<section class="p-about" id="about"><div class="p-pic">' + IMG + '</div><div class="p-txt"><h2>Обо мне</h2>' + D.about + '</div></section>' +
      '<section class="p-par"><h2>' + fit('РОДИТЕЛЯМ') + '<span class="sr">Родителям</span></h2><div class="p-cols">' + map(D.parents, function (x) { return '<div><h3>' + esc(x.h) + '</h3><p>' + esc(x.p) + '</p></div>'; }) + '</div><div class="p-fam">' + D.family + '</div></section>' +
      '<section class="p-price" id="pricing"><h2>Цены</h2><p class="big">' + esc(D.price) + '</p><div class="p-cols">' + map(D.guar, function (x) { return '<div><h3>' + esc(x.h) + '</h3><p>' + esc(x.p) + '</p></div>'; }) + '</div></section>' +
      '<section class="p-faq"><h2>Программы и вопросы</h2><div>' + acc(D.programs) + acc(D.faq) + '</div></section>' +
      '<section class="p-certs" id="certificates"><h2>Сертификаты и фото</h2><div class="v-strip" data-slot="certs"></div><div class="v-strip" data-slot="gallery"></div></section>' +
      '<section class="p-form" id="contact-form"><h2>Запишитесь<br>на пробный<br>урок</h2><div data-slot="form"></div></section>' +
      '<footer class="p-end" id="contacts"><div>' + contacts(D) + '</div>' + fit('МАЙЕР') + '</footer>';
  };

  /* 7. Орбита */
  T[7] = function (D) {
    var it = [th(1), '📐', 'π', th(2), '💻', 'x²', th(3), '🏆', '{ }', th(4), '🤖', '√', th(5), '🎓'];
    return '<section class="o-hero"><div class="o-ring" aria-hidden="true">' + map(it, function (x, i) {
        return '<span style="--i:' + i + ';--n:' + it.length + '" class="c' + i % 5 + '">' + (x.length > 9 ? '<img src="' + x + '" alt="">' : x) + '</span>'; }) + '</div>' +
      '<div class="o-mid"><div class="o-face">' + IMG + '</div><h1>' + esc(D.title) + '</h1><p>' + D.name + '. ' + esc(D.exp) + '</p>' + CTA + '<small>' + NOTE + '</small></div></section>' +
      '<p class="o-lead">' + esc(D.promise) + '</p>' +
      '<section class="o-stats"><h2 class="sr">Результаты</h2>' + map(D.stats, function (s, i) { return '<div class="c' + i % 5 + ' s' + i + '"><b>' + s.n + '</b><span>' + esc(s.l) + '</span></div>'; }) + '</section>' +
      '<section class="o-dirs" id="types"><h2>Листайте и выбирайте направление</h2><div class="o-deck">' + map(D.dirs, function (d, i) { return '<a class="c' + i % 5 + '" href="' + d.u + '"><i>' + d.e + '</i><b>' + esc(d.h) + '</b><span>' + esc(d.p) + '</span></a>'; }) + '</div></section>' +
      '<section class="o-path" id="method"><h2>Как проходят занятия</h2><div><svg viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 210C130 60 270 60 400 150S690 270 800 150 1070 30 1200 120"/></svg>' + map(D.steps, function (s, i) { return '<article><b class="c' + i + '">' + (i + 1) + '</b><h3>' + esc(s.h) + '</h3><p>' + esc(s.p) + '</p></article>'; }) + '</div></section>' +
      '<section class="o-rev" id="reviews"><h2>Что говорят родители и ученики</h2><div data-reviews></div></section>' +
      '<section class="o-about" id="about"><h2>Обо мне</h2><div>' + D.about + '</div></section>' +
      '<section class="o-par"><h2>Родителям</h2><div class="o-pills">' + map(D.parents, function (x, i) { return '<div class="c' + i + '"><h3>' + esc(x.h) + '</h3><p>' + esc(x.p) + '</p></div>'; }) + '</div><div class="o-fam">' + D.family + '</div></section>' +
      '<section class="o-ask"><h2>Спросите</h2><div class="o-q" role="group" aria-label="Вопросы">' + map(D.faq, function (x, i) { return '<button type="button" data-q="' + i + '">' + esc(x.q) + '</button>'; }) + '</div><div class="o-a" aria-live="polite"></div></section>' +
      '<section class="o-price" id="pricing"><h2>Цены</h2><p>' + esc(D.price) + '</p><div>' + map(D.guar, function (x) { return '<div><h3>' + esc(x.h) + '</h3><p>' + esc(x.p) + '</p></div>'; }) + '</div></section>' +
      '<section class="o-prog"><h2>Программы подробно</h2>' + acc(D.programs) + '</section>' +
      '<section class="o-certs" id="certificates"><h2>Сертификаты и фото</h2><div class="v-strip" data-slot="certs"></div><div class="v-strip" data-slot="gallery"></div></section>' +
      '<section class="o-form" id="contact-form"><h2>Запишитесь на пробный урок</h2><div data-slot="form"></div></section>' +
      '<footer class="o-end" id="contacts">' + contacts(D) + '</footer>';
  };

  /* 8. Переписка */
  T[8] = function (D) {
    var me = function (t, id) { return '<div class="m me"' + (id ? ' id="' + id + '"' : '') + '><p>' + t + '</p></div>'; };
    var her = function (h, c) { return '<div class="m her ' + (c || '') + '">' + h + '</div>'; };
    var day = function (t) { return '<div class="c-day"><span>' + t + '</span></div>'; };
    var nav = [['about', '👋', 'Знакомство', 'Кто я и чему учу'], ['types', '📐', 'Направления', 'Математика, информатика, ОГЭ, ЕГЭ'], ['method', '🗓', 'Как проходят занятия', 'Три шага, начинаем с пробного'],
      ['reviews', '⭐️', 'Отзывы', 'Что пишут родители и ученики'], ['parents-chat', '👨‍👩‍👧', 'Родителям', 'Отчёты и личный кабинет'], ['certificates', '🎓', 'Сертификаты', 'Диплом и курсы'], ['pricing', '💬', 'Цены и вопросы', 'Условия и гарантии'], ['contact-form', '✍️', 'Записаться', NOTE]];
    return '<div class="c-app"><aside><div class="c-me">Сообщения</div>' + map(nav, function (n) { return '<a href="#' + n[0] + '"><i>' + n[1] + '</i><b>' + n[2] + '</b><span>' + n[3] + '</span></a>'; }) + '</aside>' +
      '<div class="c-main"><header class="c-top"><div class="c-ava">' + IMG + '</div><div><b>' + D.name + '</b><h1>' + esc(D.title) + '</h1></div><a class="v-btn" href="#contact-form">Записаться</a></header>' +
      '<div class="c-log">' + day('Знакомство') + me('Здравствуйте! Ищу репетитора для ребёнка. Расскажите о себе', 'about') +
      her('<div class="c-pic">' + IMG + '</div><p>Здравствуйте! ' + D.intro + '</p>') + her('<p>' + esc(D.promise) + '</p>') +
      me('А какие результаты?') + her('<div class="c-nums">' + map(D.stats, function (s) { return '<div><b>' + s.n + '</b><span>' + esc(s.l) + '</span></div>'; }) + '</div>', 'wide') +
      day('Направления') + me('Чему вы учите?', 'types') + her('<p>Выбирайте, внутри программа и примеры разборов:</p><div class="c-keys">' + map(D.dirs, function (d) { return '<a href="' + d.u + '"><i>' + d.e + '</i><b>' + esc(d.h) + '</b><span>' + esc(d.p) + '</span></a>'; }) + '</div>', 'wide') +
      day('Занятия') + me('Как всё проходит?', 'method') + map(D.steps, function (s, i) { return her('<p><b>' + (i + 1) + '. ' + esc(s.h) + '</b><br>' + esc(s.p) + '</p>'); }) +
      day('Отзывы') + me('Можно почитать отзывы?', 'reviews') + '<div data-reviews></div>' +
      day('Родителям') + me('А как я узнаю, что происходит на уроках?', 'parents-chat') + map(D.parents, function (x) { return her('<p><b>' + esc(x.h) + '</b><br>' + esc(x.p) + '</p>'); }) + her('<div class="c-fam">' + D.family + '</div>', 'wide') +
      day('Опыт') + me('Какое у вас образование и опыт?', 'certificates') + her('<div class="c-fam">' + D.aboutRest + '</div>', 'wide') + her('<div class="v-strip" data-slot="certs"></div>', 'wide') + her('<div class="v-strip" data-slot="gallery"></div>', 'wide') +
      day('Цены и вопросы') + me('Сколько стоит занятие?', 'pricing') + her('<p>' + esc(D.price) + '</p>') + map(D.guar, function (x) { return her('<p><b>' + esc(x.h) + '</b><br>' + esc(x.p) + '</p>'); }) +
      map(D.faq, function (x) { return me(esc(x.q)) + her('<p>' + x.a + '</p>'); }) + me('Есть подробные программы?') + her(acc(D.programs), 'wide') +
      day('Запись') + me('Хочу записаться') + '<div class="m her wide" id="contact-form"><p><b>Отлично! Оставьте контакты, и я напишу вам</b></p><div data-slot="form"></div></div>' + '<div class="m her" id="contacts">' + contacts(D) + '</div></div>' +
      '<nav class="c-quick" aria-label="Быстрые вопросы">' + map(nav, function (n) { return '<a href="#' + n[0] + '">' + n[2] + '</a>'; }) + '</nav></div></div>';
  };

  /* 9. Письмо */
  T[9] = function (D) {
    var lead = function (a) { return '<ul class="l-lead">' + a + '</ul>'; };
    return '<article class="l"><nav aria-label="Разделы"><a href="#types">Программы</a><a href="#reviews">Отзывы</a><a href="#pricing">Условия</a><a href="#contact-form">Записаться</a></nav>' +
      '<h1 class="sr">' + D.name + '. ' + esc(D.title) + '</h1>' +
      '<p class="l-big">Здравствуйте! Я <span class="l-face">' + IMG + '</span> Анастасия Майер. Больше 25 лет учу школьников <a href="/matematika">📐 математике</a> и <a href="/informatika">💻 информатике</a>. Помогу закрыть пробелы, начать писать на <mark>Python</mark> и подготовиться к <mark>ВПР</mark>, <a href="/oge-matematika">✏️ ОГЭ</a> и <a href="/ege-informatika">🏆 ЕГЭ</a>.</p>' +
      '<p class="l-big l-cta"><a href="#contact-form">Запишитесь на пробный урок →</a><small>' + NOTE + '</small></p>' +
      '<section id="types"><h2>Чему учу</h2>' + lead(map(D.dirs, function (d) { return '<li><a href="' + d.u + '"><b>' + esc(d.h) + '</b><i></i><span>' + esc(d.p) + '</span></a></li>'; })) + '</section>' +
      '<figure class="l-photo"><img src="photo-galery/photo-1.jpg" loading="lazy" alt="Анастасия Викторовна с учениками на фестивале робототехники"><figcaption>С учениками на фестивале робототехники</figcaption></figure>' +
      '<section id="method"><h2>Как мы будем заниматься</h2>' + map(D.steps, function (s, i) { return '<p><b>' + ['Сначала', 'Потом', 'И дальше'][i] + ': ' + esc(s.h.charAt(0).toLowerCase() + s.h.slice(1)) + '.</b> ' + esc(s.p) + '</p>'; }) + '</section>' +
      '<section><h2>Коротко в цифрах</h2>' + lead(map(D.stats, function (s) { return '<li><span>' + esc(s.l) + '</span><i></i><b>' + s.n + '</b></li>'; })) + '</section>' +
      '<section id="reviews" class="l-rev"><h2>Что пишут родители и ученики</h2><div data-reviews></div></section>' +
      '<section id="about"><h2>Немного о себе</h2>' + D.about + '</section>' +
      '<section><h2>Если вы родитель</h2>' + map(D.parents, function (x) { return '<p><b>' + esc(x.h) + '.</b> ' + esc(x.p) + '</p>'; }) + '<div class="l-fam">' + D.family + '</div></section>' +
      '<section id="pricing"><h2>Условия</h2><p>' + esc(D.price) + '</p>' + map(D.guar, function (x) { return '<p><b>' + esc(x.h) + '.</b> ' + esc(x.p) + '</p>'; }) + '</section>' +
      '<section><h2>Отвечаю на частые вопросы</h2>' + map(D.faq, function (x) { return '<p><b>' + esc(x.q) + '</b> ' + x.a + '</p>'; }) + '</section>' +
      '<section><h2>Программы подробно</h2>' + acc(D.programs) + '</section>' +
      '<section id="certificates"><h2>Дипломы и сертификаты</h2><div class="v-strip" data-slot="certs"></div><div class="v-strip" data-slot="gallery"></div></section>' +
      '<section id="contact-form"><h2>Напишите мне</h2><div data-slot="form"></div></section>' +
      '<p class="l-sign">Анастасия Майер</p><footer id="contacts">' + contacts(D) + '</footer></article>';
  };

  /* 10. Рабочий стол */
  T[10] = function (D) {
    var win = function (t, body, cls, id) { return '<section class="w ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="w-bar"><i></i><i></i><i></i><b>' + t + '</b></div><div class="w-in">' + body + '</div></section>'; };
    return '<header class="d-menu"><b>А. Майер</b><nav><a href="#about">Обо мне</a><a href="#types">Программы</a><a href="#reviews">Отзывы</a><a href="#pricing">Цены</a><a href="#contact-form">Записаться</a></nav><time></time></header>' +
      '<div class="d-desk">' +
      win('привет.txt', '<h1>' + esc(D.title) + '</h1><p><b>' + D.name + '</b><br>' + esc(D.exp) + '</p><p>' + esc(D.promise) + '</p>' + CTA + '<small>' + NOTE + '</small>', 'w-hi') +
      win('анастасия.jpg', IMG, 'w-pic') +
      win('урок.py', '<pre>&gt;&gt;&gt; предметы = [<s>"математика"</s>, <s>"информатика"</s>]\n&gt;&gt;&gt; <u>for</u> п <u>in</u> предметы:\n...     <u>print</u>(п, <s>"- разберёмся!"</s>)\n\nматематика - разберёмся!\nинформатика - разберёмся!\n&gt;&gt;&gt; <em></em></pre>', 'w-py') +
      '<nav class="d-icons" id="types" aria-label="Направления занятий">' + map(D.dirs, function (d) { return '<a href="' + d.u + '"><i>' + d.e + '</i><span>' + esc(d.h) + '</span></a>'; }) + '</nav></div>' +
      '<div class="d-grid">' +
      win('результаты.xls', '<table><tr><th></th><th>A</th><th>B</th></tr>' + map(D.stats, function (s, i) { return '<tr><th>' + (i + 1) + '</th><td>' + esc(s.l) + '</td><td>' + s.n + '</td></tr>'; }) + '</table>', 'g5 y') +
      win('Мастер установки знаний', '<div class="d-wiz"></div>', 'g7 b', 'method') +
      win('Почта: отзывы', '<div class="d-mail"><div class="d-list" role="group" aria-label="Письма"></div><div class="d-read" aria-live="polite"></div></div>', 'g12 p', 'reviews') +
      win('обо мне.doc', D.about, 'g7', 'about') +
      win('Родителям', map(D.parents, function (x) { return '<p><b>' + esc(x.h) + '.</b> ' + esc(x.p) + '</p>'; }), 'g5 g') +
      win('Личный кабинет', D.family, 'g7 y') +
      win('Внимание: цены', '<div class="d-alert"><i>!</i><p>' + esc(D.price) + '</p></div>' + map(D.guar, function (x) { return '<p>☑ <b>' + esc(x.h) + '.</b> ' + esc(x.p) + '</p>'; }) + '<a class="v-btn" href="#contact-form">ОК, записаться</a>', 'g5 r', 'pricing') +
      win('Справка', acc(D.faq), 'g6 b') + win('Программы', acc(D.programs), 'g6 p') +
      win('Папка: сертификаты и фото', '<div class="v-strip" data-slot="certs"></div><div class="v-strip" data-slot="gallery"></div>', 'g12', 'certificates') +
      win('Новая запись', '<div data-slot="form"></div>', 'g7 y', 'contact-form') +
      win('контакты.vcf', contacts(D), 'g5 g', 'contacts') + '</div>';
  };

  function fitAll() {
    $$('.fit').forEach(function (f) {
      var s = f.firstElementChild; s.style.fontSize = '100px';
      if (s.offsetWidth) s.style.fontSize = (100 * (f.clientWidth - 2 * parseFloat(getComputedStyle(f).paddingLeft)) / s.offsetWidth) + 'px';
    });
  }

  function reviews(n) {
    var data = $$('#orig .review-card').map(function (c) { return { t: txt('.review-text', c), n: txt('.review-name', c), d: txt('.review-detail', c) }; });
    if (!data.length) return false;
    if (n === 10) {
      var list = $('.d-list'), rd = $('.d-read');
      var open = function (i) {
        rd.innerHTML = '<p><b>' + esc(data[i].n) + '</b><br><small>' + esc(data[i].d) + '</small></p><p>' + esc(data[i].t) + '</p>';
        $$('button', list).forEach(function (b, k) { b.classList.toggle('on', k === i); });
      };
      list.innerHTML = map(data, function (r, i) { return '<button type="button"><b>' + esc(r.n) + '</b><span>' + esc(r.t.slice(0, 60)) + '…</span></button>'; });
      $$('button', list).forEach(function (b, i) { b.onclick = function () { open(i); }; });
      open(0);
    } else {
      $('[data-reviews]').innerHTML = map(data, function (r) {
        var who = '<b>' + esc(r.n) + '</b><span>' + esc(r.d) + '</span>';
        return n === 8 ? '<div class="m her"><small class="c-fwd">Отзыв: ' + esc(r.n) + ', ' + esc(r.d) + '</small><p>' + esc(r.t) + '</p></div>'
          : '<blockquote class="' + (r.t.length > 330 ? 'long' : '') + '"><p>' + esc(r.t) + '</p><footer>' + who + '</footer></blockquote>';
      });
    }
    return true;
  }

  function extras(n, D) {
    if (n === 7) {
      var a = $('.o-a'), bs = $$('.o-q button');
      var ask = function (i) { a.innerHTML = '<h3>' + esc(D.faq[i].q) + '</h3><p>' + D.faq[i].a + '</p>'; bs.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); }); };
      bs.forEach(function (b, i) { b.onclick = function () { ask(i); }; }); ask(0);
    }
    if (n === 10) {
      var z = 5;
      if (matchMedia('(pointer: fine) and (min-width: 1000px)').matches) $$('.d-desk .w').forEach(function (w) {
        var x = 0, y = 0, bar = $('.w-bar', w);
        w.addEventListener('pointerdown', function () { w.style.zIndex = ++z; });
        bar.addEventListener('pointerdown', function (e) {
          var sx = e.clientX - x, sy = e.clientY - y; bar.setPointerCapture(e.pointerId); e.preventDefault();
          bar.onpointermove = function (m) { x = m.clientX - sx; y = Math.max(m.clientY - sy, -w.offsetTop); w.style.transform = 'translate(' + x + 'px,' + y + 'px)'; };
          bar.onpointerup = bar.onpointercancel = function () { bar.onpointermove = null; };
        });
      });
      var wz = $('.d-wiz'), k = 0;
      var step = function () {
        wz.innerHTML = '<div class="d-prog"><i style="width:' + Math.round((k + 1) / 3 * 100) + '%"></i></div><small>Шаг ' + (k + 1) + ' из 3</small><h3>' + esc(D.steps[k].h) + '</h3><p>' + esc(D.steps[k].p) + '</p><div class="d-nav"><button type="button"' + (k ? '' : ' disabled') + '>Назад</button>' + (k < 2 ? '<button type="button">Далее</button>' : '<a class="v-btn" href="#contact-form">Готово, записаться</a>') + '</div>';
        var b = $$('button', wz); b[0].onclick = function () { k--; step(); }; if (b[1]) b[1].onclick = function () { k++; step(); };
      };
      step();
      var tick = function () { $('.d-menu time').textContent = new Date().toLocaleTimeString('ru', { hour: '2-digit', minute: '2-digit' }); };
      tick(); setInterval(tick, 20000);
    }
  }

  function build(n) {
    var D = read(), root = document.documentElement;
    var form = $('#trialForm'), certs = $$('.certificate-preview'), gal = $$('.photo-gallery-item');
    var orig = document.createElement('div'); orig.id = 'orig'; orig.hidden = true;
    $$('body > section').forEach(function (s) { orig.appendChild(s); });
    $('.footer').hidden = true;
    $$('[id]', orig).forEach(function (e) { if (e.tagName === 'SECTION') e.removeAttribute('id'); });
    var main = document.createElement('main'); main.className = 'v v' + n; main.innerHTML = T[n](D);
    document.body.insertBefore(orig, document.body.firstChild); $('#header').after(main);
    var put = function (k, els) { var s = $('[data-slot=' + k + ']', main); els.forEach(function (e) { e.classList.remove('reveal'); s.appendChild(e); }); };
    put('form', [form]); put('certs', certs); put('gallery', gal);
    root.setAttribute('data-theme', 'light');
    new MutationObserver(function () { if (root.getAttribute('data-theme') !== 'light') root.setAttribute('data-theme', 'light'); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    extras(n, D);
    var rv = $('[data-reviews], .d-read', main); if (rv) rv.innerHTML = '<p>Загрузка отзывов...</p>';
    var tries = 0, t = setInterval(function () { if (reviews(n) || ++tries > 60) clearInterval(t); }, 250);
    fitAll(); document.fonts.load('700 100px Oswald', 'МЙФ').then(fitAll); document.fonts.addEventListener('loadingdone', fitAll); addEventListener('load', fitAll); addEventListener('resize', fitAll);
  }
  return { build: build };
})();
