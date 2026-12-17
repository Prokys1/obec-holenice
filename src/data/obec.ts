export interface Udaj {
  popis: string;
  hodnota: string;
}

export interface Osoba {
  funkce: string;
  jmeno: string;
  telefon?: string;
  email?: string;
}

export const zakladniUdaje: Udaj[] = [
  { popis: "Starosta", hodnota: "Pavel Beran" },
  { popis: "Místostarosta", hodnota: "Tomáš Breuer" },
  { popis: "Počet částí obce", hodnota: "1" },
  { popis: "Katastrální výměra", hodnota: "350 ha" },
  { popis: "Počet obyvatel", hodnota: "90" },
];

export const vedeniObce: Osoba[] = [
  { funkce: "Starosta obce", jmeno: "Pavel Beran", telefon: "+420 604 489 089" },
  { funkce: "Místostarosta", jmeno: "Tomáš Breuer" },
];

export const kontaktniOsoby: Osoba[] = [
  ...vedeniObce,
  { funkce: "Kronikářka obce", jmeno: "Marcela Beranová" },
];

export const zastupitele: Osoba[] = [
  "Pavel Beran",
  "Marcela Beranová, DiS.",
  "Tomáš Breuer",
  "Markéta Fajtová",
  "Tomáš Horký",
  "Petr Janoušek",
  "František Kovář",
].map((jmeno) => ({ funkce: "Člen zastupitelstva", jmeno }));

export const vyboryAFunkce: Udaj[] = [
  { popis: "Finanční výbor", hodnota: "předseda František Kovář, členové Markéta Fajtová a Tomáš Horký" },
  { popis: "Kontrolní výbor", hodnota: "předsedkyně Markéta Fajtová, členové Petr Janoušek a Marcela Beranová" },
  { popis: "Kronikářka obce", hodnota: "Marcela Beranová" },
  { popis: "Účetní", hodnota: "Drahomíra Beranová" },
];

export const poverenecGDPR: Osoba = {
  funkce: "Pověřenec pro ochranu osobních údajů",
  jmeno: "Petra Černá",
  telefon: "+420 604 967 432",
  email: "petra.cerna@sms-sluzby.cz",
};
