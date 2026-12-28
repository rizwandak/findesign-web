import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug, PAGE_SERVICES } from "@/data/services";
import { STUDIO } from "@/data/profile";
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

  const isBannerLayout = service.layout === "banner-wisuda";
  const bannerJsonLd = isBannerLayout
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Layanan Banner Sidang & Wisuda",
        description: service.shortDesc.id,
        provider: {
          "@type": "LocalBusiness",
          name: STUDIO.name,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Malang",
            addressRegion: "Jawa Timur",
            addressCountry: "ID",
          },
        },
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
      }
    : null;

  return (
    <div
      className={
        isBannerLayout
          ? "relative flex min-h-screen flex-col overflow-x-clip bg-[#14092B] text-white"
          : "relative flex min-h-screen flex-col overflow-x-clip bg-white"
      }
    >
      {bannerJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(bannerJsonLd) }}
        />
      )}
      <main id="main-content" className="flex-1">
        <ServiceDetailView service={service} />
      </main>
      <Footer />
    </div>
  );
}
