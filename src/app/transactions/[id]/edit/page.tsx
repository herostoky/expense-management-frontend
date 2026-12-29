import Link from "next/link";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function EditTransactionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <AppPage
      title="Edit transaction"
      description={`Transaction #${id}`}
      backHref="/transactions"
      backLabel="Back to transactions"
    >
      <Card className="border-border/40 shadow-sm max-w-2xl">
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Input id="type" defaultValue="Expense" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" type="number" defaultValue="85000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="wallet">Wallet</Label>
              <Input id="wallet" defaultValue="Credit Card" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input id="category" defaultValue="Food" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" defaultValue="2023-07-24" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="note">Note</Label>
              <Input id="note" defaultValue="Weekly grocery shopping" />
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
          <Button
            variant="destructive"
            className="ml-auto cursor-pointer"
            asChild
          >
            <Link href="/transactions">Delete</Link>
          </Button>
        </CardFooter>
      </Card>
    </AppPage>
  );
}
