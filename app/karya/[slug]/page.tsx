import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/case-studies";
import { CaseStudyView } from "@/components/sections/CaseStudyView";
import { Footer } from "@/components/layout/Footer";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};

  return {
    title: study.title.id,
    description: study.summary.id,
    openGraph: {
      title: `${study.title.id} · findesign.studios`,
      description: study.summary.id,
      type: "article",
      locale: "id_ID",
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#14092B] text-white">
      <main id="main-content" className="flex-1">
        <CaseStudyView study={study} />
      </main>
      <Footer />
    </div>
  );
}
