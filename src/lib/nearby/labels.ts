import type { AppLocale } from '@/config';
import type { Place, VisitType } from './index';

const sections = {
  pl: ['Okolice Pola Mokotowskiego', 'Zobacz przewodniki po okolicy', 'Parki, zabytki i muzea Warszawy na osobne spacery z Pola Mokotowskiego.', 'O miejscu', 'Zarządca', 'Informacje praktyczne', 'Lokalizacja', 'Planowany czas wizyty', 'Godziny i wstęp', 'Dojazd', 'Zaplanuj zwiedzanie', 'Trasa i zdjęcia', 'Opinie odwiedzających', 'Otwórz mapę i opinie', 'Sprawdź informacje u źródła', 'Pytania przed wizytą', 'Inne miejsca w dzielnicy', 'min', 'Gdzie zacząć spacer?', 'Ile czasu przeznaczyć?', 'Jak sprawdzić godziny i koszt?', 'Jak zaplanować dojazd komunikacją?', 'Gdzie przeczytać opinie i zobaczyć zdjęcia?', 'Sprawdź trasę w Warszawskim Transporcie Publicznym', 'Źródło zdjęcia', 'Planowanie pobytu', 'Na kilka dni wybierz nocleg blisko metra. Grupuj cele w tej samej dzielnicy, żeby ograniczyć przesiadki.', 'Warszawa'],
  en: ['Around Pole Mokotowskie', 'Explore the nearby guides', 'Warsaw parks, landmarks and museums for separate outings from Pole Mokotowskie.', 'About this place', 'Managed by', 'Visitor information', 'Location', 'Suggested visit length', 'Opening hours and admission', 'Getting there', 'Plan your visit', 'Walking route and photos', 'Visitor reviews', 'Open map and reviews', 'Check the visitor information', 'Questions before you go', 'More places in this district', 'min', 'Where should I start?', 'How long should I allow?', 'Where can I check opening hours and costs?', 'How do I plan a public transport trip?', 'Where can I read reviews and see photos?', 'Plan a trip with Warsaw Public Transport', 'Photo source', 'Where to stay', 'For a multi-day trip, stay near a metro station. Group stops in the same district to cut down on transfers.', 'Warsaw'],
  zh: ['莫科托夫斯基原野周边景点', '查看周边游览指南', '从莫科托夫斯基原野出发，探索适合分开安排的华沙公园、地标和博物馆。', '关于景点', '管理方', '基本信息', '位置', '建议停留', '开放时间与门票', '交通方式', '游览建议', '步行路线与拍照', '游客评价', '打开地图与评价', '查看参观信息', '常见问题', '本区其他景点', '分钟', '从哪里开始游览？', '要留多少时间？', '在哪里查看开放时间与费用？', '怎样规划公共交通？', '在哪里看评价与照片？', '使用华沙公共交通规划路线', '照片来源', '住宿建议', '安排多日游览时，可以住在地铁站附近。把同一区内的景点排在一起，减少换乘。', '华沙'],
  ru: ['Достопримечательности рядом с Полем Мокотовским', 'Открыть путеводитель по окрестностям', 'Парки, памятники и музеи Варшавы для отдельных прогулок от Поля Мокотовского.', 'О месте', 'Управляющая организация', 'Сведения для посетителей', 'Адрес', 'Рекомендуемое время визита', 'Часы работы и вход', 'Как добраться', 'Советы для визита', 'Маршрут и фотографии', 'Отзывы посетителей', 'Открыть карту и отзывы', 'Уточнить условия посещения', 'Вопросы перед визитом', 'Другие места в районе', 'мин', 'Где начать прогулку?', 'Сколько времени отвести?', 'Где посмотреть часы работы и цены?', 'Как спланировать поездку на транспорте?', 'Где почитать отзывы и посмотреть фотографии?', 'Маршруты общественного транспорта Варшавы', 'Источник фотографии', 'Где остановиться', 'Для многодневной поездки удобно жить рядом с метро. Объединяйте места в одном районе, чтобы сократить число пересадок.', 'Варшава'],
  de: ['Ausflugsziele rund um Pole Mokotowskie', 'Ausflugsziele in der Umgebung ansehen', 'Warschauer Parks, Sehenswürdigkeiten und Museen für eigene Ausflüge ab Pole Mokotowskie.', 'Über diesen Ort', 'Verwaltung', 'Besucherinformationen', 'Lage', 'Empfohlene Aufenthaltsdauer', 'Öffnungszeiten und Eintritt', 'Anreise', 'Besuch planen', 'Spaziergang und Fotos', 'Besucherbewertungen', 'Karte und Bewertungen öffnen', 'Besucherinformationen prüfen', 'Fragen vor dem Besuch', 'Weitere Ziele im Stadtbezirk', 'Min.', 'Wo beginne ich den Rundgang?', 'Wie viel Zeit soll ich einplanen?', 'Wo finde ich Öffnungszeiten und Preise?', 'Wie plane ich die Fahrt mit öffentlichen Verkehrsmitteln?', 'Wo finde ich Bewertungen und Fotos?', 'Fahrt beim Warschauer Nahverkehr planen', 'Fotoquelle', 'Übernachten', 'Für mehrere Tage lohnt sich eine Unterkunft an der Metro. Ziele im selben Stadtbezirk lassen sich ohne viele Umstiege verbinden.', 'Warschau'],
} satisfies Record<AppLocale, string[]>;

