/*
 * Zoznam podujatí Agota Food Truck.
 *
 * Nové podujatie = pridaj objekt do poľa nižšie. Či je „nadchádzajúce“ alebo
 * patrí do „histórie“, sa určí automaticky podľa dátumu (dateEnd alebo date).
 *
 * Fotky daj do priečinka photos/events/ a uveď ich v `photos`. Prvá fotka sa
 * použije na letáku aj ako titulná na webe. Bez fotky sa zobrazí grafický
 * variant s logom.
 *
 * Leták: letak/?e=<id>        (Instagram príspevok 1080×1350)
 *        letak/?e=<id>&f=story (Instagram story 1080×1920)
 */
window.AGOTA_CONFIG = {
  instagram: 'agotafoodtruck', // TODO: overiť presný názov účtu
  instagramUrl: 'https://www.instagram.com/agotafoodtruck/',
};

window.AGOTA_EVENTS = [
  {
    id: 'folklorne-slavnosti-2026',
    title: 'Folklórne slávnosti 2026',
    titleEn: 'Folk Festival 2026',
    date: '2026-07-25', // TODO: presný dátum
    dateEnd: '2026-07-26',
    place: 'Liptovská Teplička',
    kicker: 'Boli sme pri tom',
    kickerEn: 'We were there',
    description:
      'Dva dni krojov, hudby a tanca pod Kráľovou hoľou. Náš truck stál priamo v centre diania a podávali sme čerstvé jedlo od obeda až do neskorého večera. Ďakujeme všetkým, ktorí sa zastavili.',
    descriptionEn:
      'Two days of costumes, music and dance beneath Kráľova hoľa. Our truck stood right at the heart of it, serving fresh food from noon until late in the evening. Thank you to everyone who stopped by.',
    photos: [
      // 'photos/events/folklor-2026-1.jpg',
      // 'photos/events/folklor-2026-2.jpg',
      // 'photos/events/folklor-2026-3.jpg',
    ],
  },
  {
    id: 'najblizsie-podujatie',
    title: 'Ďalšia zastávka',
    titleEn: 'Next stop',
    date: '2026-12-06', // TODO: dátum a názov najbližšieho podujatia
    time: '14:00 – 20:00',
    place: 'Liptovská Teplička',
    kicker: 'Príďte za nami',
    kickerEn: 'Come see us',
    description:
      'Teplé jedlo, dobrá nálada a známe tváre z dediny. Zastavte sa, ochutnajte a povedzte aj susedom.',
    descriptionEn:
      'Hot food, good mood and familiar faces from the village. Stop by, have a taste and tell your neighbours.',
    photos: [],
  },
];
