'use strict';
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', function () {
  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    };
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.hub-nav')) setOpen(false); });
    window.matchMedia('(min-width: 761px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Search + category filter (only on list pages)
  var search = document.getElementById('search');
  var category = document.getElementById('category');
  var count = document.getElementById('count');
  if (!search || !category || !count) return;
  function filter() {
    var q = search.value.trim().toLowerCase(), c = category.value, n = 0;
    document.querySelectorAll('[data-search]').forEach(function (card) {
      var show = card.dataset.search.toLowerCase().indexOf(q) !== -1 && (!c || card.dataset.category === c);
      card.hidden = !show;
      if (show) n++;
    });
    count.textContent = n ? n + ' results' : 'No matching results';
  }
  search.addEventListener('input', filter);
  category.addEventListener('change', filter);
  filter();
});
