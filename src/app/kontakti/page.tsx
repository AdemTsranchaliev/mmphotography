import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Контакти — M&M Photography",
  description:
    "Свържете се с Мартин и Мария за сватба, кръщене, персонална или продуктова фотосесия.",
};

export default function KontaktiPage() {
  return (
    <main id="top">
      <SiteHeader variant="solid" />
      <Contact />
      <Footer />
    </main>
  );
}
