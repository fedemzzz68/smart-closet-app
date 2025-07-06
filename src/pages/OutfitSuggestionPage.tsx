import { Button, Grid, Typography } from "@mui/material";
import { useMemo } from "react";
import WardrobeItemCard from "../components/WardrobeItemCard";
import { useWardrobe } from "../context/WardrobeContext";

export default function OutfitSuggestionPage() {
  const { items, markAsWorn } = useWardrobe();

  const suggestion = useMemo(() => {
    if (items.length === 0) return [] as typeof items;
    // sort by lastWorn ascending (or undefined first) to rotate usage
    const sorted = [...items].sort((a, b) => {
      const aTime = a.lastWorn ?? 0;
      const bTime = b.lastWorn ?? 0;
      return aTime - bTime;
    });
    return sorted.slice(0, Math.min(3, sorted.length));
  }, [items]);

  const handleConfirm = () => {
    suggestion.forEach((item) => markAsWorn(item.id));
    alert("Enjoy your outfit! Items marked as worn.");
  };

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Today's Outfit
      </Typography>
      {suggestion.length === 0 ? (
        <Typography>No items to suggest. Add to your wardrobe.</Typography>
      ) : (
        <>
          <Grid container spacing={2}>
            {suggestion.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <WardrobeItemCard item={item} />
              </Grid>
            ))}
          </Grid>
          <Button variant="contained" sx={{ mt: 2 }} onClick={handleConfirm}>
            I'll wear this!
          </Button>
        </>
      )}
    </div>
  );
}