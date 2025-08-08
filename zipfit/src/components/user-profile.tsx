"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function UserProfile() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Profile settings and personal information will be editable here.
        </p>
      </CardContent>
    </Card>
  );
}