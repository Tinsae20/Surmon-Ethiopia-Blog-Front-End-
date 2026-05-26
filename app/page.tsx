import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";

import { CategoryNav } from "@/components/category-nav";
import { EmptyState } from "@/components/empty-state";
import { PostCard } from "@/components/post-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getCategories, getFeaturedPosts, getPosts, getTags } from "@/lib/api";

export default async function Home() {
  const [categories, featuredPosts, posts, tags] = await Promise.all([
    getCategories().catch(() => []),
    getFeaturedPosts().catch(() => []),
    getPosts({ limit: 12 }).catch(() => []),
    getTags().catch(() => []),
  ]);

  const heroPost = featuredPosts[0] ?? posts[0];
  const feedPosts = posts.filter((post) => post.slug !== heroPost?.slug);

  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">DEV.to synced</Badge>
            <Badge variant="outline">NestJS API</Badge>
            <Badge variant="outline">Next.js frontend</Badge>
          </div>
          <div className="max-w-3xl space-y-3">
            <h1 className="text-4xl font-bold tracking-normal sm:text-5xl">Surmon Ethiopia Blog</h1>
            <p className="text-lg leading-8 text-muted-foreground">
              Browse featured posts, categories, and tags from the NestJS REST API.
            </p>
          </div>
          <form className="flex max-w-xl gap-2" action="/">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <Input className="pl-9" placeholder="Search is ready for a backend endpoint" disabled />
            </div>
            <Button type="submit" disabled>
              Search
            </Button>
          </form>
          <CategoryNav categories={categories} />
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Popular tags</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {tags.slice(0, 18).map((tag) => (
              <Link href={`/tags/${tag.slug}`} key={tag.id}>
                <Badge variant="outline" className="gap-1.5 hover:bg-accent">
                  #{tag.label}
                  <span className="text-muted-foreground">{tag.postCount}</span>
                </Badge>
              </Link>
            ))}
            {!tags.length ? <p className="text-sm text-muted-foreground">Start the API and sync posts to populate tags.</p> : null}
          </CardContent>
        </Card>
      </section>

      {heroPost ? (
        <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-3">
            <Badge>Featured</Badge>
            <h2 className="text-2xl font-semibold tracking-normal">{heroPost.title}</h2>
            <p className="leading-7 text-muted-foreground">{heroPost.excerpt}</p>
            <Button asChild>
              <Link href={`/posts/${heroPost.slug}`}>
                Read article
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <PostCard post={heroPost} priority />
        </section>
      ) : (
        <EmptyState title="No posts found" description="Run the NestJS API and trigger the post sync endpoint to populate the blog." />
      )}

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-normal">Latest posts</h2>
            <p className="text-sm text-muted-foreground">Fresh content from the REST API.</p>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {feedPosts.map((post) => (
            <PostCard post={post} key={post.id} />
          ))}
        </div>
      </section>
    </div>
  );
}
