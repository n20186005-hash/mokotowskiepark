import type { AppLocale } from '@/config';
import type { Place } from './index';
import type { VisitDetail } from './visitDetails';

const words = {
  pl: {
    about: (name: string) => `O miejscu: ${name}`,
    park: 'Za utrzymanie alejek i zieleni odpowiada',
    site: 'Za obiekt i organizację zwiedzania odpowiada',
    narutowicza: 'Za prace na jezdniach wokół placu odpowiada',
    konstytucji: 'Renowację zabytkowych kandelabrów prowadzi',
    zbawiciela: 'Zmiany organizacji ruchu na placu ogłasza',
    map: (name: string) => `${name} w Mapach Google`,
    transit: (name: string) => `Dojazd do: ${name}`,
  },
  en: {
    about: (name: string) => `About ${name}`,
    park: 'Paths and planting are maintained by',
    site: 'The site and its visitor arrangements are overseen by',
    narutowicza: 'Road works around the square are handled by',
    konstytucji: 'The historic candelabra are being restored by',
    zbawiciela: 'Changes to traffic arrangements on this public square are announced by',
    map: (name: string) => `Find ${name} on Google Maps`,
    transit: (name: string) => `Transit to ${name}`,
  },
  zh: {
    about: (name: string) => `关于${name}`,
    park: '园内步道和绿地由以下机构养护',
    site: '场地管理和参观安排由以下机构负责',
    narutowicza: '广场周边车行道的道路工程由以下机构负责',
    konstytucji: '广场历史灯柱的修复工程由以下机构负责',
    zbawiciela: '广场公共道路的交通调整由以下机构发布',
    map: (name: string) => `在 Google 地图查看${name}`,
    transit: (name: string) => `乘公共交通前往${name}`,
  },
  ru: {
    about: (name: string) => `О месте: ${name}`,
    park: 'За уход за дорожками и зеленью отвечает',
    site: 'За площадку и организацию посещений отвечает',
    narutowicza: 'За дорожные работы вокруг площади отвечает',
    konstytucji: 'Реставрацию исторических фонарей ведёт',
    zbawiciela: 'Об изменениях движения на этой общественной площади сообщает',
    map: (name: string) => `${name} в Google Картах`,
    transit: (name: string) => `Общественный транспорт: ${name}`,
  },
  de: {
    about: (name: string) => `Über diesen Ort: ${name}`,
    park: 'Wege und Grünflächen werden gepflegt von',
    site: 'Für die Anlage und Besuchsorganisation ist zuständig',
    narutowicza: 'Für Straßenarbeiten rund um den Platz ist zuständig',
    konstytucji: 'Die historischen Kandelaber werden restauriert von',
    zbawiciela: 'Änderungen der Verkehrsführung auf dem öffentlichen Platz veröffentlicht',
    map: (name: string) => `${name} auf Google Maps`,
    transit: (name: string) => `Anfahrt mit dem Nahverkehr: ${name}`,
  },
} satisfies Record<AppLocale, Record<string, string | ((name: string) => string)>>;

const squareSources = {
  'plac-narutowicza': {
    scope: 'narutowicza',
    name: 'Zarząd Dróg Miejskich w Warszawie',
    url: 'https://zdm.waw.pl/aktualnosci/asfaltowanie-na-placu-narutowicza/',
  },
  'plac-konstytucji': {
    scope: 'konstytucji',
    name: 'Zarząd Dróg Miejskich w Warszawie',
    url: 'https://zdm.waw.pl/aktualnosci/zdemontujemy-naprawimy-odwiesimy-kandelabry-z-placu-konstytucji-zostana-odnowione/',
  },
  'plac-zbawiciela': {
    scope: 'zbawiciela',
    name: 'Zarząd Dróg Miejskich w Warszawie',
    url: 'https://zdm.waw.pl/aktualnosci/plac-zbawiciela-w-letniej-odslonie/',
  },
} as const;

export function placeIntroLabels(locale: AppLocale) {
  return words[locale];
}

export function managementStatement(place: Place, detail: VisitDetail, locale: AppLocale) {
  const t = words[locale];
  const square = squareSources[place.slug as keyof typeof squareSources];
  if (square) return { reason: t[square.scope], name: square.name, url: square.url };

  const operator = detail.operator ?? { name: place.operator, url: place.source };
  return { ...operator, reason: place.kind === 'park' && place.slug !== 'lazienki-krolewskie' ? t.park : t.site };
}
