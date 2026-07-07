import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import SearchFilterBar from '../SearchFilterBar';
import SearchResultSlide from '../SearchResultSlide';
import PaginatedSlides from '../PaginatedSlides';
import { Text } from '../Text';
import styles from './PageSearchDetail.module.css';
/**
 * Displays a list of search results with optional filter bar and pagination
 *
 * CSS Variables:
 * - `--search-detail-container-type-override`: Sets the container type of the slides div
 * - `--search-detail-container-name-override`: Sets the container name of the slides div
 * - `--search-detail-padding-inline-override`: Sets the inline padding of the slides div
 * - `--search-detail-max-width-override`: Sets the max width of the slides div
 */
const PageSearchDetail = ({ title = 'Search Results', filterBarProps, paginationProps, slides, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['page-search-detail', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'PageSearchDetail' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement(Text, { className: `title ${styles.title}`, as: 'h1', variant: 'displaySm', weight: 'semibold' }, title),
            !!filterBarProps && (React.createElement("div", { className: `filter-bar ${styles['filter-bar']}` },
                React.createElement(SearchFilterBar, { ...filterBarProps }))),
            !!slides && (React.createElement("div", { className: `slides ${styles.slides}` },
                React.createElement(PaginatedSlides, { ...paginationProps }, slides.map((slide, index) => (React.createElement(SearchResultSlide, { key: slide.id || index, ...slide, fullwidth: true })))))))));
};
export default PageSearchDetail;
