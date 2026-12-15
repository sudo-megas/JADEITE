/** Turkish — the primary language (§13). */

export const tr = {
  common: {
    brand: 'JADEITE',
    continue: 'Devam et',
    back: 'Geri dön',
    working: 'İşleniyor…',
    close: 'Kapat',
    delete: 'Kaldır',
    actions: 'İşlemler'
  },

  firstRun: {
    title: 'Ana parolanızı oluşturun',
    lede: 'Bu parola kasanızı açan tek şeydir. Kasa bu makinede şifreli olarak saklanır ve dışarı hiçbir şey çıkmaz.',
    password: 'Ana parola',
    passwordConfirm: 'Ana parolayı doğrulayın',
    submit: 'Kasayı oluştur'
  },

  recovery: {
    title: 'Kurtarma anahtarınız',
    lede: 'Bunu kâğıda yazın ve güvenli bir yerde saklayın.',
    warningTitle: 'Bu anahtar bir daha asla gösterilmeyecek.',
    warningBody:
      'Parolanızı unutur ve bu anahtarı da kaybederseniz kasa kalıcı olarak açılamaz. Üçüncü bir kopya, arka kapı veya destek kanalı yoktur.',
    ack: 'Kurtarma anahtarını yazdım ve güvenli bir yerde sakladım.',
    maskedNotice: 'Bu ekran açıkken kasa kendini kilitledi. Anahtarı okumaya devam etmek için yeniden göster.',
    reveal: 'Anahtarı göster'
  },

  lock: {
    title: 'Kasa kilitli',
    ledeIdle: 'Hareketsizlik nedeniyle kilitlendi.',
    ledeReset: 'Parola değiştirildi. Yeni parolanızla girin.',
    password: 'Ana parola',
    submit: 'Kilidi aç',
    forgot: 'Parolamı unuttum'
  },

  reset: {
    title: 'Kurtarma anahtarı ile sıfırla',
    lede: 'Mevcut kurtarma anahtarınız kullanıldığında kalıcı olarak geçersiz olur ve yerine yenisi verilir.',
    keyLabel: 'Kurtarma anahtarı',
    newPassword: 'Yeni ana parola',
    newPasswordConfirm: 'Yeni ana parolayı doğrulayın',
    submit: 'Parolayı sıfırla'
  },

  nav: {
    section1: 'Gelir & Gider',
    section2: 'Ödemeler',
    section3: 'Varlıklar',
    section4: 'Hesap Alanı',
    overview: 'Genel Bakış',
    altinEgrisi: 'Altın Eğrisi',
    backup: 'Yedekleme',
    settings: 'Ayarlar',
    about: 'Hakkında',
    lock: 'Kilitle'
  },

  sections: {
    comingIn: 'Realisation {{roman}} ile gelecek.',
    section1: 'Yıl çalışma alanları, gelir ve gider sütunları.',
    section2: 'İleriye dönük ödeme takibi, banka sütunları ve limitler.',
    section3: 'Varlık defteri, mevcut varlıklar ve güncel fiyatlar.',
    section4: 'Serbest hesap alanı: toplam, ortalama, medyan.',
    overview: 'Tüm yılların özeti ve genel toplamlar.',
    altinEgrisi: 'Varlık defterinden türetilen grafikler.'
  },

  section1: {
    // The two computed headers keep the source workbook's own names, so the
    // owner reads the figure they already know by the name they already use.
    month: 'Ay',
    groupIncome: 'GELİR',
    groupExpense: 'GİDER',
    groupTotal: 'TOPLAM',
    incomeSubtotal: 'GELİR TOPLAM',
    netTotal: 'GENEL TOPLAM',
    yearTotal: 'Yıl toplamı',
    selection: 'Seçim · {{count}} ay',
    noRowsMatch: 'Filtreye uyan ay yok.',

    years: 'Yıllar',
    year: 'Yıl',
    addYear: 'Yıl ekle',
    addYearLede:
      'Yeni yıl, kendisinden önceki yılın sütunlarını devralır. Hiçbir tutar kopyalanmaz.',
    createYear: 'Yılı oluştur',
    noColumns: 'Bu yılın henüz sütunu yok. Aşağıdan ilk sütunu ekleyin.',

    yearMenu: '{{year}} yıl menüsü',
    yearMenuTitle: '{{year}} — yıl ayarları',
    accent: 'Yıl rengi',
    accentChoice: '{{index}}. renk',
    accentUseSequence: 'Palet sırasını kullan',
    deleteYear: 'Yılı sil',
    deleteYearDetail:
      '{{year}} yılı, {{columns}} sütunu ve {{count}} kaydıyla birlikte kalıcı olarak silinecek.',
    deleteYearWarningTitle: 'Bu işlem geri alınamaz.',
    deleteYearWarningBody:
      'Bu yıla ait her şey silinir. Diğer yıllar ve Ödemeler bölümü etkilenmez.',
    deleteYearConfirm: 'Yılı kalıcı olarak sil',
    lastYearKept: 'Tek kalan yıl silinemez.',

    newColumnName: 'Sütun adı',
    group: 'Grup',
    valueType: 'Değer türü',
    typePlain: 'Sayı',
    addColumn: 'Sütun ekle',
    rename: 'Yeniden adlandır',
    moveLeft: 'Sola',
    moveRight: 'Sağa',
    columnMenu: '{{name}} sütun menüsü',
    columnMenuTitle: 'Sütun ayarları',
    sortState: {
      none: 'sıralanmamış',
      ascending: 'artan sırada',
      descending: 'azalan sırada'
    },
    sortHint: 'Sıralamak için tıklayın',
    clearSort: 'Sıralamayı temizle',
    clearFilters: 'Filtreleri temizle',

    filter: 'Filtre',
    filterThreshold: 'Filtre değeri',
    filterMode: {
      all: 'Tümü',
      filled: 'Dolu',
      empty: 'Boş',
      refund: 'Yalnızca iadeler',
      atLeast: 'En az',
      atMost: 'En çok'
    },

    refund: 'İade',
    note: 'Not',
    cellDetails: '{{cell}} — ayrıntılar',
    cellDetailsTitle: 'Hücre ayrıntıları',
    detailsNeedAmount: 'Önce bir tutar girin: not ve iade işareti bir tutara aittir.',

    deleteColumn: 'Sütunu sil',
    deleteColumnDetail:
      '{{name}} sütunu ve bu yıldaki {{count}} kaydı ({{total}}) kalıcı olarak silinecek.',
    deleteColumnWarningTitle: 'Bu işlem geri alınamaz.',
    deleteColumnWarningBody:
      'Önceki yıllar etkilenmez — her yıl kendi sütun takımına sahiptir.',
    deleteColumnConfirm: 'Kalıcı olarak sil',

    parse: {
      NOT_A_NUMBER: 'Bu bir sayı değil.',
      NEGATIVE: 'Tutarlar pozitif girilir; geri ödeme için İade işaretini kullanın.',
      TOO_MANY_DECIMALS: 'En çok iki ondalık basamak (kuruş).',
      BAD_GROUPING: 'Binlik ayracı hatalı — Türkçe biçim: 1.234,56',
      TOO_LARGE: 'Bu sayı çok büyük.'
    },

    errors: {
      LOCKED: 'Kasa kilitli.',
      NO_SUCH_YEAR: 'Yıl bulunamadı.',
      YEAR_EXISTS: 'Bu yıl zaten var.',
      LAST_YEAR: 'Tek kalan yıl silinemez.',
      NO_SUCH_CATEGORY: 'Sütun bulunamadı.',
      DUPLICATE_NAME: 'Bu adda bir sütun zaten var.',
      INVALID_NAME: 'Sütun adı geçersiz.',
      INVALID_AMOUNT: 'Tutar geçersiz.',
      INVALID_YEAR: 'Yıl geçersiz.',
      INTERNAL: 'Beklenmeyen bir hata oluştu.'
    }
  },

  // Bölüm 2 — Ödemeler. Başlıklar kaynak çalışma kitabının kendi adlarını
  // korur, böylece sahibi zaten bildiği rakamı zaten kullandığı adla okur.
  section2: {
    month: 'AY',
    groupBanks: 'BANKA / KART',
    groupCounters: 'KARŞI SÜTUNLAR',
    totalDebt: 'TOPLAM BORÇ',
    creditLimit: 'KREDİ LİMİTİ',
    debt: 'BORÇ',
    remainingLimit: 'KALAN LİMİT',
    totalRemainingLimit: 'TOPLAM KALAN LİMİT',
    creditLimitOf: '{{name}} kredi limiti',
    counterPartyOf: '{{name}} — kişi',

    noBanks: 'Henüz sütun yok. Aşağıdan bir banka veya kart ekleyin.',

    newBankName: 'Banka / kart adı',
    bankKind: 'Sütun türü',
    bankKindBank: 'Banka / kart',
    bankKindCounter: 'Karşı sütun',
    newLimit: 'Kredi limiti',
    newParty: 'Kişi (örn. annem)',
    addColumn: 'Sütun ekle',

    rename: 'Yeniden adlandır',
    order: 'Sıra',
    moveLeft: 'Sola',
    moveRight: 'Sağa',
    bankMenu: '{{name}} sütun menüsü',
    bankMenuTitle: '{{name}} — sütun ayarları',

    deleteColumn: 'Sütunu sil',
    deleteColumnDetail: '{{name}} sütununda {{count}} kayıt var ({{total}}).',
    deleteColumnWarningTitle: '{{name}} silinsin mi?',
    deleteColumnWarningBody: 'Sütun ve hücreleri silinir; diğer sütunlar olduğu gibi kalır.',
    deleteColumnConfirm: 'Sütunu sil',

    parse: {
      NOT_A_NUMBER: 'Bu bir sayı değil.',
      NEGATIVE: 'Tutarlar pozitif girilir; azaltan bir ödeme için karşı sütun kullanın.',
      TOO_MANY_DECIMALS: 'En çok iki ondalık basamak (kuruş).',
      BAD_GROUPING: 'Binlik ayracı hatalı — Türkçe biçim: 1.234,56',
      TOO_LARGE: 'Bu sayı çok büyük.'
    },

    errors: {
      LOCKED: 'Kasa kilitli.',
      NO_SUCH_BANK: 'Sütun bulunamadı.',
      DUPLICATE_NAME: 'Bu adda bir sütun zaten var.',
      INVALID_NAME: 'Sütun adı geçersiz.',
      INVALID_AMOUNT: 'Tutar geçersiz.',
      INVALID_LIMIT: 'Kredi limiti geçersiz.',
      INVALID_MONTH: 'Ay geçersiz.',
      INTERNAL: 'Beklenmeyen bir hata oluştu.'
    }
  },

  section3: {
    subsections: 'Alt bölümler',
    views: {
      ledger: 'Defter',
      holdings: 'Mevcut Varlıklar',
      prices: 'Güncel Fiyatlar'
    },

    no: 'No',
    date: 'Tarih',
    datePlaceholder: 'GG/AA/YYYY',
    provisional: 'Tarih incelemede',
    type: 'Tür',
    direction: 'İşlem',
    acquire: 'Alış',
    dispose: 'Elden Çıkarma',
    denomination: 'Gramaj',
    count: 'Adedi',
    unattributed: '{{amount}} artan',
    unattributedHint:
      'Bir çıkış, bir parçayı bölmüş. Kalan ağırlık artık bütün bir parça değil, o yüzden ayrı gösteriliyor.',
    quantity: 'Miktar',
    totalQuantity: 'Toplam Miktar',
    unitPrice: 'Birim Fiyat',
    transactionTotal: 'İşlem Toplamı',
    source: 'Nereden / Nereye',
    person: 'Kişi',
    note: 'Not',
    unassigned: 'Ortak',

    perGram: '/ g',
    perPiece: '/ adet',
    perUnit: '/ birim',

    addRow: 'Ekle',
    deleteRow: '{{seq}} numaralı satırı sil',
    deleteRowConfirm: 'Sil',

    ledgerTotals: '{{count}} kayıt',
    provisionalCount: '{{count}} satırın tarihi incelemede',
    acquiredValue: 'Alış toplamı {{value}}',
    disposedValue: 'Çıkış toplamı {{value}}',

    types: {
      gram: 'Gram',
      ceyrek: 'Çeyrek',
      yarim: 'Yarım',
      tam: 'Tam',
      ata: 'Ata (Cumhuriyet)',
      iki_bucuk: '2,5 (İki Buçuklu)',
      besli: '5 (Beşli)',
      usd: 'Dolar',
      eur: 'Euro',
      gumus: 'Gümüş'
    },

    costBasis: 'Maliyet',
    marketValue: 'Piyasa Değeri',
    liveValue: 'Canlı Değer',
    liveValueHint:
      'Sağlayıcının fiyatıyla hesaplanmıştır. Piyasa değeri girdiğiniz fiyattan hesaplanır; bu sütun onun yerine geçmez.',
    liveSource: 'kaynak: {{provider}}',
    unrealised: 'Gerçekleşmemiş K/Z',
    grandTotal: 'GENEL TOPLAM',
    personTotal: '{{name}} toplamı',
    noHoldings: 'Henüz varlık yok. Deftere bir alış girin.',
    unpriced: 'Fiyat girilmedi',
    oversoldHint: 'Deftere kaydedilenden fazlası elden çıkarılmış.',
    discrepancyTitle: 'Defter kendisiyle uyuşmuyor.',
    discrepancyBody:
      '{{count}} varlıkta, kaydedilen alışlardan fazlası elden çıkarılmış görünüyor. Eksik bir alış satırı olması beklenir; girildiğinde bu uyarı kendiliğinden kalkar.',
    missingPrices: 'Fiyatı girilmemiş türler piyasa değerine katılmadı: {{types}}',

    pricesLede:
      'Girdiğiniz fiyat esastır. Canlı sağlayıcı onun yerine geçmez, yanında durur; ikisi belirgin biçimde ayrılırsa satır bunu söyler.',
    manualPrice: 'Girilen Fiyat',
    updatedAt: 'Güncellendi',
    livePrice: 'Canlı Fiyat',
    noProvider: 'Sağlayıcı yok',
    notQuoted: 'Kaynak vermiyor',
    clearPrice: 'Temizle',
    priceOf: '{{type}} fiyatı',

    refreshLive: 'Canlı fiyatları yenile',
    checkingLive: 'Sağlayıcıya bakılıyor…',
    lastChecked: 'Son bakış: {{when}}',
    neverChecked: 'Sağlayıcıya henüz bakılmadı.',
    refreshTooSoon:
      'Az önce bakıldı — sağlayıcıya {{seconds}} saniye sonra yeniden sorulabilir. Ekrandaki fiyatlar en son alınanlardır.',
    lastGood: 'Elde tutulan son geçerli fiyat: {{when}}',
    livePartial:
      'Sağlayıcı yanıt verdi, ancak {{expected}} fiyattan yalnızca {{quoted}} tanesi okunabildi. Okunanlar günceldir; diğerleri için ekrandaki el ile girilmiş fiyatlar geçerlidir.',
    lastPartial: 'Son yanıt eksikti: fiyatların bir bölümü okunamadı.',

    drift: {
      header: 'Sapma',
      none: 'Canlı fiyat yok',
      unpriced: 'Fiyat girilmedi',
      aligned: 'Uyumlu',
      alignedTitle:
        'Canlı fiyat ile girdiğiniz fiyat arasındaki fark {{threshold}} sınırının altında.',
      drifting: 'Sapma var',
      above: 'Canlı fiyat, girdiğiniz fiyatın {{percent}} üzerinde.',
      below: 'Canlı fiyat, girdiğiniz fiyatın {{percent}} altında.'
    },

    liveErrors: {
      OFFLINE: 'Bağlantı yok; sağlayıcıya ulaşılamadı.',
      TIMEOUT: 'Sağlayıcı zamanında yanıt vermedi.',
      MALFORMED: 'Sağlayıcının yanıtı okunamadı.',
      STALE_RANGE: 'Sağlayıcı istenen tarihe kadar getirmedi; gelen veri saklanmadı.',
      NO_DATA: 'Sağlayıcı bu aralık için veri döndürmedi.',
      UNKNOWN: 'Canlı fiyatlar alınamadı.'
    },

    persons: 'Kişiler',
    personName: 'Kişi adı',
    newPersonName: 'Yeni kişi adı',
    addPerson: 'Kişi ekle',
    builtinHint: '— sahibi bilinmeyen satırların yeri',
    chooseColour: '{{name}} için renk seç',
    colourSlot: '{{slot}}. renk',
    moveUp: '{{name}} yukarı',
    moveDown: '{{name}} aşağı',
    deletePersonTitle: '{{name}} kaldırılsın mı?',
    deletePersonDetail:
      '{{count}} defter satırı Ortak’a aktarılacak. Hiçbir satır silinmiyor; sahibi değişiyor.',
    deletePersonEmpty: 'Bu kişiye bağlı defter satırı yok.',
    deletePersonConfirm: 'Kaldır',

    parse: {
      NOT_A_NUMBER: 'Bu bir sayı değil.',
      NEGATIVE: 'Miktarlar pozitif girilir; çıkış için Elden Çıkarma seçin.',
      TOO_MANY_DECIMALS: 'Bu tür için daha az ondalık basamak girilir.',
      BAD_GROUPING: 'Binlik ayracı hatalı — Türkçe biçim: 1.234,56',
      TOO_LARGE: 'Bu sayı çok büyük.',
      ZERO: 'Miktar sıfır olamaz.',
      REQUIRED: 'Bu alan boş bırakılamaz.',
      INVALID_DATE: 'Tarih GG/AA/YYYY biçiminde ve gerçek bir gün olmalı.'
    },

    errors: {
      LOCKED: 'Kasa kilitli.',
      NO_SUCH_TRANSACTION: 'Satır bulunamadı.',
      NO_SUCH_PERSON: 'Kişi bulunamadı.',
      NO_SUCH_TYPE: 'Tür bulunamadı.',
      BUILTIN_PERSON: 'Ortak yeniden adlandırılamaz ve kaldırılamaz.',
      DUPLICATE_NAME: 'Bu adda bir kişi zaten var.',
      INVALID_NAME: 'Ad geçersiz.',
      INVALID_DATE: 'Tarih geçersiz.',
      INVALID_QUANTITY: 'Miktar geçersiz.',
      INVALID_PRICE: 'Fiyat geçersiz.',
      INTERNAL: 'Beklenmeyen bir hata oluştu.'
    }
  },

  section4: {
    total: 'TOPLAM',
    average: 'ORTALAMA',
    median: 'ORTANCA',
    counted: '{{count}} değer',
    none: '—',
    box: '{{number}}. kutu',
    clearAll: 'Tümünü temizle',
    clearConfirm: 'Temizle',

    parse: {
      NOT_A_NUMBER: 'Bu bir sayı değil.',
      NEGATIVE: 'Değerler pozitif girilir.',
      TOO_MANY_DECIMALS: 'En çok iki ondalık basamak.',
      BAD_GROUPING: 'Binlik ayracı hatalı — Türkçe biçim: 1.234,56',
      TOO_LARGE: 'Bu sayı çok büyük.'
    },

    errors: {
      LOCKED: 'Kasa kilitli.',
      INVALID_SLOT: 'Kutu numarası geçersiz.',
      INVALID_VALUE: 'Değer geçersiz.',
      INTERNAL: 'Beklenmeyen bir hata oluştu.'
    }
  },

  altin: {
    logScale: 'Logaritmik ölçek',
    filterType: 'Tür',
    filterPerson: 'Kişi',
    allTypes: 'Tümü',
    allPersons: 'Herkes',
    spektrum: 'Spektrum — birim fiyat',
    frekans: 'Frekans — alınan miktar',
    marketValue: 'Değer — elde olanın piyasa değeri',
    empty: 'Grafikler Varlıklar defterinden türetilir. Deftere bir alış girin, grafikler kendiliğinden çizilir.',
    crushed:
      'Değerler birkaç kat fark ediyor; doğrusal ölçekte küçükler eziliyor. Logaritmik ölçek her ikisini de okunur kılar.',
    marketStaysLinear:
      'Değer grafiği doğrusal kalır: elde olan sıfır veya eksi olabilir, bunların logaritmik ölçekte yeri yoktur.',
    provisional: 'Tarihi henüz doğrulanmamış {{count}} kayıt var; eğri o noktada yanıltabilir.'
  },

  overview: {
    lede: 'Her şey tek ekranda. Buradaki hiçbir rakam burada hesaplanmaz — hepsi ait olduğu bölümden gelir; üzerine tıklayınca oraya gidersiniz.',
    loading: 'Yıllar okunuyor…',
    empty: 'Henüz yıl yok. Gelir & Gider bölümünden bir yıl açın.',
    partial: 'Şu yıllar okunamadı ve hiçbir toplama katılmadı: {{years}}',
    partialSections: 'Bazı bölümler okunamadı ve hiçbir toplama katılmadı.',

    years: 'Yıllar',
    yearOther: 'Ayrıca {{types}} sütunları var',
    yearNoTry: 'Bu yılda TL sütunu yok',
    yearEmpty: 'Bu yılda henüz sütun yok',
    yearUnreadable: 'Bu yıl okunamadı',
    openYear: '{{year}} yılını aç',

    tiles: {
      debt: 'Güncel borç',
      debtNow: 'on iki ayın toplamı',
      remaining: 'Kalan limit',
      market: 'Varlık piyasa değeri',
      unrealised: 'Gerçekleşmemiş K/Z'
    },

    notes: {
      noBanks: 'Bu yılda kart sütunu yok',
      noHoldings: 'Elde varlık yok',
      noPricedHoldings: 'Hiçbir varlığın fiyatı girilmemiş',
      unpriced: '{{count}} tür fiyatsız — piyasa değerine katılmadı',
      gridUnreadable: 'Ödemeler tablosu okunamadı'
    },

    charts: {
      netByMonth: 'Aylara göre net',
      netByMonthLede: 'Yalnızca TL sütunu olan yıllar.',
      yoy: 'Yıldan yıla',
      value: 'Varlık değeri, zaman içinde',
      valueLede: 'Defterin kendi satırlarındaki fiyatlarla hesaplanır ve son işlemde biter — bu yüzden yukarıdaki, bugünün fiyatıyla hesaplanan kutucuktan farklıdır.',
      excluded: 'Dışarıda kalan yıllar: {{years}}'
    }
  },

  settings: {
    title: 'Ayarlar',
    appearance: 'Görünüm',
    palette: 'Renk paleti',
    zoom: 'Arayüz ölçeği',
    zoomHint: 'Pencere genelindeki metin ve arayüz öğelerini ölçekler (Ctrl+Artı, Ctrl+Eksi, Ctrl+0).',
    zoomIn: 'Büyüt',
    zoomOut: 'Küçült',
    zoomPercent: '%{{percent}}',
    zoomReset: 'Sıfırla',
    language: 'Dil',
    languageTurkish: 'Türkçe',
    languageEnglish: 'İngilizce',
    security: 'Güvenlik',
    autoLock: 'Otomatik kilit',
    autoLockUnit: 'dakika',
    prices: 'Canlı fiyatlar',
    priceRefreshHint:
      'Fiyatları elle yenilemek esastır. Açarsanız uygulama, kasa açıkken bu aralıkla sağlayıcıya kendiliğinden sorar; kapalıyken hiçbir şeye bağlanmaz.',
    priceRefreshOff: 'Kapalı',
    priceRefreshEvery: '{{minutes}} dakikada bir',
    paletteModeLight: 'açık',
    paletteModeDark: 'koyu',
    performance: 'Performans',
    noSwitchYet: 'Henüz yıl değiştirilmedi. Bir yıla geçin, ölçüm burada görünür.',
    switchDisplay: 'Ekran',
    switchFrames: 'kare',
    switchMedian: 'Ortanca kare süresi',
    switchWorst: 'En kötü kare',
    switchDropped: 'Düşen kare',
    formattingPreview: 'Biçim örneği'
  },

  backup: {
    title: 'Yedekleme',
    lede: 'Yedek, mühürlü tek bir dosyadır. İçindeki hiçbir şey JADEITE ve bir kimlik bilgisi olmadan okunamaz.',
    lastBackup: 'Son yedek',
    never: 'Hiç alınmadı',
    count: 'Alınan yedek sayısı',
    overdueTitle: 'Yedek alma zamanı geldi.',
    overdue: 'Seçtiğiniz aralıktan daha uzun süre geçti.',
    create: 'Yedek al',
    saved: 'Yedek yazıldı.',

    reminder: 'Bana hatırlat',
    reminderOff: 'Kapalı',
    reminderDays: '{{days}} günde bir',

    restoreTitle: 'Yedekten geri yükle',
    restore: 'Yedek dosyası seç',
    restoreEntry: 'Yedekten geri yükle',
    restoreLede:
      'Bu işlem bu makinedeki her şeyin yerine dosyadakileri koyar. İçinde ne olduğunu görmek için bir dosya seçin.',
    back: 'Geri dön',

    candidateCreatedAt: 'Alınma tarihi',
    candidateApp: 'Yazan JADEITE sürümü',
    candidateOrigin: 'Kaynak',
    originSame: 'Bu kasa',
    originOther: 'Başka bir kasa',
    candidateGeneration: 'Kurtarma anahtarı numarası',
    candidateSections: 'Son düzenlenme',
    sectionUnknown: 'Kayıtlı değil',

    confirmWarningTitle: 'Buradaki her şeyin yerine yenisi geçecek.',
    confirmWarning:
      'Bu makinedeki kasa önce veritabanının yanına kopyalanır, yani hiçbir şey yok edilmez — ama uygulama artık onu kullanmayacak.',

    credentialLabel: 'Bu yedek alındığında geçerli olan parola veya kurtarma anahtarı',
    credentialHint: 'İkisinden biri açar. Kurtarma anahtarını burada kullanmak onu tüketmez.',
    noCredentialNeeded:
      'Bu, şu anda açık olan kasanın yedeği; kimlik bilgisi gerekmez — alındığı sırada hangi parola geçerliyse fark etmez.',
    confirm: 'Bu kasanın yerine koy',
    cancel: 'Vazgeç',

    promptTitle: 'Şimdi bir yedek alın',
    promptLede: 'Kimlik bilgileriniz değişti; elinizdeki tüm yedekler artık eski kaldı.',
    promptWarningTitle: 'Eski yedekler eski kimlik bilgilerini ister.',
    promptWarning:
      'Bir yedek, alındığı anda geçerli olan parolayı ve kurtarma anahtarını taşır. Az önce değiştirdiğiniz kurtarma anahtarı artık yok.',
    promptSkip: 'Şimdi değil',

    truthTitle: 'Kimlik bilgileri ve yedek',
    truthLede: 'Neyi ne açar, ve hiçbir şeyin açmadığı durum.',
    truthColCase: 'Durum',
    truthColOutcome: 'Sonuç',
    truthCase1: 'Bu makinedeki kasa sağlam ve parolasını biliyorsunuz.',
    truthOutcome1:
      'Şimdiye kadar aldığınız her yedek açılabilir. Anahtar JADEITE’in elindedir ve bu kasanın herhangi bir yedeğini, alındığı sırada hangi parola geçerli olursa olsun açabilir. Eski parolaların önemi yoktur.',
    truthCase2: 'Kasa gitti — disk öldü — ve bir yedekten geri yüklüyorsunuz.',
    truthOutcome2:
      'O yedeğin alındığı anda geçerli olan parolaya veya kurtarma anahtarına ihtiyacınız var.',
    truthCase3: 'Kasa gitti, yedeğin parolası unutuldu ve kurtarma anahtarı kayboldu.',
    truthOutcome3: 'İçeri girmenin yolu yoktur. Bir arka kapı yoktur ve eklenemez.',
    truthMandatedTitle: 'Her parola değişikliğinden sonra JADEITE yedek ister.',
    truthMandated: 'En yeni yedeği en yeni kimlik bilgileriyle eşleşmiş tutan budur.',
    truthLimitation:
      'Dürüst bir sınır: bu kasayı mühürleyen anahtar hiç değişmez, bu yüzden çalınmış eski bir yedek, eski parolasıyla birlikte sonsuza dek okunabilir kalır. Parola değiştirmek başkasının elindeki kopyalara ulaşmaz. Bu, şifrelenmiş her dosya için geçerlidir ve burada kabul edilmiştir — korunulan tehlike hırsız değil, ölen disk ve unutan hafızadır.',
    truthGeneration: 'Şu anda geçerli kurtarma anahtarı {{generation}} numaralıdır.'
  },

  about: {
    tagline: 'Ekonomi Defteri',
    creator: 'Yapımcı',
    version: 'Sürüm',
    released: 'Yayın tarihi',
    repository: 'Kaynak kodu',
    readme: 'Belgeler',
    linksAreText:
      'Bu adresler bağlantı değildir. JADEITE hiçbir dış adresi açmaz; adresi kopyalayıp tarayıcınıza yapıştırın.',
    licence: 'Lisans',
    licenceRead: 'Lisansın tamamını oku',
    licenceTitle: 'GNU Genel Kamu Lisansı, sürüm 3',
    licenceBack: '← Hakkında sayfasına dön',
    motto: 'Built with Reason and Passion'
  },

  errors: {
    WRONG_CREDENTIAL: 'Kimlik bilgisi hatalı.',
    MALFORMED_RECOVERY_KEY: 'Kurtarma anahtarı geçersiz — yazımı kontrol edin.',
    WEAK_PASSWORD: 'Parola çok kısa.',
    VAULT_EXISTS: 'Bu makinede zaten bir kasa var.',
    NO_VAULT: 'Kasa bulunamadı.',
    ENVELOPE_CORRUPT: 'Anahtar dosyası okunamıyor.',
    LOCKED: 'Kasa kilitli.',
    CANCELLED: 'Hiçbir şey seçilmedi.',
    NO_CANDIDATE: 'Seçili yedek kalmadı. Yeniden seçin.',
    IO: 'Bu dosya okunamadı veya yazılamadı.',
    NOT_A_BACKUP: 'Bu bir JADEITE yedeği değil.',
    DAMAGED: 'Bu yedek zarar görmüş, güvenilmez. Başka bir kopya deneyin.',
    FUTURE_FORMAT: 'Bu yedek daha yeni bir JADEITE ile yazılmış. Önce bunu güncelleyin.',
    FUTURE_SCHEMA: 'Bu yedek daha yeni bir JADEITE’in verisini taşıyor. Önce bunu güncelleyin.',
    CREDENTIAL_REQUIRED: 'Bu yedek, alındığı parolayı veya kurtarma anahtarını ister.',
    PAYLOAD_UNREADABLE: 'Kimlik bilgisi dosyayı açtı, içindeki veri açılmıyor.',
    INTERNAL: 'Beklenmeyen bir hata oluştu.'
  },

  validation: {
    passwordsDoNotMatch: 'Parolalar eşleşmiyor.',
    passwordTooShort: 'Parola en az {{count}} karakter olmalı.'
  }
} as const
