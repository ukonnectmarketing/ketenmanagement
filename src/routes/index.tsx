import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { Hero } from "@/components/sections/Hero";
import { NextEventWidget } from "@/components/sections/NextEventWidget";
import { ClientLogosGrid } from "@/components/sections/ClientLogosGrid";
import { AuthorityPillars } from "@/components/sections/AuthorityPillars";
import { LinkedInFeed } from "@/components/sections/LinkedInFeed";
import { InterimServices } from "@/components/sections/InterimServices";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { MetingenBand } from "@/components/sections/MetingenBand";
import { OwnPublications } from "@/components/sections/OwnPublications";
import { SectorsGrid } from "@/components/sections/SectorsGrid";
import { ContactCta } from "@/components/sections/ContactCta";
import { getLinkedInPosts } from "@/lib/linkedin-posts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ketensamenwerking Interim & Advies — Expert ketensamenwerking" },
      {
        name: "description",
        content:
          "dr.ing. Marcel Noordhuis helpt bouw, vastgoed en corporaties om ketensamenwerking meetbaar, bestuurbaar en resultaatgericht te maken.",
      },
      { property: "og:title", content: "Ketensamenwerking Interim & Advies" },
      {
        property: "og:description",
        content: "Van analyse naar succesvolle implementatie van ketensamenwerking.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  // The posts are an extra: the page must open even when they cannot be fetched.
  loader: () => getLinkedInPosts().catch(() => []),
  component: HomePage,
});

function HomePage() {
  const linkedInPosts = Route.useLoaderData();
  return (
    <SiteShell>
      <Hero />
      <AuthorityPillars />
      <SectorsGrid />
      <ClientLogosGrid />
      <LinkedInFeed posts={linkedInPosts} />
      <ServicesGrid />
      <InterimServices />
      <MetingenBand />
      <OwnPublications swipe />
      <NextEventWidget />
      <ContactCta />
    </SiteShell>
  );
}
