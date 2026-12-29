import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Linkedin, Repeat2 } from "lucide-react";
import marcelImage from "@/assets/Marcel.jpg";
import { SectionLabel } from "@/components/ui/section-label";
import { LinkedInButton } from "@/components/ui/linkedin-button";
import type { LinkedInPost } from "@/lib/linkedin-cache";
import { cn } from "@/lib/utils";

const controlClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/20 bg-white text-navy-deep transition-colors hover:border-navy hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function PostCard({ post }: { post: LinkedInPost }) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  // The image may already have failed before React was listening.
  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth === 0) setImageFailed(true);
  }, []);

  const showImage = !post.shared && post.image && !imageFailed;

  return (
    <li className="group relative flex w-[86%] shrink-0 snap-start flex-col rounded-lg border border-hairline bg-white p-5 transition-colors focus-within:border-navy hover:border-navy/40 sm:w-[calc((100%-1.5rem)/2)] md:p-6 lg:w-[calc((100%-3rem)/3)]">
      <div className="flex items-center gap-3">
        <img
          src={marcelImage}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-11 w-11 shrink-0 rounded-full border border-hairline object-cover object-top"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-navy-deep">Ketensamenwerking</p>
          <p className="mt-0.5 text-xs text-slate-soft">{post.dateLabel}</p>
        </div>
        <Linkedin
          className="h-5 w-5 shrink-0 self-start text-[#0A66C2] max-[359px]:hidden"
          aria-hidden
        />
      </div>

      <p
        className={cn(
          "mt-4 whitespace-pre-line break-words text-sm leading-6 text-slate-soft",
          showImage || post.shared ? "line-clamp-5" : "line-clamp-[12]",
        )}
      >
        {post.text}
      </p>

      <div className="mt-auto">
        {post.shared && (
          <div className="mt-4 rounded-md border border-hairline bg-surface p-4">
            <p className="flex items-center gap-2 text-xs font-semibold text-navy-deep">
              <Repeat2 className="h-4 w-4 shrink-0 text-orange" aria-hidden />
              <span className="truncate">{post.shared.author}</span>
            </p>
            <p
              className={cn(
                "mt-2 whitespace-pre-line break-words text-xs leading-5 text-slate-soft",
                // A short comment leaves room for more of the shared post.
                post.text.length < 90 ? "line-clamp-[8]" : "line-clamp-5",
              )}
            >
              {post.shared.text}
            </p>
          </div>
        )}
        {showImage && (
          <img
            ref={imageRef}
            src={post.image ?? undefined}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="mt-4 aspect-[16/9] w-full rounded-md bg-surface object-cover"
          />
        )}
        {/* The link covers the whole card. */}
        <a
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy-deep after:absolute after:inset-0 focus-visible:underline focus-visible:outline-none group-hover:text-orange"
        >
          Bekijk op LinkedIn
          <span className="sr-only">
            : bericht van {post.dateLabel} (opent in een nieuw tabblad)
          </span>
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </li>
  );
}

export function LinkedInFeed({
  posts,
  tone = "white",
}: {
  posts: LinkedInPost[];
  tone?: "white" | "surface";
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  // Start with the arrows in the HTML: adding them later pushes #interim-diensten down mid-scroll.
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const sync = () =>
      setEdges({
        start: track.scrollLeft <= 2,
        end: track.scrollLeft >= track.scrollWidth - track.clientWidth - 2,
      });
    const observer = new ResizeObserver(sync);
    observer.observe(track);
    track.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", sync);
    };
  }, [posts.length]);

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    const first = track?.firstElementChild;
    if (!track || !first) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const size = first.getBoundingClientRect().width + gap;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: (Math.round(track.scrollLeft / size) + direction) * size,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      className={`border-t border-hairline ${tone === "surface" ? "bg-surface" : "bg-white"}`}
      aria-labelledby="linkedin-heading"
    >
      <div className="container-x section-y">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>LinkedIn</SectionLabel>
            <h2
              id="linkedin-heading"
              className="heading-rule mt-5 font-display text-3xl font-semibold md:text-4xl"
            >
              Onze laatste updates op LinkedIn
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-soft">
              Volg onze laatste artikelen, inzichten en posts rechtstreeks vanaf LinkedIn.
            </p>
          </div>
          <LinkedInButton variant="solid" />
        </div>

        {posts.length > 0 && (
          <>
            <ul
              ref={trackRef}
              id="linkedin-track"
              className="relative -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:gap-6 sm:px-0 md:mt-12 [&::-webkit-scrollbar]:hidden"
            >
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </ul>
            {!(edges.start && edges.end) && (
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  className={cn(controlClass, edges.start && "opacity-40")}
                  aria-controls="linkedin-track"
                  aria-label="Vorige LinkedIn-berichten"
                  aria-disabled={edges.start}
                  onClick={() => step(-1)}
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden />
                </button>
                <button
                  type="button"
                  className={cn(controlClass, edges.end && "opacity-40")}
                  aria-controls="linkedin-track"
                  aria-label="Volgende LinkedIn-berichten"
                  aria-disabled={edges.end}
                  onClick={() => step(1)}
                >
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
