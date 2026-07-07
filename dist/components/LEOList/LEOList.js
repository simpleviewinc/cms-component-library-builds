import React, { useEffect, useState } from 'react';
import debounce from 'lodash-es/debounce';
import { faCheck, faLocationDot, faSlidersSimple, faTrashCan, faXmark, } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import LEOFilters from '../LEOFilters';
import FilterBar from '../FilterBar';
import PaginatedSlides from '../PaginatedSlides';
import Button from '../Button';
import ButtonGroup from '../ButtonGroup';
import styles from './LEOList.module.css';
/**
 * The LEO List component displays a searchable list of Listings, Events, or Offers.
 */
const LEOList = ({ className = '', showMap = false, filters = [], sponsoredResults, results, map, filterBarArgs, paginatedSlidesArgs = {
    currentPage: 1,
    totalPages: 1,
}, onFiltersClear, isMapVisible: isMapVisibleArg, setIsMapVisible: setIsMapVisibleArg, ref, ...otherProps }) => {
    const hasMap = !!showMap && !!map;
    const [resizeKey, setResizeKey] = useState(Math.random());
    const [isMapVisibleFallback, setIsMapVisibleFallback] = useState(false);
    // use the provided state setter or fallback to internal state
    const isMapVisible = setIsMapVisibleArg
        ? isMapVisibleArg
        : isMapVisibleFallback;
    const setIsMapVisible = setIsMapVisibleArg || setIsMapVisibleFallback;
    const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);
    // Provide backup defaults for filterBarArgs if not provided
    const filterBarArgsFinal = {
        pageType: 'listings',
        resultCount: 0,
        selectedFilters: [],
        ...filterBarArgs,
    };
    const classes = getClasses({
        classes: [
            'leo-list',
            hasMap ? 'with-map' : 'without-map',
            filterBarArgsFinal.useBookDirect
                ? 'with-bookdirect'
                : 'without-bookdirect',
            sponsoredResults
                ? 'with-sponsored-results'
                : 'without-sponsored-results',
            `page-${(paginatedSlidesArgs === null || paginatedSlidesArgs === void 0 ? void 0 : paginatedSlidesArgs.currentPage) || 1}`,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    useEffect(() => {
        if (typeof window === 'undefined')
            return () => { };
        function handleResize() {
            if (isFilterMenuOpen)
                setIsFilterMenuOpen(false);
            setResizeKey(Math.random());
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
    }, [isFilterMenuOpen]);
    return (React.createElement(ErrorBoundary, { name: 'LEOList' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            !hasMap && (React.createElement("div", { className: `filters-cont ${styles['filters-cont']}` },
                React.createElement("span", { className: `search-result-string ${styles['search-result-string']}` },
                    "Showing",
                    ' ',
                    React.createElement("span", { className: `count ${styles.count}` }, filterBarArgsFinal.resultCount),
                    ' ',
                    filterBarArgsFinal.resultCount === 1
                        ? 'result'
                        : 'results'),
                React.createElement("div", { className: `${styles.pane} ${styles.filters}` },
                    React.createElement(LEOFilters, { key: resizeKey, filters: filters })),
                React.createElement(Button, { size: 'xlarge', variant: 'secondaryGray', onClick: () => {
                        onFiltersClear === null || onFiltersClear === void 0 ? void 0 : onFiltersClear();
                        setIsFilterMenuOpen(false);
                    } }, "Clear All"))),
            React.createElement("div", { className: `results-cont ${styles['results-cont']}` },
                React.createElement("div", { className: `filter-bar-cont ${styles['filter-bar-cont']}` },
                    React.createElement(FilterBar, { ...filterBarArgs, key: resizeKey, isFilterOverlayOpen: isFilterMenuOpen, setIsFilterOverlayOpen: setIsFilterMenuOpen },
                        React.createElement("div", { className: `${styles.overlay} ${styles.filters}` },
                            React.createElement(LEOFilters, { key: resizeKey, filters: filters })),
                        React.createElement("div", { className: `sticky-button ${styles['sticky-button']}` },
                            React.createElement(ButtonGroup, null,
                                React.createElement(Button, { size: 'small', startIcon: {
                                        def: faTrashCan,
                                    }, onClick: () => {
                                        onFiltersClear === null || onFiltersClear === void 0 ? void 0 : onFiltersClear();
                                        setIsFilterMenuOpen(false);
                                    } }, "Clear All"),
                                React.createElement(Button, { size: 'small', startIcon: { def: faCheck }, onClick: () => setIsFilterMenuOpen(false) }, "Apply"))))),
                !!sponsoredResults &&
                    (paginatedSlidesArgs === null || paginatedSlidesArgs === void 0 ? void 0 : paginatedSlidesArgs.currentPage) === 1 && (React.createElement("div", { className: `sponsored-results ${styles['sponsored-results']}${isMapVisible ? ' map-visible' : ''}` },
                    React.createElement("span", { className: `result-heading ${styles['result-heading']}` }, "Sponsored Results"),
                    React.createElement("div", { className: `results-list ${styles['results-list']}` }, sponsoredResults))),
                !!results && (React.createElement("div", { className: `results ${styles.results}${isMapVisible ? ' map-visible' : ''}` },
                    React.createElement("span", { className: `result-heading all-results ${styles['result-heading']} ${styles['all-results']}` },
                        React.createElement("span", { className: `count ${styles.count}` },
                            "(",
                            filterBarArgsFinal.resultCount,
                            ")"),
                        ' ',
                        "All Results"),
                    React.createElement(PaginatedSlides, { ...paginatedSlidesArgs }, results)))),
            !!hasMap && (React.createElement("div", { className: `map-cont ${styles['map-cont']}${isMapVisible ? ' map-visible' : ''}` }, map)),
            (!!hasMap || !!filterBarArgsFinal.useBookDirect) && (React.createElement("div", { className: `sticky-button ${styles['sticky-button']}` },
                React.createElement(ButtonGroup, null,
                    !!filterBarArgsFinal.useBookDirect && (React.createElement(Button, { onClick: () => setIsFilterMenuOpen(true), size: 'xlarge', startIcon: {
                            def: faSlidersSimple,
                        } },
                        "Filters",
                        !!filterBarArgsFinal
                            .selectedFilters.length &&
                            ` (${filterBarArgsFinal.selectedFilters.length})`)),
                    !!hasMap && (React.createElement(Button, { onClick: () => setIsMapVisible((prev) => !prev), size: 'xlarge', startIcon: {
                            def: isMapVisible
                                ? faXmark
                                : faLocationDot,
                        }, "aria-label": `${isMapVisible ? 'Close' : 'Open'} Map` }, isMapVisible ? 'Close Map' : 'Map'))))))));
};
export default LEOList;
