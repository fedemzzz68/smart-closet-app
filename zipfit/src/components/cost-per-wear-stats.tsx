"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function CostPerWearStats() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Cost Per Wear Analysis</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Cost per wear analysis will show the value you're getting from your wardrobe items.
        </p>
      </CardContent>
    </Card>
  );
}