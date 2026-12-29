import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type PageEntry = {
  route: string;
  title: string;
  file: string;
  status: string;
  summary: string;
  components: string[];
  links: string[];
};

const pages: PageEntry[] = [
  {
    route: "/",
    title: "Landing",
    file: "src/app/page.tsx",
    status: "Built",
    summary: "Marketing landing: hero, features grid, and footer.",
    components: [
      "HeroSection",
      "FeaturesSection",
      "FooterSection",
      "Button",
      "Card",
    ],
    links: ["/sign-up", "/sign-in", "#features"],
  },
  {
    route: "/sign-in",
    title: "Sign In",
    file: "src/app/sign-in/page.tsx",
    status: "Built, not wired",
    summary:
      "Email and password sign in with social buttons. Form has no handler yet.",
    components: ["Card", "Input", "Label", "Button", "Separator"],
    links: ["/sign-up", "/terms", "/privacy", "/forgot-password (dead)"],
  },
  {
    route: "/sign-up",
    title: "Sign Up",
    file: "src/app/sign-up/page.tsx",
    status: "Built, not wired",
    summary:
      "Registration form with a terms checkbox and social buttons. Form has no handler yet.",
    components: ["Card", "Input", "Label", "Checkbox", "Button", "Separator"],
    links: ["/sign-in", "/terms", "/privacy"],
  },
  {
    route: "/privacy",
    title: "Privacy Policy",
    file: "src/app/privacy/page.tsx",
    status: "Built, static",
    summary: "Static legal content from a local array.",
    components: ["Button"],
    links: ["/"],
  },
  {
    route: "/terms",
    title: "Terms of Service",
    file: "src/app/terms/page.tsx",
    status: "Built, static",
    summary: "Static legal content from a local array.",
    components: ["Button"],
    links: ["/"],
  },
  {
    route: "/transactions",
    title: "Transactions",
    file: "src/app/transactions/page.tsx",
    status: "Built, static, not wired",
    summary:
      "Summary cards and a day grouped transaction list. All demo data, no controls wired.",
    components: ["Card", "Badge", "Button"],
    links: [],
  },
];

export default function UiPagesPage() {
  return (
    <div className="space-y-4">
      <p className="text-muted-foreground max-w-2xl">
        Every route the app serves today. Open any page to see the real screen.
      </p>

      {pages.map((page) => (
        <Card key={page.route} className="border-border/40 shadow-sm">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2">
                  {page.title}
                  <span className="text-sm font-normal text-muted-foreground">
                    {page.route}
                  </span>
                </CardTitle>
                <Badge variant="outline" className="text-xs">
                  {page.status}
                </Badge>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="cursor-pointer"
                asChild
              >
                <Link href={page.route}>Open page</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="text-muted-foreground">{page.summary}</p>
            <p className="text-xs text-muted-foreground font-mono">
              {page.file}
            </p>
            <div className="flex flex-wrap gap-1.5">
              <span className="text-xs text-muted-foreground mr-1">
                Components:
              </span>
              {page.components.map((component) => (
                <Badge key={component} variant="secondary" className="text-xs">
                  {component}
                </Badge>
              ))}
            </div>
            {page.links.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                <span className="text-xs text-muted-foreground mr-1">
                  Links out:
                </span>
                {page.links.map((link) => (
                  <Badge key={link} variant="outline" className="text-xs">
                    {link}
                  </Badge>
                ))}
              </div>
            ) : null}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
