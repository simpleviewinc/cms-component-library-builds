import React, { useEffect, useMemo, useRef, useState } from 'react';
import debounce from 'lodash-es/debounce';
import { faCheck, faSlidersSimple, } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import SearchInput from '../SearchInput';
import Button from '../Button';
import FilterOverlay from '../FilterOverlay';
import RadioGroup from '../RadioGroup';
import RadioButton from '../RadioButton';
import SearchFilterBarInfo from './SearchFilterBarInfo';
import { Text } from '../Text';
import styles from './SearchFilterBar.module.css';
/**
 * The Search Filter Bar adds user controls and filters to the search results page
 */
const SearchFilterBar = ({ filterButtons, selectedFilterButton, defaultFilterButton = 'all', showSearchSubmitButton = false, onFilterButtonChange, query, onQueryChange, className = '', ref, ...otherProps }) => {
    var _a;
    const [isFilterOverlayOpen, setIsFilterOverlayOpen] = useState(false);
    const [pendingQuery, setPendingQuery] = useState(query || '');
    const prevQuery = useRef(query);
    useEffect(() => {
        if (prevQuery.current !== query) {
            setPendingQuery(query || '');
            prevQuery.current = query;
        }
    }, [query]);
    const filterParams = useMemo(() => {
        if (!filterButtons) {
            return {
                isDefaultFilter: false,
                defaultFilter: undefined,
                selectedFilter: undefined,
            };
        }
        const defaultFilter = filterButtons.find(({ name }) => name === defaultFilterButton);
        if (defaultFilterButton === selectedFilterButton) {
            return {
                isDefaultFilter: true,
                defaultFilter,
                selectedFilter: defaultFilter,
            };
        }
        const selectedFilter = filterButtons.find(({ name }) => name === selectedFilterButton);
        if (!selectedFilter) {
            return {
                isDefaultFilter: true,
                defaultFilter,
                selectedFilter: defaultFilter,
            };
        }
        return {
            isDefaultFilter: false,
            defaultFilter,
            selectedFilter,
        };
    }, [defaultFilterButton, filterButtons, selectedFilterButton]);
    const { isDefaultFilter, selectedFilter, defaultFilter } = filterParams;
    const classes = getClasses({
        classes: [
            'search-filter-bar',
            selectedFilter && !isDefaultFilter ? 'active-controls' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    if (typeof process !== 'undefined' &&
        ((_a = process === null || process === void 0 ? void 0 : process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
        /* eslint-disable no-console */
        if (!!selectedFilterButton && !(selectedFilter === null || selectedFilter === void 0 ? void 0 : selectedFilter.name)) {
            console.warn(`\`SearchFilterBar\`: Invalid \`selectedFilterButton\` prop, cannot find \`filterButton\` with \`name\` "${selectedFilterButton}".`);
        }
        if (!!defaultFilterButton && !defaultFilter) {
            console.warn(`\`SearchFilterBar\`: Invalid \`defaultFilterButton\` prop, cannot find \`filterButton\` with \`name\` "${selectedFilterButton}".`);
        }
        /* eslint-enable no-console */
    }
    function handleFilterButtonChange(val) {
        onFilterButtonChange === null || onFilterButtonChange === void 0 ? void 0 : onFilterButtonChange(val);
    }
    useEffect(() => {
        if (typeof window === 'undefined')
            return () => { };
        function handleResize() {
            setIsFilterOverlayOpen(false);
        }
        const debounceResize = debounce(() => handleResize(), 100);
        ['resize', 'orentationchange'].forEach((event) => {
            window.addEventListener(event, debounceResize);
        });
        return () => {
            ['resize', 'orentationchange'].forEach((event) => {
                window.removeEventListener(event, debounceResize);
            });
        };
    }, []);
    return (React.createElement(ErrorBoundary, { name: 'SearchFilterBar' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            showSearchSubmitButton ? (React.createElement("form", { onSubmit: (e) => {
                    e.preventDefault();
                    onQueryChange === null || onQueryChange === void 0 ? void 0 : onQueryChange(pendingQuery);
                } },
                React.createElement(SearchInput, { className: `search-field ${styles['search-field']}`, name: 'search', label: 'Search', defaultValue: query, onChange: (e) => {
                        const val = e.currentTarget.value;
                        setPendingQuery(val);
                    }, showSearchSubmitButton: true, labelHidden: true }))) : (React.createElement(SearchInput, { className: `search-field ${styles['search-field']}`, name: 'search', label: 'Search', defaultValue: query, onChange: (e) => onQueryChange === null || onQueryChange === void 0 ? void 0 : onQueryChange(e.currentTarget.value), labelHidden: true })),
            query ? (React.createElement(React.Fragment, null,
                React.createElement("div", { className: `mobile-filters ${styles['mobile-filters']}` },
                    React.createElement("div", { className: `filter-button-wrapper ${styles['filter-button-wrapper']}` },
                        React.createElement(Button, { label: 'Filters Menu', variant: 'secondaryGray', size: 'medium', className: `filter-button ${styles['filter-button']}`, endIcon: { def: faSlidersSimple }, onClick: () => setIsFilterOverlayOpen(true) }, "Filters"),
                        !!selectedFilter &&
                            !isDefaultFilter ? (React.createElement("span", { "aria-live": 'polite', "aria-relevant": 'all', "aria-atomic": true, className: `selected-filters-count-badge ${styles['selected-filters-count-badge']}` },
                            "1",
                            React.createElement("span", { className: 'sr-only' }, "filter selected"))) : (React.createElement("span", { className: 'sr-only', "aria-live": 'polite', "aria-relevant": 'all', "aria-atomic": true }, "No filters selected"))),
                    React.createElement(SearchFilterBarInfo, { selectedFilter: selectedFilter, isDefaultFilter: isDefaultFilter, mobileVariant: true })),
                React.createElement("div", { className: `desktop-filters ${styles['desktop-filters']}` },
                    React.createElement(SearchFilterBarInfo, { selectedFilter: selectedFilter, isDefaultFilter: isDefaultFilter }),
                    React.createElement(RadioGroup, { sizeVariant: 'md', variant: 'button', groupName: 'search-filters-desktop', onChange: (e) => {
                            var _a;
                            return handleFilterButtonChange((_a = e.target) === null || _a === void 0 ? void 0 : _a.value);
                        } }, filterButtons === null || filterButtons === void 0 ? void 0 : filterButtons.map((item) => (React.createElement(RadioButton, { sizeVariant: 'md', variant: 'button', buttonStartIcon: item === null || item === void 0 ? void 0 : item.icon, label: `${item.label}${item.count !== undefined
                            ? ` (${item.count})`
                            : ''}`, id: `${item.name}-desktop`, value: item.name, key: item.name, checked: (selectedFilter === null || selectedFilter === void 0 ? void 0 : selectedFilter.name) ===
                            item.name }))))),
                React.createElement(FilterOverlay, { isOpen: isFilterOverlayOpen, setIsOpen: setIsFilterOverlayOpen },
                    React.createElement("div", { className: `filter-overlay ${styles['filter-overlay']}` },
                        React.createElement(RadioGroup, { sizeVariant: 'md', groupName: 'search-filters-mobile', onChange: (e) => {
                                var _a;
                                return handleFilterButtonChange((_a = e.target) === null || _a === void 0 ? void 0 : _a.value);
                            } }, filterButtons === null || filterButtons === void 0 ? void 0 : filterButtons.map((item) => (React.createElement(RadioButton, { className: `filter-item ${styles['filter-item']}`, sizeVariant: 'lg', label: `${item.label}${item.count !== undefined
                                ? ` (${item.count})`
                                : ''}`, id: `${item.name}-mobile`, value: item.name, key: item.name, checked: (selectedFilter === null || selectedFilter === void 0 ? void 0 : selectedFilter.name) ===
                                item.name })))),
                        React.createElement(Button, { className: `apply-btn ${styles['apply-btn']}`, size: 'large', startIcon: {
                                def: faCheck,
                            }, onClick: () => setIsFilterOverlayOpen(false) }, "Apply"))))) : (React.createElement(Text, { as: 'span', variant: 'bodyMd', weight: 'regular' }, "Enter a search query above to find results.")))));
};
export default SearchFilterBar;
