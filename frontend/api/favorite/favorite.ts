import { AxiosInstance } from "axios";
import { FetchUtils } from "@/utils/fetchUtils";
import {
  AddToFavoriteReqBody,
  AddToFavoriteReqBodySchema,
  Favorite,
  FavoriteSchema,
  FavoritesResponse,
  FavoritesResponseSchema,
  RemoveFromFavoriteResponse,
  RemoveFromFavoriteResponseSchema,
} from "@/api/favorite/models/favorite";

/**
 * WARNING: must `NetworkUtils.withBackendAPI()`
 * @param network
 * @param userId
 */
export class FavoriteApi {
  static getAllFavorites = async (network: AxiosInstance, userId: string) => {
    return FetchUtils.validateResponse<FavoritesResponse>(
      () => network.get(`/favorites/${userId}`),
      FavoritesResponseSchema,
    );
  };

  static removeMealFromFavorites = async (
    network: AxiosInstance,
    userId: string,
    recipeId: number,
  ) => {
    return FetchUtils.validateResponse<RemoveFromFavoriteResponse>(
      () => network.delete(`/favorites/${userId}/${recipeId}`),
      RemoveFromFavoriteResponseSchema,
    );
  };

  static addMealToFavorites = async (
    network: AxiosInstance,
    reqBody: AddToFavoriteReqBody,
  ) => {
    const mealReqBody = AddToFavoriteReqBodySchema.parse(reqBody);
    return FetchUtils.validateResponse<Favorite>(
      () => network.post("/favorites", reqBody),
      FavoriteSchema,
    );
  };
}
