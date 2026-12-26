import type { ReactNode } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import marcelImage from "@/assets/Marcel.jpg";
import { SITE } from "@/content/site";
import { SectionLabel } from "@/components/ui/section-label";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-orange">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// Copy supplied by Marcel Noordhuis (24 December 2026).
const TOPICS: { title: string; body: ReactNode }[] = [
  {
    title: "Organisatieontwikkeling en verandermanagement",
    body: (
      <p>
        De afgelopen jaren heeft Marcel diverse organisaties ondersteund bij het herontwerpen van
        organisatiestructuren, het inrichten van nieuwe afdelingen en het begeleiden van medewerkers
        naar nieuwe rollen en verantwoordelijkheden. Zo vervult hij momenteel een sleutelrol bij de
        verdere professionalisering van het domein Onderhoud &amp; Duurzaamheid, waarbij hij
        meerdere interim-managementfuncties combineert met een kwartiermaker rol gericht op de
        verdere ontwikkeling van processen, teams en bedrijfsvoering.
      </p>
    ),
  },
  {
    title: "Verbetering van onderhouds- en vastgoedprocessen",
    body: (
      <>
        <p>
          Een belangrijk deel van zijn werkzaamheden richt zich op het optimaliseren van
          onderhouds-, beheer- en technisch assetmanagementprocessen. Daarbij werkt hij aan de
          verbetering van de volledige onderhoudsketen: van beleidsvorming en planning tot
          uitvoering, monitoring en evaluatie.
        </p>
        <p>Concrete voorbeelden hiervan zijn:</p>
        <Bullets
          items={[
            "Het herinrichten van de volledige MJOB-cyclus en de daarbij ondersteunende processen en systemen.",
            "Het verbeteren van de integrale onderhoudsplanning en uitvoeringscoördinatie.",
            "Het professionaliseren van dagelijks onderhoud en het vergroten van de beheersbaarheid van onderhoudsprocessen.",
            "Het introduceren van inspectiemethodieken en het beter benutten van inspectiedata voor sturing en besluitvorming.",
          ]}
        />
        <p>
          Zijn aanpak kenmerkt zich door het combineren van inhoudelijke kennis van vastgoed en
          onderhoud met procesdenken, verandermanagement en datagedreven sturing. Dit in nauwe
          samenwerking met de bestaande teamleden, zodat zij zoveel mogelijk geholpen worden zelf de
          werkzaamheden uit te gaan voeren.
        </p>
      </>
    ),
  },
  {
    title: "Ketensamenwerking",
    body: (
      <>
        <p>
          Marcel geldt als specialist op het gebied van ketensamenwerking. Hij helpt organisaties
          bij vraagstukken rondom:
        </p>
        <Bullets
          items={[
            "Strategieontwikkeling.",
            "Organisatie- en procesinrichting.",
            "Samenwerkingsvormen en governance.",
            "Prestatiesturing.",
            "Dashboarding en monitoring.",
            "Cultuur, gedrag en leiderschap binnen samenwerkingsverbanden.",
          ]}
        />
      </>
    ),
  },
  {
    title: "Data, dashboarding en prestatiesturing",
    body: (
      <p>
        Naast organisatie- en procesverbetering heeft Marcel uitgebreide ervaring opgebouwd met
        data-gedreven sturing. Bij Breman was hij onder meer verantwoordelijk voor de portefeuille
        Besturing &amp; Beheersing, IT en Analyse &amp; Advies. Tevens gaf hij richting aan de
        ontwikkeling van een webgebaseerde Power BI-dashboardomgeving waarmee opdrachtgevers en
        werkmaatschappijen integraal inzicht kregen in prestaties op tijd, geld, kwaliteit,
        productie en contractafspraken. Deze omgeving groeide vervolgens uit tot de standaard binnen
        de organisatie. Ook in recente opdrachten ligt een sterke focus op vastgoeddata,
        datakwaliteit, informatievoorziening, rapportages en managementdashboards die bestuurders en
        managers ondersteunen bij het nemen van onderbouwde beslissingen.
      </p>
    ),
  },
  {
    title: "Leiderschap en gerealiseerde resultaten",
    body: (
      <>
        <p>
          Gedurende zijn loopbaan heeft Marcel leidinggegeven aan uiteenlopende teams, afdelingen en
          programma&apos;s. Daarbij beweegt hij zich gemakkelijk tussen directieniveau,
          managementniveau en operationele uitvoeringsorganisaties. Zijn kracht ligt in het
          combineren van inhoudelijke deskundigheid met bestuurlijke sensitiviteit en een sterk
          vermogen om mensen en organisaties in beweging te krijgen.
        </p>
        <p>De resultaten die uit zijn profiel nadrukkelijk naar voren komen zijn onder andere:</p>
        <Bullets
          items={[
            "Het succesvol ontwerpen en implementeren van nieuwe organisatiestructuren.",
            "Het professionaliseren van onderhouds-, beheer- en assetmanagementprocessen.",
            "Het realiseren van betere samenwerking tussen afdelingen, organisaties en ketenpartners.",
            "Het ontwikkelen van datagedreven stuurinformatie en dashboarding.",
            "Het begeleiden van grote verandertrajecten binnen woningcorporaties, installatiebedrijven en vastgoedorganisaties.",
          ]}
        />
      </>
    ),
  },
];

