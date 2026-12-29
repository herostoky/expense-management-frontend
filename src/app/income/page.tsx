import Link from "next/link";
import { PlusIcon, ArrowUpCircleIcon } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = { title: "Income | Expense Management" };

const income = [
  {
    id: "1",
    title: "Salary",
    type: "Wages",
    wallet: "Bank Account",
    amount: "+2,000,000 MGA",
  },
  {
    id: "2",
    title: "Freelance",
    type: "Other",
    wallet: "Cash",
    amount: "+345,000 MGA",
  },
];

export default function IncomePage() {
  return (
    <AppPage
      title="Income"
      description="What you earned."
      backHref="/dashboard"
      backLabel="Back to dashboard"
      action={
        <Button className="cursor-pointer" asChild>
          <Link href="/income/new">
            <PlusIcon className="h-4 w-4 mr-2" />
            Log income
          </Link>
        </Button>
      }
    >
      <Card className="border-border/40 shadow-sm">
        <CardContent className="px-0">
          {income.map((entry) => (
            <Link
              key={entry.id}
              href={`/income/${entry.id}/edit`}
              className="flex items-center justify-between px-6 py-4 hover:bg-accent/5 transition-colors border-b border-border/30 last:border-0 cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ArrowUpCircleIcon className="h-5 w-5 text-green-500 shrink-0" />
                <div className="min-w-0">
                  <div className="font-medium flex items-center gap-2">
                    {entry.title}
                    <Badge variant="outline" className="text-xs">
                      {entry.type}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {entry.wallet}
                  </div>
                </div>
              </div>
              <span className="font-medium text-green-500 shrink-0">
                {entry.amount}
              </span>
            </Link>
          ))}
        </CardContent>
      </Card>
    </AppPage>
  );
}
