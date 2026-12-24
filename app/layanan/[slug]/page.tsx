import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug, PAGE_SERVICES } from "@/data/services";
import { ServiceDetailView } from "@/components/sections/ServiceDetailView";
import { Footer } from "@/components/layout/Footer";

export function generateStaticParams() {
  return PAGE_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.name.id,
    description: `${service.shortDesc.id} Harga: ${service.price.id}.`,
    openGraph: {
      title: `${service.name.id} — findesign.studios`,
      description: `${service.shortDesc.id} Harga: ${service.price.id}.`,
      type: "website",
      locale: "id_ID",
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service || !service.hasPage) {
    notFound();
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-white">
      <main id="main-content" className="flex-1">
        <ServiceDetailView service={service} />
      </main>
      <Footer />
    </div>
  );
}
