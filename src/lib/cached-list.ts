const FRESH_MS = 10 * 60 * 1000;
const RETRY_MS = 60 * 1000;
// Visitors never wait longer than this for an external source.
const MAX_WAIT_MS = 2500;

/** Keeps the last good list from an external source in memory; `fallback` until the first one is in. */
export function cachedList<T>(
  name: string,
  load: () => Promise<T[]>,
  fallback: T[] = [],
): () => Promise<T[]> {
  let cached: T[] = [];
  let nextRefresh = 0;
  let pending: Promise<void> | null = null;

  async function refresh() {
    try {
      const items = await load();
      if (items.length === 0) throw new Error("no items returned");
      cached = items;
      nextRefresh = Date.now() + FRESH_MS;
    } catch (error) {
      // Keep serving the last good list and do not make every visitor wait for a source that is down.
      console.error(`${name} could not be refreshed:`, error);
      nextRefresh = Date.now() + RETRY_MS;
    }
  }

  return async () => {
    if (Date.now() >= nextRefresh) {
      pending ??= refresh().finally(() => {
        pending = null;
      });
    }
    // Only wait when there is nothing to show; later refreshes run in the background.
    if (pending && cached.length === 0) {
      await Promise.race([pending, new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS))]);
    }
    return cached.length > 0 ? cached : fallback;
  };
}

const MONTHS = [
  "januari",
  "februari",
  "maart",
  "april",
  "mei",
  "juni",
  "juli",
  "augustus",
  "september",
  "oktober",
  "november",
  "december",
];

/** "2026-09-27 20:17:03" or "2026-09-27T20:17:03" becomes "27 september 2026". */
export function dutchDate(date: string): string {
  const [year, month, day] = date.slice(0, 10).split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
