import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageIntro, PageShell } from "@/components/PageShell";
import { getArticles } from "@/lib/content";
import { formatDate } from "@/lib/format";
export const metadata: Metadata = { title: "Veille" };
export default async function BlogPage() {
  const articles = await getArticles();
  return (
    <PageShell>
      <PageIntro
        title="Le numérique sous surveillance."
        lead="Actualités, menaces et bonnes pratiques de cybersécurité expliquées par la communauté."
      />
      <div className="list-grid">
        {articles.length ? (
          articles.map((article) => (
            <article className="content-card" key={article.slug}>
              <span className="eyebrow">
                {article.category} · {formatDate(article.date)}
              </span>
              <h2>{article.title}</h2>
              <p>{article.excerpt}</p>
              <Link className="text-link" href={`/blog/${article.slug}`}>
                Lire l’article <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </article>
          ))
        ) : (
          <p className="empty-state">Les articles de veille seront publiés ici.</p>
        )}
      </div>
    </PageShell>
  );
}
