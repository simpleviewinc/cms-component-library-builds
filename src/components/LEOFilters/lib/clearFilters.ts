import type { LEOFilter } from "../types";

const clearFilters = (filters: LEOFilter[]):LEOFilter[] => {
  const clearedFilters:LEOFilter[] = [];
  filters.forEach((filter) => {
    if (filter.uiControl === 'custom') {
      clearedFilters.push({ ...filter, value: undefined });
    }
    if (filter.uiControl === 'location') {
      clearedFilters.push({ ...filter, value: { distance: 'any', address: '' } });
    }
    if (filter.uiControl === 'search') {
      clearedFilters.push({ ...filter, value: '' });
    }
    if (filter.uiControl === 'text') {
      clearedFilters.push({ ...filter, value: '' });
    }
    if (filter.uiControl === 'textarea') {
      clearedFilters.push({ ...filter, value: '' });
    }
    if (filter.uiControl === 'select') {
      clearedFilters.push({ ...filter, value: '' });
    }
    if (filter.uiControl === 'toggle') {
      clearedFilters.push({ ...filter, value: false });
    }
    if (filter.uiControl === 'slider') {
      clearedFilters.push({ ...filter, value: undefined });
    }
    if (filter.uiControl === 'checkbox') {
      const newValues = filter.value.map((item:LEOFilter) => ({
        ...item,
        value: false,
      }));
      clearedFilters.push({ ...filter, value: newValues });
    }
    if (filter.uiControl === 'radio') {
      const newValues = filter.value.map((item:LEOFilter) => ({
        ...item,
        value: false,
      }));
      clearedFilters.push({ ...filter, value: newValues });
    }
    if (filter.uiControl === 'daterange') {
      const today = new Date();
      clearedFilters.push({
        ...filter,
        value:
          {
            startDate: today,
            endDate: today
          }
      });
    }
    return [...filters];
  });
  return clearedFilters;
};

export default clearFilters;