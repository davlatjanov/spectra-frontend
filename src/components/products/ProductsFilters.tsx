import React from "react";
import { ProductCategory, ProductStatus } from "../../libs/enum/product.enum";

interface ProductFiltersProps {
  filters: {
    productCategory?: string;
    productStatus?: string;
    order?: string;
  };
  onFilterChange: (filters: any) => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onFilterChange,
}) => {
  const handleChange = (key: string, value: string) => {
    onFilterChange({
      ...filters,
      [key]: value === "all" ? undefined : value,
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">FILTERS</h3>

      <div className="space-y-6">
        {/* Category Filter */}
        <div>
          <h4 className="font-medium text-gray-700 mb-2">Category</h4>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="category"
                value="all"
                checked={!filters.productCategory}
                onChange={(e) =>
                  handleChange("productCategory", e.target.value)
                }
                className="mr-2"
              />
              <span>All Categories</span>
            </label>
            {Object.values(ProductCategory).map((category) => (
              <label key={category} className="flex items-center">
                <input
                  type="radio"
                  name="category"
                  value={category}
                  checked={filters.productCategory === category}
                  onChange={(e) =>
                    handleChange("productCategory", e.target.value)
                  }
                  className="mr-2"
                />
                <span className="capitalize">{category.toLowerCase()}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <h4 className="font-medium text-gray-700 mb-2">Status</h4>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="status"
                value="all"
                checked={!filters.productStatus}
                onChange={(e) => handleChange("productStatus", e.target.value)}
                className="mr-2"
              />
              <span>All Status</span>
            </label>
            {Object.values(ProductStatus).map((status) => (
              <label key={status} className="flex items-center">
                <input
                  type="radio"
                  name="status"
                  value={status}
                  checked={filters.productStatus === status}
                  onChange={(e) =>
                    handleChange("productStatus", e.target.value)
                  }
                  className="mr-2"
                />
                <span className="capitalize">
                  {status.toLowerCase().replace("_", " ")}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Sort Options */}
        <div>
          <h4 className="font-medium text-gray-700 mb-2">Sort By</h4>
          <select
            value={filters.order || "newest"}
            onChange={(e) => handleChange("order", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name_asc">Name: A to Z</option>
            <option value="name_desc">Name: Z to A</option>
          </select>
        </div>

        {/* Clear Filters */}
        {(filters.productCategory ||
          filters.productStatus ||
          filters.order) && (
          <button
            onClick={() => onFilterChange({})}
            className="w-full py-2 px-4 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
          >
            Clear All Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductFilters;
