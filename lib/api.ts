export type PostCategory =
  | "home"
  | "projects"
  | "insights"
  | "photos"
  | "snippets"
  | "discussions";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  coverImage: string | null;
  category: PostCategory;
  tags: string[];
  featured: boolean;
  readingTime: number;
  viewCount: number;
  reactions: number;
  commentsCount: number;
  authorName: string | null;
  authorUsername: string | null;
  authorImage: string | null;
  canonicalUrl: string | null;
  devtoUrl: string | null;
  publishedAt: string;
};

export type CategoryMeta = {
  slug: PostCategory;
  label: string;
  icon: string;
};

export type Tag = {
  id: string;
  slug: string;
  label: string;
  postCount: number;
};

export type PostQuery = {
  category?: PostCategory;
  tags?: string[];
  page?: number;
  limit?: number;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

class ApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
  }
}

function buildUrl(path: string, query?: Record<string, string | number | undefined>) {
  const url = new URL(path, API_URL);

  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });

  return url.toString();
}

async function fetchJson<T>(path: string, query?: Record<string, string | number | undefined>) {
  const response = await fetch(buildUrl(path, query), {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new ApiError(`API request failed for ${path}`, response.status);
  }

  return response.json() as Promise<T>;
}

export function getPosts(query: PostQuery = {}) {
  return fetchJson<Post[]>("/posts", {
    category: query.category,
    tags: query.tags?.join(","),
    page: query.page,
    limit: query.limit,
  });
}

export function getFeaturedPosts() {
  return fetchJson<Post[]>("/posts/featured");
}

export function getPost(slug: string) {
  return fetchJson<Post>(`/posts/${slug}`);
}

export function getCategories() {
  return fetchJson<CategoryMeta[]>("/categories");
}

export function getCategoryPosts(category: PostCategory, query: Omit<PostQuery, "category"> = {}) {
  return fetchJson<Post[]>(`/categories/${category}/posts`, {
    tags: query.tags?.join(","),
    page: query.page,
    limit: query.limit,
  });
}

export function getTags() {
  return fetchJson<Tag[]>("/tag");
}

export function getTag(slug: string) {
  return fetchJson<Tag>(`/tag/${slug}`);
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}
