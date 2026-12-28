import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { BlogArchive, type BlogCardData } from "@/components/blog/BlogArchive";
import { coverUrl, formatPostDate, getPublishedPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Blog: product news and updates",
  description:
    "Product news, feature releases and trading explainers from the team that builds FXNOD, the trading terminal for Deriv accounts.",
  path: "/blog",
});

// A server component: the list is in the HTML a crawler receives. It used to
// be fetched in the browser, which showed every non-JavaScript reader an
// empty page that said "Loading".
export default async function BlogPage() {
  const posts = await getPublishedPosts();
  const blogCards: BlogCardData[] =
    posts?.map((post) => ({
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      cover: coverUrl(post),
      tags: post.tags ?? [],
      dateTime: post.created_at,
      date: formatPostDate(post.created_at),
    })) ?? [];

  return (
    <div data-theme="dark" className="bg-bg text-ink font-sans antialiased min-h-screen flex flex-col">
      <PublicHeader />

      <main className="px-5 sm:px-8 lg:px-10 py-10 sm:py-20 flex-1">
        <div className="max-w-[1280px] mx-auto">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold mb-3">Blog</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold mb-4">Latest updates from FXNOD.</h1>
          <p className="text-zinc-400 max-w-xl mb-8 leading-relaxed">
            Product news, feature releases and trading explainers. For how each tool works, read the{" "}
            <Link href={"/guides" as Route} className="text-action-line transition-colors hover:text-ink hover:underline">
              guides
            </Link>
            .
          </p>

          {posts === null ? (
            <p className="rounded-xl border border-line bg-surface/60 px-4 py-10 text-center text-sm text-zinc-400">
                The posts could not be loaded. Please try again shortly.
            </p>
          ) : posts.length === 0 ? (
            <p className="rounded-xl border border-line bg-surface/60 px-4 py-10 text-center text-sm text-zinc-400">
              No posts yet.
            </p>
          ) : (
            <BlogArchive posts={blogCards} />
          )}
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
