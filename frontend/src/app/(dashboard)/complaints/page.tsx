"use client";

import Link from "next/link";
import { useComplaints } from "@/lib/hooks/use-complaints";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, PriorityBadge } from "@/components/ui/badge";
import { relativeTime } from "@/lib/utils";
import { Plus, FileText, Clock } from "lucide-react";
import type { Metadata } from "next";

export default function ComplaintsPage() {
  const { data, loading, error } = useComplaints({ mine: true });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Complaints</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Track and manage your submitted complaints
          </p>
        </div>
        <Link href="/complaints/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Complaint
          </Button>
        </Link>
      </div>

      {/* Loading */}
      {loading && (
        <div className="grid gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-28 w-full rounded-xl" />
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="py-4 text-sm text-destructive">{error}</CardContent>
        </Card>
      )}

      {/* Empty */}
      {!loading && data?.content.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No complaints yet</h3>
            <p className="text-muted-foreground text-sm mb-4 max-w-sm">
              Submit your first complaint to get started. Our team will review and resolve it promptly.
            </p>
            <Link href="/complaints/new">
              <Button>Submit First Complaint</Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Complaint List */}
      {data?.content.map((complaint) => (
        <Link key={complaint.id} href={`/complaints/${complaint.id}`}>
          <Card className="card-hover cursor-pointer">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-mono text-muted-foreground">
                      {complaint.ticketNumber}
                    </span>
                    <StatusBadge status={complaint.status} />
                    <PriorityBadge priority={complaint.priority} />
                  </div>
                  <h3 className="font-semibold text-base truncate">{complaint.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {complaint.description}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0">
                  <Clock className="h-3.5 w-3.5" />
                  {relativeTime(complaint.createdAt)}
                </div>
              </div>
              {complaint.categoryName && (
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                    {complaint.categoryName}
                  </span>
                  {complaint.departmentName && (
                    <span className="text-xs text-muted-foreground">
                      • {complaint.departmentName}
                    </span>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </Link>
      ))}

      {/* Pagination info */}
      {data && data.totalPages > 1 && (
        <p className="text-center text-sm text-muted-foreground">
          Showing {data.content.length} of {data.totalElements} complaints
        </p>
      )}
    </div>
  );
}
