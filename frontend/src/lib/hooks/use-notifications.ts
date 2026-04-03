"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuthStore } from "@/lib/store/auth-store";
import { notificationApi } from "@/lib/api/notifications";

export function useUnreadCount() {
  const [count, setCount] = useState(0);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const refresh = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const { data } = await notificationApi.getUnreadCount();
      setCount(data.count);
    } catch {
      /* silent fail */
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 30000); // poll every 30s
    return () => clearInterval(interval);
  }, [refresh]);

  return { count, refresh };
}
