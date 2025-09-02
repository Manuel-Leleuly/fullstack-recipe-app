import { useQueries } from "@tanstack/react-query";
import { MealUtils } from "@/utils/mealUtils";
import { NetworkUtils } from "@/utils/networkUtils";
import { MealApi } from "@/api/meal/meal";

export const useRandomMealsLogic = (numOfRandomMeals = 6) => {
  const randomMealsResult = useQueries({
    queries: Array(numOfRandomMeals)
      .fill(null)
      .map((_, index) => ({
        queryKey: ["randomMeal", index],
        queryFn: async () => {
          const network = NetworkUtils.create();
          return await MealApi.getRandomMeal(network);
        },
      })),
  });

  return {
    randomMeals: randomMealsResult
      .flatMap((data) => data.data?.meals ?? [])
      .map((meal) => MealUtils.transformMealData(meal)),
    errors: randomMealsResult.flatMap((data) => data.error),
    isLoading: randomMealsResult.some((data) => data.isLoading),
  };
};
