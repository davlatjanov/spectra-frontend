import { serverApi } from "../libs/config";
import axios from "axios";
import { Product, ProductInquiry } from "../libs/types/product";

interface ProductResponse {
  data: Product[];
  metaData: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

class ProductService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async getProducts(input: ProductInquiry): Promise<ProductResponse> {
    try {
      let url = `${this.path}/products?page=${input.page}&limit=${input.limit}`;

      // Add optional filters
      if (input.productStatus) url += `&productStatus=${input.productStatus}`;
      if (input.productCategory)
        url += `&productCategory=${input.productCategory}`;
      if (input.order) url += `&order=${input.order}`;
      if (input.search) url += `&search=${input.search}`;

      const result = await axios.get(url);
      return result.data;
    } catch (err) {
      console.log("Error, getProducts:", err);
      throw err;
    }
  }

  public async getProduct(productId: string): Promise<{ data: Product }> {
    try {
      const url = `${this.path}/products/${productId}`;
      const result = await axios.get(url);
      return result.data;
    } catch (err) {
      console.log("Error, getProduct:", err);
      throw err;
    }
  }

  public async getProductsByCategory(
    category: string,
    page: number = 1,
    limit: number = 12
  ): Promise<ProductResponse> {
    try {
      const url = `${this.path}/products/category/${category}?page=${page}&limit=${limit}`;
      const result = await axios.get(url);
      return result.data;
    } catch (err) {
      console.log("Error, getProductsByCategory:", err);
      throw err;
    }
  }

  public async searchProducts(
    query: string,
    page: number = 1,
    limit: number = 12
  ): Promise<ProductResponse> {
    try {
      const url = `${this.path}/products/search?q=${query}&page=${page}&limit=${limit}`;
      const result = await axios.get(url);
      return result.data;
    } catch (err) {
      console.log("Error, searchProducts:", err);
      throw err;
    }
  }
}

export default ProductService;
