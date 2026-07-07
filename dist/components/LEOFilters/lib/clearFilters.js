const clearFilters = (filters) => {
    const clearedFilters = [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const clearedInputs = [];
    filters.forEach((filter) => {
        if (filter.uiControl === 'custom') {
            clearedFilters.push({ ...filter, value: undefined });
        }
        if (filter.uiControl === 'location') {
            clearedFilters.push({
                ...filter,
                value: { distance: 'any', address: '' },
            });
            if (filter.value.distance !== 'any' ||
                filter.value.address !== '') {
                clearedInputs.push({
                    id: 'distance',
                    value: 'any',
                    type: filter.uiControl,
                });
                clearedInputs.push({
                    id: 'address',
                    value: '',
                    type: filter.uiControl,
                });
            }
        }
        if (filter.uiControl === 'search') {
            clearedFilters.push({ ...filter, value: '' });
            if (filter.value !== '') {
                clearedInputs.push({
                    id: filter.name,
                    value: '',
                    type: filter.uiControl,
                });
            }
        }
        if (filter.uiControl === 'text') {
            clearedFilters.push({ ...filter, value: '' });
            if (filter.value !== '') {
                clearedInputs.push({
                    id: filter.name,
                    value: '',
                    type: filter.uiControl,
                });
            }
        }
        if (filter.uiControl === 'textarea') {
            clearedFilters.push({ ...filter, value: '' });
            if (filter.value !== '') {
                clearedInputs.push({
                    id: filter.name,
                    value: '',
                    type: filter.uiControl,
                });
            }
        }
        if (filter.uiControl === 'select') {
            clearedFilters.push({ ...filter, value: '' });
            if (filter.value !== '') {
                clearedInputs.push({
                    id: filter.name,
                    value: '',
                    type: filter.uiControl,
                });
            }
        }
        if (filter.uiControl === 'toggle') {
            clearedFilters.push({ ...filter, value: false });
            if (filter.value !== false) {
                clearedInputs.push({
                    id: filter.name,
                    value: false,
                    type: filter.uiControl,
                });
            }
        }
        if (filter.uiControl === 'slider') {
            const MIN = filter.min || 0;
            const MAX = filter.max || 9999999;
            clearedFilters.push({
                ...filter,
                value: { startingValue: MIN, endingValue: MAX },
            });
            if (filter.value.startingValue !== MIN) {
                clearedInputs.push({
                    id: 'start',
                    value: MIN,
                    type: filter.uiControl,
                });
            }
            if (filter.value.endingValue !== MAX) {
                clearedInputs.push({
                    id: 'end',
                    value: MAX,
                    type: filter.uiControl,
                });
            }
        }
        if (filter.uiControl === 'checkbox' ||
            filter.uiControl === 'radio') {
            const newValues = filter.value.map((item) => ({
                ...item,
                value: false,
            }));
            clearedFilters.push({ ...filter, value: newValues });
            if (Array.isArray(filter.value)) {
                filter.value.forEach((item) => {
                    if (item.value !== false) {
                        clearedInputs.push({
                            id: item.name,
                            value: false,
                            type: filter.uiControl,
                        });
                    }
                });
            }
        }
        if (filter.uiControl === 'daterange') {
            const today = new Date().toISOString();
            clearedFilters.push({
                ...filter,
                value: {
                    startDate: today,
                    endDate: today,
                },
            });
            if (filter.value.endDate !== today) {
                clearedInputs.push({
                    id: 'end_date',
                    value: today,
                    type: filter.uiControl,
                });
            }
            if (filter.value.startDate !== today) {
                clearedInputs.push({
                    id: 'start_date',
                    value: today,
                    type: filter.uiControl,
                });
            }
        }
        if (filter.uiControl === 'guestdropdown') {
            clearedFilters.push({
                ...filter,
            });
        }
        return [...filters];
    });
    return [clearedFilters, clearedInputs];
};
export default clearFilters;
