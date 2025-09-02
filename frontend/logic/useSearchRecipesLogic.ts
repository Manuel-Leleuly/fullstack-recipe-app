import { useForm } from "@tanstack/react-form";
import { useRandomMealsLogic } from "@/logic/useRandomMealsLogic";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { NetworkUtils } from "@/utils/networkUtils";
import { MealApi } from "@/api/meal/meal";
import { MealUtils } from "@/utils/mealUtils";

export const useSearchRecipesLogic = () => {
  const {
    randomMeals,
    isLoading: isRandomMealsLoading,
    errors,
  } = useRandomMealsLogic(12);
  const [query, setQuery] = useState("");

  const {
    data: mealsByQuery,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["searchRecipes", query],
    queryFn: async () => {
      if (!query) return randomMeals;
      const network = NetworkUtils.create();
      const mealsByNameResult = await MealApi.getMealByName(network, query);
      if (mealsByNameResult.meals.length > 0) {
        return mealsByNameResult.meals.map((meal) =>
          MealUtils.transformMealData(meal),
        );
      }

      const mealsByIngredientResult = await MealApi.getMealsByIngredient(
        network,
        query,
      );
      return mealsByIngredientResult.meals.map((meal) =>
        MealUtils.transformMealData(meal),
      );
    },
    enabled: !isRandomMealsLoading,
  });

  const searchRecipesForm = useForm({
    defaultValues: {
      searchQuery: "",
    },
  });

  const onChangeQuery = (newQuery: string) => setQuery(newQuery);

  const resetQuery = () => {
    setQuery("");
    searchRecipesForm.reset();
  };

  return {
    searchRecipesForm,
    mealsByQuery: mealsByQuery ?? [],
    query,
    onChangeQuery,
    isInitialLoading: isRandomMealsLoading,
    isLoading: isLoading,
    errors: errors.concat(error).filter(Boolean),
    resetQuery,
  };
};
