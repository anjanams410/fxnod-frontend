"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";

export interface BlogCardData {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover: string | null;
  tags: string[];
  dateTime: string;
  date: string;
}

const CATEGORIES = ["All", "Product", "Releases", "Explainers"] as const;
type BlogCategory = (typeof CATEGORIES)[number];

function matchesCategory(post: BlogCardData, category: BlogCategory) {
  if (category === "All") return true;

  const tags = post.tags.map((tag) => tag.toLocaleLowerCase());
  if (category === "Product") {
    return tags.some((tag) => tag.includes("product") || tag.includes("feature"));
  }
  if (category === "Releases") {
    return tags.some(
      (tag) =>
        tag.includes("release") ||
        tag.includes("changelog") ||
        tag.includes("update"),
    );
  }
  return tags.some(
    (tag) =>
      tag.includes("explain") ||
      tag.includes("strategy") ||
      tag.includes("tutorial") ||
      tag.includes("how-to"),
  );
}

function PostCover({
  post,
  featured = false,
}: {
  post: BlogCardData;
  featured?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-surface ${
        featured
          ? "min-h-[260px] border-b border-line/60 lg:min-h-[380px] lg:border-b-0 lg:border-r"
          : "h-48 border-b border-line/60"
      }`}
    >
      {post.cover ? (
        <img
          src={post.cover}
          alt=""
          loading={featured ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-surface-2 via-surface to-bg" />
      )}
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${
          featured
            ? "bg-gradient-to-t from-bg/35 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-bg/10 lg:to-bg/35"
            : "bg-gradient-to-t from-bg/35 via-transparent to-transparent"
        }`}
      />
    </div>
  );
}

export function BlogArchive({ posts }: { posts: BlogCardData[] }) {
  const [category, setCategory] = useState<BlogCategory>("All");
  const filteredPosts = useMemo(
    () => posts.filter((post) => matchesCategory(post, category)),
    [category, posts],
  );
  const [featuredPost, ...morePosts] = filteredPosts;

  return (
    <>
      <div
        aria-label="Filter blog posts by category"
        className="mb-8 flex gap-2 overflow-x-auto"
        role="group"
      >
        {CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`min-h-9 shrink-0 rounded-full border px-3.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-line ${
              category === item
                ? "border-action-line bg-action/15 text-ink"
                : "border-line bg-surface/70 text-ink-3 hover:border-action-line/60 hover:text-ink-2"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {featuredPost ? (
        <>
          <Link
            href={`/blog/${featuredPost.slug}` as Route}
            className="group grid overflow-hidden rounded-2xl border border-line bg-panel transition-colors hover:border-action-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-line lg:grid-cols-2"
          >
            <PostCover post={featuredPost} featured />
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-wider text-gold">
                  {featuredPost.tags.length > 0 ? featuredPost.tags[0] : "POST"}
                  {" · "}
                  <time dateTime={featuredPost.dateTime}>{featuredPost.date}</time>
                </p>
                <h2 className="mb-4 font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
                  {featuredPost.title}
                </h2>
                <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {featuredPost.excerpt}
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-action-line transition-colors group-hover:text-ink">
                Read post
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </Link>

          {morePosts.length > 0 && (
            <div className="mt-8 grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {morePosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}` as Route}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel transition-colors hover:border-action-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-line"
                >
                  <PostCover post={post} />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-gold">
                      {post.tags.length > 0 ? post.tags[0] : "POST"}
                      {" · "}
                      <time dateTime={post.dateTime}>{post.date}</time>
                    </p>
                    <h2 className="mb-3 font-display text-xl font-semibold leading-snug text-white">
                      {post.title}
                    </h2>
                    <p className="mb-6 flex-1 text-sm leading-relaxed text-zinc-400">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-action-line transition-colors group-hover:text-ink">
                      Read post
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      ) : (
        <p
          role="status"
          className="rounded-xl border border-line bg-surface/60 px-4 py-10 text-center text-sm text-ink-3"
        >
          No posts in this category yet.
        </p>
      )}
    </>
  );
}
