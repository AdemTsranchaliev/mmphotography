import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { menuLinks, servicePages } from "@/data/services";
import { socialLinks } from "@/data/social";
import { clientArrangementOpen } from "@/lib/arrangement";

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
  ...socialLinks.map((item) => ({
    href: item.href,
    label: item.label,
    icon:
      item.id === "facebook"
        ? FacebookIcon
        : item.id === "tiktok"
          ? TikTokIcon
          : InstagramIcon,
    external: true as const,
  })),
];

export function Footer() {
  return (
    <footer>
      <div className="grid h-2 grid-cols-5" aria-hidden="true">
        {palette.map((color) => (
          <span key={color} style={{ background: color }} />
        ))}
      </div>

      <div className="bg-ink px-4 py-8 text-champagne sm:px-6 sm:py-14 md:px-10 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 sm:gap-12 md:grid-cols-[1.3fr_0.8fr_1fr]">
          <div>
            <BrandMark tone="light" className="h-11 w-auto sm:h-14" />
            <p className="mt-3 font-script text-[2.15rem] leading-none sm:mt-4 sm:text-[2.8rem]">
              M&amp;M Photography
            </p>
            <p className="mt-4 text-[0.68rem] tracking-[0.28em] text-beige uppercase">
              Capturing moments in pixels
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-sm sm:flex sm:flex-col sm:gap-3">
            <p className="col-span-2 mb-1 text-[0.68rem] tracking-[0.2em] text-beige uppercase sm:col-span-1 sm:mb-0">
              Страници
            </p>
            {menuLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link inline-flex min-h-11 w-fit items-center sm:min-h-0"
              >
                {link.label}
              </Link>
            ))}
            {servicePages
              .filter((page) => !page.menu)
              .map((page) => (
                <Link
                  key={page.slug}
                  href={`/${page.slug}/`}
                  className="nav-link inline-flex min-h-11 w-fit items-center sm:min-h-0"
                >
                  {page.label}
                </Link>
              ))}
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
                  className="group flex min-h-11 items-center gap-3 transition hover:text-sage"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-champagne/15 text-sage transition group-hover:border-sage/50 group-hover:bg-sage/10">
                    <Icon />
                  </span>
                  <span className="min-w-0 break-all">{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <p className="mx-auto mt-8 flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-champagne/10 pt-5 text-xs tracking-[0.14em] text-beige/80 uppercase sm:mt-14 sm:pt-6">
          <span>© {new Date().getFullYear()} M&amp;M Photography</span>
          {clientArrangementOpen ? (
            <Link href="/podredba/" className="transition hover:text-sage">
              Подреди снимките
            </Link>
          ) : null}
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

function FacebookIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M14 8.2h2.2V5H14c-2.1 0-3.4 1.4-3.4 3.5V10H8.5v3h2.1v6h3.2v-6H16l.4-3h-2.6V8.8c0-.3.2-.6.5-.6Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M14 4.5c.5 2.1 1.9 3.5 4 3.8v2.3a6 6 0 0 1-3.6-1.1v5.4a5 5 0 1 1-5-5c.3 0 .5 0 .8.1v2.5a2.5 2.5 0 1 0 1.7 2.4V4.5H14Z" />
    </svg>
  );
}
