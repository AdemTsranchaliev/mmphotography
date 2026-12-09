import { ContactForm } from "@/components/ContactForm";

export function Contact() {
  return (
    <section id="contact" className="relative px-3 pt-[calc(4.15rem+env(safe-area-inset-top))] pb-10 sm:px-6 sm:pt-28 sm:pb-16 md:px-10 md:pt-32 md:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="reveal relative overflow-hidden bg-[linear-gradient(145deg,#160d0b_0%,#3a2a26_52%,#6b544d_100%)] px-4 py-7 text-cream sm:px-10 sm:py-12 md:px-16 md:py-20">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(156,160,133,0.35),transparent_70%)] blur-2xl" />
          <div className="pointer-events-none absolute bottom-0 left-1/4 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(201,181,161,0.2),transparent_70%)] blur-2xl" />

          <div className="relative grid gap-6 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <p className="mb-4 text-[0.7rem] tracking-[0.28em] text-honey uppercase">
                Контакти
              </p>
              <h2 className="max-w-xl text-[1.85rem] leading-[1.08] font-light tracking-[-0.03em] text-balance sm:text-[clamp(2.4rem,6vw,4.2rem)] sm:leading-[0.95]">
                Да създадем спомени заедно
              </h2>
              <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-cream/75 sm:mt-6 sm:text-base md:text-lg">
                Попълнете формата, пишете ни или се обадете. Отговаряме лично.
              </p>

              <div className="mt-6 space-y-4 border-t border-cream/15 pt-5 sm:mt-10 sm:space-y-6 sm:pt-8">
                <a href="tel:+359886834113" className="group block min-h-11">
                  <p className="text-[0.68rem] tracking-[0.18em] text-cream/55 uppercase">
                    Телефон
                  </p>
                  <p className="mt-1 text-xl font-light transition group-hover:text-sage sm:mt-2 sm:text-2xl">
                    +359 88 683 4113
                  </p>
                </a>
                <a href="mailto:mmartography2@gmail.com" className="group block min-h-11">
                  <p className="text-[0.68rem] tracking-[0.18em] text-cream/55 uppercase">
                    Имейл
                  </p>
                  <p className="mt-1 text-base font-light break-all transition group-hover:text-sage sm:mt-2 sm:text-xl md:text-2xl">
                    mmartography2@gmail.com
                  </p>
                </a>
                <div>
                  <p className="text-[0.68rem] tracking-[0.18em] text-cream/55 uppercase">
                    Instagram
                  </p>
                  <div className="mt-1 flex flex-col items-start gap-1 text-lg font-light sm:mt-2 sm:flex-row sm:items-center sm:text-xl md:text-2xl">
                    <a
                      href="https://instagram.com/_mmartography_"
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-11 py-1 transition hover:text-sage"
                    >
                      @_mmartography
                    </a>
                    <span className="hidden text-cream/30 sm:mx-3 sm:inline">·</span>
                    <a
                      href="https://instagram.com/mmartography"
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-11 py-1 transition hover:text-sage"
                    >
                      @mmartography
                    </a>
                  </div>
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
