import { CLIENT_LOGOS } from "@/content/site";

export function ClientLogosGrid() {
  return (
    <section className="bg-surface" aria-label="Logo's van opdrachtgevers">
      <div className="container-x -mt-4 pb-14 md:-mt-8 md:pb-24">
        <ul className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
          {CLIENT_LOGOS.map((logo) => (
            <li
              key={logo.name}
              className="flex h-20 w-[calc((100%-1rem)/3)] items-center justify-center rounded-lg border border-hairline bg-white p-3 sm:h-24 sm:w-[calc((100%-1.5rem)/3)] sm:p-4 md:h-28 md:w-[calc((100%-4rem)/5)] md:p-5 lg:w-[calc((100%-5rem)/6)]"
            >
              <img
                src={logo.src}
                alt={logo.name}
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-full object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
