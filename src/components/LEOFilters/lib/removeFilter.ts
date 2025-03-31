import type { LEOFilter } from "../types";

const removeFilter = (prevFilters: LEOFilter[], id: string, subId?: string):LEOFilter[] => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
const inputId: {id: string, value: any, type?: string} = { id: '', value: undefined, type: 'input' };
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
  const inputIdArr: {id: string, value: any, type?: string}[] = [];
  const filters:LEOFilter[] = prevFilters.map((filter) => {
    if ((id === 'address' && filter.title === 'Location') || (id.toLowerCase() === 'search' && filter.title === 'Search')) {
      inputId.id = (id).toLowerCase();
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
      inputId.value = 'any';
      return {
        ...filter,
        value: {
          ...filter.value,
          distance: 'any',
        },
      };
    }
    if (id === 'Slider' && filter.title === 'Slider') {
      inputIdArr.push({ id: 'start', value: filter.min || 0, type: filter.uiControl });
      inputIdArr.push({ id: 'end', value: filter.max || 9999999, type: filter.uiControl });
      return {
        ...filter,
        value: {
          startingValue: filter.min || 0,
          endingValue: filter.max || 9999999
        }
      };
    }
    if (filter.title === id) {
      inputId.type = filter.uiControl;
      if (subId) {
        inputId.id = subId;
        inputId.value = false;
        if (Array.isArray(filter.value)) {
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
  if (inputIdArr.length > 0) {
    return [filters, inputIdArr];
  }
  return [filters, inputId];
};

export default removeFilter;