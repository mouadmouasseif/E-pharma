import React from "react";
import General from "@/components/Cards/General";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import Lines from "@/components/Cards/Lines";
import { TableDemo } from "@/components/Cards/Tables";
import { DataTableDemo } from "@/components/Cards/DataTables";
import CalendarHeatmap from "@/components/Cards/Calendar";

export default function DashboardPage() {
  return (
    <div className="grid gap-8 p-4">
      {/* Header */}
      <section className="space-y-2">
        <h1 className="text-3xl font-bold">Welcome to the Dashboard E-pharma</h1>
        <p className="text-muted-foreground">
          This dashboard helps you manage pharmacy operations such as users,
          orders, and activity.
        </p>
      </section>

      {/* KPI and Calendar */}
      <section className="grid grid-cols-3 lg:grid-cols-3 gap-8">
        {/* KPI Cards */}
        
            <div className="h-full w-full">
        <General />
            </div>
       
        
        {/* CalendarHeatmap Card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Calendar Overview</CardTitle>
            <CardDescription>Yearly activity view</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] w-50%">
              <CalendarHeatmap />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Data Visualization + Tables */}
      <section className="grid gap-8 lg:grid-cols-3">
        <Lines />

        <Card className="p-6 overflow-y-auto max-h-[400px]">
          <CardHeader>
            <CardTitle>Orders</CardTitle>
            <CardDescription>These are orders of this month.</CardDescription>
          </CardHeader>
          <CardContent>
            <TableDemo />
          </CardContent>
        </Card>

        <Card className="p-6 overflow-y-auto max-h-[400px]">
          <CardHeader>
            <CardTitle>Users</CardTitle>
            <CardDescription>These are users of this month.</CardDescription>
          </CardHeader>
          <CardContent>
            <DataTableDemo />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
