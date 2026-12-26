import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { KnowledgeTeasers } from "@/components/sections/KnowledgeTeasers";
import { OwnPublications } from "@/components/sections/OwnPublications";
import { LinkedInFeed } from "@/components/sections/LinkedInFeed";
import { ContactCta } from "@/components/sections/ContactCta";
import { getKennishubPosts } from "@/lib/kennishub-posts";
import { getLinkedInPosts } from "@/lib/linkedin-posts";

export const Route = createFileRoute("/publicaties/")({
  head: () => ({
    meta: [
      { title: "Publicaties — Ketensamenwerking" },
      {
        name: "description",
        content:
          "Artikelen, publicaties en inzichten over ketensamenwerking, samenwerking in de bouw en implementatie van ketenprogramma's.",
      },
      { property: "og:title", content: "Publicaties" },
      { property: "og:description", content: "Inzichten over ketensamenwerking." },
      { property: "og:url", content: "/publicaties" },
    ],
    links: [{ rel: "canonical", href: "/publicaties" }],
  }),
  // Both lists are extras: the page must open even when they cannot be fetched.
  loader: async () => {
    const [articles, linkedInPosts] = await Promise.all([
      getKennishubPosts().catch(() => []),
      getLinkedInPosts().catch(() => []),
    ]);
    return { articles, linkedInPosts };
  },
  component: PublicatiesPage,
});

function PublicatiesPage() {
  const { articles: loaded, linkedInPosts } = Route.useLoaderData();
  const [retried, setRetried] = useState(loaded);
  const posts = loaded.length > 0 ? loaded : retried;

  // Right after a restart the server may answer before the articles are in: ask once more.
  useEffect(() => {
    if (loaded.length > 0) return;
    let active = true;
    const timer = window.setTimeout(() => {
      getKennishubPosts()
        .then((result) => active && setRetried(result))
        .catch(() => {});
    }, 2000);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [loaded]);

  return (
    <SiteShell>
      <OwnPublications />
      <KnowledgeTeasers posts={posts} />
      <LinkedInFeed posts={linkedInPosts} tone="surface" />
      <ContactCta />
    </SiteShell>
  );
}
