import { readFile, access } from "node:fs/promises";
import SamplesBrowser, { type SiteItem } from "./SamplesBrowser";

// The list lives with the sample sites, so adding or removing one needs no rebuild.
const SITES_DIR = "/home/ubuntu/sites";

type SiteRecord = { slug: string; name: string; category: string; place: string; description: string; keywords: string };

async function getSites(): Promise<SiteItem[]> {
  try {
    const list: SiteRecord[] = JSON.parse(await readFile(`${SITES_DIR}/before-after/sites.json`, "utf8"));
    const found = await Promise.all(
      list.map(async (s) => {
        try {
          // Leave out any site whose page or picture has been removed
          await Promise.all([
            access(`${SITES_DIR}/${s.slug}/index.html`),
            access(`${SITES_DIR}/before-after/${s.slug}/card.webp`),
          ]);
          return {
            name: s.name,
            category: s.category,
            place: s.place,
            description: s.description,
            keywords: s.keywords,
            href: `/sites/${s.slug}/`,
            image: `/sites/before-after/${s.slug}/card.webp`,
          };
        } catch {
          return null;
        }
      })
    );
    return found.filter((s) => s !== null);
  } catch (error) {
    console.error("Could not read the sample sites list", error);
    return [];
  }
}

export default async function SamplesPage({ searchParams }: { searchParams: Promise<{ q?: string | string[]; all?: string | string[] }> }) {
  const [{ q, all }, sites] = await Promise.all([searchParams, getSites()]);
  return <SamplesBrowser sites={sites} initialQuery={typeof q === "string" ? q.slice(0, 80) : ""} initialAll={all === "1"} />;
}
