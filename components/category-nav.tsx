import Link from "next/link";
import { Camera, Code2, Home, Lightbulb, MessageSquareText, Terminal } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { CategoryMeta } from "@/lib/api";

const icons = {
  home: Home,
  code: Code2,
  bulb: Lightbulb,
  camera: Camera,
  terminal: Terminal,
  message: MessageSquareText,
};

export function CategoryNav({ categories }: { categories: CategoryMeta[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const Icon = icons[category.icon as keyof typeof icons] ?? Home;

        return (
          <Link href={category.slug === "home" ? "/" : `/categories/${category.slug}`} key={category.slug}>
            <Badge variant="secondary" className="gap-1.5 px-3 py-1.5 hover:bg-accent">
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {category.label}
            </Badge>
          </Link>
        );
      })}
    </div>
  );
}
