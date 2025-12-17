import { string } from "mongoose";
import { ProductCategory, ProductStatus } from "../enum/product.enum";

export interface Product {
  _id: string;
  productName: string;
  productDescription?: string;
  productPrice: number;
  productCategory: ProductCategory;
  productStock: number;
  productView: number;
  productImages: string[];
  productStatus: ProductStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductInput {
  productName: string;
  productPrice: number;
  productCategory: ProductCategory;
  productStock: number;
  productDescription?: string;
  productImages?: string[];
  productView?: number;
  productStatus?: ProductStatus;
}

export interface ProductUpdateInput {
  _id: string;
  productName?: string;
  productPrice?: number;
  productCategory?: ProductCategory;
  productStock?: number;
  productDescription?: string;
  productImages?: string[];
  productStatus?: ProductStatus;
}

export interface ProductInquiry {
  page: number;
  limit: number;
  productStatus?: ProductStatus;
  productCategory?: ProductCategory;
  order?: string;
  search?: any;
}
