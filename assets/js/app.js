// Список товаров, которые отображаются в каталоге.
const PRODUCTS=[
{
  id:1,
  name:"Cyberpunk 2077 — ключ Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:849,
  oldPrice:1899,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg",
  alt:"Cyberpunk 2077 — обложка игры",
  description:"Цифровой ключ для активации игры в Steam. Регион и условия активации необходимо проверить перед покупкой.",
  seller:"GamePoint",
  discount:"−55%",
  popular:100
}
,
{
  id:2,
  name:"Baldur's Gate 3 — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:1749,
  oldPrice:2499,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/1086940/header.jpg",
  alt:"Baldur's Gate 3 — обложка игры",
  description:"Ролевая игра в фэнтезийном мире. Демонстрационное предложение цифрового ключа.",
  seller:"PlayHub",
  discount:"−30%",
  popular:96
}
,
{
  id:3,
  name:"DOOM Eternal — Steam key",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:699,
  oldPrice:1999,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/782330/header.jpg",
  alt:"DOOM Eternal — обложка игры",
  description:"Экшен от первого лица. Демонстрационная карточка игрового ключа.",
  seller:"KeyMarket",
  discount:"−65%",
  popular:93
}
,
{
  id:4,
  name:"Dying Light — Steam key",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:249,
  oldPrice:1099,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/239140/header.jpg",
  alt:"Dying Light — обложка игры",
  description:"Экшен с открытым миром и элементами выживания. Демонстрационная карточка ключа.",
  seller:"PixelStore",
  discount:"−77%",
  popular:90
}
,
{
  id:5,
  name:"Microsoft 365 Personal — 12 месяцев",
  category:"Программы и ПО",
  kind:"Подписка",
  price:3290,
  oldPrice:4990,
  image:"https://www.oise.utoronto.ca/home/sites/default/files/styles/promo_633x396/public/2022-09/website-promo-mini-headers.jpg.webp?itok=e9yfS997",
  alt:"Microsoft 365 Personal — изображение подписки",
  description:"Подписка Microsoft 365 Personal на 12 месяцев. Состав и регион лицензии уточняются в условиях предложения.",
  seller:"SoftStore",
  discount:"−34%",
  popular:88
}
,
{
  id:6,
  name:"Windows 11 Pro — лицензия",
  category:"Программы и ПО",
  kind:"Лицензия",
  price:990,
  oldPrice:2490,
  image:"https://img.tamindir.com/resize/1200x675/2026/06/476788/windows-11-arama-sonuclari-bing-devre-disi-birakma-secenek-kapak.jpg",
  alt:"Windows 11 Pro — упаковка программного продукта",
  description:"Демонстрационная карточка программной лицензии. Тип, срок действия и регион активации требуют проверки.",
  seller:"DigitalSoft",
  discount:"−60%",
  popular:83
}
,
{
  id:7,
  name:"Adobe Photoshop — подписка",
  category:"Дизайн и графика",
  kind:"Подписка",
  price:1490,
  oldPrice:1790,
  image:"https://www.ed2go.com/common/images/1/17336.jpg",
  alt:"Рабочее место для редактирования фотографий в Photoshop",
  description:"Предложение для работы с графикой и обработкой фотографий. Способ предоставления доступа и условия подписки должны быть указаны продавцом.",
  seller:"DesignLab",
  discount:"−17%",
  popular:86
}
,
{
  id:8,
  name:"Figma Marketplace UI Kit",
  category:"Дизайн и графика",
  kind:"Цифровой набор",
  price:490,
  oldPrice:890,
  image:"https://cdn.prod.website-files.com/646cf54d2d3bed3375ae978f/665d80014fa4858df4905af2_design-subscriptions-img-2.webp",
  alt:"Figma UI Kit — набор интерфейсных макетов",
  description:"Набор макетов и компонентов для проектирования интерфейсов. Демонстрационное предложение цифрового файла.",
  seller:"UI Corner",
  discount:"−45%",
  popular:78
}
,
{
  id:9,
  name:"Ableton Live 12 — материалы для продакшена",
  category:"Музыка и аудио",
  kind:"Цифровой продукт",
  price:1290,
  oldPrice:1990,
  image:"https://iqsounds.com/cdn/shop/articles/cfbefa04-e04c-4272-beb8-e35e32aa3e3e.webp?v=1775006728&width=1100",
  alt:"Ableton Live 12 — изображение музыкальной программы",
  description:"Материалы и ресурсы для работы с музыкальными проектами. Не является официальной лицензией Ableton Live.",
  seller:"SoundRoom",
  discount:"−35%",
  popular:80
}
,
{
  id:10,
  name:"Techno Sample Pack — Bundle",
  category:"Музыка и аудио",
  kind:"Набор сэмплов",
  price:890,
  oldPrice:1490,
  image:"https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1000&auto=format&fit=crop&q=85",
  alt:"Набор Techno Sample Pack",
  description:"Подборка звуков, лупов и сэмплов для создания электронной музыки. Демонстрационная карточка набора.",
  seller:"BeatSupply",
  discount:"−40%",
  popular:77
}
,
{
  id:11,
  name:"Elden Ring — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:2190,
  oldPrice:3490,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg",
  alt:"Elden Ring — обложка игры",
  description:"Цифровой ключ Elden Ring для активации в Steam. Регион активации и условия получения проверьте перед покупкой.",
  seller:"GamePoint",
  discount:"−37%",
  popular:95
}
,
{
  id:12,
  name:"Red Dead Redemption 2 — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:1590,
  oldPrice:2490,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg",
  alt:"Red Dead Redemption 2 — обложка игры",
  description:"Цифровая версия Red Dead Redemption 2. Проверьте регион и совместимость с вашим аккаунтом.",
  seller:"PlayHub",
  discount:"−36%",
  popular:94
}
,
{
  id:13,
  name:"Hogwarts Legacy — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:1190,
  oldPrice:2990,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/990080/header.jpg",
  alt:"Hogwarts Legacy — обложка игры",
  description:"Приключенческая игра во вселенной волшебства. Условия активации уточняются в карточке предложения.",
  seller:"KeyMarket",
  discount:"−60%",
  popular:92
}
,
{
  id:14,
  name:"Minecraft Java & Bedrock",
  category:"Игры и ключи",
  kind:"Цифровой ключ",
  price:1690,
  oldPrice:2290,
  image:"https://images.unsplash.com/photo-1607513746994-51f730a44832?w=1000&auto=format&fit=crop&q=85",
  alt:"Кубический игровой мир",
  description:"Цифровой продукт Minecraft Java & Bedrock. Проверьте платформу и регион перед покупкой.",
  seller:"PixelStore",
  discount:"−26%",
  popular:90
}
,
{
  id:15,
  name:"Windows 11 Pro — цифровая лицензия",
  category:"Программы и ПО",
  kind:"Лицензия",
  price:1190,
  oldPrice:2490,
  image:"https://images.unsplash.com/photo-1624571409108-e9a5c3c4e7a2?w=1000&auto=format&fit=crop&q=85",
  alt:"Рабочий стол Windows на мониторе",
  description:"Пример цифровой лицензии Windows 11 Pro. Тип лицензии, срок действия и регион активации должны быть указаны продавцом.",
  seller:"DigitalSoft",
  discount:"−52%",
  popular:89
}
,
{
  id:16,
  name:"Microsoft 365 Family — 12 месяцев",
  category:"Программы и ПО",
  kind:"Подписка",
  price:4590,
  oldPrice:5990,
  image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&auto=format&fit=crop&q=85",
  alt:"Ноутбук на рабочем столе",
  description:"Пример подписки Microsoft 365 Family на год. Уточните количество пользователей и регион.",
  seller:"SoftStore",
  discount:"−23%",
  popular:87
}
,
{
  id:17,
  name:"Canva Pro — доступ на 1 месяц",
  category:"Дизайн и графика",
  kind:"Подписка",
  price:390,
  oldPrice:590,
  image:"https://images.unsplash.com/photo-1558655146-d09347e92766?w=1000&auto=format&fit=crop&q=85",
  alt:"Дизайнерские макеты и палитра",
  description:"Демонстрационное предложение доступа к инструментам дизайна. Способ предоставления и срок доступа уточняются у продавца.",
  seller:"DesignLab",
  discount:"−34%",
  popular:86
}
,
{
  id:18,
  name:"Lightroom Presets — набор пресетов",
  category:"Дизайн и графика",
  kind:"Цифровой набор",
  price:290,
  oldPrice:690,
  image:"https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1000&auto=format&fit=crop&q=85",
  alt:"Фотография и камера",
  description:"Коллекция пресетов для обработки фотографий. Цифровой файл для скачивания.",
  seller:"UI Corner",
  discount:"−58%",
  popular:84
}
,
{
  id:19,
  name:"FL Studio Producer Edition — материалы",
  category:"Музыка и аудио",
  kind:"Цифровой продукт",
  price:990,
  oldPrice:1490,
  image:"https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1000&auto=format&fit=crop&q=85",
  alt:"Музыкальная студия и оборудование",
  description:"Демонстрационное предложение материалов для музыкального продакшена. Не является официальной лицензией FL Studio.",
  seller:"SoundRoom",
  discount:"−34%",
  popular:83
}
,
{
  id:20,
  name:"Lo-fi & Chill Sample Pack",
  category:"Музыка и аудио",
  kind:"Набор сэмплов",
  price:450,
  oldPrice:790,
  image:"https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1000&auto=format&fit=crop&q=85",
  alt:"Студийное оборудование для создания музыки",
  description:"Подборка лупов, сэмплов и звуков для музыкальных проектов.",
  seller:"BeatSupply",
  discount:"−43%",
  popular:82
}
,
{
  id:21,
  name:"Spotify Premium — 3 месяца",
  category:"Подписки и сервисы",
  kind:"Подписка",
  price:790,
  oldPrice:1090,
  image:"https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1000&auto=format&fit=crop&q=85",
  alt:"Музыка и наушники",
  description:"Демонстрационное предложение подписки музыкального сервиса. Регион и способ подключения уточняются в условиях продавца.",
  seller:"SubHub",
  discount:"−28%",
  popular:81
}
,
{
  id:22,
  name:"Discord Nitro — 1 месяц",
  category:"Подписки и сервисы",
  kind:"Подписка",
  price:590,
  oldPrice:790,
  image:"https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=1000&auto=format&fit=crop&q=85",
  alt:"Цифровые приложения на экране",
  description:"Пример цифровой подписки Discord Nitro. Региональные ограничения и способ активации следует проверить.",
  seller:"SubHub",
  discount:"−25%",
  popular:80
}
,
{
  id:23,
  name:"Подарочная карта Steam Wallet — 10 USD",
  category:"Подарочные карты",
  kind:"Подарочная карта",
  price:1090,
  oldPrice:1290,
  image:"https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=1000&auto=format&fit=crop&q=85",
  alt:"Игровой контроллер и цифровая карта",
  description:"Пример подарочной карты Steam Wallet. Регион карты должен совпадать с регионом аккаунта.",
  seller:"GamePoint",
  discount:"−15%",
  popular:79
}
,
{
  id:24,
  name:"Xbox Game Pass — 1 месяц",
  category:"Подписки и сервисы",
  kind:"Подписка",
  price:690,
  oldPrice:990,
  image:"https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=1000&auto=format&fit=crop&q=85",
  alt:"Игровая консоль и контроллер",
  description:"Демонстрационная карточка подписки на игровой сервис Xbox. Регион и поддерживаемая платформа уточняются у продавца.",
  seller:"PlayHub",
  discount:"−30%",
  popular:78
}
,
{
  id:25,
  name:"Roblox Gift Card — 800 Robux",
  category:"Игровая валюта",
  kind:"Подарочная карта",
  price:790,
  oldPrice:990,
  image:"https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=1000&auto=format&fit=crop&q=85",
  alt:"Яркая игровая сцена",
  description:"Пример подарочной карты Roblox с внутриигровой валютой. Номинал и регион следует проверить до покупки.",
  seller:"PixelStore",
  discount:"−20%",
  popular:77
}
,
{
  id:26,
  name:"Fortnite — V-Bucks 1000",
  category:"Игровая валюта",
  kind:"Игровая валюта",
  price:750,
  oldPrice:890,
  image:"https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1000&auto=format&fit=crop&q=85",
  alt:"Киберспортивная игровая сцена",
  description:"Пример предложения V-Bucks для Fortnite. Платформа, регион и способ зачисления уточняются продавцом.",
  seller:"GamePoint",
  discount:"−16%",
  popular:76
}
,
{
  id:27,
  name:"Apple Gift Card — 10 USD",
  category:"Подарочные карты",
  kind:"Подарочная карта",
  price:990,
  oldPrice:1190,
  image:"https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=1000&auto=format&fit=crop&q=85",
  alt:"Смартфон на рабочем столе",
  description:"Пример подарочной карты Apple. Регион Apple Account, номинал и способ активации необходимо проверить заранее.",
  seller:"AppleShop",
  discount:"−17%",
  popular:75
}
,
{
  id:28,
  name:"Notion — шаблоны для учёбы и работы",
  category:"Дизайн и графика",
  kind:"Цифровой набор",
  price:350,
  oldPrice:590,
  image:"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=1000&auto=format&fit=crop&q=85",
  alt:"Планирование задач и заметки",
  description:"Набор цифровых шаблонов для планирования задач, учёбы и личных проектов.",
  seller:"UI Corner",
  discount:"−41%",
  popular:74
}
,
{
  id:29,
  name:"The Witcher 3: Wild Hunt — Complete Edition",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:499,
  oldPrice:1999,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/292030/header.jpg",
  alt:"The Witcher 3: Wild Hunt — обложка игры",
  description:"Демонстрационное предложение цифровой версии The Witcher 3. Регион и способ активации уточняются в условиях товара.",
  seller:"GamePoint",
  discount:"−75%",
  popular:91
}
,
{
  id:30,
  name:"Dead by Daylight — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:449,
  oldPrice:2099,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/381210/header.jpg",
  alt:"Dead by Daylight — обложка игры",
  description:"Демонстрационная карточка цифровой версии Dead by Daylight. Проверьте регион и совместимость перед покупкой.",
  seller:"PlayHub",
  discount:"−78%",
  popular:89
}
,
{
  id:31,
  name:"Metro Exodus Gold Edition — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:399,
  oldPrice:1199,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/412020/header.jpg",
  alt:"Metro Exodus — обложка игры",
  description:"Цифровое предложение Metro Exodus Gold Edition. Регион активации и состав издания уточняются продавцом.",
  seller:"KeyMarket",
  discount:"−67%",
  popular:87
}
,
{
  id:32,
  name:"Far Cry 5 — Gold Edition",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:549,
  oldPrice:2499,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/552520/header.jpg",
  alt:"Far Cry 5 — обложка игры",
  description:"Демонстрационное предложение Far Cry 5. Проверьте регион, платформу и состав издания до покупки.",
  seller:"PixelStore",
  discount:"−78%",
  popular:84
}
,
{
  id:33,
  name:"Detroit: Become Human — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:349,
  oldPrice:1999,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/1222140/header.jpg",
  alt:"Detroit Become Human — обложка игры",
  description:"Цифровая версия Detroit: Become Human. Условия активации и регион указаны в демонстрационной карточке.",
  seller:"GamePoint",
  discount:"−82%",
  popular:83
}
,
{
  id:34,
  name:"Mafia: Definitive Edition — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:279,
  oldPrice:4030,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/1030840/header.jpg",
  alt:"Mafia Definitive Edition — обложка игры",
  description:"Демонстрационное предложение Mafia: Definitive Edition. Перед покупкой проверьте регион активации.",
  seller:"PlayHub",
  discount:"−93%",
  popular:82
}
,
{
  id:35,
  name:"Resident Evil 2 — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:399,
  oldPrice:3699,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/883710/header.jpg",
  alt:"Resident Evil 2 — обложка игры",
  description:"Цифровая версия Resident Evil 2. Проверьте регион и условия получения ключа.",
  seller:"KeyMarket",
  discount:"−89%",
  popular:81
}
,
{
  id:36,
  name:"Resident Evil 7 biohazard — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:429,
  oldPrice:1299,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/418370/header.jpg",
  alt:"Resident Evil 7 — обложка игры",
  description:"Демонстрационное предложение Resident Evil 7 biohazard. Состав издания и регион уточняются продавцом.",
  seller:"PixelStore",
  discount:"−67%",
  popular:79
}
,
{
  id:37,
  name:"Total War: WARHAMMER III — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:1049,
  oldPrice:2999,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/1142710/header.jpg",
  alt:"Total War WARHAMMER III — обложка игры",
  description:"Цифровое предложение Total War: WARHAMMER III. Регион и состав комплекта необходимо проверить.",
  seller:"GamePoint",
  discount:"−65%",
  popular:78
}
,
{
  id:38,
  name:"Fallout 4 — Game of the Year",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:399,
  oldPrice:1999,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/377160/header.jpg",
  alt:"Fallout 4 — обложка игры",
  description:"Демонстрационная версия Fallout 4 GOTY. Включённый контент и регион активации указаны в условиях предложения.",
  seller:"PlayHub",
  discount:"−80%",
  popular:77
}
,
{
  id:39,
  name:"Rust — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:899,
  oldPrice:2499,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/252490/header.jpg",
  alt:"Rust — обложка игры",
  description:"Цифровое предложение Rust для Steam. Проверьте регион активации и способ получения.",
  seller:"KeyMarket",
  discount:"−64%",
  popular:76
}
,
{
  id:40,
  name:"Forza Horizon 5 — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:1290,
  oldPrice:3499,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/1551360/header.jpg",
  alt:"Forza Horizon 5 — обложка игры",
  description:"Демонстрационное предложение Forza Horizon 5. Регион, платформа и издание требуют проверки.",
  seller:"PixelStore",
  discount:"−63%",
  popular:75
}
,
{
  id:41,
  name:"Sea of Thieves — 2025 Edition",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:790,
  oldPrice:1999,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/1172620/header.jpg",
  alt:"Sea of Thieves — обложка игры",
  description:"Цифровое предложение Sea of Thieves. Проверьте ограничения региона и платформу.",
  seller:"GamePoint",
  discount:"−60%",
  popular:74
}
,
{
  id:42,
  name:"No Man's Sky — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:699,
  oldPrice:1999,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/275850/header.jpg",
  alt:"No Mans Sky — обложка игры",
  description:"Демонстрационная карточка No Man's Sky. Условия активации и регион указаны в предложении.",
  seller:"PlayHub",
  discount:"−65%",
  popular:73
}
,
{
  id:43,
  name:"Stardew Valley — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:249,
  oldPrice:699,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/413150/header.jpg",
  alt:"Stardew Valley — обложка игры",
  description:"Цифровая версия Stardew Valley. Перед покупкой проверьте регион и формат поставки.",
  seller:"KeyMarket",
  discount:"−64%",
  popular:72
}
,
{
  id:44,
  name:"Mortal Kombat 11 Ultimate — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:299,
  oldPrice:1299,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/976310/header.jpg",
  alt:"Mortal Kombat 11 — обложка игры",
  description:"Демонстрационное предложение Mortal Kombat 11 Ultimate. Состав дополнений и регион активации уточняются продавцом.",
  seller:"PixelStore",
  discount:"−77%",
  popular:71
}
,
{
  id:45,
  name:"Terraria — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:99,
  oldPrice:385,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/105600/header.jpg",
  alt:"Terraria — обложка игры",
  description:"Цифровое предложение Terraria для Steam. Регион и способ активации проверьте до оплаты.",
  seller:"GamePoint",
  discount:"−74%",
  popular:70
}
,
{
  id:46,
  name:"Dying Light 2: Stay Human — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:599,
  oldPrice:2499,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/534380/header.jpg",
  alt:"Dying Light 2 — обложка игры",
  description:"Демонстрационная версия Dying Light 2: Stay Human. Проверьте регион и состав издания.",
  seller:"PlayHub",
  discount:"−76%",
  popular:69
}
,
{
  id:47,
  name:"HELLDIVERS 2 — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:1179,
  oldPrice:4145,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/553850/header.jpg",
  alt:"Helldivers 2 — обложка игры",
  description:"Цифровое предложение HELLDIVERS 2. Регион и условия активации необходимо проверить заранее.",
  seller:"KeyMarket",
  discount:"−72%",
  popular:68
}
,
{
  id:48,
  name:"Ready or Not — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:1034,
  oldPrice:1799,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/1144200/header.jpg",
  alt:"Ready or Not — обложка игры",
  description:"Демонстрационная карточка Ready or Not. Проверьте регион и тип поставки.",
  seller:"PixelStore",
  discount:"−43%",
  popular:67
}
,
{
  id:49,
  name:"Atomic Heart — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:649,
  oldPrice:4548,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/668580/header.jpg",
  alt:"Atomic Heart — обложка игры",
  description:"Цифровая версия Atomic Heart. Регион, издание и способ активации уточняются продавцом.",
  seller:"GamePoint",
  discount:"−86%",
  popular:66
}
,
{
  id:50,
  name:"Sekiro: Shadows Die Twice — GOTY",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:999,
  oldPrice:4599,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/814380/header.jpg",
  alt:"Sekiro Shadows Die Twice — обложка игры",
  description:"Демонстрационное предложение Sekiro: Shadows Die Twice. Проверьте регион и условия активации.",
  seller:"PlayHub",
  discount:"−78%",
  popular:65
}
,
{
  id:51,
  name:"SnowRunner — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:599,
  oldPrice:1999,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/1465360/header.jpg",
  alt:"SnowRunner — обложка игры",
  description:"Цифровое предложение SnowRunner. Регион и включённые дополнения уточняются в описании.",
  seller:"KeyMarket",
  discount:"−70%",
  popular:64
}
,
{
  id:52,
  name:"It Takes Two — Steam",
  category:"Игры и ключи",
  kind:"Ключ Steam",
  price:399,
  oldPrice:1999,
  image:"https://cdn.akamai.steamstatic.com/steam/apps/1426210/header.jpg",
  alt:"It Takes Two — обложка игры",
  description:"Демонстрационная версия It Takes Two. Перед покупкой проверьте регион и требования к совместной игре.",
  seller:"PixelStore",
  discount:"−80%",
  popular:63
}
,
{
  id:53,
  name:"YouTube Premium — 1 месяц",
  category:"Подписки и сервисы",
  kind:"Подписка",
  price:249,
  oldPrice:390,
  image:"https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=1000&auto=format&fit=crop&q=85",
  alt:"Плеер и мультимедийный контент",
  description:"Демонстрационная карточка цифровой подписки. Страна аккаунта, срок и способ подключения уточняются продавцом.",
  seller:"SubHub",
  discount:"−36%",
  popular:62
}
,
{
  id:54,
  name:"Яндекс Плюс — 1 месяц",
  category:"Подписки и сервисы",
  kind:"Подписка",
  price:199,
  oldPrice:299,
  image:"https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1000&auto=format&fit=crop&q=85",
  alt:"Наушники и музыкальный сервис",
  description:"Пример подписки на цифровой сервис. Регион и условия подключения указаны в карточке предложения.",
  seller:"SubHub",
  discount:"−33%",
  popular:61
}
,
{
  id:55,
  name:"Google Play Gift Card — 25 USD",
  category:"Подарочные карты",
  kind:"Подарочная карта",
  price:2390,
  oldPrice:2590,
  image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000&auto=format&fit=crop&q=85",
  alt:"Смартфон для цифровых приложений",
  description:"Демонстрационная подарочная карта Google Play. Регион карты должен совпадать со страной аккаунта.",
  seller:"GiftPoint",
  discount:"−8%",
  popular:60
}
,
{
  id:56,
  name:"PlayStation Plus Extra — 1 месяц",
  category:"Подписки и сервисы",
  kind:"Подписка",
  price:699,
  oldPrice:899,
  image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=1000&auto=format&fit=crop&q=85",
  alt:"Игровая консоль и геймпад",
  description:"Пример подписки PlayStation Plus. Регион аккаунта и доступный тариф необходимо проверить перед покупкой.",
  seller:"PlayHub",
  discount:"−22%",
  popular:59
}
,
{
  id:57,
  name:"Xbox Gift Card — 25 USD",
  category:"Подарочные карты",
  kind:"Подарочная карта",
  price:2290,
  oldPrice:2490,
  image:"https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=1000&auto=format&fit=crop&q=85",
  alt:"Игровой контроллер Xbox",
  description:"Демонстрационная подарочная карта Xbox. Убедитесь, что регион карты соответствует региону учётной записи.",
  seller:"GiftPoint",
  discount:"−8%",
  popular:58
}
,
{
  id:58,
  name:"Discord Nitro — 3 месяца",
  category:"Подписки и сервисы",
  kind:"Подписка",
  price:1490,
  oldPrice:1790,
  image:"https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=1000&auto=format&fit=crop&q=85",
  alt:"Цифровое общение и приложения",
  description:"Демонстрационное предложение цифровой подписки. Региональные ограничения и порядок активации уточняются продавцом.",
  seller:"SubHub",
  discount:"−17%",
  popular:57
}
,
{
  id:59,
  name:"GOG.com Wallet Code — 10 USD",
  category:"Подарочные карты",
  kind:"Подарочная карта",
  price:990,
  oldPrice:1090,
  image:"https://images.unsplash.com/photo-1550743864-60f75b70f4b0?w=1000&auto=format&fit=crop&q=85",
  alt:"Ретро игровые пиксельные автоматы",
  description:"Демонстрационное предложение кода GOG Wallet. Регион и валюта кошелька должны соответствовать настройкам аккаунта.",
  seller:"GiftPoint",
  discount:"−9%",
  popular:56
}
];
const PRODUCT_PLATFORM_VARIANTS=
{
  1:["Steam",
  "GOG"],
  11:["Steam",
  "GOG"],
  14:["Windows",
  "Xbox",
  "PlayStation"],
  29:["Steam",
  "GOG",
  "Xbox",
  "PlayStation"],
  30:["Steam",
  "Xbox",
  "PlayStation"],
  31:["Steam",
  "GOG"],
  32:["Steam",
  "Xbox"],
  33:["Steam",
  "PlayStation"],
  34:["Steam",
  "Xbox",
  "PlayStation"],
  35:["Steam",
  "Xbox",
  "PlayStation"],
  36:["Steam",
  "Xbox",
  "PlayStation"],
  38:["Steam",
  "GOG",
  "Xbox",
  "PlayStation"],
  39:["Steam",
  "Xbox"],
  40:["Steam",
  "Xbox"],
  41:["Steam",
  "Xbox"],
  42:["Steam",
  "GOG",
  "Xbox",
  "PlayStation"],
  43:["Steam",
  "Xbox",
  "PlayStation"],
  44:["Steam",
  "Xbox",
  "PlayStation"],
  45:["Steam",
  "GOG",
  "Xbox",
  "PlayStation"],
  46:["Steam",
  "Xbox",
  "PlayStation"],
  47:["Steam",
  "PlayStation"],
  49:["Steam",
  "Xbox",
  "PlayStation"],
  50:["Steam",
  "Xbox",
  "PlayStation"],
  51:["Steam",
  "Xbox",
  "PlayStation"],
  52:["Steam",
  "Xbox",
  "PlayStation"],
  23:["Steam"],
  24:["Xbox"],
  56:["PlayStation"],
  57:["Xbox"],
  59:["GOG"]
}
;
const MARKET_SECTIONS=[
{
  value:"games",
  label:"Игры и игровые сервисы"
}
,
{
  value:"currency",
  label:"Игровые ценности"
}
,
{
  value:"services",
  label:"Сервисы и соцсети"
}
,
{
  value:"programs",
  label:"Программы"
}
];
const PLATFORM_OPTIONS=[
{
  value:"Xbox",
  label:"Xbox"
}
,
{
  value:"Steam",
  label:"Steam"
}
,
{
  value:"GOG",
  label:"GOG"
}
,
{
  value:"PlayStation",
  label:"PlayStation"
}
,
{
  value:"Windows",
  label:"Windows"
}
];
const PRODUCT_SERVICE_NAMES=
{
  23:"Steam",
  59:"GOG",
  21:"Spotify",
  22:"Discord",
  53:"YouTube",
  54:"Яндекс Плюс",
  58:"Discord",
  27:"Apple",
  55:"Google Play",
  57:"Xbox"
}
;
const PRODUCT_PROGRAM_TYPES=
{
  5:"Windows",
  6:"Windows",
  15:"Windows",
  16:"Windows",
  7:"Design",
  8:"Design",
  17:"Design",
  18:"Design",
  28:"Design",
  9:"Audio",
  10:"Audio",
  19:"Audio",
  20:"Audio"
}
;
PRODUCTS.forEach(p=>
{
  if(p.category==="Игровая валюта")p.marketSection="currency"; else if(p.category==="Игры и ключи"||p.id===24||p.id===56)p.marketSection="games"; else if(p.category==="Программы и ПО"||p.category==="Дизайн и графика"||p.category==="Музыка и аудио")p.marketSection="programs"; else p.marketSection="services"; p.serviceName=PRODUCT_SERVICE_NAMES[p.id]||""; p.programType=PRODUCT_PROGRAM_TYPES[p.id]||""; if(p.marketSection==="programs")p.platforms=[]; else p.platforms=PRODUCT_PLATFORM_VARIANTS[p.id]||((p.category==="Игры и ключи")?["Steam"]:[]);
}
);
const CART_KEY="loothub_cart_v2",FAV_KEY="loothub_favorites_v2",LANG_KEY="loothub_language",CURRENCY_KEY="loothub_currency";
const AUTH_KEY="loothub_demo_user";
function getCurrentUser()
{
  try
  {
    return JSON.parse(localStorage.getItem(AUTH_KEY)||"null")
  }
  catch
  {
    return null
  }
}
function isAuthenticated()
{
  return !!(getCurrentUser()&&getCurrentUser().email)
}
function favoriteKey()
{
  const user=getCurrentUser();
  return FAV_KEY+"_"+(user?encodeURIComponent(user.email.toLowerCase()):"guest")
}
function getFavorites()
{
  return readStore(favoriteKey())
}
function saveFavorites(items)
{
  localStorage.setItem(favoriteKey(),JSON.stringify(items))
}
const CURRENCIES=
{
  RUB:
  {
    rate:1,
    mark:"₽",
    locale:"ru-RU"
  }
  ,
  USD:
  {
    rate:0.011,
    mark:"$",
    locale:"en-US"
  }
  ,
  EUR:
  {
    rate:0.0102,
    mark:"€",
    locale:"de-DE"
  }
  ,
  KZT:
  {
    rate:5.2,
    mark:"₸",
    locale:"kk-KZ"
  }
}
;
const I18N=
{
  en:
  {
    "Русский":"Russian",
    "Английский":"English",
    "О площадке":"About",
    "Помощь":"Help",
    "Каталог":"Catalog",
    "Все товары":"All products",
    "Игры и ключи":"Games & keys",
    "Программы и ПО":"Software",
    "Дизайн и графика":"Design & graphics",
    "Музыка и аудио":"Music & audio",
    "Подписки и сервисы":"Subscriptions & services",
    "Подарочные карты":"Gift cards",
    "Игровая валюта":"Game currency",
    "Популярное":"Popular",
    "Войти":"Sign in",
    "Избранное":"Favourites",
    "Хиты продаж":"Best sellers",
    "Лидеры продаж":"Best sellers",
    "Популярные предложения на LootHub":"Popular offers on LootHub",
    "Все товары":"All products",
    "Все предложения":"All offers",
    "Каталог товаров":"Product catalogue",
    "Выбирай цифровые товары и сравнивай предложения.":"Browse digital products and compare offers.",
    "Название товара, категория или продавец":"Product, category or seller",
    "По популярности":"Most popular",
    "Сначала популярные":"Most popular",
    "Сначала дешевле":"Price: low to high",
    "Сначала дороже":"Price: high to low",
    "По названию":"Name",
    "Фильтры":"Filters",
    "Сбросить":"Reset",
    "Категория":"Category",
    "Цена":"Price",
    "Любая цена":"Any price",
    "До":"Up to",
    "До 500 ₽":"Under 500",
    "До 1 000 ₽":"Under 1,000",
    "До 2 000 ₽":"Under 2,000",
    "До 5 000 ₽":"Under 5,000",
    "Найдено товаров:":"Products found:",
    "Предложения продавцов LootHub":"LootHub offers",
    "Моментальная доставка":"Instant delivery",
    "Купить":"Buy",
    "Добавить в корзину":"Add to cart",
    "Удалить":"Remove",
    "Корзина":"Cart",
    "Проверь выбранные товары.":"Review your selected items.",
    "Ваш заказ":"Your order",
    "Товаров":"Items",
    "Сумма":"Subtotal",
    "Итого":"Total",
    "Перейти к оплате":"Proceed to checkout",
    "Перейти в каталог":"Browse catalogue",
    "По выбранным условиям ничего не найдено. Измени фильтры или поисковый запрос.":"No products match these filters. Change your filters or search query.",
    "ГЛАВНАЯ":"HOME",
    "КАТАЛОГ":"CATALOG",
    "КОРЗИНА":"CART",
    "О проекте":"About us",
    "Поддержка":"Support",
    "Конфиденциальность":"Privacy",
    "Условия использования":"Terms of use",
    "Продавец:":"Seller:",
    "Описание товара":"Product description",
    "Добавлено в избранное":"Added to favourites",
    "Удалено из избранного":"Removed from favourites",
    "Товар добавлен в корзину":"Added to cart",
    "Курс отображения ориентировочный":"Indicative display exchange rate",
    "Пересчёт выполняется по демонстрационному курсу":"Converted using an indicative demo rate",
    "В избранном пока нет товаров.":"Your favourites list is empty.",
    "Сохраняй понравившиеся товары, нажимая на сердечко в карточке.":"Save products by pressing the heart on a product card.",
    "Программы и творчество":"Software & creativity",
    "Перейти в раздел":"Browse category",
    "Демонстрационная площадка":"Demo marketplace"
  }
}
;
Object.assign(I18N.en,
{
  "ЦИФРОВЫЕ ТОВАРЫ":"DIGITAL GOODS","Каталог LootHub · Демонстрационная версия":"LootHub catalogue · Demo version", "Большие игровые":"Big gaming","миры начинаются здесь":"worlds start here","Смотреть игры →":"Explore games →", "ПРОГРАММЫ И ПОДПИСКИ":"SOFTWARE & SUBSCRIPTIONS","Инструменты":"Tools","для работы":"for work","Выбрать →":"Choose →", "МУЗЫКА И АУДИО":"MUSIC & AUDIO","Звуки для":"Sounds for","новых идей":"new ideas","Смотреть →":"Explore →", "Самые востребованные цифровые товары и услуги":"Popular digital products and services", "Программы и творчество":"Software & creativity","Подборка цифровых инструментов":"A selection of digital tools","Перейти в раздел":"Browse category", "Понятные предложения":"Clear offers","Цена и условия видны в карточке товара":"Price and terms are shown on each product card", "Выбор продавцов":"Seller selection","Сравнивай предложения каталога":"Compare catalogue offers","Удобная корзина":"Convenient cart","Собирай список покупок":"Keep your selected products together", "Цифровые товары":"Digital goods","Позиции, цены и характеристики товаров в этом прототипе демонстрационные.":"Products, prices and details in this prototype are for demonstration.", "ГЛАВНАЯ":"HOME","ЦИФРОВЫЕ ТОВАРЫ":"DIGITAL GOODS","КАТАЛОГ":"CATALOG","ИЗБРАННОЕ":"FAVOURITES", "Каталог цифровых товаров — LootHub":"Digital products catalogue — LootHub","Товар — LootHub":"Product — LootHub","Корзина — LootHub":"Cart — LootHub","Избранное — LootHub":"Favourites — LootHub","Профиль — LootHub":"Profile — LootHub","Заказы — LootHub":"Orders — LootHub", "Каталог товаров":"Product catalogue","Выбирай цифровые товары и сравнивай предложения.":"Browse digital products and compare offers.", "Название товара, категория или продавец":"Product, category or seller","Все товары":"All products","Игры и ключи":"Games & keys","Программы и ПО":"Software","Дизайн и графика":"Design & graphics","Музыка и аудио":"Music & audio","Подписки и сервисы":"Subscriptions & services","Подарочные карты":"Gift cards","Игровая валюта":"Game currency", "Демонстрационный режим: оплата и выдача цифровых товаров не подключены.":"Demo mode: checkout and digital delivery are not connected.", "Перед покупкой цифрового товара проверьте регион, платформу, срок действия и способ получения.":"Before buying, check the region, platform, validity period and delivery method.", "Описание и условия предложения":"Offer details and terms","Понятная стоимость товара":"Clear product pricing","Информация о продавце":"Seller information", "В корзине пока нет товаров.":"Your cart is empty.","В избранном пока нет товаров.":"Your favourites list is empty.", "Сохраняй понравившиеся товары, нажимая на сердечко в карточке.":"Save products by pressing the heart on a product card.", "Добавить в избранное":"Add to favourites","Поиск по товарам":"Search products","Искать":"Search"
}
);
Object.assign(I18N.en,
{
  "Настрой фильтры":"Refine your search","ТОЧНЫЙ ПОИСК":"SMART FILTERS","Категория":"Category","Цена, ₽":"Price, ₽","От":"From","До":"To","Без лимита":"No limit","Сортировка":"Sort by","Только со скидкой":"Discounted only","Показывать акционные предложения":"Show special offers","Сбросить фильтры":"Reset filters","Все категории":"All categories","Все":"All","Подбери цифровые товары под свои задачи.":"Find digital products that fit your needs.","Избранное доступно после входа":"Sign in to view favourites","Войди в аккаунт, чтобы добавлять товары в избранное.":"Sign in to save products to your favourites.","Войди в аккаунт, чтобы сохранять товары и возвращаться к ним позже.":"Sign in to save products and return to them later.","Войти в аккаунт":"Sign in","Выйти":"Sign out","Демо-авторизация: вход сохраняется в этом браузере. Настоящая проверка пароля пока не подключена.":"Demo sign-in is stored in this browser. Real password verification is not connected."
}
);
const ORIGINAL_TEXT_NODES=new WeakMap(),ORIGINAL_ATTRIBUTES=new WeakMap();
Object.assign(I18N.en,
{
  "Вход в аккаунт":"Sign in to your account", "Войди в аккаунт, чтобы добавить товар в избранное.":"Sign in to add this product to your favourites.", "Электронная почта":"Email address", "Пароль":"Password", "Введите пароль":"Enter your password", "Закрыть окно входа":"Close sign-in window", "Войти и добавить в избранное":"Sign in and add to favourites", "Авторизация демонстрационная: пароль не проверяется на сервере.":"Demo sign-in: the password is not verified by a server."
}
);
Object.assign(I18N.en,
{
  "Платформа покупки":"Purchase platform","Выбери платформу для этого товара.":"Choose a platform for this product.","Платформа:":"Platform:","Выбрать платформу":"Choose a platform"
}
);
Object.assign(I18N.en,
{
  "Игры и игровые сервисы":"Games & gaming services", "Игровые ценности":"In-game currency", "Сервисы и соцсети":"Services & social", "Программы":"Software & tools", "Раздел каталога":"Catalogue section", "Сервис":"Service", "Тип программы":"Software type", "Все разделы":"All sections", "Все сервисы":"All services", "Все типы":"All types", "Все платформы":"All platforms", "Все категории":"All categories", "Платформа игры":"Game platform", "Категория товара":"Product category"
}
);
Object.assign(I18N.en,
{
  "Избранное":"Favourites","Заказы":"Orders","Корзина":"Cart","Войти":"Sign in","Выйти":"Sign out", "Личный кабинет":"Account","История заказов":"Order history","Пока нет заказов":"No orders yet", "Войдите, чтобы посмотреть заказы":"Sign in to view orders","История заказов доступна после входа в аккаунт.":"Sign in to access your order history.", "Когда появятся заказы, они будут отображаться здесь.":"Your orders will appear here when available.", "Оформление и сохранение заказов в демоверсии пока не подключено.":"Order placement and saving are not available in this demo yet.", "Перейти в каталог":"Browse catalogue"
}
);
Object.assign(I18N.en,
{
  "Профиль":"Profile","Мои заказы":"My orders","История заказов":"Order history","Данные профиля":"Profile details","Имя пользователя":"Username", "Войдите в профиль":"Sign in to your profile","Войдите, чтобы просматривать данные аккаунта и историю заказов.":"Sign in to view your account details and order history.", "Здесь будут отображаться твои покупки и статусы заказов.":"Your purchases and order statuses will appear here.", "Пока нет заказов":"No orders yet","Когда появятся заказы, они будут отображаться здесь.":"Your orders will appear here when available.", "Оформление и сохранение заказов в демоверсии пока не подключено.":"Order placement and saving are not available in this demo yet.", "Профиль работает в демонстрационном режиме. Данные входа хранятся в этом браузере.":"The profile is in demo mode. Sign-in data is stored in this browser."
}
);
const tr=s=>
{
  const lang=localStorage.getItem(LANG_KEY)||"ru";
  return lang==="en"?(I18N.en[s]||s):s
}
;
const money=n=>
{
  const key=localStorage.getItem(CURRENCY_KEY)||"RUB",
  c=CURRENCIES[key]||CURRENCIES.RUB,
  lang=localStorage.getItem(LANG_KEY)||"ru";
  const value=Number(n||0)*c.rate;
  return new Intl.NumberFormat(lang==="en"?c.locale:"ru-RU",
  {
    style:"currency",currency:key,maximumFractionDigits:key==="RUB"?0:key==="KZT"?0:2
  }
  ).format(value)
}
;
function readStore(key)
{
  try
  {
    return JSON.parse(localStorage.getItem(key)||"[]")
  }
  catch
  {
    return[]
  }
}
function saveCart(cart)
{
  localStorage.setItem(CART_KEY,JSON.stringify(cart));
  updateCartCount()
}
function updateCartCount()
{
  const node=document.querySelector("[data-cart-count]");
  if(node)node.textContent=readStore(CART_KEY).reduce((sum,line)=>sum+line.qty,0)
}
function updateFavoriteCount()
{
  const node=document.querySelector("[data-favorite-count]");
  if(node)node.textContent=getFavorites().length
}
function favoriteHeartMarkup(active)
{
  return '<svg class="favorite-card-icon" viewBox="0 0 24 24" fill="'+(active?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>';
}
function updateFavoriteButtons(id,active,animate=false)
{
  document.querySelectorAll('[data-favorite="'+id+'"]').forEach(btn=>
  {
    btn.classList.toggle("active",active); btn.innerHTML=favoriteHeartMarkup(active); btn.setAttribute("aria-pressed",String(active)); btn.setAttribute("aria-label",tr(active?"Удалить из избранного":"Добавить в избранное")); if(animate&&active)
    {
      btn.classList.remove("is-adding"); void btn.offsetWidth; btn.classList.add("is-adding"); clearTimeout(btn._favoriteAnimationTimer); btn._favoriteAnimationTimer=setTimeout(()=>btn.classList.remove("is-adding"),750);
    }
  }
  );
}
function toast(message)
{
  let node=document.querySelector(".toast");
  if(!node)
  {
    node=document.createElement("div");
    node.className="toast";
    document.body.appendChild(node)
  }
  node.textContent=tr(message);
  node.classList.add("show");
  clearTimeout(window.__lootToastTimer);
  window.__lootToastTimer=setTimeout(()=>node.classList.remove("show"),2200)
}
function addToCart(id,platform="")
{
  const product=PRODUCTS.find(p=>p.id===id),
  selectedPlatform=platform||(product?.platforms?.[0]||""),
  cart=readStore(CART_KEY),
  line=cart.find(x=>x.id===id&&(x.platform||"")===selectedPlatform);
  if(line)line.qty++;
  else cart.push(
  {
    id:id,qty:1,platform:selectedPlatform
  }
  );
  saveCart(cart);
  toast("Товар добавлен в корзину")
}
function closeFavoriteAuthModal()
{
  const modal=document.getElementById("favorite-auth-modal");
  if(!modal)return;
  if(modal._onEscape)document.removeEventListener("keydown",modal._onEscape);
  modal.remove();
  document.body.classList.remove("favorite-modal-open");
}
function openFavoriteAuthModal(productId)
{
  closeFavoriteAuthModal();
  const modal=document.createElement("div");
  modal.id="favorite-auth-modal";
  modal.className="favorite-auth-backdrop";
  modal.innerHTML='<section class="favorite-auth-modal" role="dialog" aria-modal="true" aria-labelledby="favorite-auth-title"><button type="button" class="favorite-auth-close" aria-label="'+tr("Закрыть окно входа")+'">×</button><div class="favorite-auth-icon">♡</div><div class="favorite-auth-eyebrow">LOOTHUB · ACCOUNT</div><h2 id="favorite-auth-title">'+tr("Вход в аккаунт")+'</h2><p class="favorite-auth-copy">'+tr("Войди в аккаунт, чтобы добавить товар в избранное.")+'</p><form id="favorite-auth-form"><label class="favorite-auth-label">'+tr("Электронная почта")+'<input type="email" name="email" autocomplete="email" placeholder="name@example.com" required></label><label class="favorite-auth-label">'+tr("Пароль")+'<input type="password" name="password" autocomplete="current-password" minlength="6" placeholder="'+tr("Введите пароль")+'" required></label><button class="button button-green button-full favorite-auth-submit" type="submit">'+tr("Войти и добавить в избранное")+'</button></form><div class="favorite-auth-note">'+tr("Авторизация демонстрационная: пароль не проверяется на сервере.")+'</div></section>';
  document.body.appendChild(modal);
  document.body.classList.add("favorite-modal-open");
  const close=()=>closeFavoriteAuthModal();
  modal.querySelector(".favorite-auth-close").addEventListener("click",close);
  modal.addEventListener("click",e=>
  {
    if(e.target===modal)close()
  }
  );
  modal._onEscape=e=>
  {
    if(e.key==="Escape")close()
  }
  ;
  document.addEventListener("keydown",modal._onEscape);
  const form=modal.querySelector("#favorite-auth-form");
  form.addEventListener("submit",e=>
  {
    e.preventDefault(); if(!form.reportValidity())return; const data=new FormData(form); const email=String(data.get("email")||"").trim().toLowerCase(); if(!email)return; const username=(email.split("@")[0]||"user").replace(/[^a-z0-9._-]/gi,"").slice(0,20)||"user"; localStorage.setItem(AUTH_KEY,JSON.stringify(
    {
      email,username,loggedAt:Date.now()
    }
    )); const fav=getFavorites(); if(!fav.includes(productId))fav.push(productId); saveFavorites(fav); closeFavoriteAuthModal(); renderHeader(); updateFavoriteButtons(productId,true,true); updateFavoriteCount(); if(document.getElementById("favorites-products"))renderFavorites(); toast("Добавлено в избранное");
  }
  );
  modal.querySelector('input[name="email"]').focus();
}
function toggleFavorite(id)
{
  if(!isAuthenticated())
  {
    openFavoriteAuthModal(id);
    return
  }
  let fav=getFavorites();
  const adding=!fav.includes(id);
  if(adding)fav.push(id);
  else fav=fav.filter(x=>x!==id);
  saveFavorites(fav);
  updateFavoriteButtons(id,adding,adding);
  toast(adding?"Добавлено в избранное":"Удалено из избранного");
  updateFavoriteCount();
  if(document.getElementById("favorites-products"))renderFavorites();
}
function uiIcon(name)
{
  const paths=
  {
    heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
    orders:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    cart:'<path d="M3 3h2l2.2 12.2a2 2 0 0 0 2 1.7h8.9a2 2 0 0 0 1.9-1.5L22 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    logout:'<path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>'
  }
  ;
  return '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(paths[name]||'')+'</svg>';
}
function escapeHtml(value)
{
  return String(value??"").replace(/[&<>"']/g,char=>(
  {
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }
  [char]))
}
function productCard(p)
{
  const fav=getFavorites().includes(p.id);
  return '<article class="product-card catalog-product-card"><a class="product-photo-link" href="product.html?id='+p.id+'"><div class="product-photo"><img src="'+p.image+'" alt="'+p.alt+'" loading="lazy"><span class="product-badge">'+tr(p.kind)+'</span></div></a><button type="button" class="favorite-button '+(fav?"active":"")+'" data-favorite="'+p.id+'" aria-label="'+tr(fav?"Удалить из избранного":"Добавить в избранное")+'" aria-pressed="'+fav+'">'+favoriteHeartMarkup(fav)+'</button><div class="product-body"><div class="product-kind">'+tr(p.category)+'</div><a class="product-name" href="product.html?id='+p.id+'">'+p.name+'</a><div class="price-row"><span class="current-price">'+money(p.price)+'</span></div><div class="card-bottom"><span class="catalog-delivery">'+tr("Моментальная доставка")+'</span><button class="buy-button" data-add="'+p.id+'">'+tr("Купить")+'</button></div></div></article>'
}
function bindProductButtons(root)
{
  root.querySelectorAll(".product-photo img").forEach(img=>img.addEventListener("error",()=>
  {
    img.onerror=null;img.src="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900&auto=format&fit=crop&q=85"
  }
  ,
  {
    once:true
  }
  ));
  root.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>addToCart(Number(btn.dataset.add),root.querySelector("#product-platform")?.value||btn.dataset.platform||"")));
  root.querySelectorAll("[data-favorite]").forEach(btn=>btn.addEventListener("click",()=>toggleFavorite(Number(btn.dataset.favorite))))
}
function renderHeader()
{
  const host=document.getElementById("site-header");
  if(!host)return;
  const lang=localStorage.getItem(LANG_KEY)||"ru",
  currency=localStorage.getItem(CURRENCY_KEY)||"RUB",
  user=getCurrentUser();
  const nickname=user?escapeHtml(user.username||user.nickname||(user.email||"").split("@")[0]||"Пользователь"):"";
  const account=user
  ?'<a class="header-action-link account-nav" href="profile.html" title="'+tr("Личный кабинет")+'">'+uiIcon("user")+'<span class="account-name">'+nickname+'</span></a><button type="button" class="header-logout" data-logout aria-label="'+tr("Выйти")+'" title="'+tr("Выйти")+'">'+uiIcon("logout")+'</button>'
  :'<a class="header-action-link account-nav" href="login.html">'+uiIcon("user")+'<span>'+tr("Войти")+'</span></a>';
  host.innerHTML='<header class="site-header"><div class="utility-line"><div class="wrap utility-inner"><div class="locale-controls"><label>🌐 <select id="language-select" aria-label="Язык"><option value="ru" '+(lang==="ru"?"selected":"") +'>Русский</option><option value="en" '+(lang==="en"?"selected":"") +'>English</option></select></label><label>◉ <select id="currency-select" aria-label="Валюта"><option value="RUB" '+(currency==="RUB"?"selected":"") +'>RUB ₽</option><option value="USD" '+(currency==="USD"?"selected":"") +'>USD $</option><option value="EUR" '+(currency==="EUR"?"selected":"") +'>EUR €</option><option value="KZT" '+(currency==="KZT"?"selected":"") +'>KZT ₸</option></select></label><span class="rate-hint" title="Пересчёт выполняется по демонстрационному курсу">'+tr("Курс отображения ориентировочный")+'</span></div><span class="utility-spacer"></span><a href="about.html">'+tr("О площадке")+'</a><a href="contacts.html">'+tr("Помощь")+'</a></div></div><div class="wrap topbar"><a class="logo" href="index.html" aria-label="LootHub — главная"><img class="logo-image" src="assets/images/loothub-logo.jpg" alt="LootHub"></a><div class="catalog-wrap"><button class="catalog-button" id="catalog-button">☰ <span>'+tr("Каталог")+'</span></button><div class="catalog-dropdown" id="catalog-dropdown"><a href="catalog.html">'+tr("Все товары")+'</a><a href="catalog.html?section=games">'+tr("Игры и игровые сервисы")+'</a><a href="catalog.html?section=currency">'+tr("Игровые ценности")+'</a><a href="catalog.html?section=services">'+tr("Сервисы и соцсети")+'</a><a href="catalog.html?section=programs">'+tr("Программы")+'</a></div></div><form class="header-search" id="header-search"><input id="quick-search" placeholder="'+tr("Название товара, категория или продавец")+'" aria-label="Поиск по товарам"><button type="submit" aria-label="Искать">⌕</button></form><div class="header-actions"><a class="header-action-link favorites-nav" href="favorites.html">'+uiIcon("heart")+'<span>'+tr("Избранное")+'</span><b data-favorite-count>0</b></a>'+account+'<a class="header-action-link header-cart" href="cart.html">'+uiIcon("cart")+'<span>'+tr("Корзина")+'</span><b data-cart-count>0</b></a></div><button class="menu-toggle" id="menu-toggle" aria-label="Показать навигацию">☰</button></div><nav class="quick-nav" id="category-nav"><div class="wrap quick-nav-inner"><a class="nav-popular" href="catalog.html">⌘ '+tr("Популярное")+'</a><a href="catalog.html?section=games">'+tr("Игры и игровые сервисы")+'</a><a href="catalog.html?section=currency">'+tr("Игровые ценности")+'</a><a href="catalog.html?section=services">'+tr("Сервисы и соцсети")+'</a><a href="catalog.html?section=programs">'+tr("Программы")+'</a></div></nav></header>';
  document.getElementById("header-search").addEventListener("submit",e=>
  {
    e.preventDefault();const q=document.getElementById("quick-search").value.trim();location.href="catalog.html"+(q?"?q="+encodeURIComponent(q):"")
  }
  );
  document.getElementById("catalog-button").addEventListener("click",()=>document.getElementById("catalog-dropdown").classList.toggle("open"));
  document.getElementById("menu-toggle").addEventListener("click",()=>document.getElementById("category-nav").classList.toggle("open"));
  document.getElementById("language-select").addEventListener("change",e=>
  {
    localStorage.setItem(LANG_KEY,e.target.value);refreshView()
  }
  );
  document.getElementById("currency-select").addEventListener("change",e=>
  {
    localStorage.setItem(CURRENCY_KEY,e.target.value);refreshView()
  }
  );
  document.querySelector("[data-logout]")?.addEventListener("click",()=>
  {
    localStorage.removeItem(AUTH_KEY);location.reload()
  }
  );
  document.addEventListener("click",e=>
  {
    if(!e.target.closest(".catalog-wrap"))document.getElementById("catalog-dropdown")?.classList.remove("open")
  }
  );
  updateCartCount();
  updateFavoriteCount()
}
function renderFooter()
{
  const host=document.getElementById("site-footer");
  if(!host)return;
  host.innerHTML='<footer class="site-footer"><div class="wrap footer-inner"><a class="logo" href="index.html" aria-label="LootHub — главная"><img class="logo-image" src="assets/images/loothub-logo.jpg" alt="LootHub"></a><nav class="footer-links"><a href="about.html">'+tr("О проекте")+'</a><a href="contacts.html">'+tr("Поддержка")+'</a><a href="privacy.html">'+tr("Конфиденциальность")+'</a><a href="terms.html">'+tr("Условия использования")+'</a></nav><span>© 2026 LootHub · '+tr("Демонстрационная площадка")+'</span></div></footer>'
}
function renderFeatured()
{
  const host=document.getElementById("featured-products");
  if(host)
  {
    host.innerHTML=PRODUCTS.slice(0,8).map(productCard).join("");
    bindProductButtons(host)
  }
  const creative=document.getElementById("creative-products");
  if(creative)
  {
    creative.innerHTML=PRODUCTS.filter(p=>["Программы и ПО","Дизайн и графика","Музыка и аудио"].includes(p.category)).slice(0,8).map(productCard).join("");
    bindProductButtons(creative)
  }
}
function renderCatalog()
{
  const host=document.getElementById("catalog-products");
  if(!host)return;
  const params=new URLSearchParams(location.search);
  const search=document.getElementById("catalog-search"),
  sort=document.getElementById("sort-select"),
  minPrice=document.getElementById("price-min"),
  maxPrice=document.getElementById("price-max"),
  saleOnly=document.getElementById("sale-only");
  const sectionOptions=document.getElementById("section-options"),
  categoryOptions=document.getElementById("category-options"),
  platformOptions=document.getElementById("platform-options"),
  serviceOptions=document.getElementById("service-options"),
  programOptions=document.getElementById("program-options");
  const serviceGroup=document.getElementById("service-filter-group"),
  programGroup=document.getElementById("program-filter-group"),
  platformGroup=document.getElementById("platform-filter-group"),
  categoryGroup=categoryOptions?.closest(".filter-group");
  const categories=[...new Set(PRODUCTS.map(p=>p.category))].sort((a,b)=>a.localeCompare(b,"ru"));
  let selectedSection=params.get("section")||"",
  selectedCategory=params.get("category")||"Все",
  selectedPlatform=params.get("platform")||"",
  selectedService=params.get("service")||"",
  selectedProgram=params.get("program")||"";
  if(!MARKET_SECTIONS.some(s=>s.value===selectedSection))selectedSection="";
  if(selectedCategory!=="Все"&&!categories.includes(selectedCategory))selectedCategory="Все";
  if(["games","currency","services","programs"].includes(selectedSection))selectedCategory="Все";
  if(!PLATFORM_OPTIONS.some(p=>p.value===selectedPlatform))selectedPlatform="";
  const serviceNames=[...new Set(PRODUCTS.filter(p=>p.marketSection==="services"&&p.serviceName).map(p=>p.serviceName))].sort((a,b)=>a.localeCompare(b,"ru")),
  programNames=["Windows",
  "Audio",
  "Design"];
  let animateCatalogEntrance=true;
  if(params.get("q")&&search)search.value=params.get("q");
  if(params.get("sort")&&sort&&["popular","price-low","price-high","name"].includes(params.get("sort")))sort.value=params.get("sort");
  function renderButtons(node,items,selected,attribute,allLabel)
  {
    if(!node)return;
    const full=[
    {
      value:"",
      label:allLabel
    }
    ,
    ...items.map(item=>typeof item==="string"?
    {
      value:item,label:item
    }
    :item)];
    node.innerHTML=full.map(item=>'<button type="button" class="filter-option '+(selected===item.value?"active":"")+'" data-'+attribute+'="'+item.value+'" aria-pressed="'+(selected===item.value)+'">'+item.label+'</button>').join("")
  }
  function renderFilters()
  {
    renderButtons(sectionOptions,MARKET_SECTIONS.map(s=>(
    {
      value:s.value,label:tr(s.label)
    }
    )),selectedSection,"section",tr("Все разделы"));
    renderButtons(categoryOptions,categories,selectedCategory==="Все"?"":selectedCategory,"category",tr("Все категории"));
    renderButtons(platformOptions,PLATFORM_OPTIONS,selectedPlatform,"platform",tr("Все платформы"));
    renderButtons(serviceOptions,serviceNames,selectedService,"service",tr("Все сервисы"));
    renderButtons(programOptions,programNames,selectedProgram,"program",tr("Все типы"));
    if(serviceGroup)serviceGroup.hidden=selectedSection!=="services";
    if(programGroup)programGroup.hidden=selectedSection!=="programs";
    if(platformGroup)platformGroup.hidden=selectedSection!=="games";
    if(categoryGroup)categoryGroup.hidden=["games",
    "currency",
    "services",
    "programs"].includes(selectedSection);
  }
  function draw()
  {
    const q=(search?.value||"").toLowerCase().trim(),
    min=minPrice?.value===""||!minPrice?0:Math.max(0,Number(minPrice.value)||0),
    max=maxPrice?.value===""||!maxPrice?Infinity:Math.max(0,Number(maxPrice.value)||0),
    discounted=!!saleOnly?.checked;
    let rows=PRODUCTS.filter(p=>(!selectedSection||p.marketSection===selectedSection)&&(selectedCategory==="Все"||p.category===selectedCategory)&&(!selectedPlatform||(p.platforms||[]).includes(selectedPlatform))&&(!selectedService||p.serviceName===selectedService)&&(!selectedProgram||p.programType===selectedProgram)&&p.price>=min&&p.price<=max&&(!discounted||!!p.discount)&&[p.name,p.category,p.kind,p.seller,p.serviceName,p.programType,(p.platforms||[]).join(" ")].join(" ").toLowerCase().includes(q));
    if(sort?.value==="price-low")rows.sort((a,b)=>a.price-b.price);
    else if(sort?.value==="price-high")rows.sort((a,b)=>b.price-a.price);
    else if(sort?.value==="name")rows.sort((a,b)=>a.name.localeCompare(b.name,"ru"));
    else rows.sort((a,b)=>b.popular-a.popular);
    const shouldAnimate=animateCatalogEntrance&&rows.length>0;
    host.innerHTML=rows.length?rows.map(productCard).map(card=>shouldAnimate?card.replace('<article class="product-card catalog-product-card">','<article class="product-card catalog-product-card catalog-card-enter">'):card).join(""):'<div class="empty-state">'+tr("По выбранным условиям ничего не найдено. Измени фильтры или поисковый запрос.")+'</div>';
    if(shouldAnimate)animateCatalogEntrance=false;
    const count=document.getElementById("results-count");
    if(count)count.textContent=tr("Найдено товаров:")+" "+rows.length;
    const activeCount=(selectedSection?1:0)+(selectedCategory!=="Все"?1:0)+(selectedPlatform?1:0)+(selectedService?1:0)+(selectedProgram?1:0)+(min>0?1:0)+(Number.isFinite(max)?1:0)+(discounted?1:0)+(q?1:0),
    activeNode=document.getElementById("active-filter-count");
    if(activeNode)activeNode.textContent=activeCount?tr("Активных фильтров:")+" "+activeCount:tr("Все товары");
    renderFilters();
    bindProductButtons(host);
  }
  sectionOptions?.addEventListener("click",e=>
  {
    const b=e.target.closest("[data-section]");if(b)
    {
      selectedSection=b.dataset.section||"";selectedService="";selectedProgram="";selectedPlatform="";selectedCategory="Все";draw()
    }
  }
  );
  categoryOptions?.addEventListener("click",e=>
  {
    const b=e.target.closest("[data-category]");if(b)
    {
      selectedCategory=b.dataset.category||"Все";draw()
    }
  }
  );
  platformOptions?.addEventListener("click",e=>
  {
    const b=e.target.closest("[data-platform]");if(b)
    {
      selectedPlatform=b.dataset.platform||"";draw()
    }
  }
  );
  serviceOptions?.addEventListener("click",e=>
  {
    const b=e.target.closest("[data-service]");if(b)
    {
      selectedService=b.dataset.service||"";draw()
    }
  }
  );
  programOptions?.addEventListener("click",e=>
  {
    const b=e.target.closest("[data-program]");if(b)
    {
      selectedProgram=b.dataset.program||"";draw()
    }
  }
  );
  search?.addEventListener("input",draw);
  sort?.addEventListener("change",draw);
  minPrice?.addEventListener("input",draw);
  maxPrice?.addEventListener("input",draw);
  saleOnly?.addEventListener("change",draw);
  document.getElementById("reset-filters")?.addEventListener("click",()=>
  {
    selectedSection="";selectedCategory="Все";selectedPlatform="";selectedService="";selectedProgram="";if(search)search.value="";if(sort)sort.value="popular";if(minPrice)minPrice.value="";if(maxPrice)maxPrice.value="";if(saleOnly)saleOnly.checked=false;draw()
  }
  );
  draw();
}
function renderProduct()
{
  const host=document.getElementById("product-detail");
  if(!host)return;
  const id=Number(new URLSearchParams(location.search).get("id"))||1,
  p=PRODUCTS.find(x=>x.id===id)||PRODUCTS[0],
  fav=getFavorites().includes(p.id),
  productPlatforms=p.platforms||[],
  requestedPlatform=new URLSearchParams(location.search).get("platform")||"",
  selectedPlatform=productPlatforms.includes(requestedPlatform)?requestedPlatform:(productPlatforms[0]||"");
  document.title=p.name+" — LootHub";
  const platformMarkup=productPlatforms.length?'<div class="detail-platform-select"><label for="product-platform">'+tr("Платформа покупки")+'</label><select id="product-platform" aria-label="'+tr("Выбрать платформу")+'">'+productPlatforms.map(platform=>'<option value="'+platform+'" '+(platform===selectedPlatform?"selected":"")+'>'+platform+'</option>').join("")+'</select><small>'+tr("Выбери платформу для этого товара.")+'</small></div>':'';
  host.innerHTML='<div class="crumb">'+tr("ГЛАВНАЯ")+' <span>/</span> <a href="catalog.html">'+tr("КАТАЛОГ")+'</a> <span>/</span> '+tr(p.category).toUpperCase()+'</div><div class="detail-layout"><div><section class="detail-main"><div class="detail-image"><img src="'+p.image+'" alt="'+p.alt+'"></div><div class="detail-title-area"><span class="product-kind">'+tr(p.kind)+'</span><h1>'+p.name+'</h1><div class="seller-line">'+tr("Продавец:")+' '+p.seller+'</div><p>'+p.description+'</p></div></section><section class="detail-description"><h2>'+tr("Описание товара")+'</h2><p>'+p.description+'</p><p>'+tr("Перед покупкой цифрового товара проверьте регион, платформу, срок действия и способ получения.")+'</p></section></div><aside class="detail-buybox"><div class="detail-price">'+money(p.price)+(p.oldPrice?'<span class="detail-old-price">'+money(p.oldPrice)+'</span>':'')+'</div><button type="button" class="favorite-button detail-favorite '+(fav?"active":"")+'" data-favorite="'+p.id+'" aria-label="Добавить в избранное" aria-pressed="'+fav+'">'+favoriteHeartMarkup(fav)+'</button>'+platformMarkup+'<button class="button button-green" data-add="'+p.id+'">'+tr("Добавить в корзину")+'</button><div class="detail-seller"><div class="seller-name">'+p.seller+'</div><div class="seller-info">'+tr("Демонстрационная площадка")+'</div></div><ul class="trust-list"><li>'+tr("Описание и условия предложения")+'</li><li>'+tr("Понятная стоимость товара")+'</li><li>'+tr("Информация о продавце")+'</li></ul></aside></div>';
  bindProductButtons(host)
}
function renderFavorites()
{
  const host=document.getElementById("favorites-products");
  if(!host)return;
  if(!isAuthenticated())
  {
    host.innerHTML='<div class="favorites-auth-gate"><div class="gate-icon">♡</div><h2>'+tr("Избранное доступно после входа")+'</h2><p>'+tr("Войди в аккаунт, чтобы сохранять товары и возвращаться к ним позже.")+'</p><a class="button button-green" href="login.html?next=favorites.html">'+tr("Войти в аккаунт")+'</a></div>';
    return
  }
  const ids=getFavorites(),
  items=PRODUCTS.filter(p=>ids.includes(p.id));
  if(!items.length)
  {
    host.innerHTML='<div class="empty-state"><h3>'+tr("В избранном пока нет товаров.")+'</h3><p>'+tr("Сохраняй понравившиеся товары, нажимая на сердечко в карточке.")+'</p><a class="button button-green" href="catalog.html">'+tr("Перейти в каталог")+'</a></div>';
    return
  }
  host.innerHTML=items.map(productCard).join("");
  bindProductButtons(host)
}
function renderProfile()
{
  const host=document.getElementById("profile-content");
  if(!host)return;
  if(!isAuthenticated())
  {
    host.innerHTML='<section class="orders-empty"><div class="orders-empty-icon">'+uiIcon("user")+'</div><h2>'+tr("Войдите в профиль")+'</h2><p>'+tr("Войдите, чтобы просматривать данные аккаунта и историю заказов.")+'</p><a class="button button-green" href="login.html?next=profile.html">'+tr("Войти в аккаунт")+'</a></section>';
    return;
  }
  const user=getCurrentUser(),
  nickname=escapeHtml(user.username||user.nickname||(user.email||"").split("@")[0]||"Пользователь"),
  email=escapeHtml(user.email||"");
  host.innerHTML='<section class="profile-summary" id="profile-info"><div class="profile-avatar">'+uiIcon("user")+'</div><div class="profile-identity"><span class="profile-eyebrow">LOOTHUB ACCOUNT</span><h2>'+nickname+'</h2><p>'+email+'</p></div><a class="profile-jump" href="#profile-orders">'+uiIcon("orders")+'<span>'+tr("Мои заказы")+'</span></a></section><nav class="profile-tabs"><a class="active" href="#profile-info">'+uiIcon("user")+'<span>'+tr("Профиль")+'</span></a><a href="#profile-orders">'+uiIcon("orders")+'<span>'+tr("Мои заказы")+'</span></a></nav><section class="profile-details"><div class="profile-section-title"><div><span class="profile-eyebrow">ACCOUNT DETAILS</span><h2>'+tr("Данные профиля")+'</h2></div></div><div class="profile-detail-row"><span>'+tr("Имя пользователя")+'</span><b>'+nickname+'</b></div><div class="profile-detail-row"><span>'+tr("Электронная почта")+'</span><b>'+email+'</b></div><p class="profile-demo-note">'+tr("Профиль работает в демонстрационном режиме. Данные входа хранятся в этом браузере.")+'</p></section><section class="profile-orders" id="profile-orders"><div class="profile-section-title"><div><span class="profile-eyebrow">PURCHASES</span><h2>'+tr("История заказов")+'</h2><p>'+tr("Здесь будут отображаться твои покупки и статусы заказов.")+'</p></div></div><div class="orders-empty"><div class="orders-empty-icon">'+uiIcon("orders")+'</div><h2>'+tr("Пока нет заказов")+'</h2><p>'+tr("Когда появятся заказы, они будут отображаться здесь.")+'</p><p class="orders-demo-note">'+tr("Оформление и сохранение заказов в демоверсии пока не подключено.")+'</p><a class="button button-green" href="catalog.html">'+tr("Перейти в каталог")+'</a></div></section>';
}
function renderCart()
{
  const host=document.getElementById("cart-content");
  if(!host)return;
  const cart=readStore(CART_KEY).filter(line=>PRODUCTS.some(p=>p.id===line.id));
  if(!cart.length)
  {
    host.innerHTML='<div class="empty-state">'+tr("В корзине пока нет товаров.")+'<br><br><a class="button button-green" href="catalog.html">'+tr("Перейти в каталог")+'</a></div>';
    return
  }
  const total=cart.reduce((sum,line)=>sum+PRODUCTS.find(p=>p.id===line.id).price*line.qty,0);
  host.innerHTML='<div class="cart-layout"><section class="cart-list">'+cart.map((line,index)=>
  {
    const p=PRODUCTS.find(x=>x.id===line.id);return '<article class="cart-row"><img class="cart-thumb" src="'+p.image+'" alt="'+p.alt+'"><div class="cart-row-main"><h3>'+p.name+'</h3><p>'+tr(p.category)+' · '+p.seller+'</p>'+(line.platform?'<p class="cart-platform">'+tr("Платформа:")+' <b>'+line.platform+'</b></p>':'')+'<div class="quantity"><button data-line-qty="'+index+'" data-delta="-1">−</button><span>'+line.qty+'</span><button data-line-qty="'+index+'" data-delta="1">＋</button></div></div><b class="cart-line-price">'+money(p.price*line.qty)+'</b><button class="remove-button" data-line-remove="'+index+'">'+tr("Удалить")+'</button></article>'
  }
  ).join("")+'</section><aside class="cart-summary"><h3>'+tr("Ваш заказ")+'</h3><div class="summary-line"><span>'+tr("Товаров")+'</span><b>'+cart.reduce((s,x)=>s+x.qty,0)+'</b></div><div class="summary-line"><span>'+tr("Сумма")+'</span><b>'+money(total)+'</b></div><div class="summary-line summary-total"><span>'+tr("Итого")+'</span><b>'+money(total)+'</b></div><button class="button button-green" id="demo-checkout">'+tr("Перейти к оплате")+'</button><p class="form-note">'+tr("Демонстрационный режим: оплата и выдача цифровых товаров не подключены.")+'</p></aside></div>';
  host.querySelectorAll("[data-line-qty]").forEach(btn=>btn.addEventListener("click",()=>
  {
    const i=Number(btn.dataset.lineQty),delta=Number(btn.dataset.delta),items=readStore(CART_KEY);if(items[i])items[i].qty+=delta;saveCart(items.filter(x=>x.qty>0));renderCart()
  }
  ));
  host.querySelectorAll("[data-line-remove]").forEach(btn=>btn.addEventListener("click",()=>
  {
    const i=Number(btn.dataset.lineRemove),items=readStore(CART_KEY);items.splice(i,1);saveCart(items);renderCart()
  }
  ));
  document.getElementById("demo-checkout").addEventListener("click",()=>toast("Оплата в демонстрационной версии не подключена"))
}
function applyTranslations()
{
  const lang=localStorage.getItem(LANG_KEY)||"ru";
  document.documentElement.lang=lang;
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const nodes=[];
  while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(node=>
  {
    if(!ORIGINAL_TEXT_NODES.has(node))ORIGINAL_TEXT_NODES.set(node,node.nodeValue);const original=ORIGINAL_TEXT_NODES.get(node),trimmed=original.trim(),translated=lang==="en"?(I18N.en[trimmed]||trimmed):trimmed;node.nodeValue=original.replace(trimmed,translated)
  }
  );
  document.querySelectorAll("[placeholder],[aria-label],[title]").forEach(node=>
  {
    let base=ORIGINAL_ATTRIBUTES.get(node);if(!base)
    {
      base=
      {
      }
      ;["placeholder","aria-label","title"].forEach(attr=>
      {
        if(node.hasAttribute(attr))base[attr]=node.getAttribute(attr)
      }
      );ORIGINAL_ATTRIBUTES.set(node,base)
    }
    ["placeholder","aria-label","title"].forEach(attr=>
    {
      if(base[attr])node.setAttribute(attr,lang==="en"?(I18N.en[base[attr]]||base[attr]):base[attr])
    }
    )
  }
  );
  const titles=
  {
    "Каталог цифровых товаров — LootHub":"Digital products catalogue — LootHub",
    "Товар — LootHub":"Product — LootHub",
    "Корзина — LootHub":"Cart — LootHub",
    "Избранное — LootHub":"Favourites — LootHub"
  }
  ;
  const originalTitle=document.documentElement.dataset.originalTitle||document.title;
  document.documentElement.dataset.originalTitle=originalTitle;
  document.title=lang==="en"?(titles[originalTitle]||originalTitle):originalTitle
}
function refreshView()
{
  renderHeader();
  renderFooter();
  renderFeatured();
  renderCatalog();
  renderProduct();
  renderFavorites();
  renderProfile();
  renderCart();
  applyTranslations()
}
function bindForms()
{
  const login=document.getElementById("login-form");
  login?.addEventListener("submit",e=>
  {
    e.preventDefault();if(!login.reportValidity())return;const email=String(new FormData(login).get("email")||"").trim().toLowerCase();if(!email)return;const username=(email.split("@")[0]||"user").replace(/[^a-z0-9._-]/gi,"").slice(0,20)||"user";localStorage.setItem(AUTH_KEY,JSON.stringify(
    {
      email,username,loggedAt:Date.now()
    }
    ));const requested=new URLSearchParams(location.search).get("next")||"favorites.html";const safe=/^(?:index|catalog|product|favorites|cart|orders|profile)\.html(?:\?.*)?$/.test(requested)||requested==="/";location.href=safe?requested:"favorites.html"
  }
  );
  const contact=document.getElementById("contact-form");
  contact?.addEventListener("submit",e=>
  {
    e.preventDefault();toast("Форма демонстрационная: сообщение не отправлено на сервер");contact.reset()
  }
  )
}
document.addEventListener("DOMContentLoaded",()=>
{
  refreshView();bindForms()
}
);
