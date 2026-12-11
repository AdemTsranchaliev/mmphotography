const facts = [
  {
    n: "01",
    title: "Без ограничение в локацията",
    text: "Пътуваме навсякъде, за да бъдем част от вашия специален момент.",
  },
  {
    n: "02",
    title: "Цялостни решения",
    text: "Имаме екип, с който ще имате всичко необходимо за вашето събитие — снимки, видео, DJ, водещ, украса, осветление, координатор.",
  },
  {
    n: "03",
    title: "Снимки „като от картичка“",
    text: "От малките детайли до големите истории — създаваме кадри, които карат хората да спрат и да погледнат.",
  },
] as const;

export function More() {
  return (
    <section className="px-3 pb-8 sm:px-6 sm:pb-16 md:px-10 md:pb-24">
      <div className="mx-auto max-w-7xl bg-ink px-4 py-7 text-champagne sm:px-10 sm:py-12 md:px-12 md:py-14">
        <p className="text-[0.7rem] tracking-[0.28em] text-sage uppercase">
          Интересни факти
        </p>
        <h2 className="mt-2 max-w-xl font-script text-[2.4rem] leading-none text-champagne sm:mt-3 sm:text-[3.4rem]">
          Повече от очакваното
        </h2>

        <ol className="mt-6 grid gap-5 sm:mt-10 sm:grid-cols-3 sm:gap-8">
          {facts.map((fact) => (
            <li key={fact.n}>
              <p className="font-script text-2xl leading-none text-sage">{fact.n}</p>
              <h3 className="mt-2 text-base font-medium text-champagne">{fact.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-beige">{fact.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
