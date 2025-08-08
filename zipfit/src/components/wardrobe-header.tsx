"use client";

import { Button } from "@/components/ui/button";
import { Plus, Filter } from "lucide-react";

export function WardrobeHeader() {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold text-gradient">Your Wardrobe</h1>
        <p className="text-muted-foreground">
          Manage your clothing items and add new pieces
        </p>
      </div>
      
      <div className="flex items-center gap-3">
        <Button variant="outline" className="flex items-center space-x-2">
          <Filter className="h-4 w-4" />
          <span>Filters</span>
        </Button>
        
        <Button className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Add Item</span>
        </Button>
      </div>
    </div>
  );
}