import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-clothing.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Elegant clothing collection on wooden hangers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <div className="max-w-xl space-y-6 animate-fade-in-left" style={{ animationDelay: "0.2s" }}>
          <p className="text-primary font-medium tracking-widest text-sm uppercase">
            New Season Arrivals
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight text-balance">
            Discover Your True Style
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
            Experience the perfect blend of modern aesthetics and comfort. Our new collection is designed for those who dare to stand out.
          </p>
          <Button variant="hero" size="xl" asChild className="group">
            <Link to="/shop">
              Shop Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
