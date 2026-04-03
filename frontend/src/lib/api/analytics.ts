import { apiClient } from "./client";

export const analyticsApi = {
  getOverview: () =>
    apiClient.get("/analytics/overview"),

  getTrends: (days = 30) =>
    apiClient.get("/analytics/trends", { params: { days } }),

  getDepartmentPerformance: (from: string, to: string) =>
    apiClient.get("/analytics/department-performance", { params: { from, to } }),

  getCategoryDistribution: () =>
    apiClient.get("/analytics/category-distribution"),

  getResolutionTime: () =>
    apiClient.get("/analytics/resolution-time"),
};
