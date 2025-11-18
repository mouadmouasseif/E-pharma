"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { ResponsiveTimeRange } from "@nivo/calendar";

export default function Calendar() {
  function generateDataForYear2025() {
    const data = [];
    const startDate = new Date("2024-01-01");
    const endDate = new Date("2024-12-31");

    while (startDate <= endDate) {
      const isoDate = startDate.toISOString().split("T")[0];
      data.push({
        day: isoDate,
        value: Math.floor(Math.random() * 301),
      });
      startDate.setDate(startDate.getDate() + 1);
    }

    return data;
  }

  const dataArray = generateDataForYear2025();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calendar</CardTitle>
        <CardDescription>All numbers across the year 2024</CardDescription>
      </CardHeader>
      <CardContent className="w-full">
        {/* ✅ Ajoute une hauteur fixe ici */}
        <div className="h-[150px] w-[full]">
          <ResponsiveTimeRange
            data={dataArray}
            from="2024-01-01"
            to="2024-12-31"
            emptyColor="#eeeeee"
            colors={["#61cdbb", "#97e3d5", "#e8c1a0", "#f47560"]}
            dayBorderWidth={3}
            dayBorderColor="#ffffff"
            margin={{ top: 40, right: 20, bottom: 40, left: 20 }} // optionnel pour lisibilité
          />
        </div>
      </CardContent>
    </Card>
  );
}
