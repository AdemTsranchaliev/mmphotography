import Image from "next/image";
import { aboutAltImage, aboutImage, photographersHero } from "@/data/works";

const services = [
  "Сватби",
  "Кръщенета",
  "Рождени дни",
  "Абитуриентски балове",
  "Персонални",
  "Продуктова",
] as const;

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-24 md:px-10 md:py-32"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(160deg,#efe6da_0%,#f6efe4_48%,#c9b5a1_140%)]" />
      <div className="pointer-events-none absolute -right-24 top-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(156,160,133,0.28),transparent_68%)] blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-10 sm:gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div className="reveal grid grid-cols-2 gap-2 sm:gap-3">
          <div className="media-frame relative col-span-2 aspect-[5/4] overflow-hidden sm:aspect-[16/10]">
            <Image
              src={aboutImage}
              alt="Мартин и Мария — M&M Photography"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-[center_22%]"
            />
          </div>
          <div className="media-frame relative aspect-[3/4] overflow-hidden">
            <Image
              src={photographersHero}
              alt="Мартин и Мария с камери"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover object-[center_18%]"
            />
          </div>
          <div className="media-frame relative aspect-[3/4] overflow-hidden">
            <Image
              src={aboutAltImage}
              alt="Екипът на M&M Photography"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover object-[center_20%]"
            />
            <p className="absolute inset-x-0 bottom-0 bg-ink/80 px-3 py-2.5 text-xs leading-snug text-cream sm:px-4 sm:py-3 sm:text-sm">
              Партньори в работата и в живота.
            </p>
          </div>
        </div>

        <div className="reveal lg:pt-2">
          <p className="mb-3 text-[0.7rem] tracking-[0.28em] text-coral uppercase">
            За нас
          </p>
          <h2 className="text-[clamp(2.5rem,5vw,4.2rem)] leading-[0.95] font-light tracking-[-0.03em] text-ink">
            Мартин &amp; Мария
          </h2>
          <p className="mt-6 max-w-lg text-[1.05rem] leading-relaxed text-ink-soft">
            Ние сме Мартин и Мария. Обичаме да улавяме уникални моменти и емоции
            в спомени, които остават завинаги.
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
            Подходът ни е индивидуален за всеки човек — топъл, цветен и с
            внимание към детайла.
          </p>

          <div className="mt-10 flex flex-wrap gap-x-5 gap-y-3 border-t border-line pt-8 text-[0.72rem] tracking-[0.16em] text-ink-soft uppercase">
            {services.map((service) => (
              <span key={service} className="inline-flex items-center gap-2">
                <span className="text-coral" aria-hidden="true">
                  ●
                </span>
                {service}
              </span>
            ))}
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-8">
            <div>
              <dt className="text-[0.68rem] tracking-[0.18em] text-muted uppercase">
                Мартин
              </dt>
              <dd className="mt-2 text-2xl font-light text-ink">Митков</dd>
            </div>
            <div>
              <dt className="text-[0.68rem] tracking-[0.18em] text-muted uppercase">
                Мария
              </dt>
              <dd className="mt-2 text-2xl font-light text-ink">Славова</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
