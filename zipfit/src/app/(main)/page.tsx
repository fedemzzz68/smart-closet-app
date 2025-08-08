import { Suspense } from "react";
import { WeatherBanner } from "@/components/weather-banner";
import { TodayOutfits } from "@/components/today-outfits";
import { QuickActions } from "@/components/quick-actions";

export default function TodayPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gradient">
          Good morning! ☀️
        </h1>
        <p className="text-muted-foreground text-lg">
          Here are your perfect outfits for today
        </p>
      </div>

      {/* Weather Banner */}
      <Suspense fallback={
        <div className="h-32 bg-muted animate-pulse rounded-lg"></div>
      }>
        <WeatherBanner />
      </Suspense>

      {/* Quick Actions */}
      <QuickActions />

      {/* Today's Outfits */}
      <Suspense fallback={
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-96 bg-muted animate-pulse rounded-lg"></div>
          ))}
        </div>
      }>
        <TodayOutfits />
      </Suspense>
    </div>
  );
}