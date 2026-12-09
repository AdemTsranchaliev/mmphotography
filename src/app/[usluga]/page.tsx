import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceView } from "@/components/ServiceView";
import { servicePages } from "@/data/services";

type Props = {
  params: Promise<{ usluga: string }>;
};

export function generateStaticParams() {
  return servicePages.map((page) => ({ usluga: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { usluga } = await params;
  const page = servicePages.find((item) => item.slug === usluga);
  if (!page) return {};

  return {
    title: `${page.title} — M&M Photography`,
    description: page.lead,
  };
}

export default async function UslugaPage({ params }: Props) {
  const { usluga } = await params;
  const page = servicePages.find((item) => item.slug === usluga);
  if (!page) notFound();

  return <ServiceView page={page} />;
}
