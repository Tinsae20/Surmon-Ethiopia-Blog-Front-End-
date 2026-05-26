import type { Metadata } from "next";
import Link from "next/link";
import { BookOpenText } from "lucide-react";

import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Surmon Ethiopia Blog",
  description: "Frontend for the Surmon Ethiopia Blog REST API.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <div className="border-b bg-card">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
              <Link href="/" className="flex items-center gap-2 text-base font-semibold">
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <BookOpenText className="h-5 w-5" aria-hidden="true" />
                </span>
                Surmon Ethiopia Blog
              </Link>
              <SiteHeader />
            </div>
          </div>
          <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
