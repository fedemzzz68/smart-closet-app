"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

export function AccountSettings() {
  const { signOut } = useAuth();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Account Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">
          Manage your account security and data preferences.
        </p>
        
        <div className="pt-4 border-t border-border">
          <Button variant="destructive" onClick={signOut}>
            Sign Out
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}