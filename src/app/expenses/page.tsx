import Link from "next/link";
import { PlusIcon, ArrowDownCircleIcon } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = { title: "Expenses | Expense Management" };

const expenses = [
  {
    id: "1",
    title: "Supermarket",
    type: "Food",
    wallet: "Credit Card",
    amount: "-85,000 MGA",
  },
  {
    id: "2",
    title: "Rent",
    type: "Housing",
    wallet: "Bank Account",
    amount: "-350,000 MGA",
  },
  {
    id: "3",
    title: "Internet Bill",
    type: "Utilities",
    wallet: "Bank Account",
    amount: "-120,000 MGA",
  },
];

export default function ExpensesPage() {
  return (
    <AppPage
      title="Expenses"
      description="What you spent."
      backHref="/dashboard"
      backLabel="Back to dashboard"
      action={
        <Button className="cursor-pointer" asChild>
          <Link href="/expenses/new">
            <PlusIcon className="h-4 w-4 mr-2" />
            Log expense
          </Link>
        </Button>
      }
    >
      <Card className="border-border/40 shadow-sm">
        <CardContent className="px-0">
          {expenses.map((expense) => (
            <Link
              key={expense.id}
              href={`/expenses/${expense.id}/edit`}
              className="flex items-center justify-between px-6 py-4 hover:bg-accent/5 transition-colors border-b border-border/30 last:border-0 cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ArrowDownCircleIcon className="h-5 w-5 text-red-500 shrink-0" />
                <div className="min-w-0">
                  <div className="font-medium flex items-center gap-2">
                    {expense.title}
                    <Badge variant="outline" className="text-xs">
                      {expense.type}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {expense.wallet}
                  </div>
                </div>
              </div>
              <span className="font-medium text-red-500 shrink-0">
                {expense.amount}
              </span>
            </Link>
          ))}
        </CardContent>
      </Card>
    </AppPage>
  );
}
