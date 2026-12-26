import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { BLOG_POSTS, SITE } from "@/content/site";
import { SectionLabel } from "@/components/ui/section-label";
import type { KennishubPost } from "@/lib/kennishub-cache";

const AUTO_MS = 5000;

type Card = {
  key: string;
  title: string;
  excerpt: string;
  category: string;
  image: string | null;
  href: string;
  external: boolean;
  dateLabel?: string;
};

// Shown only while the Kennishub cannot be reached.
const FALLBACK: Card[] = BLOG_POSTS.map((post) => ({
  key: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  category: post.category,
  image: post.cover,
  href: `/publicaties/${post.slug}`,
  external: false,
}));

const controlClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/20 bg-white text-navy-deep transition-colors hover:border-navy hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export function KnowledgeTeasers({ posts }: { posts: KennishubPost[] }) {
  const cards: Card[] =
    posts.length > 0
      ? posts.map((post) => ({ ...post, key: String(post.id), href: post.url, external: true }))
      : FALLBACK;

  const trackRef = useRef<HTMLUListElement>(null);
  const [overflow, setOverflow] = useState(false);
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [inView, setInView] = useState(false);
  // Autoplay stays off until we know the visitor accepts motion.
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() =>
      setOverflow(track.scrollWidth - track.clientWidth > 2),
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, [cards.length]);

  // Start moving only once visible, so visitors see the newest article first.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.4,
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      const track = trackRef.current;
      const first = track?.firstElementChild;
      if (!track || !first) return;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const size = first.getBoundingClientRect().width + gap;
      const max = track.scrollWidth - track.clientWidth;
      let left = (Math.round(track.scrollLeft / size) + direction) * size;
      // Wrap around at both ends.
      if (direction === 1 && track.scrollLeft >= max - 2) left = 0;
      if (direction === -1 && track.scrollLeft <= 2) left = max;
      track.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" });
    },
    [reducedMotion],
  );

  const autoplay = overflow && inView && !paused && !engaged && !reducedMotion;
  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) step(1);
    }, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [autoplay, step]);

  return (
    <section className="bg-white" aria-labelledby="inzichten-heading">
      <div className="container-x section-y">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>Kennishub</SectionLabel>
            <h2
              id="inzichten-heading"
              className="heading-rule mt-5 font-display text-3xl font-semibold md:text-4xl"
            >
              Laatste inzichten over ketensamenwerking
            </h2>
          </div>
          <a
            href={SITE.blog}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-orange"
          >
            Bekijk alle artikelen op de Kennishub
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <div
          onMouseEnter={() => setEngaged(true)}
          onMouseLeave={() => setEngaged(false)}
          onFocus={() => setEngaged(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setEngaged(false);
          }}
          onTouchStart={() => setEngaged(true)}
          onTouchEnd={() => setEngaged(false)}
          onTouchCancel={() => setEngaged(false)}
        >
          <ul
            ref={trackRef}
            id="inzichten-track"
            className="relative mt-8 flex md:mt-12 snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden"
          >
            {cards.map((card) => (
              <li
                key={card.key}
                className="group relative flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-hairline bg-white transition-colors focus-within:border-navy hover:border-navy/40 sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-navy">
                  {card.image && (
                    <img
                      src={card.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p className="text-xs text-slate-soft">
                    <span className="font-semibold text-navy">{card.category}</span>
                    {card.dateLabel && <span className="mt-1 block">{card.dateLabel}</span>}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-semibold text-navy-deep">
                    {/* The link covers the whole card. */}
                    <a
                      href={card.href}
                      {...(card.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="after:absolute after:inset-0 focus-visible:underline focus-visible:outline-none"
                    >
                      {card.title}
                      {card.external && (
                        <span className="sr-only"> (opent in een nieuw tabblad)</span>
                      )}
                    </a>
                  </h3>
                  <p className="mb-6 mt-3 line-clamp-4 text-sm leading-relaxed text-slate-soft">
                    {card.excerpt}
                  </p>
                  <span
                    className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-navy-deep group-hover:text-orange"
                    aria-hidden
                  >
                    Lees artikel
                    {card.external ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          {overflow && (
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                className={controlClass}
                aria-controls="inzichten-track"
                aria-label="Vorige artikelen"
                onClick={() => step(-1)}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
              </button>
              {!reducedMotion && (
                <button
                  type="button"
                  className={controlClass}
                  aria-controls="inzichten-track"
                  aria-label={
                    paused ? "Automatisch doorlopen hervatten" : "Automatisch doorlopen pauzeren"
                  }
                  onClick={() => setPaused((value) => !value)}
                >
                  {paused ? (
                    <Play className="h-4 w-4" aria-hidden />
                  ) : (
                    <Pause className="h-4 w-4" aria-hidden />
                  )}
                </button>
              )}
              <button
                type="button"
                className={controlClass}
                aria-controls="inzichten-track"
                aria-label="Volgende artikelen"
                onClick={() => step(1)}
              >
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
