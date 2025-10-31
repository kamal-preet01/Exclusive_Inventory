import { PropertyCategory, PropertyType } from "@/types/property";
import { Button } from "./ui/button";

interface PropertyCategoriesProps {
  selectedCategory: PropertyCategory | "all";
  selectedType: PropertyType | "all";
  onCategoryChange: (category: PropertyCategory | "all") => void;
  onTypeChange: (type: PropertyType | "all") => void;
}

const categories: { value: PropertyCategory | "all"; label: string }[] = [
  { value: "apartments", label: "Apartments" },
  { value: "builderFloors", label: "Builder Floors" },
  { value: "kothis", label: "Kothis / Villas" },
  { value: "offices", label: "Offices / Commercial" },
  { value: "plots", label: "Plots" },
  { value: "rented", label: "Rented Properties" }
];

const types: { value: PropertyType | "all"; label: string }[] = [
  { value: "sale", label: "For Sale" },
  { value: "rent", label: "For Rent" }
];

export const PropertyCategories = ({
  selectedCategory,
  selectedType,
  onCategoryChange,
  onTypeChange
}: PropertyCategoriesProps) => {
  return (
    <div className="space-y-6">
      {/* Main Title */}
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Property Categories
        </h2>
        <p className="text-muted-foreground text-sm">
          Select a category to explore our exclusive properties
        </p>
      </div>

      {/* Categories - 2 column grid on mobile, flex wrap on larger screens */}
      <div className="grid grid-cols-2 md:flex md:flex-wrap gap-2 md:gap-3 justify-center max-w-4xl mx-auto">
        {categories.map((cat) => (
          <Button
            key={cat.value}
            variant={selectedCategory === cat.value ? "default" : "outline"}
            size="default"
            onClick={() => onCategoryChange(cat.value)}
            className="transition-all duration-200 hover:scale-105 text-xs md:text-sm h-auto py-3 md:py-2.5 px-3 md:px-6"
          >
            {cat.label}
          </Button>
        ))}
      </div>

      {/* Type filters (Sale/Rent) - only show when not "plots" or "rented" category */}
      {selectedCategory !== "plots" && selectedCategory !== "rented" && selectedCategory !== "all" && (
        <div className="flex flex-col items-center gap-3 pt-2 border-t border-border/50">
          <p className="text-sm font-medium text-muted-foreground">
            Looking to:
          </p>
          <div className="flex gap-2 md:gap-3 w-full max-w-md">
            {types.map((type) => (
              <Button
                key={type.value}
                variant={selectedType === type.value ? "default" : "outline"}
                size="default"
                onClick={() => onTypeChange(type.value)}
                className="flex-1 transition-all duration-200 hover:scale-105 h-auto py-3 md:py-2.5"
              >
                {type.label}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
