import { ContentDetail } from "@/components/content-detail";
import { getPublishedContent } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedContent()
    .filter((item) => item.type !== "Ders" && item.type !== "Video")
    .map(({ slug }) => ({ slug }));
}

export default async function ResourceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ContentDetail slug={slug} section="resources" />;
}
