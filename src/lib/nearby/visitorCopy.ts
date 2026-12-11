import type { AppLocale } from '@/config';
import type { VisitType } from './index';
import focusCopy from './focus.json';

const focus: Record<string, Record<AppLocale, string>> = focusCopy;

export const visitFocus = (slug: string, locale: AppLocale) => focus[slug][locale];

const headings = {
  pl: ['Co zobaczyć', 'Przed wizytą', 'Rodzaj miejsca', 'Dojście i mapa', 'Czy to dobry plan na deszcz?', 'Na co uważać podczas wizyty?', 'Szybki plan wizyty'],
  en: ['What to look for', 'Before you visit', 'Site type', 'Directions and map', 'Does the visit work in wet weather?', 'What should I watch for on site?', 'Plan a short visit'],
  zh: ['景点特色', '游览须知', '景点类型', '交通指南与地图', '下雨天怎么安排？', '参观时要注意什么？', '游览建议'],
  ru: ['Что посмотреть', 'Перед посещением', 'Тип места', 'Как добраться и карта', 'Как спланировать визит в дождь?', 'На что обратить внимание на месте?', 'Как спланировать короткий визит'],
  de: ['Besondere Merkmale', 'Hinweise für den Besuch', 'Art des Ziels', 'Anfahrt und Karte', 'Wie plane ich den Besuch bei Regen?', 'Worauf sollte ich vor Ort achten?', 'Tipps für einen kurzen Besuch'],
} satisfies Record<AppLocale, string[]>;

const byType = {
  park: {
    pl: ['Park lub ogród', 'Na mokrych ścieżkach zaplanuj krótszy spacer.', 'Po deszczu wybieraj alejki z dala od śliskiego brzegu i stromych skrótów.'],
    en: ['Park or garden', 'Choose a shorter walk when the paths are wet.', 'After rain, use paths away from slippery banks and steep shortcuts.'],
    zh: ['公园或花园', '步道湿滑时，缩短散步路线。', '雨后走平缓步道，避开湿滑岸边和陡坡捷径。'],
    ru: ['Парк или сад', 'На мокрых дорожках лучше выбрать короткий маршрут.', 'После дождя держитесь подальше от скользких берегов и крутых троп.'],
    de: ['Park oder Garten', 'Bei nassen Wegen bietet sich eine kürzere Runde an.', 'Bleib nach Regen auf Wegen abseits rutschiger Ufer und steiler Abkürzungen.'],
  },
  ticket: {
    pl: ['Obiekt z zasadami wstępu', 'W deszczu wybierz otwartą ekspozycję pod dachem i sprawdź, które części wizyty odbywają się na zewnątrz.', 'Sprawdź ostatnią godzinę wejścia przed wyborem biletu i zostaw czas na dojście od przystanku.'],
    en: ['Venue with admission rules', 'In rain, choose an open indoor exhibition and check which parts of the visit are outdoors.', 'Check the last admission time before booking, and allow time to walk from the stop.'],
    zh: ['设参观时段或入场规定的场馆', '下雨时优先安排当天开放的室内展览，先查清路线里哪些部分在户外。', '买票前查最后入场时间，并给车站到入口的步行留出时间。'],
    ru: ['Объект с правилами входа', 'В дождь выберите открытую выставку под крышей и уточните, какие части маршрута проходят на улице.', 'Перед покупкой билета узнайте время последнего входа и оставьте время на дорогу от остановки.'],
    de: ['Einrichtung mit Einlassregeln', 'Wähle bei Regen eine geöffnete Ausstellung im Gebäude und prüfe, welche Teile draußen liegen.', 'Prüfe vor dem Ticketkauf den letzten Einlass. Rechne den Fußweg von der Haltestelle ein.'],
  },
  public: {
    pl: ['Plac publiczny', 'W deszczu skróć postój i obejrzyj architekturę z chodnika.', 'Korzystaj z oznakowanych przejść i nie zatrzymuj się na torowisku.'],
    en: ['Public square', 'In rain, keep the stop short and view the architecture from the pavement.', 'Use marked crossings and keep clear of tram tracks.'],
    zh: ['公共广场', '下雨时缩短停留时间，从人行道观察建筑。', '通过有标记的过街通道，停下拍照时避开电车轨道。'],
    ru: ['Общественная площадь', 'В дождь сократите остановку и осмотрите архитектуру с тротуара.', 'Пользуйтесь обозначенными переходами и держитесь в стороне от трамвайных путей.'],
    de: ['Öffentlicher Platz', 'Halte dich bei Regen kürzer auf und betrachte die Architektur vom Gehweg.', 'Nutze markierte Übergänge und halte Abstand zu Straßenbahngleisen.'],
  },
  exterior: {
    pl: ['Obiekt oglądany z ulicy', 'W deszczu zaplanuj krótki postój przy ulicy zamiast dłuższego spaceru.', 'Do czasu ogłoszonej wizyty pozostań na publicznym chodniku.'],
    en: ['Site viewed from the street', 'In rain, make this a short street stop.', 'Stay on the public pavement unless you are attending an announced visit.'],
    zh: ['可从街上观看的场地', '下雨时把这里安排为短暂停留。', '平日请在公共人行道观看，入内参观按管理方公告安排。'],
    ru: ['Объект для осмотра с улицы', 'В дождь запланируйте короткую остановку на улице.', 'Оставайтесь на общем тротуаре. Вход на территорию возможен в рамках объявленного посещения.'],
    de: ['Von der Straße sichtbare Anlage', 'Plane bei Regen nur einen kurzen Halt an der Straße.', 'Bleib auf dem öffentlichen Gehweg, außer bei einem angekündigten Besuch.'],
  },
  market: {
    pl: ['Hala targowa', 'Hala pozwala zrobić przerwę pod dachem. Wybrany lokal sprawdź przed wyjazdem.', 'Zostaw przejście wolne, gdy zatrzymujesz się przy menu lub robisz zdjęcia.'],
    en: ['Market hall', 'The hall makes a covered stop. Check the hours of your chosen counter before going.', 'Keep the aisle clear when reading menus or taking photos.'],
    zh: ['市场大厅', '下雨时可到有顶大厅歇脚，出发前查想去的店是否营业。', '看菜单或拍照时靠边站，给通道留出空间。'],
    ru: ['Крытый рынок', 'В дождь удобно зайти под крышу. Перед поездкой уточните часы нужного заведения.', 'Когда читаете меню или фотографируете, оставляйте проход свободным.'],
    de: ['Markthalle', 'Die Halle eignet sich als überdachter Halt. Prüfe vorher die Zeiten des gewünschten Lokals.', 'Halte den Gang frei, wenn du Speisekarten liest oder fotografierst.'],
  },
} satisfies Record<VisitType, Record<AppLocale, string[]>>;

export function visitorCopy(locale: AppLocale, kind: VisitType) {
  const [features, rules, category, map, rainQ, careQ, tips] = headings[locale];
  const [type, rain, care] = byType[kind][locale];
  return { features, rules, category, map, rainQ, careQ, tips, type, rain, care };
}
