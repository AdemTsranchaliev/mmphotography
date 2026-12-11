import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { aboutImage } from "@/data/works";

export function Hero() {
  return (
    <section className="bg-bg px-0 pt-[calc(4.15rem+env(safe-area-inset-top))] pb-0 sm:px-4 sm:pb-4 md:pt-24">
      <SiteHeader variant="solid" />

      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 overflow-hidden lg:min-h-[calc(100svh-7rem)] lg:grid-cols-2">
        <div className="media-frame relative h-[62svh] w-full sm:h-[48svh] lg:h-auto lg:min-h-[32rem]">
          <Image
            src={aboutImage}
            alt="Мартин и Мария — M&M Photography"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[center_16%]"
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
          <div className="mx-auto mt-3 max-w-md space-y-2.5 text-left text-[0.92rem] leading-relaxed font-light text-beige sm:mx-0 sm:mt-6 sm:space-y-3 sm:text-[0.98rem]">
            <p>
              Двойка както в работата, така и в живота — двама души, които
              вярват, че най-хубавите истории не се разказват с думи, а с
              емоции.
            </p>
            <p>
              Обичаме да пътуваме, да изкачваме върхове и да търсим красотата в
              малките детайли. Именно това ни вдъхновява и зад обектива — да
              създаваме кадри, които изглеждат естествени, неподправени,
              истински и впечатляващи.
            </p>
            <p>
              За нас фотографията е среща с нови, прекрасни хора, доверие и
              усещане. А най-голямото ни вдъхновение винаги са искрените моменти.
            </p>
            <p>
              Подходът ни при всеки е индивидуален, но резултатът е винаги
              еднакъв — уловени спомени до най-малкия детайл, които остават
              завинаги и връщат усмивките и емоциите на деня, когато и да ги
              погледнете.
            </p>
          </div>

          <p className="mt-4 text-sm font-light tracking-wide text-beige sm:mt-8">
            Мартин Митков
            <span className="mx-2 text-sage" aria-hidden="true">
              ·
            </span>
            Мария Миткова
          </p>

          <div className="mt-4 sm:mt-8">
            <Link href="/kontakti/" className="btn-light w-full sm:w-auto">
              Контакти
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
