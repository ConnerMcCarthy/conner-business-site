export type SearchFields = { name: string; category: string; place: string; description: string; keywords: string };

const STOP = new Set(["a", "an", "and", "the", "for", "of", "in", "at", "to", "with", "my", "near", "site", "website", "webpage", "page", "business", "company"]);
const STATES: Record<string, string> = {
  NC: "north carolina", SC: "south carolina", TN: "tennessee", VA: "virginia", PA: "pennsylvania",
  AK: "alaska", AL: "alabama", AR: "arkansas", AZ: "arizona", CA: "california", CO: "colorado",
  FL: "florida", ID: "idaho", IL: "illinois", IN: "indiana", KS: "kansas", KY: "kentucky",
  LA: "louisiana", MA: "massachusetts", MD: "maryland", ME: "maine", MI: "michigan", MO: "missouri",
  NH: "new hampshire", NJ: "new jersey", NY: "new york", OH: "ohio", OK: "oklahoma", OR: "oregon",
  TX: "texas", WA: "washington",
};

// "Bakeries" and "bakery" should match, and so should "décor" and "decor"
function words(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((w) => (w.length > 4 && w.endsWith("ies") ? w.slice(0, -3) + "y" : w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
}

function fields(item: SearchFields): [number, string[]][] {
  const state = item.place.match(/\b([A-Z]{2})$/)?.[1];
  return [
    [8, words(item.category)],
    [6, words(item.name)],
    [3, words(`${item.place} ${(state && STATES[state]) || ""}`)],
    [3, words(item.keywords)],
    [2, words(item.description)],
  ];
}

/** Best matches first. `exact` is false when no item has every word and these only match some of them. */
export function search<T extends SearchFields>(items: T[], query: string): { results: T[]; exact: boolean } {
  const all = words(query);
  const terms = all.filter((w) => !STOP.has(w));
  if (!terms.length) return { results: all.length ? items : [], exact: true };

  const indexed = items.map((item) => ({ item, fields: fields(item) }));
  const scores = terms.map((term) => {
    const score = (test: (w: string) => boolean) =>
      indexed.map(({ fields }) => Math.max(0, ...fields.map(([weight, ws]) => (ws.some(test) ? weight : 0))));
    // Whole words win, so "car" finds auto shops and not "care"
    const whole = score((w) => w === term);
    return whole.some(Boolean) ? whole : score((w) => w.startsWith(term));
  });

  const ranked = indexed
    .map(({ item }, i) => ({ item, hits: scores.filter((s) => s[i] > 0).length, total: scores.reduce((sum, s) => sum + s[i], 0) }))
    .filter((r) => r.hits > 0)
    .sort((a, b) => b.hits - a.hits || b.total - a.total);
  const full = ranked.filter((r) => r.hits === terms.length);
  return { results: (full.length ? full : ranked).map((r) => r.item), exact: full.length > 0 || !ranked.length };
}
