import { SECTORS } from "@/content/site";
import { SectionLabel } from "@/components/ui/section-label";

export function SectorsGrid({
  as: Heading = "h2",
  description = "Organisaties die in complexe ketens samenwerken aan grote maatschappelijke en bouwopgaven. Onafhankelijk en sectoroverstijgend.",
}: {
  as?: "h1" | "h2";
  description?: string;
} = {}) {
  return (
    <section className="bg-surface">
      <div className="container-x section-y">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Opdrachtgevers</SectionLabel>
            <Heading
              className={`heading-rule mt-5 font-display font-semibold text-navy-deep ${
                Heading === "h1" ? "text-4xl md:text-5xl" : "text-3xl md:text-4xl"
              }`}
            >
              Voor wie werken wij?
            </Heading>
            <p className="mt-6 max-w-md text-base leading-relaxed text-slate-soft">{description}</p>
          </div>

          <ul className="grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline min-[360px]:grid-cols-2 lg:col-span-7">
            {SECTORS.map((s) => {
              const Icon = s.icon;
              return (
                <li
                  key={s.title}
                  className="flex flex-col items-start gap-3 bg-white p-3.5 sm:flex-row sm:items-center sm:p-5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-navy/5 text-navy">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-sm font-semibold text-navy-deep">{s.title}</span>
                </li>
              );
            })}
            <li className="flex items-center justify-center gap-3 bg-navy p-4 text-center text-xs font-semibold uppercase tracking-[0.12em] text-white/85 sm:p-5">
              + uw organisatie
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