export function nearbyLabels(locale: AppLocale) {
  const [directory, explore, summary, about, operator, basics, address, duration, entry, transit,
    visit, route, reviews, map, source, faq, related, minutes, whereQ, lengthQ, accessQ, transitQ,
    reviewsQ, tripPlanner, photo, stay, stayAdvice, city] = sections[locale];
  return { directory, explore, summary, about, operator, basics, address, duration, entry, transit,
    visit, route, reviews, map, source, faq, related, minutes, whereQ, lengthQ, accessQ, transitQ,
    reviewsQ, tripPlanner, photo, stay, stayAdvice, city };
}

const entryRules = {
  park: [
    'Spacer po ogólnodostępnej części parku jest bezpłatny. Przed wizytą sprawdź komunikaty i ewentualne godziny bram. Osobne obiekty mogą mieć własne zasady.',
    'The publicly accessible park grounds are free to visit. Check notices and any gate hours before setting out. Facilities within the park can have separate rules.',
    '公共公园区域免费游览。出发前查看公园公告及入口开放时间，园内单独运营的设施可能另有规定。',
    'Прогулка по общедоступной части парка бесплатна. Перед визитом проверьте объявления и часы работы ворот. У отдельных объектов могут быть свои правила.',
    'Die öffentlich zugänglichen Parkflächen sind kostenlos. Prüfe vor dem Besuch Hinweise und gegebenenfalls Torzeiten. Für einzelne Einrichtungen können eigene Regeln gelten.',
  ],
  ticket: [
    'Godziny, bilety i zasady rezerwacji sprawdź na stronie obiektu. Przed wyjazdem zobacz, czy w wybranym dniu działa interesująca Cię ekspozycja lub część obiektu.',
    'Check the venue for opening hours, tickets and reservation rules. Confirm the exhibition or part of the venue you want to see is available that day.',
    '在场馆网站查看开放时间、门票与预约规定。出发前确认当天是否开放你打算看的展览或区域。',
    'Проверьте часы работы, билеты и условия бронирования на сайте объекта. Уточните, открыта ли нужная выставка или часть здания в выбранный день.',
    'Prüfe Öffnungszeiten, Eintritt und Buchung beim Veranstaltungsort. Schau vorab nach, ob die gewünschte Ausstellung oder der betreffende Bereich geöffnet ist.',
  ],
  public: [
    'Przestrzeń publiczna jest dostępna bez biletu. Korzystaj z chodników i oznakowanych przejść.',
    'The public space is free to visit. Use the pavements and marked crossings.',
    '公共空间无需门票。请沿人行道行走，通过标记的过街通道。',
    'Общественное пространство доступно без билета. Пользуйтесь тротуарами и обозначенными переходами.',
    'Der öffentliche Raum ist kostenfrei zugänglich. Nutze Gehwege und markierte Übergänge.',
  ],
  exterior: [
    'Widok z publicznego chodnika jest dostępny bez biletu. Wejście na teren obiektu zależy od zasad gospodarza.',
    'It is free to view the exterior from the public pavement. Entry to the site depends on the operator’s visitor rules.',
    '可在公共人行道免费观看外观。进入场地须遵守管理方的参观规定。',
    'Осмотр с общественного тротуара бесплатный. Вход на территорию зависит от правил владельца.',
    'Die Außenansicht vom öffentlichen Gehweg ist kostenlos. Der Zutritt richtet sich nach den Besucherregeln des Betreibers.',
  ],
  market: [
    'Godziny stoisk i lokali mogą się różnić. Przed wizytą sprawdź informacje wybranego sprzedawcy. Za zakupy i posiłki płacisz oddzielnie.',
    'Stall and restaurant hours can vary. Check your chosen vendor before visiting. Purchases and meals are paid separately.',
    '摊位和餐厅的营业时间各有不同。出发前查看想去的店家，餐饮与购物按实际消费付费。',
    'Часы работы прилавков и кафе различаются. Уточните график выбранного продавца. Покупки и еда оплачиваются отдельно.',
    'Die Öffnungszeiten von Ständen und Lokalen können sich unterscheiden. Prüfe die Angaben des gewünschten Anbieters. Einkäufe und Mahlzeiten kosten separat.',
  ],
} satisfies Record<VisitType, string[]>;

const languageIndex: Record<AppLocale, number> = { pl: 0, en: 1, zh: 2, ru: 3, de: 4 };

export const visitAccess = (locale: AppLocale, kind: VisitType) =>
  entryRules[kind][languageIndex[locale]];

const parkFacts = {
  pl: ['Powierzchnia', 'Początki parku', 'Całodobowo', 'kwietnia–października', 'listopada–marca'],
  en: ['Area', 'Park origins', 'Open 24 hours', 'April–October', 'November–March'],
  zh: ['面积', '公园始建或开放年份', '全天开放', '4–10月', '11月–次年3月'],
  ru: ['Площадь', 'Основание парка', 'Круглосуточно', 'апрель–октябрь', 'ноябрь–март'],
  de: ['Fläche', 'Entstehung des Parks', 'Rund um die Uhr geöffnet', 'April–Oktober', 'November–März'],
} satisfies Record<AppLocale, string[]>;

export function placeFacts(locale: AppLocale, place: Place) {
  const [areaLabel, openedLabel, allDay, summer, winter] = parkFacts[locale];
  const area = place.ha === undefined ? undefined : `${new Intl.NumberFormat(locale).format(place.ha)} ha`;
  const hours = {
    '24h': allDay,
    dreszer: `${summer} 05:00–24:00 · ${winter} 06:00–22:00`,
    ujazdowski: `${summer} 06:00–24:00 · ${winter} 06:00–22:00`,
  };
  return { areaLabel, openedLabel, area, hours: place.hours ? hours[place.hours] : undefined };
}
