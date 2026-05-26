import { notFound } from "next/navigation";

import { CategoryNav } from "@/components/category-nav";
import { EmptyState } from "@/components/empty-state";
import { PostCard } from "@/components/post-card";
import { getCategories, getCategoryPosts, type PostCategory } from "@/lib/api";

const validCategories: PostCategory[] = ["projects", "insights", "photos", "snippets", "discussions"];

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  if (!validCategories.includes(slug as PostCategory)) {
    notFound();
  }

  const [categories, posts] = await Promise.all([
    getCategories().catch(() => []),
    getCategoryPosts(slug as PostCategory, { limit: 20 }).catch(() => []),
  ]);
  const current = categories.find((category) => category.slug === slug);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <CategoryNav categories={categories} />
        <div>
          <h1 className="text-3xl font-bold tracking-normal">{current?.label ?? slug}</h1>
          <p className="mt-2 text-muted-foreground">Posts filed under {current?.label.toLowerCase() ?? slug}.</p>
        </div>
      </div>
      {posts.length ? (
        <div className="grid gap-5 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard post={post} key={post.id} />
          ))}
        </div>
      ) : (
        <EmptyState title="No category posts yet" description="The API returned an empty list for this category." />
      )}
    </div>
  );
}
