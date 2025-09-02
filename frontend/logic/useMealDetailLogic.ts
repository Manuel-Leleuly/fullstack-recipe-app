import { useFavoritesLogic } from "@/logic/useFavoritesLogic";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { NetworkUtils } from "@/utils/networkUtils";
import { MealApi } from "@/api/meal/meal";
import { MealUtils } from "@/utils/mealUtils";
import { useUser } from "@clerk/clerk-expo";
import { FavoriteApi } from "@/api/favorite/favorite";

export const useMealDetailLogic = (mealId: number) => {
  const { user } = useUser();
  const { favorites } = useFavoritesLogic();
  const queryClient = useQueryClient();

  const isMealSaved = favorites.some(
    (favorite) => favorite.recipeId === mealId,
  );

  const {
    data: mealDetail,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["mealDetail"],
    queryFn: async () => {
      const network = NetworkUtils.create();
      const result = await MealApi.getMealById(network, mealId);
      const mealDetail = result.meals[0];
      return {
        ...MealUtils.transformMealData(mealDetail),
        youtubeUrl: mealDetail.strYoutube ?? null,
      };
    },
  });

  const addRemoveFavoriteMutation = useMutation({
    mutationKey: ["addRemoveFavorite"],
    mutationFn: async () => {
      if (!mealDetail || !user) return;

      const network = NetworkUtils.withBackendAPI();
      if (isMealSaved) {
        await FavoriteApi.removeMealFromFavorites(
          network,
          user.id,
          parseInt(mealDetail.id),
        );
      } else {
        await FavoriteApi.addMealToFavorites(network, {
          userId: user.id,
          recipeId: parseInt(mealDetail.id),
          title: mealDetail.title,
          image: mealDetail.image,
          cookTime: mealDetail.cookTime,
          servings: mealDetail.servings.toString(),
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });

  return {
    recipe: mealDetail,
    isLoading,
    isSaved: isMealSaved,
    isSaving: addRemoveFavoriteMutation.isPending,
    handleToggleSave: addRemoveFavoriteMutation.mutateAsync,
  };
};
