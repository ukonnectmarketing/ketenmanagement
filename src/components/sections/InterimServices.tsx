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

// Copy supplied by Marcel Noordhuis (24 December 2026, revised 28 December 2026).
const TOPICS: { title: string; body: ReactNode }[] = [
  {
    title: "Organisatieontwikkeling en verandermanagement",
    body: (
      <p>
        De afgelopen jaren heeft Marcel diverse organisaties ondersteund bij het herontwerpen van
        organisatiestructuren, het inrichten van nieuwe afdelingen en het begeleiden van medewerkers
        naar nieuwe rollen en verantwoordelijkheden.
      </p>
    ),
  },
  {
    title: "Verbetering van onderhouds- en vastgoedprocessen",
    body: (
      <>
        <p>
          Een belangrijk deel van zijn werkzaamheden richt zich op het optimaliseren van
          onderhouds-, beheer- en technisch assetmanagementprocessen. Daarbij werkt hij in
          samenwerking met inhoudsdeskundigen en uitvoeringsteams aan de verbetering van de
          volledige onderhoudsketen: van beleidsvorming en planning tot uitvoering, monitoring en
          evaluatie.
        </p>
        <p>Concrete voorbeelden hiervan zijn:</p>
        <Bullets
          items={[
            "Het herinrichten van de volledige MJOB-cyclus en de daarbij ondersteunende processen en systemen.",
            "Het verbeteren van de integrale onderhoudsplanning en uitvoeringscoördinatie.",
            "Het professionaliseren van dagelijks onderhoud en het vergroten van de beheersbaarheid van onderhoudsprocessen.",
            "Het beter benutten van inspectiedata voor sturing en besluitvorming.",
          ]}
        />
        <p>
          Zijn aanpak kenmerkt zich door het combineren van inhoudelijke kennis van vastgoed en
          onderhoud met procesdenken, verandermanagement en datagedreven sturing. Dit in nauwe
          samenwerking met een multidisciplinair team van uitvoeringsexperts en inhoudsdeskundigen
          uit de bestaande organisatie.
        </p>
      </>
    ),
  },
  {
    title: "Ketensamenwerking",
    body: (
      <>
        <p>
          Marcel geldt als specialist op het gebied van Ketensamenwerking. Hij helpt organisaties
          (indien nodig in samenwerking met inhoudsdeskundigen) bij vraagstukken rondom:
        </p>
        <Bullets
          items={[
            "Selectie van strategische partners.",
            "Definiëren van (win-win) doelstellingen.",
            "Ontwikkelen en uitvoeren (managen) van implementatieprogramma’s.",
            "Het betrekken van partners bij TCO-optimalisatie.",
            "Meten van prestaties & dashboarding.",
            "Het introduceren van continu verbeteren.",
            "Het mede ontwikkelen van incentivesystemen (win-win).",
            "Het evalueren en verbeteren van bestaande samenwerkingsverbanden.",
            "Het doorlichten (en verbeteren) van de zachte kant van samenwerken.",
          ]}
        />
      </>
    ),
  },
  {
    title: "Data, dashboarding en prestatiesturing",
    body: (
      <>
        <p>
          Marcel heeft uitgebreide ervaring opgebouwd met datagedreven sturing. Zo was hij in het
          verleden verantwoordelijk voor de portefeuille besturing &amp; beheersing, IT en Analyse
          &amp; Advies. Ook gaf hij richting aan de ontwikkeling van een Power
          BI-dashboardingomgeving waarmee het mogelijk werd integraal inzicht te krijgen in
          prestaties op tijd, geld, kwaliteit en productie-aantallen.
        </p>
        <p>
          Ook in recente opdrachten ligt een sterke focus op vastgoeddata, datakwaliteit,
          informatievoorziening, rapportages en managementdashboards die bestuurders en managers
          ondersteunen bij het nemen van onderbouwde beslissingen.
        </p>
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
                  Interim Directeur | Interim Manager | Vastgoed | Onderhoud | Kwartiermaker |
                  Organisatieontwikkeling | Programmamanager Ketensamenwerking &amp; RGS
                </p>
              </div>
            </div>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-soft">
              <p>
                Om vanuit een goed onderbouwde theoretische basis te komen tot praktische
                succesvolle invulling is het ook mogelijk onze interim-management diensten in te
                huren.
              </p>
              <p>
                Hierbij ontwikkelen we niet alleen samen het implementatieplan maar zorgen wij er
                samen met u, ook voor dat deze wordt uitgevoerd zoals deze bedoeld is. We zien
                namelijk nog te vaak, dat dergelijke plannen na de contractondertekening in een lade
                verdwijnen en alle aandacht uitgaat naar de bouwopgave maar niet naar de uitvoering
                van het implementatieprogramma Ketensamenwerking/RGS. Met als gevolg dat partijen
                niet tot de prestatiedoorbraken komen die mogelijk zijn door de implementatie van
                Ketensamenwerking/RGS. Marcel Noordhuis kan u als interim kwartiermaker of
                programmamanager helpen daar wel voldoende en blijvende aandacht aan te geven.
              </p>
              <p>
                Hij is een ervaren interimmanager die gedurende zijn loopbaan met name binnen
                woningcorporaties, bouw- en installatiebedrijven leiding heeft gegeven aan
                omvangrijke verbeterprogramma&apos;s waarin organisatieontwikkeling,
                procesoptimalisatie, professionalisering van de bedrijfsvoering en het versterken
                van (in- en externe) samenwerking centraal stonden.
              </p>
              <p>
                De rode draad in zijn werkzaamheden is het vertalen van de strategie naar de
                uitvoering. Daarbij opereert hij vaak in omgevingen waarin organisaties grote
                transities doormaken, nieuwe samenwerkingsvormen moeten ontwikkelen of hun sturings-
                en onderhoudsprocessen moeten professionaliseren. Marcel wordt veelvuldig ingezet om
                structuur aan te brengen, mensen mee te nemen in verandering en blijvende
                verbeteringen te realiseren.
              </p>
            </div>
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
