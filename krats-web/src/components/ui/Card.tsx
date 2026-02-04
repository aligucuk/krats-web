import { cn } from "@/lib/cn";

export function Card(props: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card shadow-sm",
        props.className
      )}
    >
      {props.children}
    </div>
  );
}

export function CardHeader(props: { className?: string; children: React.ReactNode }) {
  return <div className={cn("p-6 pb-3", props.className)}>{props.children}</div>;
}

export function CardContent(props: { className?: string; children: React.ReactNode }) {
  return <div className={cn("p-6 pt-0", props.className)}>{props.children}</div>;
}