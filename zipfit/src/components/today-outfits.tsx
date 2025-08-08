"use client";

import { useState, useEffect } from "react";
import { OutfitCard } from "@/components/outfit-card";
import { Outfit } from "@/types/outfit";
import { useAuth } from "@/hooks/use-auth";

export function TodayOutfits() {
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadTodayOutfits();
    }
  }, [user]);

  const loadTodayOutfits = async () => {
    try {
      // Mock outfits for now
      const mockOutfits: Outfit[] = [
        {
          id: "1",
          ownerUid: user?.uid || "",
          items: [
            { garmentId: "top1", category: "top" },
            { garmentId: "bottom1", category: "bottom" },
            { garmentId: "shoes1", category: "shoes" },
          ],
          weather: {
            temp: 22,
            feelsLike: 24,
            humidity: 65,
            rain: false,
            wind: 12,
            description: "Partly cloudy",
            icon: "partly-cloudy",
          },
          score: 92,
          explanation: "Perfect casual look for today's mild weather. The light colors work well together and the breathable fabrics are ideal for the temperature.",
          colorTheory: "Complementary colors create visual interest while maintaining harmony",
          occasion: "casual",
          createdAt: new Date(),
          isLiked: false,
          isWorn: false,
        },
        {
          id: "2",
          ownerUid: user?.uid || "",
          items: [
            { garmentId: "top2", category: "top" },
            { garmentId: "bottom2", category: "bottom" },
            { garmentId: "outer1", category: "outer" },
            { garmentId: "shoes2", category: "shoes" },
          ],
          weather: {
            temp: 22,
            feelsLike: 24,
            humidity: 65,
            rain: false,
            wind: 12,
            description: "Partly cloudy",
            icon: "partly-cloudy",
          },
          score: 88,
          explanation: "Smart-casual ensemble perfect for work or social events. The layering adds versatility throughout the day.",
          colorTheory: "Monochromatic scheme with accent colors for sophistication",
          occasion: "work",
          createdAt: new Date(),
          isLiked: true,
          isWorn: false,
        },
        {
          id: "3",
          ownerUid: user?.uid || "",
          items: [
            { garmentId: "top3", category: "top" },
            { garmentId: "bottom3", category: "bottom" },
            { garmentId: "accessory1", category: "accessory" },
          ],
          weather: {
            temp: 22,
            feelsLike: 24,
            humidity: 65,
            rain: false,
            wind: 12,
            description: "Partly cloudy",
            icon: "partly-cloudy",
          },
          score: 85,
          explanation: "Relaxed weekend style with comfortable fit and breathable materials. Great for outdoor activities.",
          colorTheory: "Triadic color harmony creates vibrant yet balanced look",
          occasion: "casual",
          createdAt: new Date(),
          isLiked: false,
          isWorn: false,
        },
      ];
      
      setOutfits(mockOutfits);
    } catch (error) {
      console.error('Error loading outfits:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-96 bg-muted animate-pulse rounded-lg"></div>
        ))}
      </div>
    );
  }

  if (outfits.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">
          No outfits generated yet. Add some garments to your wardrobe to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Today's Recommendations</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {outfits.map((outfit) => (
          <OutfitCard key={outfit.id} outfit={outfit} />
        ))}
      </div>
    </div>
  );
}