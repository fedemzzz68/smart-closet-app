"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function StatsOverview() {
  const stats = [
    { title: "Total Items", value: "0", description: "In your wardrobe" },
    { title: "Times Worn", value: "0", description: "This month" },
    { title: "Avg Cost/Wear", value: "$0", description: "Across all items" },
    { title: "Favorite Category", value: "N/A", description: "Most worn type" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}