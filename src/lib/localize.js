/**
 * Merge an entry's optional per-language overrides over its English fields.
 *
 * Data entries stay English-first (the single source of truth). An entry may
 * carry `i18n: { ar: {...}, bn: {...} }` with translated copies of the fields a
 * localized surface shows; missing languages or fields fall back to English.
 */
export function localize(entry, language) {
  const overrides = entry?.i18n?.[language];
  return overrides ? { ...entry, ...overrides } : entry;
}
