import type { Metadata } from "next";
import Link from "next/link";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
  title: "New transaction | Expense Management",
};

export default function NewTransactionPage() {
  return (
    <AppPage
      title="New transaction"
      description="Record an expense, income, transfer, or loan."
      backHref="/transactions"
      backLabel="Back to transactions"
    >
      <Card className="border-border/40 shadow-sm max-w-2xl">
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Input id="type" placeholder="Expense, Income, Transfer, Loan" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" type="number" placeholder="0" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="wallet">Wallet</Label>
              <Input id="wallet" placeholder="Cash" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input id="category" placeholder="Food" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="note">Note</Label>
              <Input id="note" placeholder="Optional" />
            </div>
          </div>
        </CardContent>
        <CardFooter className="gap-3">
          <Button className="cursor-pointer" asChild>
            <Link href="/transactions">Save</Link>
          </Button>
          <Button variant="outline" className="cursor-pointer" asChild>
            <Link href="/transactions">Cancel</Link>
          </Button>
        </CardFooter>
      </Card>
    </AppPage>
  );
}
