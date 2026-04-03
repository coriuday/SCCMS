"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { complaintApi, Complaint } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, PriorityBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import {
  ArrowLeft,
  MapPin,
  User,
  CalendarDays,
  Brain,
  MessageSquare,
} from "lucide-react";

export default function ComplaintDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const { data } = await complaintApi.getById(id);
        setComplaint(data);
      } catch {
        router.push("/complaints");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id, router]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="skeleton h-8 w-48" />
        <div className="skeleton h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (!complaint) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back */}
      <Button variant="ghost" onClick={() => router.back()} className="gap-2 -ml-2">
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="font-mono text-sm text-muted-foreground">
            {complaint.ticketNumber}
          </span>
          <StatusBadge status={complaint.status} />
          <PriorityBadge priority={complaint.priority} />
        </div>
        <h1 className="text-2xl font-bold">{complaint.title}</h1>
      </div>

      {/* Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{complaint.description}</p>

          <div className="grid grid-cols-2 gap-4 pt-2 border-t">
            {complaint.location && (
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{complaint.location}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>{complaint.submittedByName}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CalendarDays className="h-4 w-4 text-muted-foreground" />
              <span>{formatDate(complaint.createdAt)}</span>
            </div>
            {complaint.categoryName && (
              <div className="flex items-center gap-2 text-sm">
                <span className="px-2 py-0.5 rounded-full bg-secondary text-xs">
                  {complaint.categoryName}
                </span>
              </div>
            )}
          </div>

          {/* AI Analysis */}
          {complaint.aiCategory && (
            <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/10">
              <div className="flex items-center gap-2 mb-1">
                <Brain className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">AI Analysis</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Categorized as <strong>{complaint.aiCategory}</strong>
                {complaint.isDuplicate && (
                  <span className="text-amber-500"> — Possible duplicate detected</span>
                )}
              </p>
            </div>
          )}

          {/* Admin Remarks */}
          {complaint.adminRemarks && (
            <div className="mt-4 p-3 rounded-lg bg-muted">
              <div className="flex items-center gap-2 mb-1">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Admin Remarks</span>
              </div>
              <p className="text-sm text-muted-foreground">{complaint.adminRemarks}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Timeline placeholder */}
      {complaint.resolvedAt && (
        <Card>
          <CardContent className="py-4">
            <p className="text-sm text-emerald-600 dark:text-emerald-400">
              ✓ Resolved on {formatDate(complaint.resolvedAt)}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
