import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ProductCard } from "@/components/shop/ProductCard";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

import productTrench from "@/assets/product-trench.jpg";
import productHoodie from "@/assets/product-hoodie.jpg";
import productBlazer from "@/assets/product-blazer.jpg";
import productDress from "@/assets/product-dress.jpg";

const featuredProducts = [
  {
    id: "1",
    name: "Minimalist Trench",
    price: 245.0,
    image: productTrench,
    rating: 5,
    isNew: true,
  },
  {
    id: "2",
    name: "Tech Fleece Hoodie",
    price: 89.0,
    image: productHoodie,
    rating: 4,
    isNew: false,
  },
  {
    id: "3",
    name: "Structure Blazer",
    price: 154.0,
    originalPrice: 180.0,
    image: productBlazer,
    rating: 5,
    isNew: false,
  },
  {
    id: "4",
    name: "Signature Teal Dress",
    price: 128.0,
    image: productDress,
    rating: 5,
    isNew: true,
  },
];

const Index = () => {
  return (
    <Layout>
      <HeroSection />

      {/* Featured Products Section */}
      <section className="py-20">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            <div>
              <p className="text-primary font-medium tracking-widest text-sm uppercase mb-2">
                Curated Selection
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold">
                Featured Products
              </h2>
            </div>
            <Button variant="outline" asChild className="group">
              <Link to="/shop">
                View All Collection
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-in opacity-0"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-primary font-medium tracking-widest text-sm uppercase mb-2">
              Shop By Category
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold">
              Explore Our Collections
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Men's", count: "420+ Items", color: "bg-foreground" },
              { name: "Women's", count: "580+ Items", color: "bg-primary" },
              { name: "Accessories", count: "150+ Items", color: "bg-muted-foreground" },
            ].map((category, index) => (
              <Link
                key={category.name}
                to={`/shop?category=${category.name.toLowerCase()}`}
                className={`${category.color} text-background rounded-xl p-8 h-48 flex flex-col justify-end group relative overflow-hidden transition-transform duration-300 hover:scale-[1.02] animate-scale-in opacity-0`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <p className="text-sm opacity-80">{category.count}</p>
                <h3 className="font-display text-2xl font-semibold">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20">
        <div className="container">
          <div className="bg-card rounded-2xl p-8 md:p-12 card-shadow max-w-2xl mx-auto text-center">
            <p className="text-primary font-medium tracking-widest text-sm uppercase mb-2">
              Stay Updated
            </p>
            <h2 className="font-display text-3xl font-semibold mb-4">
              Join Our Newsletter
            </h2>
            <p className="text-muted-foreground mb-8">
              Be the first to know about new arrivals, exclusive offers, and style tips.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-12 px-4 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button variant="hero" size="xl">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
