"use client";

import { useEffect, useState } from "react";
import { analyticsApi } from "@/lib/api/analytics";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FileText,
  Clock,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  BarChart3,
} from "lucide-react";

interface Overview {
  total: number;
  pending: number;
  inProgress: number;
  resolved: number;
  escalated: number;
  critical: number;
  todayNew: number;
}

export default function AnalyticsPage() {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const { data } = await analyticsApi.getOverview();
        setOverview(data);
      } catch {
        /* silent */
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const stats = overview
    ? [
        { label: "Total", value: overview.total, icon: FileText, color: "text-primary" },
        { label: "Pending", value: overview.pending, icon: Clock, color: "text-yellow-500" },
        { label: "In Progress", value: overview.inProgress, icon: TrendingUp, color: "text-indigo-500" },
        { label: "Resolved", value: overview.resolved, icon: CheckCircle, color: "text-emerald-500" },
        { label: "Escalated", value: overview.escalated, icon: AlertTriangle, color: "text-orange-500" },
        { label: "Critical", value: overview.critical, icon: AlertTriangle, color: "text-red-500" },
        { label: "Today", value: overview.todayNew, icon: BarChart3, color: "text-blue-500" },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Campus complaint insights and performance metrics
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {loading
          ? Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="skeleton h-24 rounded-xl" />
            ))
          : stats.map((stat) => (
              <Card key={stat.label} className="card-hover">
                <CardContent className="p-4 flex flex-col items-center text-center">
                  <stat.icon className={`h-5 w-5 mb-2 ${stat.color}`} />
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
      </div>

      {/* Charts placeholder */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Complaint Trends (30 days)</CardTitle>
          </CardHeader>
          <CardContent className="h-64 flex items-center justify-center text-muted-foreground text-sm">
            <div className="text-center">
              <BarChart3 className="h-10 w-10 mx-auto mb-2 opacity-30" />
              Connect Recharts to <code className="text-xs bg-muted px-1 py-0.5 rounded">/analytics/trends</code>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Category Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-64 flex items-center justify-center text-muted-foreground text-sm">
            <div className="text-center">
              <BarChart3 className="h-10 w-10 mx-auto mb-2 opacity-30" />
              Connect Recharts to <code className="text-xs bg-muted px-1 py-0.5 rounded">/analytics/category-distribution</code>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
