"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RefreshCw, Heart, Share2, Plus } from "lucide-react";

export function QuickActions() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-wrap gap-3 justify-center">
          <Button className="flex items-center space-x-2">
            <RefreshCw className="h-4 w-4" />
            <span>Regenerate Outfits</span>
          </Button>
          
          <Button variant="outline" className="flex items-center space-x-2">
            <Heart className="h-4 w-4" />
            <span>Save Favorites</span>
          </Button>
          
          <Button variant="outline" className="flex items-center space-x-2">
            <Share2 className="h-4 w-4" />
            <span>Share Look</span>
          </Button>
          
          <Button variant="outline" className="flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Add Item</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}