import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const colors = [
  { name: "Black", value: "#1a1a1a" },
  { name: "Navy", value: "#1e3a5f" },
  { name: "Teal", value: "#14b8a6" },
  { name: "Coral", value: "#f97171" },
];
const categories = [
  "All Clothing (1,249)",
  "Jackets & Coats",
  "Dresses",
  "Tops & Shirts",
  "Pants",
  "Sportswear",
];

interface ProductFiltersProps {
  onFilterChange?: (filters: Record<string, unknown>) => void;
}

export const ProductFilters = ({ onFilterChange }: ProductFiltersProps) => {
  const [priceRange, setPriceRange] = useState([50, 500]);
  const [selectedSize, setSelectedSize] = useState<string>("S");

  return (
    <div className="space-y-8">
      {/* Sort By */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Sort By</Label>
        <Select defaultValue="popular">
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">Most Popular</SelectItem>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <Label className="text-sm font-medium">Price Range</Label>
        <Slider
          defaultValue={priceRange}
          max={1000}
          min={0}
          step={10}
          onValueChange={setPriceRange}
          className="py-2"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      {/* Size */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Size</Label>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`py-2 px-3 text-sm rounded-md border transition-all ${
                selectedSize === size
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background text-foreground border-border hover:border-foreground"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Color</Label>
        <div className="flex gap-3">
          {colors.map((color) => (
            <button
              key={color.name}
              className="w-6 h-6 rounded-full border-2 border-background ring-1 ring-border hover:ring-foreground transition-all"
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Category */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Category</Label>
        <div className="space-y-2">
          {categories.map((category, index) => (
            <div key={category} className="flex items-center gap-2">
              <Checkbox id={`cat-${index}`} defaultChecked={index === 0} />
              <Label
                htmlFor={`cat-${index}`}
                className={`text-sm cursor-pointer ${
                  index === 0 ? "font-medium" : "text-muted-foreground"
                }`}
              >
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
