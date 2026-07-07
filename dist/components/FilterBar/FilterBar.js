import React, { useState } from 'react';
import { getClasses } from '../../lib/componentLib';
import FilterBarDefault from './FilterBarDefault';
import FilterOverlay from '../FilterOverlay';
import ErrorBoundary from '../ErrorBoundary';
import styles from './FilterBar.module.css';
/**
 * The Filter Bar visually represents and manages active filters, enhancing the overall usability of the LEO module.
 */
const FilterBar = ({ pageType = 'listings', resultCount, selectedFilters, filters, useBookDirect = false, isFilterOverlayOpen = false, setIsFilterOverlayOpen, onFilterRemove, onFiltersClear, className = '', children, ref, ...args }) => {
    const classes = getClasses({
        classes: [
            'filter-bar',
            pageType,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const [filterOverlayOpenFallback, setFilterOverlayOpenFallback] = useState(isFilterOverlayOpen);
    // use the provided state setter or fallback to internal state
    const filterOverlayOpen = setIsFilterOverlayOpen
        ? isFilterOverlayOpen
        : filterOverlayOpenFallback;
    const setFilterOverlayOpen = setIsFilterOverlayOpen || setFilterOverlayOpenFallback;
    return (React.createElement(ErrorBoundary, { name: 'FilterBar' },
        React.createElement("div", { ref: ref, className: classes, ...args },
            React.createElement(FilterBarDefault, { resultCount: resultCount, pageType: pageType, useBookDirect: useBookDirect, selectedFilters: selectedFilters, filters: filters, setFilterOverlayOpen: setFilterOverlayOpen, onFilterRemove: onFilterRemove, onFiltersClear: onFiltersClear })),
        React.createElement(FilterOverlay, { isOpen: filterOverlayOpen, setIsOpen: setFilterOverlayOpen }, children)));
};
export default FilterBar;
