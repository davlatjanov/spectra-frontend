import React from "react";
import { Link } from "react-router-dom";
import { Product } from "../../libs/types/product";
import { useCart } from "../../contexts/CartContext";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { dispatch } = useCart();

  const handleAddToCart = () => {
    dispatch({
      type: "ADD_TO_CART",
      payload: { product, quantity: 1 },
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Product Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={product.productImages?.[0] || "/placeholder-image.jpg"}
          alt={product.productName}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.productStatus === "SOLD_OUT" && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              SALE
            </span>
          )}
          <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
            NEW
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
          {product.productName}
        </h3>

        <div className="flex items-center justify-between mb-3">
          <span className="text-xl font-bold text-primary">
            ${product.productPrice.toFixed(2)}
          </span>
          <span className="text-sm text-gray-500">
            Stock: {product.productStock}
          </span>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-dark transition-colors duration-200 font-medium"
          >
            ADD TO CART
          </button>
          <Link
            to={`/products/${product._id}`}
            className="flex-1 border border-primary text-primary py-2 px-4 rounded-md hover:bg-primary hover:text-white transition-colors duration-200 text-center font-medium"
          >
            VIEW
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
