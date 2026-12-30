import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug, PAGE_SERVICES, type ServiceItem } from "@/data/services";
import { STUDIO } from "@/data/profile";
import { getDynamicFotoWisudaGallery } from "@/lib/foto-wisuda-gallery";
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
      title: `${service.name.id} · findesign.studios`,
      description: `${service.shortDesc.id} Harga: ${service.price.id}.`,
      type: "website",
      locale: "id_ID",
    },
  };
}

function buildServiceJsonLd(service: ServiceItem) {
  const baseProvider = {
    "@type": "LocalBusiness",
    name: STUDIO.name,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Malang",
      addressRegion: "Jawa Timur",
      addressCountry: "ID",
    },
  };

  if (service.layout === "banner-wisuda") {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Layanan Banner Sidang & Wisuda",
      description: service.shortDesc.id,
      provider: baseProvider,
      areaServed: [
        "Lowokwaru, Kota Malang",
        "Klojen, Kota Malang",
        "Blimbing, Kota Malang",
        "Sukun, Kota Malang",
        "Kedungkandang, Kota Malang",
      ],
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "IDR",
        lowPrice: 25000,
        highPrice: 180000,
        offerCount: 4,
      },
    };
  }

  if (service.layout === "foto-wisuda") {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Layanan Foto Wisuda & Sidang",
      description: service.shortDesc.id,
      provider: baseProvider,
      areaServed: [
        "Universitas Brawijaya, Kota Malang",
        "Universitas Negeri Malang, Kota Malang",
        "UIN Maulana Malik Ibrahim, Kota Malang",
        "Politeknik Negeri Malang, Kota Malang",
        "Universitas Islam Malang, Kota Malang",
        "UMM Kampus 2, Kota Malang",
      ],
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "IDR",
        lowPrice: 85000,
        highPrice: 349000,
        offerCount: 4,
      },
    };
  }

  return null;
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

  const wrapperClass =
    service.layout === "foto-wisuda"
      ? "relative flex min-h-screen flex-col overflow-x-clip bg-[#09090B] text-white"
      : service.layout === "banner-wisuda"
        ? "relative flex min-h-screen flex-col overflow-x-clip bg-[#14092B] text-white"
        : "relative flex min-h-screen flex-col overflow-x-clip bg-white";
  const serviceJsonLd = buildServiceJsonLd(service);
  const fotoGallery =
    service.layout === "foto-wisuda" ? getDynamicFotoWisudaGallery() : undefined;

  return (
    <div className={wrapperClass}>
      {serviceJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
      )}
      <main id="main-content" className="flex-1">
        <ServiceDetailView service={service} fotoGallery={fotoGallery} />
      </main>
      <Footer />
    </div>
  );
}
