import Link from "next/link";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const repayments = [
  { id: "1", date: "2023-07-10", amount: "50,000 MGA" },
  { id: "2", date: "2023-07-20", amount: "50,000 MGA" },
];

export default async function EditLoanPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <AppPage
      title="Edit loan"
      description={`Loan #${id}`}
      backHref="/loans"
      backLabel="Back to loans"
    >
      <div className="space-y-6 max-w-2xl">
        <Card className="border-border/40 shadow-sm">
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="direction">Direction</Label>
                <Input id="direction" defaultValue="Lent" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact">Contact</Label>
                <Input id="contact" defaultValue="John" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input id="amount" type="number" defaultValue="200000" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="wallet">Wallet</Label>
                <Input id="wallet" defaultValue="Cash" />
              </div>
            </div>
          </CardContent>
          <CardFooter className="gap-3">
            <Button className="cursor-pointer" asChild>
              <Link href="/loans">Save</Link>
            </Button>
            <Button variant="outline" className="cursor-pointer" asChild>
              <Link href="/loans">Cancel</Link>
            </Button>
            <Button
              variant="destructive"
              className="ml-auto cursor-pointer"
              asChild
            >
              <Link href="/loans">Delete</Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="border-border/40 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Repayments</CardTitle>
            <Button size="sm" variant="outline" className="cursor-pointer">
              Add repayment
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {repayments.map((repayment, index) => (
              <div key={repayment.id}>
                {index > 0 ? <Separator className="mb-3" /> : null}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {repayment.date}
                  </span>
                  <span className="font-medium">{repayment.amount}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppPage>
  );
}
