import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { ArrowLeft, ArrowRight, MapPin, Pause, Play } from "lucide-react";
import emblem from "@/assets/ecosystem-emblem.png";
import { SITE } from "@/content/site";
import { SectionLabel } from "@/components/ui/section-label";

const AUTO_MS = 6000;

// All three sites. Current site is marked "U bent hier" instead of linking out.
// Optional slideTitle sits under the logo, above the body copy (Kennishub parity).
type SiteKey = "kennishub" | "ketensamenwerking" | "platform";

const SITES: {
  key: SiteKey;
  eyebrow: string;
  // [text, accent] pairs echo each site's two-tone wordmark.
  name: [string, boolean][];
  // Marketing line under the logo (same pattern as Kennishub).
  slideTitle?: string;
  text: string;
  blocks: { title: string; text: string }[];
  cta: string;
  url: string;
}[] = [
  {
    key: "kennishub",
    eyebrow: "Kennisverspreiding",
    name: [
      ["Kennishub", true],
      [" Ketensamenwerking", false],
    ],
    slideTitle: "Dé plek voor kennis over Ketensamenwerking. Bekijk onze artikelen.",
    // Homepage hero copy (kennishub-ketensamenwerking.nl), condensed for the card.
    text: "Onderzoek, artikelen en publicaties over ketensamenwerking en RGS — van wetenschappelijke inzichten tot handvatten voor de praktijk.",
    blocks: [
      {
        title: "Artikelen en publicaties",
        text: "Inzichten en publicaties van onder andere dr.ing. Marcel Noordhuis over ketensamenwerking en RGS.",
      },
      {
        title: "Praktijkkennis",
        text: "Concrete handvatten voor professionals in de corporatie-, bouw- en installatiesector.",
      },
    ],
    cta: "Ontdek Kennishub",
    url: SITE.blog,
  },
  {
    key: "platform",
    eyebrow: "Kennissessies",
    name: [
      ["Platform", true],
      [" Ketensamenwerking", false],
    ],
    slideTitle: "Uw kennis vergroten rondom Kennisontwikkeling? Word dan platform lid!",
    text: "Kennissessies voor executives en high potentials rondom ketensamenwerking, in samenwerking met Nyenrode Business Universiteit.",
    blocks: [
      {
        title: "Executive Platform",
        text: "Voor directeuren en bestuurders uit de bouw- en vastgoedsector.",
      },
      {
        title: "High Potential Platform",
        text: "Programma voor high potentials, met vier bijeenkomsten per jaar.",
      },
    ],
    cta: "Ontdek het platform",
    url: SITE.platform,
  },
  {
    key: "ketensamenwerking",
    eyebrow: "Hulp bij implementatie",
    // Wordmark: KETEN orange, SAMENWERKING blue, INTERIM orange, & ADVIES blue.
    name: [
      ["Keten", true],
      ["samenwerking ", false],
      ["Interim", true],
      [" & Advies", false],
    ],
    slideTitle: "Ontdek de kracht van Ketensamenwerking. Bekijk onze website.",
    text: "Analyse, strategie en ketenregie voor complexe samenwerkingen in bouw, vastgoed, onderhoud en publieke opgaven.",
    blocks: [
      {
        title: "Strategie & samenwerking",
        text: "Analyse en strategie voor complexe ketensamenwerking, inclusief workshops en inspiratiesessies.",
      },
      {
        title: "Maturity & evaluatie",
        text: "Maturity Metingen, dashboarding en evaluatie om samenwerkingen inzichtelijk en meetbaar te maken.",
      },
    ],
    cta: "Ontdek onze Interim & Adviesdiensten",
    url: SITE.website,
  }

];

const siteName = (site: (typeof SITES)[number]) => site.name.map(([text]) => text).join("");

const stepSize = (track: HTMLDivElement) => {
  const card = track.firstElementChild;
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  return card ? card.getBoundingClientRect().width + gap : track.clientWidth;
};

