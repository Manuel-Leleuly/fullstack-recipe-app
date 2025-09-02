import { Category } from "@/api/meal/models/category";

export class CategoryUtils {
  static transformCategoryData = (category: Category, id: number) => {
    return {
      id,
      name: category.strCategory,
      image: category.strCategoryThumb,
      description: category.strCategoryDescription,
    };
  };
}

export type CategoryData = ReturnType<(typeof CategoryUtils)["transformCategoryData"]>;
