import { About } from "@/components/About";
import { Categories } from "@/components/Categories";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Instagram } from "@/components/Instagram";
import { Services } from "@/components/Services";
import { Why } from "@/components/Why";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <Services />
      <Categories />
      <Gallery />
      <Why />
      <Instagram />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