export function EcosystemCarousel({
  current,
  platformSlide,
}: {
  current: SiteKey;
  platformSlide?: ReactNode;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // Card the controls are heading to; quick repeated presses step from it instead
  // of from a mid-animation scroll position. Cleared when scrolling settles, or
  // after a fallback delay if the browser cancelled the scroll (e.g. a re-snap
  // after fonts or images change the layout).
  const targetRef = useRef<number | null>(null);
  const settleRef = useRef(0);
  const autoRef = useRef(0);
  const pausedRef = useRef(false);
  const interactingRef = useRef(false);
  const clearTargetAfter = (delay: number) => {
    window.clearTimeout(settleRef.current);
    settleRef.current = window.setTimeout(() => {
      targetRef.current = null;
    }, delay);
  };
  // Controls stay hidden until mounted and only show when the slides overflow.
  const [state, setState] = useState({ overflow: false, atStart: true, atEnd: false, index: 0 });
  const [paused, setPaused] = useState(false);
  // Three slides in fixed order: Kennishub → Platform → Interim.
  const sites = SITES;
  // A width change (resize, rotation) moves every slide boundary: keep the slide
  // that was showing in place instead of an in-between position.
  const shownRef = useRef(0);
  const widthRef = useRef(0);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (track.clientWidth !== widthRef.current) {
      const first = widthRef.current === 0;
      widthRef.current = track.clientWidth;
      if (!first) track.scrollLeft = (targetRef.current ?? shownRef.current) * stepSize(track);
    }
    const max = track.scrollWidth - track.clientWidth;
    const x = Math.abs(track.scrollLeft);
    const index = Math.max(0, Math.min(track.children.length - 1, Math.round(x / stepSize(track))));
    shownRef.current = index;
    // Slides differ in height (the Platform slide can carry the event panel): the
    // box follows the visible one instead of the tallest.
    const slide = track.children[index] as HTMLElement | undefined;
    if (slide) {
      const style = getComputedStyle(track);
      const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      track.style.height = `${slide.offsetHeight + padding}px`;
    }
    const next = { overflow: max > 2, atStart: x <= 2, atEnd: x >= max - 2, index };
    // Keep the previous object when nothing changed, so resize callbacks do not re-render.
    setState((prev) =>
      prev.overflow === next.overflow &&
      prev.atStart === next.atStart &&
      prev.atEnd === next.atEnd &&
      prev.index === next.index
        ? prev
        : next,
    );
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      clearTargetAfter(150);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    // The layout can settle after hydration (fonts, images, late styles):
    // re-measure whenever the track or a slide changes size.
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    if (observer) {
      observer.observe(track);
      for (const card of Array.from(track.children)) observer.observe(card);
    }
    window.addEventListener("load", update);
    return () => {
      window.clearTimeout(settleRef.current);
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      observer?.disconnect();
      window.removeEventListener("load", update);
    };
  }, [update]);

  const pauseBtnRef = useRef<HTMLButtonElement>(null);

  const stopProgressRing = useCallback(() => {
    pauseBtnRef.current?.classList.remove("is-timing");
  }, []);

  const restartProgressRing = useCallback(() => {
    const btn = pauseBtnRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (
      !btn ||
      reduce ||
      pausedRef.current ||
      interactingRef.current ||
      document.hidden
    ) {
      stopProgressRing();
      return;
    }
    btn.classList.remove("is-timing");
    void btn.offsetWidth;
    btn.classList.add("is-timing");
  }, [stopProgressRing]);

  const stopAutoplay = useCallback(() => {
    if (autoRef.current) {
      window.clearInterval(autoRef.current);
      autoRef.current = 0;
    }
    stopProgressRing();
  }, [stopProgressRing]);

  const startAutoplay = useCallback(() => {
    stopAutoplay();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || pausedRef.current || interactingRef.current || document.hidden) return;
    const track = trackRef.current;
    if (!track || track.children.length < 2) return;
    rootRef.current?.style.setProperty("--ecosystem-auto-ms", `${AUTO_MS}ms`);
    restartProgressRing();
    autoRef.current = window.setInterval(() => {
      if (pausedRef.current || interactingRef.current || document.hidden) return;
      const t = trackRef.current;
      if (!t) return;
      const index =
        targetRef.current ?? Math.round(Math.abs(t.scrollLeft) / stepSize(t));
      const next = index + 1 >= t.children.length ? 0 : index + 1;
      const target = Math.max(0, Math.min(t.children.length - 1, next));
      targetRef.current = target;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      t.scrollTo({ left: target * stepSize(t), behavior: reduceMotion ? "auto" : "smooth" });
      clearTargetAfter(700);
      restartProgressRing();
    }, AUTO_MS);
  }, [restartProgressRing, stopAutoplay]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = Math.max(0, Math.min(track.children.length - 1, index));
    targetRef.current = target;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: target * stepSize(track), behavior: reduce ? "auto" : "smooth" });
    clearTargetAfter(700);
    startAutoplay();
  };

  const go = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    goTo(
      (targetRef.current ?? Math.round(Math.abs(track.scrollLeft) / stepSize(track))) + direction,
    );
  };

  useEffect(() => {
    pausedRef.current = paused;
    if (paused) stopAutoplay();
    else startAutoplay();
  }, [paused, startAutoplay, stopAutoplay]);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const onInteractStart = () => {
      interactingRef.current = true;
      stopAutoplay();
    };
    const onInteractEnd = () => {
      interactingRef.current = false;
      if (!pausedRef.current) startAutoplay();
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!root.contains(event.relatedTarget as Node | null)) onInteractEnd();
    };
    const onVisibility = () => {
      if (document.hidden) stopAutoplay();
      else if (!pausedRef.current && !interactingRef.current) startAutoplay();
    };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => {
      if (motion.matches) stopAutoplay();
      else if (!pausedRef.current && !interactingRef.current) startAutoplay();
    };

    root.addEventListener("mouseenter", onInteractStart);
    root.addEventListener("mouseleave", onInteractEnd);
    root.addEventListener("focusin", onInteractStart);
    root.addEventListener("focusout", onFocusOut);
    track.addEventListener("pointerdown", onInteractStart);
    window.addEventListener("pointerup", onInteractEnd);
    window.addEventListener("pointercancel", onInteractEnd);
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", onMotion);
    startAutoplay();

    return () => {
      stopAutoplay();
      root.removeEventListener("mouseenter", onInteractStart);
      root.removeEventListener("mouseleave", onInteractEnd);
      root.removeEventListener("focusin", onInteractStart);
      root.removeEventListener("focusout", onFocusOut);
      track.removeEventListener("pointerdown", onInteractStart);
      window.removeEventListener("pointerup", onInteractEnd);
      window.removeEventListener("pointercancel", onInteractEnd);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", onMotion);
    };
  }, [startAutoplay, stopAutoplay]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  };

  const viewportClass = [
    "ecosystem__viewport",
    state.overflow && !state.atStart ? "has-prev" : "",
    state.overflow && !state.atEnd ? "has-next" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      ref={rootRef}
      className="ecosystem"
      aria-labelledby="ecosystem-heading"
      aria-roledescription="carrousel"
    >
      <div className="ecosystem__head">
        <div className="ecosystem__heading">
          <SectionLabel>Onze websites</SectionLabel>
          <h2
            id="ecosystem-heading"
            className="heading-rule mt-5 font-display text-3xl font-semibold md:text-4xl"
          >
            Ons ecosysteem
          </h2>
          <p className="ecosystem__intro">
            Om Ketensamenwerking succesvol te maken, richten we ons op drie kernactiviteiten: de Kennishub, het Platform en de interim- en adviesdiensten. Hiermee ondersteunen we organisaties in de corporatie-, bouw- en installatiesector bij het begrijpen van de achterliggende principes van Ketensamenwerking en Resultaatgericht Samenwerken (RGS) én het succesvol toepassen en implementeren daarvan.
          </p>
        </div>
        <div className="ecosystem__controls md:self-end" hidden={!state.overflow}>
          <button
            type="button"
            className="ecosystem__arrow"
            aria-controls="ecosystem-track"
            aria-label="Vorige website"
            aria-disabled={state.atStart}
            onClick={() => !state.atStart && go(-1)}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
          </button>
          <button
            ref={pauseBtnRef}
            type="button"
            className="ecosystem__pause"
            aria-controls="ecosystem-track"
            aria-pressed={paused}
            aria-label={paused ? "Carrousel hervatten" : "Carrousel pauzeren"}
            onClick={() => setPaused((value) => !value)}
          >
            <svg
              className="ecosystem__pause-ring"
              viewBox="0 0 40 40"
              aria-hidden
              focusable="false"
            >
              <circle
                className="ecosystem__pause-ring-track"
                cx="20"
                cy="20"
                r="18"
                fill="none"
              />
              <circle
                className="ecosystem__pause-ring-progress"
                cx="20"
                cy="20"
                r="18"
                fill="none"
                pathLength={100}
              />
            </svg>
            {paused ? (
              <Play className="relative z-10 h-3.5 w-3.5" aria-hidden />
            ) : (
              <Pause className="relative z-10 h-3.5 w-3.5" aria-hidden />
            )}
          </button>
          <button
            type="button"
            className="ecosystem__arrow"
            aria-controls="ecosystem-track"
            aria-label="Volgende website"
            aria-disabled={state.atEnd}
            onClick={() => !state.atEnd && go(1)}
          >
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>

      <div className={viewportClass}>
        <div
          ref={trackRef}
          id="ecosystem-track"
          className="ecosystem__track"
          tabIndex={0}
          aria-label="Websites van Ketensamenwerking, scroll horizontaal"
          onKeyDown={onKeyDown}
        >
          {sites.map((site, index) => {
            const isCurrent = site.key === current;
            const label = `${index + 1} van ${sites.length}: ${siteName(site)}`;
            if (site.key === "platform" && platformSlide) {
              return (
                <div
                  key={site.key}
                  className="ecosystem-slide ecosystem-card ecosystem-card--platform"
                  role="group"
                  aria-roledescription="dia"
                  aria-label={label}
                >
                  <div className="ecosystem-card__inner">{platformSlide}</div>
                </div>
              );
            }
            return (
              <div
                key={site.key}
                className={`ecosystem-slide ecosystem-card ecosystem-card--${site.key}${isCurrent ? " is-current" : ""}`}
                role="group"
                aria-roledescription="dia"
                aria-label={label}
              >
                <div className="ecosystem-card__inner">
                  <header className="ecosystem-card__header">
                    <img
                      className="ecosystem-card__emblem"
                      src={emblem}
                      alt=""
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="ecosystem-card__brand">
                      <span className="ecosystem-card__eyebrow">{site.eyebrow}</span>
                      <h3 className="ecosystem-card__name">
                        {site.name.map(([text, accent], partIndex) =>
                          accent ? (
                            <span key={partIndex} className="is-accent">
                              {text}
                            </span>
                          ) : (
                            <span key={partIndex}>{text}</span>
                          ),
                        )}
                      </h3>
                    </div>
                  </header>
                  <div className="ecosystem-card__body">
                    {site.slideTitle ? (
                      <h3 className="ecosystem-slide__title">{site.slideTitle}</h3>
                    ) : null}
                    <p className="ecosystem-card__text">{site.text}</p>
                    <div className="ecosystem-card__blocks">
                      {site.blocks.map((block) => (
                        <div key={block.title} className="ecosystem-card__block">
                          <p className="ecosystem-card__block-title">{block.title}</p>
                          <p className="ecosystem-card__block-text">{block.text}</p>
                        </div>
                      ))}
                    </div>
                    {isCurrent ? (
                      <p className="ecosystem-card__here">
                        <MapPin className="h-4 w-4" aria-hidden />U bent hier
                      </p>
                    ) : (
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ecosystem-card__cta"
                      >
                        {site.cta}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                        <span className="sr-only">(opent in een nieuw tabblad)</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="ecosystem__dots" hidden={!state.overflow}>
        {sites.map((site, index) => (
          <button
            key={site.key}
            type="button"
            className="ecosystem__dot"
            aria-controls="ecosystem-track"
            aria-label={`Toon ${siteName(site)}`}
            aria-current={state.index === index ? "true" : undefined}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </section>
  );
}
