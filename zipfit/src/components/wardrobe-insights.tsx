"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function WardrobeInsights() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Wardrobe Insights</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          AI-powered insights about your style patterns and wardrobe optimization suggestions.
        </p>
      </CardContent>
    </Card>
  );
}