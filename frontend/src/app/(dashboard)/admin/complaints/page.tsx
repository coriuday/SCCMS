"use client";

import { useState } from "react";
import { useComplaints } from "@/lib/hooks/use-complaints";
import { complaintApi, UpdateStatusPayload } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, PriorityBadge } from "@/components/ui/badge";
import { relativeTime } from "@/lib/utils";
import { Clock, ChevronDown } from "lucide-react";

const STATUSES = ["PENDING", "ASSIGNED", "IN_PROGRESS", "ESCALATED", "RESOLVED", "CLOSED", "REJECTED"];

export default function AdminComplaintsPage() {
  const [statusFilter, setStatusFilter] = useState<string | undefined>();
  const { data, loading, refetch } = useComplaints({
    mine: false,
    filters: statusFilter ? { status: statusFilter } : {},
  });

  const handleStatusChange = async (complaintId: string, newStatus: string) => {
    try {
      await complaintApi.updateStatus(complaintId, { status: newStatus } as UpdateStatusPayload);
      refetch();
    } catch {
      /* toast error */
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Manage Complaints</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Review, assign, and resolve campus complaints
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        <Button
          variant={!statusFilter ? "default" : "outline"}
          size="sm"
          onClick={() => setStatusFilter(undefined)}
        >
          All
        </Button>
        {STATUSES.map((s) => (
          <Button
            key={s}
            variant={statusFilter === s ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter(s)}
          >
            {s.replace("_", " ")}
          </Button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <div className="grid gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton h-24 w-full rounded-xl" />
          ))}
        </div>
      )}

      {/* List */}
      {data?.content.map((complaint) => (
        <Card key={complaint.id} className="card-hover">
          <CardContent className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className="text-xs font-mono text-muted-foreground">
                    {complaint.ticketNumber}
                  </span>
                  <StatusBadge status={complaint.status} />
                  <PriorityBadge priority={complaint.priority} />
                  {complaint.isDuplicate && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600">
                      DUPLICATE
                    </span>
                  )}
                </div>
                <h3 className="font-semibold">{complaint.title}</h3>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                  {complaint.description}
                </p>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  <span>By: {complaint.submittedByName}</span>
                  {complaint.departmentName && <span>Dept: {complaint.departmentName}</span>}
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {relativeTime(complaint.createdAt)}
                  </span>
                </div>
              </div>

              {/* Quick status change */}
              <div className="relative">
                <select
                  value={complaint.status}
                  onChange={(e) => handleStatusChange(complaint.id, e.target.value)}
                  className="appearance-none bg-secondary text-secondary-foreground text-xs rounded-lg px-3 py-2 pr-8 font-medium cursor-pointer hover:bg-accent transition-colors"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s.replace("_", " ")}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 pointer-events-none text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Total */}
      {data && (
        <p className="text-center text-sm text-muted-foreground">
          {data.totalElements} complaint{data.totalElements !== 1 ? "s" : ""} total
        </p>
      )}
    </div>
  );
}
