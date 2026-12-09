import { asset } from "@/lib/asset";
import type { GalleryCategory } from "@/data/gallery";

export type ServicePage = {
  slug: string;
  label: string;
  menu: boolean;
  category: Exclude<GalleryCategory, "Всички">;
  title: string;
  lead: string;
  image: string;
  alt: string;
};

export const servicePages: ServicePage[] = [
  {
    slug: "svatbi",
    label: "Сватби",
    menu: true,
    category: "Сватба",
    title: "Сватби",
    lead: "Денят, погледите и детайлите между тостовете.",
    image: asset("/images/svatba-1.jpg"),
    alt: "Сватбена фотография от M&M Photography",
  },
  {
    slug: "krashtenia",
    label: "Кръщенета",
    menu: true,
    category: "Кръщене",
    title: "Кръщенета",
    lead: "Първите семейни празници — тихо и топло.",
    image: asset("/images/krshhene-1.jpg"),
    alt: "Фотография от кръщене",
  },
  {
    slug: "personalni",
    label: "Персонални",
    menu: true,
    category: "Персонални",
    title: "Персонални",
    lead: "Портрети с внимание към човека, не към позата.",
    image: asset("/images/personalni-1.jpg"),
    alt: "Персонална фотосесия",
  },
  {
    slug: "produktovi",
    label: "Продуктови",
    menu: true,
    category: "Продуктова",
    title: "Продуктови",
    lead: "Ясни кадри за продукти, които се гледат отблизо.",
    image: asset("/images/gallery/produktova/produktova-001.jpg"),
    alt: "Продуктова фотография",
  },
  {
    slug: "balove",
    label: "Балове",
    menu: false,
    category: "Бал",
    title: "Абитуриентски балове",
    lead: "Рокли, букети и вечерта преди голямото начало.",
    image: asset("/images/bal-1.jpg"),
    alt: "Бална фотосесия",
  },
  {
    slug: "rozhdeni-dni",
    label: "Рождени дни",
    menu: false,
    category: "Рожден ден",
    title: "Рождени дни",
    lead: "Поводи, които се събират около масата.",
    image: asset("/images/rojden-1.jpg"),
    alt: "Фотография от рожден ден",
  },
];

export const menuLinks = [
  { href: "/", label: "Начало" },
  ...servicePages
    .filter((page) => page.menu)
    .map((page) => ({ href: `/${page.slug}/`, label: page.label })),
  { href: "/galeria/", label: "Галерия" },
  { href: "/kontakti/", label: "Контакти" },
] as const;
