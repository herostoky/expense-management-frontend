"use client";

import { useState } from "react";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { uiComponents } from "../_components/component-registry";

function Section({
  title,
  description,
  children,
}: Readonly<{
  title: string;
  description: string;
  children: React.ReactNode;
}>) {
  return (
    <Card className="border-border/40 shadow-sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">{children}</CardContent>
    </Card>
  );
}

export default function UiComponentsPage() {
  const [count, setCount] = useState(0);
  const [agreed, setAgreed] = useState(false);
  const [text, setText] = useState("");

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground max-w-2xl">
        Every shadcn primitive, rendered live. The buttons, checkbox, and input
        below are interactive.
      </p>

      <div className="flex flex-wrap gap-1.5">
        {uiComponents.map((component) => (
          <Badge key={component.name} variant="secondary">
            {component.name}
          </Badge>
        ))}
      </div>

      <Section
        title="Button"
        description="Variants, sizes, states, and an icon button. Click to prove it works."
      >
        <div className="flex flex-wrap gap-3">
          <Button className="cursor-pointer">Default</Button>
          <Button variant="secondary" className="cursor-pointer">
            Secondary
          </Button>
          <Button variant="outline" className="cursor-pointer">
            Outline
          </Button>
          <Button variant="ghost" className="cursor-pointer">
            Ghost
          </Button>
          <Button variant="link" className="cursor-pointer">
            Link
          </Button>
          <Button variant="destructive" className="cursor-pointer">
            Destructive
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" className="cursor-pointer">
            Small
          </Button>
          <Button size="default" className="cursor-pointer">
            Default
          </Button>
          <Button size="lg" className="cursor-pointer">
            Large
          </Button>
          <Button size="icon" aria-label="Add" className="cursor-pointer">
            <PlusIcon />
          </Button>
          <Button
            variant="destructive"
            size="icon"
            aria-label="Delete"
            className="cursor-pointer"
          >
            <Trash2Icon />
          </Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setCount((value) => value + 1)}
            className="cursor-pointer"
          >
            <PlusIcon /> Clicked {count} times
          </Button>
        </div>
      </Section>

      <Section title="Badge" description="Status and label chips.">
        <div className="flex flex-wrap gap-3">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </Section>

      <Section
        title="Input and Label"
        description="Type below, the value echoes live."
      >
        <div className="max-w-sm space-y-2">
          <Label htmlFor="demo-input">Your text</Label>
          <Input
            id="demo-input"
            placeholder="Type something"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <p className="text-sm text-muted-foreground">
            Value: {text.length > 0 ? text : "(empty)"}
          </p>
        </div>
      </Section>

      <Section
        title="Checkbox"
        description="Controlled, toggle it to see the state change."
      >
        <div className="flex items-center gap-2">
          <Checkbox
            id="demo-check"
            checked={agreed}
            onCheckedChange={(value) => setAgreed(value === true)}
          />
          <Label htmlFor="demo-check">{agreed ? "Checked" : "Unchecked"}</Label>
        </div>
      </Section>

      <Section
        title="Separator"
        description="Horizontal and vertical dividers."
      >
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Above</p>
          <Separator />
          <p className="text-sm text-muted-foreground">Below</p>
        </div>
        <div className="flex h-8 items-center gap-3 text-sm text-muted-foreground">
          <span>Left</span>
          <Separator orientation="vertical" />
          <span>Right</span>
        </div>
      </Section>

      <Section
        title="Card"
        description="The surface used across the app. This whole page is built from cards."
      >
        <Card className="max-w-sm border-border/40">
          <CardHeader>
            <CardTitle>Card title</CardTitle>
            <CardDescription>Card description text.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Card content area.</p>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
