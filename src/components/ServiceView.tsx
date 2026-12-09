import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { GalleryGrid } from "@/components/GalleryGrid";
import { SiteHeader } from "@/components/SiteHeader";
import { servicePages, type ServicePage } from "@/data/services";

export function ServiceView({ page }: { page: ServicePage }) {
  return (
    <main id="top">
      <SiteHeader variant="solid" />

      <section className="px-5 pt-28 pb-2 md:px-10 md:pt-32">
        <div className="mx-auto grid max-w-7xl items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-[0.7rem] tracking-[0.28em] text-brown uppercase">
              Заснемаме
            </p>
            <h1 className="mt-3 text-[clamp(2.4rem,8vw,4.4rem)] leading-[0.95] font-light text-ink">
              {page.title}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
              {page.lead}
            </p>
            <Link href="/kontakti/" className="btn-primary mt-7">
              Запази дата
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="media-frame relative hidden aspect-[5/4] overflow-hidden lg:block">
            <Image
              src={page.image}
              alt={page.alt}
              fill
              priority
              sizes="40vw"
              className="object-cover"
            />
          </div>
        </div>

        <nav
          aria-label="Видове фотография"
          className="mx-auto mt-8 flex max-w-7xl gap-2 overflow-x-auto pb-2"
        >
          {servicePages.map((item) => {
            const current = item.slug === page.slug;
            return (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                aria-current={current ? "page" : undefined}
                className={`shrink-0 border px-3.5 py-2 text-[0.68rem] tracking-[0.14em] uppercase ${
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
            className="shrink-0 border border-line px-3.5 py-2 text-[0.68rem] tracking-[0.14em] text-brown uppercase hover:border-sage hover:text-ink"
          >
            Всички
          </Link>
        </nav>
      </section>

      <section className="px-5 pt-6 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto max-w-7xl">
          <GalleryGrid category={page.category} />
        </div>
      </section>

      <Footer />
    </main>
  );
}
