import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { SiteHeader } from "@/components/SiteHeader";
import {
  aboutAltImage,
  aboutImage,
  photographersHero,
} from "@/data/works";
import { asset } from "@/lib/asset";

const portrait = asset("/images/bal-1.jpg");

export function Hero() {
  return (
    <section className="relative bg-bg px-3 pb-3 pt-[5.5rem] md:px-4 md:pb-4 md:pt-24">
      <SiteHeader variant="solid" />

      <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-2 sm:gap-2.5 md:gap-3 lg:min-h-[calc(100svh-7.25rem)] lg:grid-cols-12 lg:grid-rows-6">
        <div className="relative col-span-2 flex flex-col justify-between gap-8 overflow-hidden bg-ink px-5 py-8 text-champagne sm:gap-10 sm:px-8 sm:py-10 lg:col-span-5 lg:col-start-1 lg:row-span-6 lg:row-start-1 lg:px-11 lg:py-12">
          <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(156,160,133,0.35),transparent_68%)]" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(201,181,161,0.16),transparent_70%)]" />

          <div className="relative flex items-center gap-3">
            <BrandMark className="h-10 w-12 text-sage sm:h-11 sm:w-14" />
            <p className="text-[0.65rem] tracking-[0.28em] text-beige uppercase sm:text-[0.68rem] sm:tracking-[0.32em]">
              Martin &amp; Maria
            </p>
          </div>

          <div className="relative">
            <h1 className="font-script text-[clamp(3.6rem,14vw,6.6rem)] leading-[0.82] text-champagne">
              M&amp;M
              <span className="mt-1 block text-[0.48em] leading-none">Photography</span>
            </h1>
            <p className="mt-5 text-[0.68rem] tracking-[0.28em] text-sage uppercase sm:mt-7 sm:text-[0.72rem] sm:tracking-[0.34em]">
              Capturing moments in pixels
            </p>
            <p className="mt-4 max-w-sm text-[0.98rem] leading-relaxed font-light text-beige sm:mt-5 sm:text-[1.02rem]">
              Запазете миговете, които ви карат да се усмихвате.
            </p>
          </div>

          <div className="relative flex flex-wrap items-center gap-3">
            <Link href="#works" className="btn-light">
              Портфолио
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="#contact" className="btn-ghost">
              Запази дата
            </Link>
          </div>
        </div>

        <article className="media-frame group relative col-span-2 aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:col-span-4 lg:col-start-6 lg:row-span-4 lg:row-start-1 lg:aspect-auto lg:min-h-0">
          <Image
            src={aboutImage}
            alt="Мартин и Мария — M&M Photography"
            fill
            priority
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 34vw"
            className="hero-media object-cover object-[center_22%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/15" />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 md:p-7">
            <p className="text-[0.65rem] tracking-[0.24em] text-champagne/75 uppercase sm:text-[0.68rem] sm:tracking-[0.28em]">
              01 — любими
            </p>
            <p className="mt-2 max-w-[12ch] text-[clamp(1.45rem,5vw,2.35rem)] leading-[1.05] font-light text-champagne">
              Някои от нашите любими
            </p>
          </div>
        </article>

        <article className="media-frame relative col-span-1 aspect-[3/4] overflow-hidden lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:min-h-0">
          <Image
            src={photographersHero}
            alt="Мартин и Мария с камери"
            fill
            priority
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover object-[center_20%]"
          />
        </article>

        <article className="media-frame relative col-span-1 aspect-[3/4] overflow-hidden lg:col-span-3 lg:col-start-10 lg:row-span-4 lg:row-start-3 lg:aspect-auto lg:min-h-0 lg:rounded-t-[999px]">
          <Image
            src={portrait}
            alt="Абитуриентска фотосесия"
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
          <p className="absolute right-3 bottom-3 left-3 text-[0.6rem] tracking-[0.16em] text-champagne uppercase">
            Абитуриентски бал
          </p>
        </article>

        <article className="media-frame relative col-span-2 aspect-[16/10] overflow-hidden sm:aspect-[21/9] lg:col-span-4 lg:col-start-6 lg:row-span-2 lg:row-start-5 lg:aspect-auto lg:min-h-0">
          <Image
            src={aboutAltImage}
            alt="Екипът на M&M Photography"
            fill
            sizes="(max-width: 1024px) 100vw, 34vw"
            className="object-cover object-[center_18%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/35 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5 md:p-7">
            <p className="text-[0.65rem] tracking-[0.24em] text-champagne/75 uppercase sm:text-[0.68rem]">
              Защо ние
            </p>
            <p className="mt-1 font-script text-[clamp(1.8rem,6vw,3.1rem)] leading-[0.95] text-champagne sm:mt-2">
              Capturing moments
            </p>
            <p className="mt-1 text-sm font-light tracking-wide text-beige sm:mt-2">
              в пиксели — и в спомен.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
