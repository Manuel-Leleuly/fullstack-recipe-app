import {AxiosInstance, AxiosResponse} from "axios";
import {FetchUtils} from "@/utils/fetchUtils";
import {
  CategoryResponse,
  CategoryResponseSchema,
} from "@/api/meal/models/category";

export class CategoryApi {
  static getAllCategories = (network: AxiosInstance) => {
    return FetchUtils.validateResponse<CategoryResponse>(
      () => network.get("/categories.php"),
      CategoryResponseSchema,
    )
  }
}