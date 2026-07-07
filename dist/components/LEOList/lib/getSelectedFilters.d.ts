import type { LEOFilter } from '../../LEOFilters';
import type { SelectedFiltersTypes } from '../../FilterBar/FilterBarDefault';
declare const getSelectedFilters: (filterState: LEOFilter[]) => SelectedFiltersTypes[];
export default getSelectedFilters;
