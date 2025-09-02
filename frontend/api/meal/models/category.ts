import { z } from "zod";

export const CategorySchema = z.object({
  idCategory: z.string(),
  strCategory: z.string(),
  strCategoryThumb: z.string(),
  strCategoryDescription: z.string(),
});

export type Category = z.infer<typeof CategorySchema>;

export const CategoryResponseSchema = z.object({
  categories: z.array(CategorySchema),
});

export type CategoryResponse = z.infer<typeof CategoryResponseSchema>;
