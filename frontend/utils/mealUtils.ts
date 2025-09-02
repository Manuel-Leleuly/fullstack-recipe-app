import { Meal } from "@/api/meal/models/meal";

export class MealUtils {
  static transformMealData = (meal: Meal) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}` as keyof Meal];
      const measure = meal[`strMeasure${i}` as keyof Meal];
      if (!!ingredient?.trim()) {
        const measureText = measure?.trim() ?? "";
        const ingredientText = ingredient?.trim() ?? "";
        ingredients.push(`${measureText}${ingredientText}`);
      }
    }

    const instructions =
      meal.strInstructions.split(/\r?\n/).filter((step) => step.trim()) ?? [];

    return {
      id: meal.idMeal,
      title: meal.strMeal,
      description: meal.strInstructions
        ? meal.strInstructions.substring(0, 120) + "..."
        : "Delicious meal from TheMealDB",
      image: meal.strMealThumb,
      cookTime: "30 minutes",
      servings: 4,
      category: meal.strCategory ?? "Main Course",
      area: meal.strArea,
      ingredients,
      instructions,
      originalData: meal,
    };
  };
}