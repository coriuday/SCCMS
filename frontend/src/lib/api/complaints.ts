import { apiClient } from "./client";

export interface Complaint {
  id: string;
  ticketNumber: string;
  title: string;
  description: string;
  location?: string;
  status: string;
  priority: string;
  categoryName?: string;
  departmentName?: string;
  submittedByName: string;
  assignedToName?: string;
  adminRemarks?: string;
  aiCategory?: string;
  isDuplicate: boolean;
  resolvedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateComplaintPayload {
  title: string;
  description: string;
  location?: string;
  categoryId?: string;
}

export interface UpdateStatusPayload {
  status: string;
  priority?: string;
  assignedToId?: string;
  departmentId?: string;
  remarks?: string;
}

export interface PageResponse<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
}

export const complaintApi = {
  submit: (payload: CreateComplaintPayload) =>
    apiClient.post<Complaint>("/complaints", payload),

  getMy: (page = 0, size = 10) =>
    apiClient.get<PageResponse<Complaint>>("/complaints/my", {
      params: { page, size, sort: "createdAt,desc" },
    }),

  getById: (id: string) =>
    apiClient.get<Complaint>(`/complaints/${id}`),

  getAll: (params: Record<string, string | number | undefined>) =>
    apiClient.get<PageResponse<Complaint>>("/complaints", { params }),

  updateStatus: (id: string, payload: UpdateStatusPayload) =>
    apiClient.put<Complaint>(`/complaints/${id}/status`, payload),
};
