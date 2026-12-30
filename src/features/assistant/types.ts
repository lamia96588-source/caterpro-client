export interface SuggestedPackage {
  _id: string;
  name: string;
  image: string;
  pricePerPerson: number;
  minGuests: number;
  /** For the number of guests in the question. Null when that is unknown or too few. */
  total: number | null;
}

export interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  guests?: number;
  packages?: SuggestedPackage[];
}

export interface AssistantAnswer {
  reply: string;
  guests: number;
  packages: SuggestedPackage[];
}
