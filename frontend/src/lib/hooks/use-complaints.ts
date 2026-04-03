"use client";

import { useState, useEffect, useCallback } from "react";
import { Complaint, complaintApi, PageResponse } from "@/lib/api";

interface UseComplaintsOptions {
  mine?: boolean;
  page?: number;
  size?: number;
  filters?: Record<string, string | number | undefined>;
}

export function useComplaints(options: UseComplaintsOptions = {}) {
  const { mine = true, page = 0, size = 10, filters = {} } = options;
  const [data, setData] = useState<PageResponse<Complaint> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = mine
        ? await complaintApi.getMy(page, size)
        : await complaintApi.getAll({ page, size, sort: "createdAt,desc", ...filters });
      setData(res.data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load complaints");
    } finally {
      setLoading(false);
    }
  }, [mine, page, size, JSON.stringify(filters)]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { data, loading, error, refetch: fetch };
}
