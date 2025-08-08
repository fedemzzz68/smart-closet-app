import { Suspense } from "react";
import { StatsOverview } from "@/components/stats-overview";
import { UsageStats } from "@/components/usage-stats";
import { CostPerWearStats } from "@/components/cost-per-wear-stats";
import { WardrobeInsights } from "@/components/wardrobe-insights";

export default function StatsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gradient">
          Wardrobe Analytics
        </h1>
        <p className="text-muted-foreground text-lg">
          Insights into your style patterns and wardrobe efficiency
        </p>
      </div>

      {/* Overview Cards */}
      <Suspense fallback={
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-32 bg-muted animate-pulse rounded-lg"></div>
          ))}
        </div>
      }>
        <StatsOverview />
      </Suspense>

      {/* Usage Statistics */}
      <Suspense fallback={
        <div className="h-96 bg-muted animate-pulse rounded-lg"></div>
      }>
        <UsageStats />
      </Suspense>

      {/* Cost Per Wear */}
      <Suspense fallback={
        <div className="h-96 bg-muted animate-pulse rounded-lg"></div>
      }>
        <CostPerWearStats />
      </Suspense>

      {/* Wardrobe Insights */}
      <Suspense fallback={
        <div className="h-64 bg-muted animate-pulse rounded-lg"></div>
      }>
        <WardrobeInsights />
      </Suspense>
    </div>
  );
}