import React from 'react';
import { Text } from '../Text';
const SearchFilterBarInfo = ({ selectedFilter, isDefaultFilter, mobileVariant, }) => {
    if (mobileVariant && !selectedFilter) {
        return null;
    }
    return (React.createElement(Text, { as: 'span', variant: 'bodyMd', weight: 'regular' },
        (selectedFilter === null || selectedFilter === void 0 ? void 0 : selectedFilter.count) !== undefined ? (React.createElement(React.Fragment, null,
            React.createElement(Text, { as: 'span', variant: 'bodyMd', weight: 'bold' }, selectedFilter.count),
            ' ',
            "results",
            !isDefaultFilter && (React.createElement(React.Fragment, null,
                " in ",
                selectedFilter.label)),
            '. ')) : (selectedFilter && (React.createElement(React.Fragment, null,
            "Filtered by ", selectedFilter === null || selectedFilter === void 0 ? void 0 :
            selectedFilter.label,
            '. '))),
        !mobileVariant && 'Filter by using the buttons below.'));
};
export default SearchFilterBarInfo;
