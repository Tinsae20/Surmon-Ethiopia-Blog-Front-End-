import { EmptyState } from "@/components/empty-state";
import { PostCard } from "@/components/post-card";
import { Badge } from "@/components/ui/badge";
import { getPosts, getTag } from "@/lib/api";

export default async function TagPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [tag, posts] = await Promise.all([
    getTag(slug).catch(() => null),
    getPosts({ tags: [slug], limit: 20 }).catch(() => []),
  ]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Badge variant="secondary">#{tag?.label ?? slug}</Badge>
        <h1 className="text-3xl font-bold tracking-normal">Tagged posts</h1>
        <p className="text-muted-foreground">{tag ? `${tag.postCount} posts use this tag.` : "Posts matching this tag filter."}</p>
      </div>
      {posts.length ? (
        <div className="grid gap-5 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard post={post} key={post.id} />
          ))}
        </div>
      ) : (
        <EmptyState title="No tagged posts yet" description="The API returned an empty list for this tag." />
      )}
    </div>
  );
}
