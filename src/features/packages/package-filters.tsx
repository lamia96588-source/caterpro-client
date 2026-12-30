import { Field } from "@/components/form/field";
import { FilterForm } from "@/components/form/filter-form";
import { SelectField } from "@/components/form/select-field";
import type { Query } from "@/lib/query";
import type { Category } from "./types";

interface Props {
  query: Query;
  categories: Category[];
}

export function PackageFilters({ query, categories }: Props) {
  return (
    <FilterForm
      label="Filter packages"
      query={query}
      className="lg:grid-cols-[1.6fr_1.4fr_0.8fr_0.8fr_1.2fr]"
    >
      <Field
        label="Package name"
        name="search"
        type="search"
        maxLength={80}
        placeholder="Kacchi, lunch, grill"
        defaultValue={query.search}
      />
      <SelectField label="Category" name="category" defaultValue={query.category ?? ""}>
        <option value="">All categories</option>
        {categories.map(({ slug, name }) => (
          <option key={slug} value={slug}>
            {name}
          </option>
        ))}
      </SelectField>
      <Field
        label="Min price"
        name="minPrice"
        type="number"
        min={0}
        inputMode="numeric"
        placeholder="BDT"
        defaultValue={query.minPrice}
      />
      <Field
        label="Max price"
        name="maxPrice"
        type="number"
        min={0}
        inputMode="numeric"
        placeholder="BDT"
        defaultValue={query.maxPrice}
      />
      <SelectField label="Sort by" name="sort" defaultValue={query.sort ?? ""}>
        <option value="">Newest first</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
      </SelectField>
    </FilterForm>
  );
}
