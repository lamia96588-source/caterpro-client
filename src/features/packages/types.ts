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
