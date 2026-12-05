/* =====================================================================
   Ortak Header & Footer
   ===================================================================== */
(function () {
  'use strict';
  var S = window.Store, D = S.get(), cfg = D.settings, esc = S.fmt.esc;
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var root = document.body.getAttribute('data-root') || '';

  var MENU = [
    { t: 'Ana Sayfa', h: 'index.html' },
    { t: 'Hakkımızda', h: 'about.html' },
    { t: 'Misyon & Vizyon', h: 'mission-vision.html' },
    { t: 'Eğitimlerimiz', h: 'courses.html', sub: [
      { t: 'Genel İngilizce (A1 – C2)', h: 'general-english.html' },
      { t: 'Konuşma Dersleri', h: 'speaking-classes.html' },
      { t: 'Sınav Hazırlık (YDT · YDS · IELTS)', h: 'exam-preparation.html' },
      { t: 'Tüm Eğitimler', h: 'courses.html' }
    ] },
    { t: 'Birimlerimiz', h: 'instructors.html', sub: [
      { t: 'Akademik Kadro', h: 'instructors.html' },
      { t: 'Seviye Tespit Merkezi', h: 'placement-test.html' },
      { t: 'Öğrenci İşleri & SSS', h: 'student-services.html' }
    ] },
    { t: 'Duyurular', h: 'announcements.html' },
    { t: 'Rakamlarla Biz', h: 'statistics.html' },
    { t: 'İletişim', h: 'contact.html' }
  ];
  // Detay sayfaları ilgili ana menüyü aktif gösterir
  var ALIAS = { 'course-details.html': 'courses.html' };
  var current = ALIAS[page] || page;

  function isActive(item) {
    if (item.h === current) return true;
    return !!(item.sub && item.sub.some(function (s) { return s.h === current; }));
  }

  function logo(dark) {
    return '<span class="brand-logo' + (dark ? ' brand-logo--light' : '') + '">' +
      '<svg viewBox="0 0 48 48" aria-hidden="true" width="44" height="44"><path d="M8 6h32a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H22l-10 8v-8H8a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="#2b59c3"/>' +
      '<path d="M17 14h15v4H21.5v4H30v4h-8.5v7H17z" fill="#fff"/><circle cx="37" cy="30" r="3" fill="#e63946"/></svg>' +
      '<span class="brand-text" lang="en"><b>Fluentia</b><small>English Academy</small></span></span>';
  }

  var desktop = MENU.map(function (m) {
    var cls = [];
    if (m.sub) cls.push('menu-item-has-children');
    if (isActive(m)) cls.push('active');
    var a = '<a href="' + root + m.h + '"' + (isActive(m) ? ' aria-current="page"' : '') + (m.sub ? ' aria-haspopup="true"' : '') + '>' + m.t + '</a>';
    var sub = m.sub ? '<ul>' + m.sub.map(function (s) {
      return '<li' + (s.h === current ? ' class="active"' : '') + '><a href="' + root + s.h + '">' + s.t + '</a></li>';
    }).join('') + '</ul>' : '';
    return '<li' + (cls.length ? ' class="' + cls.join(' ') + '"' : '') + '>' + a + sub + '</li>';
  }).join('');

  var mobile = MENU.map(function (m) {
    if (!m.sub) return '<li><a href="' + root + m.h + '">' + m.t + '</a></li>';
    return '<li><a href="#">' + m.t + '</a><ul class="sub-menu">' + m.sub.map(function (s) {
      return '<li><a href="' + root + s.h + '">' + s.t + '</a></li>';
    }).join('') + '</ul></li>';
  }).join('') + '<li><a href="' + root + 'admin/login.html">Yönetim Paneli</a></li>';

  var header =
    '<div class="top-strip"><div class="container-fluid d-flex flex-wrap justify-content-between align-items-center">' +
      '<span><i class="ti-location-pin"></i> ' + esc(cfg.address) + '</span>' +
      '<span class="d-none d-xl-inline"><i class="ti-time"></i> ' + esc(cfg.hours) + '</span>' +
      '<span><a href="tel:' + cfg.phone.replace(/\s/g, '') + '"><i class="ti-mobile"></i> ' + esc(cfg.phone) + '</a></span>' +
    '</div></div>' +
    '<header id="navigation" class="navbar-light bg-faded site-navigation">' +
      '<div class="container-fluid"><div class="row">' +
        '<div class="col-20 align-self-center"><div class="site-logo"><a href="' + root + 'index.html" aria-label="' + esc(cfg.siteName) + ' ana sayfa">' + logo(false) + '</a></div></div>' +
        '<div class="col-60 d-flex"><nav id="main-menu" aria-label="Ana menü"><ul>' + desktop + '</ul></nav></div>' +
        '<div class="col-20 d-none d-xl-block text-end align-self-center">' +
          '<a href="' + root + 'admin/login.html" class="header-btn"><i class="ti-lock"></i> Yönetim</a>' +
          '<a href="' + root + 'placement-test.html" class="btn_one">Seviyeni Öğren</a>' +
        '</div>' +
        '<ul class="mobile_menu">' + mobile + '</ul>' +
      '</div></div>' +
    '</header>';

  var soc = cfg.social || {};
  var socialLinks = [
    ['instagram', 'fa-brands fa-instagram', 'Instagram'], ['youtube', 'fa-brands fa-youtube', 'YouTube'],
    ['linkedin', 'fa-brands fa-linkedin-in', 'LinkedIn'], ['x', 'fa-brands fa-x-twitter', 'X (Twitter)']
  ].filter(function (s) { return soc[s[0]]; }).map(function (s) {
    return '<li><a href="' + esc(soc[s[0]]) + '" target="_blank" rel="noopener" aria-label="' + s[2] + '"><i class="' + s[1] + '"></i></a></li>';
  }).join('');

  var footer =
    '<footer class="footer section-padding site-footer">' +
      '<div class="container"><div class="row">' +
        '<div class="col-lg-4 col-sm-6 col-xs-12"><div class="single_footer">' +
          '<a href="' + root + 'index.html" aria-label="Ana sayfa">' + logo(true) + '</a>' +
          '<p class="mt-3">' + esc(cfg.about) + '</p>' +
          '<div class="social_profile"><ul>' + socialLinks + '</ul></div>' +
        '</div></div>' +
        '<div class="col-lg-2 col-sm-6 col-xs-12"><div class="single_footer"><h4>Kurumsal</h4><ul>' +
          '<li><a href="' + root + 'about.html">Hakkımızda</a></li>' +
          '<li><a href="' + root + 'mission-vision.html">Misyon & Vizyon</a></li>' +
          '<li><a href="' + root + 'instructors.html">Akademik Kadro</a></li>' +
          '<li><a href="' + root + 'announcements.html">Duyurular</a></li>' +
          '<li><a href="' + root + 'statistics.html">Rakamlarla Biz</a></li>' +
          '<li><a href="' + root + 'contact.html">İletişim</a></li>' +
          '<li><a href="' + root + 'admin/login.html"><i class="ti-lock"></i> Yönetim Paneli</a></li>' +
        '</ul></div></div>' +
        '<div class="col-lg-2 col-sm-6 col-xs-12"><div class="single_footer"><h4>Eğitimler</h4><ul>' +
          '<li><a href="' + root + 'general-english.html">Genel İngilizce A1–C2</a></li>' +
          '<li><a href="' + root + 'speaking-classes.html">Konuşma Dersleri</a></li>' +
          '<li><a href="' + root + 'course-details.html?id=ydt">YDT Hazırlık</a></li>' +
          '<li><a href="' + root + 'course-details.html?id=yds">YDS / e-YDS</a></li>' +
          '<li><a href="' + root + 'course-details.html?id=ielts">IELTS Academic</a></li>' +
          '<li><a href="' + root + 'placement-test.html">Seviye Tespit Sınavı</a></li>' +
        '</ul></div></div>' +
        '<div class="col-lg-4 col-sm-6 col-xs-12"><div class="single_footer"><h4>İletişim Bilgileri</h4>' +
          '<div class="sf_contact"><span class="ti-map"></span><p><address class="mb-0">' + esc(cfg.address) + '</address></p></div>' +
          '<div class="sf_contact"><span class="ti-mobile"></span><p><a href="tel:' + cfg.phone.replace(/\s/g, '') + '">' + esc(cfg.phone) + '</a></p></div>' +
          '<div class="sf_contact"><span class="fa-brands fa-whatsapp"></span><p><a href="https://wa.me/' + cfg.whatsapp.replace(/\D/g, '') + '" target="_blank" rel="noopener">WhatsApp: ' + esc(cfg.whatsapp) + '</a></p></div>' +
          '<div class="sf_contact"><span class="ti-email"></span><p><a href="mailto:' + esc(cfg.email) + '">' + esc(cfg.email) + '</a></p></div>' +
          '<div class="sf_contact"><span class="ti-time"></span><p>' + esc(cfg.hours) + '</p></div>' +
        '</div></div>' +
      '</div></div>' +
    '</footer>' +
    '<div class="foot_copy"><div class="container footer_copyright d-flex flex-wrap justify-content-between gap-2">' +
      '<p class="mb-0">&copy; ' + new Date().getFullYear() + ' ' + esc(cfg.siteName) + '. Tüm hakları saklıdır.</p>' +
      '<p class="mb-0 designer">Web tasarım: <strong>' + esc(cfg.designer) + '</strong> · ' + esc(cfg.designerNote) + ' · Şablon: Eduleb (ThemeWagon)</p>' +
    '</div></div>';

  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;
})();
