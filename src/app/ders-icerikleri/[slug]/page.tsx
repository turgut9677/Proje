import type { Metadata } from "next";
import { ContentDetail } from "@/components/content-detail";
import { getPublishedContent } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedContent({ type: "Ders" }).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${slug.replaceAll("-", " ")} — Ders içeriği` };
}

export default async function LessonDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ContentDetail slug={slug} section="lessons" />;
}
