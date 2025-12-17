import CategorySection from "../../components/home/CategorySection";
import ProductCard from "../../components/products/ProductCard";
import HeroSection from "../../components/home/HeroSection";
import { ProductCategory, ProductStatus } from "../../libs/enum/product.enum";

// Mock data for testing
// Add import for ProductCategory enum

// Mock data with correct enum values

// Mock data with correct types
const mockProducts = [
  {
    _id: "1",
    productName: "Vintage Round Glasses",
    productPrice: 53.45,
    productStock: 10,
    productImages: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800",
    ],
    productStatus: ProductStatus.ACTIVE,
    productCategory: ProductCategory.FASHION,
    productDescription: "Classic vintage round glasses",
    productView: 100,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "2",
    productName: "Modern Square Glasses",
    productPrice: 90.5,
    productStock: 5,
    productImages: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800",
    ],
    productStatus: ProductStatus.ACTIVE,
    productCategory: ProductCategory.FASHION,
    productDescription: "Modern square frame glasses",
    productView: 150,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "3",
    productName: "Sport Protection Glasses",
    productPrice: 75.0,
    productStock: 20,
    productImages: [
      "https://images.unsplash.com/photo-1501577316686-a5cbfa2bc32a?auto=format&fit=crop&w=800",
    ],
    productStatus: ProductStatus.ACTIVE,
    productCategory: ProductCategory.PROTECTION,
    productDescription: "Sports protection glasses",
    productView: 80,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "4",
    productName: "Designer Sunglasses",
    productPrice: 140.35,
    productStock: 3,
    productImages: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800",
    ],
    productStatus: ProductStatus.SOLD_OUT,
    productCategory: ProductCategory.FASHION,
    productDescription: "Luxury designer sunglasses",
    productView: 200,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];
const HomePage = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <HeroSection />

      {/* Category Section */}
      <CategorySection />

      {/* Featured Products */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold font-serif">FEATURED PRODUCTS</h2>
            <div className="flex space-x-4">
              <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark">
                BEST SELLER
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100">
                NEW ARRIVAL
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100">
                MOST WANTED
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-10">
            <a
              href="/products"
              className="inline-block bg-primary text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-primary-dark transition-colors duration-200"
            >
              VIEW ALL PRODUCTS
            </a>
          </div>
        </div>
      </section>

      {/* Brand Logos Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-8 font-serif">
            FEATURED BRANDS
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            {[
              "GUCCI",
              "RAY-BAN",
              "CALVIN KLEIN",
              "CARTIER",
              "PRADA",
              "OAKLEY",
            ].map((brand) => (
              <div key={brand} className="text-center p-4">
                <div className="h-20 flex items-center justify-center">
                  <span className="text-2xl font-bold text-gray-700">
                    {brand}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
