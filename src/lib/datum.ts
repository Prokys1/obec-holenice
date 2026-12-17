const zkratkyMesicu = ['led', 'úno', 'bře', 'dub', 'kvě', 'čvn', 'čvc', 'srp', 'zář', 'říj', 'lis', 'pro'];

export function naDatum(iso: string): Date {
  const [rok, mesic, den] = iso.split('-').map(Number);
  return new Date(rok, mesic - 1, den);
}

export function dnes(): Date {
  const ted = new Date();
  return new Date(ted.getFullYear(), ted.getMonth(), ted.getDate());
}

export function formatDatum(iso: string): string {
  const d = naDatum(iso);
  return `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`;
}

export function denAMesic(iso: string): { den: string; mesic: string } {
  const d = naDatum(iso);
  return { den: String(d.getDate()), mesic: zkratkyMesicu[d.getMonth()] };
}

export function rokZData(iso: string): number {
  return naDatum(iso).getFullYear();
}

export function rozdilDni(od: Date, do_: Date): number {
  return Math.round((do_.getTime() - od.getTime()) / 86400000);
}

export function jeNove(vyveseno: string, kdy: Date = dnes(), pocetDni = 14): boolean {
  const rozdil = rozdilDni(naDatum(vyveseno), kdy);
  return rozdil >= 0 && rozdil <= pocetDni;
}

export function seraditOdNejnovejsich<T>(polozky: T[], datum: (p: T) => string): T[] {
  return [...polozky].sort((a, b) => naDatum(datum(b)).getTime() - naDatum(datum(a)).getTime());
}
