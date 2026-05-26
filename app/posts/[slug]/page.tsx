import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, Heart, MessageCircle, Timer } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate, getPost } from "@/lib/api";

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug).catch(() => null);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{post.category}</Badge>
          {post.tags.map((tag) => (
            <Link href={`/tags/${tag}`} key={tag}>
              <Badge variant="outline">#{tag}</Badge>
            </Link>
          ))}
        </div>
        <h1 className="text-4xl font-bold tracking-normal">{post.title}</h1>
        <p className="text-lg leading-8 text-muted-foreground">{post.excerpt}</p>
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span>{formatDate(post.publishedAt)}</span>
          <span className="inline-flex items-center gap-1">
            <Timer className="h-4 w-4" aria-hidden="true" />
            {post.readingTime} min read
          </span>
          <span className="inline-flex items-center gap-1">
            <Heart className="h-4 w-4" aria-hidden="true" />
            {post.reactions}
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {post.commentsCount}
          </span>
        </div>
      </div>

      {post.coverImage ? (
        <div className="relative aspect-[16/9] overflow-hidden rounded-lg border bg-muted">
          <Image src={post.coverImage} alt="" fill sizes="768px" className="object-cover" priority />
        </div>
      ) : null}

      <Card>
        <CardContent className="pt-5">
          <div className="article-body whitespace-pre-wrap">{post.body}</div>
        </CardContent>
      </Card>

      {post.devtoUrl ? (
        <Button asChild variant="outline">
          <a href={post.devtoUrl} target="_blank" rel="noreferrer">
            Read on DEV.to
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
      ) : null}
    </article>
  );
}
