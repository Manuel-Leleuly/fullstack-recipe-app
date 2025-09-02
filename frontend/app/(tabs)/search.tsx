import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSearchRecipesLogic } from "@/logic/useSearchRecipesLogic";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { searchStyles } from "@/assets/styles/search.styles";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants/colors";
import { RecipeCard } from "@/components/RecipeCard";

export default function SearchScreen() {
  const {
    searchRecipesForm,
    query,
    onChangeQuery,
    mealsByQuery,
    isLoading,
    isInitialLoading,
    resetQuery,
    errors,
  } = useSearchRecipesLogic();

  if (isInitialLoading) return <LoadingSpinner message="Loading recipes..." />;

  return (
    <View style={searchStyles.container}>
      <View style={searchStyles.searchSection}>
        <searchRecipesForm.Field
          name="searchQuery"
          validators={{
            onChangeAsyncDebounceMs: 500,
            onChangeAsync: async ({ value }) => onChangeQuery(value),
          }}
        >
          {(field) => (
            <View style={searchStyles.searchContainer}>
              <Ionicons
                name="search"
                size={20}
                color={COLORS.textLight}
                style={searchStyles.searchIcon}
              />
              <TextInput
                style={searchStyles.searchInput}
                placeholder="Search recipes, ingredients..."
                value={field.state.value}
                onChangeText={field.handleChange}
                returnKeyType="search"
              />
              {query.length > 0 && (
                <TouchableOpacity
                  style={searchStyles.clearButton}
                  onPress={() => {
                    onChangeQuery("");
                    field.handleChange("");
                  }}
                >
                  <Ionicons
                    name="close-circle"
                    size={20}
                    color={COLORS.textLight}
                  />
                </TouchableOpacity>
              )}
            </View>
          )}
        </searchRecipesForm.Field>
      </View>

      <View style={searchStyles.resultsSection}>
        <View style={searchStyles.resultsHeader}>
          <Text style={searchStyles.resultsTitle}>
            {query ? `Results for "${query}"` : "Popular Recipes"}
          </Text>
          <Text style={searchStyles.resultsCount}>
            {mealsByQuery.length} found
          </Text>
        </View>

        {isLoading ? (
          <View style={searchStyles.loadingContainer}>
            <LoadingSpinner message="Searching recipes..." size="small" />
          </View>
        ) : (
          <FlatList
            data={mealsByQuery}
            renderItem={({ item }) => <RecipeCard recipe={item} />}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={searchStyles.row}
            contentContainerStyle={searchStyles.recipesGrid}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={<NoResultsFound />}
          />
        )}
      </View>
    </View>
  );
}

const NoResultsFound = () => {
  return (
    <View style={searchStyles.emptyState}>
      <Ionicons name="search-outline" size={64} color={COLORS.textLight} />
      <Text style={searchStyles.emptyTitle}>No recipes found</Text>
      <Text style={searchStyles.emptyDescription}>
        Try adjusting your search or try different keywords
      </Text>
    </View>
  );
};
