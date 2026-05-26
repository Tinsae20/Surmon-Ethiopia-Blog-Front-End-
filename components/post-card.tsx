import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, MessageCircle, Timer } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, type Post } from "@/lib/api";

export function PostCard({ post, priority = false }: { post: Post; priority?: boolean }) {
  return (
    <Card className="overflow-hidden transition-colors hover:border-primary/40">
      {post.coverImage ? (
        <Link href={`/posts/${post.slug}`} className="block">
          <div className="relative aspect-[16/9] bg-muted">
            <Image
              src={post.coverImage}
              alt=""
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
              priority={priority}
            />
          </div>
        </Link>
      ) : null}
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{post.category}</Badge>
          {post.featured ? <Badge>Featured</Badge> : null}
        </div>
        <CardTitle>
          <Link href={`/posts/${post.slug}`} className="hover:text-primary">
            {post.title}
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">{post.excerpt}</p>
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span>{formatDate(post.publishedAt)}</span>
          <span className="inline-flex items-center gap-1">
            <Timer className="h-3.5 w-3.5" aria-hidden="true" />
            {post.readingTime} min
          </span>
          <span className="inline-flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            {post.viewCount}
          </span>
          <span className="inline-flex items-center gap-1">
            <Heart className="h-3.5 w-3.5" aria-hidden="true" />
            {post.reactions}
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {post.commentsCount}
          </span>
        </div>
        {post.tags.length ? (
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 5).map((tag) => (
              <Link href={`/tags/${tag}`} key={tag} className="text-xs text-primary hover:underline">
                #{tag}
              </Link>
            ))}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
