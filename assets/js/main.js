(function () {
  var root = document.documentElement;

  /* ---------- Dark mode toggle ---------- */
  var themeBtn = document.querySelector('.theme-btn');
  function isDark() {
    var t = root.dataset.theme;
    if (t) return t === 'dark';
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
  }
  themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* ---------- Nav: border on scroll + active section ---------- */
  var nav = document.querySelector('.nav');
  var links = Array.prototype.slice.call(nav.querySelectorAll('li a'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 120);
    var current = null;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top < 120) current = i;
    });
    links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- News: show older ---------- */
  var news = document.querySelector('.news');
  var moreBtn = document.querySelector('[data-more]');
  if (!news.querySelector('.extra')) moreBtn.hidden = true;
  moreBtn.addEventListener('click', function () {
    var open = news.classList.toggle('open');
    moreBtn.textContent = open ? 'Show less' : 'Show older news';
  });


  /* ---------- Keep each author's name on one line ("Jinyuan Li" never splits) ---------- */
  document.querySelectorAll('.pub .authors').forEach(function (el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace(/([^,\s]) (?=[^\s])/g, '$1\u00A0');
  });
})();
