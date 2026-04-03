import { apiClient } from "./client";

export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  readAt?: string;
  createdAt: string;
}

export const notificationApi = {
  getMy: (page = 0, size = 20) =>
    apiClient.get("/notifications", { params: { page, size } }),

  getUnreadCount: () =>
    apiClient.get<{ count: number }>("/notifications/unread-count"),

  markAsRead: (id: string) =>
    apiClient.put(`/notifications/${id}/read`),

  markAllRead: () =>
    apiClient.put("/notifications/read-all"),
};
