import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { aboutImage } from "@/data/works";

export function Hero() {
  return (
    <section className="bg-bg px-3 pt-[calc(4.15rem+env(safe-area-inset-top))] pb-3 md:px-4 md:pt-24 md:pb-4">
      <SiteHeader variant="solid" />

      <div className="mx-auto grid max-w-[1400px] overflow-hidden lg:min-h-[calc(100svh-7rem)] lg:grid-cols-2">
        <div className="media-frame relative aspect-[2/3] max-h-[70svh] sm:aspect-[5/4] sm:max-h-[52svh] lg:aspect-auto lg:max-h-none lg:min-h-[32rem]">
          <Image
            src={aboutImage}
            alt="Мартин и Мария — M&M Photography"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center lg:object-[center_22%]"
          />
        </div>

        <div
          id="about"
          className="flex flex-col justify-center bg-ink px-4 py-5 text-center text-champagne sm:px-10 sm:py-14 sm:text-left lg:px-14"
        >
          <p className="text-[0.68rem] tracking-[0.28em] text-sage uppercase">
            За нас
          </p>
          <h1 className="mt-2 font-script text-[2.35rem] leading-[0.95] sm:mt-4 sm:text-[clamp(3.2rem,10vw,5.4rem)] sm:leading-[0.85]">
            Мартин &amp; Мария
          </h1>
          <p className="mx-auto mt-3 max-w-md text-[0.95rem] leading-relaxed font-light text-beige sm:mx-0 sm:mt-6 sm:text-[1.02rem]">
            Ние сме Мартин и Мария. Обичаме да улавяме уникални моменти и емоции
            в спомени, които остават завинаги.
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed font-light text-beige/80 sm:mx-0 sm:mt-3">
            Подходът ни е индивидуален за всеки човек — топъл, цветен и с
            внимание към детайла.
          </p>

          <p className="mt-3 text-sm font-light tracking-wide text-beige sm:mt-8">
            Мартин Митков
            <span className="mx-2 text-sage" aria-hidden="true">
              ·
            </span>
            Мария Славова
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
            <Link href="/galeria/" className="btn-light w-full sm:w-auto">
              Галерия
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/kontakti/" className="btn-ghost w-full sm:w-auto">
              Контакти
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
