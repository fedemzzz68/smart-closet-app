"use client";

import { Badge } from "@/components/ui/badge";

export function WardrobeFilters() {
  const categories = ["All", "Tops", "Bottoms", "Outerwear", "Shoes", "Accessories"];
  
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <Badge
          key={category}
          variant={category === "All" ? "default" : "outline"}
          className="cursor-pointer hover:bg-primary/80"
        >
          {category}
        </Badge>
      ))}
    </div>
  );
}