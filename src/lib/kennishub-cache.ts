import { cachedList, dutchDate } from "./cached-list";

export type KennishubPost = {
  id: number;
  title: string;
  excerpt: string;
  url: string;
  category: string;
  dateLabel: string;
  image: string | null;
};

const ORIGIN = "https://kennishub-ketensamenwerking.nl";
const ENDPOINT = `${ORIGIN}/wp-json/wp/v2/posts?per_page=9&_fields=id,date,link,title,excerpt,_links,_embedded&_embed=wp:featuredmedia,wp:term`;
// The Kennishub API needs 1.5 to 4 seconds.
const TIMEOUT_MS = 15 * 1000;

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  hellip: "…",
};

type WpPost = {
  id: number;
  date: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  _embedded?: {
    "wp:featuredmedia"?: {
      source_url?: string;
      media_details?: { sizes?: Record<string, { source_url: string }> };
    }[];
    "wp:term"?: { taxonomy: string; name: string }[][];
  };
};

/** WordPress returns HTML; the cards render plain text. */
export function toPlainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
      if (code[0] !== "#") return ENTITIES[code.toLowerCase()] ?? match;
      const value =
        code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return value > 0 && value <= 0x10ffff ? String.fromCodePoint(value) : match;
    })
    .replace(/\s+/g, " ")
    .trim();
}

function toPost(post: WpPost): KennishubPost {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  const image = media?.media_details?.sizes?.large?.source_url ?? media?.source_url ?? null;
  const category = (post._embedded?.["wp:term"] ?? [])
    .flat()
    .find((term) => term.taxonomy === "category");
  return {
    id: post.id,
    title: toPlainText(post.title.rendered),
    excerpt: toPlainText(post.excerpt.rendered),
    url: post.link,
    category: category ? toPlainText(category.name) : "Kennishub",
    dateLabel: dutchDate(post.date),
    image: image?.startsWith(`${ORIGIN}/`) ? image : null,
  };
}

/** Newest Kennishub articles from memory. */
export const readKennishubPosts = cachedList("Kennishub articles", async () => {
  const response = await fetch(ENDPOINT, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return ((await response.json()) as WpPost[])
    .filter((post) => post.link.startsWith(`${ORIGIN}/`))
    .map(toPost);
});
