import type { Udaj } from "./obec";
import { urad } from "./navigace";

export const povinneInformace: Udaj[] = [
  { popis: "1. Název", hodnota: "Obec Holenice" },
  { popis: "2. Důvod a způsob založení", hodnota: "Dle zákona č. 128/2000 Sb., o obcích (obecní zřízení)" },
  { popis: "3. Organizační struktura", hodnota: "Zastupitelé obce, výbory a komise\nÚčetní: Drahomíra Beranová" },
  {
    popis: "4. Kontaktní spojení",
    hodnota: [
      `Poštovní adresa: ${urad.adresa}`,
      `Adresa úřadovny: ${urad.adresa}`,
      "Úřední hodiny: středa 18:00–20:00",
      `Telefon: ${urad.telefonPevny}, ${urad.telefon}`,
      "Fax: není",
      "Internetové stránky: www.holenice.cz",
      "E-podatelna: elektronická podatelna na www.holenice.cz",
      `E-mail: ${urad.email}`,
    ].join("\n"),
  },
  { popis: "5. Bankovní spojení", hodnota: "Komerční banka Lomnice nad Popelkou, číslo účtu 10828581/0100\nBezhotovostně na bankovní účet nebo v hotovosti v kanceláři obecního úřadu" },
  { popis: "6. IČO", hodnota: urad.ico },
  { popis: "7. DIČ", hodnota: "Obec není plátcem DPH" },
  { popis: "8. Dokumenty", hodnota: "Seznamy hlavních dokumentů\nRozpočet: rozpočty obce" },
  { popis: "9. Žádosti o informace", hodnota: `Ústní dotaz na obecním úřadě\nPísemný dotaz na adrese obecního úřadu nebo e-mailem na ${urad.email}\nElektronická podatelna na www.holenice.cz` },
  { popis: "10. Příjem žádostí a dalších podání", hodnota: "Na Obecním úřadě Holenice" },
  { popis: "11. Opravné prostředky", hodnota: "Dotaz na obecním úřadě" },
  { popis: "12. Formuláře", hodnota: "Formuláře ke stažení" },
  { popis: "13. Návody pro řešení životních situací", hodnota: "Projednáním na obecním úřadě\nInformace na Portálu veřejné správy" },
  { popis: "14. Předpisy", hodnota: "Nejdůležitější používané předpisy: důležité zákony\nVydané právní předpisy: obecně závazné vyhlášky obce" },
  { popis: "15. Úhrady za poskytování informací", hodnota: "Sazebník úhrad za poskytování informací\nUsnesení nadřízeného orgánu o výši úhrad: –" },
  { popis: "16. Licenční smlouvy", hodnota: "–" },
  { popis: "17. Výroční zpráva podle zákona č. 106/1999 Sb.", hodnota: "Výroční zprávy podle zákona č. 106/1999 Sb." },
];

export const dulezitezakony: { skupina: string; zakony: Udaj[] }[] = [
  {
    skupina: "Všeobecně používané zákony",
    zakony: [
      { popis: "Zákon č. 128/2000 Sb.", hodnota: "o obcích (obecní zřízení)" },
      { popis: "Zákon č. 71/1967 Sb.", hodnota: "o správním řízení (správní řád)" },
      { popis: "Zákon č. 368/1992 Sb.", hodnota: "o správních poplatcích" },
      { popis: "Zákon č. 199/1994 Sb.", hodnota: "o zadávání veřejných zakázek, ve znění pozdějších předpisů" },
      { popis: "Zákon č. 85/1965 Sb.", hodnota: "zákoník práce" },
      { popis: "Zákon č. 101/2000 Sb.", hodnota: "o ochraně osobních údajů" },
      { popis: "Zákon č. 106/1999 Sb.", hodnota: "o svobodném přístupu k informacím" },
    ],
  },
  {
    skupina: "Evidence obyvatel",
    zakony: [
      { popis: "Zákon č. 133/2000 Sb.", hodnota: "o evidenci obyvatel a rodných číslech a o změně některých zákonů (zákon o evidenci obyvatel)" },
      { popis: "Zákon č. 177/2000 Sb.", hodnota: "o občanských průkazech a o cestovních dokladech, kterým se provádí zákon o evidenci obyvatel" },
      { popis: "Zákon č. 368/1992 Sb.", hodnota: "o správních poplatcích, ve znění pozdějších předpisů" },
    ],
  },
  {
    skupina: "Pokladna",
    zakony: [{ popis: "Zákon č. 563/1991 Sb.", hodnota: "o účetnictví" }],
  },
  {
    skupina: "Podatelna",
    zakony: [
      { popis: "Instrukce ministra vnitra ČR ze dne 25. 5. 1992", hodnota: "o spisové službě" },
      { popis: "Zákon č. 106/1999 Sb.", hodnota: "o svobodném přístupu k informacím" },
      { popis: "Zákon č. 29/2000 Sb.", hodnota: "o poštovních službách" },
    ],
  },
];

export const podatelnaEmail: Udaj[] = [
  { popis: "Elektronická adresa podatelny", hodnota: urad.email },
  { popis: "Časová možnost podání", hodnota: "kdykoliv" },
  { popis: "Potvrzení přijetí", hodnota: "následující úřední den podatelny" },
  { popis: "Úřední dny podatelny", hodnota: "středa 18:00–20:00" },
];

export const podatelnaPosta: Udaj[] = [
  { popis: "Místo podání", hodnota: `${urad.nazev}, ${urad.adresa}` },
  { popis: "Časová možnost podání", hodnota: "poštou kdykoliv, osobně v úřední dny podatelny" },
  { popis: "Potvrzení přijetí", hodnota: "poštou se převzetí nepotvrzuje, osobně v den převzetí" },
  { popis: "Úřední dny podatelny", hodnota: "středa 18:00–20:00" },
];
