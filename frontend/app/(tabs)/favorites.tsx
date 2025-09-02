import {
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useFavoritesLogic } from "@/logic/useFavoritesLogic";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { favoritesStyles } from "@/assets/styles/favorites.styles";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants/colors";
import { NoFavoritesFound } from "@/components/NoFavoritesFound";
import { useUser } from "@clerk/clerk-expo";
import { RecipeCard } from "@/components/RecipeCard";

export default function FavoritesScreen() {
  const { user } = useUser();
  const { favorites, isLoading, error, handleSignOut } = useFavoritesLogic();

  if (isLoading) {
    return <LoadingSpinner message="Loading your favorites..." />;
  }

  return (
    <View style={favoritesStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={favoritesStyles.header}>
          <Text style={favoritesStyles.title}>Favorites</Text>
          <TouchableOpacity
            style={favoritesStyles.logoutButton}
            onPress={handleSignOut}
          >
            <Ionicons name="log-out-outline" size={22} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        <View style={favoritesStyles.recipesSection}>
          <FlatList
            data={favorites}
            renderItem={({ item }) => (
              <RecipeCard
                recipe={{
                  id: item.id.toString(),
                  title: item.title,
                  image: item.image ?? "",
                  cookTime: item.cookTime,
                  servings: item.servings,
                }}
              />
            )}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={favoritesStyles.row}
            contentContainerStyle={favoritesStyles.recipesGrid}
            scrollEnabled={false}
            ListEmptyComponent={<NoFavoritesFound />}
          />
        </View>
      </ScrollView>
    </View>
  );
}
