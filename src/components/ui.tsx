import Link from "next/link";
import { ChevronLeft, type LucideIcon } from "lucide-react";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
    >
      <ChevronLeft size={16} />
      {label}
    </Link>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-border bg-surface p-5 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

const badgeTones: Record<string, string> = {
  verde: "bg-brand-soft text-brand",
  ambar: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  rojo: "bg-red-500/10 text-red-600 dark:text-red-400",
  gris: "bg-foreground/5 text-muted-foreground",
  azul: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
};

export function Badge({
  children,
  tone = "gris",
}: {
  children: React.ReactNode;
  tone?: keyof typeof badgeTones;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${badgeTones[tone]}`}
    >
      {children}
    </span>
  );
}

export function StatTile({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <Card className="flex items-start gap-3">
      <div className="rounded-lg bg-brand-soft p-2 text-brand">
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-0.5 font-mono text-base font-semibold leading-tight tracking-tight sm:text-lg lg:text-xl">
          {value}
        </p>
        {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
      </div>
    </Card>
  );
}

export function EmptyAction({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <Card className="flex flex-col items-center gap-2 py-10 text-center text-muted-foreground">
      <Icon size={28} className="text-brand" />
      <p className="font-medium text-foreground">{title}</p>
      <p className="max-w-sm text-sm">{description}</p>
    </Card>
  );
}
