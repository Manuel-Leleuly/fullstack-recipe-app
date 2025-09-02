import { useRandomMealsLogic } from "@/logic/useRandomMealsLogic";
import { useQueries, useQueryClient } from "@tanstack/react-query";
import { NetworkUtils } from "@/utils/networkUtils";
import { CategoryApi } from "@/api/meal/category";
import { MealApi } from "@/api/meal/meal";
import { CategoryUtils } from "@/utils/categoryUtils";
import { MealUtils } from "@/utils/mealUtils";
import { useState } from "react";

export const useRecipesLogic = () => {
  const {
    randomMeals,
    errors: randomMealsErrors,
    isLoading: isRandomMealsLoading,
  } = useRandomMealsLogic(12);
  const queryClient = useQueryClient();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const [categoriesResult, featuredMealResult, mealsByCategoryResult] =
    useQueries({
      queries: [
        {
          queryKey: ["category"],
          queryFn: async () => {
            const network = NetworkUtils.create();
            return await CategoryApi.getAllCategories(network);
          },
        },
        {
          queryKey: ["featuredMeal"],
          queryFn: async () => {
            const network = NetworkUtils.create();
            return await MealApi.getRandomMeal(network);
          },
        },
        {
          queryKey: ["mealsByCategory", selectedCategory],
          queryFn: async () => {
            if (!selectedCategory) return null;
            const network = NetworkUtils.create();
            return await MealApi.getMealsByCategory(network, selectedCategory);
          },
          enabled: !!selectedCategory,
        },
      ],
    });

  const onChangeCategory = (newCategory: string) =>
    setSelectedCategory(newCategory);

  const onRefresh = async () => {
    setIsRefreshing(true);
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["category"] }),
      queryClient.invalidateQueries({ queryKey: ["mealsByCategory"] }),
      queryClient.invalidateQueries({ queryKey: ["featuredMeal"] }),
      queryClient.invalidateQueries({ queryKey: ["randomMeal"] }),
    ]);
    setIsRefreshing(false);
  };

  return {
    randomMeals,
    categories:
      categoriesResult.data?.categories.map((category, index) =>
        CategoryUtils.transformCategoryData(category, index + 1),
      ) ?? [],
    featuredMeal: featuredMealResult.data?.meals.map((meal) =>
      MealUtils.transformMealData(meal),
    )?.[0],
    mealsByCategory:
      mealsByCategoryResult.data?.meals.map((meal) =>
        MealUtils.transformMealData(meal),
      ) ?? [],
    selectedCategory,
    onChangeCategory,
    errors: randomMealsErrors.concat([
      categoriesResult.error,
      featuredMealResult.error,
      mealsByCategoryResult.error,
    ]),
    isLoading:
      isRandomMealsLoading ||
      categoriesResult.isLoading ||
      mealsByCategoryResult.isLoading,
    isRefreshing,
    onRefresh,
  };
};
