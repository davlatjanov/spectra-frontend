// libs/types/category.ts

import { CategoryStatus } from "../enum/category.enum";

export interface Category {
  _id: string;
  categoryName: string;
  categoryDesc?: string;
  categoryImage?: string;
  categoryOrder: number;
  categoryStatus: CategoryStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface CategoryInput {
  categoryName: string;
  categoryDesc?: string;
  categoryImage?: string;
  categoryOrder?: number;
  categoryStatus?: CategoryStatus;
}

export interface CategoryUpdate {
  categoryName?: string;
  categoryDesc?: string;
  categoryImage?: string;
  categoryOrder?: number;
  categoryStatus?: CategoryStatus;
}
