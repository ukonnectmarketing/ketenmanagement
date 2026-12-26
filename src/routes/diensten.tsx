import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { SectionLabel } from "@/components/ui/section-label";
import { ContactCta } from "@/components/sections/ContactCta";
import { InterimServices } from "@/components/sections/InterimServices";
import { SERVICES, SERVICES_INTRO } from "@/content/site";

export const Route = createFileRoute("/diensten")({
  head: () => ({
    meta: [
      { title: "Diensten — Ketensamenwerking Interim & Advies" },
      {
        name: "description",
        content:
          "Ketenanalyse, strategie, partnerselectie, ketenregie, dashboarding en inspiratiesessies voor betere ketensamenwerking.",
      },
      { property: "og:title", content: "Diensten — Ketensamenwerking" },
      {
        property: "og:description",
        content: "Diensten voor analyse, strategie, ketenregie en metingen.",
      },
      { property: "og:url", content: "/diensten" },
    ],
    links: [{ rel: "canonical", href: "/diensten" }],
  }),
  component: DienstenPage,
});

function DienstenPage() {
  return (
    <SiteShell>
      <section className="border-b border-hairline bg-surface">
        <div className="container-x py-12 md:py-20">
          <SectionLabel>Diensten</SectionLabel>
          <h1 className="heading-rule mt-5 font-display text-4xl font-semibold text-navy-deep sm:hyphens-none md:text-5xl">
            Onze adviesdiensten
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed md:text-lg text-slate-soft">
            {SERVICES_INTRO.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-x section-y">
          <ul className="grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <li key={s.slug} id={s.slug} className="scroll-mt-24 bg-white p-6 lg:p-8">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-navy/5 text-navy">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="text-xs font-semibold text-orange">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-lg leading-snug lg:min-h-14 font-semibold text-navy-deep">
                    {s.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-soft">{s.short}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <InterimServices />
      <ContactCta />
    </SiteShell>
  );
}
