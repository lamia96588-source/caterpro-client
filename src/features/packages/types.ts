export interface PackageSummary {
  _id: string;
  name: string;
  summary: string;
  image: string;
  pricePerPerson: number;
  minGuests: number;
  category: { _id: string; name: string; slug: string };
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  packageCount: number;
}

export const COURSES = ["Appetizer", "Main Course", "Side Dish", "Dessert", "Beverage"] as const;

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  course: (typeof COURSES)[number];
  image?: string;
}

export interface PackageDetails extends Omit<PackageSummary, "image"> {
  description: string;
  images: string[];
  menu: MenuItem[];
  extras: string[];
  business?: Business;
}

export interface Business {
  name: string;
  description: string;
  phone: string;
  address: string;
  image: string;
}
