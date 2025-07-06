import { Grid, Typography } from "@mui/material";
import WardrobeUploader from "../components/WardrobeUploader";
import WardrobeItemCard from "../components/WardrobeItemCard";
import { useWardrobe } from "../context/WardrobeContext";

export default function WardrobePage() {
  const { items } = useWardrobe();

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Your Wardrobe
      </Typography>
      {items.length === 0 ? (
        <Typography color="text.secondary">No items yet. Add your first!</Typography>
      ) : (
        <Grid container spacing={2}>
          {items.map((item) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
              <WardrobeItemCard item={item} />
            </Grid>
          ))}
        </Grid>
      )}
      <WardrobeUploader />
    </div>
  );
}