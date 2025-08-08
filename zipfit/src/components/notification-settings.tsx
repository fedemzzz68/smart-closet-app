"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function NotificationSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Configure your notification preferences for outfit suggestions and weather updates.
        </p>
      </CardContent>
    </Card>
  );
}