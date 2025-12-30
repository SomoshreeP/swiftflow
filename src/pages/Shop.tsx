import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductFilters } from "@/components/shop/ProductFilters";
import { ChevronRight, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import productTrench from "@/assets/product-trench.jpg";
import productHoodie from "@/assets/product-hoodie.jpg";
import productBlazer from "@/assets/product-blazer.jpg";
import productDress from "@/assets/product-dress.jpg";
import productTrousers from "@/assets/product-trousers.jpg";
import productPuffer from "@/assets/product-puffer.jpg";

const products = [
  {
    id: "1",
    name: "Minimalist Trench",
    price: 245.0,
    image: productTrench,
    rating: 5,
    isNew: true,
    category: "outerwear",
  },
  {
    id: "2",
    name: "Tech Fleece Hoodie",
    price: 89.0,
    image: productHoodie,
    rating: 4,
    isNew: false,
    category: "tops",
  },
  {
    id: "3",
    name: "Structure Blazer",
    price: 154.0,
    originalPrice: 180.0,
    image: productBlazer,
    rating: 5,
    isNew: false,
    category: "outerwear",
  },
  {
    id: "4",
    name: "Signature Teal Dress",
    price: 128.0,
    image: productDress,
    rating: 5,
    isNew: true,
    category: "dresses",
  },
  {
    id: "5",
    name: "Wide Leg Trousers",
    price: 95.0,
    image: productTrousers,
    rating: 4,
    isNew: false,
    category: "pants",
  },
  {
    id: "6",
    name: "Essential Puffer",
    price: 189.0,
    image: productPuffer,
    rating: 5,
    isNew: true,
    category: "outerwear",
  },
];

const Shop = () => {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="bg-secondary/30 py-12">
        <div className="container">
          <h1 className="font-display text-4xl md:text-5xl font-semibold mb-4">
            Shop Collection
          </h1>
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/shop" className="hover:text-foreground transition-colors">
              Women
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-primary font-medium">New Collection</span>
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container">
          <div className="flex gap-12">
            {/* Desktop Sidebar Filters */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <ProductFilters />
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Mobile Filter Button */}
              <div className="lg:hidden mb-6">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="w-full">
                      <Filter className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto">
                    <SheetHeader>
                      <SheetTitle className="font-display">Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <ProductFilters />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              {/* Results Count */}
              <div className="mb-6 text-sm text-muted-foreground">
                Showing {products.length} products
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {products.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-fade-in opacity-0"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <ProductCard {...product} />
                  </div>
                ))}
              </div>

              {/* Load More */}
              <div className="mt-12 text-center">
                <Button variant="outline" size="lg">
                  Load More Products
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Shop;
