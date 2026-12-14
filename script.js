/* Creative VIP Marketing — site interactions */
(function () {
  'use strict';
  var WHATSAPP_NUMBER = '201276674634';
  document.documentElement.classList.remove('no-js');

  // Mobile navigation
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');
  function closeNav() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'فتح القائمة');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
  }

  // Header shadow on scroll
  var header = document.querySelector('.site-header');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 10); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('visible'); });
  }

  // Count-up stats
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target, target = +el.dataset.count, suffix = el.dataset.suffix || '', start = null;
        var step = function (ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / 1400, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        co.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  }

  // Lead form -> WhatsApp
  var form = document.getElementById('leadForm');
  var errorBox = document.getElementById('formError');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var F = form.elements;
      var name = F.name.value.trim();
      var phone = F.phone.value.trim().replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); });
      var business = F.business.value.trim();
      var service = F.service.value;
      var message = F.message.value.trim();

      [F.name, F.phone, F.service].forEach(function (f) { f.classList.remove('invalid'); });
      var errors = [];
      if (name.length < 2) { errors.push('اكتب اسمك'); F.name.classList.add('invalid'); }
      if (!/^[+0-9\s-]{8,}$/.test(phone)) { errors.push('اكتب رقم موبايل صحيح'); F.phone.classList.add('invalid'); }
      if (!service) { errors.push('اختار الخدمة'); F.service.classList.add('invalid'); }
      if (errors.length) {
        errorBox.textContent = 'من فضلك: ' + errors.join('، ') + '.';
        errorBox.hidden = false;
        return;
      }
      errorBox.hidden = true;

      var lines = [
        'أهلاً Creative VIP Marketing 👋',
        'عايز استشارة مجانية:',
        '• الاسم: ' + name,
        '• الموبايل: ' + phone
      ];
      if (business) lines.push('• النشاط: ' + business);
      lines.push('• الخدمة: ' + service);
      if (message) lines.push('• التفاصيل: ' + message);

      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      var win = window.open(url, '_blank', 'noopener,noreferrer');
      if (!win) window.location.href = url;
      form.reset();
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
