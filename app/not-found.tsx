import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-96 flex-col items-center justify-center text-center">
      <h1 className="text-3xl font-bold tracking-normal">Page not found</h1>
      <p className="mt-2 text-muted-foreground">The requested blog page does not exist.</p>
      <Button asChild className="mt-5">
        <Link href="/">Back to posts</Link>
      </Button>
    </div>
  );
}
