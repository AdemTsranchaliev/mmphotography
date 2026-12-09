import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";

const reasons = [
  {
    n: "01",
    title: "Истински емоции",
    text: "Не гоним поза. Търсим смеха, погледа и мига, който после не се повтаря.",
  },
  {
    n: "02",
    title: "Вашият ритъм",
    text: "Сватба, кръщене, бал или тиха сесия — подходът е ваш, не по шаблон.",
  },
  {
    n: "03",
    title: "Кадри завинаги",
    text: "Снимки, които се подаряват, разглеждат се и пак ви карат да се усмихнете.",
  },
] as const;

export function Why() {
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-4 sm:gap-6 lg:grid-cols-12">
        <div className="media-frame reveal relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:col-span-5 lg:aspect-auto lg:min-h-[640px]">
          <Image
            src={asset("/images/personalni-1.jpg")}
            alt="Персонална фотосесия на M&M Photography"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-[center_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          <p className="absolute right-5 bottom-5 left-5 font-script text-[clamp(2.2rem,8vw,3.4rem)] leading-none text-champagne sm:right-6 sm:bottom-6 sm:left-6">
            in pixels
          </p>
        </div>

        <div className="reveal flex flex-col justify-between bg-beige/40 px-5 py-7 sm:px-10 sm:py-12 lg:col-span-7">
          <div>
            <p className="text-[0.7rem] tracking-[0.28em] text-brown uppercase">
              Защо да изберете нас
            </p>
            <h2 className="mt-4 max-w-xl text-[clamp(1.9rem,7vw,3.5rem)] leading-[1.05] font-light text-ink">
              Топли кадри с характер — за хората, не за декора.
            </h2>
          </div>

          <ol className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-3 sm:gap-8">
            {reasons.map((reason) => (
              <li key={reason.n}>
                <p className="font-script text-3xl text-sage">{reason.n}</p>
                <h3 className="mt-3 text-base font-medium text-ink">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brown">{reason.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="reveal mx-auto mt-4 grid max-w-7xl overflow-hidden bg-sage text-ink sm:mt-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col justify-between gap-8 px-5 py-9 sm:px-12 sm:py-14">
          <p className="text-[0.7rem] tracking-[0.28em] uppercase">Подарък</p>
          <div>
            <p className="font-script text-[clamp(2.4rem,9vw,4.2rem)] leading-[0.9]">
              a photoshoot
            </p>
            <h2 className="mt-4 max-w-xl text-[clamp(1.35rem,5vw,2.15rem)] leading-snug font-light">
              Празниците наближават, а с тях идва и перфектният момент да подариш
              фотосесия на любим човек.
            </h2>
          </div>
          <Link href="#contact" className="btn-primary w-fit">
            Подари сесия
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="media-frame relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:min-h-full">
          <Image
            src={asset("/images/featured-2.jpg")}
            alt="Портрет от M&M Photography"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
