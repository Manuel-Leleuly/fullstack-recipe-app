import { useClerk, useUser } from "@clerk/clerk-expo";
import { useQuery } from "@tanstack/react-query";
import { NetworkUtils } from "@/utils/networkUtils";
import { FavoriteApi } from "@/api/favorite/favorite";
import { Alert } from "react-native";

export const useFavoritesLogic = () => {
  const { signOut } = useClerk();
  const { user } = useUser();

  const {
    data: favorites,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["favorites"],
    queryFn: async () => {
      if (!user) return null;
      const network = NetworkUtils.withBackendAPI();
      const result = await FavoriteApi.getAllFavorites(network, user.id);
      return result.map((favorite) => ({
        ...favorite,
        id: favorite.recipeId,
      }));
    },
  });

  const handleSignOut = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: () => signOut() },
    ]);
  };

  return {
    favorites: favorites ?? [],
    isLoading,
    error,
    handleSignOut,
  };
};
