/* =====================================================================
   Fluentia — ön yüz sayfa işleyicileri
   Her sayfa <body data-page="..."> ile kendini tanıtır; ilgili bölüm
   içerikleri Store (CMS) verisinden üretilir.
   ===================================================================== */
(function () {
  'use strict';
  var S = window.Store, D = S.get(), F = S.fmt, esc = F.esc;
  var PAGE = document.body.getAttribute('data-page');
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function qs(name) { var m = new RegExp('[?&]' + name + '=([^&]*)').exec(location.search); return m ? decodeURIComponent(m[1]) : null; }
  function catName(id) { var c = S.category(id); return c ? c.name : ''; }
  function stars(r) {
    var full = Math.round(r || 0), out = '';
    for (var i = 1; i <= 5; i++) out += '<i class="fa fa-star' + (i <= full ? '' : ' is-empty') + '" aria-hidden="true"></i>';
    return '<span class="stars" aria-label="5 üzerinden ' + r + ' puan">' + out + '</span>';
  }
  function courseUrl(c) { return 'course-details.html?id=' + encodeURIComponent(c.id); }
  function priceHtml(c) {
    return '<span class="price-now">' + F.money(c.price) + (c.priceUnit ? ' <small>' + esc(c.priceUnit) + '</small>' : '') + '</span>' +
      (c.oldPrice ? ' <del class="price-old">' + F.money(c.oldPrice) + '</del>' : '');
  }

  /* ---------- Kurs kartı (şablonun .single_course yapısı) ---------- */
  function courseCard(c, delay) {
    return '<div class="col-lg-4 col-md-6 col-12 wow fadeInUp" data-wow-duration="0.8s" data-wow-delay="' + (delay || 0) + 's">' +
      '<article class="single_course course-card">' +
        '<a class="single_c_img d-block" href="' + courseUrl(c) + '" tabindex="-1" aria-hidden="true">' +
          '<img src="' + S.cover(c) + '" class="img-fluid" alt="" loading="lazy"><span>' + esc(catName(c.category)) + '</span>' +
          (c.oldPrice ? '<em class="ribbon">İndirim</em>' : '') +
        '</a>' +
        stars(c.rating) +
        '<h4><a href="' + courseUrl(c) + '">' + esc(c.title) + '</a></h4>' +
        '<p class="course-summary">' + esc(c.summary) + '</p>' +
        '<div class="course-meta">' +
          '<span><i class="ti-signal" aria-hidden="true"></i> ' + esc(c.level) + '</span>' +
          '<span><i class="ti-alarm-clock" aria-hidden="true"></i> ' + c.weeks + ' hafta · ' + (c.weeks * c.hoursPerWeek) + ' saat</span>' +
        '</div>' +
        '<div class="price">' + priceHtml(c) + '</div>' +
      '</article></div>';
  }

  /* ---------- Duyuru modalı (tüm sayfalarda ortak) ---------- */
  function ensureAnnModal() {
    if ($('#annModal')) return;
    var m = document.createElement('div');
    m.innerHTML =
      '<div class="modal fade ann-modal" id="annModal" tabindex="-1" aria-labelledby="annModalTitle" aria-hidden="true">' +
        '<div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"><div class="modal-content">' +
          '<div class="modal-header"><div><span class="ann-type" id="annModalType"></span> <small class="text-muted" id="annModalDate"></small>' +
          '<h3 class="modal-title" id="annModalTitle"></h3></div>' +
          '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button></div>' +
          '<div class="modal-body" id="annModalBody"></div>' +
          '<div class="modal-footer"><a href="announcements.html" class="btn btn-outline-primary">Tüm Duyurular</a>' +
          '<button type="button" class="btn_one" data-bs-dismiss="modal">Kapat</button></div>' +
        '</div></div></div>';
    document.body.appendChild(m.firstChild);
  }
  var FILE_ICON = { pdf: 'fa-solid fa-file-pdf', word: 'fa-solid fa-file-word', image: 'fa-solid fa-file-image', other: 'fa-solid fa-file' };
  var FILE_LABEL = { pdf: 'PDF', word: 'Word', image: 'Görsel', other: 'Dosya' };
  function openAnnouncement(id) {
    var a = D.announcements.filter(function (x) { return x.id === id; })[0];
    if (!a) return;
    ensureAnnModal();
    $('#annModalType').textContent = a.type;
    $('#annModalType').className = 'ann-type ann-type--' + typeKey(a.type);
    $('#annModalDate').textContent = F.date(a.date);
    $('#annModalTitle').textContent = a.title;
    var att = (a.attachments || []);
    $('#annModalBody').innerHTML =
      (a.image ? '<img src="' + esc(a.image) + '" class="img-fluid rounded-4 mb-4 ann-modal-img" alt="' + esc(a.title) + '">' : '') +
      '<div class="ann-content">' + F.paragraphs(a.content) + '</div>' +
      (att.length ? '<h4 class="ann-files-title">Ekler</h4><ul class="ann-files">' + att.map(function (f) {
        return '<li><a href="' + esc(f.url) + '" download="' + esc(f.name) + '" target="_blank" rel="noopener"><i class="' + (FILE_ICON[f.type] || FILE_ICON.other) + ' file-' + f.type + '" aria-hidden="true"></i>' +
          '<span>' + esc(f.name) + '<small>' + (FILE_LABEL[f.type] || 'Dosya') + ' · indir</small></span></a></li>';
      }).join('') + '</ul>' : '');
    bootstrap.Modal.getOrCreateInstance($('#annModal')).show();
  }
  function typeKey(t) { return { 'Kampanya': 'campaign', 'Fırsat': 'deal' }[t] || 'news'; }
  function annItem(a, i) {
    var d = a.date.split('-');
    var months = ['OCA', 'ŞUB', 'MAR', 'NİS', 'MAY', 'HAZ', 'TEM', 'AĞU', 'EYL', 'EKİ', 'KAS', 'ARA'];
    var files = (a.attachments || []).map(function (f) { return '<i class="' + FILE_ICON[f.type] + ' file-' + f.type + '" title="' + FILE_LABEL[f.type] + ' eki" aria-hidden="true"></i>'; }).join(' ');
    return '<li class="ann-item wow fadeInUp" data-wow-delay="' + (i * 0.06) + 's">' +
      '<button type="button" class="ann-btn" data-ann="' + a.id + '" aria-haspopup="dialog">' +
        '<span class="ann-date" aria-hidden="true"><b>' + d[2] + '</b>' + months[+d[1] - 1] + '<small>' + d[0] + '</small></span>' +
        '<span class="ann-body"><span class="ann-type ann-type--' + typeKey(a.type) + '">' + esc(a.type) + '</span>' +
          '<span class="visually-hidden">' + F.date(a.date) + ' — </span>' +
          '<strong>' + esc(a.title) + '</strong><span class="ann-sum">' + esc(a.summary) + '</span></span>' +
        '<span class="ann-meta">' + files + ' <i class="ti-arrow-top-right" aria-hidden="true"></i></span>' +
      '</button></li>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ann]');
    if (b) { e.preventDefault(); openAnnouncement(b.getAttribute('data-ann')); }
  });

  /* ---------- Sayı animasyonu ---------- */
  function animateCounters(scope) {
    var els = $all('.js-count', scope);
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.textContent = F.num(el.dataset.to); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, to = +el.dataset.to, t0 = null, dur = 1600;
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) { el.textContent = F.num(to); io.unobserve(el); return; }
        (function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
          el.textContent = F.num(v);
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* =================================================================
     SAYFALAR
     ================================================================= */
  var pages = {};

  /* ---------------- ANA SAYFA ---------------- */
  pages.home = function () {
    // 1) Otomatik ilerleyen, tıklanabilir slider
    var slides = D.slider.filter(function (s) { return S.course(s.courseId); });
    var ind = slides.map(function (s, i) {
      return '<button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="' + i + '"' + (i === 0 ? ' class="active" aria-current="true"' : '') + ' aria-label="Slayt ' + (i + 1) + '"></button>';
    }).join('');
    var items = slides.map(function (s, i) {
      var c = S.course(s.courseId);
      return '<div class="carousel-item' + (i === 0 ? ' active' : '') + '" data-href="' + courseUrl(c) + '">' +
        '<div class="container"><div class="row align-items-center">' +
          '<div class="col-lg-6 col-12"><div class="hero-text">' +
            '<span class="hero-tag">' + esc(s.tag) + '</span>' +
            '<h1>' + s.title + '</h1>' +
            '<p>' + esc(s.text) + '</p>' +
            '<div class="hero-price">' + esc(c.title) + ' · <b>' + F.money(c.price) + (c.priceUnit ? ' ' + esc(c.priceUnit) : '') + '</b></div>' +
            '<a class="btn_one hero-cta" href="' + courseUrl(c) + '">' + esc(s.cta || 'İncele') + ' <i class="ti-arrow-top-right"></i></a>' +
            '<a class="btn_two hero-cta2" href="placement-test.html">Ücretsiz Seviye Testi</a>' +
          '</div></div>' +
          '<div class="col-lg-6 d-none d-lg-block"><a class="hero-text-img" href="' + courseUrl(c) + '" tabindex="-1" aria-hidden="true">' +
            '<img src="' + esc(s.image) + '" class="img-fluid" alt="">' +
            '<div class="home_ps"><span class="ti-user"></span><div><h2>' + F.num(c.students) + '+</h2><p>' + esc(c.code) + ' mezunu</p></div></div>' +
          '</a></div>' +
        '</div></div></div>';
    }).join('');
    $('#heroSlider').innerHTML =
      '<div id="heroCarousel" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="5000" aria-roledescription="carousel" aria-label="Öne çıkan eğitimler">' +
        '<div class="carousel-indicators">' + ind + '</div>' +
        '<div class="carousel-inner">' + items + '</div>' +
        '<button class="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev"><span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Önceki</span></button>' +
        '<button class="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next"><span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Sonraki</span></button>' +
        '<button class="carousel-pause" type="button" aria-label="Slaytı durdur"><i class="fa-solid fa-pause"></i></button>' +
      '</div>';
    var car = $('#heroCarousel');
    var bsCar = bootstrap.Carousel.getOrCreateInstance(car, { interval: 5000, ride: 'carousel', pause: 'hover' });
    bsCar.cycle();
    // Slaytın boş alanına tıklanınca da detay sayfasına git
    car.addEventListener('click', function (e) {
      if (e.target.closest('a,button')) return;
      var it = e.target.closest('.carousel-item'); if (it) location.href = it.getAttribute('data-href');
    });
    var paused = false, pb = $('.carousel-pause', car);
    pb.addEventListener('click', function () {
      paused = !paused; paused ? bsCar.pause() : bsCar.cycle();
      pb.innerHTML = paused ? '<i class="fa-solid fa-play"></i>' : '<i class="fa-solid fa-pause"></i>';
      pb.setAttribute('aria-label', paused ? 'Slaytı başlat' : 'Slaytı durdur');
    });

    // 2) Sayaçlar
    var cs = D.stats.counters, pick = [cs[0], cs[1], cs[2], cs[4]], cls = ['sc_one', 'sc_two', 'sc_three', 'sc_four'];
    $('#homeCounters').innerHTML = pick.map(function (c, i) {
      return '<div class="col-lg-3 col-sm-6 col-12"><div class="single-counter"><span class="' + c.icon + ' ' + cls[i] + '" aria-hidden="true"></span>' +
        '<h2><span class="js-count" data-to="' + c.value + '">0</span>' + (c.prefix ? '<small>+</small>' : '') + '</h2><p>' + esc(c.label) + '</p></div></div>';
    }).join('');

    // 3) Program kategorileri
    $('#homeCategories').innerHTML = D.categories.map(function (cat, i) {
      var list = D.courses.filter(function (c) { return c.category === cat.id; });
      var min = Math.min.apply(null, list.map(function (c) { return c.price; }));
      return '<div class="col-lg-4 col-md-6 col-12 wow fadeInUp" data-wow-delay="' + (0.1 * i) + 's"><a class="cat-card cat-card--' + cat.id + '" href="' + cat.page + '">' +
        '<span class="cat-icon ' + cat.icon + '" aria-hidden="true"></span><h3>' + esc(cat.name) + '</h3><p>' + esc(cat.short) + '</p>' +
        '<div class="cat-chips">' + list.map(function (c) { return '<span>' + esc(c.code) + '</span>'; }).join('') + '</div>' +
        '<div class="cat-foot"><span>' + list.length + ' program</span><span>' + F.money(min) + '\'den başlayan</span><i class="ti-arrow-right" aria-hidden="true"></i></div></a></div>';
    }).join('');

    // 4) CEFR seviye yolu
    $('#levelPath').innerHTML = D.courses.filter(function (c) { return c.category === 'genel'; }).map(function (c, i) {
      return '<li><a href="' + courseUrl(c) + '" style="--i:' + i + '"><b>' + esc(c.code) + '</b><span>' + esc(c.title.split('—')[1] || c.title) + '</span><small>' + c.weeks + ' hafta</small></a></li>';
    }).join('');

    // 5) Öne çıkan eğitimler
    $('#featuredCourses').innerHTML = D.courses.filter(function (c) { return c.featured; }).slice(0, 6).map(function (c, i) { return courseCard(c, i * 0.08); }).join('');

    // 6) Duyurular (en yeni 5)
    $('#homeAnnouncements').innerHTML = S.announcementsSorted().slice(0, 5).map(annItem).join('');

    // 7) Eğitmenler
    $('#homeInstructors').innerHTML = D.instructors.map(instructorCard).join('');

    // 8) Yorumlar (şablonun owl-carousel'i)
    $('#testimonial-slider').innerHTML = D.testimonials.map(function (t) {
      return '<div class="testimonial"><img src="assets/img/quote.png" alt="" />' +
        '<div class="testimonial_content">' + '<i class="ti-star"></i>'.repeat(5) + '<p>' + esc(t.text) + '</p></div>' +
        '<div class="testi_pic_title"><img src="' + esc(t.photo) + '" alt=""><h4>' + esc(t.name) + '</h4><p>' + esc(t.role) + '</p></div></div>';
    }).join('');
    animateCounters();
  };

  function instructorCard(p, i) {
    return '<div class="col-lg-3 col-sm-6 col-12 wow fadeInUp" data-wow-delay="' + (0.08 * (i || 0)) + 's"><div class="our-team">' +
      '<div class="team-content"><img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '">' +
      '<ul class="social-links"><li><a href="#" aria-label="' + esc(p.name) + ' LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a></li>' +
      '<li><a href="contact.html" aria-label="' + esc(p.name) + ' ile iletişim"><i class="fa-solid fa-envelope"></i></a></li></ul></div>' +
      '<div class="team-prof"><h3>' + esc(p.name) + '</h3><span>' + esc(p.title) + '</span></div>' +
      '<div class="sth_det2"><span class="ti-file"> <u>' + p.courses + ' Program</u></span><span class="ti-user"> <u>' + F.num(p.studentsTaught) + ' Öğrenci</u></span></div>' +
      '</div></div>';
  }

  /* ---------------- EĞİTİM LİSTELERİ ---------------- */
  pages.courses = function () {
    var fixed = document.body.getAttribute('data-category');
    var grid = $('#courseGrid'), filters = $('#courseFilters');
    function render(cat) {
      var list = D.courses.filter(function (c) { return !cat || cat === 'all' || c.category === cat; });
      grid.innerHTML = list.length ? list.map(function (c, i) { return courseCard(c, (i % 3) * 0.08); }).join('') :
        '<p class="text-center">Bu kategoride henüz eğitim bulunmuyor.</p>';
      var cnt = $('#courseCount'); if (cnt) cnt.textContent = list.length + ' eğitim listeleniyor';
    }
    if (filters && !fixed) {
      var start = qs('cat') || 'all';
      filters.innerHTML = [{ id: 'all', name: 'Tümü' }].concat(D.categories).map(function (c) {
        return '<button type="button" class="filter-btn' + (c.id === start ? ' active' : '') + '" data-cat="' + c.id + '" aria-pressed="' + (c.id === start) + '">' + esc(c.name) + '</button>';
      }).join('');
      filters.addEventListener('click', function (e) {
        var b = e.target.closest('.filter-btn'); if (!b) return;
        $all('.filter-btn', filters).forEach(function (x) { x.classList.remove('active'); x.setAttribute('aria-pressed', 'false'); });
        b.classList.add('active'); b.setAttribute('aria-pressed', 'true');
        render(b.dataset.cat);
      });
      render(start);
    } else render(fixed);
  };

  /* ---------------- EĞİTİM DETAY ---------------- */
  pages.courseDetail = function () {
    var c = S.course(qs('id')) || D.courses[0];
    var ins = S.instructor(c.instructorId) || {};
    var cat = S.category(c.category) || {};
    document.title = c.title + ' | Fluentia English Academy';
    $('#crumbTitle').textContent = c.title;
    $('#crumbCat').innerHTML = '<a href="' + cat.page + '">' + esc(cat.name) + '</a>';
    $('#pageTitle').textContent = c.title;
    var imgs = [S.cover(c), c.image].concat(c.gallery || []).filter(Boolean);
    $('#courseGallery').innerHTML =
      '<div id="galleryCarousel" class="carousel slide" data-bs-ride="carousel" data-bs-interval="4500">' +
        '<div class="carousel-inner">' + imgs.map(function (src, i) {
          return '<div class="carousel-item' + (i === 0 ? ' active' : '') + '"><img src="' + esc(src) + '" class="d-block w-100" alt="' + esc(c.title) + ' görsel ' + (i + 1) + '"></div>';
        }).join('') + '</div>' +
        '<button class="carousel-control-prev" type="button" data-bs-target="#galleryCarousel" data-bs-slide="prev"><span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Önceki görsel</span></button>' +
        '<button class="carousel-control-next" type="button" data-bs-target="#galleryCarousel" data-bs-slide="next"><span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Sonraki görsel</span></button>' +
      '</div>' +
      '<div class="gallery-thumbs">' + imgs.map(function (src, i) {
        return '<button type="button" data-bs-target="#galleryCarousel" data-bs-slide-to="' + i + '" aria-label="Görsel ' + (i + 1) + '"><img src="' + esc(src) + '" alt=""></button>';
      }).join('') + '</div>';

    $('#courseHead').innerHTML =
      '<span class="ann-type ann-type--news">' + esc(cat.name) + '</span> ' + stars(c.rating) + ' <small>(' + c.rating + ' · ' + F.num(c.students) + ' öğrenci)</small>' +
      '<h2 class="course-title">' + esc(c.title) + '</h2>' +
      '<div class="single_event_text_single"><span><i class="fa fa-calendar"></i>Başlangıç: ' + F.date(c.startDate) + '</span>' +
      '<span><i class="fa fa-clock-o"></i>' + esc(c.schedule) + '</span>' +
      '<span><i class="fa fa-users"></i><strong>Sınıf: en fazla ' + c.classSize + ' kişi</strong></span></div>';

    $('#tabOverview').innerHTML = F.paragraphs(c.description) +
      '<h4 class="mt-4 mb-3">Bu programda neler kazanacaksınız?</h4><ul class="check-list">' +
      c.outcomes.map(function (o) { return '<li><span class="ti-check"></span> ' + esc(o) + '</li>'; }).join('') + '</ul>';
    $('#tabCurriculum').innerHTML = '<ol class="syllabus">' + c.syllabus.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>';
    $('#tabInstructor').innerHTML =
      '<div class="d-flex flex-column flex-md-row gap-4 align-items-start"><img src="' + esc(ins.photo) + '" class="ins-photo" alt="' + esc(ins.name) + '">' +
      '<div><h4>' + esc(ins.name) + '</h4><p class="text-primary fw-semibold mb-2">' + esc(ins.title) + '</p><p>' + esc(ins.bio) + '</p>' +
      '<p><b>Sertifikalar:</b> ' + esc(ins.certs) + '</p><a href="instructors.html" class="btn_one">Tüm Kadro</a></div></div>';

    $('#courseFeatures').innerHTML =
      '<li><i class="fa fa-signal"></i> Seviye <b>' + esc(c.level) + '</b></li>' +
      '<li><i class="fa fa-calendar"></i> Süre <b>' + c.weeks + ' hafta</b></li>' +
      '<li><i class="fa fa-clock-o"></i> Toplam ders saati <b>' + (c.weeks * c.hoursPerWeek) + ' saat</b></li>' +
      '<li><i class="fa fa-book"></i> Oturum sayısı <b>' + c.lessons + '</b></li>' +
      '<li><i class="fa fa-users"></i> Sınıf mevcudu <b>max ' + c.classSize + '</b></li>' +
      '<li><i class="fa fa-laptop"></i> Format <b>' + esc(c.format) + '</b></li>' +
      '<li><i class="fa fa-trophy"></i> Sertifika <b>Var</b></li>';
    $('#coursePrice').innerHTML = 'Ücret: ' + priceHtml(c) + '<small class="d-block mt-1">6 taksit imkânı · KDV dahil</small>';

    var rel = D.courses.filter(function (x) { return x.category === c.category && x.id !== c.id; }).slice(0, 3);
    $('#relatedCourses').innerHTML = rel.map(function (r) {
      return '<div class="single_rc"><div class="rc_img"><img src="' + S.cover(r) + '" alt="" /></div>' + stars(r.rating) +
        '<h4><a href="' + courseUrl(r) + '">' + esc(r.title) + '</a></h4><span>' + F.money(r.price) + '</span></div>';
    }).join('');

    // Ön kayıt formu
    $('#enrollCourse').value = c.title;
    var form = $('#enrollForm');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
      S.addEnrollment({ courseId: c.id, course: c.title, name: form.name.value.trim(), email: form.email.value.trim(), phone: form.phone.value.trim(), format: form.format.value, note: form.note.value.trim() });
      form.innerHTML = '<div class="alert alert-success mb-0" role="status"><h4 class="alert-heading">Ön kaydınız alındı!</h4><p class="mb-0">Eğitim danışmanımız en geç 1 iş günü içinde <b>' + esc(form.phone.value || form.email.value) + '</b> üzerinden size ulaşacak.</p></div>';
    });
  };

  /* ---------------- DUYURULAR ---------------- */
  pages.announcements = function () {
    var all = S.announcementsSorted(), list = $('#allAnnouncements'), current = 'all';
    var types = ['Tümü', 'Duyuru', 'Kampanya', 'Fırsat'];
    $('#annFilters').innerHTML = types.map(function (t, i) {
      return '<button type="button" class="filter-btn' + (i === 0 ? ' active' : '') + '" data-type="' + (i === 0 ? 'all' : t) + '" aria-pressed="' + (i === 0) + '">' + t + '</button>';
    }).join('');
    function render() {
      var q = ($('#annSearch').value || '').toLocaleLowerCase('tr');
      var items = all.filter(function (a) {
        return (current === 'all' || a.type === current) && (!q || (a.title + ' ' + a.summary + ' ' + a.content).toLocaleLowerCase('tr').indexOf(q) > -1);
      });
      list.innerHTML = items.length ? items.map(annItem).join('') : '<li class="text-center py-4">Aramanıza uygun duyuru bulunamadı.</li>';
      $('#annCount').textContent = items.length + ' kayıt · en yeniden en eskiye sıralı';
    }
    $('#annFilters').addEventListener('click', function (e) {
      var b = e.target.closest('.filter-btn'); if (!b) return;
      $all('.filter-btn', this).forEach(function (x) { x.classList.remove('active'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('active'); b.setAttribute('aria-pressed', 'true'); current = b.dataset.type; render();
    });
    $('#annSearch').addEventListener('input', render);
    render();
    if (qs('open')) openAnnouncement(qs('open'));
  };

  /* ---------------- AKADEMİK KADRO ---------------- */
  pages.instructors = function () {
    $('#instructorGrid').innerHTML = D.instructors.map(instructorCard).join('');
    $('#instructorBios').innerHTML = D.instructors.map(function (p) {
      var taught = D.courses.filter(function (c) { return c.instructorId === p.id; });
      return '<div class="col-lg-6"><div class="bio-card"><img src="' + esc(p.photo) + '" alt=""><div><h3>' + esc(p.name) + '</h3><p class="bio-role">' + esc(p.title) + '</p><p>' + esc(p.bio) + '</p>' +
        '<p class="small mb-2"><b>Sertifikalar:</b> ' + esc(p.certs) + '</p><div class="cat-chips">' +
        taught.map(function (c) { return '<a href="' + courseUrl(c) + '">' + esc(c.code) + '</a>'; }).join('') + '</div></div></div></div>';
    }).join('');
  };

  /* ---------------- ÖĞRENCİ İŞLERİ & SSS ---------------- */
  pages.services = function () {
    $('#faqAccordion').innerHTML = D.faqs.map(function (f, i) {
      return '<div class="accordion-item"><h3 class="accordion-header" id="fh' + i + '">' +
        '<button class="accordion-button' + (i ? ' collapsed' : '') + '" type="button" data-bs-toggle="collapse" data-bs-target="#fc' + i + '" aria-expanded="' + (i === 0) + '" aria-controls="fc' + i + '">' + esc(f.q) + '</button></h3>' +
        '<div id="fc' + i + '" class="accordion-collapse collapse' + (i ? '' : ' show') + '" aria-labelledby="fh' + i + '" data-bs-parent="#faqAccordion"><div class="accordion-body">' + esc(f.a) + '</div></div></div>';
    }).join('');
  };

  /* ---------------- SEVİYE TESPİT ---------------- */
  pages.placement = function () {
    var Q = [
      { l: 'A1', q: 'She ___ a teacher.', o: ['am', 'is', 'are', 'be'], a: 1 },
      { l: 'A1', q: '___ you like coffee?', o: ['Does', 'Is', 'Do', 'Are'], a: 2 },
      { l: 'A2', q: 'We ___ to Antalya last summer.', o: ['go', 'went', 'have gone', 'were go'], a: 1 },
      { l: 'A2', q: 'This book is ___ than the film.', o: ['more interesting', 'interestinger', 'most interesting', 'as interesting'], a: 0 },
      { l: 'B1', q: 'I ___ here since 2019.', o: ['live', 'am living', 'have lived', 'lived'], a: 2 },
      { l: 'B1', q: 'If it rains tomorrow, we ___ at home.', o: ['would stay', 'will stay', 'stayed', 'stay'], a: 1 },
      { l: 'B2', q: 'The report ___ by the time the manager arrived.', o: ['had been finished', 'has finished', 'was finishing', 'finished'], a: 0 },
      { l: 'B2', q: 'He suggested ___ a taxi because it was late.', o: ['to take', 'take', 'taking', 'that taking'], a: 2 },
      { l: 'C1', q: 'Not only ___ the exam, but she also got the highest score.', o: ['she passed', 'did she pass', 'she did pass', 'passed she'], a: 1 },
      { l: 'C1', q: 'The new policy is likely to ___ widespread criticism.', o: ['draw', 'make', 'do', 'take'], a: 0 },
      { l: 'C2', q: 'His argument, ___ compelling, failed to sway the committee.', o: ['albeit', 'despite', 'whereas', 'notwithstanding of'], a: 0 },
      { l: 'C2', q: 'The minister was accused of trying to ___ the issue.', o: ['gloss over', 'look over', 'get over', 'run over'], a: 0 }
    ];
    var box = $('#quiz'), i = 0, score = 0, answers = [];
    function show() {
      var q = Q[i];
      box.innerHTML = '<div class="quiz-progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + Q.length + '" aria-valuenow="' + i + '"><span style="width:' + (i / Q.length * 100) + '%"></span></div>' +
        '<p class="quiz-step">Soru ' + (i + 1) + ' / ' + Q.length + ' <span class="badge-level">' + q.l + '</span></p>' +
        '<fieldset><legend class="quiz-q">' + esc(q.q) + '</legend><div class="quiz-opts">' + q.o.map(function (o, k) {
          return '<label class="quiz-opt"><input type="radio" name="opt" value="' + k + '"> <span>' + String.fromCharCode(65 + k) + ') ' + esc(o) + '</span></label>';
        }).join('') + '</div></fieldset>' +
        '<button type="button" class="btn_one mt-3" id="quizNext" disabled>' + (i === Q.length - 1 ? 'Sonucu Gör' : 'Sonraki Soru') + ' <i class="ti-arrow-right"></i></button>';
      $all('input[name=opt]', box).forEach(function (r) { r.addEventListener('change', function () { $('#quizNext').disabled = false; }); });
      $('#quizNext').addEventListener('click', function () {
        var v = +$('input[name=opt]:checked', box).value;
        answers.push(v === q.a); if (v === q.a) score++;
        i++; i < Q.length ? show() : result();
      });
      var first = $('input[name=opt]', box); if (first && i > 0) first.focus();
    }
    function result() {
      var lv = score <= 2 ? 'A1' : score <= 4 ? 'A2' : score <= 6 ? 'B1' : score <= 8 ? 'B2' : score <= 10 ? 'C1' : 'C2';
      var c = S.course(lv.toLowerCase());
      box.innerHTML = '<div class="quiz-result" tabindex="-1"><span class="quiz-level">' + lv + '</span><h3>Tahmini seviyeniz: ' + lv + '</h3>' +
        '<p>' + Q.length + ' sorudan <b>' + score + '</b> doğru. Bu ön test yaklaşık bir sonuç verir; kesin seviye için her Cumartesi yapılan ücretsiz yazılı + sözlü sınava katılabilirsiniz.</p>' +
        '<div class="quiz-dots" aria-label="Soru bazında sonuç">' + answers.map(function (ok, k) { return '<span class="' + (ok ? 'ok' : 'no') + '" title="' + Q[k].l + '">' + (k + 1) + '</span>'; }).join('') + '</div>' +
        (c ? '<a class="btn_one" href="' + courseUrl(c) + '">Önerilen Kurs: ' + esc(c.title) + ' <i class="ti-arrow-top-right"></i></a> ' : '') +
        '<button type="button" class="btn_two" id="quizAgain">Testi Tekrarla</button></div>';
      $('.quiz-result', box).focus();
      $('#quizAgain').addEventListener('click', function () { i = 0; score = 0; answers = []; show(); });
    }
    show();
  };

  /* ---------------- İSTATİSTİK (Rakamlarla Biz) ---------------- */
  pages.statistics = function () {
    var st = D.stats;
    $('#statCounters').innerHTML = st.counters.map(function (c, i) {
      return '<div class="col-lg-3 col-sm-6 col-12 wow fadeInUp" data-wow-delay="' + (i % 4) * 0.08 + 's"><div class="stat-tile"><span class="' + c.icon + '" aria-hidden="true"></span>' +
        '<b>' + (c.prefix || '') + '<span class="js-count" data-to="' + c.value + '">0</span></b><p>' + esc(c.label) + '</p></div></div>';
    }).join('');
    animateCounters();
    if (!window.Chart) { $all('.chart-box canvas').forEach(function (cv) { cv.insertAdjacentHTML('afterend', '<p class="text-muted">Grafik kütüphanesi yüklenemedi; veriler tabloda gösteriliyor.</p>'); }); }
    var C = { blue: '#2b59c3', red: '#e63946', navy: '#0b1d3a', sky: '#5b8def', orange: '#f4a261', teal: '#2a9d8f' };
    var font = { family: "'DM Sans', sans-serif", size: 13 };
    if (window.Chart) { Chart.defaults.font = font; Chart.defaults.color = '#4a5355'; Chart.defaults.plugins.legend.labels.usePointStyle = true; }
    function chart(id, cfg, data, unit) {
      var cv = document.getElementById(id); if (!cv) return;
      // Erişilebilir tablo karşılığı
      var tbl = '<details class="chart-table"><summary>Veriyi tablo olarak göster</summary><table class="table table-sm mt-2"><thead><tr><th scope="col">Kategori</th><th scope="col">Değer</th></tr></thead><tbody>' +
        data.labels.map(function (l, i) { return '<tr><th scope="row">' + esc(l) + '</th><td>' + F.num(data.values[i]) + (unit || '') + '</td></tr>'; }).join('') + '</tbody></table></details>';
      cv.parentNode.insertAdjacentHTML('beforeend', tbl);
      if (window.Chart) new Chart(cv, cfg);
    }
    var lv = st.levels;
    chart('chartLevels', { type: 'bar', data: { labels: lv.labels, datasets: [{ label: 'Öğrenci', data: lv.values, backgroundColor: ['#c9d7f5', '#9fb8ee', '#6f93e3', C.blue, '#1e3f94', C.navy], borderRadius: 8, maxBarThickness: 46 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: '#eef1f7' } }, x: { grid: { display: false } } } } }, lv, ' öğrenci');
    var pg = st.programs;
    chart('chartPrograms', { type: 'doughnut', data: { labels: pg.labels, datasets: [{ data: pg.values, backgroundColor: [C.blue, C.red, C.navy], borderWidth: 4, borderColor: '#fff', hoverOffset: 8 }] },
      options: { responsive: true, maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'bottom' } } } }, pg, ' öğrenci');
    var en = st.enrollment;
    chart('chartEnrollment', { type: 'line', data: { labels: en.labels, datasets: [{ label: 'Yıllık kayıt', data: en.values, borderColor: C.blue, backgroundColor: 'rgba(43,89,195,.12)', fill: true, tension: .35, pointBackgroundColor: C.red, pointRadius: 5, pointHoverRadius: 7 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: '#eef1f7' } }, x: { grid: { display: false } } } } }, en, ' kayıt');
    var ex = st.examSuccess;
    chart('chartExams', { type: 'bar', data: { labels: ex.labels, datasets: [{ label: 'Hedef puana ulaşma oranı (%)', data: ex.values, backgroundColor: [C.red, C.blue, C.teal, C.navy, C.orange], borderRadius: 8, maxBarThickness: 30 }] },
      options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (c) { return ' %' + c.raw; } } } }, scales: { x: { min: 0, max: 100, grid: { color: '#eef1f7' }, ticks: { callback: function (v) { return '%' + v; } } }, y: { grid: { display: false } } } } }, ex, '%');
    var sa = st.satisfaction;
    chart('chartSatisfaction', { type: 'radar', data: { labels: sa.labels, datasets: [{ label: 'Memnuniyet (5 üzerinden)', data: sa.values, backgroundColor: 'rgba(230,57,70,.15)', borderColor: C.red, pointBackgroundColor: C.red }] },
      options: { responsive: true, maintainAspectRatio: false, scales: { r: { min: 3, max: 5, ticks: { stepSize: 0.5, backdropColor: 'transparent' } } }, plugins: { legend: { position: 'bottom' } } } }, sa, ' / 5');
    var br = st.branches;
    chart('chartBranches', { type: 'polarArea', data: { labels: br.labels, datasets: [{ data: br.values, backgroundColor: ['rgba(43,89,195,.75)', 'rgba(230,57,70,.7)', 'rgba(42,157,143,.7)', 'rgba(11,29,58,.75)'] }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, scales: { r: { ticks: { backdropColor: 'transparent' } } } } }, br, ' öğrenci');
  };

  /* ---------------- İLETİŞİM ---------------- */
  pages.contact = function () {
    var cfg = D.settings;
    $('#mapFrame').src = 'https://maps.google.com/maps?q=' + cfg.mapLat + ',' + cfg.mapLng + '&z=16&hl=tr&output=embed';
    $('#mapLink').href = 'https://www.google.com/maps/dir/?api=1&destination=' + cfg.mapLat + ',' + cfg.mapLng;
    $('#contactAddress').textContent = cfg.address;
    $('#contactPhone').innerHTML = '<a href="tel:' + cfg.phone.replace(/\s/g, '') + '">' + esc(cfg.phone) + '</a>';
    $('#contactEmail').innerHTML = '<a href="mailto:' + esc(cfg.email) + '">' + esc(cfg.email) + '</a>';
    $('#contactHours').textContent = cfg.hours;
    $('#crmTarget').textContent = cfg.crmEmail;

    var form = $('#feedbackForm'), body = form.elements.message, counter = $('#msgCount');
    form.setAttribute('action', 'mailto:' + cfg.crmEmail); // JS kapalıysa e-posta istemcisine düşer
    body.addEventListener('input', function () { counter.textContent = body.value.length + ' / 1000'; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.classList.add('was-validated'); var bad = form.querySelector(':invalid'); if (bad) bad.focus(); return; }
      var m = {
        type: form.elements.type.value, subject: form.elements.subject.value.trim(), message: body.value.trim(),
        name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), phone: form.elements.phone.value.trim()
      };
      /* ---------------------------------------------------------------
         E-POSTA GÖNDERİM MANTIĞI (sunucu kodu yazılmadan)
         1) Mesaj CMS'e kaydedilir → Yönetim Paneli > Gelen Mesajlar
         2) Müşteri ilişkileri temsilcisine gidecek e-posta hazırlanır.
            Canlı yayında bu adım EmailJS / Formspree gibi bir servisle
            tek satırda yapılır, örn:
            emailjs.send('service_id','template_crm', { to: cfg.crmEmail, ...m })
         3) Kullanıcıya gönderim özeti gösterilir.
         --------------------------------------------------------------- */
      S.addMessage(m);
      var subj = '[' + m.type + '] ' + m.subject;
      var txt = 'Gönderen: ' + m.name + ' <' + m.email + '>' + (m.phone ? '\nTelefon: ' + m.phone : '') + '\nTür: ' + m.type + '\n\n' + m.message;
      $('#mailTo').textContent = cfg.crmName + ' <' + cfg.crmEmail + '>';
      $('#mailFrom').textContent = m.name + ' <' + m.email + '>';
      $('#mailSubject').textContent = subj;
      $('#mailBody').textContent = txt;
      $('#mailtoBtn').href = 'mailto:' + cfg.crmEmail + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(txt);
      bootstrap.Modal.getOrCreateInstance($('#sentModal')).show();
      form.reset(); form.classList.remove('was-validated'); counter.textContent = '0 / 1000';
    });
  };

  var MAP = { home: pages.home, courses: pages.courses, 'course-detail': pages.courseDetail, announcements: pages.announcements, instructors: pages.instructors, services: pages.services, placement: pages.placement, statistics: pages.statistics, contact: pages.contact };
  if (MAP[PAGE]) MAP[PAGE]();
  // Statik sayfalardaki sayaçlar
  if (!MAP[PAGE] || PAGE === 'about') animateCounters();

  // Ön yükleyici: harici kaynaklar (font/CDN) yavaşsa bile en geç 2 sn'de kaldır
  setTimeout(function () { var p = $('.preloaders'); if (p) { p.style.transition = 'opacity .3s'; p.style.opacity = 0; setTimeout(function () { p.style.display = 'none'; }, 300); } }, 2000);

  window.Fluentia = { openAnnouncement: openAnnouncement, courseCard: courseCard };
})();
