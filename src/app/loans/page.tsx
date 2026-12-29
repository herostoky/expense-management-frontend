import Link from "next/link";
import { PlusIcon, HandshakeIcon } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = { title: "Loans | Expense Management" };

const loans = [
  {
    id: "1",
    contact: "John",
    direction: "Lent",
    outstanding: "100,000 MGA owed to you",
  },
  {
    id: "2",
    contact: "Rakoto",
    direction: "Borrowed",
    outstanding: "200,000 MGA you owe",
  },
];

export default function LoansPage() {
  return (
    <AppPage
      title="Loans"
      description="What you lent and what you owe."
      backHref="/dashboard"
      backLabel="Back to dashboard"
      action={
        <Button className="cursor-pointer" asChild>
          <Link href="/loans/new">
            <PlusIcon className="h-4 w-4 mr-2" />
            Open loan
          </Link>
        </Button>
      }
    >
      <Card className="border-border/40 shadow-sm">
        <CardContent className="px-0">
          {loans.map((loan) => (
            <Link
              key={loan.id}
              href={`/loans/${loan.id}/edit`}
              className="flex items-center justify-between px-6 py-4 hover:bg-accent/5 transition-colors border-b border-border/30 last:border-0 cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <HandshakeIcon className="h-5 w-5 text-yellow-500 shrink-0" />
                <div className="min-w-0">
                  <div className="font-medium flex items-center gap-2">
                    {loan.contact}
                    <Badge variant="outline" className="text-xs">
                      {loan.direction}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {loan.outstanding}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>
    </AppPage>
  );
}
