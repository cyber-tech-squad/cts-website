import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarkdownContent } from "@/components/MarkdownContent";
import { PageIntro, PageShell } from "@/components/PageShell";
import { getArticles } from "@/lib/content";
import { formatDate } from "@/lib/format";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = (await getArticles()).find((entry) => entry.slug === slug);
  return { title: article?.title ?? "Article" };
}
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = (await getArticles()).find((entry) => entry.slug === slug);
  if (!article) notFound();
  return (
    <PageShell>
      <PageIntro
        title={article.title}
        meta={`${article.category} · ${formatDate(article.date)}`}
        lead={article.excerpt}
      />
      <article className="article-page">
        <MarkdownContent content={article.body} />
      </article>
    </PageShell>
  );
}
