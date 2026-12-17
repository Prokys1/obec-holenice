export function sLomitkem(cesta: string): string {
  return cesta.endsWith("/") ? cesta : `${cesta}/`;
}

export function jeUvnitr(cesta: string, odkaz: string): boolean {
  return sLomitkem(cesta).startsWith(sLomitkem(odkaz));
}
