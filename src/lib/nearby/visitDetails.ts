import type { AppLocale } from '@/config';
import type { Place } from './index';
import { editorial } from './editorial';

const labels = {
  pl: ['Historia, architektura i krajobraz', 'Godziny otwarcia', 'Bilety i opłaty', 'Kolejność zwiedzania', 'Punkty fotograficzne', 'Dojście od przystanku', 'Przystanek lub stacja', 'Aktualne godziny i wyjątki', 'Kasa i cennik', 'Czy potrzebuję biletu lub rezerwacji?', 'Co warto obejrzeć przy krótkiej wizycie?', 'Skąd najlepiej zrobić zdjęcie?', 'Jak wrócić do komunikacji?', 'Wróć do przystanku wskazanego w sekcji dojazdu. Sprawdź kierunek oraz peron w planerze WTP.', 'Stan danych', 'Normalny', 'Ulgowy', 'Wstęp bezpłatny', 'Codziennie', 'Pon.', 'Wt.', 'Śr.', 'Czw.', 'Pt.', 'Sob.', 'Niedz.', 'Zamknięte', 'Komunikat dla odwiedzających', 'Zdjęcia i opinie w Mapach Google'],
  en: ['History, architecture and landscape', 'Opening hours', 'Tickets and costs', 'Suggested visit order', 'Photo viewpoints', 'Walk from the stop', 'Stop or station', 'Current hours and exceptions', 'Tickets and prices', 'Do I need a ticket or a reservation?', 'What should I see on a short visit?', 'Where should I take photos?', 'How do I get back to public transport?', 'Return to the stop in the directions section. Check the direction and platform in the WTP journey planner.', 'Data checked', 'Adult', 'Reduced', 'Free admission', 'Daily', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Closed', 'Visitor notice', 'Photos and reviews on Google Maps'],
  zh: ['历史、建筑与景观', '开放时间', '门票与费用', '建议游览顺序', '拍照机位', '从车站步行前往', '交通站点', '查看最新时间与例外安排', '购票与价目表', '需要买票或预约吗？', '时间有限先看哪里？', '从哪里拍照比较好？', '参观后怎么返回公共交通？', '步行返回交通一栏所列车站，在华沙公共交通行程规划中核对返程方向和站台。', '资料核对日期', '成人票', '优惠票', '免费入场', '每日', '周一', '周二', '周三', '周四', '周五', '周六', '周日', '闭馆', '参观公告', '在 Google 地图查看照片与评价'],
  ru: ['История, архитектура и ландшафт', 'Часы работы', 'Билеты и расходы', 'Порядок осмотра', 'Точки для съёмки', 'Пешком от остановки', 'Остановка или станция', 'Актуальное расписание и исключения', 'Билеты и цены', 'Нужен ли билет или бронь?', 'Что посмотреть при коротком визите?', 'Откуда лучше фотографировать?', 'Как вернуться к общественному транспорту?', 'Вернитесь к остановке из раздела о проезде. Уточните направление и платформу в планировщике WTP.', 'Дата проверки', 'Взрослый', 'Льготный', 'Вход бесплатный', 'Ежедневно', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс', 'Закрыто', 'Объявление для посетителей', 'Фото и отзывы в Google Картах'],
  de: ['Geschichte, Architektur und Landschaft', 'Öffnungszeiten', 'Eintritt und Kosten', 'Empfohlener Ablauf', 'Fotostandpunkte', 'Fußweg ab der Haltestelle', 'Haltestelle oder Bahnhof', 'Aktuelle Zeiten und Ausnahmen', 'Tickets und Preise', 'Brauche ich ein Ticket oder eine Reservierung?', 'Was lohnt sich bei wenig Zeit?', 'Von wo kann ich fotografieren?', 'Wie komme ich zum Nahverkehr zurück?', 'Geh zur Haltestelle in der Anreisebeschreibung zurück. Prüfe Fahrtrichtung und Bahnsteig in der WTP-Fahrplanauskunft.', 'Daten geprüft', 'Regulär', 'Ermäßigt', 'Freier Eintritt', 'Täglich', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So', 'Geschlossen', 'Besucherhinweis', 'Fotos und Bewertungen auf Google Maps'],
} satisfies Record<AppLocale, string[]>;

export type VisitDetail = {
  stop: string;
  text: Record<AppLocale, { history: string; photo: string }>;
  hoursUrl?: string;
  ticketsUrl?: string;
  schedule?: [string, string][];
  adult?: number;
  outdoorFree?: boolean;
  ticketFree?: boolean;
  reduced?: number;
  operator?: { name: string; url: string };
  notice?: 'chopin' | 'botanic' | 'filters';
  rating?: { value: number; total: number; date: string; provider: string; url: string };
};

export const visitDetail = (place: Place) => editorial[place.slug];

export function detailLabels(locale: AppLocale) {
  const [history, hours, tickets, route, photo, walk, stop, hoursLink, ticketsLink,
    ticketQ, shortQ, photoQ, returnQ, returnA, checked, adult, reduced, free, daily,
    mon, tue, wed, thu, fri, sat, sun, closed, notice, mapReviews] = labels[locale];

  return { history, hours, tickets, route, photo, walk, stop, hoursLink, ticketsLink, ticketQ, shortQ,
    photoQ, returnQ, returnA, checked, adult, reduced, free, closed, notice, mapReviews,
    days: { daily, mon, tue, wed, thu, fri, sat, sun } };
}

export function visitSchedule(locale: AppLocale, detail: VisitDetail) {
  const { days, closed } = detailLabels(locale);
  return detail.schedule?.map(([day, time]) => {
    const name = day.replace(/daily|mon|tue|wed|thu|fri|sat|sun/g, (key) => days[key as keyof typeof days]);
    return `${name} · ${time === 'closed' ? closed : time}`;
  });
}

const notices = {
  chopin: {
    pl: 'Muzeum podaje, że pałac jest zamknięty z powodu remontu od 1 stycznia do 31 grudnia 2026 r. W tym czasie zaplanuj oglądanie budynku z ulicy. Przed późniejszą wizytą sprawdź termin ponownego otwarcia.',
    en: 'The museum lists Ostrogski Palace as closed for renovation from 1 January through 31 December 2026. View the building from the street during the closure and check the reopening date before planning an indoor visit.',
    zh: '馆方公告，奥斯特罗夫斯基宫自 2026 年 1 月 1 日至 12 月 31 日闭馆整修。期间可以从街上看建筑，计划入内参观前请查看重新开放日期。',
    ru: 'Музей сообщает о закрытии дворца на ремонт с 1 января по 31 декабря 2026 года. В этот период здание можно увидеть с улицы. Перед визитом внутрь проверьте дату открытия.',
    de: 'Laut Museum ist der Ostrogski-Palast vom 1. Januar bis 31. Dezember 2026 wegen Renovierung geschlossen. In dieser Zeit kannst du den Bau von der Straße sehen. Prüfe vor einem Innenbesuch den Wiedereröffnungstermin.',
  },
  botanic: {
    pl: 'Od 1 listopada 2026 r. do wiosny 2027 r. ogród i szklarnie są zamknięte w ciągu dnia. Wieczorna wystawa iluminacji ma osobne godziny i bilety.',
    en: 'From 1 November 2026 to spring 2027, the garden and greenhouses are closed for daytime visits. The evening light exhibition has separate hours and tickets.',
    zh: '2026 年 11 月 1 日至 2027 年春季，植物园和温室暂停日间参观。晚间灯展另有开放时间和门票。',
    ru: 'С 1 ноября 2026 года до весны 2027 года сад и оранжереи закрыты днём. У вечерней выставки иллюминаций свои часы и билеты.',
    de: 'Vom 1. November 2026 bis Frühjahr 2027 sind Garten und Gewächshäuser tagsüber geschlossen. Für die abendliche Lichtausstellung gelten eigene Zeiten und Tickets.',
  },
  filters: {
    pl: 'Stacja jest czynnym obiektem. MPWiK publikuje terminy okazjonalnych wizyt oraz komunikaty o ich zawieszeniu. Bez ogłoszonego terminu obejrzyj zabudowania z publicznego chodnika.',
    en: 'This is an active site. MPWiK posts occasional tour dates and suspension notices. Without a published tour, view the buildings from the public pavement.',
    zh: '滤水厂仍在运行。供水公司会公布开放日和暂停参观通知。没有公布开放场次时，可从公共人行道看建筑。',
    ru: 'Станция действует. MPWiK публикует даты отдельных экскурсий и уведомления об их отмене. Если визит не объявлен, осмотрите здания с общественного тротуара.',
    de: 'Die Anlage ist in Betrieb. MPWiK veröffentlicht einzelne Führungstermine und Hinweise zu Aussetzungen. Ohne angekündigten Termin ist der Bau vom öffentlichen Gehweg aus zu sehen.',
  },
} satisfies Record<NonNullable<VisitDetail['notice']>, Record<AppLocale, string>>;

export const visitNotice = (locale: AppLocale, detail: VisitDetail) =>
  detail.notice ? notices[detail.notice][locale] : undefined;
