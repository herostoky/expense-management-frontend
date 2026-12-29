import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Swatch = {
  name: string;
  className: string;
  role: string;
};

const themeTokens: Swatch[] = [
  { name: "background", className: "bg-background", role: "Page background" },
  { name: "foreground", className: "bg-foreground", role: "Body text" },
  { name: "primary", className: "bg-primary", role: "Primary actions, brand" },
  { name: "secondary", className: "bg-secondary", role: "Subtle surfaces" },
  { name: "muted", className: "bg-muted", role: "Muted surfaces" },
  { name: "accent", className: "bg-accent", role: "Accent" },
  { name: "destructive", className: "bg-destructive", role: "Errors, danger" },
  { name: "card", className: "bg-card", role: "Card surface" },
  { name: "popover", className: "bg-popover", role: "Popover surface" },
  { name: "border", className: "bg-border", role: "Borders" },
  { name: "ring", className: "bg-ring", role: "Focus ring" },
];

const chartTokens: Swatch[] = [
  { name: "chart-1", className: "bg-chart-1", role: "Chart series 1" },
  { name: "chart-2", className: "bg-chart-2", role: "Chart series 2" },
  { name: "chart-3", className: "bg-chart-3", role: "Chart series 3" },
  { name: "chart-4", className: "bg-chart-4", role: "Chart series 4" },
  { name: "chart-5", className: "bg-chart-5", role: "Chart series 5" },
];

const statusColors: Swatch[] = [
  { name: "green-500", className: "bg-green-500", role: "Income" },
  { name: "red-500", className: "bg-red-500", role: "Expense" },
  { name: "yellow-500", className: "bg-yellow-500", role: "Loans" },
  { name: "blue-500", className: "bg-blue-500", role: "Owed" },
];

function SwatchGrid({ swatches }: Readonly<{ swatches: Swatch[] }>) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {swatches.map((swatch) => (
        <div key={swatch.name} className="space-y-1.5">
          <div
            className={`${swatch.className} h-16 w-full rounded-md border border-border/40`}
          />
          <div className="text-sm font-medium">{swatch.name}</div>
          <div className="text-xs text-muted-foreground">{swatch.role}</div>
        </div>
      ))}
    </div>
  );
}

export default function UiColorsPage() {
  return (
    <div className="space-y-6">
      <p className="text-muted-foreground max-w-2xl">
        Tokens are defined in src/app/globals.css and rendered here through
        Tailwind. Switching the app to dark mode recolors every swatch.
      </p>

      <Card className="border-border/40 shadow-sm">
        <CardHeader>
          <CardTitle>Theme tokens</CardTitle>
        </CardHeader>
        <CardContent>
          <SwatchGrid swatches={themeTokens} />
        </CardContent>
      </Card>

      <Card className="border-border/40 shadow-sm">
        <CardHeader>
          <CardTitle>Chart colors</CardTitle>
        </CardHeader>
        <CardContent>
          <SwatchGrid swatches={chartTokens} />
        </CardContent>
      </Card>

      <Card className="border-border/40 shadow-sm">
        <CardHeader>
          <CardTitle>Status colors (not tokens)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            The transactions screen hardcodes these with Tailwind utilities.
            They are not part of the token set. If status coloring spreads,
            promote them to named tokens so light and dark stay consistent.
          </p>
          <SwatchGrid swatches={statusColors} />
        </CardContent>
      </Card>
    </div>
  );
}
