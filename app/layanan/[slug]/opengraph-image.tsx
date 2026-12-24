import { ImageResponse } from "next/og";
import { getServiceBySlug, PAGE_SERVICES } from "@/data/services";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export function generateStaticParams() {
  return PAGE_SERVICES.map((service) => ({ slug: service.slug }));
}

export default async function ServiceOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const title = service?.name.id ?? "Layanan";
  const price = service?.price.id ?? "findesign.studios";
  const desc =
    service?.shortDesc.id ??
    "Studio kreatif milik Rizwanda Keysha di Malang.";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(150deg, #160A2B 0%, #2E1065 50%, #6D28D9 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#C4B5FD", fontWeight: 700 }}>
          findesign.studios
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08 }}>
            {title}
          </div>
          <div style={{ fontSize: 30, color: "#E9D5FF", maxWidth: 960 }}>
            {desc}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              backgroundColor: "#FFFFFF",
              color: "#160A2B",
              padding: "14px 32px",
              borderRadius: 999,
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            {price}
          </div>
          <div style={{ fontSize: 24, color: "#C4B5FD" }}>
            Malang • Pesan via WhatsApp
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
