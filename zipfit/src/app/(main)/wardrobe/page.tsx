import { Suspense } from "react";
import { WardrobeHeader } from "@/components/wardrobe-header";
import { WardrobeFilters } from "@/components/wardrobe-filters";
import { WardrobeGrid } from "@/components/wardrobe-grid";
import { WardrobeUploader } from "@/components/wardrobe-uploader";

export default function WardrobePage() {
  return (
    <div className="space-y-8">
      {/* Header with Upload */}
      <WardrobeHeader />
      
      {/* Upload Modal/Component */}
      <WardrobeUploader />

      {/* Filters */}
      <Suspense fallback={
        <div className="h-16 bg-muted animate-pulse rounded-lg"></div>
      }>
        <WardrobeFilters />
      </Suspense>

      {/* Garments Grid */}
      <Suspense fallback={
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="aspect-square bg-muted animate-pulse rounded-lg"></div>
          ))}
        </div>
      }>
        <WardrobeGrid />
      </Suspense>
    </div>
  );
}