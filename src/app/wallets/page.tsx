import Link from "next/link";
import { PlusIcon, WalletIcon } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = { title: "Wallets | Expense Management" };

const wallets = [
  { id: "1", name: "Cash", balance: "320,000 MGA" },
  { id: "2", name: "Card", balance: "535,500 MGA" },
];

export default function WalletsPage() {
  return (
    <AppPage
      title="Wallets"
      description="You can have up to 3 wallets."
      backHref="/dashboard"
      backLabel="Back to dashboard"
      action={
        <Button className="cursor-pointer" asChild>
          <Link href="/wallets/new">
            <PlusIcon className="h-4 w-4 mr-2" />
            Add wallet
          </Link>
        </Button>
      }
    >
      <Card className="border-border/40 shadow-sm">
        <CardContent className="px-0">
          {wallets.map((wallet) => (
            <Link
              key={wallet.id}
              href={`/wallets/${wallet.id}/edit`}
              className="flex items-center justify-between px-6 py-4 hover:bg-accent/5 transition-colors border-b border-border/30 last:border-0 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <WalletIcon className="h-5 w-5 text-primary" />
                <span className="font-medium">{wallet.name}</span>
              </div>
              <span className="text-muted-foreground">{wallet.balance}</span>
            </Link>
          ))}
        </CardContent>
      </Card>
    </AppPage>
  );
}
