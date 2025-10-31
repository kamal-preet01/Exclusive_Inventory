import { Property } from "@/types/property";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard = ({ property }: PropertyCardProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.gallery.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.gallery.length - 1 : prev - 1
    );
  };

  return (
    <Card className="overflow-hidden shadow-elegant hover:shadow-hover transition-all duration-300 group">
      {/* Deal Closed Badge */}
      {property.dealDone && (
        <div className="absolute top-4 right-4 z-10">
          <Badge className="bg-primary text-primary-foreground font-medium px-3 py-1">
            Deal Closed
          </Badge>
        </div>
      )}

      {/* Main Image with Gallery Navigation */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={property.gallery[currentImageIndex]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {property.gallery.length > 1 && (
          <div className="absolute inset-0 flex items-center justify-between p-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 rounded-full"
              onClick={prevImage}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 rounded-full"
              onClick={nextImage}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}

        {/* Image Indicator Dots */}
        {property.gallery.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {property.gallery.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentImageIndex 
                    ? "bg-primary w-6" 
                    : "bg-white/50 w-1.5"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-semibold text-foreground line-clamp-2">
          {property.title}
        </h3>

        {/* Dynamic Fields Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {property.fields.slice(0, 6).map((field, idx) => {
            const isPriceField = field.label.toLowerCase().includes('price') || 
                                 field.label.toLowerCase().includes('rent');
            return (
              <div key={idx} className="space-y-0.5">
                <p className="text-muted-foreground text-xs">{field.label}</p>
                <p className={`font-semibold ${isPriceField ? 'text-accent text-lg' : 'text-foreground'}`}>
                  {field.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Video Link */}
        {property.videoLink && (
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={() => window.open(property.videoLink, '_blank')}
          >
            <ExternalLink className="h-4 w-4 mr-2" />
            View Walkthrough Video
          </Button>
        )}
      </div>
    </Card>
  );
};
