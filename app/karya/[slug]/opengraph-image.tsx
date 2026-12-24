import { ImageResponse } from "next/og";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/case-studies";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export default async function CaseStudyOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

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
          findesign.studios · Studi Kasus
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.1 }}>
            {study?.title.id ?? "Studi Kasus"}
          </div>
          <div style={{ fontSize: 28, color: "#E9D5FF", maxWidth: 960 }}>
            {study?.summary.id ?? ""}
          </div>
        </div>
        <div style={{ fontSize: 26, color: "#C4B5FD" }}>
          {study?.client ?? "findesign.studios"}
        </div>
      </div>
    ),
    { ...size }
  );
}
