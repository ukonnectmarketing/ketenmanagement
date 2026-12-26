import { SERVICES, SERVICES_INTRO } from "@/content/site";
import { SectionLabel } from "@/components/ui/section-label";

export function ServicesGrid() {
  return (
    <section className="bg-surface">
      <div className="container-x section-y">
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <SectionLabel>Diensten</SectionLabel>
            <h2 className="heading-rule mt-5 font-display text-3xl font-semibold md:text-4xl">
              Onze adviesdiensten
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-slate-soft md:col-span-7 md:pt-12">
            {SERVICES_INTRO.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <ul className="mt-8 grid md:mt-14 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <li
                key={s.slug}
                className="group relative bg-white p-6 lg:p-8 transition-colors hover:bg-surface"
              >
                <span
                  className="absolute inset-y-0 left-0 w-0.5 bg-orange opacity-0 transition-opacity group-hover:opacity-100"
                  aria-hidden
                />
                <div className="flex items-center gap-4 sm:block">
                  <span className="inline-flex h-11 shrink-0 w-11 items-center justify-center rounded-md bg-navy/5 text-navy transition-colors group-hover:bg-orange/10 group-hover:text-orange">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="font-display text-lg font-semibold leading-snug text-navy-deep sm:mt-6 lg:min-h-14">
                    {s.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-soft">{s.short}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