export function InterimServices() {
  return (
    <section id="interim-management" className="scroll-mt-24 bg-white">
      <div className="container-x section-y">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionLabel>Interim-management</SectionLabel>
            <h2 className="heading-rule mt-5 font-display text-3xl font-semibold md:text-4xl">
              Onze interim-management diensten
            </h2>
            <div className="mt-8 flex items-center gap-4">
              <img
                src={marcelImage}
                alt=""
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                className="h-16 w-16 shrink-0 rounded-full border border-hairline object-cover object-top"
              />
              <div>
                <p className="font-display text-lg font-semibold leading-snug text-navy-deep">
                  Dr.ing. Marcel Noordhuis
                </p>
                <p className="mt-0.5 text-sm text-slate-soft">
                  Interim-directeur, manager en kwartiermaker
                </p>
              </div>
            </div>
            <p className="mt-5 text-base leading-relaxed text-slate-soft">
              Marcel Noordhuis is een ervaren interim-directeur, manager en kwartiermaker die
              gedurende zijn loopbaan met name binnen woningcorporaties, bouw- en
              installatiebedrijven leiding heeft gegeven aan omvangrijke verbeterprogramma&apos;s
              waarin organisatieontwikkeling, procesoptimalisatie, professionalisering van de
              bedrijfsvoering en het versterken van (in- en externe) samenwerking centraal stonden.
              De rode draad in zijn werkzaamheden is het verbinden van strategie en uitvoering.
              Daarbij opereert hij vaak in omgevingen waarin organisaties grote transities
              doormaken, nieuwe samenwerkingsvormen moeten ontwikkelen of hun sturings- en
              onderhoudsprocessen moeten professionaliseren. Marcel wordt veelvuldig ingezet om
              structuur aan te brengen, mensen mee te nemen in verandering en blijvende
              verbeteringen te realiseren.
            </p>
          </div>

          <div className="lg:col-span-7">
            {/* Native details: the full copy is in the HTML and opens without JavaScript. */}
            <div className="divide-y divide-hairline border-y border-hairline">
              {TOPICS.map((topic, index) => (
                <details key={topic.title} open={index === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 md:py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                    <h3 className="font-display text-base font-semibold leading-snug text-navy-deep group-hover:text-navy md:text-lg">
                      {topic.title}
                    </h3>
                    <Plus
                      className="h-5 w-5 shrink-0 text-orange transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                      aria-hidden
                    />
                  </summary>
                  <div className="space-y-4 pb-7 text-base leading-relaxed text-slate-soft lg:pr-10">
                    {topic.body}
                  </div>
                </details>
              ))}
            </div>
            <a
              href={SITE.linkedinMarcel}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center sm:inline-flex md:mt-8 gap-2 rounded-md border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy-deep transition-colors hover:border-navy"
            >
              Bekijk het LinkedIn-profiel van Marcel
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
