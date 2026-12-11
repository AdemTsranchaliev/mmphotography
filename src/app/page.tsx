import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Instagram } from "@/components/Instagram";
import { More } from "@/components/More";
import { Reviews } from "@/components/Reviews";
import { ServiceLinks } from "@/components/ServiceLinks";
import { Why } from "@/components/Why";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <Why />
      <More />
      <ServiceLinks />
      <Instagram />
      <Reviews />
      <Footer />
    </main>
  );
}
