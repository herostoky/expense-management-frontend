import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

type AppPageProps = {
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
};

// Shared page frame for the standalone app pages: padded, responsive
// container with an optional back link and a title/action header. The
// header row reserves its top right corner for the global theme toggle.
export function AppPage({
  title,
  description,
  backHref,
  backLabel = "Back",
  action,
  children,
}: Readonly<AppPageProps>) {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="space-y-4">
        {backHref ? (
          <Link
            href={backHref}
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-1" />
            {backLabel}
          </Link>
        ) : null}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:pr-14">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {title}
            </h1>
            {description ? (
              <p className="text-muted-foreground mt-1">{description}</p>
            ) : null}
          </div>
          {action ? (
            <div className="self-start sm:self-auto">{action}</div>
          ) : null}
        </div>
      </div>
      {children}
    </div>
  );
}
