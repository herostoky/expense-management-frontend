import Link from "next/link";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata = { title: "Log income | Expense Management" };

export default function NewIncomePage() {
  return (
    <AppPage
      title="Log income"
      description="Record a new income."
      backHref="/income"
      backLabel="Back to income"
    >
      <Card className="border-border/40 shadow-sm max-w-2xl">
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" type="number" placeholder="0" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="wallet">Wallet</Label>
              <Input id="wallet" placeholder="Bank Account" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Category</Label>
              <Input id="type" placeholder="Salary" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="note">Note</Label>
            <Input id="note" placeholder="Optional" />
          </div>
        </CardContent>
        <CardFooter className="gap-3">
          <Button className="cursor-pointer" asChild>
            <Link href="/income">Save</Link>
          </Button>
          <Button variant="outline" className="cursor-pointer" asChild>
            <Link href="/income">Cancel</Link>
          </Button>
        </CardFooter>
      </Card>
    </AppPage>
  );
}
