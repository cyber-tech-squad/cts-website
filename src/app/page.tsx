import { SiteHeader } from "@/components/SiteHeader";
import { Brand } from "@/components/Brand";
import { Hero } from "@/components/home/Hero";
import { HomeShell } from "@/components/home/HomeShell";
import { HomeSections } from "@/components/home/HomeSections";
import { formatDate } from "@/lib/format";
import { getEvents, getPartners, getProducts } from "@/lib/content";

export default async function HomePage() {
  const [products, events, partners] = await Promise.all([
    getProducts(),
    getEvents(),
    getPartners(),
  ]);
  const featuredEvents = [...events]
    .sort((left, right) => Date.parse(right.date) - Date.parse(left.date))
    .slice(0, 3)
    .map((event) => ({
      slug: event.slug,
      kind: event.kind,
      title: event.title,
      dateLabel: formatDate(event.date),
    }));

  return (
    <>
      <SiteHeader />
      <main>
        <HomeShell>
          <Hero />
          <HomeSections
            products={products.slice(0, 3)}
            events={featuredEvents}
            partners={partners}
          />
        </HomeShell>
      </main>
      <footer className="site-footer">
        <Brand />
        <span>UADB · Bambey, Sénégal</span>
        <span>© {new Date().getFullYear()} Cyber Tech Squad</span>
      </footer>
    </>
  );
}
