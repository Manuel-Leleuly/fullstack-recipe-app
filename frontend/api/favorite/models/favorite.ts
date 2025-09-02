import { z } from "zod";

export const FavoriteSchema = z.object({
  id: z.number(),
  userId: z.string(),
  recipeId: z.number(),
  title: z.string(),
  image: z.string().nullish(),
  cookTime: z.string().nullish(),
  servings: z.string().nullish(),
  createdAt: z.string(),
});

export type Favorite = z.infer<typeof FavoriteSchema>;

export const FavoritesResponseSchema = z.array(FavoriteSchema);

export type FavoritesResponse = z.infer<typeof FavoritesResponseSchema>;

export const RemoveFromFavoriteResponseSchema = z.object({
  message: z.string(),
});

export type RemoveFromFavoriteResponse = z.infer<
  typeof RemoveFromFavoriteResponseSchema
>;

export const AddToFavoriteReqBodySchema = FavoriteSchema.omit({
  id: true,
  createdAt: true,
});

export type AddToFavoriteReqBody = z.infer<typeof AddToFavoriteReqBodySchema>;
