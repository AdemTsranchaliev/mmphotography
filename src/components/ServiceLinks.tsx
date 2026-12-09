import Image from "next/image";
import Link from "next/link";
import { servicePages } from "@/data/services";

export function ServiceLinks() {
  return (
    <section className="px-5 pb-10 sm:px-6 sm:pb-16 md:px-10 md:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 max-w-xl sm:mb-8 md:mb-10">
          <p className="text-[0.7rem] tracking-[0.28em] text-brown uppercase">
            Какво снимаме
          </p>
          <h2 className="mt-3 text-[1.7rem] leading-[1.1] font-light text-ink sm:text-[clamp(1.85rem,6vw,3rem)] sm:leading-[1.05]">
            Отворете страницата, която ви интересува
          </h2>
        </div>

        <div className="border-y border-line sm:grid sm:grid-cols-2 sm:gap-3 sm:border-0 lg:grid-cols-3">
          {servicePages.map((page) => (
            <Link
              key={page.slug}
              href={`/${page.slug}/`}
              className="group flex items-center gap-3 border-b border-line py-2.5 last:border-b-0 sm:relative sm:block sm:aspect-[3/4] sm:overflow-hidden sm:border-0 sm:py-0"
            >
              <div className="media-frame relative h-16 w-[4.75rem] shrink-0 overflow-hidden sm:absolute sm:inset-0 sm:h-auto sm:w-auto">
                <Image
                  src={page.image}
                  alt={page.alt}
                  fill
                  sizes="(max-width: 639px) 80px, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 hidden bg-gradient-to-t from-ink/80 via-ink/15 to-transparent sm:block" />
              </div>
              <div className="flex min-w-0 flex-1 items-center justify-between gap-3 sm:absolute sm:inset-x-0 sm:bottom-0 sm:block sm:p-5">
                <p className="text-[1.05rem] font-light text-ink sm:text-2xl sm:text-champagne">
                  {page.label}
                </p>
                <p className="mt-1 hidden text-[0.65rem] tracking-[0.14em] text-champagne/75 uppercase sm:block">
                  Виж страницата
                </p>
                <span className="text-brown sm:hidden" aria-hidden="true">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
