import Link from "next/link";

const services = [
  {
    label: "Сватби",
    text: "Денят, погледите, детайлите между тостовете.",
    href: "/galeria?cat=%D0%A1%D0%B2%D0%B0%D1%82%D0%B1%D0%B0",
    icon: RingsIcon,
  },
  {
    label: "Кръщенета",
    text: "Първите семейни празници, тихо и топло.",
    href: "/galeria?cat=%D0%9A%D1%80%D1%8A%D1%89%D0%B5%D0%BD%D0%B5",
    icon: FeetIcon,
  },
  {
    label: "Събития",
    text: "Рождени дни и поводи, които се събират около масата.",
    href: "/galeria?cat=%D0%A0%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%20%D0%B4%D0%B5%D0%BD",
    icon: PeopleIcon,
  },
  {
    label: "Абитуриентски балове",
    text: "Рокли, букети и вечерта преди голямото начало.",
    href: "/galeria?cat=%D0%91%D0%B0%D0%BB",
    icon: CapIcon,
  },
] as const;

export function Services() {
  return (
    <section id="services" className="bg-ink text-champagne">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.7rem] tracking-[0.32em] text-sage uppercase">
              Заснемаме
            </p>
            <h2 className="mt-3 max-w-xl text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.02] font-light">
              Моменти, които си струва да останат
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed font-light text-beige md:text-right">
            и още много специални поводи — персонални сесии, продуктова
            фотография и подарък сесия.
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
            <Link
              key={service.label}
              href={service.href}
              className="reveal group flex min-h-[230px] flex-col justify-between border border-champagne/10 bg-champagne/[0.03] p-6 transition duration-500 hover:border-sage/50 hover:bg-sage/10"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <Icon />
                <span className="text-[0.68rem] tracking-[0.2em] text-beige/80">
                  0{index + 1}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-medium tracking-wide">{service.label}</h3>
                <p className="mt-2 text-sm leading-relaxed font-light text-beige">
                  {service.text}
                </p>
                <span className="mt-5 inline-flex text-[0.68rem] tracking-[0.18em] text-sage uppercase transition group-hover:tracking-[0.24em]">
                  Виж кадри
                </span>
              </div>
            </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function iconProps() {
  return {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-10 w-10 text-sage",
    "aria-hidden": true,
  };
}

function RingsIcon() {
  return (
    <svg {...iconProps()}>
      <circle cx="18" cy="24" r="8" />
      <circle cx="30" cy="24" r="8" />
    </svg>
  );
}

function FeetIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M16 30c1.2-6 2-10 4.2-10 2.4 0 2.2 4 3.2 8" />
      <ellipse cx="17.2" cy="33.5" rx="4.2" ry="5.2" transform="rotate(-18 17.2 33.5)" />
      <path d="M28 27c1-5.2 1.8-8.6 3.6-8.6 2 0 1.8 3.4 2.6 6.8" />
      <ellipse cx="30" cy="30.5" rx="3.6" ry="4.6" transform="rotate(16 30 30.5)" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg {...iconProps()}>
      <circle cx="18" cy="16" r="4" />
      <circle cx="30" cy="17.5" r="3.2" />
      <path d="M10 34c1.2-5 4-7.5 8-7.5s6.8 2.5 8 7.5" />
      <path d="M26 33.5c.8-3.6 2.6-5.4 5.2-5.4 2.4 0 4 1.6 4.8 5.4" />
    </svg>
  );
}

function CapIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M6 20 24 13l18 7-18 7L6 20Z" />
      <path d="M14 23.5v6.2c0 2.4 4.4 5.3 10 5.3s10-2.9 10-5.3v-6.2" />
      <path d="M42 20v10" />
    </svg>
  );
}
