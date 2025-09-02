import { MealUtils } from "@/utils/mealUtils";

export type MealData = ReturnType<(typeof MealUtils)["transformMealData"]>;
