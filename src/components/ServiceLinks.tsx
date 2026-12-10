import Link from "next/link";
import { CoverImage } from "@/components/SiteLayout";
import { servicePages } from "@/data/services";

export function ServiceLinks() {
  return (
    <section id="services" className="px-3 pb-10 sm:px-6 sm:pb-16 md:px-10 md:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 max-w-xl sm:mb-8 md:mb-10">
          <p className="text-[0.7rem] tracking-[0.28em] text-brown uppercase">
            Какво снимаме
          </p>
          <h2 className="mt-2 text-[1.55rem] leading-[1.12] font-light text-balance text-ink sm:mt-3 sm:text-[clamp(1.85rem,6vw,3rem)] sm:leading-[1.05]">
            Отворете страницата, която ви интересува
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
          {servicePages.map((page) => (
            <Link
              key={page.slug}
              href={`/${page.slug}/`}
              className="group relative block aspect-[3/4] overflow-hidden"
            >
              <div className="media-frame absolute inset-0">
                <CoverImage
                  slot={page.slug}
                  fallbackSrc={page.image}
                  fallbackAlt={page.alt}
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-[center_28%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                <p className="text-[1.05rem] leading-tight font-light text-champagne sm:text-2xl">
                  {page.label}
                </p>
                <p className="mt-1 hidden text-[0.65rem] tracking-[0.14em] text-champagne/75 uppercase sm:block">
                  Виж страницата
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
