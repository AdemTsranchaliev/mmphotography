import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Instagram } from "@/components/Instagram";
import { ServiceLinks } from "@/components/ServiceLinks";
import { Why } from "@/components/Why";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <Why />
      <ServiceLinks />
      <Instagram />
      <Footer />
    </main>
  );
}
