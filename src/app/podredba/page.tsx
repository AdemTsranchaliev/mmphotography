import type { Metadata } from "next";
import { ArrangeBoard } from "@/components/ArrangeBoard";
import { SiteHeader } from "@/components/SiteHeader";
import { clientArrangementOpen } from "@/lib/arrangement";

export const metadata: Metadata = {
  title: "Подредба — M&M Photography",
  robots: { index: false, follow: false },
};

export default function PodredbaPage() {
  return (
    <main id="top" className="min-h-full">
      <SiteHeader variant="solid" />
      {clientArrangementOpen ? (
        <ArrangeBoard />
      ) : (
        <section className="px-3 pt-32 pb-24 sm:px-6">
          <div className="mx-auto max-w-xl">
            <h1 className="text-4xl font-light text-ink">Подредбата е затворена</h1>
            <p className="mt-4 text-muted">
              Изборът на снимки приключи. Ако има нов файл, ще я отворим отново.
            </p>
          </div>
        </section>
      )}
    </main>
  );
}
