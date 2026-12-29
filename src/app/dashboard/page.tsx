import type { Metadata } from "next";
import Link from "next/link";
import {
  WalletIcon,
  ReceiptIcon,
  ArrowDownCircleIcon,
  ArrowUpCircleIcon,
  ArrowLeftRightIcon,
  HandshakeIcon,
  TagsIcon,
  SettingsIcon,
} from "lucide-react";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Dashboard | Expense Management",
};

const sections = [
  {
    href: "/transactions",
    title: "Transactions",
    description: "All movements in one place.",
    icon: ReceiptIcon,
  },
  {
    href: "/wallets",
    title: "Wallets",
    description: "Balances across your wallets.",
    icon: WalletIcon,
  },
  {
    href: "/expenses",
    title: "Expenses",
    description: "What you spent.",
    icon: ArrowDownCircleIcon,
  },
  {
    href: "/income",
    title: "Income",
    description: "What you earned.",
    icon: ArrowUpCircleIcon,
  },
  {
    href: "/transfers",
    title: "Transfers",
    description: "Money moved between wallets.",
    icon: ArrowLeftRightIcon,
  },
  {
    href: "/loans",
    title: "Loans",
    description: "What you lent and owe.",
    icon: HandshakeIcon,
  },
  {
    href: "/categories",
    title: "Categories",
    description: "Expense and income types.",
    icon: TagsIcon,
  },
  {
    href: "/settings",
    title: "Settings",
    description: "Currency and preferences.",
    icon: SettingsIcon,
  },
];

export default function DashboardPage() {
  return (
    <AppPage
      title="Dashboard"
      description="Overview of your money."
      action={
        <Button variant="outline" className="cursor-pointer" asChild>
          <Link href="/sign-in">Sign out</Link>
        </Button>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <Link
              key={section.href}
              href={section.href}
              className="cursor-pointer"
            >
              <Card className="h-full border-border/40 shadow-sm hover:shadow-md hover:border-primary/30 transition-all">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Icon className="h-5 w-5 text-primary" />
                    {section.title}
                  </CardTitle>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="text-sm text-primary">Open</span>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </AppPage>
  );
}
