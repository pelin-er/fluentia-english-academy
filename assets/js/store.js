/* =====================================================================
   Fluentia CMS Store — sunucusuz içerik yönetimi katmanı
   ===================================================================== */
(function (w) {
  'use strict';
  var KEY = 'fluentia_cms_data';
  var MSG_KEY = 'fluentia_messages';
  var ENR_KEY = 'fluentia_enrollments';
  var SESSION_KEY = 'fluentia_admin_session';

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function read(key, fallback) {
    try { var s = w.localStorage.getItem(key); return s ? JSON.parse(s) : fallback; } catch (e) { return fallback; }
  }
  function write(key, val) {
    try { w.localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (e) { alert('Tarayıcı depolama alanı doldu. Büyük dosyaları kaldırıp tekrar deneyin.'); return false; }
  }

  var Store = {
    get: function () {
      var d = read(KEY, null);
      var def = w.FLUENTIA_DEFAULT_DATA;
      if (!d || d.version !== def.version) return clone(def);
      return d;
    },
    save: function (data) { data.version = w.FLUENTIA_DEFAULT_DATA.version; data.updatedAt = new Date().toISOString(); return write(KEY, data); },
    reset: function () { w.localStorage.removeItem(KEY); },
    isCustomized: function () { return !!read(KEY, null); },

    /* --- yardımcı sorgular --- */
    course: function (id) { return this.get().courses.filter(function (c) { return c.id === id; })[0] || null; },
    category: function (id) { return this.get().categories.filter(function (c) { return c.id === id; })[0] || null; },
    instructor: function (id) { return this.get().instructors.filter(function (c) { return c.id === id; })[0] || null; },
    announcementsSorted: function () {
      return this.get().announcements.slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
    },

    /* --- iletişim formu mesajları (Şikâyet / Öneri) --- */
    messages: function () { return read(MSG_KEY, []); },
    addMessage: function (m) {
      var list = this.messages();
      m.id = 'm' + Date.now(); m.createdAt = new Date().toISOString(); m.status = 'Yeni';
      list.unshift(m); write(MSG_KEY, list); return m;
    },
    saveMessages: function (list) { write(MSG_KEY, list); },

    /* --- ön kayıt talepleri --- */
    enrollments: function () { return read(ENR_KEY, []); },
    addEnrollment: function (e) {
      var list = this.enrollments();
      e.id = 'e' + Date.now(); e.createdAt = new Date().toISOString(); e.status = 'Beklemede';
      list.unshift(e); write(ENR_KEY, list); return e;
    },
    saveEnrollments: function (list) { write(ENR_KEY, list); },

    /* --- demo yönetici oturumu (yalnızca istemci tarafı) --- */
    session: {
      login: function (user) { w.sessionStorage.setItem(SESSION_KEY, JSON.stringify({ user: user, at: Date.now() })); },
      logout: function () { w.sessionStorage.removeItem(SESSION_KEY); },
      current: function () { try { return JSON.parse(w.sessionStorage.getItem(SESSION_KEY)); } catch (e) { return null; } }
    }
  };

  /* --- biçimlendirme yardımcıları --- */
  var MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  Store.fmt = {
    date: function (iso) {
      if (!iso) return '';
      var p = iso.slice(0, 10).split('-');
      return parseInt(p[2], 10) + ' ' + MONTHS[parseInt(p[1], 10) - 1] + ' ' + p[0];
    },
    money: function (n) { return n == null || n === '' ? '' : '₺' + Number(n).toLocaleString('tr-TR'); },
    num: function (n) { return Number(n).toLocaleString('tr-TR'); },
    esc: function (s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
    },
    paragraphs: function (s) {
      return String(s || '').split(/\n+/).filter(Boolean).map(function (p) { return '<p>' + Store.fmt.esc(p) + '</p>'; }).join('');
    }
  };

  /* Seviye kodundan renkli kapak görseli (SVG) üretir — admin'den eklenen her yeni kurs otomatik kapak alır */
  var PALETTE = { genel: ['#2b59c3', '#5b8def'], konusma: ['#e63946', '#ff8a5c'], sinav: ['#0b1d3a', '#2b59c3'] };
  Store.cover = function (c) {
    var col = PALETTE[c.category] || PALETTE.genel;
    var code = Store.fmt.esc(c.code || c.level || '');
    var sub = Store.fmt.esc(c.level ? 'Seviye: ' + c.level : '');
    var fs = code.length > 4 ? 96 : code.length > 2 ? 120 : 150;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + col[0] + '"/><stop offset="1" stop-color="' + col[1] + '"/></linearGradient></defs>' +
      '<rect width="600" height="400" fill="url(#g)"/>' +
      '<circle cx="520" cy="60" r="120" fill="#fff" opacity=".08"/><circle cx="70" cy="380" r="140" fill="#fff" opacity=".07"/>' +
      '<path d="M430 250h110a18 18 0 0 1 18 18v62a18 18 0 0 1-18 18h-60l-30 26v-26h-20a18 18 0 0 1-18-18v-62a18 18 0 0 1 18-18z" fill="#fff" opacity=".18"/>' +
      '<text x="48" y="230" font-family="Plus Jakarta Sans, DM Sans, Arial, sans-serif" font-weight="800" font-size="' + fs + '" fill="#fff">' + code + '</text>' +
      '<text x="52" y="300" font-family="DM Sans, Arial, sans-serif" font-size="28" fill="#fff" opacity=".9">' + sub + '</text>' +
      '<text x="52" y="80" font-family="DM Sans, Arial, sans-serif" font-size="22" letter-spacing="4" fill="#fff" opacity=".75">FLUENTIA</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };

  w.Store = Store;
})(window);
