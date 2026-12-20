const IMAGES = {
  "ed_beard": "images/ed_beard.jpg",
  "ed_body": "images/ed_body.jpg",
  "ed_brand": "images/ed_brand.jpg",
  "ed_care": "images/ed_care.jpg",
  "ed_gift": "images/ed_gift.jpg",
  "ed_hair": "images/ed_hair.jpg",
  "ed_shave": "images/ed_shave.jpg",
  "p23_1": "images/p23_1.jpg",
  "p23_2": "images/p23_2.jpg",
  "p23_3": "images/p23_3.jpg",
  "p24_1": "images/p24_1.jpg",
  "p24_2": "images/p24_2.jpg",
  "p25_1": "images/p25_1.jpg",
  "p25_2": "images/p25_2.jpg",
  "p26_1": "images/p26_1.jpg",
  "p26_2": "images/p26_2.jpg",
  "p27_1": "images/p27_1.jpg"
};
    const CATEGORIES = [
      'Saç düzümü',
      'Saç baxımı',
      'Saqqal baxımı',
      'Təraşdan əvvəl və sonra',
      'Bədən baxımı',
      'Hədiyyə dəsti'
    ];
    const WA_PHONE = '994706656560';
    const STORAGE_KEY = 'boystoys_catalog_v1';
    const PIN_KEY = 'boystoys_admin_pin_v1';
    const LANG_KEY = 'boystoys_lang_v1';

    const I18N = {
      ru: {
        navLines: 'Линейки', navCatalog: 'Каталог', navBrand: 'О бренде', navFaq: 'Вопросы',
        adminBtn: 'Админ', cart: 'Заявка', watchScenes: 'Смотреть линейки ↓',
        heroTitle: `Мужская косметика <span class="serif">Boy's Toys</span>`,
        heroSub: 'Шесть линеек профессионального ухода в Баку. Выберите портал или прокрутите вниз.',
        openLine: 'Открыть линейку →', phase0: 'Линейка', phase1: 'Формулы', phase2: 'Формат',
        viewCircle: 'По кругу', viewRow: 'Лента', colLabel: 'Коллекция',
        exhTitle: `Шесть <span class="serif">линеек</span>`,
        exhDesc: 'Нажмите на карточку, чтобы открыть состав, аромат и галерею, или переключитесь на полный каталог.',
        allFilter: 'Все', searchPlaceholder: 'Поиск по названию...',
        brandKicker: "О бренде · Boy's Toys",
        brandHeading: `Создано <span class="serif">химиками</span> для уверенности`,
        brandLead: "Компания «Boy's Toys» основана двумя друзьями-химиками в 2018 году — при этом история бренда началась за четыре года до этого.",
        tl2014: 'Открыта своя лаборатория для разработки рецептур косметики для крупных российских и международных брендов.',
        tl2015: 'Активная разработка и производство мужской профессиональной косметики, запуск собственного небольшого производства.',
        tl2018: "Накопив средства и технологический опыт от крупных английских компаний, друзья расширили производство и запустили бренд «Boy's Toys» уровня зарубежных лидеров рынка по разумной цене.",
        brandQuote: '«Если мужчина выглядит хорошо — он чувствует себя увереннее и становится успешнее в жизни. Круто понимать, что ты помогаешь людям. Мы любим своё дело и любим свой бренд.»',
        revKicker: 'Отзывы', revHeading: `Выбор <span class="serif">клиентов</span>`,
        faqKicker: 'Вопросы', faqHeading: `Частые <span class="serif">вопросы</span>`,
        ctaHeading: `Соберите свой <span class="serif">ритуал ухода</span>`,
        ctaCatalog: 'Открыть каталог ↗', manageCatalog: 'Управление каталогом',
        specAroma: 'Аромат', specShelf: 'Срок годности', specIng: 'Ключевые компоненты',
        addToCart: 'Добавить в заявку', priceAsk: 'Цена по запросу',
        cartTitle: 'Ваша заявка', cartTotal: 'Итого', sendOrder: 'Отправить в WhatsApp',
        emptyCart: 'Пока пусто — добавьте товары из каталога.',
        addedToast: 'Добавлено в заявку', realPhoto: 'Фото'
      },
      az: {
        navLines: 'Seriyalar', navCatalog: 'Kataloq', navBrand: 'Brend haqqında', navFaq: 'Suallar',
        adminBtn: 'Admin', cart: 'Sifariş', watchScenes: 'Seriyalara bax ↓',
        heroTitle: `Kişi kosmetikası <span class="serif">Boy's Toys</span>`,
        heroSub: 'Bakıda peşəkar qulluq üçün altı seriya. Portal seçin və ya aşağı sürüşdürün.',
        openLine: 'Seriyanı aç →', phase0: 'Seriya', phase1: 'Tərkib', phase2: 'Format',
        viewCircle: 'Dairəvi', viewRow: 'Lent', colLabel: 'Kolleksiya',
        exhTitle: `Altı <span class="serif">seriya</span>`,
        exhDesc: 'Tərkib, ətir və qalereyanı görmək üçün karta toxunun və ya tam kataloqa keçin.',
        allFilter: 'Hamısı', searchPlaceholder: 'Adına görə axtarış...',
        brandKicker: "Brend haqqında · Boy's Toys",
        brandHeading: `Kimyaçılar tərəfindən <span class="serif">özünəinam</span> üçün`,
        brandLead: "«Boy's Toys» şirkəti 2018-ci ildə iki kimyaçı dost tərəfindən qurulub — brendin tarixi isə dörd il əvvəl başlayıb.",
        tl2014: 'Böyük Rusiya və beynəlxalq brendlər üçün kosmetika resepturaları hazırlayan öz laboratoriyaları açıldı.',
        tl2015: 'Peşəkar kişi kosmetikasının hazırlanması və kiçik istehsalın başlanması.',
        tl2018: "Böyük ingilis şirkətlərinin texnoloji təcrübəsindən yararlanaraq istehsal genişləndirildi və münasib qiymətə «Boy's Toys» brendi yaradıldı.",
        brandQuote: '«Kişi yaxşı görünəndə özünü daha inamlı hiss edir və həyatda daha uğurlu olur. İnsanlara kömək etdiyini bilmək gözəldir. Biz işimizi və brendimizi sevirik.»',
        revKicker: 'Rəylər', revHeading: `Müştəri <span class="serif">seçimi</span>`,
        faqKicker: 'Suallar', faqHeading: `Tez-tez verilən <span class="serif">suallar</span>`,
        ctaHeading: `Öz <span class="serif">qulluq ritualınızı</span> yaradın`,
        ctaCatalog: 'Kataloqu aç ↗', manageCatalog: 'Kataloqu idarə et',
        specAroma: 'Ətir', specShelf: 'Yararlılıq müddəti', specIng: 'Əsas komponentlər',
        addToCart: 'Sifarişə əlavə et', priceAsk: 'Qiymət sorğu ilə',
        cartTitle: 'Sifarişiniz', cartTotal: 'Cəmi', sendOrder: 'WhatsApp-a göndər',
        emptyCart: 'Hələ boşdur — kataloqdan məhsul əlavə edin.',
        addedToast: 'Sifarişə əlavə edildi', realPhoto: 'Foto'
      }
    };

    const SCENES = [
      {
        cat: 'Saç düzümü', theme: 'dark', img: 'ed_hair',
        title: `Saç <span class="serif">düzümü</span>`,
        phases: [
          'Глины, пасты, бриолины, солевой спрей, тоник, пудра и лак для живой мужской укладки.',
          'Алмазная пудра, белая глина, диатомовая земля, аргановое масло, морская соль и растительный кератин.',
          '12 позиций в каталоге · форматы 100–200 мл для дома и барбершопа.'
        ]
      },
      {
        cat: 'Saç baxımı', theme: 'dark', img: 'ed_care',
        title: `Saç <span class="serif">baxımı</span>`,
        phases: [
          'Увлажняющие шампуни без силиконов и несмываемые кондиционеры для повреждённых и вьющихся волос.',
          'Д-Пантенол, растительный кератин, ферментированная камбуча, коллаген и сок кумквата.',
          '4 позиции · объёмы 200 мл, 250 мл и профессиональный 1 литр с дозатором.'
        ]
      },
      {
        cat: 'Saqqal baxımı', theme: 'light', img: 'ed_beard',
        title: `Saqqal <span class="serif">baxımı</span>`,
        phases: [
          'Масла, бальзамы и стимулятор роста бороды King Cobra с фирменными парфюмерными композициями.',
          'Микс 77 масел, древесный уголь, масло чёрного тмина, пептиды яда кобры, масло ши и коллоидное золото.',
          '5 позиций · компактные флаконы 30 мл и 50 мл/г.'
        ]
      },
      {
        cat: 'Təraşdan əvvəl və sonra', theme: 'dark', img: 'ed_shave',
        title: `Təraşdan <span class="serif">əvvəl və sonra</span>`,
        phases: [
          'Прозрачный гель для точного бритья и заживляющие лосьоны после бритья с ароматами из Прованса.',
          'Аллантоин, Д-Пантенол, натуральный ментол, сок листьев агавы, алоэ вера, сандал и эвкалипт.',
          '3 позиции · форматы 500 мл (под помпы Floid/Proraso) и 1 Л.'
        ]
      },
      {
        cat: 'Bədən baxımı', theme: 'light', img: 'ed_body',
        title: `Bədən <span class="serif">baxımı</span>`,
        phases: [
          'Парфюмерный гель для душа «Утро в Санторини» и восстанавливающее средство после загара.',
          'Чёрный мускус, экстракт дерева аквиларии, ромашка, Д-Пантенол и аллантоин.',
          '2 позиции · флаконы 100 мл (travel-формат) и 250 мл.'
        ]
      },
      {
        cat: 'Hədiyyə dəsti', theme: 'dark', img: 'ed_gift',
        title: `Hədiyyə <span class="serif">dəsti</span>`,
        phases: [
          'Подарочный тубус в стиле классического «barber’s pole» с наполнителем и металлическим тиснением.',
          'Плотный ламинированный картон, алюминиевые крышка и дно.',
          'Идеальная упаковка для сборки индивидуального набора Boy’s Toys.'
        ]
      }
    ];

    const DEFAULT_PRODUCTS = [
      { id: 1, title: "101 Карат от Boy's Toys", cat: 'Saç düzümü', volume: '100 мл / 100 g', aroma: 'Калифорнийский апельсин & Тимьян', shelf: '24 месяца', ing: '101 карат алмазной пудры', desc: 'Матовый эффект, сильная пластичная фиксация. Алмазная пудра абсорбирует пот. Подходит для европейских, славянских, послушных и склонных к жирности волос.', price: null, images: ['ed_hair'], hasRealPhoto: false },
      { id: 2, title: 'Глина мастика', cat: 'Saç düzümü', volume: '100 мл / 100 g', aroma: 'Карибский Ром & Маракуйя', shelf: '24 месяца', ing: 'Водная основа, масло маракуйи', desc: 'Сильная пластичная фиксация, матовый эффект. Идеальна для жёстких, седых, непослушных, азиатских и кавказских волос.', price: null, images: ['ed_hair'], hasRealPhoto: false },
      { id: 3, title: 'Инвизибл глина', cat: 'Saç düzümü', volume: '100 g / 3,5 Oz', aroma: 'Лемонграсс & Текила', shelf: '24 месяца', ing: 'Оксид цинка', desc: 'Сильная пластичная фиксация с эффектом чистых сухих волос. Оксид цинка убирает лишний блеск. Для всех типов и длин.', price: null, images: ['ed_hair'], hasRealPhoto: false },
      { id: 4, title: 'Паста Original', cat: 'Saç düzümü', volume: '100 g / 3,5 Oz', aroma: 'Перечная мята & Фейхоа', shelf: '24 месяца', ing: 'Аргановое масло', desc: 'Средняя пластичная фиксация и объём. Подходит для вьющихся, кудрявых и лёгких волос.', price: null, images: ['ed_hair'], hasRealPhoto: false },
      { id: 5, title: 'Rock & Roll Pomade', cat: 'Saç düzümü', volume: '100 g / 3,5 Oz', aroma: 'Лондонский джин & Грейпфрут', shelf: '24 месяца', ing: 'Водная основа, стайлинг-комплекс', desc: 'Мужская помада для выразительных классических и дерзких укладок с ярким ароматом лондонского джина и грейпфрута.', price: null, images: ['ed_hair'], hasRealPhoto: false },
      { id: 6, title: 'Бриолин Делюкс', cat: 'Saç düzümü', volume: '100 g / 3,5 Oz', aroma: 'Кубинская сигара & Кокос', shelf: '24 месяца', ing: 'Масляная основа, белая глина', desc: 'Экстрасильная фиксация и матовое увлажнение. «Глина» на масляной основе с белой глиной.', price: null, images: ['ed_hair'], hasRealPhoto: false },
      { id: 7, title: 'Солевой Grooming Спрей', cat: 'Saç düzümü', volume: '100 мл / 3.4 fl oz', aroma: 'Кедр & Ветивер', shelf: '24 месяца', ing: 'Морская соль и вода Атлантического океана', desc: 'Термозащита и текстура. 3 способа применения: самостоятельно, престайлинг и контроль секций.', price: null, images: ['ed_hair'], hasRealPhoto: false },
      { id: 8, title: 'Фиксирующий Grooming Тоник', cat: 'Saç düzümü', volume: '100 мл / 3.4 fl oz', aroma: 'Кедр & Ветивер', shelf: '24 месяца', ing: 'Растительный кератин', desc: 'Термозащита, средняя фиксация и матовый эффект. 2 способа применения.', price: null, images: ['ed_hair'], hasRealPhoto: false },
      { id: 9, title: 'Пудра «Styling Powder»', cat: 'Saç düzümü', volume: '110 мл / 3.7 fl oz', aroma: 'Дуб & Мускатный Шалфей', shelf: '24 месяца', ing: 'Экстракты текильной агавы и исландского мха', desc: 'Экстремальный объём, сильная фиксация и сухой матовый эффект.', price: null, images: ['ed_hair'], hasRealPhoto: false },
      { id: 10, title: 'Бриолин «МОСКВА»', cat: 'Saç düzümü', volume: '—', aroma: 'Мирт, Амбра, Бергамот', shelf: '24 месяца', ing: 'Классическая формула бриолина', desc: 'Трибьют советского бриолина 1960 г. Фирменная коробка с вкладышем. Сильная фиксация, средний блеск.', price: null, images: ['ed_hair'], hasRealPhoto: false },
      { id: 11, title: 'Паста для рваных укладок (HAIR PASTE)', cat: 'Saç düzümü', volume: '100 g', aroma: 'Английский чай с бергамотом', shelf: '24 месяца', ing: 'Диатомовая земля', desc: 'Сильная фиксация и сухой матовый эффект для текстурных и рваных укладок.', price: null, images: ['ed_hair'], hasRealPhoto: false },
      { id: 12, title: 'Лак-спрей средней фиксации (STYLING SPRAY)', cat: 'Saç düzümü', volume: '200 мл', aroma: 'Табачный Лист & Цветок Грейпфрута', shelf: '24 месяца', ing: 'Протеины шёлка', desc: 'HOLD 4/5 · SHINE 0/5 · VOLUME 5/5. Подвижная матовая фиксация без склеивания.', price: null, images: ['ed_hair'], hasRealPhoto: false },

      { id: 13, title: 'Увлажняющий мужской Шампунь 250 мл', cat: 'Saç baxımı', volume: '250 мл / 8.45 fl oz', aroma: 'Горький грейпфрут & Сладкий Миндаль', shelf: '24 месяца', ing: 'Д-Пантенол, растительный кератин, цедра грейпфрута, аллантоин', desc: 'pH ≈ 5,5, без силиконов. Деликатно очищает и увлажняет волосы и кожу головы.', price: null, images: ['ed_care'], hasRealPhoto: false },
      { id: 14, title: 'Увлажняющий мужской Шампунь 1Л', cat: 'Saç baxımı', volume: '1000 мл / 33.8 fl oz', aroma: 'Горький грейпфрут & Сладкий Миндаль', shelf: '24 месяца', ing: 'Д-Пантенол, растительный кератин, цедра грейпфрута, аллантоин', desc: 'Профессиональный формат 1 литр с удобным дозатором. pH ≈ 5,5, без силиконов.', price: null, images: ['ed_care'], hasRealPhoto: false },
      { id: 15, title: 'Несмываемый Кондиционер для поврежденных волос', cat: 'Saç baxımı', volume: '200 мл', aroma: 'Клементин & Сандал', shelf: '24 месяца', ing: 'Ферментированная камбуча, коллаген, кератин', desc: 'Подходит для повреждённых, ломких, сухих и окрашенных волос. Запечатывает кутикулу, возвращает блеск. Наносится на влажные волосы перед феном.', price: null, images: ['ed_care'], hasRealPhoto: false },
      { id: 16, title: 'Несмываемый Кондиционер для вьющихся и кудрявых волос', cat: 'Saç baxımı', volume: '200 мл', aroma: 'Кумкват & Флердоранж', shelf: '24 месяца', ing: 'Сок кумквата, Д-Пантенол', desc: '«Оживляет» завиток и деликатно фиксирует, не склеивая пряди. Наносится методом плоппинга на влажные волосы, сушка диффузором.', price: null, images: ['ed_care'], hasRealPhoto: false },

      { id: 17, title: 'Бальзам для бороды «Black Afgano»', cat: 'Saqqal baxımı', volume: '50 мл / 1.7 fl oz', aroma: 'Black Afgano (тёплый, пряный, древесный)', shelf: '24 месяца', ing: 'Экстракт конопли, Д-Пантенол, витамины A, B, D, E', desc: 'Для склонной к жирности кожи и короткой/средней бороды. Быстро впитывается, устраняет сухость, шелушение и зуд, уплотняет бороду.', price: null, images: ['ed_beard'], hasRealPhoto: false },
      { id: 18, title: 'Средство для роста бороды «King Cobra»', cat: 'Saqqal baxımı', volume: '50 мл / 1.7 fl oz', aroma: 'Шанхайский Бергамот & Палисандр', shelf: '24 месяца', ing: 'Пептиды яда кобры, ментол, ретинол, капиксил', desc: 'Двойное действие изнутри и снаружи: ускоряет приток крови к луковицам и стимулирует рост бороды без гормонов и антибиотиков.', price: null, images: ['ed_beard'], hasRealPhoto: false },
      { id: 19, title: 'Чёрное масло для бороды (BLACK BEARD OIL)', cat: 'Saqqal baxımı', volume: '50 мл / 1.7 fl oz', aroma: 'Пачули & Бобы Тонка', shelf: '24 месяца', ing: 'Древесный уголь, масло чёрного тмина', desc: 'Придаёт фиксацию и затемняет бороду на 1–2 тона за счёт натурального древесного угля. Смягчает и быстро впитывается.', price: null, images: ['ed_beard'], hasRealPhoto: false },
      { id: 20, title: 'Масло для бороды «Classic 77»', cat: 'Saqqal baxımı', volume: '30 мл / 1 fl oz', aroma: 'Табак «Кентукки» & Сицилийский Мандарин', shelf: '24 месяца', ing: 'Микс из 77 натуральных природных масел', desc: 'Для сухой кожи лица и короткой/средней бороды. Интенсивно увлажняет, визуально делает бороду гуще и темнее на полтона.', price: null, images: ['ed_beard'], hasRealPhoto: false },
      { id: 21, title: 'Фиксирующий бальзам для бороды', cat: 'Saqqal baxımı', volume: '50 г', aroma: 'Удовое дерево & Ликёр Амаретто', shelf: '24 месяца', ing: 'Масло ши, коллоидное золото', desc: 'Для сухой кожи и средней/длинной непослушной бороды. Надёжно фиксирует и успокаивает раздражение. Авторская этикетка Олега Симановича.', price: null, images: ['ed_beard'], hasRealPhoto: false },

      { id: 22, title: 'Лосьон после бритья с сандалом и бергамотом', cat: 'Təraşdan əvvəl və sonra', volume: '500 мл', aroma: 'Сандал & Бергамот (Прованс, Франция)', shelf: '24 месяца', ing: 'Аллантоин, Д-Пантенол, ментол', desc: 'Для чувствительной и сухой кожи. Заживляет порезы, успокаивает и освежает. Совместим с помпами-распылителями Floid / Proraso.', price: null, images: ['ed_shave'], hasRealPhoto: false },
      { id: 23, title: 'Лосьон после бритья с ментолом и эвкалиптом', cat: 'Təraşdan əvvəl və sonra', volume: '500 мл', aroma: 'Ментол & Эфирное масло эвкалипта (Прованс, Франция)', shelf: '24 месяца', ing: 'Аллантоин, Д-Пантенол, ментол, эвкалипт', desc: 'Афтершейв для чувствительной или сухой кожи лица. Аллантоин и Д-Пантенол заживляют порезы и успокаивают, ментол деликатно освежает. Совместим с помпами Floid / Proraso.', price: null, images: ['p23_1', 'p23_2', 'p23_3'], hasRealPhoto: true },
      { id: 24, title: 'Профессиональный гель для бритья 1Л', cat: 'Təraşdan əvvəl və sonra', volume: '1000 мл / 33.8 fl oz', aroma: 'Лимонная мята & Каффир-лайм', shelf: '24 месяца', ing: 'Д-Пантенол, сок листьев агавы, алоэ вера, ментол', desc: 'Не вспенивается, не ссыхается и остаётся прозрачным всё время бритья — идеально для чётких контуров бороды и причёски.', price: null, images: ['p24_1', 'p24_2'], hasRealPhoto: true },

      { id: 25, title: 'Парфюмерный гель для душа «Утро в Санторини»', cat: 'Bədən baxımı', volume: '250 мл / 8.45 fl oz', aroma: 'Утро в Санторини (морской, акватический, удовый, амбровый)', shelf: '24 месяца', ing: 'Феромон «Чёрный Мускус», экстракт дерева аквиларии, морская соль, амбра', desc: 'Прекрасно пенится, не сушит кожу и оставляет шелковистое ощущение. Шлейф аромата на коже держится до 30 минут.', price: null, images: ['p25_1', 'p25_2'], hasRealPhoto: true },
      { id: 26, title: 'Средство после загара', cat: 'Bədən baxımı', volume: '100 мл / 3.4 fl oz', aroma: 'Лёгкий цитрусовый аромат', shelf: '—', ing: 'Ромашка, Д-Пантенол, аллантоин (без воды)', desc: 'Решает 5 задач: охлаждает и снимает боль, восстанавливает кожу, убирает красноту, увлажняет и превращает ожоги в красивый загар. Объёма 100 мл хватает на 1,5 недели.', price: null, images: ['p26_1', 'p26_2'], hasRealPhoto: true },

      { id: 27, title: 'Пустой подарочный набор с наполнителем', cat: 'Hədiyyə dəsti', volume: 'Тубус', aroma: '—', shelf: '—', ing: 'Плотный ламинированный картон, алюминиевые крышка и дно', desc: 'Выглядит как настоящий стеклянный «barber’s pole». Логотип Boy’s Toys и рамка выполнены металлическим зеркальным тиснением.', price: null, images: ['p27_1'], hasRealPhoto: true }
    ];

    const REVIEWS = [
      { text: 'Лосьон с эвкалиптом и гель для бритья работают отлично — никакого раздражения даже на чувствительной коже.', name: 'Руслан А.', role: 'Баку' },
      { text: 'Бальзам Black Afgano быстро впитывается и не жирнит лицо. Борода стала аккуратнее и приятнее на ощупь.', name: 'Эльвин М.', role: 'Барбер' },
      { text: 'Солевой спрей и паста для рваных укладок держат форму весь день, аромат очень достойный.', name: 'Камран Г.', role: 'Клиент' },
      { text: 'Подарочный тубус barber’s pole выглядит вживую очень дорого — брал на подарок другу вместе с маслом Classic 77.', name: 'Тимур Н.', role: 'Баку' }
    ];

    const FAQS = [
      { q: 'Как оформить заказ в Баку?', a: 'Добавьте нужные позиции в заявку и нажмите «Отправить в WhatsApp» — сообщение сформируется автоматически на номер +994 70-665-65-60. Также можно написать в Instagram @boys.toys_azerbaijan.' },
      { q: 'Как узнать актуальную цену?', a: 'Если у товара указано «Цена по запросу», нажмите кнопку WhatsApp в карточке товара или отправьте заявку — менеджер сразу подтвердит стоимость и наличие.' },
      { q: 'Как редактировать каталог или добавить новые товары?', a: 'Нажмите «Админ» в шапке сайта (PIN по умолчанию: 2018). Там можно добавлять, редактировать, удалять товары, загружать фото и переносить базу между устройствами через Экспорт / Импорт JSON.' },
      { q: 'Подходят ли флаконы лосьона 500 мл под помпу-распылитель?', a: 'Да, флаконы 500 мл совместимы со стандартными помпами-распылителями (как для Floid или Proraso).' }
    ];

    function resolveImg(ref) {
      if (!ref) return IMAGES.ed_hair;
      if (ref.startsWith('data:') || ref.startsWith('http')) return ref;
      return IMAGES[ref] || IMAGES.ed_hair;
    }

    function loadProducts() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length) return parsed;
        }
      } catch {}
      return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
    }

    function saveProducts() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(products)); } catch {
        showToast('Не хватило памяти браузера для сохранения фото');
      }
    }

    let products = loadProducts();
    let currentLang = 'ru';
    try { currentLang = localStorage.getItem(LANG_KEY) || 'ru'; } catch {}
    let cart = [];
    let activeScene = 0, activePhase = 0, scenePaused = false;
    let sceneTimer = null, progressStart = Date.now();
    const PHASE_MS = 4500;
    let exhMode = 'circle', rowIndex = 0, activeFilter = 'all', modalProduct = null, modalQty = 1;
    let adminUnlocked = false, pendingDeleteId = null, formImages = [];

    function t(key) { return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ru[key] || key; }

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => el.classList.remove('show'), 2500);
    }

    function formatPrice(p) {
      if (p.price !== null && p.price !== undefined && p.price !== '' && !isNaN(Number(p.price))) {
        return Number(p.price) + ' ₼';
      }
      return t('priceAsk');
    }

    // Apply language strings
    function applyLanguage() {
      document.documentElement.lang = currentLang;
      document.querySelectorAll('.lang-opt').forEach(b => b.classList.toggle('active', b.dataset.lang === currentLang));
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
      });
      document.getElementById('heroTitle').innerHTML = t('heroTitle');
      document.getElementById('heroSub').textContent = t('heroSub');
      document.getElementById('exhTitle').innerHTML = t('exhTitle');
      document.getElementById('exhDesc').textContent = t('exhDesc');
      document.getElementById('catalogSearch').placeholder = t('searchPlaceholder');
      document.getElementById('brandHeading').innerHTML = t('brandHeading');
      document.getElementById('brandLead').textContent = t('brandLead');
      document.getElementById('tl2014').textContent = t('tl2014');
      document.getElementById('tl2015').textContent = t('tl2015');
      document.getElementById('tl2018').textContent = t('tl2018');
      document.getElementById('brandQuote').textContent = t('brandQuote');
      document.getElementById('revHeading').innerHTML = t('revHeading');
      document.getElementById('faqHeading').innerHTML = t('faqHeading');
      document.getElementById('ctaHeading').innerHTML = t('ctaHeading');
      updateCounts();
      renderFilters();
      renderGrid();
      renderCart();
    }

    function updateCounts() {
      const n = products.length;
      document.getElementById('modeGridBtn').textContent = (currentLang === 'az' ? 'Kataloq' : 'Каталог') + ` (${n})`;
      document.getElementById('jumpGridFromCenter').textContent = currentLang === 'az' ? `Bütün ${n} məhsulu aç →` : `Открыть все ${n} позиций →`;
      CATEGORIES.forEach(c => {
        const cnt = products.filter(p => p.cat === c).length;
        const el = document.querySelector(`[data-cat-count="${c}"]`);
        if (el) el.textContent = currentLang === 'az' ? `${cnt} məhsul` : `${cnt} поз.`;
      });
    }

    // Set initial portal hover previews & brand photo
    function initStaticImages() {
      SCENES.forEach((sc, i) => {
        const el = document.getElementById('beyond' + i);
        if (el) el.style.backgroundImage = `url(${resolveImg(sc.img)})`;
      });
      document.getElementById('brandImg').src = resolveImg('ed_brand');
    }

    // Build 42 dust motes
    const motesWrap = document.getElementById('motes');
    for (let i = 0; i < 42; i++) {
      const m = document.createElement('span');
      m.className = 'mote';
      m.style.left = Math.random() * 100 + '%';
      m.style.top = Math.random() * 100 + '%';
      m.style.animationDuration = (6 + Math.random() * 4).toFixed(2) + 's';
      m.style.animationDelay = (-Math.random() * 8).toFixed(2) + 's';
      motesWrap.appendChild(m);
    }

    // Scroll-driven portal flythrough & shutter clip-path
    const coursesSec = document.getElementById('courses');
    const cinema = document.getElementById('cinema');
    const screening = document.getElementById('screening');
    const floatingCart = document.getElementById('floatingCartBtn');

    function updateScrollFly() {
      const rect = coursesSec.getBoundingClientRect();
      const maxScroll = Math.max(1, coursesSec.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / maxScroll));

      const flyT = Math.min(1, progress / 0.42);
      const fly = 1 + Math.pow(flyT, 2.2) * 18.7;
      const offset = flyT * 11;
      const caption = Math.max(0, 1 - flyT * 2.6);
      const figure = Math.max(0, 1 - flyT * 1.9);
      const walkZoom = 1 + flyT * 0.42;
      const reveal = Math.min(1, Math.max(0, (progress - 0.24) / 0.26));

      cinema.style.setProperty('--fly', fly.toFixed(3));
      cinema.style.setProperty('--offset', offset.toFixed(2));
      cinema.style.setProperty('--caption', caption.toFixed(3));
      cinema.style.setProperty('--figure', figure.toFixed(3));
      cinema.style.setProperty('--walk-zoom', walkZoom.toFixed(3));
      cinema.style.setProperty('--reveal', reveal.toFixed(3));

      screening.classList.toggle('is-open', reveal > 0.72);
      floatingCart.classList.toggle('show', window.scrollY > window.innerHeight * 0.7);
    }
    window.addEventListener('scroll', updateScrollFly, { passive: true });
    updateScrollFly();

    // Screening scene renderer
    function renderScene() {
      const sc = SCENES[activeScene];
      const count = products.filter(p => p.cat === sc.cat).length;
      screening.classList.toggle('reel-light', sc.theme === 'light');
      document.getElementById('filmKicker').textContent = `0${activeScene + 1} · ${sc.cat.toUpperCase()}`;
      document.getElementById('filmTitle').innerHTML = sc.title;
      const cap = document.getElementById('filmCaption');
      cap.textContent = sc.phases[activePhase];
      cap.classList.remove('ink-anim'); void cap.offsetWidth; cap.classList.add('ink-anim');
      document.getElementById('filmMeta').textContent = currentLang === 'az' ? `${count} məhsul` : `${count} позиций`;
      document.getElementById('sceneCounter').textContent = `0${activeScene + 1} / 0${SCENES.length}`;

      const frame = document.getElementById('cameraFrame');
      frame.className = 'camera-frame lens-' + activePhase;
      const stageImg = document.getElementById('stageImage');
      // If category has a real photo product, show it!
      const realProd = products.find(p => p.cat === sc.cat && p.hasRealPhoto && p.images && p.images[0]);
      stageImg.src = resolveImg(realProd ? realProd.images[0] : sc.img);

      document.querySelectorAll('.phase-btn').forEach((b, i) => {
        b.setAttribute('aria-pressed', i === activePhase ? 'true' : 'false');
        document.getElementById('phaseBar' + i).style.width = i < activePhase ? '100%' : '0%';
      });
      progressStart = Date.now();
    }

    function startSceneLoop() {
      clearInterval(sceneTimer);
      sceneTimer = setInterval(() => {
        if (scenePaused) return;
        const pct = Math.min(100, ((Date.now() - progressStart) / PHASE_MS) * 100);
        document.getElementById('phaseBar' + activePhase).style.width = pct + '%';
        if (pct >= 100) {
          if (activePhase < 2) activePhase++;
          else { activePhase = 0; activeScene = (activeScene + 1) % SCENES.length; }
          renderScene();
        }
      }, 100);
    }

    document.querySelectorAll('.door').forEach(btn => {
      btn.addEventListener('click', () => {
        activeScene = Number(btn.dataset.sceneIdx);
        activePhase = 0;
        renderScene();
        document.getElementById('scenes').scrollIntoView({ behavior: 'smooth' });
      });
    });
    document.querySelectorAll('.phase-btn').forEach(btn => {
      btn.addEventListener('click', () => { activePhase = Number(btn.dataset.phase); renderScene(); });
    });
    document.getElementById('pauseSceneBtn').addEventListener('click', e => {
      scenePaused = !scenePaused;
      e.currentTarget.textContent = scenePaused ? '▶' : '||';
      if (!scenePaused) progressStart = Date.now();
    });
    document.getElementById('prevSceneBtn').addEventListener('click', () => {
      activeScene = (activeScene - 1 + SCENES.length) % SCENES.length; activePhase = 0; renderScene();
    });
    document.getElementById('nextSceneBtn').addEventListener('click', () => {
      activeScene = (activeScene + 1) % SCENES.length; activePhase = 0; renderScene();
    });
    document.getElementById('openSceneCatalogBtn').addEventListener('click', () => {
      activeFilter = SCENES[activeScene].cat;
      setExhMode('grid');
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });

    // Exhibition 6-card morph (circle -> row -> full grid)
    function pickShowcase() {
      const reals = products.filter(p => p.hasRealPhoto);
      const rest = products.filter(p => !p.hasRealPhoto);
      return [...reals, ...rest].slice(0, 6);
    }

    function renderPrints() {
      const showcase = pickShowcase();
      const wrap = document.getElementById('printsContainer');
      wrap.innerHTML = showcase.map((p, i) => `
        <button type="button" class="print slot${i}" data-slot="${i}" data-pid="${p.id}">
          <img src="${resolveImg(p.images[0])}" alt="${p.title}" />
          <div class="print-label">
            <strong>${p.title}</strong>
            <span>${p.volume && p.volume !== '—' ? p.volume : p.cat}</span>
          </div>
        </button>
      `).join('');

      wrap.querySelectorAll('.print').forEach(card => {
        card.addEventListener('click', () => {
          if (exhMode === 'row' && Number(card.dataset.slot) !== rowIndex) {
            rowIndex = Number(card.dataset.slot);
            applyRowLayout();
          } else {
            openProductModal(Number(card.dataset.pid));
          }
        });
      });
      if (exhMode === 'row') applyRowLayout();
    }

    function applyRowLayout() {
      const cards = document.querySelectorAll('#printsContainer .print');
      const step = Math.min(290, Math.max(190, window.innerWidth * 0.24));
      cards.forEach((c, i) => {
        const diff = i - rowIndex;
        c.classList.toggle('is-focused', diff === 0);
        c.style.transform = `translate(-50%, -50%) translateX(${diff * step}px) scale(${diff === 0 ? 1.08 : 0.84})`;
        c.style.opacity = Math.abs(diff) > 2 ? '0' : (diff === 0 ? '1' : '0.68');
        c.style.zIndex = 10 - Math.abs(diff);
      });
      const sc = pickShowcase()[rowIndex];
      if (sc) {
        document.getElementById('rowCaption').innerHTML = `<strong>${sc.title}</strong><span>${sc.cat} · ${formatPrice(sc)}</span>`;
      }
    }

    function setExhMode(mode) {
      exhMode = mode;
      const stage = document.getElementById('exhStage');
      const rowCtrl = document.getElementById('rowControls');
      const gridPanel = document.getElementById('gridPanel');

      document.getElementById('modeCircleBtn').classList.toggle('active', mode === 'circle');
      document.getElementById('modeRowBtn').classList.toggle('active', mode === 'row');
      document.getElementById('modeGridBtn').classList.toggle('active', mode === 'grid');

      if (mode === 'grid') {
        stage.style.display = 'none';
        rowCtrl.classList.remove('show');
        gridPanel.classList.add('show');
        renderFilters();
        renderGrid();
      } else {
        gridPanel.classList.remove('show');
        stage.style.display = 'block';
        stage.className = 'exh-stage mode-' + mode;
        rowCtrl.classList.toggle('show', mode === 'row');
        if (mode === 'circle') {
          document.querySelectorAll('#printsContainer .print').forEach(c => {
            c.style.transform = ''; c.style.opacity = ''; c.style.zIndex = '';
            c.classList.remove('is-focused');
          });
        } else {
          applyRowLayout();
        }
      }
    }

    document.getElementById('modeCircleBtn').addEventListener('click', () => setExhMode('circle'));
    document.getElementById('modeRowBtn').addEventListener('click', () => setExhMode('row'));
    document.getElementById('modeGridBtn').addEventListener('click', () => setExhMode('grid'));
    document.getElementById('jumpGridFromCenter').addEventListener('click', () => setExhMode('grid'));
    document.getElementById('rowPrevBtn').addEventListener('click', () => { rowIndex = (rowIndex - 1 + 6) % 6; applyRowLayout(); });
    document.getElementById('rowNextBtn').addEventListener('click', () => { rowIndex = (rowIndex + 1) % 6; applyRowLayout(); });
    document.getElementById('ctaCatalogBtn').addEventListener('click', () => {
      setExhMode('grid');
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });

    function renderFilters() {
      const wrap = document.getElementById('filterPills');
      const items = [{ k: 'all', label: `${t('allFilter')} (${products.length})` }]
        .concat(CATEGORIES.map(c => ({ k: c, label: `${c} (${products.filter(p => p.cat === c).length})` })));
      wrap.innerHTML = items.map(it =>
        `<button type="button" class="${activeFilter === it.k ? 'active' : ''}" data-filter="${it.k}">${it.label}</button>`
      ).join('');
      wrap.querySelectorAll('button').forEach(b => {
        b.addEventListener('click', () => { activeFilter = b.dataset.filter; renderFilters(); renderGrid(); });
      });
    }

    function renderGrid() {
      const q = (document.getElementById('catalogSearch').value || '').trim().toLowerCase();
      const filtered = products.filter(p => {
        const okCat = activeFilter === 'all' || p.cat === activeFilter;
        const okQ = !q || p.title.toLowerCase().includes(q) || (p.aroma || '').toLowerCase().includes(q) || (p.desc || '').toLowerCase().includes(q);
        return okCat && okQ;
      });
      const grid = document.getElementById('productsGrid');
      if (!filtered.length) {
        grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:rgba(18,18,18,0.6);padding:40px 0;">Ничего не найдено</p>`;
        return;
      }
      grid.innerHTML = filtered.map(p => `
        <article class="prod-card">
          <div class="prod-media" data-open="${p.id}">
            <img src="${resolveImg(p.images && p.images[0])}" alt="${p.title}" loading="lazy" />
            ${p.images && p.images.length > 1 ? `<span class="prod-real-badge">${p.images.length} ${t('realPhoto')}</span>` : ''}
          </div>
          <div class="prod-body">
            <div class="prod-cat">${p.cat}</div>
            <div class="prod-title" data-open="${p.id}">${p.title}</div>
            <div class="prod-meta">${p.volume && p.volume !== '—' ? p.volume : ''}${p.aroma && p.aroma !== '—' ? ' · ' + p.aroma : ''}</div>
            <div class="prod-foot">
              <span class="prod-price ${p.price ? '' : 'ask'}">${formatPrice(p)}</span>
              <button type="button" class="prod-add" data-add="${p.id}">+ ${t('cart')}</button>
            </div>
          </div>
        </article>
      `).join('');

      grid.querySelectorAll('[data-open]').forEach(el => el.addEventListener('click', () => openProductModal(Number(el.dataset.open))));
      grid.querySelectorAll('[data-add]').forEach(el => el.addEventListener('click', () => addToCart(Number(el.dataset.add), 1)));
    }
    document.getElementById('catalogSearch').addEventListener('input', renderGrid);

    // Product detail modal with multi-photo gallery
    function openProductModal(id) {
      const p = products.find(x => x.id === id);
      if (!p) return;
      modalProduct = p;
      modalQty = 1;
      const imgs = (p.images && p.images.length) ? p.images : ['ed_hair'];
      document.getElementById('modalImg').src = resolveImg(imgs[0]);
      const thumbs = document.getElementById('modalThumbs');
      thumbs.innerHTML = imgs.length > 1 ? imgs.map((im, i) => `
        <button type="button" class="modal-thumb ${i === 0 ? 'active' : ''}" data-im="${i}">
          <img src="${resolveImg(im)}" alt="" />
        </button>
      `).join('') : '';
      thumbs.querySelectorAll('.modal-thumb').forEach(b => {
        b.addEventListener('click', () => {
          thumbs.querySelectorAll('.modal-thumb').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          document.getElementById('modalImg').src = resolveImg(imgs[Number(b.dataset.im)]);
        });
      });

      document.getElementById('modalEyebrow').textContent = `${p.cat}${p.volume && p.volume !== '—' ? ' · ' + p.volume : ''}`;
      document.getElementById('modalTitle').textContent = p.title;
      document.getElementById('modalPrice').textContent = formatPrice(p);
      document.getElementById('modalDesc').textContent = p.desc || '';
      document.getElementById('modalAromaWrap').style.display = p.aroma && p.aroma !== '—' ? 'block' : 'none';
      document.getElementById('modalAroma').textContent = p.aroma || '';
      document.getElementById('modalShelfWrap').style.display = p.shelf && p.shelf !== '—' ? 'block' : 'none';
      document.getElementById('modalShelf').textContent = p.shelf || '';
      document.getElementById('modalIngWrap').style.display = p.ing ? 'block' : 'none';
      document.getElementById('modalIng').textContent = p.ing || '';
      document.getElementById('modalQtyVal').textContent = '1';
      document.getElementById('modalWaBtn').href = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent('Здравствуйте! Интересует товар: ' + p.title + (p.volume && p.volume !== '—' ? ' (' + p.volume + ')' : ''))}`;
      document.getElementById('productModal').classList.add('open');
    }
    document.getElementById('closeModalBtn').addEventListener('click', () => document.getElementById('productModal').classList.remove('open'));
    document.getElementById('productModal').addEventListener('click', e => { if (e.target.id === 'productModal') e.currentTarget.classList.remove('open'); });
    document.getElementById('modalQtyMinus').addEventListener('click', () => { modalQty = Math.max(1, modalQty - 1); document.getElementById('modalQtyVal').textContent = modalQty; });
    document.getElementById('modalQtyPlus').addEventListener('click', () => { modalQty++; document.getElementById('modalQtyVal').textContent = modalQty; });
    document.getElementById('modalAddBtn').addEventListener('click', () => {
      if (!modalProduct) return;
      addToCart(modalProduct.id, modalQty);
      document.getElementById('productModal').classList.remove('open');
    });

    // Cart
    function addToCart(id, qty) {
      const existing = cart.find(c => c.id === id);
      if (existing) existing.qty += qty; else cart.push({ id, qty });
      renderCart();
      showToast(t('addedToast'));
    }

    function renderCart() {
      const totalQty = cart.reduce((s, c) => s + c.qty, 0);
      document.getElementById('headerCartCount').textContent = totalQty;
      document.getElementById('floatingCartCount').textContent = totalQty;
      const box = document.getElementById('cartItems');
      if (!cart.length) {
        box.innerHTML = `<p style="color:var(--muted);font-size:13px;">${t('emptyCart')}</p>`;
        document.getElementById('cartTotal').textContent = '—';
        return;
      }
      let knownSum = 0, hasAsk = false;
      box.innerHTML = cart.map(c => {
        const p = products.find(x => x.id === c.id);
        if (!p) return '';
        if (p.price) knownSum += Number(p.price) * c.qty; else hasAsk = true;
        return `
          <div class="cart-row">
            <img src="${resolveImg(p.images && p.images[0])}" alt="${p.title}" />
            <div class="cart-row-info">
              <strong>${p.title}</strong>
              <span>${c.qty} × ${formatPrice(p)}</span>
            </div>
            <button type="button" class="cart-rm" data-rm="${p.id}">×</button>
          </div>
        `;
      }).join('');
      box.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => {
        cart = cart.filter(x => x.id !== Number(b.dataset.rm));
        renderCart();
      }));
      document.getElementById('cartTotal').textContent = knownSum > 0 ? `${knownSum} ₼${hasAsk ? ' +' : ''}` : t('priceAsk');
    }

    function openCart() { document.getElementById('cartDrawer').classList.add('open'); }
    document.getElementById('headerCartBtn').addEventListener('click', openCart);
    document.getElementById('floatingCartBtn').addEventListener('click', openCart);
    document.getElementById('closeCartBtn').addEventListener('click', () => document.getElementById('cartDrawer').classList.remove('open'));
    document.getElementById('cartDrawer').addEventListener('click', e => { if (e.target.id === 'cartDrawer') e.currentTarget.classList.remove('open'); });

    document.getElementById('orderForm').addEventListener('submit', e => {
      e.preventDefault();
      if (!cart.length) { showToast(t('emptyCart')); return; }
      const name = document.getElementById('orderName').value.trim();
      const contact = document.getElementById('orderContact').value.trim();
      const lines = cart.map(c => {
        const p = products.find(x => x.id === c.id);
        return p ? `• ${p.title} — ${c.qty} шт.` : '';
      }).filter(Boolean).join('\n');
      const msg = `Здравствуйте! Заявка с сайта BoysToys:\nИмя: ${name}\nКонтакт: ${contact}\n\n${lines}`;
      window.open(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      cart = []; renderCart();
      e.currentTarget.reset();
      document.getElementById('cartDrawer').classList.remove('open');
      showToast('Открываем WhatsApp с вашей заявкой');
    });

    // Reviews & FAQ
    document.getElementById('reviewRail').innerHTML = REVIEWS.map(r => `
      <div class="review-card">
        <p>«${r.text}»</p>
        <div class="review-author"><strong>${r.name}</strong><span>${r.role}</span></div>
      </div>
    `).join('');
    document.getElementById('revPrevBtn').addEventListener('click', () => document.getElementById('reviewRail').scrollBy({ left: -380, behavior: 'smooth' }));
    document.getElementById('revNextBtn').addEventListener('click', () => document.getElementById('reviewRail').scrollBy({ left: 380, behavior: 'smooth' }));

    const faqList = document.getElementById('faqList');
    faqList.innerHTML = FAQS.map(f => `
      <div class="faq-item">
        <button type="button" class="faq-q"><span>${f.q}</span><span class="faq-plus">+</span></button>
        <div class="faq-a"><p>${f.a}</p></div>
      </div>
    `).join('');
    faqList.querySelectorAll('.faq-q').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const ans = item.querySelector('.faq-a');
        const isOpen = item.classList.toggle('open');
        ans.style.maxHeight = isOpen ? ans.scrollHeight + 'px' : '0px';
      });
    });

    // Language toggle
    document.querySelectorAll('.lang-opt').forEach(b => {
      b.addEventListener('click', () => {
        currentLang = b.dataset.lang;
        try { localStorage.setItem(LANG_KEY, currentLang); } catch {}
        applyLanguage();
      });
    });

    // Scroll reveal observer
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('visible'); });
    }, { threshold: 0.14 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    // ==================== ADMIN PANEL (CRUD + Photo Upload + JSON Sync) ====================
    function getPin() {
      try { return localStorage.getItem(PIN_KEY) || '2018'; } catch { return '2018'; }
    }
    function openAdmin() {
      document.getElementById('adminModal').classList.add('open');
      if (adminUnlocked) {
        document.getElementById('adminLoginView').style.display = 'none';
        document.getElementById('adminPanelView').style.display = 'block';
        renderAdminList();
      } else {
        document.getElementById('adminLoginView').style.display = 'flex';
        document.getElementById('adminPanelView').style.display = 'none';
      }
    }
    document.getElementById('openAdminBtn').addEventListener('click', openAdmin);
    document.getElementById('footerAdminBtn').addEventListener('click', openAdmin);
    document.getElementById('closeAdminBtn').addEventListener('click', () => document.getElementById('adminModal').classList.remove('open'));
    document.getElementById('adminModal').addEventListener('click', e => { if (e.target.id === 'adminModal') e.currentTarget.classList.remove('open'); });

    document.getElementById('adminUnlockBtn').addEventListener('click', () => {
      const val = document.getElementById('adminPinInput').value.trim();
      if (val === getPin()) {
        adminUnlocked = true;
        document.getElementById('adminPinInput').value = '';
        openAdmin();
      } else {
        showToast('Неверный PIN-код');
      }
    });

    document.getElementById('adminSavePinBtn').addEventListener('click', () => {
      const np = document.getElementById('adminNewPin').value.trim();
      if (np.length < 3) { showToast('PIN минимум 3 символа'); return; }
      try { localStorage.setItem(PIN_KEY, np); } catch {}
      document.getElementById('adminNewPin').value = '';
      showToast('PIN обновлён');
    });

    function renderAdminList() {
      const list = document.getElementById('adminProductList');
      list.innerHTML = products.map(p => `
        <div class="admin-row">
          <img src="${resolveImg(p.images && p.images[0])}" alt="" />
          <div class="admin-row-info">
            <strong>${p.title}</strong>
            <span>${p.cat} · ${p.volume || '—'} · ${formatPrice(p)} · ${(p.images || []).length} фото</span>
          </div>
          <div class="admin-row-btns">
            <button type="button" class="admin-btn" data-edit="${p.id}">Изменить</button>
            <button type="button" class="admin-btn danger" data-del="${p.id}">Удалить</button>
          </div>
        </div>
      `).join('');
      list.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => startEditProduct(Number(b.dataset.edit))));
      list.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => askDeleteProduct(Number(b.dataset.del))));
    }

    function renderFormThumbs() {
      const prev = document.getElementById('apPhotoPreview');
      prev.innerHTML = formImages.map((im, i) => `
        <div class="admin-thumb">
          <img src="${resolveImg(im)}" alt="" />
          <button type="button" data-rm-im="${i}">×</button>
        </div>
      `).join('');
      prev.querySelectorAll('[data-rm-im]').forEach(b => b.addEventListener('click', () => {
        formImages.splice(Number(b.dataset.rmIm), 1);
        renderFormThumbs();
      }));
    }

    document.getElementById('adminNewBtn').addEventListener('click', () => {
      document.getElementById('adminProductForm').style.display = 'grid';
      document.getElementById('apId').value = '';
      document.getElementById('apTitle').value = '';
      document.getElementById('apCat').value = CATEGORIES[0];
      document.getElementById('apVolume').value = '';
      document.getElementById('apPrice').value = '';
      document.getElementById('apAroma').value = '';
      document.getElementById('apShelf').value = '24 месяца';
      document.getElementById('apIng').value = '';
      document.getElementById('apDesc').value = '';
      formImages = [];
      renderFormThumbs();
    });

    function startEditProduct(id) {
      const p = products.find(x => x.id === id);
      if (!p) return;
      document.getElementById('adminProductForm').style.display = 'grid';
      document.getElementById('apId').value = p.id;
      document.getElementById('apTitle').value = p.title;
      document.getElementById('apCat').value = p.cat;
      document.getElementById('apVolume').value = p.volume || '';
      document.getElementById('apPrice').value = p.price !== null && p.price !== undefined ? p.price : '';
      document.getElementById('apAroma').value = p.aroma || '';
      document.getElementById('apShelf').value = p.shelf || '';
      document.getElementById('apIng').value = p.ing || '';
      document.getElementById('apDesc').value = p.desc || '';
      formImages = (p.images || []).slice();
      renderFormThumbs();
      document.getElementById('adminProductForm').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    document.getElementById('apCancelBtn').addEventListener('click', () => {
      document.getElementById('adminProductForm').style.display = 'none';
    });

    // Compress uploaded images client-side
    function compressFileToDataUrl(file) {
      return new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = ev => {
          const img = new Image();
          img.onload = () => {
            const maxDim = 640;
            let w = img.width, h = img.height;
            if (w > maxDim || h > maxDim) {
              const r = Math.min(maxDim / w, maxDim / h);
              w = Math.round(w * r); h = Math.round(h * r);
            }
            const c = document.createElement('canvas');
            c.width = w; c.height = h;
            c.getContext('2d').drawImage(img, 0, 0, w, h);
            resolve(c.toDataURL('image/jpeg', 0.75));
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    document.getElementById('apPhotos').addEventListener('change', async e => {
      const files = Array.from(e.target.files || []);
      for (const f of files) {
        const dataUrl = await compressFileToDataUrl(f);
        formImages.push(dataUrl);
      }
      renderFormThumbs();
      e.target.value = '';
    });

    document.getElementById('adminProductForm').addEventListener('submit', e => {
      e.preventDefault();
      const idVal = document.getElementById('apId').value;
      const priceRaw = document.getElementById('apPrice').value.trim();
      const obj = {
        id: idVal ? Number(idVal) : (Math.max(0, ...products.map(x => x.id)) + 1),
        title: document.getElementById('apTitle').value.trim(),
        cat: document.getElementById('apCat').value,
        volume: document.getElementById('apVolume').value.trim() || '—',
        price: priceRaw === '' ? null : Number(priceRaw),
        aroma: document.getElementById('apAroma').value.trim() || '—',
        shelf: document.getElementById('apShelf').value.trim() || '—',
        ing: document.getElementById('apIng').value.trim(),
        desc: document.getElementById('apDesc').value.trim(),
        images: formImages.length ? formImages.slice() : ['ed_hair'],
        hasRealPhoto: formImages.some(im => im.startsWith('data:') || im.startsWith('p'))
      };
      if (idVal) {
        const idx = products.findIndex(x => x.id === Number(idVal));
        if (idx >= 0) products[idx] = obj;
      } else {
        products.unshift(obj);
      }
      saveProducts();
      cloudSaveProduct(obj);
      document.getElementById('adminProductForm').style.display = 'none';
      renderAdminList();
      updateCounts();
      renderPrints();
      renderFilters();
      renderGrid();
      showToast(idVal ? 'Товар обновлён' : 'Товар добавлен');
    });

    function askDeleteProduct(id) {
      const p = products.find(x => x.id === id);
      if (!p) return;
      pendingDeleteId = id;
      document.getElementById('confirmDelText').textContent = p.title;
      document.getElementById('confirmDelModal').classList.add('open');
    }
    document.getElementById('confirmDelCancel').addEventListener('click', () => {
      pendingDeleteId = null;
      document.getElementById('confirmDelModal').classList.remove('open');
    });
    document.getElementById('confirmDelOk').addEventListener('click', () => {
      if (pendingDeleteId !== null) {
        cloudDeleteProduct(pendingDeleteId);
        products = products.filter(x => x.id !== pendingDeleteId);
        cart = cart.filter(c => c.id !== pendingDeleteId);
        saveProducts();
        renderAdminList();
        updateCounts();
        renderPrints();
        renderFilters();
        renderGrid();
        renderCart();
        showToast('Товар удалён');
      }
      pendingDeleteId = null;
      document.getElementById('confirmDelModal').classList.remove('open');
    });

    // Export / Import JSON for shared team editing
    document.getElementById('adminExportBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({ products, siteCfg }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'boystoys_catalog.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Файл boystoys_catalog.json скачан');
    });
    document.getElementById('adminImportTrigger').addEventListener('click', () => document.getElementById('adminImportFile').click());
    document.getElementById('adminImportFile').addEventListener('change', e => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = ev => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (Array.isArray(parsed)) { products = parsed; } else if (parsed && Array.isArray(parsed.products)) { products = parsed.products; if (parsed.siteCfg) { siteCfg = Object.assign(JSON.parse(JSON.stringify(DEFAULT_SITE_CFG)), parsed.siteCfg); saveSiteCfg(); applySiteCfg(); } } else throw new Error('bad');
          saveProducts();
          renderAdminList();
          updateCounts();
          renderPrints();
          renderFilters();
          renderGrid();
          showToast(`Импортировано ${products.length} товаров`);
        } catch {
          showToast('Ошибка чтения JSON файла');
        }
      };
      r.readAsText(f);
      e.target.value = '';
    });

    document.getElementById('adminResetBtn').addEventListener('click', () => {
      products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
      siteCfg = JSON.parse(JSON.stringify(DEFAULT_SITE_CFG));
      saveProducts(); saveSiteCfg(); applySiteCfg(); populateCmsForms();
      renderAdminList();
      updateCounts();
      renderPrints();
      renderFilters();
      renderGrid();
      showToast('Каталог сброшен к исходному');
    });

    
    // Optional Supabase cloud sync (configured via config.js)
    const CLOUD_CFG = window.BOYSTOY_CONFIG || {};
    let sbClient = null;
    if (CLOUD_CFG.supabaseUrl && CLOUD_CFG.supabaseAnonKey && window.supabase) {
      try {
        sbClient = window.supabase.createClient(CLOUD_CFG.supabaseUrl, CLOUD_CFG.supabaseAnonKey);
      } catch (err) {
        console.warn('Supabase init failed, using local mode:', err);
      }
    }

    async function cloudLoadProducts() {
      if (!sbClient) return;
      try {
        const { data, error } = await sbClient.from('products').select('*').order('id', { ascending: false });
        if (!error && Array.isArray(data) && data.length) {
          products = data.map(r => ({
            id: r.id,
            title: r.title,
            cat: r.cat,
            volume: r.volume || '—',
            aroma: r.aroma || '—',
            shelf: r.shelf || '—',
            ing: r.ing || '',
            desc: r.desc || '',
            price: r.price,
            images: Array.isArray(r.images) ? r.images : [],
            hasRealPhoto: Boolean(r.has_real_photo)
          }));
          updateCounts(); renderPrints(); renderFilters(); renderGrid(); renderScene();
          if (adminUnlocked) renderAdminList();
        }
      } catch (e) { console.warn('Cloud load error:', e); }
    }

    async function cloudSaveProduct(obj) {
      if (!sbClient) return;
      const { error } = await sbClient.from('products').upsert({
        id: obj.id, title: obj.title, cat: obj.cat, volume: obj.volume,
        aroma: obj.aroma, shelf: obj.shelf, ing: obj.ing, desc: obj.desc,
        price: obj.price, images: obj.images, has_real_photo: !!obj.hasRealPhoto
      });
      if (error) showToast('Ошибка облака: ' + error.message);
    }

    async function cloudDeleteProduct(id) {
      if (!sbClient) return;
      await sbClient.from('products').delete().eq('id', id);
    }

    // Initial boot
    cloudLoadProducts();
    initStaticImages();
    applyLanguage();
    renderScene();
    startSceneLoop();
    renderPrints();
    renderCart();


    // ==================== FULL VISUAL CMS CONTROLLER ====================
    const SITE_CFG_KEY = 'boystoys_site_cfg_v2';
    const DEFAULT_SITE_CFG = {
      brandName: 'BoysToys',
      brandSub: 'Kişi Kosmetikası',
      badgeText: 'BT',
      logoDataUrl: '',
      hideLogoText: false,
      logoHeight: 38,
      heroBgDataUrl: '',
      heroBgType: 'image',
      heroBgAnim: 'zoom',
      heroBgOpacity: 0.55,
      brandImgDataUrl: '',
      heroTitleRu: "Мужская косметика <span class=\"serif\">Boy's Toys</span>",
      heroSubRu: 'Шесть линеек профессионального ухода в Баку. Выберите портал или прокрутите вниз.',
      heroTitleAz: "Kişi kosmetikası <span class=\"serif\">Boy's Toys</span>",
      heroSubAz: 'Bakıda peşəkar qulluq üçün altı seriya. Portal seçin və ya aşağı sürüşdürün.',
      figureStyle: 'person',
      doorSize: 26,
      fxFly: true,
      fxBreath: true,
      fxBeam: true,
      fxMotes: true,
      fxMoteCount: 42,
      fxPhaseSec: 4.5,
      colBg: '#030303',
      colStone: '#e8e7e4',
      colAccent: '#c92b2b',
      colPortal: '#fffefa',
      colText: '#f5f5f5',
      brandHeadRu: 'Создано <span class="serif">химиками</span> для уверенности',
      brandLeadRu: "Компания «Boy's Toys» основана двумя друзьями-химиками в 2018 году — при этом история бренда началась за четыре года до этого.",
      tl2014: 'Открыта своя лаборатория для разработки рецептур косметики для крупных российских и международных брендов.',
      tl2015: 'Активная разработка и производство мужской профессиональной косметики, запуск собственного небольшого производства.',
      tl2018: "Накопив средства и технологический опыт от крупных английских компаний, друзья расширили производство и запустили бренд «Boy's Toys» уровня зарубежных лидеров рынка по разумной цене.",
      brandQuote: '«Если мужчина выглядит хорошо — он чувствует себя увереннее и становится успешнее в жизни. Круто понимать, что ты помогаешь людям. Мы любим своё дело и любим свой бренд.»',
      ctaTitleRu: 'Соберите свой <span class="serif">ритуал ухода</span>',
      waPhone: '994706656560',
      phoneDisplay: '+994 70-665-65-60',
      instagram: 'https://www.instagram.com/boys.toys_azerbaijan?bqrl=OGpoano5ZW5nZTBy&utm_source=qr',
      footerText: '© 2026 BoysToys · Kişi Kosmetikası · Baku',
      portals: CATEGORIES.map((c, i) => ({ label: c, img: SCENES[i].img })),
      scenes: JSON.parse(JSON.stringify(SCENES)),
      reviews: JSON.parse(JSON.stringify(REVIEWS)),
      faqs: JSON.parse(JSON.stringify(FAQS))
    };

    function loadSiteCfg() {
      try {
        const raw = localStorage.getItem(SITE_CFG_KEY);
        if (raw) return Object.assign(JSON.parse(JSON.stringify(DEFAULT_SITE_CFG)), JSON.parse(raw));
      } catch {}
      return JSON.parse(JSON.stringify(DEFAULT_SITE_CFG));
    }
    let siteCfg = loadSiteCfg();

    function saveSiteCfg() {
      try { localStorage.setItem(SITE_CFG_KEY, JSON.stringify(siteCfg)); } catch {
        showToast('Не хватило памяти браузера (слишком большие фото)');
      }
    }

    function rebuildMotes(count) {
      const mw = document.getElementById('motes');
      if (!mw) return;
      mw.innerHTML = '';
      for (let i = 0; i < count; i++) {
        const m = document.createElement('span');
        m.className = 'mote';
        m.style.left = Math.random() * 100 + '%';
        m.style.top = Math.random() * 100 + '%';
        m.style.animationDuration = (6 + Math.random() * 4).toFixed(2) + 's';
        m.style.animationDelay = (-Math.random() * 8).toFixed(2) + 's';
        mw.appendChild(m);
      }
    }

    function renderReviewsAndFaqs() {
      document.getElementById('reviewRail').innerHTML = siteCfg.reviews.map(r => `
        <div class="review-card">
          <p>«${r.text}»</p>
          <div class="review-author"><strong>${r.name}</strong><span>${r.role}</span></div>
        </div>
      `).join('');
      const fl = document.getElementById('faqList');
      fl.innerHTML = siteCfg.faqs.map(f => `
        <div class="faq-item">
          <button type="button" class="faq-q"><span>${f.q}</span><span class="faq-plus">+</span></button>
          <div class="faq-a"><p>${f.a}</p></div>
        </div>
      `).join('');
      fl.querySelectorAll('.faq-q').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = btn.closest('.faq-item');
          const ans = item.querySelector('.faq-a');
          const isOpen = item.classList.toggle('open');
          ans.style.maxHeight = isOpen ? ans.scrollHeight + 'px' : '0px';
        });
      });
    }

    function applySiteCfg() {
      const r = document.documentElement.style;
      r.setProperty('--bg', siteCfg.colBg);
      r.setProperty('--stone', siteCfg.colStone);
      r.setProperty('--accent', siteCfg.colAccent);
      r.setProperty('--portal-color', siteCfg.colPortal);
      r.setProperty('--text', siteCfg.colText);
      r.setProperty('--door-size', `min(${siteCfg.doorSize}svh, 17vw)`);

      const b = document.body.classList;
      b.remove('no-figures', 'fig-circle', 'fig-arch', 'fig-diamond', 'no-breath', 'no-beam', 'no-motes');
      if (siteCfg.figureStyle === 'none') b.add('no-figures');
      else if (siteCfg.figureStyle !== 'person') b.add('fig-' + siteCfg.figureStyle);
      if (!siteCfg.fxBreath) b.add('no-breath');
      if (!siteCfg.fxBeam) b.add('no-beam');
      if (!siteCfg.fxMotes) b.add('no-motes');

      rebuildMotes(siteCfg.fxMotes ? Number(siteCfg.fxMoteCount) : 0);

      // Brand header + logo
      document.getElementById('brandNameText').textContent = siteCfg.brandName;
      document.getElementById('brandSubText').textContent = siteCfg.brandSub;
      document.getElementById('logoBadgeText').textContent = siteCfg.badgeText;
      const logoEl = document.querySelector('.logo');
      r.setProperty('--logo-h', (siteCfg.logoHeight || 38) + 'px');
      logoEl.classList.toggle('logo-only', !!siteCfg.hideLogoText);

      // Custom hero background image / GIF / video + animation preset
      const hWrap = document.getElementById('heroCustomBg');
      const hImg = document.getElementById('heroCustomImg');
      const hVid = document.getElementById('heroCustomVideo');
      if (hWrap && hImg && hVid) {
        hWrap.className = 'hero-custom-bg';
        r.setProperty('--hero-bg-opacity', siteCfg.heroBgOpacity ?? 0.55);
        if (siteCfg.heroBgDataUrl) {
          hWrap.classList.add('active');
          if (siteCfg.heroBgAnim && siteCfg.heroBgAnim !== 'none') hWrap.classList.add('hero-anim-' + siteCfg.heroBgAnim);
          if (siteCfg.heroBgType === 'video') {
            hImg.style.display = 'none';
            hVid.style.display = 'block';
            if (hVid.src !== siteCfg.heroBgDataUrl) hVid.src = siteCfg.heroBgDataUrl;
          } else {
            hVid.style.display = 'none';
            hImg.style.display = 'block';
            hImg.src = siteCfg.heroBgDataUrl;
          }
        } else {
          hImg.style.display = 'none';
          hVid.style.display = 'none';
        }
      }

      if (siteCfg.logoDataUrl) {
        document.getElementById('customLogoImg').src = siteCfg.logoDataUrl;
        logoEl.classList.add('has-custom-logo');
      } else {
        logoEl.classList.remove('has-custom-logo');
      }
      if (siteCfg.brandImgDataUrl) {
        document.getElementById('brandImg').src = siteCfg.brandImgDataUrl;
      }

      // Hero text (active lang)
      I18N.ru.heroTitle = siteCfg.heroTitleRu;
      I18N.ru.heroSub = siteCfg.heroSubRu;
      I18N.az.heroTitle = siteCfg.heroTitleAz;
      I18N.az.heroSub = siteCfg.heroSubAz;
      I18N.ru.brandHeading = siteCfg.brandHeadRu;
      I18N.ru.brandLead = siteCfg.brandLeadRu;
      I18N.ru.tl2014 = siteCfg.tl2014;
      I18N.ru.tl2015 = siteCfg.tl2015;
      I18N.ru.tl2018 = siteCfg.tl2018;
      I18N.ru.brandQuote = siteCfg.brandQuote;
      I18N.ru.ctaHeading = siteCfg.ctaTitleRu;

      // Portals labels & hover images
      siteCfg.portals.forEach((pt, i) => {
        const door = document.querySelector(`.door.p${i}`);
        if (door) {
          const st = door.querySelector('.gate-text strong');
          if (st) st.textContent = pt.label;
        }
        const bey = document.getElementById('beyond' + i);
        if (bey) bey.style.backgroundImage = `url(${resolveImg(pt.img)})`;
      });

      // Scenes array sync
      for (let i = 0; i < Math.min(SCENES.length, siteCfg.scenes.length); i++) {
        SCENES[i] = siteCfg.scenes[i];
      }

      // Footer & links
      document.getElementById('footerCopyText').textContent = siteCfg.footerText;

      applyLanguage();
      renderScene();
      renderReviewsAndFaqs();
    }

    // Populate CMS fields when opening Admin
    function populateCmsForms() {
      document.getElementById('cfgBrandName').value = siteCfg.brandName;
      document.getElementById('cfgHideLogoText').checked = !!siteCfg.hideLogoText;
      document.getElementById('cfgLogoHeight').value = siteCfg.logoHeight || 38;
      document.getElementById('cfgLogoHeightVal').textContent = (siteCfg.logoHeight || 38) + 'px';
      document.getElementById('cfgHeroBgAnim').value = siteCfg.heroBgAnim || 'zoom';
      document.getElementById('cfgHeroBgOpacity').value = siteCfg.heroBgOpacity ?? 0.55;
      document.getElementById('cfgHeroBgOpacityVal').textContent = Math.round((siteCfg.heroBgOpacity ?? 0.55) * 100) + '%';
      document.getElementById('cfgBrandSub').value = siteCfg.brandSub;
      document.getElementById('cfgBadgeText').value = siteCfg.badgeText;
      document.getElementById('cfgHeroTitleRu').value = siteCfg.heroTitleRu;
      document.getElementById('cfgHeroSubRu').value = siteCfg.heroSubRu;
      document.getElementById('cfgHeroTitleAz').value = siteCfg.heroTitleAz;
      document.getElementById('cfgHeroSubAz').value = siteCfg.heroSubAz;
      document.getElementById('cfgFigureStyle').value = siteCfg.figureStyle;
      document.getElementById('cfgDoorSize').value = siteCfg.doorSize;
      document.getElementById('cfgDoorSizeVal').textContent = siteCfg.doorSize + 'vh';

      document.getElementById('fxFly').checked = !!siteCfg.fxFly;
      document.getElementById('fxBreath').checked = !!siteCfg.fxBreath;
      document.getElementById('fxBeam').checked = !!siteCfg.fxBeam;
      document.getElementById('fxMotes').checked = !!siteCfg.fxMotes;
      document.getElementById('fxMoteCount').value = siteCfg.fxMoteCount;
      document.getElementById('fxMoteCountVal').textContent = siteCfg.fxMoteCount;
      document.getElementById('fxPhaseSec').value = siteCfg.fxPhaseSec;
      document.getElementById('fxPhaseSecVal').textContent = siteCfg.fxPhaseSec + 's';

      document.getElementById('colBg').value = siteCfg.colBg;
      document.getElementById('colStone').value = siteCfg.colStone;
      document.getElementById('colAccent').value = siteCfg.colAccent;
      document.getElementById('colPortal').value = siteCfg.colPortal;
      document.getElementById('colText').value = siteCfg.colText;

      document.getElementById('cfgBrandHeadRu').value = siteCfg.brandHeadRu;
      document.getElementById('cfgBrandLeadRu').value = siteCfg.brandLeadRu;
      document.getElementById('cfgTl2014').value = siteCfg.tl2014;
      document.getElementById('cfgTl2015').value = siteCfg.tl2015;
      document.getElementById('cfgTl2018').value = siteCfg.tl2018;
      document.getElementById('cfgBrandQuote').value = siteCfg.brandQuote;

      document.getElementById('cfgWaPhone').value = siteCfg.waPhone;
      document.getElementById('cfgPhoneDisplay').value = siteCfg.phoneDisplay;
      document.getElementById('cfgInstagram').value = siteCfg.instagram;
      document.getElementById('cfgFooterText').value = siteCfg.footerText;
      document.getElementById('cfgCtaTitleRu').value = siteCfg.ctaTitleRu;

      // Portals editor
      const pe = document.getElementById('cmsPortalsEditor');
      pe.innerHTML = siteCfg.portals.map((pt, i) => `
        <div class="cms-grid" style="align-items:end;padding-bottom:8px;border-bottom:1px solid var(--line);">
          <div class="admin-field"><label>Портал 0${i + 1} — название</label><input type="text" data-pt-lbl="${i}" value="${pt.label.replace(/"/g, '&quot;')}" /></div>
          <div class="admin-field"><label>Фото портала 0${i + 1}</label><input type="file" accept="image/*" data-pt-img="${i}" /></div>
        </div>
      `).join('');
      pe.querySelectorAll('[data-pt-lbl]').forEach(el => el.addEventListener('input', () => {
        siteCfg.portals[Number(el.dataset.ptLbl)].label = el.value;
        applySiteCfg();
      }));
      pe.querySelectorAll('[data-pt-img]').forEach(el => el.addEventListener('change', async () => {
        const f = el.files && el.files[0]; if (!f) return;
        const url = await compressFileToDataUrl(f);
        const i = Number(el.dataset.ptImg);
        siteCfg.portals[i].img = url;
        siteCfg.scenes[i].img = url;
        applySiteCfg(); saveSiteCfg(); showToast('Фото портала обновлено');
      }));

      // Scenes editor
      const se = document.getElementById('cmsScenesEditor');
      se.innerHTML = siteCfg.scenes.map((sc, i) => `
        <div style="padding:10px;border:1px solid var(--line);border-radius:10px;display:grid;gap:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:12px;">Сцена 0${i + 1}: ${sc.cat}</strong>
            <select data-sc-theme="${i}" style="background:#141414;border:1px solid var(--line);border-radius:8px;padding:4px 8px;font-size:11px;">
              <option value="dark" ${sc.theme === 'dark' ? 'selected' : ''}>Тёмная тема</option>
              <option value="light" ${sc.theme === 'light' ? 'selected' : ''}>Светлая тема</option>
            </select>
          </div>
          <input type="text" class="drawer-input" data-sc-p0="${i}" value="${(sc.phases[0] || '').replace(/"/g, '&quot;')}" placeholder="Текст 1 (Линейка)" />
          <input type="text" class="drawer-input" data-sc-p1="${i}" value="${(sc.phases[1] || '').replace(/"/g, '&quot;')}" placeholder="Текст 2 (Формулы)" />
          <input type="text" class="drawer-input" data-sc-p2="${i}" value="${(sc.phases[2] || '').replace(/"/g, '&quot;')}" placeholder="Текст 3 (Формат)" />
        </div>
      `).join('');
      se.querySelectorAll('[data-sc-theme]').forEach(el => el.addEventListener('change', () => { siteCfg.scenes[Number(el.dataset.scTheme)].theme = el.value; applySiteCfg(); }));
      [0, 1, 2].forEach(pi => se.querySelectorAll(`[data-sc-p${pi}]`).forEach(el => el.addEventListener('input', () => {
        siteCfg.scenes[Number(el.getAttribute(`data-sc-p${pi}`))].phases[pi] = el.value;
      })));

      // Reviews editor
      renderCmsReviews();
      renderCmsFaqs();
    }

    function renderCmsReviews() {
      const re = document.getElementById('cmsReviewsEditor');
      re.innerHTML = siteCfg.reviews.map((rv, i) => `
        <div style="display:grid;gap:6px;padding:10px;border:1px solid var(--line);border-radius:10px;">
          <textarea class="drawer-input" data-rv-t="${i}" style="min-height:56px;">${rv.text}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <input type="text" class="drawer-input" data-rv-n="${i}" value="${rv.name}" placeholder="Имя" style="flex:1;" />
            <input type="text" class="drawer-input" data-rv-r="${i}" value="${rv.role}" placeholder="Город / роль" style="flex:1;" />
            <button type="button" class="admin-btn danger" data-rv-del="${i}">×</button>
          </div>
        </div>
      `).join('');
      re.querySelectorAll('[data-rv-t]').forEach(el => el.addEventListener('input', () => { siteCfg.reviews[Number(el.dataset.rvT)].text = el.value; }));
      re.querySelectorAll('[data-rv-n]').forEach(el => el.addEventListener('input', () => { siteCfg.reviews[Number(el.dataset.rvN)].name = el.value; }));
      re.querySelectorAll('[data-rv-r]').forEach(el => el.addEventListener('input', () => { siteCfg.reviews[Number(el.dataset.rvR)].role = el.value; }));
      re.querySelectorAll('[data-rv-del]').forEach(el => el.addEventListener('click', () => {
        siteCfg.reviews.splice(Number(el.dataset.rvDel), 1); renderCmsReviews(); renderReviewsAndFaqs();
      }));
    }

    function renderCmsFaqs() {
      const fe = document.getElementById('cmsFaqEditor');
      fe.innerHTML = siteCfg.faqs.map((fq, i) => `
        <div style="display:grid;gap:6px;padding:10px;border:1px solid var(--line);border-radius:10px;">
          <div style="display:flex;gap:8px;">
            <input type="text" class="drawer-input" data-fq-q="${i}" value="${fq.q.replace(/"/g, '&quot;')}" placeholder="Вопрос" style="flex:1;" />
            <button type="button" class="admin-btn danger" data-fq-del="${i}">×</button>
          </div>
          <textarea class="drawer-input" data-fq-a="${i}" style="min-height:56px;">${fq.a}</textarea>
        </div>
      `).join('');
      fe.querySelectorAll('[data-fq-q]').forEach(el => el.addEventListener('input', () => { siteCfg.faqs[Number(el.dataset.fqQ)].q = el.value; }));
      fe.querySelectorAll('[data-fq-a]').forEach(el => el.addEventListener('input', () => { siteCfg.faqs[Number(el.dataset.fqA)].a = el.value; }));
      fe.querySelectorAll('[data-fq-del]').forEach(el => el.addEventListener('click', () => {
        siteCfg.faqs.splice(Number(el.dataset.fqDel), 1); renderCmsFaqs(); renderReviewsAndFaqs();
      }));
    }

    document.getElementById('cmsAddReviewBtn').addEventListener('click', () => {
      siteCfg.reviews.push({ text: 'Отличный продукт!', name: 'Клиент', role: 'Баку' });
      renderCmsReviews(); renderReviewsAndFaqs();
    });
    document.getElementById('cmsAddFaqBtn').addEventListener('click', () => {
      siteCfg.faqs.push({ q: 'Новый вопрос', a: 'Ответ на вопрос.' });
      renderCmsFaqs(); renderReviewsAndFaqs();
    });

    // CMS tabs switching
    document.querySelectorAll('.cms-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.cms-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.cms-pane').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('pane-' + tab.dataset.cmsTab).classList.add('active');
      });
    });

    // Live inputs & uploads
    const liveBind = (id, key, isNum, isBool) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        siteCfg[key] = isBool ? el.checked : (isNum ? Number(el.value) : el.value);
        if (id === 'cfgDoorSize') document.getElementById('cfgDoorSizeVal').textContent = el.value + 'vh';
        if (id === 'fxMoteCount') document.getElementById('fxMoteCountVal').textContent = el.value;
        if (id === 'fxPhaseSec') document.getElementById('fxPhaseSecVal').textContent = el.value + 's';
        applySiteCfg();
      });
    };
    liveBind('cfgBrandName', 'brandName');
    liveBind('cfgBrandSub', 'brandSub');
    liveBind('cfgBadgeText', 'badgeText');
    liveBind('cfgHeroTitleRu', 'heroTitleRu');
    liveBind('cfgHeroSubRu', 'heroSubRu');
    liveBind('cfgHeroTitleAz', 'heroTitleAz');
    liveBind('cfgHeroSubAz', 'heroSubAz');
    liveBind('cfgFigureStyle', 'figureStyle');
    liveBind('cfgDoorSize', 'doorSize', true);
    liveBind('fxFly', 'fxFly', false, true);
    liveBind('fxBreath', 'fxBreath', false, true);
    liveBind('fxBeam', 'fxBeam', false, true);
    liveBind('fxMotes', 'fxMotes', false, true);
    liveBind('fxMoteCount', 'fxMoteCount', true);
    liveBind('fxPhaseSec', 'fxPhaseSec', true);
    liveBind('colBg', 'colBg');
    liveBind('colStone', 'colStone');
    liveBind('colAccent', 'colAccent');
    liveBind('colPortal', 'colPortal');
    liveBind('colText', 'colText');
    liveBind('cfgBrandHeadRu', 'brandHeadRu');
    liveBind('cfgBrandLeadRu', 'brandLeadRu');
    liveBind('cfgTl2014', 'tl2014');
    liveBind('cfgTl2015', 'tl2015');
    liveBind('cfgTl2018', 'tl2018');
    liveBind('cfgBrandQuote', 'brandQuote');
    liveBind('cfgWaPhone', 'waPhone');
    liveBind('cfgPhoneDisplay', 'phoneDisplay');
    liveBind('cfgInstagram', 'instagram');
    liveBind('cfgFooterText', 'footerText');
    liveBind('cfgCtaTitleRu', 'ctaTitleRu');

    document.getElementById('cfgLogoFile').addEventListener('change', async e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      siteCfg.logoDataUrl = await compressFileToDataUrl(f);
      applySiteCfg(); saveSiteCfg(); showToast('Логотип обновлён');
    });
    document.getElementById('cfgBrandImgFile').addEventListener('change', async e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      siteCfg.brandImgDataUrl = await compressFileToDataUrl(f);
      applySiteCfg(); saveSiteCfg(); showToast('Фото бренда обновлено');
    });

    document.getElementById('cmsSaveAllBtn').addEventListener('click', () => {
      saveSiteCfg();
      saveProducts();
      applySiteCfg();
      showToast('Все настройки сайта сохранены!');
    });

    // Populate CMS forms right when Admin unlocks
    const _origOpenAdmin = openAdmin;
    openAdmin = function() {
      _origOpenAdmin();
      if (adminUnlocked) populateCmsForms();
    };
    document.getElementById('openAdminBtn').onclick = openAdmin;
    document.getElementById('footerAdminBtn').onclick = openAdmin;

    // Apply saved CMS config on boot
    applySiteCfg();


    // v3 controls: logo-only mode, logo height, clear logo, hero bg upload & animation
    liveBind('cfgHideLogoText', 'hideLogoText', false, true);
    liveBind('cfgHeroBgAnim', 'heroBgAnim');
    document.getElementById('cfgLogoHeight').addEventListener('input', e => {
      siteCfg.logoHeight = Number(e.target.value);
      document.getElementById('cfgLogoHeightVal').textContent = e.target.value + 'px';
      applySiteCfg();
    });
    document.getElementById('cfgHeroBgOpacity').addEventListener('input', e => {
      siteCfg.heroBgOpacity = Number(e.target.value);
      document.getElementById('cfgHeroBgOpacityVal').textContent = Math.round(Number(e.target.value) * 100) + '%';
      applySiteCfg();
    });
    document.getElementById('cfgLogoClearBtn').addEventListener('click', () => {
      siteCfg.logoDataUrl = '';
      applySiteCfg(); saveSiteCfg(); showToast('Логотип удалён');
    });
    document.getElementById('cfgHeroBgClearBtn').addEventListener('click', () => {
      siteCfg.heroBgDataUrl = '';
      applySiteCfg(); saveSiteCfg(); showToast('Фон главного экрана удалён');
    });
    document.getElementById('cfgHeroBgFile').addEventListener('change', async e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      if (f.type.startsWith('video/')) {
        if (f.size > 4 * 1024 * 1024) { showToast('Видео лучше до 4 МБ для сохранения в браузере'); return; }
        const r = new FileReader();
        r.onload = ev => {
          siteCfg.heroBgType = 'video';
          siteCfg.heroBgDataUrl = ev.target.result;
          applySiteCfg(); saveSiteCfg(); showToast('Видео-фон добавлен!');
        };
        r.readAsDataURL(f);
      } else if (f.type === 'image/gif') {
        const r = new FileReader();
        r.onload = ev => {
          siteCfg.heroBgType = 'image';
          siteCfg.heroBgDataUrl = ev.target.result;
          applySiteCfg(); saveSiteCfg(); showToast('GIF-анимация добавлена на главный экран!');
        };
        r.readAsDataURL(f);
      } else {
        siteCfg.heroBgType = 'image';
        siteCfg.heroBgDataUrl = await compressFileToDataUrl(f);
        applySiteCfg(); saveSiteCfg(); showToast('Фото добавлено на главный экран!');
      }
      e.target.value = '';
    });
