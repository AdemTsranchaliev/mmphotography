import { reviews } from "@/data/reviews";

export function Reviews() {
  const loop = [...reviews, ...reviews];

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="overflow-hidden py-8 sm:py-16 md:py-20"
    >
      <div className="mx-auto mb-5 max-w-7xl px-3 sm:mb-8 sm:px-6 md:px-10">
        <p className="text-[0.7rem] tracking-[0.28em] text-brown uppercase">
          Клиенти
        </p>
        <h2
          id="reviews-title"
          className="mt-2 text-[1.55rem] leading-[1.12] font-light text-ink sm:text-[clamp(1.85rem,6vw,3rem)] sm:leading-[1.05]"
        >
          Отзиви
        </h2>
      </div>

      <div className="reviews-viewport">
        <ul className="reviews-track">
          {loop.map((review, index) => {
            const clone = index >= reviews.length;
            return (
              <li
                key={`${review.id}-${index}`}
                className={clone ? "reviews-clone" : undefined}
                aria-hidden={clone || undefined}
              >
                <figure className="review-card flex h-full flex-col border border-line bg-white/45 px-4 py-5">
                  <blockquote className="text-sm leading-relaxed text-ink">
                    „{review.quote}“
                  </blockquote>
                  <figcaption className="mt-4 text-[0.68rem] tracking-[0.14em] text-brown uppercase">
                    {review.author}
                    <span className="mx-2 text-sage" aria-hidden="true">
                      ·
                    </span>
                    {review.event}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
