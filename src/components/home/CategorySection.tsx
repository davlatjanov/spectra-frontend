import { Link } from "react-router-dom";

const categories = [
  {
    id: 1,
    title: "BEST FOR GIRLS",
    subtitle: "2:43",
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800",
    link: "/products?category=FASHION",
  },
  {
    id: 2,
    title: "BEST FOR BOYS",
    subtitle: "3:00",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800",
    link: "/products?category=PROTECTION",
  },
  {
    id: 3,
    title: "BIG SALE",
    subtitle: "UP TO 50% OFF",
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w-800",
    link: "/products?productStatus=SOLD_OUT",
  },
];

const CategorySection = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10 font-serif">
          SHOP BY CATEGORY
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={category.link}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-1">{category.title}</h3>
                <p className="text-lg opacity-90">{category.subtitle}</p>
              </div>

              <div className="absolute top-4 right-4 bg-white text-gray-900 px-4 py-2 rounded-full font-bold">
                SHOP NOW
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
