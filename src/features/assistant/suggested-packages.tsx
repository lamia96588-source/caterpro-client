import Link from "next/link";
import { FoodImage } from "@/components/food-image";
import { formatBdt } from "@/lib/format";
import type { SuggestedPackage } from "./types";

interface Props {
  items: SuggestedPackage[];
  guests: number;
  onOpen: () => void;
}

/** Names and prices here come from the database, not from the language model. */
export function SuggestedPackages({ items, guests, onOpen }: Props) {
  return (
    <ul className="grid gap-2">
      {items.map(({ _id, name, image, pricePerPerson, minGuests, total }) => (
        <li key={_id}>
          <Link
            href={`/packages/${_id}`}
            onClick={onOpen}
            className="flex items-center gap-3 rounded-lg border p-2.5 outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="relative size-16 shrink-0 overflow-hidden rounded-md bg-muted">
              <FoodImage src={image} sizes="64px" />
            </span>
            <span className="min-w-0">
              <span className="block font-heading font-semibold">{name}</span>
              <span className="block text-sm text-muted-foreground">
                {formatBdt(pricePerPerson)} per person, at least {minGuests} guests
              </span>
              {total !== null && (
                <span className="block text-sm font-semibold">
                  {formatBdt(total)} for {guests} guests
                </span>
              )}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
