import Link from "next/link";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata = { title: "Settings | Expense Management" };

export default function SettingsPage() {
  return (
    <AppPage
      title="Settings"
      description="Preferences for your account."
      backHref="/dashboard"
      backLabel="Back to dashboard"
    >
      <Card className="border-border/40 shadow-sm max-w-md">
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currency">Currency</Label>
            <Input id="currency" defaultValue="MGA" />
            <p className="text-xs text-muted-foreground">
              One currency is supported for now.
            </p>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="cursor-pointer" asChild>
            <Link href="/dashboard">Save</Link>
          </Button>
        </CardFooter>
      </Card>
    </AppPage>
  );
}
