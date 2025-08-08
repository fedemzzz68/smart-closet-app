"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function UsageStats() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Usage Statistics</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Usage charts and statistics will be displayed here once you start wearing your outfits.
        </p>
      </CardContent>
    </Card>
  );
}