import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline" | "destructive";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
        {
          "bg-primary/10 text-primary": variant === "default",
          "bg-secondary text-secondary-foreground": variant === "secondary",
          "border border-input bg-background": variant === "outline",
          "bg-destructive/10 text-destructive": variant === "destructive",
        },
        className
      )}
      {...props}
    />
  );
}

export function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    PENDING: "bg-yellow-500/15 text-yellow-600 dark:text-yellow-400 border-yellow-500/30",
    ASSIGNED: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
    IN_PROGRESS: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
    ESCALATED: "bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/30",
    RESOLVED: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    CLOSED: "bg-gray-500/15 text-gray-600 dark:text-gray-400 border-gray-500/30",
    REJECTED: "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        colors[status] || "bg-gray-500/15 text-gray-600"
      )}
    >
      <span
        className={cn("h-1.5 w-1.5 rounded-full", {
          "bg-yellow-500": status === "PENDING",
          "bg-blue-500": status === "ASSIGNED",
          "bg-indigo-500": status === "IN_PROGRESS",
          "bg-orange-500": status === "ESCALATED",
          "bg-emerald-500": status === "RESOLVED",
          "bg-gray-500": status === "CLOSED",
          "bg-red-500": status === "REJECTED",
        })}
      />
      {status.replace("_", " ")}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: string }) {
  const colors: Record<string, string> = {
    LOW: "bg-slate-500/15 text-slate-600 dark:text-slate-400",
    MEDIUM: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    HIGH: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    CRITICAL: "bg-red-500/15 text-red-600 dark:text-red-400 animate-pulse",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        colors[priority] || "bg-gray-500/15 text-gray-600"
      )}
    >
      {priority}
    </span>
  );
}
