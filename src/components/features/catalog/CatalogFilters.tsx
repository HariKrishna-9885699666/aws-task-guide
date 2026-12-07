import type { useTaskCatalog } from "@/hooks/useTaskCatalog";
import { COST_LABELS, DIFFICULTIES } from "@/lib/task-schema";
import { FilterGroup } from "@/components/ui/FilterGroup";
import { SearchInput } from "@/components/ui/SearchInput";
import { COPY } from "@/config/copy";

interface CatalogFiltersProps {
  catalog: ReturnType<typeof useTaskCatalog>;
}

export function CatalogFilters({ catalog }: CatalogFiltersProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <SearchInput
            value={catalog.search}
            onChange={catalog.setSearch}
            label={COPY.catalog.search}
          />
        </div>
        <button
          type="button"
          onClick={catalog.clearFilters}
          className="button-secondary"
        >
          {COPY.catalog.clear}
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="col-span-2 min-w-0 sm:col-span-1">
          <FilterGroup
            label={COPY.catalog.category}
            options={catalog.categories}
            value={catalog.category}
            onChange={catalog.setCategory}
          />
        </div>
        <FilterGroup
          label={COPY.catalog.difficulty}
          options={DIFFICULTIES}
          value={catalog.difficulty}
          onChange={catalog.setDifficulty}
        />
        <FilterGroup
          label={COPY.catalog.cost}
          options={COST_LABELS}
          value={catalog.cost}
          onChange={catalog.setCost}
        />
      </div>
    </section>
  );
}
