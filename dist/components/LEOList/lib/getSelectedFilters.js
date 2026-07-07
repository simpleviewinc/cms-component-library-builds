const getSelectedFilters = (filterState) => {
    const allSelectedFilters = [];
    filterState.forEach((filter) => {
        if (filter.uiControl === 'location') {
            const distanceValue = filter.value.distance;
            const addressValue = filter.value.address;
            if (distanceValue !== 'any') {
                const selectedDistance = filter.distance.options.find((option) => option.value === distanceValue);
                allSelectedFilters.push({
                    id: filter.distance.name,
                    label: selectedDistance.label,
                });
            }
            if (addressValue !== '') {
                allSelectedFilters.push({
                    id: filter.address.name,
                    label: addressValue,
                });
            }
        }
        else if (filter.uiControl === 'search' ||
            filter.uiControl === 'text' ||
            filter.uiControl === 'textarea') {
            if (filter.value !== '' && filter.value !== undefined) {
                allSelectedFilters.push({
                    id: filter.title,
                    label: filter.value,
                });
            }
        }
        else if (filter.uiControl === 'select') {
            if (filter.value !== '' && filter.value !== undefined) {
                const selectedOption = filter.options.find((option) => option.value === filter.value);
                allSelectedFilters.push({
                    id: filter.title,
                    label: selectedOption.label,
                });
            }
        }
        else if (filter.uiControl === 'slider') {
            const MIN = filter.min || 0;
            const MAX = filter.max || 9999999;
            if (filter.value.startingValue !== MIN ||
                filter.value.endingValue !== MAX) {
                allSelectedFilters.push({
                    id: filter.title,
                    label: `${filter.prefix}${filter.value.startingValue}-${filter.value.endingValue}`,
                });
            }
        }
        else if (Array.isArray(filter.value)) {
            filter.value.forEach((subFilter) => {
                if (subFilter.value && subFilter.value) {
                    allSelectedFilters.push({
                        id: filter.title,
                        label: subFilter.label,
                        subId: subFilter.name,
                    });
                }
            });
        }
        else if (filter.uiControl === 'toggle') {
            if (filter.value !== false && filter.value !== undefined) {
                allSelectedFilters.push({
                    id: filter.title,
                    label: filter.label,
                });
            }
        }
    });
    return allSelectedFilters;
};
export default getSelectedFilters;
