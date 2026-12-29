import Link from "next/link";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata = { title: "New transfer | Expense Management" };

export default function NewTransferPage() {
  return (
    <AppPage
      title="New transfer"
      description="Move money between two wallets."
      backHref="/transfers"
      backLabel="Back to transfers"
    >
      <Card className="border-border/40 shadow-sm max-w-2xl">
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="from">From wallet</Label>
              <Input id="from" placeholder="Bank Account" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="to">To wallet</Label>
              <Input id="to" placeholder="Cash" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" type="number" placeholder="0" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fee">Fee</Label>
              <Input id="fee" type="number" placeholder="0" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" />
            </div>
          </div>
        </CardContent>
        <CardFooter className="gap-3">
          <Button className="cursor-pointer" asChild>
            <Link href="/transfers">Save</Link>
          </Button>
          <Button variant="outline" className="cursor-pointer" asChild>
            <Link href="/transfers">Cancel</Link>
          </Button>
        </CardFooter>
      </Card>
    </AppPage>
  );
}
