"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function StylePreferences() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Style Preferences</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Customize your style preferences, favorite colors, and outfit generation settings.
        </p>
      </CardContent>
    </Card>
  );
}