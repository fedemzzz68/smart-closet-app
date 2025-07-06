import { Card, CardActions, CardContent, CardMedia, Button, Typography, Chip, Stack } from "@mui/material";
import { WardrobeItem, useWardrobe } from "../context/WardrobeContext";

export default function WardrobeItemCard({ item }: { item: WardrobeItem }) {
  const { markAsWorn } = useWardrobe();

  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia component="img" height="200" image={item.imageUrl} alt={item.description} />
      <CardContent>
        <Typography gutterBottom variant="h6" component="div">
          {item.description || "Untitled"}
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {item.tags.map((tag) => (
            <Chip key={tag} label={tag} size="small" />
          ))}
        </Stack>
        {item.lastWorn && (
          <Typography variant="caption" color="text.secondary" display="block" mt={1}>
            Last worn: {new Date(item.lastWorn).toLocaleDateString()}
          </Typography>
        )}
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => markAsWorn(item.id)}>
          Mark as worn
        </Button>
      </CardActions>
    </Card>
  );
}