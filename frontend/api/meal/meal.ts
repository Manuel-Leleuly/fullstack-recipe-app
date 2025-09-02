import { AxiosInstance } from "axios";
import { FetchUtils } from "@/utils/fetchUtils";
import { MealResponse, MealResponseSchema } from "@/api/meal/models/meal";

export class MealApi {
  static getMealByName = async (network: AxiosInstance, query: string) => {
    return await FetchUtils.validateResponse<MealResponse>(
      () =>
        network.get("/search.php", {
          params: {
            s: encodeURIComponent(query),
          },
        }),
      MealResponseSchema,
    );
  };

  static getMealById = async (network: AxiosInstance, id: number) => {
    return await FetchUtils.validateResponse<MealResponse>(
      () => network.get("/lookup.php", { params: { i: id } }),
      MealResponseSchema,
    );
  };

  static getRandomMeal = async (network: AxiosInstance) => {
    return await FetchUtils.validateResponse<MealResponse>(
      () => network.get("/random.php"),
      MealResponseSchema,
    );
  };

  static getMealsByIngredient = async (
    network: AxiosInstance,
    ingredient: string,
  ) => {
    return await FetchUtils.validateResponse<MealResponse>(
      () =>
        network.get("/filter.php", {
          params: { i: encodeURIComponent(ingredient) },
        }),
      MealResponseSchema,
    );
  };

  static getMealsByCategory = async (
    network: AxiosInstance,
    category: string,
  ) => {
    return await FetchUtils.validateResponse<MealResponse>(
      () =>
        network.get("/filter.php", {
          params: { c: encodeURIComponent(category) },
        }),
      MealResponseSchema,
    );
  };
}
