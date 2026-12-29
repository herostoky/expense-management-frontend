import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import UiNav from "./_components/ui-nav";

export const metadata: Metadata = {
  title: "UI Book | Expense Management",
  description: "Living UI inventory: pages, components, and colors.",
  robots: { index: false, follow: false },
};

export default function UiLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Dev only tool. Not part of the shipped app.
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-border/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Link href="/ui" className="cursor-pointer">
                <h1 className="text-2xl font-bold tracking-tight hover:text-primary transition-colors">
                  UI Book
                </h1>
              </Link>
              <p className="text-sm text-muted-foreground mt-1">
                Living inventory of pages, components, and colors. Reference it
                before building, update it after.
              </p>
            </div>
            <ThemeToggle />
          </div>
          <UiNav />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
