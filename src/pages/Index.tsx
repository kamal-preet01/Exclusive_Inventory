import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PropertyCategories } from "@/components/PropertyCategories";
import { PropertyGrid } from "@/components/PropertyGrid";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { properties } from "@/data/properties";
import { PropertyCategory, PropertyType } from "@/types/property";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory | "all">("apartments");
  const [selectedType, setSelectedType] = useState<PropertyType | "all">("sale");

  // Filter and sort properties
  const filteredProperties = useMemo(() => {
    let filtered = properties;

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Filter by type (sale/rent) - but not for plots and rented categories
    if (selectedType !== "all" && selectedCategory !== "plots" && selectedCategory !== "rented") {
      filtered = filtered.filter(p => p.type === selectedType);
    }

    // Sort: deal_done properties go to bottom
    return filtered.sort((a, b) => {
      if (a.dealDone && !b.dealDone) return 1;
      if (!a.dealDone && b.dealDone) return -1;
      return 0;
    });
  }, [selectedCategory, selectedType]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      
      <main className="flex-1">
        {/* Properties Section */}
        <section id="properties" className="py-12 md:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {/* Category Filters */}
              <PropertyCategories
                selectedCategory={selectedCategory}
                selectedType={selectedType}
                onCategoryChange={setSelectedCategory}
                onTypeChange={setSelectedType}
              />

              {/* Property Grid */}
              <PropertyGrid properties={filteredProperties} />
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
