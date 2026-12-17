export interface PolozkaMenu {
  nazev: string;
  odkaz: string;
  podpolozky?: PolozkaMenu[];
  podstranky?: PolozkaMenu[];
}

export interface SekceMenu {
  nazev: string;
  odkaz: string;
  polozky?: PolozkaMenu[];
}

export const navigace: SekceMenu[] = [
  {
    nazev: 'Obec',
    odkaz: '/obec/',
    polozky: [
      { nazev: 'Aktuality', odkaz: '/aktuality/' },
      { nazev: 'Projekty podpořené dotací', odkaz: '/obec/projekty/' },
      { nazev: 'Fotogalerie', odkaz: '/obec/fotogalerie/' },
      { nazev: 'Kalendář akcí', odkaz: '/obec/kalendar-akci/' },
      { nazev: 'Zastavěné území', odkaz: '/obec/zastavene-uzemi/' },
    ],
  },
  {
    nazev: 'Obecní úřad',
    odkaz: '/obecni-urad/',
    polozky: [
      {
        nazev: 'Zastupitelstvo obce',
        odkaz: '/obecni-urad/zastupitelstvo/',
        podpolozky: [
          { nazev: 'Členové zastupitelstva obce', odkaz: '/obecni-urad/zastupitelstvo/clenove/' },
          { nazev: 'Zápisy a usnesení ZO', odkaz: '/obecni-urad/zastupitelstvo/zapisy/' },
        ],
      },
      {
        nazev: 'Elektronická úřední deska',
        odkaz: '/uredni-deska/',
        podstranky: [
          { nazev: 'Aktuální oznámení a vyhlášky', odkaz: '/uredni-deska/' },
          { nazev: 'Rozpočty obce', odkaz: '/uredni-deska/rozpocty/' },
          { nazev: 'Závěrečné účty obce', odkaz: '/uredni-deska/zaverecne-ucty/' },
        ],
      },
      { nazev: 'Elektronická podatelna', odkaz: '/obecni-urad/podatelna/' },
      { nazev: 'Formuláře', odkaz: '/obecni-urad/formulare/' },
      { nazev: 'Mikroregion Tábor', odkaz: '/obecni-urad/mikroregion-tabor/' },
      {
        nazev: 'Povinné informace a zákony',
        odkaz: '/obecni-urad/povinne-informace/',
        podstranky: [
          { nazev: 'Povinné informace podle zákona č. 106/1999 Sb.', odkaz: '/obecni-urad/povinne-informace/' },
          { nazev: 'Otázky a odpovědi dle zákona č. 106/1999 Sb.', odkaz: '/obecni-urad/povinne-informace/otazky-a-odpovedi/' },
          { nazev: 'Důležité zákony', odkaz: '/obecni-urad/povinne-informace/dulezite-zakony/' },
          { nazev: 'GDPR', odkaz: '/obecni-urad/povinne-informace/gdpr/' },
        ],
      },
    ],
  },
  {
    nazev: 'Služby',
    odkaz: '/sluzby/',
    polozky: [
      { nazev: 'Svoz odpadu', odkaz: '/sluzby/svoz-odpadu/' },
      { nazev: 'Místní poplatky', odkaz: '/sluzby/mistni-poplatky/' },
      { nazev: 'CzechPOINT', odkaz: '/sluzby/czechpoint/' },
    ],
  },
  { nazev: 'Kontakty', odkaz: '/kontakty/' },
];

export function najitSekci(nazev: string): SekceMenu | undefined {
  return navigace.find((s) => s.nazev === nazev);
}

export function vsechnyStranky(): PolozkaMenu[] {
  const vysledek: PolozkaMenu[] = [];
  const pridat = (p: PolozkaMenu) => {
    if (!vysledek.some((v) => v.odkaz === p.odkaz && v.nazev === p.nazev)) vysledek.push({ nazev: p.nazev, odkaz: p.odkaz });
    (p.podpolozky ?? []).forEach(pridat);
    (p.podstranky ?? []).forEach(pridat);
  };
  navigace.forEach((s) => {
    pridat({ nazev: s.nazev, odkaz: s.odkaz });
    (s.polozky ?? []).forEach(pridat);
  });
  return vysledek;
}

export const urad = {
  nazev: 'Obecní úřad Holenice',
  adresa: 'Holenice č. p. 71, 506 01 Jičín',
  ico: '00275727',
  telefon: '+420 604 489 089',
  telefonPevny: '+420 498 771 208',
  email: 'obec.holenice@seznam.cz',
  uredniHodiny: 'Středa 18:00–20:00',
} as const;

export function odkazTelefon(cislo: string): string {
  return `tel:${cislo.replaceAll(' ', '')}`;
}
