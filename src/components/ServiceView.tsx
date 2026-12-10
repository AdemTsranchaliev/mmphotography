import Link from "next/link";
import { Footer } from "@/components/Footer";
import { GalleryGrid } from "@/components/GalleryGrid";
import { CoverImage } from "@/components/SiteLayout";
import { SiteHeader } from "@/components/SiteHeader";
import { servicePages, type ServicePage } from "@/data/services";

export function ServiceView({ page }: { page: ServicePage }) {
  return (
    <main id="top">
      <SiteHeader variant="solid" />

      <section className="px-3 pt-[calc(4.15rem+env(safe-area-inset-top))] pb-2 sm:px-6 sm:pt-28 md:px-10 md:pt-32">
        <div className="mx-auto grid max-w-7xl items-end gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          <div>
            <p className="text-[0.7rem] tracking-[0.28em] text-brown uppercase">
              Заснемаме
            </p>
            <h1 className="mt-2 text-[2.15rem] leading-[1.02] font-light text-ink sm:mt-3 sm:text-[clamp(2.4rem,8vw,4.4rem)] sm:leading-[0.95]">
              {page.title}
            </h1>
            <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-muted sm:mt-4 sm:text-base">
              {page.lead}
            </p>
            <Link href="/kontakti/" className="btn-primary mt-5 w-full sm:mt-7 sm:w-auto">
              Запази дата
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="media-frame relative hidden aspect-[5/4] overflow-hidden lg:block">
            <CoverImage
              slot={page.slug}
              fallbackSrc={page.image}
              fallbackAlt={page.alt}
              priority
              sizes="40vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="relative mx-auto mt-5 max-w-7xl sm:mt-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-bg to-transparent"
          />
          <nav
            aria-label="Видове фотография"
            className="category-rail flex gap-2 overflow-x-auto pb-1"
          >
            {servicePages.map((item) => {
              const current = item.slug === page.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  aria-current={current ? "page" : undefined}
                  className={`inline-flex min-h-11 shrink-0 items-center border px-3.5 text-[0.68rem] tracking-[0.12em] uppercase ${
                    current
                      ? "border-ink bg-ink text-champagne"
                      : "border-line text-brown hover:border-sage hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/galeria/"
              className="inline-flex min-h-11 shrink-0 items-center border border-line px-3.5 text-[0.68rem] tracking-[0.12em] text-brown uppercase hover:border-sage hover:text-ink"
            >
              Всички
            </Link>
          </nav>
        </div>
      </section>

      <section className="px-3 pt-4 pb-16 sm:px-6 sm:pt-6 md:px-10 md:pb-28">
        <div className="mx-auto max-w-7xl">
          <GalleryGrid category={page.category} />
        </div>
      </section>

      <Footer />
    </main>
  );
}
