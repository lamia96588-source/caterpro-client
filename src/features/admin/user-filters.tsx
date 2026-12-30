import { Field } from "@/components/form/field";
import { FilterForm } from "@/components/form/filter-form";
import { SelectField } from "@/components/form/select-field";
import type { Query } from "@/lib/query";

export function UserFilters({ query }: { query: Query }) {
  return (
    <FilterForm label="Filter accounts" query={query} className="lg:grid-cols-[2fr_1fr]">
      <Field
        label="Name or email"
        name="search"
        type="search"
        maxLength={80}
        defaultValue={query.search}
      />
      <SelectField label="Account" name="status" defaultValue={query.status ?? ""}>
        <option value="">Active and inactive</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </SelectField>
    </FilterForm>
  );
}
