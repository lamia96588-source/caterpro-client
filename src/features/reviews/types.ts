export interface Review {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  customerName: string;
  /** Only on the home page. */
  packageName?: string;
}
