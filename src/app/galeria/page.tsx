import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { Footer } from "@/components/Footer";
import { GalleryGrid, GalleryTotal } from "@/components/GalleryGrid";
import { CoverImage } from "@/components/SiteLayout";
import { SiteHeader } from "@/components/SiteHeader";
import { galleryPhotos } from "@/data/gallery";
import { aboutImage } from "@/data/works";

export const metadata: Metadata = {
  title: "Галерия — M&M Photography",
  description:
    "Още снимки от сватби, кръщенета, балове, рождени дни, персонални и продуктова фотография.",
};

export default function GaleriaPage() {
  const cover =
    galleryPhotos.find((photo) => photo.category === "Сватба") ?? galleryPhotos[0];

  return (
    <main id="top" className="min-h-full">
      <SiteHeader variant="solid" />

      <section className="relative bg-bg px-3 pb-2 pt-[calc(4.15rem+env(safe-area-inset-top))] md:px-4 md:pb-4 md:pt-24">
        <div className="mx-auto grid max-w-[1600px] gap-2 overflow-hidden sm:gap-2.5 lg:min-h-[62svh] lg:grid-cols-12 lg:gap-0">
          <div className="relative flex flex-col justify-between gap-4 bg-ink px-4 py-5 text-champagne sm:gap-10 sm:px-10 sm:py-14 lg:col-span-5 lg:px-12">
            <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(156,160,133,0.35),transparent_68%)]" />

            <div className="relative hidden items-center gap-3 sm:flex">
              <BrandMark className="h-10 w-12 text-sage" />
              <p className="text-[0.68rem] tracking-[0.28em] text-beige uppercase">
                Portfolio
              </p>
            </div>

            <div className="relative">
              <p className="font-script text-[2.4rem] leading-[0.9] sm:text-[clamp(3rem,12vw,5.2rem)] sm:leading-[0.85]">
                Gallery
              </p>
              <h1 className="mt-2 max-w-[16ch] text-[1.55rem] leading-[1.1] font-light text-balance sm:mt-4 sm:max-w-[12ch] sm:text-[clamp(1.9rem,7vw,3.4rem)] sm:leading-[1.05]">
                Още кадри от нашите дни
              </h1>
              <p className="mt-3 max-w-sm text-sm leading-relaxed font-light text-beige sm:mt-5 md:text-base">
                <GalleryTotal /> снимки — сватби, кръщенета, балове,
                рождени дни, персонални и продуктова. Ако харесате нещо,{" "}
                <Link
                  href="/kontakti/"
                  className="text-sage underline-offset-4 hover:underline"
                >
                  пишете ни
                </Link>
                .
              </p>
            </div>

            <div className="relative hidden flex-wrap gap-x-5 gap-y-2 text-[0.65rem] tracking-[0.16em] text-beige uppercase sm:flex sm:gap-x-6 sm:text-[0.68rem] sm:tracking-[0.18em]">
              <span>Сватба</span>
              <span className="text-sage">·</span>
              <span>Бал</span>
              <span className="text-sage">·</span>
              <span>Семейни</span>
              <span className="text-sage">·</span>
              <span>Портрети</span>
            </div>
          </div>

          <div className="media-frame relative aspect-[16/8] sm:aspect-[16/11] lg:col-span-4 lg:aspect-auto lg:min-h-0">
            <CoverImage
              slot="gallery"
              fallbackSrc={cover.src}
              fallbackAlt={cover.alt}
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
          </div>

          <div className="media-frame relative hidden overflow-hidden lg:col-span-3 lg:block lg:min-h-0">
            <Image
              src={aboutImage}
              alt="Мартин и Мария"
              fill
              priority
              className="object-cover object-[center_20%]"
              sizes="25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            <p className="absolute right-5 bottom-5 left-5 font-script text-[2.2rem] leading-none text-champagne">
              in pixels
            </p>
          </div>
        </div>
      </section>

      <section className="px-3 pb-16 pt-4 sm:px-6 sm:pb-24 sm:pt-10 md:px-10 md:pb-32 md:pt-14">
        <div className="mx-auto max-w-7xl">
          <GalleryGrid />
        </div>
      </section>

      <Footer />
    </main>
  );
}
