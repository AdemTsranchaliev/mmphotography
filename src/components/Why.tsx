import Link from "next/link";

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
    <section className="px-4 py-8 sm:px-6 sm:py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-[0.7rem] tracking-[0.28em] text-brown uppercase">
          Защо да изберете нас
        </p>
        <h2 className="mt-2 max-w-2xl text-[1.55rem] leading-[1.12] font-light text-balance text-ink sm:mt-4 sm:text-[clamp(1.85rem,6vw,3.2rem)] sm:leading-[1.05]">
          Топли кадри с характер — за хората, не за декора.
        </h2>

        <ol className="mt-6 divide-y divide-line border-y border-line sm:mt-10 sm:grid sm:grid-cols-3 sm:gap-8 sm:divide-y-0 sm:border-0 sm:border-t sm:pt-10">
          {reasons.map((reason) => (
            <li key={reason.n} className="py-4 sm:py-0">
              <div className="flex items-baseline justify-between gap-4 sm:block">
                <p className="order-2 font-script text-2xl leading-none text-sage sm:order-none sm:text-3xl">
                  {reason.n}
                </p>
                <h3 className="order-1 text-base font-medium text-ink sm:order-none sm:mt-3">
                  {reason.title}
                </h3>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-brown sm:mt-2">{reason.text}</p>
            </li>
          ))}
        </ol>

        <p className="mt-6 max-w-lg text-sm leading-relaxed text-brown sm:mt-10">
          Празниците наближават —{" "}
          <Link href="/kontakti/" className="underline underline-offset-4 hover:text-ink">
            подарете фотосесия
          </Link>{" "}
          на любим човек.
        </p>
      </div>
    </section>
  );
}
