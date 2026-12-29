import Link from "next/link";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function EditTransferPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <AppPage
      title="Edit transfer"
      description={`Transfer #${id}`}
      backHref="/transfers"
      backLabel="Back to transfers"
    >
      <Card className="border-border/40 shadow-sm max-w-2xl">
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="from">From wallet</Label>
              <Input id="from" defaultValue="Bank Account" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="to">To wallet</Label>
              <Input id="to" defaultValue="Cash" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" type="number" defaultValue="200000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fee">Fee</Label>
              <Input id="fee" type="number" defaultValue="1000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" defaultValue="2023-07-20" />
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
          <Button
            variant="destructive"
            className="ml-auto cursor-pointer"
            asChild
          >
            <Link href="/transfers">Delete</Link>
          </Button>
        </CardFooter>
      </Card>
    </AppPage>
  );
}
