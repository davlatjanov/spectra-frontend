import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../../components/products/ProductCard";
import SearchBar from "../../components/products/SearchBar";
import Pagination from "../../components/shared/Pagination";
import { Product, ProductInquiry } from "../../libs/types/product";
import ProductService from "../../api/ProductService";
import { ProductCategory, ProductStatus } from "../../libs/enum/product.enum";
import ProductFilters from "../../components/products/ProductsFilters";

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 12,
    totalPages: 1,
  });

  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get("search") || "";
  const categoryParam = searchParams.get("category") || "";
  const statusParam = searchParams.get("status") || "";
  const orderParam = searchParams.get("order") || "";
  const pageParam = searchParams.get("page") || "1";

  const [filters, setFilters] = useState<ProductInquiry>({
    page: parseInt(pageParam) || 1,
    limit: 12,
    search: searchQuery || undefined,
    productCategory: (categoryParam as ProductCategory) || undefined,
    productStatus: (statusParam as ProductStatus) || undefined,
    order: orderParam || undefined,
  });

  const productService = new ProductService();

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  useEffect(() => {
    // Update filters when URL params change
    setFilters((prev) => ({
      ...prev,
      search: searchQuery || undefined,
      productCategory: (categoryParam as ProductCategory) || undefined,
      productStatus: (statusParam as ProductStatus) || undefined,
      order: orderParam || undefined,
      page: parseInt(pageParam) || 1,
    }));
  }, [searchQuery, categoryParam, statusParam, orderParam, pageParam]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getProducts(filters);
      setProducts(response.data);

      // Update pagination from metaData
      if (response.metaData) {
        setPagination({
          total: response.metaData.total,
          page: response.metaData.page,
          limit: response.metaData.limit,
          totalPages: response.metaData.totalPages,
        });
      }

      setError("");
    } catch (err: any) {
      setError("Failed to load products. Please try again.");
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters: any) => {
    // Update URL params when filters change
    const params = new URLSearchParams(searchParams);

    if (newFilters.productCategory) {
      params.set("category", newFilters.productCategory);
    } else {
      params.delete("category");
    }

    if (newFilters.productStatus) {
      params.set("status", newFilters.productStatus);
    } else {
      params.delete("status");
    }

    if (newFilters.order && newFilters.order !== "newest") {
      params.set("order", newFilters.order);
    } else {
      params.delete("order");
    }

    // Reset to page 1 when filters change
    params.set("page", "1");

    setSearchParams(params);

    // Update filters state
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
      page: 1, // Reset to first page when filters change
    }));
  };

  const handleSearch = (query: string) => {
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set("search", query);
    } else {
      params.delete("search");
    }
    // Reset to page 1 when search changes
    params.set("page", "1");
    setSearchParams(params);
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    setSearchParams(params);

    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClearFilters = () => {
    setSearchParams(new URLSearchParams());
    setFilters({
      page: 1,
      limit: 12,
    });
  };

  if (loading && products.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header with Search */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                All Products
              </h1>
              <p className="text-gray-600">
                Discover our premium collection of eyewear
              </p>
            </div>

            {/* Search Bar */}
            <div className="w-full md:w-96">
              <SearchBar initialValue={searchQuery} onSearch={handleSearch} />
            </div>
          </div>

          {/* Show search query if present */}
          {searchQuery && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between">
                <p className="text-blue-700">
                  Search results for:{" "}
                  <span className="font-semibold">"{searchQuery}"</span>
                </p>
                <button
                  onClick={() => handleSearch("")}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Clear search
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <ProductFilters
              filters={filters}
              onFilterChange={handleFilterChange}
            />

            {/* Clear All Filters Button */}
            {(searchQuery ||
              filters.productCategory ||
              filters.productStatus ||
              filters.order) && (
              <button
                onClick={handleClearFilters}
                className="w-full mt-4 py-2 px-4 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors font-medium"
              >
                Clear All Filters
              </button>
            )}
          </div>

          {/* Products Grid */}
          <div className="lg:w-3/4">
            {/* Error Message */}
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
                {error}
              </div>
            )}

            {/* Active Filters Display */}
            {(searchQuery ||
              filters.productCategory ||
              filters.productStatus ||
              filters.order) && (
              <div className="mb-6 flex flex-wrap gap-2">
                {searchQuery && (
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center">
                    Search: {searchQuery}
                    <button
                      onClick={() => handleSearch("")}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                )}
                {filters.productCategory && (
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm flex items-center">
                    Category: {filters.productCategory}
                    <button
                      onClick={() =>
                        handleFilterChange({ productCategory: undefined })
                      }
                      className="ml-2 hover:opacity-75"
                    >
                      ×
                    </button>
                  </span>
                )}
                {filters.productStatus && (
                  <span className="bg-secondary text-white px-3 py-1 rounded-full text-sm flex items-center">
                    Status: {filters.productStatus}
                    <button
                      onClick={() =>
                        handleFilterChange({ productStatus: undefined })
                      }
                      className="ml-2 hover:opacity-75"
                    >
                      ×
                    </button>
                  </span>
                )}
                {filters.order && filters.order !== "newest" && (
                  <span className="bg-gray-600 text-white px-3 py-1 rounded-full text-sm flex items-center">
                    Sorted
                    <button
                      onClick={() => handleFilterChange({ order: undefined })}
                      className="ml-2 hover:opacity-75"
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>
            )}

            {products.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg shadow">
                <div className="text-gray-400 mb-4">
                  <svg
                    className="w-16 h-16 mx-auto"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <p className="text-gray-500 text-lg mb-2">No products found</p>
                <p className="text-gray-400 text-sm mb-4">
                  Try different filters or search terms
                </p>
                <button
                  onClick={handleClearFilters}
                  className="text-primary hover:text-primary-dark font-medium"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <>
                {/* Results Count */}
                <div className="mb-4 text-sm text-gray-600">
                  Showing {(pagination.page - 1) * pagination.limit + 1} to{" "}
                  {Math.min(
                    pagination.page * pagination.limit,
                    pagination.total
                  )}{" "}
                  of {pagination.total} products
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={pagination.page}
                  totalPages={pagination.totalPages}
                  totalItems={pagination.total}
                  itemsPerPage={pagination.limit}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
