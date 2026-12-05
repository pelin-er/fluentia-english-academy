window.FLUENTIA_DEFAULT_DATA = {
  version: 3,

  settings: {
    siteName: "Fluentia English Academy",
    slogan: "Speak English with confidence.",
    about: "Fluentia, A1'den C2'ye genel İngilizce, konuşma odaklı dersler ve YDT, YDS, YÖKDİL, IELTS, TOEFL sınav hazırlık programları sunan bir yabancı dil akademisidir.",
    address: "Ömerağa Mah. Alemdar Cad. No: 24 Kat: 3, 41300 İzmit / Kocaeli",
    phone: "+90 262 555 41 41",
    whatsapp: "+90 532 555 41 41",
    email: "info@fluentia-academy.com",
    crmEmail: "musteri.iliskileri@fluentia-academy.com",
    crmName: "Ayşe Korkmaz — Müşteri İlişkileri Temsilcisi",
    hours: "Hafta içi 09:00 – 21:30 · Cumartesi 10:00 – 18:00",
    mapLat: 40.7654,
    mapLng: 29.9408,
    social: {
      instagram: "https://instagram.com/",
      youtube: "https://youtube.com/",
      linkedin: "https://linkedin.com/",
      x: "https://x.com/"
    },
    designer: "Pelin Er",
    designerNote: "Web Tasarımı Dersi Projesi · Kocaeli Üniversitesi Teknoloji Fakültesi, Bilişim Sistemleri Mühendisliği"
  },

  /* Ana sayfa slider'ı — her slayt bir eğitimin detay sayfasına bağlanır */
  slider: [
    {
      id: "s1", courseId: "ydt",
      tag: "2027 YKS Dönemi",
      title: "YDT'de <span>80 nete</span> giden yol",
      text: "Deneme kulübü, kelime kampı ve haftalık birebir koçlukla 32 haftalık YDT Hazırlık Programı. Kontenjan sınırlıdır.",
      image: "assets/img/home-img2.png",
      bg: "assets/img/bg/home-bg.jpg",
      cta: "Programı İncele"
    },
    {
      id: "s2", courseId: "speaking-club",
      tag: "Konuşma Dersleri",
      title: "Speaking Club ile <span>akıcı konuş</span>",
      text: "En fazla 8 kişilik gruplarda, native eğitmenlerle haftada 3 akşam gerçek hayat senaryolarıyla konuşma pratiği.",
      image: "assets/img/about1.png",
      bg: "assets/img/bg/home-bg.jpg",
      cta: "Hemen Katıl"
    },
    {
      id: "s3", courseId: "ielts",
      tag: "Uluslararası Sınavlar",
      title: "IELTS <span>7.0+</span> hedefine hazırlan",
      text: "Gerçek sınav formatında 8 deneme, Writing Task 1-2 bireysel geri bildirim ve Speaking mock interview.",
      image: "assets/img/about3.png",
      bg: "assets/img/bg/home-bg.jpg",
      cta: "Detayları Gör"
    },
    {
      id: "s4", courseId: "b1",
      tag: "Genel İngilizce A1 – C2",
      title: "Seviyeni öğren, <span>B1'e</span> 10 haftada ulaş",
      text: "Ücretsiz seviye tespit sınavı sonrası sana uygun CEFR seviyesinden başla; her seviye sonunda sertifika al.",
      image: "assets/img/home-img1.png",
      bg: "assets/img/bg/home-bg.jpg",
      cta: "Kursu İncele"
    }
  ],

  categories: [
    { id: "genel", name: "Genel İngilizce", short: "A1 – C2 Seviyeleri", page: "general-english.html", icon: "ti-book" },
    { id: "konusma", name: "Konuşma Dersleri", short: "Speaking & Pronunciation", page: "speaking-classes.html", icon: "ti-comments" },
    { id: "sinav", name: "Sınav Hazırlık", short: "YDT · YDS · YÖKDİL · IELTS · TOEFL", page: "exam-preparation.html", icon: "ti-medall-alt" }
  ],

  courses: [
    /* ---------------- GENEL İNGİLİZCE ---------------- */
    {
      id: "a1", category: "genel", code: "A1", level: "A1", title: "A1 Beginner — Başlangıç",
      summary: "İngilizceye sıfırdan başlayanlar için temel kalıplar, günlük konuşmalar ve doğru telaffuz.",
      description: "A1 Beginner programı, İngilizce ile hiç tanışmamış ya da temelini yeniden kurmak isteyen yetişkinler için tasarlandı. Kendini tanıtma, alışveriş, yol tarifi, restoran gibi günlük durumlarda basit cümlelerle iletişim kurmayı öğrenirsiniz.\nDersler iletişimsel yaklaşımla işlenir; dilbilgisi ezber yerine bağlam içinde verilir. Her hafta bir konuşma atölyesi ve çevrimiçi platformda kelime tekrarları yer alır.",
      outcomes: ["Kendini ve çevresini basit cümlelerle tanıtır", "Present Simple, can, there is/are yapılarını kullanır", "Yaklaşık 600 temel kelimeyi tanır", "Yavaş ve net konuşmaları anlar"],
      syllabus: ["Hafta 1-2: Tanışma, sayılar, saatler", "Hafta 3-4: Günlük rutinler ve Present Simple", "Hafta 5-6: Ev, şehir, yön tarifi", "Hafta 7-8: Alışveriş, yemek, seviye sonu sınavı"],
      weeks: 8, hoursPerWeek: 6, lessons: 24, classSize: 12, format: "Yüz yüze / Online", schedule: "Pzt – Çar – Cum 19:00 – 21:00",
      startDate: "2027-01-11", price: 6500, oldPrice: 7400, instructorId: "selin", rating: 4.8, students: 520,
      image: "assets/img/course/5.png", gallery: ["assets/img/course/6.png", "assets/img/blog/3.jpg"], featured: true
    },
    {
      id: "a2", category: "genel", code: "A2", level: "A2", title: "A2 Elementary — Temel",
      summary: "Geçmiş ve gelecek zamanlarla deneyimlerini anlat, basit metinleri ve e-postaları anla.",
      description: "A2 Elementary programında öğrenciler A1'de edindikleri temeli genişletir; geçmiş deneyimlerini anlatabilir, planlarından söz edebilir ve kısa e-postalar yazabilir hale gelir.\nHer ünite gerçek hayattan bir görevle (otel rezervasyonu, iş başvurusu formu, tatil planı) tamamlanır.",
      outcomes: ["Past Simple ve going to ile geçmiş/gelecek anlatır", "Kısa e-posta ve mesajlar yazar", "Yaklaşık 1.200 kelimelik aktif söz varlığı", "Basit telefon görüşmelerini yürütür"],
      syllabus: ["Hafta 1-2: Geçmiş deneyimler", "Hafta 3-4: Karşılaştırmalar ve tercihler", "Hafta 5-6: Gelecek planları, seyahat", "Hafta 7-8: Sağlık, iş hayatı, seviye sonu sınavı"],
      weeks: 8, hoursPerWeek: 6, lessons: 24, classSize: 12, format: "Yüz yüze / Online", schedule: "Sal – Per 18:30 – 21:30",
      startDate: "2027-01-12", price: 6500, oldPrice: null, instructorId: "selin", rating: 4.7, students: 610,
      image: "assets/img/course/6.png", gallery: ["assets/img/blog/2.jpg", "assets/img/blog/6.jpg"], featured: false
    },
    {
      id: "b1", category: "genel", code: "B1", level: "B1", title: "B1 Intermediate — Orta",
      summary: "Fikirlerini gerekçeleriyle ifade et, iş ve seyahatte bağımsız kullanıcı ol.",
      description: "B1 Intermediate, \"bağımsız kullanıcı\" eşiğidir. Bu programda tanıdık konularda akıcı konuşma, görüş bildirme ve gerekçelendirme becerileri kazanırsınız.\nPresent Perfect, koşul cümleleri ve edilgen yapılar gibi kritik konular; haftalık münazara ve sunum etkinlikleriyle pekiştirilir.",
      outcomes: ["Görüşlerini gerekçeleriyle savunur", "Present Perfect, conditionals, passive kullanır", "Gazete ve blog yazılarının ana fikrini anlar", "150-180 kelimelik paragraflar yazar"],
      syllabus: ["Hafta 1-3: Deneyimler ve Present Perfect", "Hafta 4-5: Koşul cümleleri", "Hafta 6-7: Medya ve edilgen yapı", "Hafta 8-10: Sunum, münazara, seviye sonu sınavı"],
      weeks: 10, hoursPerWeek: 6, lessons: 30, classSize: 12, format: "Yüz yüze / Online / Hibrit", schedule: "Pzt – Çar – Cum 19:00 – 21:00",
      startDate: "2027-01-11", price: 7900, oldPrice: 8900, instructorId: "kerem", rating: 4.9, students: 740,
      image: "assets/img/blog/6.jpg", gallery: ["assets/img/course/5.png", "assets/img/sc.png"], featured: true
    },
    {
      id: "b2", category: "genel", code: "B2", level: "B2", title: "B2 Upper-Intermediate — Orta Üstü",
      summary: "Akademik ve profesyonel ortamlarda rahat iletişim; karmaşık metinleri anlama.",
      description: "B2 Upper-Intermediate programı, üniversite hazırlık, yurt dışı eğitim ve iş hayatı için gereken eşik seviyedir. Soyut konularda tartışabilir, detaylı yazılar yazabilir ve doğal hızdaki konuşmaları takip edebilirsiniz.\nProgramda TED konuşmaları, makale analizleri ve rapor yazma çalışmaları yer alır.",
      outcomes: ["Doğal hızdaki konuşma ve yayınları anlar", "Rapor, makale ve resmi e-posta yazar", "Phrasal verb ve collocation kullanımında akıcılık", "Soyut konularda tartışmaya katılır"],
      syllabus: ["Hafta 1-3: Narrative tenses, storytelling", "Hafta 4-6: Modal verbs, speculation", "Hafta 7-8: Reported speech, akademik yazma", "Hafta 9-10: Sunum projesi ve sertifika sınavı"],
      weeks: 10, hoursPerWeek: 6, lessons: 30, classSize: 12, format: "Yüz yüze / Online / Hibrit", schedule: "Sal – Per 18:30 – 21:30",
      startDate: "2027-01-12", price: 8400, oldPrice: null, instructorId: "kerem", rating: 4.8, students: 680,
      image: "assets/img/blog/3.jpg", gallery: ["assets/img/blog/2.jpg", "assets/img/course/6.png"], featured: false
    },
    {
      id: "c1", category: "genel", code: "C1", level: "C1", title: "C1 Advanced — İleri",
      summary: "Akıcı, doğal ve nüanslı İngilizce; akademik ve kurumsal düzeyde ifade gücü.",
      description: "C1 Advanced, İngilizceyi esnek ve etkili biçimde kullanmak isteyenler içindir. Uzun ve karmaşık metinleri anlar, örtük anlamları yakalar, akademik ve profesyonel amaçlarla yapılandırılmış metinler üretirsiniz.\nDersler; tartışma seminerleri, akademik yazma ve dinleme stratejileri üzerine kuruludur.",
      outcomes: ["Örtük anlamları ve tonu yakalar", "Akademik makale ve deneme yazar", "İleri düzey dilbilgisi: inversion, cleft sentences", "Toplantı ve seminerlerde etkin rol alır"],
      syllabus: ["Hafta 1-3: İleri dilbilgisi yapıları", "Hafta 4-6: Akademik okuma ve özetleme", "Hafta 7-9: Argümantatif yazma", "Hafta 10-12: Seminer sunumları ve sertifika"],
      weeks: 12, hoursPerWeek: 6, lessons: 36, classSize: 10, format: "Yüz yüze / Online", schedule: "Cmt 10:00 – 16:00",
      startDate: "2027-01-16", price: 9900, oldPrice: null, instructorId: "emily", rating: 4.9, students: 430,
      image: "assets/img/blog/2.jpg", gallery: ["assets/img/blog/4.jpg", "assets/img/course/5.png"], featured: false
    },
    {
      id: "c2", category: "genel", code: "C2", level: "C2", title: "C2 Proficiency — Uzman",
      summary: "Ana dili İngilizce olan bir kullanıcıya yakın yetkinlik; edebi ve teknik metinlerde ustalık.",
      description: "C2 Proficiency, dil yetkinliğinin en üst basamağıdır. Programda deyimler, üslup farklılıkları, edebi metin çözümlemesi ve çeviri teknikleri üzerinde çalışılır.\nCambridge C2 Proficiency sınavına hazırlık modülü isteğe bağlı olarak eklenebilir.",
      outcomes: ["Her türlü konuşma ve yazıyı zahmetsizce anlar", "Üslup ve register'ı bağlama göre ayarlar", "Deyim ve kalıp ifadeleri doğal kullanır", "Edebi ve teknik çeviri yapar"],
      syllabus: ["Hafta 1-4: Üslup, register ve deyimler", "Hafta 5-8: Edebi metin çözümlemesi", "Hafta 9-10: Çeviri atölyesi", "Hafta 11-12: Proficiency deneme sınavları"],
      weeks: 12, hoursPerWeek: 6, lessons: 36, classSize: 8, format: "Yüz yüze / Online", schedule: "Cmt 10:00 – 16:00",
      startDate: "2027-02-06", price: 11500, oldPrice: null, instructorId: "emily", rating: 5.0, students: 260,
      image: "assets/img/blog/4.jpg", gallery: ["assets/img/blog/5.jpg", "assets/img/blog/3.jpg"], featured: false
    },

    /* ---------------- KONUŞMA DERSLERİ ---------------- */
    {
      id: "speaking-club", category: "konusma", code: "SC", level: "A2 ve üzeri", title: "Speaking Club — Konuşma Kulübü",
      summary: "En fazla 8 kişilik gruplarda native eğitmenlerle haftada 3 akşam konuşma pratiği.",
      description: "Speaking Club, dilbilgisini bilen ama konuşurken tıkanan herkes için. Her oturum bir gerçek hayat senaryosu (iş görüşmesi, havalimanı, doktor, small talk, tartışma) etrafında kurgulanır.\nEğitmeniniz oturum sonunda telaffuz, akıcılık ve kelime seçimi üzerine kişisel notlar paylaşır. Seviyenize göre A2-B1 veya B2-C1 grubuna yerleştirilirsiniz.",
      outcomes: ["Konuşma kaygısını azaltır, özgüven kazandırır", "Gerçek hayat senaryolarında hazırlıksız konuşma", "Kişisel telaffuz ve akıcılık geri bildirimi", "Ayda 36 saat aktif konuşma süresi"],
      syllabus: ["1. Hafta: Small talk & networking", "2. Hafta: Travel & problem solving", "3. Hafta: Debate night", "4. Hafta: Job interview simulation"],
      weeks: 4, hoursPerWeek: 9, lessons: 12, classSize: 8, format: "Yüz yüze / Online", schedule: "Pzt – Çar – Per 20:00 – 23:00",
      startDate: "2027-01-04", price: 3900, oldPrice: 4500, priceUnit: "/ ay", instructorId: "daniel", rating: 4.9, students: 410,
      image: "assets/img/blog/6.jpg", gallery: ["assets/img/about1.png", "assets/img/course/6.png"], featured: true
    },
    {
      id: "one-to-one", category: "konusma", code: "1:1", level: "Tüm seviyeler", title: "Birebir Konuşma Dersi",
      summary: "Hedefine özel planlanan, saatini senin seçtiğin birebir online veya yüz yüze konuşma dersleri.",
      description: "Birebir derslerde program tamamen sizin hedefinize göre şekillenir: iş görüşmesi, yurt dışı seyahat, sunum veya sınav speaking bölümü.\nİlk derste 20 dakikalık bir konuşma analizi yapılır; ardından 10 derslik kişisel bir yol haritası çıkarılır. Dersler kayıt altına alınarak tekrar izleme imkânı sunulur.",
      outcomes: ["Kişisel hedefe göre özel müfredat", "Esnek ders saatleri (07:00 – 23:00)", "Her ders sonrası yazılı geri bildirim", "Ders kayıtlarına erişim"],
      syllabus: ["Ders 1: Konuşma analizi ve hedef belirleme", "Ders 2-9: Hedefe özel modüller", "Ders 10: İlerleme değerlendirmesi"],
      weeks: 5, hoursPerWeek: 2, lessons: 10, classSize: 1, format: "Online / Yüz yüze", schedule: "Esnek — siz seçin",
      startDate: "2027-01-04", price: 850, oldPrice: null, priceUnit: "/ ders", instructorId: "daniel", rating: 5.0, students: 190,
      image: "assets/img/blog/2.jpg", gallery: ["assets/img/team/team2.jpg", "assets/img/blog/5.jpg"], featured: false
    },
    {
      id: "business-english", category: "konusma", code: "BE", level: "B1 ve üzeri", title: "Business English & Sunum Becerileri",
      summary: "Toplantı, müzakere, sunum ve kurumsal yazışmalarda profesyonel İngilizce.",
      description: "Business English programı çalışan profesyoneller için tasarlandı. Toplantı yönetme, müzakere, etkili sunum ve kurumsal e-posta yazımı üzerine vaka çalışmalarıyla ilerler.\nProgram sonunda katılımcılar 10 dakikalık bir İngilizce sunumu kameraya karşı yapar ve detaylı değerlendirme alır.",
      outcomes: ["Toplantı açma, yönetme ve kapatma", "Müzakere ve ikna dili", "Profesyonel e-posta ve rapor yazımı", "Kamera önünde sunum pratiği"],
      syllabus: ["Hafta 1-2: Meetings", "Hafta 3-4: Negotiations", "Hafta 5-6: Presentations", "Hafta 7-8: Business writing ve final sunumu"],
      weeks: 8, hoursPerWeek: 4, lessons: 16, classSize: 10, format: "Hibrit", schedule: "Sal – Per 19:30 – 21:30",
      startDate: "2027-01-19", price: 8900, oldPrice: null, instructorId: "daniel", rating: 4.8, students: 220,
      image: "assets/img/course/5.png", gallery: ["assets/img/blog/1.jpg", "assets/img/blog/6.jpg"], featured: true
    },
    {
      id: "pronunciation", category: "konusma", code: "PR", level: "A2 ve üzeri", title: "Telaffuz & Aksan Atölyesi",
      summary: "Türk öğrencilerin en sık yaptığı telaffuz hatalarına odaklanan yoğun atölye.",
      description: "Bu atölye; th, w/v, kısa-uzun ünlüler, kelime vurgusu ve cümle tonlaması gibi Türkçe konuşanların zorlandığı sesleri hedefler.\nSes kayıt analiziyle başlangıç ve bitiş performansınız karşılaştırılır.",
      outcomes: ["IPA sembollerini okuyabilme", "Zorlu seslerde doğru artikülasyon", "Kelime ve cümle vurgusu", "Bağlantılı konuşma (connected speech)"],
      syllabus: ["Hafta 1: Ünlüler ve IPA", "Hafta 2: Zor ünsüzler (th, w, v, r)", "Hafta 3: Vurgu ve ritim", "Hafta 4: Tonlama ve connected speech"],
      weeks: 4, hoursPerWeek: 4, lessons: 8, classSize: 10, format: "Online", schedule: "Cmt 13:00 – 17:00",
      startDate: "2027-01-09", price: 3400, oldPrice: null, instructorId: "emily", rating: 4.7, students: 160,
      image: "assets/img/blog/1.jpg", gallery: ["assets/img/blog/5.jpg", "assets/img/about3.png"], featured: false
    },

    /* ---------------- SINAV HAZIRLIK ---------------- */
    {
      id: "ydt", category: "sinav", code: "YDT", level: "11-12. sınıf & mezun", title: "YDT Hazırlık Programı",
      summary: "YKS Yabancı Dil Testi için kelime, gramer, paragraf ve çeviri soru tiplerinde tam hazırlık.",
      description: "YDT Hazırlık Programı, YKS'nin Yabancı Dil Testi'nde 80 soruluk sınavda en yüksek neti hedefleyen 12. sınıf ve mezun öğrenciler için 32 haftalık yoğun bir programdır.\nHer hafta bir YDT denemesi, deneme sonrası soru çözüm dersi ve kişisel net analizi yapılır. Kelime kampı (2.500 kelime), çeviri ve paragraf tamamlama soru tiplerine özel stratejiler kazandırılır.",
      outcomes: ["30 adet tam YDT denemesi ve net analizi", "2.500 kelimelik akademik kelime kampı", "Her soru tipine özel çözüm stratejisi", "Haftalık birebir koçluk görüşmesi"],
      syllabus: ["1. Dönem (Eyl–Ara): Gramer ve kelime temeli", "2. Dönem (Oca–Mar): Soru tipleri ve stratejiler", "3. Dönem (Nis–Haz): Deneme maratonu"],
      weeks: 32, hoursPerWeek: 10, lessons: 160, classSize: 14, format: "Yüz yüze / Online", schedule: "Hafta içi 2 akşam + Cumartesi",
      startDate: "2027-01-04", price: 24000, oldPrice: 28000, instructorId: "selin", rating: 4.9, students: 560,
      image: "assets/img/blog/4.jpg", gallery: ["assets/img/sc.png", "assets/img/blog/5.jpg"], featured: true
    },
    {
      id: "yds", category: "sinav", code: "YDS", level: "B1 ve üzeri", title: "YDS / e-YDS Hazırlık",
      summary: "Akademik kadro, doktora ve kamu personeli için YDS ve e-YDS'de hedef puana ulaşma programı.",
      description: "YDS / e-YDS Hazırlık programı, akademik yükseltme, lisansüstü başvuru ve yabancı dil tazminatı için puan hedefleyen yetişkinlere yöneliktir.\nProgramda ÖSYM soru tiplerinin tamamı, zaman yönetimi ve eleme teknikleri çalışılır. Her hafta e-YDS formatında bilgisayar tabanlı deneme yapılır.",
      outcomes: ["80 soru için zaman yönetimi stratejisi", "Cümle tamamlama ve çeviri teknikleri", "Akademik kelime listesi (1.800 kelime)", "12 adet e-YDS formatında deneme"],
      syllabus: ["Hafta 1-4: Gramer ve bağlaçlar", "Hafta 5-8: Okuma ve paragraf soruları", "Hafta 9-12: Çeviri ve diyalog", "Hafta 13-14: Deneme kampı"],
      weeks: 14, hoursPerWeek: 6, lessons: 42, classSize: 14, format: "Online / Yüz yüze", schedule: "Pzt – Çar 19:00 – 22:00",
      startDate: "2027-01-11", price: 12500, oldPrice: null, instructorId: "selin", rating: 4.8, students: 340,
      image: "assets/img/blog/5.jpg", gallery: ["assets/img/blog/4.jpg", "assets/img/course/5.png"], featured: false
    },
    {
      id: "yokdil", category: "sinav", code: "YÖK", level: "B1 ve üzeri", title: "YÖKDİL Hazırlık (Fen · Sağlık · Sosyal)",
      summary: "Alanınıza özel metinlerle YÖKDİL Fen, Sağlık ve Sosyal Bilimler sınavlarına hazırlık.",
      description: "YÖKDİL Hazırlık programında öğrenciler alanlarına göre üç ayrı grupta çalışır. Okuma metinleri ve kelime listeleri Fen, Sağlık veya Sosyal Bilimler alanına göre seçilir.\nProgram, lisansüstü ve doçentlik başvurusu yapacak adaylar için en verimli yolu sunar.",
      outcomes: ["Alana özel akademik kelime listesi", "Uzun metin okuma ve çeviri stratejileri", "10 adet alan bazlı deneme sınavı", "Bireysel puan takibi"],
      syllabus: ["Hafta 1-4: Gramer ve akademik bağlaçlar", "Hafta 5-8: Alan metinleri", "Hafta 9-12: Deneme ve analiz"],
      weeks: 12, hoursPerWeek: 6, lessons: 36, classSize: 14, format: "Online", schedule: "Sal – Per 19:00 – 22:00",
      startDate: "2027-01-12", price: 11000, oldPrice: 12500, instructorId: "kerem", rating: 4.8, students: 290,
      image: "assets/img/blog/3.jpg", gallery: ["assets/img/blog/4.jpg", "assets/img/blog/2.jpg"], featured: false
    },
    {
      id: "ielts", category: "sinav", code: "IELTS", level: "B1+ / B2", title: "IELTS Academic Hazırlık",
      summary: "Listening, Reading, Writing ve Speaking modüllerinde 7.0+ band hedefli hazırlık.",
      description: "IELTS Academic Hazırlık programı yurt dışında eğitim, çalışma ve göç başvurusu için hedef band puanına ulaşmak isteyenler içindir.\nWriting Task 1 ve Task 2 çalışmaları eski bir IELTS eğitmeni tarafından bireysel olarak puanlanır; Speaking bölümü için her öğrenciye 4 adet birebir mock interview yapılır.",
      outcomes: ["4 modülde band descriptor'lara göre çalışma", "8 adet tam deneme sınavı", "Writing için bireysel puanlama ve geri bildirim", "4 birebir Speaking mock interview"],
      syllabus: ["Hafta 1-3: Listening & Reading stratejileri", "Hafta 4-7: Writing Task 1 & 2", "Hafta 8-10: Speaking Part 1-2-3", "Hafta 11-12: Deneme sınavları"],
      weeks: 12, hoursPerWeek: 8, lessons: 48, classSize: 10, format: "Yüz yüze / Online", schedule: "Sal – Per 19:00 – 22:00 + Cmt 10:00 – 12:00",
      startDate: "2027-01-12", price: 14900, oldPrice: 16900, instructorId: "emily", rating: 4.9, students: 380,
      image: "assets/img/blog/2.jpg", gallery: ["assets/img/about3.png", "assets/img/blog/1.jpg"], featured: true
    },
    {
      id: "toefl", category: "sinav", code: "TOEFL", level: "B1+ / B2", title: "TOEFL iBT Hazırlık",
      summary: "Amerika ve Kanada üniversite başvuruları için TOEFL iBT'de 100+ puan hedefi.",
      description: "TOEFL iBT Hazırlık programı, bilgisayar tabanlı sınav formatına birebir uygun simülasyonlarla ilerler. Integrated Writing ve Speaking görevleri için şablon ve not alma teknikleri öğretilir.\nProgram boyunca 6 tam TOEFL simülasyonu yapılır ve her biri bölüm bazında raporlanır.",
      outcomes: ["Not alma ve integrated task teknikleri", "6 tam bilgisayar tabanlı simülasyon", "Speaking için ses kaydı analizi", "Akademik dinleme (lecture) pratiği"],
      syllabus: ["Hafta 1-3: Reading & Listening", "Hafta 4-6: Speaking tasks", "Hafta 7-9: Integrated & Academic Discussion Writing", "Hafta 10-12: Simülasyonlar"],
      weeks: 12, hoursPerWeek: 6, lessons: 36, classSize: 10, format: "Online", schedule: "Pzt – Çar 19:00 – 22:00",
      startDate: "2027-02-01", price: 14900, oldPrice: null, instructorId: "daniel", rating: 4.7, students: 210,
      image: "assets/img/blog/5.jpg", gallery: ["assets/img/blog/3.jpg", "assets/img/blog/6.jpg"], featured: false
    }
  ],

  instructors: [
    { id: "emily", name: "Emily Carter", title: "Akademik Koordinatör · IELTS & C1-C2", photo: "assets/img/team/team1.jpg", bio: "Manchester doğumlu Emily, 12 yıldır İngilizce öğretiyor. CELTA ve DELTA sertifikalarına sahip; 6 yıl boyunca IELTS Speaking & Writing değerlendiricisi olarak görev yaptı.", certs: "CELTA, DELTA, MA TESOL", courses: 4, studentsTaught: 2400 },
    { id: "daniel", name: "Daniel Brooks", title: "Konuşma Dersleri Bölüm Başkanı", photo: "assets/img/team/team2.jpg", bio: "Toronto'dan gelen Daniel, iş dünyasında 8 yıl çalıştıktan sonra eğitime geçti. Speaking Club ve Business English programlarını yönetiyor.", certs: "CELTA, TESOL Business English", courses: 4, studentsTaught: 1850 },
    { id: "selin", name: "Selin Aydın", title: "YDT · YDS Sınav Hazırlık Koordinatörü", photo: "assets/img/team/team3.jpg", bio: "Boğaziçi Üniversitesi İngiliz Dili Eğitimi mezunu Selin, 10 yıldır YDT ve YDS hazırlık derslerine giriyor; öğrencilerinin YDT ortalaması 71 net.", certs: "ELT Lisans, MA Applied Linguistics", courses: 4, studentsTaught: 3100 },
    { id: "kerem", name: "Kerem Yıldız", title: "Genel İngilizce B1-B2 · YÖKDİL", photo: "assets/img/team/team4.jpg", bio: "Hacettepe Üniversitesi Mütercim-Tercümanlık mezunu Kerem, çeviri ve akademik okuma alanında uzman. Kocaeli'de 7 yıldır yetişkin gruplarına ders veriyor.", certs: "Mütercim-Tercümanlık, TKT", courses: 3, studentsTaught: 1600 }
  ],

  /* Duyurular / Fırsatlar / Kampanyalar — tarih alanına göre yeniden eskiye sıralanır */
  announcements: [
    {
      id: "n8", date: "2026-11-24", type: "Kampanya", title: "Kasım'a özel: Erken kayıtta %15 indirim",
      summary: "30 Kasım'a kadar Ocak dönemi tüm Genel İngilizce kurslarına kayıt olanlara %15 indirim.",
      content: "Ocak 2027 döneminde başlayacak A1'den C2'ye tüm Genel İngilizce kurslarımız için erken kayıt kampanyamız başladı.\n30 Kasım 2026 tarihine kadar kesin kaydını yaptıran öğrencilerimiz %15 indirimden yararlanır. Kampanya kardeş ve arkadaş indirimiyle birleştirilebilir; Speaking Club ve sınav hazırlık programlarında geçerli değildir.\nAyrıntılı fiyat listesi ekteki PDF dosyasında yer almaktadır.",
      image: "assets/img/blog/1.jpg",
      attachments: [{ name: "2027-ocak-donemi-fiyat-listesi.pdf", type: "pdf", url: "assets/docs/2027-ocak-donemi-fiyat-listesi.pdf" }]
    },
    {
      id: "n7", date: "2026-11-18", type: "Duyuru", title: "Ücretsiz seviye tespit sınavı her Cumartesi",
      summary: "Online veya kurumumuzda 40 dakikalık sınav + 10 dakikalık konuşma görüşmesi.",
      content: "Seviye Tespit Merkezimiz her Cumartesi 10:00 – 16:00 saatleri arasında ücretsiz seviye tespit sınavı düzenlemektedir.\nSınav; dilbilgisi, okuma ve dinleme bölümlerinden oluşan 40 dakikalık yazılı bölüm ile eğitmenlerimizle yapılan 10 dakikalık konuşma görüşmesinden oluşur. Sonuç raporunuz CEFR ölçeğine göre aynı gün e-postanıza gönderilir.\nSitemizdeki Seviye Tespit sayfasından 10 soruluk ön testi de çözebilirsiniz.",
      image: "assets/img/sc.png", attachments: []
    },
    {
      id: "n6", date: "2026-11-10", type: "Fırsat", title: "Başarılı öğrencilere %50'ye varan burs",
      summary: "Ekonomik desteğe ihtiyaç duyan başarılı üniversite öğrencileri için burs başvuruları açıldı.",
      content: "Fluentia Eğitim Fonu kapsamında 2027 Bahar döneminde 40 üniversite öğrencisine %25 ile %50 arasında eğitim bursu verilecektir.\nBaşvuru için ekteki Word formunu doldurup transkriptinizle birlikte 15 Aralık 2026 tarihine kadar e-posta ile iletmeniz yeterlidir. Burs sonuçları 22 Aralık'ta açıklanacaktır.",
      image: "assets/img/blog/6.jpg",
      attachments: [{ name: "burs-basvuru-formu.docx", type: "word", url: "assets/docs/burs-basvuru-formu.docx" }]
    },
    {
      id: "n5", date: "2026-10-28", type: "Duyuru", title: "2027 YDT Hazırlık programı kayıtları başladı",
      summary: "32 haftalık program 4 Ocak'ta başlıyor; ilk 20 kayda kelime kampı hediye.",
      content: "2027 YKS'ye hazırlanan 12. sınıf ve mezun öğrencilerimiz için YDT Hazırlık Programı kayıtları başladı.\nProgram 4 Ocak 2027'de başlar ve Haziran ayındaki sınava kadar devam eder. Haftalık deneme, net analizi ve birebir koçluk programa dahildir. İlk 20 kayda 2.500 kelimelik Kelime Kampı ücretsiz olarak tanımlanacaktır.\nDers programı ekte sunulmuştur.",
      image: "assets/img/blog/4.jpg",
      attachments: [
        { name: "ydt-2027-ders-programi.pdf", type: "pdf", url: "assets/docs/ydt-2027-ders-programi.pdf" }
      ]
    },
    {
      id: "n4", date: "2026-10-15", type: "Kampanya", title: "Arkadaşını getir, ikiniz de %10 kazanın",
      summary: "Kurumumuza yönlendirdiğiniz her yeni öğrenci için hem size hem arkadaşınıza indirim.",
      content: "Arkadaşını Getir kampanyası ile kurumumuza kayıt yaptıran her yeni öğrenci ve onu yönlendiren mevcut öğrencimiz bir sonraki kurs ücretinde %10 indirim kazanır.\nKampanya tüm programlarda geçerlidir ve 31 Aralık 2026 tarihine kadar sürmektedir.",
      image: "assets/img/blog/2.jpg", attachments: []
    },
    {
      id: "n3", date: "2026-09-30", type: "Duyuru", title: "Gebze şubemiz hizmete açıldı",
      summary: "8 derslikli yeni şubemizde Genel İngilizce ve Speaking Club grupları başladı.",
      content: "Gebze Hacıhalil Mahallesi'ndeki yeni şubemiz 8 derslik, bir dil laboratuvarı ve öğrenci çalışma salonuyla hizmete açıldı.\nŞubemizde Genel İngilizce (A1 – B2) ve Speaking Club grupları açılmıştır. Açılışa özel ilk ay Speaking Club ücretsizdir.",
      image: "assets/img/blog/3.jpg", attachments: []
    },
    {
      id: "n2", date: "2026-09-12", type: "Fırsat", title: "IELTS deneme sınavı — ücretsiz",
      summary: "Gerçek sınav koşullarında, 4 modüllü IELTS denemesi ve bireysel band raporu.",
      content: "27 Eylül Cumartesi günü kurumumuzda gerçek sınav koşullarında ücretsiz IELTS Academic deneme sınavı düzenlenecektir.\nKatılımcılar Listening, Reading, Writing ve Speaking modüllerinin tamamına girer; Writing ve Speaking bölümleri eğitmenlerimizce band descriptor'lara göre puanlanır. Kontenjan 40 kişiyle sınırlıdır.",
      image: "assets/img/blog/5.jpg", attachments: []
    },
    {
      id: "n1", date: "2026-08-25", type: "Duyuru", title: "Güz dönemi ders programları yayınlandı",
      summary: "Eylül – Aralık dönemi tüm şubelerin ders saatleri ve sınıf listeleri erişime açıldı.",
      content: "2026 Güz dönemi için tüm şubelerimizin ders programları yayınlanmıştır. Öğrencilerimiz sınıf ve eğitmen bilgilerine öğrenci panelinden de ulaşabilir.\nDers programı ekte PDF olarak sunulmuştur.",
      image: "assets/img/course/6.png",
      attachments: [{ name: "2026-guz-ders-programi.pdf", type: "pdf", url: "assets/docs/2026-guz-ders-programi.pdf" }]
    }
  ],

  /* "Rakamlarla Fluentia" istatistik sayfası verileri */
  stats: {
    counters: [
      { label: "Aktif Öğrenci", value: 3240, prefix: "+", icon: "ti-user" },
      { label: "Mezun Öğrenci", value: 18750, prefix: "+", icon: "ti-medall" },
      { label: "Eğitmen", value: 46, prefix: "", icon: "ti-id-badge" },
      { label: "Native Speaker Eğitmen", value: 12, prefix: "", icon: "ti-world" },
      { label: "Şube", value: 4, prefix: "", icon: "ti-home" },
      { label: "Derslik & Dil Lab.", value: 58, prefix: "", icon: "ti-blackboard" },
      { label: "Program", value: 15, prefix: "", icon: "ti-book" },
      { label: "Kurumsal Partner", value: 22, prefix: "+", icon: "ti-briefcase" }
    ],
    levels: { labels: ["A1", "A2", "B1", "B2", "C1", "C2"], values: [520, 610, 740, 680, 430, 260] },
    programs: { labels: ["Genel İngilizce", "Konuşma Dersleri", "Sınav Hazırlık"], values: [3240, 980, 1780] },
    enrollment: { labels: ["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"], values: [1150, 1320, 1780, 2240, 2610, 2930, 3240, 3610] },
    examSuccess: { labels: ["YDT", "YDS", "YÖKDİL", "IELTS", "TOEFL"], values: [91, 88, 90, 86, 84] },
    satisfaction: { labels: ["Eğitmen Kalitesi", "Ders Materyali", "Sınıf Ortamı", "Online Platform", "Rehberlik", "Fiyat / Performans"], values: [4.8, 4.6, 4.7, 4.5, 4.7, 4.4] },
    branches: { labels: ["İzmit Merkez", "Gebze", "Gölcük", "Online Kampüs"], values: [1180, 640, 360, 1060] }
  },

  testimonials: [
    { name: "Elif Şahin", role: "YDT 2026 · 78 net", photo: "assets/img/testimonial/1.png", text: "Haftalık denemeler ve net analizleri sayesinde zayıf olduğum paragraf tamamlama sorularını fark ettim. Selin Hoca'nın stratejileriyle 52 netten 78 nete çıktım." },
    { name: "Mert Kaya", role: "Yazılım Mühendisi · Speaking Club", photo: "assets/img/testimonial/2.png", text: "Dilbilgim iyiydi ama toplantılarda konuşamıyordum. Speaking Club'da 3 ay sonra yurt dışı ekiple günlük toplantıları rahatça yönetiyorum." },
    { name: "Zeynep Arslan", role: "IELTS 7.5 · Yüksek Lisans, Edinburgh", photo: "assets/img/testimonial/3.png", text: "Writing için aldığım bireysel geri bildirimler inanılmaz faydalıydı. Hedefim 7.0'dı, 7.5 aldım ve Edinburgh'a kabul edildim." },
    { name: "Ahmet Öztürk", role: "Akademisyen · YDS 85", photo: "assets/img/testimonial/4.png", text: "Online grupla iş çıkışı derslere katılabildim. e-YDS formatındaki denemeler sınav günü hiç şaşırmamamı sağladı." }
  ],

  faqs: [
    { q: "Hangi seviyeden başlayacağımı nasıl öğrenirim?", a: "Sitemizdeki 10 soruluk ön testi çözebilir ya da her Cumartesi düzenlenen ücretsiz seviye tespit sınavına katılabilirsiniz. Sınav sonucu CEFR (A1 – C2) ölçeğine göre raporlanır." },
    { q: "Dersler online mı yüz yüze mi?", a: "Programlarımızın çoğu yüz yüze, online ve hibrit seçenekleriyle sunulur. Online dersler canlı yapılır ve kayıtları 30 gün boyunca öğrenci panelinde kalır." },
    { q: "Kurs sonunda sertifika veriliyor mu?", a: "Evet. Seviye sonu sınavında %70 ve üzeri başarı gösteren ve derslerin en az %80'ine katılan öğrencilerimize CEFR seviyesini belirten katılım ve başarı sertifikası verilir." },
    { q: "Taksitli ödeme yapabilir miyim?", a: "Tüm kredi kartlarına 6 taksit, anlaşmalı bankalara 9 taksit imkânı sunuyoruz. Sınav hazırlık programlarında peşin ödemede ek %5 indirim uygulanır." },
    { q: "Kaçırdığım dersleri telafi edebilir miyim?", a: "Dönem içinde 3 derse kadar paralel gruplarda telafi hakkınız bulunur. Online derslerin kayıtlarını da izleyebilirsiniz." }
  ]
};
