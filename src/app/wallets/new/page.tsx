import Link from "next/link";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata = { title: "Add wallet | Expense Management" };

export default function NewWalletPage() {
  return (
    <AppPage
      title="Add wallet"
      description="Name your new wallet."
      backHref="/wallets"
      backLabel="Back to wallets"
    >
      <Card className="border-border/40 shadow-sm max-w-md">
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Savings" />
          </div>
        </CardContent>
        <CardFooter className="gap-3">
          <Button className="cursor-pointer" asChild>
            <Link href="/wallets">Save</Link>
          </Button>
          <Button variant="outline" className="cursor-pointer" asChild>
            <Link href="/wallets">Cancel</Link>
          </Button>
        </CardFooter>
      </Card>
    </AppPage>
  );
}
