const reasons = [
  {
    n: "01",
    title: "Лично отношение",
    text: "Не сте просто поредната фотосесия в календара ни. Към всеки имаме индивидуален подход — опознаваме ви, изслушваме ви и се грижим да се чувствате прекрасно пред камерата.",
  },
  {
    n: "02",
    title: "Двама фотографи",
    text: "Работим в синхрон и улавяме повече гледни точки, малките детайли, спонтанните реакции и онези неподправени моменти, които правят всяка история уникална.",
  },
  {
    n: "03",
    title: "Стил извън времето",
    text: "Създаваме естествени, елегантни и истински кадри, които няма да изгубят красотата си с годините.",
  },
] as const;

export function Why() {
  return (
    <section className="px-4 py-8 sm:px-6 sm:py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-[0.7rem] tracking-[0.28em] text-brown uppercase">
          Защо да изберете нас
        </p>
        <h2 className="mt-2 max-w-3xl text-[1.55rem] leading-[1.12] font-light text-balance text-ink sm:mt-4 sm:text-[clamp(1.85rem,5vw,3rem)] sm:leading-[1.05]">
          Заслужавате повече от красиви кадри.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brown sm:mt-4 sm:text-base">
          Заслужавате спомени, които се усещат и които можете да преживеете
          отново и отново.
        </p>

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
              <p className="mt-1.5 text-sm leading-relaxed text-brown sm:mt-2">
                {reason.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
