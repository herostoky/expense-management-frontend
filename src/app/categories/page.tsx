import Link from "next/link";
import { PlusIcon } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Categories | Expense Management" };

const expenseTypes = ["Food", "Housing", "Utilities", "Shopping", "Other"];
const incomeTypes = ["Salary", "Freelance", "Other"];

export default function CategoriesPage() {
  return (
    <AppPage
      title="Categories"
      description="Your expense and income types."
      backHref="/dashboard"
      backLabel="Back to dashboard"
      action={
        <Button className="cursor-pointer" asChild>
          <Link href="/categories/new">
            <PlusIcon className="h-4 w-4 mr-2" />
            Add category
          </Link>
        </Button>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-border/40 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Expense types</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {expenseTypes.map((type) => (
              <Badge key={type} variant="secondary">
                {type}
              </Badge>
            ))}
          </CardContent>
        </Card>
        <Card className="border-border/40 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Income types</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {incomeTypes.map((type) => (
              <Badge key={type} variant="secondary">
                {type}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppPage>
  );
}
