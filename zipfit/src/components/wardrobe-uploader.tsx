"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function WardrobeUploader() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Items</CardTitle>
        <CardDescription>
          Add new clothing items to your wardrobe
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
          <p className="text-muted-foreground">
            Upload functionality will be implemented here
          </p>
        </div>
      </CardContent>
    </Card>
  );
}