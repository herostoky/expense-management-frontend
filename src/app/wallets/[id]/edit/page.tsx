import Link from "next/link";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function EditWalletPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <AppPage
      title="Edit wallet"
      description={`Wallet #${id}`}
      backHref="/wallets"
      backLabel="Back to wallets"
    >
      <Card className="border-border/40 shadow-sm max-w-md">
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" defaultValue="Cash" />
          </div>
        </CardContent>
        <CardFooter className="gap-3">
          <Button className="cursor-pointer" asChild>
            <Link href="/wallets">Save</Link>
          </Button>
          <Button variant="outline" className="cursor-pointer" asChild>
            <Link href="/wallets">Cancel</Link>
          </Button>
          <Button
            variant="destructive"
            className="ml-auto cursor-pointer"
            asChild
          >
            <Link href="/wallets">Delete</Link>
          </Button>
        </CardFooter>
      </Card>
    </AppPage>
  );
}
