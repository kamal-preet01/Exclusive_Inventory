import { Property } from "@/types/property";

// Sample properties - will be easily editable
export const properties: Property[] = [
  {
    id: "1",
    title: "Luxury Apartment in Gurgaon",
    category: "apartments",
    type: "sale",
    mainImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"
    ],
    videoLink: "https://youtube.com/example",
    fields: [
      { label: "Location", value: "DLF Phase 2, Gurgaon" },
      { label: "Area", value: "2400 sq ft" },
      { label: "Bedrooms", value: "3 BHK" },
      { label: "Bathrooms", value: "3" },
      { label: "Floor", value: "5th Floor" },
      { label: "Parking", value: "2 Cars" },
      { label: "Facing", value: "North-East" },
      { label: "Furnishing", value: "Semi-Furnished" },
      { label: "Price", value: "₹3.5 Cr" }
    ],
    dealDone: false
  },
  {
    id: "2",
    title: "Premium Builder Floor",
    category: "builderFloors",
    type: "sale",
    mainImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop"
    ],
    fields: [
      { label: "Location", value: "Sector 54, Gurgaon" },
      { label: "Area", value: "3000 sq ft" },
      { label: "Bedrooms", value: "4 BHK" },
      { label: "Floor", value: "Ground Floor" },
      { label: "Parking", value: "3 Cars" },
      { label: "Price", value: "₹5.2 Cr" }
    ],
    dealDone: false
  },
  {
    id: "3",
    title: "Luxury Villa with Pool",
    category: "kothis",
    type: "sale",
    mainImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop"
    ],
    fields: [
      { label: "Location", value: "Golf Course Road, Gurgaon" },
      { label: "Plot Size", value: "500 sq yards" },
      { label: "Built-up Area", value: "5000 sq ft" },
      { label: "Bedrooms", value: "5 BHK" },
      { label: "Price", value: "₹12 Cr" }
    ],
    dealDone: true
  },
  {
    id: "4",
    title: "Commercial Office Space",
    category: "offices",
    type: "rent",
    mainImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
    ],
    fields: [
      { label: "Location", value: "Cyber City, Gurgaon" },
      { label: "Area", value: "1800 sq ft" },
      { label: "Floor", value: "3rd Floor" },
      { label: "Rent", value: "₹2.5 Lakh/month" }
    ],
    dealDone: false
  },
  {
    id: "5",
    title: "Residential Plot",
    category: "plots",
    type: "sale",
    mainImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop"
    ],
    fields: [
      { label: "Location", value: "Sector 67, Gurgaon" },
      { label: "Plot Size", value: "300 sq yards" },
      { label: "Facing", value: "South" },
      { label: "Price", value: "₹1.8 Cr" }
    ],
    dealDone: false
  }
];
