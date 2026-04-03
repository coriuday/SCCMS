import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

export function relativeTime(date: string | Date): string {
  const now = Date.now();
  const then = new Date(date).getTime();
  const diff = now - then;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(date);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function statusColor(status: string): string {
  const map: Record<string, string> = {
    PENDING: "bg-yellow-500/15 text-yellow-600 dark:text-yellow-400",
    ASSIGNED: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    IN_PROGRESS: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
    ESCALATED: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
    RESOLVED: "bg-green-500/15 text-green-600 dark:text-green-400",
    CLOSED: "bg-gray-500/15 text-gray-600 dark:text-gray-400",
    REJECTED: "bg-red-500/15 text-red-600 dark:text-red-400",
  };
  return map[status] || "bg-gray-500/15 text-gray-600";
}

export function priorityColor(priority: string): string {
  const map: Record<string, string> = {
    LOW: "bg-slate-500/15 text-slate-600 dark:text-slate-400",
    MEDIUM: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    HIGH: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    CRITICAL: "bg-red-500/15 text-red-600 dark:text-red-400",
  };
  return map[priority] || "bg-gray-500/15 text-gray-600";
}
