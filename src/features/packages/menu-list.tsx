import { FoodImage } from "@/components/food-image";
import { COURSES, type MenuItem } from "./types";

/** The whole menu, grouped by course, with every card the same height. */
export function MenuList({ items }: { items: MenuItem[] }) {
  return (
    <div className="grid gap-8">
      {COURSES.map((course) => {
        const dishes = items.filter((item) => item.course === course);
        if (dishes.length === 0) return null;
        return (
          <section key={course}>
            <h3 className="mb-3 text-lg">{course}</h3>
            <ul className="grid auto-rows-fr gap-3 sm:grid-cols-2">
              {dishes.map((dish) => (
                <li
                  key={dish.id}
                  className="flex min-h-26 gap-4 overflow-hidden rounded-xl border bg-card"
                >
                  {dish.image && (
                    <div className="relative w-26 shrink-0">
                      <FoodImage src={dish.image} sizes="104px" />
                    </div>
                  )}
                  <div className="p-4">
                    <h4 className="font-semibold">{dish.name}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{dish.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
