import type { LEOFilter } from "../types";

const clearFilters = (filters: LEOFilter[]):LEOFilter[] => {
  const clearedFilters:LEOFilter[] = [];
  const clearedInputs: {id: string, value: any, type?: string}[] = [];
  filters.forEach((filter) => {
    if (filter.uiControl === 'custom') {
      clearedFilters.push({ ...filter, value: undefined });
    }
    if (filter.uiControl === 'location') {
      clearedFilters.push({ ...filter, value: { distance: 'any', address: '' } });
      clearedInputs.push({ id: 'distance', value: 'any', type: filter.uiControl });
      clearedInputs.push({ id: 'address', value: '', type: filter.uiControl });
    }
    if (filter.uiControl === 'search') {
      clearedFilters.push({ ...filter, value: '' });
      clearedInputs.push({ id: filter.name, value: '', type: filter.uiControl });
    }
    if (filter.uiControl === 'text') {
      clearedFilters.push({ ...filter, value: '' });
      clearedInputs.push({ id: filter.name, value: '', type: filter.uiControl });
    }
    if (filter.uiControl === 'textarea') {
      clearedFilters.push({ ...filter, value: '' });
      clearedInputs.push({ id: filter.name, value: '', type: filter.uiControl });
    }
    if (filter.uiControl === 'select') {
      clearedFilters.push({ ...filter, value: '' });
      clearedInputs.push({ id: filter.name, value: '', type: filter.uiControl });
    }
    if (filter.uiControl === 'toggle') {
      clearedFilters.push({ ...filter, value: false });
      clearedInputs.push({ id: filter.name, value: false, type: filter.uiControl });
    }
    if (filter.uiControl === 'slider') {
      clearedFilters.push({ ...filter, value: { startingValue: filter.min || 0, endingValue: filter.max || 9999999 } });
      clearedInputs.push({ id: 'start', value: 0, type: filter.uiControl });
      clearedInputs.push({ id: 'end', value: 9999999999, type: filter.uiControl });
    }
    if (filter.uiControl === 'checkbox') {
      const newValues = filter.value.map((item:LEOFilter) => ({
        ...item,
        value: false,
      }));
      clearedFilters.push({ ...filter, value: newValues });
      if (Array.isArray(filter.value)) {
        filter.value.forEach((item: LEOFilter) => (
          clearedInputs.push({ id: item.name, value: false, type: filter.uiControl })
        ));
      }
    }
    if (filter.uiControl === 'radio') {
      const newValues = filter.value.map((item:LEOFilter) => ({
        ...item,
        value: false,
      }));
      clearedFilters.push({ ...filter, value: newValues });
    }
    if (filter.uiControl === 'daterange') {
      const today = new Date().toISOString();
      clearedFilters.push({
        ...filter,
        value:
          {
            startDate: today,
            endDate: today
          }
      });
      clearedInputs.push({ id: 'end_date', value: today, type: filter.uiControl });
      clearedInputs.push({ id: 'start_date', value: today, type: filter.uiControl });
    }
    return [...filters];
  });
  return [clearedFilters, clearedInputs];
};

export default clearFilters;