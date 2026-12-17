const SIRKY: Record<string, number[]> = {
  "letecky-snimek": [640, 960, 1280, 1920],
  "pocasi-widget": [640, 900],
};

const VYCHOZI_SIRKY = [640, 960, 1280];

export function srcSetFotky(soubor: string): string | undefined {
  if (!soubor.startsWith("/obrazky/") || !soubor.endsWith(".webp")) return undefined;
  const nazev = soubor.slice("/obrazky/".length, -".webp".length);
  if (/^logo|^mapa/.test(nazev)) return undefined;
  const sirky = SIRKY[nazev] ?? VYCHOZI_SIRKY;
  const nejvetsi = sirky[sirky.length - 1];
  return sirky.map((w) => (w === nejvetsi ? soubor : `/obrazky/${nazev}-${w}.webp`) + ` ${w}w`).join(", ");
}
