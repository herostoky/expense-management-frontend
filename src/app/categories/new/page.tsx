import Link from "next/link";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata = { title: "Add category | Expense Management" };

export default function NewCategoryPage() {
  return (
    <AppPage
      title="Add category"
      description="Create an expense or income type."
      backHref="/categories"
      backLabel="Back to categories"
    >
      <Card className="border-border/40 shadow-sm max-w-md">
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Groceries" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="kind">Kind</Label>
            <Input id="kind" placeholder="Expense or Income" />
          </div>
        </CardContent>
        <CardFooter className="gap-3">
          <Button className="cursor-pointer" asChild>
            <Link href="/categories">Save</Link>
          </Button>
          <Button variant="outline" className="cursor-pointer" asChild>
            <Link href="/categories">Cancel</Link>
          </Button>
        </CardFooter>
      </Card>
    </AppPage>
  );
}
