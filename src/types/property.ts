export type PropertyCategory = 
  | "apartments"
  | "builderFloors"
  | "kothis"
  | "offices"
  | "plots"
  | "rented";

export type PropertyType = "sale" | "rent";

export interface PropertyField {
  label: string;
  value: string;
}

export interface Property {
  id: string;
  title: string;
  category: PropertyCategory;
  type: PropertyType;
  mainImage: string;
  gallery: string[];
  videoLink?: string;
  fields: PropertyField[];
  dealDone: boolean;
}
