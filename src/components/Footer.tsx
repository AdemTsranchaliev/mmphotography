import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

const palette = ["#F6EFE4", "#9CA085", "#C9B5A1", "#6B544D", "#160D0B"] as const;

const contacts = [
  {
    href: "tel:+359886834113",
    label: "+359 88 683 4113",
    icon: PhoneIcon,
  },
  {
    href: "mailto:mmartography2@gmail.com",
    label: "mmartography2@gmail.com",
    icon: MailIcon,
  },
  {
    href: "https://instagram.com/_mmartography_",
    label: "@_mmartography",
    icon: InstagramIcon,
    external: true,
  },
  {
    href: "https://instagram.com/mmartography",
    label: "@mmartography",
    icon: InstagramIcon,
    external: true,
  },
] as const;

export function Footer() {
  return (
    <footer>
      <div className="grid h-2 grid-cols-5" aria-hidden="true">
        {palette.map((color) => (
          <span key={color} style={{ background: color }} />
        ))}
      </div>

      <div className="bg-ink px-6 py-14 text-champagne md:px-10 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.3fr_0.8fr_1fr]">
          <div>
            <BrandMark className="h-12 w-16 text-sage" />
            <p className="mt-4 font-script text-[2.8rem] leading-none">
              M&amp;M Photography
            </p>
            <p className="mt-4 text-[0.68rem] tracking-[0.28em] text-beige uppercase">
              Capturing moments in pixels
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <p className="text-[0.68rem] tracking-[0.2em] text-beige uppercase">
              Страници
            </p>
            <Link href="/#services" className="nav-link w-fit">
              Услуги
            </Link>
            <Link href="/#works" className="nav-link w-fit">
              Портфолио
            </Link>
            <Link href="/galeria" className="nav-link w-fit">
              Галерия
            </Link>
            <Link href="/#about" className="nav-link w-fit">
              За нас
            </Link>
            <Link href="/#contact" className="nav-link w-fit">
              Контакти
            </Link>
          </div>

          <div className="space-y-4 text-sm">
            <p className="text-[0.68rem] tracking-[0.2em] text-beige uppercase">
              Контакт
            </p>
            {contacts.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  {...("external" in item
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="group flex items-center gap-3 transition hover:text-sage"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-champagne/15 text-sage transition group-hover:border-sage/50 group-hover:bg-sage/10">
                    <Icon />
                  </span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <p className="mx-auto mt-14 max-w-7xl border-t border-champagne/10 pt-6 text-xs tracking-[0.14em] text-beige/80 uppercase">
          © {new Date().getFullYear()} M&amp;M Photography
        </p>
      </div>
    </footer>
  );
}

function iconProps() {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-4 w-4",
    "aria-hidden": true,
  };
}

function PhoneIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M6.6 4.8h2.2l1.1 3.3-1.4 1.4a14 14 0 0 0 6 6l1.4-1.4 3.3 1.1v2.2c0 .7-.5 1.3-1.2 1.4A16.8 16.8 0 0 1 5.2 6c.1-.7.7-1.2 1.4-1.2Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg {...iconProps()}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
      <path d="m4.5 7.5 7.5 6 7.5-6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg {...iconProps()}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
