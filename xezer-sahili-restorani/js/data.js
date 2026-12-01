// xezer-sahili-restorani/js/data.js
// Simplified restaurant configuration, AZ/EN/RU translations, menu items, and seating zones.

window.XEZER_DATA = {
  config: {
    brandName: "Xəzər Sahili",
    brandSubtitle: "Sahil Restoranı · Corat",
    city: "Sumqayıt, Corat sahili",
    coordinates: {
      lat: 40.5742497,
      lng: 49.7224725,
      display: "40.5742° N, 49.7225° E"
    },
    googleMapsUrl:
      "https://www.google.com/maps/place/Sahil+Restorani+Corat/@40.5742679,49.7223293,17z/data=!4m6!3m5!1s0x403091413c6c5857:0x32c4abb30f248ef0!8m2!3d40.5742497!4d49.7224725!16s%2Fg%2F11h3fqf8g7?entry=ttu",
    wazeUrl: "https://waze.com/ul?ll=40.5742497,49.7224725&navigate=yes",
    // Demo əlaqə nömrəsi — restoranla razılaşdıqdan sonra buradan dəyişin
    phoneDisplay: "+994 (50) 000 00 00",
    phoneHref: "tel:+994500000000",
    whatsappNumber: "994500000000",
    openingHour: 10,
    closingHour: 24,
    hoursLabel: {
      az: "Hər gün: 10:00 – 00:00",
      en: "Daily: 10:00 – 00:00",
      ru: "Ежедневно: 10:00 – 00:00"
    }
  },

  i18n: {
    az: {
      navStory: "Haqqımızda",
      navMenu: "Menyu",
      navSpaces: "Məkanlar",
      navLocation: "Ünvan",
      navReserve: "WhatsApp Rezerv",
      openNow: "İndi açıqdır",
      closedNow: "Hazırda bağlıdır (10:00-da açılır)",
      heroEyebrow: "Sumqayıt, Corat sahili",
      heroTitle: "Xəzər sahilində sakit və dadlı süfrələr",
      heroDesc:
        "Təzə Xəzər balıqları, sac üstündə isti Corat qutabı, kömürdə manqal və dəniz kənarında samovar çayı.",
      ctaReserve: "WhatsApp ilə Rezerv Et",
      ctaMenu: "Menyuya Bax",
      ctaDirections: "Yol Göstər",
      statCoast: "Dənizə sıfır məsafə",
      statCoastSub: "Birbaşa Corat sahil xətti",
      statQutab: "Corat Qutabı ənənəsi",
      statQutabSub: "Sacda bişən təzə xəmir",
      statSpaces: "4 Fərqli Zona",
      statSpacesSub: "Terras, Ailəvi Köşk, VIP & Zal",
      storyEyebrow: "Coratın Sahil İrsi",
      storyTitle: "Səhər mehindən gün batımına qədər dənizlə iç-içə dad",
      storyText1:
        "Corat sahilinin ənənəvi qonaqpərvərlik ruhunu müasir rahatlıqla birləşdiririk. Təzə Xəzər balığı, odun közündə manqal kababları və orijinal Corat qutabı sifariş anında hazırlanır.",
      storyText2:
        "İstər ailəvi şam yeməyi, istərsə də banket və ad günü məclisləri üçün açıq sahil terrasımız, ailəvi besedkalarımız və qapalı panoram zalımız xidmətinizdədir.",
      pillar1Title: "Təzə Xəzər Balığı",
      pillar1Desc: "Nərə, kütüm, kefal və sazan — manqal və ya təndirdə.",
      pillar2Title: "Orijinal Corat Qutabı",
      pillar2Desc: "Dəvə əti, mal əti, göyərti və balqabaq — sumaq və qatıqla.",
      pillar3Title: "Samovar & Axşam Çayı",
      pillar3Desc: "Kömür samovarı, ağ gilas mürəbbəsi və ev paxlavası.",
      menuEyebrow: "Mətbəximiz",
      menuTitle: "Seçilmiş Menyu",
      menuSubtitle: "Ən çox sevilən Corat təamları və Xəzər dəniz məhsulları.",
      spacesEyebrow: "Məkanlar & Zallar",
      spacesTitle: "Oturma Zonaları",
      spacesSubtitle: "İstədiyiniz zonanı seçib birbaşa WhatsApp-la rezervasiya edin.",
      selectSpaceBtn: "WhatsApp ilə Seç",
      reserveEyebrow: "Sürətli WhatsApp Rezervasiyası",
      reserveTitle: "Masanızı 10 saniyəyə WhatsApp-la ayırın",
      reserveSubtitle:
        "Məlumatları seçib düyməyə basın — hazır rezervasiya mesajı birbaşa WhatsApp-da açılacaq.",
      labelName: "Adınız",
      placeholderName: "Məs: Ramil Əliyev",
      labelDate: "Tarix",
      labelTime: "Saat",
      labelGuests: "Qonaq Sayı",
      labelZone: "Oturma Zonası",
      labelNotes: "Qeyd (istəyə bağlı)",
      placeholderNotes: "Məs: Dənizə yaxın masa, ad günü, banket və s.",
      submitReserve: "WhatsApp-a Yaz & Rezerv Et",
      waDirectBtn: "Sadəcə WhatsApp-a Yaz",
      reserveReadyTitle: "Mesaj hazırdır!",
      reserveReadyDesc: "WhatsApp pəncərəsi açılmadısa, aşağıdakı düyməyə toxunun:",
      confirmWaBtn: "WhatsApp-da Aç",
      locationEyebrow: "Ünvan & Xəritə",
      locationTitle: "Corat Sahilində Sizi Gözləyirik",
      locationSubtitle: "Sumqayıt, Corat qəsəbəsi — dənizə sıfır məsafə və rahat parkinq.",
      locLabelAddress: "Ünvan",
      locValAddress: "Sahil Restoranı Corat — Sumqayıt, Corat sahili",
      locLabelHours: "İş Saatları",
      locLabelPhone: "Telefon / WhatsApp",
      btnGoogleMaps: "Google Maps-də Aç",
      btnWaze: "Waze ilə Gəl",
      btnCallNow: "Zəng Et",
      dockWa: "WhatsApp",
      footerRights: "Xəzər Sahili Restoranı (Sahil Restoranı Corat). Bütün hüquqlar qorunur.",
      footerPitchNote: "Demo versiya: Əlaqə nömrəsi və menyu js/data.js faylından dəyişdirilə bilər.",
      waGreeting: "Salam! Xəzər Sahili Restoranı (Corat) haqqında məlumat almaq istəyirəm.",
      waReserveIntro: "Salam! Xəzər Sahili Restoranı (Corat) üçün masa rezervasiyası etmək istəyirəm:"
    },
    en: {
      navStory: "About",
      navMenu: "Menu",
      navSpaces: "Spaces",
      navLocation: "Location",
      navReserve: "WhatsApp Booking",
      openNow: "Open Now",
      closedNow: "Closed Now (Opens at 10:00)",
      heroEyebrow: "Sumqayit, Jorat coast",
      heroTitle: "Calm seaside dining on the Caspian shore",
      heroDesc:
        "Fresh Caspian fish, hot sac-baked Jorat qutab, charcoal kababs, and evening samovar tea by the water.",
      ctaReserve: "Book via WhatsApp",
      ctaMenu: "View Menu",
      ctaDirections: "Directions",
      statCoast: "Waterfront Seating",
      statCoastSub: "Directly on Jorat coast",
      statQutab: "Jorat Qutab Craft",
      statQutabSub: "Fresh sac-baked pastry",
      statSpaces: "4 Distinct Zones",
      statSpacesSub: "Terrace, Family Cabins, VIP & Hall",
      storyEyebrow: "Coastal Heritage",
      storyTitle: "From morning breeze to sunset dining right by the sea",
      storyText1:
        "We blend traditional Jorat hospitality with relaxed coastal comfort. Fresh Caspian fish, wood-fired kababs, and signature qutab are made fresh to order.",
      storyText2:
        "Whether for family dinner or private celebrations, enjoy our open terrace, cozy family gazebos, and panoramic indoor hall.",
      pillar1Title: "Fresh Caspian Fish",
      pillar1Desc: "Sturgeon, kutum, mullet, and carp grilled over oak charcoal.",
      pillar2Title: "Signature Jorat Qutab",
      pillar2Desc: "Camel, beef, wild herbs, and pumpkin served hot with sumac.",
      pillar3Title: "Samovar Tea Ritual",
      pillar3Desc: "Wood-fired samovar tea with white cherry jam and pakhlava.",
      menuEyebrow: "Our Kitchen",
      menuTitle: "Selected Menu",
      menuSubtitle: "Signature Jorat dishes and fresh Caspian seafood.",
      spacesEyebrow: "Spaces & Halls",
      spacesTitle: "Seating Zones",
      spacesSubtitle: "Choose your preferred zone and message us directly on WhatsApp.",
      selectSpaceBtn: "Book This Zone",
      reserveEyebrow: "Quick WhatsApp Booking",
      reserveTitle: "Reserve your table on WhatsApp in 10 seconds",
      reserveSubtitle: "Select your details below to open a pre-filled WhatsApp message immediately.",
      labelName: "Your Name",
      placeholderName: "e.g. Ramil Aliyev",
      labelDate: "Date",
      labelTime: "Time",
      labelGuests: "Guests",
      labelZone: "Seating Zone",
      labelNotes: "Note (optional)",
      placeholderNotes: "Seafront table, birthday, banquet, etc.",
      submitReserve: "Send via WhatsApp",
      waDirectBtn: "Message on WhatsApp",
      reserveReadyTitle: "Message Ready!",
      reserveReadyDesc: "If WhatsApp did not open automatically, click below:",
      confirmWaBtn: "Open WhatsApp",
      locationEyebrow: "Address & Map",
      locationTitle: "Waiting for You on the Jorat Coast",
      locationSubtitle: "Sumqayit, Jorat coastline — beachfront location with convenient parking.",
      locLabelAddress: "Address",
      locValAddress: "Sahil Restorani Corat — Sumqayit, Jorat coast",
      locLabelHours: "Opening Hours",
      locLabelPhone: "Phone / WhatsApp",
      btnGoogleMaps: "Open Google Maps",
      btnWaze: "Waze Directions",
      btnCallNow: "Call",
      dockWa: "WhatsApp",
      footerRights: "Xəzər Sahili Restaurant (Sahil Restorani Corat). All rights reserved.",
      footerPitchNote: "Demo build: Phone number and menu items can be updated in js/data.js.",
      waGreeting: "Hello! I would like to inquire about Xəzər Sahili Restaurant (Corat).",
      waReserveIntro: "Hello! I would like to reserve a table at Xəzər Sahili Restaurant (Corat):"
    },
    ru: {
      navStory: "О нас",
      navMenu: "Меню",
      navSpaces: "Залы",
      navLocation: "Адрес",
      navReserve: "Бронь в WhatsApp",
      openNow: "Открыто сейчас",
      closedNow: "Закрыто (открытие в 10:00)",
      heroEyebrow: "Сумгаит, побережье Джорат",
      heroTitle: "Спокойный отдых и вкусная кухня у Каспия",
      heroDesc:
        "Свежая каспийская рыба, горячие джоратские кутабы на садже, мангал и чай из самовара на берегу моря.",
      ctaReserve: "Бронь через WhatsApp",
      ctaMenu: "Меню",
      ctaDirections: "Маршрут",
      statCoast: "У самой воды",
      statCoastSub: "Береговая линия Джората",
      statQutab: "Традиция кутабов",
      statQutabSub: "Свежая выпечка на садже",
      statSpaces: "4 Уютные Зоны",
      statSpacesSub: "Терраса, беседки, VIP и зал",
      storyEyebrow: "Наследие Джората",
      storyTitle: "Вкус каспийского побережья от рассвета до заката",
      storyText1:
        "Мы объединяем традиции гостеприимства Джората с современным уютом. Свежая рыба, ароматный мангал и кутабы готовятся сразу к вашему столу.",
      storyText2:
        "Открытая терраса, уединённые семейные беседки и панорамный зал ждут вас для семейного ужина или торжества.",
      pillar1Title: "Каспийская рыба",
      pillar1Desc: "Осетрина, кутум, кефаль и сазан на углях или в тандыре.",
      pillar2Title: "Джоратские кутабы",
      pillar2Desc: "С верблюжатиной, говядиной, зеленью и тыквой с сумахом.",
      pillar3Title: "Чай из самовара",
      pillar3Desc: "Чай с вареньем из белой черешни и домашней пахлавой.",
      menuEyebrow: "Наша кухня",
      menuTitle: "Избранное меню",
      menuSubtitle: "Фирменные блюда Джората и свежие дары Каспия.",
      spacesEyebrow: "Пространства",
      spacesTitle: "Зоны отдыха",
      spacesSubtitle: "Выберите зону и забронируйте стол в один клик через WhatsApp.",
      selectSpaceBtn: "Выбрать в WhatsApp",
      reserveEyebrow: "Быстрая бронь в WhatsApp",
      reserveTitle: "Забронируйте столик в WhatsApp за 10 секунд",
      reserveSubtitle: "Укажите данные — готовое сообщение сразу откроется в WhatsApp.",
      labelName: "Ваше имя",
      placeholderName: "Например: Рамиль Алиев",
      labelDate: "Дата",
      labelTime: "Время",
      labelGuests: "Гостей",
      labelZone: "Зона посадки",
      labelNotes: "Пожелания (необязательно)",
      placeholderNotes: "Стол у моря, день рождения, банкет...",
      submitReserve: "Отправить в WhatsApp",
      waDirectBtn: "Написать в WhatsApp",
      reserveReadyTitle: "Сообщение готово!",
      reserveReadyDesc: "Если WhatsApp не открылся автоматически, нажмите ниже:",
      confirmWaBtn: "Открыть WhatsApp",
      locationEyebrow: "Адрес и карта",
      locationTitle: "Ждём вас на побережье Джората",
      locationSubtitle: "Сумгаит, пос. Джорат — удобный подъезд и парковка у берега.",
      locLabelAddress: "Адрес",
      locValAddress: "Sahil Restorani Corat — Сумгаит, побережье Джорат",
      locLabelHours: "Часы работы",
      locLabelPhone: "Телефон / WhatsApp",
      btnGoogleMaps: "Открыть Google Maps",
      btnWaze: "Маршрут в Waze",
      btnCallNow: "Позвонить",
      dockWa: "WhatsApp",
      footerRights: "Ресторан Xəzər Sahili (Sahil Restorani Corat). Все права защищены.",
      footerPitchNote: "Демо-версия: контакты и меню легко меняются в файле js/data.js.",
      waGreeting: "Здравствуйте! Хочу уточнить информацию о ресторане Xəzər Sahili (Джорат).",
      waReserveIntro: "Здравствуйте! Хочу забронировать стол в ресторане Xəzər Sahili (Джорат):"
    }
  },

  categories: [
    { id: "all", az: "Hamısı", en: "All", ru: "Все" },
    { id: "qutab", az: "Corat Qutabı", en: "Jorat Qutab", ru: "Кутабы" },
    { id: "fish", az: "Xəzər Balıqları", en: "Caspian Fish", ru: "Рыба" },
    { id: "mangal", az: "Manqal & Kabab", en: "Mangal & Kabab", ru: "Мангал" },
    { id: "sac", az: "Sac & Plov", en: "Sac & Pilaf", ru: "Садж" },
    { id: "starters", az: "Qəlyanaltı", en: "Starters", ru: "Закуски" },
    { id: "tea", az: "Samovar & Çay", en: "Tea & Sweets", ru: "Чай" }
  ],

  menu: [
    {
      id: "qutab-camel",
      category: "qutab",
      price: 3.5,
      badge: { az: "Corat İmza", en: "Signature", ru: "Хит" },
      image: "assets/dish-qutab.jpg",
      name: {
        az: "Dəvə Ətindən Corat Qutabı",
        en: "Camel Meat Jorat Qutab",
        ru: "Кутаб с верблюжатиной"
      },
      desc: {
        az: "Nazik xəmir, sumaq, nar dənələri və ev qatığı ilə sacda isti servis.",
        en: "Crisp sac pastry served hot with sumac, pomegranate, and yogurt.",
        ru: "Тонкое тесто на садже с сумахом, гранатом и катыком."
      }
    },
    {
      id: "qutab-beef",
      category: "qutab",
      price: 2.5,
      image: "assets/dish-qutab.jpg",
      name: {
        az: "Mal Ətindən Qutab",
        en: "Beef Jorat Qutab",
        ru: "Кутаб с говядиной"
      },
      desc: {
        az: "Şirəli mal əti və nar turşusu ilə sac üstündə qızardılmış.",
        en: "Juicy minced beef seasoned with pomegranate glaze.",
        ru: "Сочная говядина с гранатовым соусом на садже."
      }
    },
    {
      id: "qutab-greens",
      category: "qutab",
      price: 2.0,
      image: "assets/dish-qutab.jpg",
      name: {
        az: "Göyərti Qutabı",
        en: "Wild Herbs Qutab",
        ru: "Кутаб с зеленью"
      },
      desc: {
        az: "İspanaq, şüyüd, keşniş, yaşıl soğan və təzə kərə yağı ilə.",
        en: "Fresh greens, dill, cilantro, and melted farm butter.",
        ru: "Свежая зелень и сливочное масло."
      }
    },
    {
      id: "qutab-pumpkin",
      category: "qutab",
      price: 2.2,
      image: "assets/dish-qutab.jpg",
      name: {
        az: "Balqabaqlı & Qozlu Qutab",
        en: "Pumpkin & Walnut Qutab",
        ru: "Кутаб с тыквой и орехами"
      },
      desc: {
        az: "Şirin balqabaq və qovrulmuş qoz ləpəsi ilə.",
        en: "Sweet seasonal pumpkin with toasted walnuts.",
        ru: "Сладкая тыква с грецким орехом."
      }
    },
    {
      id: "fish-sturgeon",
      category: "fish",
      price: 38.0,
      badge: { az: "Şef Tövsiyəsi", en: "Chef's Choice", ru: "Выбор шефа" },
      image: "assets/dish-mangal-fish.jpg",
      name: {
        az: "Nərə Balığı Şişdə",
        en: "Grilled Caspian Sturgeon",
        ru: "Шашлык из осетрины"
      },
      desc: {
        az: "Limon, təzə narşərab və kömür tərəvəzləri ilə.",
        en: "Sturgeon skewers with lemon, narsharab, and grilled tomatoes.",
        ru: "Осетрина на углях с лимоном и гранатовым соусом."
      }
    },
    {
      id: "fish-kutum",
      category: "fish",
      price: 26.0,
      badge: { az: "Sahil Klassikası", en: "Classic", ru: "Классика" },
      image: "assets/dish-mangal-fish.jpg",
      name: {
        az: "Xəzər Kütümü (Təndir / Ləvəngi)",
        en: "Caspian Kutum (Tandir / Lavangi)",
        ru: "Каспийский кутум"
      },
      desc: {
        az: "Qoz-alça ləvəngisi ilə və ya manqalda xırtıldayan servis.",
        en: "Stuffed with walnut-plum lavangi or wood-grilled.",
        ru: "С начинкой лявянги или на мангале."
      }
    },
    {
      id: "fish-kefal",
      category: "fish",
      price: 20.0,
      image: "assets/dish-mangal-fish.jpg",
      name: {
        az: "Kömürdə Təzə Kefal",
        en: "Grilled Caspian Mullet",
        ru: "Кефаль на углях"
      },
      desc: {
        az: "Dəniz duzu, kəklikotu və qırmızı soğan halqaları ilə.",
        en: "Crispy sea-salt mullet with wild thyme.",
        ru: "Хрустящая кефаль с тимьяном и красным луком."
      }
    },
    {
      id: "mangal-lula",
      category: "mangal",
      price: 14.0,
      badge: { az: "Sevilən", en: "Popular", ru: "Хит" },
      image: "assets/dish-kabab.jpg",
      name: {
        az: "Quzu Lülə Kababı",
        en: "Lamb Lula Kabab",
        ru: "Люля-кебаб из баранины"
      },
      desc: {
        az: "İsti lavaş, sumaxlı soğan və təzə göyərti ilə.",
        en: "Hand-minced lamb skewers in warm lavash with sumac onion.",
        ru: "Люля-кебаб в тёплом лаваше с луком и сумахом."
      }
    },
    {
      id: "mangal-tika",
      category: "mangal",
      price: 16.0,
      image: "assets/dish-kabab.jpg",
      name: {
        az: "Quzu Tikə & Antrikot",
        en: "Lamb Tika & Chops",
        ru: "Тика-кебаб и антрекот"
      },
      desc: {
        az: "Odun közündə bişmiş yumşaq quzu tikələri.",
        en: "Tender lamb cuts grilled over natural oak charcoal.",
        ru: "Нежная баранина на дубовых углях."
      }
    },
    {
      id: "sac-lamb",
      category: "sac",
      price: 34.0,
      badge: { az: "2-3 Nəfərlik", en: "For 2-3", ru: "На 2-3" },
      image: "assets/dish-sac.jpg",
      name: {
        az: "Xəzər Quzu Sacı",
        en: "Lamb Sac Pan",
        ru: "Садж с бараниной"
      },
      desc: {
        az: "Quzu əti, şabalıd, kartof, göbələk və xırtıldayan lavaş.",
        en: "Lamb, chestnuts, mushrooms, potatoes, and crisp lavash.",
        ru: "Баранина, каштаны, грибы, картофель и лаваш."
      }
    },
    {
      id: "starter-mangal-salad",
      category: "starters",
      price: 7.5,
      image: "assets/dish-kabab.jpg",
      name: {
        az: "Manqal Salatı & Motal Pendiri",
        en: "Mangal Salad & Motal Cheese",
        ru: "Мангал-салат и сыр мотал"
      },
      desc: {
        az: "Közlənmiş tərəvəzlər, reyhan, zeytun yağı və təndir çörəyi.",
        en: "Fire-roasted vegetables with purple basil and artisan cheese.",
        ru: "Запечённые овощи с базиликом и горным сыром."
      }
    },
    {
      id: "tea-samovar",
      category: "tea",
      price: 18.0,
      badge: { az: "Axşam Zövqü", en: "Evening", ru: "Вечер" },
      image: "assets/samovar-tea.jpg",
      name: {
        az: "Kömür Samovarı & Paxlava Dəsti",
        en: "Samovar Tea & Pakhlava Set",
        ru: "Самовар и пахлава"
      },
      desc: {
        az: "Kəklikotulu çay, ağ gilas mürəbbəsi, limon və Bakı paxlavası.",
        en: "Thyme black tea, white cherry jam, lemon, and pakhlava.",
        ru: "Чай с чабрецом, варенье из белой черешни и пахлава."
      }
    }
  ],

  spaces: [
    {
      id: "terrace",
      capacity: { az: "60 nəfərə qədər", en: "Up to 60 guests", ru: "До 60 гостей" },
      image: "assets/hero-terrace.jpg",
      name: {
        az: "Sahil Terrası (Açıq Hava)",
        en: "Seafront Open Terrace",
        ru: "Открытая морская терраса"
      },
      desc: {
        az: "Xəzər dalğalarının səsi və gün batımı altında dənizkənarı masalar.",
        en: "Open-air deck just steps from the Caspian waves and sunset views.",
        ru: "Терраса у самой воды с видом на каспийский закат."
      },
      features: {
        az: ["Dənizə sıfır mənzərə", "Axşam işıqlandırması"],
        en: ["Direct shoreline view", "Evening lantern ambiance"],
        ru: ["Прямой вид на море", "Вечерняя подсветка"]
      }
    },
    {
      id: "gazebo",
      capacity: { az: "6–14 nəfərlik köşklər", en: "6–14 guest cabins", ru: "Беседки 6–14 чел." },
      image: "assets/space-pavilion.jpg",
      name: {
        az: "Ailəvi Sahil Köşkləri",
        en: "Private Family Cabins",
        ru: "Семейные беседки"
      },
      desc: {
        az: "Ailənizlə tam sərbəst vaxt keçirmək üçün küləkdən qorunmalı sahil besedkaları.",
        en: "Cozy semi-private seaside pavilions ideal for family gatherings.",
        ru: "Уютные беседки с защитой от ветра для семейного отдыха."
      },
      features: {
        az: ["Tam məxfilik", "Uşaqlar üçün rahat sahə"],
        en: ["Private setting", "Family-friendly space"],
        ru: ["Приватность", "Удобно с детьми"]
      }
    },
    {
      id: "vip",
      capacity: { az: "16–45 nəfərlik banket", en: "16–45 banquet", ru: "Банкет до 45 чел." },
      image: "assets/space-pavilion.jpg",
      name: {
        az: "VIP & Banket Zalı",
        en: "VIP & Banquet Hall",
        ru: "VIP и Банкетный зал"
      },
      desc: {
        az: "Ad günü, nişan və ailə məclisləri üçün dəniz mənzərəli xüsusi zal.",
        en: "Sea-view hall curated for birthdays and celebrations.",
        ru: "Панорамный зал для дней рождений и семейных торжеств."
      },
      features: {
        az: ["Banket menyusu", "Fərdi xidmət"],
        en: ["Banquet menu", "Dedicated service"],
        ru: ["Банкетное меню", "Индивидуальный сервис"]
      }
    },
    {
      id: "indoor",
      capacity: { az: "50 nəfərlik zal", en: "50-seat hall", ru: "Зал на 50 мест" },
      image: "assets/space-pavilion.jpg",
      name: {
        az: "Qapalı Panoram Zal",
        en: "Panoramic Indoor Hall",
        ru: "Крытый панорамный зал"
      },
      desc: {
        az: "4 fəsil açıq olan isti və işıqlı dəniz mənzərəli əsas zal.",
        en: "All-season warm glass hall overlooking the sea.",
        ru: "Тёплый всесезонный зал с видом на Каспий."
      },
      features: {
        az: ["4 fəsil komfort", "Geniş ailə masaları"],
        en: ["All-season comfort", "Spacious family tables"],
        ru: ["Комфорт в любую погоду", "Просторные столы"]
      }
    }
  ]
};
