import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const sections = [
  {
    href: "/ui/pages",
    title: "Pages",
    description:
      "Every route in the app, its build status, and a link to open it.",
  },
  {
    href: "/ui/components",
    title: "Components",
    description:
      "Live, interactive showcase of the shadcn primitives and their variants.",
  },
  {
    href: "/ui/colors",
    title: "Colors",
    description: "Design tokens and status colors with live swatches.",
  },
];

export default function UiOverviewPage() {
  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">What this is</h2>
        <p className="text-muted-foreground max-w-2xl">
          The UI book is the single source of truth for everything UI in this
          app. Before building a feature, look here and reuse what exists. After
          adding or changing UI, update the matching section in the same change.
        </p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="cursor-pointer"
          >
            <Card className="h-full border-border/40 shadow-sm hover:shadow-md hover:border-primary/30 transition-all">
              <CardHeader>
                <CardTitle>{section.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {section.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
