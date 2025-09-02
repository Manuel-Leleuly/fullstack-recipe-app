import {
  FlatList,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useRecipesLogic } from "@/logic/useRecipesLogic";
import { homeStyles } from "@/assets/styles/home.styles";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants/colors";
import { MealData } from "@/models/models";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { RecipeCard } from "@/components/RecipeCard";
import { CategoryFilter } from "@/components/CategoryFilter";

export default function HomeScreen() {
  const router = useRouter();
  const {
    randomMeals,
    featuredMeal,
    isLoading,
    categories,
    selectedCategory,
    onChangeCategory,
    mealsByCategory,
    isRefreshing,
    onRefresh,
  } = useRecipesLogic();

  if (isLoading) {
    return <LoadingSpinner message="Loading delicious recipes..." />;
  }

  return (
    <View style={homeStyles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={homeStyles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
          />
        }
      >
        {/* ANIMAL ICONS */}
        <View style={homeStyles.welcomeSection}>
          <Image
            source={require("@/assets/images/lamb.png")}
            style={{
              width: 100,
              height: 100,
            }}
          />
          <Image
            source={require("@/assets/images/chicken.png")}
            style={{
              width: 100,
              height: 100,
            }}
          />
          <Image
            source={require("@/assets/images/pork.png")}
            style={{
              width: 100,
              height: 100,
            }}
          />
        </View>

        {/* Featured Section */}
        {featuredMeal && (
          <View style={homeStyles.featuredSection}>
            <TouchableOpacity
              style={homeStyles.featuredCard}
              activeOpacity={0.9}
              onPress={() => router.push(`/recipe/${featuredMeal.id}`)}
            >
              <View style={homeStyles.featuredImageContainer}>
                <Image
                  source={{ uri: featuredMeal.image }}
                  style={homeStyles.featuredImage}
                  contentFit="cover"
                  transition={500}
                />
                <View style={homeStyles.featuredOverlay}>
                  <View style={homeStyles.featuredBadge}>
                    <Text style={homeStyles.featuredBadgeText}>Featured</Text>
                  </View>

                  <View style={homeStyles.featuredContent}>
                    <Text style={homeStyles.featuredTitle} numberOfLines={2}>
                      {featuredMeal.title}
                    </Text>

                    <View style={homeStyles.featuredMeta}>
                      <View style={homeStyles.metaItem}>
                        <Ionicons
                          name="time-outline"
                          size={16}
                          color={COLORS.white}
                        />
                        <Text style={homeStyles.metaText}>
                          {featuredMeal.cookTime}
                        </Text>
                      </View>
                      <View style={homeStyles.metaItem}>
                        <Ionicons
                          name="people-outline"
                          size={16}
                          color={COLORS.white}
                        />
                        <Text style={homeStyles.metaText}>
                          {featuredMeal.servings}
                        </Text>
                      </View>
                      {featuredMeal.area && (
                        <View style={homeStyles.metaItem}>
                          <Ionicons
                            name="location-outline"
                            size={16}
                            color={COLORS.white}
                          />
                          <Text style={homeStyles.metaText}>
                            {featuredMeal.area}
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {categories.length > 0 && (
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={onChangeCategory}
          />
        )}

        <View style={homeStyles.recipesSection}>
          <View style={homeStyles.sectionHeader}>
            <Text style={homeStyles.sectionTitle}>{selectedCategory}</Text>
          </View>

          <MealsByCategoryContent
            mealsByCategory={
              mealsByCategory.length ? mealsByCategory : randomMeals
            }
          />
        </View>
      </ScrollView>
    </View>
  );
}

// helper component

const MealsByCategoryContent = ({
  mealsByCategory,
}: {
  mealsByCategory: MealData[];
}) => {
  if (!mealsByCategory.length) {
    return (
      <View style={homeStyles.emptyState}>
        <Ionicons
          name="restaurant-outline"
          size={64}
          color={COLORS.textLight}
        />
        <Text style={homeStyles.emptyTitle}>No recipes found</Text>
        <Text style={homeStyles.emptyDescription}>
          Try a different category
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={mealsByCategory}
      renderItem={({ item }) => <RecipeCard recipe={item} />}
      keyExtractor={(item) => item.id.toString()}
      numColumns={2}
      columnWrapperStyle={homeStyles.row}
      contentContainerStyle={homeStyles.recipesGrid}
      scrollEnabled={false}
    />
  );
};
