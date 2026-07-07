import React, { Children, cloneElement, isValidElement } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Pagination from '../Pagination/Pagination';
import styles from './PaginatedSlides.module.css';
/**
 * The `PaginatedSlides` component renders children and pagination controls.
 *
 * CSS Variables:
 * - `--paginated-slides-pagination-gap`: gap between the slides and pagination
 * - `--paginated-slides-slides-gap`: gap between the slides
 * - `--paginated-slides-max-width`: max width of the container
 * - `--paginated-slides-max-slide-width`: max width of the slides
 * - `--paginated-slides-max-pagination-width`: max width of the pagination controls
 */
const PaginatedSlides = ({ className = '', children, currentPage = 1, totalPages = 1, onPageChange, paginationAriaLabel, alwaysShowPagination = false, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['paginated-slides', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const ariaLabel = otherProps['aria-label'] || 'Paginated List';
    const sanitizedArgs = { ...otherProps };
    delete sanitizedArgs['aria-label'];
    return (React.createElement(ErrorBoundary, { name: 'PaginatedSlides' },
        React.createElement("section", { ref: ref, className: classes, "aria-label": ariaLabel, ...sanitizedArgs },
            React.createElement("div", { className: `${styles['slides-cont']} slides-cont` }, Children.map(children, (child) => {
                if (isValidElement(child)) {
                    return cloneElement(child, {
                        className: `${child.props.className
                            ? `${child.props.className} `
                            : ''}${styles.slide} slide`,
                    });
                }
                return null;
            })),
            React.createElement("div", { className: `${styles['pagination-cont']} pagination-cont` }, (totalPages > 1 || alwaysShowPagination) && (React.createElement(Pagination, { currentPage: currentPage, totalPages: totalPages, handleClick: onPageChange, "aria-label": paginationAriaLabel }))))));
};
export default PaginatedSlides;
