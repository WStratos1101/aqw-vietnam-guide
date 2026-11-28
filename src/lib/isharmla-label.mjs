/** Display spelling only. Never use this to migrate identifiers or source records. */
export function isharmlaLabel(text) {
  return text.replace(/Ishar(['’])mla(,?) The Firstborn/gi, (_, apostrophe, comma) =>
    `Ishar${apostrophe}mla${comma} the Firstborn`);
}
