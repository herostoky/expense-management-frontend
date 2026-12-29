import Link from "next/link";
import { PlusIcon, ArrowLeftRightIcon } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = { title: "Transfers | Expense Management" };

const transfers = [
  {
    id: "1",
    from: "Bank Account",
    to: "Cash",
    amount: "200,000 MGA",
    fee: "fee 1,000 MGA",
  },
  { id: "2", from: "Cash", to: "Card", amount: "50,000 MGA", fee: "no fee" },
];

export default function TransfersPage() {
  return (
    <AppPage
      title="Transfers"
      description="Money moved between wallets."
      backHref="/dashboard"
      backLabel="Back to dashboard"
      action={
        <Button className="cursor-pointer" asChild>
          <Link href="/transfers/new">
            <PlusIcon className="h-4 w-4 mr-2" />
            New transfer
          </Link>
        </Button>
      }
    >
      <Card className="border-border/40 shadow-sm">
        <CardContent className="px-0">
          {transfers.map((transfer) => (
            <Link
              key={transfer.id}
              href={`/transfers/${transfer.id}/edit`}
              className="flex items-center justify-between px-6 py-4 hover:bg-accent/5 transition-colors border-b border-border/30 last:border-0 cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ArrowLeftRightIcon className="h-5 w-5 text-primary shrink-0" />
                <div className="min-w-0">
                  <div className="font-medium">
                    {transfer.from} to {transfer.to}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {transfer.fee}
                  </div>
                </div>
              </div>
              <span className="font-medium shrink-0">{transfer.amount}</span>
            </Link>
          ))}
        </CardContent>
      </Card>
    </AppPage>
  );
}
