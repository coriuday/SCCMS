"use client";

import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { NotificationBell } from "@/components/layout/notification-bell";
import { useAuthStore } from "@/lib/store/auth-store";
import { Menu } from "lucide-react";

interface TopBarProps {
  title?: string;
  onMenuClick?: () => void;
}

export function TopBar({ title, onMenuClick }: TopBarProps) {
  const user = useAuthStore((s) => s.user);

  return (
    <header className="sticky top-0 z-40 flex items-center gap-4 border-b bg-background/80 backdrop-blur-xl px-6 h-16">
      {/* Mobile menu */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg hover:bg-accent transition-colors"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Title */}
      <div className="flex-1">
        <h2 className="text-lg font-semibold tracking-tight">
          {title || `Welcome back, ${user?.fullName?.split(" ")[0] || "User"}`}
        </h2>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <NotificationBell />
        <ThemeSwitcher />
      </div>
    </header>
  );
}
