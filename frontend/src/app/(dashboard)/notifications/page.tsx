"use client";

import { useEffect, useState } from "react";
import { notificationApi, Notification } from "@/lib/api/notifications";
import { useAuthStore } from "@/lib/store/auth-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn, relativeTime } from "@/lib/utils";
import { Bell, CheckCheck, Mail, MailOpen } from "lucide-react";

export default function NotificationsPage() {
  const user = useAuthStore((s) => s.user);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const { data } = await notificationApi.getMy();
        setNotifications(data.content || []);
      } catch {
        /* silent */
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleMarkAllRead = async () => {
    try {
      await notificationApi.markAllRead();
      setNotifications((prev) =>
        prev.map((n) => ({ ...n, isRead: true }))
      );
    } catch {
      /* silent */
    }
  };

  const handleMarkRead = async (id: string) => {
    try {
      await notificationApi.markAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
    } catch {
      /* silent */
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {unreadCount > 0 ? `${unreadCount} unread` : "All caught up!"}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={handleMarkAllRead}>
            <CheckCheck className="h-4 w-4 mr-2" />
            Mark all read
          </Button>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton h-20 w-full rounded-xl" />
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && notifications.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Bell className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No notifications</h3>
            <p className="text-muted-foreground text-sm">
              You'll be notified when there are updates on your complaints.
            </p>
          </CardContent>
        </Card>
      )}

      {/* List */}
      <div className="space-y-2">
        {notifications.map((notif) => (
          <Card
            key={notif.id}
            className={cn(
              "cursor-pointer transition-all duration-200 hover:shadow-md",
              !notif.isRead && "border-primary/30 bg-primary/[0.02]"
            )}
            onClick={() => !notif.isRead && handleMarkRead(notif.id)}
          >
            <CardContent className="py-4 px-5 flex items-start gap-3">
              <div className="mt-0.5">
                {notif.isRead ? (
                  <MailOpen className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Mail className="h-4 w-4 text-primary" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className={cn("text-sm font-medium", !notif.isRead && "text-primary")}>
                  {notif.title}
                </h4>
                <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                  {notif.message}
                </p>
                <p className="text-[11px] text-muted-foreground mt-1">
                  {relativeTime(notif.createdAt)}
                </p>
              </div>
              {!notif.isRead && (
                <div className="h-2 w-2 rounded-full bg-primary shrink-0 mt-2" />
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
