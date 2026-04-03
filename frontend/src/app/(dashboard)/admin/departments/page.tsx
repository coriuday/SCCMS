"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2 } from "lucide-react";

export default function AdminDepartmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Departments</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Manage campus departments and their complaint assignments
        </p>
      </div>

      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <Building2 className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Department Management</h3>
          <p className="text-muted-foreground text-sm max-w-sm">
            Department CRUD interface coming in the next iteration.
            Departments are pre-seeded via database migrations.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
