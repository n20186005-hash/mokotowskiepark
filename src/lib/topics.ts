import type { AppLocale } from '@/config';

export type TopicSlug = 'mapa' | 'dojazd' | 'parking' | 'atrakcje' | 'things-to-do';

export interface TopicSection {
  title: string;
  body: string;
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface TopicContent {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: TopicSection[];
  faq: TopicFaq[];
}

/**
 * Self-contained topic content (no i18n message files) so the strict 5-locale
 * parity check stays green. Each slug targets one language: the four Polish
 * slugs render only for `pl`, `things-to-do` only for `en`.
 */
export const TOPICS: Record<TopicSlug, TopicContent> = {
  mapa: {
    metaTitle: 'Mapa Pola Mokotowskiego – lokalizacja, wejścia i trasy',
    metaDescription:
      'Mapa Pola Mokotowskiego w Warszawie: dokładna lokalizacja, główne wejścia, ścieżki wokół stawu i trawników oraz plus code. Zaplanuj spacer przed wizytą.',
    h1: 'Mapa Pola Mokotowskiego',
    intro:
      'Pole Mokotowskie zajmuje ok. 73 hektary w południowej części centrum Warszawy, wzdłuż alei Niepodległości (kod 00-650), między dzielnicami Ochota i Mokotów. Park jest płaski i otwarty – jego układ łatwo przyswoić z jednego spojrzenia na mapę, a główne punkty orientacyjne (stacja metra, staw, Wielki Trawnik) pozwalają szybko zaplanować trasę spaceru.',
    sections: [
      {
        title: 'Lokalizacja i dojście',
        body: 'Park ciągnie się wzdłuż al. Niepodległości. Północna krawędź graniczy z Biblioteką Narodową, a wschodnia – z ul. Rakowiecką. Najwygodniejsze wejście jest tuż przy wyjściu ze stacji metra M1 Pole Mokotowskie.',
      },
      {
        title: 'Główne wejścia',
        body: 'Wejście główne znajduje się od strony al. Niepodległości, vis-à-vis stacji metra. Od północy dojdziesz od Biblioteki Narodowej, a od wschodu – od ul. Rakowieckiej. Wszystkie są otwarte i nie strzeżone.',
      },
      {
        title: 'Układ ścieżek',
        body: 'Utrwardzone aleje okrążają staw i Wielki Trawnik, łącząc się z warszawską siecią rowerową. Pętla wokół głównych trawników ma ok. 3 km, a teren jest w całości płaski i przyjazny wózkom oraz rowerom.',
      },
      {
        title: 'Współrzędne i Plus Code',
        body: 'Współrzędne parku to 52.2106° N, 21.0030° E. Plus Code: 6273+39 Warszawa. Oba zapisz w aplikacji mapowej, by trafić prosto do głównego wejścia przy al. Niepodległości.',
      },
    ],
    faq: [
      {
        q: 'Gdzie dokładnie znajduje się wejście na Pole Mokotowskie?',
        a: 'Główne wejście jest przy al. Niepodległości, tuż przy wyjściu ze stacji metra M1 Pole Mokotowskie. Park nie ma bram, więc wejść można z wielu stron przez całą dobę.',
      },
      {
        q: 'Jak duży jest Pole Mokotowskie na mapie?',
        a: 'Park zajmuje ok. 73 hektary – to jeden z największych otwartych terenów zielonych w centrum Warszawy. Pętla spacerowa wokół głównych trawników ma ok. 3 km.',
      },
      {
        q: 'Czy jest dostępna mapa ścieżek do pobrania?',
        a: 'Oficjalne mapy i aktualne zamknięcia alejek podaje portal zieleni m.st. Warszawy (zielona.um.warszawa.pl). Na terenie parku tablice informacyjne pokazują główne trasy.',
      },
      {
        q: 'Jakie są współrzędne GPS Pola Mokotowskiego?',
        a: '52.2106° N, 21.0030° E. Plus Code: 6273+39 Warszawa. Wystarczy wkleić współrzędne do map, by trafić do parku.',
      },
      {
        q: 'Czy park jest płaski i łatwy do spacerowania?',
        a: 'Tak. Teren jest niemal w całości płaski, z utwardzonymi alejami i trawnikami – idealny na spacery, bieganie, rowery oraz przejazdy z dziećmi w wózkach.',
      },
    ],
  },
  dojazd: {
    metaTitle: 'Dojazd na Pole Mokotowskie – metro, tramwaj, autobus i samochód',
    metaDescription:
      'Jak dojechać na Pole Mokotowskie w Warszawie: linia metra M1, tramwaje i autobusy wzdłuż al. Niepodległości, dojazd z lotniska i Dworca Centralnego oraz wskazówki dla kierowców.',
    h1: 'Dojazd na Pole Mokotowskie',
    intro:
      'Pole Mokotowskie leży w samym centrum Warszawy i ma świetne połączenie z komunikacją miejską. Najwygodniej dotrzesz tu metrem M1 – stacja Pole Mokotowskie otwiera się prosto na teren parku. Poniżej zbieramy najczęstsze trasy z lotniska, dworca i ścisłego centrum.',
    sections: [
      {
        title: 'Metro M1',
        body: 'Stacja Pole Mokotowskie linii M1 sąsiaduje z parkiem. Wyjście prowadzi bezpośrednio na al. Niepodległości i główne wejście. To najszybsza opcja z większości części miasta.',
      },
      {
        title: 'Tramwaje i autobusy',
        body: 'Wzdłuż al. Niepodległości kursują tramwaje i autobusy ZTM. Bieżące numery linii i rozkłady sprawdzisz na wtp.waw.pl. Bilet dobowy ZTM obejmuje metro, tramwaje i autobusy.',
      },
      {
        title: 'Z lotniska Chopina',
        body: 'Z Lotniska Chopina jedź SKM lub autobusem lotniskowym do centrum (ok. 20 min), a następnie przesiądź się na metro M1 w kierunku południowym do stacji Pole Mokotowskie. Łącznie ok. 40 minut.',
      },
      {
        title: 'Z Dworca Centralnego',
        body: 'Z Warszawy Centralnej metrem M1 na południe do stacji Pole Mokotowskie – to zaledwie kilka przystanków, ok. 10–15 minut. Alternatywnie tramwaj wzdłuż al. Niepodległości.',
      },
      {
        title: 'Samochodem i rowerem',
        body: 'Miejsc parkingowych wokół parku jest mało i w dni robocze są płatne, dlatego wygodniejsza jest komunikacja miejska lub rower miejski. Trasy rowerowe łączą park z centrum.',
      },
    ],
    faq: [
      {
        q: 'Jak dojechać na Pole Mokotowskie metrem?',
        a: 'Weź linię M1 do stacji Pole Mokotowskie – wyjście otwiera się bezpośrednio przy parku od strony al. Niepodległości. To najszybszy i najtańszy sposób dojazdu.',
      },
      {
        q: 'Ile czasu zajmuje dojazd z lotniska Chopina?',
        a: 'Ok. 40 minut: SKM lub autobus na centrum, a następnie metro M1 do stacji Pole Mokotowskie. Z bagażem wygodniejsza może być taksówka lub ride-hailing.',
      },
      {
        q: 'Czy z Dworca Centralnego dojedziemy bez przesiadek?',
        a: 'Tak – metrem M1 na południe do stacji Pole Mokotowskie (kilka przystanków, ok. 10–15 minut). Można też dojechać tramwajem wzdłuż al. Niepodległości.',
      },
      {
        q: 'Gdzie zaparkować samochód przy Polu Mokotowskim?',
        a: 'Miejsca przy al. Niepodległości są ograniczone i w dni robocze płatne. Wygodniej zostawić auto na parkingu P+R i dojechać metrem, lub skorzystać z komunikacji miejskiej.',
      },
      {
        q: 'Czy można dojechać rowerem miejskim?',
        a: 'Tak. Przy głównych wejściach są stojaki, a utwardzone ścieżki parku łączą się z warszawską siecią rowerową Veturilo.',
      },
    ],
  },
  parking: {
    metaTitle: 'Parking przy Polu Mokotowskim – gdzie zaparkować i alternatywy',
    metaDescription:
      'Parking przy Polu Mokotowskim: uliczne miejsca płatne w dni robocze, parkingi P+R, ładowanie EV oraz dlaczego warto wybrać komunikację miejską.',
    h1: 'Parking przy Polu Mokotowskim',
    intro:
      'Pole Mokotowskie nie ma własnego dużego parkingu przy bramie – otacza je strefa płatnego parkowania. Jeśli planujesz przyjazd autem, warto poznać dostępne opcje i alternatywy, by uniknąć szukania wolnego miejsca w godzinach szczytu.',
    sections: [
      {
        title: 'Uliczne miejsca płatne',
        body: 'Wzdłuż al. Niepodległości i okolicznych ulic obowiązuje strefa płatnego parkowania (w dni robocze płatna, w weekendy zazwyczaj bezpłatna). Liczba miejsc jest ograniczona, a w szczycie szybko się zapełniają.',
      },
      {
        title: 'Parkingi P+R',
        body: 'Najwygodniejszą alternatywą są parkingi „Parkuj i Jedź” przy stacjach metra – zostawiasz auto i jedziesz M1 prosto na Pole Mokotowskie. To tańsze i bezstresowe rozwiązanie w dni robocze.',
      },
      {
        title: 'Ładowanie aut elektrycznych',
        body: 'Punkty ładowania EV znajdują się przy okolicznych parkingach i stacjach benzynowych wzdłuż al. Niepodległości. Dostępność sprawdzisz na oficjalnych mapach ładowania.',
      },
      {
        title: 'Komunikacja miejska zamiast auta',
        body: 'Stacja metra M1 Pole Mokotowskie leży przy samym parku. Metro, tramwaje i autobusy ZTM to najpewniejszy sposób dojazdu, zwłaszcza w dni robocze i weekendowe popołudnia.',
      },
    ],
    faq: [
      {
        q: 'Czy przy Polu Mokotowskim jest darmowy parking?',
        a: 'Park nie ma własnego bezpłatnego parkingu przy wejściu. Uliczne miejsca wokół są płatne w dni robocze; w weekendy strefa bywa bezpłatna, ale miejsc jest mało.',
      },
      {
        q: 'Gdzie najlepiej zaparkować samochód?',
        a: 'Najwygodniej na parkingu P+R przy stacji metra i dojechać M1 na Pole Mokotowskie. Unikniesz szukania miejsca i opłat w centrum.',
      },
      {
        q: 'Czy są punkty ładowania dla aut elektrycznych?',
        a: 'Tak, w okolicy przy al. Niepodległości są stacje ładowania EV – sprawdź ich dostępność na oficjalnych mapach ładowania przed wyjazdem.',
      },
      {
        q: 'Czy warto jechać autem do parku?',
        a: 'W dni robocze wygodniejsza jest komunikacja miejska – stacja metra M1 jest tuż przy parku, a miejsc parkingowych jest mało i są płatne.',
      },
      {
        q: 'Czy można dojechać autobusem z parkingu?',
        a: 'Tak, przy al. Niepodległości zatrzymują się tramwaje i autobusy ZTM; bieżące linie podaje wtp.waw.pl.',
      },
    ],
  },
  atrakcje: {
    metaTitle: 'Atrakcje Pola Mokotowskiego – co zobaczyć i robić',
    metaDescription:
      'Co zobaczyć na Polu Mokotowskim: staw ekologiczny, Wielki Trawnik, ścieżki rowerowe, Biblioteka Narodowa, rzeźby, ptaki, wybieg dla psów i place zabaw.',
    h1: 'Atrakcje Pola Mokotowskiego',
    intro:
      'Pole Mokotowskie to nie tylko trawniki – to miejsce pełne drobnych atrakcji, które łatwo przegapić, jeśli nie zna się układu parku. Od stawu ekologicznego po krąg głazów narzutowych, od Biblioteki Narodowej po wybieg dla psów – oto co warto zobaczyć i czym zająć czas.',
    sections: [
      {
        title: 'Staw ekologiczny',
        body: 'Dawne betonowe baseny zastąpiono naturalnym zbiornikiem z trzcinami. To dziś ulubione miejsce spacerów i obserwacji ptaków; wokół biegnie drewniana kładka.',
      },
      {
        title: 'Wielki Trawnik i aleje',
        body: 'Bezkresna, płaska trawa w środku miasta: pikniki, latawce, opalanie i improwizowana piłka nożna. Wysadzane drzewami aleje są idealne na spacery o każdej porze roku.',
      },
      {
        title: 'Ścieżki rowerowe i biegowe',
        body: 'Płaskie, zadbane ścieżki łączą się z warszawską siecią rowerową Veturilo. To jedna z najpopularniejszych pętli biegowych w dzielnicy.',
      },
      {
        title: 'Biblioteka Narodowa',
        body: 'Gmach Biblioteki Narodowej sąsiaduje z parkiem od północy. Spacer po trawnikach łatwo połączysz z wizytą w czytelni lub na wystawie.',
      },
      {
        title: 'Rzeźby, pamięć i przyroda',
        body: 'Wzdłuż alejek rozmieszczono rzeźby i instalacje pamięci, a na południu – krąg megalitów z 1999 r. W „Dzikim Zakątku” przyrodę pozostawiono samej sobie; regularnie notuje się tu ptaki i ssaki.',
      },
      {
        title: 'Dla dzieci i psów',
        body: 'Ogrodzone place zabaw z huśtawkami i zjeżdżalniami są po stronie osiedli, a ogrodzony wybieg pozwala psom pobiegać bez smyczy. To jeden z najbardziej przyjaznych psom parków Warszawy.',
      },
    ],
    faq: [
      {
        q: 'Co warto zobaczyć na Polu Mokotowskim?',
        a: 'Staw ekologiczny z kładką, Wielki Trawnik, wysadzane drzewami aleje, rzeźby i krąg głazów narzutowych, a od północy – Bibliotekę Narodową. Warto też poszukać ptaków nad wodą.',
      },
      {
        q: 'Czy w parku są atrakcje dla dzieci?',
        a: 'Tak, są ogrodzone place zabaw z huśtawkami i zjeżdżalniami, a trawniki świetnie nadają się do gier i pikników. W weekendowe popołudnia bywa tłoczno.',
      },
      {
        q: 'Czy można przyjść z psem?',
        a: 'Psy są mile widziane na alejkach i trawnikach, a na ogrodzonym wybiegu mogą biegać bez smyczy. Poza wybiegiem prowadź psa na smyczy i posprzątaj po nim.',
      },
      {
        q: 'Czy warto zobaczyć Bibliotekę Narodową?',
        a: 'Tak – jej gmach graniczy z parkiem od północy, więc spacer po zieleni łatwo połączyć z wizytą w czytelni lub na darmowej wystawie.',
      },
      {
        q: 'Czy wstęp na atrakcje jest bezpłatny?',
        a: 'Tak. Park jest publicznym terenem zielonym bez opłat – trawniki, alejki, staw i place zabaw są dostępne bezpłatnie. Płatne bywają tylko sezonowe kioski.',
      },
    ],
  },
  'things-to-do': {
    metaTitle: 'Things to Do at Pole Mokotowskie Warsaw – Attractions & Activities',
    metaDescription:
      'What to do at Pole Mokotowskie in Warsaw: the ecological lake, great lawns, bike and running paths, the National Library, sculptures, birdlife, a dog run and playgrounds.',
    h1: 'Things to Do at Pole Mokotowskie',
    intro:
      'Pole Mokotowskie is more than just lawns — it is full of small attractions that are easy to miss without a plan. From the ecological lake to the megalith circle, from the National Library to the dog run, here is how to spend an hour or a whole afternoon in Warsaw’s largest central park.',
    sections: [
      {
        title: 'The ecological lake',
        body: 'The old concrete pools were replaced by a natural reservoir with reed beds. It is now the favourite spot for a slow walk and birdwatching, with a wooden boardwalk running along the water.',
      },
      {
        title: 'The Great Lawn and avenues',
        body: 'Endless flat grass in the middle of the city: picnics, kites, sunbathing and impromptu football. The tree-lined avenues are perfect for a walk in any season.',
      },
      {
        title: 'Bike and running paths',
        body: 'Flat, well-kept paths connect into the Warsaw cycling network (Veturilo). It is one of the most popular running loops in the district.',
      },
      {
        title: 'National Library of Poland',
        body: 'The Biblioteka Narodowa building borders the park on the north side, so a walk on the lawns pairs easily with a visit to its reading rooms or exhibitions.',
      },
      {
        title: 'Sculptures, memory and nature',
        body: 'Open-air sculptures and memorial installations line the paths, and to the south stands the 1999 circle of glacial boulders. In the “Dziki Zakątek” corner nature is left to itself; birds and mammals are regularly recorded here.',
      },
      {
        title: 'For children and dogs',
        body: 'Fenced playgrounds with swings and slides sit on the residential edges, and a fenced dog run lets dogs off the lead. It is one of Warsaw’s most dog-friendly parks.',
      },
    ],
    faq: [
      {
        q: 'What is worth seeing at Pole Mokotowskie?',
        a: 'The ecological lake with its boardwalk, the Great Lawn, the tree-lined avenues, the open-air sculptures and the 1999 megalith circle, and to the north the National Library. Birdwatching by the water is rewarding too.',
      },
      {
        q: 'Are there activities for children?',
        a: 'Yes — fenced playgrounds with swings and slides, plus open lawns ideal for games and picnics. Weekend afternoons get busy.',
      },
      {
        q: 'Are dogs allowed?',
        a: 'Dogs are welcome on the paths and lawns, and there is a fenced dog run where they can be off the lead. Elsewhere keep them on a lead and clean up after them.',
      },
      {
        q: 'Is the National Library worth a visit?',
        a: 'Yes — its building borders the park on the north, so a walk on the green easily combines with a reading-room visit or a free exhibition.',
      },
      {
        q: 'Is entry to the attractions free?',
        a: 'Yes. The park is a public green space with no fee — lawns, paths, lake and playgrounds are all free to use. Only seasonal kiosks may charge.',
      },
    ],
  },
};

/** Internal cross-links shown at the bottom of each topic page, per locale. */
export const TOPIC_LINKS: Record<AppLocale, { slug: TopicSlug; label: string }[]> = {
  pl: [
    { slug: 'mapa', label: 'Mapa parku' },
    { slug: 'dojazd', label: 'Dojazd' },
    { slug: 'parking', label: 'Parking' },
    { slug: 'atrakcje', label: 'Atrakcje' },
  ],
  en: [{ slug: 'things-to-do', label: 'Things to do' }],
  zh: [],
  ru: [],
  de: [],
};
