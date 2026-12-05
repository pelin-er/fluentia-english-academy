/* =====================================================================
   Fluentia Yönetim Paneli — sunucusuz içerik yönetimi (CMS)
   ---------------------------------------------------------------------
   Tüm ekleme / düzenleme / silme işlemleri Store katmanı üzerinden
   localStorage'a yazılır ve ön yüzde anında görünür. Görseller tarayıcıda
   sıkıştırılır; PDF ve Word ekleri Data URL olarak saklanır.
   ===================================================================== */
(function () {
  'use strict';
  var S = window.Store, F = S.fmt, esc = F.esc;
  var D = S.get();
  function $(s, c) { return (c || document).querySelector(s); }
  function $all(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function src(u) { return !u ? '' : /^(data:|https?:|\/\/)/.test(u) ? u : '../' + u; }
  function save(msg) { if (S.save(D)) { toast(msg || 'Kaydedildi — değişiklik sitede yayında.'); refreshBadges(); } }
  function toast(m) { $('#toastMsg').textContent = m; bootstrap.Toast.getOrCreateInstance($('#toast'), { delay: 2600 }).show(); }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function slug(s) {
    var map = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'İ': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'Ç': 'c', 'Ğ': 'g', 'Ö': 'o', 'Ş': 's', 'Ü': 'u' };
    return String(s).replace(/[çğıİöşüÇĞÖŞÜ]/g, function (c) { return map[c]; }).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'kayit';
  }
  function today() { return new Date().toISOString().slice(0, 10); }
  function courseOpts() { return D.courses.map(function (c) { return [c.id, c.title]; }); }
  function insOpts() { return D.instructors.map(function (c) { return [c.id, c.name]; }); }
  function catOpts() { return D.categories.map(function (c) { return [c.id, c.name]; }); }
  var FILE_ICON = { pdf: 'fa-file-pdf file-pdf', word: 'fa-file-word file-word', image: 'fa-file-image file-image', other: 'fa-file' };
  var ICONS = ['ti-user', 'ti-medall', 'ti-id-badge', 'ti-world', 'ti-home', 'ti-blackboard', 'ti-book', 'ti-briefcase', 'ti-star', 'ti-cup', 'ti-calendar', 'ti-heart'];

  /* ---------- Dosya okuma / görsel sıkıştırma ---------- */
  var MAX_DOC = 1.5 * 1024 * 1024;
  function readFile(file, cb) {
    if (/^image\/(png|jpe?g|webp|gif)$/.test(file.type)) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var max = 1400, w = img.width, h = img.height;
        if (w > max) { h = Math.round(h * max / w); w = max; }
        var c = document.createElement('canvas'); c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        cb(c.toDataURL(file.type === 'image/png' ? 'image/webp' : 'image/jpeg', 0.82));
        URL.revokeObjectURL(url);
      };
      img.src = url; return;
    }
    if (file.size > MAX_DOC) { alert('"' + file.name + '" 1,5 MB sınırını aşıyor. Sunucusuz yapıda dosyalar tarayıcıda saklandığı için daha küçük bir dosya seçin.'); return; }
    var r = new FileReader(); r.onload = function () { cb(r.result); }; r.readAsDataURL(file);
  }
  function fileType(name) { return /\.pdf$/i.test(name) ? 'pdf' : /\.docx?$/i.test(name) ? 'word' : /\.(png|jpe?g|webp|gif|svg)$/i.test(name) ? 'image' : 'other'; }

  /* =================================================================
     İÇERİK ŞEMALARI — form ve tablolar bu tanımlardan üretilir
     ================================================================= */
  var SCHEMA = {
    slider: {
      coll: 'slider', name: 'Slayt', prefix: 's',
      fields: [
        { k: 'courseId', l: 'Bağlı eğitim', t: 'select', opts: courseOpts, req: 1, col: 6, help: 'Slayta tıklanınca bu eğitimin detay sayfası açılır.' },
        { k: 'tag', l: 'Üst etiket', t: 'text', col: 6, ph: 'Örn. 2027 YKS Dönemi' },
        { k: 'title', l: 'Başlık', t: 'text', req: 1, help: 'Vurgulanacak kelimeyi <span>…</span> içine alın. Örn: YDT\'de <span>80 nete</span> giden yol' },
        { k: 'text', l: 'Açıklama', t: 'textarea', rows: 2, req: 1 },
        { k: 'cta', l: 'Buton yazısı', t: 'text', col: 6, ph: 'Programı İncele' },
        { k: 'image', l: 'Slayt görseli (şeffaf PNG önerilir)', t: 'image', col: 12 }
      ],
      columns: [
        ['', function (r) { return '<img class="a-thumb" src="' + esc(src(r.image)) + '" alt="">'; }],
        ['Başlık', function (r) { return '<div class="a-title">' + r.title.replace(/<[^>]+>/g, '') + '</div><div class="a-sub">' + esc(r.tag || '') + '</div>'; }],
        ['Bağlı eğitim', function (r) { var c = S.course(r.courseId); return c ? '<span class="pill">' + esc(c.title) + '</span>' : '<span class="pill pill--red">Eğitim silinmiş</span>'; }]
      ],
      sortable: true
    },
    courses: {
      coll: 'courses', name: 'Eğitim', prefix: 'c',
      fields: [
        { k: 'title', l: 'Eğitim adı', t: 'text', req: 1, col: 8 },
        { k: 'code', l: 'Kısa kod', t: 'text', req: 1, col: 4, help: 'Kapak görselinde büyük harflerle görünür (A1, YDT, IELTS…)' },
        { k: 'category', l: 'Kategori', t: 'select', opts: catOpts, req: 1, col: 4 },
        { k: 'level', l: 'Seviye', t: 'text', req: 1, col: 4, ph: 'B1 / Tüm seviyeler' },
        { k: 'instructorId', l: 'Eğitmen', t: 'select', opts: insOpts, col: 4 },
        { k: 'summary', l: 'Kısa açıklama (kartlarda görünür)', t: 'textarea', rows: 2, req: 1 },
        { k: 'description', l: 'Detaylı açıklama', t: 'textarea', rows: 5, req: 1, help: 'Her satır ayrı paragraf olarak gösterilir.' },
        { k: 'outcomes', l: 'Kazanımlar / özellikler (her satıra bir madde)', t: 'lines', rows: 4, col: 6 },
        { k: 'syllabus', l: 'Müfredat (her satıra bir modül)', t: 'lines', rows: 4, col: 6 },
        { k: 'price', l: 'Ücret (₺)', t: 'number', req: 1, col: 3 },
        { k: 'oldPrice', l: 'İndirim öncesi ücret (₺)', t: 'number', col: 3 },
        { k: 'priceUnit', l: 'Ücret birimi', t: 'text', col: 3, ph: '/ ay, / ders' },
        { k: 'startDate', l: 'Başlangıç tarihi', t: 'date', col: 3 },
        { k: 'weeks', l: 'Süre (hafta)', t: 'number', req: 1, col: 3 },
        { k: 'hoursPerWeek', l: 'Haftalık saat', t: 'number', req: 1, col: 3 },
        { k: 'lessons', l: 'Oturum sayısı', t: 'number', col: 3 },
        { k: 'classSize', l: 'Maks. sınıf mevcudu', t: 'number', col: 3 },
        { k: 'format', l: 'Format', t: 'text', col: 6, ph: 'Yüz yüze / Online / Hibrit' },
        { k: 'schedule', l: 'Ders günleri ve saatleri', t: 'text', col: 6 },
        { k: 'rating', l: 'Puan (0-5)', t: 'number', step: '0.1', col: 3 },
        { k: 'students', l: 'Mezun öğrenci', t: 'number', col: 3 },
        { k: 'featured', l: 'Ana sayfada öne çıkar', t: 'check', col: 6 },
        { k: 'cover', l: 'Otomatik kapak önizlemesi', t: 'cover', col: 4 },
        { k: 'image', l: 'Ana fotoğraf', t: 'image', col: 8 },
        { k: 'gallery', l: 'Galeri görselleri', t: 'gallery', col: 12 }
      ],
      columns: [
        ['', function (r) { return '<img class="a-thumb" src="' + S.cover(r) + '" alt="">'; }],
        ['Eğitim', function (r) { return '<div class="a-title">' + esc(r.title) + '</div><div class="a-sub">' + esc(r.level) + ' · ' + r.weeks + ' hafta</div>'; }],
        ['Kategori', function (r) { var c = S.category(r.category); return '<span class="pill">' + esc(c ? c.name : r.category) + '</span>'; }],
        ['Ücret', function (r) { return '<b>' + F.money(r.price) + '</b>' + (r.oldPrice ? ' <del class="a-sub">' + F.money(r.oldPrice) + '</del>' : ''); }],
        ['Vitrin', function (r) { return r.featured ? '<span class="pill pill--green">Evet</span>' : '<span class="pill pill--gray">Hayır</span>'; }]
      ],
      filter: function (r, q) { return (r.title + r.code + r.level).toLocaleLowerCase('tr').indexOf(q) > -1; },
      preview: function (r) { return '../course-details.html?id=' + encodeURIComponent(r.id); }
    },
    announcements: {
      coll: 'announcements', name: 'Duyuru', prefix: 'n',
      fields: [
        { k: 'title', l: 'Başlık', t: 'text', req: 1, col: 8 },
        { k: 'type', l: 'Tür', t: 'select', opts: [['Duyuru', 'Duyuru'], ['Kampanya', 'Kampanya'], ['Fırsat', 'Fırsat']], req: 1, col: 2 },
        { k: 'date', l: 'Yayın tarihi', t: 'date', req: 1, col: 2 },
        { k: 'summary', l: 'Özet (listede görünür)', t: 'textarea', rows: 2, req: 1 },
        { k: 'content', l: 'İçerik', t: 'textarea', rows: 6, req: 1, help: 'Her satır ayrı paragraf olarak gösterilir.' },
        { k: 'image', l: 'Kapak görseli', t: 'image', col: 12 },
        { k: 'attachments', l: 'Ekler (PDF, Word, görsel)', t: 'files', col: 12 }
      ],
      columns: [
        ['Tarih', function (r) { return '<b>' + F.date(r.date) + '</b>'; }],
        ['Başlık', function (r) { return '<div class="a-title">' + esc(r.title) + '</div><div class="a-sub">' + esc(r.summary) + '</div>'; }],
        ['Tür', function (r) { return '<span class="pill ' + ({ Kampanya: 'pill--red', 'Fırsat': 'pill--green' }[r.type] || '') + '">' + esc(r.type) + '</span>'; }],
        ['Ekler', function (r) { return (r.attachments || []).map(function (a) { return '<i class="fa-solid ' + FILE_ICON[a.type] + '" title="' + esc(a.name) + '"></i>'; }).join(' ') || '<span class="a-sub">—</span>'; }]
      ],
      sort: function (a, b) { return b.date.localeCompare(a.date); },
      filter: function (r, q) { return (r.title + r.summary + r.type).toLocaleLowerCase('tr').indexOf(q) > -1; },
      preview: function (r) { return '../announcements.html?open=' + encodeURIComponent(r.id); }
    },
    instructors: {
      coll: 'instructors', name: 'Eğitmen', prefix: 'i',
      fields: [
        { k: 'name', l: 'Ad Soyad', t: 'text', req: 1, col: 6 },
        { k: 'title', l: 'Unvan / Görev', t: 'text', req: 1, col: 6 },
        { k: 'bio', l: 'Biyografi', t: 'textarea', rows: 4, req: 1 },
        { k: 'certs', l: 'Sertifikalar', t: 'text', col: 6 },
        { k: 'courses', l: 'Program sayısı', t: 'number', col: 3 },
        { k: 'studentsTaught', l: 'Öğrenci sayısı', t: 'number', col: 3 },
        { k: 'photo', l: 'Fotoğraf', t: 'image' }
      ],
      columns: [
        ['', function (r) { return '<img class="a-thumb" src="' + esc(src(r.photo)) + '" alt="">'; }],
        ['Eğitmen', function (r) { return '<div class="a-title">' + esc(r.name) + '</div><div class="a-sub">' + esc(r.title) + '</div>'; }],
        ['Programlar', function (r) { return D.courses.filter(function (c) { return c.instructorId === r.id; }).map(function (c) { return '<span class="pill me-1">' + esc(c.code) + '</span>'; }).join(''); }]
      ]
    },
    testimonials: {
      coll: 'testimonials', name: 'Yorum', prefix: 't',
      fields: [
        { k: 'name', l: 'Öğrenci adı', t: 'text', req: 1, col: 6 },
        { k: 'role', l: 'Başarı / Ünvan', t: 'text', col: 6, ph: 'YDT 2026 · 78 net' },
        { k: 'text', l: 'Yorum', t: 'textarea', rows: 4, req: 1 },
        { k: 'photo', l: 'Fotoğraf', t: 'image' }
      ],
      columns: [
        ['', function (r) { return '<img class="a-thumb" style="width:44px;border-radius:50%" src="' + esc(src(r.photo)) + '" alt="">'; }],
        ['Öğrenci', function (r) { return '<div class="a-title">' + esc(r.name) + '</div><div class="a-sub">' + esc(r.role) + '</div>'; }],
        ['Yorum', function (r) { return '<div class="a-sub" style="max-width:520px">' + esc(r.text) + '</div>'; }]
      ]
    },
    faqs: {
      coll: 'faqs', name: 'Soru', prefix: 'f',
      fields: [{ k: 'q', l: 'Soru', t: 'text', req: 1 }, { k: 'a', l: 'Cevap', t: 'textarea', rows: 4, req: 1 }],
      columns: [['Soru', function (r) { return '<div class="a-title">' + esc(r.q) + '</div><div class="a-sub">' + esc(r.a) + '</div>'; }]],
      sortable: true
    }
  };
  var VIEW_TITLES = { dashboard: 'Gösterge Paneli', slider: 'Ana Sayfa Slider', courses: 'Eğitimler (Ürünler)', announcements: 'Duyurular, Fırsatlar & Kampanyalar', instructors: 'Eğitmenler (Birim: Akademik Kadro)', testimonials: 'Öğrenci Yorumları', faqs: 'Sıkça Sorulan Sorular', stats: 'İstatistikler (Rakamlarla Biz)', messages: 'Şikâyet & Öneri Mesajları', enrollments: 'Ön Kayıt Talepleri', settings: 'Site Ayarları', data: 'Yedekleme & Veri' };

  /* =================================================================
     LİSTE GÖRÜNÜMÜ (şemadan)
     ================================================================= */
  var queries = {};
  function renderList(key) {
    var sc = SCHEMA[key], panel = $('[data-panel="' + key + '"]');
    var rows = D[sc.coll].map(function (r, i) { r.__i = i; return r; });
    if (sc.sort) rows = rows.slice().sort(sc.sort);
    var q = (queries[key] || '').toLocaleLowerCase('tr');
    if (q && sc.filter) rows = rows.filter(function (r) { return sc.filter(r, q); });
    var head = '<div class="a-card-head"><h2>' + D[sc.coll].length + ' ' + sc.name.toLocaleLowerCase('tr') + '</h2><div class="tools">' +
      (sc.filter ? '<input type="search" class="form-control form-control-sm" style="width:220px" placeholder="Ara…" aria-label="' + sc.name + ' ara" data-q="' + key + '" value="' + esc(queries[key] || '') + '">' : '') +
      '<button class="btn btn-primary btn-sm" data-new="' + key + '"><i class="fa-solid fa-plus"></i> Yeni ' + sc.name + '</button></div></div>';
    var table = rows.length ? '<div class="table-responsive"><table class="a-table"><thead><tr>' +
      (sc.sortable ? '<th>Sıra</th>' : '') + sc.columns.map(function (c) { return '<th>' + c[0] + '</th>'; }).join('') + '<th class="text-end">İşlem</th></tr></thead><tbody>' +
      rows.map(function (r, n) {
        return '<tr>' + (sc.sortable ? '<td><div class="btn-group btn-group-sm"><button class="btn btn-light" data-move="' + key + '" data-i="' + r.__i + '" data-dir="-1" aria-label="Yukarı taşı"' + (n === 0 ? ' disabled' : '') + '><i class="fa-solid fa-arrow-up"></i></button><button class="btn btn-light" data-move="' + key + '" data-i="' + r.__i + '" data-dir="1" aria-label="Aşağı taşı"' + (n === rows.length - 1 ? ' disabled' : '') + '><i class="fa-solid fa-arrow-down"></i></button></div></td>' : '') +
          sc.columns.map(function (c) { return '<td>' + c[1](r) + '</td>'; }).join('') +
          '<td><div class="a-actions">' + (sc.preview ? '<a class="btn btn-light" href="' + sc.preview(r) + '" target="_blank" title="Sitede gör" aria-label="Sitede gör"><i class="fa-solid fa-eye"></i></a>' : '') +
          '<button class="btn btn-light" data-edit="' + key + '" data-i="' + r.__i + '" title="Düzenle" aria-label="Düzenle"><i class="fa-solid fa-pen"></i></button>' +
          '<button class="btn btn-light text-danger" data-del="' + key + '" data-i="' + r.__i + '" title="Sil" aria-label="Sil"><i class="fa-solid fa-trash"></i></button></div></td></tr>';
      }).join('') + '</tbody></table></div>' : '<div class="empty"><i class="fa-regular fa-folder-open"></i>Kayıt bulunamadı.</div>';
    var extra = key === 'slider' ? '<div class="note mb-3"><i class="fa-solid fa-circle-info"></i> Slider ana sayfada 5 saniyede bir otomatik ilerler. En az <b>3 slayt</b> önerilir; her slayt bir eğitimin detay sayfasına bağlanır.</div>' :
      key === 'announcements' ? '<div class="note mb-3"><i class="fa-solid fa-circle-info"></i> Duyurular sitede <b>tarihe göre en yeniden en eskiye</b> sıralanır; ana sayfada en yeni 5 duyuru görünür. Her duyuruya görsel, PDF ve Word belgesi eklenebilir.</div>' : '';
    panel.innerHTML = extra + '<div class="a-card">' + head + table + '</div>';
    rows.forEach(function (r) { delete r.__i; });
  }

  /* =================================================================
     DÜZENLEME FORMU (şemadan)
     ================================================================= */
  var editing = null; // { key, index, state }
  function fieldHtml(f, v, state) {
    var id = 'f_' + f.k, col = f.col || 12, req = f.req ? ' required' : '';
    var lbl = '<label class="form-label' + (f.req ? ' req' : '') + '" for="' + id + '">' + f.l + '</label>';
    var help = f.help ? '<div class="form-text">' + esc(f.help) + '</div>' : '';
    var c;
    switch (f.t) {
      case 'textarea': c = '<textarea class="form-control" id="' + id + '" name="' + f.k + '" rows="' + (f.rows || 3) + '"' + req + '>' + esc(v) + '</textarea>'; break;
      case 'lines': c = '<textarea class="form-control" id="' + id + '" name="' + f.k + '" rows="' + (f.rows || 3) + '"' + req + '>' + esc((v || []).join('\n')) + '</textarea>'; break;
      case 'select':
        var opts = typeof f.opts === 'function' ? f.opts() : f.opts;
        c = '<select class="form-select" id="' + id + '" name="' + f.k + '"' + req + '><option value="">Seçin…</option>' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>'; break;
      case 'check': return '<div class="col-md-' + col + ' mb-3 d-flex align-items-end"><div class="form-check form-switch"><input class="form-check-input" type="checkbox" role="switch" id="' + id + '" name="' + f.k + '"' + (v ? ' checked' : '') + '><label class="form-check-label fw-semibold" for="' + id + '">' + f.l + '</label></div></div>';
      case 'cover': return '<div class="col-md-' + col + ' mb-3"><span class="form-label d-block">' + f.l + '</span><img class="cover-preview" id="coverPrev" alt="Kapak önizlemesi"></div>';
      case 'image':
        c = '<div class="img-field"><img class="prev" id="' + id + '_prev" src="' + esc(src(v)) + '" alt=""><div class="flex-grow-1">' +
          '<input class="form-control mb-2" id="' + id + '" name="' + f.k + '" value="' + (v && v.indexOf('data:') === 0 ? '' : esc(v)) + '" placeholder="Görsel yolu veya URL (assets/img/…)">' +
          '<input type="hidden" id="' + id + '_data" value="' + (v && v.indexOf('data:') === 0 ? 'keep' : '') + '">' +
          '<label class="btn btn-outline-primary btn-sm"><i class="fa-solid fa-upload"></i> Bilgisayardan yükle<input type="file" accept="image/*" hidden data-img="' + f.k + '"></label>' +
          '<div class="drop-hint">JPG, PNG, WebP · Yüklenen görseller otomatik olarak 1400px genişliğe sıkıştırılır.</div></div></div>';
        state[f.k] = v || '';
        break;
      case 'gallery':
        state[f.k] = (v || []).slice();
        c = '<div class="gallery-list" id="gal_' + f.k + '"></div><div class="d-flex gap-2 mt-2 flex-wrap"><label class="btn btn-outline-primary btn-sm"><i class="fa-solid fa-images"></i> Görsel ekle<input type="file" accept="image/*" multiple hidden data-gal="' + f.k + '"></label>' +
          '<div class="input-group input-group-sm" style="max-width:380px"><input class="form-control" placeholder="veya görsel yolu / URL" id="galUrl_' + f.k + '" aria-label="Görsel yolu"><button class="btn btn-outline-secondary" type="button" data-galurl="' + f.k + '">Ekle</button></div></div>';
        break;
      case 'files':
        state[f.k] = (v || []).map(function (a) { return Object.assign({}, a); });
        c = '<ul class="att-list" id="att_' + f.k + '"></ul><div class="upload-btns">' +
          '<label class="btn btn-outline-danger btn-sm"><i class="fa-solid fa-file-pdf"></i> PDF ekle<input type="file" accept="application/pdf,.pdf" hidden multiple data-att="' + f.k + '"></label>' +
          '<label class="btn btn-outline-primary btn-sm"><i class="fa-solid fa-file-word"></i> Word belgesi ekle<input type="file" accept=".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden multiple data-att="' + f.k + '"></label>' +
          '<label class="btn btn-outline-success btn-sm"><i class="fa-solid fa-file-image"></i> Resim ekle<input type="file" accept="image/*" hidden multiple data-att="' + f.k + '"></label></div>' +
          '<div class="drop-hint">Belge başına en fazla 1,5 MB. Ziyaretçiler ekleri duyuru penceresinden indirebilir.</div>';
        break;
      default:
        c = '<input class="form-control" type="' + f.t + '" id="' + id + '" name="' + f.k + '" value="' + esc(v == null ? '' : v) + '"' + (f.step ? ' step="' + f.step + '"' : '') + (f.ph ? ' placeholder="' + esc(f.ph) + '"' : '') + req + '>';
    }
    return '<div class="col-md-' + col + ' mb-3">' + lbl + c + help + (f.req ? '<div class="invalid-feedback">Bu alan zorunludur.</div>' : '') + '</div>';
  }
  function drawGallery(k) {
    var box = $('#gal_' + k); if (!box) return;
    box.innerHTML = editing.state[k].map(function (u, i) { return '<div class="g"><img src="' + esc(src(u)) + '" alt=""><button type="button" data-galdel="' + k + '" data-i="' + i + '" aria-label="Görseli kaldır">×</button></div>'; }).join('') || '<span class="a-sub">Henüz galeri görseli yok.</span>';
  }
  function drawAtt(k) {
    var box = $('#att_' + k); if (!box) return;
    box.innerHTML = editing.state[k].map(function (a, i) {
      return '<li><i class="fa-solid ' + (FILE_ICON[a.type] || FILE_ICON.other) + '"></i><span class="n">' + esc(a.name) + '</span><span class="pill pill--gray">' + a.type.toUpperCase() + '</span>' +
        '<button type="button" class="btn btn-sm btn-light text-danger" data-attdel="' + k + '" data-i="' + i + '" aria-label="Eki kaldır"><i class="fa-solid fa-xmark"></i></button></li>';
    }).join('') || '<li class="a-sub">Ek yok.</li>';
  }
  function updateCover() {
    var img = $('#coverPrev'); if (!img) return;
    var f = $('#editForm');
    img.src = S.cover({ code: f.code.value, level: f.level.value, category: f.category.value });
  }
  function openEditor(key, index) {
    var sc = SCHEMA[key], rec = index == null ? {} : D[sc.coll][index];
    if (index == null && key === 'announcements') rec = { date: today(), type: 'Duyuru' };
    if (index == null && key === 'courses') rec = { category: 'genel', weeks: 8, hoursPerWeek: 6, classSize: 12, rating: 5, students: 0 };
    editing = { key: key, index: index, state: {} };
    $('#editTitle').textContent = (index == null ? 'Yeni ' : 'Düzenle: ') + sc.name;
    $('#editBody').innerHTML = '<div class="row">' + sc.fields.map(function (f) { return fieldHtml(f, rec[f.k], editing.state); }).join('') + '</div>';
    sc.fields.forEach(function (f) { if (f.t === 'gallery') drawGallery(f.k); if (f.t === 'files') drawAtt(f.k); });
    if (key === 'courses') { updateCover(); ['code', 'level', 'category'].forEach(function (n) { $('#editForm')[n].addEventListener('input', updateCover); }); }
    $('#editForm').classList.remove('was-validated');
    bootstrap.Modal.getOrCreateInstance($('#editModal')).show();
  }
  // Form içindeki yükleme etkileşimleri
  $('#editBody').addEventListener('change', function (e) {
    var t = e.target;
    if (t.dataset.img) {
      var k = t.dataset.img; if (!t.files[0]) return;
      readFile(t.files[0], function (data) { editing.state[k] = data; $('#f_' + k + '_prev').src = data; $('#f_' + k).value = ''; $('#f_' + k + '_data').value = 'keep'; toast('Görsel yüklendi ve sıkıştırıldı.'); });
    }
    if (t.dataset.gal) {
      var g = t.dataset.gal;
      Array.prototype.forEach.call(t.files, function (file) { readFile(file, function (d) { editing.state[g].push(d); drawGallery(g); }); });
      t.value = '';
    }
    if (t.dataset.att) {
      var a = t.dataset.att;
      Array.prototype.forEach.call(t.files, function (file) {
        readFile(file, function (d) { editing.state[a].push({ name: file.name, type: fileType(file.name), url: d }); drawAtt(a); });
      });
      t.value = '';
    }
  });
  $('#editBody').addEventListener('input', function (e) {
    var t = e.target;
    if (t.id && /^f_/.test(t.id) && $('#' + t.id + '_prev')) { var k = t.name; editing.state[k] = t.value; $('#' + t.id + '_data').value = ''; $('#' + t.id + '_prev').src = src(t.value); }
  });
  $('#editBody').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.galdel) { editing.state[b.dataset.galdel].splice(+b.dataset.i, 1); drawGallery(b.dataset.galdel); }
    if (b.dataset.attdel) { editing.state[b.dataset.attdel].splice(+b.dataset.i, 1); drawAtt(b.dataset.attdel); }
    if (b.dataset.galurl) { var inp = $('#galUrl_' + b.dataset.galurl); if (inp.value.trim()) { editing.state[b.dataset.galurl].push(inp.value.trim()); inp.value = ''; drawGallery(b.dataset.galurl); } }
  });
  $('#editForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var form = this, sc = SCHEMA[editing.key];
    if (!form.checkValidity()) { form.classList.add('was-validated'); var bad = form.querySelector(':invalid'); if (bad) bad.focus(); return; }
    var list = D[sc.coll], rec = editing.index == null ? {} : Object.assign({}, list[editing.index]);
    sc.fields.forEach(function (f) {
      var el = form.elements[f.k];
      switch (f.t) {
        case 'cover': break;
        case 'check': rec[f.k] = el.checked; break;
        case 'number': rec[f.k] = el.value === '' ? null : Number(el.value); break;
        case 'lines': rec[f.k] = el.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean); break;
        case 'image': rec[f.k] = editing.state[f.k] || ''; break;
        case 'gallery': case 'files': rec[f.k] = editing.state[f.k]; break;
        default: rec[f.k] = el.value.trim();
      }
    });
    if (editing.index == null) {
      if (editing.key === 'courses') { var base = slug(rec.code || rec.title), id = base, n = 2; while (S.course(id) || D.courses.some(function (c) { return c.id === id; })) id = base + '-' + n++; rec.id = id; }
      else rec.id = uid(sc.prefix);
      list.push(rec);
    } else list[editing.index] = rec;
    save((editing.index == null ? 'Yeni ' + sc.name.toLocaleLowerCase('tr') + ' eklendi' : sc.name + ' güncellendi') + ' — sitede yayında.');
    bootstrap.Modal.getInstance($('#editModal')).hide();
    renderList(editing.key);
  });

  /* =================================================================
     GÖSTERGE PANELİ
     ================================================================= */
  var dashChart;
  function renderDashboard() {
    var msgs = S.messages(), enr = S.enrollments();
    var newMsg = msgs.filter(function (m) { return m.status === 'Yeni'; }).length;
    var waitEnr = enr.filter(function (m) { return m.status === 'Beklemede'; }).length;
    var anns = S.announcementsSorted();
    var p = $('[data-panel="dashboard"]');
    p.innerHTML =
      '<div class="row">' +
        kpi('fa-graduation-cap', D.courses.length, 'Yayındaki eğitim', '', 'courses') +
        kpi('fa-bullhorn', D.announcements.length, 'Duyuru / kampanya', 'kpi--red', 'announcements') +
        kpi('fa-envelope', newMsg, 'Yeni şikâyet & öneri', 'kpi--navy', 'messages') +
        kpi('fa-user-plus', waitEnr, 'Bekleyen ön kayıt', 'kpi--teal', 'enrollments') +
      '</div>' +
      '<div class="row">' +
        '<div class="col-xl-7"><div class="a-card"><div class="a-card-head"><h2>Kategorilere göre eğitim ve ortalama ücret</h2></div><div style="height:280px"><canvas id="dashChart" aria-label="Kategorilere göre eğitim sayısı grafiği" role="img"></canvas></div></div></div>' +
        '<div class="col-xl-5"><div class="a-card"><div class="a-card-head"><h2>Hızlı işlemler</h2></div><div class="d-grid gap-2">' +
          '<button class="btn btn-outline-primary text-start" data-new="announcements"><i class="fa-solid fa-bullhorn me-2"></i> Yeni duyuru yayınla (PDF / Word / görsel ekli)</button>' +
          '<button class="btn btn-outline-primary text-start" data-new="courses"><i class="fa-solid fa-graduation-cap me-2"></i> Yeni eğitim ekle</button>' +
          '<button class="btn btn-outline-primary text-start" data-new="slider"><i class="fa-solid fa-images me-2"></i> Slider\'a slayt ekle</button>' +
          '<button class="btn btn-outline-primary text-start" data-go="stats"><i class="fa-solid fa-chart-column me-2"></i> İstatistikleri güncelle</button>' +
          '<button class="btn btn-outline-primary text-start" data-go="data"><i class="fa-solid fa-download me-2"></i> İçeriği JSON olarak yedekle</button>' +
        '</div></div></div>' +
      '</div>' +
      '<div class="row">' +
        '<div class="col-xl-6"><div class="a-card"><div class="a-card-head"><h2>Son mesajlar</h2><div class="tools"><button class="btn btn-sm btn-light" data-go="messages">Tümü</button></div></div>' +
          (msgs.length ? '<table class="a-table"><tbody>' + msgs.slice(0, 5).map(function (m) { return '<tr><td><span class="pill ' + (m.type === 'Şikâyet' ? 'pill--red' : '') + '">' + esc(m.type) + '</span></td><td><div class="a-title">' + esc(m.subject) + '</div><div class="a-sub">' + esc(m.name) + ' · ' + F.date(m.createdAt) + '</div></td><td>' + statusPill(m.status) + '</td></tr>'; }).join('') + '</tbody></table>'
            : '<div class="empty"><i class="fa-regular fa-envelope-open"></i>Henüz mesaj yok. Sitedeki İletişim sayfasından form gönderildiğinde burada görünür.</div>') +
        '</div></div>' +
        '<div class="col-xl-6"><div class="a-card"><div class="a-card-head"><h2>Son duyurular</h2><div class="tools"><button class="btn btn-sm btn-light" data-go="announcements">Tümü</button></div></div><table class="a-table"><tbody>' +
          anns.slice(0, 5).map(function (a) { return '<tr><td class="a-sub" style="white-space:nowrap">' + F.date(a.date) + '</td><td class="a-title">' + esc(a.title) + '</td><td>' + (a.attachments || []).map(function (x) { return '<i class="fa-solid ' + FILE_ICON[x.type] + '"></i>'; }).join(' ') + '</td></tr>'; }).join('') +
        '</tbody></table></div></div>' +
      '</div>' +
      '<div class="note"><i class="fa-solid fa-circle-info"></i> <b>Nasıl çalışır?</b> Bu panel sunucu tarafı kod kullanmaz. Yaptığınız değişiklikler tarayıcının yerel depolamasına (localStorage) kaydedilir ve aynı tarayıcıda sitede anında görünür. Kalıcı yayın için <a href="#" data-go="data">Yedekleme & Veri</a> bölümünden içeriği JSON olarak dışa aktarıp <code>assets/js/data.js</code> dosyasına aktarabilirsiniz.' +
      (D.updatedAt ? ' <br><small>Son güncelleme: ' + new Date(D.updatedAt).toLocaleString('tr-TR') + '</small>' : '') + '</div>';
    if (window.Chart) {
      var labels = D.categories.map(function (c) { return c.name; });
      var counts = D.categories.map(function (c) { return D.courses.filter(function (x) { return x.category === c.id; }).length; });
      var avg = D.categories.map(function (c) { var l = D.courses.filter(function (x) { return x.category === c.id; }); return l.length ? Math.round(l.reduce(function (s, x) { return s + (x.price || 0); }, 0) / l.length) : 0; });
      if (dashChart) dashChart.destroy();
      dashChart = new Chart($('#dashChart'), {
        data: { labels: labels, datasets: [
          { type: 'bar', label: 'Eğitim sayısı', data: counts, backgroundColor: ['#2b59c3', '#e63946', '#0b1d3a'], borderRadius: 8, yAxisID: 'y', maxBarThickness: 60 },
          { type: 'line', label: 'Ortalama ücret (₺)', data: avg, borderColor: '#f4a261', backgroundColor: '#f4a261', yAxisID: 'y2', tension: .3 }
        ] },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, ticks: { precision: 0 } }, y2: { position: 'right', beginAtZero: true, grid: { display: false } } } }
      });
    }
  }
  function kpi(icon, val, label, cls, go) {
    return '<div class="col-sm-6 col-xl-3"><button type="button" class="a-card kpi ' + cls + ' w-100 text-start" data-go="' + go + '"><i class="fa-solid ' + icon + '"></i><div><b>' + val + '</b><span>' + label + '</span></div></button></div>';
  }
  function statusPill(s) { return '<span class="pill ' + ({ 'Yeni': 'pill--red', 'İnceleniyor': 'pill--amber', 'Yanıtlandı': 'pill--green', 'Beklemede': 'pill--amber', 'Arandı': '', 'Kayıt Oldu': 'pill--green', 'İptal': 'pill--gray' }[s] || '') + '">' + esc(s) + '</span>'; }

  /* =================================================================
     İSTATİSTİK EDİTÖRÜ
     ================================================================= */
  var SERIES = [
    ['levels', 'CEFR seviyelerine göre öğrenci', 'bar'], ['programs', 'Program türlerine göre dağılım', 'doughnut'],
    ['enrollment', 'Yıllara göre kayıt', 'line'], ['branches', 'Şubelere göre öğrenci', 'polarArea'],
    ['examSuccess', 'Sınavlarda hedefe ulaşma oranı (%)', 'bar'], ['satisfaction', 'Memnuniyet anketi (5 üzerinden)', 'radar']
  ];
  var previews = {};
  function renderStats() {
    var st = D.stats, p = $('[data-panel="stats"]');
    p.innerHTML = '<div class="note mb-3"><i class="fa-solid fa-circle-info"></i> Buradaki değerler sitedeki <a href="../statistics.html" target="_blank">Rakamlarla Biz</a> sayfasındaki sayaçları ve grafikleri besler. Değerleri değiştirdikçe önizleme güncellenir; <b>Kaydet</b> ile yayınlayın.</div>' +
      '<div class="a-card"><div class="a-card-head"><h2>Sayaçlar</h2><div class="tools"><button class="btn btn-sm btn-light" id="addCounter"><i class="fa-solid fa-plus"></i> Sayaç ekle</button></div></div><div class="table-responsive"><table class="a-table series-table"><thead><tr><th>Etiket</th><th>Değer</th><th>"+" öneki</th><th>İkon</th><th></th></tr></thead><tbody id="counterRows">' +
      st.counters.map(counterRow).join('') + '</tbody></table></div></div>' +
      '<div class="row">' + SERIES.map(function (s) {
        var d = st[s[0]];
        return '<div class="col-xl-6"><div class="a-card" data-series="' + s[0] + '"><div class="a-card-head"><h2>' + s[1] + '</h2><div class="tools"><button class="btn btn-sm btn-light" data-addrow="' + s[0] + '"><i class="fa-solid fa-plus"></i> Satır</button></div></div>' +
          '<div class="row"><div class="col-md-6"><table class="a-table series-table"><thead><tr><th>Etiket</th><th>Değer</th><th></th></tr></thead><tbody>' +
          d.labels.map(function (l, i) { return seriesRow(l, d.values[i]); }).join('') + '</tbody></table></div><div class="col-md-6"><div style="height:220px"><canvas id="prev_' + s[0] + '" aria-label="' + s[1] + ' önizleme" role="img"></canvas></div></div></div></div></div>';
      }).join('') + '</div>' +
      '<div class="position-sticky bottom-0 py-3" style="background:linear-gradient(transparent,#f3f5fa 40%)"><button class="btn btn-primary btn-lg" id="saveStats"><i class="fa-solid fa-floppy-disk"></i> İstatistikleri Kaydet ve Yayınla</button></div>';
    SERIES.forEach(function (s) { drawPreview(s[0], s[2]); });
  }
  function counterRow(c) {
    return '<tr><td><input class="form-control form-control-sm" data-c="label" value="' + esc(c.label) + '" aria-label="Etiket"></td><td><input type="number" class="form-control form-control-sm" data-c="value" value="' + c.value + '" aria-label="Değer"></td>' +
      '<td><input type="checkbox" class="form-check-input" data-c="prefix"' + (c.prefix ? ' checked' : '') + ' aria-label="Artı öneki"></td>' +
      '<td><select class="form-select form-select-sm" data-c="icon" aria-label="İkon">' + ICONS.map(function (i) { return '<option' + (i === c.icon ? ' selected' : '') + '>' + i + '</option>'; }).join('') + '</select></td>' +
      '<td><button class="btn btn-sm btn-light text-danger" data-rowdel aria-label="Satırı sil"><i class="fa-solid fa-trash"></i></button></td></tr>';
  }
  function seriesRow(l, v) {
    return '<tr><td><input class="form-control form-control-sm" data-s="label" value="' + esc(l) + '" aria-label="Etiket"></td><td><input type="number" step="any" class="form-control form-control-sm" data-s="value" value="' + v + '" aria-label="Değer"></td><td><button class="btn btn-sm btn-light text-danger" data-rowdel aria-label="Satırı sil"><i class="fa-solid fa-trash"></i></button></td></tr>';
  }
  function readSeries(key) {
    var rows = $all('[data-series="' + key + '"] tbody tr');
    return { labels: rows.map(function (r) { return $('[data-s=label]', r).value; }), values: rows.map(function (r) { return Number($('[data-s=value]', r).value) || 0; }) };
  }
  function drawPreview(key, type) {
    if (!window.Chart) return;
    var d = readSeries(key), cv = $('#prev_' + key); if (!cv) return;
    if (previews[key]) previews[key].destroy();
    var colors = ['#2b59c3', '#e63946', '#0b1d3a', '#2a9d8f', '#f4a261', '#5b8def', '#9fb8ee', '#ff8a5c'];
    previews[key] = new Chart(cv, { type: type, data: { labels: d.labels, datasets: [{ label: key, data: d.values, backgroundColor: type === 'line' || type === 'radar' ? 'rgba(43,89,195,.15)' : colors, borderColor: type === 'line' || type === 'radar' ? '#2b59c3' : '#fff', fill: true, tension: .3, borderRadius: 6 }] },
      options: { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { display: type === 'doughnut' || type === 'polarArea', position: 'bottom', labels: { boxWidth: 10 } } } } });
  }
  document.addEventListener('input', function (e) {
    var card = e.target.closest && e.target.closest('[data-series]');
    if (card) { var k = card.dataset.series; drawPreview(k, SERIES.filter(function (s) { return s[0] === k; })[0][2]); }
  });

  /* =================================================================
     MESAJLAR & ÖN KAYITLAR
     ================================================================= */
  function renderMessages() {
    var msgs = S.messages(), p = $('[data-panel="messages"]');
    p.innerHTML = '<div class="note mb-3"><i class="fa-solid fa-paper-plane"></i> İletişim sayfasındaki <b>Şikâyet ve Öneri Formu</b> ile gönderilen her mesaj, müşteri ilişkileri temsilcisine (<b>' + esc(D.settings.crmEmail) + '</b>) e-posta olarak iletilir ve burada listelenir. Alıcı adresini <a href="#" data-go="settings">Site Ayarları</a>\'ndan değiştirebilirsiniz.</div>' +
      '<div class="a-card"><div class="a-card-head"><h2>' + msgs.length + ' mesaj</h2></div>' +
      (msgs.length ? '<div class="table-responsive"><table class="a-table"><thead><tr><th>Tarih</th><th>Tür</th><th>Başlık</th><th>Gönderen</th><th>E-posta</th><th>Durum</th><th class="text-end">İşlem</th></tr></thead><tbody>' +
        msgs.map(function (m, i) {
          return '<tr><td class="a-sub" style="white-space:nowrap">' + new Date(m.createdAt).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' }) + '</td><td><span class="pill ' + (m.type === 'Şikâyet' ? 'pill--red' : '') + '">' + esc(m.type) + '</span></td>' +
            '<td class="a-title">' + esc(m.subject) + '</td><td>' + esc(m.name) + '<div class="a-sub">' + esc(m.email) + '</div></td><td><span class="pill pill--green"><i class="fa-solid fa-check"></i> Temsilciye iletildi</span></td><td>' + statusPill(m.status) + '</td>' +
            '<td><div class="a-actions"><button class="btn btn-light" data-msg="' + i + '" aria-label="Mesajı aç"><i class="fa-solid fa-eye"></i></button><button class="btn btn-light text-danger" data-msgdel="' + i + '" aria-label="Mesajı sil"><i class="fa-solid fa-trash"></i></button></div></td></tr>';
        }).join('') + '</tbody></table></div>' : '<div class="empty"><i class="fa-regular fa-envelope-open"></i>Henüz mesaj yok. <a href="../contact.html" target="_blank">İletişim sayfasından</a> bir deneme mesajı gönderin.</div>') + '</div>';
  }
  function openMessage(i) {
    var list = S.messages(), m = list[i];
    if (m.status === 'Yeni') { m.status = 'İnceleniyor'; S.saveMessages(list); refreshBadges(); }
    $('#viewTitleM').textContent = '[' + m.type + '] ' + m.subject;
    $('#viewBody').innerHTML = '<dl class="row mb-3"><dt class="col-sm-3">Gönderen</dt><dd class="col-sm-9">' + esc(m.name) + ' &lt;' + esc(m.email) + '&gt;</dd>' +
      (m.phone ? '<dt class="col-sm-3">Telefon</dt><dd class="col-sm-9">' + esc(m.phone) + '</dd>' : '') +
      '<dt class="col-sm-3">Tarih</dt><dd class="col-sm-9">' + new Date(m.createdAt).toLocaleString('tr-TR') + '</dd>' +
      '<dt class="col-sm-3">İletilen adres</dt><dd class="col-sm-9">' + esc(D.settings.crmEmail) + '</dd></dl>' +
      '<div class="msg-body">' + esc(m.message) + '</div>' +
      '<label class="form-label mt-3" for="msgStatus">Durum</label><select class="form-select" id="msgStatus" style="max-width:240px">' + ['Yeni', 'İnceleniyor', 'Yanıtlandı'].map(function (s) { return '<option' + (s === m.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select>';
    $('#viewFoot').innerHTML = '<a class="btn btn-primary" href="mailto:' + encodeURIComponent(m.email) + '?subject=' + encodeURIComponent('Re: ' + m.subject) + '"><i class="fa-solid fa-reply"></i> E-posta ile yanıtla</a><button class="btn btn-light" data-bs-dismiss="modal">Kapat</button>';
    $('#msgStatus').addEventListener('change', function () { var l = S.messages(); l[i].status = this.value; S.saveMessages(l); renderMessages(); refreshBadges(); toast('Durum güncellendi.'); });
    bootstrap.Modal.getOrCreateInstance($('#viewModal')).show();
    renderMessages();
  }
  function renderEnrollments() {
    var list = S.enrollments(), p = $('[data-panel="enrollments"]');
    p.innerHTML = '<div class="a-card"><div class="a-card-head"><h2>' + list.length + ' ön kayıt talebi</h2><div class="tools">' + (list.length ? '<button class="btn btn-sm btn-outline-primary" id="csvExport"><i class="fa-solid fa-file-csv"></i> CSV indir</button>' : '') + '</div></div>' +
      (list.length ? '<div class="table-responsive"><table class="a-table"><thead><tr><th>Tarih</th><th>Eğitim</th><th>Ad Soyad</th><th>İletişim</th><th>Format</th><th>Durum</th><th></th></tr></thead><tbody>' +
        list.map(function (e, i) {
          return '<tr><td class="a-sub">' + F.date(e.createdAt) + '</td><td class="a-title">' + esc(e.course) + '</td><td>' + esc(e.name) + (e.note ? '<div class="a-sub">' + esc(e.note) + '</div>' : '') + '</td><td>' + esc(e.phone) + '<div class="a-sub">' + esc(e.email) + '</div></td><td>' + esc(e.format) + '</td>' +
            '<td><select class="form-select form-select-sm" data-enr="' + i + '" aria-label="Durum">' + ['Beklemede', 'Arandı', 'Kayıt Oldu', 'İptal'].map(function (s) { return '<option' + (s === e.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select></td>' +
            '<td><button class="btn btn-sm btn-light text-danger" data-enrdel="' + i + '" aria-label="Sil"><i class="fa-solid fa-trash"></i></button></td></tr>';
        }).join('') + '</tbody></table></div>' : '<div class="empty"><i class="fa-regular fa-id-card"></i>Henüz ön kayıt yok. Eğitim detay sayfalarındaki form ile oluşturulan talepler burada listelenir.</div>') + '</div>';
  }

  /* =================================================================
     SİTE AYARLARI
     ================================================================= */
  var SETTINGS = [
    ['siteName', 'Site adı', 6], ['slogan', 'Slogan', 6], ['about', 'Kısa tanıtım (footer)', 12, 'textarea'],
    ['address', 'Açık adres', 12], ['phone', 'Telefon', 4], ['whatsapp', 'WhatsApp', 4], ['email', 'Genel e-posta', 4, 'email'],
    ['crmEmail', 'Müşteri ilişkileri temsilcisi e-postası (form alıcısı)', 6, 'email'], ['crmName', 'Temsilci adı', 6], ['hours', 'Çalışma saatleri', 12],
    ['mapLat', 'Harita enlem', 3, 'number'], ['mapLng', 'Harita boylam', 3, 'number'],
    ['social.instagram', 'Instagram', 3, 'url'], ['social.youtube', 'YouTube', 3, 'url'], ['social.linkedin', 'LinkedIn', 3, 'url'], ['social.x', 'X (Twitter)', 3, 'url'],
    ['designer', 'Web tasarımcı', 4], ['designerNote', 'Tasarımcı notu', 8]
  ];
  function getPath(o, p) { return p.split('.').reduce(function (a, k) { return a ? a[k] : ''; }, o); }
  function setPath(o, p, v) { var k = p.split('.'), last = k.pop(); k.forEach(function (x) { o = o[x] = o[x] || {}; }); o[last] = v; }
  function renderSettings() {
    var s = D.settings;
    $('[data-panel="settings"]').innerHTML = '<form class="a-card" id="settingsForm"><div class="a-card-head"><h2>İletişim, footer ve harita bilgileri</h2></div><div class="row">' +
      SETTINGS.map(function (f) {
        var v = getPath(s, f[0]), id = 'set_' + f[0].replace('.', '_');
        var ctl = f[3] === 'textarea' ? '<textarea class="form-control" id="' + id + '" data-set="' + f[0] + '" rows="2">' + esc(v) + '</textarea>' :
          '<input class="form-control" id="' + id + '" data-set="' + f[0] + '" type="' + (f[3] || 'text') + '"' + (f[3] === 'number' ? ' step="any"' : '') + ' value="' + esc(v) + '">';
        return '<div class="col-md-' + f[2] + ' mb-3"><label class="form-label" for="' + id + '">' + f[1] + '</label>' + ctl + '</div>';
      }).join('') + '</div><div class="d-flex gap-2"><button class="btn btn-primary"><i class="fa-solid fa-floppy-disk"></i> Ayarları Kaydet</button><a class="btn btn-light" target="_blank" href="https://www.google.com/maps/search/?api=1&query=' + s.mapLat + ',' + s.mapLng + '">Konumu haritada kontrol et</a></div></form>';
    $('#settingsForm').addEventListener('submit', function (e) {
      e.preventDefault();
      $all('[data-set]', this).forEach(function (el) { setPath(D.settings, el.dataset.set, el.type === 'number' ? Number(el.value) : el.value.trim()); });
      save('Site ayarları kaydedildi — header, footer ve iletişim sayfası güncellendi.');
    });
  }

  /* =================================================================
     YEDEKLEME & VERİ
     ================================================================= */
  function renderData() {
    var used = 0; try { for (var k in localStorage) if (localStorage.hasOwnProperty(k)) used += (localStorage[k].length + k.length) * 2; } catch (e) { }
    var pct = Math.min(100, used / (5 * 1024 * 1024) * 100);
    $('[data-panel="data"]').innerHTML =
      '<div class="row"><div class="col-lg-6"><div class="a-card"><h2 class="fs-5">İçeriği dışa aktar</h2><p>Tüm site içeriğini (eğitimler, duyurular ve ekleri, slider, istatistikler, ayarlar) tek bir JSON dosyası olarak indirin. Bu dosya yedek olarak saklanabilir veya başka bir tarayıcıya aktarılabilir.</p><button class="btn btn-primary" id="exportJson"><i class="fa-solid fa-download"></i> JSON Dışa Aktar</button></div></div>' +
      '<div class="col-lg-6"><div class="a-card"><h2 class="fs-5">İçeriği içe aktar</h2><p>Daha önce dışa aktarılmış bir JSON dosyasını yükleyerek içeriği geri yükleyin.</p><label class="btn btn-outline-primary"><i class="fa-solid fa-upload"></i> JSON Dosyası Seç<input type="file" accept="application/json,.json" hidden id="importJson"></label></div></div>' +
      '<div class="col-lg-6"><div class="a-card"><h2 class="fs-5">Depolama kullanımı</h2><p>Tarayıcı depolama alanı yaklaşık 5 MB ile sınırlıdır.</p><div class="storage-bar mb-2"><span style="width:' + pct.toFixed(1) + '%"></span></div><small>' + (used / 1024).toFixed(0) + ' KB kullanılıyor (%' + pct.toFixed(1) + ')</small></div></div>' +
      '<div class="col-lg-6"><div class="a-card"><h2 class="fs-5 text-danger">Varsayılana dön</h2><p>Paneldeki tüm içerik değişikliklerini silip sitenin orijinal içeriğine döner. Mesajlar ve ön kayıtlar korunur.</p><button class="btn btn-outline-danger" id="resetData"><i class="fa-solid fa-rotate-left"></i> Varsayılan İçeriğe Dön</button></div></div></div>' +
      '<div class="note"><b>Canlı yayına alma:</b> Dışa aktarılan JSON\'un içeriği <code>assets/js/data.js</code> dosyasındaki <code>window.FLUENTIA_DEFAULT_DATA = …</code> ifadesinin yerine yapıştırılıp <code>version</code> değeri artırıldığında, değişiklikler tüm ziyaretçiler için kalıcı hale gelir. İleride Firebase/Supabase gibi bir servis eklenirse yalnızca <code>store.js</code> değiştirilir.</div>';
  }

  /* =================================================================
     GENEL OLAYLAR & YÖNLENDİRME
     ================================================================= */
  var RENDER = { dashboard: renderDashboard, slider: function () { renderList('slider'); }, courses: function () { renderList('courses'); }, announcements: function () { renderList('announcements'); }, instructors: function () { renderList('instructors'); }, testimonials: function () { renderList('testimonials'); }, faqs: function () { renderList('faqs'); }, stats: renderStats, messages: renderMessages, enrollments: renderEnrollments, settings: renderSettings, data: renderData };
  function go(view) {
    if (!RENDER[view]) view = 'dashboard';
    $all('.a-nav button').forEach(function (b) { b.classList.toggle('active', b.dataset.view === view); if (b.dataset.view === view) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    $all('.a-panel').forEach(function (p) { p.classList.toggle('active', p.dataset.panel === view); });
    $('#viewTitle').textContent = VIEW_TITLES[view];
    document.title = VIEW_TITLES[view] + ' | Fluentia Yönetim';
    RENDER[view]();
    if (location.hash !== '#' + view) history.replaceState(null, '', '#' + view);
    document.body.classList.remove('side-open');
    window.scrollTo(0, 0);
  }
  function refreshBadges() {
    var n = S.messages().filter(function (m) { return m.status === 'Yeni'; }).length;
    var e = S.enrollments().filter(function (m) { return m.status === 'Beklemede'; }).length;
    $('#msgBadge').textContent = n || ''; $('#enrBadge').textContent = e || '';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button, a'); if (!b) return;
    var d = b.dataset;
    if (d.view) { go(d.view); return; }
    if (d.go) { e.preventDefault(); go(d.go); return; }
    if (d.new) { openEditor(d.new, null); return; }
    if (d.edit) { openEditor(d.edit, +d.i); return; }
    if (d.del) {
      var sc = SCHEMA[d.del], rec = D[sc.coll][+d.i];
      if (d.del === 'courses' && D.slider.some(function (s) { return s.courseId === rec.id; }) && !confirm('Bu eğitim slider\'da kullanılıyor. Silerseniz ilgili slayt gizlenir. Devam edilsin mi?')) return;
      if (!confirm('"' + (rec.title || rec.name || rec.q) + '" kalıcı olarak silinsin mi?')) return;
      D[sc.coll].splice(+d.i, 1); save(sc.name + ' silindi.'); renderList(d.del); return;
    }
    if (d.move) {
      var arr = D[SCHEMA[d.move].coll], i = +d.i, j = i + (+d.dir);
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp; save('Sıralama güncellendi.'); renderList(d.move); return;
    }
    if (d.msg) { openMessage(+d.msg); return; }
    if (d.msgdel) { if (!confirm('Mesaj silinsin mi?')) return; var l = S.messages(); l.splice(+d.msgdel, 1); S.saveMessages(l); renderMessages(); refreshBadges(); return; }
    if (d.enrdel) { if (!confirm('Ön kayıt silinsin mi?')) return; var en = S.enrollments(); en.splice(+d.enrdel, 1); S.saveEnrollments(en); renderEnrollments(); refreshBadges(); return; }
    if (d.addrow !== undefined) { $('[data-series="' + d.addrow + '"] tbody').insertAdjacentHTML('beforeend', seriesRow('Yeni', 0)); return; }
    if (d.rowdel !== undefined) { var card = b.closest('[data-series]'); b.closest('tr').remove(); if (card) card.dispatchEvent(new Event('input', { bubbles: true })); return; }
    if (b.id === 'addCounter') { $('#counterRows').insertAdjacentHTML('beforeend', counterRow({ label: 'Yeni sayaç', value: 0, icon: 'ti-star' })); return; }
    if (b.id === 'saveStats') {
      D.stats.counters = $all('#counterRows tr').map(function (r) { return { label: $('[data-c=label]', r).value, value: Number($('[data-c=value]', r).value) || 0, prefix: $('[data-c=prefix]', r).checked ? '+' : '', icon: $('[data-c=icon]', r).value }; });
      SERIES.forEach(function (s) { D.stats[s[0]] = readSeries(s[0]); });
      save('İstatistikler kaydedildi — Rakamlarla Biz sayfası güncellendi.'); return;
    }
    if (b.id === 'csvExport') {
      var rows = [['Tarih', 'Eğitim', 'Ad Soyad', 'Telefon', 'E-posta', 'Format', 'Not', 'Durum']].concat(S.enrollments().map(function (x) { return [x.createdAt, x.course, x.name, x.phone, x.email, x.format, x.note, x.status]; }));
      download('on-kayitlar.csv', '﻿' + rows.map(function (r) { return r.map(function (c) { return '"' + String(c || '').replace(/"/g, '""') + '"'; }).join(';'); }).join('\n'), 'text/csv'); return;
    }
    if (b.id === 'exportJson') { download('fluentia-icerik-' + today() + '.json', JSON.stringify(D, null, 2), 'application/json'); return; }
    if (b.id === 'resetData') { if (confirm('Tüm içerik değişiklikleri silinip varsayılan içeriğe dönülecek. Emin misiniz?')) { S.reset(); D = S.get(); toast('Varsayılan içerik geri yüklendi.'); renderData(); } return; }
    if (b.id === 'logout') { S.session.logout(); location.href = 'login.html'; return; }
    if (b.id === 'burger') { document.body.classList.toggle('side-open'); }
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.dataset.enr !== undefined) { var l = S.enrollments(); l[+t.dataset.enr].status = t.value; S.saveEnrollments(l); refreshBadges(); toast('Ön kayıt durumu güncellendi.'); }
    if (t.id === 'importJson' && t.files[0]) {
      var r = new FileReader();
      r.onload = function () {
        try {
          var obj = JSON.parse(r.result);
          if (!obj.courses || !obj.announcements || !obj.settings) throw new Error('Geçersiz dosya');
          D = obj; save('İçerik içe aktarıldı.'); renderData();
        } catch (err) { alert('Dosya okunamadı: ' + err.message); }
      };
      r.readAsText(t.files[0]);
    }
  });
  document.addEventListener('input', function (e) {
    if (e.target.dataset && e.target.dataset.q) { queries[e.target.dataset.q] = e.target.value; var pos = e.target.selectionStart; renderList(e.target.dataset.q); var inp = $('[data-q="' + e.target.dataset.q + '"]'); inp.focus(); inp.setSelectionRange(pos, pos); }
  });
  function download(name, text, type) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  refreshBadges();
  go(location.hash.slice(1) || 'dashboard');
})();
