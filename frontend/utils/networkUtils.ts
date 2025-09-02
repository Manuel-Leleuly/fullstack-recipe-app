import axios, { AxiosRequestConfig } from "axios";
import { globalVars } from "@/constants/env";

export class NetworkUtils {
  static create = (config?: AxiosRequestConfig) => {
    return axios.create({
      baseURL: globalVars.MEAL_API_BASE_URL,
      ...config,
    });
  };

  static withBackendAPI = (config?: AxiosRequestConfig) => {
    return this.create({
      ...config,
      baseURL: globalVars.BACKEND_API_BASE_URL,
    });
  };
}
