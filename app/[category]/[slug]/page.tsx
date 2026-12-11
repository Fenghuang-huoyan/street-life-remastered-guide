import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { site } from "@/config/site.config";
import { getAllDocs, getDoc, categoryLabel } from "@/lib/content";
import { AdBanner } from "@/components/AdBanner";
import { ArmoryRobuxPlanner } from "@/components/ArmoryRobuxPlanner";
import { CrosshairPreviewVault } from "@/components/CrosshairPreviewVault";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";

type Props = { params: Promise<{ category: string; slug: string }> };

export function generateStaticParams() {
  return getAllDocs().map((d) => ({ category: d.category, slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const doc = getDoc(category, slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `/${category}/${slug}` },
    openGraph: {
      title: doc.title,
      description: doc.description,
      url: `${site.baseUrl}/${category}/${slug}`,
      type: "article",
      siteName: site.siteName,
      images: [site.categories.find((entry) => entry.slug === category)?.image ?? site.hero.image.src],
      ...(doc.updated ? { modifiedTime: doc.updated } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: doc.title,
      description: doc.description,
      images: [site.categories.find((entry) => entry.slug === category)?.image ?? site.hero.image.src],
    },
  };
}

export default async function DocPage({ params }: Props) {
  const { category, slug } = await params;
  const doc = getDoc(category, slug);
  if (!doc) notFound();
  const hasEmbeddedPlanner = doc.body.includes("<ArmoryRobuxPlanner");

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <JsonLd data={articleSchema(doc)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: site.siteName, path: "/" },
          { name: categoryLabel(doc.category), path: `/${doc.category}` },
          { name: doc.title, path: `/${doc.category}/${doc.slug}` },
        ])}
      />

      <div className="rounded-2xl border border-slate-800 bg-[#0d1320] p-5 sm:p-8 shadow-2xl">
        <div className="border-b border-slate-800 pb-4">
          <nav className="font-mono text-xs text-slate-400">
            <Link href="/" className="text-rose-400 hover:underline">{site.siteName}</Link>
            {" / "}
            <Link href={`/${doc.category}`} className="text-slate-300 hover:underline">{categoryLabel(doc.category)}</Link>
          </nav>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">{doc.title}</h1>
          {doc.updated && (
            <p className="mt-2 font-mono text-xs text-emerald-400">
              Verified against Roblox Universe #6726637224 APIs · Updated {doc.updated}
            </p>
          )}
        </div>

        {!hasEmbeddedPlanner && <AdBanner placement="slr_doc_top" />}

        <article className="mt-6 space-y-4 break-words text-sm sm:text-base leading-relaxed text-slate-200 [&_a]:text-rose-400 [&_a]:font-semibold [&_a]:underline [&_code]:[overflow-wrap:anywhere] [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-white [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-slate-100 [&_img]:w-full [&_img]:rounded-xl [&_li]:ml-5 [&_li]:list-disc [&_ol>li]:list-decimal [&_p]:text-slate-200 [&_strong]:text-white [&_table]:w-full [&_table]:border-collapse [&_table]:text-xs sm:[&_table]:text-sm [&_td]:border [&_td]:border-slate-800 [&_td]:px-3 [&_td]:py-2.5 [&_th]:border [&_th]:border-slate-800 [&_th]:bg-slate-900/90 [&_th]:px-3 [&_th]:py-2.5 [&_th]:text-left [&_th]:font-bold [&_th]:text-slate-200">
          <MDXRemote
            source={doc.body}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            components={{
              ArmoryRobuxPlanner,
              CrosshairPreviewVault,
              table: (props) => (
                <div className="my-4 overflow-x-auto rounded-xl border border-slate-800">
                  <table {...props} />
                </div>
              ),
            }}
          />
        </article>

        {!hasEmbeddedPlanner && <AdBanner placement="slr_bottom_banner" />}

        <section className="mt-10 rounded-xl border border-slate-800 bg-slate-950/70 p-4 sm:p-5">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
            Verified Data Sources
          </h2>
          <ul className="mt-2.5 space-y-1 text-xs">
            {doc.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="text-rose-400 hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
