import type { LEOFilter } from "../types";

const removeFilter = (prevFilters: LEOFilter[], id: string, subId?: string):LEOFilter[] => {
  const inputId: {id: string, value: any, type?: string} = { id: '', value: undefined, type: 'input' };

  const filters:LEOFilter[] = prevFilters.map((filter) => {
    console.log({ id });
      if (id === 'address' && filter.title === 'Location') {
        inputId.id = id;
        inputId.value = '';
        return {
          ...filter,
          value: {
            ...filter.value,
            address: ''
          }
        };
      }
      if (id === 'distance' && filter.title === 'Location') {
        inputId.id = id;
				inputId.value = 'any';
        return {
          ...filter,
          value: {
            ...filter.value,
            distance: 'any',
          },
        };
      }
      if (filter.title === id) {
        inputId.type = filter.uiControl;
        if (subId) {
          inputId.id = subId;
          if (Array.isArray(filter.value)) {
            inputId.id = subId;
					  inputId.value = false;
            return {
              ...filter,
              value: filter.value.map((subFilter: LEOFilter) =>
                subFilter.name === subId
                  ? { ...subFilter, value: false }
                  : subFilter,
              ) || undefined,
            };
          }
          return { ...filter, value: undefined };
        }
        return { ...filter, value: undefined };
      }
      return filter;
    });
  return [filters, inputId];
};

export default removeFilter;