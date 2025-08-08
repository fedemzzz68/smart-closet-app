import { Suspense } from "react";
import { UserProfile } from "@/components/user-profile";
import { StylePreferences } from "@/components/style-preferences";
import { NotificationSettings } from "@/components/notification-settings";
import { AccountSettings } from "@/components/account-settings";

export default function SettingsPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gradient">
          Settings
        </h1>
        <p className="text-muted-foreground text-lg">
          Customize your zipfit experience
        </p>
      </div>

      {/* User Profile */}
      <Suspense fallback={
        <div className="h-64 bg-muted animate-pulse rounded-lg"></div>
      }>
        <UserProfile />
      </Suspense>

      {/* Style Preferences */}
      <Suspense fallback={
        <div className="h-96 bg-muted animate-pulse rounded-lg"></div>
      }>
        <StylePreferences />
      </Suspense>

      {/* Notification Settings */}
      <Suspense fallback={
        <div className="h-48 bg-muted animate-pulse rounded-lg"></div>
      }>
        <NotificationSettings />
      </Suspense>

      {/* Account Settings */}
      <Suspense fallback={
        <div className="h-32 bg-muted animate-pulse rounded-lg"></div>
      }>
        <AccountSettings />
      </Suspense>
    </div>
  );
}