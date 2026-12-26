import { SOCIABLEKIT_LINKEDIN_WIDGET_ID } from "@/content/site";
import { cachedList, dutchDate } from "./cached-list";
// Posts of 27 December 2026, shown only when the feed is down right after a restart.
import snapshot from "./linkedin-snapshot.json";

export type LinkedInPost = {
  id: string;
  text: string;
  url: string;
  dateLabel: string;
  image: string | null;
  shared: { author: string; text: string } | null;
};

// The data behind the SociableKIT widget; the site draws the cards itself.
const ENDPOINT = `https://data.accentapi.com/feed/${SOCIABLEKIT_LINKEDIN_WIDGET_ID}.json`;
const TIMEOUT_MS = 15 * 1000;
const MAX_POSTS = 9;
const MAX_TEXT = 600;

type FeedPost = {
  id: string;
  post_date_time: string;
  post_url: string;
  raw_text?: string | null;
  thumbnail_url?: string | null;
  shared_post_owner_name?: string | null;
  shared_post_description?: string | null;
};

// Cards show an excerpt: blank lines would only waste the space.
function excerpt(text: string): string {
  const clean = text
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/[^\S\n]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim();
  return clean.length > MAX_TEXT ? `${clean.slice(0, MAX_TEXT).trimEnd()}…` : clean;
}

function toPost(post: FeedPost): LinkedInPost {
  const author = post.shared_post_owner_name?.trim();
  const sharedText = excerpt(post.shared_post_description ?? "");
  const image = post.thumbnail_url ?? "";
  return {
    id: String(post.id),
    text: excerpt(post.raw_text ?? ""),
    url: post.post_url,
    dateLabel: dutchDate(post.post_date_time),
    image: /^https:\/\/[a-z-]+\.sociablekit\.com\//.test(image) ? image : null,
    shared: author && sharedText ? { author, text: sharedText } : null,
  };
}

export const readLinkedInPosts = cachedList<LinkedInPost>(
  "LinkedIn posts",
  async () => {
    const response = await fetch(ENDPOINT, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { posts } = (await response.json()) as { posts: FeedPost[] };
    return posts
      .filter(
        (post) => post.post_url?.startsWith("https://www.linkedin.com/") && post.post_date_time,
      )
      .sort((a, b) => b.post_date_time.localeCompare(a.post_date_time))
      .map(toPost)
      .filter((post) => post.text || post.shared)
      .slice(0, MAX_POSTS);
  },
  snapshot,
);
