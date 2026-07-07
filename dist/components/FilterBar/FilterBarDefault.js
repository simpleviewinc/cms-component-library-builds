import React, { useState } from 'react';
import { faSlidersSimple } from '@fortawesome/pro-solid-svg-icons';
import { faTrashCan } from '@fortawesome/pro-light-svg-icons';
import { getClasses } from '../../lib/componentLib';
import Button from '../Button';
import FilterTag from '../FilterTag';
import LEOFilters from '../LEOFilters';
import styles from './FilterBar.module.css';
const FilterBarDefault = ({ pageType, resultCount: count, selectedFilters, filters, onFiltersClear, onFilterRemove, setFilterOverlayOpen, useBookDirect, className = '', ref, ...args }) => {
    const [searchKey, setSearchKey] = useState(Math.random);
    let resultCount = Math.floor(count);
    if (count < 0) {
        resultCount = 0;
    }
    if (process.env.NODE_ENV !== 'production') {
        if (count < 0) {
            // eslint-disable-next-line no-console
            console.warn(`resultCount cannot be a negative number. It has been set to ${resultCount}.`);
        }
    }
    const hasSearch = filters &&
        filters.some((filter) => filter.uiControl === 'search');
    const hasGuestdropdown = filters &&
        filters.some((filter) => filter.uiControl === 'guestdropdown');
    const handleRemoveFilter = (id, subid) => {
        onFilterRemove === null || onFilterRemove === void 0 ? void 0 : onFilterRemove(id, subid);
        requestAnimationFrame(() => {
            setSearchKey(Math.random());
        });
    };
    const handleClearFilters = () => {
        onFiltersClear === null || onFiltersClear === void 0 ? void 0 : onFiltersClear();
        requestAnimationFrame(() => {
            setSearchKey(Math.random());
        });
    };
    const classes = getClasses({
        classes: [
            'default',
            selectedFilters.length > 0 ? 'active-filters' : '',
            pageType === 'listings' && useBookDirect === true
                ? 'book-direct'
                : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement("div", { ref: ref, className: classes, ...args },
        React.createElement("div", { className: styles.header },
            React.createElement("div", { className: styles['controls-wrapper'] },
                React.createElement("div", { className: styles.controls },
                    React.createElement("div", { className: styles['filter-button-wrapper'] },
                        React.createElement(Button, { className: styles['filter-button'], onClick: () => setFilterOverlayOpen(true), "aria-label": `Open Filter Modal. ${selectedFilters.length > 0
                                ? `${selectedFilters.length} filters selected`
                                : 'No filters selected'}`, tabIndex: 0, onKeyDown: (event) => (event.key === 'Enter' ||
                                event.key === 'Space') &&
                                setFilterOverlayOpen(true), size: 'medium', variant: 'secondaryGray', endIcon: { def: faSlidersSimple } }, "Filters"),
                        selectedFilters.length < 1 && (React.createElement("span", { className: 'sr-only', "aria-live": 'polite', "aria-relevant": 'all', "aria-atomic": true }, "No filters selected")),
                        selectedFilters.length >= 1 && (React.createElement("span", { "aria-live": 'polite', "aria-relevant": 'all', "aria-atomic": true, className: styles['selected-filters-count-badge'] },
                            selectedFilters.length,
                            React.createElement("span", { className: 'sr-only' }, "filters selected")))),
                    hasSearch && (React.createElement(LEOFilters, { className: styles['search-filter'], key: searchKey, filters: [
                            filters.find((filter) => filter.uiControl ===
                                'search'),
                        ] })),
                    pageType === 'listings' &&
                        useBookDirect === true &&
                        hasGuestdropdown && (React.createElement(LEOFilters, { filters: [
                            filters.find((filter) => (filter === null || filter === void 0 ? void 0 : filter.uiControl) ===
                                'guestdropdown'),
                        ], className: styles['guest-dropdown-filter'] })))),
            React.createElement("span", { className: styles['search-result-string'] },
                "Showing",
                ' ',
                React.createElement("span", { className: styles.count }, resultCount),
                ' ',
                resultCount === 1 ? 'result' : 'results')),
        React.createElement("div", { className: styles['selected-filters'] }, selectedFilters.length > 0 && (React.createElement(React.Fragment, null,
            selectedFilters.map((filter) => (React.createElement(FilterTag, { key: filter.subId
                    ? `${filter.id}-${filter.subId}`
                    : filter.id, id: `filter-tag-${filter.subId
                    ? `${filter.id}-${filter.subId}`
                    : filter.id}`, title: filter.label, size: 'lg', variant: 'brand', onClick: () => handleRemoveFilter(filter.id, filter.subId) }))),
            React.createElement(Button, { size: 'medium', variant: 'linkGray', endIcon: {
                    def: faTrashCan,
                    widthType: 'inherit',
                }, onClick: handleClearFilters }, "Clear All"))))));
};
export default FilterBarDefault;
