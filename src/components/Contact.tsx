import { ContactForm } from "@/components/ContactForm";

export function Contact() {
  return (
    <section id="contact" className="relative px-6 pt-28 pb-16 md:px-10 md:pt-32 md:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="reveal relative overflow-hidden bg-[linear-gradient(145deg,#160d0b_0%,#3a2a26_52%,#6b544d_100%)] px-6 py-12 text-cream sm:px-10 md:px-16 md:py-20">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(156,160,133,0.35),transparent_70%)] blur-2xl" />
          <div className="pointer-events-none absolute bottom-0 left-1/4 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(201,181,161,0.2),transparent_70%)] blur-2xl" />

          <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <p className="mb-4 text-[0.7rem] tracking-[0.28em] text-honey uppercase">
                Контакти
              </p>
              <h2 className="max-w-xl text-[clamp(2.4rem,6vw,4.2rem)] leading-[0.95] font-light tracking-[-0.03em]">
                Да създадем спомени заедно
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-cream/75 md:text-lg">
                Попълнете формата, пишете ни или се обадете. Отговаряме лично.
              </p>

              <div className="mt-10 space-y-6 border-t border-cream/15 pt-8">
                <a href="tel:+359886834113" className="group block">
                  <p className="text-[0.68rem] tracking-[0.18em] text-cream/55 uppercase">
                    Телефон
                  </p>
                  <p className="mt-2 text-2xl font-light transition group-hover:text-sage">
                    +359 88 683 4113
                  </p>
                </a>
                <a href="mailto:mmartography2@gmail.com" className="group block">
                  <p className="text-[0.68rem] tracking-[0.18em] text-cream/55 uppercase">
                    Имейл
                  </p>
                  <p className="mt-2 text-xl font-light transition group-hover:text-sage md:text-2xl">
                    mmartography2@gmail.com
                  </p>
                </a>
                <div>
                  <p className="text-[0.68rem] tracking-[0.18em] text-cream/55 uppercase">
                    Instagram
                  </p>
                  <p className="mt-2 text-xl font-light md:text-2xl">
                    <a
                      href="https://instagram.com/_mmartography_"
                      target="_blank"
                      rel="noreferrer"
                      className="transition hover:text-sage"
                    >
                      @_mmartography
                    </a>
                    <span className="mx-3 text-cream/30">·</span>
                    <a
                      href="https://instagram.com/mmartography"
                      target="_blank"
                      rel="noreferrer"
                      className="transition hover:text-sage"
                    >
                      @mmartography
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
