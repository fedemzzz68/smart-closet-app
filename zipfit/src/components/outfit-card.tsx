"use client";

import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Share2, Check, Star } from "lucide-react";
import { Outfit } from "@/types/outfit";
import { cn } from "@/lib/utils";

interface OutfitCardProps {
  outfit: Outfit;
}

export function OutfitCard({ outfit }: OutfitCardProps) {
  const [isLiked, setIsLiked] = useState(outfit.isLiked || false);
  const [isWorn, setIsWorn] = useState(outfit.isWorn || false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    // TODO: Update in database
  };

  const handleMarkAsWorn = () => {
    setIsWorn(!isWorn);
    // TODO: Update in database and garment wear counts
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-500";
    if (score >= 80) return "text-yellow-500";
    return "text-orange-500";
  };

  const getScoreBadgeVariant = (score: number) => {
    if (score >= 90) return "default";
    if (score >= 80) return "secondary";
    return "outline";
  };

  return (
    <Card className={cn(
      "transition-all duration-200 hover:shadow-lg",
      isWorn && "opacity-75 bg-muted/50"
    )}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center space-x-2">
            <Star className={getScoreColor(outfit.score)} fill="currentColor" size={20} />
            <span>Outfit #{outfit.id}</span>
          </CardTitle>
          <Badge variant={getScoreBadgeVariant(outfit.score)}>
            {outfit.score}/100
          </Badge>
        </div>
        {outfit.occasion && (
          <Badge variant="outline" className="w-fit">
            {outfit.occasion}
          </Badge>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Outfit Visualization */}
        <div className="bg-muted/30 rounded-lg p-4 min-h-[200px] flex items-center justify-center">
          <div className="grid grid-cols-2 gap-3 w-full">
            {outfit.items.map((item, index) => (
              <div
                key={`${item.garmentId}-${index}`}
                className="bg-background rounded border-2 border-border p-3 text-center"
              >
                <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  {item.category}
                </div>
                <div className="h-16 bg-muted rounded flex items-center justify-center">
                  <span className="text-2xl">👕</span>
                </div>
                <div className="text-xs mt-1 truncate">
                  {item.garmentId}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Explanation */}
        <div className="space-y-2">
          <p className="text-sm text-foreground">{outfit.explanation}</p>
          {outfit.colorTheory && (
            <p className="text-xs text-muted-foreground italic">
              {outfit.colorTheory}
            </p>
          )}
        </div>

        {/* Weather Context */}
        <div className="flex flex-wrap gap-1">
          <Badge variant="outline" className="text-xs">
            {outfit.weather.temp}°C
          </Badge>
          <Badge variant="outline" className="text-xs">
            {outfit.weather.description}
          </Badge>
          {outfit.weather.rain && (
            <Badge variant="outline" className="text-xs">
              Rainy
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex justify-between pt-3">
        <div className="flex space-x-2">
          <Button
            variant={isLiked ? "default" : "outline"}
            size="sm"
            onClick={handleLike}
            className="flex items-center space-x-1"
          >
            <Heart
              className={cn("h-3 w-3", isLiked && "fill-current")}
            />
            <span>{isLiked ? "Liked" : "Like"}</span>
          </Button>
          
          <Button variant="outline" size="sm">
            <Share2 className="h-3 w-3" />
          </Button>
        </div>

        <Button
          variant={isWorn ? "secondary" : "default"}
          size="sm"
          onClick={handleMarkAsWorn}
          className="flex items-center space-x-1"
        >
          {isWorn ? (
            <>
              <Check className="h-3 w-3" />
              <span>Worn</span>
            </>
          ) : (
            <span>Mark as Worn</span>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}