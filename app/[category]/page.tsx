import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { site } from "@/config/site.config";
import { getDocsByCategory, getNavCategories, categoryLabel, categoryImageFit } from "@/lib/content";
import { AdBanner } from "@/components/AdBanner";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return getNavCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const label = categoryLabel(category);
  return {
    title: `${site.gameName} ${label}`,
    description: `Verified ${site.gameName} ${label.toLowerCase()} workbench modules and data tables.`,
    alternates: { canonical: `/${category}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const docs = getDocsByCategory(category);
  if (docs.length === 0) notFound();

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <div className="border-b border-slate-800 pb-4">
        <nav className="font-mono text-xs text-slate-400">
          <Link href="/" className="text-rose-400 hover:underline">{site.siteName}</Link> / {categoryLabel(category)}
        </nav>
        <h1 className="mt-2 text-3xl font-extrabold text-white">{site.gameName} — {categoryLabel(category)}</h1>
      </div>

      <AdBanner placement="slr_category_top" />

      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {docs.map((d) => (
          <li key={d.slug}>
            <Link
              href={`/${d.category}/${d.slug}`}
              className="group block h-full overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1320] transition hover:-translate-y-0.5 hover:border-rose-500/60"
            >
              {d.image && (
                <div className={`relative aspect-[16/9] ${categoryImageFit(d.category) === "contain" ? "bg-slate-950 p-6" : "bg-slate-950"}`}>
                  <Image
                    src={d.image}
                    alt={d.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 490px"
                    className={categoryImageFit(d.category) === "contain" ? "object-contain" : "object-cover transition group-hover:scale-105"}
                  />
                </div>
              )}
              <div className="p-5">
                <h2 className="text-lg font-extrabold text-white group-hover:text-rose-300">{d.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{d.description}</p>
                {d.updated && <p className="mt-2.5 font-mono text-[11px] text-emerald-400">Verified {d.updated}</p>}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
